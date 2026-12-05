const CreateUserByAdminUseCase = require('../../application/use_cases/user/CreateUserByAdminUseCase');
const ResetPasswordByAdminUseCase = require('../../application/use_cases/user/ResetPasswordByAdminUseCase');
const UpdateResultScoreUseCase = require('../../application/use_cases/result/UpdateResultScoreUseCase');
const InvalidateResultUseCase = require('../../application/use_cases/result/InvalidateResultUseCase');
const ManageSystemSettingsUseCase = require('../../application/use_cases/admin/ManageSystemSettingsUseCase');
const { ForbiddenError, ValidationError } = require('../../domain/errors/DomainError');

describe('Admin Permissions & Controls Use Cases', () => {
  // Mock Password Hasher
  const mockPasswordHasher = {
    hash: jest.fn().mockResolvedValue('hashed_secret_pw')
  };

  describe('CreateUserByAdminUseCase', () => {
    it('chặn người dùng không phải Admin tạo tài khoản', async () => {
      const mockUserRepo = { findByEmail: jest.fn(), create: jest.fn() };
      const useCase = new CreateUserByAdminUseCase({ userRepository: mockUserRepo, passwordHasher: mockPasswordHasher });

      const teacher = { id: 't-1', role: 'teacher', name: 'Thầy Hưng' };
      await expect(useCase.execute({
        name: 'Sinh viên mới',
        email: 'sv@school.edu.vn',
        password: 'password123',
        role: 'student',
        currentUser: teacher
      })).rejects.toThrow(ForbiddenError);
    });

    it('cho phép Admin tạo tài khoản và mã hóa mật khẩu an toàn', async () => {
      const mockUserRepo = {
        findByEmail: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockImplementation(async (userData) => ({
          ...userData,
          id: 'new-user-uuid',
          toJSON: () => ({ id: 'new-user-uuid', name: userData.name, email: userData.email, role: userData.role })
        }))
      };
      const useCase = new CreateUserByAdminUseCase({ userRepository: mockUserRepo, passwordHasher: mockPasswordHasher });

      const admin = { id: 'admin-1', role: 'admin', name: 'Quản trị viên' };
      const result = await useCase.execute({
        name: 'Giảng viên mới',
        email: 'gv@school.edu.vn',
        password: 'secretPassword123',
        role: 'teacher',
        currentUser: admin
      });

      expect(result.success).toBe(true);
      expect(result.user.email).toBe('gv@school.edu.vn');
      expect(mockPasswordHasher.hash).toHaveBeenCalledWith('secretPassword123');
    });
  });

  describe('ResetPasswordByAdminUseCase', () => {
    it('chặn sinh viên reset mật khẩu người khác', async () => {
      const mockUserRepo = { findById: jest.fn(), update: jest.fn() };
      const useCase = new ResetPasswordByAdminUseCase({ userRepository: mockUserRepo, passwordHasher: mockPasswordHasher });

      const student = { id: 's-1', role: 'student', name: 'Học sinh' };
      await expect(useCase.execute({
        userId: 'target-user',
        newPassword: 'newPassword123',
        currentUser: student
      })).rejects.toThrow(ForbiddenError);
    });

    it('cho phép Admin reset mật khẩu bất kỳ tài khoản nào', async () => {
      const mockUser = {
        id: 'target-user-uuid',
        name: 'Mục tiêu',
        email: 'target@school.edu.vn',
        role: 'teacher'
      };
      const mockUserRepo = {
        findById: jest.fn().mockResolvedValue(mockUser),
        update: jest.fn().mockResolvedValue(mockUser)
      };
      const useCase = new ResetPasswordByAdminUseCase({ userRepository: mockUserRepo, passwordHasher: mockPasswordHasher });

      const admin = { id: 'admin-uuid', role: 'admin', name: 'Admin Root' };
      const res = await useCase.execute({
        userId: 'target-user-uuid',
        newPassword: 'freshNewPassword123',
        currentUser: admin
      });

      expect(res.success).toBe(true);
      expect(mockUserRepo.update).toHaveBeenCalledWith('target-user-uuid', { passwordHash: 'hashed_secret_pw' });
    });

    it('đặt mustChangePassword=true khi reset mật khẩu tài khoản Sinh viên và kiểm tra quyền sở hữu lớp của Giảng viên', async () => {
      const studentUser = {
        id: 'stu-1',
        name: 'SV A',
        email: '123230197@sv1.dut.udn.vn',
        studentId: '123230197',
        role: 'student'
      };
      const mockUserRepo = {
        findById: jest.fn().mockResolvedValue(studentUser),
        update: jest.fn().mockResolvedValue(studentUser)
      };
      const useCase = new ResetPasswordByAdminUseCase({
        userRepository: mockUserRepo,
        passwordHasher: mockPasswordHasher,
        checkStudentInTeacherClass: jest.fn().mockResolvedValue(false)
      });

      await expect(useCase.execute({
        userId: 'stu-1',
        currentUser: { id: 'teacher-1', role: 'teacher', name: 'GV 1' }
      })).rejects.toThrow(ForbiddenError);

      const adminRes = await useCase.execute({
        userId: 'stu-1',
        currentUser: { id: 'admin-1', role: 'admin', name: 'Admin' }
      });
      expect(adminRes.success).toBe(true);
      expect(mockUserRepo.update).toHaveBeenCalledWith('stu-1', {
        passwordHash: 'hashed_secret_pw',
        mustChangePassword: true
      });
    });
  });

  describe('UpdateResultScoreUseCase', () => {
    it('bắt buộc lý do sửa điểm tối thiểu 5 ký tự', async () => {
      const mockResultRepo = { findById: jest.fn() };
      const mockQuizRepo = { findById: jest.fn() };
      const useCase = new UpdateResultScoreUseCase({ resultRepository: mockResultRepo, quizRepository: mockQuizRepo });

      const admin = { id: 'admin-uuid', role: 'admin' };
      await expect(useCase.execute({
        resultId: 'res-1',
        newScore: 8,
        reason: 'ngắn', // < 5 chars
        currentUser: admin
      })).rejects.toThrow(ValidationError);
    });

    it('bảo đảm điểm mới được giới hạn theo tổng số câu hỏi', async () => {
      const mockResult = {
        id: 'res-1',
        quizId: 'q-1',
        score: 6,
        totalQuestions: 10
      };
      const mockResultRepo = {
        findById: jest.fn().mockResolvedValue(mockResult),
        updateScore: jest.fn().mockResolvedValue({ ...mockResult, score: 10 })
      };
      const mockQuizRepo = { findById: jest.fn().mockResolvedValue({ id: 'q-1', teacherId: 't-1' }) };
      const useCase = new UpdateResultScoreUseCase({ resultRepository: mockResultRepo, quizRepository: mockQuizRepo });

      const admin = { id: 'admin-uuid', role: 'admin' };
      const res = await useCase.execute({
        resultId: 'res-1',
        newScore: 12, // > 10
        reason: 'Cộng thêm điểm thưởng câu bổ sung',
        currentUser: admin
      });

      expect(res.success).toBe(true);
      expect(mockResultRepo.updateScore).toHaveBeenCalledWith('res-1', expect.objectContaining({
        score: 10
      }));
    });
  });

  describe('InvalidateResultUseCase', () => {
    it('hủy bài thi và chuyển điểm về 0', async () => {
      const mockResult = {
        id: 'res-1',
        quizId: 'q-1',
        score: 9,
        percentage: 90,
        totalQuestions: 10
      };
      const mockResultRepo = {
        findById: jest.fn().mockResolvedValue(mockResult),
        invalidate: jest.fn().mockResolvedValue({ ...mockResult, score: 0, is_disqualified: true })
      };
      const mockQuizRepo = { findById: jest.fn().mockResolvedValue({ id: 'q-1', teacherId: 't-1' }) };
      const useCase = new InvalidateResultUseCase({ resultRepository: mockResultRepo, quizRepository: mockQuizRepo });

      const admin = { id: 'admin-uuid', role: 'admin', name: 'Admin Root' };
      const res = await useCase.execute({
        resultId: 'res-1',
        reason: 'Phát hiện rời tab 6 lần tra cứu đáp án',
        currentUser: admin
      });

      expect(res.success).toBe(true);
      expect(mockResultRepo.invalidate).toHaveBeenCalledWith('res-1', {
        reason: 'Phát hiện rời tab 6 lần tra cứu đáp án'
      });
    });
  });

  describe('ManageSystemSettingsUseCase', () => {
    it('chặn giảng viên đổi ngưỡng gian lận mặc định của hệ thống', async () => {
      const useCase = new ManageSystemSettingsUseCase();
      const teacher = { id: 't-1', role: 'teacher' };

      await expect(useCase.updateCheatThreshold({
        threshold: 5,
        currentUser: teacher
      })).rejects.toThrow(ForbiddenError);
    });

    it('kiểm tra ngưỡng gian lận hợp lệ trong khoảng 1 đến 20', async () => {
      const useCase = new ManageSystemSettingsUseCase();
      const admin = { id: 'admin-1', role: 'admin' };

      await expect(useCase.updateCheatThreshold({
        threshold: 0,
        currentUser: admin
      })).rejects.toThrow(ValidationError);

      await expect(useCase.updateCheatThreshold({
        threshold: 25,
        currentUser: admin
      })).rejects.toThrow(ValidationError);
    });

    it('chặn sinh viên hoặc giảng viên xem thống kê toàn hệ thống', async () => {
      const useCase = new ManageSystemSettingsUseCase();
      const student = { id: 's-1', role: 'student' };
      const teacher = { id: 't-1', role: 'teacher' };

      await expect(useCase.getSystemStats(student)).rejects.toThrow(ForbiddenError);
      await expect(useCase.getSystemStats(teacher)).rejects.toThrow(ForbiddenError);
    });

    it('cho phép Quản trị viên lấy thống kê tổng hợp toàn hệ thống', async () => {
      const useCase = new ManageSystemSettingsUseCase();
      const admin = { id: 'admin-1', role: 'admin' };

      const res = await useCase.getSystemStats(admin);
      expect(res.success).toBe(true);
      expect(res.stats).toHaveProperty('users');
      expect(res.stats).toHaveProperty('quizzes');
      expect(res.stats).toHaveProperty('submissions');
      expect(res.stats).toHaveProperty('classrooms');
      expect(res.stats).toHaveProperty('auditLogs');
    });
  });
});
