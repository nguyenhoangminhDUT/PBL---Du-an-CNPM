class AIController {
  constructor({ generateQuestionsUseCase }) {
    this.generateQuestionsUseCase = generateQuestionsUseCase;
    this.generate = this.generate.bind(this);
  }

  async generate(req, res, next) {
    try {
      const { topic, count, difficulty } = req.body;
      const result = await this.generateQuestionsUseCase.execute({ topic, count, difficulty });
      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AIController;
