const { ForbiddenError, ValidationError, NotFoundError, ConflictError } = require('../../../domain/errors/DomainError');
const { query } = require('../../../infrastructure/database/postgres');
const AuditService = require('../../../infrastructure/services/AuditService');

class CreateClassroomUseCase {
  async execute({ name, code, description, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền tạo lớp học');
    }

    if (!name || !code) {
      throw new ValidationError('Tên lớp học và mã lớp là bắt buộc');
    }

    const cleanCode = code.toUpperCase().trim();
    const existing = await query('SELECT id FROM classrooms WHERE code = $1', [cleanCode]);
    if (existing.rows.length > 0) {
      throw new ConflictError(`Mã lớp "${cleanCode}" đã tồn tại trên hệ thống`);
    }

    const sql = `
      INSERT INTO classrooms (name, code, description, teacher_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const res = await query(sql, [name.trim(), cleanCode, description || '', currentUser.id]);
    const classroom = res.rows[0];

    await AuditService.log({
      user: currentUser,
      action: 'CREATE_CLASSROOM',
      targetType: 'classroom',
      targetId: classroom.id,
      details: { name: classroom.name, code: cleanCode }
    });

    return classroom;
  }
}

class AddStudentToClassroomUseCase {
  async execute({ classroomId, studentEmail, studentId, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền thêm sinh viên vào lớp');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) {
      throw new NotFoundError('Không tìm thấy lớp học');
    }
    const classroom = classRes.rows[0];

    // Giáo viên chỉ thêm được vào lớp của mình, Admin thêm vào mọi lớp
    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Giảng viên chỉ có quyền thêm sinh viên vào lớp học do chính mình tạo');
    }

    // Tìm sinh viên qua ID hoặc Email
    let student = null;
    if (studentId) {
      const sRes = await query('SELECT id, name, email, role FROM users WHERE id = $1', [studentId]);
      if (sRes.rows.length > 0) student = sRes.rows[0];
    } else if (studentEmail) {
      const sRes = await query('SELECT id, name, email, role FROM users WHERE email = $1', [studentEmail.toLowerCase().trim()]);
      if (sRes.rows.length > 0) student = sRes.rows[0];
    }

    if (!student) {
      throw new NotFoundError('Không tìm thấy sinh viên với thông tin đã cung cấp');
    }

    if (student.role !== 'student') {
      throw new ValidationError('Chỉ có thể thêm tài khoản có vai trò Sinh viên vào lớp học');
    }

    // Thêm vào bảng classroom_students
    const addSql = `
      INSERT INTO classroom_students (classroom_id, student_id)
      VALUES ($1, $2)
      ON CONFLICT (classroom_id, student_id) DO NOTHING
      RETURNING *
    `;
    await query(addSql, [classroomId, student.id]);

    await AuditService.log({
      user: currentUser,
      action: 'ADD_STUDENT_TO_CLASS',
      targetType: 'classroom',
      targetId: classroomId,
      details: {
        studentId: student.id,
        studentEmail: student.email,
        classCode: classroom.code
      }
    });

    return {
      success: true,
      message: `Đã thêm sinh viên ${student.name} (${student.email}) vào lớp "${classroom.name}" thành công`,
      student
    };
  }
}

class GetClassroomsUseCase {
  async execute({ currentUser }) {
    if (!currentUser) throw new ForbiddenError('Yêu cầu đăng nhập');

    let sql = `
      SELECT c.*, u.name as teacher_name, u.email as teacher_email,
             COUNT(cs.student_id)::int as student_count
      FROM classrooms c
      JOIN users u ON c.teacher_id = u.id
      LEFT JOIN classroom_students cs ON c.id = cs.classroom_id
    `;
    const params = [];

    // Nếu là Giáo viên: mặc định ưu tiên lớp của mình
    if (currentUser.role === 'teacher') {
      sql += ` WHERE c.teacher_id = $1`;
      params.push(currentUser.id);
    } else if (currentUser.role === 'student') {
      // Sinh viên: lớp mình tham gia
      sql += ` JOIN classroom_students cs2 ON c.id = cs2.classroom_id WHERE cs2.student_id = $1`;
      params.push(currentUser.id);
    }
    // Admin: xem TẤT CẢ các lớp

    sql += ` GROUP BY c.id, u.name, u.email ORDER BY c.created_at DESC`;

    const res = await query(sql, params);
    return res.rows;
  }
}

module.exports = {
  CreateClassroomUseCase,
  AddStudentToClassroomUseCase,
  GetClassroomsUseCase
};
