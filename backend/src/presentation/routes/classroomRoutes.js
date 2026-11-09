const express = require('express');

function createClassroomRoutes({ classroomController, authMiddleware }) {
  const router = express.Router();
  const { protect, requireRole } = authMiddleware;

  // Yêu cầu đăng nhập
  router.use(protect);

  // Lấy danh sách lớp học (SV: lớp của mình, GV: lớp do mình tạo, Admin: tất cả các lớp)
  router.get('/', classroomController.getAll);

  // Tạo lớp học mới (GV hoặc Admin)
  router.post('/', requireRole(['teacher', 'admin']), classroomController.create);

  // Thêm sinh viên vào lớp (GV: lớp mình, Admin: mọi lớp)
  router.post('/:id/students', requireRole(['teacher', 'admin']), classroomController.addStudent);

  return router;
}

module.exports = createClassroomRoutes;
