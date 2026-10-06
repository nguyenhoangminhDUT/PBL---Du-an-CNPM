const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class UpdateQuizUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  /**
   * @param {string} id          - ID đề thi
   * @param {object} currentUser - { id, role, status }
   * @param {object} updateData  - dữ liệu cập nhật
   */
  async execute(id, currentUser, updateData = {}) {
    const existing = await this.quizRepository.findById(id);
    if (!existing) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // RBAC (teacher/admin) + ABAC (User.ID == Quiz.CreatedBy, admin bỏ qua)
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_UPDATE, existing);

    // Không cho phép client tự đổi chủ sở hữu hoặc số liệu thống kê
    const { createdBy, created_by, totalAttempts, averageScore, id: _id, ...safeData } = updateData;

    const updated = await this.quizRepository.update(id, safeData);
    return updated.toJSON(true);
  }
}

module.exports = UpdateQuizUseCase;
