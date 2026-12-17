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
    this.forceSubmit = this.forceSubmit.bind(this);
  }

  /**
   * POST /api/results/force-submit
   * Giảng viên / Admin cưỡng chế thu bài trực tiếp từ Trung tâm Giám sát phòng thi (hỗ trợ thu bài hiện trạng hoặc đình chỉ 0đ)
   */
  async forceSubmit(req, res, next) {
    try {
      const { quizId, studentId, disqualify = false, reason } = req.body || {};
      if (!quizId || !studentId) {
        return res.status(400).json({ success: false, message: 'Cần cung cấp đầy đủ quizId và studentId để thu bài.' });
      }

      const quiz = this.quizRepository ? await this.quizRepository.findById(quizId) : null;
      if (!quiz) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy đề thi cần thu bài.' });
      }

      // Kiểm tra phân quyền ABAC: Chỉ Admin, người tạo đề hoặc giảng viên dạy lớp có gán đề mới được cưỡng chế thu bài
      const isAdmin = req.user.role === 'admin';
      let isAuthorizedTeacher = req.user.role === 'teacher' && String(quiz.createdBy) === String(req.user.id);
      if (!isAdmin && !isAuthorizedTeacher && req.user.role === 'teacher' && typeof this.resultRepository.isTeacherAuthorizedForQuiz === 'function') {
        isAuthorizedTeacher = await this.resultRepository.isTeacherAuthorizedForQuiz(req.user.id, quizId);
      }
      if (!isAdmin && !isAuthorizedTeacher) {
        return res.status(403).json({ success: false, message: 'Bạn không có quyền cưỡng chế thu bài đối với đề thi này.' });
      }

      // Đọc bản nháp hiện tại của thí sinh trên máy chủ (đảm bảo thu được bài ngay cả khi thí sinh đã tắt tab/rớt mạng)
      const draft = typeof this.resultRepository.getDraft === 'function'
        ? await this.resultRepository.getDraft(quizId, studentId).catch(() => null)
        : null;

      let existingAttempt = typeof this.resultRepository.findStudentAttempt === 'function'
        ? await this.resultRepository.findStudentAttempt(quizId, studentId).catch(() => null)
        : null;

      let finalResultId = existingAttempt?.id || null;
      if (!existingAttempt) {
        const qCount = Array.isArray(quiz.questions) ? quiz.questions.length : 0;
        const draftAnswers = Array.isArray(draft?.answers) && draft.answers.length === qCount
          ? draft.answers
          : (quiz.questions || []).map(q => {
              if (q.questionType === 'multiple_choice') return [];
              if (q.questionType === 'fill_blank' || q.questionType === 'short_answer') return '';
              return -1;
            });

        const submitted = await this.submitQuizUseCase.execute({
          quizId,
          currentUser: { id: studentId, role: 'student', status: 'active' },
          answers: draftAnswers,
          timeTaken: Number(draft?.elapsed_seconds ?? draft?.elapsedSeconds) || 0,
          tabSwitchCount: Number(draft?.tab_switch_count ?? draft?.tabSwitchCount) || 0
        });
        finalResultId = submitted.id || submitted._id;
      }

      const cleanReason = (reason && String(reason).trim().length >= 5)
        ? String(reason).trim()
        : (disqualify
            ? 'Giám thị cưỡng chế thu bài và đình chỉ thi trực tiếp do vi phạm quy chế phòng thi.'
            : 'Giám thị thực hiện cưỡng chế thu bài trực tiếp từ Trung tâm Giám sát phòng thi.');

      if (disqualify && finalResultId && this.invalidateResultUseCase) {
        await this.invalidateResultUseCase.execute({
          resultId: finalResultId,
          reason: cleanReason,
          currentUser: req.user
        });
      }

      if (typeof this.resultRepository.deleteDraft === 'function') {
        await this.resultRepository.deleteDraft(quizId, studentId).catch(() => {});
      }

      await AuditService.log({
        user: req.user,
        action: disqualify ? 'FORCE_DISQUALIFY_EXAM' : 'FORCE_SUBMIT_EXAM',
        targetType: 'result',
        targetId: finalResultId || quizId,
        details: {
          quizId,
          quizTitle: quiz.title,
          studentId,
          disqualify: Boolean(disqualify),
          reason: cleanReason
        },
        ipAddress: req.ip || '127.0.0.1'
      });

      const commandPayload = {
        quizId,
        quizTitle: quiz.title,
        studentId,
        resultId: finalResultId,
        disqualify: Boolean(disqualify),
        reason: cleanReason,
        proctorName: req.user.name || 'Giảng viên giám thị'
      };
      socketProctoringService.broadcastForceSubmitCommand(commandPayload);

      res.json({
        success: true,
        message: disqualify
          ? 'Đã cưỡng chế thu bài và lập biên bản đình chỉ thi (0 điểm) thành công!'
          : 'Đã cưỡng chế thu bài theo tiến độ hiện tại của thí sinh thành công!',
        resultId: finalResultId,
        command: commandPayload
      });
    } catch (error) {
      next(error);
    }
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
        { header: 'Điểm hệ 10', key: 'scale10', width: 14 },
        { header: 'Số câu đúng', key: 'score', width: 14 },
        { header: 'Tổng câu', key: 'totalQuestions', width: 12 },
        { header: 'Tỷ lệ (%)', key: 'percentage', width: 14 },
        { header: 'Trạng thái quy chế', key: 'statusLabel', width: 22 },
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
        const totalQ = Number(r.totalQuestions) || 0;
        const scale10Val = r.isDisqualified
          ? '0.00'
          : (totalQ > 0 ? ((Number(r.score) || 0) / totalQ * 10).toFixed(2) : (pct / 10).toFixed(2));

        const row = worksheet.addRow({
          stt: idx + 1,
          studentName: r.student?.name || 'Vô danh',
          studentEmail: r.student?.email || '',
          quizTitle: r.quiz?.title || 'Đề thi',
          scale10: scale10Val,
          score: r.score,
          totalQuestions: r.totalQuestions,
          percentage: `${pct}%`,
          statusLabel: r.isDisqualified ? 'ĐÌNH CHỈ (0 ĐIỂM)' : 'Hợp lệ',
          tabSwitchCount: violations > 0 ? `⚠️ ${violations} lần rời tab` : '✓ Nghiêm túc (0)',
          timeTaken: r.timeTakenSeconds || 0,
          completedAt: new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN')
        });

        row.height = 22;
        row.alignment = { vertical: 'middle' };

        // Conditional fill for tab switch violations / disqualifications
        if (violations > 0 || r.isDisqualified) {
          const violationCell = row.getCell('tabSwitchCount');
          violationCell.font = { bold: true, color: { argb: 'FFDC2626' } };
          violationCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFFEE2E2' }
          };
        }
        if (r.isDisqualified) {
          const statusCell = row.getCell('statusLabel');
          statusCell.font = { bold: true, color: { argb: 'FFDC2626' } };
          statusCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFFEE2E2' }
          };
        }

        row.getCell('stt').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('scale10').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('score').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('totalQuestions').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('percentage').alignment = { horizontal: 'center', vertical: 'middle' };
        row.getCell('statusLabel').alignment = { horizontal: 'center', vertical: 'middle' };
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
      const { quizId, answers, flags, currentIdx, elapsedSeconds, tabSwitchCount, reset } = req.body;
      if (!quizId) {
        return res.status(400).json({ success: false, message: 'quizId is required' });
      }
      let allowReset = false;
      if (reset === true && this.quizRepository) {
        const q = await this.quizRepository.findById(quizId).catch(() => null);
        if (q && q.quizType === 'practice') {
          allowReset = true;
        }
      }
      const draft = await this.resultRepository.saveDraft({
        quizId,
        studentId: req.user.id,
        answers: answers || [],
        flags: flags || [],
        currentIdx: currentIdx || 0,
        elapsedSeconds: elapsedSeconds || 0,
        tabSwitchCount: tabSwitchCount || 0,
        reset: allowReset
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
