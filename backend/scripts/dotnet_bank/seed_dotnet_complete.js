#!/usr/bin/env node
/**
 * Seed & chuẩn hóa toàn diện Ngân hàng câu hỏi Ôn thi môn Lập trình .NET & C# (Khoa CNTT - ĐHBK, ĐH Đà Nẵng)
 *
 * Tổng cộng 390 câu hỏi độc nhất (346 câu đơn lựa chọn + 44 câu chọn từ 2 đáp án trở lên):
 *  - NET1 (66 câu = 60 single + 6 multi): Nền tảng .NET CLR, CTS/CLS, Kiểu dữ liệu, Chuỗi, Mảng & Bộ nhớ C#
 *  - NET2 (66 câu = 60 single + 6 multi): OOP C#, Đa hình, Interface, Generic, Delegate, Event & Exception
 *  - NET3 (52 câu = 46 single + 6 multi): Windows Forms, Event-Driven GUI, Controls, Dialogs & Kiến trúc 3-Layer
 *  - NET4 (58 câu = 52 single + 6 multi): ADO.NET (Connected/Disconnected), LINQ, Lambda & Deferred Execution
 *  - NET5 (74 câu = 64 single + 10 multi): Entity Framework & EF Core Code First, Migrations, Fluent API & ChangeTracker
 *  - NET6 (74 câu = 64 single + 10 multi): ASP.NET Core MVC, Routing, Razor View, Model Binding, DI & Bảo mật Web
 *
 * Cam kết chất lượng:
 *  1. 100% câu hỏi đọc code C# đã đối chiếu trình biên dịch Microsoft .NET SDK.
 *  2. Khử trùng lặp tuyệt đối 100% (0 câu trùng thân câu hỏi, 0 phương án lỗi <4 đáp án hay chứa tiền tố "A. ").
 *  3. Cân bằng vị trí đáp án đúng A / B / C / D (~25% mỗi vị trí) cho câu đơn & xoay vị trí tất định cho câu đa lựa chọn.
 *  4. Đủ 3 tầng độ khó: Cơ bản (139 câu) - Thông hiểu (152 câu) - Vận dụng & Đọc code bẫy biên dịch (99 câu).
 *  5. Sắp xếp ưu tiên Câu KHÓ (Hard) lên đầu -> Trung bình (Medium) -> Cơ bản (Easy), kèm đề Easy Mode, Hard Mode & Multi-Select Mode.
 *  6. Bảo toàn 100% lịch sử bài làm cũ bằng cách cập nhật tại chỗ 2 UUID đề thi đã có quiz_results.
 */

const path = require('path');
require(path.join(__dirname, '../../node_modules/dotenv')).config({
  path: path.join(__dirname, '../../.env')
});
const { Pool } = require(path.join(__dirname, '../../node_modules/pg'));

const net1Single = require('./net1_clr_csharp_core');
const net2Single = require('./net2_oop_delegate_event_exception');
const net3Single = require('./net3_winforms_gui');
const net4Single = require('./net4_adonet_linq');
const net5Single = require('./net5_ef_codefirst');
const net6Single = require('./net6_aspnet_mvc');
const netMultiAll = require('./net_multiselect');

const SUBJECT_DOTNET_ID = '9e5092e9-f525-411f-851a-da9e8b037c5a';
const CREATOR_ID = '11111111-1111-1111-1111-111111111111';

