/**
 * Result / Attempt Repository Interface
 */
class IResultRepository {
  async create(resultEntity) {
    throw new Error('Method not implemented');
  }

  async findByStudentId(studentId) {
    throw new Error('Method not implemented');
  }

  async findByQuizId(quizId) {
    throw new Error('Method not implemented');
  }

  async findById(id) {
    throw new Error('Method not implemented');
  }

  async findTeacherSubmissions(teacherId, options = {}) {
    throw new Error('Method not implemented');
  }
}

module.exports = IResultRepository;
