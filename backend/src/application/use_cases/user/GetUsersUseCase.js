const { ForbiddenError } = require('../../../domain/errors/DomainError');

class GetUsersUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  /**
   * @param {object} params
   * @param {object} params.currentUser - User executing request
   * @param {string} [params.role]
   * @param {string} [params.status]
   * @param {string} [params.search]
   * @param {number} [params.page=1]
   * @param {number} [params.limit=20]
   */
  async execute({ currentUser, role, status, search, page = 1, limit = 20 }) {
    if (!currentUser || currentUser.role !== 'admin') {
      throw new ForbiddenError('Chỉ Quản trị viên mới có quyền truy cập danh sách người dùng');
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const offset = (pageNum - 1) * limitNum;

    const [users, total] = await Promise.all([
      this.userRepository.findAll({ role, status, search, limit: limitNum, offset }),
      this.userRepository.countAll({ role, status, search })
    ]);

    const sanitizedUsers = users.map(u => ({
      id: u.id,
      _id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      avatar: u.avatar,
      status: u.status,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt
    }));

    return {
      users: sanitizedUsers,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum)
    };
  }
}

module.exports = GetUsersUseCase;
