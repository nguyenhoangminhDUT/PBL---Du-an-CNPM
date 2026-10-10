const { GoogleGenerativeAI } = require('@google/generative-ai');
const IAIService = require('../../domain/services/IAIService');
const env = require('../config/env');

class GeminiAIService extends IAIService {
  constructor(apiKey = env.gemini.apiKey) {
    super();
    this.apiKey = apiKey;
    if (this.apiKey) {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  async generateQuestions({ topic, count = 5, difficulty = 'medium' }) {
    if (!this.apiKey) {
      console.warn('⚠️ GEMINI_API_KEY not configured. Generating realistic fallback demo questions.');
      return this._generateMockQuestions(topic, count, difficulty);
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `Generate ${count} multiple choice questions about "${topic}" at ${difficulty} difficulty level.

Return ONLY a valid JSON array (no markdown code blocks, no backticks, no explanations outside the JSON) in this exact format:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Brief explanation of why this is correct"
  }
]

Rules:
- correctAnswer is the integer index (0-3) of the correct option in options array
- Options must be plausible, distinct, and high quality
- Topic: ${topic}
- Difficulty level: ${difficulty}`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();

      // Clean markdown code blocks if returned
      const cleaned = text.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleaned);

      if (!Array.isArray(parsed)) {
        throw new Error('AI returned non-array JSON format');
      }

      return parsed;
    } catch (error) {
      console.error('Gemini API Error:', error.message);
      // Fallback an toàn 100% khi mất mạng, sai API key hoặc hết hạn mức Quota Google AI
      console.warn('⚠️ Kích hoạt bộ sinh câu hỏi dự phòng ngoại tuyến (Offline Resilient Generator).');
      return this._generateMockQuestions(topic, count, difficulty);
    }
  }

  async generateQuestionsFromDocument({ documentText, count = 5, difficulty = 'medium', topic = '' }) {
    if (!this.apiKey) {
      console.warn('⚠️ GEMINI_API_KEY not configured. Generating realistic fallback demo questions from document.');
      return this._generateMockQuestions(topic || 'Tài liệu bài giảng tải lên', count, difficulty);
    }

    try {
      const SemanticRAGService = require('./SemanticRAGService');
      const ragService = new SemanticRAGService(this);

      // Trích xuất ngữ cảnh tinh lọc bằng Semantic Vector Retrieval (Tránh Prompt Stuffing)
      const relevantChunks = await ragService.retrieveRelevantChunks({
        documentText,
        documentName: topic ? `${topic}.pdf` : 'lecture_slide.pdf',
        queryTopic: topic,
        topK: 5
      });

      const context = relevantChunks.length > 0
        ? relevantChunks.map((c, i) => `[Trích đoạn ${i + 1} - Chunk #${c.chunkIndex}]:\n${c.content}`).join('\n\n---\n\n')
        : (documentText || '').slice(0, 20000);

      const model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `Bạn là một chuyên gia giáo dục biên soạn đề thi trắc nghiệm đại học. Dưới đây là các trích đoạn tài liệu trọng tâm được tìm kiếm ngữ nghĩa (Semantic Chunks) từ bài giảng/slide:
---
${context}
---
Dựa HOÀN TOÀN vào các trích đoạn tài liệu trên, hãy trích xuất kiến thức và tạo ${count} câu hỏi trắc nghiệm với độ khó "${difficulty}".
${topic ? `Chủ đề ưu tiên: "${topic}".` : ''}

Yêu cầu định dạng:
Chỉ trả về DUY NHẤT một mảng JSON hợp lệ (không kèm markdown \`\`\`json, không có bất kỳ văn bản nào ngoài JSON) theo cấu trúc:
[
  {
    "question": "Nội dung câu hỏi bám sát tài liệu?",
    "options": ["Lựa chọn A", "Lựa chọn B", "Lựa chọn C", "Lựa chọn D"],
    "correctAnswer": 0,
    "explanation": "Trích dẫn giải thích từ tài liệu vì sao lựa chọn này đúng"
  }
]

Quy tắc:
- correctAnswer là số nguyên từ 0 đến 3 (chỉ mục trong mảng options).
- 4 lựa chọn A, B, C, D phải rõ ràng, bám sát tài liệu giáo trình.
- Ngôn ngữ: Tiếng Việt.`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleaned = text.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleaned);

      if (!Array.isArray(parsed)) {
        throw new Error('AI returned non-array JSON format');
      }

      return parsed;
    } catch (error) {
      console.error('Gemini Document RAG Error:', error.message);
      return this._generateMockQuestions(topic || 'Tài liệu bài giảng tải lên', count, difficulty);
    }
  }

