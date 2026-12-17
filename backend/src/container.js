// ====================================================================
// DEPENDENCY INJECTION (IoC) CONTAINER & FACTORY PATTERN
// Wires together Domain, Application, Infrastructure, and Presentation
// ====================================================================

// 1. Infrastructure Services & Database
const postgres = require('./infrastructure/database/postgres');
const { query } = require('./infrastructure/database/postgres');
const PostgresUserRepository = require('./infrastructure/repositories/PostgresUserRepository');
const PostgresQuizRepository = require('./infrastructure/repositories/PostgresQuizRepository');
const PostgresResultRepository = require('./infrastructure/repositories/PostgresResultRepository');
const PostgresSubjectRepository = require('./infrastructure/repositories/PostgresSubjectRepository');
const PostgresAdaptiveRepository = require('./infrastructure/repositories/PostgresAdaptiveRepository');

const BcryptPasswordHasher = require('./infrastructure/services/BcryptPasswordHasher');
const JwtTokenService = require('./infrastructure/services/JwtTokenService');
const GeminiAIService = require('./infrastructure/services/GeminiAIService');

// 2. Application Use Cases
const RegisterUserUseCase = require('./application/use_cases/auth/RegisterUserUseCase');
const LoginUserUseCase = require('./application/use_cases/auth/LoginUserUseCase');
const GetCurrentUserUseCase = require('./application/use_cases/auth/GetCurrentUserUseCase');
const ChangePasswordUseCase = require('./application/use_cases/auth/ChangePasswordUseCase');
const SendActivationOtpUseCase = require('./application/use_cases/auth/SendActivationOtpUseCase');
const CompleteAccountActivationUseCase = require('./application/use_cases/auth/CompleteAccountActivationUseCase');

const GetUsersUseCase = require('./application/use_cases/user/GetUsersUseCase');
const UpdateUserStatusUseCase = require('./application/use_cases/user/UpdateUserStatusUseCase');
const UpdateUserRoleUseCase = require('./application/use_cases/user/UpdateUserRoleUseCase');
const CreateUserByAdminUseCase = require('./application/use_cases/user/CreateUserByAdminUseCase');
const ResetPasswordByAdminUseCase = require('./application/use_cases/user/ResetPasswordByAdminUseCase');

const CreateQuizUseCase = require('./application/use_cases/quiz/CreateQuizUseCase');
const GetQuizzesUseCase = require('./application/use_cases/quiz/GetQuizzesUseCase');
const GetQuizByIdUseCase = require('./application/use_cases/quiz/GetQuizByIdUseCase');
const GetTeacherQuizzesUseCase = require('./application/use_cases/quiz/GetTeacherQuizzesUseCase');
const UpdateQuizUseCase = require('./application/use_cases/quiz/UpdateQuizUseCase');
const DeleteQuizUseCase = require('./application/use_cases/quiz/DeleteQuizUseCase');

const StartAdaptiveSessionUseCase = require('./application/use_cases/adaptive/StartAdaptiveSessionUseCase');
const SubmitAdaptiveAnswerUseCase = require('./application/use_cases/adaptive/SubmitAdaptiveAnswerUseCase');
const GetAdaptiveSessionUseCase = require('./application/use_cases/adaptive/GetAdaptiveSessionUseCase');

const SubmitQuizUseCase = require('./application/use_cases/result/SubmitQuizUseCase');
const GetStudentResultsUseCase = require('./application/use_cases/result/GetStudentResultsUseCase');
const GetQuizResultsUseCase = require('./application/use_cases/result/GetQuizResultsUseCase');
const GetResultByIdUseCase = require('./application/use_cases/result/GetResultByIdUseCase');
const GetTeacherSubmissionsUseCase = require('./application/use_cases/result/GetTeacherSubmissionsUseCase');
const UpdateResultScoreUseCase = require('./application/use_cases/result/UpdateResultScoreUseCase');
const InvalidateResultUseCase = require('./application/use_cases/result/InvalidateResultUseCase');

