const { Server } = require('socket.io');

function parseCookieToken(cookieHeader = '') {
  if (!cookieHeader || typeof cookieHeader !== 'string') return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...rest] = part.trim().split('=');
    if (k === 'token' && rest.length > 0) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}

class SocketProctoringService {
  constructor() {
    this.io = null;
    this.tokenService = null;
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

  _extractUserFromHandshake(socket) {
    if (!this.tokenService || typeof this.tokenService.verifyToken !== 'function') {
      return null;
    }
    try {
      const authToken = socket.handshake?.auth?.token;
      const headerAuth = socket.handshake?.headers?.authorization;
      const bearerToken = headerAuth && headerAuth.startsWith('Bearer ')
        ? headerAuth.slice(7).trim()
        : null;
      const cookieToken = parseCookieToken(socket.handshake?.headers?.cookie);
      const rawToken = authToken || bearerToken || cookieToken;
      if (!rawToken) return null;
      return this.tokenService.verifyToken(rawToken);
    } catch {
      return null;
    }
  }

  initialize(httpServer, corsOrigin, { tokenService = null } = {}) {
    this.tokenService = tokenService;
    this.io = new Server(httpServer, {
      cors: {
        origin: (origin, callback) => callback(null, true),
        credentials: true
      }
    });

    this.io.use((socket, next) => {
      socket.user = this._extractUserFromHandshake(socket);
      next();
    });

    this.io.on('connection', (socket) => {
      // 1. Chỉ Giảng viên hoặc Quản trị viên đã xác thực JWT mới được phép tham gia phòng giám sát toàn cục
      socket.on('join_proctoring_dashboard', () => {
        const role = socket.user?.role;
        if (this.tokenService && role !== 'teacher' && role !== 'admin') {
          socket.emit('proctoring_auth_error', {
            message: 'Chỉ Giảng viên hoặc Quản trị viên mới được phép truy cập kênh giám sát phòng thi.'
          });
          return;
        }
        socket.join('proctoring_dashboard');
      });

      // 2. Thí sinh tham gia phòng phiên thi cụ thể để nhận lệnh điều phối/thu bài trực tiếp
      socket.on('join_quiz_session', ({ quizId } = {}) => {
        if (quizId) {
          socket.join(`quiz_${quizId}`);
          if (socket.user?.id) {
            socket.join(`quiz_${quizId}_student_${socket.user.id}`);
          }
        }
      });

      // 3. Real-time Proctoring Alert: Student switches tab, opens extension, or minimizes window
      socket.on('student_tab_switch', (payload = {}) => {
        const verifiedId = socket.user?.id || payload.studentId;
        const alertData = {
          quizId: payload.quizId,
          quizTitle: payload.quizTitle || 'Bài kiểm tra',
          studentId: verifiedId,
          studentName: payload.studentName || 'Thí sinh',
          studentEmail: payload.studentEmail || socket.user?.email || '',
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
          studentId: socket.user?.id || payload.studentId,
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

  broadcastForceSubmitCommand(commandData) {
    if (this.io && commandData?.quizId) {
      this.io.to(`quiz_${commandData.quizId}`).emit('force_submit_command', commandData);
      this.io.to('proctoring_dashboard').emit('live_submission_created', {
        ...commandData,
        forced: true,
        timestamp: new Date().toISOString()
      });
    }
  }
}

const socketProctoringService = new SocketProctoringService();
module.exports = socketProctoringService;
