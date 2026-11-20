const express = require('express');
const createRateLimiter = require('../middlewares/rateLimiter');

function createAuthRoutes({ authController, authMiddleware }) {
  const router = express.Router();

  const loginLimiter = createRateLimiter({
    windowMs: 5 * 60 * 1000,
    max: 15,
    message: 'Quá nhiều lần đăng nhập không thành công. Vui lòng đợi 5 phút trước khi thử lại.'
  });

  const otpLimiter = createRateLimiter({
    windowMs: 5 * 60 * 1000,
    max: 5,
    message: 'Bạn đã yêu cầu gửi mã OTP quá nhiều lần. Vui lòng đợi 5 phút trước khi thử lại.'
  });

  // Đăng ký tự do đã đóng hoàn toàn
  router.post('/register', authController.register);

  router.post('/login', loginLimiter, authController.login);
  router.post('/logout', authController.logout);
  router.get('/me', authMiddleware.protect, authController.me);
  router.put('/change-password', authMiddleware.protect, authController.changePassword);

  // Endpoint kích hoạt tài khoản lần đầu (Anti-Takeover)
  router.post('/send-activation-otp', authMiddleware.protect, otpLimiter, authController.sendActivationOtp);
  router.post('/complete-activation', authMiddleware.protect, authController.completeActivation);

  return router;
}

module.exports = createAuthRoutes;
