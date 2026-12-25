const IResultRepository = require('../../domain/repositories/IResultRepository');
const QuizResult = require('../../domain/entities/QuizResult');
const { query, getClient } = require('../database/postgres');

// PlayQuiz gửi tín hiệu mỗi 15 giây. Giữ bản nháp để khôi phục ngay cả khi mất kết nối.
const LIVE_WINDOW_SECONDS = 45;
const ACTIVE_EXAM_FROM = `
  FROM exam_drafts d
  JOIN quizzes q ON d.quiz_id = q.id
  JOIN users u ON d.student_id = u.id
  WHERE d.last_heartbeat > NOW() - $1::int * INTERVAL '1 second'
    AND d.last_heartbeat <= NOW()
    AND u.role = 'student' AND u.status = 'active'
    AND COALESCE(q.quiz_type, 'exam') = 'exam' AND q.is_published
    AND (q.start_time IS NULL OR q.start_time <= NOW())
    AND (q.end_time IS NULL OR q.end_time > NOW())
    AND NOT EXISTS (
      SELECT 1 FROM quiz_results r
      WHERE r.quiz_id = d.quiz_id AND r.student_id = d.student_id
    )
`;

class PostgresResultRepository extends IResultRepository {
  async create(resultEntity) {
    const client = await getClient();
    try {
      await client.query('BEGIN');

      const resultSql = `
        INSERT INTO quiz_results (
          quiz_id, student_id, score, total_questions, percentage,
          time_taken_seconds, completed_at, tab_switch_count,
          is_disqualified, disqualification_reason, original_score
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING *
      `;
      const resultParams = [
        resultEntity.quizId,
        resultEntity.studentId,
        resultEntity.score,
        resultEntity.totalQuestions,
        resultEntity.percentage,
        resultEntity.timeTakenSeconds,
        resultEntity.completedAt || new Date(),
        resultEntity.tabSwitchCount || 0,
        Boolean(resultEntity.isDisqualified),
        resultEntity.disqualificationReason || null,
        resultEntity.originalScore !== undefined ? resultEntity.originalScore : null
      ];

      const res = await client.query(resultSql, resultParams);
      const savedResultRow = res.rows[0];

      // Insert individual student answers in a single bulk query (prevents timeout on 100-300 question quizzes)
      if (Array.isArray(resultEntity.answers) && resultEntity.answers.length > 0) {
        const ansValues = [];
        const ansParams = [];
        let pIdx = 1;
        for (const ans of resultEntity.answers) {
          ansValues.push(
            `($${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++}, $${pIdx++})`
          );
          ansParams.push(
            savedResultRow.id,
            ans.questionId || null,
            ans.questionIndex,
            typeof ans.selectedAnswer === 'number' ? ans.selectedAnswer : -1,
            ans.selectedAnswers !== undefined ? JSON.stringify(ans.selectedAnswers) : null,
            ans.isCorrect,
            ans.feedback || '',
            ans.rubricScores ? JSON.stringify(ans.rubricScores) : null,
            ans.timeTaken || 0
          );
        }
        const ansSql = `
          INSERT INTO student_answers (result_id, question_id, question_index, selected_answer_index, selected_answers, is_correct, feedback, rubric_scores, time_taken_seconds)
          VALUES ${ansValues.join(', ')}
        `;
        await client.query(ansSql, ansParams);
      }

      await client.query('COMMIT');

      return new QuizResult({
        id: savedResultRow.id,
        quizId: savedResultRow.quiz_id,
        studentId: savedResultRow.student_id,
        score: savedResultRow.score,
        totalQuestions: savedResultRow.total_questions,
        percentage: savedResultRow.percentage,
        timeTakenSeconds: savedResultRow.time_taken_seconds,
        tabSwitchCount: savedResultRow.tab_switch_count || 0,
        isDisqualified: savedResultRow.is_disqualified || false,
        disqualificationReason: savedResultRow.disqualification_reason || null,
        originalScore: savedResultRow.original_score ?? null,
        completedAt: savedResultRow.completed_at,
        createdAt: savedResultRow.created_at,
        review: resultEntity.review
      });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async findByStudentId(studentId) {
    const sql = `
      SELECT r.*,
             q.title as quiz_title, q.category as quiz_category, q.difficulty as quiz_difficulty,
             COALESCE(q.quiz_type, 'exam') as quiz_type
      FROM quiz_results r
      JOIN quizzes q ON r.quiz_id = q.id
      WHERE r.student_id = $1
      ORDER BY r.completed_at DESC
    `;
    const res = await query(sql, [studentId]);

    return res.rows.map(row => new QuizResult({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      timeTakenSeconds: row.time_taken_seconds,
      tabSwitchCount: row.tab_switch_count || 0,
      isDisqualified: row.is_disqualified || false,
      disqualificationReason: row.disqualification_reason || null,
      originalScore: row.original_score || null,
      scoreAdjustmentReason: row.score_adjustment_reason || null,
      scoreAdjustedBy: row.score_adjusted_by || null,
      completedAt: row.completed_at,
      createdAt: row.created_at,
      quiz: {
        id: row.quiz_id,
        _id: row.quiz_id,
        title: row.quiz_title,
        category: row.quiz_category,
        difficulty: row.quiz_difficulty,
        quizType: row.quiz_type || 'exam'
      }
    }));
  }

  async findByQuizId(quizId) {
    const sql = `
      SELECT r.*,
             u.name as student_name, u.email as student_email
      FROM quiz_results r
      JOIN users u ON r.student_id = u.id
      WHERE r.quiz_id = $1
      ORDER BY r.completed_at DESC
    `;
    const res = await query(sql, [quizId]);

    return res.rows.map(row => new QuizResult({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      timeTakenSeconds: row.time_taken_seconds,
      tabSwitchCount: row.tab_switch_count || 0,
      isDisqualified: row.is_disqualified || false,
      disqualificationReason: row.disqualification_reason || null,
      originalScore: row.original_score || null,
      scoreAdjustmentReason: row.score_adjustment_reason || null,
      scoreAdjustedBy: row.score_adjusted_by || null,
      completedAt: row.completed_at,
      createdAt: row.created_at,
      student: {
        id: row.student_id,
        _id: row.student_id,
        name: row.student_name,
        email: row.student_email
      }
    }));
  }

  async findById(id) {
    const sql = `
      SELECT r.*,
             q.title as quiz_title, q.category as quiz_category, q.difficulty as quiz_difficulty,
             COALESCE(q.quiz_type, 'exam') as quiz_type,
             u.name as student_name, u.email as student_email
      FROM quiz_results r
      JOIN quizzes q ON r.quiz_id = q.id
      JOIN users u ON r.student_id = u.id
      WHERE r.id = $1
    `;
    const res = await query(sql, [id]);
    if (res.rows.length === 0) return null;

    const row = res.rows[0];

    // Load detailed student answers and question options to rebuild review
    const answersSql = `
      SELECT sa.*,
             q.question_text, q.question_type, q.correct_answer_index, q.correct_answers, q.explanation, q.image_url
      FROM student_answers sa
      LEFT JOIN questions q ON sa.question_id = q.id
      WHERE sa.result_id = $1
      ORDER BY sa.question_index ASC
    `;
    const answersRes = await query(answersSql, [id]);

    let optionsMap = {};
    const questionIds = answersRes.rows.map(r => r.question_id).filter(Boolean);
    if (questionIds.length > 0) {
      const optSql = `
        SELECT question_id, option_index, option_text
        FROM question_options
        WHERE question_id = ANY($1::uuid[])
        ORDER BY option_index ASC
      `;
      const optRes = await query(optSql, [questionIds]);
      for (const opt of optRes.rows) {
        if (!optionsMap[opt.question_id]) optionsMap[opt.question_id] = [];
        optionsMap[opt.question_id].push(opt.option_text);
      }
    }

    const review = answersRes.rows.map(ans => ({
      question: ans.question_text || `Câu hỏi ${ans.question_index + 1}`,
      questionType: ans.question_type || 'single_choice',
      imageUrl: ans.image_url || null,
      options: optionsMap[ans.question_id] || [],
      correctAnswer: ans.correct_answer_index,
      correctAnswers: ans.correct_answers,
      selectedAnswer: ans.selected_answer_index,
      selectedAnswers: ans.selected_answers,
      isCorrect: ans.is_correct,
      feedback: ans.feedback || '',
      rubricScores: ans.rubric_scores,
      explanation: ans.explanation || ''
    }));

    return new QuizResult({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      timeTakenSeconds: row.time_taken_seconds,
      tabSwitchCount: row.tab_switch_count || 0,
      isDisqualified: row.is_disqualified || false,
      disqualificationReason: row.disqualification_reason || null,
      originalScore: row.original_score || null,
      scoreAdjustmentReason: row.score_adjustment_reason || null,
      scoreAdjustedBy: row.score_adjusted_by || null,
      completedAt: row.completed_at,
      createdAt: row.created_at,
      review,
      quiz: {
        id: row.quiz_id,
        _id: row.quiz_id,
        title: row.quiz_title,
        category: row.quiz_category,
        difficulty: row.quiz_difficulty,
        quizType: row.quiz_type || 'exam'
      },
      student: {
        id: row.student_id,
        _id: row.student_id,
        name: row.student_name,
        email: row.student_email
      }
    });
  }

  async countByQuizId(quizId) {
    if (!quizId) return 0;
    const res = await query('SELECT COUNT(*)::int AS cnt FROM quiz_results WHERE quiz_id = $1', [quizId]);
    return res.rows[0]?.cnt || 0;
  }

  async findStudentAttempt(quizId, studentId) {
    if (!quizId || !studentId) return null;
    const res = await query(
      'SELECT * FROM quiz_results WHERE quiz_id = $1 AND student_id = $2 ORDER BY completed_at ASC LIMIT 1',
      [quizId, studentId]
    );
    return res.rows[0] || null;
  }

  async isTeacherAuthorizedForQuiz(teacherId, quizId) {
    if (!teacherId || !quizId) return false;
    const sql = `
      SELECT 1
      FROM quizzes q
      WHERE q.id = $1
        AND (
          q.created_by = $2
          OR EXISTS (
            SELECT 1 FROM classroom_quizzes cq
            JOIN classrooms c ON cq.classroom_id = c.id
            WHERE cq.quiz_id = q.id AND c.teacher_id = $2
          )
        )
      LIMIT 1
    `;
    const res = await query(sql, [quizId, teacherId]);
    return res.rows.length > 0;
  }

  async findTeacherSubmissions(teacherId, { limit = 100 } = {}) {
    let sql = `
      SELECT r.*,
             q.title as quiz_title, q.category as quiz_category, q.difficulty as quiz_difficulty,
             COALESCE(q.quiz_type, 'exam') as quiz_type,
             u.name as student_name, u.email as student_email
      FROM quiz_results r
      JOIN quizzes q ON r.quiz_id = q.id
      JOIN users u ON r.student_id = u.id
    `;
    const params = [];
    if (teacherId) {
      sql += `
        WHERE (
          q.created_by = $1
          OR EXISTS (
            SELECT 1 FROM classroom_quizzes cq
            JOIN classrooms c ON cq.classroom_id = c.id
            WHERE cq.quiz_id = q.id AND c.teacher_id = $1
          )
        )
      `;
      params.push(teacherId);
    }
    sql += ` ORDER BY r.completed_at DESC LIMIT $${params.length + 1}`;
    params.push(limit);

    const res = await query(sql, params);
    return res.rows.map(row => new QuizResult({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      timeTakenSeconds: row.time_taken_seconds,
      tabSwitchCount: row.tab_switch_count || 0,
      isDisqualified: row.is_disqualified || false,
      disqualificationReason: row.disqualification_reason || null,
      originalScore: row.original_score ?? null,
      scoreAdjustmentReason: row.score_adjustment_reason || null,
      scoreAdjustedBy: row.score_adjusted_by || null,
      completedAt: row.completed_at,
      createdAt: row.created_at,
      quiz: {
        id: row.quiz_id,
        _id: row.quiz_id,
        title: row.quiz_title,
        category: row.quiz_category,
        difficulty: row.quiz_difficulty,
        quizType: row.quiz_type || 'exam'
      },
      student: {
        id: row.student_id,
        _id: row.student_id,
        name: row.student_name,
        email: row.student_email
      }
    }));
  }

  async getActiveExamDraft(quizId, studentId) {
    const res = await query(`
      SELECT d.answers, d.elapsed_seconds, d.tab_switch_count
      ${ACTIVE_EXAM_FROM}
        AND d.quiz_id = $2 AND d.student_id = $3
    `, [LIVE_WINDOW_SECONDS, quizId, studentId]);
    return res.rows[0] || null;
  }

  async findActiveExamDrafts(teacherId = null) {
    let sql = `
      SELECT d.id, d.quiz_id, d.student_id, d.current_idx, d.elapsed_seconds,
             d.tab_switch_count, d.last_heartbeat,
             FLOOR(EXTRACT(EPOCH FROM (
               LEAST(d.last_heartbeat + $1::int * INTERVAL '1 second', q.end_time) - NOW()
             )) * 1000)::int AS live_for_ms,
             q.title as quiz_title, q.category as quiz_category, q.difficulty as quiz_difficulty,
             COALESCE(q.quiz_type, 'exam') as quiz_type,
             u.name as student_name, u.email as student_email, u.student_id as student_code
      ${ACTIVE_EXAM_FROM}
    `;
    const params = [LIVE_WINDOW_SECONDS];
    if (teacherId) {
      sql += `
        AND (
          q.created_by = $2
          OR EXISTS (
            SELECT 1 FROM classroom_quizzes cq
            JOIN classrooms c ON cq.classroom_id = c.id
            WHERE cq.quiz_id = q.id AND c.teacher_id = $2
          )
        )
      `;
      params.push(teacherId);
    }
    sql += ` ORDER BY d.tab_switch_count DESC, d.last_heartbeat DESC`;

    const res = await query(sql, params);
    return res.rows.map(row => ({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      currentIdx: row.current_idx || 0,
      elapsedSeconds: row.elapsed_seconds || 0,
      tabSwitchCount: Number(row.tab_switch_count) || 0,
      lastHeartbeat: row.last_heartbeat,
      liveForMs: row.live_for_ms,
      status: 'in_progress',
      quiz: {
        id: row.quiz_id,
        _id: row.quiz_id,
        title: row.quiz_title,
        category: row.quiz_category,
        difficulty: row.quiz_difficulty,
        quizType: row.quiz_type || 'exam'
      },
      student: {
        id: row.student_id,
        _id: row.student_id,
        name: row.student_name || `Sinh viên (${row.student_code || ''})`,
        email: row.student_email || '',
        studentCode: row.student_code || ''
      }
    }));
  }

  async findRecentViolations(teacherId = null, { limit = 25 } = {}) {
    let sql = `
      SELECT a.id, a.user_id, a.user_name, a.target_id as quiz_id, a.details, a.created_at,
             q.title as quiz_title, q.created_by
      FROM audit_logs a
      LEFT JOIN quizzes q ON q.id::text = a.target_id
      WHERE a.action IN ('EXAM_VIOLATION', 'AUTO_DISQUALIFY_EXAM')
        AND a.created_at >= NOW() - INTERVAL '24 hours'
    `;
    const params = [];
    if (teacherId) {
      sql += `
        AND (
          q.created_by = $1
          OR EXISTS (
            SELECT 1 FROM classroom_quizzes cq
            JOIN classrooms c ON cq.classroom_id = c.id
            WHERE cq.quiz_id = q.id AND c.teacher_id = $1
          )
        )
      `;
      params.push(teacherId);
    }
    sql += ` ORDER BY a.created_at DESC LIMIT $${params.length + 1}`;
    params.push(limit);

    const res = await query(sql, params);
    return res.rows.map(row => {
      const details = row.details || {};
      return {
        id: row.id,
        quizId: details.quizId || row.quiz_id,
        quizTitle: details.quizTitle || row.quiz_title || 'Bài kiểm tra',
        studentId: details.studentId || row.user_id,
        studentName: details.studentName || row.user_name || 'Thí sinh',
        studentEmail: details.studentEmail || '',
        tabSwitchCount: Number(details.tabSwitchCount) || 1,
        reason: details.reason || 'tab_switch',
        isDisqualified: Boolean(details.isDisqualified),
        timestamp: row.created_at
      };
    });
  }

  // ====================================================================
  // HEARTBEAT & DRAFT PERSISTENCE (Cơ chế chống mất bài thi)
  // ====================================================================
  async saveDraft({ quizId, studentId, answers, flags, currentIdx = 0, elapsedSeconds = 0, tabSwitchCount = 0, reset = false }) {
    if (reset) {
      await this.deleteDraft(quizId, studentId);
      return null;
    }
    const sql = `
      INSERT INTO exam_drafts (quiz_id, student_id, answers, flags, current_idx, elapsed_seconds, tab_switch_count, last_heartbeat)
      VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP)
      ON CONFLICT (quiz_id, student_id)
      DO UPDATE SET
        answers = EXCLUDED.answers,
        flags = EXCLUDED.flags,
        current_idx = EXCLUDED.current_idx,
        elapsed_seconds = GREATEST(exam_drafts.elapsed_seconds, EXCLUDED.elapsed_seconds),
        tab_switch_count = GREATEST(exam_drafts.tab_switch_count, EXCLUDED.tab_switch_count),
        last_heartbeat = CURRENT_TIMESTAMP
      RETURNING *
    `;
    const res = await query(sql, [
      quizId,
      studentId,
      JSON.stringify(answers || []),
      JSON.stringify(flags || []),
      currentIdx,
      Math.max(0, Math.round(Number(elapsedSeconds) || 0)),
      Math.max(0, Math.round(Number(tabSwitchCount) || 0))
    ]);
    return res.rows[0];
  }

  async getDraft(quizId, studentId) {
    const sql = `SELECT * FROM exam_drafts WHERE quiz_id = $1 AND student_id = $2`;
    const res = await query(sql, [quizId, studentId]);
    return res.rows[0] || null;
  }

  async deleteDraft(quizId, studentId) {
    const sql = `DELETE FROM exam_drafts WHERE quiz_id = $1 AND student_id = $2`;
    await query(sql, [quizId, studentId]);
  }

  // ====================================================================
  // SCORE ADJUSTMENT & INVALIDATION
  // ====================================================================
  async updateScore(resultId, { score, percentage, originalScore, reason, adjustedBy }) {
    const isUuid = (id) => typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    const validAdjustedBy = isUuid(adjustedBy) ? adjustedBy : null;
    const sql = `
      UPDATE quiz_results
      SET score = $1,
          percentage = $2,
          original_score = COALESCE(original_score, $3),
          score_adjustment_reason = $4,
          score_adjusted_by = $5
      WHERE id = $6
      RETURNING *
    `;
    const res = await query(sql, [score, percentage, originalScore, reason, validAdjustedBy, resultId]);
    return res.rows[0];
  }

  async invalidate(resultId, { reason }) {
    const sql = `
      UPDATE quiz_results
      SET is_disqualified = TRUE,
          disqualification_reason = $1,
          original_score = COALESCE(original_score, score),
          score = 0,
          percentage = 0
      WHERE id = $2
      RETURNING *
    `;
    const res = await query(sql, [reason, resultId]);
    return res.rows[0];
  }
}

module.exports = PostgresResultRepository;
