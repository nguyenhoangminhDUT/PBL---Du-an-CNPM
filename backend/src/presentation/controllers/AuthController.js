class AuthController {
  constructor({
    registerUserUseCase,
    loginUserUseCase,
    getCurrentUserUseCase,
    changePasswordUseCase,
    sendActivationOtpUseCase,
    completeAccountActivationUseCase
  }) {
    this.registerUserUseCase = registerUserUseCase;
    this.loginUserUseCase = loginUserUseCase;
    this.getCurrentUserUseCase = getCurrentUserUseCase;
    this.changePasswordUseCase = changePasswordUseCase;
    this.sendActivationOtpUseCase = sendActivationOtpUseCase;
    this.completeAccountActivationUseCase = completeAccountActivationUseCase;

    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
    this.logout = this.logout.bind(this);
    this.me = this.me.bind(this);
    this.changePassword = this.changePassword.bind(this);
    this.sendActivationOtp = this.sendActivationOtp.bind(this);
    this.completeActivation = this.completeActivation.bind(this);
  }

  getCookieOptions() {
    const isProd = process.env.NODE_ENV === 'production';
    return {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax'
    };
  }

  setTokenCookie(res, token) {
    if (!token) return;
    res.cookie('token', token, {
      ...this.getCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
  }

  async register(req, res, next) {
    // PUBLIC SELF-REGISTRATION IS REMOVED
    return res.status(403).json({
      success: false,
      message: 'Tính năng tự do đăng ký tài khoản đã được đóng. Tài khoản sinh viên được cấp phát tự động theo danh sách lớp học phần.'
    });
  }

  async login(req, res, next) {
    try {
      const { email, password, studentId, identifier } = req.body;
      const result = await this.loginUserUseCase.execute({
        email,
        password,
        studentId,
        identifier
      });
      this.setTokenCookie(res, result.token);
      res.json({
        success: true,
        message: result.requireActivation ? 'Tài khoản yêu cầu kích hoạt lần đầu' : 'Đăng nhập thành công',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async sendActivationOtp(req, res, next) {
    try {
      const { email } = req.body;
      const result = await this.sendActivationOtpUseCase.execute({
        currentUser: req.user,
        email
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async completeActivation(req, res, next) {
    try {
      const { email, otpCode, newPassword, fullName } = req.body;
      const result = await this.completeAccountActivationUseCase.execute({
        currentUser: req.user,
        email,
        otpCode,
        newPassword,
        fullName
      });
      this.setTokenCookie(res, result.token);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  logout(req, res) {
    res.clearCookie('token', this.getCookieOptions());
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
      if (result.token) {
        this.setTokenCookie(res, result.token);
      }
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;
