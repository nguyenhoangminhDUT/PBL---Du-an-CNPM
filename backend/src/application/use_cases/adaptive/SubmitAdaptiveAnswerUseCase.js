const { NotFoundError, ValidationError, ForbiddenError } = require('../../../domain/errors/DomainError');
const QuizResult = require('../../../domain/entities/QuizResult');
const PsychometricEngine = require('../../../domain/services/PsychometricEngine');

class SubmitAdaptiveAnswerUseCase {
  constructor({ quizRepository, adaptiveRepository, resultRepository, llmJudgeService, getCheatThreshold = null }) {
    this.quizRepository = quizRepository;
    this.adaptiveRepository = adaptiveRepository;
    this.resultRepository = resultRepository;
    this.llmJudgeService = llmJudgeService || require('../../../infrastructure/services/LLMJudgeService');
    this.getCheatThreshold = getCheatThreshold;
  }

  /**
   * Nộp câu trả lời cho một câu trong bài thi thích ứng
   * @param {object} params
   * @param {string} params.sessionId
   * @param {string} params.questionId
   * @param {any} params.selectedAnswer
   * @param {number} params.timeTaken
   * @param {number} params.tabSwitchCount
   * @param {object} params.currentUser
   */
  async execute({ sessionId, questionId, selectedAnswer, timeTaken = 0, tabSwitchCount = 0, currentUser }) {
    if (!sessionId || !questionId) {
      throw new ValidationError('sessionId and questionId are required');
    }

    const session = await this.adaptiveRepository.findById(sessionId);
    if (!session) {
      throw new NotFoundError('Không tìm thấy phiên làm bài thích ứng');
    }

    if (session.studentId !== currentUser.id && currentUser.role !== 'admin') {
      throw new ForbiddenError('Không có quyền thao tác trên phiên làm bài này');
    }

    if (session.isCompleted) {
      throw new ValidationError('Phiên làm bài thích ứng đã kết thúc');
    }

    const quiz = await this.quizRepository.findById(session.quizId);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi tương ứng');
    }

    const question = quiz.questions.find(q => String(q.id) === String(questionId));
    if (!question) {
      throw new NotFoundError('Không tìm thấy câu hỏi trong đề thi');
    }

    // 1. Chấm điểm câu hỏi theo từng loại câu
    const qType = question.questionType || 'single_choice';
    let isCorrect = false;
    let feedback = '';

    if (qType === 'multiple_choice') {
      const chosen = Array.isArray(selectedAnswer)
        ? selectedAnswer.map(Number)
        : (selectedAnswer !== undefined && selectedAnswer !== -1 ? [Number(selectedAnswer)] : []);
      const correct = Array.isArray(question.correctAnswers)
        ? question.correctAnswers.map(Number)
        : [question.correctAnswerIndex];

      const sChosen = [...chosen].sort((a, b) => a - b);
      const sCorrect = [...correct].sort((a, b) => a - b);
      isCorrect = sChosen.length === sCorrect.length && sChosen.every((val, i) => val === sCorrect[i]);
    } else if (qType === 'fill_blank') {
      const normalizeBlank = (str) => String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const userText = normalizeBlank(selectedAnswer);
      const validKeywords = Array.isArray(question.correctAnswers)
        ? question.correctAnswers.map(normalizeBlank)
        : [normalizeBlank(question.explanation)];
      isCorrect = userText.length > 0 && validKeywords.some(k => k.length > 0 && userText === k);
    } else if (qType === 'short_answer') {
      const essayText = typeof selectedAnswer === 'string' ? selectedAnswer.trim() : '';
      const evalResult = await this.llmJudgeService.evaluateShortAnswer({
        questionText: question.questionText,
        sampleAnswer: question.explanation,
        rubric: question.correctAnswers?.rubric || '',
        studentAnswer: essayText
      });
      isCorrect = evalResult.isCorrect;
      feedback = evalResult.feedback;
    } else {
      // 'single_choice' & 'true_false'
      const chosenIndex = selectedAnswer !== undefined ? Number(selectedAnswer) : -1;
      isCorrect = chosenIndex === question.correctAnswerIndex;
    }

    // 2. Cập nhật trạng thái phiên thích ứng (Record Answer)
    const stepResult = session.recordAnswer({
      question,
      chosenAnswer: selectedAnswer,
      isCorrect,
      timeTaken
    });

    // 3. Tự động cân chỉnh độ khó câu hỏi trong ngân hàng (Crowd-sourced calibration)
    const currentQRating = Number(question.difficultyRating) || 1200;
    const newQRating = PsychometricEngine.updateItemDifficulty(
      currentQRating,
      session.currentTheta,
      isCorrect
    );
    await this.adaptiveRepository.updateQuestionMetrics(question.id, {
      newDifficulty: newQRating,
      isCorrect
    });

    // 4. Lọc danh sách câu hỏi còn lại trong ngân hàng
    const askedIds = session.askedQuestionIds;
    const remainingQuestions = quiz.questions.filter(q => !askedIds.includes(q.id));

    // 5. Kiểm tra điều kiện dừng bài thi
    const isTerminated = session.shouldTerminate(remainingQuestions.length);

