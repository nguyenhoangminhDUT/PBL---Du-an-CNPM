const express = require('express');
const cors = require('cors');
const env = require('./infrastructure/config/env');
const createContainer = require('./container');
const createApiRouter = require('./presentation/routes');
const errorHandler = require('./presentation/middlewares/errorHandler');

function createApp(injectedContainer = null) {
  const container = injectedContainer || createContainer();
  const app = express();

  // Global Middlewares
  app.use(cors({
    origin: env.clientUrl,
    credentials: true
  }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Routes
  app.use('/api', createApiRouter(container));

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
