const { PDFParse } = require('pdf-parse');
const backgroundJobQueue = require('../../infrastructure/services/BackgroundJobQueue');
const { ForbiddenError } = require('../../domain/errors/DomainError');

class AIController {
  constructor({ generateQuestionsUseCase, quizRepository = null }) {
    this.generateQuestionsUseCase = generateQuestionsUseCase;
    this.quizRepository = quizRepository;
    this.generate = this.generate.bind(this);
    this.generateFromDocument = this.generateFromDocument.bind(this);
    this.generateAsync = this.generateAsync.bind(this);
    this.getJobStatus = this.getJobStatus.bind(this);
    this.socraticExplain = this.socraticExplain.bind(this);

    // Đăng ký executor cho hàng đợi nền
    backgroundJobQueue.setExecutor(async (job) => {
      if (job.type === 'generate_topic') {
        return await this.generateQuestionsUseCase.execute(job.payload);
      } else if (job.type === 'generate_document') {
        return await this.generateQuestionsUseCase.executeFromDocument(job.payload);
      }
      throw new Error(`Unknown job type: ${job.type}`);
    });
  }

  async generate(req, res, next) {
    try {
      const { topic, count, difficulty, geminiApiKey } = req.body;
      const apiKey = geminiApiKey || req.headers['x-gemini-api-key'] || null;
      const result = await this.generateQuestionsUseCase.execute({ topic, count, difficulty, apiKey });
      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async generateFromDocument(req, res, next) {
    try {
      let extractedText = req.body.documentText || '';
      let imagePart = null;

      if (req.file) {
        const mime = req.file.mimetype || '';
        const originalName = (req.file.originalname || '').toLowerCase();

        if (mime.startsWith('image/') || ['.jpg', '.jpeg', '.png', '.webp', '.bmp'].some(ext => originalName.endsWith(ext))) {
          imagePart = {
            buffer: req.file.buffer,
            mimeType: mime || 'image/jpeg',
            originalName
          };
        } else if (mime === 'application/pdf' || originalName.endsWith('.pdf')) {
          const parser = new PDFParse({ data: req.file.buffer });
          try {
            const parsed = await parser.getText();
            extractedText = parsed.text || '';
          } finally {
            await parser.destroy().catch(() => {});
          }
        } else {
          // Plain text or markdown
          extractedText = req.file.buffer.toString('utf-8');
        }
      }

      if (!extractedText.trim() && !imagePart) {
        return res.status(400).json({
          success: false,
          message: 'Không thể trích xuất nội dung từ tệp tải lên hoặc tệp rỗng. Vui lòng chọn ảnh chụp đề thi (.JPG, .PNG) hoặc tài liệu PDF bài giảng.'
        });
      }

      const { count, difficulty, topic, geminiApiKey } = req.body;
      const apiKey = geminiApiKey || req.headers['x-gemini-api-key'] || null;
      const result = await this.generateQuestionsUseCase.executeFromDocument({
        documentText: extractedText,
        imagePart,
        topic,
        count,
        difficulty,
        apiKey
      });

      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async generateAsync(req, res, next) {
    try {
      let extractedText = req.body.documentText || '';

      if (req.file) {
        const mime = req.file.mimetype;
        const originalName = req.file.originalname.toLowerCase();

        if (mime === 'application/pdf' || originalName.endsWith('.pdf')) {
          const parser = new PDFParse({ data: req.file.buffer });
          try {
            const parsed = await parser.getText();
            extractedText = parsed.text || '';
          } finally {
            await parser.destroy().catch(() => {});
          }
        } else {
          extractedText = req.file.buffer.toString('utf-8');
        }
      }

      const { topic, count, difficulty } = req.body;
      const jobType = extractedText.trim() ? 'generate_document' : 'generate_topic';
      const payload = extractedText.trim()
        ? { documentText: extractedText, topic, count, difficulty }
        : { topic, count, difficulty };

      const job = backgroundJobQueue.enqueueJob(jobType, payload, req.user?.id);

      res.status(202).json({
        success: true,
        jobId: job.id,
        status: job.status,
        message: 'Tác vụ đã được đẩy vào hàng đợi xử lý nền. Vui lòng kiểm tra tiến độ qua endpoint status hoặc WebSocket.'
      });
    } catch (error) {
      next(error);
    }
  }

  async getJobStatus(req, res, next) {
    try {
      const { jobId } = req.params;
      const job = backgroundJobQueue.getJob(jobId);
      if (!job) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy job' });
      }

      res.json({
        success: true,
        job: {
          id: job.id,
          status: job.status,
          progress: job.progress,
          result: job.result,
          error: job.error,
          updatedAt: job.updatedAt
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async socraticExplain(req, res, next) {
    try {
      const { quizId, question, chosenAnswer, correctAnswer, options, topic, difficulty, geminiApiKey } = req.body;

      // Bảo mật phòng thi: Chặn tuyệt đối Sinh viên gọi Gia sư AI Socratic đối với Đề thi chính thức (exam)
      if (req.user?.role === 'student' && this.quizRepository) {
        if (!quizId) {
          throw new ForbiddenError('Gia sư AI Socratic chỉ được sử dụng trong bộ đề Ôn tập tự luyện (cần cung cấp quizId hợp lệ).');
        }
        const targetQuiz = await this.quizRepository.findById(quizId);
        if (!targetQuiz || targetQuiz.quizType !== 'practice') {
          throw new ForbiddenError('Gia sư AI Socratic bị khóa hoàn toàn đối với Đề thi chính thức để đảm bảo công bằng phòng thi.');
        }
        const normQ = String(question || '').trim().toLowerCase();
        const belongsToPractice = (targetQuiz.questions || []).some(
          q => String(q.questionText || q.question || '').trim().toLowerCase() === normQ
        );
        if (!belongsToPractice) {
          throw new ForbiddenError('Câu hỏi không thuộc bộ đề ôn tập hiện tại, từ chối hỗ trợ AI trong giờ thi.');
        }
      }

      const apiKey = geminiApiKey || req.headers['x-gemini-api-key'] || null;
      const result = await this.generateQuestionsUseCase.explainSocratic({
        question,
        chosenAnswer,
        correctAnswer,
        options,
        topic,
        difficulty,
        apiKey
      });
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AIController;
