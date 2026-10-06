const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class GetQuizByIdUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  /**
   * @param {string} id          - ID đề thi
   * @param {object} currentUser - { id, role, status }
   */
  async execute(id, currentUser) {
    const quiz = await this.quizRepository.findById(id);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // ABAC: đề chưa phát hành chỉ người tạo / admin xem được
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_READ, quiz);

    // ABAC: chỉ người tạo / admin mới thấy đáp án đúng (chống gian lận qua DevTools)
    const includeAnswers = AccessPolicy.can(currentUser, ACTIONS.QUIZ_READ_ANSWERS, quiz);

    return quiz.toJSON(includeAnswers);
  }
}

module.exports = GetQuizByIdUseCase;
