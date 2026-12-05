const { NotFoundError, ForbiddenError, ValidationError } = require('../../../domain/errors/DomainError');
const AccessPolicy = require('../../../domain/services/AccessPolicy');

class GetResultByIdUseCase {
  constructor({ resultRepository, quizRepository }) {
    this.resultRepository = resultRepository;
    this.quizRepository = quizRepository;
  }

  /**
   * @param {string} id - Result ID
   * @param {object} currentUser - { id, role, status }
   */
  async execute(id, currentUser) {
    if (!id) {
      throw new ValidationError('Result ID is required');
    }

    const result = await this.resultRepository.findById(id);
    if (!result) {
      throw new NotFoundError('Không tìm thấy kết quả bài thi');
    }

    // RBAC & ABAC:
    // 1. Admin được xem tất cả
    if (currentUser.role === 'admin') {
      return result.toJSON();
    }

    // 2. Sinh viên chỉ được xem kết quả của chính mình
    if (String(result.studentId) === String(currentUser.id)) {
      const data = result.toJSON();
      let quizType = result.quiz?.quizType;
      if (!quizType && this.quizRepository) {
        const quiz = await this.quizRepository.findById(result.quizId);
        if (quiz) quizType = quiz.quizType;
      }

      // CHÍNH SÁCH BẢO MẬT: Nếu là đề thi chính thức (exam), khóa đáp án chi tiết đối với sinh viên để chống tuồn đề
      if (quizType === 'exam') {
        data.isAnswerProtected = true;
        data.review = [];
        data.answers = [];
      }
      return data;
    }

    // 3. Giảng viên được xem nếu là người tạo đề thi đó hoặc đề thi được gán trong lớp mình phụ trách
    if (currentUser.role === 'teacher') {
      let isQuizOwner = false;
      if (this.quizRepository) {
        const quiz = await this.quizRepository.findById(result.quizId);
        if (quiz && String(quiz.createdBy) === String(currentUser.id)) {
          isQuizOwner = true;
        }
      }
      if (!isQuizOwner && typeof this.resultRepository.isTeacherAuthorizedForQuiz === 'function') {
        isQuizOwner = await this.resultRepository.isTeacherAuthorizedForQuiz(currentUser.id, result.quizId);
      }

      if (isQuizOwner) {
        return result.toJSON();
      }
    }

    throw new ForbiddenError('Bạn không có quyền truy cập kết quả bài thi này');
  }
}

module.exports = GetResultByIdUseCase;
