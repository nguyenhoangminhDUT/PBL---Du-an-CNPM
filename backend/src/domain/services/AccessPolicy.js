/**
 * ====================================================================
 * ACCESS POLICY — Mô hình phân quyền lai RBAC + ABAC
 * ====================================================================
 *
 * Quyết định truy cập được đánh giá qua 3 lớp, theo thứ tự:
 *
 *   1. SUBJECT CHECK (thuộc tính người dùng)
 *      - Phải đăng nhập, tài khoản phải ở trạng thái 'active'.
 *
 *   2. RBAC (Role-Based Access Control)
 *      - Admin   : toàn quyền (wildcard '*'), bỏ qua mọi điều kiện ABAC.
 *      - Teacher : được phép thực hiện nhóm hành động quản lý đề thi.
 *      - Student : được phép xem đề đã phát hành, làm bài, xem kết quả của mình.
 *
 *   3. ABAC (Attribute-Based Access Control)
 *      - Điều kiện dựa trên thuộc tính của tài nguyên, ví dụ:
 *        Teacher chỉ được Sửa/Xóa đề thi KHI User.ID == Quiz.CreatedBy.
 *
 * Lớp này thuộc tầng Domain: không phụ thuộc Express, PostgreSQL hay JWT.
 * Có thể kiểm thử độc lập bằng unit test thuần.
 */
const { ForbiddenError, UnauthorizedError } = require('../errors/DomainError');

const ROLES = Object.freeze({
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student'
});

const ACTIONS = Object.freeze({
  // Quản lý đề thi & câu hỏi
  QUIZ_CREATE: 'quiz:create',
  QUIZ_LIST_OWN: 'quiz:list_own',
  QUIZ_READ: 'quiz:read',
  QUIZ_READ_ANSWERS: 'quiz:read_answers',
  QUIZ_UPDATE: 'quiz:update',
  QUIZ_DELETE: 'quiz:delete',
  QUIZ_SUBMIT: 'quiz:submit',
  QUIZ_VIEW_RESULTS: 'quiz:view_results',
  QUIZ_INVALIDATE: 'quiz:invalidate', // Hủy bài thi do gian lận (GV đề của mình, Admin tất cả)

  // Điểm số & Nhật ký gian lận
  SCORE_UPDATE: 'score:update', // Sửa điểm (GV đề/lớp mình có lý do, Admin tất cả ghi audit log)
  CHEAT_LOG_VIEW: 'cheat_log:view', // Xem log gian lận (GV đề của mình, Admin tất cả)
  CHEAT_THRESHOLD_MANAGE: 'cheat_threshold:manage', // Đặt ngưỡng gian lận mặc định (Chỉ Admin)
  AUDIT_LOG_VIEW: 'audit_log:view', // Xem audit log hệ thống (Chỉ Admin)

  // Lớp học
  CLASS_CREATE: 'class:create', // Tạo lớp học (GV, Admin)
  CLASS_ADD_STUDENT: 'class:add_student', // Thêm SV vào lớp (GV lớp mình, Admin mọi lớp)
  CLASS_VIEW: 'class:view', // Xem danh sách lớp học

  // Quản lý tài khoản
  USER_CREATE: 'user:create', // Tạo tài khoản sinh viên/giáo viên (Admin)
  USER_LOCK: 'user:lock', // Tạo/khóa tài khoản giáo viên/sinh viên (Admin)
  USER_CHANGE_ROLE: 'user:change_role', // Đổi vai trò người dùng (Admin)
  USER_RESET_PASSWORD: 'user:reset_password', // Reset mật khẩu (Admin tất cả, GV lớp mình)

  // Nghiệp vụ chung
  RESULT_READ_OWN: 'result:read_own',
  AI_GENERATE: 'ai:generate',
  SUBJECT_READ: 'subject:read',
  SUBJECT_MANAGE: 'subject:manage'
});

