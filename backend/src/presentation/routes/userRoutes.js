const express = require('express');

function createUserRoutes({ userController, authMiddleware }) {
  const router = express.Router();
  const { protect, requireRole } = authMiddleware;

  // Tất cả các route quản lý người dùng đều yêu cầu xác thực
  router.use(protect);

  // Lấy danh sách người dùng có lọc và phân trang (Admin)
  router.get('/', requireRole('admin'), userController.getUsers);

  // Tạo tài khoản người dùng trực tiếp (Admin tạo SV hoặc GV)
  router.post('/', requireRole('admin'), userController.createUser);

  // Kích hoạt / Khóa tài khoản người dùng (Admin)
  router.patch('/:id/status', requireRole('admin'), userController.updateStatus);

  // Đổi vai trò người dùng (student / teacher / admin) (Admin)
  router.patch('/:id/role', requireRole('admin'), userController.updateRole);

  // Reset mật khẩu người dùng (Admin tất cả, GV có thể reset SV lớp mình)
  router.post('/:id/reset-password', requireRole(['admin', 'teacher']), userController.resetPassword);

  return router;
}

module.exports = createUserRoutes;
