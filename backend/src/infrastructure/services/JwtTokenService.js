const jwt = require('jsonwebtoken');
const ITokenService = require('../../domain/services/ITokenService');
const env = require('../config/env');

class JwtTokenService extends ITokenService {
  constructor(secret = env.jwt.secret, expiresIn = env.jwt.expiresIn) {
    super();
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  generateToken(payload) {
    return jwt.sign(payload, this.secret, {
      expiresIn: this.expiresIn
    });
  }

  verifyToken(token) {
    return jwt.verify(token, this.secret);
  }
}

module.exports = JwtTokenService;