// --------------------------------------------------------------------
// 1) RBAC — Ma trận Vai trò → Quyền
// --------------------------------------------------------------------
const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.ADMIN]: ['*'],
  [ROLES.TEACHER]: [
    ACTIONS.QUIZ_CREATE,
    ACTIONS.QUIZ_LIST_OWN,
    ACTIONS.QUIZ_READ,
    ACTIONS.QUIZ_READ_ANSWERS,
    ACTIONS.QUIZ_UPDATE,
    ACTIONS.QUIZ_DELETE,
    ACTIONS.QUIZ_SUBMIT,
    ACTIONS.QUIZ_VIEW_RESULTS,
    ACTIONS.QUIZ_INVALIDATE,
    ACTIONS.SCORE_UPDATE,
    ACTIONS.CHEAT_LOG_VIEW,
    ACTIONS.CLASS_CREATE,
    ACTIONS.CLASS_ADD_STUDENT,
    ACTIONS.CLASS_VIEW,
    ACTIONS.USER_RESET_PASSWORD,
    ACTIONS.RESULT_READ_OWN,
    ACTIONS.AI_GENERATE,
    ACTIONS.SUBJECT_READ
  ],
  [ROLES.STUDENT]: [
    ACTIONS.QUIZ_READ,
    ACTIONS.QUIZ_SUBMIT,
    ACTIONS.RESULT_READ_OWN,
    ACTIONS.SUBJECT_READ,
    ACTIONS.CLASS_VIEW
  ]
});

// --------------------------------------------------------------------
// Helpers đọc thuộc tính (attribute) của tài nguyên
// --------------------------------------------------------------------
const getOwnerId = (quiz) => {
  if (!quiz) return null;
  const createdBy = quiz.createdBy;
  if (createdBy && typeof createdBy === 'object') return createdBy.id || createdBy._id || null;
  return createdBy ?? null;
};

const isOwner = (user, quiz) => {
  const ownerId = getOwnerId(quiz);
  return ownerId != null && String(ownerId) === String(user.id);
};

const getQuestionCount = (quiz) =>
  Array.isArray(quiz?.questions) ? quiz.questions.length : Number(quiz?.questionCount) || 0;

// --------------------------------------------------------------------
// 2) ABAC — Điều kiện thuộc tính cho từng hành động
//    Mỗi rule trả về null nếu được phép, hoặc chuỗi lý do nếu bị từ chối.
// --------------------------------------------------------------------
const OWNER_ONLY_REASON =
  'Chỉ giảng viên tạo đề thi (User.ID == Quiz.CreatedBy) hoặc Quản trị viên mới có quyền thực hiện thao tác này.';

const ABAC_RULES = Object.freeze({
  [ACTIONS.QUIZ_UPDATE]: ({ user, resource }) =>
    isOwner(user, resource) ? null : OWNER_ONLY_REASON,

  [ACTIONS.QUIZ_DELETE]: ({ user, resource }) =>
    isOwner(user, resource) ? null : OWNER_ONLY_REASON,

  [ACTIONS.QUIZ_READ_ANSWERS]: ({ user, resource }) =>
    isOwner(user, resource) ? null : 'Chỉ người tạo đề mới được xem đáp án trước khi làm bài.',

  [ACTIONS.QUIZ_VIEW_RESULTS]: ({ user, resource }) =>
    isOwner(user, resource) ? null : 'Chỉ người tạo đề mới được xem bảng điểm của đề thi này.',

  // Đề chưa phát hành (bản nháp) chỉ người tạo mới xem được
  [ACTIONS.QUIZ_READ]: ({ user, resource }) =>
    resource?.isPublished || isOwner(user, resource) ? null : 'Đề thi chưa được phát hành.',

  [ACTIONS.QUIZ_SUBMIT]: ({ user, resource }) => {
    if (!resource?.isPublished && !isOwner(user, resource) && user?.role !== ROLES.ADMIN) {
      return 'Đề thi chưa được phát hành, không thể nộp bài.';
    }
    if (getQuestionCount(resource) === 0) return 'Đề thi chưa có câu hỏi nào.';
    return null;
  },

  [ACTIONS.QUIZ_INVALIDATE]: ({ user, resource }) =>
    isOwner(user, resource) ? null : 'Chỉ người tạo đề thi này hoặc Quản trị viên mới có quyền hủy bài thi do gian lận.',

  [ACTIONS.SCORE_UPDATE]: ({ user, resource }) =>
    isOwner(user, resource) ? null : 'Chỉ giảng viên phụ trách đề thi này hoặc Quản trị viên mới có quyền chỉnh sửa điểm.',

  [ACTIONS.CHEAT_LOG_VIEW]: ({ user, resource }) =>
    isOwner(user, resource) ? null : 'Chỉ giảng viên tạo đề hoặc Quản trị viên mới được xem nhật ký gian lận của bài thi này.',

  [ACTIONS.CLASS_ADD_STUDENT]: ({ user, resource }) => {
    if (!resource) return null;
    const isClassTeacher = resource.teacherId && String(resource.teacherId) === String(user.id);
    return isClassTeacher ? null : 'Giáo viên chỉ được thêm sinh viên vào lớp học do chính mình phụ trách.';
  }
});

