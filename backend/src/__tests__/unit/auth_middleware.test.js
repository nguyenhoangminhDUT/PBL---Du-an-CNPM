const createAuthMiddleware = require('../../presentation/middlewares/authMiddleware');
const { ForbiddenError } = require('../../domain/errors/DomainError');

describe('auth middleware role checks', () => {
  const { requireRole } = createAuthMiddleware({
    userRepository: {},
    tokenService: {}
  });

  it('allows any role in an array of permitted roles', () => {
    const next = jest.fn();
    const middleware = requireRole(['teacher', 'admin']);

    middleware({ user: { role: 'admin' } }, {}, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('rejects roles not in the permitted role list', () => {
    const next = jest.fn();
    const middleware = requireRole(['teacher', 'admin']);

    middleware({ user: { role: 'student' } }, {}, next);

    expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
  });
});
