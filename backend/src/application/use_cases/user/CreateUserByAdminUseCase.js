const { ForbiddenError, ValidationError, ConflictError } = require('../../../domain/errors/DomainError');
const User = require('../../../domain/entities/User');
const AuditService = require('../../../infrastructure/services/AuditService');

class CreateUserByAdminUseCase {
  constructor({ userRepository, passwordHasher }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
  }

  /**
   * Admin tạo tài khoản sinh viên hoặc giáo viên
   * @param {object} params
   * @param {string} params.name
   * @param {string} params.email
   * @param {string} params.password
   * @param {string} params.role - 'student' | 'teacher'
   * @param {object} params.currentUser
   */
  async execute({ name, email, password, role = 'student', currentUser }) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên mới có quyền tạo trực tiếp tài khoản người dùng');
    }

    if (!name || !email) {
      throw new ValidationError('Họ tên và email là bắt buộc');
    }

    const cleanRole = role.toLowerCase().trim();
    if (!['student', 'teacher'].includes(cleanRole)) {
      throw new ValidationError('Chỉ được phép tạo tài khoản có vai trò Sinh viên (student) hoặc Giảng viên (teacher)');
    }

    const existing = await this.userRepository.findByEmail(email.toLowerCase().trim());
    if (existing) {
      throw new ConflictError('Email này đã được sử dụng bởi một tài khoản khác');
    }

    const rawPassword = password && password.trim() ? password.trim() : 'Pbl3@123456'; // Mật khẩu mặc định nếu admin không điền
    const passwordHash = await this.passwordHasher.hash(rawPassword);

    const newUser = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: cleanRole,
      status: 'active'
    });

    const created = await this.userRepository.create(newUser);

    // Ghi Audit Log
    await AuditService.log({
      user: currentUser,
      action: cleanRole === 'teacher' ? 'CREATE_TEACHER_ACCOUNT' : 'CREATE_STUDENT_ACCOUNT',
      targetType: 'user',
      targetId: created.id,
      details: {
        createdEmail: created.email,
        createdName: created.name,
        createdRole: cleanRole
      }
    });

    return {
      success: true,
      message: 'Tạo tài khoản thành công',
      user: {
        id: created.id,
        name: created.name,
        email: created.email,
        role: created.role,
        status: created.status,
        defaultPassword: rawPassword
      }
    };
  }
}

module.exports = CreateUserByAdminUseCase;
