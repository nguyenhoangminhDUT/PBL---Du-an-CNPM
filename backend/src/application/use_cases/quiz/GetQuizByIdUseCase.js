const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError, ForbiddenError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class GetQuizByIdUseCase {
  constructor({ quizRepository, resultRepository = null, getCheatThreshold = null }) {
    this.quizRepository = quizRepository;
    this.resultRepository = resultRepository;
    this.getCheatThreshold = getCheatThreshold;
  }

  /**
   * @param {string} id                 - ID đề thi
   * @param {object} currentUser        - { id, role, status }
   * @param {string} providedAccessCode - Mã PIN phòng thi (nếu có)
   * @param {string} mode               - 'practice' (chế độ ôn tập) hoặc 'exam' (thi chính thức)
   */
  async execute(id, currentUser, providedAccessCode, mode = 'exam') {
    const quiz = await this.quizRepository.findById(id);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // ABAC: đề chưa phát hành chỉ người tạo / admin xem được
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_READ, quiz);

    let cheatThreshold = 3;
    if (typeof this.getCheatThreshold === 'function') {
      try {
        const dynamicThreshold = await this.getCheatThreshold();
        if (Number.isInteger(dynamicThreshold) && dynamicThreshold >= 1) cheatThreshold = dynamicThreshold;
      } catch {}
    }

    // ABAC: chỉ người tạo / admin mới thấy đáp án đúng
    const isTeacherOrAdmin = AccessPolicy.can(currentUser, ACTIONS.QUIZ_READ_ANSWERS, quiz);

    const isPracticeQuiz = quiz.quizType === 'practice';
    if (isTeacherOrAdmin || isPracticeQuiz) {
      return {
        ...quiz.toJSON(true),
        cheatThreshold
      };
    }

    // 0. Với Đề thi chính thức (exam): Kiểm tra phân quyền lớp học phần & giới hạn 1 lượt dự thi duy nhất
    if (currentUser?.role === 'student') {
      if (typeof this.quizRepository.checkStudentClassroomAccess === 'function') {
        const hasClassAccess = await this.quizRepository.checkStudentClassroomAccess(quiz.id, currentUser.id);
        if (!hasClassAccess) {
          throw new ForbiddenError('Đề thi chính thức này chỉ dành riêng cho sinh viên thuộc lớp học phần được phân công.');
        }
      }

      if (this.resultRepository && typeof this.resultRepository.findStudentAttempt === 'function') {
        const existingAttempt = await this.resultRepository.findStudentAttempt(quiz.id, currentUser.id);
        if (existingAttempt) {
          const wasDisqualified = Boolean(existingAttempt.is_disqualified ?? existingAttempt.isDisqualified);
          return {
            ...quiz.toJSON(false),
            alreadySubmitted: true,
            existingResultId: existingAttempt.id,
            isDisqualified: wasDisqualified,
            message: wasDisqualified
              ? 'Bài thi chính thức của bạn đã bị đình chỉ và thu bài do vi phạm quy chế. Bạn không thể dự thi lại.'
              : 'Bạn đã hoàn thành và nộp bài kỳ thi chính thức này (mỗi thí sinh chỉ được dự thi 1 lượt duy nhất).',
            questions: []
          };
        }
      }
    }

    const now = new Date();
    // 1. Kiểm tra khung giờ thi (Exam Scheduling)
    if (quiz.startTime && now < new Date(quiz.startTime)) {
      return {
        ...quiz.toJSON(false),
        isScheduled: true,
        isNotStarted: true,
        message: `Kỳ thi chưa mở. Thời gian bắt đầu: ${new Date(quiz.startTime).toLocaleString('vi-VN')}`,
        questions: []
      };
    }

    if (quiz.endTime && now > new Date(quiz.endTime)) {
      return {
        ...quiz.toJSON(false),
        isScheduled: true,
        isEnded: true,
        message: `Kỳ thi đã kết thúc lúc: ${new Date(quiz.endTime).toLocaleString('vi-VN')}`,
        questions: []
      };
    }

    // 2. Kiểm tra mã PIN phòng thi (Access Code)
    if (quiz.accessCode && quiz.accessCode.trim() !== '') {
      const isPinValid = providedAccessCode &&
        String(providedAccessCode).trim().toUpperCase() === quiz.accessCode.trim().toUpperCase();

      if (!isPinValid) {
        return {
          ...quiz.toJSON(false),
          isLocked: true,
          requireAccessCode: true,
          message: 'Đề thi yêu cầu mã PIN phòng thi để truy cập',
          questions: []
        };
      }
    }

    const quizData = {
      ...quiz.toJSON(false),
      cheatThreshold
    };

    // 3. Server-side Seeded Shuffling (Hoán vị động đề thi theo hạt giống)
    if (quiz.shuffleQuestions || quiz.shuffleOptions) {
      const seedString = `${quiz.id}:${currentUser?.id || 'guest'}`;
      let seedInt = 0;
      for (let i = 0; i < seedString.length; i++) {
        seedInt = Math.imul(31, seedInt) + seedString.charCodeAt(i) | 0;
      }

      // Deterministic PRNG Mulberry32
      const createRng = (s) => () => {
        let t = s += 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      const rng = createRng(seedInt);

      let processedQuestions = quizData.questions.map((q, qIdx) => {
        const rawOpts = (q.options || []).map((opt, oIdx) => ({
          text: typeof opt === 'string' ? opt : opt.text,
          origOptIdx: oIdx
        }));

        let finalOpts = [...rawOpts];
        if (quiz.shuffleOptions && finalOpts.length > 1) {
          for (let i = finalOpts.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            [finalOpts[i], finalOpts[j]] = [finalOpts[j], finalOpts[i]];
          }
        }

        return {
          ...q,
          origQIdx: qIdx,
          options: finalOpts.map(o => o.text),
          optionsMap: finalOpts.map(o => o.origOptIdx) // Ánh xạ ngược lại đáp án gốc
        };
      });

      if (quiz.shuffleQuestions && processedQuestions.length > 1) {
        for (let i = processedQuestions.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [processedQuestions[i], processedQuestions[j]] = [processedQuestions[j], processedQuestions[i]];
        }
      }

      quizData.questions = processedQuestions;
      quizData.sessionSeed = Math.abs(seedInt).toString(16);
      quizData.isSeededShuffled = true;
    }

    return quizData;
  }
}

module.exports = GetQuizByIdUseCase;
