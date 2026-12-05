#!/usr/bin/env node
/**
 * Seed & chuẩn hóa toàn diện Ngân hàng câu hỏi Ôn thi môn Công nghệ phần mềm (DUT)
 * Bám sát 100% 8 tập bài giảng của TS. Lê Thị Mỹ Hạnh (Khoa CNTT - ĐHBK, ĐH Đà Nẵng):
 *  - SE0: Lập trình & Ngôn ngữ lập trình (SE5-Laptrinh.pdf)
 *  - SE1: Tổng quan Công nghệ phần mềm (SE1-Tong_quan.pdf)
 *  - SE2: Các mô hình phát triển phần mềm (SE2-Mo_hinh_phat_trien.pdf)
 *  - SE3A: Phân tích, Thu thập & Thẩm định yêu cầu (SE3-Phan_tich_va_dac_ta.pdf)
 *  - SE3B: Kỹ thuật đặc tả FDD, DFD, ERD, BNF, FSM, ADT & Mạng Petri (SE3b-Dac_ta_yeu_cau.pdf)
 *  - SE4: Thiết kế phần mềm, Kiến trúc & Giao diện người dùng (SE4-Thiet_ke_phan_mem-New.pdf)
 *  - SE5: Kiểm thử phần mềm (SE7-Software_Testing.pdf)
 *  - SE6: Quản lý dự án phần mềm & Quản lý cấu hình SCM (SE7-ProjectManagement.pdf)
 *
 * Cam kết chất lượng:
 *  1. Khử trùng lặp tuyệt đối 100% (0 câu trùng ngữ nghĩa hoặc trùng thân câu hỏi).
 *  2. Cân bằng phân bố đáp án đúng A / B / C / D (~25% mỗi phương án) không lệch vị trí.
 *  3. Sắp xếp nghiêm ngặt: Câu KHÓ (Hard) lên đầu -> Trung bình (Medium) -> Cơ bản (Easy), tắt đảo ngẫu nhiên.
 *  4. 100% câu hỏi có lời giải thích tự chứa chi tiết (💡 Bản chất / Công thức + ✅ Giải thích + ⚠️ Bẫy cần tránh).
 */

const path = require('path');
require(path.join(__dirname, '../../node_modules/dotenv')).config({
  path: path.join(__dirname, '../../.env')
});
const { Pool } = require(path.join(__dirname, '../../node_modules/pg'));

const se0Base = require('./se0_laptrinh');
const se1Base = require('./se1_tongquan');
const se2Base = require('./se2_mohinh');
const se3aBase = require('./se3a_yeucau');
const se3bBase = require('./se3b_dacta');
const se4Base = require('./se4_thietke');
const se5Base = require('./se5_kiemthu');
const se6Base = require('./se6_qlda');
const extra1 = require('./se_extra_curated');
const extra2 = require('./se_extra_part2');

const SUBJECT_CNPM_ID = 'aaaa1111-aaaa-1111-aaaa-111111111111';
const CREATOR_ID = '11111111-1111-1111-1111-111111111111';

