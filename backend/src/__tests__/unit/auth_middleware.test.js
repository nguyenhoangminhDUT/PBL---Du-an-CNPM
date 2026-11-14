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
});
