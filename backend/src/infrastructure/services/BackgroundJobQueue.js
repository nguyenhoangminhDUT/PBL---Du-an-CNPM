const EventEmitter = require('events');
const crypto = require('crypto');

class BackgroundJobQueue extends EventEmitter {
  constructor() {
    super();
    this.jobs = new Map(); // In-memory persistent job store with TTL cleanup
    this.queue = [];
    this.isProcessing = false;
    this.io = null;

    // Định kỳ dọn dẹp các job cũ hơn 1 giờ (unref để không block process thoát)
    const cleanupTimer = setInterval(() => this._cleanupExpiredJobs(), 15 * 60 * 1000);
    if (cleanupTimer && cleanupTimer.unref) cleanupTimer.unref();
  }

  setSocketIO(io) {
    this.io = io;
  }

  /**
   * Tạo job mới và đẩy vào hàng đợi
   */
  enqueueJob(type, payload, userId) {
    const jobId = `job_${crypto.randomBytes(8).toString('hex')}`;
    const job = {
      id: jobId,
      type,
      payload,
      userId,
      status: 'queued', // 'queued' | 'processing' | 'completed' | 'failed'
      progress: 0,
      result: null,
      error: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.jobs.set(jobId, job);
    this.queue.push(jobId);
    this.emit('job_enqueued', job);

    // Kích hoạt worker xử lý nếu đang rảnh
    this._processNext();

    return job;
  }

  getJob(jobId) {
    return this.jobs.get(jobId) || null;
  }

  /**
   * Worker xử lý tuần tự các job trong queue
   */
  async _processNext() {
    if (this.isProcessing || this.queue.length === 0) return;

    this.isProcessing = true;
    const jobId = this.queue.shift();
    const job = this.jobs.get(jobId);

    if (!job) {
      this.isProcessing = false;
      return this._processNext();
    }

    job.status = 'processing';
    job.progress = 25;
    job.updatedAt = new Date();

    try {
      this.emit('job_processing', job);

      // Handler thực thi tác vụ
      if (this.executor) {
        const result = await this.executor(job);
        job.status = 'completed';
        job.progress = 100;
        job.result = result;
        job.updatedAt = new Date();

        // Broadcast qua WebSocket thông báo tới Giảng viên
        if (this.io) {
          this.io.emit('ai_job_completed', {
            jobId: job.id,
            userId: job.userId,
            result: job.result
          });
        }
      }
    } catch (err) {
      job.status = 'failed';
      job.error = err.message || 'Lỗi xử lý tác vụ trong nền';
      job.updatedAt = new Date();

      if (this.io) {
        this.io.emit('ai_job_failed', {
          jobId: job.id,
          userId: job.userId,
          error: job.error
        });
      }
    } finally {
      this.isProcessing = false;
      this._processNext();
    }
  }

  setExecutor(fn) {
    this.executor = fn;
  }

  _cleanupExpiredJobs() {
    const oneHourAgo = Date.now() - 60 * 60 * 1000;
    for (const [id, job] of this.jobs.entries()) {
      if (new Date(job.updatedAt).getTime() < oneHourAgo) {
        this.jobs.delete(id);
      }
    }
  }
}

const backgroundJobQueue = new BackgroundJobQueue();
module.exports = backgroundJobQueue;
