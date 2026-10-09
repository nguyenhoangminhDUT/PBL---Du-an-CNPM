const AccessPolicy = require('../../../domain/services/AccessPolicy');
const { NotFoundError } = require('../../../domain/errors/DomainError');

const { ACTIONS } = AccessPolicy;

class GetQuizByIdUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  /**
   * @param {string} id                 - ID đề thi
   * @param {object} currentUser        - { id, role, status }
   * @param {string} providedAccessCode - Mã PIN học sinh nhập vào (nếu có)
   */
  async execute(id, currentUser, providedAccessCode) {
    const quiz = await this.quizRepository.findById(id);
    if (!quiz) {
      throw new NotFoundError('Không tìm thấy đề thi');
    }

    // ABAC: đề chưa phát hành chỉ người tạo / admin xem được
    AccessPolicy.authorize(currentUser, ACTIONS.QUIZ_READ, quiz);

    // ABAC: chỉ người tạo / admin mới thấy đáp án đúng
    const isTeacherOrAdmin = AccessPolicy.can(currentUser, ACTIONS.QUIZ_READ_ANSWERS, quiz);

    // Giáo viên chủ sở hữu hoặc Admin có toàn quyền xem không bị giới hạn bởi PIN hay giờ thi
    if (isTeacherOrAdmin) {
      return quiz.toJSON(true);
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

    return quiz.toJSON(false);
  }
}

module.exports = GetQuizByIdUseCase;
