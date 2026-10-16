const express = require('express');

function createAdaptiveRoutes(container) {
  const router = express.Router();
  const { adaptiveController, authMiddleware } = container;

  // Tất cả các endpoints thi thích ứng đều yêu cầu người dùng đăng nhập
  router.use(authMiddleware.authenticate);

  router.post('/start', adaptiveController.startSession);
  router.post('/answer', adaptiveController.submitAnswer);
  router.get('/session/:id', adaptiveController.getSession);

  return router;
}

module.exports = createAdaptiveRoutes;
