class UserController {
  constructor({
    getUsersUseCase,
    updateUserStatusUseCase,
    updateUserRoleUseCase,
    createUserByAdminUseCase,
    resetPasswordByAdminUseCase
  }) {
    this.getUsersUseCase = getUsersUseCase;
    this.updateUserStatusUseCase = updateUserStatusUseCase;
    this.updateUserRoleUseCase = updateUserRoleUseCase;
    this.createUserByAdminUseCase = createUserByAdminUseCase;
    this.resetPasswordByAdminUseCase = resetPasswordByAdminUseCase;

    this.getUsers = this.getUsers.bind(this);
    this.updateStatus = this.updateStatus.bind(this);
    this.updateRole = this.updateRole.bind(this);
    this.createUser = this.createUser.bind(this);
    this.resetPassword = this.resetPassword.bind(this);
  }

  async createUser(req, res, next) {
    try {
      const { name, email, password, role } = req.body;
      const result = await this.createUserByAdminUseCase.execute({
        name,
        email,
        password,
        role,
        currentUser: req.user
      });
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req, res, next) {
    try {
      const { password } = req.body;
      const result = await this.resetPasswordByAdminUseCase.execute({
        userId: req.params.id,
        newPassword: password,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getUsers(req, res, next) {
    try {
      const { role, status, search, page, limit } = req.query;
      const result = await this.getUsersUseCase.execute({
        currentUser: req.user,
        role,
        status,
        search,
        page,
        limit
      });
      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status } = req.body;
      const result = await this.updateUserStatusUseCase.execute({
        userId: req.params.id,
        status,
        currentUser: req.user
      });
      res.json({
        success: true,
        message: 'Cập nhật trạng thái người dùng thành công',
        user: result
      });
    } catch (error) {
      next(error);
    }
  }

  async updateRole(req, res, next) {
    try {
      const { role } = req.body;
      const result = await this.updateUserRoleUseCase.execute({
        userId: req.params.id,
        role,
        currentUser: req.user
      });
      res.json({
        success: true,
        message: 'Cập nhật vai trò người dùng thành công',
        user: result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
