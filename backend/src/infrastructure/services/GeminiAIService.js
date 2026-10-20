const { GoogleGenerativeAI } = require('@google/generative-ai');
const IAIService = require('../../domain/services/IAIService');
const env = require('../config/env');

class GeminiAIService extends IAIService {
  constructor(apiKey = env.gemini.apiKey) {
    super();
    this.apiKey = this._sanitizeApiKey(apiKey);
    if (this.apiKey) {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  _sanitizeApiKey(key) {
    if (!key || typeof key !== 'string') return '';
    const trimmed = key.trim();
    if (
      trimmed === 'HOANG_MINH_API_KEY' ||
      trimmed === 'your_gemini_api_key' ||
      trimmed === 'your_api_key_here' ||
      trimmed.length < 20
    ) {
      return '';
    }
    return trimmed;
  }

  /**
   * Gọi Google Generative AI với danh sách model ưu tiên (tự động chuyển sang model hoạt động nếu model trước quá tải/404)
   */
  async _callGeminiWithModelFallback(client, prompt) {
    const candidateModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-flash-latest', 'gemini-1.5-pro'];
    let lastError = null;

    for (const modelName of candidateModels) {
      try {
        const model = client.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(prompt);
        return result.response.text();
      } catch (err) {
        lastError = err;
        const msg = (err.message || '').toLowerCase();
        // Nếu lỗi do model quá tải (503), không hỗ trợ (404), thử model tiếp theo trong danh sách
        if (msg.includes('404') || msg.includes('503') || msg.includes('not found') || msg.includes('high demand') || msg.includes('no longer available')) {
          console.warn(`[Gemini Model Fallback] Model ${modelName} gặp lỗi: ${err.message}. Thử model kế tiếp...`);
          continue;
        }
        throw err;
      }
    }
    throw lastError;
  }

  /**
   * Bóc tách JSON mảng an toàn từ phản hồi của LLM (kể cả khi LLM kèm văn bản giới thiệu/markdown)
   */
  _extractJsonArray(rawText) {
    if (!rawText || typeof rawText !== 'string') {
      throw new Error('AI returned empty response');
    }
    let cleaned = rawText.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
    const jsonStart = cleaned.indexOf('[');
    const jsonEnd = cleaned.lastIndexOf(']');
    if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
      cleaned = cleaned.slice(jsonStart, jsonEnd + 1);
    }
    const parsed = JSON.parse(cleaned);
    if (!Array.isArray(parsed)) {
      throw new Error('AI returned non-array JSON format');
    }
    return parsed;
  }

  async generateQuestions({ topic, count = 5, difficulty = 'medium', apiKey = null }) {
    const activeKey = this._sanitizeApiKey(apiKey) || this.apiKey;

    if (!activeKey) {
      console.warn('⚠️ GEMINI_API_KEY không có hoặc chưa cấu hình. Kích hoạt bộ sinh câu hỏi dự phòng theo chủ đề.');
      const questions = this._generateMockQuestions(topic, count, difficulty);
      questions.source = 'topic_generator';
      questions.warning = 'Đang sử dụng bộ tạo câu hỏi theo chủ đề nội bộ do chưa cấu hình Google Gemini API Key.';
      return questions;
    }

    try {
      const client = (activeKey === this.apiKey && this.genAI) ? this.genAI : new GoogleGenerativeAI(activeKey);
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

      const text = await this._callGeminiWithModelFallback(client, prompt);
      const parsed = this._extractJsonArray(text);

      parsed.source = 'gemini_ai';
      return parsed;
    } catch (error) {
      console.error('Gemini API Error:', error.message);
      const questions = this._generateMockQuestions(topic, count, difficulty);
      questions.source = 'topic_generator_fallback';
      questions.warning = `Không thể gọi Google Gemini AI (${error.message}). Đã chuyển sang bộ tạo câu hỏi dự phòng.`;
      return questions;
    }
  }

  async generateQuestionsFromDocument({ documentText, imagePart = null, count = 5, difficulty = 'medium', topic = '', apiKey = null }) {
    const activeKey = this._sanitizeApiKey(apiKey) || this.apiKey;

    // 0. Xử lý trích xuất câu hỏi trực tiếp từ ẢNH CHỤP ĐỀ THI (Gemini Vision Multimodal)
    if (imagePart && imagePart.buffer) {
      if (!activeKey) {
        throw new Error('Tính năng trích xuất câu hỏi từ ảnh chụp yêu cầu kết nối mô hình thị giác Google Gemini Vision. Vui lòng thêm GEMINI_API_KEY trong file backend/.env hoặc nhập khóa API trên giao diện để sử dụng.');
      }
      try {
        const client = (activeKey === this.apiKey && this.genAI) ? this.genAI : new GoogleGenerativeAI(activeKey);
        const prompt = `Bạn là chuyên gia thị giác máy tính và khảo thí giáo dục. Trong ảnh đính kèm là ảnh chụp đề thi trắc nghiệm, bài tập hoặc slide bài giảng.
Hãy đọc toàn bộ nội dung trong ảnh và trích xuất hoặc biên soạn ${count} câu hỏi trắc nghiệm với độ khó "${difficulty}".
${topic ? `Chủ đề ưu tiên: "${topic}".` : ''}

Yêu cầu định dạng:
Chỉ trả về DUY NHẤT một mảng JSON hợp lệ (không kèm markdown \`\`\`json, không có bất kỳ văn bản nào ngoài JSON) theo cấu trúc:
[
  {
    "question": "Nội dung câu hỏi đọc từ ảnh?",
    "options": ["Lựa chọn A", "Lựa chọn B", "Lựa chọn C", "Lựa chọn D"],
    "correctAnswer": 0,
    "explanation": "Trích dẫn giải thích vì sao đáp án này đúng"
  }
]

Quy tắc:
- correctAnswer là số nguyên từ 0 đến 3 (chỉ mục trong mảng options).
- 4 lựa chọn A, B, C, D rõ ràng, bám sát ảnh chụp.
- Ngôn ngữ: Tiếng Việt.`;

        const contents = [
          prompt,
          {
            inlineData: {
              data: imagePart.buffer.toString('base64'),
              mimeType: imagePart.mimeType || 'image/jpeg'
            }
          }
        ];

        const text = await this._callGeminiWithModelFallback(client, contents);
        const parsed = this._extractJsonArray(text);
        parsed.source = 'gemini_vision';
        return parsed;
      } catch (error) {
        console.warn('⚠️ Gemini Vision Image Extraction Error:', error.message);
        throw new Error(`Lỗi trích xuất ảnh bằng Gemini Vision: ${error.message}`);
      }
    }

    // 1. Nếu có API Key hợp lệ: Thử gọi Google Gemini với Semantic RAG Retrieval
    if (activeKey) {
      try {
        const SemanticRAGService = require('./SemanticRAGService');
        const ragService = new SemanticRAGService(this);

        const relevantChunks = await ragService.retrieveRelevantChunks({
          documentText,
          documentName: topic ? `${topic}.pdf` : 'lecture_slide.pdf',
          queryTopic: topic,
          topK: 5
        });

        const context = relevantChunks.length > 0
          ? relevantChunks.map((c, i) => `[Trích đoạn ${i + 1} - Chunk #${c.chunkIndex}]:\n${c.content}`).join('\n\n---\n\n')
          : (documentText || '').slice(0, 20000);

        const client = (activeKey === this.apiKey && this.genAI) ? this.genAI : new GoogleGenerativeAI(activeKey);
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

        const text = await this._callGeminiWithModelFallback(client, prompt);
        const parsed = this._extractJsonArray(text);

        parsed.source = 'gemini_rag';
        return parsed;
      } catch (error) {
        console.warn('⚠️ Gemini Document RAG Error:', error.message);
        console.info('🔄 Tự động chuyển đổi sang bộ Trích xuất Nội dung Tài liệu (Document NLP Extractor)...');
        const fallbackQs = this._extractQuestionsFromDocumentContent(documentText, count, difficulty, topic);
        fallbackQs.source = 'document_nlp_extractor';
        fallbackQs.warning = `Lỗi kết nối Gemini (${error.message.includes('API key not valid') ? 'Khóa API không hợp lệ' : error.message}). Hệ thống đã tự động trích xuất trực tiếp câu hỏi từ nội dung tệp PDF của bạn.`;
        return fallbackQs;
      }
    }

    // 2. Nếu không có API Key hợp lệ: Kích hoạt trực tiếp bộ Phân tích & Trích xuất Nội dung Tài liệu PDF (Local Document NLP Extractor)
    console.info('ℹ️ GEMINI_API_KEY chưa cấu hình. Kích hoạt bộ Phân tích & Trích xuất Tài liệu Thông minh (Document NLP Extractor).');
    const questions = this._extractQuestionsFromDocumentContent(documentText, count, difficulty, topic);
    questions.source = 'document_nlp_extractor';
    questions.warning = 'Đã trích xuất và sinh câu hỏi trực tiếp từ nội dung tệp PDF của bạn bằng bộ xử lý ngôn ngữ nội bộ. Bạn có thể thêm Google Gemini API Key vào backend/.env hoặc giao diện để dùng mô hình đám mây Gemini 1.5 Flash.';
    return questions;
  }

  /**
   * Bộ trích xuất và sinh câu hỏi ngữ nghĩa thông minh trực tiếp từ nội dung PDF (Document NLP Extractor)
   * Đọc trực tiếp các định nghĩa, nguyên tắc, tiêu chuẩn trong tệp PDF của người dùng
   */
  _extractQuestionsFromDocumentContent(documentText, count = 5, difficulty = 'medium', topic = '') {
    if (!documentText || typeof documentText !== 'string' || !documentText.trim()) {
      return this._generateMockQuestions(topic || 'Tài liệu bài giảng tải lên', count, difficulty);
    }

    // 1. Làm sạch văn bản trích xuất từ PDF
    const normalized = documentText
      .replace(/\r\n/g, '\n')
      .replace(/\t/g, ' ')
      .replace(/Page \d+( of \d+)?/gi, '')
      .replace(/Trang \d+(\/\d+)?/gi, '');

    // 2. Tách thành các đoạn/câu có ý nghĩa (> 20 ký tự)
    const rawLines = normalized.split(/\n+/).map(l => l.trim()).filter(l => l.length >= 20);
    const sentences = [];
    for (const line of rawLines) {
      const parts = line.split(/(?<=[.!?])\s+|(?=^[0-9]+[.)]\s+)/m);
      for (const p of parts) {
        const cleaned = p.replace(/^[-*•0-9.)\s]+/, '').trim();
        if (cleaned.length >= 25 && cleaned.length <= 400) {
          sentences.push(cleaned);
        }
      }
    }

