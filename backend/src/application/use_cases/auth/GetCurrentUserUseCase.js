const { NotFoundError } = require('../../../domain/errors/DomainError');

class GetCurrentUserUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  async execute(userId) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    return user.toSafeObject();
  }
}

module.exports = GetCurrentUserUseCase;
