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

  /**
   * Bật/tắt quyền cho phép Giảng viên sửa điểm bài thi (Chỉ Admin)
   */
  async updateTeacherScoreEditPolicy({ allowed, currentUser }) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên (Admin) mới có quyền thay đổi chính sách chỉnh sửa điểm');
    }
    const boolVal = Boolean(allowed);
    const valueJson = JSON.stringify({ allowed: boolVal });
    await query(
      `INSERT INTO system_settings (key, value, description, updated_by, updated_at)
       VALUES ('allow_teacher_score_edit', $1::jsonb, 'Cho phép giảng viên sửa điểm có ghi lý do', $2, NOW())
       ON CONFLICT (key) DO UPDATE
       SET value = $1::jsonb, updated_by = $2, updated_at = NOW()`,
      [valueJson, currentUser.id]
    );

    await AuditService.log({
      user: currentUser,
      action: 'UPDATE_SCORE_EDIT_POLICY',
      targetType: 'system',
      targetId: 'allow_teacher_score_edit',
      details: { allowed: boolVal }
    });

    return {
      success: true,
      message: boolVal
        ? 'Đã cho phép Giảng viên chỉnh sửa điểm phúc khảo (kèm lý do bắt buộc).'
        : 'Đã khóa quyền chỉnh sửa điểm của Giảng viên (chỉ Admin mới được sửa điểm).',
      allowed: boolVal
    };
  }

  /**
   * Lấy tổng quan số liệu thống kê toàn hệ thống (Chỉ Admin)
   * Phục vụ trang tổng quan điều hành và báo cáo quản trị
   */
  async getSystemStats(currentUser) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên mới có quyền xem thống kê toàn hệ thống');
    }

    const [userStats, quizStats, resultStats, classroomStats, auditStats] = await Promise.all([
      query(`
        SELECT 
          COUNT(*)::int as total_users,
          COUNT(CASE WHEN role = 'student' THEN 1 END)::int as total_students,
          COUNT(CASE WHEN role = 'teacher' THEN 1 END)::int as total_teachers,
          COUNT(CASE WHEN role = 'admin' THEN 1 END)::int as total_admins,
          COUNT(CASE WHEN status = 'active' THEN 1 END)::int as active_users,
          COUNT(CASE WHEN status != 'active' THEN 1 END)::int as locked_users
        FROM users
      `).catch(() => ({ rows: [{ total_users: 0, total_students: 0, total_teachers: 0, total_admins: 0, active_users: 0, locked_users: 0 }] })),
      query(`
        SELECT 
          COUNT(*)::int as total_quizzes,
          COUNT(CASE WHEN is_published = true THEN 1 END)::int as published_quizzes,
          COUNT(CASE WHEN is_published = false THEN 1 END)::int as draft_quizzes,
          COUNT(CASE WHEN quiz_type = 'exam' THEN 1 END)::int as exam_quizzes,
          COUNT(CASE WHEN quiz_type = 'practice' THEN 1 END)::int as practice_quizzes
        FROM quizzes
      `).catch(() => ({ rows: [{ total_quizzes: 0, published_quizzes: 0, draft_quizzes: 0, exam_quizzes: 0, practice_quizzes: 0 }] })),
      query(`
        SELECT 
          COUNT(*)::int as total_submissions,
          COUNT(CASE WHEN is_disqualified = true THEN 1 END)::int as disqualified_submissions,
          COUNT(CASE WHEN tab_switch_count > 0 THEN 1 END)::int as violation_submissions,
          COALESCE(ROUND(AVG(percentage)), 0)::int as average_score
        FROM quiz_results
      `).catch(() => ({ rows: [{ total_submissions: 0, disqualified_submissions: 0, violation_submissions: 0, average_score: 0 }] })),
      query(`
        SELECT COUNT(*)::int as total_classrooms FROM classrooms
      `).catch(() => ({ rows: [{ total_classrooms: 0 }] })),
      query(`
        SELECT COUNT(*)::int as total_audit_logs FROM audit_logs
      `).catch(() => ({ rows: [{ total_audit_logs: 0 }] }))
    ]);

    return {
      success: true,
      stats: {
        users: userStats.rows[0],
        quizzes: quizStats.rows[0],
        submissions: resultStats.rows[0],
        classrooms: classroomStats.rows[0],
        auditLogs: auditStats.rows[0]
      }
    };
  }
}

module.exports = ManageSystemSettingsUseCase;
