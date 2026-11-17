const express = require('express');

const createAuthRoutes = require('./authRoutes');
const createQuizRoutes = require('./quizRoutes');
const createResultRoutes = require('./resultRoutes');
const createAdaptiveRoutes = require('./adaptiveRoutes');
const createAIRoutes = require('./aiRoutes');
const createSubjectRoutes = require('./subjectRoutes');
const createUserRoutes = require('./userRoutes');
const createAdminRoutes = require('./adminRoutes');
const createClassroomRoutes = require('./classroomRoutes');

function createApiRouter(container) {
  const router = express.Router();

  router.use('/auth', createAuthRoutes(container));
  router.use('/users', createUserRoutes(container));
  router.use('/quizzes', createQuizRoutes(container));
  router.use('/results', createResultRoutes(container));
  router.use('/adaptive', createAdaptiveRoutes(container));
  router.use('/ai', createAIRoutes(container));
  router.use('/subjects', createSubjectRoutes(container));
  router.use('/admin', createAdminRoutes(container));
  router.use('/classrooms', createClassroomRoutes(container));

  // Health check endpoint
  router.get('/health', async (req, res) => {
    const dbStatus = await container.postgres.checkConnection();
    res.json({
      status: 'ok',
      service: 'PBL AI Quiz & Exam Platform API',
      architecture: 'Clean Architecture (Domain, Application, Infrastructure, Presentation)',
      database: {
        engine: 'PostgreSQL',
        connected: dbStatus.connected,
        dbName: dbStatus.database || null
      },
      timestamp: new Date().toISOString()
    });
  });

  // Concurrency & High-Availability Metrics endpoint (Trụ cột 6)
  router.get('/system/concurrency-stats', async (req, res) => {
    const cacheService = require('../../infrastructure/services/CacheService');
    const autoSaveBatchBuffer = require('../../infrastructure/services/AutoSaveBatchBuffer');
    const memUsage = process.memoryUsage();

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      platform: {
        nodeVersion: process.version,
        uptimeSeconds: Math.round(process.uptime()),
        memory: {
          heapUsedMB: (memUsage.heapUsed / 1024 / 1024).toFixed(2),
          heapTotalMB: (memUsage.heapTotal / 1024 / 1024).toFixed(2),
          rssMB: (memUsage.rss / 1024 / 1024).toFixed(2)
        }
      },
      cacheLayer: cacheService.getStats(),
      autoSaveBuffer: autoSaveBatchBuffer.getStats(),
      concurrencyEngine: {
        activeWorkers: 1,
        adaptiveTestingMode: 'Active (Rasch 1PL / Dynamic Elo)',
        webSocketProctoring: 'Active (Socket.io Real-time)'
      }
    });
  });

  return router;
}

module.exports = createApiRouter;
