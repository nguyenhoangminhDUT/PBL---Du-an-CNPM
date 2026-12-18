#!/usr/bin/env node
/**
 * Ngân hàng .NET/C#: 430 câu (375 single, 55 multi).
 * Câu hỏi và lựa chọn tiếng Anh; đáp án và giải thích tiếng Việt.
 * Giữ nguyên số lượng, nội dung và thứ tự phương án của 100 câu PDF gốc.
 * 15 câu sửa từ nguồn lỗi/mơ hồ và 315 câu bổ sung có source.kind riêng.
 * Không cân bằng/đảo phương án vì sẽ phá các lựa chọn tham chiếu A/B/C/D.
 * Bản chụp câu hỏi đã có bài làm được giữ riêng trước khi thay ngân hàng.
 */

const path = require('path');
const { randomUUID, createHash } = require('crypto');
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
const reviewQuestions = require('./net_review');
const netMultiAll = require('./net_multiselect');

const SUBJECT_DOTNET_ID = '9e5092e9-f525-411f-851a-da9e8b037c5a';
const CREATOR_ID = '11111111-1111-1111-1111-111111111111';

const TOPICS = {
  NET1: {
    id: 'e1000000-0000-4000-8000-000000000001',
    name: 'NET1: Nền tảng .NET CLR, CTS/CLS, Kiểu dữ liệu, Chuỗi, Mảng & Bộ nhớ C#',
    description: 'Assembly, manifest, GAC, satellite assembly, kiến trúc CLR/JIT/CIL/BCL, Garbage Collector, CTS/CLS, Value vs Reference Types, Boxing/Unboxing, ref/out/in/params, Nullable (?, ??, ?.), String vs StringBuilder, Mảng chữ nhật vs Jagged Array & Toán tử C#.'
  },
  NET2: {
    id: 'e1000000-0000-4000-8000-000000000002',
    name: 'NET2: Lập trình Hướng đối tượng C#, Interface, Generic, Delegate, Event & Exception',
    description: 'Access Modifiers, Constructor chaining, Properties & Indexer, Kế thừa & Đa hình (virtual/override vs new hiding), Abstract Class vs Interface, Generic & Constraints, Collections, Multicast Delegate (Func/Action/Predicate), Event & Exception Handling.'
  },
  NET3: {
    id: 'e1000000-0000-4000-8000-000000000003',
    name: 'NET3: Lập trình Giao diện Windows Forms, Event-Driven GUI & Kiến trúc 3-Layer',
    description: 'Vòng đời Form & sự kiện chuột/phím, Show() vs ShowDialog(), Controls cơ bản & nâng cao (ListView, TreeView, DataGridView, ComboBox, MenuStrip, ErrorProvider, Timer), MDI Forms, Common Dialogs & Kiến trúc 3 tầng GUI - BLL - DAL, DTO, kiểm thử BLL và giao dịch.'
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

  for (const mq of [...netMultiAll, ...reviewQuestions]) {
    if (!rawByChapter[mq.chapter]) {
      throw new Error(`Unknown chapter on question: ${mq.chapter}`);
    }
    rawByChapter[mq.chapter].push(mq);
  }

  const globalSeenStems = new Set();
  const preparedByChapter = {};

  for (const [code, list] of Object.entries(rawByChapter)) {
    const sorted = sortHardFirst(list);
    preparedByChapter[code] = sorted.map((q) => {
      const stemKey = normalizeStem(q.questionText);
      if (globalSeenStems.has(stemKey)) {
        throw new Error(`Duplicate question stem detected [${code}]: ${q.questionText}`);
      }
      globalSeenStems.add(stemKey);

      if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5 ||
          q.options.some(o => typeof o !== 'string' || !o.trim())) {
        throw new Error(`Question must have 2–5 nonempty options [${q.bankId}]`);
      }
      if (!q.explanation || q.explanation.trim().length < 120) {
        throw new Error(`Explanation too short [${q.bankId}]`);
      }
      if (/[À-ỹ]/u.test(q.questionText) || q.options.some(o => /[À-ỹ]/u.test(o))) {
        throw new Error(`Question and options must be English [${q.bankId}]`);
      }
      const isMulti = q.questionType === 'multiple_choice';
      const correct = isMulti ? q.correctAnswers : [q.correctAnswerIndex];
      if (!Array.isArray(correct) || correct.length < (isMulti ? 2 : 1) ||
          new Set(correct).size !== correct.length ||
          correct.some(i => !Number.isInteger(i) || i < 0 || i >= q.options.length) ||
          q.correctAnswerIndex !== correct[0]) {
        throw new Error(`Invalid answer indices [${q.bankId}]`);
      }
      const uniqueOpts = new Set(q.options.map(o => o.trim().replace(/\s+/g, ' ')));
      // NET1-S007 has duplicate correct choices in the PDF; retain both faithfully.
      if (uniqueOpts.size !== q.options.length && q.bankId !== 'NET1-S007') {
        throw new Error(`Duplicate option [${q.bankId}]`);
      }

      return {
        ...q,
        questionType: isMulti ? 'multiple_choice' : 'single_choice',
        correctAnswers: isMulti ? [...correct] : null,
        options: [...q.options],
        chapterCode: code,
        topicId: TOPICS[code].id
      };
    });
  }

  return preparedByChapter;
}

