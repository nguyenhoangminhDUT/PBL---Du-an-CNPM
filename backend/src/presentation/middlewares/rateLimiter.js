/**
 * In-memory sliding window Rate Limiter middleware.
 * Độc lập, không phụ thuộc thư viện ngoài, phù hợp Clean Architecture.
 */
function createRateLimiter({
  windowMs = 60 * 1000,
  max = 30,
  message = 'Quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.',
  keyGenerator = (req) => req.ip || req.connection?.remoteAddress || 'unknown'
} = {}) {
  const requests = new Map();

  return function rateLimiter(req, res, next) {
    // Không rate limit khi chạy unit test để tránh flaky test
    if (process.env.NODE_ENV === 'test') {
      return next();
    }

    const key = keyGenerator(req);
    const now = Date.now();
    const windowStart = now - windowMs;

    let timestamps = requests.get(key) || [];
    // Loại bỏ các mốc thời gian ngoài cửa sổ
    timestamps = timestamps.filter(ts => ts > windowStart);

    if (timestamps.length >= max) {
      const oldest = timestamps[0];
      const retryAfterSeconds = Math.ceil((oldest + windowMs - now) / 1000);
      res.setHeader('Retry-After', retryAfterSeconds);
      return res.status(429).json({
        success: false,
        error: 'TooManyRequests',
        message,
        retryAfterSeconds
      });
    }

    timestamps.push(now);
    requests.set(key, timestamps);

    // Dọn dẹp định kỳ nếu Map quá lớn
    if (requests.size > 10000) {
      for (const [k, tsList] of requests.entries()) {
        const valid = tsList.filter(ts => ts > windowStart);
        if (valid.length === 0) {
          requests.delete(k);
        } else {
          requests.set(k, valid);
        }
      }
    }

    next();
  };
}

module.exports = createRateLimiter;
