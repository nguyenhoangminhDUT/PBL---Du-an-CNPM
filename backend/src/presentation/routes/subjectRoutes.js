const express = require('express');
const { ACTIONS } = require('../../domain/services/AccessPolicy');

function createSubjectRoutes({ subjectController, authMiddleware }) {
  const router = express.Router();
  const { protect, requirePermission } = authMiddleware;

  router.get('/', protect, requirePermission(ACTIONS.SUBJECT_READ), subjectController.getAll);
  router.post('/', protect, requirePermission(ACTIONS.SUBJECT_MANAGE), subjectController.create);

  return router;
}

module.exports = createSubjectRoutes;
