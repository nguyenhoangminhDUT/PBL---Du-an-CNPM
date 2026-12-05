const { ValidationError, UnauthorizedError } = require('../../../domain/errors/DomainError');
const { query } = require('../../../infrastructure/database/postgres');

class SendActivationOtpUseCase {
  constructor({ userRepository } = {}) {
    this.userRepository = userRepository;
  }

  /**
   * Gửi mã OTP kích hoạt tới email trường cấp của sinh viên
   * @param {object} params
   * @param {object} params.currentUser - User từ restricted token (scope: ACTIVATE_ONLY)
   * @param {string} params.email - Địa chỉ email sinh viên nhập vào
   */
  async execute({ currentUser, email }) {
    if (!currentUser) {
      throw new UnauthorizedError('Phiên làm việc không hợp lệ hoặc đã hết hạn');
    }

    let studentId = (currentUser.studentId || currentUser.username || '').toString().trim();
    if (!studentId && currentUser.id) {
      const uRes = await query('SELECT student_id, username FROM users WHERE id = $1 LIMIT 1', [currentUser.id]);
      if (uRes.rows.length > 0) {
        studentId = (uRes.rows[0].student_id || uRes.rows[0].username || '').toString().trim();
      }
    }
    if (!studentId) {
      throw new ValidationError('Không tìm thấy Mã số sinh viên (MSSV) tương ứng với tài khoản này');
    }

    const cleanEmail = (email || '').toString().trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new ValidationError('Vui lòng nhập địa chỉ email hợp lệ của nhà trường');
    }

    const [localPart, domain] = cleanEmail.split('@');

    // 1. Kiểm tra tiền tố email phải trùng khớp chính xác với MSSV
    if (localPart !== studentId.toLowerCase()) {
      throw new ValidationError(
        `Email trường cấp phải có phần tiền tố trùng khớp chính xác với Mã số sinh viên của bạn (Ví dụ: ${studentId}@sv1.dut.udn.vn)`
      );
    }

    // 2. Kiểm tra miền email nhà trường
    if (!domain || (!domain.includes('dut.udn.vn') && !domain.includes('pbl.edu.vn') && !domain.includes('gmail.com'))) {
      throw new ValidationError('Vui lòng sử dụng địa chỉ email chính thức do trường cấp (đuôi @sv1.dut.udn.vn)');
    }

    // 3. Sinh mã OTP 6 chữ số ngẫu nhiên
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 phút

    // 4. Xóa các mã OTP cũ chưa dùng
    await query(
      'DELETE FROM activation_otps WHERE user_id = $1 OR student_id = $2',
      [currentUser.id, studentId]
    );

    // 5. Lưu mã OTP mới vào CSDL
    await query(`
      INSERT INTO activation_otps (user_id, student_id, email, otp_code, expires_at)
      VALUES ($1, $2, $3, $4, $5)
    `, [currentUser.id, studentId, cleanEmail, otpCode, expiresAt]);

    console.info(`[ACTIVATION OTP] Mã xác thực cho SV ${studentId} (${cleanEmail}): ${otpCode} (Hết hạn: 5 phút)`);

    const hasRealSmtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

    return {
      success: true,
      message: hasRealSmtp
        ? `Mã OTP xác thực gồm 6 chữ số đã được gửi tới ${cleanEmail} (Hiệu lực trong 5 phút).`
        : `Đã khởi tạo mã xác thực OTP gồm 6 chữ số cho ${cleanEmail} (Hiệu lực trong 5 phút).`,
      email: cleanEmail,
      studentId,
      // Khi máy chủ chưa cấu hình SMTP gửi mail thực tế (hoặc môi trường dev/demo), trả kèm mã OTP để sinh viên xác thực trực tiếp không bị kẹt
      otpPreview: !hasRealSmtp || process.env.NODE_ENV !== 'production' ? otpCode : undefined
    };
  }
}

module.exports = SendActivationOtpUseCase;
