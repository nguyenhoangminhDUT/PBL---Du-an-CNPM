const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class GetQuizResultsUseCase {
  constructor({ quizRepository, resultRepository }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
  }

  /**
   * @param {string} quizId
   * @param {object} currentUser - { id, role, status }
   */
  async execute(quizId, currentUser) {
    const quiz = await this.quizRepository.findById(quizId);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // RBAC (teacher/admin) + ABAC (chỉ người tạo đề, admin bỏ qua)
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_VIEW_RESULTS, quiz);

    const results = await this.resultRepository.findByQuizId(quizId);
    return results.map(r => r.toJSON());
  }
}

module.exports = GetQuizResultsUseCase;
