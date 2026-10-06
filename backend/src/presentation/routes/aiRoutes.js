const express = require('express');
const { ACTIONS } = require('../../domain/services/AccessPolicy');

function createAIRoutes({ aiController, authMiddleware }) {
  const router = express.Router();
  const { protect, requirePermission } = authMiddleware;

  router.post('/generate', protect, requirePermission(ACTIONS.AI_GENERATE), aiController.generate);

  return router;
}

module.exports = createAIRoutes;
