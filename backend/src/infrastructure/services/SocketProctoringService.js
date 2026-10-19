const { Server } = require('socket.io');

class SocketProctoringService {
  constructor() {
    this.io = null;
  }

  initialize(httpServer, corsOrigin) {
    this.io = new Server(httpServer, {
      cors: {
        origin: (origin, callback) => callback(null, true),
        credentials: true
      }
    });

    this.io.on('connection', (socket) => {
      // 1. Teacher/Admin joins live proctoring dashboard
      socket.on('join_proctoring_dashboard', () => {
        socket.join('proctoring_dashboard');
      });

      // 2. Student joins a specific quiz room
      socket.on('join_quiz_session', ({ quizId }) => {
        if (quizId) {
          socket.join(`quiz_${quizId}`);
        }
      });

      // 3. Real-time Proctoring Alert: Student switches tab, opens extension, or minimizes window
      socket.on('student_tab_switch', (payload) => {
        const alertData = {
          quizId: payload.quizId,
          quizTitle: payload.quizTitle || 'Bài kiểm tra',
          studentId: payload.studentId,
          studentName: payload.studentName || 'Thí sinh',
          studentEmail: payload.studentEmail || '',
          tabSwitchCount: Number(payload.tabSwitchCount) || 1,
          reason: payload.reason || 'tab_switch',
          isDisqualified: !!payload.isDisqualified,
          timestamp: new Date().toISOString()
        };

        // Broadcast immediately to all teachers on dashboard and specific quiz room
        this.io.to('proctoring_dashboard').emit('student_violation_alert', alertData);
        if (payload.quizId) {
          this.io.to(`quiz_${payload.quizId}`).emit('student_violation_alert', alertData);
        }
      });

      // 4. Live submission event: Student completes exam
      socket.on('exam_submitted', (payload) => {
        this.io.to('proctoring_dashboard').emit('live_submission_created', {
          ...payload,
          timestamp: new Date().toISOString()
        });
      });
    });

    return this.io;
  }

  broadcastViolation(alertData) {
    if (this.io) {
      this.io.to('proctoring_dashboard').emit('student_violation_alert', alertData);
    }
  }
}

const socketProctoringService = new SocketProctoringService();
module.exports = socketProctoringService;