    if (sentences.length === 0) {
      return this._generateMockQuestions(topic || 'Nội dung bài giảng', count, difficulty);
    }

    // 3. Lọc các câu mang tính định nghĩa, giải thích hoặc chứa thông tin cốt lõi
    const defRegex = /\b(là|được định nghĩa|bao gồm|chịu trách nhiệm|đóng vai trò|nhằm mục đích|chứa|quy định|khởi xướng|cài đặt|nguyên tắc|mục tiêu|khái niệm|đặc điểm)\b/i;
    const keyDefs = sentences.filter(s => defRegex.test(s));

    // Nếu có topic, ưu tiên các câu chứa từ khóa topic
    if (topic && topic.trim()) {
      const topicLower = topic.toLowerCase();
      keyDefs.sort((a, b) => {
        const aHas = a.toLowerCase().includes(topicLower) ? 1 : 0;
        const bHas = b.toLowerCase().includes(topicLower) ? 1 : 0;
        return bHas - aHas;
      });
    }

    const candidatePool = keyDefs.length >= count ? keyDefs : [...keyDefs, ...sentences];

    // 4. Tạo kho Distractors (phương án gây nhiễu) lấy chính từ các câu khác trong tài liệu
    const distractorCandidates = [];
    for (const s of candidatePool) {
      if (s.includes(':')) {
        const afterColon = s.split(':')[1]?.trim();
        if (afterColon && afterColon.length > 15) distractorCandidates.push(afterColon);
      } else {
        const m = s.match(/(là|chứa|chịu trách nhiệm|quy định|cài đặt|bao gồm|đóng vai trò)\s+(.+)$/i);
        if (m && m[0].length > 15) distractorCandidates.push(m[0]);
        else distractorCandidates.push(s.slice(0, 90));
      }
    }

