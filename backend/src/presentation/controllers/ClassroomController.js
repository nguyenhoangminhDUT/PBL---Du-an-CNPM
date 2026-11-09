class ClassroomController {
  constructor({ createClassroomUseCase, addStudentToClassroomUseCase, getClassroomsUseCase }) {
    this.createClassroomUseCase = createClassroomUseCase;
    this.addStudentToClassroomUseCase = addStudentToClassroomUseCase;
    this.getClassroomsUseCase = getClassroomsUseCase;

    this.create = this.create.bind(this);
    this.addStudent = this.addStudent.bind(this);
    this.getAll = this.getAll.bind(this);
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

  async create(req, res, next) {
    try {
      const { name, code, description } = req.body;
      const classroom = await this.createClassroomUseCase.execute({
        name,
        code,
        description,
        currentUser: req.user
      });
      res.status(201).json({
        success: true,
        message: 'Tạo lớp học thành công',
        data: classroom
      });
    } catch (error) {
      next(error);
    }
  }

  async addStudent(req, res, next) {
    try {
      const { studentEmail, studentId } = req.body;
      const result = await this.addStudentToClassroomUseCase.execute({
        classroomId: req.params.id,
        studentEmail,
        studentId,
        currentUser: req.user
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ClassroomController;
