const { ValidationError } = require('../errors/DomainError');

class User {
  static ROLES = {
    ADMIN: 'admin',
    TEACHER: 'teacher',
    STUDENT: 'student'
  };

  constructor({
    id,
    name = null,
    email = null,
    username = null,
    studentId = null,
    student_id = null,
    passwordHash,
    role = User.ROLES.STUDENT,
    avatar = '',
    status = 'active',
    mustChangePassword = false,
    must_change_password = false,
    createdAt = new Date(),
    updatedAt = new Date()
  }) {
    this.id = id;
    this.name = name;
    this.email = email ? email.toLowerCase().trim() : null;
    this.username = username ? username.trim() : null;
    this.studentId = (studentId || student_id || username || '').toString().trim() || null;
    this.passwordHash = passwordHash;
    this.role = role ? role.toLowerCase().trim() : User.ROLES.STUDENT;
    this.avatar = avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(this.studentId || this.email || 'user')}`;
    this.status = status;
    this.mustChangePassword = Boolean(mustChangePassword || must_change_password);
    this.createdAt = createdAt ? new Date(createdAt) : new Date();
    this.updatedAt = updatedAt ? new Date(updatedAt) : new Date();
  }

  static validateEmail(email) {
    if (!email) return; // Cho phép null khi tài khoản mới cấp phát tự động
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      throw new ValidationError('Invalid email format');
    }
  }

  static validatePassword(password) {
    if (!password || password.length < 6) {
      throw new ValidationError('Password must be at least 6 characters long');
    }
  }

  static isValidRole(role) {
    return Object.values(User.ROLES).includes(role);
  }

  static canSelfRegister(role) {
    // PUBLIC SELF-REGISTRATION IS REMOVED
    return false;
  }

  isTeacher() {
    return this.role === User.ROLES.TEACHER || this.role === User.ROLES.ADMIN;
  }

  isAdmin() {
    return this.role === User.ROLES.ADMIN;
  }

  isStudent() {
    return this.role === User.ROLES.STUDENT;
  }

  // To safe representation (without sensitive password hash)
  toSafeObject() {
    return {
      id: this.id,
      _id: this.id, // compatibility with frontend _id
      name: this.name,
      fullName: this.name,
      email: this.email,
      username: this.username,
      studentId: this.studentId,
      student_id: this.studentId,
      role: this.role,
      avatar: this.avatar,
      status: this.status,
      mustChangePassword: !!this.mustChangePassword,
      must_change_password: !!this.mustChangePassword,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;
