const { ForbiddenError } = require('../../../domain/errors/DomainError');

class RegisterUserUseCase {
  constructor({ userRepository, passwordHasher, tokenService } = {}) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  async execute() {
    // Security Gate: Đăng ký tự do đã đóng hoàn toàn theo kiến trúc mới
    throw new ForbiddenError('Tính năng tự do đăng ký tài khoản đã được đóng. Tài khoản sinh viên được cấp phát tự động theo danh sách lớp học phần.');
  }
}

module.exports = RegisterUserUseCase;
