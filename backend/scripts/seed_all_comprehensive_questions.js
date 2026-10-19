const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const isRemote = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost') && !process.env.DATABASE_URL.includes('127.0.0.1');

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: isRemote ? { rejectUnauthorized: false } : false
    })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'pbl_quiz_db',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres'
    });

async function run() {
  console.log("=== BẮT ĐẦU NẠP DỮ LIỆU ĐỀ THI VÀ PHÂN LOẠI CHÍNH XÁC VÀO CSDL ===");

  // 1. Load verified 150 unique questions from all_comprehensive_questions.json
  const allOutputPath = path.join(__dirname, '../data/all_comprehensive_questions.json');
  if (!fs.existsSync(allOutputPath)) {
    console.error("❌ Không tìm thấy file backend/data/all_comprehensive_questions.json. Vui lòng chạy classify_questions_accurately.js trước!");
    process.exit(1);
  }

  const uniqueQuestions = JSON.parse(fs.readFileSync(allOutputPath, 'utf8'));
  console.log(`✅ Đã tải ${uniqueQuestions.length} câu hỏi độc bản đã được phân loại chuẩn xác.`);

  // 2. Ensure Subject in PostgreSQL
  let subjectRes = await pool.query("SELECT id FROM subjects WHERE name ILIKE '%Công Nghệ Phần Mềm%' LIMIT 1");
  let subjectId;
  if (subjectRes.rows.length === 0) {
    const sIns = await pool.query(
      "INSERT INTO subjects (code, name, description) VALUES ($1, $2, $3) RETURNING id",
      ['SE', 'Công Nghệ Phần Mềm', 'Môn học Công nghệ phần mềm - ĐHBK Đà Nẵng']
    );
    subjectId = sIns.rows[0].id;
  } else {
    subjectId = subjectRes.rows[0].id;
  }

  // 3. Ensure Topics (SE1 to SE5)
  const topicDefs = [
    { code: 'SE1', name: 'SE1: Tổng quan Công nghệ phần mềm', desc: 'Lịch sử, khủng hoảng phần mềm, tiêu chí chất lượng và chi phí vòng đời' },
    { code: 'SE2', name: 'SE2: Quản lý dự án & Các mô hình phát triển phần mềm', desc: 'Thác nước, Bản mẫu, Chữ V, Xoắn ốc, Agile/Scrum, WBS, Lập lịch, Quản lý rủi ro, SCM' },
    { code: 'SE3', name: 'SE3: Phân tích & Đặc tả yêu cầu phần mềm', desc: 'Yêu cầu chức năng, phi chức năng, miền, đặc tả SRS chuẩn IEEE 830/29148 và Use Case' },
    { code: 'SE4', name: 'SE4: Thiết kế phần mềm & Kiến trúc hệ thống', desc: 'Thiết kế mô-đun, Cohesion, Coupling, Mẫu kiến trúc MVC, Phân lớp, Repository, Client-server, UI/UX' },
    { code: 'SE5', name: 'SE5: Lập trình & Kiểm thử phần mềm', desc: 'Verification & Validation (Boehm), Unit/Integration/System test, Kiểm thử Hộp đen (Biên, Tương đương), Hộp trắng (ĐTLĐK, Cyclomatic)' }
  ];

  const topicMap = {};
  for (const t of topicDefs) {
    let tRes = await pool.query("SELECT id FROM topics WHERE subject_id = $1 AND (name ILIKE $2 OR name ILIKE $3) LIMIT 1", [subjectId, `%${t.code}%`, `%${t.name}%`]);
    if (tRes.rows.length === 0) {
      let ins = await pool.query(
        "INSERT INTO topics (subject_id, name, description) VALUES ($1, $2, $3) RETURNING id",
        [subjectId, t.name, t.desc]
      );
      topicMap[t.code] = ins.rows[0].id;
    } else {
      topicMap[t.code] = tRes.rows[0].id;
    }
  }
  console.log("Topic Map:", topicMap);

  // 4. Get Creator User (fallback if not present)
  let creatorId;
  const userRes = await pool.query("SELECT id FROM users WHERE role IN ('admin', 'teacher') LIMIT 1");
  if (userRes.rows.length > 0) {
    creatorId = userRes.rows[0].id;
  } else {
    const insUser = await pool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id",
      ['TS. Nguyễn Văn Thầy', 'teacher@pbl.edu.vn', '$2a$12$iOMSXDOqLyFMUl8C.U/mI.SSPYlER4Xre6FYnsquXupr6I28U2we6', 'teacher']
    );
    creatorId = insUser.rows[0].id;
  }

  // 5. Group questions by topic & exam scope
  const se1Questions = [];
  const se2Questions = [];
  const se3Questions = [];
  const se4Questions = [];
  const se5Questions = [];
  const midtermQuestions = []; // SE1 + SE2 + SE3
  const easyQuestions = [];
  const hardQuestions = [];

  for (const q of uniqueQuestions) {
    const tCode = q.topic_code ? q.topic_code.toUpperCase() : 'SE1';

    if (tCode === 'SE1') {
      se1Questions.push(q);
      midtermQuestions.push(q);
    } else if (tCode === 'SE2') {
      se2Questions.push(q);
      midtermQuestions.push(q);
    } else if (tCode === 'SE3') {
      se3Questions.push(q);
      midtermQuestions.push(q);
    } else if (tCode === 'SE4') {
      se4Questions.push(q);
    } else if (tCode === 'SE5') {
      se5Questions.push(q);
    }

    if (q.difficulty === 'easy') easyQuestions.push(q);
    else if (q.difficulty === 'hard') hardQuestions.push(q);
  }

  console.log(`\nPhân bổ câu hỏi sau khi phân loại chính xác:
  - SE1 (Tổng quan & Khủng hoảng PM): ${se1Questions.length} câu [Giữa kỳ]
  - SE2 (Quản lý dự án & Mô hình phát triển): ${se2Questions.length} câu [Giữa kỳ]
  - SE3 (Phân tích & Đặc tả yêu cầu): ${se3Questions.length} câu [Giữa kỳ]
  - SE4 (Thiết kế & Kiến trúc phần mềm): ${se4Questions.length} câu [Cuối kỳ]
  - SE5 (Lập trình & Kiểm thử phần mềm): ${se5Questions.length} câu [Cuối kỳ]
  -------------------------------------------------------------
  => TỔNG CỘNG BỘ ĐỀ ÔN GIỮA KỲ (SE1, SE2, SE3): ${midtermQuestions.length} câu
  => TỔNG CỘNG BỘ ĐỀ TOÀN DIỆN (SE1 -> SE5): ${uniqueQuestions.length} câu
  - Mức Dễ (Easy): ${easyQuestions.length} câu
  - Mức Khó (Hard): ${hardQuestions.length} câu`);

  // 6. Define Quizzes
  const quizzesToCreate = [
    {
      title: 'Ôn Thi Giữa Kỳ Công Nghệ Phần Mềm (Trọng Tâm SE1, SE2, SE3)',
      description: `Đề thi ôn tập trọng tâm giữa kỳ bao gồm ${midtermQuestions.length} câu hỏi thực tế chỉ tập trung vào 3 chuyên đề: SE1 (Tổng quan & Khủng hoảng PM), SE2 (Quản lý dự án & Các mô hình phát triển phần mềm), SE3 (Phân tích & Đặc tả yêu cầu phần mềm). Hỗ trợ chấm điểm và giải thích tức thì (Instant Feedback).`,
      category: 'Công nghệ phần mềm',
      difficulty: 'medium',
      topic_id: null,
      questions: midtermQuestions
    },
    {
      title: 'Ôn Thi Cuối Kỳ Toàn Diện - Công Nghệ Phần Mềm (Trọn Bộ 133 Câu SE1-SE5)',
      description: `Ngân hàng đầy đủ ${uniqueQuestions.length} câu hỏi trắc nghiệm ôn thi cuối kỳ độc bản từ DOCX và đề thi thực tế (SE1, SE2, SE3, SE4, SE5). Có giải thích chi tiết tức thì từng câu.`,
      category: 'Công nghệ phần mềm',
      difficulty: 'medium',
      topic_id: null,
      questions: uniqueQuestions
    },
    {
      title: 'Chuyên Đề SE1: Tổng Quan & Khủng Hoảng Phần Mềm (Ôn Giữa Kỳ)',
      description: 'Lịch sử phát triển, nguyên nhân khủng hoảng phần mềm, tam giác chi phí/chất lượng/thời gian, các đặc tính của phần mềm và 7 nguyên tắc cơ bản.',
      category: 'Công nghệ phần mềm',
      difficulty: 'easy',
      topic_id: topicMap['SE1'],
      questions: se1Questions
    },
    {
      title: 'Chuyên Đề SE2: Quản Lý Dự Án & Các Mô Hình Phát Triển (Ôn Giữa Kỳ)',
      description: 'Thác nước (Waterfall), Bản mẫu (Prototype), Chữ V, Xoắn ốc (Spiral), Lặp tăng dần (Incremental), Agile/Scrum, WBS, Lập lịch và Quản lý rủi ro.',
      category: 'Công nghệ phần mềm',
      difficulty: 'medium',
      topic_id: topicMap['SE2'],
      questions: se2Questions
    },
    {
      title: 'Chuyên Đề SE3: Phân Tích & Đặc Tả Yêu Cầu Phần Mềm (Ôn Giữa Kỳ)',
      description: 'Yêu cầu chức năng vs phi chức năng, yêu cầu miền ứng dụng, kỹ thuật thu thập khơi mở (Elicitation), tài liệu đặc tả SRS chuẩn IEEE 830/29148 và biểu đồ Use Case.',
      category: 'Công nghệ phần mềm',
      difficulty: 'medium',
      topic_id: topicMap['SE3'],
      questions: se3Questions
    },
    {
      title: 'Chuyên Đề SE4: Thiết Kế Phần Mềm & Kiến Trúc Hệ Thống (Ôn Cuối Kỳ)',
      description: 'Thiết kế mô-đun, độ gắn kết Cohesion, độ ghép nối Coupling, mô hình 4+1 View, các mẫu kiến trúc MVC, Phân lớp, Kho lưu trữ, Client-Server và thiết kế giao diện UI/UX.',
      category: 'Công nghệ phần mềm',
      difficulty: 'hard',
      topic_id: topicMap['SE4'],
      questions: se4Questions
    },
    {
      title: 'Chuyên Đề SE5: Lập Trình & Kiểm Thử Phần Mềm (Ôn Cuối Kỳ)',
      description: 'Kiểm chứng & Xác nhận (Boehm: Verification vs Validation), các cấp độ Unit/Integration/System/Regression, kỹ thuật Hộp đen (Biên, Tương đương), Hộp trắng (ĐTLĐK, Cyclomatic).',
      category: 'Công nghệ phần mềm',
      difficulty: 'hard',
      topic_id: topicMap['SE5'],
      questions: se5Questions
    },
    {
      title: 'Luyện Đề Nâng Cao (Hard Mode) - Chinh Phục Điểm 9-10',
      description: 'Tuyển tập các câu hỏi tình huống phức tạp, bẫy trắc nghiệm phân hóa cao dành cho sinh viên hướng tới điểm 9-10.',
      category: 'Công nghệ phần mềm',
      difficulty: 'hard',
      topic_id: null,
      questions: hardQuestions
    },
    {
      title: 'Luyện Đề Căn Bản (Easy Mode) - Nắm Chắc Khái Niệm Nền Tảng',
      description: 'Các câu hỏi định nghĩa cốt lõi, khái niệm nền tảng giúp củng cố kiến thức gốc vững chắc.',
      category: 'Công nghệ phần mềm',
      difficulty: 'easy',
      topic_id: null,
      questions: easyQuestions
    }
  ];

  const client = await pool.connect();
  try {
    for (const qz of quizzesToCreate) {
      if (qz.questions.length === 0) continue;

      await client.query("BEGIN");

      const qzCheck = await client.query("SELECT id FROM quizzes WHERE title = $1", [qz.title]);
      let quizId;
      if (qzCheck.rows.length > 0) {
        quizId = qzCheck.rows[0].id;
        await client.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);
        await client.query(
          "UPDATE quizzes SET description = $1, difficulty = $2, topic_id = $3 WHERE id = $4",
          [qz.description, qz.difficulty, qz.topic_id, quizId]
        );
        console.log(`\nCập nhật đề thi có sẵn: "${qz.title}" (${quizId})`);
      } else {
        const qzIns = await client.query(
          `INSERT INTO quizzes (
            title, description, category, difficulty, subject_id, topic_id, created_by,
            is_published, time_limit_minutes, shuffle_questions, shuffle_options
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, true, 0, false, false) RETURNING id`,
          [qz.title, qz.description, qz.category, qz.difficulty, subjectId, qz.topic_id, creatorId]
        );
        quizId = qzIns.rows[0].id;
        console.log(`\nTạo mới đề thi: "${qz.title}" (${quizId})`);
      }

      let qOrder = 1;
      for (const q of qz.questions) {
        const tCode = q.topic_code ? q.topic_code.toUpperCase() : 'SE1';
        const questionTopicId = topicMap[tCode] || topicMap['SE1'];
        const diff = q.difficulty || 'medium';

        const qIns = await client.query(
          `INSERT INTO questions (
            quiz_id, topic_id, question_text, question_type, correct_answer_index,
            explanation, difficulty, status, image_url, question_order, time_limit_seconds
          ) VALUES ($1, $2, $3, 'single_choice', $4, $5, $6, 'APPROVED', $7, $8, 60) RETURNING id`,
          [quizId, questionTopicId, q.question_text, q.correct_answer_index, q.explanation, diff, q.imageUrl || null, qOrder++]
        );
        const questionId = qIns.rows[0].id;

        if (q.options && q.options.length > 0) {
          const optValues = [];
          const optParams = [];
          for (let oIdx = 0; oIdx < q.options.length; oIdx++) {
            const isCorrect = oIdx === q.correct_answer_index;
            const base = oIdx * 4;
            optValues.push(`($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4})`);
            optParams.push(questionId, oIdx, q.options[oIdx], isCorrect);
          }
          await client.query(
            `INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES ${optValues.join(', ')}`,
            optParams
          );
        }
      }

      await client.query("COMMIT");
      console.log(`  -> Đã nạp ${qz.questions.length} câu hỏi vào đề "${qz.title}"`);
    }
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }

  console.log("\n🎉 HOÀN THÀNH SEEDING TOÀN DIỆN CSDL!");
  await pool.end();
}

run().catch(err => {
  console.error("❌ Lỗi Seeding:", err);
  pool.end();
  process.exit(1);
});