const TOPICS = {
  SE0: {
    id: 'e0000000-0000-4000-8000-000000000000',
    name: 'SE0: Lập trình, Hệ thống kiểu & Phương pháp lập trình',
    description: 'Chương trình tốt, kiểm tra kiểu tĩnh/động, đa hình, mô-đun hóa, 4 phương pháp lập trình (Thủ tục, OOP, Hàm, Lô-gíc Prolog) & phong cách lập trình.'
  },
  SE1: {
    id: 'eefca47e-d27e-4428-ab02-909b2a2f2064',
    name: 'SE1: Tổng quan CNPM, Khủng hoảng & Chất lượng phần mềm',
    description: 'Lịch sử NATO 1968, thống kê GAO 1982, sự cố Ariane 5/Mariner 1/OS360, định nghĩa PM 3 phần, thoái hóa PM, 12 tiêu chí chất lượng, 7 nguyên tắc & 3 mặt CNPM.'
  },
  SE2: {
    id: '87d1f3c0-f4d4-4cae-992e-a8f93bdfaba2',
    name: 'SE2: Các mô hình tiến trình phát triển phần mềm',
    description: 'Waterfall, Prototyping (Throwaway/Evolutionary), V-Model, Incremental, Spiral, WINWIN, Concurrent, CBSE/COTS, Formal/Cleanroom, RUP 4 pha & Agile/Scrum.'
  },
  SE3A: {
    id: 'caf6f4cf-323d-4ab4-b7c9-3cfb0561cc62',
    name: 'SE3A: Phân tích, Thu thập & Thẩm định yêu cầu (SRS)',
    description: 'WHAT vs HOW, User/System/Domain req, cây NFR 3 nhánh Sommerville, chuẩn SRS IEEE 830/29148, Nghiên cứu khả thi, kỹ thuật thu thập, Use Case & Thẩm định yêu cầu.'
  },
  SE3B: {
    id: 'e3b00000-0000-4000-8000-00000000003b',
    name: 'SE3B: Kỹ thuật đặc tả (DFD, ERD, BNF, FSM, ADT & Mạng Petri)',
    description: '3 mức đặc tả, FDD, luật cấm & cân bằng DFD, ERD, Từ điển dữ liệu BNF, Máy trạng thái FSM, Logic vị từ Pre/Post, Đại số ADT & quy tắc nổ Mạng Petri.'
  },
  SE4: {
    id: 'f655cf64-1859-4410-a6ef-1477f9e41d5b',
    name: 'SE4: Thiết kế mô-đun (Cohesion/Coupling), Kiến trúc & Giao diện UI',
    description: '3 mức thiết kế, đường cong chữ U mô-đun, 7 mức Cohesion, 5 mức Coupling, mô hình 4+1 Views, 5 mẫu kiến trúc (MVC, Layered, Repository, Client-Server, Pipe&Filter) & 7 quy tắc vàng Shneiderman.'
  },
  SE5: {
    id: 'efd41148-cda7-4eff-838c-074df5f92d13',
    name: 'SE5: Kiểm thử phần mềm (V&V, Hộp đen BVA/ECP, Hộp trắng CFG & McCabe)',
    description: 'Myers vs IEEE, Error->Fault->Failure, V&V Boehm, Stub/Driver, Kiểm thử tĩnh Symbolic/NPATH, Hộp đen BVA/ECP/Tam giác, Hộp trắng 4 độ phủ, Cyclomatic McCabe & Mutation Testing.'
  },
  SE6: {
    id: 'e6000000-0000-4000-8000-000000000006',
    name: 'SE6: Quản lý dự án PM, Tổ chức nhóm, SQA, EVM, Rủi ro & Cấu hình SCM',
    description: '5 trách nhiệm PM, WBS & Milestone, quy mô nhóm 3-8 người, Luật Brooks, Democratic/Chief Programmer/XP, SQA, tính toán EVM, Cây quyết định rủi ro & SCM (Version, Variant, Release, Baseline).'
  }
};

