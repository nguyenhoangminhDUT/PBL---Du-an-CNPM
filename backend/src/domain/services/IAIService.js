/**
 * AI Service Interface (Port for Gemini / OpenAI / DeepSeek LLM providers)
 */
class IAIService {
  async generateQuestions({ topic, count, difficulty }) {
    throw new Error('Method not implemented');
  }

  async generateQuestionsFromDocument({ documentText, count, difficulty, topic }) {
    throw new Error('Method not implemented');
  }
}

module.exports = IAIService;
