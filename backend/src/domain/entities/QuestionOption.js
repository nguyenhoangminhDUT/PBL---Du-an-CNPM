class QuestionOption {
  constructor({ id, questionId, optionIndex, optionText, isCorrect = false }) {
    this.id = id;
    this.questionId = questionId;
    this.optionIndex = optionIndex;
    this.optionText = optionText;
    this.isCorrect = Boolean(isCorrect);
  }
}

module.exports = QuestionOption;