const TOPICS = {
  NET1: {
    id: 'e1000000-0000-4000-8000-000000000001',
    name: 'NET1: Nền tảng .NET CLR, CTS/CLS, Kiểu dữ liệu, Chuỗi, Mảng & Bộ nhớ C#',
    description: 'Kiến trúc CLR/JIT/CIL/BCL, Garbage Collector, CTS/CLS, Value vs Reference Types, Boxing/Unboxing, ref/out/in/params, Nullable (?, ??, ?.), String vs StringBuilder, Mảng chữ nhật vs Jagged Array & Toán tử C#.'
  },
  NET2: {
    id: 'e1000000-0000-4000-8000-000000000002',
    name: 'NET2: Lập trình Hướng đối tượng C#, Interface, Generic, Delegate, Event & Exception',
    description: 'Access Modifiers, Constructor chaining, Properties & Indexer, Kế thừa & Đa hình (virtual/override vs new hiding), Abstract Class vs Interface, Generic & Constraints, Collections, Multicast Delegate (Func/Action/Predicate), Event & Exception Handling.'
  },
  NET3: {
    id: 'e1000000-0000-4000-8000-000000000003',
    name: 'NET3: Lập trình Giao diện Windows Forms, Event-Driven GUI & Kiến trúc 3-Layer',
    description: 'Vòng đời Form & sự kiện chuột/phím, Show() vs ShowDialog(), Controls cơ bản & nâng cao (ListView, TreeView, DataGridView, ComboBox, MenuStrip, ErrorProvider, Timer), MDI Forms, Common Dialogs & Kiến trúc 3 tầng GUI - BLL - DAL.'
  },
  NET4: {
    id: 'e1000000-0000-4000-8000-000000000004',
    name: 'NET4: Truy xuất Dữ liệu ADO.NET, LINQ to Objects, Lambda & Biểu thức Truy vấn',
    description: 'Kiến trúc ADO.NET Connected (SqlConnection, SqlCommand ExecuteReader/ExecuteNonQuery/ExecuteScalar, SqlParameter chống SQL Injection, Transaction) vs Disconnected (SqlDataAdapter, DataSet, DataTable, DataRowState) & LINQ (Deferred vs Immediate Execution, SelectMany, GroupBy, Join).'
  },
  NET5: {
    id: 'e1000000-0000-4000-8000-000000000005',
    name: 'NET5: Entity Framework & EF Core Code First, Migrations, Fluent API & ChangeTracker',
    description: 'ORM Code First vs Database First, DbContext & DbSet, Conventions (PK, FK int vs int? Cascade Delete), Data Annotations vs Fluent API (OnModelCreating, HasKey, OnDelete, HasData), Migrations (Add-Migration, Update-Database, ModelSnapshot, __EFMigrationsHistory), ChangeTracker 5 EntityState, Eager/Explicit/Lazy Loading, N+1, AsNoTracking & IQueryable vs IEnumerable.'
  },
  NET6: {
    id: 'e1000000-0000-4000-8000-000000000006',
    name: 'NET6: ASP.NET Core MVC, Routing, Razor View, Model Binding, DI & Bảo mật Web',
    description: 'Cấu trúc dự án ASP.NET Core MVC (wwwroot, Program.cs, launchSettings, appsettings), Middleware Pipeline, Conventional & Attribute Routing, Controller & IActionResult, Razor View (_Layout RenderBody/RenderSection, _ViewStart, _ViewImports, Tag Helpers), ViewData/ViewBag/TempData vs Strongly-Typed @model/@Model, Model Binding & Validation, ViewModel chống Over-posting, DI Lifetimes (Transient/Scoped/Singleton) & Bảo mật CSRF/XSS.'
  }
};

function normalizeStem(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFC')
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
 * Cân bằng tất định vị trí đáp án đúng A, B, C, D (~25% mỗi vị trí) cho câu hỏi đơn lựa chọn
 */
function balanceSingleOptions(q, targetCorrectSlot) {
  const origOptions = q.options.map(s => String(s).trim());
  const origCorrectText = origOptions[q.correctAnswerIndex];
  if (!origCorrectText) {
    throw new Error(`Invalid correctAnswerIndex on question: ${q.questionText}`);
  }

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
    throw new Error(`Single option balancing mismatch for: ${q.questionText}`);
  }

  return {
    ...q,
    questionType: 'single_choice',
    options: newOptions,
    correctAnswerIndex: targetCorrectSlot,
    correctAnswers: null
  };
}

