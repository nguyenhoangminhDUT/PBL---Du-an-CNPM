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

  return router;
}

module.exports = createApiRouter;
