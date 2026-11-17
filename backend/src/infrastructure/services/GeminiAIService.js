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
    const candidateModels = [
      'gemini-3.5-flash-lite',
      'gemini-3.5-flash',
      'gemini-3.8-flash',
      'gemini-flash-latest',
      'gemini-flash-lite-latest',
      'gemini-pro-latest',
      'gemini-2.5-flash',
      'gemini-1.5-flash'
    ];
    let lastError = null;

    for (const modelName of candidateModels) {
      try {
        const model = client.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(prompt);
        return result.response.text();
      } catch (err) {
        lastError = err;
        const msg = (err.message || '').toLowerCase();
        // Nếu lỗi do model quá tải (503), không hỗ trợ (404), hết quota tạm thời (429), thử model tiếp theo trong danh sách
        if (
          msg.includes('404') ||
          msg.includes('503') ||
          msg.includes('429') ||
          msg.includes('not found') ||
          msg.includes('high demand') ||
          msg.includes('no longer available') ||
          msg.includes('resource exhausted') ||
          msg.includes('quota')
        ) {
          console.warn(`[Gemini Model Fallback] Model ${modelName} gặp lỗi: ${err.message}. Thử model kế tiếp...`);
          continue;
        }
        throw err;
      }
    }
    throw lastError;
  }

  /**
   * Gọi Groq Cloud LLM tốc độ cao làm tầng AI đám mây thứ hai khi Gemini quá tải hoặc chưa có key
   */
  async _callGroqFallback(prompt) {
    const groqKey = process.env.GROQ_API_KEY;
    if (!groqKey || typeof groqKey !== 'string' || !groqKey.startsWith('gsk_')) {
      return null;
    }
    const groqModels = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b'];
    for (const model of groqModels) {
      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${groqKey}`
          },
          body: JSON.stringify({
            model,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.3
          })
        });
        if (!res.ok) {
          const errText = await res.text();
          console.warn(`[Groq Fallback] Model ${model} HTTP ${res.status}: ${errText}`);
          continue;
        }
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) {
          return this._extractJsonArray(content);
        }
      } catch (err) {
        console.warn(`[Groq Fallback] Model ${model} error: ${err.message}`);
      }
    }
    return null;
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
- Generate EXACTLY ${count} questions.
- correctAnswer is the integer index (0-3) of the correct option in options array
- Options must be plausible, distinct, and high quality
- Topic: ${topic}
- Difficulty level: ${difficulty}`;

    if (activeKey) {
      try {
        const client = (activeKey === this.apiKey && this.genAI) ? this.genAI : new GoogleGenerativeAI(activeKey);
        const text = await this._callGeminiWithModelFallback(client, prompt);
        const parsed = this._extractJsonArray(text);
        parsed.source = 'gemini_ai';
        return parsed;
      } catch (error) {
        console.warn('⚠️ Gemini API Error:', error.message);
        // Thử Groq Cloud LLM
        const groqResult = await this._callGroqFallback(prompt);
        if (groqResult && groqResult.length > 0) {
          groqResult.source = 'groq_ai';
          groqResult.warning = `Đã kết nối qua máy chủ LLM Groq Cloud tốc độ cao do Gemini tạm bận (${error.message.slice(0, 80)}).`;
          return groqResult;
        }
        const questions = this._generateMockQuestions(topic, count, difficulty);
        questions.source = 'topic_generator_fallback';
        questions.warning = `Không thể gọi Google Gemini AI (${error.message}). Đã chuyển sang bộ tạo câu hỏi dự phòng.`;
        return questions;
      }
    }

    // Nếu không có Gemini key, thử Groq trước
    const groqResult = await this._callGroqFallback(prompt);
    if (groqResult && groqResult.length > 0) {
      groqResult.source = 'groq_ai';
      return groqResult;
    }

    console.warn('⚠️ GEMINI_API_KEY không có hoặc chưa cấu hình. Kích hoạt bộ sinh câu hỏi dự phòng theo chủ đề.');
    const questions = this._generateMockQuestions(topic, count, difficulty);
    questions.source = 'topic_generator';
    questions.warning = 'Đang sử dụng bộ tạo câu hỏi theo chủ đề nội bộ do chưa cấu hình Google Gemini API Key.';
    return questions;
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
Hãy đọc toàn bộ nội dung trong ảnh và trích xuất hoặc biên soạn ĐỦ CHÍNH XÁC ${count} câu hỏi trắc nghiệm với độ khó "${difficulty}".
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
- Phải tạo ĐỦ CHÍNH XÁC ${count} câu hỏi độc lập.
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

    // Chuẩn bị ngữ cảnh tài liệu cho RAG
    let context = (documentText || '').slice(0, 30000);
    try {
      const SemanticRAGService = require('./SemanticRAGService');
      const ragService = new SemanticRAGService(this);
      const relevantChunks = await ragService.retrieveRelevantChunks({
        documentText,
        documentName: topic ? `${topic}.pdf` : 'lecture_slide.pdf',
        queryTopic: topic,
        topK: 6
      });
      if (relevantChunks && relevantChunks.length > 0) {
        context = relevantChunks.map((c, i) => `[Trích đoạn ${i + 1} - Chunk #${c.chunkIndex}]:\n${c.content}`).join('\n\n---\n\n');
      }
    } catch (ragErr) {
      console.warn('Semantic RAG chunk retrieval warning:', ragErr.message);
    }

    const documentPrompt = `Bạn là một chuyên gia giáo dục biên soạn đề thi trắc nghiệm đại học. Dưới đây là nội dung trích xuất từ tài liệu bài giảng / slide giáo trình:
---
${context}
---
Hãy đọc kỹ nội dung tài liệu trên, trích xuất các kiến thức, khái niệm, mẫu thiết kế, quy tắc và nguyên tắc cốt lõi để biên soạn ĐỦ CHÍNH XÁC ${count} câu hỏi trắc nghiệm chất lượng cao ở độ khó "${difficulty}".
${topic ? `Chủ đề trọng tâm: "${topic}".` : ''}

YÊU CẦU BẮT BUỘC:
1. SỐ LƯỢNG: Phải tạo ĐỦ ĐÚNG ${count} câu hỏi trắc nghiệm độc lập (đúng ${count} phần tử trong mảng JSON). Tuyệt đối không được chỉ trả về 1 câu hoặc ít hơn ${count} câu.
2. NỘI DUNG CÂU HỎI: Câu hỏi phải rõ nghĩa, đầy đủ ngữ cảnh (ví dụ: "Theo tài liệu, mẫu thiết kế X được sử dụng trong trường hợp nào?", "Lợi ích chính của Y là gì?", "Phát biểu nào sau đây đúng về Z?"). Không cắt cụt câu.
3. CÁC PHƯƠNG ÁN (A, B, C, D): Mỗi câu hỏi phải có đúng 4 phương án lựa chọn hoàn chỉnh, câu văn gãy gọn. Các phương án sai (distractors) phải là các khái niệm, đặc điểm hoặc trường hợp có thật từ các phần khác trong tài liệu để đảm bảo tính phân loại học thuật cao, không được dùng câu vô nghĩa hoặc cụt lủn.
4. CHỈ MỤC ĐÁP ÁN: correctAnswer là số nguyên từ 0 đến 3 (chỉ mục trong mảng options). Hãy phân bổ đều các đáp án 0, 1, 2, 3 (không để tất cả đều là 0).
5. GIẢI THÍCH: explanation giải thích chi tiết, trích dẫn rõ từ nội dung tài liệu vì sao phương án đó là đúng.
6. NGÔN NGỮ: Tiếng Việt chuẩn.

ĐỊNH DẠNG ĐẦU RA:
Chỉ trả về DUY NHẤT một mảng JSON hợp lệ (không kèm markdown \`\`\`json, không có bất kỳ văn bản nào ngoài JSON) theo cấu trúc:
[
  {
    "question": "Câu hỏi trắc nghiệm hoàn chỉnh?",
    "options": ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
    "correctAnswer": 0,
    "explanation": "Trích dẫn giải thích chi tiết từ tài liệu"
  }
]`;

    // Nếu không có API Key, kích hoạt trực tiếp bộ Phân tích & Trích xuất Tài liệu Thông minh (Document NLP Extractor)
    if (!activeKey) {
      console.info('ℹ️ GEMINI_API_KEY chưa cấu hình. Kích hoạt bộ Phân tích & Trích xuất Tài liệu Thông minh (Document NLP Extractor).');
      const questions = this._extractQuestionsFromDocumentContent(documentText, count, difficulty, topic);
      questions.source = 'document_nlp_extractor';
      questions.warning = 'Đã trích xuất và sinh câu hỏi trực tiếp từ nội dung tệp PDF của bạn bằng bộ xử lý ngôn ngữ nội bộ. Bạn có thể thêm Google Gemini API Key vào backend/.env hoặc giao diện để dùng mô hình đám mây Gemini.';
      return questions;
    }

    // 1. Thử gọi Google Gemini RAG
    try {
      const client = (activeKey === this.apiKey && this.genAI) ? this.genAI : new GoogleGenerativeAI(activeKey);
      const text = await this._callGeminiWithModelFallback(client, documentPrompt);
      const parsed = this._extractJsonArray(text);
      if (parsed.length >= count) {
        const sliced = parsed.slice(0, count);
        sliced.source = 'gemini_rag';
        return sliced;
      }
      if (parsed.length > 0) {
        parsed.source = 'gemini_rag';
        return parsed;
      }
    } catch (error) {
      console.warn('⚠️ Gemini Document RAG Error:', error.message);
    }

    // 2. Thử gọi Groq Cloud LLM tốc độ cao làm tầng AI đám mây thứ hai
    try {
      const groqResult = await this._callGroqFallback(documentPrompt);
      if (groqResult && groqResult.length > 0) {
        const sliced = groqResult.slice(0, count);
        sliced.source = 'groq_ai_rag';
        sliced.warning = 'Đã sinh câu hỏi thành công bằng mô hình LLM Groq Cloud kết hợp tài liệu tải lên.';
        return sliced;
      }
    } catch (groqErr) {
      console.warn('⚠️ Groq Document Fallback Error:', groqErr.message);
    }

    // 3. Fallback: Bộ Phân tích & Trích xuất Nội dung Tài liệu Cốt lõi (Document NLP Extractor)
    console.info('🔄 Kích hoạt bộ Phân tích & Trích xuất Tài liệu Thông minh (Document NLP Extractor)...');
    const fallbackQs = this._extractQuestionsFromDocumentContent(documentText, count, difficulty, topic);
    fallbackQs.source = 'document_nlp_extractor';
    fallbackQs.warning = 'Đã trích xuất và sinh câu hỏi trực tiếp từ tài liệu/slide của bạn bằng bộ phân tích cú pháp bài giảng chuyên sâu.';
    return fallbackQs;
  }

  /**
   * Bộ trích xuất và sinh câu hỏi ngữ nghĩa thông minh trực tiếp từ nội dung PDF (Document NLP Extractor)
   * Đọc trực tiếp các định nghĩa, nguyên tắc, tiêu chuẩn trong tệp PDF của người dùng
   */
  _extractQuestionsFromDocumentContent(documentText, count = 5, difficulty = 'medium', topic = '') {
    if (!documentText || typeof documentText !== 'string' || !documentText.trim()) {
      return this._generateMockQuestions(topic || 'Tài liệu bài giảng tải lên', count, difficulty);
    }

    // 1. Làm sạch văn bản trích xuất từ PDF và loại bỏ metadata trang slide
    const rawLines = documentText
      .replace(/\r\n/g, '\n')
      .replace(/\t/g, ' ')
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean);

    const cleanLines = [];
    for (const line of rawLines) {
      if (
        /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(line) ||
        /^--\s*\d+\s*of\s*\d+\s*--$/i.test(line) ||
        /^\d+$/.test(line) ||
        /^Trang\s+\d+/i.test(line) ||
        /^Page\s+\d+/i.test(line)
      ) {
        continue;
      }
      cleanLines.push(line);
    }

    // 2. Nối các dòng ngắt giữa chừng trong slide (Line stitching)
    const stitched = [];
    let cur = '';
    for (const line of cleanLines) {
      if (!cur) {
        cur = line;
        continue;
      }
      const isBullet = /^[•–\-\*]/.test(line) || /^[0-9]+[.)]\s+/.test(line);
      const endsPunct = /[.:?!]$/.test(cur);
      if (!endsPunct && !isBullet && cur.length < 130 && !line.includes('Các Mẫu Thiết Kế') && !line.includes('Bài Tập')) {
        cur += ' ' + line;
      } else {
        stitched.push(cur);
        cur = line;
      }
    }
    if (cur) stitched.push(cur);

    // 3. Trích xuất các Khối Khái niệm (Concept Cards) & Định nghĩa
    const cards = [];
    let currentCard = null;

    const isMetaHeader = (str) => {
      const s = str.toLowerCase();
      return (
        s.includes('các mẫu thiết kế') ||
        s.includes('bài tập') ||
        s.includes('làm sao sử dụng') ||
        s.startsWith('chương ') ||
        s.includes('mục tiêu') ||
        s.includes('tổng quan')
      );
    };

    for (const line of stitched) {
      const isBullet = /^[•–\-\*]/.test(line) || /^[0-9]+[.)]\s+/.test(line);
      const clean = line.replace(/^[•–\-\*\s]+/, '').replace(/^[0-9]+[.)]\s+/, '').trim();

      // A. Nhận diện các câu định nghĩa đánh số/gạch đầu dòng (e.g. "Clean Architecture là...", "Tầng Domain chứa...")
      const defMatch = clean.match(/^([^,:–-]+?)\s+(là|được định nghĩa là|quy định|chứa|bao gồm|chịu trách nhiệm|đóng vai trò)\s+(.+)$/i);
      if (defMatch && defMatch[1].length >= 3 && defMatch[1].length <= 50 && defMatch[3].length >= 15) {
        const defTitle = defMatch[1].trim();
        const defContent = `${defMatch[2]} ${defMatch[3].trim()}`;
        cards.push({
          title: defTitle,
          description: defContent,
          usage: '',
          why: '',
          how: '',
          points: [clean],
          sourceSentence: clean
        });
        continue;
      }

      // B. Nhận diện tiêu đề Mẫu thiết kế / Tiêu đề Slide
      if (!isBullet && clean.length >= 3 && clean.length <= 40 && !clean.includes('?') && !clean.startsWith('Ví dụ') && !isMetaHeader(clean)) {
        const words = clean.split(/\s+/);
        const half = Math.floor(words.length / 2);
        let title = clean;
        if (half > 0 && words.slice(0, half).join(' ') === words.slice(half).join(' ')) {
          title = words.slice(0, half).join(' ');
        }

        if (!currentCard || currentCard.title !== title) {
          currentCard = {
            title,
            description: '',
            usage: '',
            why: '',
            how: '',
            points: [],
            sourceSentence: ''
          };
          cards.push(currentCard);
        }
        continue;
      }

      if (!currentCard) {
        currentCard = {
          title: topic || 'Nội dung bài giảng',
          description: '',
          usage: '',
          why: '',
          how: '',
          points: [],
          sourceSentence: ''
        };
        cards.push(currentCard);
      }

      if (/^Mô tả\s*[:–-]/i.test(clean)) {
        currentCard.description = clean.replace(/^Mô tả\s*[:–-]\s*/i, '').trim();
        currentCard.sourceSentence = clean;
      } else if (/^(Sử dụng|Khi nào|Áp dụng)\s*[:–-]/i.test(clean)) {
        let u = clean.replace(/^(Sử dụng|Khi nào|Áp dụng)\s*[:–-]\s*/i, '').trim();
        u = u.replace(/(Button Groups|Hover Tools|Action Panel|Prominent|Smart Menu|Progress Indicator|Cancelability|Multi-level Undo|Command History|Macros).*$/i, '').trim();
        currentCard.usage = u || clean;
        currentCard.sourceSentence = clean;
      } else if (/^Tại sao\s*[:–-]?/i.test(clean)) {
        const after = clean.replace(/^Tại sao\s*[:–-]?\s*/i, '').trim();
        if (after && after !== '?') {
          currentCard.why = after;
          currentCard.sourceSentence = clean;
        }
      } else if (/^Làm thế nào\s*[:–-]?/i.test(clean)) {
        const after = clean.replace(/^Làm thế nào\s*[:–-]?\s*/i, '').trim();
        if (after && after !== '?') {
          currentCard.how = after;
          currentCard.sourceSentence = clean;
        }
      } else {
        if (clean.length >= 15 && !isMetaHeader(clean)) {
          currentCard.points.push(clean);
          if (!currentCard.sourceSentence) currentCard.sourceSentence = clean;
        }
      }
    }

    // Lọc các thẻ hợp lệ có dữ liệu
    const validCards = cards.filter(c => c.description || c.usage || c.why || c.how || c.points.length > 0);
    const realCards = validCards.filter(c => c.title !== 'Nội dung bài giảng' && c.title !== topic);
    const targetPool = realCards.length >= 3 ? realCards : (validCards.length > 0 ? validCards : cards);

    // Kho phương án dự phòng chuẩn học thuật
    const domainDistractors = [
      'Tự động đồng bộ hóa các tác vụ nền mà không thông báo tiến trình cho người dùng.',
      'Chỉ áp dụng cho các tác vụ mang tính hủy hoại không thể đảo ngược (destructive actions).',
      'Yêu cầu người dùng xác nhận lại mật khẩu hệ thống trước mỗi lần thao tác giao diện.',
      'Cố định vị trí của tất cả các nút lệnh ở góc dưới cùng bên phải màn hình làm việc.',
      'Ẩn toàn bộ thanh công cụ và chỉ hiển thị khi có phím tắt đặc biệt từ quản trị viên.',
      'Chuyển đổi giao diện sang chế độ toàn màn hình để giảm thiểu tối đa sự phân tâm.',
      'Thành phần này không hỗ trợ khả năng phân tách trách nhiệm và mở rộng module.'
    ];

    const results = [];
    const total = Math.max(count, 1);

    for (let i = 0; i < total; i++) {
      const card = targetPool.length > 0 ? targetPool[i % targetPool.length] : null;
      let questionText = '';
      let correctAnswerText = '';
      let distractorPool = [];
      let quote = '';

      const qMode = i % 4;

      if (card && qMode === 0 && card.usage && card.usage.length >= 10) {
        questionText = `Theo tài liệu bài giảng, mẫu thiết kế "${card.title}" nên được sử dụng trong trường hợp nào?`;
        correctAnswerText = card.usage;
        distractorPool = targetPool.filter(c => c !== card && c.usage && c.usage.length >= 10).map(c => c.usage);
        quote = `Mẫu "${card.title}" được sử dụng: ${card.usage}`;
      } else if (card && qMode === 1 && (card.description || card.usage) && card.title !== 'Nội dung bài giảng') {
        const desc = card.description || card.usage;
        const shortDesc = desc.length > 120 ? desc.slice(0, 115) + '...' : desc;
        questionText = `Mẫu thiết kế nào sau đây có mô tả hoặc ứng dụng: "${shortDesc}"?`;
        correctAnswerText = card.title;
        distractorPool = targetPool.filter(c => c !== card && c.title && c.title !== card.title).map(c => c.title);
        quote = `"${card.title}" có mô tả/ứng dụng: ${desc}`;
      } else if (card && qMode === 2 && (card.why || card.description)) {
        questionText = `Mục tiêu hoặc lợi ích cốt lõi của việc áp dụng "${card.title}" là gì?`;
        correctAnswerText = card.why || card.description;
        distractorPool = targetPool.filter(c => c !== card && (c.why || c.description)).map(c => c.why || c.description);
        quote = `Mục tiêu/lợi ích của "${card.title}" là: ${correctAnswerText}`;
      } else if (card && (card.description || card.points.length > 0)) {
        const point = card.description || card.points[0];
        questionText = `Phát biểu nào sau đây là CHÍNH XÁC nhất về đặc điểm của "${card.title}"?`;
        correctAnswerText = point;
        distractorPool = targetPool.filter(c => c !== card).map(c => c.description || c.points[0]).filter(Boolean);
        quote = card.sourceSentence || `Về "${card.title}": ${point}`;
      } else {
        questionText = `Trong nội dung tài liệu, nhận định nào sau đây là ĐÚNG?`;
        correctAnswerText = cleanLines[i % cleanLines.length] || 'Nguyên tắc chuẩn hóa thiết kế giao diện người dùng';
        distractorPool = domainDistractors;
        quote = correctAnswerText;
      }

      // Chọn 3 phương án gây nhiễu độc nhất
      const chosenDistractors = [];
      const usedD = new Set();
      usedD.add(correctAnswerText.trim().toLowerCase());

      for (const d of distractorPool) {
        if (!d) continue;
        const dKey = d.trim().toLowerCase();
        if (!usedD.has(dKey)) {
          chosenDistractors.push(d);
          usedD.add(dKey);
          if (chosenDistractors.length === 3) break;
        }
      }

      let dIdx = 0;
      while (chosenDistractors.length < 3) {
        const fb = domainDistractors[dIdx++ % domainDistractors.length];
        const fbKey = fb.trim().toLowerCase();
        if (!usedD.has(fbKey)) {
          chosenDistractors.push(fb);
          usedD.add(fbKey);
        }
      }

      // Phân bổ đáp án đúng vào vị trí 0-3
      const correctIdx = i % 4;
      const options = [];
      let distIdx = 0;
      for (let o = 0; o < 4; o++) {
        if (o === correctIdx) {
          options.push(correctAnswerText);
        } else {
          options.push(chosenDistractors[distIdx++]);
        }
      }

      results.push({
        question: questionText,
        options,
        correctAnswer: correctIdx,
        explanation: `Trích dẫn từ bài giảng: "${quote}"`,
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

  /**
   * Gia sư AI Socratic (Gemini 3.5) giải thích bản chất câu hỏi, phân tích lỗi sai và gợi mở tư duy
   */
  async explainWithSocraticAI({ question, chosenAnswer, correctAnswer, options = [], topic = '', difficulty = 'medium', apiKey = null }) {
    const activeKey = this._sanitizeApiKey(apiKey) || this.apiKey;
    const prompt = `Bạn là Gia sư Sư phạm AI Đại học Bách Khoa Đà Nẵng (Gemini 3.5 Socratic Tutor).
Nhiệm vụ của bạn là phân tích sâu sắc câu hỏi trắc nghiệm dưới đây theo phương pháp gợi mở Socratic.

NỘI DUNG CÂU HỎI:
"${question}"

CÁC LỰA CHỌN:
${options.map((opt, i) => `${String.fromCharCode(65 + i)}. ${opt}`).join('\n')}

LỰA CHỌN CỦA THÍ SINH:
${chosenAnswer !== undefined && chosenAnswer !== null ? (typeof chosenAnswer === 'number' ? `${String.fromCharCode(65 + chosenAnswer)}. ${options[chosenAnswer] || ''}` : chosenAnswer) : 'Chưa chọn / Bỏ trống'}

ĐÁP ÁN ĐÚNG THEO NGÂN HÀNG:
${typeof correctAnswer === 'number' ? `${String.fromCharCode(65 + correctAnswer)}. ${options[correctAnswer] || ''}` : correctAnswer}

${topic ? `Chủ đề kiến thức: ${topic}` : ''}
${difficulty ? `Độ khó: ${difficulty}` : ''}

YÊU CẦU:
Trả về DUY NHẤT một đối tượng JSON hợp lệ (không kèm markdown \`\`\`json, không có bất kỳ văn bản nào ngoài JSON) với cấu trúc sau:
{
  "concept": "Tên khái niệm hoặc nguyên tắc cốt lõi của câu hỏi",
  "isCorrect": true,
  "studentAnalysis": "Phân tích vì sao lựa chọn của thí sinh lại đúng (hoặc sai do bẫy tư duy nào)",
  "correctAnalysis": "Bản chất chuyên môn vì sao đáp án đúng là chính xác nhất",
  "distractorBreakdown": [
    { "option": "A", "status": "Sai/Đúng", "reason": "Lý do ngắn gọn" }
  ],
  "socraticHint": "Lời khuyên gợi mở hoặc mẹo tư duy giúp thí sinh không bao giờ bị nhầm lẫn nữa",
  "source": "gemini_3.5_socratic"
}`;

    if (activeKey) {
      try {
        const client = (activeKey === this.apiKey && this.genAI) ? this.genAI : new GoogleGenerativeAI(activeKey);
        const text = await this._callGeminiWithModelFallback(client, prompt);
        let cleaned = text.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
        const start = cleaned.indexOf('{');
        const end = cleaned.lastIndexOf('}');
        if (start !== -1 && end !== -1 && end > start) {
          cleaned = cleaned.slice(start, end + 1);
        }
        const parsed = JSON.parse(cleaned);
        parsed.source = 'gemini_3.5_socratic';
        return parsed;
      } catch (err) {
        console.warn('⚠️ Gemini Socratic Tutor Error:', err.message);
      }
    }

    // Fallback nếu không có key hoặc lỗi mạng
    const isCorrect = String(chosenAnswer) === String(correctAnswer);
    return {
      concept: topic || 'Kiến thức chuyên môn trọng tâm',
      isCorrect,
      studentAnalysis: isCorrect
        ? 'Bạn đã lựa chọn chính xác phương án tối ưu dựa trên nguyên lý nền tảng.'
        : 'Bạn đã chọn nhầm sang một phương án bẫy thường gặp do nhầm lẫn giữa định nghĩa hoặc phạm vi áp dụng.',
      correctAnalysis: `Đáp án đúng phản ánh chính xác chuẩn kiến thức: ${options[correctAnswer] || correctAnswer || 'Đáp án theo ngân hàng câu hỏi'}.`,
      distractorBreakdown: options.map((opt, i) => ({
        option: String.fromCharCode(65 + i),
        status: i === Number(correctAnswer) ? 'Chính xác' : 'Phương án nhiễu',
        reason: i === Number(correctAnswer) ? 'Đúng theo nguyên lý chuyên môn' : 'Không thỏa mãn điều kiện câu hỏi'
      })),
      socraticHint: 'Hãy chú ý từ khóa trong câu hỏi và liên hệ trực tiếp với bài giảng để suy luận loại trừ các đáp án gây nhiễu.',
      source: 'local_socratic_fallback'
    };
  }
}

module.exports = GeminiAIService;
