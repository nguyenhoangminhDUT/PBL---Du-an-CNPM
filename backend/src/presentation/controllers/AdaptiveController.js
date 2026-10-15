class AdaptiveController {
  constructor({ startAdaptiveSessionUseCase, submitAdaptiveAnswerUseCase, getAdaptiveSessionUseCase }) {
    this.startAdaptiveSessionUseCase = startAdaptiveSessionUseCase;
    this.submitAdaptiveAnswerUseCase = submitAdaptiveAnswerUseCase;
    this.getAdaptiveSessionUseCase = getAdaptiveSessionUseCase;
  }

  startSession = async (req, res, next) => {
    try {
      const { quizId, accessCode } = req.body;
      const result = await this.startAdaptiveSessionUseCase.execute({
        quizId,
        currentUser: req.user,
        providedAccessCode: accessCode
      });
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  };

  submitAnswer = async (req, res, next) => {
    try {
      const { sessionId, questionId, selectedAnswer, timeTaken, tabSwitchCount } = req.body;
      const result = await this.submitAdaptiveAnswerUseCase.execute({
        sessionId,
        questionId,
        selectedAnswer,
        timeTaken,
        tabSwitchCount,
        currentUser: req.user
      });
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  };

  getSession = async (req, res, next) => {
    try {
      const { id } = req.params;
      const result = await this.getAdaptiveSessionUseCase.execute({
        sessionId: id,
        currentUser: req.user
      });
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  };
}

module.exports = AdaptiveController;