async function captureHistory(client) {
  const results = await client.query(
    `SELECT r.* FROM quiz_results r JOIN quizzes q ON q.id = r.quiz_id
     WHERE q.subject_id = $1 ORDER BY r.id`, [SUBJECT_DOTNET_ID]
  );
  const answers = await client.query(
    `SELECT sa.id, sa.result_id, sa.question_index, sa.selected_answer_index,
       sa.selected_answers, sa.is_correct, sa.feedback, sa.rubric_scores,
       sa.time_taken_seconds, q.question_text, q.question_type, q.correct_answer_index,
       q.correct_answers, q.explanation, q.image_url,
       COALESCE((SELECT jsonb_agg(jsonb_build_object(
         'index', o.option_index, 'text', o.option_text, 'correct', o.is_correct
       ) ORDER BY o.option_index) FROM question_options o WHERE o.question_id = q.id), '[]'::jsonb) AS options
     FROM student_answers sa JOIN quiz_results r ON r.id = sa.result_id
     JOIN quizzes z ON z.id = r.quiz_id LEFT JOIN questions q ON q.id = sa.question_id
     WHERE z.subject_id = $1 ORDER BY sa.id`, [SUBJECT_DOTNET_ID]
  );
  const drafts = await client.query(
    `SELECT d.* FROM exam_drafts d JOIN quizzes q ON q.id = d.quiz_id
     WHERE q.subject_id = $1 ORDER BY d.id`, [SUBJECT_DOTNET_ID]
  );
  return {
    draftCount: drafts.rows.length,
    resultCount: results.rows.length,
    answerCount: answers.rows.length,
    digest: createHash('sha256').update(JSON.stringify([results.rows, answers.rows, drafts.rows])).digest('hex')
  };
}

