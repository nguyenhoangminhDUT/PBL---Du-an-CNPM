const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const isRemote = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost') && !process.env.DATABASE_URL.includes('127.0.0.1');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || `postgresql://${process.env.DB_USER || 'postgres'}:${process.env.DB_PASSWORD || 'postgres'}@${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME || 'pbl_quiz_db'}`,
  ssl: isRemote ? { rejectUnauthorized: false } : false
});

async function batchInsertQuestionsAndOptions(client, quizId, questions, topicMap) {
  const BATCH_SIZE = 40;
  for (let b = 0; b < questions.length; b += BATCH_SIZE) {
    const chunk = questions.slice(b, b + BATCH_SIZE);
    
    // 1. Build multi-row insert for questions
    const qValues = [];
    const qParams = [];
    let pIdx = 1;

    for (let i = 0; i < chunk.length; i++) {
      const q = chunk[i];
      const topicId = topicMap[q.topic] || null;
      const order = b + i + 1;
      
      qParams.push(
        `($${pIdx}, $${pIdx+1}, $${pIdx+2}, 'single_choice', $${pIdx+3}, $${pIdx+4}, 45, 'medium', $${pIdx+5}, 'APPROVED')`
      );
      qValues.push(quizId, topicId, q.question, q.correct_index, q.explanation, order);
      pIdx += 6;
    }

    const qQuery = `
      INSERT INTO questions (quiz_id, topic_id, question_text, question_type, correct_answer_index, explanation, time_limit_seconds, difficulty, question_order, status)
      VALUES ${qParams.join(', ')}
      RETURNING id, question_order;
    `;

    const qRes = await client.query(qQuery, qValues);
    
    // Map order to questionId
    const orderToId = {};
    for (const row of qRes.rows) {
      orderToId[row.question_order] = row.id;
    }

    // 2. Build multi-row insert for options
    const optValues = [];
    const optParams = [];
    let oIdx = 1;

    for (let i = 0; i < chunk.length; i++) {
      const q = chunk[i];
      const order = b + i + 1;
      const questionId = orderToId[order];

      for (let oi = 0; oi < q.options.length; oi++) {
        const optText = q.options[oi];
        const isCorrect = oi === q.correct_index;

        optParams.push(`($${oIdx}, $${oIdx+1}, $${oIdx+2}, $${oIdx+3})`);
        optValues.push(questionId, oi, optText, isCorrect);
        oIdx += 4;
      }
    }

    if (optParams.length > 0) {
      const optQuery = `
        INSERT INTO question_options (question_id, option_index, option_text, is_correct)
        VALUES ${optParams.join(', ')};
      `;
      await client.query(optQuery, optValues);
    }
  }
}

