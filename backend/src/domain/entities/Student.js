class Student {
  constructor({
    id,
    userId,
    studentId,
    fullName = null,
    createdAt = new Date(),
    updatedAt = new Date()
  }) {
    this.id = id;
    this.userId = userId;
    this.studentId = (studentId || '').toString().trim();
    this.fullName = fullName ? fullName.trim() : null;
    this.createdAt = createdAt ? new Date(createdAt) : new Date();
    this.updatedAt = updatedAt ? new Date(updatedAt) : new Date();
  }

  toSafeObject() {
    return {
      id: this.id,
      userId: this.userId,
      studentId: this.studentId,
      fullName: this.fullName,
      createdAt: this.createdAt
    };
  }
}

module.exports = Student;
