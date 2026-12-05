const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const isRemote = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost') && !process.env.DATABASE_URL.includes('127.0.0.1');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isRemote ? { rejectUnauthorized: false } : false
});

function parseOptionIndex(optArr, correctAnsStr) {
  if (!correctAnsStr) return 0;
  const ca = correctAnsStr.trim();
  const letterMatch = ca.match(/^([A-D])(\b|[\.\:\s])/i);
  if (letterMatch) {
    const letter = letterMatch[1].toUpperCase();
    const idx = letter.charCodeAt(0) - 65;
    if (idx >= 0 && idx < optArr.length) return idx;
  }

  const cleanAns = ca.replace(/^[A-D][\.\:\s]*/i, '').trim().toLowerCase();
  if (cleanAns) {
    for (let i = 0; i < Math.min(optArr.length, 4); i++) {
      const cleanOpt = optArr[i].replace(/^[A-D][\.\:\s]*/i, '').trim().toLowerCase();
      if (cleanOpt === cleanAns) return i;
    }
    for (let i = 0; i < Math.min(optArr.length, 4); i++) {
      const cleanOpt = optArr[i].replace(/^[A-D][\.\:\s]*/i, '').trim().toLowerCase();
      if (cleanOpt.includes(cleanAns) || cleanAns.includes(cleanOpt)) return i;
    }
  }
  return 0;
}

function cleanOptions(optArr) {
  if (!Array.isArray(optArr) || optArr.length === 0) {
    return ['Đúng', 'Sai'];
  }
  let opts = optArr.map(opt => {
    let o = opt.replace(/^[A-G][\.\:]\s*/, '').trim();
    if (o.includes("Quyền lực 41 không")) {
      return "Quyền lực";
    }
    // Handle single digit with page number like "3 9" -> "3"
    o = o.replace(/^(\d+)\s+(\d{1,2})$/, "$1");
    // If option is just a number/percentage/amount (e.g. "12", "15", "18", "0.9"), keep it
    if (/^\d+([.,]\d+)?(\s*[%$kM])?$/.test(o)) {
      return o;
    }
    o = o.replace(/(.+?)\s+(\d{1,2})$/, (match, prefix, num) => {
      const pTrim = prefix.trim();
      if (pTrim.length <= 2) return match;
      if (/[\/\+\-\*\=]$/.test(pTrim) || /(cấp|bậc|độ|nhóm|tháng|tuần|ngày|năm|bước|điều|số|bằng|mục|phần|loại)$/i.test(pTrim)) {
        return match;
      }
      const n = parseInt(num, 10);
      if ((n >= 5 && n <= 45) || n === 9) {
        return pTrim;
      }
      return match;
    });
    return o.trim();
  });
  if (opts.length < 2) {
    opts = ['Đúng', 'Sai'];
  }
  return opts;
}

