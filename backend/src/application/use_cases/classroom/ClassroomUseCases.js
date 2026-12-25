const bcrypt = require('bcryptjs');
const { ForbiddenError, ValidationError, NotFoundError, ConflictError } = require('../../../domain/errors/DomainError');
const { query, getClient } = require('../../../infrastructure/database/postgres');
const AuditService = require('../../../infrastructure/services/AuditService');
const ScheduleConflictService = require('../../../domain/services/ScheduleConflictService');
const { isUuid, validateClassroom, validateMeeting, validateStudent } = require('../../../domain/services/ClassroomValidation');

function withScheduleInfo(classroom) {
  let scheduleSlots = [];
  try {
    const schedule = ScheduleConflictService.validateSchedule(classroom.schedule);
    scheduleSlots = ScheduleConflictService.parseSchedule(schedule);
  } catch (error) {
    // Để trống bộ chọn nếu dữ liệu cũ sai, tránh tự gán ngày hoặc tiết khác.
    if (!(error instanceof ValidationError)) throw error;
  }
  return { ...classroom, scheduleSlots };
}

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
    return res.rows.map(withScheduleInfo);
  }
}

// Một kết quả cho mỗi sinh viên và đề thi. Đề chính thức lấy lần đầu,
// đề luyện tập lấy điểm cao nhất. Dùng cùng quy tắc cho cả ba bảng.
const classResults = `
  SELECT DISTINCT ON (qr.student_id, qr.quiz_id)
    qr.student_id, qr.quiz_id, qr.total_questions, qr.is_disqualified, qr.completed_at,
    CASE WHEN qr.is_disqualified THEN 0 ELSE qr.percentage END AS percentage,
    CASE WHEN qr.is_disqualified THEN 0 ELSE qr.score END AS score
  FROM quiz_results qr
  JOIN classroom_quizzes cq ON cq.quiz_id = qr.quiz_id
  JOIN classroom_students cs ON cs.classroom_id = cq.classroom_id AND cs.student_id = qr.student_id
  JOIN quizzes q ON q.id = qr.quiz_id
  WHERE cq.classroom_id = $1
  ORDER BY qr.student_id, qr.quiz_id,
    CASE WHEN q.quiz_type = 'practice' AND NOT qr.is_disqualified THEN qr.percentage ELSE 0 END DESC,
    qr.completed_at, qr.id
`;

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
        COALESCE(NULLIF(cs.student_code, ''), u.student_id, SUBSTRING(u.email FROM '^[0-9]+'), '') as student_code,
        COALESCE(NULLIF(cs.student_class, ''), '22T_DT1') as student_class,
        cs.status,
        cs.joined_at,
        COUNT(qr.quiz_id)::int as quizzes_taken,
        ROUND(AVG(qr.percentage)::numeric, 1) as average_score
      FROM classroom_students cs
      JOIN users u ON cs.student_id = u.id
      LEFT JOIN (${classResults}) qr ON qr.student_id = u.id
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
        COUNT(qr.student_id)::int as submission_count,
        ROUND(AVG(qr.percentage)::numeric, 1) as average_score
      FROM classroom_quizzes cq
      JOIN quizzes q ON cq.quiz_id = q.id
      LEFT JOIN (${classResults}) qr ON qr.quiz_id = q.id
      WHERE cq.classroom_id = $1
      GROUP BY q.id, q.title, q.difficulty, q.quiz_type, q.time_limit_minutes, q.is_adaptive, cq.assigned_at, cq.due_date
      ORDER BY cq.assigned_at DESC
    `, [classroomId]);

    return {
      classroom: withScheduleInfo(classroom),
      students: studentsRes.rows.map(row => {
        if (currentUser.role !== 'student' || row.student_id === currentUser.id) return row;
        return { ...row, email: null, quizzes_taken: null, average_score: null };
      }),
      quizzes: quizzesRes.rows
    };
  }
}

function requireClassManager(user) {
  if (!user || !['teacher', 'admin'].includes(user.role)) {
    throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền quản lý lịch học');
  }
}

async function loadManagedClass(run, id, user, lock = false) {
  const res = await run('SELECT * FROM classrooms WHERE id = $1' + (lock ? ' FOR UPDATE' : ''), [id]);
  const existing = res.rows[0];
  if (!existing) throw new NotFoundError('Không tìm thấy lớp học phần');
  if (user.role !== 'admin' && String(existing.teacher_id) !== String(user.id)) {
    throw new ForbiddenError('Bạn chỉ có quyền sửa lớp học phần do chính mình phụ trách');
  }
  return existing;
}

async function checkMeetings(run, meeting, teacherId, classroomId = null) {
  // Khi đổi lịch, kiểm tra cả các lớp khác mà sinh viên đang theo học.
  const res = await run(
    `SELECT c.id, c.name, c.code, c.schedule, c.room, c.semester, c.academic_year, c.teacher_id,
            u.name AS teacher_name, EXISTS (
              SELECT 1 FROM classroom_students a
              JOIN classroom_students b ON a.student_id = b.student_id
              WHERE a.classroom_id = $1 AND b.classroom_id = c.id
            ) AS shares_students
     FROM classrooms c JOIN users u ON c.teacher_id = u.id
     WHERE c.id IS DISTINCT FROM $1`, [classroomId]
  );
  const result = ScheduleConflictService.detectClassroomConflicts({
    ...meeting, teacherId, existingClassrooms: res.rows
  });
  if (classroomId) {
    const conflict = ScheduleConflictService.detectStudentConflict({
      newSchedule: meeting.schedule, semester: meeting.semester, academicYear: meeting.academicYear,
      enrolledClasses: res.rows.filter(c => c.shares_students)
    });
    if (conflict.hasConflict) {
      result.hasConflict = true;
      result.errors.push('Có sinh viên trùng lịch học với lớp ' + conflict.conflictingClass.code + ' vào ' + conflict.conflictingClass.schedule + '.');
    }
  }
  return result;
}

async function saveClassroom(input, classroomId = null) {
  const { currentUser } = input;
  // Kiểm tra đầu vào trước khi mở kết nối cho thao tác tạo mới.
  let data = classroomId ? null : validateClassroom(input);
  const client = await getClient();
  const run = client.query.bind(client);
  try {
    await run('BEGIN');
    let teacherId = currentUser.id;
    if (classroomId) {
      const old = await loadManagedClass(run, classroomId, currentUser, true);
      teacherId = old.teacher_id;
      const changes = Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined));
      data = validateClassroom({ ...old, subjectId: old.subject_id, academicYear: old.academic_year, ...changes });
    }

    const { name, code, description, semester, academicYear, subjectId, room, schedule } = data;
    // Hai thao tác lưu cùng giảng viên/phòng phải kiểm tra lịch lần lượt, kể cả khi cùng bấm lưu.
    const keys = ['teacher:' + teacherId];
    if (ScheduleConflictService.isPhysicalRoom(room)) keys.push('room:' + ScheduleConflictService.roomKey(room));
    for (const key of keys) {
      await run('SELECT pg_advisory_xact_lock(hashtext($1))', [key]);
    }
    const duplicate = await run('SELECT id FROM classrooms WHERE UPPER(TRIM(code)) = $1 AND id IS DISTINCT FROM $2', [code, classroomId]);
    if (duplicate.rows.length) throw new ConflictError('Mã lớp học phần ' + code + ' đã tồn tại trên hệ thống.');

    const check = await checkMeetings(run, data, teacherId, classroomId);
    if (check.hasConflict) throw new ConflictError(check.errors.join(' | '));

    const sql = classroomId
      ? `UPDATE classrooms SET name = $1, code = $2, description = $3, semester = $4, academic_year = $5,
            subject_id = $6, room = $7, schedule = $8, updated_at = CURRENT_TIMESTAMP WHERE id = $9 RETURNING *`
      : `INSERT INTO classrooms (name, code, description, semester, academic_year, subject_id, room, schedule, teacher_id)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`;
    const res = await run(sql, [name, code, description, semester, academicYear, subjectId, room, schedule, classroomId || teacherId]);
    await run('COMMIT');
    return res.rows[0];
  } catch (err) {
    await run('ROLLBACK');
    if (err.code === '23505') throw new ConflictError('Mã lớp học phần đã tồn tại trên hệ thống.');
    if (err.code === '23503' && err.constraint === 'classrooms_subject_id_fkey') {
      throw new ValidationError('Môn học liên kết không tồn tại.');
    }
    throw err;
  } finally {
    client.release();
  }
}

class CreateClassroomUseCase {
  async execute(input) {
    const { currentUser } = input;
    if (!currentUser || !['teacher', 'admin'].includes(currentUser.role)) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền tạo lớp học phần');
    }
    const classroom = await saveClassroom(input);
    const { name, code, room, schedule } = classroom;
    await AuditService.log({
      user: currentUser,
      action: 'CREATE_CLASSROOM',
      targetType: 'classroom',
      targetId: classroom.id,
      details: { name, code, room, schedule }
    });
    return classroom;
  }
}

class UpdateClassroomUseCase {
  async execute(input) {
    requireClassManager(input.currentUser);
    if (!input.classroomId) throw new ValidationError('Thiếu định danh lớp học phần.');
    return saveClassroom(input, input.classroomId);
  }
}

class CheckScheduleConflictUseCase {
  async execute({ teacherId, excludeClassId, currentUser, ...input }) {
    requireClassManager(currentUser);
    const meeting = validateMeeting(input);
    const existing = excludeClassId ? await loadManagedClass(query, excludeClassId, currentUser) : null;
    const targetTeacherId = existing?.teacher_id || (currentUser.role === 'admin' && teacherId) || currentUser.id;
    return checkMeetings(query, meeting, targetTeacherId, existing?.id);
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

    ScheduleConflictService.validateSchedule(classroom.schedule);
    const info = validateStudent({ studentCode, studentName, studentEmail, studentClass }, true);
    const cleanCode = info.studentId;
    const targetEmail = info.email || `${cleanCode}@sv1.dut.udn.vn`;

    // 1. Kiểm tra xem sinh viên đã có trong lớp học phần này chưa
    const existingEnrollment = await query(`
      SELECT * FROM classroom_students
      WHERE classroom_id = $1 AND ((student_code = $2 AND $2 != '') OR (student_id IN (
        SELECT id FROM users WHERE ((student_id = $2 OR username = $2) AND $2 != '') OR LOWER(email) = LOWER($3)
      )))
      LIMIT 1
    `, [classroomId, cleanCode, targetEmail]);

    if (existingEnrollment.rows.length > 0) {
      throw new ConflictError(`Sinh viên có MSSV "${cleanCode}" đã có sẵn trong lớp học phần này rồi.`);
    }

    // 2. Kiểm tra xem sinh viên đã có tài khoản trong DB chưa
    const userRes = await query(`
      SELECT * FROM users 
      WHERE (student_id = $1 AND $1 != '') 
         OR (username = $1 AND $1 != '') 
         OR LOWER(email) = LOWER($2) 
         OR LOWER(email) LIKE $3
      ORDER BY (CASE WHEN student_id = $1 THEN 1 WHEN LOWER(email) = LOWER($2) THEN 2 ELSE 3 END)
    `, [cleanCode, targetEmail, `${cleanCode}@%`]);
    let student = userRes.rows[0];
    if (userRes.rows.length > 1 || (student && student.role !== 'student') ||
        (cleanCode && student?.student_id && student.student_id !== cleanCode)) {
      throw new ValidationError('MSSV và email không khớp với tài khoản sinh viên.');
    }

    // Nếu chưa có, tự động tạo tài khoản Sinh viên DUT (mật khẩu lần đầu = MSSV theo quy chế)
    if (!student) {
      if (!cleanCode) throw new ValidationError('Email chưa có tài khoản. Vui lòng cấp phát bằng MSSV.');
      const defaultName = info.fullName || `Sinh viên DUT (${cleanCode})`;
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(cleanCode, salt);
      const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(targetEmail)}`;

      const insertRes = await query(`
        INSERT INTO users (name, email, username, student_id, password_hash, role, avatar, status, must_change_password)
        VALUES ($1, $2, $3, $3, $4, 'student', $5, 'active', true)
        RETURNING *
      `, [defaultName, targetEmail, cleanCode, passwordHash, avatarUrl]);
      student = insertRes.rows[0];

      await query(`
        INSERT INTO students (user_id, student_id, full_name)
        VALUES ($1, $2, $3)
        ON CONFLICT (student_id) DO UPDATE SET full_name = COALESCE(EXCLUDED.full_name, students.full_name)
      `, [student.id, cleanCode, defaultName]);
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

    const enrolledCode = cleanCode || student.student_id || targetEmail.split('@')[0];
    const enrolled = await query(`
      INSERT INTO classroom_students (classroom_id, student_id, student_code, student_class, status)
      VALUES ($1, $2, $3, $4, 'enrolled')
      ON CONFLICT DO NOTHING RETURNING student_id
    `, [classroomId, student.id, enrolledCode, info.studentClass]);
    if (!enrolled.rows.length) throw new ConflictError('Sinh viên đã có trong lớp.');

    return {
      success: true,
      message: `Đã thêm sinh viên ${student.name} (${student.email}) vào lớp "${classroom.name}" thành công`,
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        student_code: enrolledCode,
        student_class: info.studentClass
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

    ScheduleConflictService.validateSchedule(classroom.schedule);
    const addStudent = new AddStudentToClassroomUseCase();
    const errors = [];
    let addedCount = 0;
    for (const [index, row] of studentsList.entries()) {
      try {
        const student = validateStudent(row, true);
        await addStudent.execute({
          currentUser, classroomId, studentCode: student.studentId, studentName: student.fullName,
          studentEmail: student.email, studentClass: student.studentClass
        });
        addedCount++;
      } catch (error) {
        if (!(error instanceof ValidationError || error instanceof ConflictError)) throw error;
        errors.push(`Dòng ${index + 1} – ${error.message}`);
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

    if (!isUuid(quizId)) {
      throw new ValidationError('Vui lòng chọn đề thi hợp lệ.');
    }
    if (dueDate != null && (typeof dueDate !== 'string' || !Number.isFinite(Date.parse(dueDate)))) {
      throw new ValidationError('Hạn nộp bài không hợp lệ.');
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
        COALESCE(NULLIF(cs.student_code, ''), u.student_id, SUBSTRING(u.email FROM '^[0-9]+'), '') as student_code,
        COALESCE(NULLIF(cs.student_class, ''), '22T_DT1') as student_class
      FROM classroom_students cs
      JOIN users u ON cs.student_id = u.id
      WHERE cs.classroom_id = $1
      ORDER BY cs.student_code ASC, u.name ASC
    `, [classroomId]);
    const students = studentsRes.rows;

    // 4. Lấy kết quả thi của tất cả sinh viên trong lớp cho các đề thi này
    const resultsRes = await query(classResults, [classroomId]);
    const scoreMap = new Map(resultsRes.rows.map(row => [`${row.student_id}_${row.quiz_id}`, row]));

    // Xây dựng ma trận điểm (Grade Matrix — kèm cả Thang điểm 10 chuẩn đại học)
    const gradeMatrix = students.map(st => {
      const studentScores = {};
      let totalScore = 0;
      let completedCount = 0;

      quizzes.forEach(q => {
        const res = scoreMap.get(`${st.student_id}_${q.id}`);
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
