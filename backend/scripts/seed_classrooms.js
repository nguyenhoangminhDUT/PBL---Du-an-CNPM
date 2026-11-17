const { pool } = require('../src/infrastructure/database/postgres');

async function seedClassrooms() {
  const client = await pool.connect();
  try {
    console.log('Seeding Course Classes (Lớp học phần) & Student Rosters for DUT...');
    await client.query('BEGIN');

    // 1. Tìm giảng viên: mn@gmail.com (Nguyễn Hoàng Minh) hoặc teacher@pbl.edu.vn
    const teacherRes = await client.query("SELECT id, name, email FROM users WHERE role = 'teacher' ORDER BY created_at ASC");
    if (teacherRes.rows.length === 0) {
      throw new Error('Chưa có tài khoản Giảng viên trong cơ sở dữ liệu');
    }
    const teacher1 = teacherRes.rows.find(t => t.email === 'mn@gmail.com') || teacherRes.rows[0];
    const teacher2 = teacherRes.rows.find(t => t.email === 'teacher@pbl.edu.vn') || teacher1;

    // 2. Tìm môn học
    const subRes = await client.query("SELECT id, code, name FROM subjects");
    const subCnpm = subRes.rows.find(s => s.code === 'CNPM01') || subRes.rows[0];
    const subCsdl = subRes.rows.find(s => s.code === 'CSDL02') || subRes.rows[1] || subCnpm;

    // 3. Tạo 2 Lớp học phần mẫu:
    // Lớp 1: Công nghệ phần mềm (22.11)
    const class1Res = await client.query(`
      INSERT INTO classrooms (name, code, description, semester, academic_year, subject_id, room, schedule, teacher_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      ON CONFLICT (code) DO UPDATE SET 
        name = EXCLUDED.name,
        semester = EXCLUDED.semester,
        room = EXCLUDED.room,
        schedule = EXCLUDED.schedule
      RETURNING *
    `, [
      'Công nghệ phần mềm (Nhóm 1)',
      '22.11',
      'Lớp học phần thực hành & đồ án môn Công nghệ phần mềm. Áp dụng Clean Architecture & Agile Scrum.',
      'HK1 (2026-2027)',
      '2026-2027',
      subCnpm ? subCnpm.id : null,
      'F302',
      'Thứ 3 (Tiết 1-3)',
      teacher1.id
    ]);
    const class1 = class1Res.rows[0];

    // Lớp 2: Kiến trúc & Thiết kế Phần mềm (22.Nhóm 2)
    const class2Res = await client.query(`
      INSERT INTO classrooms (name, code, description, semester, academic_year, subject_id, room, schedule, teacher_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      ON CONFLICT (code) DO UPDATE SET 
        name = EXCLUDED.name,
        semester = EXCLUDED.semester,
        room = EXCLUDED.room,
        schedule = EXCLUDED.schedule
      RETURNING *
    `, [
      'Kiến trúc & Thiết kế Phần mềm (Nhóm 2)',
      '22.12',
      'Lớp học phần chuyên sâu về Design Patterns, Microservices và Computerized Adaptive Testing (CAT).',
      'HK1 (2026-2027)',
      '2026-2027',
      subCnpm ? subCnpm.id : null,
      'A204',
      'Thứ 5 (Tiết 7-9)',
      teacher1.id
    ]);
    const class2 = class2Res.rows[0];

    // 4. Danh sách sinh viên DUT mẫu chuẩn trường Bách Khoa ĐN
    const sampleStudents = [
      { code: '123230197', name: 'Nguyễn Hoàng Minh', email: '123230197@sv1.dut.udn.vn', lop: '22T_DT1' },
      { code: '123230198', name: 'Lê Thị Quỳnh Thy', email: '123230198@sv1.dut.udn.vn', lop: '22T_DT1' },
      { code: '123230199', name: 'Nguyễn Anh Khoa', email: '123230199@sv1.dut.udn.vn', lop: '22T_CLC2' },
      { code: '123230200', name: 'Phạm Thái Dương', email: '123230200@sv1.dut.udn.vn', lop: '22T_DT2' },
      { code: '123230201', name: 'Trần Văn Hùng', email: '123230201@sv1.dut.udn.vn', lop: '22T_DT1' },
      { code: '123230202', name: 'Hoàng Minh Tuấn', email: '123230202@sv1.dut.udn.vn', lop: '22T_CLC1' },
      { code: '123230203', name: 'Võ Thị Mai Lan', email: '123230203@sv1.dut.udn.vn', lop: '22T_DT2' },
      { code: '123230204', name: 'Đặng Quốc Huy', email: '123230204@sv1.dut.udn.vn', lop: '22T_CLC2' }
    ];

    const bcrypt = require('bcryptjs');
    const defaultSalt = await bcrypt.genSalt(10);
    const defaultPasswordHash = await bcrypt.hash('123456', defaultSalt);

    for (const st of sampleStudents) {
      // Tìm hoặc tạo user
      let uRes = await client.query('SELECT id FROM users WHERE email = $1', [st.email]);
      let studentId;
      if (uRes.rows.length === 0) {
        const ins = await client.query(`
          INSERT INTO users (name, email, password_hash, role, avatar, status)
          VALUES ($1, $2, $3, 'student', $4, 'active')
          RETURNING id
        `, [st.name, st.email, defaultPasswordHash, `https://api.dicebear.com/7.x/bottts/svg?seed=${st.email}`]);
        studentId = ins.rows[0].id;
      } else {
        studentId = uRes.rows[0].id;
      }

      // Thêm vào lớp 1 (22.11)
      await client.query(`
        INSERT INTO classroom_students (classroom_id, student_id, student_code, student_class, status)
        VALUES ($1, $2, $3, $4, 'enrolled')
        ON CONFLICT (classroom_id, student_id) DO UPDATE SET
          student_code = EXCLUDED.student_code,
          student_class = EXCLUDED.student_class
      `, [class1.id, studentId, st.code, st.lop]);

      // Thêm 5 sinh viên đầu vào lớp 2 (22.12)
      if (parseInt(st.code) <= 123230201) {
        await client.query(`
          INSERT INTO classroom_students (classroom_id, student_id, student_code, student_class, status)
          VALUES ($1, $2, $3, $4, 'enrolled')
          ON CONFLICT (classroom_id, student_id) DO UPDATE SET
            student_code = EXCLUDED.student_code,
            student_class = EXCLUDED.student_class
        `, [class2.id, studentId, st.code, st.lop]);
      }
    }

    // 5. Gán đề thi mẫu vào lớp học phần
    const quizRes = await client.query('SELECT id, title FROM quizzes LIMIT 3');
    if (quizRes.rows.length > 0) {
      for (const qz of quizRes.rows) {
        await client.query(`
          INSERT INTO classroom_quizzes (classroom_id, quiz_id, due_date)
          VALUES ($1, $2, NOW() + INTERVAL '14 days')
          ON CONFLICT (classroom_id, quiz_id) DO NOTHING
        `, [class1.id, qz.id]);
      }
      // Gán đề thích ứng CAT cho lớp 2
      await client.query(`
        INSERT INTO classroom_quizzes (classroom_id, quiz_id, due_date)
        VALUES ($1, $2, NOW() + INTERVAL '7 days')
        ON CONFLICT (classroom_id, quiz_id) DO NOTHING
      `, [class2.id, quizRes.rows[0].id]);
    }

    await client.query('COMMIT');
    console.log(`✅ Seeding Course Classes successfully!`);
    console.log(`   - Lớp 1: "${class1.name}" (${class1.code}) - Giảng viên: ${teacher1.name}`);
    console.log(`   - Lớp 2: "${class2.name}" (${class2.code}) - Giảng viên: ${teacher1.name}`);
    console.log(`   - Đã nạp ${sampleStudents.length} sinh viên DUT (@sv1.dut.udn.vn)`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Seeding error:', err.message);
  } finally {
    client.release();
    process.exit(0);
  }
}

seedClassrooms();
