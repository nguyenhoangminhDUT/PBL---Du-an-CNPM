const bcrypt = require('bcryptjs');
const { ForbiddenError, ValidationError, NotFoundError, ConflictError } = require('../../../domain/errors/DomainError');
const { query } = require('../../../infrastructure/database/postgres');
const AuditService = require('../../../infrastructure/services/AuditService');
const ScheduleConflictService = require('../../../domain/services/ScheduleConflictService');

class GetClassroomsUseCase {
  async execute({ currentUser }) {
    if (!currentUser) throw new ForbiddenError('Yêu cầu đăng nhập');

    let sql = `
      SELECT 
        c.*, 
        u.name as teacher_name, 
        u.email as teacher_email,
        s.name as subject_name,
        s.code as subject_code,
        COUNT(DISTINCT cs.student_id)::int as student_count,
        COUNT(DISTINCT cq.quiz_id)::int as quiz_count
      FROM classrooms c
      JOIN users u ON c.teacher_id = u.id
      LEFT JOIN subjects s ON c.subject_id = s.id
      LEFT JOIN classroom_students cs ON c.id = cs.classroom_id
      LEFT JOIN classroom_quizzes cq ON c.id = cq.classroom_id
    `;
    const params = [];

    if (currentUser.role === 'teacher') {
      sql += ` WHERE c.teacher_id = $1`;
      params.push(currentUser.id);
    } else if (currentUser.role === 'student') {
      sql += ` JOIN classroom_students cs2 ON c.id = cs2.classroom_id WHERE cs2.student_id = $1`;
      params.push(currentUser.id);
    }
    // Admin xem toàn bộ

    sql += ` GROUP BY c.id, u.name, u.email, s.name, s.code ORDER BY c.created_at DESC`;

    const res = await query(sql, params);
    return res.rows;
  }
}

class GetClassroomDetailUseCase {
  async execute({ classroomId, currentUser }) {
    if (!currentUser) throw new ForbiddenError('Yêu cầu đăng nhập');

    // 1. Lấy thông tin lớp học phần
    const classRes = await query(`
      SELECT 
        c.*, 
        u.name as teacher_name, 
        u.email as teacher_email,
        s.name as subject_name,
        s.code as subject_code
      FROM classrooms c
      JOIN users u ON c.teacher_id = u.id
      LEFT JOIN subjects s ON c.subject_id = s.id
      WHERE c.id = $1
    `, [classroomId]);

    if (classRes.rows.length === 0) {
      throw new NotFoundError('Không tìm thấy lớp học phần');
    }
    const classroom = classRes.rows[0];

    // Kiểm tra quyền: nếu là teacher, phải là giảng viên lớp (hoặc admin); nếu là student, phải thuộc lớp
    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn không có quyền truy cập thông tin lớp học phần này');
    }
    if (currentUser.role === 'student') {
      const enrollRes = await query(
        'SELECT 1 FROM classroom_students WHERE classroom_id = $1 AND student_id = $2 LIMIT 1',
        [classroomId, currentUser.id]
      );
      if (enrollRes.rows.length === 0) {
        throw new ForbiddenError('Bạn không thuộc lớp học phần này');
      }
    }

    // 2. Lấy danh sách sinh viên trong lớp kèm kết quả học tập
    const studentsRes = await query(`
      SELECT 
        u.id as student_id,
        u.name,
        u.email,
        u.avatar,
        COALESCE(NULLIF(cs.student_code, ''), SUBSTRING(u.email FROM '^[0-9]+'), '123230000') as student_code,
        COALESCE(NULLIF(cs.student_class, ''), '22T_DT1') as student_class,
        cs.status,
        cs.joined_at,
        COUNT(DISTINCT qr.id)::int as quizzes_taken,
        ROUND(AVG(qr.percentage)::numeric, 1) as average_score
      FROM classroom_students cs
      JOIN users u ON cs.student_id = u.id
      LEFT JOIN classroom_quizzes cq ON cq.classroom_id = cs.classroom_id
      LEFT JOIN quiz_results qr ON qr.student_id = u.id AND qr.quiz_id = cq.quiz_id
      WHERE cs.classroom_id = $1
      GROUP BY u.id, u.name, u.email, u.avatar, cs.student_code, cs.student_class, cs.status, cs.joined_at
      ORDER BY cs.student_code ASC, u.name ASC
    `, [classroomId]);

