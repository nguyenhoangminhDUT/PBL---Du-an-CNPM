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
      isPublished: true,
      includeQuestions: false
    });

    // Tối ưu hóa: Chỉ trả về metadata, tuyệt đối KHÔNG include mảng questions/options bên trong
    return quizzes.map(q => q.toJSON(false, false));
  }
}

module.exports = GetQuizzesUseCase;
