const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const env = require('./infrastructure/config/env');
const createContainer = require('./container');
const createApiRouter = require('./presentation/routes');
const errorHandler = require('./presentation/middlewares/errorHandler');
const { apiLimiter } = require('./presentation/middlewares/rateLimiter');

function createApp(injectedContainer = null) {
  const container = injectedContainer || createContainer();
  const app = express();

  // Security Headers Middleware (NFR-01)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Global Middlewares
  const allowedOrigins = env.clientUrl ? env.clientUrl.split(',').map(s => s.trim()) : ['http://localhost:5173'];
  app.use(cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*') || origin.endsWith('.vercel.app') || origin.includes('localhost')) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true
  }));
  app.use(cookieParser());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // API Routes with Global Rate Limiting
  app.use('/api', apiLimiter, createApiRouter(container));

  // Root welcome
  app.get('/', (req, res) => {
    res.json({
      project: 'PBL3 - AI-Powered Quiz and Assessment Platform',
      architecture: 'Clean Architecture (Uncle Bob)',
      database: 'PostgreSQL 16',
      docs: '/api/health'
    });
  });

  // Centralized Error Handler (Domain Error Mapping)
  app.use(errorHandler);

  return { app, container };
}

module.exports = createApp;
