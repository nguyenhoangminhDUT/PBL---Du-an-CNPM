const express = require('express');
const { ACTIONS } = require('../../domain/services/AccessPolicy');

/**
 * Phân quyền 2 lớp:
 *  - Route (RBAC)    : requirePermission(action) — vai trò có được làm hành động này không?
 *  - Use Case (ABAC) : AccessPolicy.authorize(user, action, quiz) — có phải chủ sở hữu không?
 */
function createQuizRoutes({ quizController, authMiddleware }) {
  const router = express.Router();
  const { protect, requirePermission } = authMiddleware;

  router.get('/', protect, requirePermission(ACTIONS.QUIZ_READ), quizController.getAll);
  router.get('/bank/questions', protect, requirePermission(ACTIONS.QUIZ_CREATE), quizController.getBankQuestions);
  router.get('/my', protect, requirePermission(ACTIONS.QUIZ_LIST_OWN), quizController.getMy);
  router.get('/:id', protect, requirePermission(ACTIONS.QUIZ_READ), quizController.getById);

  router.post('/', protect, requirePermission(ACTIONS.QUIZ_CREATE), quizController.create);
  router.put('/:id', protect, requirePermission(ACTIONS.QUIZ_UPDATE), quizController.update);
  router.delete('/:id', protect, requirePermission(ACTIONS.QUIZ_DELETE), quizController.delete);

  return router;
}

module.exports = createQuizRoutes;
