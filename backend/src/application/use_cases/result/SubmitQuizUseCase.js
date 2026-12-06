const QuizResult = require('../../../domain/entities/QuizResult');
const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ValidationError } = require('../../../domain/errors/DomainError');

class SubmitQuizUseCase {
  constructor({ quizRepository, resultRepository, llmJudgeService, getCheatThreshold = null, onAutoDisqualify = null }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
    this.llmJudgeService = llmJudgeService || require('../../../infrastructure/services/LLMJudgeService');
    this.getCheatThreshold = getCheatThreshold;
    this.onAutoDisqualify = onAutoDisqualify;
  }

  /**
   * @param {object} params.currentUser - { id, role, status }
   */
  async execute({ quizId, currentUser, answers, timeTaken = 0, tabSwitchCount = 0 }) {
    if (!quizId || !Array.isArray(answers)) {
      throw new ValidationError('quizId and answers array are required');
    }

    const quiz = await this.quizRepository.findById(quizId);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // RBAC (student/admin) + ABAC (đề đã phát hành và có câu hỏi)
    AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.QUIZ_SUBMIT, quiz);
    const studentId = currentUser.id;

    let score = 0;
    const processedAnswers = [];
    const reviewData = [];

    // Chấm điểm bất đồng bộ hỗ trợ đa dạng cấu trúc câu hỏi (Polymorphic Question Engine) & LLM-as-a-Judge
    for (let idx = 0; idx < quiz.questions.length; idx++) {
      const q = quiz.questions[idx];
      const userAns = answers[idx];
      const qType = q.questionType || 'single_choice';

      let isCorrect = false;
      let feedback = '';
      let rubricScores = null;
      let selectedAnswerIndex = -1;
      let selectedAnswers = null;

      if (qType === 'multiple_choice') {
        const chosen = Array.isArray(userAns) ? userAns.map(Number) : (userAns !== undefined && userAns !== -1 ? [Number(userAns)] : []);
        selectedAnswers = chosen;
        const correct = Array.isArray(q.correctAnswers)
          ? q.correctAnswers.map(Number)
          : [q.correctAnswerIndex];

        const sChosen = [...chosen].sort((a, b) => a - b);
        const sCorrect = [...correct].sort((a, b) => a - b);
        isCorrect = sChosen.length === sCorrect.length && sChosen.every((val, i) => val === sCorrect[i]);
        if (isCorrect) score += 1;
      } else if (qType === 'fill_blank') {
        const userText = typeof userAns === 'string' ? userAns.trim().toLowerCase() : '';
        selectedAnswers = typeof userAns === 'string' ? userAns.trim() : '';

        const validKeywords = Array.isArray(q.correctAnswers)
          ? q.correctAnswers.map(k => String(k).trim().toLowerCase())
          : [(q.explanation || '').trim().toLowerCase()];

        isCorrect = validKeywords.some(k => k && (userText === k || userText.includes(k)));
        if (isCorrect) score += 1;
      } else if (qType === 'short_answer') {
        const essayText = typeof userAns === 'string' ? userAns.trim() : '';
        selectedAnswers = essayText;

        const evalResult = await this.llmJudgeService.evaluateShortAnswer({
          questionText: q.questionText,
          sampleAnswer: q.explanation,
          rubric: q.correctAnswers?.rubric || '',
          studentAnswer: essayText
        });

        isCorrect = evalResult.isCorrect;
        feedback = evalResult.feedback;
        rubricScores = evalResult.rubricScores;
        score += evalResult.scoreFraction; // Tính điểm phân số hoặc điểm thang 1
      } else {
        // 'single_choice' & 'true_false'
        selectedAnswerIndex = userAns !== undefined ? Number(userAns) : -1;
        isCorrect = selectedAnswerIndex === q.correctAnswerIndex;
        if (isCorrect) score += 1;
      }

      processedAnswers.push({
        questionId: q.id,
        questionIndex: idx,
        selectedAnswer: selectedAnswerIndex,
        selectedAnswers,
        isCorrect,
        feedback,
        rubricScores,
        timeTaken: 0
      });

      const options = (q.options || []).map(opt => (typeof opt === 'string' ? opt : opt.optionText));
      reviewData.push({
        question: q.questionText,
        questionType: qType,
        options,
        correctAnswer: q.correctAnswerIndex,
        correctAnswers: q.correctAnswers,
        selectedAnswer: selectedAnswerIndex,
        selectedAnswers,
        isCorrect,
        feedback,
        rubricScores,
        imageUrl: q.imageUrl || null,
        explanation: q.explanation || ''
      });
    }

