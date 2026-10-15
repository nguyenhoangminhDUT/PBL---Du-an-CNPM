const { ValidationError } = require('../errors/DomainError');
const PsychometricEngine = require('../services/PsychometricEngine');

class AdaptiveSession {
  static STATUS = {
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    ABANDONED: 'abandoned'
  };

  constructor({
    id,
    quizId,
    studentId,
    currentTheta = PsychometricEngine.DEFAULT_THETA,
    currentStep = 1,
    minQuestions = 8,
    maxQuestions = 15,
    status = AdaptiveSession.STATUS.IN_PROGRESS,
    history = [], // Mảng các câu đã làm: [{ questionId, questionText, chosenAnswer, isCorrect, thetaBefore, thetaAfter, difficultyRating, timeTaken }]
    startedAt = new Date(),
    completedAt = null
  }) {
    this.id = id;
    this.quizId = quizId;
    this.studentId = studentId;
    this.currentTheta = Number(currentTheta) || PsychometricEngine.DEFAULT_THETA;
    this.currentStep = Number(currentStep) || 1;
    this.minQuestions = Number(minQuestions) || 8;
    this.maxQuestions = Number(maxQuestions) || 15;
    this.status = status;
    this.history = Array.isArray(history) ? history : [];
    this.startedAt = startedAt ? new Date(startedAt) : new Date();
    this.completedAt = completedAt ? new Date(completedAt) : null;

    this.validate();
  }

  validate() {
    if (!this.quizId) throw new ValidationError('Adaptive session requires quizId');
    if (!this.studentId) throw new ValidationError('Adaptive session requires studentId');
    if (this.minQuestions <= 0 || this.maxQuestions < this.minQuestions) {
      throw new ValidationError('Invalid minQuestions or maxQuestions range');
    }
  }

  get askedQuestionIds() {
    return this.history.map(h => h.questionId);
  }

  get isCompleted() {
    return this.status === AdaptiveSession.STATUS.COMPLETED;
  }

  /**
   * Kiểm tra xem phiên thi có nên kết thúc hay không
   */
  shouldTerminate(candidateQuestionsLeft = 0, varianceThreshold = 30) {
    if (this.isCompleted) return true;
    
    // 1. Đã chạm trần số câu tối đa
    if (this.history.length >= this.maxQuestions) return true;

    // 2. Ngân hàng câu hỏi trong đề đã cạn kiệt
    if (candidateQuestionsLeft === 0 && this.history.length >= this.minQuestions) return true;

    // 3. Đạt số câu tối thiểu VÀ năng lực đã hội tụ ổn định
    if (this.history.length >= this.minQuestions) {
      return PsychometricEngine.isAbilityConverged(this.history, this.minQuestions, varianceThreshold);
    }

    return false;
  }

  /**
   * Ghi nhận câu trả lời và tự động cập nhật năng lực
   */
  recordAnswer({ question, chosenAnswer, isCorrect, timeTaken = 0 }) {
    if (this.isCompleted) {
      throw new ValidationError('Phiên thi thích ứng đã hoàn thành, không thể nộp thêm');
    }

    const thetaBefore = this.currentTheta;
    const qRating = Number(question.difficultyRating) || (
      question.difficulty === 'easy' ? 950 : (question.difficulty === 'hard' ? 1550 : 1200)
    );

    const thetaAfter = PsychometricEngine.updateTheta(
      thetaBefore,
      qRating,
      isCorrect,
      this.currentStep
    );

    this.history.push({
      step: this.currentStep,
      questionId: question.id,
      questionText: question.questionText || question.question,
      chosenAnswer,
      isCorrect: Boolean(isCorrect),
      thetaBefore,
      thetaAfter,
      difficultyRating: qRating,
      timeTaken: Number(timeTaken) || 0
    });

    this.currentTheta = thetaAfter;
    this.currentStep += 1;

    return {
      step: this.currentStep - 1,
      thetaBefore,
      thetaAfter,
      delta: thetaAfter - thetaBefore,
      isCorrect
    };
  }

  /**
   * Đánh dấu hoàn thành phiên thi
   */
  markCompleted() {
    this.status = AdaptiveSession.STATUS.COMPLETED;
    this.completedAt = new Date();
  }

  /**
   * Tính toán kết quả tổng kết chi tiết
   */
  getSummary() {
    const perf = PsychometricEngine.evaluatePerformance(this.currentTheta, this.history);
    return {
      sessionId: this.id,
      quizId: this.quizId,
      studentId: this.studentId,
      status: this.status,
      startedAt: this.startedAt,
      completedAt: this.completedAt,
      ...perf
    };
  }

  toJSON() {
    return {
      id: this.id,
      quizId: this.quizId,
      studentId: this.studentId,
      currentTheta: this.currentTheta,
      currentStep: this.currentStep,
      minQuestions: this.minQuestions,
      maxQuestions: this.maxQuestions,
      status: this.status,
      history: this.history,
      startedAt: this.startedAt,
      completedAt: this.completedAt
    };
  }
}

module.exports = AdaptiveSession;
