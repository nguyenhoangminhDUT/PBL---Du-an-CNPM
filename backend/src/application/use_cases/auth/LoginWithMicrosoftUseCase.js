const { ValidationError } = require('../../../domain/errors/DomainError');
const User = require('../../../domain/entities/User');
const crypto = require('crypto');

/**
 * PBL3: Microsoft School Account SSO Authentication Use Case
 * Hỗ trợ đăng nhập bằng tài khoản Microsoft Office 365 / MS Teams do Trường ĐH Bách Khoa cấp (@sv.dut.udn.vn / @mst.dut.udn.vn / @dut.udn.vn)
 * Tự động trích xuất MSSV, định danh phân quyền Sinh viên/Giảng viên và đồng bộ tài khoản.
 */
class LoginWithMicrosoftUseCase {
  constructor({ userRepository, passwordHasher, tokenService }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  async execute({ email, name, microsoftId = null, avatar = '' }) {
    if (!email || typeof email !== 'string') {
      throw new ValidationError('Email tài khoản Microsoft là bắt buộc');
    }

    const cleanEmail = email.trim().toLowerCase();
    
    // 1. Phân tích định dạng tài khoản Trường ĐH Bách Khoa - ĐH Đà Nẵng (DUT)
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

    let displayName = (name && name.trim()) || '';
    if (!displayName) {
      if (extractedStudentId) {
        displayName = `Sinh viên DUT (${extractedStudentId})`;
      } else {
        displayName = cleanEmail.split('@')[0];
      }
    }

    // 2. Tra cứu người dùng trong hệ thống
    let user = await this.userRepository.findByEmail(cleanEmail);
    let isNewUser = false;

    if (!user) {
      // 3. Tự động khởi tạo tài khoản nếu chưa tồn tại (JIT - Just-In-Time Provisioning)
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

    // 4. Cấp phát JWT token bảo mật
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
      provider: 'microsoft_school'
    };
  }
}

module.exports = LoginWithMicrosoftUseCase;
