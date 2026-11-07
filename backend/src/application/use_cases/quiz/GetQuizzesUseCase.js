class GetQuizzesUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  async execute({ category, difficulty, search, quizType } = {}) {
    const quizzes = await this.quizRepository.findAll({
      category,
      difficulty,
      search,
      quizType,
      isPublished: true
    });

    // For public browse, hide correct answers
    return quizzes.map(q => q.toJSON(false));
  }
}

module.exports = GetQuizzesUseCase;
