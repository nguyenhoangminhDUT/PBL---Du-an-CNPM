const Quiz = require('../../../domain/entities/Quiz');
const Question = require('../../../domain/entities/Question');
const { ValidationError } = require('../../../domain/errors/DomainError');

class CreateQuizUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  async execute({
    title,
    description,
    category,
    difficulty,
    subjectId = null,
    topicId = null,
    questions,
    createdBy,
    accessCode,
    startTime,
    endTime,
    shuffleQuestions,
    shuffleOptions,
    isAdaptive = false,
    minQuestions = 8,
    maxQuestions = 15,
    quizType = 'exam',
    timeLimitMinutes,
    isPublished = true
  }) {
    if (!title || !questions || !Array.isArray(questions) || questions.length === 0) {
      throw new ValidationError('Quiz must have a title and at least 1 question');
    }

    const questionEntities = questions.map((q, idx) => {
      return new Question({
        questionText: q.question || q.questionText,
        questionType: q.questionType || 'single_choice',
        options: q.options || [],
        correctAnswerIndex: q.correctAnswer ?? q.correctAnswerIndex ?? 0,
        correctAnswers: q.correctAnswers ?? null,
        explanation: q.explanation || '',
        timeLimitSeconds: q.timeLimit || q.timeLimitSeconds || 30,
        difficulty: q.difficulty || difficulty || 'medium',
        difficultyRating: q.difficultyRating || null,
        imageUrl: q.imageUrl || q.image || null,
        questionOrder: idx + 1
      });
    });

    const newQuiz = new Quiz({
      title: title.trim(),
      description: description?.trim() || '',
      category: category?.trim() || 'General',
      difficulty: difficulty || 'medium',
      subjectId: subjectId || null,
      topicId: topicId || null,
      timeLimitMinutes: Number(timeLimitMinutes) || 0,
      createdBy,
      questions: questionEntities,
      isPublished: isPublished !== false,
      accessCode: accessCode?.trim() || null,
      startTime: startTime ? new Date(startTime) : null,
      endTime: endTime ? new Date(endTime) : null,
      shuffleQuestions: Boolean(shuffleQuestions),
      shuffleOptions: Boolean(shuffleOptions),
      isAdaptive: Boolean(isAdaptive),
      minQuestions: Number(minQuestions) || 8,
      maxQuestions: Number(maxQuestions) || 15,
      quizType: quizType === 'practice' ? 'practice' : 'exam'
    });

    const savedQuiz = await this.quizRepository.create(newQuiz);
    return savedQuiz.toJSON(true);
  }
}

module.exports = CreateQuizUseCase;
