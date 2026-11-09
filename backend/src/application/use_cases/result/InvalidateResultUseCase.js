const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ValidationError } = require('../../../domain/errors/DomainError');
const AuditService = require('../../../infrastructure/services/AuditService');
const { query } = require('../../../infrastructure/database/postgres');

class InvalidateResultUseCase {
  constructor({ resultRepository, quizRepository }) {
    this.resultRepository = resultRepository;
    this.quizRepository = quizRepository;
  }

  /**
   * Hủy bài thi do gian lận
   * @param {string} resultId
   * @param {string} reason - Lý do hủy bài
   * @param {object} currentUser - { id, name, role, status }
   */
  async execute({ resultId, reason, currentUser }) {
    if (!resultId) {
      throw new ValidationError('Result ID is required');
    }
    const cleanReason = (reason || 'Vi phạm quy chế thi trực tuyến (rời màn hình thi quá số lần quy định)').trim();

    const result = await this.resultRepository.findById(resultId);
    if (!result) {
      throw new NotFoundError('Không tìm thấy kết quả bài thi');
    }

    const quiz = this.quizRepository ? await this.quizRepository.findById(result.quizId) : null;

    // RBAC & ABAC: Giáo viên bài thi của mình, Admin tất cả
    AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.QUIZ_INVALIDATE, quiz);

    const updated = await this.resultRepository.invalidate(resultId, { reason: cleanReason });

    // Ghi audit log
    await AuditService.log({
      user: currentUser,
      action: 'INVALIDATE_RESULT',
      targetType: 'result',
      targetId: resultId,
      details: {
        quizId: result.quizId,
        studentId: result.studentId,
        reason: cleanReason,
        tabSwitchCount: result.tabSwitchCount
      }
    });

    return {
      success: true,
      message: 'Đã hủy bài thi do vi phạm quy chế thi và ghi nhận vào hồ sơ',
      result: updated
    };
  }
}

module.exports = InvalidateResultUseCase;
