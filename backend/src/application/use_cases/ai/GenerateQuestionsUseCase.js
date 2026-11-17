const { ValidationError } = require('../../../domain/errors/DomainError');

class GenerateQuestionsUseCase {
  constructor({ aiService }) {
    this.aiService = aiService;
  }

  async execute({ topic, count = 5, difficulty = 'medium', apiKey = null }) {
    if (!topic || typeof topic !== 'string' || !topic.trim()) {
      throw new ValidationError('Topic is required for AI question generation');
    }

    const questionCount = Math.min(Math.max(parseInt(count, 10) || 5, 1), 20);
    const validDifficulties = ['easy', 'medium', 'hard'];
    const chosenDifficulty = validDifficulties.includes(difficulty?.toLowerCase()) ? difficulty.toLowerCase() : 'medium';

    const payload = {
      topic: topic.trim(),
      count: questionCount,
      difficulty: chosenDifficulty
    };
    if (apiKey) payload.apiKey = apiKey;
    const rawQuestions = await this.aiService.generateQuestions(payload);

    if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
      throw new ValidationError('AI generated an empty or invalid question set');
    }

    const validated = rawQuestions.map((q, idx) => {
      if (!q.question || !Array.isArray(q.options) || q.correctAnswer === undefined) {
        throw new ValidationError(`AI question at index ${idx} is missing required fields`);
      }

      const correctAnswerIndex = Number(q.correctAnswer);
      if (isNaN(correctAnswerIndex) || correctAnswerIndex < 0 || correctAnswerIndex >= q.options.length) {
        throw new ValidationError(`AI question at index ${idx} has an invalid correct answer index`);
      }

      return {
        question: String(q.question).trim(),
        options: q.options.map(opt => String(opt).trim()),
        correctAnswer: correctAnswerIndex,
        explanation: q.explanation ? String(q.explanation).trim() : '',
        difficulty: chosenDifficulty,
        timeLimit: 30
      };
    });

    return {
      questions: validated,
      source: rawQuestions.source || 'ai',
      warning: rawQuestions.warning || null,
      message: rawQuestions.warning || `Successfully generated ${validated.length} questions for "${topic}"`
    };
  }

  async executeFromDocument({ documentText, imagePart = null, topic = '', count = 5, difficulty = 'medium', apiKey = null }) {
    if (!imagePart && (!documentText || typeof documentText !== 'string' || !documentText.trim())) {
      throw new ValidationError('Nội dung tài liệu hoặc hình ảnh không được để trống');
    }

    const questionCount = Math.min(Math.max(parseInt(count, 10) || 5, 1), 20);
    const validDifficulties = ['easy', 'medium', 'hard'];
    const chosenDifficulty = validDifficulties.includes(difficulty?.toLowerCase()) ? difficulty.toLowerCase() : 'medium';

    const docPayload = {
      documentText: documentText ? documentText.trim() : '',
      topic: topic ? topic.trim() : '',
      count: questionCount,
      difficulty: chosenDifficulty
    };
    if (imagePart) docPayload.imagePart = imagePart;
    if (apiKey) docPayload.apiKey = apiKey;
    const rawQuestions = await this.aiService.generateQuestionsFromDocument(docPayload);

    if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
      throw new ValidationError('AI generated an empty or invalid question set from document');
    }

    const validated = rawQuestions.map((q, idx) => {
      if (!q.question || !Array.isArray(q.options) || q.correctAnswer === undefined) {
        throw new ValidationError(`AI question at index ${idx} is missing required fields`);
      }

      const correctAnswerIndex = Number(q.correctAnswer);
      if (isNaN(correctAnswerIndex) || correctAnswerIndex < 0 || correctAnswerIndex >= q.options.length) {
        throw new ValidationError(`AI question at index ${idx} has an invalid correct answer index`);
      }

      return {
        question: String(q.question).trim(),
        options: q.options.map(opt => String(opt).trim()),
        correctAnswer: correctAnswerIndex,
        explanation: q.explanation ? String(q.explanation).trim() : '',
        difficulty: chosenDifficulty,
        timeLimit: 30
      };
    });

    return {
      questions: validated,
      source: rawQuestions.source || 'gemini_rag',
      warning: rawQuestions.warning || null,
      message: rawQuestions.warning || `Đã sinh thành công ${validated.length} câu hỏi bám sát tài liệu bài giảng`
    };
  }

  async explainSocratic({ question, chosenAnswer, correctAnswer, options = [], topic = '', difficulty = 'medium', apiKey = null }) {
    if (!question) {
      throw new ValidationError('Nội dung câu hỏi là bắt buộc để gia sư AI giải thích');
    }
    return await this.aiService.explainWithSocraticAI({
      question,
      chosenAnswer,
      correctAnswer,
      options,
      topic,
      difficulty,
      apiKey
    });
  }
}

module.exports = GenerateQuestionsUseCase;
