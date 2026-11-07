const RegisterUserUseCase = require('../../application/use_cases/auth/RegisterUserUseCase');
const ChangePasswordUseCase = require('../../application/use_cases/auth/ChangePasswordUseCase');
const GetUsersUseCase = require('../../application/use_cases/user/GetUsersUseCase');
const UpdateUserStatusUseCase = require('../../application/use_cases/user/UpdateUserStatusUseCase');
const UpdateUserRoleUseCase = require('../../application/use_cases/user/UpdateUserRoleUseCase');
const CreateQuizUseCase = require('../../application/use_cases/quiz/CreateQuizUseCase');
const UpdateQuizUseCase = require('../../application/use_cases/quiz/UpdateQuizUseCase');
const DeleteQuizUseCase = require('../../application/use_cases/quiz/DeleteQuizUseCase');
const GetQuizByIdUseCase = require('../../application/use_cases/quiz/GetQuizByIdUseCase');
const GetTeacherQuizzesUseCase = require('../../application/use_cases/quiz/GetTeacherQuizzesUseCase');
const SubmitQuizUseCase = require('../../application/use_cases/result/SubmitQuizUseCase');
const GetResultByIdUseCase = require('../../application/use_cases/result/GetResultByIdUseCase');
const GetTeacherSubmissionsUseCase = require('../../application/use_cases/result/GetTeacherSubmissionsUseCase');
const GenerateQuestionsUseCase = require('../../application/use_cases/ai/GenerateQuestionsUseCase');
const User = require('../../domain/entities/User');
const Quiz = require('../../domain/entities/Quiz');
const QuizResult = require('../../domain/entities/QuizResult');
const { ConflictError, ValidationError, ForbiddenError, NotFoundError, UnauthorizedError } = require('../../domain/errors/DomainError');

