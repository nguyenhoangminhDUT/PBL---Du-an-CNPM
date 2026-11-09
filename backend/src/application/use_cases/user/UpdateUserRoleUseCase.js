const { ForbiddenError, ValidationError, NotFoundError } = require('../../../domain/errors/DomainError');
const User = require('../../../domain/entities/User');

class UpdateUserRoleUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  /**
   * @param {object} params
   * @param {string} params.userId - Target user id
   * @param {string} params.role - 'student' | 'teacher' | 'admin'
   * @param {object} params.currentUser - User executing request
   */
  async execute({ userId, role, currentUser }) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên mới có quyền thay đổi vai trò người dùng');
    }

    if (String(userId) === String(currentUser.id)) {
      throw new ForbiddenError('Bạn không thể tự hạ cấp vai trò Quản trị viên của chính mình');
    }

    if (!User.isValidRole(role)) {
      throw new ValidationError(`Vai trò không hợp lệ: ${role}`);
    }

    const targetUser = await this.userRepository.findById(userId);
    if (!targetUser) {
      throw new NotFoundError('Không tìm thấy người dùng');
    }

    const updated = await this.userRepository.update(userId, { role });

    const AuditService = require('../../../infrastructure/services/AuditService');
    await AuditService.log({
      user: currentUser,
      action: 'CHANGE_USER_ROLE',
      targetType: 'user',
      targetId: userId,
      details: {
        targetEmail: targetUser.email,
        targetName: targetUser.name,
        oldRole: targetUser.role,
        newRole: role
      }
    });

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

module.exports = UpdateUserRoleUseCase;
