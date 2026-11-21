const { ValidationError } = require('../errors/DomainError');

class Quiz {
  constructor({
    id,
    title,
    description = '',
    category = 'General',
    difficulty = 'medium',
    subjectId = null,
    topicId = null,
    createdBy, // user ID or populated user object
    creatorName = null,
    questions = [],
    questionCount = null,
    isPublished = true,
    totalAttempts = 0,
    averageScore = 0,
    timeLimitMinutes = 0,
    accessCode = null,
    startTime = null,
    endTime = null,
    shuffleQuestions = false,
    shuffleOptions = false,
    isAdaptive = false,
    minQuestions = 8,
    maxQuestions = 15,
    quizType = 'exam', // 'exam' (Phòng thi chính thức) | 'practice' (Góc ôn tập tự luyện)
    createdAt = new Date(),
    updatedAt = new Date()
  }) {
    this.id = id;
    this.title = title?.trim();
    this.description = description?.trim() || '';
    this.category = category?.trim() || 'General';
    this.difficulty = difficulty;
    this.subjectId = subjectId;
    this.topicId = topicId;
    this.createdBy = createdBy;
    this.creatorName = creatorName;
    this.questions = questions;
    this._questionCount = questionCount !== null && questionCount !== undefined ? Number(questionCount) : (Array.isArray(questions) ? questions.length : 0);
    this.isPublished = Boolean(isPublished);
    this.totalAttempts = Number(totalAttempts) || 0;
    this.averageScore = Number(averageScore) || 0;
    this.timeLimitMinutes = Number(timeLimitMinutes) || 0;
    this.accessCode = accessCode ? String(accessCode).trim() : null;
    this.startTime = startTime ? new Date(startTime) : null;
    this.endTime = endTime ? new Date(endTime) : null;
    this.shuffleQuestions = Boolean(shuffleQuestions);
    this.shuffleOptions = Boolean(shuffleOptions);
    this.isAdaptive = Boolean(isAdaptive);
    this.minQuestions = Number(minQuestions) || 8;
    this.maxQuestions = Number(maxQuestions) || 15;
    this.quizType = quizType === 'practice' ? 'practice' : 'exam';
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;

    this.validate();
  }

  validate() {
    if (!this.title) {
      throw new ValidationError('Quiz title is required');
    }
  }

  get questionCount() {
    return this._questionCount !== null && this._questionCount !== undefined
      ? this._questionCount
      : (Array.isArray(this.questions) ? this.questions.length : 0);
  }

  toJSON(includeCorrectAnswers = true, includeQuestions = true) {
    const populatedCreatedBy = typeof this.createdBy === 'object' && this.createdBy !== null
      ? { _id: this.createdBy.id || this.createdBy._id, id: this.createdBy.id, name: this.createdBy.name }
      : { _id: this.createdBy, id: this.createdBy, name: this.creatorName || 'Unknown Teacher' };

    const result = {
      id: this.id,
      _id: this.id,
      title: this.title,
      description: this.description,
      category: this.category,
      difficulty: this.difficulty,
      subjectId: this.subjectId,
      topicId: this.topicId,
      createdBy: populatedCreatedBy,
      creatorName: this.creatorName,
      questionCount: this.questionCount,
      isPublished: this.isPublished,
      totalAttempts: this.totalAttempts,
      averageScore: this.averageScore,
      timeLimitMinutes: this.timeLimitMinutes,
      hasAccessCode: Boolean(this.accessCode),
      accessCode: includeCorrectAnswers ? this.accessCode : (this.accessCode ? 'PROTECTED' : null),
      startTime: this.startTime,
      endTime: this.endTime,
      shuffleQuestions: this.shuffleQuestions,
      shuffleOptions: this.shuffleOptions,
      isAdaptive: this.isAdaptive,
      minQuestions: this.minQuestions,
      maxQuestions: this.maxQuestions,
      quizType: this.quizType,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };

    if (includeQuestions && Array.isArray(this.questions) && this.questions.length > 0) {
      result.questions = this.questions.map(q => {
        if (typeof q?.toJSON === 'function') {
          return q.toJSON(includeCorrectAnswers);
        }
        if (!includeCorrectAnswers && q && typeof q === 'object') {
          const { correctAnswer, correctAnswerIndex, explanation, ...safeQ } = q;
          return safeQ;
        }
        return q;
      });
    }

    return result;
  }
}

module.exports = Quiz;
