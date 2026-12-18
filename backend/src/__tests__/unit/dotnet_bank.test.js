const { buildChapterQuestions } = require('../../../scripts/dotnet_bank/seed_dotnet_complete');
const originals = require('../../../data/dotnet_original_questions.json');

const chapters = buildChapterQuestions();
const questions = Object.values(chapters).flat();
const byId = new Map(questions.map(q => [q.bankId, q]));

describe('.NET question bank language and source fidelity', () => {
  test('retains the complete six-chapter bank with English questions and Vietnamese answer labels', () => {
    expect(Object.values(chapters).map(qs => qs.length)).toEqual([74, 86, 56, 62, 78, 74]);
    expect(byId.size).toBe(430);
    for (const q of questions) {
      expect(q.questionText).not.toMatch(/[À-ỹ]/u);
      q.options.forEach(option => expect(option).not.toMatch(/[À-ỹ]/u));
      const indices = q.questionType === 'multiple_choice' ? q.correctAnswers : [q.correctAnswerIndex];
      expect(q.explanation.startsWith(`Đáp án đúng: ${indices.map(i => String.fromCharCode(65 + i)).join(', ')}.`)).toBe(true);
      expect(q.explanation).toMatch(/[À-ỹ]/u);
    }
  });

  test('covers all ten review topics, each with three single and one multiple choice question', () => {
    const review = questions.filter(q => q.reviewTopic);
    expect(review).toHaveLength(40);
    for (const topic of ['C# Fundamentals', 'OOP', '3-Layer', 'Exception Handling',
      'Interfaces & Collections', 'Generic Programming', 'Assemblies', 'Delegate & Event',
      'ADO.NET', 'Entity Framework']) {
      const group = review.filter(q => q.reviewTopic === topic);
      expect(group).toHaveLength(4);
      expect(group.filter(q => q.questionType === 'multiple_choice')).toHaveLength(1);
    }
    expect(questions.filter(q => q.questionType === 'multiple_choice')).toHaveLength(55);
  });

  test('preserves source wording and option order for every restored PDF question', () => {
    expect(originals).toHaveLength(100);
    for (const original of originals) {
      const q = byId.get(original.bankId);
      expect(q.source).toEqual(original.source);
      expect(q.questionText).toBe(original.questionText);
      expect(q.options).toEqual(original.options);
    }
    expect(byId.get('NET1-S025').options).toEqual(['Yes', 'No']);
    expect(byId.get('NET5-S046').options).toEqual(['No', 'Yes']);
    expect(byId.get('NET1-S004').options).toHaveLength(5);
    expect(byId.get('NET1-S004').correctAnswerIndex).toBe(4);
  });

  test('accepts both identical correct choices printed in the original ref/value question', () => {
    const q = byId.get('NET1-S007');
    expect(q.questionType).toBe('multiple_choice');
    expect(q.correctAnswers).toEqual([0, 2]);
    expect(q.options[0]).toBe('2112121');
    expect(q.options[2]).toBe('2112121');
  });

  test('does not claim that adapted or supplemental questions are verbatim PDF questions', () => {
    const counts = questions.reduce((acc, q) => {
      acc[q.source.kind] = (acc[q.source.kind] || 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({ original: 100, adapted: 15, supplemental: 315 });
    expect(byId.get('NET4-S035').source.kind).toBe('adapted');
    const corrected = byId.get('NET4-S035');
    expect(corrected.options[corrected.correctAnswerIndex]).toBe('ExecuteNonQuery()');
  });
});
