const IAdaptiveRepository = require('../../domain/repositories/IAdaptiveRepository');
const AdaptiveSession = require('../../domain/entities/AdaptiveSession');
const { query } = require('../database/postgres');

class PostgresAdaptiveRepository extends IAdaptiveRepository {
  constructor() {
    super();
    // In-memory fallback if DB table is migrating or in unit tests
    this._memorySessions = new Map();
  }

  _mapRowToEntity(row) {
    if (!row) return null;
    return new AdaptiveSession({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      currentTheta: Number(row.current_theta) || 1200,
      currentStep: Number(row.current_step) || 1,
      minQuestions: Number(row.min_questions) || 8,
      maxQuestions: Number(row.max_questions) || 15,
      status: row.status,
      history: typeof row.session_history === 'string' ? JSON.parse(row.session_history) : (row.session_history || []),
      startedAt: row.started_at,
      completedAt: row.completed_at
    });
  }

  async createSession(sessionEntity) {
    try {
      const sql = `
        INSERT INTO adaptive_sessions (
          id, quiz_id, student_id, current_theta, current_step,
          min_questions, max_questions, status, session_history, started_at
        )
        VALUES (
          COALESCE($1, gen_random_uuid()), $2, $3, $4, $5, $6, $7, $8, $9, $10
        )
        RETURNING *
      `;
      const params = [
        sessionEntity.id || null,
        sessionEntity.quizId,
        sessionEntity.studentId,
        sessionEntity.currentTheta,
        sessionEntity.currentStep,
        sessionEntity.minQuestions,
        sessionEntity.maxQuestions,
        sessionEntity.status,
        JSON.stringify(sessionEntity.history),
        sessionEntity.startedAt
      ];

      const res = await query(sql, params);
      return this._mapRowToEntity(res.rows[0]);
    } catch (err) {
      // Fallback in-memory for testing / dev
      const id = sessionEntity.id || `sess-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
      const saved = new AdaptiveSession({
        ...sessionEntity,
        id
      });
      this._memorySessions.set(id, saved);
      return saved;
    }
  }

  async findById(sessionId) {
    try {
      const res = await query('SELECT * FROM adaptive_sessions WHERE id = $1', [sessionId]);
      if (res.rows.length === 0) {
        return this._memorySessions.get(sessionId) || null;
      }
      return this._mapRowToEntity(res.rows[0]);
    } catch (err) {
      return this._memorySessions.get(sessionId) || null;
    }
  }

  async findActiveSession(quizId, studentId) {
    try {
      const sql = `
        SELECT * FROM adaptive_sessions 
        WHERE quiz_id = $1 AND student_id = $2 AND status = 'in_progress'
        ORDER BY started_at DESC
        LIMIT 1
      `;
      const res = await query(sql, [quizId, studentId]);
      if (res.rows.length === 0) {
        for (const sess of this._memorySessions.values()) {
          if (sess.quizId === quizId && sess.studentId === studentId && sess.status === 'in_progress') {
            return sess;
          }
        }
        return null;
      }
      return this._mapRowToEntity(res.rows[0]);
    } catch (err) {
      for (const sess of this._memorySessions.values()) {
        if (sess.quizId === quizId && sess.studentId === studentId && sess.status === 'in_progress') {
          return sess;
        }
      }
      return null;
    }
  }

  async updateSession(sessionId, updates = {}) {
    try {
      const fields = [];
      const values = [];
      let idx = 1;

      if (updates.currentTheta !== undefined) {
        fields.push(`current_theta = $${idx++}`);
        values.push(updates.currentTheta);
      }
      if (updates.currentStep !== undefined) {
        fields.push(`current_step = $${idx++}`);
        values.push(updates.currentStep);
      }
      if (updates.status !== undefined) {
        fields.push(`status = $${idx++}`);
        values.push(updates.status);
      }
      if (updates.history !== undefined) {
        fields.push(`session_history = $${idx++}`);
        values.push(JSON.stringify(updates.history));
      }
      if (updates.completedAt !== undefined) {
        fields.push(`completed_at = $${idx++}`);
        values.push(updates.completedAt);
      }

      if (fields.length > 0) {
        values.push(sessionId);
        const sql = `UPDATE adaptive_sessions SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
        const res = await query(sql, values);
        if (res.rows.length > 0) {
          return this._mapRowToEntity(res.rows[0]);
        }
      }
    } catch (err) {
      // Fallback in-memory
    }

    const sess = this._memorySessions.get(sessionId);
    if (sess) {
      if (updates.currentTheta !== undefined) sess.currentTheta = updates.currentTheta;
      if (updates.currentStep !== undefined) sess.currentStep = updates.currentStep;
      if (updates.status !== undefined) sess.status = updates.status;
      if (updates.history !== undefined) sess.history = updates.history;
      if (updates.completedAt !== undefined) sess.completedAt = updates.completedAt;
      return sess;
    }

    return null;
  }

  /**
   * Cập nhật độ khó câu hỏi (Self-calibration) và số lần thi
   */
  async updateQuestionMetrics(questionId, { newDifficulty, isCorrect }) {
    try {
      const sql = `
        UPDATE questions 
        SET difficulty_rating = COALESCE($1, difficulty_rating),
            times_served = times_served + 1,
            times_correct = times_correct + (CASE WHEN $2 THEN 1 ELSE 0 END)
        WHERE id = $3
        RETURNING id, difficulty_rating, times_served, times_correct
      `;
      const res = await query(sql, [newDifficulty, Boolean(isCorrect), questionId]);
      return res.rows[0] || null;
    } catch (err) {
      // Silent error in mock environment
      return null;
    }
  }
}

module.exports = PostgresAdaptiveRepository;
