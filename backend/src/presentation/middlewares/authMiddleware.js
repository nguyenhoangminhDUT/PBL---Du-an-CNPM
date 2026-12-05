const AccessPolicy = require('../../domain/services/AccessPolicy');
const { UnauthorizedError, ForbiddenError } = require('../../domain/errors/DomainError');

function createAuthMiddleware({ userRepository, tokenService }) {
  /** Xác thực (Authentication): giải mã JWT và nạp User entity mới nhất từ DB. */
  const protect = async (req, res, next) => {
    try {
      let token = null;
      // Ưu tiên Bearer token từ session hiện tại của SPA; fallback cookie nếu client không gửi header
      if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
      } else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
      }

      if (!token) {
        throw new UnauthorizedError('No authentication token provided');
      }

      const decoded = tokenService.verifyToken(token);

      // Luôn đọc role/status/mustChangePassword mới nhất từ DB thay vì tin hoàn toàn payload JWT,
      // để việc đổi vai trò, khóa tài khoản hoặc yêu cầu đổi mật khẩu sau reset có hiệu lực ngay lập tức.
      const user = await userRepository.findById(decoded.id);
      if (!user) {
        throw new UnauthorizedError('User account not found');
      }

      if (user.status && user.status !== 'active') {
        throw new ForbiddenError('Tài khoản đã bị khóa hoặc chưa kích hoạt');
      }

      // Chặn các token giới hạn (scope: ACTIVATE_ONLY) hoặc tài khoản đang bị yêu cầu đổi mật khẩu (mustChangePassword)
      // truy cập vào các API nghiệp vụ thông thường trước khi hoàn tất kích hoạt
      if (decoded.scope === 'ACTIVATE_ONLY' || Boolean(user.mustChangePassword)) {
        const path = (req.originalUrl || req.path || '').split('?')[0];
        const isActivationAllowed =
          path.endsWith('/send-activation-otp') ||
          path.endsWith('/complete-activation') ||
          path.endsWith('/me') ||
          path.endsWith('/logout') ||
          (user.role !== 'student' && path.endsWith('/change-password'));
        if (!isActivationAllowed) {
          return res.status(403).json({
            success: false,
            code: 'ACCOUNT_ACTIVATION_REQUIRED',
            message: 'Tài khoản yêu cầu kích hoạt và đổi mật khẩu lần đầu trước khi truy cập hệ thống'
          });
        }
      }

      req.user = user;
      next();
    } catch (err) {
      if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
        return next(new UnauthorizedError('Invalid or expired authentication token'));
      }
      next(err);
    }
  };

  /**
   * RBAC gate ở tầng route: kiểm tra vai trò có quyền thực hiện hành động hay không.
   * Điều kiện ABAC (ví dụ quyền sở hữu đề thi) được kiểm tra tiếp trong Use Case,
   * vì chỉ ở đó mới có tài nguyên (Quiz) cụ thể.
   */
  const requirePermission = (action) => (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Bạn cần đăng nhập để thực hiện thao tác này.'));
    }
    if (!AccessPolicy.hasPermission(req.user, action)) {
      return next(new ForbiddenError(`Bạn không có quyền thực hiện thao tác "${action}"`));
    }
    next();
  };

  /** Giữ lại để tương thích ngược — nên dùng requirePermission. */
  const requireRole = (...roles) => (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Bạn cần đăng nhập để thực hiện thao tác này.'));
    }
    if (req.user.status && req.user.status !== 'active') {
      return next(new ForbiddenError('Tài khoản đã bị khóa hoặc chưa kích hoạt.'));
    }
    const allowedRoles = roles.flat(Infinity).map(r => String(r).toLowerCase());
    const userRole = String(req.user.role || '').toLowerCase();
    if (!allowedRoles.includes(userRole)) {
      return next(new ForbiddenError(`Access denied. Required role: ${allowedRoles.join(' or ')}`));
    }
    next();
  };

  return { protect, requirePermission, requireRole };
}

module.exports = createAuthMiddleware;