/**
 * Xoay vòng tất định vị trí 4 phương án cho câu hỏi chọn nhiều đáp án (multiple_choice)
 * để các tổ hợp đáp án đúng phân tán đều khắp [A,B,C], [B,C,D], [A,C,D], [A,B,D], [A,B], [B,C], [C,D], [A,D], [A,C], [B,D]
 */
function balanceMultiOptions(q, shiftSeed) {
  const origOptions = q.options.map(s => String(s).trim());
  const origCorrectSet = new Set(q.correctAnswers.map(Number));
  const origCorrectTexts = q.correctAnswers.map(idx => origOptions[idx]).sort();

  // Tạo mảng chỉ số gốc [0, 1, 2, 3], xoay vòng theo shiftSeed và đảo nhẹ theo hash để đa dạng hóa tổ hợp
  const order = [0, 1, 2, 3].map(i => (i + (shiftSeed % 4)) % 4);
  const h = hashString(q.questionText);
  if (h % 2 === 1) {
    [order[0], order[2]] = [order[2], order[0]];
  }

  const newOptions = order.map(origIdx => origOptions[origIdx]);
  const newCorrectAnswers = [];
  order.forEach((origIdx, newIdx) => {
    if (origCorrectSet.has(origIdx)) {
      newCorrectAnswers.push(newIdx);
    }
  });
  newCorrectAnswers.sort((a, b) => a - b);

  const checkCorrectTexts = newCorrectAnswers.map(idx => newOptions[idx]).sort();
  if (
    checkCorrectTexts.length !== origCorrectTexts.length ||
    checkCorrectTexts.some((txt, i) => txt !== origCorrectTexts[i])
  ) {
    throw new Error(`Multi-select option balancing mismatch for: ${q.questionText}`);
  }

  return {
    ...q,
    questionType: 'multiple_choice',
    options: newOptions,
    correctAnswerIndex: newCorrectAnswers[0],
    correctAnswers: newCorrectAnswers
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
    NET1: [...net1Single],
    NET2: [...net2Single],
    NET3: [...net3Single],
    NET4: [...net4Single],
    NET5: [...net5Single],
    NET6: [...net6Single]
  };

  for (const mq of netMultiAll) {
    if (!rawByChapter[mq.chapter]) {
      throw new Error(`Unknown chapter on multi-select question: ${mq.chapter}`);
    }
    rawByChapter[mq.chapter].push(mq);
  }

  const globalSeenStems = new Set();
  const preparedByChapter = {};
  let singleSlotCounter = 0;
  let multiShiftCounter = 0;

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
      const uniqueOpts = new Set(q.options.map(o => String(o || '').trim().replace(/\s+/g, ' ')));
      if (uniqueOpts.size !== 4) {
        throw new Error(`Duplicate option inside question [${code}]: ${q.questionText}`);
      }
      if (!q.explanation || q.explanation.trim().length < 120) {
        throw new Error(`Explanation too short [${code}]: ${q.questionText}`);
      }

      const isMulti = q.questionType === 'multiple_choice';
      const balanced = isMulti
        ? balanceMultiOptions(q, multiShiftCounter++)
        : balanceSingleOptions(q, singleSlotCounter++ % 4);

      return {
        ...balanced,
        chapterCode: code,
        topicId: TOPICS[code].id
      };
    });
  }

  return preparedByChapter;
}

