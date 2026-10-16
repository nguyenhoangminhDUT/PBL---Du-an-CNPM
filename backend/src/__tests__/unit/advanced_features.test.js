const Question = require('../../domain/entities/Question');
const SubmitQuizUseCase = require('../../application/use_cases/result/SubmitQuizUseCase');
const GetQuizByIdUseCase = require('../../application/use_cases/quiz/GetQuizByIdUseCase');
const backgroundJobQueue = require('../../infrastructure/services/BackgroundJobQueue');
const SemanticRAGService = require('../../infrastructure/services/SemanticRAGService');
const semanticRAGService = new SemanticRAGService();
const llmJudgeService = require('../../infrastructure/services/LLMJudgeService');

describe('Advanced Technical Features Unit Tests', () => {

  describe('1. Polymorphic Question Entity', () => {
    test('should validate single_choice question with options', () => {
      const q = new Question({
        questionText: 'Clean Architecture belongs to which domain?',
        questionType: Question.TYPES.SINGLE_CHOICE,
        options: ['Layered', 'Spaghetti', 'Monolith', 'None'],
        correctAnswerIndex: 0
      });
      expect(q.questionType).toBe('single_choice');
      expect(q.correctAnswerIndex).toBe(0);
      expect(q.toJSON().questionType).toBe('single_choice');
    });

    test('should validate multiple_choice question with correctAnswers array', () => {
      const q = new Question({
        questionText: 'Select all SOLID principles:',
        questionType: Question.TYPES.MULTIPLE_CHOICE,
        options: ['Single Responsibility', 'Open-Closed', 'Random Choice', 'Liskov Substitution'],
        correctAnswers: [0, 1, 3]
      });
      expect(q.questionType).toBe('multiple_choice');
      expect(Array.isArray(q.correctAnswers)).toBe(true);
      expect(q.correctAnswers).toEqual([0, 1, 3]);
    });

    test('should validate true_false question with predefined options', () => {
      const q = new Question({
        questionText: 'PostgreSQL 16 supports JSONB data types.',
        questionType: Question.TYPES.TRUE_FALSE,
        options: ['Đúng', 'Sai'],
        correctAnswerIndex: 0
      });
      expect(q.questionType).toBe('true_false');
      expect(q.options).toHaveLength(2);
    });

    test('should validate fill_blank question without requiring 4 options', () => {
      const q = new Question({
        questionText: 'In OOP, hiding internal data is called _______.',
        questionType: Question.TYPES.FILL_BLANK,
        options: [],
        correctAnswers: ['encapsulation', 'đóng gói']
      });
      expect(q.questionType).toBe('fill_blank');
      expect(q.correctAnswers).toContain('encapsulation');
    });

    test('should validate short_answer question with rubric', () => {
      const q = new Question({
        questionText: 'Explain the Dependency Inversion Principle.',
        questionType: Question.TYPES.SHORT_ANSWER,
        options: [],
        correctAnswers: {
          rubric: 'High-level modules should not depend on low-level modules (40%)',
          sampleAnswer: 'Abstractions should not depend on details.'
        }
      });
      expect(q.questionType).toBe('short_answer');
      expect(q.correctAnswers.rubric).toBeDefined();
    });

    test('should throw error for invalid question type', () => {
      expect(() => {
        new Question({
          questionText: 'Invalid question',
          questionType: 'quantum_entanglement'
        });
      }).toThrow('Loại câu hỏi không hợp lệ');
    });
  });

  describe('2. Polymorphic Quiz Evaluation (SubmitQuizUseCase)', () => {
    const mockQuizRepo = {
      findById: jest.fn(),
      updateStats: jest.fn().mockResolvedValue({})
    };
    const mockResultRepo = {
      create: jest.fn().mockImplementation((entity) => Promise.resolve({ ...entity, id: 'res-1' })),
      findByQuizId: jest.fn().mockResolvedValue([]),
      deleteDraft: jest.fn().mockResolvedValue(true)
    };

    const submitUseCase = new SubmitQuizUseCase({
      quizRepository: mockQuizRepo,
      resultRepository: mockResultRepo,
      llmJudgeService
    });

    test('evaluates multiple_choice question correctly (strict match)', async () => {
      mockQuizRepo.findById.mockResolvedValue({
        id: 'quiz-poly',
        isPublished: true,
        questions: [
          {
            id: 'q1',
            questionText: 'Choose clean code principles',
            questionType: 'multiple_choice',
            options: ['KISS', 'DRY', 'YAGNI', 'CopyPaste'],
            correctAnswers: [0, 1, 2]
          }
        ]
      });

      // Correct student answer: [0, 1, 2]
      const correctRes = await submitUseCase.execute({
        quizId: 'quiz-poly',
        studentId: 'student-1',
        currentUser: { id: 'student-1', role: 'student', status: 'active' },
        answers: [[0, 1, 2]],
        timeTaken: 10
      });
      expect(correctRes.score).toBe(1);
      expect(correctRes.percentage).toBe(100);

      // Incomplete answer: [0, 1]
      const partialRes = await submitUseCase.execute({
        quizId: 'quiz-poly',
        studentId: 'student-1',
        currentUser: { id: 'student-1', role: 'student', status: 'active' },
        answers: [[0, 1]],
        timeTaken: 10
      });
      expect(partialRes.score).toBe(0);
    });

    test('evaluates fill_blank question with case-insensitive keyword match', async () => {
      mockQuizRepo.findById.mockResolvedValue({
        id: 'quiz-fb',
        isPublished: true,
        questions: [
          {
            id: 'q-fb',
            questionText: 'What is the acronym for Object-Oriented Programming?',
            questionType: 'fill_blank',
            options: [],
            correctAnswers: ['OOP', 'Lập trình hướng đối tượng']
          }
        ]
      });

      const res = await submitUseCase.execute({
        quizId: 'quiz-fb',
        studentId: 'student-1',
        currentUser: { id: 'student-1', role: 'student', status: 'active' },
        answers: ['  oop  '], // with whitespace and lowercase
        timeTaken: 5
      });
      expect(res.score).toBe(1);
      expect(res.percentage).toBe(100);
    });

    test('evaluates short_answer using LLM-as-a-Judge', async () => {
      jest.spyOn(llmJudgeService, 'evaluateShortAnswer').mockResolvedValueOnce({
        scoreFraction: 0.85,
        isCorrect: true,
        feedback: 'Bài làm rất tốt, trình bày rõ ràng nguyên lý SRP.',
        rubricScores: { concepts: 35, examples: 25, logic: 25 }
      });

      mockQuizRepo.findById.mockResolvedValue({
        id: 'quiz-sa',
        isPublished: true,
        questions: [
          {
            id: 'q-sa',
            questionText: 'Phân tích nguyên lý Single Responsibility Principle (SRP).',
            questionType: 'short_answer',
            options: [],
            explanation: 'Mỗi module/class chỉ nên có một lý do duy nhất để thay đổi.',
            correctAnswers: {
              rubric: 'Độ chính xác khái niệm (40%), Ví dụ minh họa (30%), Lập luận logic (30%)'
            }
          }
        ]
      });

      const res = await submitUseCase.execute({
        quizId: 'quiz-sa',
        studentId: 'student-1',
        currentUser: { id: 'student-1', role: 'student', status: 'active' },
        answers: ['Một class chỉ nên đảm nhiệm một nhiệm vụ duy nhất, do đó chỉ có một lý do để thay đổi.'],
        timeTaken: 25
      });

      expect(res.review[0].rubricScores).toBeDefined();
      expect(res.review[0].feedback).toBeDefined();
      expect(res.score).toBeGreaterThanOrEqual(0.7);
    });
  });

  describe('3. Server-Side Seeded Shuffling (Mulberry32 PRNG)', () => {
    const rawQuestions = [
      { id: 'q1', questionText: 'Q1', options: ['A', 'B', 'C', 'D'] },
      { id: 'q2', questionText: 'Q2', options: ['1', '2', '3', '4'] },
      { id: 'q3', questionText: 'Q3', options: ['X', 'Y', 'Z', 'W'] },
      { id: 'q4', questionText: 'Q4', options: ['Alpha', 'Beta', 'Gamma', 'Delta'] }
    ];

    const mockQuizRepo = {
      findById: jest.fn().mockImplementation(() => Promise.resolve({
        id: 'quiz-100',
        title: 'Exam A',
        isPublished: true,
        shuffleQuestions: true,
        shuffleOptions: true,
        questions: rawQuestions,
        toJSON: (includeAnswers) => ({
          id: 'quiz-100',
          title: 'Exam A',
          isPublished: true,
          questions: rawQuestions.map(q => ({ ...q, options: [...q.options] }))
        })
      }))
    };

    const getQuizUseCase = new GetQuizByIdUseCase({ quizRepository: mockQuizRepo });

    test('produces identical shuffle for same student across multiple requests', async () => {
      const studentUserA = { id: 'student-A', role: 'student', status: 'active' };
      const res1 = await getQuizUseCase.execute('quiz-100', studentUserA);
      const res2 = await getQuizUseCase.execute('quiz-100', studentUserA);

      expect(res1.isSeededShuffled).toBe(true);
      expect(res2.isSeededShuffled).toBe(true);

      const qOrder1 = res1.questions.map(q => q.id);
      const qOrder2 = res2.questions.map(q => q.id);
      expect(qOrder1).toEqual(qOrder2);

      const optOrder1 = res1.questions[0].options;
      const optOrder2 = res2.questions[0].options;
      expect(optOrder1).toEqual(optOrder2);
    });

    test('produces different permutations for adjacent students to prevent cheating', async () => {
      const studentUserA = { id: 'student-A', role: 'student', status: 'active' };
      const studentUserB = { id: 'student-B', role: 'student', status: 'active' };
      const resA = await getQuizUseCase.execute('quiz-100', studentUserA);
      const resB = await getQuizUseCase.execute('quiz-100', studentUserB);

      const qOrderA = resA.questions.map(q => q.id).join(',');
      const qOrderB = resB.questions.map(q => q.id).join(',');
      // Permutations should not be identical for two different student seeds
      expect(qOrderA === qOrderB && resA.questions[0].options[0] === resB.questions[0].options[0]).toBe(false);
    });
  });

  describe('4. Semantic RAG Service (Chunking & Cosine Similarity)', () => {
    test('chunks long document with sliding window and token overlap', () => {
      const longText = Array.from({ length: 600 }, (_, i) => `word${i}`).join(' ');
      const chunks = semanticRAGService.chunkText(longText, { maxWords: 150, overlap: 30 });

      expect(chunks.length).toBeGreaterThan(1);
      expect(chunks[0].chunkIndex).toBe(0);
      expect(chunks[1].chunkIndex).toBe(1);
      expect(chunks[0].content).toBeDefined();
      expect(chunks[1].content).toBeDefined();
    });

    test('generates normalized 768-dimensional embeddings and calculates cosine similarity', () => {
      const v1 = semanticRAGService.createVectorFromText('PostgreSQL database indexing and query optimization');
      const v2 = semanticRAGService.createVectorFromText('PostgreSQL indexes and B-Tree optimization');
      const v3 = semanticRAGService.createVectorFromText('Making Italian pizza with cheese and tomato sauce');

      expect(v1).toHaveLength(768);
      expect(v2).toHaveLength(768);

      const simDatabase = semanticRAGService.cosineSimilarity(v1, v2);
      const simPizza = semanticRAGService.cosineSimilarity(v1, v3);

      expect(simDatabase).toBeGreaterThan(0.5);
      expect(simDatabase).toBeGreaterThan(simPizza);
    });
  });

  describe('5. Asynchronous Background Job Queue', () => {
    test('enqueues job, tracks status, and completes execution asynchronously', async () => {
      backgroundJobQueue.setExecutor(async (job) => {
        return { generatedQuestions: [{ question: 'Sample Q', options: ['A', 'B'] }] };
      });

      const job = backgroundJobQueue.enqueueJob('test_topic', { topic: 'Microservices' }, 'user-123');
      expect(job.id).toBeDefined();
      expect(['queued', 'processing', 'completed']).toContain(job.status);

      // Wait a short tick for job completion
      await new Promise(resolve => setTimeout(resolve, 100));

      const updatedJob = backgroundJobQueue.getJob(job.id);
      expect(updatedJob.status).toBe('completed');
      expect(updatedJob.result.generatedQuestions).toHaveLength(1);
    });
  });

  describe('6. Intelligent Document NLP Extractor (No Bogus Fallback)', () => {
    const GeminiAIService = require('../../infrastructure/services/GeminiAIService');
    const service = new GeminiAIService(''); // Without external API key

    test('extracts questions directly from real lecture text instead of generic mock templates', async () => {
      const sampleDoc = `
        Chương 1: Kiến trúc Clean Architecture trong phát triển ứng dụng
        1. Clean Architecture là mô hình phân tách các mối quan tâm thành các tầng độc lập.
        2. Quy tắc phụ thuộc (Dependency Rule) quy định mã nguồn chỉ được phép phụ thuộc hướng vào bên trong.
        3. Tầng Domain chứa các Enterprise Business Rules bao gồm Entities và Value Objects.
        4. Tầng Application chứa các Use Cases điều phối luồng dữ liệu của hệ thống.
        5. Tầng Infrastructure chịu trách nhiệm kết nối Database PostgreSQL và các dịch vụ mạng.
      `;

      const questions = await service.generateQuestionsFromDocument({
        documentText: sampleDoc,
        count: 4,
        difficulty: 'hard',
        topic: 'Clean Architecture'
      });

      expect(questions).toHaveLength(4);
      expect(questions.source).toBe('document_nlp_extractor');
      expect(questions.warning).toBeDefined();

      // Check that questions do NOT contain generic dummy placeholder 'Tài liệu bài giảng tải lên'
      for (const q of questions) {
        expect(q.question).not.toContain('Tài liệu bài giảng tải lên');
        expect(q.options).toHaveLength(4);
        expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswer).toBeLessThan(4);
        expect(q.explanation).toContain('Trích dẫn từ bài giảng:');
      }

      // Check that at least one question mentions real terms from the document
      const allText = questions.map(q => q.question + ' ' + q.options.join(' ')).join(' ');
      const mentionsDomain = allText.includes('Domain') || allText.includes('Dependency') || allText.includes('Clean Architecture') || allText.includes('Application');
      expect(mentionsDomain).toBe(true);
    });

    test('sanitizes dummy placeholder API keys like HOANG_MINH_API_KEY', () => {
      const dummyService = new GeminiAIService('HOANG_MINH_API_KEY');
      expect(dummyService.apiKey).toBe('');
    });
  });

});