class AccessPolicy {
  /**
   * Đánh giá quyền truy cập và trả về lý do chi tiết.
   * @param {object} user     - { id, role, status }
   * @param {string} action   - một giá trị trong ACTIONS
   * @param {object} resource - tài nguyên (Quiz, Result...) nếu có
   * @returns {{ allowed: boolean, reason: string|null, layer: string }}
   */
  static evaluate(user, action, resource = null) {
    // Lớp 1: Thuộc tính chủ thể
    if (!user || !user.id) {
      return { allowed: false, reason: 'Bạn cần đăng nhập để thực hiện thao tác này.', layer: 'AUTHN' };
    }
    if (user.status && user.status !== 'active') {
      return { allowed: false, reason: 'Tài khoản đã bị khóa hoặc chưa kích hoạt.', layer: 'SUBJECT' };
    }

    // Lớp 2: RBAC
    const permissions = ROLE_PERMISSIONS[user.role] || [];
    if (permissions.includes('*')) {
      return { allowed: true, reason: null, layer: 'RBAC_ADMIN' };
    }
    if (!permissions.includes(action)) {
      return {
        allowed: false,
        reason: `Vai trò "${user.role}" không có quyền "${action}".`,
        layer: 'RBAC'
      };
    }

    // Lớp 3: ABAC (chỉ áp dụng khi có tài nguyên cụ thể)
    const rule = ABAC_RULES[action];
    if (rule && resource) {
      const denyReason = rule({ user, resource });
      if (denyReason) return { allowed: false, reason: denyReason, layer: 'ABAC' };
    }

    return { allowed: true, reason: null, layer: rule && resource ? 'ABAC' : 'RBAC' };
  }

  static can(user, action, resource = null) {
    return AccessPolicy.evaluate(user, action, resource).allowed;
  }

  /** Ném lỗi nếu không có quyền — dùng trong Use Case. */
  static authorize(user, action, resource = null) {
    const decision = AccessPolicy.evaluate(user, action, resource);
    if (!decision.allowed) {
      if (decision.layer === 'AUTHN') throw new UnauthorizedError(decision.reason);
      throw new ForbiddenError(decision.reason);
    }
    return decision;
  }

  /** Chỉ kiểm tra RBAC (không cần tài nguyên) — dùng ở tầng route. */
  static hasPermission(user, action) {
    return AccessPolicy.evaluate(user, action, null).allowed;
  }

  static isOwner(user, quiz) {
    return Boolean(user) && isOwner(user, quiz);
  }
}

AccessPolicy.ROLES = ROLES;
AccessPolicy.ACTIONS = ACTIONS;
AccessPolicy.ROLE_PERMISSIONS = ROLE_PERMISSIONS;

module.exports = AccessPolicy;
