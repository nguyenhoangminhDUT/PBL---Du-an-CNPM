const { query } = require('../database/postgres');

class AuditService {
  /**
   * Ghi log thao tác quan trọng vào bảng audit_logs
   */
  static async log({
    user,
    action,
    targetType,
    targetId = null,
    details = {},
    ipAddress = '127.0.0.1'
  }) {
    try {
      const sql = `
        INSERT INTO audit_logs (
          user_id, user_name, user_role, action, target_type, target_id, details, ip_address
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `;
      const isUuid = (id) => typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
      const validUserId = isUuid(user?.id) ? user.id : null;
      const params = [
        validUserId,
        user?.name || user?.email || (user?.id ? String(user.id) : 'Hệ thống'),
        user?.role || 'system',
        action,
        targetType,
        targetId ? String(targetId) : null,
        JSON.stringify(details || {}),
        ipAddress || '127.0.0.1'
      ];
      const res = await query(sql, params);
      return res.rows[0];
    } catch (err) {
      console.warn('⚠️ Lỗi khi ghi Audit Log:', err.message);
      return null;
    }
  }

  /**
   * Lấy danh sách audit log có phân trang và lọc
   */
  static async getLogs({ action, targetType, limit = 50, page = 1 } = {}) {
    const offset = (Math.max(1, page) - 1) * limit;
    let sql = `SELECT * FROM audit_logs WHERE 1=1`;
    const params = [];
    let idx = 1;

    if (action) {
      sql += ` AND action = $${idx++}`;
      params.push(action);
    }
    if (targetType) {
      sql += ` AND target_type = $${idx++}`;
      params.push(targetType);
    }

    sql += ` ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx++}`;
    const countWhereParams = [...params];
    let countSql = `SELECT COUNT(*) as total FROM audit_logs WHERE 1=1`;
    let cIdx = 1;
    if (action) countSql += ` AND action = $${cIdx++}`;
    if (targetType) countSql += ` AND target_type = $${cIdx++}`;

    params.push(limit, offset);

    const res = await query(sql, params);
    const countRes = await query(countSql, countWhereParams);
    const total = parseInt(countRes.rows[0]?.total || 0, 10);

    return {
      logs: res.rows,
      total,
      page,
      limit
    };
  }
}

module.exports = AuditService;
