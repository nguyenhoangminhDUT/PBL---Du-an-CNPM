const express = require('express');

function createUserRoutes({ userController, authMiddleware }) {
  const router = express.Router();
  const { protect, requireRole } = authMiddleware;

  // Tất cả các route quản lý người dùng đều yêu cầu quyền Quản trị viên (admin)
  router.use(protect, requireRole('admin'));

  // Lấy danh sách người dùng có lọc và phân trang
  router.get('/', userController.getUsers);

  // Kích hoạt / Khóa tài khoản người dùng
  router.patch('/:id/status', userController.updateStatus);

  // Đổi vai trò người dùng (student / teacher / admin)
  router.patch('/:id/role', userController.updateRole);

  return router;
}

module.exports = createUserRoutes;
