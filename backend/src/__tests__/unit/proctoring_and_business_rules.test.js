const SubmitQuizUseCase = require('../../application/use_cases/result/SubmitQuizUseCase');
const GetQuizResultsUseCase = require('../../application/use_cases/result/GetQuizResultsUseCase');
const GetResultByIdUseCase = require('../../application/use_cases/result/GetResultByIdUseCase');
const UpdateResultScoreUseCase = require('../../application/use_cases/result/UpdateResultScoreUseCase');
const CreateQuizUseCase = require('../../application/use_cases/quiz/CreateQuizUseCase');
const ResetPasswordByAdminUseCase = require('../../application/use_cases/user/ResetPasswordByAdminUseCase');
const ResultController = require('../../presentation/controllers/ResultController');
const Quiz = require('../../domain/entities/Quiz');
const QuizResult = require('../../domain/entities/QuizResult');
const socketProctoringService = require('../../infrastructure/services/SocketProctoringService');

jest.mock('../../infrastructure/services/AuditService', () => ({
  log: jest.fn().mockResolvedValue({ id: 'audit-1' }),
  getLogs: jest.fn().mockResolvedValue({ logs: [], total: 0, page: 1, limit: 50 })
}));

describe('Proctoring Monitor & End-to-End Business Rules Regression Tests', () => {
  it('SubmitQuizUseCase auto-disqualifies official exam when tabSwitchCount exceeds cheatThreshold and preserves originalScore', async () => {
    const examQuiz = new Quiz({
      id: 'q-exam-proctor',
      title: 'Đề kiểm tra từ Ngân hàng câu hỏi (5 câu)',
      quizType: 'exam',
      isPublished: true,
      questions: [
        { id: 'q1', questionText: 'Câu 1', options: ['A', 'B'], correctAnswerIndex: 0 },
        { id: 'q2', questionText: 'Câu 2', options: ['A', 'B'], correctAnswerIndex: 1 },
        { id: 'q3', questionText: 'Câu 3', options: ['A', 'B'], correctAnswerIndex: 0 }
      ]
    });

    let persistedEntity = null;
    const mockQuizRepo = {
      findById: jest.fn().mockResolvedValue(examQuiz),
      updateStats: jest.fn().mockResolvedValue()
    };
    const mockResultRepo = {
      create: jest.fn(async (entity) => {
        persistedEntity = entity;
        entity.id = 'res-disq-1';
        return entity;
      }),
      findByQuizId: jest.fn().mockResolvedValue([]),
      deleteDraft: jest.fn().mockResolvedValue()
    };
    const onAutoDisqualify = jest.fn().mockResolvedValue();

    const useCase = new SubmitQuizUseCase({
      quizRepository: mockQuizRepo,
      resultRepository: mockResultRepo,
      getCheatThreshold: async () => 3,
      onAutoDisqualify
    });

    const out = await useCase.execute({
      quizId: 'q-exam-proctor',
      currentUser: { id: 'stu-1', name: 'Sinh viên DUT', role: 'student', status: 'active' },
      answers: [0, 1, 1], // 2/3 correct
      timeTaken: 21,
      tabSwitchCount: 4
    });

    expect(out.isDisqualified).toBe(true);
    expect(out.score).toBe(0);
    expect(out.percentage).toBe(0);
    expect(out.originalScore).toBe(2);
    expect(persistedEntity.isDisqualified).toBe(true);
    expect(persistedEntity.originalScore).toBe(2);
    expect(onAutoDisqualify).toHaveBeenCalledTimes(1);
  });

  it('SubmitQuizUseCase does NOT disqualify practice mode quizzes even when tabSwitchCount > 3', async () => {
    const practiceQuiz = new Quiz({
      id: 'q-practice-1',
      title: 'Đề ôn tập tự do',
      quizType: 'practice',
      isPublished: true,
      questions: [
        { id: 'q1', questionText: 'Câu 1', options: ['A', 'B'], correctAnswerIndex: 0 }
      ]
    });

    const useCase = new SubmitQuizUseCase({
      quizRepository: {
        findById: jest.fn().mockResolvedValue(practiceQuiz),
        updateStats: jest.fn().mockResolvedValue()
      },
      resultRepository: {
        create: jest.fn(async (e) => ({ ...e, id: 'res-prac-1' })),
        findByQuizId: jest.fn().mockResolvedValue([])
      },
      getCheatThreshold: async () => 3
    });

    const out = await useCase.execute({
      quizId: 'q-practice-1',
      currentUser: { id: 'stu-1', role: 'student', status: 'active' },
      answers: [0],
      timeTaken: 10,
      tabSwitchCount: 6
    });

    expect(out.isDisqualified).toBe(false);
    expect(out.score).toBe(1);
    expect(out.percentage).toBe(100);
  });

  it('ResultController.getTeacherSubmissions returns both results and submissions plus liveSessions and recentViolations', async () => {
    const sampleSubmission = new QuizResult({
      id: 'sub-1',
      quizId: 'q-1',
      studentId: 'stu-1',
      score: 0,
      totalQuestions: 5,
      percentage: 0,
      timeTakenSeconds: 21,
      tabSwitchCount: 4,
      isDisqualified: true,
      originalScore: 2,
      quiz: { id: 'q-1', title: 'Đề kiểm tra 5 câu', quizType: 'exam' },
      student: { id: 'stu-1', name: 'Sinh viên DUT', email: '123230197@sv1.dut.udn.vn' }
    }).toJSON();

    const controller = new ResultController({
      getTeacherSubmissionsUseCase: {
        execute: jest.fn().mockResolvedValue([sampleSubmission])
      },
      resultRepository: {
        findActiveExamDrafts: jest.fn().mockResolvedValue([
          { id: 'draft-1', quizId: 'q-1', studentId: 'stu-2', tabSwitchCount: 2, status: 'in_progress' }
        ]),
        findRecentViolations: jest.fn().mockResolvedValue([
          { id: 'v-1', quizId: 'q-1', studentId: 'stu-2', tabSwitchCount: 2, reason: 'tab_hidden' }
        ])
      }
    });

    const req = { query: {}, user: { id: 'admin-1', role: 'admin', status: 'active' } };
    const res = { json: jest.fn() };
    const next = jest.fn();

    await controller.getTeacherSubmissions(req, res, next);

    expect(next).not.toHaveBeenCalled();
    const payload = res.json.mock.calls[0][0];
    expect(payload.success).toBe(true);
    expect(payload.results).toHaveLength(1);
    expect(payload.submissions).toHaveLength(1);
    expect(payload.submissions[0].timeTakenSeconds).toBe(21);
    expect(payload.liveSessions).toHaveLength(1);
    expect(payload.recentViolations.length).toBeGreaterThanOrEqual(1);
  });

  it('keeps 24-hour alert history separate from current exam presence', async () => {
    const findActiveExamDrafts = jest.fn().mockResolvedValue([]);
    const controller = new ResultController({
      getTeacherSubmissionsUseCase: { execute: jest.fn().mockResolvedValue([]) },
      resultRepository: {
        findActiveExamDrafts,
        findRecentViolations: jest.fn().mockResolvedValue([])
      }
    });
    const alert = { quizId: 'exam', studentId: 'student', tabSwitchCount: 1 };
    const spy = jest.spyOn(socketProctoringService, 'getRecentAlerts').mockReturnValue([
      { ...alert, timestamp: new Date(Date.now() - 60000).toISOString() },
      { ...alert, tabSwitchCount: 2, timestamp: new Date(Date.now() - 25 * 3600000).toISOString() }
    ]);
    try {
      const res = { json: jest.fn() };
      await controller.getTeacherSubmissions({ query: {}, user: { role: 'admin' } }, res, jest.fn());
      expect(findActiveExamDrafts).toHaveBeenCalledWith(null);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        liveSessions: [],
        recentViolations: [expect.objectContaining(alert)]
      }));
    } finally {
      spy.mockRestore();
    }
  });

  it('reports a failed presence query instead of presenting an empty room', async () => {
    const failure = new Error('unavailable');
    const findActiveExamDrafts = jest.fn().mockRejectedValue(failure);
    const controller = new ResultController({
      getTeacherSubmissionsUseCase: { execute: jest.fn().mockResolvedValue([]) },
      resultRepository: { findActiveExamDrafts }
    });
    const res = { json: jest.fn() };
    const next = jest.fn();
    await controller.getTeacherSubmissions({ query: {}, user: { id: 't1', role: 'teacher' } }, res, next);
    expect(findActiveExamDrafts).toHaveBeenCalledWith('t1');
    expect(next).toHaveBeenCalledWith(failure);
    expect(res.json).not.toHaveBeenCalled();
  });

  it.each([
    ['expired or submitted', false, null],
    ['expired or submitted', true, null],
    ['incomplete', true, { answers: [] }]
  ])('rejects force-submit for an %s draft (disqualify=%s)', async (_, disqualify, draft) => {
    const execute = jest.fn();
    const deleteDraft = jest.fn();
    const getActiveExamDraft = jest.fn().mockResolvedValue(draft);
    const controller = new ResultController({
      quizRepository: { findById: jest.fn().mockResolvedValue({ createdBy: 't1', questions: [{}] }) },
      resultRepository: { getActiveExamDraft, deleteDraft },
      submitQuizUseCase: { execute },
      invalidateResultUseCase: { execute }
    });
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();
    await controller.forceSubmit({
      user: { role: 'teacher', id: 't1' },
      body: { quizId: 'exam', studentId: 'student', disqualify }
    }, res, next);
    expect(next).not.toHaveBeenCalled();
    expect(getActiveExamDraft).toHaveBeenCalledWith('exam', 'student');
    expect(res.status).toHaveBeenCalledWith(409);
    expect(execute).not.toHaveBeenCalled();
    expect(deleteDraft).not.toHaveBeenCalled();
  });

  it('ResultController.reportViolation persists draft tabSwitchCount and broadcasts deduplicated alert', async () => {
    const saveDraft = jest.fn().mockResolvedValue({ id: 'd-1' });
    const controller = new ResultController({
      resultRepository: {
        getDraft: jest.fn().mockResolvedValue(null),
        saveDraft
      },
      quizRepository: {
        findById: jest.fn().mockResolvedValue({ id: 'q-live', title: 'Đề Thi QLDA' })
      }
    });

    const req = {
      body: { quizId: 'q-live', tabSwitchCount: 2, reason: 'tab_hidden', currentIdx: 3, elapsedSeconds: 45 },
      user: { id: 'stu-live', name: 'Nguyễn Văn A', email: 'a@sv1.dut.udn.vn', role: 'student' },
      ip: '127.0.0.1'
    };
    const res = { json: jest.fn(), status: jest.fn().mockReturnThis() };
    const next = jest.fn();

    await controller.reportViolation(req, res, next);

    expect(saveDraft).toHaveBeenCalledWith(expect.objectContaining({
      quizId: 'q-live',
      studentId: 'stu-live',
      tabSwitchCount: 2
    }));
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      success: true,
      violation: expect.objectContaining({
        quizId: 'q-live',
        quizTitle: 'Đề Thi QLDA',
        tabSwitchCount: 2
      })
    }));
    expect(socketProctoringService.getRecentAlerts(5)[0]).toMatchObject({
      quizId: 'q-live',
      studentId: 'stu-live',
      tabSwitchCount: 2
    });
  });

  it('ResultController.updateScore accepts newScore from modal and UpdateResultScoreUseCase rounds integer scores', async () => {
    const mockResultRepo = {
      findById: jest.fn().mockResolvedValue({ id: 'r-1', quizId: 'q-1', score: 2, totalQuestions: 5, studentId: 'stu-1' }),
      updateScore: jest.fn().mockImplementation(async (_id, data) => ({ id: 'r-1', ...data })),
      findByQuizId: jest.fn().mockResolvedValue([{ percentage: 80 }])
    };
    const mockQuizRepo = {
      findById: jest.fn().mockResolvedValue({ id: 'q-1', createdBy: 'teacher-1' }),
      updateStats: jest.fn().mockResolvedValue()
    };
    const updateResultScoreUseCase = new UpdateResultScoreUseCase({
      resultRepository: mockResultRepo,
      quizRepository: mockQuizRepo
    });

    const controller = new ResultController({ updateResultScoreUseCase });
    const req = {
      params: { id: 'r-1' },
      body: { newScore: 3.8, reason: 'Phúc khảo bổ sung đáp án câu 4' },
      user: { id: 'teacher-1', role: 'teacher', status: 'active' }
    };
    const res = { json: jest.fn() };
    const next = jest.fn();

    await controller.updateScore(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(mockResultRepo.updateScore).toHaveBeenCalledWith('r-1', expect.objectContaining({
      score: 4,
      percentage: 80
    }));
  });

  it('GetQuizResultsUseCase & GetResultByIdUseCase allow classroom teacher to view results of assigned shared quiz', async () => {
    const sharedQuiz = new Quiz({
      id: 'q-shared',
      title: 'Ngân hàng câu hỏi chung',
      createdBy: 'admin-creator'
    });
    const resultItem = new QuizResult({
      id: 'res-shared-1',
      quizId: 'q-shared',
      studentId: 'stu-class-1',
      score: 4,
      totalQuestions: 5,
      percentage: 80
    });

    const mockQuizRepo = { findById: jest.fn().mockResolvedValue(sharedQuiz) };
    const mockResultRepo = {
      isTeacherAuthorizedForQuiz: jest.fn().mockResolvedValue(true),
      findByQuizId: jest.fn().mockResolvedValue([resultItem]),
      findById: jest.fn().mockResolvedValue(resultItem)
    };

    const classTeacher = { id: 'teacher-class-owner', role: 'teacher', status: 'active' };
    const quizResultsUC = new GetQuizResultsUseCase({ quizRepository: mockQuizRepo, resultRepository: mockResultRepo });
    const byIdUC = new GetResultByIdUseCase({ quizRepository: mockQuizRepo, resultRepository: mockResultRepo });

    const list = await quizResultsUC.execute('q-shared', classTeacher);
    expect(list).toHaveLength(1);

    const detail = await byIdUC.execute('res-shared-1', classTeacher);
    expect(detail.id).toBe('res-shared-1');
  });

  it('CreateQuizUseCase preserves isAdaptive, minQuestions, maxQuestions, subjectId, and topicId', async () => {
    const createQuizUC = new CreateQuizUseCase({
      quizRepository: {
        create: jest.fn(async (entity) => {
          entity.id = 'cat-quiz-1';
          return entity;
        })
      }
    });

    const created = await createQuizUC.execute({
      title: 'Đề CAT Kiến trúc phần mềm',
      subjectId: 'sub-1',
      topicId: 'top-1',
      isAdaptive: true,
      minQuestions: 6,
      maxQuestions: 12,
      createdBy: 'teacher-1',
      questions: [{ question: 'Câu 1?', options: ['A', 'B'], correctAnswer: 0 }]
    });

    expect(created.isAdaptive).toBe(true);
    expect(created.minQuestions).toBe(6);
    expect(created.maxQuestions).toBe(12);
  });

  it('ResetPasswordByAdminUseCase does NOT force mustChangePassword on demo student without studentId', async () => {
    const demoStudent = { id: 'demo-stu', name: 'Sinh Viên Mẫu', email: 'student@pbl.edu.vn', role: 'student', studentId: null, username: null };
    const mockUserRepo = {
      findById: jest.fn().mockResolvedValue(demoStudent),
      update: jest.fn().mockResolvedValue(demoStudent)
    };
    const uc = new ResetPasswordByAdminUseCase({
      userRepository: mockUserRepo,
      passwordHasher: { hash: jest.fn().mockResolvedValue('hashed_123456') }
    });

    await uc.execute({
      userId: 'demo-stu',
      newPassword: '123456',
      currentUser: { id: 'admin-1', role: 'admin', status: 'active' }
    });

    expect(mockUserRepo.update).toHaveBeenCalledWith('demo-stu', { passwordHash: 'hashed_123456' });
  });
});