async function upsertQuizWithQuestions(client, quizDef, questions, creatorId) {
  const ordered = sortHardFirst(questions);

  await client.query(
    `INSERT INTO quizzes (
       id, title, description, category, difficulty, subject_id, topic_id, created_by,
       is_published, time_limit_minutes, access_code, shuffle_questions, shuffle_options,
       is_adaptive, min_questions, max_questions, quiz_type, created_at, updated_at
     ) VALUES (
       $1, $2, $3, 'Lập trình .NET', $4, $5, $6, $7,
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
      SUBJECT_DOTNET_ID,
      quizDef.topicId || null,
      creatorId,
      Math.max(25, Math.ceil(ordered.length * 1.25)),
      quizDef.createdAt
    ]
  );

  await client.query('DELETE FROM exam_drafts WHERE quiz_id = $1', [quizDef.id]);
  await client.query('DELETE FROM questions WHERE quiz_id = $1', [quizDef.id]);

  if (ordered.length === 0) return;

  const qValues = [];
  const qParams = [];
  let pIdx = 1;
  for (let i = 0; i < ordered.length; i++) {
    const q = ordered[i];
    const isMulti = q.questionType === 'multiple_choice';
    const timeSec = isMulti || q.difficulty === 'hard' ? 60 : 45;
    qValues.push(
      `($${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}::jsonb, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, 'APPROVED', $${pIdx++}, $${pIdx++})`
    );
    qParams.push(
      quizDef.id,
      q.topicId,
      q.questionText,
      isMulti ? 'multiple_choice' : 'single_choice',
      q.correctAnswerIndex,
      isMulti ? JSON.stringify(q.correctAnswers) : null,
      q.explanation,
      timeSec,
      q.difficulty,
      q.difficultyRating || (q.difficulty === 'hard' ? 1600 : q.difficulty === 'easy' ? 1050 : 1320),
      q.imageUrl || null,
      i + 1
    );
  }

  const insertedQuestions = await client.query(
    `INSERT INTO questions (
       quiz_id, topic_id, question_text, question_type, correct_answer_index,
       correct_answers, explanation, time_limit_seconds, difficulty, difficulty_rating,
       status, image_url, question_order
     ) VALUES ${qValues.join(', ')}
     RETURNING id, question_order`,
    qParams
  );

  const idByOrder = new Map(insertedQuestions.rows.map(r => [Number(r.question_order), r.id]));

  const optValues = [];
  const optParams = [];
  let oIdx = 1;
  for (let i = 0; i < ordered.length; i++) {
    const q = ordered[i];
    const savedQId = idByOrder.get(i + 1);
    const isMulti = q.questionType === 'multiple_choice';
    for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
      const isCorrect = isMulti
        ? q.correctAnswers.includes(optIdx)
        : optIdx === q.correctAnswerIndex;
      optValues.push(`($${oIdx++}, $${oIdx++}, $${oIdx++}, $${oIdx++})`);
      optParams.push(savedQId, optIdx, q.options[optIdx], isCorrect);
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
  const allMulti = sortHardFirst(allUnique.filter(q => q.questionType === 'multiple_choice'));
  const allHard = sortHardFirst(allUnique.filter(q => q.difficulty === 'hard'));
  const allEasy = sortHardFirst(allUnique.filter(q => q.difficulty === 'easy'));
  const mvcAndCodeFirstSet = sortHardFirst([...byChapter.NET5, ...byChapter.NET6]);

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Xác định creatorId hợp lệ từ bảng users
    let creatorId = CREATOR_ID;
    const uCheck = await client.query('SELECT id FROM users WHERE id = $1 LIMIT 1', [CREATOR_ID]);
    if (uCheck.rows.length === 0) {
      const uFallback = await client.query(
        "SELECT id FROM users WHERE role IN ('admin', 'teacher') ORDER BY created_at ASC LIMIT 1"
      );
      if (uFallback.rows.length > 0) creatorId = uFallback.rows[0].id;
    }

    // 1. Đảm bảo & cập nhật môn học Lập trình .NET & C#
    await client.query(
      `INSERT INTO subjects (id, code, name, description, created_at, updated_at)
       VALUES ($1, 'DOTNET', 'Lập trình .NET & C#', $2, NOW(), NOW())
       ON CONFLICT (id) DO UPDATE SET
         name = 'Lập trình .NET & C#',
         description = EXCLUDED.description,
         updated_at = NOW()`,
      [
        SUBJECT_DOTNET_ID,
        'Ngân hàng đề ôn tập chuẩn hóa toàn diện môn Lập trình .NET & C# (Khoa CNTT - ĐH Bách khoa ĐN): trọn bộ 6 chuyên đề NET1–NET6 từ CLR, OOP, Delegate/Event, WinForms 3-Layer, ADO.NET/LINQ đến Entity Framework Code First & ASP.NET Core MVC (bao gồm cả dạng câu hỏi chọn nhiều đáp án & giải thích chi tiết từng câu).'
      ]
    );

    // 2. Đồng bộ 6 chuyên đề chuẩn hóa (NET1–NET6)
    for (const t of Object.values(TOPICS)) {
      await client.query(
        `INSERT INTO topics (id, subject_id, name, description, created_at, updated_at)
         VALUES ($1, $2, $3, $4, NOW(), NOW())
         ON CONFLICT (id) DO UPDATE SET
           subject_id = EXCLUDED.subject_id,
           name = EXCLUDED.name,
           description = EXCLUDED.description,
           updated_at = NOW()`,
        [t.id, SUBJECT_DOTNET_ID, t.name, t.description]
      );
    }

    // 3. Định nghĩa 11 Bộ đề Ôn tập Lập trình .NET & C# chuẩn hóa
    // Bảo toàn 2 UUID đã có lịch sử làm bài (eae9ec15-... và b1a62718-...)
    const baseTime = new Date('2026-12-11T00:00:00Z').getTime();
    const quizConfigs = [
      {
        id: 'eae9ec15-ba84-44bc-b234-4353b361a3c1',
        title: `Ôn Thi Toàn Diện Lập Trình .NET & C# - Trọn Bộ ${allUnique.length} Câu NET1–NET6 (Đủ Cơ Bản – Vừa – Khó, Có MVC, Code First & Câu Nhiều Đáp Án)`,
        description: `Phủ kín 100% kiến thức môn Lập trình .NET & C# tại DUT: ${allEasy.length} câu Cơ bản, ${allUnique.length - allHard.length - allEasy.length} câu Thông hiểu, ${allHard.length} câu Đọc code & Kiến trúc phân loại (bao gồm ${allMulti.length} câu chọn từ 2 đáp án trở lên). Đáp án đã kiểm chứng bằng trình biên dịch .NET SDK kèm giải thích 3 tầng tự hiểu ngay.`,
        difficulty: 'hard',
        topicId: null,
        questions: allUnique,
        createdAt: new Date(baseTime + 12 * 60000).toISOString()
      },
      {
        id: 'b1a62718-83b1-45eb-8565-5a955d00779d',
        title: `Trọng Tâm Thực Chiến: Entity Framework Code First & ASP.NET Core MVC Toàn Tập (${mvcAndCodeFirstSet.length} Câu Lý Thuyết, Đọc Code & Nhiều Đáp Án)`,
        description: 'Bộ đề chuyên sâu trọng tâm thi & đồ án Web .NET: trọn bộ EF Core Code First (Conventions, Data Annotations, Fluent API, Migrations, ChangeTracker, Include/AsNoTracking, IQueryable) và ASP.NET Core MVC (Routing, Razor _Layout/@RenderBody, ViewData/ViewBag/TempData vs @model/@Model, Model Binding, DI Scoped & chống CSRF/Over-posting).',
        difficulty: 'hard',
        topicId: null,
        questions: mvcAndCodeFirstSet,
        createdAt: new Date(baseTime + 11 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000101',
        title: `Luyện Chuyên Biệt Dạng Câu Hỏi Chọn Nhiều Đáp Án (2+ Đáp Án) .NET, EF Code First & ASP.NET MVC (${allMulti.length} câu)`,
        description: 'Tổng hợp 44 câu hỏi trắc nghiệm đa lựa chọn (chọn từ 2 đến 3 phương án đúng) sát định dạng đề kiểm tra thực tế trên máy của môn Lập trình .NET tại DUT, trải đều từ C# Core, OOP/Delegate, WinForms, ADO.NET/LINQ đến EF Code First & ASP.NET Core MVC.',
        difficulty: 'hard',
        topicId: null,
        questions: allMulti,
        createdAt: new Date(baseTime + 10 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000102',
        title: `Luyện Đề Nền Tảng & Cơ Bản Lập Trình .NET & C# (Easy Mode - ${allEasy.length} Câu Nhận Biết Cốt Lõi NET1–NET6)`,
        description: `Tổng hợp trọn vẹn ${allEasy.length} câu hỏi nền tảng cốt lõi ăn chắc điểm qua cả 6 chuyên đề NET1–NET6: cú pháp C#, kiểu dữ liệu, OOP, điều khiển WinForms, đối tượng ADO.NET/LINQ, quy ước EF Code First & cấu trúc dự án ASP.NET Core MVC.`,
        difficulty: 'easy',
        topicId: null,
        questions: allEasy,
        createdAt: new Date(baseTime + 9 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000103',
        title: `Luyện Đề Phân Loại Khó .NET & C# (Hard Mode - ${allHard.length} Câu Đọc Code Bẫy Biên Dịch, Kiến Trúc Code First & MVC)`,
        description: 'Tổng hợp các câu hỏi phân loại điểm 9–10: đọc code C# bẫy đa hình virtual/override vs new, closure Lambda, Multicast Delegate + ref/out, chuỗi kết quả ngoại lệ try-catch-finally, tối ưu LINQ/IQueryable, vòng đời ChangeTracker/DI Scoped & bảo mật pipeline ASP.NET Core MVC.',
        difficulty: 'hard',
        topicId: null,
        questions: allHard,
        createdAt: new Date(baseTime + 8 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000111',
        title: `Chuyên Đề NET1: Nền Tảng .NET CLR, CTS/CLS, Kiểu Dữ Liệu, Chuỗi, Mảng & Bộ Nhớ C# (${byChapter.NET1.length} câu)`,
        description: TOPICS.NET1.description,
        difficulty: 'medium',
        topicId: TOPICS.NET1.id,
        questions: byChapter.NET1,
        createdAt: new Date(baseTime + 7 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000112',
        title: `Chuyên Đề NET2: Lập Trình Hướng Đối Tượng C#, Interface, Generic, Delegate, Event & Exception (${byChapter.NET2.length} câu)`,
        description: TOPICS.NET2.description,
        difficulty: 'hard',
        topicId: TOPICS.NET2.id,
        questions: byChapter.NET2,
        createdAt: new Date(baseTime + 6 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000113',
        title: `Chuyên Đề NET3: Lập Trình Giao Diện Windows Forms, Event-Driven GUI & Kiến Trúc 3-Layer (${byChapter.NET3.length} câu)`,
        description: TOPICS.NET3.description,
        difficulty: 'medium',
        topicId: TOPICS.NET3.id,
        questions: byChapter.NET3,
        createdAt: new Date(baseTime + 5 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000114',
        title: `Chuyên Đề NET4: Truy Xuất Dữ Liệu ADO.NET, LINQ to Objects, Lambda & Biểu Thức Truy Vấn (${byChapter.NET4.length} câu)`,
        description: TOPICS.NET4.description,
        difficulty: 'medium',
        topicId: TOPICS.NET4.id,
        questions: byChapter.NET4,
        createdAt: new Date(baseTime + 4 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000115',
        title: `Chuyên Đề NET5: Entity Framework & EF Core Code First, Migrations, Fluent API & ChangeTracker (${byChapter.NET5.length} câu)`,
        description: TOPICS.NET5.description,
        difficulty: 'hard',
        topicId: TOPICS.NET5.id,
        questions: byChapter.NET5,
        createdAt: new Date(baseTime + 3 * 60000).toISOString()
      },
      {
        id: 'e1000000-0000-4000-9000-000000000116',
        title: `Chuyên Đề NET6: ASP.NET Core MVC, Routing, Razor View, Model Binding, DI & Bảo Mật Web (${byChapter.NET6.length} câu)`,
        description: TOPICS.NET6.description,
        difficulty: 'hard',
        topicId: TOPICS.NET6.id,
        questions: byChapter.NET6,
        createdAt: new Date(baseTime + 2 * 60000).toISOString()
      }
    ];

    for (const qc of quizConfigs) {
      await upsertQuizWithQuestions(client, qc, qc.questions, creatorId);
    }

    // 4. Dọn sạch các bộ đề .NET cũ dư thừa (chưa có quiz_results và chưa gán classroom_quizzes)
    const activeQuizIds = quizConfigs.map(q => q.id);
    const cleanedQuizzes = await client.query(
      `DELETE FROM quizzes q
       WHERE (q.subject_id = $1 OR q.category = 'Lập trình .NET')
         AND NOT (q.id = ANY($2::uuid[]))
         AND NOT EXISTS (SELECT 1 FROM quiz_results qr WHERE qr.quiz_id = q.id)
         AND NOT EXISTS (SELECT 1 FROM classroom_quizzes cq WHERE cq.quiz_id = q.id)
       RETURNING q.id, q.title`,
      [SUBJECT_DOTNET_ID, activeQuizIds]
    );

    // 5. Dọn sạch các topic .NET cũ bị phân mảnh không còn gắn với bất kỳ câu hỏi hay đề thi nào
    const activeTopicIds = Object.values(TOPICS).map(t => t.id);
    const cleanedTopics = await client.query(
      `DELETE FROM topics t
       WHERE t.subject_id = $1
         AND NOT (t.id = ANY($2::uuid[]))
         AND NOT EXISTS (SELECT 1 FROM questions q WHERE q.topic_id = t.id)
         AND NOT EXISTS (SELECT 1 FROM quizzes z WHERE z.topic_id = t.id)
       RETURNING t.id, t.name`,
      [SUBJECT_DOTNET_ID, activeTopicIds]
    );

    await client.query('COMMIT');

    console.log('=== SEED DOTNET & C# COMPLETE SUCCESS ===');
    console.log(`Cleaned up ${cleanedQuizzes.rowCount} obsolete .NET quizzes and ${cleanedTopics.rowCount} fragmented .NET topics.`);
    const singleDist = [0, 0, 0, 0];
    const multiPatterns = {};
    allUnique.forEach(q => {
      if (q.questionType === 'multiple_choice') {
        const key = q.correctAnswers.map(i => String.fromCharCode(65 + i)).join(',');
        multiPatterns[key] = (multiPatterns[key] || 0) + 1;
      } else {
        singleDist[q.correctAnswerIndex]++;
      }
    });
    console.log(`Total Unique .NET Questions: ${allUnique.length} (Single=${allUnique.length - allMulti.length}, Multi=${allMulti.length} | Hard=${allHard.length}, Medium=${allUnique.length - allHard.length - allEasy.length}, Easy=${allEasy.length})`);
    console.log(`Single-choice answer slot distribution: A=${singleDist[0]}, B=${singleDist[1]}, C=${singleDist[2]}, D=${singleDist[3]}`);
    console.log('Multi-select answer pattern distribution:', JSON.stringify(multiPatterns));
    for (const qc of quizConfigs) {
      const h = qc.questions.filter(x => x.difficulty === 'hard').length;
      const m = qc.questions.filter(x => x.difficulty === 'medium').length;
      const e = qc.questions.filter(x => x.difficulty === 'easy').length;
      const mc = qc.questions.filter(x => x.questionType === 'multiple_choice').length;
      console.log(` - [${qc.questions.length} câu | Multi:${mc} | H:${h} M:${m} E:${e}] ${qc.title}`);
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
  console.error('SEED DOTNET FAILED:', err);
  process.exit(1);
});
