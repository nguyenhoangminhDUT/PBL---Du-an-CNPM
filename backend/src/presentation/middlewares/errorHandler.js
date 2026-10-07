const { DomainError } = require('../../domain/errors/DomainError');

function errorHandler(err, req, res, _next) {
  if (process.env.NODE_ENV !== 'test') {
    console.error(`[Error] ${req.method} ${req.originalUrl}:`, err.message);
  }

  if (err instanceof DomainError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.name,
      message: err.message
    });
  }

  // Handle standard JSON syntax error
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload format'
    });
  }

  // Fallback 500 error
  const isProd = process.env.NODE_ENV === 'production';
  return res.status(500).json({
    success: false,
    error: 'InternalServerError',
    message: isProd ? 'Đã xảy ra lỗi máy chủ nội bộ. Vui lòng thử lại sau.' : (err.message || 'Internal Server Error')
  });
}

module.exports = errorHandler;
