/**
 * Interface Repository cho Adaptive Testing Session
 */
class IAdaptiveRepository {
  async createSession(sessionEntity) {
    throw new Error('createSession must be implemented');
  }

  async findById(sessionId) {
    throw new Error('findById must be implemented');
  }

  async findActiveSession(quizId, studentId) {
    throw new Error('findActiveSession must be implemented');
  }

  async updateSession(sessionId, updates) {
    throw new Error('updateSession must be implemented');
  }

  async updateQuestionMetrics(questionId, { newDifficulty, isCorrect }) {
    throw new Error('updateQuestionMetrics must be implemented');
  }
}

module.exports = IAdaptiveRepository;
