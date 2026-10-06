const AccessPolicy = require('../../domain/services/AccessPolicy');
const { UnauthorizedError, ForbiddenError } = require('../../domain/errors/DomainError');

const { ROLES, ACTIONS } = AccessPolicy;

describe('AccessPolicy — Combined RBAC + ABAC Engine Tests', () => {
  const adminUser = { id: 'admin-1', role: ROLES.ADMIN, status: 'active' };
  const teacherA = { id: 'teacher-a', role: ROLES.TEACHER, status: 'active' };
  const teacherB = { id: 'teacher-b', role: ROLES.TEACHER, status: 'active' };
  const student = { id: 'student-1', role: ROLES.STUDENT, status: 'active' };

  const quizOfTeacherA = {
    id: 'quiz-101',
    title: 'Cơ sở dữ liệu',
    createdBy: 'teacher-a',
    isPublished: true,
    questions: [
      { id: 'q1', questionText: 'SQL là gì?', options: ['A', 'B'], correctAnswerIndex: 0 }
    ]
  };

  const draftQuizOfTeacherA = {
    id: 'quiz-102',
    title: 'Bản nháp Mạng máy tính',
    createdBy: 'teacher-a',
    isPublished: false,
    questions: [
      { id: 'q1', questionText: 'IP là gì?', options: ['A', 'B'], correctAnswerIndex: 0 }
    ]
  };

  const emptyQuizOfTeacherA = {
    id: 'quiz-103',
    title: 'Đề thi rỗng',
    createdBy: 'teacher-a',
    isPublished: true,
    questions: []
  };

  describe('1. Subject Checks (Authentication & Account Status)', () => {
    it('should deny and report AUTHN layer when user is missing or has no id', () => {
      const result = AccessPolicy.evaluate(null, ACTIONS.QUIZ_READ);
      expect(result.allowed).toBe(false);
      expect(result.layer).toBe('AUTHN');
      expect(() => AccessPolicy.authorize(null, ACTIONS.QUIZ_READ)).toThrow(UnauthorizedError);

      const emptyUser = AccessPolicy.evaluate({}, ACTIONS.QUIZ_READ);
      expect(emptyUser.allowed).toBe(false);
      expect(emptyUser.layer).toBe('AUTHN');
    });

    it('should deny and report SUBJECT layer when account is banned or inactive', () => {
      const bannedUser = { id: 'bad-user', role: ROLES.STUDENT, status: 'banned' };
      const result = AccessPolicy.evaluate(bannedUser, ACTIONS.QUIZ_READ, quizOfTeacherA);
      expect(result.allowed).toBe(false);
      expect(result.layer).toBe('SUBJECT');
      expect(() => AccessPolicy.authorize(bannedUser, ACTIONS.QUIZ_READ, quizOfTeacherA)).toThrow(ForbiddenError);
    });
  });

  describe('2. Admin Full Authority (RBAC Wildcard Bypass)', () => {
    it('should allow admin to perform any action regardless of quiz ownership', () => {
      // Admin updating a quiz owned by teacher A
      const updateResult = AccessPolicy.evaluate(adminUser, ACTIONS.QUIZ_UPDATE, quizOfTeacherA);
      expect(updateResult.allowed).toBe(true);
      expect(updateResult.layer).toBe('RBAC_ADMIN');

      // Admin deleting a quiz owned by teacher A
      const deleteResult = AccessPolicy.evaluate(adminUser, ACTIONS.QUIZ_DELETE, quizOfTeacherA);
      expect(deleteResult.allowed).toBe(true);
      expect(deleteResult.layer).toBe('RBAC_ADMIN');

      // Admin viewing answers of any quiz
      const answersResult = AccessPolicy.evaluate(adminUser, ACTIONS.QUIZ_READ_ANSWERS, quizOfTeacherA);
      expect(answersResult.allowed).toBe(true);

      // Admin reading unpublished draft quiz
      const draftResult = AccessPolicy.evaluate(adminUser, ACTIONS.QUIZ_READ, draftQuizOfTeacherA);
      expect(draftResult.allowed).toBe(true);

      // Admin viewing quiz results of any quiz
      const resultsResult = AccessPolicy.evaluate(adminUser, ACTIONS.QUIZ_VIEW_RESULTS, quizOfTeacherA);
      expect(resultsResult.allowed).toBe(true);
    });
  });

  describe('3. Teacher Access Control (RBAC + ABAC Ownership)', () => {
    it('should allow teacher to create quizzes (RBAC)', () => {
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_CREATE)).toBe(true);
    });

    it('should allow teacher to update their own quiz (ABAC: User.ID == Quiz.CreatedBy)', () => {
      const decision = AccessPolicy.evaluate(teacherA, ACTIONS.QUIZ_UPDATE, quizOfTeacherA);
      expect(decision.allowed).toBe(true);
      expect(() => AccessPolicy.authorize(teacherA, ACTIONS.QUIZ_UPDATE, quizOfTeacherA)).not.toThrow();
    });

    it('should DENY teacher from updating another teacher\'s quiz (ABAC: User.ID != Quiz.CreatedBy)', () => {
      const decision = AccessPolicy.evaluate(teacherB, ACTIONS.QUIZ_UPDATE, quizOfTeacherA);
      expect(decision.allowed).toBe(false);
      expect(decision.layer).toBe('ABAC');
      expect(decision.reason).toContain('User.ID == Quiz.CreatedBy');
      expect(() => AccessPolicy.authorize(teacherB, ACTIONS.QUIZ_UPDATE, quizOfTeacherA)).toThrow(ForbiddenError);
    });

    it('should allow teacher to delete their own quiz, but DENY deleting another teacher\'s quiz', () => {
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_DELETE, quizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(teacherB, ACTIONS.QUIZ_DELETE, quizOfTeacherA)).toBe(false);
      expect(() => AccessPolicy.authorize(teacherB, ACTIONS.QUIZ_DELETE, quizOfTeacherA)).toThrow(ForbiddenError);
    });

    it('should allow teacher to view answers of own quiz, but DENY for another teacher\'s quiz', () => {
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_READ_ANSWERS, quizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(teacherB, ACTIONS.QUIZ_READ_ANSWERS, quizOfTeacherA)).toBe(false);
    });

    it('should allow teacher to view results of own quiz, but DENY for another teacher\'s quiz', () => {
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_VIEW_RESULTS, quizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(teacherB, ACTIONS.QUIZ_VIEW_RESULTS, quizOfTeacherA)).toBe(false);
    });

    it('should allow teacher to view their own draft quiz, but DENY another teacher', () => {
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_READ, draftQuizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(teacherB, ACTIONS.QUIZ_READ, draftQuizOfTeacherA)).toBe(false);
    });

    it('should allow teacher to submit answers to published quizzes and own draft quizzes', () => {
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_SUBMIT, quizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(teacherA, ACTIONS.QUIZ_SUBMIT, draftQuizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(teacherA, ACTIONS.RESULT_READ_OWN)).toBe(true);
    });
  });

  describe('4. Student Access Control (RBAC + ABAC)', () => {
    it('should DENY student from creating, updating, or deleting quizzes (RBAC layer)', () => {
      const createDecision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_CREATE);
      expect(createDecision.allowed).toBe(false);
      expect(createDecision.layer).toBe('RBAC');

      const updateDecision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_UPDATE, quizOfTeacherA);
      expect(updateDecision.allowed).toBe(false);
      expect(updateDecision.layer).toBe('RBAC');

      const deleteDecision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_DELETE, quizOfTeacherA);
      expect(deleteDecision.allowed).toBe(false);
      expect(deleteDecision.layer).toBe('RBAC');
    });

    it('should DENY student from viewing correct answers before submitting', () => {
      const decision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_READ_ANSWERS, quizOfTeacherA);
      expect(decision.allowed).toBe(false);
    });

    it('should allow student to read published quizzes, but DENY unpublished draft quizzes', () => {
      expect(AccessPolicy.can(student, ACTIONS.QUIZ_READ, quizOfTeacherA)).toBe(true);
      expect(AccessPolicy.can(student, ACTIONS.QUIZ_READ, draftQuizOfTeacherA)).toBe(false);
      expect(() => AccessPolicy.authorize(student, ACTIONS.QUIZ_READ, draftQuizOfTeacherA)).toThrow(ForbiddenError);
    });

    it('should allow student to submit answers to published quiz with questions', () => {
      const decision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_SUBMIT, quizOfTeacherA);
      expect(decision.allowed).toBe(true);
    });

    it('should DENY student from submitting unpublished draft quiz', () => {
      const decision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_SUBMIT, draftQuizOfTeacherA);
      expect(decision.allowed).toBe(false);
      expect(decision.layer).toBe('ABAC');
      expect(decision.reason).toContain('chưa được phát hành');
      expect(() => AccessPolicy.authorize(student, ACTIONS.QUIZ_SUBMIT, draftQuizOfTeacherA)).toThrow(ForbiddenError);
    });

    it('should DENY student from submitting a quiz with 0 questions', () => {
      const decision = AccessPolicy.evaluate(student, ACTIONS.QUIZ_SUBMIT, emptyQuizOfTeacherA);
      expect(decision.allowed).toBe(false);
      expect(decision.layer).toBe('ABAC');
      expect(decision.reason).toContain('chưa có câu hỏi');
    });

    it('should allow student to view their own results (result:read_own)', () => {
      expect(AccessPolicy.can(student, ACTIONS.RESULT_READ_OWN)).toBe(true);
    });
  });

  describe('5. Object / populated createdBy handling in isOwner helper', () => {
    it('should correctly identify owner when createdBy is a populated user object', () => {
      const quizWithPopulatedAuthor = {
        id: 'quiz-200',
        createdBy: { id: 'teacher-a', name: 'Thầy A' }
      };
      expect(AccessPolicy.isOwner(teacherA, quizWithPopulatedAuthor)).toBe(true);
      expect(AccessPolicy.isOwner(teacherB, quizWithPopulatedAuthor)).toBe(false);
    });

    it('should correctly identify owner when createdBy is a populated user object with _id', () => {
      const quizWithUnderscoreId = {
        id: 'quiz-201',
        createdBy: { _id: 'teacher-a', name: 'Thầy A' }
      };
      expect(AccessPolicy.isOwner(teacherA, quizWithUnderscoreId)).toBe(true);
      expect(AccessPolicy.isOwner(teacherB, quizWithUnderscoreId)).toBe(false);
    });
  });
});
