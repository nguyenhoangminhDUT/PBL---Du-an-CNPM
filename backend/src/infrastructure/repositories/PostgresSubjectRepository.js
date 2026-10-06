const ISubjectRepository = require('../../domain/repositories/ISubjectRepository');
const { Subject, Topic } = require('../../domain/entities/Subject');
const { query } = require('../database/postgres');

class PostgresSubjectRepository extends ISubjectRepository {
  async findAll() {
    const subjectsRes = await query('SELECT * FROM subjects ORDER BY name ASC');
    const topicsRes = await query('SELECT * FROM topics ORDER BY name ASC');

    const topicsBySubjectId = {};
    for (const t of topicsRes.rows) {
      if (!topicsBySubjectId[t.subject_id]) {
        topicsBySubjectId[t.subject_id] = [];
      }
      topicsBySubjectId[t.subject_id].push(
        new Topic({
          id: t.id,
          subjectId: t.subject_id,
          name: t.name,
          description: t.description,
          createdAt: t.created_at
        })
      );
    }

    return subjectsRes.rows.map(s => new Subject({
      id: s.id,
      code: s.code,
      name: s.name,
      description: s.description,
      topics: topicsBySubjectId[s.id] || [],
      createdAt: s.created_at
    }));
  }

  async findById(id) {
    const res = await query('SELECT * FROM subjects WHERE id = $1', [id]);
    if (res.rows.length === 0) return null;
    const s = res.rows[0];

    const topicsRes = await query('SELECT * FROM topics WHERE subject_id = $1 ORDER BY name ASC', [id]);
    const topics = topicsRes.rows.map(t => new Topic({
      id: t.id,
      subjectId: t.subject_id,
      name: t.name,
      description: t.description,
      createdAt: t.created_at
    }));

    return new Subject({
      id: s.id,
      code: s.code,
      name: s.name,
      description: s.description,
      topics,
      createdAt: s.created_at
    });
  }

  async create(subjectEntity) {
    const sql = `
      INSERT INTO subjects (code, name, description)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const res = await query(sql, [subjectEntity.code, subjectEntity.name, subjectEntity.description]);
    const s = res.rows[0];

    return new Subject({
      id: s.id,
      code: s.code,
      name: s.name,
      description: s.description,
      topics: [],
      createdAt: s.created_at
    });
  }
}

module.exports = PostgresSubjectRepository;
