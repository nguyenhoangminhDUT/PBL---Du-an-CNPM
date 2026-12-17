const IQuizRepository = require('../../domain/repositories/IQuizRepository');
const Quiz = require('../../domain/entities/Quiz');
const Question = require('../../domain/entities/Question');
const QuestionOption = require('../../domain/entities/QuestionOption');
const { query, getClient } = require('../database/postgres');
const cacheService = require('../services/CacheService');

class PostgresQuizRepository extends IQuizRepository {
  async _loadQuestionsForQuiz(quizId, client = null) {
    const qRunner = client ? client.query.bind(client) : query;
    const questionsRes = await qRunner(
      `SELECT q.*, t.name as topic_name 
       FROM questions q 
       LEFT JOIN topics t ON q.topic_id = t.id 
       WHERE q.quiz_id = $1 
       ORDER BY q.question_order ASC, q.created_at ASC`,
      [quizId]
    );

    if (questionsRes.rows.length === 0) return [];

    const questionIds = questionsRes.rows.map(q => q.id);
    const optionsRes = await qRunner(
      'SELECT * FROM question_options WHERE question_id = ANY($1) ORDER BY option_index ASC',
      [questionIds]
    );

    const optionsByQuestionId = {};
    for (const opt of optionsRes.rows) {
      if (!optionsByQuestionId[opt.question_id]) {
        optionsByQuestionId[opt.question_id] = [];
      }
      optionsByQuestionId[opt.question_id].push(
        new QuestionOption({
          id: opt.id,
          questionId: opt.question_id,
          optionIndex: opt.option_index,
          optionText: opt.option_text,
          isCorrect: opt.is_correct
        })
      );
    }

    return questionsRes.rows.map(qRow => {
      const qType = qRow.question_type || 'single_choice';
      let qOptions = optionsByQuestionId[qRow.id] || [];
      if (qType !== 'fill_blank' && qType !== 'short_answer' && (!Array.isArray(qOptions) || qOptions.length < 2)) {
        const rawCorrect = Number(qRow.correct_answer_index) === 1 ? 1 : 0;
        qOptions = [
          new QuestionOption({ questionId: qRow.id, optionIndex: 0, optionText: 'Đúng', isCorrect: rawCorrect === 0 }),
          new QuestionOption({ questionId: qRow.id, optionIndex: 1, optionText: 'Sai', isCorrect: rawCorrect === 1 })
        ];
      }
      let correctIdx = Number(qRow.correct_answer_index);
      if (qOptions.length > 0 && (isNaN(correctIdx) || correctIdx < 0 || correctIdx >= qOptions.length)) {
        correctIdx = 0;
      }
      return new Question({
        id: qRow.id,
        quizId: qRow.quiz_id,
        topicId: qRow.topic_id,
        topicName: qRow.topic_name,
        questionText: qRow.question_text || 'Câu hỏi',
        questionType: qType,
        options: qOptions,
        correctAnswerIndex: correctIdx,
        correctAnswers: qRow.correct_answers,
        explanation: qRow.explanation,
        timeLimitSeconds: qRow.time_limit_seconds,
        difficulty: qRow.difficulty,
        difficultyRating: Number(qRow.difficulty_rating) || (qRow.difficulty === 'easy' ? 950 : (qRow.difficulty === 'hard' ? 1550 : 1200)),
        timesServed: Number(qRow.times_served) || 0,
        timesCorrect: Number(qRow.times_correct) || 0,
        status: qRow.status,
        imageUrl: qRow.image_url,
        questionOrder: qRow.question_order,
        createdAt: qRow.created_at
      });
    });
  }

