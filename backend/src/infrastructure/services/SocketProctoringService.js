const { Server } = require('socket.io');

class SocketProctoringService {
  constructor() {
    this.io = null;
    this.recentAlerts = [];
    this.maxRecentAlerts = 100;
  }

  _pushRecentAlert(alertData) {
    this.recentAlerts.unshift(alertData);
    if (this.recentAlerts.length > this.maxRecentAlerts) {
      this.recentAlerts.length = this.maxRecentAlerts;
    }
  }

  getRecentAlerts(limit = 30) {
    return this.recentAlerts.slice(0, limit);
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
      socket.on('join_quiz_session', ({ quizId } = {}) => {
        if (quizId) {
          socket.join(`quiz_${quizId}`);
        }
      });

      // 3. Real-time Proctoring Alert: Student switches tab, opens extension, or minimizes window
      socket.on('student_tab_switch', (payload = {}) => {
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

        this.recordAndBroadcastViolation(alertData);
      });

      // 4. Live submission event: Student completes exam
      socket.on('exam_submitted', (payload = {}) => {
        this.broadcastSubmission({
          ...payload,
          timestamp: new Date().toISOString()
        });
      });
    });

    return this.io;
  }

  recordAndBroadcastViolation(alertData) {
    const normalized = {
      ...alertData,
      tabSwitchCount: Number(alertData.tabSwitchCount) || 1,
      isDisqualified: !!alertData.isDisqualified,
      timestamp: alertData.timestamp || new Date().toISOString()
    };

    // Deduplicate identical (studentId, quizId, tabSwitchCount) fired by both Socket + HTTP fallback within 5s
    const duplicate = this.recentAlerts.find(item =>
      String(item.studentId) === String(normalized.studentId) &&
      String(item.quizId) === String(normalized.quizId) &&
      Number(item.tabSwitchCount) === Number(normalized.tabSwitchCount) &&
      Math.abs(new Date(normalized.timestamp).getTime() - new Date(item.timestamp).getTime()) < 5000
    );
    if (duplicate) {
      return duplicate;
    }

    this._pushRecentAlert(normalized);
    if (this.io) {
      this.io.to('proctoring_dashboard').emit('student_violation_alert', normalized);
      if (normalized.quizId) {
        this.io.to(`quiz_${normalized.quizId}`).emit('student_violation_alert', normalized);
      }
    }
    return normalized;
  }

  broadcastViolation(alertData) {
    return this.recordAndBroadcastViolation(alertData);
  }

  broadcastSubmission(subData) {
    if (this.io) {
      this.io.to('proctoring_dashboard').emit('live_submission_created', subData);
    }
  }
}

const socketProctoringService = new SocketProctoringService();
module.exports = socketProctoringService;
