const { GoogleGenerativeAI } = require('@google/generative-ai');
const env = require('../config/env');

class LLMJudgeService {
  constructor(apiKey = env.gemini.apiKey) {
    this.apiKey = apiKey;
    if (this.apiKey) {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  /**
   * Tự động chấm thi tự luận & giải thích lỗi (LLM-as-a-Judge)
   * Tiêu chí chấm điểm (Rubric):
   * 1. Độ chính xác khái niệm (40%)
   * 2. Ví dụ minh họa / Khả năng áp dụng (30%)
   * 3. Cấu trúc lập luận & logic (30%)
   */
  async evaluateShortAnswer({ questionText, sampleAnswer = '', rubric = '', studentAnswer = '' }) {
    const trimmedAnswer = (studentAnswer || '').trim();
    if (!trimmedAnswer) {
      return {
        scoreFraction: 0,
        isCorrect: false,
        feedback: 'Thí sinh không nhập nội dung câu trả lời.',
        rubricScores: { concepts: 0, examples: 0, logic: 0 }
      };
    }

    if (!this.apiKey) {
      return this._heuristicOfflineEvaluation({ questionText, sampleAnswer, studentAnswer: trimmedAnswer });
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
      const prompt = `Bạn là một Giám khảo học thuật công tâm (LLM-as-a-Judge). Hãy đánh giá câu trả lời tự luận của sinh viên sau:

[CÂU HỎI]:
${questionText}

[ĐÁP ÁN THAM CHIẾU / GỢI Ý]:
${sampleAnswer || 'Nắm vững bản chất khái niệm và trình bày mạch lạc'}

[THANG ĐIỂM (RUBRIC)]:
- Tiêu chí 1: Độ chính xác khái niệm (Tối đa 40 điểm)
- Tiêu chí 2: Ví dụ minh họa & Khả năng vận dụng (Tối đa 30 điểm)
- Tiêu chí 3: Cấu trúc lập luận, logic rõ ràng (Tối đa 30 điểm)

[BÀI LÀM CỦA SINH VIÊN]:
${trimmedAnswer}

YÊU CẦU:
Trả về DUY NHẤT một đối tượng JSON hợp lệ (không kèm markdown \`\`\`json) theo đúng cấu trúc:
{
  "totalScore": 85,
  "isCorrect": true,
  "feedback": "Nhận xét phân tích cụ thể: sinh viên đúng ở điểm nào, còn thiếu sót chỗ nào và cách hoàn thiện",
  "rubricScores": {
    "concepts": 35,
    "examples": 25,
    "logic": 25
  }
}

Lưu ý: totalScore từ 0 đến 100. isCorrect là true nếu totalScore >= 50.`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleaned = text.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleaned);

      const totalScore = Number(parsed.totalScore) || 0;
      return {
        scoreFraction: Math.min(Math.max(totalScore / 100, 0), 1),
        isCorrect: parsed.isCorrect ?? (totalScore >= 50),
        feedback: parsed.feedback || 'Bài làm đã được chấm điểm tự động bởi AI.',
        rubricScores: parsed.rubricScores || { concepts: 0, examples: 0, logic: 0 }
      };
    } catch (err) {
      console.warn('Gemini LLM-as-a-Judge API Warning, using heuristic evaluation:', err.message);
      return this._heuristicOfflineEvaluation({ questionText, sampleAnswer, studentAnswer: trimmedAnswer });
    }
  }

  /**
   * Bộ chấm điểm heuristic dự phòng ngoại tuyến
   */
  _heuristicOfflineEvaluation({ questionText, sampleAnswer, studentAnswer }) {
    const sWords = studentAnswer.toLowerCase().split(/\s+/).filter(Boolean);
    const refWords = (sampleAnswer || questionText).toLowerCase().split(/\s+/).filter(w => w.length > 3);

    // Tính tỷ lệ trùng khớp từ khóa chuyên môn
    let matchCount = 0;
    for (const ref of refWords) {
      if (sWords.some(w => w.includes(ref) || ref.includes(w))) {
        matchCount++;
      }
    }

    const keywordRatio = refWords.length > 0 ? Math.min(matchCount / (refWords.length * 0.4), 1) : 0.5;
    const lengthScore = Math.min(sWords.length / 25, 1); // Đạt độ dài tối thiểu 25 từ
    const combinedScore = Math.round((keywordRatio * 0.6 + lengthScore * 0.4) * 100);

    return {
      scoreFraction: combinedScore / 100,
      isCorrect: combinedScore >= 50,
      feedback: combinedScore >= 50
        ? `Bài làm trình bày tương đối đầy đủ (${sWords.length} từ). Nắm được các khái niệm cốt lõi.`
        : `Bài làm còn sơ sài (${sWords.length} từ). Cần bổ sung thêm ví dụ thực tế và giải thích chi tiết hơn.`,
      rubricScores: {
        concepts: Math.round(keywordRatio * 40),
        examples: Math.round(lengthScore * 30),
        logic: Math.round(lengthScore * 30)
      }
    };
  }
}

const llmJudgeService = new LLMJudgeService();
module.exports = llmJudgeService;
