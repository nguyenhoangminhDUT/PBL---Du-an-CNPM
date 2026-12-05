class QuizResult {
  constructor({
    id,
    quizId,
    studentId,
    score = 0,
    totalQuestions = 0,
    percentage = 0,
    timeTakenSeconds = 0,
    tabSwitchCount = 0,
    completedAt = new Date(),
    createdAt = new Date(),
    quiz = null,
    student = null,
    answers = [],
    review = [],
    isDisqualified = false,
    disqualificationReason = null,
    originalScore = null,
    scoreAdjustmentReason = null,
    scoreAdjustedBy = null
  }) {
    this.id = id;
    this.quizId = quizId;
    this.studentId = studentId;
    this.score = score;
    this.totalQuestions = totalQuestions;
    this.percentage = percentage;
    this.timeTakenSeconds = timeTakenSeconds;
    this.tabSwitchCount = Number(tabSwitchCount) || 0;
    this.completedAt = completedAt;
    this.createdAt = createdAt;
    this.quiz = quiz;
    this.student = student;
    this.answers = answers;
    this.review = review;
    this.isDisqualified = Boolean(isDisqualified);
    this.disqualificationReason = disqualificationReason;
    this.originalScore = originalScore;
    this.scoreAdjustmentReason = scoreAdjustmentReason;
    this.scoreAdjustedBy = scoreAdjustedBy;
  }

  toJSON() {
    return {
      _id: this.id,
      id: this.id,
      quizId: this.quizId,
      studentId: this.studentId,
      quiz: this.quiz ? {
        _id: this.quiz.id || this.quizId,
        id: this.quiz.id || this.quizId,
        title: this.quiz.title,
        category: this.quiz.category,
        difficulty: this.quiz.difficulty,
        quizType: this.quiz.quizType || 'exam'
      } : this.quizId,
      student: this.student ? {
        _id: this.student.id || this.studentId,
        id: this.student.id || this.studentId,
        name: this.student.name,
        email: this.student.email
      } : this.studentId,
      score: this.score,
      totalQuestions: this.totalQuestions,
      percentage: this.percentage,
      timeTaken: this.timeTakenSeconds,
      timeTakenSeconds: this.timeTakenSeconds,
      tabSwitchCount: this.tabSwitchCount,
      isDisqualified: this.isDisqualified,
      disqualificationReason: this.disqualificationReason,
      originalScore: this.originalScore,
      scoreAdjustmentReason: this.scoreAdjustmentReason,
      scoreAdjustedBy: this.scoreAdjustedBy,
      completedAt: this.completedAt,
      createdAt: this.createdAt,
      review: this.review
    };
  }
}

module.exports = QuizResult;
