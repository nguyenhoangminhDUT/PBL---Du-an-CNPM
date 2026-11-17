const { ValidationError } = require('../../../domain/errors/DomainError');
const User = require('../../../domain/entities/User');
const crypto = require('crypto');
const microsoftAuthService = require('../../../infrastructure/services/MicrosoftAuthService');

/**
 * PBL3: Microsoft School Account SSO Authentication Use Case
 * Hỗ trợ đăng nhập trực tiếp qua Microsoft Identity Platform (login.microsoftonline.com)
 * Tự động đổi Authorization Code qua Microsoft Graph, trích xuất MSSV và phân quyền Sinh viên/Giảng viên.
 */
class LoginWithMicrosoftUseCase {
  constructor({ userRepository, passwordHasher, tokenService, authService = microsoftAuthService }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
    this.authService = authService;
  }

  /**
   * Lấy URL chuyển hướng đến trang đăng nhập chính chủ của Microsoft
   */
  getLoginUrl({ redirectUri, state }) {
    return this.authService.getLoginUrl({ redirectUri, state });
  }

  /**
   * Tiếp nhận callback hoặc thông tin xác thực từ Microsoft
   */
  async execute({ code = null, redirectUri = null, email = null, name = null, microsoftId = null, avatar = '' }) {
    let userProfile = null;

    // 1. Nếu có authorization code từ Microsoft, gọi Microsoft Graph để lấy hồ sơ chính chủ
    if (code && redirectUri) {
      userProfile = await this.authService.exchangeCodeForUser({ code, redirectUri });
    } else if (email) {
      userProfile = {
        email: email.trim().toLowerCase(),
        name: name || '',
        microsoftId: microsoftId || null
      };
    } else {
      throw new ValidationError('Yêu cầu cung cấp mã Authorization Code từ Microsoft hoặc thông tin xác thực hợp lệ');
    }

    const cleanEmail = (userProfile.email || '').trim().toLowerCase();
    if (!cleanEmail) {
      throw new ValidationError('Tài khoản Microsoft không trả về địa chỉ email hợp lệ');
    }

    // 2. Phân tích định dạng tài khoản Trường ĐH Bách Khoa - ĐH Đà Nẵng (DUT)
    // Ví dụ: 102230089@sv.dut.udn.vn, 102230089@mst.dut.udn.vn
    const mssvMatch = cleanEmail.match(/^(\d{9,10})@/);
    const isStudentDUT = Boolean(mssvMatch) || cleanEmail.includes('@sv.dut.udn.vn') || cleanEmail.includes('@mst.dut.udn.vn');
    const isTeacherDUT = !isStudentDUT && (cleanEmail.endsWith('@dut.udn.vn') || cleanEmail.includes('teacher'));

    let role = User.ROLES.STUDENT;
    let extractedStudentId = null;

    if (mssvMatch) {
      extractedStudentId = mssvMatch[1];
      role = User.ROLES.STUDENT;
    } else if (isTeacherDUT) {
      role = User.ROLES.TEACHER;
    }

    let displayName = (userProfile.name && userProfile.name.trim()) || '';
    if (!displayName) {
      if (extractedStudentId) {
        displayName = `Sinh viên DUT (${extractedStudentId})`;
      } else {
        displayName = cleanEmail.split('@')[0];
      }
    }

    // 3. Tra cứu người dùng trong hệ thống
    let user = await this.userRepository.findByEmail(cleanEmail);
    let isNewUser = false;

    if (!user) {
      // Tự động khởi tạo tài khoản nếu chưa tồn tại (JIT - Just-In-Time Provisioning)
      const randomPassword = crypto.randomBytes(16).toString('hex') + '!Aa1';
      const passwordHash = await this.passwordHasher.hash(randomPassword);

      const newUser = new User({
        name: displayName,
        email: cleanEmail,
        passwordHash,
        role,
        avatar: avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanEmail}`,
        status: 'active'
      });

      user = await this.userRepository.create(newUser);
      isNewUser = true;
    }

    // 4. Cấp phát JWT token bảo mật của hệ thống DUTQuiz
    const token = this.tokenService.generateToken({
      id: user.id,
      email: user.email,
      role: user.role
    });

    return {
      token,
      user: typeof user.toSafeObject === 'function' ? user.toSafeObject() : user,
      isNewUser,
      studentId: extractedStudentId,
      provider: 'microsoft_azure_ad'
    };
  }
}

module.exports = LoginWithMicrosoftUseCase;
