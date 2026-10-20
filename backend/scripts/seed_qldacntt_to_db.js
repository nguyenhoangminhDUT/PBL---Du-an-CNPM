const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const isRemote = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost') && !process.env.DATABASE_URL.includes('127.0.0.1');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isRemote ? { rejectUnauthorized: false } : false
});

async function run() {
  console.log("=== NẠP DỮ LIỆU QUẢN LÝ DỰ ÁN CNTT VÀO POSTGRESQL ===");

  const dataPath = path.join(__dirname, '../data/quan_ly_du_an_cntt.json');
  if (!fs.existsSync(dataPath)) {
    console.error("❌ Không tìm thấy file backend/data/quan_ly_du_an_cntt.json. Vui lòng chạy node backend/scripts/scrape_qldacntt.js trước!");
    process.exit(1);
  }

  const quizSets = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  console.log(`✅ Đã tải ${quizSets.length} bộ đề từ JSON.`);

  const client = await pool.connect();
  try {
    // 1. Ensure Subject: Quản Lý Dự Án CNTT
    let sRes = await client.query("SELECT id FROM subjects WHERE name ILIKE '%Quản Lý Dự Án CNTT%' OR code = 'ITPM' LIMIT 1");
    let subjectId;
    if (sRes.rows.length === 0) {
      const insSub = await client.query(
        "INSERT INTO subjects (code, name, description) VALUES ($1, $2, $3) RETURNING id",
        ['ITPM', 'Quản Lý Dự Án CNTT', 'Ngân hàng đề thi trắc nghiệm Quản lý dự án Công nghệ thông tin chuẩn PMBOK & Agile']
      );
      subjectId = insSub.rows[0].id;
      console.log(`✅ Đã tạo môn học mới: Quản Lý Dự Án CNTT (ID: ${subjectId})`);
    } else {
      subjectId = sRes.rows[0].id;
      console.log(`ℹ️ Môn học đã tồn tại: Quản Lý Dự Án CNTT (ID: ${subjectId})`);
    }

    // 2. Insert each Quiz Set
    for (const qs of quizSets) {
      await client.query("BEGIN");

      let qCheck = await client.query("SELECT id FROM quizzes WHERE title = $1", [qs.title]);
      let quizId;
      if (qCheck.rows.length > 0) {
        quizId = qCheck.rows[0].id;
        await client.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);
        await client.query(
          "UPDATE quizzes SET description = $1, subject_id = $2, category = $3, difficulty = $4 WHERE id = $5",
          [
            `Bộ câu hỏi trắc nghiệm Quản lý dự án CNTT gồm ${qs.questions.length} câu có đáp án và giải thích chi tiết.`,
            subjectId,
            'Quản lý dự án CNTT',
            'medium',
            quizId
          ]
        );
      } else {
        const insQ = await client.query(
          `INSERT INTO quizzes (title, description, category, difficulty, duration_minutes, is_published, subject_id)
           VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
          [
            qs.title,
            `Bộ câu hỏi trắc nghiệm Quản lý dự án CNTT gồm ${qs.questions.length} câu có đáp án và giải thích chi tiết.`,
            'Quản lý dự án CNTT',
            'medium',
            45,
            true,
            subjectId
          ]
        );
        quizId = insQ.rows[0].id;
      }

      // Insert questions
      for (const q of qs.questions) {
        const optionsList = q.options.map(opt => `${opt.id}. ${opt.content}`);
        const correctAnswer = `${q.correct_answer_id}. ${q.correct_answer_content}`;

        await client.query(
          `INSERT INTO questions (quiz_id, text, options, correct_answer, explanation)
           VALUES ($1, $2, $3, $4, $5)`,
          [
            quizId,
            q.question_text,
            JSON.stringify(optionsList),
            correctAnswer,
            q.explanation || 'Không có giải thích chi tiết.'
          ]
        );
      }

      await client.query("COMMIT");
      console.log(`✅ [${qs.title}] Đã nạp ${qs.questions.length} câu hỏi.`);
    }

    console.log("\n🎉 NẠP TOÀN BỘ 15 BỘ ĐỀ VÀO DATABASE THÀNH CÔNG!");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Lỗi khi nạp dữ liệu:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

run();