    const totalQuestions = quiz.questions.length;
    const rawScore = Math.round(score);
    const rawPercentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    const cleanTabSwitchCount = Number(tabSwitchCount) || 0;

    // Đọc ngưỡng vi phạm quy chế động (mặc định 3 lần nếu chưa cấu hình)
    let cheatThreshold = 3;
    if (typeof this.getCheatThreshold === 'function') {
      try {
        const dynamicThreshold = await this.getCheatThreshold();
        if (Number.isInteger(dynamicThreshold) && dynamicThreshold >= 1) {
          cheatThreshold = dynamicThreshold;
        }
      } catch {
        // Fallback an toàn về ngưỡng 3 lần
      }
    }

    const isOfficialExam = (quiz.quizType || 'exam') === 'exam';
    const isDisqualified = isOfficialExam && cleanTabSwitchCount > cheatThreshold;
    const disqualificationReason = isDisqualified
      ? `Đình chỉ bài thi tự động: Phát hiện rời màn hình thi / mở tiện ích ngoài ${cleanTabSwitchCount} lần (vượt quá giới hạn tối đa ${cheatThreshold} lần theo quy chế).`
      : null;

    const finalRecordedScore = isDisqualified ? 0 : rawScore;
    const finalRecordedPercentage = isDisqualified ? 0 : rawPercentage;

    const resultEntity = new QuizResult({
      quizId,
      studentId,
      score: finalRecordedScore,
      totalQuestions,
      percentage: finalRecordedPercentage,
      timeTakenSeconds: timeTaken,
      tabSwitchCount: cleanTabSwitchCount,
      isDisqualified,
      disqualificationReason,
      originalScore: isDisqualified ? rawScore : null,
      completedAt: new Date(),
      answers: processedAnswers,
      review: reviewData
    });

    const savedResult = await this.resultRepository.create(resultEntity);

    if (isDisqualified && typeof this.onAutoDisqualify === 'function') {
      await this.onAutoDisqualify({
        user: currentUser,
        quiz,
        resultId: savedResult.id,
        rawScore,
        tabSwitchCount: cleanTabSwitchCount,
        cheatThreshold,
        reason: disqualificationReason
      }).catch(() => {});
    }

    // Update quiz aggregate stats
    const allResults = await this.resultRepository.findByQuizId(quizId);
    const avgScore = allResults.length > 0
      ? allResults.reduce((sum, r) => sum + r.percentage, 0) / allResults.length
      : finalRecordedPercentage;

    await this.quizRepository.updateStats(quizId, {
      totalAttempts: allResults.length,
      averageScore: Math.round(avgScore)
    });

    // Dọn dẹp bản nháp draft sau khi đã nộp bài thành công (Heartbeat cleanup)
    if (this.resultRepository.deleteDraft) {
      await this.resultRepository.deleteDraft(quizId, studentId).catch(() => {});
    }

    // CHÍNH SÁCH BẢO MẬT ĐỀ THI PHÒNG THI (ANTI-LEAK POLICY):
    // Với đề thi chính thức (exam), tuyệt đối không trả về review chứa câu hỏi & đáp án cho thí sinh.
    // Chỉ trả về điểm số, % đúng, thời gian thi và số lần vi phạm để chống tuồn đề cho ca sau.
    // Với đề tự luyện (practice) hoặc giáo viên/admin, vẫn cho phép xem lại chi tiết để phục vụ học tập.
    const isTeacherOrAdmin = currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin');
    const isExam = quiz.quizType === 'exam';
    const isAnswerProtected = isExam && !isTeacherOrAdmin;

    return {
      _id: savedResult.id,
      id: savedResult.id,
      score: finalRecordedScore,
      originalScore: isDisqualified ? rawScore : null,
      totalQuestions,
      percentage: finalRecordedPercentage,
      timeTaken,
      timeTakenSeconds: timeTaken,
      tabSwitchCount: cleanTabSwitchCount,
      isDisqualified,
      disqualificationReason,
      quizType: quiz.quizType || 'exam',
      isAnswerProtected,
      review: isAnswerProtected ? [] : reviewData
    };
  }
}

module.exports = SubmitQuizUseCase;