    // 3. Lấy danh sách bài thi đã gán cho lớp (chỉ tính lượt nộp & điểm trung bình của chính sinh viên thuộc lớp này)
    const quizzesRes = await query(`
      SELECT 
        q.id as quiz_id,
        q.title,
        q.difficulty,
        COALESCE(q.quiz_type, 'exam') as quiz_type,
        q.time_limit_minutes,
        q.is_adaptive,
        cq.assigned_at,
        cq.due_date,
        COUNT(DISTINCT qr.id)::int as submission_count,
        ROUND(AVG(qr.percentage)::numeric, 1) as average_score
      FROM classroom_quizzes cq
      JOIN quizzes q ON cq.quiz_id = q.id
      LEFT JOIN quiz_results qr
        ON qr.quiz_id = q.id
        AND EXISTS (
          SELECT 1 FROM classroom_students cs
          WHERE cs.classroom_id = cq.classroom_id AND cs.student_id = qr.student_id
        )
      WHERE cq.classroom_id = $1
      GROUP BY q.id, q.title, q.difficulty, q.quiz_type, q.time_limit_minutes, q.is_adaptive, cq.assigned_at, cq.due_date
      ORDER BY cq.assigned_at DESC
    `, [classroomId]);

    return {
      classroom,
      students: studentsRes.rows,
      quizzes: quizzesRes.rows
    };
  }
}

