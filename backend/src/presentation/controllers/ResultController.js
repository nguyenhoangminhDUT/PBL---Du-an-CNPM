const AuditService = require('../../infrastructure/services/AuditService');
const socketProctoringService = require('../../infrastructure/services/SocketProctoringService');

class ResultController {
  constructor({
    submitQuizUseCase,
    getStudentResultsUseCase,
    getQuizResultsUseCase,
    getResultByIdUseCase,
    getTeacherSubmissionsUseCase,
    updateResultScoreUseCase,
    invalidateResultUseCase,
    resultRepository,
    quizRepository = null
  }) {
    this.submitQuizUseCase = submitQuizUseCase;
    this.getStudentResultsUseCase = getStudentResultsUseCase;
    this.getQuizResultsUseCase = getQuizResultsUseCase;
    this.getResultByIdUseCase = getResultByIdUseCase;
    this.getTeacherSubmissionsUseCase = getTeacherSubmissionsUseCase;
    this.updateResultScoreUseCase = updateResultScoreUseCase;
    this.invalidateResultUseCase = invalidateResultUseCase;
    this.resultRepository = resultRepository;
    this.quizRepository = quizRepository;

    this.submit = this.submit.bind(this);
    this.getMy = this.getMy.bind(this);
    this.getByQuiz = this.getByQuiz.bind(this);
    this.getById = this.getById.bind(this);
    this.getTeacherSubmissions = this.getTeacherSubmissions.bind(this);
    this.updateScore = this.updateScore.bind(this);
    this.invalidate = this.invalidate.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.saveDraft = this.saveDraft.bind(this);
    this.getDraft = this.getDraft.bind(this);
    this.reportViolation = this.reportViolation.bind(this);
  }

