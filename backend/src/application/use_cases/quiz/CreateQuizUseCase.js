const Quiz = require('../../../domain/entities/Quiz');
const Question = require('../../../domain/entities/Question');
const { ValidationError } = require('../../../domain/errors/DomainError');

class CreateQuizUseCase {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  async execute({ title, description, category, difficulty, questions, createdBy }) {
    if (!title || !questions || !Array.isArray(questions) || questions.length === 0) {
      throw new ValidationError('Quiz must have a title and at least 1 question');
    }

    const questionEntities = questions.map((q, idx) => {
      return new Question({
        questionText: q.question,
        options: q.options,
        correctAnswerIndex: q.correctAnswer ?? 0,
        explanation: q.explanation || '',
        timeLimitSeconds: q.timeLimit || 30,
        difficulty: q.difficulty || difficulty || 'medium',
        questionOrder: idx + 1
      });
    });

    const newQuiz = new Quiz({
      title: title.trim(),
      description: description?.trim() || '',
      category: category?.trim() || 'General',
      difficulty: difficulty || 'medium',
      createdBy,
      questions: questionEntities,
      isPublished: true
    });

    const savedQuiz = await this.quizRepository.create(newQuiz);
    return savedQuiz.toJSON(true);
  }
}

module.exports = CreateQuizUseCase;
