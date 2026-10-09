class ResultController {
  constructor({
    submitQuizUseCase,
    getStudentResultsUseCase,
    getQuizResultsUseCase,
    getResultByIdUseCase,
    getTeacherSubmissionsUseCase
  }) {
    this.submitQuizUseCase = submitQuizUseCase;
    this.getStudentResultsUseCase = getStudentResultsUseCase;
    this.getQuizResultsUseCase = getQuizResultsUseCase;
    this.getResultByIdUseCase = getResultByIdUseCase;
    this.getTeacherSubmissionsUseCase = getTeacherSubmissionsUseCase;

    this.submit = this.submit.bind(this);
    this.getMy = this.getMy.bind(this);
    this.getByQuiz = this.getByQuiz.bind(this);
    this.getById = this.getById.bind(this);
    this.getTeacherSubmissions = this.getTeacherSubmissions.bind(this);
  }

  async getById(req, res, next) {
    try {
      const result = await this.getResultByIdUseCase.execute(req.params.id, req.user);
      res.json({
        success: true,
        result
      });
    } catch (error) {
      next(error);
    }
  }

  async submit(req, res, next) {
    try {
      const { quizId, answers, timeTaken, tabSwitchCount } = req.body;
      const result = await this.submitQuizUseCase.execute({
        quizId,
        currentUser: req.user,
        answers,
        timeTaken,
        tabSwitchCount: tabSwitchCount || 0
      });
      res.status(201).json({
        success: true,
        result
      });
    } catch (error) {
      next(error);
    }
  }

  async getMy(req, res, next) {
    try {
      const results = await this.getStudentResultsUseCase.execute(req.user.id);
      res.json({
        success: true,
        results
      });
    } catch (error) {
      next(error);
    }
  }

  async getByQuiz(req, res, next) {
    try {
      const results = await this.getQuizResultsUseCase.execute(req.params.quizId, req.user);
      res.json({
        success: true,
        results
      });
    } catch (error) {
      next(error);
    }
  }

  async getTeacherSubmissions(req, res, next) {
    try {
      const limit = parseInt(req.query.limit, 10) || 100;
      const results = await this.getTeacherSubmissionsUseCase.execute(req.user, { limit });
      res.json({
        success: true,
        results
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ResultController;
