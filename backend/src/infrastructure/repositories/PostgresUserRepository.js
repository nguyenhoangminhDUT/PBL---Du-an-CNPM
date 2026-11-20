const IUserRepository = require('../../domain/repositories/IUserRepository');
const User = require('../../domain/entities/User');
const { query } = require('../database/postgres');

class PostgresUserRepository extends IUserRepository {
  _mapRowToEntity(row) {
    if (!row) return null;
    return new User({
      id: row.id,
      name: row.name,
      email: row.email,
      username: row.username,
      studentId: row.student_id,
      passwordHash: row.password_hash,
      role: row.role,
      avatar: row.avatar,
      status: row.status,
      mustChangePassword: row.must_change_password,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findById(id) {
    const res = await query('SELECT * FROM users WHERE id = $1', [id]);
    return this._mapRowToEntity(res.rows[0]);
  }

  async findByEmail(email) {
    if (!email) return null;
    const res = await query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    return this._mapRowToEntity(res.rows[0]);
  }

  async findByStudentId(studentId) {
    if (!studentId) return null;
    const cleanId = String(studentId).trim();
    const res = await query('SELECT * FROM users WHERE student_id = $1 OR username = $1', [cleanId]);
    return this._mapRowToEntity(res.rows[0]);
  }

  async findByIdentifier(identifier) {
    if (!identifier) return null;
    const clean = String(identifier).trim();
    if (clean.includes('@')) {
      return this.findByEmail(clean);
    }
    const res = await query(`
      SELECT * FROM users 
      WHERE student_id = $1 OR username = $1 OR LOWER(email) = LOWER($1)
    `, [clean]);
    return this._mapRowToEntity(res.rows[0]);
  }

  async create(userEntity) {
    const sql = `
      INSERT INTO users (name, email, username, student_id, password_hash, role, avatar, status, must_change_password)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;
    const values = [
      userEntity.name,
      userEntity.email || null,
      userEntity.username || userEntity.studentId || null,
      userEntity.studentId || userEntity.username || null,
      userEntity.passwordHash,
      userEntity.role || 'student',
      userEntity.avatar,
      userEntity.status || 'active',
      Boolean(userEntity.mustChangePassword)
    ];
    const res = await query(sql, values);
    return this._mapRowToEntity(res.rows[0]);
  }

  async update(id, updates) {
    const fields = [];
    const values = [];
    let idx = 1;

    if (updates.name !== undefined) {
      fields.push(`name = $${idx++}`);
      values.push(updates.name);
    }
    if (updates.email !== undefined) {
      fields.push(`email = $${idx++}`);
      values.push(updates.email ? updates.email.toLowerCase().trim() : null);
    }
    if (updates.username !== undefined) {
      fields.push(`username = $${idx++}`);
      values.push(updates.username);
    }
    if (updates.studentId !== undefined || updates.student_id !== undefined) {
      fields.push(`student_id = $${idx++}`);
      values.push(updates.studentId || updates.student_id);
    }
    if (updates.mustChangePassword !== undefined || updates.must_change_password !== undefined) {
      fields.push(`must_change_password = $${idx++}`);
      values.push(Boolean(updates.mustChangePassword ?? updates.must_change_password));
    }
    if (updates.avatar !== undefined) {
      fields.push(`avatar = $${idx++}`);
      values.push(updates.avatar);
    }
    if (updates.status !== undefined) {
      fields.push(`status = $${idx++}`);
      values.push(updates.status);
    }
    if (updates.role !== undefined) {
      fields.push(`role = $${idx++}`);
      values.push(updates.role);
    }
    if (updates.passwordHash !== undefined || updates.password_hash !== undefined) {
      fields.push(`password_hash = $${idx++}`);
      values.push(updates.passwordHash || updates.password_hash);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);

    if (fields.length === 1) return this.findById(id);

    values.push(id);
    const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const res = await query(sql, values);
    return this._mapRowToEntity(res.rows[0]);
  }

  async delete(id) {
    await query('DELETE FROM users WHERE id = $1', [id]);
    return true;
  }

  async findAll({ role, status, search, limit = 50, offset = 0 } = {}) {
    const conditions = [];
    const values = [];
    let idx = 1;

    if (role) {
      conditions.push(`role = $${idx++}`);
      values.push(role);
    }
    if (status) {
      conditions.push(`status = $${idx++}`);
      values.push(status);
    }
    if (search && search.trim()) {
      conditions.push(`(name ILIKE $${idx} OR email ILIKE $${idx} OR student_id ILIKE $${idx} OR username ILIKE $${idx})`);
      values.push(`%${search.trim()}%`);
      idx++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    values.push(limit, offset);
    const sql = `
      SELECT * FROM users
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${idx++} OFFSET $${idx++}
    `;

    const res = await query(sql, values);
    return res.rows.map(row => this._mapRowToEntity(row));
  }

  async countAll({ role, status, search } = {}) {
    const conditions = [];
    const values = [];
    let idx = 1;

    if (role) {
      conditions.push(`role = $${idx++}`);
      values.push(role);
    }
    if (status) {
      conditions.push(`status = $${idx++}`);
      values.push(status);
    }
    if (search && search.trim()) {
      conditions.push(`(name ILIKE $${idx} OR email ILIKE $${idx} OR student_id ILIKE $${idx} OR username ILIKE $${idx})`);
      values.push(`%${search.trim()}%`);
      idx++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT COUNT(*) as total FROM users ${whereClause}`;
    const res = await query(sql, values);
    return parseInt(res.rows[0]?.total || 0, 10);
  }
}

module.exports = PostgresUserRepository;