    if (isTerminated) {
      session.markCompleted();
      await this.adaptiveRepository.updateSession(session.id, {
        currentTheta: session.currentTheta,
        currentStep: session.currentStep,
        status: session.status,
        history: session.history,
        completedAt: session.completedAt
      });

      const summary = session.getSummary();

      // 6. Tạo và lưu QuizResult chính thức để đồng bộ lịch sử thi / bảng điểm giáo viên
      const reviewData = session.history.map((h, hIdx) => {
        const originalQ = quiz.questions.find(x => String(x.id) === String(h.questionId));
        const rawOptions = (originalQ?.options || []).map(opt => (typeof opt === 'string' ? opt : opt.optionText));
        return {
          question: h.questionText,
          questionType: originalQ?.questionType || 'single_choice',
          options: rawOptions,
          correctAnswer: originalQ?.correctAnswerIndex ?? 0,
          correctAnswers: originalQ?.correctAnswers ?? [originalQ?.correctAnswerIndex ?? 0],
          selectedAnswer: typeof h.chosenAnswer === 'number' ? h.chosenAnswer : -1,
          selectedAnswers: h.chosenAnswer,
          isCorrect: h.isCorrect,
          explanation: originalQ?.explanation || '',
          feedback: h.feedback || '',
          difficultyRating: h.difficultyRating,
          thetaAfter: h.thetaAfter
        };
      });

      const totalTimeTaken = session.history.reduce((sum, h) => sum + (h.timeTaken || 0), 0);
      const cleanTabCount = Number(tabSwitchCount) || 0;
      let cheatThreshold = 3;
      if (typeof this.getCheatThreshold === 'function') {
        try {
          const dynamicThreshold = await this.getCheatThreshold();
          if (Number.isInteger(dynamicThreshold) && dynamicThreshold >= 1) cheatThreshold = dynamicThreshold;
        } catch {}
      }
      const isOfficialExam = (quiz.quizType || 'exam') === 'exam';
      const isDisqualified = isOfficialExam && cleanTabCount > cheatThreshold;
      const correctCount = session.history.filter(h => Boolean(h.isCorrect)).length;
      const disqualificationReason = isDisqualified
        ? `Đình chỉ bài thi tự động: Phát hiện rời màn hình thi / mở tiện ích ngoài ${cleanTabCount} lần (vượt quá giới hạn tối đa ${cheatThreshold} lần theo quy chế).`
        : null;

      const resultEntity = new QuizResult({
        quizId: quiz.id,
        studentId: currentUser.id,
        score: isDisqualified ? 0 : correctCount,
        totalQuestions: session.history.length,
        percentage: isDisqualified ? 0 : summary.percentage,
        timeTakenSeconds: totalTimeTaken,
        tabSwitchCount: cleanTabCount,
        isDisqualified,
        disqualificationReason,
        originalScore: isDisqualified ? correctCount : null,
        completedAt: new Date(),
        answers: session.history.map((h, i) => ({
          questionId: h.questionId,
          questionIndex: i,
          selectedAnswer: typeof h.chosenAnswer === 'number' ? h.chosenAnswer : -1,
          selectedAnswers: h.chosenAnswer,
          isCorrect: h.isCorrect,
          timeTaken: h.timeTaken
        })),
        review: reviewData
      });

      const savedResult = await this.resultRepository.create(resultEntity);

      // Cập nhật thống kê quiz
      try {
        const allResults = await this.resultRepository.findByQuizId(quiz.id);
        const avgScore = allResults.length > 0
          ? allResults.reduce((sum, r) => sum + r.percentage, 0) / allResults.length
          : summary.percentage;
        await this.quizRepository.updateStats(quiz.id, {
          totalAttempts: allResults.length,
          averageScore: Math.round(avgScore)
        });
      } catch (err) {
        // Non-blocking stats update
      }

      const canSeeExplanation = currentUser?.role === 'teacher' || currentUser?.role === 'admin' || quiz.quizType === 'practice';
      return {
        completed: true,
        isCorrect: canSeeExplanation ? isCorrect : undefined,
        explanation: canSeeExplanation ? (question.explanation || '') : '',
        feedback: canSeeExplanation ? feedback : '',
        stepResult,
        resultId: savedResult.id,
        summary
      };
    }

    // 7. Chưa dừng: Chọn câu hỏi tiếp theo có độ khó tối ưu với năng lực mới
    const nextQuestion = PsychometricEngine.selectNextQuestion(
      quiz.questions,
      session.currentTheta,
      askedIds
    );

    // Cập nhật session vào DB
    await this.adaptiveRepository.updateSession(session.id, {
      currentTheta: session.currentTheta,
      currentStep: session.currentStep,
      history: session.history
    });

    const canSeeExplanation = currentUser?.role === 'teacher' || currentUser?.role === 'admin' || quiz.quizType === 'practice';
    return {
      completed: false,
      isCorrect: canSeeExplanation ? isCorrect : undefined,
      explanation: canSeeExplanation ? (question.explanation || '') : '',
      feedback: canSeeExplanation ? feedback : '',
      stepResult,
      currentStep: session.currentStep,
      currentTheta: session.currentTheta,
      nextQuestion: nextQuestion ? this._sanitizeQuestion(nextQuestion) : null
    };
  }

  _sanitizeQuestion(question) {
    if (typeof question.toJSON === 'function') {
      return question.toJSON(false);
    }
    const { correctAnswer, correctAnswerIndex, explanation, ...safeQ } = question;
    return safeQ;
  }
}

module.exports = SubmitAdaptiveAnswerUseCase;