    const results = [];
    const usedSentences = new Set();

    for (let i = 0; i < count; i++) {
      let sentIndex = i % candidatePool.length;
      if (usedSentences.has(sentIndex) && candidatePool.length > count) {
        for (let k = 0; k < candidatePool.length; k++) {
          if (!usedSentences.has(k)) {
            sentIndex = k;
            break;
          }
        }
      }
      usedSentences.add(sentIndex);

      const targetSent = candidatePool[sentIndex];
      let cleanSent = targetSent.replace(/^[-*•0-9.)\s]+/, '').trim();
      let subject = '';
      let answer = '';

      // Tách theo dấu hai chấm nếu có
      if (cleanSent.includes(':')) {
        const colonIdx = cleanSent.indexOf(':');
        const prefix = cleanSent.slice(0, colonIdx).trim();
        const suffix = cleanSent.slice(colonIdx + 1).trim();
        if (prefix.length >= 3 && prefix.length <= 60 && suffix.length >= 12) {
          subject = prefix.replace(/^(Khái niệm|Định nghĩa|Mục tiêu|Nguyên tắc|Nội dung|Quy tắc|Đặc điểm)\s*/i, '').trim() || prefix;
          answer = suffix;
        }
      }

      // Nếu chưa có subject, tìm theo cấu trúc ngữ pháp
      if (!subject) {
        const match = cleanSent.match(/^([^,:–-]+?)\s+(là|được định nghĩa là|chứa|chịu trách nhiệm|đóng vai trò|quy định|nhằm|cài đặt|bao gồm)\s+(.+)$/i);
        if (match) {
          subject = match[1].trim();
          answer = `${match[2]} ${match[3].trim()}`;
        } else {
          const words = cleanSent.split(/\s+/);
          subject = words.slice(0, Math.min(5, words.length)).join(' ');
          answer = cleanSent;
        }
      }

