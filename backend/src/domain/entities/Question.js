const { ValidationError } = require('../errors/DomainError');

class Question {
  static STATUS = {
    DRAFT: 'DRAFT',
    PENDING_REVIEW: 'PENDING_REVIEW',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED'
  };

  static DIFFICULTY = {
    EASY: 'easy',
    MEDIUM: 'medium',
    HARD: 'hard'
  };

  constructor({
    id,
    quizId,
    topicId = null,
    questionText,
    options = [], // array of strings or QuestionOption objects
    correctAnswerIndex = 0,
    explanation = '',
    timeLimitSeconds = 30,
    difficulty = Question.DIFFICULTY.MEDIUM,
    status = Question.STATUS.APPROVED,
    questionOrder = 0,
    createdAt = new Date()
  }) {
    this.id = id;
    this.quizId = quizId;
    this.topicId = topicId;
    this.questionText = questionText?.trim();
    this.options = options;
    this.correctAnswerIndex = Number(correctAnswerIndex);
    this.explanation = explanation?.trim() || '';
    this.timeLimitSeconds = Number(timeLimitSeconds) || 30;
    this.difficulty = difficulty;
    this.status = status;
    this.questionOrder = questionOrder;
    this.createdAt = createdAt;

    this.validate();
  }

  validate() {
    if (!this.questionText) {
      throw new ValidationError('Question text is required');
    }
    if (!Array.isArray(this.options) || this.options.length < 2 || this.options.length > 6) {
      throw new ValidationError('Question must have between 2 and 6 options');
    }
    if (this.correctAnswerIndex < 0 || this.correctAnswerIndex >= this.options.length) {
      throw new ValidationError('Correct answer index is out of bounds');
    }
  }

  // Format to JSON matching frontend requirements
  toJSON(includeCorrectAnswer = true) {
    const rawOptions = this.options.map(opt => (typeof opt === 'string' ? opt : opt.optionText));
    const obj = {
      id: this.id,
      _id: this.id,
      question: this.questionText,
      options: rawOptions,
      explanation: this.explanation,
      timeLimit: this.timeLimitSeconds,
      difficulty: this.difficulty,
      status: this.status
    };

    if (includeCorrectAnswer) {
      obj.correctAnswer = this.correctAnswerIndex;
    }

    return obj;
  }
}

module.exports = Question;
