class AuthController {
  constructor({ registerUserUseCase, loginUserUseCase, getCurrentUserUseCase, changePasswordUseCase, loginWithMicrosoftUseCase }) {
    this.registerUserUseCase = registerUserUseCase;
    this.loginUserUseCase = loginUserUseCase;
    this.getCurrentUserUseCase = getCurrentUserUseCase;
    this.changePasswordUseCase = changePasswordUseCase;
    this.loginWithMicrosoftUseCase = loginWithMicrosoftUseCase;

    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
    this.microsoftLogin = this.microsoftLogin.bind(this);
    this.getMicrosoftLoginUrl = this.getMicrosoftLoginUrl.bind(this);
    this.microsoftCallback = this.microsoftCallback.bind(this);
    this.logout = this.logout.bind(this);
    this.me = this.me.bind(this);
    this.changePassword = this.changePassword.bind(this);
  }

  setTokenCookie(res, token) {
    if (!token) return;
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
  }

  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;
      const result = await this.registerUserUseCase.execute({ name, email, password, role });
      this.setTokenCookie(res, result.token);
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
      this.setTokenCookie(res, result.token);
      res.json({
        success: true,
        message: 'Logged in successfully',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async getMicrosoftLoginUrl(req, res, next) {
    try {
      const redirectUri = req.query.redirectUri || `${req.headers.origin || 'http://localhost:5173'}/auth/microsoft/callback`;
      const state = req.query.state || 'dutquiz_auth_state';
      const url = this.loginWithMicrosoftUseCase.getLoginUrl({ redirectUri, state });
      res.json({
        success: true,
        url
      });
    } catch (error) {
      next(error);
    }
  }

  async microsoftCallback(req, res, next) {
    try {
      const { code, redirectUri } = req.body;
      const result = await this.loginWithMicrosoftUseCase.execute({
        code,
        redirectUri
      });
      this.setTokenCookie(res, result.token);
      res.json({
        success: true,
        message: result.isNewUser
          ? 'Tạo tài khoản và đăng nhập thành công qua Microsoft'
          : 'Đăng nhập thành công qua Microsoft Identity Platform',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async microsoftLogin(req, res, next) {
    try {
      const { email, name, microsoftId, avatar } = req.body;
      const result = await this.loginWithMicrosoftUseCase.execute({
        email,
        name,
        microsoftId,
        avatar
      });
      this.setTokenCookie(res, result.token);
      res.json({
        success: true,
        message: result.isNewUser
          ? 'Tạo tài khoản và đăng nhập thành công qua Microsoft'
          : 'Đăng nhập thành công qua tài khoản Microsoft trường cấp',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  logout(req, res) {
    res.clearCookie('token');
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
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

  async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      const result = await this.changePasswordUseCase.execute({
        userId: req.user.id,
        currentPassword,
        newPassword
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;
