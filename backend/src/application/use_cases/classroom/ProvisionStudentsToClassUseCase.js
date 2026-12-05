const bcrypt = require('bcryptjs');
const { ForbiddenError, ValidationError, NotFoundError } = require('../../../domain/errors/DomainError');
const { query, getClient } = require('../../../infrastructure/database/postgres');
const SequentialStudentIdGenerator = require('../../../domain/services/SequentialStudentIdGenerator');
const ScheduleConflictService = require('../../../domain/services/ScheduleConflictService');

class ProvisionStudentsToClassUseCase {
  constructor({ userRepository } = {}) {
    this.userRepository = userRepository;
  }

  /**
   * Cấp phát tài khoản tự động và ghi danh sinh viên vào lớp học phần
   * @param {object} params
   * @param {string} params.classroomId - ID lớp học phần
   * @param {Array<{ studentId: string, fullName?: string, email?: string, studentClass?: string }>} params.items - Danh sách sinh viên
   * @param {object} params.currentUser - User đang thực hiện thao tác (Giảng viên hoặc Admin)
   */
  async execute({ classroomId, items, currentUser }) {
    if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới có quyền cấp phát và thêm sinh viên vào lớp');
    }

    const classRes = await query('SELECT * FROM classrooms WHERE id = $1', [classroomId]);
    if (classRes.rows.length === 0) {
      throw new NotFoundError('Không tìm thấy lớp học phần');
    }
    const classroom = classRes.rows[0];

    if (currentUser.role === 'teacher' && String(classroom.teacher_id) !== String(currentUser.id)) {
      throw new ForbiddenError('Bạn chỉ có quyền cấp phát sinh viên vào lớp học phần do chính mình phụ trách');
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw new ValidationError('Danh sách sinh viên tải lên hoặc tạo mới không hợp lệ hoặc đang trống');
    }

    const client = await getClient();
    let newProvisionedCount = 0;
    let existingEnrolledCount = 0;
    let alreadyInClassCount = 0;
    const errors = [];

