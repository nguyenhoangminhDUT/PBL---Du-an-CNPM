const User = require('../../../domain/entities/User');
const { ConflictError, ValidationError, ForbiddenError } = require('../../../domain/errors/DomainError');

class RegisterUserUseCase {
  constructor({ userRepository, passwordHasher, tokenService }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  async execute({ name, email, password, role = 'student' }) {
    if (!name || !email || !password) {
      throw new ValidationError('Name, email, and password are required');
    }

    // Security Gate: Disallow unauthorized self-registration of privileged roles
    const targetRole = role ? role.toLowerCase().trim() : User.ROLES.STUDENT;
    if (targetRole === User.ROLES.ADMIN) {
      throw new ForbiddenError('Không thể tự đăng ký tài khoản Quản trị viên (Admin)');
    }

    if (!User.isValidRole(targetRole) || !User.canSelfRegister(targetRole)) {
      throw new ValidationError('Vai trò đăng ký không hợp lệ');
    }

    User.validateEmail(email);
    User.validatePassword(password);

    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictError('Email is already registered');
    }

    const passwordHash = await this.passwordHasher.hash(password);

    const newUser = new User({
      name: name.trim(),
      email: email.trim(),
      passwordHash,
      role: targetRole
    });

    const savedUser = await this.userRepository.create(newUser);
    const token = this.tokenService.generateToken({
      id: savedUser.id,
      email: savedUser.email,
      role: savedUser.role
    });

    return {
      token,
      user: savedUser.toSafeObject()
    };
  }
}

module.exports = RegisterUserUseCase;
