const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class DeleteQuizUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  /**
   * @param {string} id          - ID đề thi
   * @param {object} currentUser - { id, role, status }
   */
  async execute(id, currentUser) {
    const existing = await this.quizRepository.findById(id);
    if (!existing) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // RBAC (teacher/admin) + ABAC (User.ID == Quiz.CreatedBy, admin bỏ qua)
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_DELETE, existing);

    await this.quizRepository.delete(id);
    return { success: true, message: 'Đã xóa đề thi thành công' };
  }
}

module.exports = DeleteQuizUseCase;
