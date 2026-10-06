class GetStudentResultsUseCase {
  constructor({ resultRepository }) {
    this.resultRepository = resultRepository;
  }

  async execute(studentId) {
    const results = await this.resultRepository.findByStudentId(studentId);
    return results.map(r => r.toJSON());
  }
}

module.exports = GetStudentResultsUseCase;
