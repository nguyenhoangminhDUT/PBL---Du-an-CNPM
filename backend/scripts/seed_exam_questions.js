const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'pbl_quiz_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres'
});

async function seed() {
  const dataPath = path.join(__dirname, '../data/standardized_questions.json');
  if (!fs.existsSync(dataPath)) {
    console.error("Standardized questions file not found!");
    process.exit(1);
  }

  const rawQuestions = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  console.log(`Loaded ${rawQuestions.length} standardized questions.`);

  // 1. Get or create Subject: Công Nghệ Phần Mềm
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
  console.log("Subject ID:", subjectId);

  // 2. Create or get Topics: SE1, SE2, SE3
  const topicMap = {};
  const topicDefs = [
    { code: 'SE1', name: 'SE1: Tổng quan Công nghệ phần mềm', desc: 'Lịch sử, khủng hoảng phần mềm, tiêu chí chất lượng và 7 nguyên tắc cơ bản' },
    { code: 'SE2', name: 'SE2: Các mô hình phát triển phần mềm', desc: 'Thác nước, Bản mẫu, Chữ V, Xoắn ốc, Lặp tăng dần, RUP và Cleanroom' },
    { code: 'SE3', name: 'SE3: Phân tích & Đặc tả yêu cầu', desc: 'Yêu cầu chức năng, phi chức năng, miền, đặc tả IEEE và thẩm định yêu cầu' }
  ];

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

  // 3. Get admin or teacher user as creator
  const userRes = await pool.query("SELECT id FROM users WHERE role IN ('admin', 'teacher') LIMIT 1");
  if (userRes.rows.length === 0) {
    console.error("No admin or teacher found in users table!");
    process.exit(1);
  }
  const creatorId = userRes.rows[0].id;
  console.log("Creator User ID:", creatorId);

  // 4. Group questions
  const se1Questions = rawQuestions.filter(q => (q.topic_code || '').toUpperCase().includes('SE1'));
  const se2Questions = rawQuestions.filter(q => (q.topic_code || '').toUpperCase().includes('SE2'));
  const se3Questions = rawQuestions.filter(q => (q.topic_code || '').toUpperCase().includes('SE3') || (!q.topic_code?.includes('SE1') && !q.topic_code?.includes('SE2')));
  const easyQuestions = rawQuestions.filter(q => q.difficulty === 'easy');
  const hardQuestions = rawQuestions.filter(q => q.difficulty === 'hard');

  console.log(`Statistics:
  - SE1: ${se1Questions.length} câu
  - SE2: ${se2Questions.length} câu
  - SE3: ${se3Questions.length} câu
  - Easy: ${easyQuestions.length} câu
  - Hard: ${hardQuestions.length} câu`);

  // Quizzes definition
  const quizzesToCreate = [
    {
      title: 'Ôn Thi Giữa Kỳ CNPM - Toàn diện SE1, SE2 & SE3 (Chế độ Ôn tập & Thi)',
      description: 'Tổng hợp đầy đủ các câu hỏi trắc nghiệm đề thi thực tế môn Công nghệ phần mềm (SE1, SE2, SE3). Hỗ trợ chế độ ôn tập hiển thị ngay Đúng/Sai và giải thích chi tiết từng câu theo giáo trình.',
      category: 'Công nghệ phần mềm',
      difficulty: 'medium',
      topic_id: null,
      questions: rawQuestions
    },
    {
      title: 'Chuyên Đề SE1: Tổng Quan & Khủng Hoảng Phần Mềm',
      description: 'Bộ câu hỏi chuyên sâu về lịch sử phát triển máy tính, nguyên nhân khủng hoảng phần mềm, 12 tiêu chí chất lượng và 7 nguyên tắc công nghệ phần mềm.',
      category: 'Công nghệ phần mềm',
      difficulty: 'easy',
      topic_id: topicMap['SE1'],
      questions: se1Questions
    },
    {
      title: 'Chuyên Đề SE2: Các Mô Hình Phát Triển Phần Mềm',
      description: 'Ôn tập chi tiết về Thác nước (Waterfall), Bản mẫu (Prototype), Chữ V, Xoắn ốc (Spiral), Gia tăng (Incremental), RUP và Mô hình hình thức (Cleanroom).',
      category: 'Công nghệ phần mềm',
      difficulty: 'medium',
      topic_id: topicMap['SE2'],
      questions: se2Questions
    },
    {
      title: 'Chuyên Đề SE3: Phân Tích & Đặc Tả Yêu Cầu Phần Mềm',
      description: 'Các dạng câu hỏi về yêu cầu chức năng, phi chức năng, yêu cầu miền, kỹ thuật thu thập, thẩm định yêu cầu và tài liệu đặc tả SRS theo chuẩn IEEE.',
      category: 'Công nghệ phần mềm',
      difficulty: 'hard',
      topic_id: topicMap['SE3'],
      questions: se3Questions
    },
    {
      title: 'Luyện Đề Nâng Cao (Hard Mode) - Chinh Phục Điểm 9-10',
      description: 'Tập hợp các câu hỏi vận dụng cao, bẫy trắc nghiệm phổ biến và so sánh đa chiều giữa các phương pháp kỹ nghệ phần mềm.',
      category: 'Công nghệ phần mềm',
      difficulty: 'hard',
      topic_id: null,
      questions: hardQuestions
    },
    {
      title: 'Luyện Đề Căn Bản (Easy Mode) - Nắm Chắc Khái Niệm Nền Tảng',
      description: 'Các câu hỏi nhận biết khái niệm, định nghĩa và đặc trưng căn bản giúp sinh viên lấy trọn điểm lý thuyết.',
      category: 'Công nghệ phần mềm',
      difficulty: 'easy',
      topic_id: null,
      questions: easyQuestions
    }
  ];

  for (const qz of quizzesToCreate) {
    if (qz.questions.length === 0) continue;

    // Check if quiz title exists
    const qzCheck = await pool.query("SELECT id FROM quizzes WHERE title = $1", [qz.title]);
    let quizId;
    if (qzCheck.rows.length > 0) {
      quizId = qzCheck.rows[0].id;
      // Delete old questions to re-seed cleanly
      await pool.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);
      console.log(`Re-seeding existing quiz: "${qz.title}" (${quizId})`);
    } else {
      const qzIns = await pool.query(
        `INSERT INTO quizzes (
          title, description, category, difficulty, subject_id, topic_id, created_by,
          is_published, time_limit_minutes, shuffle_questions, shuffle_options
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, true, 0, false, false) RETURNING id`,
        [qz.title, qz.description, qz.category, qz.difficulty, subjectId, qz.topic_id, creatorId]
      );
      quizId = qzIns.rows[0].id;
      console.log(`Created new quiz: "${qz.title}" (${quizId})`);
    }

    // Insert questions and options
    let qOrder = 1;
    for (const q of qz.questions) {
      const tCode = q.topic_code ? q.topic_code.toUpperCase() : 'SE3';
      const questionTopicId = topicMap[tCode] || topicMap['SE3'];
      const diff = q.difficulty || 'medium';

      const qIns = await pool.query(
        `INSERT INTO questions (
          quiz_id, topic_id, question_text, question_type, correct_answer_index,
          explanation, difficulty, status, question_order, time_limit_seconds
        ) VALUES ($1, $2, $3, 'single_choice', $4, $5, $6, 'APPROVED', $7, 60) RETURNING id`,
        [quizId, questionTopicId, q.question_text, q.correct_answer_index, q.explanation, diff, qOrder++]
      );
      const questionId = qIns.rows[0].id;

      // Insert options
      for (let oIdx = 0; oIdx < q.options.length; oIdx++) {
        const isCorrect = oIdx === q.correct_answer_index;
        await pool.query(
          `INSERT INTO question_options (question_id, option_index, option_text, is_correct)
           VALUES ($1, $2, $3, $4)`,
          [questionId, oIdx, q.options[oIdx], isCorrect]
        );
      }
    }
    console.log(`  -> Inserted ${qz.questions.length} questions into "${qz.title}"`);
  }

  console.log("\nSEEDING COMPLETED SUCCESSFULLY!");
  await pool.end();
}

seed().catch(err => {
  console.error("Seeding error:", err);
  pool.end();
  process.exit(1);
});
