const createAuthMiddleware = require('../../presentation/middlewares/authMiddleware');
const { ForbiddenError, UnauthorizedError } = require('../../domain/errors/DomainError');

describe('auth middleware role checks', () => {
  const { requireRole, requirePermission } = createAuthMiddleware({
    userRepository: {},
    tokenService: {}
  });

  it('allows any role in an array of permitted roles', () => {
    const next = jest.fn();
    const middleware = requireRole(['teacher', 'admin']);

    middleware({ user: { role: 'admin', status: 'active' } }, {}, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('allows multiple string arguments', () => {
    const next = jest.fn();
    const middleware = requireRole('teacher', 'admin');

    middleware({ user: { role: 'teacher', status: 'active' } }, {}, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('handles case-insensitivity in roles', () => {
    const next = jest.fn();
    const middleware = requireRole(['Teacher', 'ADMIN']);

    middleware({ user: { role: 'admin', status: 'active' } }, {}, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('rejects unauthenticated requests with UnauthorizedError', () => {
    const next = jest.fn();
    const middleware = requireRole('admin');

    middleware({}, {}, next);

    expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
  });

  it('rejects locked accounts with ForbiddenError', () => {
    const next = jest.fn();
    const middleware = requireRole('admin');

    middleware({ user: { role: 'admin', status: 'locked' } }, {}, next);

    expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
  });

  it('rejects roles not in the permitted role list', () => {
    const next = jest.fn();
    const middleware = requireRole(['teacher', 'admin']);

    middleware({ user: { role: 'student', status: 'active' } }, {}, next);

    expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
  });

  it('requirePermission rejects unauthenticated requests with UnauthorizedError', () => {
    const next = jest.fn();
    const middleware = requirePermission('quiz:create');

    middleware({}, {}, next);

    expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
  });

  it('protect prioritizes Authorization Bearer header over stale cookie and checks mustChangePassword in DB', async () => {
    const mockTokenService = { verifyToken: jest.fn() };
    const mockUserRepo = { findById: jest.fn() };
    const { protect } = createAuthMiddleware({
      userRepository: mockUserRepo,
      tokenService: mockTokenService
    });

    mockTokenService.verifyToken.mockReturnValue({ id: 'u-full', scope: 'FULL' });
    mockUserRepo.findById.mockResolvedValue({ id: 'u-full', role: 'student', status: 'active', mustChangePassword: false });

    const req = {
      headers: { authorization: 'Bearer fresh.full.jwt' },
      cookies: { token: 'stale.activate.cookie' },
      originalUrl: '/api/results/my'
    };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();

    await protect(req, res, next);

    expect(mockTokenService.verifyToken).toHaveBeenCalledWith('fresh.full.jwt');
    expect(next).toHaveBeenCalledWith();
  });

  it('protect blocks student with mustChangePassword=true even on non-activation routes with 403 ACCOUNT_ACTIVATION_REQUIRED', async () => {
    const mockTokenService = { verifyToken: jest.fn() };
    const mockUserRepo = { findById: jest.fn() };
    const { protect } = createAuthMiddleware({
      userRepository: mockUserRepo,
      tokenService: mockTokenService
    });

    mockTokenService.verifyToken.mockReturnValue({ id: 'u-reset', scope: 'FULL' });
    mockUserRepo.findById.mockResolvedValue({ id: 'u-reset', role: 'student', status: 'active', mustChangePassword: true });

    const req = {
      headers: { authorization: 'Bearer old.full.jwt' },
      originalUrl: '/api/auth/change-password'
    };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      code: 'ACCOUNT_ACTIVATION_REQUIRED'
    }));
    expect(next).not.toHaveBeenCalled();
  });
});
