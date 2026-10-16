const StartAdaptiveSessionUseCase = require('../../application/use_cases/adaptive/StartAdaptiveSessionUseCase');
const SubmitAdaptiveAnswerUseCase = require('../../application/use_cases/adaptive/SubmitAdaptiveAnswerUseCase');
const GetAdaptiveSessionUseCase = require('../../application/use_cases/adaptive/GetAdaptiveSessionUseCase');
const AdaptiveSession = require('../../domain/entities/AdaptiveSession');
const Quiz = require('../../domain/entities/Quiz');
const Question = require('../../domain/entities/Question');

describe('Adaptive Testing Use Cases Unit Tests', () => {
  let mockQuizRepository;
  let mockAdaptiveRepository;
  let mockResultRepository;
  let inMemorySessions;
  let inMemoryResults;
  let testQuiz;
  let currentUser;

  beforeEach(() => {
    inMemorySessions = [];
    inMemoryResults = [];

    currentUser = { id: 'student-uuid-1', role: 'student', status: 'active' };

    const questions = [
      new Question({ id: 'q1', quizId: 'quiz-1', questionText: 'Dễ 1', difficulty: 'easy', difficultyRating: 900, options: ['A', 'B'], correctAnswerIndex: 0 }),
      new Question({ id: 'q2', quizId: 'quiz-1', questionText: 'Vừa 1', difficulty: 'medium', difficultyRating: 1200, options: ['A', 'B'], correctAnswerIndex: 1 }),
      new Question({ id: 'q3', quizId: 'quiz-1', questionText: 'Khó 1', difficulty: 'hard', difficultyRating: 1600, options: ['A', 'B'], correctAnswerIndex: 0 }),
      new Question({ id: 'q4', quizId: 'quiz-1', questionText: 'Dễ 2', difficulty: 'easy', difficultyRating: 950, options: ['A', 'B'], correctAnswerIndex: 1 }),
      new Question({ id: 'q5', quizId: 'quiz-1', questionText: 'Vừa 2', difficulty: 'medium', difficultyRating: 1250, options: ['A', 'B'], correctAnswerIndex: 0 }),
      new Question({ id: 'q6', quizId: 'quiz-1', questionText: 'Khó 2', difficulty: 'hard', difficultyRating: 1650, options: ['A', 'B'], correctAnswerIndex: 1 })
    ];

    testQuiz = new Quiz({
      id: 'quiz-1',
      title: 'Đề thi Thích ứng Toán học',
      category: 'Toán',
      difficulty: 'medium',
      createdBy: 'teacher-uuid-1',
      isPublished: true,
      isAdaptive: true,
      minQuestions: 4,
      maxQuestions: 4,
      questions
    });

    mockQuizRepository = {
      findById: jest.fn(async (id) => (id === 'quiz-1' ? testQuiz : null)),
      updateStats: jest.fn(async () => {})
    };

    mockAdaptiveRepository = {
      createSession: jest.fn(async (sess) => {
        sess.id = sess.id || 'sess-uuid-1';
        inMemorySessions.push(sess);
        return sess;
      }),
      findById: jest.fn(async (id) => inMemorySessions.find(s => s.id === id) || null),
      findActiveSession: jest.fn(async (quizId, studentId) => {
        return inMemorySessions.find(s => s.quizId === quizId && s.studentId === studentId && s.status === 'in_progress') || null;
      }),
      updateSession: jest.fn(async (id, updates) => {
        const s = inMemorySessions.find(x => x.id === id);
        if (s) {
          if (updates.currentTheta !== undefined) s.currentTheta = updates.currentTheta;
          if (updates.currentStep !== undefined) s.currentStep = updates.currentStep;
          if (updates.status !== undefined) s.status = updates.status;
          if (updates.history !== undefined) s.history = updates.history;
          if (updates.completedAt !== undefined) s.completedAt = updates.completedAt;
        }
        return s;
      }),
      updateQuestionMetrics: jest.fn(async () => {})
    };

    mockResultRepository = {
      create: jest.fn(async (res) => {
        res.id = 'result-uuid-1';
        inMemoryResults.push(res);
        return res;
      }),
      findByQuizId: jest.fn(async () => inMemoryResults)
    };
  });

  test('StartAdaptiveSessionUseCase creates new session and serves first question without leaking answer', async () => {
    const startUseCase = new StartAdaptiveSessionUseCase({
      quizRepository: mockQuizRepository,
      adaptiveRepository: mockAdaptiveRepository
    });

    const res = await startUseCase.execute({ quizId: 'quiz-1', currentUser });
    expect(res.session).toBeDefined();
    expect(res.session.currentTheta).toBe(1200);
    expect(res.currentQuestion).toBeDefined();
    expect(res.currentQuestion.correctAnswer).toBeUndefined(); // Không để lộ đáp án đúng
    expect(res.currentQuestion.correctAnswerIndex).toBeUndefined();
  });

  test('SubmitAdaptiveAnswerUseCase updates theta and either serves next question or completes test', async () => {
    const startUseCase = new StartAdaptiveSessionUseCase({
      quizRepository: mockQuizRepository,
      adaptiveRepository: mockAdaptiveRepository
    });
    const submitUseCase = new SubmitAdaptiveAnswerUseCase({
      quizRepository: mockQuizRepository,
      adaptiveRepository: mockAdaptiveRepository,
      resultRepository: mockResultRepository
    });

    const startRes = await startUseCase.execute({ quizId: 'quiz-1', currentUser });
    const sessionId = startRes.session.id;
    const firstQ = startRes.currentQuestion;

    // Step 1: Submit Answer
    const step1Res = await submitUseCase.execute({
      sessionId,
      questionId: firstQ.id,
      selectedAnswer: 1, // Trả lời
      timeTaken: 12,
      currentUser
    });

    expect(step1Res.completed).toBe(false);
    expect(step1Res.stepResult).toBeDefined();
    expect(step1Res.nextQuestion).toBeDefined();
    expect(step1Res.currentTheta).toBeDefined();

    // Step 2: Answer 2
    const step2Q = step1Res.nextQuestion;
    const step2Res = await submitUseCase.execute({
      sessionId,
      questionId: step2Q.id,
      selectedAnswer: 0,
      timeTaken: 10,
      currentUser
    });

    // Step 3: Answer 3
    const step3Q = step2Res.nextQuestion;
    const step3Res = await submitUseCase.execute({
      sessionId,
      questionId: step3Q.id,
      selectedAnswer: 0,
      timeTaken: 15,
      currentUser
    });

    // Step 4: Answer 4 (reaches maxQuestions = 4)
    const step4Q = step3Res.nextQuestion;
    const step4Res = await submitUseCase.execute({
      sessionId,
      questionId: step4Q.id,
      selectedAnswer: 1,
      timeTaken: 8,
      currentUser
    });

    expect(step4Res.completed).toBe(true);
    expect(step4Res.resultId).toBe('result-uuid-1');
    expect(step4Res.summary).toBeDefined();
    expect(step4Res.summary.totalAnswered).toBe(4);
    expect(step4Res.summary.scale10Score).toBeGreaterThanOrEqual(0);
    expect(inMemoryResults.length).toBe(1);
  });

  test('GetAdaptiveSessionUseCase returns existing state and current question for browser recovery', async () => {
    const startUseCase = new StartAdaptiveSessionUseCase({
      quizRepository: mockQuizRepository,
      adaptiveRepository: mockAdaptiveRepository
    });
    const getUseCase = new GetAdaptiveSessionUseCase({
      adaptiveRepository: mockAdaptiveRepository,
      quizRepository: mockQuizRepository
    });

    const startRes = await startUseCase.execute({ quizId: 'quiz-1', currentUser });
    const getRes = await getUseCase.execute({ sessionId: startRes.session.id, currentUser });

    expect(getRes.session.id).toBe(startRes.session.id);
    expect(getRes.currentQuestion).toBeDefined();
    expect(getRes.currentQuestion.correctAnswer).toBeUndefined();
  });

  test('Early convergence stopping terminates test early before reaching maxQuestions', async () => {
    testQuiz.minQuestions = 2;
    testQuiz.maxQuestions = 10;

    const startUseCase = new StartAdaptiveSessionUseCase({
      quizRepository: mockQuizRepository,
      adaptiveRepository: mockAdaptiveRepository
    });
    const submitUseCase = new SubmitAdaptiveAnswerUseCase({
      quizRepository: mockQuizRepository,
      adaptiveRepository: mockAdaptiveRepository,
      resultRepository: mockResultRepository
    });

    const startRes = await startUseCase.execute({ quizId: 'quiz-1', currentUser });
    const sessionId = startRes.session.id;

    // Step 1
    const s1 = await submitUseCase.execute({
      sessionId,
      questionId: startRes.currentQuestion.id,
      selectedAnswer: 1,
      timeTaken: 10,
      currentUser
    });
    expect(s1.completed).toBe(false);

    // Step 2: Answering causes theta variance <= 25 => Early convergence stops test at 2 questions!
    const s2 = await submitUseCase.execute({
      sessionId,
      questionId: s1.nextQuestion.id,
      selectedAnswer: 0,
      timeTaken: 10,
      currentUser
    });

    expect(s2.completed).toBe(true);
    expect(s2.summary.totalAnswered).toBe(2);
  });
});