async function run() {
  console.log("=== BẮT ĐẦU NẠP NHANH TOÀN BỘ NGÂN HÀNG CÂU HỎI QLDA CNTT (BATCH INSERT) ===");

  const masterPath = path.join(__dirname, '../data/qldacntt_master_questions.json');
  if (!fs.existsSync(masterPath)) {
    console.error("❌ Không tìm thấy file master questions:", masterPath);
    process.exit(1);
  }

  const masterData = JSON.parse(fs.readFileSync(masterPath, 'utf8'));
  const allQuestions = masterData.questions;
  console.log(`✅ Đã tải ${allQuestions.length} câu hỏi độc bản từ master file.`);
  console.log(`🎯 Trong đó có ${masterData.midterm_questions_count} câu thuộc phạm vi ÔN THI GIỮA KỲ.`);

  const client = await pool.connect();
  try {
    // 1. Ensure Subject: Quản Lý Dự Án CNTT
    let sRes = await client.query("SELECT id FROM subjects WHERE name ILIKE '%Quản Lý Dự Án CNTT%' OR code = 'ITPM' LIMIT 1");
    let subjectId;
    if (sRes.rows.length === 0) {
      const insSub = await client.query(
        "INSERT INTO subjects (code, name, description) VALUES ($1, $2, $3) RETURNING id",
        ['ITPM', 'Quản Lý Dự Án CNTT', 'Ngân hàng đề thi trắc nghiệm Quản lý dự án Công nghệ thông tin bám sát 3 slide bài giảng chính khóa và đề thi đại học chuẩn']
      );
      subjectId = insSub.rows[0].id;
      console.log(`✅ Đã tạo môn học mới: Quản Lý Dự Án CNTT (ID: ${subjectId})`);
    } else {
      subjectId = sRes.rows[0].id;
      console.log(`ℹ️ Môn học: Quản Lý Dự Án CNTT (ID: ${subjectId})`);
    }

    // 2. Ensure Topics
    const topicDefs = [
      { code: 'QLDA1', name: 'Tổng quan Quản lý dự án & Tam giác sắt', desc: 'Định nghĩa dự án, tam giác sắt (Phạm vi, Thời gian, Chi phí), 5 giai đoạn vòng đời, 9 lĩnh vực kiến thức, 12 quy tắc vàng' },
      { code: 'QLDA2', name: 'Xác lập dự án, Stakeholders, Business Case & Rủi ro', desc: 'Phân tích các bên liên quan (Sponsor, Steering/Working committee), Business Case CBA (ROI, Payback), SOW, SMART, Ràng buộc vs Rủi ro, P-I Matrix' },
      { code: 'QLDA3', name: 'Lập kế hoạch dự án (WBS, CPM, PERT, EVM & Chất lượng)', desc: 'WBS 100%, Sơ đồ mạng AON, Đường găng CPM Float=0, PERT 3 điểm, Cân bằng tải, Brooks Law, Dự phòng rủi ro vs quản lý, EVM, ISO/Six Sigma, COQ, Hợp đồng' }
    ];

    const topicMap = {};
    for (const t of topicDefs) {
      let tRes = await client.query("SELECT id FROM topics WHERE subject_id = $1 AND name ILIKE $2 LIMIT 1", [subjectId, `%${t.name}%`]);
      if (tRes.rows.length === 0) {
        let ins = await client.query(
          "INSERT INTO topics (subject_id, name, description) VALUES ($1, $2, $3) RETURNING id",
          [subjectId, t.name, t.desc]
        );
        topicMap[t.code] = ins.rows[0].id;
      } else {
        topicMap[t.code] = tRes.rows[0].id;
      }
    }
    console.log("✅ Đã thiết lập 3 Topics chuẩn bám sát 3 Slide bài giảng.");

    // 3. Creator ID
    let creatorId;
    const userRes = await client.query("SELECT id FROM users WHERE role IN ('admin', 'teacher') LIMIT 1");
    if (userRes.rows.length > 0) {
      creatorId = userRes.rows[0].id;
    } else {
      const insUser = await client.query(
        "INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id",
        ['TS. Nguyễn Văn Thầy', 'teacher@pbl.edu.vn', '$2a$12$iOMSXDOqLyFMUl8C.U/mI.SSPYlER4Xre6FYnsquXupr6I28U2we6', 'teacher']
      );
      creatorId = insUser.rows[0].id;
    }

    // 4. Categorize Questions
    const midtermQuestions = allQuestions.filter(q => q.is_midterm);
    const pdf1Questions = allQuestions.filter(q => q.source && q.source.includes('PDF1_123DOC'));
    const pdf2Questions = allQuestions.filter(q => q.source && q.source.includes('PDF2_Review'));

    const quizSetsToCreate = [];

    // Master Midterm Quiz (Toàn bộ câu giữa kỳ)
    quizSetsToCreate.push({
      title: "Tổng Hợp Toàn Diện Ôn Thi Giữa Kỳ - Quản Lý Dự Án CNTT",
      description: `Bộ đề ôn thi giữa kỳ toàn diện gồm ${midtermQuestions.length} câu hỏi bám sát 3 slide bài giảng (1.TongQuanQLDA, 2.ProjectDefinition, 3.Project planning) kèm lời giải chi tiết tức thì.`,
      category: "Quản lý dự án CNTT",
      difficulty: "medium",
      topic_id: null,
      questions: midtermQuestions
    });

    // 3 Đề thi thử giữa kỳ chuẩn 40 câu
    quizSetsToCreate.push({
      title: "Đề Ôn Thi Giữa Kỳ Trọng Tâm - Quản Lý Dự Án CNTT (Đề 1)",
      description: "Đề thi thử giữa kỳ số 1 gồm 40 câu hỏi then chốt về Tam giác sắt, WBS, CPM, PERT, EVM và Quản lý rủi ro bám sát slide chính khóa.",
      category: "Quản lý dự án CNTT",
      difficulty: "medium",
      topic_id: topicMap['QLDA1'],
      questions: midtermQuestions.slice(0, 40)
    });

    quizSetsToCreate.push({
      title: "Đề Ôn Thi Giữa Kỳ Trọng Tâm - Quản Lý Dự Án CNTT (Đề 2)",
      description: "Đề thi thử giữa kỳ số 2 gồm 40 câu hỏi trắc nghiệm tình huống về Business Case, Stakeholders, Resource Leveling, Brooks' Law và Hợp đồng mua sắm.",
      category: "Quản lý dự án CNTT",
      difficulty: "medium",
      topic_id: topicMap['QLDA2'],
      questions: midtermQuestions.slice(40, 80)
    });

    quizSetsToCreate.push({
      title: "Đề Ôn Thi Giữa Kỳ Trọng Tâm - Quản Lý Dự Án CNTT (Đề 3)",
      description: "Đề thi thử giữa kỳ số 3 gồm 40 câu hỏi chuyên sâu về Quản trị chất lượng ISO/Six-Sigma, Fishbone, Pareto 80/20, S-Curve và EVM.",
      category: "Quản lý dự án CNTT",
      difficulty: "hard",
      topic_id: topicMap['QLDA3'],
      questions: midtermQuestions.slice(80, 120)
    });


    // 3 Chuyên đề bám sát Slide
    const s1Qs = allQuestions.filter(q => {
      const t = q.text.toLowerCase();
      return t.includes('tam giác sắt') || t.includes('định nghĩa về dự án') || t.includes('thuộc tính của dự án') || t.includes('kết thúc') || t.includes('thất bại') || t.includes('vòng đời') || t.includes('9 lĩnh vực');
    });
    if (s1Qs.length > 0) {
      quizSetsToCreate.push({
        title: "Chuyên Đề 1: Tổng Quan Quản Lý Dự Án & Tam Giác Sắt (Slide 1)",
        description: `Tập hợp ${s1Qs.length} câu hỏi chuyên sâu về Khái niệm dự án, Tam giác sắt, 5 giai đoạn vòng đời và 9 lĩnh vực kiến thức.`,
        category: "Quản lý dự án CNTT",
        difficulty: "easy",
        topic_id: topicMap['QLDA1'],
        questions: s1Qs
      });
    }

    const s2Qs = allQuestions.filter(q => {
      const t = q.text.toLowerCase();
      return t.includes('nhà tài trợ') || t.includes('sponsor') || t.includes('ban chỉ đạo') || t.includes('business case') || t.includes('sow') || t.includes('smart') || t.includes('ràng buộc') || t.includes('rủi ro') || t.includes('risk register');
    });
    if (s2Qs.length > 0) {
      quizSetsToCreate.push({
        title: "Chuyên Đề 2: Xác Lập Dự Án, Stakeholders, Business Case & Rủi Ro (Slide 2)",
        description: `Tập hợp ${s2Qs.length} câu hỏi về Phân tích các bên liên quan, Luận chứng kinh doanh CBA, Nghiên cứu khả thi, SMART và Ma trận P-I.`,
        category: "Quản lý dự án CNTT",
        difficulty: "medium",
        topic_id: topicMap['QLDA2'],
        questions: s2Qs
      });
    }

    const s3Qs = allQuestions.filter(q => {
      const t = q.text.toLowerCase();
      return t.includes('wbs') || t.includes('đường găng') || t.includes('pert') || t.includes('gantt') || t.includes('brooks') || t.includes('cân bằng tải') || t.includes('evm') || t.includes('chất lượng') || t.includes('hợp đồng');
    });
    if (s3Qs.length > 0) {
      quizSetsToCreate.push({
        title: "Chuyên Đề 3: Lập Kế Hoạch Dự Án (WBS, CPM, PERT, EVM & Chất Lượng - Slide 3)",
        description: `Tập hợp ${s3Qs.length} câu hỏi thực hành tính toán và phương pháp: Quy tắc WBS 100%, AON, Đường găng Float=0, PERT 3 điểm, EVM và COQ.`,
        category: "Quản lý dự án CNTT",
        difficulty: "hard",
        topic_id: topicMap['QLDA3'],
        questions: s3Qs
      });
    }

    // Đề thi từ PDF 1 (123DOC) — chia đều 4 phần cân đối (43 + 42 + 42 + 42 = 169 câu)
    const numParts1 = 4;
    const chunk1 = Math.ceil(pdf1Questions.length / numParts1);
    for (let i = 0; i < numParts1; i++) {
      const slice = pdf1Questions.slice(i * chunk1, (i + 1) * chunk1);
      if (slice.length === 0) continue;
      quizSetsToCreate.push({
        title: `Đề Thi Trắc Nghiệm QLDA CNTT - Đề Điểm B (123DOC - Phần ${i + 1})`,
        description: `Bộ đề trắc nghiệm thi thực tế ${slice.length} câu trích xuất từ đề thi đại học (Bài điểm B), có đáp án và lời giải chi tiết.`,
        category: "Quản lý dự án CNTT",
        difficulty: "medium",
        topic_id: null,
        questions: slice
      });
    }

    // Đề ôn tập từ PDF 2 (IS208 Review)
    if (pdf2Questions.length > 0) {
      quizSetsToCreate.push({
        title: "Trắc Nghiệm Ôn Tập QLDA CNTT Toàn Diện (IS208 Review)",
        description: `Bộ câu hỏi ôn tập ${pdf2Questions.length} câu theo từng chương giáo trình IS208 và Agile Scrum kèm đáp án chính xác.`,
        category: "Quản lý dự án CNTT",
        difficulty: "medium",
        topic_id: null,
        questions: pdf2Questions
      });
    }

    // 15 Bộ đề chuẩn PMBOK (Cào từ Web sau khi khử trùng lặp)
    for (let setNum = 1; setNum <= 15; setNum++) {
      const setTitle = `Bộ ${setNum} - Trắc nghiệm Quản lý dự án công nghệ thông tin`;
      const setQs = allQuestions.filter(q => q.source && q.source.includes(`Bộ ${setNum} -`));
      if (setQs.length > 0) {
        quizSetsToCreate.push({
          title: setTitle,
          description: `Bộ đề trắc nghiệm ${setQs.length} câu hỏi bám sát chuẩn PMBOK & Agile, đã được chuẩn hóa đáp án và giải thích chi tiết.`,
          category: "Quản lý dự án CNTT",
          difficulty: "medium",
          topic_id: null,
          questions: setQs
        });
      }
    }

    console.log(`\n📦 Chuẩn bị nạp ${quizSetsToCreate.length} bộ đề thi qua BATCH INSERT...`);

    for (const qs of quizSetsToCreate) {
      await client.query("BEGIN");

      let qCheck = await client.query("SELECT id FROM quizzes WHERE title = $1 AND subject_id = $2", [qs.title, subjectId]);
      let quizId;
      if (qCheck.rows.length > 0) {
        quizId = qCheck.rows[0].id;
        await client.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);
        await client.query(
          `UPDATE quizzes SET description = $1, category = $2, difficulty = $3, topic_id = $4, is_published = true WHERE id = $5`,
          [qs.description, qs.category, qs.difficulty, qs.topic_id, quizId]
        );
      } else {
        const insQ = await client.query(
          `INSERT INTO quizzes (
            title, description, category, difficulty, subject_id, topic_id, created_by,
            is_published, time_limit_minutes, shuffle_questions, shuffle_options
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, true, 0, false, false) RETURNING id`,
          [qs.title, qs.description, qs.category, qs.difficulty, subjectId, qs.topic_id, creatorId]
        );
        quizId = insQ.rows[0].id;
      }

      // Batch insert questions in chunks of 50
      const BATCH_SIZE = 50;
      for (let i = 0; i < qs.questions.length; i += BATCH_SIZE) {
        const batch = qs.questions.slice(i, i + BATCH_SIZE);
        const qValues = [];
        const qParams = [];
        const optValues = [];
        const optParams = [];

        let qParamIdx = 1;
        let optParamIdx = 1;

        batch.forEach((q, bIdx) => {
          const qId = crypto.randomUUID();
          const rawOpts = q.options || [];
          const optTexts = cleanOptions(rawOpts);
          let correctIdx = parseOptionIndex(rawOpts, q.correct_answer);
          if (correctIdx < 0 || correctIdx >= optTexts.length) {
            correctIdx = 0;
          }
          const expl = q.explanation || 'Không có giải thích chi tiết.';
          const diff = qs.difficulty || 'medium';
          const order = i + bIdx + 1;
          const qType = q.question_type || 'single_choice';
          const corrArr = Array.isArray(q.correct_answers) ? JSON.stringify(q.correct_answers) : null;

          qValues.push(`($${qParamIdx}, $${qParamIdx+1}, $${qParamIdx+2}, $${qParamIdx+3}, $${qParamIdx+4}, $${qParamIdx+5}, $${qParamIdx+6}, $${qParamIdx+7}, $${qParamIdx+8}, $${qParamIdx+9}, $${qParamIdx+10}, $${qParamIdx+11})`);
          qParams.push(qId, quizId, qs.topic_id, q.text, qType, correctIdx, corrArr, expl, diff, 'APPROVED', order, 60);
          qParamIdx += 12;

          optTexts.forEach((optText, oIdx) => {
            const isCorrect = Array.isArray(q.correct_answers) ? q.correct_answers.includes(oIdx) : (oIdx === correctIdx);
            optValues.push(`($${optParamIdx}, $${optParamIdx+1}, $${optParamIdx+2}, $${optParamIdx+3})`);
            optParams.push(qId, oIdx, optText, isCorrect);
            optParamIdx += 4;
          });
        });

        if (qValues.length > 0) {
          await client.query(
            `INSERT INTO questions (id, quiz_id, topic_id, question_text, question_type, correct_answer_index, correct_answers, explanation, difficulty, status, question_order, time_limit_seconds)
             VALUES ${qValues.join(', ')}`,
            qParams
          );
        }

        if (optValues.length > 0) {
          await client.query(
            `INSERT INTO question_options (question_id, option_index, option_text, is_correct)
             VALUES ${optValues.join(', ')}`,
            optParams
          );
        }
      }

      await client.query("COMMIT");
      console.log(`✅ [${qs.title}] Đã nạp siêu tốc ${qs.questions.length} câu hỏi.`);
    }

    console.log(`\n🎉 HOÀN TẤT NẠP TOÀN BỘ ${quizSetsToCreate.length} BỘ ĐỀ MÔN QUẢN LÝ DỰ ÁN CNTT VÀO POSTGRESQL!`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Lỗi khi nạp cơ sở dữ liệu:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

run();
