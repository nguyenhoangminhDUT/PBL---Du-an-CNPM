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

  static TYPES = {
    SINGLE_CHOICE: 'single_choice',
    MULTIPLE_CHOICE: 'multiple_choice',
    TRUE_FALSE: 'true_false',
    FILL_BLANK: 'fill_blank',
    SHORT_ANSWER: 'short_answer'
  };

  constructor({
    id,
    quizId,
    topicId = null,
    topicName = null,
    questionText,
    questionType = Question.TYPES.SINGLE_CHOICE,
    options = [], // array of strings or QuestionOption objects
    correctAnswerIndex = 0,
    correctAnswers = null,
    explanation = '',
    timeLimitSeconds = 30,
    difficulty = Question.DIFFICULTY.MEDIUM,
    difficultyRating = null,
    timesServed = 0,
    timesCorrect = 0,
    status = Question.STATUS.APPROVED,
    imageUrl = null,
    questionOrder = 0,
    createdAt = new Date()
  }) {
    this.id = id;
    this.quizId = quizId;
    this.topicId = topicId;
    this.topicName = topicName;
    this.questionText = questionText?.trim();
    this.imageUrl = imageUrl || null;
    this.questionType = questionType || Question.TYPES.SINGLE_CHOICE;
    this.options = Array.isArray(options) ? options : [];
    this.correctAnswerIndex = Number(correctAnswerIndex) || 0;
    if (this.options.length > 0) {
      if (this.correctAnswerIndex < 0) this.correctAnswerIndex = 0;
      if (this.correctAnswerIndex >= this.options.length) {
        this.correctAnswerIndex = Math.max(0, this.options.length - 1);
      }
    }
    this.correctAnswers = correctAnswers;
    this.explanation = explanation?.trim() || '';
    this.timeLimitSeconds = Number(timeLimitSeconds) || 30;
    this.difficulty = difficulty;
    this.difficultyRating = typeof difficultyRating === 'number' && !isNaN(difficultyRating)
      ? difficultyRating
      : (difficulty === Question.DIFFICULTY.EASY ? 950 : (difficulty === Question.DIFFICULTY.HARD ? 1550 : 1200));
    this.timesServed = Number(timesServed) || 0;
    this.timesCorrect = Number(timesCorrect) || 0;
    this.status = status;
    this.questionOrder = questionOrder;
    this.createdAt = createdAt;

    this.validate();
  }

  validate() {
    if (!this.questionText) {
      throw new ValidationError('Question text is required');
    }

    if (!Object.values(Question.TYPES).includes(this.questionType)) {
      throw new ValidationError(`Loại câu hỏi không hợp lệ: ${this.questionType}`);
    }

    if (this.questionType === Question.TYPES.SINGLE_CHOICE) {
      if (!Array.isArray(this.options) || this.options.length < 2) {
        // Defensive fallback for single choice with missing options
        if (Array.isArray(this.options) && this.options.length === 1) {
          this.options.push('Khác');
        } else {
          this.options = ['Đúng', 'Sai'];
        }
      }
      if (this.correctAnswerIndex < 0 || this.correctAnswerIndex >= this.options.length) {
        this.correctAnswerIndex = 0;
      }
    } else if (this.questionType === Question.TYPES.MULTIPLE_CHOICE) {
      if (!Array.isArray(this.options) || this.options.length < 2) {
        this.options = ['Lựa chọn 1', 'Lựa chọn 2'];
      }
    } else if (this.questionType === Question.TYPES.TRUE_FALSE) {
      if (this.options.length === 0) {
        this.options = ['Đúng', 'Sai'];
      }
    }
    // fill_blank and short_answer do not require predefined options
  }

  // Format to JSON matching frontend requirements
  toJSON(includeCorrectAnswer = true) {
    const rawOptions = this.options.map(opt => (typeof opt === 'string' ? opt : opt.optionText));
    const obj = {
      id: this.id,
      _id: this.id,
      question: this.questionText,
      questionType: this.questionType,
      options: rawOptions,
      explanation: this.explanation,
      timeLimit: this.timeLimitSeconds,
      difficulty: this.difficulty,
      difficultyRating: this.difficultyRating,
      topicId: this.topicId,
      topicName: this.topicName,
      imageUrl: this.imageUrl,
      status: this.status
    };

    if (includeCorrectAnswer) {
      obj.correctAnswer = this.correctAnswerIndex;
      obj.correctAnswers = this.correctAnswers !== null ? this.correctAnswers : [this.correctAnswerIndex];
    }

    return obj;
  }
}

module.exports = Question;