const ManageSystemSettingsUseCase = require('./application/use_cases/admin/ManageSystemSettingsUseCase');
const {
  GetClassroomsUseCase,
  GetClassroomDetailUseCase,
  CreateClassroomUseCase,
  UpdateClassroomUseCase,
  DeleteClassroomUseCase,
  CheckScheduleConflictUseCase,
  AddStudentToClassroomUseCase,
  BatchAddStudentsUseCase,
  RemoveStudentFromClassroomUseCase,
  AssignQuizToClassroomUseCase,
  RemoveQuizFromClassroomUseCase,
  GetClassroomGradebookUseCase
} = require('./application/use_cases/classroom/ClassroomUseCases');
const ProvisionStudentsToClassUseCase = require('./application/use_cases/classroom/ProvisionStudentsToClassUseCase');

const GenerateQuestionsUseCase = require('./application/use_cases/ai/GenerateQuestionsUseCase');

const { GetSubjectsUseCase, CreateSubjectUseCase } = require('./application/use_cases/subject/GetSubjectsUseCase');

// 3. Presentation Controllers & Middlewares
const createAuthMiddleware = require('./presentation/middlewares/authMiddleware');
const AuthController = require('./presentation/controllers/AuthController');
const UserController = require('./presentation/controllers/UserController');
const QuizController = require('./presentation/controllers/QuizController');
const ResultController = require('./presentation/controllers/ResultController');
const AdaptiveController = require('./presentation/controllers/AdaptiveController');
const AIController = require('./presentation/controllers/AIController');
const SubjectController = require('./presentation/controllers/SubjectController');
const AdminController = require('./presentation/controllers/AdminController');
const ClassroomController = require('./presentation/controllers/ClassroomController');

