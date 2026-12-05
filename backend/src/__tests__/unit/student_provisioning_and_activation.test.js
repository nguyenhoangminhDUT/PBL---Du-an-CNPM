const SequentialStudentIdGenerator = require('../../domain/services/SequentialStudentIdGenerator');
const LoginUserUseCase = require('../../application/use_cases/auth/LoginUserUseCase');
const User = require('../../domain/entities/User');
const { ValidationError, UnauthorizedError } = require('../../domain/errors/DomainError');

describe('PBL3: Student Provisioning & Account Activation Unit Tests', () => {
  describe('SequentialStudentIdGenerator', () => {
    it('should generate continuous student IDs with zero-padding', () => {
      const result = SequentialStudentIdGenerator.generate({
        startStudentId: '102210101',
        count: 5
      });

      expect(result).toHaveLength(5);
      expect(result.map(r => r.studentId)).toEqual([
        '102210101',
        '102210102',
        '102210103',
        '102210104',
        '102210105'
      ]);
      expect(result[0].source).toBe('sequential');
    });

    it('should exclude specified IDs (e.g., suspended/withdrawn students)', () => {
      const result = SequentialStudentIdGenerator.generate({
        startStudentId: '102210101',
        count: 4,
        excludedIds: ['102210102']
      });

      expect(result.map(r => r.studentId)).toEqual([
        '102210101',
        '102210103',
        '102210104'
      ]);
    });

    it('should merge and deduplicate extra student IDs (students retaking the course)', () => {
      const result = SequentialStudentIdGenerator.generate({
        startStudentId: '102210101',
        count: 3,
        extraStudentIds: ['102200055', '102210102', '102190088'] // 102210102 already in range
      });

      expect(result.map(r => r.studentId)).toEqual([
        '102210101',
        '102210102',
        '102210103',
        '102200055',
        '102190088'
      ]);
      const extraItems = result.filter(r => r.source === 'extra');
      expect(extraItems).toHaveLength(2);
    });

    it('should throw ValidationError on invalid startStudentId or out-of-range count', () => {
      expect(() => {
        SequentialStudentIdGenerator.generate({
          startStudentId: 'abc123',
          count: 10
        });
      }).toThrow(ValidationError);

      expect(() => {
        SequentialStudentIdGenerator.generate({
          startStudentId: '102210101',
          count: 0
        });
      }).toThrow(ValidationError);

      expect(() => {
        SequentialStudentIdGenerator.generate({
          startStudentId: '102210101',
          count: 250
        });
      }).toThrow(ValidationError);
    });
  });

  describe('LoginUserUseCase (Anti-Takeover Activation Gate)', () => {
    let mockUserRepo;
    let mockHasher;
    let mockTokenService;

    beforeEach(() => {
      mockUserRepo = {
        findByIdentifier: jest.fn(),
        findByStudentId: jest.fn(),
        findByEmail: jest.fn(),
        update: jest.fn()
      };
      mockHasher = {
        compare: jest.fn(),
        hash: jest.fn()
      };
      mockTokenService = {
        generateToken: jest.fn()
      };
    });

    it('should return requireActivation: true and ACTIVATE_ONLY token if mustChangePassword is true', async () => {
      const user = new User({
        id: 'usr-1',
        studentId: '102210123',
        username: '102210123',
        role: 'student',
        passwordHash: 'hashed123',
        status: 'active',
        mustChangePassword: true
      });

      mockUserRepo.findByIdentifier.mockResolvedValue(user);
      mockHasher.compare.mockResolvedValue(true);
      mockTokenService.generateToken.mockReturnValue('restricted.activation.jwt');

      const useCase = new LoginUserUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockHasher,
        tokenService: mockTokenService
      });

      const res = await useCase.execute({
        identifier: '102210123',
        password: '102210123'
      });

      expect(res.requireActivation).toBe(true);
      expect(res.token).toBe('restricted.activation.jwt');
      expect(mockTokenService.generateToken).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'usr-1',
          studentId: '102210123',
          scope: 'ACTIVATE_ONLY'
        }),
        expect.objectContaining({ expiresIn: '15m' })
      );
    });

    it('should return requireActivation: false and FULL token if mustChangePassword is false', async () => {
      const user = new User({
        id: 'usr-2',
        studentId: '102210124',
        email: '102210124@sv1.dut.udn.vn',
        role: 'student',
        passwordHash: 'hashedSecret',
        status: 'active',
        mustChangePassword: false
      });

      mockUserRepo.findByIdentifier.mockResolvedValue(user);
      mockHasher.compare.mockResolvedValue(true);
      mockTokenService.generateToken.mockReturnValue('full.access.jwt');

      const useCase = new LoginUserUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockHasher,
        tokenService: mockTokenService
      });

      const res = await useCase.execute({
        identifier: '102210124',
        password: 'Password123@'
      });

      expect(res.requireActivation).toBe(false);
      expect(res.token).toBe('full.access.jwt');
      expect(mockTokenService.generateToken).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'usr-2',
          scope: 'FULL'
        })
      );
    });

    it('should throw UnauthorizedError on invalid password', async () => {
      const user = new User({
        id: 'usr-3',
        studentId: '102210125',
        passwordHash: 'hashedSecret',
        status: 'active'
      });

      mockUserRepo.findByIdentifier.mockResolvedValue(user);
      mockHasher.compare.mockResolvedValue(false);

      const useCase = new LoginUserUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockHasher,
        tokenService: mockTokenService
      });

      await expect(useCase.execute({
        identifier: '102210125',
        password: 'wrongPassword'
      })).rejects.toThrow(UnauthorizedError);
    });

    it('should fallback to studentId for initial login if hash did not match and require activation', async () => {
      const user = new User({
        id: 'usr-4',
        studentId: '102210126',
        role: 'student',
        passwordHash: 'legacyOldSecret',
        status: 'active',
        mustChangePassword: false
      });

      mockUserRepo.findByIdentifier.mockResolvedValue(user);
      mockHasher.compare.mockResolvedValue(false);
      mockHasher.hash.mockResolvedValue('newHashedMSSV');
      mockTokenService.generateToken.mockReturnValue('restricted.fallback.jwt');

      const useCase = new LoginUserUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockHasher,
        tokenService: mockTokenService
      });

      const res = await useCase.execute({
        identifier: '102210126',
        password: '102210126'
      });

      expect(res.requireActivation).toBe(true);
      expect(res.token).toBe('restricted.fallback.jwt');
      expect(mockUserRepo.update).toHaveBeenCalledWith('usr-4', expect.objectContaining({
        mustChangePassword: true
      }));
    });

    it('should NOT overwrite password or allow MSSV/123456 fallback once student has already activated with email', async () => {
      const user = new User({
        id: 'usr-5',
        studentId: '102210127',
        email: '102210127@sv1.dut.udn.vn',
        role: 'student',
        passwordHash: 'hashedCustomStrongPass',
        status: 'active',
        mustChangePassword: false
      });

      mockUserRepo.findByIdentifier.mockResolvedValue(user);
      mockHasher.compare.mockResolvedValue(false);

      const useCase = new LoginUserUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockHasher,
        tokenService: mockTokenService
      });

      await expect(useCase.execute({
        identifier: '102210127',
        password: '102210127'
      })).rejects.toThrow(UnauthorizedError);
      expect(mockUserRepo.update).not.toHaveBeenCalled();
    });
  });
});
