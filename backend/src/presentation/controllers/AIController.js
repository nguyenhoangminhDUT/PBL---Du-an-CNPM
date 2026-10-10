const { PDFParse } = require('pdf-parse');

class AIController {
  constructor({ generateQuestionsUseCase }) {
    this.generateQuestionsUseCase = generateQuestionsUseCase;
    this.generate = this.generate.bind(this);
    this.generateFromDocument = this.generateFromDocument.bind(this);
  }

  async generate(req, res, next) {
    try {
      const { topic, count, difficulty } = req.body;
      const result = await this.generateQuestionsUseCase.execute({ topic, count, difficulty });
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
          // Plain text or markdown
          extractedText = req.file.buffer.toString('utf-8');
        }
      }

      if (!extractedText.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Không thể trích xuất văn bản từ tài liệu tải lên hoặc tài liệu rỗng. Vui lòng chọn file PDF hoặc Slide có nội dung văn bản.'
        });
      }

      const { count, difficulty, topic } = req.body;
      const result = await this.generateQuestionsUseCase.executeFromDocument({
        documentText: extractedText,
        topic,
        count,
        difficulty
      });

      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AIController;
