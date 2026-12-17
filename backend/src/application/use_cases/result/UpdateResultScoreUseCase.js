const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ValidationError, ForbiddenError } = require('../../../domain/errors/DomainError');
const AuditService = require('../../../infrastructure/services/AuditService');
const { query } = require('../../../infrastructure/database/postgres');

class UpdateResultScoreUseCase {
  constructor({ resultRepository, quizRepository, getAllowTeacherScoreEdit = null }) {
    this.resultRepository = resultRepository;
    this.quizRepository = quizRepository;
    this.getAllowTeacherScoreEdit = getAllowTeacherScoreEdit;
  }

  /**
   * @param {string} resultId
   * @param {number} newScore
   * @param {string} reason
   * @param {object} currentUser - { id, name, role, status }
   */
  async execute({ resultId, newScore, reason, currentUser }) {
    if (!resultId) {
      throw new ValidationError('Result ID is required');
    }
    if (newScore === undefined || newScore === null || isNaN(newScore) || Number(newScore) < 0) {
      throw new ValidationError('Điểm số mới không hợp lệ');
    }
    if (!reason || typeof reason !== 'string' || reason.trim().length < 5) {
      throw new ValidationError('Bắt buộc phải ghi rõ lý do sửa điểm (tối thiểu 5 ký tự)');
    }

    // Kiểm tra chính sách toàn hệ thống allow_teacher_score_edit (Admin luôn có quyền)
    if (currentUser?.role === 'teacher' && typeof this.getAllowTeacherScoreEdit === 'function') {
      const isAllowed = await this.getAllowTeacherScoreEdit();
      if (isAllowed === false) {
        throw new ForbiddenError('Quản trị viên hệ thống hiện đang khóa quyền chỉnh sửa điểm của Giảng viên.');
      }
    }

    const result = await this.resultRepository.findById(resultId);
    if (!result) {
      throw new NotFoundError('Không tìm thấy kết quả bài thi');
    }

    const quiz = this.quizRepository ? await this.quizRepository.findById(result.quizId) : null;

    // RBAC & ABAC:
    // Giáo viên sửa điểm bài thi thuộc đề của mình hoặc đề gán vào lớp mình, Admin sửa điểm tất cả
    if (currentUser.role === 'teacher' && typeof this.resultRepository.isTeacherAuthorizedForQuiz === 'function') {
      const authorized = await this.resultRepository.isTeacherAuthorizedForQuiz(currentUser.id, result.quizId);
      if (authorized) {
        AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.SCORE_UPDATE, null);
      } else {
        AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.SCORE_UPDATE, quiz);
      }
    } else {
      AccessPolicy.authorize(currentUser, AccessPolicy.ACTIONS.SCORE_UPDATE, quiz);
    }

    const oldScore = result.score;
    const totalQuestions = result.totalQuestions || 10;
    const cleanScore = Math.round(Math.min(totalQuestions, Math.max(0, Number(newScore))));
    const percentage = totalQuestions > 0 ? Math.round((cleanScore / totalQuestions) * 100) : 0;

    // Cập nhật CSDL qua ResultRepository
    const updated = await this.resultRepository.updateScore(resultId, {
      score: cleanScore,
      percentage,
      originalScore: oldScore,
      reason: reason.trim(),
      adjustedBy: currentUser.id
    });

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

    // BẮT BUỘC GHI AUDIT LOG (Đặc biệt bắt buộc đối với Admin theo quy định)
    await AuditService.log({
      user: currentUser,
      action: 'UPDATE_SCORE',
      targetType: 'result',
      targetId: resultId,
      details: {
        studentId: result.studentId,
        quizId: result.quizId,
        oldScore,
        newScore: cleanScore,
        percentage,
        reason: reason.trim(),
        role: currentUser.role
      }
    });

    return {
      success: true,
      message: 'Cập nhật điểm số thành công và đã ghi nhận vào nhật ký kiểm toán (Audit Log)',
      result: updated
    };
  }
}

module.exports = UpdateResultScoreUseCase;
