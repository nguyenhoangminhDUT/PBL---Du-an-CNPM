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

    // RBAC & ABAC: Giáo viên bài thi của mình / lớp mình, Admin tất cả
    if (currentUser.role === 'teacher' && typeof this.resultRepository.isTeacherAuthorizedForQuiz === 'function') {
      const authorized = await this.resultRepository.isTeacherAuthorizedForQuiz(currentUser.id, result.quizId);
      if (authorized) {
        AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.QUIZ_INVALIDATE, null);
      } else {
        AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.QUIZ_INVALIDATE, quiz);
      }
    } else {
      AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.QUIZ_INVALIDATE, quiz);
    }

    const updated = await this.resultRepository.invalidate(resultId, { reason: cleanReason });

    if (this.quizRepository && typeof this.quizRepository.updateStats === 'function' && typeof this.resultRepository.findByQuizId === 'function') {
      const allResults = await this.resultRepository.findByQuizId(result.quizId).catch(() => null);
      if (Array.isArray(allResults) && allResults.length > 0) {
        const avgScore = allResults.reduce((sum, r) => sum + (Number(r.percentage) || 0), 0) / allResults.length;
        await this.quizRepository.updateStats(result.quizId, {
          totalAttempts: allResults.length,
          averageScore: Math.round(avgScore)
        }).catch(() => {});
      }
    }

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