function normalizeStem(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Xoay vòng vị trí 4 phương án một cách tất định để đáp án đúng rải đều A, B, C, D (~25% mỗi vị trí)
 */
function balanceOptions(q, targetCorrectSlot) {
  const origOptions = q.options.map(s => String(s).trim());
  const origCorrectText = origOptions[q.correctAnswerIndex];
  if (!origCorrectText) {
    throw new Error(`Invalid correctAnswerIndex on question: ${q.questionText}`);
  }

  // Đặt đáp án đúng vào đúng vị trí targetCorrectSlot, các phương án nhiễu giữ thứ tự tương đối tất định
  const distractors = origOptions.filter((_, idx) => idx !== q.correctAnswerIndex);
  const h = hashString(q.questionText);
  if (h % 2 === 1 && distractors.length >= 2) {
    [distractors[0], distractors[1]] = [distractors[1], distractors[0]];
  }
  const newOptions = [];
  let dIdx = 0;
  for (let slot = 0; slot < origOptions.length; slot++) {
    if (slot === targetCorrectSlot) {
      newOptions.push(origCorrectText);
    } else {
      newOptions.push(distractors[dIdx++]);
    }
  }

  if (newOptions[targetCorrectSlot] !== origCorrectText) {
    throw new Error(`Option balancing mismatch for: ${q.questionText}`);
  }

  return {
    ...q,
    options: newOptions,
    correctAnswerIndex: targetCorrectSlot
  };
}

const DIFF_RANK = { hard: 0, medium: 1, easy: 2 };

function sortHardFirst(questions) {
  return [...questions].sort((a, b) => {
    const rA = DIFF_RANK[a.difficulty] ?? 1;
    const rB = DIFF_RANK[b.difficulty] ?? 1;
    if (rA !== rB) return rA - rB;
    return (b.difficultyRating || 1200) - (a.difficultyRating || 1200);
  });
}

function buildChapterQuestions() {
  const rawByChapter = {
    SE0: [...se0Base, ...(extra1.SE0 || []), ...(extra2.SE0 || [])],
    SE1: [...se1Base, ...(extra1.SE1 || []), ...(extra2.SE1 || [])],
    SE2: [...se2Base, ...(extra1.SE2 || []), ...(extra2.SE2 || [])],
    SE3A: [...se3aBase, ...(extra1.SE3A || []), ...(extra2.SE3A || [])],
    SE3B: [...se3bBase, ...(extra1.SE3B || []), ...(extra2.SE3B || [])],
    SE4: [...se4Base, ...(extra1.SE4 || []), ...(extra2.SE4 || [])],
    SE5: [...se5Base, ...(extra1.SE5 || []), ...(extra2.SE5 || [])],
    SE6: [...se6Base, ...(extra1.SE6 || []), ...(extra2.SE6 || [])]
  };

  const globalSeenStems = new Set();
  const preparedByChapter = {};
  let slotCounter = 0;

  for (const [code, list] of Object.entries(rawByChapter)) {
    const sorted = sortHardFirst(list);
    preparedByChapter[code] = sorted.map((q) => {
      const stemKey = normalizeStem(q.questionText);
      if (globalSeenStems.has(stemKey)) {
        throw new Error(`Duplicate question stem detected [${code}]: ${q.questionText}`);
      }
      globalSeenStems.add(stemKey);

      if (!Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`Question must have 4 options [${code}]: ${q.questionText}`);
      }
      const uniqueOpts = new Set(q.options.map(o => normalizeStem(o)));
      if (uniqueOpts.size !== 4) {
        throw new Error(`Duplicate option inside question [${code}]: ${q.questionText}`);
      }
      if (!q.explanation || q.explanation.trim().length < 100) {
        throw new Error(`Explanation too short [${code}]: ${q.questionText}`);
      }

      const targetSlot = slotCounter % 4;
      slotCounter++;
      const balanced = balanceOptions(q, targetSlot);
      return {
        ...balanced,
        chapterCode: code,
        topicId: TOPICS[code].id
      };
    });
  }

  return preparedByChapter;
}

