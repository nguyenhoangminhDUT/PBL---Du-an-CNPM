const express = require('express');
const multer = require('multer');
const { ACTIONS } = require('../../domain/services/AccessPolicy');
const { aiLimiter } = require('../middlewares/rateLimiter');

// Configure multer in-memory storage for PDF / slide document uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 15 * 1024 * 1024 // 15MB max file size
  }
});

function createAIRoutes({ aiController, authMiddleware }) {
  const router = express.Router();
  const { protect, requirePermission } = authMiddleware;

  // 1. Generate questions by Topic text
  router.post(
    '/generate',
    protect,
    requirePermission(ACTIONS.AI_GENERATE),
    aiLimiter,
    aiController.generate
  );

  // 2. Generate questions directly from uploaded PDF / Slide / Document (RAG)
  router.post(
    '/generate-from-document',
    protect,
    requirePermission(ACTIONS.AI_GENERATE),
    aiLimiter,
    upload.single('file'),
    aiController.generateFromDocument
  );

  // 3. Asynchronous generation job queue (BullMQ / In-Memory Worker) - Returns 202
  router.post(
    '/jobs/generate-async',
    protect,
    requirePermission(ACTIONS.AI_GENERATE),
    upload.single('file'),
    aiController.generateAsync
  );

  // 4. Check status of background generation job
  router.get(
    '/jobs/:jobId',
    protect,
    aiController.getJobStatus
  );

  // 5. Gia sư AI Socratic (Gemini 3.5) phân tích sâu sắc câu hỏi và giải thích lỗi sai
  router.post(
    '/socratic-explain',
    protect,
    aiLimiter,
    aiController.socraticExplain
  );

  return router;
}

module.exports = createAIRoutes;
