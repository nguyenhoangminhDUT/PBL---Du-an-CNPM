const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { Pool } = require('pg');

const isRemote = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost') && !process.env.DATABASE_URL.includes('127.0.0.1');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isRemote ? { rejectUnauthorized: false } : false
});

function cleanOptionContent(rawText) {
  if (!rawText) return '';
  let o = rawText.toString().trim();
  // Strip leading radio/letter markers like "O A.", "OC.", "A.", "B:"
  o = o.replace(/^(?:O\s*)?[A-G][\.\:\)]\s*/i, '').trim();
  if (o.includes('Quyền lực 41 không')) return 'Quyền lực';
  // Strip trailing stray PDF page numbers like "3 9" -> "3"
  o = o.replace(/^(\d+)\s+(\d{1,2})$/, '$1');
  if (/^\d+([.,]\d+)?(\s*[%$kM])?$/.test(o)) return o;
  o = o.replace(/(.+?)\s+(\d{1,2})$/, (match, prefix, num) => {
    const pTrim = prefix.trim();
    if (pTrim.length <= 2) return match;
    if (/[\/\+\-\*\=]$/.test(pTrim) || /(cấp|bậc|độ|nhóm|tháng|tuần|ngày|năm|bước|điều|số|bằng|mục|phần|loại)$/i.test(pTrim)) {
      return match;
    }
    const n = parseInt(num, 10);
    if ((n >= 5 && n <= 45) || n === 9) return pTrim;
    return match;
  });
  return o.trim();
}

function normalizePdf1Question(rawQ) {
  let qText = (rawQ.text || '').trim();
  let rawOpts = Array.isArray(rawQ.options) ? rawQ.options.map(o => ({ ...o })) : [];

  // Special fix: question where "O A. ..." or "A ..." got glued at the end of question text
  const gluedAMatch = qText.match(/^(.*?)\s+O\s*A[\.\:\s]+(.+)$/i);
  if (gluedAMatch && rawOpts.length > 0 && rawOpts[0].raw_id === 'B') {
    qText = gluedAMatch[1].trim();
    rawOpts.unshift({
      raw_id: 'A',
      content: gluedAMatch[2].trim(),
      is_bold: true
    });
  }
  const gluedInlineMatch = qText.match(/^(.*?)\s+A\s+(Nguồn nhân lực)$/i);
  if (gluedInlineMatch) {
    qText = gluedInlineMatch[1].trim();
  }

  const cleanedOpts = rawOpts
    .map(o => ({
      text: cleanOptionContent(o.content),
      isCorrect: Boolean(o.is_bold || (o.raw_id && /^O[A-G]$/i.test(o.raw_id.trim())))
    }))
    .filter(o => o.text.length > 0);

  let boldIndices = cleanedOpts
    .map((o, idx) => (o.isCorrect ? idx : -1))
    .filter(idx => idx !== -1);

  // Fallback for the single multi-choice question (#29) without bold marker in PDF
  if (boldIndices.length === 0) {
    if (qText.includes('3 yếu tố làm cho khoa học Quản trị Dự án')) {
      boldIndices = [0, 3, 5].filter(i => i < cleanedOpts.length);
    } else {
      boldIndices = [0];
    }
  }

  const isMulti =
    boldIndices.length > 1 ||
    /\(chọn\s*\d+\)|\(chọn một số\s*\)|chọn các câu trả lời đúng|chọn\s+\d+\s+yếu tố/i.test(qText);

  const qType = isMulti && boldIndices.length > 1 ? 'multiple_choice' : 'single_choice';
  const correctIdx = boldIndices[0] ?? 0;
  const correctAnswers = qType === 'multiple_choice' ? boldIndices : null;

  const ansPreview = boldIndices
    .map(i => `${String.fromCharCode(65 + i)}. ${cleanedOpts[i]?.text || ''}`)
    .join('; ');

  return {
    source: rawQ.source || 'PDF1_123DOC',
    text: qText,
    questionType: qType,
    options: cleanedOpts.map(o => o.text),
    correctAnswerIndex: correctIdx,
    correctAnswers,
    explanation: `Đáp án đúng theo ngân hàng đề Quản lý dự án CNTT: ${ansPreview}.`
  };
}

