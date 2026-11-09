const { ForbiddenError, ValidationError, NotFoundError } = require('../../../domain/errors/DomainError');
const AuditService = require('../../../infrastructure/services/AuditService');

class ResetPasswordByAdminUseCase {
  constructor({ userRepository, passwordHasher }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
  }

  /**
   * Reset mật khẩu người dùng
   * @param {object} params
   * @param {string} params.userId - Target user ID
   * @param {string} params.newPassword - Mật khẩu mới (hoặc sinh mặc định)
   * @param {object} params.currentUser - User thực hiện
   */
  async execute({ userId, newPassword, currentUser }) {
    if (!currentUser) {
      throw new ForbiddenError('Yêu cầu đăng nhập để thực hiện thao tác');
    }

    const isAdmin = currentUser.role === 'admin';
    const isTeacher = currentUser.role === 'teacher';

    if (!isAdmin && !isTeacher) {
      throw new ForbiddenError('Chỉ Quản trị viên hoặc Giảng viên mới có quyền reset mật khẩu');
    }

    const targetUser = await this.userRepository.findById(userId);
    if (!targetUser) {
      throw new NotFoundError('Không tìm thấy tài khoản người dùng');
    }

    // Nếu là Giảng viên: chỉ được reset mật khẩu cho Sinh viên
    if (isTeacher && targetUser.role !== 'student') {
      throw new ForbiddenError('Giảng viên chỉ có quyền đặt lại mật khẩu cho tài khoản Sinh viên');
    }

    const rawPassword = newPassword && newPassword.trim().length >= 6 ? newPassword.trim() : 'Reset@123456';
    const passwordHash = await this.passwordHasher.hash(rawPassword);

    await this.userRepository.update(userId, { passwordHash });

    // Ghi Audit Log
    await AuditService.log({
      user: currentUser,
      action: 'RESET_PASSWORD',
      targetType: 'user',
      targetId: userId,
      details: {
        targetEmail: targetUser.email,
        targetRole: targetUser.role,
        resetBy: currentUser.role
      }
    });

    return {
      success: true,
      message: `Đã đặt lại mật khẩu cho ${targetUser.name} (${targetUser.email}) thành công`,
      newPassword: rawPassword
    };
  }
}

module.exports = ResetPasswordByAdminUseCase;
