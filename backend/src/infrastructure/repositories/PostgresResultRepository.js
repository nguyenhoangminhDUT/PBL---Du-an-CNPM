const IResultRepository = require('../../domain/repositories/IResultRepository');
const QuizResult = require('../../domain/entities/QuizResult');
const { query, getClient } = require('../database/postgres');

class PostgresResultRepository extends IResultRepository {
  async create(resultEntity) {
    const client = await getClient();
    try {
      await client.query('BEGIN');

      const resultSql = `
        INSERT INTO quiz_results (quiz_id, student_id, score, total_questions, percentage, time_taken_seconds, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `;
      const resultParams = [
        resultEntity.quizId,
        resultEntity.studentId,
        resultEntity.score,
        resultEntity.totalQuestions,
        resultEntity.percentage,
        resultEntity.timeTakenSeconds,
        resultEntity.completedAt || new Date()
      ];

      const res = await client.query(resultSql, resultParams);
      const savedResultRow = res.rows[0];

      // Insert individual student answers
      if (Array.isArray(resultEntity.answers) && resultEntity.answers.length > 0) {
        for (const ans of resultEntity.answers) {
          const ansSql = `
            INSERT INTO student_answers (result_id, question_id, question_index, selected_answer_index, is_correct, time_taken_seconds)
            VALUES ($1, $2, $3, $4, $5, $6)
          `;
          await client.query(ansSql, [
            savedResultRow.id,
            ans.questionId || null,
            ans.questionIndex,
            ans.selectedAnswer,
            ans.isCorrect,
            ans.timeTaken || 0
          ]);
        }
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
             q.title as quiz_title, q.category as quiz_category, q.difficulty as quiz_difficulty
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
      completedAt: row.completed_at,
      createdAt: row.created_at,
      quiz: {
        id: row.quiz_id,
        _id: row.quiz_id,
        title: row.quiz_title,
        category: row.quiz_category,
        difficulty: row.quiz_difficulty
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
             u.name as student_name, u.email as student_email
      FROM quiz_results r
      JOIN quizzes q ON r.quiz_id = q.id
      JOIN users u ON r.student_id = u.id
      WHERE r.id = $1
    `;
    const res = await query(sql, [id]);
    if (res.rows.length === 0) return null;

    const row = res.rows[0];
    return new QuizResult({
      id: row.id,
      quizId: row.quiz_id,
      studentId: row.student_id,
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      timeTakenSeconds: row.time_taken_seconds,
      completedAt: row.completed_at,
      createdAt: row.created_at,
      quiz: {
        id: row.quiz_id,
        _id: row.quiz_id,
        title: row.quiz_title,
        category: row.quiz_category,
        difficulty: row.quiz_difficulty
      },
      student: {
        id: row.student_id,
        _id: row.student_id,
        name: row.student_name,
        email: row.student_email
      }
    });
  }
}

module.exports = PostgresResultRepository;
