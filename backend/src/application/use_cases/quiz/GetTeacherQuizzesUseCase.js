const AccessPolicy = require('../../../domain/services/AccessPolicy');

const { ACTIONS, ROLES } = AccessPolicy;

class GetTeacherQuizzesUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  /**
   * Teacher: chỉ thấy đề do mình tạo.
   * Admin  : thấy toàn bộ đề thi trong hệ thống (kể cả bản nháp).
   * @param {object} currentUser - { id, role, status }
   */
  async execute(currentUser) {
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_LIST_OWN);

    const quizzes = currentUser.role === ROLES.ADMIN
      ? await this.quizRepository.findAll({ isPublished: null, includeQuestions: false })
      : await this.quizRepository.findByTeacherId(currentUser.id);

    return quizzes.map(q => q.toJSON(true, false));
  }
}

module.exports = GetTeacherQuizzesUseCase;
