const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env'), override: true });

function sanitizeGeminiApiKey(key) {
  if (!key || typeof key !== 'string') return '';
  const trimmed = key.trim();
  if (
    trimmed === 'HOANG_MINH_API_KEY' ||
    trimmed === 'your_gemini_api_key' ||
    trimmed === 'your_api_key_here' ||
    trimmed.length < 20
  ) {
    return '';
  }
  return trimmed;
}

const env = {
  port: parseInt(process.env.PORT, 10) || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',

  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    database: process.env.DB_NAME || 'pbl_quiz_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres_password',
    connectionString: process.env.DATABASE_URL
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secret_key_pbl3_2026',
    expiresIn: process.env.JWT_EXPIRE || '7d'
  },

  gemini: {
    apiKey: sanitizeGeminiApiKey(process.env.GEMINI_API_KEY)
  }
};

if (env.nodeEnv === 'production' && (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'fallback_secret_key_pbl3_2026')) {
  console.error('[SECURITY WARNING] In production, JWT_SECRET must be explicitly configured in .env!');
}

module.exports = env;
