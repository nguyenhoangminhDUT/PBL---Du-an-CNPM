const { Subject } = require('../../../domain/entities/Subject');
const { ValidationError } = require('../../../domain/errors/DomainError');

class GetSubjectsUseCase {
  constructor({ subjectRepository }) {
    this.subjectRepository = subjectRepository;
  }

  async execute() {
    const subjects = await this.subjectRepository.findAll();
    return subjects.map(s => s.toJSON());
  }
}

class CreateSubjectUseCase {
  constructor({ subjectRepository }) {
    this.subjectRepository = subjectRepository;
  }

  async execute({ code, name, description }) {
    if (!code || !name) {
      throw new ValidationError('Subject code and name are required');
    }

    const subject = new Subject({
      code: code.trim().toUpperCase(),
      name: name.trim(),
      description: description?.trim() || ''
    });

    const saved = await this.subjectRepository.create(subject);
    return saved.toJSON();
  }
}

module.exports = {
  GetSubjectsUseCase,
  CreateSubjectUseCase
};
