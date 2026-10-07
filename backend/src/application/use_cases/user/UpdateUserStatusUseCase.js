const { ForbiddenError, ValidationError, NotFoundError } = require('../../../domain/errors/DomainError');

class UpdateUserStatusUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  /**
   * @param {object} params
   * @param {string} params.userId - Target user id
   * @param {string} params.status - 'active' | 'suspended'
   * @param {object} params.currentUser - User executing request
   */
  async execute({ userId, status, currentUser }) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên mới có quyền cập nhật trạng thái người dùng');
    }

    if (String(userId) === String(currentUser.id)) {
      throw new ForbiddenError('Bạn không thể tự khóa tài khoản Quản trị viên của chính mình');
    }

    if (!['active', 'suspended'].includes(status)) {
      throw new ValidationError('Trạng thái không hợp lệ. Chỉ chấp nhận active hoặc suspended');
    }

    const targetUser = await this.userRepository.findById(userId);
    if (!targetUser) {
      throw new NotFoundError('Không tìm thấy người dùng');
    }

    const updated = await this.userRepository.update(userId, { status });

    return {
      id: updated.id,
      _id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      status: updated.status,
      avatar: updated.avatar
    };
  }
}

module.exports = UpdateUserStatusUseCase;
