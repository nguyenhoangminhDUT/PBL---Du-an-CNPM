const LoginWithMicrosoftUseCase = require('../../application/use_cases/auth/LoginWithMicrosoftUseCase');
const cacheService = require('../../infrastructure/services/CacheService');
const autoSaveBatchBuffer = require('../../infrastructure/services/AutoSaveBatchBuffer');

describe('PBL3 Pillars Upgrade: Microsoft School SSO & High-Concurrency Cache/Buffer', () => {
  let mockUserRepo;
  let mockPasswordHasher;
  let mockTokenService;

  beforeEach(() => {
    mockUserRepo = {
      findByEmail: jest.fn(),
      create: jest.fn((user) => Promise.resolve({ ...user, id: 'user-mock-123' }))
    };
    mockPasswordHasher = {
      hash: jest.fn(() => Promise.resolve('mock-hashed-pass'))
    };
    mockTokenService = {
      generateToken: jest.fn(() => 'jwt-token-microsoft-123')
    };
  });

  describe('Trụ cột 5: Microsoft School Account SSO', () => {
    it('Nên tự động phân tích và gán role student cùng studentId (MSSV) cho tài khoản @sv.dut.udn.vn', async () => {
      const useCase = new LoginWithMicrosoftUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockPasswordHasher,
        tokenService: mockTokenService
      });

      mockUserRepo.findByEmail.mockResolvedValue(null);

      const result = await useCase.execute({
        email: '102230089@sv.dut.udn.vn',
        name: 'Đoàn Ngọc Cường'
      });

      expect(result.token).toBe('jwt-token-microsoft-123');
      expect(result.studentId).toBe('102230089');
      expect(result.user.role).toBe('student');
      expect(mockUserRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          role: 'student',
          email: '102230089@sv.dut.udn.vn'
        })
      );
    });

    it('Nên tự động phân loại giảng viên khi email có đuôi @dut.udn.vn không chứa MSSV', async () => {
      const useCase = new LoginWithMicrosoftUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockPasswordHasher,
        tokenService: mockTokenService
      });

      mockUserRepo.findByEmail.mockResolvedValue(null);

      const result = await useCase.execute({
        email: 'nguyenvanan@dut.udn.vn',
        name: 'Thầy Nguyễn Văn An'
      });

      expect(result.user.role).toBe('teacher');
      expect(mockUserRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          role: 'teacher',
          email: 'nguyenvanan@dut.udn.vn'
        })
      );
    });
  });

  describe('Trụ cột 6: High-Concurrency CacheService & AutoSaveBuffer', () => {
    it('CacheService nên lưu và truy xuất cache chính xác (Cache-Aside)', async () => {
      const testKey = 'test:quiz:123';
      cacheService.set(testKey, { title: 'Đề thi thích ứng CAT' }, 60);

      const cached = cacheService.get(testKey);
      expect(cached).toEqual({ title: 'Đề thi thích ứng CAT' });

      cacheService.del(testKey);
      expect(cacheService.get(testKey)).toBeNull();

      const fetchMock = jest.fn(() => Promise.resolve({ title: 'Fresh Data' }));
      const result = await cacheService.getOrSet('test:fresh', fetchMock, 60);
      expect(result).toEqual({ title: 'Fresh Data' });
      expect(fetchMock).toHaveBeenCalledTimes(1);

      const stats = cacheService.getStats();
      expect(stats.hits).toBeGreaterThanOrEqual(1);
    });

    it('AutoSaveBatchBuffer nên thu gom thao tác làm bài vào buffer an toàn', () => {
      autoSaveBatchBuffer.queueAnswer({
        attemptId: 'att-123',
        questionId: 'q-456',
        selectedAnswer: 2,
        timeTaken: 15
      });

      const stats = autoSaveBatchBuffer.getStats();
      expect(stats.pendingAnswersCount).toBeGreaterThanOrEqual(1);
    });
  });
});
