const GetQuizByIdUseCase = require('../../application/use_cases/quiz/GetQuizByIdUseCase');
const UpdateQuizUseCase = require('../../application/use_cases/quiz/UpdateQuizUseCase');
const DeleteQuizUseCase = require('../../application/use_cases/quiz/DeleteQuizUseCase');
const SubmitQuizUseCase = require('../../application/use_cases/result/SubmitQuizUseCase');
const UpdateResultScoreUseCase = require('../../application/use_cases/result/UpdateResultScoreUseCase');
const StartAdaptiveSessionUseCase = require('../../application/use_cases/adaptive/StartAdaptiveSessionUseCase');
const SubmitAdaptiveAnswerUseCase = require('../../application/use_cases/adaptive/SubmitAdaptiveAnswerUseCase');
const AIController = require('../../presentation/controllers/AIController');
const ResultController = require('../../presentation/controllers/ResultController');
const Quiz = require('../../domain/entities/Quiz');
const Question = require('../../domain/entities/Question');
const { ForbiddenError, ConflictError } = require('../../domain/errors/DomainError');
const socketProctoringService = require('../../infrastructure/services/SocketProctoringService');

jest.mock('../../infrastructure/services/AuditService', () => ({
  log: jest.fn().mockResolvedValue({ id: 'audit-test-1' }),
  getLogs: jest.fn().mockResolvedValue({ logs: [], total: 0, page: 1, limit: 50 })
}));

