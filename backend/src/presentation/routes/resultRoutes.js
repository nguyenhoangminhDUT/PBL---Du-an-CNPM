const express = require('express');
const { ACTIONS } = require('../../domain/services/AccessPolicy');

function createResultRoutes({ resultController, authMiddleware }) {
  const router = express.Router();
  const { protect, requirePermission } = authMiddleware;

  // Sinh viên nộp bài (ABAC trong use case: đề phải đã phát hành)
  router.post('/submit', protect, requirePermission(ACTIONS.QUIZ_SUBMIT), resultController.submit);

  // Heartbeat & Draft Persistence (Lưu nháp & khôi phục bài thi chống sập nguồn/mất mạng)
  router.post('/draft', protect, resultController.saveDraft);
  router.get('/draft/:quizId', protect, resultController.getDraft);

  // Ghi nhận tức thì sự kiện vi phạm rời tab / mở tiện ích ngoài trong lúc thi (HTTP + WebSocket kép)
  router.post('/proctoring-event', protect, resultController.reportViolation);

  // Sinh viên xem lịch sử của chính mình
  router.get('/my', protect, requirePermission(ACTIONS.RESULT_READ_OWN), resultController.getMy);

  // Bảng điểm của đề (ABAC trong use case: chỉ người tạo đề / admin)
  router.get('/quiz/:quizId', protect, requirePermission(ACTIONS.QUIZ_VIEW_RESULTS), resultController.getByQuiz);

  // Lấy toàn bộ bài nộp & cảnh báo vi phạm cho Giảng viên / Admin
  router.get('/teacher/submissions', protect, requirePermission(ACTIONS.QUIZ_VIEW_RESULTS), resultController.getTeacherSubmissions);

  // Xuất file Excel (.xlsx) báo cáo điểm số & giám sát phòng thi
  router.get('/teacher/export-excel', protect, requirePermission(ACTIONS.QUIZ_VIEW_RESULTS), resultController.exportExcel);

  // Xem chi tiết kết quả bài thi theo ID (có phân quyền sinh viên sở hữu / người tạo đề / admin)
  router.get('/:id', protect, requirePermission(ACTIONS.RESULT_READ_OWN), resultController.getById);

  // Sửa điểm bài thi (Giáo viên lớp mình kèm lý do, Admin tất cả ghi audit log)
  router.patch('/:id/score', protect, requirePermission(ACTIONS.SCORE_UPDATE), resultController.updateScore);

  // Hủy bài thi do gian lận (Giáo viên bài của mình, Admin tất cả)
  router.patch('/:id/invalidate', protect, requirePermission(ACTIONS.QUIZ_INVALIDATE), resultController.invalidate);

  // Cưỡng chế thu bài trực tiếp đối với thí sinh đang làm bài từ màn hình Giám sát (force_submit)
  router.post('/force-submit', protect, requirePermission(ACTIONS.QUIZ_INVALIDATE), resultController.forceSubmit);

  return router;
}

module.exports = createResultRoutes;
