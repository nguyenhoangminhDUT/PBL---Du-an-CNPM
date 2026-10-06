const express = require('express');

function createAuthRoutes({ authController, authMiddleware }) {
  const router = express.Router();

  router.post('/register', authController.register);
  router.post('/login', authController.login);
  router.get('/me', authMiddleware.protect, authController.me);

  return router;
}

module.exports = createAuthRoutes;