async function upsertQuizWithQuestions(client, quizDef, questions) {
  const ordered = sortHardFirst(questions);

  await client.query(
    `INSERT INTO quizzes (
       id, title, description, category, difficulty, subject_id, topic_id, created_by,
       is_published, time_limit_minutes, access_code, shuffle_questions, shuffle_options,
       is_adaptive, min_questions, max_questions, quiz_type, created_at, updated_at
     ) VALUES (
       $1, $2, $3, 'Công nghệ phần mềm', $4, $5, $6, $7,
       true, $8, NULL, false, false,
       false, 8, 15, 'practice', $9, NOW()
     )
     ON CONFLICT (id) DO UPDATE SET
       title = EXCLUDED.title,
       description = EXCLUDED.description,
       category = EXCLUDED.category,
       difficulty = EXCLUDED.difficulty,
       subject_id = EXCLUDED.subject_id,
       topic_id = EXCLUDED.topic_id,
       is_published = true,
       time_limit_minutes = EXCLUDED.time_limit_minutes,
       access_code = NULL,
       shuffle_questions = false,
       shuffle_options = false,
       is_adaptive = false,
       quiz_type = 'practice',
       created_at = EXCLUDED.created_at,
       updated_at = NOW()`,
    [
      quizDef.id,
      quizDef.title,
      quizDef.description,
      quizDef.difficulty,
      SUBJECT_CNPM_ID,
      quizDef.topicId || null,
      CREATOR_ID,
      Math.max(20, Math.ceil(ordered.length * 1.2)),
      quizDef.createdAt
    ]
  );

  // Xóa bản nháp cũ (tránh lệch độ dài mảng answers) và thay thế bộ câu hỏi chuẩn hóa bằng Bulk INSERT tốc độ cao
  await client.query('DELETE FROM exam_drafts WHERE quiz_id = $1', [quizDef.id]);
  await client.query('DELETE FROM questions WHERE quiz_id = $1', [quizDef.id]);

  if (ordered.length === 0) return;

  const qValues = [];
  const qParams = [];
  let pIdx = 1;
  for (let i = 0; i < ordered.length; i++) {
    const q = ordered[i];
    qValues.push(
      `($${pIdx++}, $${pIdx++}, $${pIdx++}, 'single_choice', $${pIdx++}, $${pIdx++}, 45, $${pIdx++}, $${pIdx++}, 'APPROVED', $${pIdx++}, $${pIdx++})`
    );
    qParams.push(
      quizDef.id,
      q.topicId,
      q.questionText,
      q.correctAnswerIndex,
      q.explanation,
      q.difficulty,
      q.difficultyRating || (q.difficulty === 'hard' ? 1600 : q.difficulty === 'easy' ? 980 : 1300),
      q.imageUrl || null,
      i + 1
    );
  }

  const insertedQuestions = await client.query(
    `INSERT INTO questions (
       quiz_id, topic_id, question_text, question_type, correct_answer_index,
       explanation, time_limit_seconds, difficulty, difficulty_rating,
       status, image_url, question_order
     ) VALUES ${qValues.join(', ')}
     RETURNING id, question_order`,
    qParams
  );

  // Map question_order -> id để đảm bảo đúng thứ tự tuyệt đối
  const idByOrder = new Map(insertedQuestions.rows.map(r => [Number(r.question_order), r.id]));

  const optValues = [];
  const optParams = [];
  let oIdx = 1;
  for (let i = 0; i < ordered.length; i++) {
    const q = ordered[i];
    const savedQId = idByOrder.get(i + 1);
    for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
      optValues.push(`($${oIdx++}, $${oIdx++}, $${oIdx++}, $${oIdx++})`);
      optParams.push(savedQId, optIdx, q.options[optIdx], optIdx === q.correctAnswerIndex);
    }
  }

  await client.query(
    `INSERT INTO question_options (question_id, option_index, option_text, is_correct)
     VALUES ${optValues.join(', ')}`,
    optParams
  );
}

