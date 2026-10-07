const express = require('express');
const { ACTIONS } = require('../../domain/services/AccessPolicy');
const createRateLimiter = require('../middlewares/rateLimiter');

function createAIRoutes({ aiController, authMiddleware }) {
  const router = express.Router();
  const { protect, requirePermission } = authMiddleware;

  const aiLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    max: 6,
    message: 'Bạn đang sinh câu hỏi quá nhanh. Vui lòng đợi 1 phút trước khi tiếp tục gọi AI.',
    keyGenerator: (req) => req.user?.id || req.ip
  });

  router.post('/generate', protect, requirePermission(ACTIONS.AI_GENERATE), aiLimiter, aiController.generate);

  return router;
}

module.exports = createAIRoutes;
