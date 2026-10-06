/**
 * Password Hasher Interface (Adapter Pattern port)
 */
class IPasswordHasher {
  async hash(password) {
    throw new Error('Method not implemented');
  }

  async compare(plainPassword, hashedPassword) {
    throw new Error('Method not implemented');
  }
}

module.exports = IPasswordHasher;
