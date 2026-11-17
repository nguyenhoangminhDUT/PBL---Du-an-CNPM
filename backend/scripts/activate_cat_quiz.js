const { pool } = require('../src/infrastructure/database/postgres');

async function activateCatQuiz() {
  console.log('🔄 Đang kiểm tra và kích hoạt đề thi thích ứng CAT...');
  try {
    // 1. Tìm đề Clean Architecture & Design Patterns
    const cleanArchQuiz = await pool.query(
      "SELECT id, title FROM quizzes WHERE title ILIKE '%Clean Architecture%' LIMIT 1"
    );

    if (cleanArchQuiz.rows.length > 0) {
      const qId = cleanArchQuiz.rows[0].id;
      await pool.query(
        "UPDATE quizzes SET is_adaptive = true, min_questions = 8, max_questions = 15 WHERE id = $1",
        [qId]
      );
      console.log(`✅ Đã kích hoạt CAT cho đề: "${cleanArchQuiz.rows[0].title}" (ID: ${qId})`);
    }

    // 2. Tìm đề .NET 1 và cập nhật độ khó ngẫu nhiên cho câu hỏi để thuật toán Rasch 1PL chọn phong phú
    await pool.query(`
      UPDATE questions 
      SET difficulty_rating = CASE 
        WHEN difficulty = 'easy' THEN 950 
        WHEN difficulty = 'hard' THEN 1650 
        ELSE 1200 
      END
      WHERE difficulty_rating IS NULL OR difficulty_rating = 0
    `);

    console.log('✅ Đã cân chỉnh độ khó (Item Rating) cho ngân hàng câu hỏi!');

    const res = await pool.query("SELECT id, title, is_adaptive, min_questions, max_questions FROM quizzes WHERE is_adaptive = true");
    console.log('📋 Danh sách đề thi CAT hiện hành:');
    console.table(res.rows);

    process.exit(0);
  } catch (err) {
    console.error('❌ Lỗi kích hoạt CAT:', err.message);
    process.exit(1);
  }
}

activateCatQuiz();