class CreateClassroomUseCase {
  async execute({ name, code, description, semester, academicYear, subjectId, room, schedule, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền tạo lớp học phần');
    }

    if (!name || !code) {
      throw new ValidationError('Tên lớp học phần và mã lớp học phần là bắt buộc');
    }

    const cleanCode = code.toUpperCase().trim();
    const existing = await query('SELECT id FROM classrooms WHERE code = $1', [cleanCode]);
    if (existing.rows.length > 0) {
      throw new ConflictError(`Mã lớp học phần "${cleanCode}" đã tồn tại trên hệ thống`);
    }

    const cleanRoom = (room || 'F302').trim();
    const cleanSchedule = (schedule || 'Thứ 3 (Tiết 1-3)').trim();
    const cleanSemester = (semester || 'HK1 (2026-2027)').trim();
    const cleanYear = (academicYear || '2026-2027').trim();

    // KIỂM TRA XUNG ĐỘT LỊCH HỌC & LỊCH GIẢNG DẠY
    const existingClassesRes = await query(`
      SELECT c.*, u.name as teacher_name 
      FROM classrooms c 
      JOIN users u ON c.teacher_id = u.id
    `);

    const conflictCheck = ScheduleConflictService.detectClassroomConflicts({
      teacherId: currentUser.id,
      room: cleanRoom,
      schedule: cleanSchedule,
      semester: cleanSemester,
      academicYear: cleanYear,
      existingClassrooms: existingClassesRes.rows
    });

    if (conflictCheck.hasConflict) {
      throw new ConflictError(conflictCheck.errors.join(' | '));
    }

    const sql = `
      INSERT INTO classrooms (name, code, description, semester, academic_year, subject_id, room, schedule, teacher_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;
    const res = await query(sql, [
      name.trim(), 
      cleanCode, 
      description || '', 
      cleanSemester,
      cleanYear,
      subjectId || null,
      cleanRoom,
      cleanSchedule,
      currentUser.id
    ]);
    const classroom = res.rows[0];

    await AuditService.log({
      user: currentUser,
      action: 'CREATE_CLASSROOM',
      targetType: 'classroom',
      targetId: classroom.id,
      details: { name: classroom.name, code: cleanCode, room: cleanRoom, schedule: cleanSchedule }
    });

    return classroom;
  }
}

class UpdateClassroomUseCase {
  async execute({ classroomId, name, code, description, semester, academicYear, subjectId, room, schedule, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền chỉnh sửa lớp học phần');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const existing = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(existing.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền sửa lớp học phần do chính mình phụ trách');
    }

    const cleanCode = code ? code.toUpperCase().trim() : existing.code;
    const cleanRoom = room !== undefined ? (room || '').trim() : existing.room;
    const cleanSchedule = schedule !== undefined ? (schedule || '').trim() : existing.schedule;
    const cleanSemester = semester !== undefined ? (semester || '').trim() : existing.semester;
    const cleanYear = academicYear !== undefined ? (academicYear || '').trim() : existing.academic_year;

    // KIỂM TRA XUNG ĐỘT KHI CẬP NHẬT LỊCH / PHÒNG / HỌC KỲ
    if (cleanSchedule) {
      const existingClassesRes = await query(`
        SELECT c.*, u.name as teacher_name 
        FROM classrooms c 
        JOIN users u ON c.teacher_id = u.id
        WHERE c.id != $1
      `, [classroomId]);

      const conflictCheck = ScheduleConflictService.detectClassroomConflicts({
        teacherId: existing.teacher_id,
        room: cleanRoom,
        schedule: cleanSchedule,
        semester: cleanSemester,
        academicYear: cleanYear,
        existingClassrooms: existingClassesRes.rows,
        excludeClassId: classroomId
      });

      if (conflictCheck.hasConflict) {
        throw new ConflictError(conflictCheck.errors.join(' | '));
      }
    }

    const sql = `
      UPDATE classrooms
      SET name = COALESCE($1, name),
          code = COALESCE($2, code),
          description = COALESCE($3, description),
          semester = COALESCE($4, semester),
          academic_year = COALESCE($5, academic_year),
          subject_id = $6,
          room = COALESCE($7, room),
          schedule = COALESCE($8, schedule),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $9
      RETURNING *
    `;
    const res = await query(sql, [
      name ? name.trim() : existing.name,
      cleanCode,
      description !== undefined ? description : existing.description,
      cleanSemester,
      cleanYear,
      subjectId !== undefined ? subjectId : existing.subject_id,
      cleanRoom,
      cleanSchedule,
      classroomId
    ]);

    return res.rows[0];
  }
}

class CheckScheduleConflictUseCase {
  async execute({ room, schedule, semester, academicYear, teacherId, excludeClassId, currentUser }) {
    if (!currentUser) throw new ForbiddenError('Yêu cầu đăng nhập');

    const targetTeacherId = teacherId || currentUser.id;
    const existingClassesRes = await query(`
      SELECT c.*, u.name as teacher_name 
      FROM classrooms c 
      JOIN users u ON c.teacher_id = u.id
    `);

    return ScheduleConflictService.detectClassroomConflicts({
      teacherId: targetTeacherId,
      room: (room || '').trim(),
      schedule: (schedule || '').trim(),
      semester: (semester || 'HK1 (2026-2027)').trim(),
      academicYear: (academicYear || '2026-2027').trim(),
      existingClassrooms: existingClassesRes.rows,
      excludeClassId
    });
  }
}

class DeleteClassroomUseCase {
  async execute({ classroomId, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền xóa lớp học phần');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const existing = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(existing.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền xóa lớp học phần do chính mình phụ trách');
    }

    await query('DELETE FROM classrooms WHERE id = $1', [classroomId]);
    return { success: true, message: `Đã xóa lớp học phần "${existing.name}" thành công` };
  }
}

class AddStudentToClassroomUseCase {
  async execute({ classroomId, studentEmail, studentCode, studentName, studentClass, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền thêm sinh viên vào lớp');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Giảng viên chỉ có quyền thêm sinh viên vào lớp học phần do chính mình phụ trách');
    }

    let targetEmail = (studentEmail || '').trim().toLowerCase();
    const cleanCode = (studentCode || '').trim();

    if (!targetEmail && cleanCode) {
      targetEmail = `${cleanCode}@sv1.dut.udn.vn`;
    }

    if (!targetEmail) {
      throw new ValidationError('Cần cung cấp Email hoặc Mã số sinh viên (MSSV)');
    }

    // 1. Kiểm tra xem sinh viên đã có trong lớp học phần này chưa
    const existingEnrollment = await query(`
      SELECT * FROM classroom_students
      WHERE classroom_id = $1 AND (student_code = $2 OR (student_id IN (
        SELECT id FROM users WHERE student_id = $2 OR username = $2 OR LOWER(email) = LOWER($3)
      )))
      LIMIT 1
    `, [classroomId, cleanCode, targetEmail]);

    if (existingEnrollment.rows.length > 0) {
      throw new ConflictError(`Sinh viên có MSSV "${cleanCode}" đã có sẵn trong lớp học phần này rồi.`);
    }

    // 2. Kiểm tra xem sinh viên đã có tài khoản trong DB chưa
    let userRes = await query(`
      SELECT * FROM users 
      WHERE (student_id = $1 AND $1 != '') 
         OR (username = $1 AND $1 != '') 
         OR LOWER(email) = LOWER($2) 
         OR LOWER(email) LIKE $3
      ORDER BY (CASE WHEN student_id = $1 THEN 1 WHEN LOWER(email) = LOWER($2) THEN 2 ELSE 3 END)
      LIMIT 1
    `, [cleanCode, targetEmail, `${cleanCode}@%`]);
    let student = userRes.rows[0];

    // Nếu chưa có, tự động tạo tài khoản Sinh viên DUT (mật khẩu lần đầu = MSSV theo quy chế)
    if (!student) {
      const defaultName = (studentName || '').trim() || `Sinh viên DUT (${cleanCode || targetEmail.split('@')[0]})`;
      const salt = await bcrypt.genSalt(10);
      const initialPassword = cleanCode || '123456';
      const passwordHash = await bcrypt.hash(initialPassword, salt);
      const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(targetEmail)}`;

      const insertRes = await query(`
        INSERT INTO users (name, email, username, student_id, password_hash, role, avatar, status, must_change_password)
        VALUES ($1, $2, $3, $3, $4, 'student', $5, 'active', true)
        RETURNING *
      `, [defaultName, targetEmail, cleanCode || null, passwordHash, avatarUrl]);
      student = insertRes.rows[0];

      if (cleanCode) {
        await query(`
          INSERT INTO students (user_id, student_id, full_name)
          VALUES ($1, $2, $3)
          ON CONFLICT (student_id) DO UPDATE SET full_name = COALESCE(EXCLUDED.full_name, students.full_name)
        `, [student.id, cleanCode, defaultName]);
      }
    } else if (cleanCode && !student.student_id) {
      await query(`
        UPDATE users SET student_id = $1, username = COALESCE(username, $1) WHERE id = $2
      `, [cleanCode, student.id]);
      student.student_id = cleanCode;
    }

