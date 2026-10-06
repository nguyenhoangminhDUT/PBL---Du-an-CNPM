class SubjectController {
  constructor({ getSubjectsUseCase, createSubjectUseCase }) {
    this.getSubjectsUseCase = getSubjectsUseCase;
    this.createSubjectUseCase = createSubjectUseCase;

    this.getAll = this.getAll.bind(this);
    this.create = this.create.bind(this);
  }

  async getAll(req, res, next) {
    try {
      const subjects = await this.getSubjectsUseCase.execute();
      res.json({ success: true, subjects });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const { code, name, description } = req.body;
      const subject = await this.createSubjectUseCase.execute({ code, name, description });
      res.status(201).json({
        success: true,
        message: 'Subject created successfully',
        subject
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SubjectController;
