const AuditService = require('../../infrastructure/services/AuditService');

class AdminController {
  constructor({ manageSystemSettingsUseCase }) {
    this.manageSystemSettingsUseCase = manageSystemSettingsUseCase;

    this.getAuditLogs = this.getAuditLogs.bind(this);
    this.getSettings = this.getSettings.bind(this);
    this.updateCheatThreshold = this.updateCheatThreshold.bind(this);
    this.updateTeacherScoreEditPolicy = this.updateTeacherScoreEditPolicy.bind(this);
    this.getStats = this.getStats.bind(this);
  }

  /**
   * GET /api/admin/stats
   * Lấy số liệu thống kê tổng hợp toàn hệ thống (chỉ Admin)
   */
  async getStats(req, res, next) {
    try {
      const result = await this.manageSystemSettingsUseCase.getSystemStats(req.user);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/admin/audit-logs
   * Lấy lịch sử kiểm toán của hệ thống (chỉ Admin)
   */
  async getAuditLogs(req, res, next) {
    try {
      const { action, targetType, limit, page } = req.query;
      const logs = await AuditService.getLogs({
        action,
        targetType,
        limit: limit ? parseInt(limit, 10) : 50,
        page: page ? parseInt(page, 10) : 1
      });
      res.json({
        success: true,
        ...logs
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/admin/settings
   * Lấy cấu hình hệ thống
   */
  async getSettings(req, res, next) {
    try {
      const result = await this.manageSystemSettingsUseCase.getSettings(req.user);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/admin/settings/cheat-threshold
   * Cập nhật ngưỡng gian lận mặc định (chỉ Admin)
   */
  async updateCheatThreshold(req, res, next) {
    try {
      const { threshold } = req.body;
      const result = await this.manageSystemSettingsUseCase.updateCheatThreshold({
        threshold,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/admin/settings/teacher-score-edit
   * Bật/tắt quyền cho phép Giảng viên sửa điểm phúc khảo (chỉ Admin)
   */
  async updateTeacherScoreEditPolicy(req, res, next) {
    try {
      const { allowed } = req.body;
      const result = await this.manageSystemSettingsUseCase.updateTeacherScoreEditPolicy({
        allowed,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AdminController;
