const rateLimit = require('express-rate-limit');

// Custom factory wrapper using express-rate-limit
function createRateLimiter({
  windowMs = 60 * 1000,
  max = 30,
  message = 'Quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.'
} = {}) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: 'TooManyRequests',
      message
    },
    skip: () => process.env.NODE_ENV === 'test'
  });
}

// 1. General API Rate Limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Quá nhiều yêu cầu từ địa chỉ IP này. Vui lòng thử lại sau 15 phút.'
  },
  skip: () => process.env.NODE_ENV === 'test'
});

// 2. Strict Auth Limiter (Chống Brute-force mật khẩu)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Bạn đã thử đăng nhập quá nhiều lần không thành công. Để bảo vệ tài khoản, vui lòng thử lại sau 15 phút.'
  },
  skip: () => process.env.NODE_ENV === 'test'
});

// 3. AI Cost & Resource Limiter (Chống DoS / lạm dụng API Gemini)
const aiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Tần suất gọi AI quá nhanh. Vui lòng đợi 1 phút trước khi tiếp tục sinh câu hỏi mới.'
  },
  skip: () => process.env.NODE_ENV === 'test'
});

module.exports = createRateLimiter;
module.exports.createRateLimiter = createRateLimiter;
module.exports.apiLimiter = apiLimiter;
module.exports.authLimiter = authLimiter;
module.exports.aiLimiter = aiLimiter;
