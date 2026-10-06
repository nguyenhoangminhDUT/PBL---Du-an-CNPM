class AuthController {
  constructor({ registerUserUseCase, loginUserUseCase, getCurrentUserUseCase }) {
    this.registerUserUseCase = registerUserUseCase;
    this.loginUserUseCase = loginUserUseCase;
    this.getCurrentUserUseCase = getCurrentUserUseCase;

    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
    this.me = this.me.bind(this);
  }

  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;
      const result = await this.registerUserUseCase.execute({ name, email, password, role });
      res.status(201).json({
        success: true,
        message: 'Account created successfully',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await this.loginUserUseCase.execute({ email, password });
      res.json({
        success: true,
        message: 'Logged in successfully',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async me(req, res, next) {
    try {
      const user = await this.getCurrentUserUseCase.execute(req.user.id);
      res.json({
        success: true,
        user
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;
