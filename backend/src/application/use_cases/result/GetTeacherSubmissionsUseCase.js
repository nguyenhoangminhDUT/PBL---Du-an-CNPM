const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { ACTIONS, ROLES } = AccessPolicy;

class GetTeacherSubmissionsUseCase {
  constructor({ resultRepository }) {
    this.resultRepository = resultRepository;
  }

  /**
   * @param {object} currentUser - { id, role, status }
   * @param {object} options     - { limit }
   */
  async execute(currentUser, { limit = 100 } = {}) {
    // Only teacher and admin have permission to view submissions
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_VIEW_RESULTS, null);

    const teacherId = currentUser.role === ROLES.ADMIN ? null : currentUser.id;
    const results = await this.resultRepository.findTeacherSubmissions(teacherId, { limit });
    return results.map(r => r.toJSON());
  }
}

module.exports = GetTeacherSubmissionsUseCase;
