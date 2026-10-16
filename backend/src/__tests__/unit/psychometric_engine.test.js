const PsychometricEngine = require('../../domain/services/PsychometricEngine');
const AdaptiveSession = require('../../domain/entities/AdaptiveSession');

describe('PsychometricEngine & CAT Logic Tests', () => {
  test('getExpectedScore calculates 50% probability when ability equals difficulty', () => {
    const p = PsychometricEngine.getExpectedScore(1200, 1200);
    expect(p).toBeCloseTo(0.5, 4);
  });

  test('getExpectedScore is higher when ability exceeds difficulty', () => {
    const p = PsychometricEngine.getExpectedScore(1600, 1200);
    expect(p).toBeGreaterThan(0.7);
  });

  test('getExpectedScore is lower when difficulty exceeds ability', () => {
    const p = PsychometricEngine.getExpectedScore(1000, 1400);
    expect(p).toBeLessThan(0.3);
  });

  test('updateTheta increases ability on correct answer and decreases on incorrect answer', () => {
    const initialTheta = 1200;
    const diff = 1200;

    const thetaCorrect = PsychometricEngine.updateTheta(initialTheta, diff, true, 1);
    expect(thetaCorrect).toBeGreaterThan(initialTheta);

    const thetaIncorrect = PsychometricEngine.updateTheta(initialTheta, diff, false, 1);
    expect(thetaIncorrect).toBeLessThan(initialTheta);
  });

  test('updateTheta uses larger step in early questions and smaller step in late questions', () => {
    const earlyStepDiff = PsychometricEngine.updateTheta(1200, 1200, true, 1) - 1200;
    const lateStepDiff = PsychometricEngine.updateTheta(1200, 1200, true, 15) - 1200;
    expect(earlyStepDiff).toBeGreaterThan(lateStepDiff);
  });

  test('selectNextQuestion picks the question closest to current ability without repeating', () => {
    const questions = [
      { id: 'q1', difficultyRating: 900, questionText: 'Easy 1' },
      { id: 'q2', difficultyRating: 1200, questionText: 'Medium 1' },
      { id: 'q3', difficultyRating: 1600, questionText: 'Hard 1' }
    ];

    // Ability = 1220 => closest should be q2
    const nextQ = PsychometricEngine.selectNextQuestion(questions, 1220, []);
    expect(nextQ).toBeDefined();
    expect(nextQ.id).toBe('q2');

    // If q2 was already asked, it should select q1 or q3 (q1 is distance 320, q3 is 380 => q1)
    const nextQAfterAsked = PsychometricEngine.selectNextQuestion(questions, 1220, ['q2']);
    expect(nextQAfterAsked.id).toBe('q1');
  });

  test('AdaptiveSession correctly transitions state, updates theta, and evaluates stopping rules', () => {
    const session = new AdaptiveSession({
      id: 'sess-1',
      quizId: 'quiz-1',
      studentId: 'stud-1',
      minQuestions: 3,
      maxQuestions: 5
    });

    expect(session.currentTheta).toBe(1200);
    expect(session.currentStep).toBe(1);
    expect(session.shouldTerminate()).toBe(false);

    // Answer 1: Correct
    session.recordAnswer({
      question: { id: 'q1', difficultyRating: 1200, questionText: 'Q1' },
      chosenAnswer: 0,
      isCorrect: true
    });
    expect(session.currentTheta).toBeGreaterThan(1200);
    expect(session.currentStep).toBe(2);

    // Answer 2: Correct
    session.recordAnswer({
      question: { id: 'q2', difficultyRating: 1300, questionText: 'Q2' },
      chosenAnswer: 1,
      isCorrect: true
    });
    expect(session.currentTheta).toBeGreaterThan(1250);

    // Answer 3: Incorrect
    session.recordAnswer({
      question: { id: 'q3', difficultyRating: 1400, questionText: 'Q3' },
      chosenAnswer: 2,
      isCorrect: false
    });

    // Answer 4: Correct
    session.recordAnswer({
      question: { id: 'q4', difficultyRating: 1350, questionText: 'Q4' },
      chosenAnswer: 0,
      isCorrect: true
    });

    // Answer 5: Hit maxQuestions => should terminate
    session.recordAnswer({
      question: { id: 'q5', difficultyRating: 1350, questionText: 'Q5' },
      chosenAnswer: 0,
      isCorrect: true
    });

    expect(session.shouldTerminate()).toBe(true);

    session.markCompleted();
    const summary = session.getSummary();
    expect(summary.totalAnswered).toBe(5);
    expect(summary.correctCount).toBe(4);
    expect(summary.scale10Score).toBeGreaterThanOrEqual(0);
    expect(summary.scale10Score).toBeLessThanOrEqual(10);
    expect(summary.trajectory.length).toBe(5);
    expect(summary.proficiencyLevel).toBeDefined();
  });
});