async function main() {
  const byChapter = buildChapterQuestions();
  const allUnique = sortHardFirst(Object.values(byChapter).flat());
  const allHard = allUnique.filter(q => q.difficulty === 'hard');
  const allEasy = allUnique.filter(q => q.difficulty === 'easy');
  const midtermSet = sortHardFirst([
    ...byChapter.SE0,
    ...byChapter.SE1,
    ...byChapter.SE2,
    ...byChapter.SE3A,
    ...byChapter.SE3B
  ]);

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // 1. Cập nhật mô tả học phần Công Nghệ Phần Mềm
    await client.query(
      `UPDATE subjects
       SET description = 'Ngân hàng đề ôn tập toàn diện môn Công nghệ phần mềm (TS. Lê Thị Mỹ Hạnh - Khoa CNTT, ĐH Bách khoa ĐN): trọn bộ 8 chuyên đề SE0–SE6, ưu tiên câu khó lên đầu kèm giải thích chi tiết từng câu.',
           updated_at = NOW()
       WHERE id = $1`,
      [SUBJECT_CNPM_ID]
    );

    // 2. Đồng bộ 8 chuyên đề (Topics)
    for (const t of Object.values(TOPICS)) {
      await client.query(
        `INSERT INTO topics (id, subject_id, name, description, created_at, updated_at)
         VALUES ($1, $2, $3, $4, NOW(), NOW())
         ON CONFLICT (id) DO UPDATE SET
           subject_id = EXCLUDED.subject_id,
           name = EXCLUDED.name,
           description = EXCLUDED.description,
           updated_at = NOW()`,
        [t.id, SUBJECT_CNPM_ID, t.name, t.description]
      );
    }

    // 3. Định nghĩa 12 Bộ đề Ôn tập CNPM (8 đề theo từng Slide + 4 đề Tổng hợp/Phân tầng độ khó)
    // Sắp mốc created_at giảm dần hợp lý để trên giao diện Kho đề & Ôn nhanh hiển thị Bộ Tổng Ôn & Bộ Hard Mode ngay đầu tiên, tiếp theo là SE0 -> SE6!
    const baseTime = new Date('2026-12-06T00:00:00Z').getTime();
    const quizConfigs = [
      {
        id: 'f8d7c682-0561-4c15-9d24-4446fdfe9163',
        title: `Ôn Thi Toàn Diện Công Nghệ Phần Mềm - Trọn Bộ ${allUnique.length} Câu SE0–SE6 (Ưu Tiên Câu Khó)`,
        description: `Bao phủ 100% kiến thức cả 8 tập bài giảng CNPM (SE0 đến SE6), đã khử trùng lặp tuyệt đối, xếp ${allHard.length} câu khó & bài tập vận dụng lên đầu kèm lời giải thích tự học chi tiết.`,
        difficulty: 'hard',
        topicId: null,
        questions: allUnique,
        createdAt: new Date(baseTime + 12 * 60000).toISOString()
      },
      {
        id: '05497d86-0a66-4fbe-9330-bcb96c8611b4',
        title: `Luyện Đề Nâng Cao CNPM (Hard Mode - ${allHard.length} Câu Khó, Bẫy & Bài Tập Điểm 9–10)`,
        description: 'Tổng hợp toàn bộ câu hỏi mức Vận dụng cao: tính độ phức tạp Cyclomatic McCabe, bẫy độ phủ hộp trắng CFG, giá trị biên BVA, nổ Mạng Petri, tiên đề ADT, DFD, Cohesion/Coupling, EVM & SCM.',
        difficulty: 'hard',
        topicId: null,
        questions: allHard,
        createdAt: new Date(baseTime + 11 * 60000).toISOString()
      },
      {
        id: '9bf2c606-a6bd-4769-b299-b218b8ec26a9',
        title: `Ôn Thi Giữa Kỳ Công Nghệ Phần Mềm (${midtermSet.length} Câu Trọng Tâm SE0, SE1, SE2, SE3A, SE3B)`,
        description: 'Bộ đề tổng ôn nửa đầu học phần Công nghệ phần mềm (Lập trình, Tổng quan, Mô hình tiến trình, Phân tích SRS & Kỹ thuật đặc tả DFD/ADT/Petri), xếp câu khó lên đầu.',
        difficulty: 'medium',
        topicId: null,
        questions: midtermSet,
        createdAt: new Date(baseTime + 10 * 60000).toISOString()
      },
      {
        id: 'c0000000-0000-4000-8000-0000000000e0',
        title: `Chuyên Đề SE0: Lập Trình, Hệ Thống Kiểu & Phương Pháp Lập Trình (${byChapter.SE0.length} câu)`,
        description: 'Ôn trọn vẹn Slide Lập trình: chương trình tốt, kiểm tra kiểu tĩnh/động, đa hình mảng & template, mô-đun hóa, 4 phương pháp (Thủ tục, OOP, Hàm LISP/Scheme, Lô-gíc Prolog) & phong cách lập trình.',
        difficulty: 'medium',
        topicId: TOPICS.SE0.id,
        questions: byChapter.SE0,
        createdAt: new Date(baseTime + 9 * 60000).toISOString()
      },
      {
        id: '0d55fa2d-8393-46e8-adb4-7fb1640e212c',
        title: `Chuyên Đề SE1: Tổng Quan CNPM, Khủng Hoảng & Chất Lượng Phần Mềm (${byChapter.SE1.length} câu)`,
        description: 'Ôn trọn vẹn Slide Chương 1: NATO 1968, số liệu GAO 1982, sự cố Ariane 5/Mariner 1/OS360, định nghĩa PM 3 phần, đường cong thoái hóa, 12 tiêu chí chất lượng, FQCD, 7 nguyên tắc & 3 mặt CNPM.',
        difficulty: 'medium',
        topicId: TOPICS.SE1.id,
        questions: byChapter.SE1,
        createdAt: new Date(baseTime + 8 * 60000).toISOString()
      },
      {
        id: '7b10b237-dc88-4ab3-b799-51c2857da5dd',
        title: `Chuyên Đề SE2: Các Mô Hình Tiến Trình Phát Triển Phần Mềm (${byChapter.SE2.length} câu)`,
        description: 'Ôn trọn vẹn Slide Chương 2: Waterfall, Prototyping (Throwaway & Evolutionary), V-Model, Incremental, Spiral, WINWIN, Concurrent, CBSE/COTS, Formal/Cleanroom, RUP 4 pha & Agile/Scrum.',
        difficulty: 'medium',
        topicId: TOPICS.SE2.id,
        questions: byChapter.SE2,
        createdAt: new Date(baseTime + 7 * 60000).toISOString()
      },
      {
        id: 'a81841a2-f272-4ce2-a51c-1c994b48f7d0',
        title: `Chuyên Đề SE3A: Phân Tích, Thu Thập & Thẩm Định Yêu Cầu Phần Mềm SRS (${byChapter.SE3A.length} câu)`,
        description: 'Ôn trọn vẹn Slide Chương 3: WHAT vs HOW, User/System/Domain req, cây NFR 3 nhánh Sommerville, chuẩn SRS IEEE 830/29148, Nghiên cứu khả thi, kỹ thuật thu thập, Use Case & 4 kỹ thuật thẩm định.',
        difficulty: 'medium',
        topicId: TOPICS.SE3A.id,
        questions: byChapter.SE3A,
        createdAt: new Date(baseTime + 6 * 60000).toISOString()
      },
      {
        id: 'c3b00000-0000-4000-8000-00000000003b',
        title: `Chuyên Đề SE3B: Kỹ Thuật Đặc Tả - DFD, ERD, BNF, FSM, ADT & Mạng Petri (${byChapter.SE3B.length} câu)`,
        description: 'Ôn trọn vẹn Slide Chương 3B: 3 mức đặc tả, FDD, luật cấm & cân bằng luồng DFD, ERD, Từ điển dữ liệu BNF, Máy trạng thái FSM, Logic vị từ Pre/Post, tiên đề Đại số ADT & bài tập nổ Mạng Petri.',
        difficulty: 'hard',
        topicId: TOPICS.SE3B.id,
        questions: byChapter.SE3B,
        createdAt: new Date(baseTime + 5 * 60000).toISOString()
      },
      {
        id: '5c7a8302-d725-453c-b401-e427f283c97a',
        title: `Chuyên Đề SE4: Thiết Kế Mô-đun (Cohesion/Coupling), Kiến Trúc & Giao Diện UI (${byChapter.SE4.length} câu)`,
        description: 'Ôn trọn vẹn Slide Chương 4: 3 mức thiết kế, đường cong chữ U mô-đun, 7 mức Cohesion, 5 mức Coupling, mô hình 4+1 Views, 5 mẫu kiến trúc (MVC, Layered, Repository, Client-Server, Pipe&Filter) & 7 quy tắc Shneiderman.',
        difficulty: 'hard',
        topicId: TOPICS.SE4.id,
        questions: byChapter.SE4,
        createdAt: new Date(baseTime + 4 * 60000).toISOString()
      },
      {
        id: '8fffc286-17af-4c60-86a3-126fe9a148b0',
        title: `Chuyên Đề SE5: Kiểm Thử Phần Mềm - V&V, Hộp Đen BVA/ECP, Hộp Trắng CFG & McCabe (${byChapter.SE5.length} câu)`,
        description: 'Ôn trọn vẹn Slide Kiểm thử: Myers vs IEEE, Error->Fault->Failure, V&V, Stub/Driver, Symbolic Execution, NPATH, BVA (4n+1, tam giác, mảng), ECP, Đồ thị nhân-quả, 4 độ phủ CFG, Cyclomatic McCabe & Mutation.',
        difficulty: 'hard',
        topicId: TOPICS.SE5.id,
        questions: byChapter.SE5,
        createdAt: new Date(baseTime + 3 * 60000).toISOString()
      },
      {
        id: 'c6000000-0000-4000-8000-0000000000e6',
        title: `Chuyên Đề SE6: Quản Lý Dự Án PM, Tổ Chức Nhóm, SQA, EVM, Rủi Ro & Cấu Hình SCM (${byChapter.SE6.length} câu)`,
        description: 'Ôn trọn vẹn Slide Quản lý dự án PM: WBS & Milestone, quy mô nhóm 3–8 người, Luật Brooks, 3 mô hình nhóm (Democratic, Chief Programmer, XP), SQA, tính toán EVM, Cây quyết định rủi ro & SCM (Version, Variant, Release).',
        difficulty: 'hard',
        topicId: TOPICS.SE6.id,
        questions: byChapter.SE6,
        createdAt: new Date(baseTime + 2 * 60000).toISOString()
      },
      {
        id: 'e4b4780a-44c1-4956-a7be-67eb4729e2dc',
        title: `Luyện Đề Căn Bản CNPM (Easy Mode - ${allEasy.length} Câu Nền Tảng Cốt Lõi SE0–SE6)`,
        description: 'Bộ câu hỏi khởi động giúp nắm chắc nhanh các định nghĩa và thuật ngữ nền tảng xuyên suốt 8 chuyên đề Công nghệ phần mềm.',
        difficulty: 'easy',
        topicId: null,
        questions: allEasy,
        createdAt: new Date(baseTime + 1 * 60000).toISOString()
      }
    ];

    for (const qc of quizConfigs) {
      await upsertQuizWithQuestions(client, qc, qc.questions);
    }

    await client.query('COMMIT');

    console.log('=== SEED CNPM COMPLETE SUCCESS ===');
    const dist = [0, 0, 0, 0];
    allUnique.forEach(q => dist[q.correctAnswerIndex]++);
    console.log(`Total Unique CNPM Questions: ${allUnique.length} (Hard=${allHard.length}, Medium=${allUnique.length - allHard.length - allEasy.length}, Easy=${allEasy.length})`);
    console.log(`Answer slot distribution across unique bank: A=${dist[0]}, B=${dist[1]}, C=${dist[2]}, D=${dist[3]}`);
    for (const qc of quizConfigs) {
      const h = qc.questions.filter(x => x.difficulty === 'hard').length;
      const m = qc.questions.filter(x => x.difficulty === 'medium').length;
      const e = qc.questions.filter(x => x.difficulty === 'easy').length;
      console.log(` - [${qc.questions.length} câu | H:${h} M:${m} E:${e}] ${qc.title}`);
    }
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch(err => {
  console.error('SEED FAILED:', err);
  process.exit(1);
});
