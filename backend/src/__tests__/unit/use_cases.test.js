const RegisterUserUseCase = require('../../application/use_cases/auth/RegisterUserUseCase');
const CreateQuizUseCase = require('../../application/use_cases/quiz/CreateQuizUseCase');
const UpdateQuizUseCase = require('../../application/use_cases/quiz/UpdateQuizUseCase');
const DeleteQuizUseCase = require('../../application/use_cases/quiz/DeleteQuizUseCase');
const GetQuizByIdUseCase = require('../../application/use_cases/quiz/GetQuizByIdUseCase');
const GetTeacherQuizzesUseCase = require('../../application/use_cases/quiz/GetTeacherQuizzesUseCase');
const SubmitQuizUseCase = require('../../application/use_cases/result/SubmitQuizUseCase');
const User = require('../../domain/entities/User');
const Quiz = require('../../domain/entities/Quiz');
const QuizResult = require('../../domain/entities/QuizResult');
const { ConflictError, ValidationError, ForbiddenError } = require('../../domain/errors/DomainError');

describe('Clean Architecture Unit Tests (Pure Domain & Use Cases without DB)', () => {
  let mockUserRepository;
  let mockQuizRepository;
  let mockResultRepository;
  let mockPasswordHasher;
  let mockTokenService;
  let inMemoryQuizzes;

  beforeEach(() => {
    const inMemoryUsers = [];
    mockUserRepository = {
      findByEmail: jest.fn(async (email) => inMemoryUsers.find(u => u.email === email) || null),
      create: jest.fn(async (userEntity) => {
        userEntity.id = 'user-uuid-123';
        inMemoryUsers.push(userEntity);
        return userEntity;
      })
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

  describe('GetQuizByIdUseCase (Anti-Cheat ABAC)', () => {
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
  });

  describe('SubmitQuizUseCase', () => {
    it('should grade quiz answers and calculate accurate percentage score', async () => {
      const testQuiz = new Quiz({
        id: 'quiz-1',
        title: 'OOP Test',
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
        timeTaken: 60
      });

      expect(result.score).toBe(1);
      expect(result.totalQuestions).toBe(2);
      expect(result.percentage).toBe(50);
      expect(result.review).toHaveLength(2);
      expect(result.review[0].isCorrect).toBe(true);
      expect(result.review[1].isCorrect).toBe(false);
    });
  });
});
