const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ConflictError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class UpdateQuizUseCase {
  constructor({ quizRepository, resultRepository = null }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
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

    // Bảo toàn biên bản chấm thi: Nếu đề thi chính thức (exam) đã có sinh viên nộp bài,
    // không cho phép thêm/xóa làm thay đổi tổng số câu hỏi của đề thi (chỉ cho sửa lỗi chính tả câu hỏi hoặc thời gian/tiêu đề).
    const isOfficialExam = (existing.quizType || 'exam') === 'exam';
    if (isOfficialExam && Array.isArray(updateData.questions) && currentUser?.role !== 'admin') {
      let attemptCount = Number(existing.totalAttempts) || 0;
      if (attemptCount === 0 && this.resultRepository && typeof this.resultRepository.countByQuizId === 'function') {
        attemptCount = await this.resultRepository.countByQuizId(id);
      }
      const existingQCount = Array.isArray(existing.questions) ? existing.questions.length : Number(existing.questionCount) || 0;
      if (attemptCount > 0 && existingQCount > 0 && updateData.questions.length !== existingQCount) {
        throw new ConflictError(
          `Đề thi chính thức này đã có ${attemptCount} bài nộp. Để bảo toàn biên bản chấm thi, không được thay đổi tổng số câu hỏi (${existingQCount} câu). Hãy dùng tính năng Nhân bản đề thi để tạo đề mới.`
        );
      }
    }

    // Không cho phép client tự đổi chủ sở hữu hoặc số liệu thống kê
    const { createdBy, created_by, totalAttempts, averageScore, id: _id, ...safeData } = updateData;

    const updated = await this.quizRepository.update(id, safeData);
    return updated.toJSON(true);
  }
}

module.exports = UpdateQuizUseCase;
