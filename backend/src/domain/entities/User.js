const { ValidationError } = require('../errors/DomainError');

class User {
  static ROLES = {
    ADMIN: 'admin',
    TEACHER: 'teacher',
    STUDENT: 'student'
  };

  constructor({
    id,
    name,
    email,
    passwordHash,
    role = User.ROLES.STUDENT,
    avatar = '',
    status = 'active',
    createdAt = new Date(),
    updatedAt = new Date()
  }) {
    this.id = id;
    this.name = name;
    this.email = email?.toLowerCase().trim();
    this.passwordHash = passwordHash;
    this.role = role;
    this.avatar = avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(email || 'user')}`;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static validateEmail(email) {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!email || !emailRegex.test(email)) {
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
    // Only student and teacher can be self-registered; admin MUST NOT be self-registered
    return role === User.ROLES.STUDENT || role === User.ROLES.TEACHER;
  }

  isTeacher() {
    return this.role === User.ROLES.TEACHER || this.role === User.ROLES.ADMIN;
  }

  isAdmin() {
    return this.role === User.ROLES.ADMIN;
  }

  // To safe representation (without sensitive password hash)
  toSafeObject() {
    return {
      id: this.id,
      _id: this.id, // compatibility with frontend _id
      name: this.name,
      email: this.email,
      role: this.role,
      avatar: this.avatar,
      status: this.status,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;