    // Kiểm tra trùng lịch học của sinh viên
    if (classroom.schedule) {
      const enrolledRes = await query(`
        SELECT c.id, c.name, c.code, c.schedule, c.room, c.semester, c.academic_year
        FROM classrooms c
        JOIN classroom_students cs ON c.id = cs.classroom_id
        WHERE cs.student_id = $1 AND c.id != $2
      `, [student.id, classroomId]);

      const studentConflict = ScheduleConflictService.detectStudentConflict({
        studentId: student.id,
        studentName: student.name,
        newSchedule: classroom.schedule,
        semester: classroom.semester,
        academicYear: classroom.academic_year,
        enrolledClasses: enrolledRes.rows,
        excludeClassId: classroomId
      });

      if (studentConflict.hasConflict) {
        throw new ConflictError(studentConflict.error);
      }
    }

    // Thêm sinh viên vào lớp học phần (đảm bảo không bao giờ trùng lặp)
    await query(`
      INSERT INTO classroom_students (classroom_id, student_id, student_code, student_class, status)
      VALUES ($1, $2, $3, $4, 'enrolled')
      ON CONFLICT (classroom_id, student_code) 
      DO UPDATE SET 
        student_id = EXCLUDED.student_id,
        student_class = EXCLUDED.student_class,
        status = 'enrolled'
    `, [classroomId, student.id, cleanCode || targetEmail.split('@')[0], (studentClass || '22T_DT1').trim()]);

