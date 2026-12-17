class GetQuizzesUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  async execute({ category, difficulty, search, quizType, currentUser = null } = {}) {
    const findParams = {
      category,
      difficulty,
      search,
      quizType,
      isPublished: true,
      includeQuestions: false
    };
    if (currentUser) {
      findParams.currentUser = currentUser;
    }
    const quizzes = await this.quizRepository.findAll(findParams);

    // Tối ưu hóa: Chỉ trả về metadata, tuyệt đối KHÔNG include mảng questions/options bên trong
    return quizzes.map(q => q.toJSON(false, false));
  }
}

module.exports = GetQuizzesUseCase;
