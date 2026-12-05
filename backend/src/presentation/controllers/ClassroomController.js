const SequentialStudentIdGenerator = require('../../domain/services/SequentialStudentIdGenerator');

class ClassroomController {
  constructor({
    getClassroomsUseCase,
    getClassroomDetailUseCase,
    createClassroomUseCase,
    updateClassroomUseCase,
    deleteClassroomUseCase,
    checkScheduleConflictUseCase,
    addStudentToClassroomUseCase,
    batchAddStudentsUseCase,
    provisionStudentsToClassUseCase,
    removeStudentFromClassroomUseCase,
    assignQuizToClassroomUseCase,
    removeQuizFromClassroomUseCase,
    getClassroomGradebookUseCase
  }) {
    this.getClassroomsUseCase = getClassroomsUseCase;
    this.getClassroomDetailUseCase = getClassroomDetailUseCase;
    this.createClassroomUseCase = createClassroomUseCase;
    this.updateClassroomUseCase = updateClassroomUseCase;
    this.deleteClassroomUseCase = deleteClassroomUseCase;
    this.checkScheduleConflictUseCase = checkScheduleConflictUseCase;
    this.addStudentToClassroomUseCase = addStudentToClassroomUseCase;
    this.batchAddStudentsUseCase = batchAddStudentsUseCase;
    this.provisionStudentsToClassUseCase = provisionStudentsToClassUseCase;
    this.removeStudentFromClassroomUseCase = removeStudentFromClassroomUseCase;
    this.assignQuizToClassroomUseCase = assignQuizToClassroomUseCase;
    this.removeQuizFromClassroomUseCase = removeQuizFromClassroomUseCase;
    this.getClassroomGradebookUseCase = getClassroomGradebookUseCase;

    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
    this.checkConflict = this.checkConflict.bind(this);
    this.addStudent = this.addStudent.bind(this);
    this.batchAddStudents = this.batchAddStudents.bind(this);
    this.provisionStudents = this.provisionStudents.bind(this);
    this.generatePreview = this.generatePreview.bind(this);
    this.removeStudent = this.removeStudent.bind(this);
    this.assignQuiz = this.assignQuiz.bind(this);
    this.removeQuiz = this.removeQuiz.bind(this);
    this.getGradebook = this.getGradebook.bind(this);
  }

  async getAll(req, res, next) {
    try {
      const classrooms = await this.getClassroomsUseCase.execute({
        currentUser: req.user
      });
      res.json({
        success: true,
        data: classrooms
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const data = await this.getClassroomDetailUseCase.execute({
        classroomId: req.params.id,
        currentUser: req.user
      });
      res.json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const { name, code, description, semester, academicYear, subjectId, room, schedule } = req.body;
      const classroom = await this.createClassroomUseCase.execute({
        name,
        code,
        description,
        semester,
        academicYear,
        subjectId,
        room,
        schedule,
        currentUser: req.user
      });
      res.status(201).json({
        success: true,
        message: 'Tạo lớp học phần thành công',
        data: classroom
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { name, code, description, semester, academicYear, subjectId, room, schedule } = req.body;
      const updated = await this.updateClassroomUseCase.execute({
        classroomId: req.params.id,
        name,
        code,
        description,
        semester,
        academicYear,
        subjectId,
        room,
        schedule,
        currentUser: req.user
      });
      res.json({
        success: true,
        message: 'Cập nhật lớp học phần thành công',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await this.deleteClassroomUseCase.execute({
        classroomId: req.params.id,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async checkConflict(req, res, next) {
    try {
      const room = req.method === 'GET' ? req.query.room : req.body.room;
      const schedule = req.method === 'GET' ? req.query.schedule : req.body.schedule;
      const semester = req.method === 'GET' ? req.query.semester : req.body.semester;
      const academicYear = req.method === 'GET' ? req.query.academicYear : req.body.academicYear;
      const teacherId = req.method === 'GET' ? req.query.teacherId : req.body.teacherId;
      const excludeClassId = req.method === 'GET' ? req.query.excludeClassId : req.body.excludeClassId;

      const result = await this.checkScheduleConflictUseCase.execute({
        room,
        schedule,
        semester,
        academicYear,
        teacherId,
        excludeClassId,
        currentUser: req.user
      });

      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async addStudent(req, res, next) {
    try {
      const { studentEmail, studentCode, studentId, studentName, studentClass } = req.body;
      const result = await this.addStudentToClassroomUseCase.execute({
        classroomId: req.params.id,
        studentEmail,
        studentCode: studentCode || studentId,
        studentName,
        studentClass,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async batchAddStudents(req, res, next) {
    try {
      const { students } = req.body;
      const result = await this.batchAddStudentsUseCase.execute({
        classroomId: req.params.id,
        studentsList: students,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async provisionStudents(req, res, next) {
    try {
      let { items, startStudentId, count, excludedIds, extraStudentIds } = req.body;
      if ((!items || items.length === 0) && startStudentId && count) {
        items = SequentialStudentIdGenerator.generate({
          startStudentId,
          count,
          excludedIds,
          extraStudentIds
        });
      }
      const result = await this.provisionStudentsToClassUseCase.execute({
        classroomId: req.params.id,
        items,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async generatePreview(req, res, next) {
    try {
      const { startStudentId, count, excludedIds, extraStudentIds } = req.body;
      const items = SequentialStudentIdGenerator.generate({
        startStudentId,
        count,
        excludedIds,
        extraStudentIds
      });
      res.json({
        success: true,
        items,
        count: items.length
      });
    } catch (error) {
      next(error);
    }
  }

  async removeStudent(req, res, next) {
    try {
      const result = await this.removeStudentFromClassroomUseCase.execute({
        classroomId: req.params.id,
        studentId: req.params.studentId,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async assignQuiz(req, res, next) {
    try {
      const { quizId, dueDate } = req.body;
      const result = await this.assignQuizToClassroomUseCase.execute({
        classroomId: req.params.id,
        quizId,
        dueDate,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async removeQuiz(req, res, next) {
    try {
      const result = await this.removeQuizFromClassroomUseCase.execute({
        classroomId: req.params.id,
        quizId: req.params.quizId,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getGradebook(req, res, next) {
    try {
      const gradebook = await this.getClassroomGradebookUseCase.execute({
        classroomId: req.params.id,
        currentUser: req.user
      });
      res.json({
        success: true,
        data: gradebook
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ClassroomController;