      // Xây dựng tiêu đề câu hỏi đa dạng
      let questionTitle = '';
      const style = i % 3;
      if (style === 0 && subject && answer) {
        questionTitle = `Theo tài liệu bài giảng, nhận định nào sau đây mô tả đúng nhất về "${subject}"?`;
      } else if (style === 1 && subject) {
        questionTitle = `Dựa vào tài liệu tải lên, phát biểu nào sau đây là CHÍNH XÁC nhất về "${subject}"?`;
      } else {
        questionTitle = `Trong nội dung tài liệu, phát biểu nào sau đây là ĐÚNG?`;
      }

      // Lấy 3 distractors từ các đoạn khác trong tài liệu
      const distractors = [];
      let dPointer = (sentIndex + 1) % distractorCandidates.length;
      let loopCount = 0;

      while (distractors.length < 3 && loopCount < distractorCandidates.length) {
        const candidate = distractorCandidates[dPointer];
        if (candidate && candidate !== answer && candidate !== cleanSent && !distractors.includes(candidate)) {
          distractors.push(candidate);
        }
        dPointer = (dPointer + 1) % distractorCandidates.length;
        loopCount++;
      }

      // Bổ sung phương án dự phòng học thuật nếu tài liệu quá ngắn
      const educationalFallbacks = [
        'Mô hình này chỉ được áp dụng trong môi trường kiểm thử cục bộ, không dùng cho hệ thống thực tế.',
        'Nguyên tắc trên bỏ qua hoàn toàn tính trừu tượng và phụ thuộc trực tiếp vào tầng cơ sở dữ liệu.',
        'Thành phần này không hỗ trợ khả năng module hóa và mở rộng khi hệ thống phát triển.',
        'Đây là khái niệm đã lỗi thời và bị thay thế hoàn toàn trong các chuẩn thiết kế hiện đại.'
      ];
      while (distractors.length < 3) {
        const fb = educationalFallbacks[distractors.length % educationalFallbacks.length];
        if (!distractors.includes(fb)) distractors.push(fb);
      }

      // Đảo vị trí đáp án đúng (0, 1, 2, 3)
      const correctIdx = i % 4;
      const options = [];
      let dIdx = 0;

      for (let o = 0; o < 4; o++) {
        if (o === correctIdx) {
          options.push(answer);
        } else {
          options.push(distractors[dIdx++]);
        }
      }

      results.push({
        question: questionTitle,
        options,
        correctAnswer: correctIdx,
        explanation: `Trích dẫn từ bài giảng: "${cleanSent}"`,
        difficulty
      });
    }

    return results;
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