describe('University Academic Integrity & Real-World Exam Business Rules', () => {
  const activeStudent = { id: 'stu-10223001', name: 'Sinh viên A', role: 'student', status: 'active' };
  const ownerTeacher = { id: 'teacher-1', name: 'Giảng viên A', role: 'teacher', status: 'active' };
  const adminUser = { id: 'admin-1', name: 'Quản trị viên', role: 'admin', status: 'active' };

  const buildExamQuiz = (overrides = {}) => new Quiz({
    id: 'exam-001',
    title: 'Thi Giữa Kỳ Công Nghệ Phần Mềm',
    quizType: 'exam',
    createdBy: 'teacher-1',
    isPublished: true,
    timeLimitMinutes: 30,
    questions: [
      { id: 'q1', questionText: 'Câu 1', options: ['A', 'B', 'C', 'D'], correctAnswerIndex: 0 },
      { id: 'q2', questionText: 'Câu 2', options: ['A', 'B', 'C', 'D'], correctAnswerIndex: 2 }
    ],
    ...overrides
  });

  test('1. Single-Attempt Policy: blocks student from re-opening or re-submitting an official exam (including after disqualification)', async () => {
    const exam = buildExamQuiz();
    const mockQuizRepo = {
      findById: jest.fn().mockResolvedValue(exam),
      checkStudentClassroomAccess: jest.fn().mockResolvedValue(true),
      updateStats: jest.fn().mockResolvedValue()
    };
    const mockResultRepo = {
      findStudentAttempt: jest.fn().mockResolvedValue({
        id: 'res-disqualified-001',
        score: 0,
        percentage: 0,
        is_disqualified: true
      }),
      create: jest.fn()
    };

    const getById = new GetQuizByIdUseCase({ quizRepository: mockQuizRepo, resultRepository: mockResultRepo });
    const viewData = await getById.execute('exam-001', activeStudent);
    expect(viewData.alreadySubmitted).toBe(true);
    expect(viewData.isDisqualified).toBe(true);
    expect(viewData.existingResultId).toBe('res-disqualified-001');
    expect(viewData.questions).toEqual([]);

    const submitUseCase = new SubmitQuizUseCase({ quizRepository: mockQuizRepo, resultRepository: mockResultRepo });
    await expect(
      submitUseCase.execute({
        quizId: 'exam-001',
        currentUser: activeStudent,
        answers: [0, 2],
        timeTaken: 45,
        tabSwitchCount: 0
      })
    ).rejects.toThrow(ConflictError);
    expect(mockResultRepo.create).not.toHaveBeenCalled();

    const startAdaptive = new StartAdaptiveSessionUseCase({
      quizRepository: mockQuizRepo,
      adaptiveRepository: {},
      resultRepository: mockResultRepo
    });
    await expect(
      startAdaptive.execute({ quizId: 'exam-001', currentUser: activeStudent })
    ).rejects.toThrow(ConflictError);
  });

  test('2. Classroom Isolation: blocks outsider students from accessing or submitting classroom-assigned official exams', async () => {
    const exam = buildExamQuiz();
    const mockQuizRepo = {
      findById: jest.fn().mockResolvedValue(exam),
      checkStudentClassroomAccess: jest.fn().mockResolvedValue(false)
    };

    const getById = new GetQuizByIdUseCase({ quizRepository: mockQuizRepo });
    await expect(getById.execute('exam-001', activeStudent)).rejects.toThrow(ForbiddenError);

    const submitUseCase = new SubmitQuizUseCase({
      quizRepository: mockQuizRepo,
      resultRepository: { findStudentAttempt: jest.fn().mockResolvedValue(null) }
    });
    await expect(
      submitUseCase.execute({ quizId: 'exam-001', currentUser: activeStudent, answers: [0, 2] })
    ).rejects.toThrow(ForbiddenError);
  });

  test('3. Schedule Closing Enforcement & Server Draft Anti-Tamper tabSwitchCount on SubmitQuizUseCase', async () => {
    const expiredExam = buildExamQuiz({
      endTime: new Date(Date.now() - 10 * 60 * 1000) // Đã đóng đề 10 phút trước (vượt quá 2 phút ân hạn)
    });
    const mockQuizRepo = {
      findById: jest.fn().mockResolvedValue(expiredExam),
      checkStudentClassroomAccess: jest.fn().mockResolvedValue(true),
      updateStats: jest.fn().mockResolvedValue()
    };
    const mockResultRepo = {
      findStudentAttempt: jest.fn().mockResolvedValue(null),
      getDraft: jest.fn().mockResolvedValue({ tab_switch_count: 5, elapsed_seconds: 600 }),
      create: jest.fn(async (e) => ({ ...e, id: 'res-new' })),
      findByQuizId: jest.fn().mockResolvedValue([]),
      deleteDraft: jest.fn().mockResolvedValue()
    };

    const submitUseCase = new SubmitQuizUseCase({
      quizRepository: mockQuizRepo,
      resultRepository: mockResultRepo,
      getCheatThreshold: async () => 3
    });

    // Nộp quá giờ đóng đề -> bị từ chối
    await expect(
      submitUseCase.execute({ quizId: 'exam-001', currentUser: activeStudent, answers: [0, 2] })
    ).rejects.toThrow(ForbiddenError);

    // Đề còn trong hạn mở, nhưng thí sinh cố tình gửi giả mạo tabSwitchCount: 0 để xóa 5 lần vi phạm trong exam_drafts
    const activeExam = buildExamQuiz({ endTime: new Date(Date.now() + 20 * 60 * 1000) });
    mockQuizRepo.findById.mockResolvedValue(activeExam);

    const submitted = await submitUseCase.execute({
      quizId: 'exam-001',
      currentUser: activeStudent,
      answers: [0, 2],
      timeTaken: 12,
      tabSwitchCount: 0 // Client giả mạo = 0!
    });

    expect(submitted.tabSwitchCount).toBe(5);
    expect(submitted.timeTakenSeconds).toBe(600);
    expect(submitted.isDisqualified).toBe(true);
    expect(submitted.score).toBe(0);
    expect(submitted.scale10Score).toBe(0);
  });

  test('4. Strict fill_blank grading prevents substring gaming while accepting normalized answers', async () => {
    const fbQuiz = buildExamQuiz({
      quizType: 'practice',
      questions: [
        {
          id: 'q-fb',
          questionText: 'Mô hình kiến trúc tách Model - View - Controller viết tắt là gì?',
          questionType: 'fill_blank',
          options: [],
          correctAnswers: ['MVC', 'ASP.NET Core MVC']
        }
      ]
    });

    const submitUseCase = new SubmitQuizUseCase({
      quizRepository: { findById: jest.fn().mockResolvedValue(fbQuiz), updateStats: jest.fn() },
      resultRepository: {
        create: jest.fn(async (e) => ({ ...e, id: 'r-fb' })),
        findByQuizId: jest.fn().mockResolvedValue([])
      }
    });

    const spamRes = await submitUseCase.execute({
      quizId: 'exam-001',
      currentUser: activeStudent,
      answers: ['Tôi gõ đại cả câu có chứa chữ mvc và wpf và winforms để lách luật']
    });
    expect(spamRes.score).toBe(0);

    const exactRes = await submitUseCase.execute({
      quizId: 'exam-001',
      currentUser: activeStudent,
      answers: ['  asp.net   core  mvc ']
    });
    expect(exactRes.score).toBe(1);
    expect(exactRes.scale10Score).toBe(10);
  });

  test('5. Adaptive CAT stores exact correctCount in QuizResult.score and masks explanation during official exams', async () => {
    const catQuiz = new Quiz({
      id: 'cat-exam-1',
      title: 'Đề CAT Chính Thức',
      quizType: 'exam',
      isPublished: true,
      isAdaptive: true,
      minQuestions: 2,
      maxQuestions: 2,
      questions: [
        new Question({ id: 'cq1', questionText: 'Câu 1', options: ['A', 'B'], correctAnswerIndex: 0, explanation: 'Bí mật câu 1', difficultyRating: 1200 }),
        new Question({ id: 'cq2', questionText: 'Câu 2', options: ['A', 'B'], correctAnswerIndex: 1, explanation: 'Bí mật câu 2', difficultyRating: 1300 })
      ]
    });

    const sessionStore = [];
    const savedResults = [];
    const mockAdaptiveRepo = {
      createSession: jest.fn(async (s) => { s.id = 'cat-sess-1'; sessionStore.push(s); return s; }),
      findById: jest.fn(async () => sessionStore[0]),
      findActiveSession: jest.fn(async () => null),
      updateSession: jest.fn(async () => sessionStore[0]),
      updateQuestionMetrics: jest.fn(async () => {})
    };
    const mockQuizRepo = { findById: jest.fn(async () => catQuiz), updateStats: jest.fn(async () => {}) };
    const mockResultRepo = {
      create: jest.fn(async (r) => { r.id = 'cat-res-1'; savedResults.push(r); return r; }),
      findByQuizId: jest.fn(async () => savedResults)
    };

    const startUC = new StartAdaptiveSessionUseCase({ quizRepository: mockQuizRepo, adaptiveRepository: mockAdaptiveRepo });
    const submitUC = new SubmitAdaptiveAnswerUseCase({
      quizRepository: mockQuizRepo,
      adaptiveRepository: mockAdaptiveRepo,
      resultRepository: mockResultRepo
    });

    const started = await startUC.execute({ quizId: 'cat-exam-1', currentUser: activeStudent });
    const step1 = await submitUC.execute({
      sessionId: started.session.id,
      questionId: started.currentQuestion.id,
      selectedAnswer: 0,
      currentUser: activeStudent
    });
    expect(step1.explanation).toBe('');
    expect(step1.isCorrect).toBeUndefined();

    const step2 = await submitUC.execute({
      sessionId: started.session.id,
      questionId: step1.nextQuestion.id,
      selectedAnswer: 1,
      currentUser: activeStudent
    });
    expect(step2.completed).toBe(true);
    expect(step2.explanation).toBe('');
    expect(savedResults[0].score).toBe(2);
    expect(savedResults[0].totalQuestions).toBe(2);
  });

  test('6. Transcript Protection: prevents changing question count or deleting official exam with submissions, and enforces allow_teacher_score_edit', async () => {
    const submittedExam = buildExamQuiz({ totalAttempts: 12 });
    const mockQuizRepo = {
      findById: jest.fn().mockResolvedValue(submittedExam),
      update: jest.fn(async (_id, data) => new Quiz({ ...submittedExam, ...data })),
      delete: jest.fn().mockResolvedValue(true)
    };

    const updateQuizUC = new UpdateQuizUseCase({ quizRepository: mockQuizRepo });
    // Thay đổi số lượng câu hỏi từ 2 xuống 1 khi đã có 12 bài nộp -> bị chặn!
    await expect(
      updateQuizUC.execute('exam-001', ownerTeacher, {
        questions: [{ question: 'Chỉ còn 1 câu', options: ['A', 'B'], correctAnswer: 0 }]
      })
    ).rejects.toThrow(ConflictError);

    // Giảng viên xóa vĩnh viễn đề thi đã có 12 bài nộp -> bị chặn!
    const deleteQuizUC = new DeleteQuizUseCase({ quizRepository: mockQuizRepo });
    await expect(deleteQuizUC.execute('exam-001', ownerTeacher)).rejects.toThrow(ConflictError);
    // Quản trị viên (Admin) vẫn có quyền xử lý đặc biệt
    const adminDel = await deleteQuizUC.execute('exam-001', adminUser);
    expect(adminDel.success).toBe(true);

    // Khi Admin tắt cờ allow_teacher_score_edit = false -> Giảng viên bị chặn sửa điểm, Admin vẫn sửa được
    const scoreUC = new UpdateResultScoreUseCase({
      resultRepository: {
        findById: jest.fn().mockResolvedValue({ id: 'r1', quizId: 'exam-001', score: 1, totalQuestions: 2, studentId: 'stu-1' }),
        updateScore: jest.fn(async (_id, d) => d),
        findByQuizId: jest.fn().mockResolvedValue([])
      },
      quizRepository: mockQuizRepo,
      getAllowTeacherScoreEdit: async () => false
    });

    await expect(
      scoreUC.execute({ resultId: 'r1', newScore: 2, reason: 'Phúc khảo cộng điểm', currentUser: ownerTeacher })
    ).rejects.toThrow(ForbiddenError);

    const adminScoreUpdate = await scoreUC.execute({
      resultId: 'r1',
      newScore: 2,
      reason: 'Hội đồng phúc khảo duyệt cộng điểm',
      currentUser: adminUser
    });
    expect(adminScoreUpdate.success).toBe(true);
  });

  test('7. Socratic AI Tutor blocks exam smuggling & ResultController.forceSubmit grades server draft and broadcasts command', async () => {
    const exam = buildExamQuiz();
    const practice = buildExamQuiz({
      id: 'prac-001',
      quizType: 'practice',
      questions: [{ id: 'pq1', questionText: 'Câu ôn tập hợp lệ', options: ['A', 'B'], correctAnswerIndex: 0 }]
    });

    const aiController = new AIController({
      generateQuestionsUseCase: { explainSocratic: jest.fn().mockResolvedValue({ concept: 'OK' }) },
      quizRepository: {
        findById: jest.fn(async (qid) => (qid === 'prac-001' ? practice : exam))
      }
    });

    // Sinh viên gọi Socratic trên đề thi chính thức -> ForbiddenError
    const nextErr1 = jest.fn();
    await aiController.socraticExplain(
      { user: activeStudent, body: { quizId: 'exam-001', question: 'Câu 1' }, headers: {} },
      { json: jest.fn() },
      nextErr1
    );
    expect(nextErr1).toHaveBeenCalledWith(expect.any(ForbiddenError));

    // Sinh viên mượn quizId của đề practice nhưng nhét nội dung câu hỏi đề thi thật vào -> ForbiddenError!
    const nextErr2 = jest.fn();
    await aiController.socraticExplain(
      { user: activeStudent, body: { quizId: 'prac-001', question: 'Câu 1 của đề thi thật' }, headers: {} },
      { json: jest.fn() },
      nextErr2
    );
    expect(nextErr2).toHaveBeenCalledWith(expect.any(ForbiddenError));

    // Kiểm tra ResultController.forceSubmit (Đình chỉ & cưỡng chế thu bài từ màn hình Giám sát)
    const broadcastSpy = jest.spyOn(socketProctoringService, 'broadcastForceSubmitCommand').mockImplementation(() => {});
    const mockInvalidate = { execute: jest.fn().mockResolvedValue({ success: true }) };
    const mockSubmit = { execute: jest.fn().mockResolvedValue({ id: 'forced-res-99', score: 1 }) };
    const mockDeleteDraft = jest.fn().mockResolvedValue();

    const resultController = new ResultController({
      submitQuizUseCase: mockSubmit,
      invalidateResultUseCase: mockInvalidate,
      quizRepository: { findById: jest.fn().mockResolvedValue(exam) },
      resultRepository: {
        getDraft: jest.fn().mockResolvedValue({ answers: [0, 1], elapsed_seconds: 120, tab_switch_count: 3 }),
        findStudentAttempt: jest.fn().mockResolvedValue(null),
        deleteDraft: mockDeleteDraft
      }
    });

    const resJson = jest.fn();
    await resultController.forceSubmit(
      {
        user: ownerTeacher,
        body: { quizId: 'exam-001', studentId: activeStudent.id, disqualify: true, reason: 'Mở tài liệu bị giám thị phát hiện' },
        ip: '127.0.0.1'
      },
      { json: resJson, status: jest.fn().mockReturnThis() },
      jest.fn()
    );

    expect(mockSubmit.execute).toHaveBeenCalledWith(expect.objectContaining({
      quizId: 'exam-001',
      answers: [0, 1],
      timeTaken: 120,
      tabSwitchCount: 3
    }));
    expect(mockInvalidate.execute).toHaveBeenCalledWith(expect.objectContaining({
      resultId: 'forced-res-99'
    }));
    expect(mockDeleteDraft).toHaveBeenCalledWith('exam-001', activeStudent.id);
    expect(broadcastSpy).toHaveBeenCalledWith(expect.objectContaining({
      quizId: 'exam-001',
      studentId: activeStudent.id,
      resultId: 'forced-res-99',
      disqualify: true
    }));
    expect(resJson).toHaveBeenCalledWith(expect.objectContaining({
      success: true,
      resultId: 'forced-res-99'
    }));
    broadcastSpy.mockRestore();
  });
});
