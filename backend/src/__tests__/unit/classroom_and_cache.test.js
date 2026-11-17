const cacheService = require('../../infrastructure/services/CacheService');
const autoSaveBatchBuffer = require('../../infrastructure/services/AutoSaveBatchBuffer');

describe('PBL3: Classroom Management & High-Concurrency Systems', () => {
  describe('Quản lý Lớp học phần cho Giảng viên (Classroom Architecture)', () => {
    it('Phải định nghĩa đầy đủ các Use Case nghiệp vụ lớp học phần', () => {
      const {
        GetClassroomsUseCase,
        GetClassroomDetailUseCase,
        CreateClassroomUseCase,
        UpdateClassroomUseCase,
        DeleteClassroomUseCase,
        AddStudentToClassroomUseCase,
        BatchAddStudentsUseCase,
        RemoveStudentFromClassroomUseCase,
        AssignQuizToClassroomUseCase,
        RemoveQuizFromClassroomUseCase,
        GetClassroomGradebookUseCase
      } = require('../../application/use_cases/classroom/ClassroomUseCases');

      expect(typeof GetClassroomsUseCase).toBe('function');
      expect(typeof GetClassroomDetailUseCase).toBe('function');
      expect(typeof CreateClassroomUseCase).toBe('function');
      expect(typeof UpdateClassroomUseCase).toBe('function');
      expect(typeof DeleteClassroomUseCase).toBe('function');
      expect(typeof AddStudentToClassroomUseCase).toBe('function');
      expect(typeof BatchAddStudentsUseCase).toBe('function');
      expect(typeof RemoveStudentFromClassroomUseCase).toBe('function');
      expect(typeof AssignQuizToClassroomUseCase).toBe('function');
      expect(typeof RemoveQuizFromClassroomUseCase).toBe('function');
      expect(typeof GetClassroomGradebookUseCase).toBe('function');
    });

    it('Tạo lớp học phần phải yêu cầu quyền Giảng viên hoặc Quản trị viên', async () => {
      const { CreateClassroomUseCase } = require('../../application/use_cases/classroom/ClassroomUseCases');
      const useCase = new CreateClassroomUseCase();

      await expect(
        useCase.execute({
          name: 'Công nghệ phần mềm',
          code: '22.11',
          currentUser: { id: 'student-1', role: 'student' }
        })
      ).rejects.toThrow('Chỉ Giảng viên hoặc Quản trị viên mới có quyền tạo lớp học phần');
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