async function preserveAnsweredQuestions(client, quizId) {
  const referenced = await client.query(
    `SELECT q.id FROM questions q WHERE q.quiz_id = $1
     AND EXISTS (SELECT 1 FROM student_answers sa WHERE sa.question_id = q.id)`,
    [quizId]
  );
  if (!referenced.rows.length) return;
  const mapping = JSON.stringify(referenced.rows.map(row => ({
    original_id: row.id, snapshot_id: randomUUID()
  })));
  await client.query(
    `INSERT INTO questions (
       id, quiz_id, topic_id, question_text, question_type, correct_answer_index,
       correct_answers, explanation, time_limit_seconds, difficulty, difficulty_rating,
       times_served, times_correct, status, image_url, question_order, created_at, updated_at
     ) SELECT m.snapshot_id, NULL, q.topic_id, q.question_text, q.question_type,
       q.correct_answer_index, q.correct_answers, q.explanation, q.time_limit_seconds,
       q.difficulty, q.difficulty_rating, q.times_served, q.times_correct, 'REJECTED',
       q.image_url, q.question_order, q.created_at, q.updated_at
     FROM questions q JOIN jsonb_to_recordset($1::jsonb)
       AS m(original_id uuid, snapshot_id uuid) ON m.original_id = q.id`,
    [mapping]
  );
  await client.query(
    `INSERT INTO question_options (question_id, option_index, option_text, is_correct)
     SELECT m.snapshot_id, o.option_index, o.option_text, o.is_correct
     FROM question_options o JOIN jsonb_to_recordset($1::jsonb)
       AS m(original_id uuid, snapshot_id uuid) ON m.original_id = o.question_id`,
    [mapping]
  );
  await client.query(
    `UPDATE student_answers sa SET question_id = m.snapshot_id
     FROM jsonb_to_recordset($1::jsonb) AS m(original_id uuid, snapshot_id uuid)
     WHERE sa.question_id = m.original_id`,
    [mapping]
  );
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

  await preserveAnsweredQuestions(client, quizDef.id);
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

async function main({ rollback = false } = {}) {
  const byChapter = buildChapterQuestions();
  const allUnique = sortHardFirst(Object.values(byChapter).flat());
  const allMulti = sortHardFirst(allUnique.filter(q => q.questionType === 'multiple_choice'));
  const allHard = sortHardFirst(allUnique.filter(q => q.difficulty === 'hard'));
  const allEasy = sortHardFirst(allUnique.filter(q => q.difficulty === 'easy'));
  const reviewSet = allUnique.filter(q => q.reviewTopic);
  const mvcAndCodeFirstSet = sortHardFirst([...byChapter.NET5, ...byChapter.NET6]);

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    // Lock writes during replacement; preserve drafts and reject any containing answers.
    await client.query('LOCK TABLE quizzes, questions, question_options, quiz_results, student_answers, exam_drafts IN SHARE ROW EXCLUSIVE MODE');
    const drafts = await client.query(
      `SELECT d.answers FROM exam_drafts d JOIN quizzes q ON q.id = d.quiz_id WHERE q.subject_id = $1`,
      [SUBJECT_DOTNET_ID]
    );
    const hasAnswer = value => value !== null && value !== -1 && value !== '' &&
      !(Array.isArray(value) && value.length === 0);
    if (drafts.rows.some(d => !Array.isArray(d.answers) || d.answers.some(hasAnswer))) {
      throw new Error('Cannot replace .NET bank while a saved attempt contains answers.');
    }

    const historyBefore = await captureHistory(client);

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

    // 3. Định nghĩa 12 Bộ đề Ôn tập Lập trình .NET & C# chuẩn hóa
    // Bảo toàn 2 UUID đã có lịch sử làm bài (eae9ec15-... và b1a62718-...)
    const baseTime = new Date('2026-12-11T00:00:00Z').getTime();
    const quizConfigs = [
      {
        id: 'e1000000-0000-4000-9000-000000000104',
        title: `Ôn thi .NET & C# theo 10 chủ đề (${reviewSet.length} câu)`,
        description: 'Mỗi chủ đề có 4 câu. Ôn C# cơ bản, OOP, kiến trúc 3 lớp, xử lý ngoại lệ, interface và collection, generic, assembly, delegate và event, ADO.NET và Entity Framework. Câu hỏi và lựa chọn bằng tiếng Anh, đáp án và giải thích bằng tiếng Việt.',
        difficulty: 'medium',
        topicId: null,
        questions: reviewSet,
        createdAt: new Date(baseTime + 13 * 60000).toISOString()
      },
      {
        id: 'eae9ec15-ba84-44bc-b234-4353b361a3c1',
        title: `Ôn Thi Toàn Diện Lập Trình .NET & C# - Trọn Bộ ${allUnique.length} Câu NET1–NET6 (Đủ Cơ Bản – Vừa – Khó, Có MVC, Code First & Câu Nhiều Đáp Án)`,
        description: `Ôn tập 6 chuyên đề .NET và C# với ${allEasy.length} câu Cơ bản, ${allUnique.length - allHard.length - allEasy.length} câu Thông hiểu, ${allHard.length} câu Đọc code & Kiến trúc phân loại (bao gồm ${allMulti.length} câu chọn từ 2 đáp án trở lên). Câu hỏi và lựa chọn tiếng Anh; đáp án và giải thích tiếng Việt. Giữ nguyên phương án của câu PDF gốc; câu bổ sung có thông tin nguồn riêng.`,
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
        description: `Tổng hợp ${allMulti.length} câu hỏi trắc nghiệm đa lựa chọn (chọn từ 2 đến 3 phương án đúng) sát định dạng đề kiểm tra thực tế trên máy của môn Lập trình .NET tại DUT, trải đều từ C# Core, OOP/Delegate, WinForms, ADO.NET/LINQ đến EF Code First & ASP.NET Core MVC.`,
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

    const historyAfter = await captureHistory(client);
    if (historyBefore.digest !== historyAfter.digest) {
      throw new Error('Historical answers changed during bank replacement; rolling back.');
    }

    await client.query(rollback ? 'ROLLBACK' : 'COMMIT');

    console.log(rollback ? '=== DOTNET ROLLBACK VERIFICATION PASSED ===' : '=== SEED DOTNET & C# COMPLETE SUCCESS ===');
    console.log(`Preserved ${historyAfter.resultCount} results, ${historyAfter.answerCount} historical answers and ${historyAfter.draftCount} unanswered drafts.`);
    const singleDist = [0, 0, 0, 0, 0];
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
    console.log(`Single-choice answer slot distribution: A=${singleDist[0]}, B=${singleDist[1]}, C=${singleDist[2]}, D=${singleDist[3]}, E=${singleDist[4]}`);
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

module.exports = { buildChapterQuestions, sortHardFirst, upsertQuizWithQuestions, preserveAnsweredQuestions, captureHistory, main };

if (require.main === module && process.argv.includes('--dry-run')) {
  const chapters = buildChapterQuestions();
  const all = Object.values(chapters).flat();
  console.log(JSON.stringify({
    total: all.length,
    single: all.filter(q => q.questionType === 'single_choice').length,
    multi: all.filter(q => q.questionType === 'multiple_choice').length,
    sources: all.reduce((counts, q) => { counts[q.source.kind] = (counts[q.source.kind] || 0) + 1; return counts; }, {}),
    chapters: Object.fromEntries(Object.entries(chapters).map(([code, qs]) => [code, qs.length]))
  }, null, 2));
} else if (require.main === module) main({ rollback: process.argv.includes('--rollback') }).catch(err => {
  console.error('SEED DOTNET FAILED:', err);
  process.exit(1);
});
