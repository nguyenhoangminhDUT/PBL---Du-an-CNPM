const { Pool } = require('pg');
const env = require('../config/env');

const isLocal = env.database.connectionString
  ? env.database.connectionString.includes('localhost') || env.database.connectionString.includes('127.0.0.1')
  : env.database.host === 'localhost' || env.database.host === '127.0.0.1';

const poolConfig = env.database.connectionString
  ? {
      connectionString: env.database.connectionString,
      ssl: isLocal ? false : { rejectUnauthorized: false }
    }
  : {
      host: env.database.host,
      port: env.database.port,
      database: env.database.database,
      user: env.database.user,
      password: env.database.password,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000
    };

const pool = new Pool(poolConfig);

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client:', err);
});

const query = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  if (process.env.DEBUG_SQL === 'true') {
    console.log('Executed SQL:', { text, duration: `${duration}ms`, rows: res.rowCount });
  }
  return res;
};

const getClient = async () => {
  return await pool.connect();
};

const checkConnection = async () => {
  try {
    const res = await pool.query('SELECT NOW() as current_time, current_database() as db_name');
    return {
      connected: true,
      time: res.rows[0].current_time,
      database: res.rows[0].db_name
    };
  } catch (error) {
    return {
      connected: false,
      error: error.message
    };
  }
};

module.exports = {
  pool,
  query,
  getClient,
  checkConnection
};