describe('Clean Architecture Unit Tests (Pure Domain & Use Cases without DB)', () => {
  let mockUserRepository;
  let mockQuizRepository;
  let mockResultRepository;
  let mockPasswordHasher;
  let mockTokenService;
  let inMemoryQuizzes;
  let inMemoryUsers;

  beforeEach(() => {
    inMemoryUsers = [];
    mockUserRepository = {
      findByEmail: jest.fn(async (email) => inMemoryUsers.find(u => u.email === email) || null),
      findById: jest.fn(async (id) => inMemoryUsers.find(u => u.id === id) || null),
      create: jest.fn(async (userEntity) => {
        userEntity.id = userEntity.id || 'user-uuid-123';
        inMemoryUsers.push(userEntity);
        return userEntity;
      }),
      update: jest.fn(async (id, updates) => {
        const u = inMemoryUsers.find(x => x.id === id);
        if (u) {
          if (updates.passwordHash !== undefined) u.passwordHash = updates.passwordHash;
          if (updates.status !== undefined) u.status = updates.status;
          if (updates.role !== undefined) u.role = updates.role;
          if (updates.name !== undefined) u.name = updates.name;
        }
        return u;
      }),
      findAll: jest.fn(async () => [...inMemoryUsers]),
      countAll: jest.fn(async () => inMemoryUsers.length)
    };

    mockPasswordHasher = {
      hash: jest.fn(async (plain) => `hashed_${plain}`),
      compare: jest.fn(async (plain, hash) => `hashed_${plain}` === hash)
    };

    mockTokenService = {
      generateToken: jest.fn(() => 'mocked.jwt.token')
    };

    inMemoryQuizzes = [];
    mockQuizRepository = {
      create: jest.fn(async (quizEntity) => {
        quizEntity.id = 'quiz-uuid-456';
        inMemoryQuizzes.push(quizEntity);
        return quizEntity;
      }),
      findById: jest.fn(async (id) => inMemoryQuizzes.find(q => q.id === id) || null),
      findByTeacherId: jest.fn(async (teacherId) => inMemoryQuizzes.filter(q => q.createdBy === teacherId)),
      findAll: jest.fn(async () => [...inMemoryQuizzes]),
      update: jest.fn(async (id, updateData) => {
        const item = inMemoryQuizzes.find(q => q.id === id);
        if (item) {
          Object.assign(item, updateData, { updatedAt: new Date() });
          return item;
        }
        return null;
      }),
      delete: jest.fn(async (id) => {
        const idx = inMemoryQuizzes.findIndex(q => q.id === id);
        if (idx !== -1) inMemoryQuizzes.splice(idx, 1);
        return true;
      }),
      updateStats: jest.fn(async () => {})
    };

    mockResultRepository = {
      create: jest.fn(async (resultEntity) => {
        resultEntity.id = 'result-uuid-789';
        return resultEntity;
      }),
      findByQuizId: jest.fn(async () => [])
    };
  });

  describe('RegisterUserUseCase', () => {
    it('should register a new user successfully and return token with safe user', async () => {
      const useCase = new RegisterUserUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher,
        tokenService: mockTokenService
      });

      const result = await useCase.execute({
        name: 'Nguyen Van A',
        email: 'test@student.edu.vn',
        password: 'password123',
        role: 'student'
      });

      expect(result.token).toBe('mocked.jwt.token');
      expect(result.user.name).toBe('Nguyen Van A');
      expect(result.user.email).toBe('test@student.edu.vn');
      expect(result.user.passwordHash).toBeUndefined(); // Sensitive data omitted
      expect(mockPasswordHasher.hash).toHaveBeenCalledWith('password123');
      expect(mockUserRepository.create).toHaveBeenCalled();
    });

    it('should throw ConflictError if email already exists', async () => {
      mockUserRepository.findByEmail.mockResolvedValueOnce(new User({
        id: 'existing-id',
        email: 'duplicate@test.com',
        name: 'Existing User'
      }));

      const useCase = new RegisterUserUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher,
        tokenService: mockTokenService
      });

      await expect(useCase.execute({
        name: 'Nguyen Van B',
        email: 'duplicate@test.com',
        password: 'password123'
      })).rejects.toThrow(ConflictError);
    });

    it('should throw ForbiddenError if attempting to self-register as admin', async () => {
      const useCase = new RegisterUserUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher,
        tokenService: mockTokenService
      });

      await expect(useCase.execute({
        name: 'Attacker Admin',
        email: 'attacker@test.com',
        password: 'password123',
        role: 'admin'
      })).rejects.toThrow(ForbiddenError);
    });

    it('should throw ValidationError if role is invalid', async () => {
      const useCase = new RegisterUserUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher,
        tokenService: mockTokenService
      });

      await expect(useCase.execute({
        name: 'Invalid Role User',
        email: 'invalid@test.com',
        password: 'password123',
        role: 'super_hacker'
      })).rejects.toThrow(ValidationError);
    });
  });

  describe('CreateQuizUseCase', () => {
    it('should create a quiz with questions successfully', async () => {
      const useCase = new CreateQuizUseCase({
        quizRepository: mockQuizRepository
      });

      const result = await useCase.execute({
        title: 'Lập trình Web Cơ bản',
        description: 'Kiểm tra trắc nghiệm',
        category: 'Web',
        difficulty: 'medium',
        createdBy: 'teacher-uuid-1',
        questions: [
          {
            question: 'HTTP là viết tắt của gì?',
            options: ['HyperText Transfer Protocol', 'High Text Transfer Phone', 'None'],
            correctAnswer: 0
          }
        ]
      });

      expect(result.id).toBe('quiz-uuid-456');
      expect(result.title).toBe('Lập trình Web Cơ bản');
      expect(result.questions).toHaveLength(1);
      expect(result.questions[0].question).toBe('HTTP là viết tắt của gì?');
    });

    it('should throw ValidationError if title is missing', async () => {
      const useCase = new CreateQuizUseCase({
        quizRepository: mockQuizRepository
      });

      await expect(useCase.execute({
        title: '',
        questions: []
      })).rejects.toThrow(ValidationError);
    });
  });

  describe('UpdateQuizUseCase (RBAC + ABAC)', () => {
    it('should allow the creator teacher to update their own quiz', async () => {
      const quiz = new Quiz({
        id: 'quiz-update-1',
        title: 'Đề gốc',
        createdBy: 'teacher-1'
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new UpdateQuizUseCase({ quizRepository: mockQuizRepository });
      const updated = await useCase.execute('quiz-update-1', { id: 'teacher-1', role: 'teacher', status: 'active' }, {
        title: 'Đề đã cập nhật'
      });

      expect(updated.title).toBe('Đề đã cập nhật');
    });

    it('should DENY teacher from updating another teacher\'s quiz (ABAC rule)', async () => {
      const quiz = new Quiz({
        id: 'quiz-update-2',
        title: 'Đề của GV 1',
        createdBy: 'teacher-1'
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new UpdateQuizUseCase({ quizRepository: mockQuizRepository });
      await expect(
        useCase.execute('quiz-update-2', { id: 'teacher-2', role: 'teacher', status: 'active' }, {
          title: 'Cố ý sửa'
        })
      ).rejects.toThrow(ForbiddenError);
    });

    it('should allow ADMIN to update ANY teacher\'s quiz (wildcard RBAC)', async () => {
      const quiz = new Quiz({
        id: 'quiz-update-3',
        title: 'Đề của GV 1',
        createdBy: 'teacher-1'
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new UpdateQuizUseCase({ quizRepository: mockQuizRepository });
      const updated = await useCase.execute('quiz-update-3', { id: 'admin-1', role: 'admin', status: 'active' }, {
        title: 'Admin đã duyệt và chỉnh sửa'
      });

      expect(updated.title).toBe('Admin đã duyệt và chỉnh sửa');
    });
  });

  describe('DeleteQuizUseCase (RBAC + ABAC)', () => {
    it('should allow creator teacher to delete their own quiz', async () => {
      const quiz = new Quiz({
        id: 'quiz-del-1',
        title: 'Đề cần xóa',
        createdBy: 'teacher-1'
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new DeleteQuizUseCase({ quizRepository: mockQuizRepository });
      const result = await useCase.execute('quiz-del-1', { id: 'teacher-1', role: 'teacher', status: 'active' });

      expect(result.success).toBe(true);
      expect(inMemoryQuizzes.find(q => q.id === 'quiz-del-1')).toBeUndefined();
    });

    it('should DENY teacher from deleting another teacher\'s quiz', async () => {
      const quiz = new Quiz({
        id: 'quiz-del-2',
        title: 'Đề của GV khác',
        createdBy: 'teacher-1'
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new DeleteQuizUseCase({ quizRepository: mockQuizRepository });
      await expect(
        useCase.execute('quiz-del-2', { id: 'teacher-2', role: 'teacher', status: 'active' })
      ).rejects.toThrow(ForbiddenError);
    });

    it('should allow ADMIN to delete any quiz', async () => {
      const quiz = new Quiz({
        id: 'quiz-del-3',
        title: 'Đề bất kỳ',
        createdBy: 'teacher-1'
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new DeleteQuizUseCase({ quizRepository: mockQuizRepository });
      const result = await useCase.execute('quiz-del-3', { id: 'admin-1', role: 'admin', status: 'active' });

      expect(result.success).toBe(true);
      expect(inMemoryQuizzes.find(q => q.id === 'quiz-del-3')).toBeUndefined();
    });
  });

  describe('GetQuizByIdUseCase (Anti-Cheat ABAC, PIN Protection & Scheduling)', () => {
    it('should HIDE correct answers from student when reading quiz', async () => {
      const quiz = new Quiz({
        id: 'quiz-anticheat-1',
        title: 'Đề thi trắc nghiệm',
        isPublished: true,
        createdBy: 'teacher-1',
        questions: [
          {
            id: 'q1',
            questionText: 'Câu 1?',
            options: ['A', 'B'],
            correctAnswerIndex: 0
          }
        ]
      });
      inMemoryQuizzes.push(quiz);

      const useCase = new GetQuizByIdUseCase({ quizRepository: mockQuizRepository });
      const studentResult = await useCase.execute('quiz-anticheat-1', { id: 'student-1', role: 'student', status: 'active' });

      expect(studentResult.questions[0].correctAnswerIndex).toBeUndefined();
      expect(studentResult.questions[0].correctAnswer).toBeUndefined();

      // But teacher creator or admin should see correct answers
      const teacherResult = await useCase.execute('quiz-anticheat-1', { id: 'teacher-1', role: 'teacher', status: 'active' });
      expect(teacherResult.questions[0].correctAnswerIndex).toBe(0);
    });

    it('should LOCK quiz with PIN code requirement if student enters wrong or no PIN', async () => {
      const pinQuiz = new Quiz({
        id: 'quiz-pin-1',
        title: 'Đề thi phòng máy',
        isPublished: true,
        createdBy: 'teacher-1',
        accessCode: 'DUT2026',
        questions: [{ id: 'q1', questionText: 'Q1', options: ['A', 'B'], correctAnswerIndex: 0 }]
      });
      inMemoryQuizzes.push(pinQuiz);

      const useCase = new GetQuizByIdUseCase({ quizRepository: mockQuizRepository });

      // Student without PIN
      const lockedRes = await useCase.execute('quiz-pin-1', { id: 'student-1', role: 'student', status: 'active' });
      expect(lockedRes.isLocked).toBe(true);
      expect(lockedRes.requireAccessCode).toBe(true);
      expect(lockedRes.questions).toHaveLength(0);

      // Student with wrong PIN
      const wrongPinRes = await useCase.execute('quiz-pin-1', { id: 'student-1', role: 'student', status: 'active' }, 'WRONG123');
      expect(wrongPinRes.isLocked).toBe(true);
      expect(wrongPinRes.questions).toHaveLength(0);

      // Student with correct PIN
      const unlockedRes = await useCase.execute('quiz-pin-1', { id: 'student-1', role: 'student', status: 'active' }, 'dut2026');
      expect(unlockedRes.isLocked).toBeUndefined();
      expect(unlockedRes.questions).toHaveLength(1);
    });

    it('should NOT allow student to access exam before startTime (Exam Scheduling)', async () => {
      const futureQuiz = new Quiz({
        id: 'quiz-future-1',
        title: 'Đề thi ngày mai',
        isPublished: true,
        createdBy: 'teacher-1',
        startTime: new Date(Date.now() + 3600000), // 1 hour in future
        questions: [{ id: 'q1', questionText: 'Q1', options: ['A', 'B'], correctAnswerIndex: 0 }]
      });
      inMemoryQuizzes.push(futureQuiz);

      const useCase = new GetQuizByIdUseCase({ quizRepository: mockQuizRepository });
      const res = await useCase.execute('quiz-future-1', { id: 'student-1', role: 'student', status: 'active' });

      expect(res.isNotStarted).toBe(true);
      expect(res.questions).toHaveLength(0);
    });
  });

  describe('SubmitQuizUseCase (Grading & Anti-Cheat Tab Tracking)', () => {
    it('should grade quiz answers and calculate accurate percentage score', async () => {
      const testQuiz = new Quiz({
        id: 'quiz-1',
        title: 'OOP Test',
        quizType: 'practice',
        isPublished: true,
        questions: [
          {
            id: 'q1',
            questionText: 'Tính đóng gói là gì?',
            options: ['Ẩn giấu dữ liệu', 'Kế thừa', 'Đa hình'],
            correctAnswerIndex: 0
          },
          {
            id: 'q2',
            questionText: 'Tính kế thừa là gì?',
            options: ['Đa hình', 'Tái sử dụng thuộc tính/phương thức', 'Ẩn dữ liệu'],
            correctAnswerIndex: 1
          }
        ]
      });
      inMemoryQuizzes.push(testQuiz);

      const useCase = new SubmitQuizUseCase({
        quizRepository: mockQuizRepository,
        resultRepository: mockResultRepository
      });

      const result = await useCase.execute({
        quizId: 'quiz-1',
        currentUser: { id: 'student-1', role: 'student', status: 'active' },
        answers: [0, 0], // Answer 0 is correct for q1, incorrect for q2
        timeTaken: 60,
        tabSwitchCount: 2
      });

      expect(result.score).toBe(1);
      expect(result.totalQuestions).toBe(2);
      expect(result.percentage).toBe(50);
      expect(result.tabSwitchCount).toBe(2);
      expect(result.review).toHaveLength(2);
      expect(result.review[0].isCorrect).toBe(true);
      expect(result.review[1].isCorrect).toBe(false);
    });

    it('should protect exam answers and withhold review from student to prevent question leakage', async () => {
      const examQuiz = new Quiz({
        id: 'quiz-exam-1',
        title: 'Final Exam',
        quizType: 'exam',
        isPublished: true,
        questions: [
          {
            id: 'qe1',
            questionText: 'SOLID là gì?',
            options: ['Nguyên lý thiết kế', 'Ngôn ngữ lập trình'],
            correctAnswerIndex: 0
          }
        ]
      });
      inMemoryQuizzes.push(examQuiz);

      const useCase = new SubmitQuizUseCase({
        quizRepository: mockQuizRepository,
        resultRepository: mockResultRepository
      });

      const examResult = await useCase.execute({
        quizId: 'quiz-exam-1',
        currentUser: { id: 'student-2', role: 'student', status: 'active' },
        answers: [0],
        timeTaken: 30,
        tabSwitchCount: 0
      });

      expect(examResult.score).toBe(1);
      expect(examResult.isAnswerProtected).toBe(true);
      expect(examResult.review).toHaveLength(0); // Giấu đáp án để bảo mật phòng thi
    });
  });

  describe('GetResultByIdUseCase', () => {
    it('should allow student who took the test to view their own result', async () => {
      const mockResult = new QuizResult({
        id: 'res-1',
        quizId: 'quiz-1',
        studentId: 'student-1',
        score: 80,
        totalQuestions: 10,
        percentage: 80,
        review: [{ question: 'Q1', isCorrect: true }]
      });

      mockResultRepository.findById = jest.fn(async (id) => id === 'res-1' ? mockResult : null);

      const useCase = new GetResultByIdUseCase({
        resultRepository: mockResultRepository,
        quizRepository: mockQuizRepository
      });

      const res = await useCase.execute('res-1', { id: 'student-1', role: 'student', status: 'active' });
      expect(res.id).toBe('res-1');
      expect(res.score).toBe(80);
    });

    it('should hide review and set isAnswerProtected=true when student views an exam result', async () => {
      const mockExamResult = new QuizResult({
        id: 'res-exam-1',
        quizId: 'quiz-exam-1',
        studentId: 'student-1',
        score: 90,
        totalQuestions: 10,
        percentage: 90,
        quiz: { id: 'quiz-exam-1', quizType: 'exam' },
        review: [{ question: 'Q1', correctAnswer: 0, explanation: 'Secret answer' }]
      });

      mockResultRepository.findById = jest.fn(async (id) => id === 'res-exam-1' ? mockExamResult : null);

      const useCase = new GetResultByIdUseCase({
        resultRepository: mockResultRepository,
        quizRepository: mockQuizRepository
      });

      const res = await useCase.execute('res-exam-1', { id: 'student-1', role: 'student', status: 'active' });
      expect(res.id).toBe('res-exam-1');
      expect(res.isAnswerProtected).toBe(true);
      expect(res.review).toHaveLength(0);
    });

    it('should DENY another student from viewing someone else result', async () => {
      const mockResult = new QuizResult({
        id: 'res-1',
        quizId: 'quiz-1',
        studentId: 'student-1',
        score: 80
      });

      mockResultRepository.findById = jest.fn(async () => mockResult);

      const useCase = new GetResultByIdUseCase({
        resultRepository: mockResultRepository,
        quizRepository: mockQuizRepository
      });

      await expect(useCase.execute('res-1', { id: 'student-impostor', role: 'student', status: 'active' }))
        .rejects.toThrow(ForbiddenError);
    });

    it('should allow Admin to view any student result', async () => {
      const mockResult = new QuizResult({
        id: 'res-1',
        quizId: 'quiz-1',
        studentId: 'student-1',
        score: 80
      });

      mockResultRepository.findById = jest.fn(async () => mockResult);

      const useCase = new GetResultByIdUseCase({
        resultRepository: mockResultRepository,
        quizRepository: mockQuizRepository
      });

      const res = await useCase.execute('res-1', { id: 'admin-1', role: 'admin', status: 'active' });
      expect(res.id).toBe('res-1');
    });

    it('should throw NotFoundError if result ID does not exist', async () => {
      mockResultRepository.findById = jest.fn(async () => null);

      const useCase = new GetResultByIdUseCase({
        resultRepository: mockResultRepository,
        quizRepository: mockQuizRepository
      });

      await expect(useCase.execute('non-existent', { id: 'student-1', role: 'student', status: 'active' }))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('ChangePasswordUseCase', () => {
    it('should change password successfully when current password matches', async () => {
      const user = new User({ id: 'u-1', email: 'u1@test.com', passwordHash: 'hashed_oldPass123' });
      await mockUserRepository.create(user);

      const useCase = new ChangePasswordUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher
      });

      const res = await useCase.execute({
        userId: 'u-1',
        currentPassword: 'oldPass123',
        newPassword: 'newSecretPassword123'
      });

      expect(res.success).toBe(true);
      expect(mockPasswordHasher.hash).toHaveBeenCalledWith('newSecretPassword123');
      const updatedUser = await mockUserRepository.findById('u-1');
      expect(updatedUser.passwordHash).toBe('hashed_newSecretPassword123');
    });

    it('should throw UnauthorizedError when current password is wrong', async () => {
      const user = new User({ id: 'u-2', email: 'u2@test.com', passwordHash: 'hashed_correctPass' });
      await mockUserRepository.create(user);

      const useCase = new ChangePasswordUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher
      });

      await expect(useCase.execute({
        userId: 'u-2',
        currentPassword: 'wrongPass',
        newPassword: 'newPassword123'
      })).rejects.toThrow(UnauthorizedError);
    });

    it('should throw ValidationError if new password is too short (< 6)', async () => {
      const useCase = new ChangePasswordUseCase({
        userRepository: mockUserRepository,
        passwordHasher: mockPasswordHasher
      });

      await expect(useCase.execute({
        userId: 'u-1',
        currentPassword: 'oldPass123',
        newPassword: '123'
      })).rejects.toThrow(ValidationError);
    });
  });

  describe('Admin User Management Use Cases', () => {
    const adminUser = { id: 'admin-99', role: 'admin', status: 'active' };
    const teacherUser = { id: 'teacher-1', role: 'teacher', status: 'active' };

    it('should allow Admin to list users and sanitize passwordHash', async () => {
      await mockUserRepository.create(new User({ id: 'u-a', name: 'Alice', email: 'a@test.com', role: 'student', passwordHash: 'secret' }));
      await mockUserRepository.create(new User({ id: 'u-b', name: 'Bob', email: 'b@test.com', role: 'teacher', passwordHash: 'secret' }));

      const useCase = new GetUsersUseCase({ userRepository: mockUserRepository });
      const result = await useCase.execute({ currentUser: adminUser });

      expect(result.users.length).toBeGreaterThanOrEqual(2);
      expect(result.users[0].passwordHash).toBeUndefined();
      expect(result.total).toBeGreaterThanOrEqual(2);
    });

    it('should DENY non-admin from listing users', async () => {
      const useCase = new GetUsersUseCase({ userRepository: mockUserRepository });
      await expect(useCase.execute({ currentUser: teacherUser })).rejects.toThrow(ForbiddenError);
    });

    it('should allow Admin to suspend a user, but NOT suspend themselves', async () => {
      await mockUserRepository.create(new User({ id: 'u-target', name: 'Bad Actor', email: 'bad@test.com', role: 'student', status: 'active' }));

      const useCase = new UpdateUserStatusUseCase({ userRepository: mockUserRepository });
      const res = await useCase.execute({ userId: 'u-target', status: 'suspended', currentUser: adminUser });

      expect(res.status).toBe('suspended');

      // Admin self-suspension attempt must be rejected
      await expect(useCase.execute({ userId: 'admin-99', status: 'suspended', currentUser: adminUser }))
        .rejects.toThrow(ForbiddenError);
    });

    it('should allow Admin to update role, but NOT demote themselves', async () => {
      await mockUserRepository.create(new User({ id: 'u-promo', name: 'Good Teacher', email: 'teach@test.com', role: 'teacher', status: 'active' }));

      const useCase = new UpdateUserRoleUseCase({ userRepository: mockUserRepository });
      const res = await useCase.execute({ userId: 'u-promo', role: 'admin', currentUser: adminUser });

      expect(res.role).toBe('admin');

      // Admin self-demotion attempt must be rejected
      await expect(useCase.execute({ userId: 'admin-99', role: 'student', currentUser: adminUser }))
        .rejects.toThrow(ForbiddenError);
    });
  });

  describe('GetTeacherSubmissionsUseCase (Gradebook & Anti-Cheat Feed)', () => {
    const adminUser = { id: 'admin-99', role: 'admin', status: 'active' };
    const teacherUser = { id: 'teacher-1', role: 'teacher', status: 'active' };
    const studentUser = { id: 'student-1', role: 'student', status: 'active' };

    it('should allow teacher to retrieve submissions with anti-cheat records', async () => {
      mockResultRepository.findTeacherSubmissions = jest.fn(async (teacherId, { limit }) => [
        new QuizResult({
          id: 'res-1',
          quizId: 'q-1',
          studentId: 'student-1',
          score: 8,
          totalQuestions: 10,
          percentage: 80,
          tabSwitchCount: 2
        })
      ]);

      const useCase = new GetTeacherSubmissionsUseCase({ resultRepository: mockResultRepository });
      const results = await useCase.execute(teacherUser, { limit: 50 });
      expect(results.length).toBe(1);
      expect(results[0].tabSwitchCount).toBe(2);
      expect(mockResultRepository.findTeacherSubmissions).toHaveBeenCalledWith(teacherUser.id, { limit: 50 });
    });

    it('should pass teacherId as null for Admin to view system-wide submissions', async () => {
      mockResultRepository.findTeacherSubmissions = jest.fn(async (teacherId, { limit }) => []);
      const useCase = new GetTeacherSubmissionsUseCase({ resultRepository: mockResultRepository });
      await useCase.execute(adminUser, { limit: 100 });
      expect(mockResultRepository.findTeacherSubmissions).toHaveBeenCalledWith(null, { limit: 100 });
    });

    it('should DENY students from accessing teacher submissions', async () => {
      const useCase = new GetTeacherSubmissionsUseCase({ resultRepository: mockResultRepository });
      await expect(useCase.execute(studentUser)).rejects.toThrow(ForbiddenError);
    });
  });

  describe('GenerateQuestionsUseCase (AI Gemini & RAG Document)', () => {
    let mockAIService;

    beforeEach(() => {
      mockAIService = {
        generateQuestions: jest.fn(async ({ topic, count, difficulty }) => [
          { question: `Question about ${topic}`, options: ['A', 'B', 'C', 'D'], correctAnswer: 0, explanation: 'Exp', difficulty }
        ]),
        generateQuestionsFromDocument: jest.fn(async ({ documentText, topic, count, difficulty }) => [
          { question: `Question from doc about ${topic || 'content'}`, options: ['A', 'B', 'C', 'D'], correctAnswer: 1, explanation: 'Doc Exp', difficulty }
        ])
      };
    });

    it('should generate questions from topic successfully', async () => {
      const useCase = new GenerateQuestionsUseCase({ aiService: mockAIService });
      const result = await useCase.execute({ topic: 'PostgreSQL', count: 3, difficulty: 'medium' });

      expect(result.questions.length).toBe(1);
      expect(mockAIService.generateQuestions).toHaveBeenCalledWith({
        topic: 'PostgreSQL',
        count: 3,
        difficulty: 'medium'
      });
    });

    it('should throw ValidationError if topic is missing in execute', async () => {
      const useCase = new GenerateQuestionsUseCase({ aiService: mockAIService });
      await expect(useCase.execute({ topic: '', count: 5 })).rejects.toThrow(ValidationError);
    });

    it('should generate questions from document text (RAG) successfully', async () => {
      const useCase = new GenerateQuestionsUseCase({ aiService: mockAIService });
      const result = await useCase.executeFromDocument({
        documentText: 'Clean architecture divides software into layers of responsibility.',
        topic: 'Architecture',
        count: 5,
        difficulty: 'hard'
      });

      expect(result.questions.length).toBe(1);
      expect(mockAIService.generateQuestionsFromDocument).toHaveBeenCalledWith({
        documentText: 'Clean architecture divides software into layers of responsibility.',
        topic: 'Architecture',
        count: 5,
        difficulty: 'hard'
      });
    });

    it('should throw ValidationError if documentText and imagePart are both empty in executeFromDocument', async () => {
      const useCase = new GenerateQuestionsUseCase({ aiService: mockAIService });
      await expect(useCase.executeFromDocument({ documentText: '   ' })).rejects.toThrow(ValidationError);
    });

    it('should support generating questions directly from imagePart without documentText', async () => {
      const useCase = new GenerateQuestionsUseCase({ aiService: mockAIService });
      const mockImage = { buffer: Buffer.from('fake-image-data'), mimeType: 'image/png' };
      const result = await useCase.executeFromDocument({
        imagePart: mockImage,
        count: 3
      });

      expect(result.questions.length).toBe(1);
      expect(mockAIService.generateQuestionsFromDocument).toHaveBeenCalledWith({
        documentText: '',
        imagePart: mockImage,
        topic: '',
        count: 3,
        difficulty: 'medium'
      });
    });
  });
});


