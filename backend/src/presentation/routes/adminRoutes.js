const express = require('express');

function createAdminRoutes({ adminController, authMiddleware }) {
  const router = express.Router();
  const { protect, requireRole } = authMiddleware;

  // Tất cả các route quản trị đều yêu cầu đăng nhập và có vai trò admin
  router.use(protect, requireRole('admin'));

  // Lấy thống kê tổng hợp toàn hệ thống
  router.get('/stats', adminController.getStats);

  // Xem audit log toàn hệ thống
  router.get('/audit-logs', adminController.getAuditLogs);

  // Xem cấu hình hệ thống
  router.get('/settings', adminController.getSettings);

  // Đặt ngưỡng gian lận mặc định
  putOrPatch(router, '/settings/cheat-threshold', adminController.updateCheatThreshold);

  // Bật/tắt quyền chỉnh sửa điểm của Giảng viên
  putOrPatch(router, '/settings/teacher-score-edit', adminController.updateTeacherScoreEditPolicy);

  return router;
}

function putOrPatch(router, path, handler) {
  router.put(path, handler);
  router.patch(path, handler);
}

module.exports = createAdminRoutes;