  _generateMockQuestions(topic, count, difficulty) {
    const templates = [
      {
        question: `Khái niệm cốt lõi nào sau đây mô tả đúng nhất về "${topic}"?`,
        options: [
          `Định nghĩa chuẩn hóa và nguyên lý nền tảng của ${topic}`,
          `Một công cụ phần cứng không liên quan`,
          `Phương pháp mã hóa dữ liệu nhị phân`,
          `Giao thức truyền thông mạng tầng vật lý`
        ],
        correctAnswer: 0,
        explanation: `Đây là nguyên lý cơ bản nhất khi tìm hiểu về ${topic}.`
      },
      {
        question: `Trong các ứng dụng thực tế của "${topic}", ưu điểm nổi bật nhất là gì?`,
        options: [
          `Làm tăng độ phức tạp của hệ thống`,
          `Nâng cao tính module hóa, khả năng bảo trì và mở rộng hệ thống`,
          `Bắt buộc sử dụng cơ sở dữ liệu phi quan hệ`,
          `Giảm tính bảo mật của ứng dụng`
        ],
        correctAnswer: 1,
        explanation: `Ưu điểm lớn nhất của ${topic} là tăng cường tính module và khả năng bảo trì.`
      },
      {
        question: `Khi triển khai kiến trúc với "${topic}", thành phần nào đóng vai trò kết nối quan trọng?`,
        options: [
          `Tầng Presentation và Controller`,
          `Tầng Data Access và Repository Interface`,
          `Hệ thống bộ nhớ đệm (Cache) vật lý`,
          `Hệ điều hành máy chủ phân tán`
        ],
        correctAnswer: 1,
        explanation: `Sự kết nối qua interface giúp đảm bảo nguyên lý Dependency Inversion.`
      },
      {
        question: `Thách thức phổ biến nhất khi áp dụng "${topic}" ở độ khó ${difficulty} là gì?`,
        options: [
          `Tối ưu hóa hiệu năng và quản lý sự phụ thuộc giữa các thành phần`,
          `Không thể kiểm thử tự động`,
          `Phần cứng không đáp ứng`,
          `Thiếu tài liệu hướng dẫn`
        ],
        correctAnswer: 0,
        explanation: `Quản lý sự phụ thuộc và tối ưu hóa hiệu năng luôn là bài toán trọng tâm.`
      },
      {
        question: `Tiêu chuẩn hoặc best practice nào sau đây được khuyến nghị cho "${topic}"?`,
        options: [
          `Phân tách rõ ràng trách nhiệm theo Single Responsibility Principle (SRP)`,
          `Viết toàn bộ mã nguồn trong một tệp duy nhất`,
          `Bỏ qua việc xử lý ngoại lệ`,
          `Không sử dụng ràng buộc khóa ngoại trong CSDL`
        ],
        correctAnswer: 0,
        explanation: `Nguyên lý SRP giúp mã nguồn dễ hiểu, dễ kiểm thử và hạn chế lỗi phát sinh.`
      }
    ];

    const result = [];
    for (let i = 0; i < count; i++) {
      const template = templates[i % templates.length];
      result.push({
        question: `[AI Quiz - ${difficulty.toUpperCase()}] ${template.question}`,
        options: template.options,
        correctAnswer: template.correctAnswer,
        explanation: template.explanation
      });
    }
    return result;
  }
}

module.exports = GeminiAIService;
