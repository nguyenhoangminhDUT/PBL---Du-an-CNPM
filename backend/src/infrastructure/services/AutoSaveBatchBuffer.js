const { pool } = require('../database/postgres');

/**
 * PBL3: High-Concurrency Auto-Save Batch Buffer (Write-Behind Pattern)
 * Thu gom các thao tác chọn đáp án của hàng nghìn thí sinh thi đồng thời vào In-Memory Buffer,
 * định kỳ Flush theo Batch xuống PostgreSQL mỗi 2 giây để tránh cạn kiệt Connection Pool.
 */

class AutoSaveBatchBuffer {
  constructor(flushIntervalMs = 2000) {
    this.buffer = new Map(); // key: `${attemptId}:${questionId}`, value: { attemptId, questionId, selectedAnswer, timeTaken, updatedAt }
    this.isFlushing = false;
    this.totalBatchesFlushed = 0;
    this.totalSavedAnswers = 0;

    const timer = setInterval(() => this.flushAll(), flushIntervalMs);
    if (timer && timer.unref) timer.unref();
  }

  /**
   * Thí sinh chọn hoặc thay đổi đáp án
   */
  queueAnswer({ attemptId, questionId, selectedAnswer, timeTaken = 0, tabSwitchCount = 0 }) {
    if (!attemptId || !questionId) return;

    const key = `${attemptId}:${questionId}`;
    this.buffer.set(key, {
      attemptId,
      questionId,
      selectedAnswer,
      timeTaken: Number(timeTaken) || 0,
      tabSwitchCount: Number(tabSwitchCount) || 0,
      updatedAt: new Date()
    });
  }

  /**
   * Xả (Flush) toàn bộ buffer xuống PostgreSQL theo Batch
   */
  async flushAll() {
    if (this.isFlushing || this.buffer.size === 0) return;

    this.isFlushing = true;
    const entries = Array.from(this.buffer.values());
    this.buffer.clear();

    try {
      // Group by attemptId để lưu theo dạng JSON snapshot vào bảng exam_drafts nếu có,
      // hoặc cập nhật bản nháp vào student_answers
      for (const entry of entries) {
        try {
          await pool.query(
            `INSERT INTO student_answers (attempt_id, question_id, selected_answer, time_taken, updated_at)
             VALUES ($1, $2, $3, $4, NOW())
             ON CONFLICT (attempt_id, question_id) 
             DO UPDATE SET selected_answer = EXCLUDED.selected_answer, 
                           time_taken = EXCLUDED.time_taken, 
                           updated_at = NOW()`,
            [entry.attemptId, entry.questionId, JSON.stringify(entry.selectedAnswer), entry.timeTaken]
          );
          this.totalSavedAnswers++;
        } catch (itemErr) {
          // Bỏ qua lỗi khóa ngoại nếu attemptId chưa kịp commit
        }
      }
      this.totalBatchesFlushed++;
    } catch (err) {
      console.warn('[AutoSaveBatchBuffer] Lỗi flush batch xuống DB:', err.message);
    } finally {
      this.isFlushing = false;
    }
  }

  /**
   * Xả ngay lập tức bài làm của một thí sinh trước khi nộp bài chính thức
   */
  async flushForAttempt(attemptId) {
    if (!attemptId) return;

    const relevantKeys = [];
    for (const [key, val] of this.buffer.entries()) {
      if (val.attemptId === attemptId) {
        relevantKeys.push(key);
      }
    }

    if (relevantKeys.length === 0) return;

    for (const key of relevantKeys) {
      const entry = this.buffer.get(key);
      this.buffer.delete(key);
      if (entry) {
        try {
          await pool.query(
            `INSERT INTO student_answers (attempt_id, question_id, selected_answer, time_taken, updated_at)
             VALUES ($1, $2, $3, $4, NOW())
             ON CONFLICT (attempt_id, question_id) 
             DO UPDATE SET selected_answer = EXCLUDED.selected_answer, 
                           time_taken = EXCLUDED.time_taken, 
                           updated_at = NOW()`,
            [entry.attemptId, entry.questionId, JSON.stringify(entry.selectedAnswer), entry.timeTaken]
          );
          this.totalSavedAnswers++;
        } catch (err) {
          // Silent ignore
        }
      }
    }
  }

  getStats() {
    return {
      pendingAnswersCount: this.buffer.size,
      totalBatchesFlushed: this.totalBatchesFlushed,
      totalSavedAnswers: this.totalSavedAnswers
    };
  }
}

const autoSaveBatchBuffer = new AutoSaveBatchBuffer();

module.exports = autoSaveBatchBuffer;
