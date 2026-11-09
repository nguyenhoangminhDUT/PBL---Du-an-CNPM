class ResultController {
  constructor({
    submitQuizUseCase,
    getStudentResultsUseCase,
    getQuizResultsUseCase,
    getResultByIdUseCase,
    getTeacherSubmissionsUseCase,
    updateResultScoreUseCase,
    invalidateResultUseCase,
    resultRepository
  }) {
    this.submitQuizUseCase = submitQuizUseCase;
    this.getStudentResultsUseCase = getStudentResultsUseCase;
    this.getQuizResultsUseCase = getQuizResultsUseCase;
    this.getResultByIdUseCase = getResultByIdUseCase;
    this.getTeacherSubmissionsUseCase = getTeacherSubmissionsUseCase;
    this.updateResultScoreUseCase = updateResultScoreUseCase;
    this.invalidateResultUseCase = invalidateResultUseCase;
    this.resultRepository = resultRepository;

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
  }

  async updateScore(req, res, next) {
    try {
      const { score, reason } = req.body;
      const result = await this.updateResultScoreUseCase.execute({
        resultId: req.params.id,
        newScore: score,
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
