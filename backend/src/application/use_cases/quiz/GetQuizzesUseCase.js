class GetQuizzesUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  async execute({ category, difficulty, search } = {}) {
    const quizzes = await this.quizRepository.findAll({
      category,
      difficulty,
      search,
      isPublished: true
    });

    // For public browse, hide correct answers
    return quizzes.map(q => q.toJSON(false));
  }
}

module.exports = GetQuizzesUseCase;
