const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ValidationError, ForbiddenError } = require('../../../domain/errors/DomainError');
const AdaptiveSession = require('../../../domain/entities/AdaptiveSession');
const PsychometricEngine = require('../../../domain/services/PsychometricEngine');

class StartAdaptiveSessionUseCase {
  constructor({ quizRepository, adaptiveRepository }) {
    this.quizRepository = quizRepository;
    this.adaptiveRepository = adaptiveRepository;
  }

  /**
   * @param {string} quizId
   * @param {object} currentUser - { id, role, status }
   * @param {string} [providedAccessCode]
   */
  async execute({ quizId, currentUser, providedAccessCode }) {
    if (!quizId) throw new ValidationError('quizId is required');
    if (!currentUser || !currentUser.id) throw new ForbiddenError('Yêu cầu đăng nhập để thi');

    const quiz = await this.quizRepository.findById(quizId);
    if (!quiz) throw new NotFoundError('Không tìm thấy đề thi');

    // 1. Kiểm tra quyền truy cập (Published, Khung giờ, Mã PIN)
    AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.QUIZ_SUBMIT, quiz);

    const now = new Date();
    if (quiz.startTime && now < new Date(quiz.startTime)) {
      throw new ValidationError(`Kỳ thi chưa mở. Thời gian bắt đầu: ${new Date(quiz.startTime).toLocaleString('vi-VN')}`);
    }
    if (quiz.endTime && now > new Date(quiz.endTime)) {
      throw new ValidationError(`Kỳ thi đã kết thúc lúc: ${new Date(quiz.endTime).toLocaleString('vi-VN')}`);
    }
    if (quiz.accessCode && quiz.accessCode.trim() !== '') {
      const isPinValid = providedAccessCode &&
        String(providedAccessCode).trim().toUpperCase() === quiz.accessCode.trim().toUpperCase();
      if (!isPinValid) {
        throw new ValidationError('Mã PIN phòng thi không chính xác');
      }
    }

    if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
      throw new ValidationError('Đề thi chưa có câu hỏi trong ngân hàng');
    }

    // 2. Kiểm tra xem học sinh có phiên thi đang dở dang hay không
    const existingSession = await this.adaptiveRepository.findActiveSession(quizId, currentUser.id);
    if (existingSession) {
      const askedIds = existingSession.askedQuestionIds;
      // Chọn câu hỏi kế tiếp cho phiên đang dở
      const nextQuestion = PsychometricEngine.selectNextQuestion(
        quiz.questions,
        existingSession.currentTheta,
        askedIds
      );

      return {
        session: existingSession.toJSON(),
        isResumed: true,
        currentQuestion: nextQuestion ? this._sanitizeQuestion(nextQuestion) : null,
        message: 'Tiếp tục phiên làm bài thích ứng đang diễn ra'
      };
    }

    // 3. Khởi tạo phiên mới
    const minQuestions = Math.min(quiz.minQuestions || 8, quiz.questions.length);
    const maxQuestions = Math.min(quiz.maxQuestions || 15, quiz.questions.length);

    const newSession = new AdaptiveSession({
      quizId,
      studentId: currentUser.id,
      currentTheta: PsychometricEngine.DEFAULT_THETA,
      currentStep: 1,
      minQuestions,
      maxQuestions,
      history: []
    });

    const savedSession = await this.adaptiveRepository.createSession(newSession);

    // 4. Lựa chọn câu hỏi mở đầu (Độ khó ≈ 1200)
    const firstQuestion = PsychometricEngine.selectNextQuestion(
      quiz.questions,
      PsychometricEngine.DEFAULT_THETA,
      []
    );

    return {
      session: savedSession.toJSON(),
      isResumed: false,
      currentQuestion: firstQuestion ? this._sanitizeQuestion(firstQuestion) : null,
      message: 'Bắt đầu bài thi thích ứng thành công'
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

module.exports = StartAdaptiveSessionUseCase;
