const bcrypt = require('bcryptjs');
const IPasswordHasher = require('../../domain/services/IPasswordHasher');

class BcryptPasswordHasher extends IPasswordHasher {
  constructor(saltRounds = 12) {
    super();
    this.saltRounds = saltRounds;
  }

  async hash(password) {
    return await bcrypt.hash(password, this.saltRounds);
  }

  async compare(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = BcryptPasswordHasher;
