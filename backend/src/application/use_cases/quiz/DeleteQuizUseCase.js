const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ConflictError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class DeleteQuizUseCase {
  constructor({ quizRepository, resultRepository = null }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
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

    // Bảo vệ hồ sơ học vụ: Giảng viên không được xóa vĩnh viễn Đề thi chính thức (exam) đã có biên bản điểm
    const isOfficialExam = (existing.quizType || 'exam') === 'exam';
    if (isOfficialExam && currentUser?.role === 'teacher') {
      let attemptCount = Number(existing.totalAttempts) || 0;
      if (attemptCount === 0 && this.resultRepository && typeof this.resultRepository.countByQuizId === 'function') {
        attemptCount = await this.resultRepository.countByQuizId(id);
      }
      if (attemptCount > 0) {
        throw new ConflictError(
          `Đề thi chính thức này đã có ${attemptCount} kết quả bài thi được lưu hồ sơ. Vui lòng chuyển trạng thái đề sang Bản nháp (Ẩn) thay vì xóa vĩnh viễn biên bản điểm.`
        );
      }
    }

    await this.quizRepository.delete(id);
    return { success: true, message: 'Đã xóa đề thi thành công' };
  }
}

module.exports = DeleteQuizUseCase;