async function seed() {
  console.log("=== BẮT ĐẦU SEED BỘ ĐỀ THI .NET / C# CHUẨN ĐH BÁCH KHOA DUT ===");
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Tạo hoặc lấy môn học: Lập trình .NET & C#
    let subRes = await client.query("SELECT id FROM subjects WHERE code = 'DOTNET' LIMIT 1");
    let subjectId;
    if (subRes.rows.length === 0) {
      const insSub = await client.query(
        "INSERT INTO subjects (code, name, description) VALUES ($1, $2, $3) RETURNING id",
        ['DOTNET', 'Lập trình .NET & C#', 'Môn học Lập trình .NET và C# - Khoa CNTT Trường ĐH Bách Khoa ĐN']
      );
      subjectId = insSub.rows[0].id;
    } else {
      subjectId = subRes.rows[0].id;
    }
    console.log("Subject ID:", subjectId);

    // 2. Lấy user admin/teacher làm creator
    const userRes = await client.query("SELECT id FROM users WHERE role ILIKE 'admin' OR role ILIKE 'teacher' ORDER BY role ASC LIMIT 1");
    const creatorId = userRes.rows.length > 0 ? userRes.rows[0].id : '11111111-1111-1111-1111-111111111111';

    // 3. Đọc dữ liệu câu hỏi từ JSON files
    const test1Path = path.join(__dirname, '../data/net_csharp_test1_comprehensive.json');
    const test2Path = path.join(__dirname, '../data/net_csharp_test2_ef.json');
    const test1Questions = JSON.parse(fs.readFileSync(test1Path, 'utf8'));
    const test2Questions = JSON.parse(fs.readFileSync(test2Path, 'utf8'));

    // 4. Khởi tạo Topics
    const topicNames = [
      'Introduction to .NET',
      'C# Fundamental',
      'OOP C#',
      'Exception',
      'Generic Programming',
      'Interface',
      'Delegate & Event',
      'Interface & Collection',
      'ADO.NET',
      '3 Layers',
      'Entity Framework & LINQ',
      'Entity Framework'
    ];

    const topicMap = {};
    for (const tn of topicNames) {
      let tRes = await client.query("SELECT id FROM topics WHERE subject_id = $1 AND name = $2 LIMIT 1", [subjectId, tn]);
      if (tRes.rows.length === 0) {
        const insT = await client.query(
          "INSERT INTO topics (subject_id, name, description) VALUES ($1, $2, $3) RETURNING id",
          [subjectId, tn, `Chuyên đề ${tn} trong Lập trình .NET / C#`]
        );
        topicMap[tn] = insT.rows[0].id;
      } else {
        topicMap[tn] = tRes.rows[0].id;
      }
    }

    // 5. Tạo TEST 1: Đề ôn tập 1 (Đầy đủ C#, ADO.NET, EF & LINQ)
    const test1Title = "Đề ôn tập .NET 1: Tổng hợp C# Fundamental, OOP, Exception, Interface, ADO.NET & Entity Framework (DUT)";
    let qz1Res = await client.query("SELECT id FROM quizzes WHERE title ILIKE $1", ['%Đề% .NET 1%']);
    let qz1Id;
    if (qz1Res.rows.length === 0) {
      const insQz1 = await client.query(
        `INSERT INTO quizzes (title, description, category, difficulty, time_limit_minutes, is_published, subject_id, created_by, quiz_type)
         VALUES ($1, $2, $3, $4, $5, true, $6, $7, $8) RETURNING id`,
        [
          test1Title,
          "Đề ôn tập trắc nghiệm toàn diện môn Lập trình .NET & C# bao gồm: Kiến trúc .NET, Cú pháp cơ bản, Hướng đối tượng OOP, Xử lý ngoại lệ, Interface, Delegate & Event, ADO.NET, Kiến trúc 3 lớp, Entity Framework & LINQ. Có đáp án và giải thích chi tiết ngay sau mỗi câu.",
          "Lập trình .NET",
          "medium",
          60,
          subjectId,
          creatorId,
          "practice"
        ]
      );
      qz1Id = insQz1.rows[0].id;
    } else {
      qz1Id = qz1Res.rows[0].id;
      await client.query(
        `UPDATE quizzes SET is_published = true, category = 'Lập trình .NET', time_limit_minutes = 60, quiz_type = 'practice', title = $1, description = $2 WHERE id = $3`,
        [
          test1Title,
          "Đề ôn tập trắc nghiệm toàn diện môn Lập trình .NET & C# bao gồm: Kiến trúc .NET, Cú pháp cơ bản, Hướng đối tượng OOP, Xử lý ngoại lệ, Interface, Delegate & Event, ADO.NET, Kiến trúc 3 lớp, Entity Framework & LINQ. Có đáp án và giải thích chi tiết ngay sau mỗi câu.",
          qz1Id
        ]
      );
    }

    // Xóa câu hỏi cũ của quiz 1
    await client.query("DELETE FROM questions WHERE quiz_id = $1", [qz1Id]);

    // Batch insert 277 câu hỏi và options cho TEST 1
    console.log(`Đang nạp nhanh ${test1Questions.length} câu hỏi vào Test 1...`);
    await batchInsertQuestionsAndOptions(client, qz1Id, test1Questions, topicMap);
    console.log(` Đã nạp thành công ${test1Questions.length} câu hỏi vào Test 1.`);

    // 6. Tạo TEST 2: Đề ôn tập 2 (Entity Framework)
    const test2Title = "Đề ôn tập .NET 2: Chuyên đề Entity Framework & LINQ to Entities (DUT)";
    let qz2Res = await client.query("SELECT id FROM quizzes WHERE title ILIKE $1", ['%Đề% .NET 2%']);
    let qz2Id;
    if (qz2Res.rows.length === 0) {
      const insQz2 = await client.query(
        `INSERT INTO quizzes (title, description, category, difficulty, time_limit_minutes, is_published, subject_id, created_by, quiz_type)
         VALUES ($1, $2, $3, $4, $5, true, $6, $7, $8) RETURNING id`,
        [
          test2Title,
          "Đề ôn tập trắc nghiệm chuyên sâu về Entity Framework (EF6 / EF Core): Kiến trúc DbContext, ChangeTracker, Code-First, Migrations, Fluent API cấu hình quan hệ và LINQ to Entities. Có đáp án và giải thích chi tiết ngay sau mỗi câu.",
          "Lập trình .NET",
          "hard",
          30,
          subjectId,
          creatorId,
          "practice"
        ]
      );
      qz2Id = insQz2.rows[0].id;
    } else {
      qz2Id = qz2Res.rows[0].id;
      await client.query(
        `UPDATE quizzes SET is_published = true, category = 'Lập trình .NET', time_limit_minutes = 30, quiz_type = 'practice', title = $1 WHERE id = $2`,
        [test2Title, qz2Id]
      );
    }

    // Xóa câu hỏi cũ của quiz 2
    await client.query("DELETE FROM questions WHERE quiz_id = $1", [qz2Id]);

    // Batch insert câu hỏi và options cho TEST 2
    console.log(`Đang nạp ${test2Questions.length} câu hỏi vào Test 2...`);
    await batchInsertQuestionsAndOptions(client, qz2Id, test2Questions, topicMap);
    console.log(` Đã nạp thành công ${test2Questions.length} câu hỏi vào Test 2.`);

    await client.query("COMMIT");
    console.log("=== HOÀN TẤT SEED TOÀN BỘ 2 BỘ ĐỀ VÀO DATABASE THÀNH CÔNG ===");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Lỗi khi seed:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

if (require.main === module) {
  seed();
}

module.exports = seed;
