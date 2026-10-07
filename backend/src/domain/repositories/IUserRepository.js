/**
 * User Repository Interface (Port in Clean Architecture)
 */
class IUserRepository {
  async findById(id) {
    throw new Error('Method not implemented');
  }

  async findByEmail(email) {
    throw new Error('Method not implemented');
  }

  async create(userEntity) {
    throw new Error('Method not implemented');
  }

  async update(id, userEntity) {
    throw new Error('Method not implemented');
  }

  async delete(id) {
    throw new Error('Method not implemented');
  }

  async findAll(filters) {
    throw new Error('Method not implemented');
  }

  async countAll(filters) {
    throw new Error('Method not implemented');
  }
}

module.exports = IUserRepository;
