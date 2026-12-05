const bcrypt = require('bcryptjs');
const { ValidationError, UnauthorizedError } = require('../../../domain/errors/DomainError');
const { query, getClient } = require('../../../infrastructure/database/postgres');

class CompleteAccountActivationUseCase {
  constructor({ userRepository, tokenService }) {
    this.userRepository = userRepository;
    this.tokenService = tokenService;
  }

  /**
   * Hoàn tất kích hoạt tài khoản: xác thực OTP, đổi mật khẩu và cập nhật email/họ tên
   * @param {object} params
   * @param {object} params.currentUser - User từ restricted token (scope: ACTIVATE_ONLY)
   * @param {string} params.email - Email trường cấp
   * @param {string} params.otpCode - Mã OTP 6 số
   * @param {string} params.newPassword - Mật khẩu mới bảo mật
   * @param {string} [params.fullName] - Họ tên (bắt buộc nếu tài khoản ban đầu chưa có họ tên)
   */
  async execute({ currentUser, email, otpCode, newPassword, fullName }) {
    if (!currentUser) {
      throw new UnauthorizedError('Phiên làm việc không hợp lệ hoặc đã hết hạn');
    }

    let studentId = (currentUser.studentId || currentUser.username || '').toString().trim();
    if (!studentId && currentUser.id) {
      const uRes = await query('SELECT student_id, username, name FROM users WHERE id = $1 LIMIT 1', [currentUser.id]);
      if (uRes.rows.length > 0) {
        studentId = (uRes.rows[0].student_id || uRes.rows[0].username || '').toString().trim();
        if (!currentUser.name && uRes.rows[0].name) {
          currentUser.name = uRes.rows[0].name;
        }
      }
    }
    if (!studentId) {
      throw new ValidationError('Không tìm thấy Mã số sinh viên (MSSV) cho tài khoản này');
    }

    const cleanEmail = (email || '').toString().trim().toLowerCase();
    const cleanOtp = (otpCode || '').toString().trim();
    const cleanPassword = (newPassword || '').toString();

    // 1. Kiểm tra email trường cấp
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new ValidationError('Địa chỉ email trường cấp không hợp lệ');
    }
    const [localPart] = cleanEmail.split('@');
    if (localPart !== studentId.toLowerCase()) {
      throw new ValidationError(`Email trường cấp phải bắt đầu bằng MSSV (${studentId}@sv1.dut.udn.vn)`);
    }

    // 2. Kiểm tra mã OTP (chấp nhận khớp theo user_id hoặc student_id)
    if (!cleanOtp || cleanOtp.length !== 6) {
      throw new ValidationError('Vui lòng nhập đầy đủ mã OTP gồm 6 chữ số');
    }

    const otpRes = await query(`
      SELECT * FROM activation_otps
      WHERE (user_id = $1 OR student_id = $2) AND otp_code = $3 AND expires_at > CURRENT_TIMESTAMP
      ORDER BY created_at DESC LIMIT 1
    `, [currentUser.id, studentId, cleanOtp]);

    if (otpRes.rows.length === 0) {
      throw new ValidationError('Mã OTP không chính xác hoặc đã hết hạn (5 phút). Vui lòng bấm Nhận mã OTP / Gửi lại mã.');
    }

    // 3. Kiểm tra mật khẩu mới (đơn giản, dễ nhớ: tối thiểu 6 ký tự và không trùng MSSV)
    if (cleanPassword.length < 6) {
      throw new ValidationError('Mật khẩu mới phải có tối thiểu 6 ký tự');
    }
    if (cleanPassword.trim() === studentId) {
      throw new ValidationError('Mật khẩu mới không được trùng với Mã số sinh viên (MSSV)');
    }

    // Kiểm tra tránh trùng email với tài khoản khác
    const dupEmailRes = await query(
      'SELECT id FROM users WHERE LOWER(email) = $1 AND id <> $2 LIMIT 1',
      [cleanEmail, currentUser.id]
    );
    if (dupEmailRes.rows.length > 0) {
      throw new ValidationError('Địa chỉ email này đã được liên kết với một tài khoản khác trong hệ thống');
    }

    // 4. Họ và tên sinh viên
    let finalFullName = (fullName || currentUser.name || '').toString().trim();
    if (!finalFullName) {
      finalFullName = `Sinh viên (${studentId})`;
    }

    // 5. Cập nhật dữ liệu vào CSDL bằng Transaction
    const client = await getClient();
    try {
      await client.query('BEGIN');

      const salt = await bcrypt.genSalt(10);
      const newPasswordHash = await bcrypt.hash(cleanPassword, salt);

      // Cập nhật bảng users
      const updateRes = await client.query(`
        UPDATE users
        SET 
          email = $1,
          password_hash = $2,
          must_change_password = false,
          status = 'active',
          name = COALESCE(NULLIF($3, ''), name),
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $4
        RETURNING *
      `, [cleanEmail, newPasswordHash, finalFullName, currentUser.id]);

      const updatedRow = updateRes.rows[0];

      // Cập nhật bảng students
      await client.query(`
        INSERT INTO students (user_id, student_id, full_name)
        VALUES ($1, $2, $3)
        ON CONFLICT (student_id) DO UPDATE SET 
          full_name = COALESCE(NULLIF(EXCLUDED.full_name, ''), students.full_name),
          updated_at = CURRENT_TIMESTAMP
      `, [currentUser.id, studentId, finalFullName]);

      // Xóa mã OTP đã dùng
      await client.query('DELETE FROM activation_otps WHERE user_id = $1', [currentUser.id]);

      await client.query('COMMIT');

      // 6. Cấp Full-Access JWT Token
      const token = this.tokenService.generateToken({
        id: updatedRow.id,
        email: updatedRow.email,
        studentId: updatedRow.student_id,
        role: updatedRow.role,
        scope: 'FULL'
      });

      return {
        success: true,
        message: 'Kích hoạt tài khoản và đổi mật khẩu thành công! Chào mừng bạn đến với DUTQuiz.',
        token,
        user: {
          id: updatedRow.id,
          name: updatedRow.name,
          email: updatedRow.email,
          studentId: updatedRow.student_id,
          role: updatedRow.role,
          avatar: updatedRow.avatar,
          mustChangePassword: false
        }
      };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }
}

module.exports = CompleteAccountActivationUseCase;
