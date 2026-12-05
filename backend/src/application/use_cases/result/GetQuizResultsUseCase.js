const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class GetQuizResultsUseCase {
  constructor({ quizRepository, resultRepository }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
  }

  /**
   * @param {string} quizId
   * @param {object} currentUser - { id, role, status }
   */
  async execute(quizId, currentUser) {
    const quiz = await this.quizRepository.findById(quizId);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // RBAC (teacher/admin) + ABAC (người tạo đề, giảng viên dạy lớp gán đề, hoặc admin)
    if (currentUser.role === 'teacher' && typeof this.resultRepository.isTeacherAuthorizedForQuiz === 'function') {
      const authorized = await this.resultRepository.isTeacherAuthorizedForQuiz(currentUser.id, quizId);
      if (authorized) {
        AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_VIEW_RESULTS, null);
      } else {
        AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_VIEW_RESULTS, quiz);
      }
    } else {
      AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_VIEW_RESULTS, quiz);
    }

    const results = await this.resultRepository.findByQuizId(quizId);
    return results.map(r => r.toJSON());
  }
}

module.exports = GetQuizResultsUseCase;
