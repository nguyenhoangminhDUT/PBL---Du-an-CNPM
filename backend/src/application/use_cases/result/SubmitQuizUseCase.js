const QuizResult = require('../../../domain/entities/QuizResult');
const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ValidationError } = require('../../../domain/errors/DomainError');

class SubmitQuizUseCase {
  constructor({ quizRepository, resultRepository }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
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

    quiz.questions.forEach((q, idx) => {
      const selectedAnswer = answers[idx] !== undefined ? Number(answers[idx]) : -1;
      const isCorrect = selectedAnswer === q.correctAnswerIndex;
      if (isCorrect) score++;

      processedAnswers.push({
        questionId: q.id,
        questionIndex: idx,
        selectedAnswer,
        isCorrect,
        timeTaken: 0
      });

      const options = q.options.map(opt => (typeof opt === 'string' ? opt : opt.optionText));
      reviewData.push({
        question: q.questionText,
        options,
        correctAnswer: q.correctAnswerIndex,
        selectedAnswer,
        isCorrect,
        explanation: q.explanation || ''
      });
    });

    const totalQuestions = quiz.questions.length;
    const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

    const resultEntity = new QuizResult({
      quizId,
      studentId,
      score,
      totalQuestions,
      percentage,
      timeTakenSeconds: timeTaken,
      tabSwitchCount: Number(tabSwitchCount) || 0,
      completedAt: new Date(),
      answers: processedAnswers,
      review: reviewData
    });

    const savedResult = await this.resultRepository.create(resultEntity);

    // Update quiz aggregate stats
    const allResults = await this.resultRepository.findByQuizId(quizId);
    const avgScore = allResults.length > 0
      ? allResults.reduce((sum, r) => sum + r.percentage, 0) / allResults.length
      : percentage;

    await this.quizRepository.updateStats(quizId, {
      totalAttempts: allResults.length,
      averageScore: Math.round(avgScore)
    });

    return {
      _id: savedResult.id,
      id: savedResult.id,
      score,
      totalQuestions,
      percentage,
      timeTaken,
      tabSwitchCount: Number(tabSwitchCount) || 0,
      review: reviewData
    };
  }
}

module.exports = SubmitQuizUseCase;
