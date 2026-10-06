/**
 * Quiz Repository Interface (Port in Clean Architecture)
 */
class IQuizRepository {
  async findAll({ category, difficulty, search, isPublished } = {}) {
    throw new Error('Method not implemented');
  }

  async findByTeacherId(teacherId) {
    throw new Error('Method not implemented');
  }

  async findById(id) {
    throw new Error('Method not implemented');
  }

  async create(quizEntity) {
    throw new Error('Method not implemented');
  }

  async update(id, quizData) {
    throw new Error('Method not implemented');
  }

  async delete(id) {
    throw new Error('Method not implemented');
  }

  async updateStats(quizId, { totalAttempts, averageScore }) {
    throw new Error('Method not implemented');
  }
}

module.exports = IQuizRepository;
