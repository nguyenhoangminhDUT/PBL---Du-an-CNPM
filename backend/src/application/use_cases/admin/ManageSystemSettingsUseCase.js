const { ForbiddenError, ValidationError } = require('../../../domain/errors/DomainError');
const { query } = require('../../../infrastructure/database/postgres');
const AuditService = require('../../../infrastructure/services/AuditService');

class ManageSystemSettingsUseCase {
  /**
   * Lấy cấu hình hệ thống (ngưỡng gian lận...)
   */
  async getSettings(currentUser) {
    if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'teacher')) {
      throw new ForbiddenError('Chỉ Giảng viên hoặc Quản trị viên mới được xem cấu hình hệ thống');
    }

    const res = await query('SELECT * FROM system_settings');
    const settings = {};
    res.rows.forEach(r => {
      settings[r.key] = r.value;
    });

    return {
      success: true,
      settings: {
        maxCheatThreshold: settings['max_cheat_threshold']?.threshold ?? 3,
        allowTeacherScoreEdit: settings['allow_teacher_score_edit']?.allowed ?? true,
        ...settings
      }
    };
  }

  /**
   * Đặt ngưỡng gian lận mặc định (Chỉ Admin)
   * @param {number} threshold - Số lần rời tab tối đa
   * @param {object} currentUser
   */
  async updateCheatThreshold({ threshold, currentUser }) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên (Admin) mới có quyền thiết lập ngưỡng gian lận mặc định của hệ thống');
    }

    const num = parseInt(threshold, 10);
    if (isNaN(num) || num < 1 || num > 20) {
      throw new ValidationError('Ngưỡng gian lận phải là số nguyên từ 1 đến 20 lần');
    }

    const valueJson = JSON.stringify({ threshold: num });
    const sql = `
      INSERT INTO system_settings (key, value, description, updated_by, updated_at)
      VALUES ('max_cheat_threshold', $1::jsonb, 'Số lần rời tab tối đa trước khi khóa đề', $2, NOW())
      ON CONFLICT (key) DO UPDATE
      SET value = $1::jsonb, updated_by = $2, updated_at = NOW()
      RETURNING *
    `;
    await query(sql, [valueJson, currentUser.id]);

    // Ghi audit log
    await AuditService.log({
      user: currentUser,
      action: 'UPDATE_CHEAT_THRESHOLD',
      targetType: 'system',
      targetId: 'max_cheat_threshold',
      details: {
        newThreshold: num
      }
    });

    return {
      success: true,
      message: `Đã cập nhật ngưỡng gian lận mặc định thành ${num} lần vi phạm`,
      threshold: num
    };
  }
}

module.exports = ManageSystemSettingsUseCase;