  async updateScore(req, res, next) {
    try {
      const { score, newScore, reason } = req.body;
      const resolvedScore = score !== undefined ? score : newScore;
      const result = await this.updateResultScoreUseCase.execute({
        resultId: req.params.id,
        newScore: resolvedScore,
        reason,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async invalidate(req, res, next) {
    try {
      const { reason } = req.body;
      const result = await this.invalidateResultUseCase.execute({
        resultId: req.params.id,
        reason,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async exportExcel(req, res, next) {
    try {
      const ExcelJS = require('exceljs');
      const results = await this.getTeacherSubmissionsUseCase.execute(req.user, { limit: 1000 });

      const workbook = new ExcelJS.Workbook();
      workbook.creator = 'PBL3 AI Exam Platform';
      workbook.created = new Date();

      const worksheet = workbook.addWorksheet('Bảng Điểm & Giám Sát', {
        pageSetup: { paperSize: 9, orientation: 'landscape' }
      });

      // Columns definition
      worksheet.columns = [
        { header: 'STT', key: 'stt', width: 8 },
        { header: 'Họ và tên thí sinh', key: 'studentName', width: 26 },
        { header: 'Email', key: 'studentEmail', width: 28 },
        { header: 'Đề thi', key: 'quizTitle', width: 32 },
        { header: 'Điểm số', key: 'score', width: 12 },
        { header: 'Tổng câu', key: 'totalQuestions', width: 12 },
        { header: 'Tỷ lệ (%)', key: 'percentage', width: 14 },
        { header: 'Giám sát (Lần rời tab)', key: 'tabSwitchCount', width: 24 },
        { header: 'Thời gian làm (giây)', key: 'timeTaken', width: 22 },
        { header: 'Ngày nộp bài', key: 'completedAt', width: 24 }
      ];

      // Header row styling
      const headerRow = worksheet.getRow(1);
      headerRow.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
      headerRow.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF2563EB' }
      };
      headerRow.alignment = { vertical: 'middle', horizontal: 'center' };
      headerRow.height = 28;

      // Add data rows with conditional styling
      results.forEach((r, idx) => {
        const violations = Number(r.tabSwitchCount) || 0;
        const pct = Number(r.percentage) || 0;

        const row = worksheet.addRow({
          stt: idx + 1,
          studentName: r.student?.name || 'Vô danh',
          studentEmail: r.student?.email || '',
          quizTitle: r.quiz?.title || 'Đề thi',
          score: r.score,
          totalQuestions: r.totalQuestions,
          percentage: `${pct}%`,
          tabSwitchCount: violations > 0 ? `⚠️ ${violations} lần rời tab` : '✓ Nghiêm túc (0)',
          timeTaken: r.timeTakenSeconds || 0,
          completedAt: new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN')
        });

        row.height = 22;
        row.alignment = { vertical: 'middle' };

        // Conditional fill for tab switch violations
        if (violations > 0) {
          const violationCell = row.getCell('tabSwitchCount');
          violationCell.font = { bold: true, color: { argb: 'FFDC2626' } };
          violationCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFFEE2E2' }
          };
        }

        row.getCell('stt').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('score').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('totalQuestions').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('percentage').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('tabSwitchCount').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('timeTaken').alignment = { horizontal: 'center', vertical: 'middle' };
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="Bang_Diem_Giam_Sat_${new Date().toISOString().slice(0, 10)}.xlsx"`
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      next(error);
    }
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

      socketProctoringService.broadcastSubmission({
        id: result.id,
        submissionId: result.id,
        quizId,
        studentId: req.user.id,
        studentName: req.user.name,
        studentEmail: req.user.email,
        score: result.score,
        totalQuestions: result.totalQuestions,
        percentage: result.percentage,
        tabSwitchCount: result.tabSwitchCount,
        isDisqualified: result.isDisqualified,
        completedAt: new Date().toISOString()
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
      const teacherFilterId = req.user.role === 'admin' ? null : req.user.id;
      const [results, liveSessions, dbViolations] = await Promise.all([
        this.getTeacherSubmissionsUseCase.execute(req.user, { limit }),
        typeof this.resultRepository.findActiveExamDrafts === 'function'
          ? this.resultRepository.findActiveExamDrafts(teacherFilterId, { withinMinutes: 60 }).catch(() => [])
          : Promise.resolve([]),
        typeof this.resultRepository.findRecentViolations === 'function'
          ? this.resultRepository.findRecentViolations(teacherFilterId, { limit: 25 }).catch(() => [])
          : Promise.resolve([])
      ]);

      // Gộp thêm cảnh báo thời gian thực trong bộ nhớ (nếu thuộc phạm vi của Admin hoặc đề của Giảng viên)
      const memAlerts = socketProctoringService.getRecentAlerts(25);
      const allowedQuizIds = teacherFilterId
        ? new Set([
            ...results.map(r => String(r.quizId || r.quiz?.id || '')),
            ...liveSessions.map(s => String(s.quizId || s.quiz?.id || '')),
            ...dbViolations.map(v => String(v.quizId || ''))
          ])
        : null;

      const mergedViolations = [...dbViolations];
      for (const m of memAlerts) {
        if (allowedQuizIds && !allowedQuizIds.has(String(m.quizId))) continue;
        const exists = mergedViolations.some(v =>
          String(v.studentId) === String(m.studentId) &&
          String(v.quizId) === String(m.quizId) &&
          Number(v.tabSwitchCount) === Number(m.tabSwitchCount)
        );
        if (!exists) mergedViolations.push(m);
      }
      mergedViolations.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));

      res.json({
        success: true,
        results,
        submissions: results,
        liveSessions,
        recentViolations: mergedViolations.slice(0, 25)
      });
    } catch (error) {
      next(error);
    }
  }

  async reportViolation(req, res, next) {
    try {
      const {
        quizId,
        quizTitle,
        tabSwitchCount = 1,
        reason = 'tab_switch',
        isDisqualified = false,
        answers,
        flags,
        currentIdx = 0,
        elapsedSeconds = 0
      } = req.body || {};

      if (!quizId) {
        return res.status(400).json({ success: false, message: 'quizId is required' });
      }

      const cleanTabCount = Math.max(1, Number(tabSwitchCount) || 1);

      // 1. Cập nhật ngay exam_drafts để bảng Giám sát thấy trực tiếp thí sinh đang vi phạm
      if (this.resultRepository && typeof this.resultRepository.saveDraft === 'function') {
        const existingDraft = typeof this.resultRepository.getDraft === 'function'
          ? await this.resultRepository.getDraft(quizId, req.user.id).catch(() => null)
          : null;
        await this.resultRepository.saveDraft({
          quizId,
          studentId: req.user.id,
          answers: Array.isArray(answers) ? answers : (existingDraft?.answers || []),
          flags: Array.isArray(flags) ? flags : (existingDraft?.flags || []),
          currentIdx: typeof currentIdx === 'number' ? currentIdx : (existingDraft?.current_idx || 0),
          elapsedSeconds: typeof elapsedSeconds === 'number' ? elapsedSeconds : (existingDraft?.elapsed_seconds || 0),
          tabSwitchCount: Math.max(cleanTabCount, Number(existingDraft?.tab_switch_count) || 0)
        }).catch(() => {});
      }

      let resolvedTitle = quizTitle;
      if (!resolvedTitle && this.quizRepository) {
        const q = await this.quizRepository.findById(quizId).catch(() => null);
        resolvedTitle = q?.title;
      }

      const alertData = {
        quizId,
        quizTitle: resolvedTitle || 'Bài kiểm tra',
        studentId: req.user.id,
        studentName: req.user.name || req.user.username || 'Thí sinh',
        studentEmail: req.user.email || '',
        tabSwitchCount: cleanTabCount,
        reason,
        isDisqualified: Boolean(isDisqualified),
        timestamp: new Date().toISOString()
      };

      // 2. Lưu vết bền vững vào bảng audit_logs
      await AuditService.log({
        user: req.user,
        action: 'EXAM_VIOLATION',
        targetType: 'quiz',
        targetId: quizId,
        details: alertData,
        ipAddress: req.ip || '127.0.0.1'
      });

      // 3. Phát tức thì qua WebSocket tới tất cả Giảng viên / Admin đang mở màn hình giám sát
      socketProctoringService.recordAndBroadcastViolation(alertData);

      res.json({
        success: true,
        violation: alertData
      });
    } catch (error) {
      next(error);
    }
  }

  async saveDraft(req, res, next) {
    try {
      const { quizId, answers, flags, currentIdx, elapsedSeconds, tabSwitchCount } = req.body;
      if (!quizId) {
        return res.status(400).json({ success: false, message: 'quizId is required' });
      }
      const draft = await this.resultRepository.saveDraft({
        quizId,
        studentId: req.user.id,
        answers: answers || [],
        flags: flags || [],
        currentIdx: currentIdx || 0,
        elapsedSeconds: elapsedSeconds || 0,
        tabSwitchCount: tabSwitchCount || 0
      });
      res.json({
        success: true,
        draft
      });
    } catch (error) {
      next(error);
    }
  }

  async getDraft(req, res, next) {
    try {
      const { quizId } = req.params;
      const draft = await this.resultRepository.getDraft(quizId, req.user.id);
      res.json({
        success: true,
        draft
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ResultController;