  _mapRowToEntity(row, questions = [], questionCount = null) {
    if (!row) return null;
    return new Quiz({
      id: row.id,
      title: row.title,
      description: row.description,
      category: row.category,
      difficulty: row.difficulty,
      subjectId: row.subject_id,
      topicId: row.topic_id,
      createdBy: row.created_by,
      creatorName: row.creator_name,
      questions,
      questionCount: questionCount !== null ? questionCount : (row.question_count || questions.length),
      isPublished: row.is_published,
      totalAttempts: row.total_attempts,
      averageScore: Number(row.average_score),
      timeLimitMinutes: row.time_limit_minutes,
      accessCode: row.access_code,
      startTime: row.start_time,
      endTime: row.end_time,
      shuffleQuestions: row.shuffle_questions,
      shuffleOptions: row.shuffle_options,
      isAdaptive: Boolean(row.is_adaptive),
      minQuestions: Number(row.min_questions) || 8,
      maxQuestions: Number(row.max_questions) || 15,
      quizType: row.quiz_type || 'exam',
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findAll({ category, difficulty, search, quizType, isPublished = true, includeQuestions = false, currentUser = null } = {}) {
    let sql = `
      SELECT q.*, u.name as creator_name,
             COALESCE(qc.question_count, 0)::integer as question_count
      FROM quizzes q
      LEFT JOIN users u ON q.created_by = u.id
      LEFT JOIN (
        SELECT quiz_id, COUNT(*) as question_count 
        FROM questions 
        GROUP BY quiz_id
      ) qc ON q.id = qc.quiz_id
      WHERE 1=1
    `;
    const params = [];
    let idx = 1;

    if (isPublished !== undefined && isPublished !== null) {
      sql += ` AND q.is_published = $${idx++}`;
      params.push(isPublished);
    }

    if (category) {
      sql += ` AND LOWER(q.category) = LOWER($${idx++})`;
      params.push(category);
    }

    if (difficulty) {
      sql += ` AND q.difficulty = $${idx++}`;
      params.push(difficulty);
    }

    if (quizType && quizType !== 'all') {
      sql += ` AND q.quiz_type = $${idx++}`;
      params.push(quizType);
    }

    if (search) {
      sql += ` AND (q.title ILIKE $${idx} OR q.description ILIKE $${idx})`;
      params.push(`%${search}%`);
      idx++;
    }

    // Cách ly đề thi chính thức được gán riêng cho Lớp học phần:
    // - Sinh viên chỉ thấy đề tự luyện (practice), đề thi chung toàn trường (chưa gán lớp nào), hoặc đề thi thuộc lớp mình học.
    // - Giảng viên chỉ thấy đề tự luyện, đề mình tạo, đề thi chung chưa gán lớp, hoặc đề gán vào lớp mình phụ trách.
    if (currentUser?.role === 'student' && currentUser?.id) {
      sql += `
        AND (
          COALESCE(q.quiz_type, 'exam') = 'practice'
          OR NOT EXISTS (SELECT 1 FROM classroom_quizzes cq WHERE cq.quiz_id = q.id)
          OR EXISTS (
            SELECT 1 FROM classroom_quizzes cq
            JOIN classroom_students cs ON cs.classroom_id = cq.classroom_id
            WHERE cq.quiz_id = q.id AND cs.student_id = $${idx}
          )
        )
      `;
      params.push(currentUser.id);
      idx++;
    } else if (currentUser?.role === 'teacher' && currentUser?.id) {
      sql += `
        AND (
          COALESCE(q.quiz_type, 'exam') = 'practice'
          OR q.created_by = $${idx}
          OR NOT EXISTS (SELECT 1 FROM classroom_quizzes cq WHERE cq.quiz_id = q.id)
          OR EXISTS (
            SELECT 1 FROM classroom_quizzes cq
            JOIN classrooms c ON c.id = cq.classroom_id
            WHERE cq.quiz_id = q.id AND c.teacher_id = $${idx}
          )
        )
      `;
      params.push(currentUser.id);
      idx++;
    }

    sql += ' ORDER BY q.created_at DESC';

    const res = await query(sql, params);
    const quizzes = [];

    for (const row of res.rows) {
      let questions = [];
      if (includeQuestions) {
        questions = await this._loadQuestionsForQuiz(row.id);
      }
      quizzes.push(this._mapRowToEntity(row, questions, row.question_count));
    }

    return quizzes;
  }

  async findByTeacherId(teacherId, { includeQuestions = false } = {}) {
    const sql = `
      SELECT q.*, u.name as creator_name,
             COALESCE(qc.question_count, 0)::integer as question_count
      FROM quizzes q
      LEFT JOIN users u ON q.created_by = u.id
      LEFT JOIN (
        SELECT quiz_id, COUNT(*) as question_count 
        FROM questions 
        GROUP BY quiz_id
      ) qc ON q.id = qc.quiz_id
      WHERE q.created_by = $1
      ORDER BY q.created_at DESC
    `;
    const res = await query(sql, [teacherId]);
    const quizzes = [];

    for (const row of res.rows) {
      let questions = [];
      if (includeQuestions) {
        questions = await this._loadQuestionsForQuiz(row.id);
      }
      quizzes.push(this._mapRowToEntity(row, questions, row.question_count));
    }

    return quizzes;
  }

  async checkStudentClassroomAccess(quizId, studentId) {
    if (!quizId || !studentId) return false;
    const sql = `
      SELECT
        EXISTS (SELECT 1 FROM classroom_quizzes cq WHERE cq.quiz_id = $1) AS is_class_restricted,
        EXISTS (
          SELECT 1 FROM classroom_quizzes cq
          JOIN classroom_students cs ON cs.classroom_id = cq.classroom_id
          WHERE cq.quiz_id = $1 AND cs.student_id = $2
        ) AS is_enrolled
    `;
    const res = await query(sql, [quizId, studentId]);
    const row = res.rows[0];
    if (!row || !row.is_class_restricted) return true;
    return Boolean(row.is_enrolled);
  }

  async findById(id) {
    if (!id) return null;
    const cacheKey = `quiz:detail:${id}`;
    const cached = cacheService.get(cacheKey);
    if (cached) return cached;

    const sql = `
      SELECT q.*, u.name as creator_name
      FROM quizzes q
      LEFT JOIN users u ON q.created_by = u.id
      WHERE q.id = $1
    `;
    const res = await query(sql, [id]);
    if (res.rows.length === 0) return null;

    const questions = await this._loadQuestionsForQuiz(id);
    const quizEntity = this._mapRowToEntity(res.rows[0], questions);
    cacheService.set(cacheKey, quizEntity, 120); // Cache trong 2 phút
    return quizEntity;
  }

  async create(quizEntity) {
    const client = await getClient();
    try {
      await client.query('BEGIN');

      const quizSql = `
        INSERT INTO quizzes (
          title, description, category, difficulty, subject_id, topic_id, created_by,
          is_published, time_limit_minutes, access_code, start_time, end_time, shuffle_questions, shuffle_options,
          is_adaptive, min_questions, max_questions, quiz_type
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
        RETURNING *
      `;
      const quizParams = [
        quizEntity.title,
        quizEntity.description,
        quizEntity.category,
        quizEntity.difficulty,
        quizEntity.subjectId,
        quizEntity.topicId,
        quizEntity.createdBy,
        quizEntity.isPublished,
        quizEntity.timeLimitMinutes,
        quizEntity.accessCode || null,
        quizEntity.startTime || null,
        quizEntity.endTime || null,
        quizEntity.shuffleQuestions || false,
        quizEntity.shuffleOptions || false,
        quizEntity.isAdaptive || false,
        quizEntity.minQuestions || 8,
        quizEntity.maxQuestions || 15,
        quizEntity.quizType === 'practice' ? 'practice' : 'exam'
      ];

      const quizRes = await client.query(quizSql, quizParams);
      const savedQuizRow = quizRes.rows[0];

      // Insert questions and options
      const savedQuestions = [];
      for (let i = 0; i < quizEntity.questions.length; i++) {
        const q = quizEntity.questions[i];
        const qSql = `
          INSERT INTO questions (
            quiz_id, topic_id, question_text, question_type, correct_answer_index, correct_answers,
            explanation, time_limit_seconds, difficulty, difficulty_rating, times_served, times_correct, status, image_url, question_order
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
          RETURNING *
        `;
        const qParams = [
          savedQuizRow.id,
          q.topicId || quizEntity.topicId,
          q.questionText,
          q.questionType || 'single_choice',
          q.correctAnswerIndex ?? 0,
          q.correctAnswers ? JSON.stringify(q.correctAnswers) : null,
          q.explanation,
          q.timeLimitSeconds,
          q.difficulty || quizEntity.difficulty,
          q.difficultyRating || (q.difficulty === 'easy' ? 950 : (q.difficulty === 'hard' ? 1550 : 1200)),
          q.timesServed || 0,
          q.timesCorrect || 0,
          q.status || 'APPROVED',
          q.imageUrl || null,
          i + 1
        ];

        const qRes = await client.query(qSql, qParams);
        const savedQRow = qRes.rows[0];

        // Insert options
        const savedOptions = [];
        const optionsList = Array.isArray(q.options) ? q.options : [];
        const qType = q.questionType || 'single_choice';
        const multiSet = qType === 'multiple_choice' && Array.isArray(q.correctAnswers)
          ? new Set(q.correctAnswers.map(Number))
          : null;
        for (let optIdx = 0; optIdx < optionsList.length; optIdx++) {
          const opt = optionsList[optIdx];
          const optText = typeof opt === 'string' ? opt : opt.optionText;
          const isCorrect = multiSet ? multiSet.has(optIdx) : optIdx === q.correctAnswerIndex;

          const optSql = `
            INSERT INTO question_options (question_id, option_index, option_text, is_correct)
            VALUES ($1, $2, $3, $4)
            RETURNING *
          `;
          const optRes = await client.query(optSql, [savedQRow.id, optIdx, optText, isCorrect]);
          savedOptions.push(new QuestionOption({
            id: optRes.rows[0].id,
            questionId: savedQRow.id,
            optionIndex: optIdx,
            optionText: optText,
            isCorrect
          }));
        }

        savedQuestions.push(new Question({
          id: savedQRow.id,
          quizId: savedQuizRow.id,
          topicId: savedQRow.topic_id,
          questionText: savedQRow.question_text,
          options: savedOptions,
          correctAnswerIndex: savedQRow.correct_answer_index,
          explanation: savedQRow.explanation,
          timeLimitSeconds: savedQRow.time_limit_seconds,
          difficulty: savedQRow.difficulty,
          status: savedQRow.status,
          questionOrder: savedQRow.question_order,
          createdAt: savedQRow.created_at
        }));
      }

      await client.query('COMMIT');
      cacheService.delPrefix('quizzes:');
      return this._mapRowToEntity(savedQuizRow, savedQuestions);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async update(id, updateData) {
    const client = await getClient();
    try {
      await client.query('BEGIN');

      const fields = [];
      const values = [];
      let idx = 1;

      if (updateData.title !== undefined) {
        fields.push(`title = $${idx++}`);
        values.push(updateData.title);
      }
      if (updateData.description !== undefined) {
        fields.push(`description = $${idx++}`);
        values.push(updateData.description);
      }
      if (updateData.category !== undefined) {
        fields.push(`category = $${idx++}`);
        values.push(updateData.category);
      }
      if (updateData.difficulty !== undefined) {
        fields.push(`difficulty = $${idx++}`);
        values.push(updateData.difficulty);
      }
      if (updateData.isPublished !== undefined) {
        fields.push(`is_published = $${idx++}`);
        values.push(updateData.isPublished);
      }
      if (updateData.timeLimitMinutes !== undefined) {
        fields.push(`time_limit_minutes = $${idx++}`);
        values.push(updateData.timeLimitMinutes);
      }
      if (updateData.accessCode !== undefined) {
        fields.push(`access_code = $${idx++}`);
        values.push(updateData.accessCode ? String(updateData.accessCode).trim() : null);
      }
      if (updateData.startTime !== undefined) {
        fields.push(`start_time = $${idx++}`);
        values.push(updateData.startTime ? new Date(updateData.startTime) : null);
      }
      if (updateData.endTime !== undefined) {
        fields.push(`end_time = $${idx++}`);
        values.push(updateData.endTime ? new Date(updateData.endTime) : null);
      }
      if (updateData.shuffleQuestions !== undefined) {
        fields.push(`shuffle_questions = $${idx++}`);
        values.push(Boolean(updateData.shuffleQuestions));
      }
      if (updateData.shuffleOptions !== undefined) {
        fields.push(`shuffle_options = $${idx++}`);
        values.push(Boolean(updateData.shuffleOptions));
      }
      if (updateData.isAdaptive !== undefined) {
        fields.push(`is_adaptive = $${idx++}`);
        values.push(Boolean(updateData.isAdaptive));
      }
      if (updateData.minQuestions !== undefined) {
        fields.push(`min_questions = $${idx++}`);
        values.push(Number(updateData.minQuestions) || 8);
      }
      if (updateData.maxQuestions !== undefined) {
        fields.push(`max_questions = $${idx++}`);
        values.push(Number(updateData.maxQuestions) || 15);
      }
      if (updateData.quizType !== undefined) {
        fields.push(`quiz_type = $${idx++}`);
        values.push(updateData.quizType === 'practice' ? 'practice' : 'exam');
      }

      if (fields.length > 0) {
        values.push(id);
        const sql = `UPDATE quizzes SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
        await client.query(sql, values);
      }

      // If new questions array is provided, upsert in-place by question UUID / position
      // to preserve foreign-key links in student_answers (preventing NULL history loss!)
      if (Array.isArray(updateData.questions) && updateData.questions.length > 0) {
        const existingQsRes = await client.query(
          'SELECT id FROM questions WHERE quiz_id = $1 ORDER BY question_order ASC, created_at ASC',
          [id]
        );
        const existingIds = existingQsRes.rows.map(r => r.id);
        const existingIdSet = new Set(existingIds);
        const usedIds = new Set();
        const isUuid = (v) => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

        for (let i = 0; i < updateData.questions.length; i++) {
          const q = updateData.questions[i];
          const qType = q.questionType || 'single_choice';
          const corrIdx = q.correctAnswer ?? q.correctAnswerIndex ?? 0;
          const corrArrJson = q.correctAnswers ? JSON.stringify(q.correctAnswers) : null;
          const candidateId = isUuid(q.id) && existingIdSet.has(q.id) && !usedIds.has(q.id)
            ? q.id
            : (existingIds[i] && !usedIds.has(existingIds[i]) ? existingIds[i] : null);

          let targetQId = candidateId;
          if (targetQId) {
            usedIds.add(targetQId);
            await client.query(
              `UPDATE questions
               SET question_text = $1,
                   question_type = $2,
                   correct_answer_index = $3,
                   correct_answers = $4,
                   explanation = $5,
                   time_limit_seconds = $6,
                   difficulty = $7,
                   status = $8,
                   image_url = $9,
                   question_order = $10,
                   updated_at = NOW()
               WHERE id = $11 AND quiz_id = $12`,
              [
                q.question || q.questionText,
                qType,
                corrIdx,
                corrArrJson,
                q.explanation || '',
                q.timeLimit || q.timeLimitSeconds || 30,
                q.difficulty || updateData.difficulty || 'medium',
                q.status || 'APPROVED',
                q.imageUrl || q.image || null,
                i + 1,
                targetQId,
                id
              ]
            );
            await client.query('DELETE FROM question_options WHERE question_id = $1', [targetQId]);
          } else {
            const qRes = await client.query(
              `INSERT INTO questions (quiz_id, question_text, question_type, correct_answer_index, correct_answers, explanation, time_limit_seconds, difficulty, status, image_url, question_order)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
               RETURNING id`,
              [
                id,
                q.question || q.questionText,
                qType,
                corrIdx,
                corrArrJson,
                q.explanation || '',
                q.timeLimit || q.timeLimitSeconds || 30,
                q.difficulty || updateData.difficulty || 'medium',
                q.status || 'APPROVED',
                q.imageUrl || q.image || null,
                i + 1
              ]
            );
            targetQId = qRes.rows[0].id;
            usedIds.add(targetQId);
          }

          const optionsList = Array.isArray(q.options) ? q.options : [];
          const multiSet = qType === 'multiple_choice' && Array.isArray(q.correctAnswers)
            ? new Set(q.correctAnswers.map(Number))
            : null;
          for (let optIdx = 0; optIdx < optionsList.length; optIdx++) {
            const opt = optionsList[optIdx];
            const optText = typeof opt === 'string' ? opt : opt.optionText;
            const isCorrect = multiSet ? multiSet.has(optIdx) : optIdx === corrIdx;

            await client.query(
              'INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES ($1, $2, $3, $4)',
              [targetQId, optIdx, optText, isCorrect]
            );
          }
        }

        const removedIds = existingIds.filter(eid => !usedIds.has(eid));
        if (removedIds.length > 0) {
          await client.query('DELETE FROM questions WHERE quiz_id = $1 AND id = ANY($2::uuid[])', [id, removedIds]);
        }
      }

      await client.query('COMMIT');
      cacheService.del(`quiz:detail:${id}`);
      cacheService.delPrefix('quizzes:');
      return await this.findById(id);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async getQuestionBank({ difficulty, search, limit = 100, category, currentUser = null } = {}) {
    let sql = `
      SELECT q.*, qz.title as quiz_title, qz.category as quiz_category
      FROM questions q
      LEFT JOIN quizzes qz ON q.quiz_id = qz.id
      WHERE 1=1
    `;
    const params = [];
    let idx = 1;

    // Cách ly ngân hàng câu hỏi: Giảng viên chỉ rút được câu hỏi từ đề mình tạo hoặc kho học liệu ôn tập công khai,
    // tuyệt đối không nhìn thấy đề thi chính thức riêng / bản nháp của Giảng viên khác!
    if (currentUser && currentUser.role !== 'admin' && currentUser.id) {
      sql += ` AND (qz.created_by = $${idx} OR (qz.is_published = true AND COALESCE(qz.quiz_type, 'exam') = 'practice'))`;
      params.push(currentUser.id);
      idx++;
    }

    if (difficulty && difficulty !== 'all') {
      sql += ` AND q.difficulty = $${idx++}`;
      params.push(difficulty);
    }
    if (category && category !== 'all') {
      sql += ` AND qz.category = $${idx++}`;
      params.push(category);
    }
    if (search && search.trim()) {
      sql += ` AND (q.question_text ILIKE $${idx} OR q.explanation ILIKE $${idx})`;
      params.push(`%${search.trim()}%`);
      idx++;
    }

    const parsedLimit = parseInt(limit, 10);
    const safeLimit = isNaN(parsedLimit) || parsedLimit <= 0 ? 100 : Math.min(parsedLimit, 500);
    params.push(safeLimit);
    sql += ` ORDER BY q.created_at DESC LIMIT $${idx}`;

    const res = await query(sql, params);
    if (res.rows.length === 0) return [];

    const qIds = res.rows.map(r => r.id);
    const optRes = await query(
      'SELECT * FROM question_options WHERE question_id = ANY($1) ORDER BY option_index ASC',
      [qIds]
    );

    const optMap = {};
    for (const opt of optRes.rows) {
      if (!optMap[opt.question_id]) optMap[opt.question_id] = [];
      optMap[opt.question_id].push(opt.option_text);
    }

    return res.rows.map(row => ({
      id: row.id,
      question: row.question_text,
      questionText: row.question_text,
      options: optMap[row.id] || [],
      correctAnswer: row.correct_answer_index,
      correctAnswerIndex: row.correct_answer_index,
      correctAnswers: row.correct_answers,
      explanation: row.explanation,
      difficulty: row.difficulty,
      questionType: row.question_type || 'single_choice',
      difficultyRating: row.difficulty_rating,
      timeLimitSeconds: row.time_limit_seconds,
      quizTitle: row.quiz_title,
      category: row.quiz_category
    }));
  }

  async delete(id) {
    await query('DELETE FROM quizzes WHERE id = $1', [id]);
    cacheService.del(`quiz:detail:${id}`);
    cacheService.delPrefix('quizzes:');
    return true;
  }

  async updateStats(quizId, { totalAttempts, averageScore }) {
    await query(
      'UPDATE quizzes SET total_attempts = $1, average_score = $2 WHERE id = $3',
      [totalAttempts, averageScore, quizId]
    );
  }
}

module.exports = PostgresQuizRepository;
