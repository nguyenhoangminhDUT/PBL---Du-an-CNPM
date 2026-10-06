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
      passwordHash: row.password_hash,
      role: row.role,
      avatar: row.avatar,
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findById(id) {
    const res = await query('SELECT * FROM users WHERE id = $1', [id]);
    return this._mapRowToEntity(res.rows[0]);
  }

  async findByEmail(email) {
    const res = await query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    return this._mapRowToEntity(res.rows[0]);
  }

  async create(userEntity) {
    const sql = `
      INSERT INTO users (name, email, password_hash, role, avatar, status)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const values = [
      userEntity.name,
      userEntity.email,
      userEntity.passwordHash,
      userEntity.role,
      userEntity.avatar,
      userEntity.status || 'active'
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
    if (updates.avatar !== undefined) {
      fields.push(`avatar = $${idx++}`);
      values.push(updates.avatar);
    }
    if (updates.status !== undefined) {
      fields.push(`status = $${idx++}`);
      values.push(updates.status);
    }

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const res = await query(sql, values);
    return this._mapRowToEntity(res.rows[0]);
  }

  async delete(id) {
    await query('DELETE FROM users WHERE id = $1', [id]);
    return true;
  }
}

module.exports = PostgresUserRepository;