function createContainer() {
  // --- Infrastructure Layer ---
  const userRepository = new PostgresUserRepository();
  const quizRepository = new PostgresQuizRepository();
  const resultRepository = new PostgresResultRepository();
  const subjectRepository = new PostgresSubjectRepository();
  const adaptiveRepository = new PostgresAdaptiveRepository();

  const passwordHasher = new BcryptPasswordHasher(12);
  const tokenService = new JwtTokenService();
  const aiService = new GeminiAIService();

  // --- Application Layer (Use Cases) ---
  const registerUserUseCase = new RegisterUserUseCase({ userRepository, passwordHasher, tokenService });
  const loginUserUseCase = new LoginUserUseCase({ userRepository, passwordHasher, tokenService });
  const getCurrentUserUseCase = new GetCurrentUserUseCase({ userRepository });
  const changePasswordUseCase = new ChangePasswordUseCase({ userRepository, passwordHasher, tokenService });
  const sendActivationOtpUseCase = new SendActivationOtpUseCase({ userRepository });
  const completeAccountActivationUseCase = new CompleteAccountActivationUseCase({ userRepository, tokenService });

  const getUsersUseCase = new GetUsersUseCase({ userRepository });
  const updateUserStatusUseCase = new UpdateUserStatusUseCase({ userRepository });
  const updateUserRoleUseCase = new UpdateUserRoleUseCase({ userRepository });
  const createUserByAdminUseCase = new CreateUserByAdminUseCase({ userRepository, passwordHasher });
  const resetPasswordByAdminUseCase = new ResetPasswordByAdminUseCase({
    userRepository,
    passwordHasher,
    checkStudentInTeacherClass: async (teacherId, studentUserId) => {
      const res = await query(
        `SELECT 1 FROM classroom_students cs
         JOIN classrooms c ON c.id = cs.classroom_id
         WHERE c.teacher_id = $1 AND cs.student_id = $2
         LIMIT 1`,
        [teacherId, studentUserId]
      );
      return res.rows.length > 0;
    }
  });

  // Helper đọc ngưỡng vi phạm quy chế động từ bảng system_settings (có cache ngắn 10 giây)
  let cachedCheatThreshold = { value: 3, expiresAt: 0 };
  const getCheatThreshold = async () => {
    if (Date.now() < cachedCheatThreshold.expiresAt) {
      return cachedCheatThreshold.value;
    }
    try {
      const res = await query("SELECT value FROM system_settings WHERE key = 'max_cheat_threshold' LIMIT 1");
      const raw = res.rows[0]?.value?.threshold;
      const parsed = parseInt(raw, 10);
      const valid = !isNaN(parsed) && parsed >= 1 && parsed <= 20 ? parsed : 3;
      cachedCheatThreshold = { value: valid, expiresAt: Date.now() + 10000 };
      return valid;
    } catch {
      return 3;
    }
  };

  // Helper đọc chính sách cho phép Giảng viên sửa điểm từ bảng system_settings (cache ngắn 10 giây)
  let cachedAllowTeacherScoreEdit = { value: true, expiresAt: 0 };
  const getAllowTeacherScoreEdit = async () => {
    if (Date.now() < cachedAllowTeacherScoreEdit.expiresAt) {
      return cachedAllowTeacherScoreEdit.value;
    }
    try {
      const res = await query("SELECT value FROM system_settings WHERE key = 'allow_teacher_score_edit' LIMIT 1");
      const raw = res.rows[0]?.value?.allowed;
      const valid = raw === undefined ? true : Boolean(raw);
      cachedAllowTeacherScoreEdit = { value: valid, expiresAt: Date.now() + 10000 };
      return valid;
    } catch {
      return true;
    }
  };

  const AuditService = require('./infrastructure/services/AuditService');
  const onAutoDisqualify = async ({ user, quiz, resultId, rawScore, tabSwitchCount, cheatThreshold, reason }) => {
    await AuditService.log({
      user,
      action: 'AUTO_DISQUALIFY_EXAM',
      targetType: 'result',
      targetId: resultId,
      details: {
        quizId: quiz.id,
        quizTitle: quiz.title,
        studentId: user?.id,
        studentName: user?.name,
        studentEmail: user?.email,
        rawScore,
        tabSwitchCount,
        cheatThreshold,
        isDisqualified: true,
        reason
      }
    });
  };

  const createQuizUseCase = new CreateQuizUseCase({ quizRepository });
  const getQuizzesUseCase = new GetQuizzesUseCase({ quizRepository });
  const getQuizByIdUseCase = new GetQuizByIdUseCase({ quizRepository, resultRepository, getCheatThreshold });
  const getTeacherQuizzesUseCase = new GetTeacherQuizzesUseCase({ quizRepository });
  const updateQuizUseCase = new UpdateQuizUseCase({ quizRepository, resultRepository });
  const deleteQuizUseCase = new DeleteQuizUseCase({ quizRepository, resultRepository });

  const submitQuizUseCase = new SubmitQuizUseCase({
    quizRepository,
    resultRepository,
    getCheatThreshold,
    onAutoDisqualify
  });
  const getStudentResultsUseCase = new GetStudentResultsUseCase({ resultRepository });
  const getQuizResultsUseCase = new GetQuizResultsUseCase({ quizRepository, resultRepository });
  const getResultByIdUseCase = new GetResultByIdUseCase({ resultRepository, quizRepository });
  const getTeacherSubmissionsUseCase = new GetTeacherSubmissionsUseCase({ resultRepository });
  const updateResultScoreUseCase = new UpdateResultScoreUseCase({
    resultRepository,
    quizRepository,
    getAllowTeacherScoreEdit
  });
  const invalidateResultUseCase = new InvalidateResultUseCase({ resultRepository, quizRepository });

  const manageSystemSettingsUseCase = new ManageSystemSettingsUseCase();
  const getClassroomsUseCase = new GetClassroomsUseCase();
  const getClassroomDetailUseCase = new GetClassroomDetailUseCase();
  const createClassroomUseCase = new CreateClassroomUseCase();
  const updateClassroomUseCase = new UpdateClassroomUseCase();
  const deleteClassroomUseCase = new DeleteClassroomUseCase();
  const checkScheduleConflictUseCase = new CheckScheduleConflictUseCase();
  const addStudentToClassroomUseCase = new AddStudentToClassroomUseCase();
  const batchAddStudentsUseCase = new BatchAddStudentsUseCase();
  const provisionStudentsToClassUseCase = new ProvisionStudentsToClassUseCase({ userRepository });
  const removeStudentFromClassroomUseCase = new RemoveStudentFromClassroomUseCase();
  const assignQuizToClassroomUseCase = new AssignQuizToClassroomUseCase();
  const removeQuizFromClassroomUseCase = new RemoveQuizFromClassroomUseCase();
  const getClassroomGradebookUseCase = new GetClassroomGradebookUseCase();

  // Adaptive Testing Use Cases
  const startAdaptiveSessionUseCase = new StartAdaptiveSessionUseCase({
    quizRepository,
    adaptiveRepository,
    resultRepository
  });
  const submitAdaptiveAnswerUseCase = new SubmitAdaptiveAnswerUseCase({
    quizRepository,
    adaptiveRepository,
    resultRepository,
    getCheatThreshold
  });
  const getAdaptiveSessionUseCase = new GetAdaptiveSessionUseCase({ adaptiveRepository, quizRepository });

  const generateQuestionsUseCase = new GenerateQuestionsUseCase({ aiService });

  const getSubjectsUseCase = new GetSubjectsUseCase({ subjectRepository });
  const createSubjectUseCase = new CreateSubjectUseCase({ subjectRepository });

  // --- Presentation Layer (Controllers & Middlewares) ---
  const authMiddleware = createAuthMiddleware({ userRepository, tokenService });

  const authController = new AuthController({
    registerUserUseCase,
    loginUserUseCase,
    getCurrentUserUseCase,
    changePasswordUseCase,
    sendActivationOtpUseCase,
    completeAccountActivationUseCase
  });

  const userController = new UserController({
    getUsersUseCase,
    updateUserStatusUseCase,
    updateUserRoleUseCase,
    createUserByAdminUseCase,
    resetPasswordByAdminUseCase
  });

  const quizController = new QuizController({
    getQuizzesUseCase,
    getTeacherQuizzesUseCase,
    getQuizByIdUseCase,
    createQuizUseCase,
    updateQuizUseCase,
    deleteQuizUseCase,
    quizRepository
  });

  const resultController = new ResultController({
    submitQuizUseCase,
    getStudentResultsUseCase,
    getQuizResultsUseCase,
    getResultByIdUseCase,
    getTeacherSubmissionsUseCase,
    updateResultScoreUseCase,
    invalidateResultUseCase,
    resultRepository,
    quizRepository
  });

  const adaptiveController = new AdaptiveController({
    startAdaptiveSessionUseCase,
    submitAdaptiveAnswerUseCase,
    getAdaptiveSessionUseCase
  });

  const aiController = new AIController({
    generateQuestionsUseCase,
    quizRepository
  });

  const subjectController = new SubjectController({
    getSubjectsUseCase,
    createSubjectUseCase
  });

  const adminController = new AdminController({
    manageSystemSettingsUseCase
  });

  const classroomController = new ClassroomController({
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
  });

  return {
    postgres,
    userRepository,
    quizRepository,
    resultRepository,
    subjectRepository,
    adaptiveRepository,
    passwordHasher,
    tokenService,
    aiService,
    authMiddleware,
    authController,
    userController,
    quizController,
    resultController,
    adaptiveController,
    aiController,
    subjectController,
    adminController,
    classroomController
  };
}

module.exports = createContainer;
