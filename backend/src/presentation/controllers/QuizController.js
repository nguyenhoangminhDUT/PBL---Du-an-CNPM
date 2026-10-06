class QuizController {
  constructor({
    getQuizzesUseCase,
    getTeacherQuizzesUseCase,
    getQuizByIdUseCase,
    createQuizUseCase,
    updateQuizUseCase,
    deleteQuizUseCase
  }) {
    this.getQuizzesUseCase = getQuizzesUseCase;
    this.getTeacherQuizzesUseCase = getTeacherQuizzesUseCase;
    this.getQuizByIdUseCase = getQuizByIdUseCase;
    this.createQuizUseCase = createQuizUseCase;
    this.updateQuizUseCase = updateQuizUseCase;
    this.deleteQuizUseCase = deleteQuizUseCase;

    this.getAll = this.getAll.bind(this);
    this.getMy = this.getMy.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async getAll(req, res, next) {
    try {
      const { category, difficulty, search } = req.query;
      const quizzes = await this.getQuizzesUseCase.execute({ category, difficulty, search });
      res.json({ success: true, quizzes });
    } catch (error) {
      next(error);
    }
  }

  async getMy(req, res, next) {
    try {
      const quizzes = await this.getTeacherQuizzesUseCase.execute(req.user);
      res.json({ success: true, quizzes });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const quiz = await this.getQuizByIdUseCase.execute(req.params.id, req.user);
      res.json({ success: true, quiz });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const { title, description, category, difficulty, questions } = req.body;
      const quiz = await this.createQuizUseCase.execute({
        title,
        description,
        category,
        difficulty,
        questions,
        createdBy: req.user.id
      });
      res.status(201).json({
        success: true,
        message: 'Quiz created successfully!',
        quiz
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const quiz = await this.updateQuizUseCase.execute(req.params.id, req.user, req.body);
      res.json({
        success: true,
        message: 'Quiz updated successfully!',
        quiz
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await this.deleteQuizUseCase.execute(req.params.id, req.user);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = QuizController;