    try {
      await client.query('BEGIN');

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const studentId = (item.studentId || item.studentCode || item.mssv || item.code || '').toString().trim();
        const rawFullName = (item.fullName || item.name || '').toString().trim() || null;
        const email = (item.email || '').toString().trim().toLowerCase() || null;
        const studentClass = (item.studentClass || item.lop || '22T_DT1').trim();

        // 1. Validate MSSV
        if (!SequentialStudentIdGenerator.isValidStudentId(studentId)) {
          errors.push(`Dòng ${i + 1}: MSSV "${studentId}" không hợp lệ (phải từ 8 đến 12 chữ số)`);
          continue;
        }

        // 2. Tìm kiếm sinh viên một cách triệt để (student_id, username, email trường hoặc email cá nhân)
        const dutEmail = `${studentId.toLowerCase()}@sv1.dut.udn.vn`;
        let userRes = await client.query(`
          SELECT * FROM users 
          WHERE student_id = $1 
             OR username = $1 
             OR LOWER(email) = $2
             OR LOWER(email) LIKE $3
          ORDER BY (CASE WHEN student_id = $1 THEN 1 WHEN LOWER(email) = $2 THEN 2 ELSE 3 END)
          LIMIT 1
        `, [studentId, dutEmail, `${studentId.toLowerCase()}@%`]);
        let studentUser = userRes.rows[0];

        if (!studentUser) {
          // Trường hợp 1: studentId chưa tồn tại -> Tự động cấp phát tài khoản mới
          const salt = await bcrypt.genSalt(10);
          const defaultPasswordHash = await bcrypt.hash(studentId, salt);
          const defaultAvatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(studentId)}`;
          const displayFullName = rawFullName || `Sinh viên DUT (${studentId})`;

          const insertUserRes = await client.query(`
            INSERT INTO users (
              name, email, username, student_id, password_hash, 
              role, avatar, status, must_change_password
            )
            VALUES ($1, $2, $3, $4, $5, 'student', $6, 'active', true)
            RETURNING *
          `, [displayFullName, email, studentId, studentId, defaultPasswordHash, defaultAvatar]);

          studentUser = insertUserRes.rows[0];

          // Tạo bản ghi trong bảng students
          await client.query(`
            INSERT INTO students (user_id, student_id, full_name)
            VALUES ($1, $2, $3)
            ON CONFLICT (student_id) DO UPDATE SET
              full_name = COALESCE(EXCLUDED.full_name, students.full_name)
          `, [studentUser.id, studentId, displayFullName]);

          newProvisionedCount++;
        } else {
          // Trường hợp 2: studentId đã tồn tại
          // Đồng bộ lại student_id/username nếu trước đây đang null
          if (!studentUser.student_id) {
            await client.query(
              'UPDATE users SET student_id = $1, username = COALESCE(username, $1) WHERE id = $2',
              [studentId, studentUser.id]
            );
            studentUser.student_id = studentId;
          }

          // Cập nhật họ tên nếu trước đó rỗng và lần này có cung cấp
          if (!studentUser.name && rawFullName) {
            await client.query('UPDATE users SET name = $1 WHERE id = $2', [rawFullName, studentUser.id]);
            await client.query(`
              INSERT INTO students (user_id, student_id, full_name)
              VALUES ($1, $2, $3)
              ON CONFLICT (student_id) DO UPDATE SET full_name = EXCLUDED.full_name
            `, [studentUser.id, studentId, rawFullName]);
          }
        }

        // 3. KIỂM TRA TRÙNG LẶP: Sinh viên này đã có trong lớp học phần này chưa?
        const alreadyEnrolledRes = await client.query(`
          SELECT * FROM classroom_students
          WHERE classroom_id = $1 AND (student_code = $2 OR student_id = $3)
          LIMIT 1
        `, [classroomId, studentId, studentUser.id]);

        if (alreadyEnrolledRes.rows.length > 0) {
          // Đã có sẵn trong lớp -> Cập nhật lớp sinh hoạt nếu có, KHÔNG thêm trùng dòng mới
          await client.query(`
            UPDATE classroom_students 
            SET student_code = $1, student_class = $2, status = 'enrolled'
            WHERE classroom_id = $3 AND student_id = $4
          `, [studentId, studentClass, classroomId, studentUser.id]);

          alreadyInClassCount++;
          errors.push(`MSSV ${studentId}: Sinh viên đã có sẵn trong lớp học phần này`);
          continue;
        }

        // 4. Kiểm tra trùng lịch học của sinh viên
        if (classroom.schedule) {
          const enrolledRes = await client.query(`
            SELECT c.id, c.name, c.code, c.schedule, c.room, c.semester, c.academic_year
            FROM classrooms c
            JOIN classroom_students cs ON c.id = cs.classroom_id
            WHERE cs.student_id = $1 AND c.id != $2
          `, [studentUser.id, classroomId]);

          const studentConflict = ScheduleConflictService.detectStudentConflict({
            studentId: studentId,
            studentName: studentUser.name || `MSSV ${studentId}`,
            newSchedule: classroom.schedule,
            semester: classroom.semester,
            academicYear: classroom.academic_year,
            enrolledClasses: enrolledRes.rows,
            excludeClassId: classroomId
          });

          if (studentConflict.hasConflict) {
            errors.push(`Dòng ${i + 1} (MSSV ${studentId}): ${studentConflict.error}`);
            continue;
          }
        }

        // 5. Ghi danh an toàn vào lớp học phần (Duy nhất 1 sinh viên / MSSV)
        await client.query(`
          INSERT INTO classroom_students (
            classroom_id, student_id, student_code, student_class, status
          )
          VALUES ($1, $2, $3, $4, 'enrolled')
          ON CONFLICT (classroom_id, student_code)
          DO UPDATE SET 
            student_id = EXCLUDED.student_id,
            student_class = EXCLUDED.student_class,
            status = 'enrolled'
        `, [
          classroomId,
          studentUser.id,
          studentId,
          studentClass
        ]);

        existingEnrolledCount++;
      }

      await client.query('COMMIT');

      let message = '';
      if (newProvisionedCount > 0) {
        message += `Đã cấp phát ${newProvisionedCount} tài khoản mới. `;
      }
      if (existingEnrolledCount > 0) {
        message += `Đã ghi danh ${existingEnrolledCount} sinh viên vào lớp. `;
      }
      if (alreadyInClassCount > 0) {
        message += `(${alreadyInClassCount} sinh viên đã có sẵn trong lớp).`;
      }
      if (!message) {
        message = 'Không có sinh viên mới nào được thêm vào lớp.';
      }

      return {
        success: true,
        totalCount: items.length,
        newProvisionedCount,
        existingEnrolledCount,
        alreadyInClassCount,
        errors,
        message: message.trim()
      };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }
}

module.exports = ProvisionStudentsToClassUseCase;
