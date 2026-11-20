const jwt = require('jsonwebtoken');
const ITokenService = require('../../domain/services/ITokenService');
const env = require('../config/env');

class JwtTokenService extends ITokenService {
  constructor(secret = env.jwt.secret, expiresIn = env.jwt.expiresIn) {
    super();
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  generateToken(payload, options = {}) {
    const expiresIn = options.expiresIn || this.expiresIn;
    return jwt.sign(payload, this.secret, {
      expiresIn
    });
  }

  verifyToken(token) {
    return jwt.verify(token, this.secret);
  }
}

module.exports = JwtTokenService;
