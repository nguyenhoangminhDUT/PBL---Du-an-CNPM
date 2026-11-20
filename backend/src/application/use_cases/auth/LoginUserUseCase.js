const { UnauthorizedError, ValidationError } = require('../../../domain/errors/DomainError');

class LoginUserUseCase {
  constructor({ userRepository, passwordHasher, tokenService }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  async execute({ email, password, studentId, identifier }) {
    const loginIdentifier = (identifier || studentId || email || '').toString().trim();
    if (!loginIdentifier || !password) {
      throw new ValidationError('Vui lòng cung cấp Mã số sinh viên hoặc Email và Mật khẩu');
    }

    // Tìm kiếm người dùng bằng MSSV, Username hoặc Email
    let user;
    if (typeof this.userRepository.findByIdentifier === 'function') {
      user = await this.userRepository.findByIdentifier(loginIdentifier);
    } else if (loginIdentifier.includes('@') && typeof this.userRepository.findByEmail === 'function') {
      user = await this.userRepository.findByEmail(loginIdentifier);
    } else if (typeof this.userRepository.findByStudentId === 'function') {
      user = await this.userRepository.findByStudentId(loginIdentifier);
    } else {
      user = await this.userRepository.findByEmail(loginIdentifier);
    }

    if (!user) {
      throw new UnauthorizedError('Thông tin đăng nhập không chính xác (Kiểm tra lại MSSV/Email hoặc Mật khẩu)');
    }

    if (user.status && user.status !== 'active') {
      throw new UnauthorizedError('Tài khoản đã bị tạm khóa hoặc ngừng hoạt động');
    }

    const isMatch = await this.passwordHasher.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedError('Thông tin đăng nhập không chính xác (Kiểm tra lại MSSV/Email hoặc Mật khẩu)');
    }

    // Nếu tài khoản cần kích hoạt và đổi mật khẩu lần đầu (Anti-Takeover Security)
    if (user.mustChangePassword) {
      const restrictedToken = this.tokenService.generateToken({
        id: user.id,
        userId: user.id,
        studentId: user.studentId || user.username || loginIdentifier,
        role: user.role,
        scope: 'ACTIVATE_ONLY'
      }, { expiresIn: '15m' });

      return {
        token: restrictedToken,
        requireActivation: true,
        user: {
          ...user.toSafeObject(),
          requireActivation: true
        }
      };
    }

    // Tài khoản đã kích hoạt đầy đủ -> Cấp Full-Access Token
    const fullToken = this.tokenService.generateToken({
      id: user.id,
      email: user.email,
      studentId: user.studentId,
      role: user.role,
      scope: 'FULL'
    });

    return {
      token: fullToken,
      requireActivation: false,
      user: user.toSafeObject()
    };
  }
}

module.exports = LoginUserUseCase;