    return {
      success: true,
      message: `Đã thêm sinh viên ${student.name} (${student.email}) vào lớp "${classroom.name}" thành công`,
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        student_code: cleanCode || targetEmail.split('@')[0],
        student_class: studentClass || '22T_DT1'
      }
    };
  }
}

class BatchAddStudentsUseCase {
  async execute({ classroomId, studentsList, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền nhập danh sách sinh viên');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền nhập sinh viên vào lớp học phần của mình');
    }

    if (!Array.isArray(studentsList) || studentsList.length === 0) {
      throw new ValidationError('Danh sách sinh viên tải lên không hợp lệ hoặc đang trống');
    }

    let addedCount = 0;
    const errors = [];

    const defaultSalt = await bcrypt.genSalt(10);
    const defaultPasswordHash = await bcrypt.hash('123456', defaultSalt);

    for (let i = 0; i < studentsList.length; i++) {
      const item = studentsList[i];
      try {
        let code = (item.studentCode || item.mssv || item.code || '').toString().trim();
        let email = (item.email || '').trim().toLowerCase();
        let name = (item.name || item.fullName || '').trim();
        let sClass = (item.studentClass || item.lop || '22T_DT1').trim();

        if (!email && code) {
          email = `${code}@sv1.dut.udn.vn`;
        }
        if (!code && email) {
          const match = email.match(/^(\d+)/);
          code = match ? match[1] : '';
        }

        if (!email) continue;
        if (!name) name = `Sinh viên ${code || email.split('@')[0]}`;

        // Kiểm tra hoặc tạo user
        let userRes = await query(`
          SELECT * FROM users 
          WHERE (student_id = $1 AND $1 != '') 
             OR (username = $1 AND $1 != '') 
             OR LOWER(email) = LOWER($2) 
          LIMIT 1
        `, [code, email]);
        let student = userRes.rows[0];

        // Kiểm tra xem sinh viên đã có sẵn trong lớp học phần này chưa
        const existingEnrollment = await query(`
          SELECT * FROM classroom_students
          WHERE classroom_id = $1 AND (student_code = $2 OR (student_id = $3 AND $3 IS NOT NULL))
          LIMIT 1
        `, [classroomId, code, student?.id]);

        if (existingEnrollment.rows.length > 0) {
          errors.push(`Dòng ${i + 1} (MSSV ${code}): Sinh viên đã có sẵn trong lớp học phần này`);
          continue;
        }

        if (!student) {
          const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(email)}`;
          const initialPasswordHash = code ? await bcrypt.hash(code, defaultSalt) : defaultPasswordHash;
          const insertRes = await query(`
            INSERT INTO users (name, email, username, student_id, password_hash, role, avatar, status, must_change_password)
            VALUES ($1, $2, $3, $3, $4, 'student', $5, 'active', true)
            RETURNING *
          `, [name, email, code || null, initialPasswordHash, avatarUrl]);
          student = insertRes.rows[0];

          if (code) {
            await query(`
              INSERT INTO students (user_id, student_id, full_name)
              VALUES ($1, $2, $3)
              ON CONFLICT (student_id) DO UPDATE SET full_name = COALESCE(EXCLUDED.full_name, students.full_name)
            `, [student.id, code, name]);
          }
        } else if (code && !student.student_id) {
          await query(`
            UPDATE users SET student_id = $1, username = COALESCE(username, $1) WHERE id = $2
          `, [code, student.id]);
          student.student_id = code;
        }

        // Kiểm tra trùng lịch học của sinh viên
        if (classroom.schedule) {
          const enrolledRes = await query(`
            SELECT c.id, c.name, c.code, c.schedule, c.room, c.semester, c.academic_year
            FROM classrooms c
            JOIN classroom_students cs ON c.id = cs.classroom_id
            WHERE cs.student_id = $1 AND c.id != $2
          `, [student.id, classroomId]);

          const studentConflict = ScheduleConflictService.detectStudentConflict({
            studentId: student.id,
            studentName: student.name,
            newSchedule: classroom.schedule,
            semester: classroom.semester,
            academicYear: classroom.academic_year,
            enrolledClasses: enrolledRes.rows,
            excludeClassId: classroomId
          });

          if (studentConflict.hasConflict) {
            errors.push(`Dòng ${i + 1} (${student.name} - ${code}): ${studentConflict.error}`);
            continue;
          }
        }

        // Thêm vào lớp (đảm bảo không trùng lặp MSSV)
        await query(`
          INSERT INTO classroom_students (classroom_id, student_id, student_code, student_class, status)
          VALUES ($1, $2, $3, $4, 'enrolled')
          ON CONFLICT (classroom_id, student_code)
          DO UPDATE SET 
            student_id = EXCLUDED.student_id,
            student_class = EXCLUDED.student_class,
            status = 'enrolled'
        `, [classroomId, student.id, code, sClass]);

        addedCount++;
      } catch (rowErr) {
        errors.push(`Dòng ${i + 1}: ${rowErr.message}`);
      }
    }

    return {
      success: true,
      message: `Đã nhập thành công ${addedCount}/${studentsList.length} sinh viên vào lớp học phần "${classroom.name}"`,
      addedCount,
      totalCount: studentsList.length,
      errors
    };
  }
}

class RemoveStudentFromClassroomUseCase {
  async execute({ classroomId, studentId, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền xóa sinh viên khỏi lớp');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền quản lý sinh viên trong lớp học phần của mình');
    }

    await query('DELETE FROM classroom_students WHERE classroom_id = $1 AND student_id = $2', [classroomId, studentId]);

    return {
      success: true,
      message: 'Đã xóa sinh viên khỏi lớp học phần thành công'
    };
  }
}

class AssignQuizToClassroomUseCase {
  async execute({ classroomId, quizId, dueDate, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền gán đề thi vào lớp');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền gán đề thi vào lớp học phần do chính mình phụ trách');
    }

    const quizRes = await query('SELECT * FROM quizzes WHERE id = $1', [quizId]);
    if (quizRes.rows.length === 0) throw new NotFoundError('Không tìm thấy đề thi');

    await query(`
      INSERT INTO classroom_quizzes (classroom_id, quiz_id, due_date)
      VALUES ($1, $2, $3)
      ON CONFLICT (classroom_id, quiz_id) 
      DO UPDATE SET due_date = EXCLUDED.due_date
    `, [classroomId, quizId, dueDate || null]);

    return {
      success: true,
      message: `Đã gán đề thi "${quizRes.rows[0].title}" vào lớp học phần thành công`
    };
  }
}

class RemoveQuizFromClassroomUseCase {
  async execute({ classroomId, quizId, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền hủy gán đề thi');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền quản lý đề thi của lớp học phần do chính mình phụ trách');
    }

    await query('DELETE FROM classroom_quizzes WHERE classroom_id = $1 AND quiz_id = $2', [classroomId, quizId]);

    return {
      success: true,
      message: 'Đã gỡ đề thi khỏi lớp học phần thành công'
    };
  }
}

class GetClassroomGradebookUseCase {
  async execute({ classroomId, currentUser }) {
    if (!currentUser) throw new ForbiddenError('Yêu cầu đăng nhập');

    // 1. Lấy thông tin lớp
    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) throw new NotFoundError('Không tìm thấy lớp học phần');
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn không có quyền xem sổ điểm của lớp học phần này');
    }
    if (currentUser.role === 'student') {
      const enrollRes = await query(
        'SELECT 1 FROM classroom_students WHERE classroom_id = $1 AND student_id = $2 LIMIT 1',
        [classroomId, currentUser.id]
      );
      if (enrollRes.rows.length === 0) {
        throw new ForbiddenError('Bạn không thuộc lớp học phần này');
      }
    }

    // 2. Lấy danh sách đề thi của lớp
    const quizzesRes = await query(`
      SELECT q.id, q.title, q.difficulty, q.is_adaptive, cq.assigned_at
      FROM classroom_quizzes cq
      JOIN quizzes q ON cq.quiz_id = q.id
      WHERE cq.classroom_id = $1
      ORDER BY cq.assigned_at ASC
    `, [classroomId]);
    const quizzes = quizzesRes.rows;

    // 3. Lấy danh sách sinh viên
    const studentsRes = await query(`
      SELECT 
        u.id as student_id,
        u.name,
        u.email,
        COALESCE(NULLIF(cs.student_code, ''), SUBSTRING(u.email FROM '^[0-9]+'), '123230000') as student_code,
        COALESCE(NULLIF(cs.student_class, ''), '22T_DT1') as student_class
      FROM classroom_students cs
      JOIN users u ON cs.student_id = u.id
      WHERE cs.classroom_id = $1
      ORDER BY cs.student_code ASC, u.name ASC
    `, [classroomId]);
    const students = studentsRes.rows;

    // 4. Lấy kết quả thi của tất cả sinh viên trong lớp cho các đề thi này
    const resultsRes = await query(`
      SELECT qr.student_id, qr.quiz_id, qr.percentage, qr.score, qr.total_questions,
             qr.is_disqualified, qr.completed_at, COALESCE(q.quiz_type, 'exam') as quiz_type
      FROM quiz_results qr
      JOIN classroom_quizzes cq ON qr.quiz_id = cq.quiz_id
      JOIN quizzes q ON q.id = qr.quiz_id
      JOIN classroom_students cs ON cs.classroom_id = cq.classroom_id AND cs.student_id = qr.student_id
      WHERE cq.classroom_id = $1
      ORDER BY qr.completed_at ASC
    `, [classroomId]);

    // Quy tắc sổ điểm đại học:
    // - Đề thi chính thức (exam): Ghi nhận đúng lượt thi chính thức ĐẦU TIÊN (kể cả khi bị đình chỉ 0 điểm, không cho lượt sau ghi đè!)
    // - Đề tự luyện (practice): Khuyến khích rèn luyện nên lấy điểm cao nhất.
    const scoreMap = {};
    for (const r of resultsRes.rows) {
      const key = `${r.student_id}_${r.quiz_id}`;
      if (!scoreMap[key]) {
        scoreMap[key] = r;
      } else if (r.quiz_type === 'practice' && r.percentage > scoreMap[key].percentage) {
        scoreMap[key] = r;
      }
    }

    // Xây dựng ma trận điểm (Grade Matrix — kèm cả Thang điểm 10 chuẩn đại học)
    const gradeMatrix = students.map(st => {
      const studentScores = {};
      let totalScore = 0;
      let completedCount = 0;

      quizzes.forEach(q => {
        const res = scoreMap[`${st.student_id}_${q.id}`];
        if (res) {
          const pct = Number(res.percentage) || 0;
          studentScores[q.id] = {
            percentage: pct,
            scale10: Number((pct / 10).toFixed(2)),
            score: res.score,
            totalQuestions: res.total_questions,
            isDisqualified: Boolean(res.is_disqualified),
            completedAt: res.completed_at
          };
          totalScore += pct;
          completedCount++;
        } else {
          studentScores[q.id] = null;
        }
      });

      const avgScore = completedCount > 0 ? Math.round((totalScore / completedCount) * 10) / 10 : 0;

      return {
        ...st,
        scores: studentScores,
        completedCount,
        averageScore: avgScore,
        averageScale10: Number((avgScore / 10).toFixed(2))
      };
    });

    const visibleMatrix = currentUser.role === 'student'
      ? gradeMatrix.filter(row => String(row.student_id) === String(currentUser.id))
      : gradeMatrix;

    return {
      classroom,
      quizzes,
      gradeMatrix: visibleMatrix
    };
  }
}

module.exports = {
  GetClassroomsUseCase,
  GetClassroomDetailUseCase,
  CreateClassroomUseCase,
  UpdateClassroomUseCase,
  DeleteClassroomUseCase,
  CheckScheduleConflictUseCase,
  AddStudentToClassroomUseCase,
  BatchAddStudentsUseCase,
  RemoveStudentFromClassroomUseCase,
  AssignQuizToClassroomUseCase,
  RemoveQuizFromClassroomUseCase,
  GetClassroomGradebookUseCase
};
