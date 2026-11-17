const express = require('express');
const createRateLimiter = require('../middlewares/rateLimiter');

function createAuthRoutes({ authController, authMiddleware }) {
  const router = express.Router();

  const loginLimiter = createRateLimiter({
    windowMs: 5 * 60 * 1000,
    max: 10,
    message: 'Quá nhiều lần đăng nhập không thành công. Vui lòng đợi 5 phút trước khi thử lại.'
  });

  const registerLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    max: 10,
    message: 'Quá nhiều yêu cầu tạo tài khoản từ thiết bị của bạn. Vui lòng thử lại sau.'
  });

  router.post('/register', registerLimiter, authController.register);
  router.post('/login', loginLimiter, authController.login);
  router.get('/microsoft/url', authController.getMicrosoftLoginUrl);
  router.post('/microsoft/callback', authController.microsoftCallback);
  router.post('/microsoft', loginLimiter, authController.microsoftLogin);
  router.post('/logout', authController.logout);
  router.get('/me', authMiddleware.protect, authController.me);
  router.put('/change-password', authMiddleware.protect, authController.changePassword);

  return router;
}

module.exports = createAuthRoutes;