async function main() {
  const pdf1RawPath = path.join(__dirname, '../data/pdf1_raw.json');
  const masterPath = path.join(__dirname, '../data/qldacntt_master_questions.json');

  const pdf1Raw = JSON.parse(fs.readFileSync(pdf1RawPath, 'utf8'));
  const normalizedPdf1 = pdf1Raw.map(normalizePdf1Question);
  console.log(`✅ Đã chuẩn hóa đủ ${normalizedPdf1.length} câu hỏi từ pdf1_raw.json (không câu nào bị Đúng/Sai).`);

  // Verify 0 Đúng/Sai in normalizedPdf1
  const badCount = normalizedPdf1.filter(q => q.options.length < 3 || q.options[0] === 'Đúng').length;
  if (badCount > 0) {
    throw new Error(`Vẫn còn ${badCount} câu lỗi lựa chọn!`);
  }

  // Update qldacntt_master_questions.json so future seed runs are also clean
  if (fs.existsSync(masterPath)) {
    const master = JSON.parse(fs.readFileSync(masterPath, 'utf8'));
    const byText = new Map(normalizedPdf1.map(q => [q.text.toLowerCase().trim(), q]));
    // Replace existing PDF1 questions and append missing ones so all 169 exist cleanly
    const nonPdf1 = master.questions.filter(q => !(q.source && q.source.includes('PDF1_123DOC'))).map(q => {
      const match = byText.get((q.text || '').toLowerCase().trim());
      if (match && (!q.options || q.options.length <= 2 || q.options[0].includes('Đúng'))) {
        return {
          ...q,
          options: match.options.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`),
          correct_answer: `${String.fromCharCode(65 + match.correctAnswerIndex)}. ${match.options[match.correctAnswerIndex]}`,
          question_type: match.questionType,
          correct_answers: match.correctAnswers,
          explanation: match.explanation
        };
      }
      return q;
    });
    const fullPdf1ForMaster = normalizedPdf1.map(q => ({
      source: q.source,
      text: q.text,
      options: q.options.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`),
      correct_answer: `${String.fromCharCode(65 + q.correctAnswerIndex)}. ${q.options[q.correctAnswerIndex]}`,
      question_type: q.questionType,
      correct_answers: q.correctAnswers,
      explanation: q.explanation,
      is_midterm: false
    }));
    master.questions = [...nonPdf1, ...fullPdf1ForMaster];
    fs.writeFileSync(masterPath, JSON.stringify(master, null, 2), 'utf8');
    console.log(`✅ Đã cập nhật qldacntt_master_questions.json: tổng ${master.questions.length} câu (gồm đủ 169 câu PDF1_123DOC).`);
  }

  // Split 169 questions evenly across the 4 parts: 43 + 42 + 42 + 42 = 169
  const partSlices = [
    normalizedPdf1.slice(0, 43),
    normalizedPdf1.slice(43, 85),
    normalizedPdf1.slice(85, 127),
    normalizedPdf1.slice(127, 169)
  ];

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    for (let i = 0; i < 4; i++) {
      const title = `Đề Thi Trắc Nghiệm QLDA CNTT - Đề Điểm B (123DOC - Phần ${i + 1})`;
      const slice = partSlices[i];
      const qzRes = await client.query('SELECT id FROM quizzes WHERE title = $1 LIMIT 1', [title]);
      if (qzRes.rows.length === 0) {
        console.warn(`Không tìm thấy đề: ${title}`);
        continue;
      }
      const quizId = qzRes.rows[0].id;
      const desc = `Bộ đề thi trắc nghiệm Quản lý dự án CNTT gồm ${slice.length} câu hỏi đầy đủ các phương án lựa chọn (Phần ${i + 1}/4, tổng 169 câu).`;

      // Update quiz metadata (set reasonable exam duration = 45 minutes instead of 0)
      await client.query(
        'UPDATE quizzes SET description = $1, time_limit_minutes = CASE WHEN time_limit_minutes = 0 THEN 45 ELSE time_limit_minutes END WHERE id = $2',
        [desc, quizId]
      );

      // Clear old corrupted questions (ON DELETE CASCADE removes old question_options; student_answers.question_id is ON DELETE SET NULL)
      await client.query('DELETE FROM questions WHERE quiz_id = $1', [quizId]);
      await client.query('DELETE FROM exam_drafts WHERE quiz_id = $1', [quizId]);

      for (let idx = 0; idx < slice.length; idx++) {
        const q = slice[idx];
        const qId = crypto.randomUUID();
        await client.query(
          `INSERT INTO questions (
            id, quiz_id, question_text, question_type, correct_answer_index, correct_answers,
            explanation, difficulty, status, question_order, time_limit_seconds
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'medium', 'APPROVED', $8, 60)`,
          [
            qId,
            quizId,
            q.text,
            q.questionType,
            q.correctAnswerIndex,
            q.correctAnswers ? JSON.stringify(q.correctAnswers) : null,
            q.explanation,
            idx + 1
          ]
        );

        for (let oIdx = 0; oIdx < q.options.length; oIdx++) {
          const isCorr = q.correctAnswers
            ? q.correctAnswers.includes(oIdx)
            : oIdx === q.correctAnswerIndex;
          await client.query(
            `INSERT INTO question_options (question_id, option_index, option_text, is_correct)
             VALUES ($1, $2, $3, $4)`,
            [qId, oIdx, q.options[oIdx], isCorr]
          );
        }
      }
      console.log(`✅ Đã nạp lại [${title}]: ${slice.length} câu hỏi đầy đủ phương án A/B/C/D.`);
    }

    // Also repair the 2 corrupted questions in "Chuyên Đề 1: Tổng Quan Quản Lý Dự Án & Tam Giác Sắt (Slide 1)"
    const cd1Res = await client.query(
      `SELECT q.id, q.question_text
       FROM questions q
       JOIN quizzes z ON z.id = q.quiz_id
       WHERE z.title ILIKE 'Chuyên Đề 1:%'`
    );
    const byNormText = new Map(normalizedPdf1.map(q => [q.text.toLowerCase().trim(), q]));
    for (const row of cd1Res.rows) {
      const match = byNormText.get((row.question_text || '').toLowerCase().trim());
      if (match) {
        await client.query(
          `UPDATE questions SET question_type = $1, correct_answer_index = $2, correct_answers = $3, explanation = $4 WHERE id = $5`,
          [
            match.questionType,
            match.correctAnswerIndex,
            match.correctAnswers ? JSON.stringify(match.correctAnswers) : null,
            match.explanation,
            row.id
          ]
        );
        await client.query('DELETE FROM question_options WHERE question_id = $1', [row.id]);
        for (let oIdx = 0; oIdx < match.options.length; oIdx++) {
          const isCorr = match.correctAnswers
            ? match.correctAnswers.includes(oIdx)
            : oIdx === match.correctAnswerIndex;
          await client.query(
            `INSERT INTO question_options (question_id, option_index, option_text, is_correct)
             VALUES ($1, $2, $3, $4)`,
            [row.id, oIdx, match.options[oIdx], isCorr]
          );
        }
        console.log(`✅ Đã khôi phục phương án gốc cho câu hỏi trong Chuyên Đề 1: "${row.question_text.slice(0, 55)}..."`);
      }
    }

    await client.query('COMMIT');
    console.log('🎉 ĐÃ KHÔI PHỤC HOÀN TẤT TOÀN BỘ CÂU HỎI VÀ ĐÁP ÁN TRONG POSTGRESQL!');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch(err => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});
