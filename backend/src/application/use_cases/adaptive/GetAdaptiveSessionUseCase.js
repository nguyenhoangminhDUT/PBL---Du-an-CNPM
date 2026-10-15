const { NotFoundError, ForbiddenError } = require('../../../domain/errors/DomainError');
const PsychometricEngine = require('../../../domain/services/PsychometricEngine');

class GetAdaptiveSessionUseCase {
  constructor({ adaptiveRepository, quizRepository }) {
    this.adaptiveRepository = adaptiveRepository;
    this.quizRepository = quizRepository;
  }

  async execute({ sessionId, currentUser }) {
    const session = await this.adaptiveRepository.findById(sessionId);
    if (!session) {
      throw new NotFoundError('Không tìm thấy phiên thi thích ứng');
    }

    if (session.studentId !== currentUser.id && currentUser.role !== 'admin') {
      throw new ForbiddenError('Không có quyền xem phiên thi này');
    }

    let currentQuestion = null;
    if (!session.isCompleted) {
      const quiz = await this.quizRepository.findById(session.quizId);
      if (quiz && Array.isArray(quiz.questions)) {
        currentQuestion = PsychometricEngine.selectNextQuestion(
          quiz.questions,
          session.currentTheta,
          session.askedQuestionIds
        );
      }
    }

    return {
      session: session.toJSON(),
      currentQuestion: currentQuestion ? this._sanitizeQuestion(currentQuestion) : null,
      summary: session.isCompleted ? session.getSummary() : null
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

module.exports = GetAdaptiveSessionUseCase;
