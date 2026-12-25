const express = require('express');
const { isUuid } = require('../../domain/services/ClassroomValidation');
const { ValidationError } = require('../../domain/errors/DomainError');

function createClassroomRoutes({ classroomController, authMiddleware }) {
  const router = express.Router();
  const { protect, requireRole } = authMiddleware;

  // Yêu cầu đăng nhập
  router.use(protect);
  for (const key of ['id', 'studentId', 'quizId']) {
    router.param(key, (_req, _res, next, id) => {
      if (!isUuid(id)) return next(new ValidationError('Định danh không hợp lệ.'));
      next();
    });
  }

  // Lấy danh sách lớp học phần (GV: các lớp mình phụ trách, SV: các lớp mình tham gia, Admin: toàn bộ)
  router.get('/', classroomController.getAll);

  // Tạo lớp học phần mới (GV hoặc Admin)
  router.post('/', requireRole(['teacher', 'admin']), classroomController.create);

  // Kiểm tra xung đột lịch học, lịch giảng dạy (Realtime pre-check)
  router.get('/check-conflict', requireRole(['teacher', 'admin']), classroomController.checkConflict);
  router.post('/check-conflict', requireRole(['teacher', 'admin']), classroomController.checkConflict);

  // Xem trước dải MSSV & SV học lại
  router.post('/generate-preview', requireRole(['teacher', 'admin']), classroomController.generatePreview);

  // Xem chi tiết lớp học phần
  router.get('/:id', classroomController.getById);

  // Cập nhật lớp học phần
  router.put('/:id', requireRole(['teacher', 'admin']), classroomController.update);

  // Xóa lớp học phần
  router.delete('/:id', requireRole(['teacher', 'admin']), classroomController.delete);

  // Quản lý sinh viên trong lớp học phần
  router.post('/:id/students', requireRole(['teacher', 'admin']), classroomController.addStudent);
  router.post('/:id/students/batch', requireRole(['teacher', 'admin']), classroomController.batchAddStudents);
  // Cấp phát tài khoản tự động (Bulk Provisioning & Sequential Generator)
  router.post('/:id/students/provision', requireRole(['teacher', 'admin']), classroomController.provisionStudents);
  router.delete('/:id/students/:studentId', requireRole(['teacher', 'admin']), classroomController.removeStudent);

  // Quản lý đề thi của lớp học phần
  router.post('/:id/quizzes', requireRole(['teacher', 'admin']), classroomController.assignQuiz);
  router.delete('/:id/quizzes/:quizId', requireRole(['teacher', 'admin']), classroomController.removeQuiz);

  // Bảng điểm tổng hợp của lớp học phần
  router.get('/:id/gradebook', classroomController.getGradebook);

  return router;
}

module.exports = createClassroomRoutes;
