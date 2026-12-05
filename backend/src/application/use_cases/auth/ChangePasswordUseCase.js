const { NotFoundError, UnauthorizedError, ValidationError } = require('../../../domain/errors/DomainError');
const User = require('../../../domain/entities/User');

class ChangePasswordUseCase {
  constructor({ userRepository, passwordHasher, tokenService = null }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  /**
   * @param {object} params
   * @param {string} params.userId
   * @param {string} params.currentPassword
   * @param {string} params.newPassword
   */
  async execute({ userId, currentPassword, newPassword }) {
    if (!currentPassword) {
      throw new ValidationError('Vui lòng nhập mật khẩu hiện tại');
    }
    User.validatePassword(newPassword);

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('Không tìm thấy người dùng');
    }

    const isMatch = await this.passwordHasher.compare(currentPassword, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedError('Mật khẩu hiện tại không chính xác');
    }

    if (currentPassword === newPassword) {
      throw new ValidationError('Mật khẩu mới phải khác mật khẩu hiện tại');
    }

    const studentCode = (user.studentId || user.username || '').toString().trim();
    if (user.role === 'student' && studentCode && newPassword.trim() === studentCode) {
      throw new ValidationError('Mật khẩu mới không được trùng với Mã số sinh viên (MSSV)');
    }

    const newHash = await this.passwordHasher.hash(newPassword);
    const updates = { passwordHash: newHash };
    if (user.mustChangePassword) {
      updates.mustChangePassword = false;
    }
    await this.userRepository.update(userId, updates);

    const token = this.tokenService
      ? this.tokenService.generateToken({
          id: user.id,
          email: user.email,
          studentId: user.studentId,
          role: user.role,
          scope: 'FULL'
        })
      : undefined;

    return {
      success: true,
      message: 'Đổi mật khẩu thành công',
      ...(token ? { token } : {})
    };
  }
}

module.exports = ChangePasswordUseCase;
