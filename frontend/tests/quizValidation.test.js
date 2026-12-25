import test from 'node:test'
import assert from 'node:assert/strict'
import {
  answerKeywords, compactChoices, keywordText, validateQuizQuestion, validateQuizSettings
} from '../src/utils/quizValidation.js'

const settings = {
  title: 'Thi HCI', category: '', quizType: 'exam', accessCode: '', startTime: '', endTime: ''
}
const question = {
  question: 'Chọn đáp án đúng', options: ['A', 'B', '', ''], correctAnswer: 0, timeLimitSeconds: 30
}

test('Bước thông tin chỉ yêu cầu tiêu đề khi dùng các giá trị mặc định', () => {
  assert.deepEqual(validateQuizSettings(settings), {})
  assert.deepEqual(Object.keys(validateQuizSettings({ ...settings, title: '  ' })), ['title'])
  assert.deepEqual(validateQuizSettings({ ...settings, title: 'Đ'.repeat(200) }), {})
})

test('Nhiều lỗi cùng lúc được trả về theo thứ tự các ô trên trang', () => {
  const errors = validateQuizSettings({
    ...settings, title: 'Đ'.repeat(201), category: 'a'.repeat(101), accessCode: 'b'.repeat(51),
    startTime: '2027-01-02T15:00', endTime: '2027-01-02T14:00'
  })
  assert.deepEqual(Object.keys(errors), ['title', 'category', 'accessCode', 'endTime'])
})

test('Lịch thi cho phép để trống, phát hiện ngày nhập dở và giờ đóng trùng giờ mở', () => {
  const startTime = '2027-01-02T15:00'
  const meta = { ...settings, startTime }
  assert.deepEqual(validateQuizSettings(meta), {})
  assert.ok(validateQuizSettings(meta, { endTime: true }).endTime)
  assert.ok(validateQuizSettings({ ...meta, endTime: startTime }).endTime)
  assert.deepEqual(validateQuizSettings({ ...meta, endTime: '2027-01-02T15:01' }), {})
  assert.deepEqual(validateQuizSettings({ ...meta, quizType: 'practice' }, { endTime: true }), {})
})

test('Chỉ kiểm tra số câu tối thiểu và tối đa khi bật CAT', () => {
  const meta = { ...settings, minQuestions: '', maxQuestions: 4.5 }
  assert.deepEqual(validateQuizSettings(meta), {})
  assert.deepEqual(Object.keys(validateQuizSettings({ ...meta, isAdaptive: true })), ['minQuestions', 'maxQuestions'])
  assert.ok(validateQuizSettings({ ...settings, isAdaptive: true, minQuestions: 10, maxQuestions: 9 }).maxQuestions)
  assert.deepEqual(validateQuizSettings({ ...settings, isAdaptive: true, minQuestions: 3, maxQuestions: 50 }), {})
})

test('Tách lỗi nội dung, phương án còn thiếu và thời gian trả lời', () => {
  const q = { ...question, question: ' ', options: ['A', '  ', '', ''], timeLimitSeconds: '' }
  assert.deepEqual(Object.keys(validateQuizQuestion(q)), ['question', 'option-1', 'timeLimitSeconds'])
  assert.deepEqual(validateQuizQuestion(question), {})
  for (const timeLimitSeconds of [9, 10.5, 301]) {
    assert.ok(validateQuizQuestion({ ...question, timeLimitSeconds }).timeLimitSeconds)
  }
})

test('Phương án đúng phải có nội dung và câu nhiều đáp án cần có lựa chọn', () => {
  assert.ok(validateQuizQuestion({ ...question, correctAnswer: 3 })['option-3'])
  const q = { ...question, questionType: 'multiple_choice' }
  assert.ok(validateQuizQuestion({ ...q, correctAnswers: [] }).selection)
  assert.ok(validateQuizQuestion({ ...q, correctAnswers: [0, 2] })['option-2'])
})

test('Giữ đúng chỉ số đáp án khi bỏ phương án trống lúc xem trước và xuất bản', () => {
  const q = { ...question, options: ['A', ' ', 'C', ''], correctAnswer: 2 }
  assert.deepEqual(compactChoices(q), { options: ['A', 'C'], correctAnswer: 1, correctAnswers: [1] })
  assert.deepEqual(compactChoices({ ...q, questionType: 'multiple_choice', correctAnswers: [0, 2] }).correctAnswers, [0, 1])
})

test('Ô từ khóa đã xóa không lấy lại chỉ số 0 hay từ khóa cũ', () => {
  const q = { ...question, questionType: 'fill_blank', correctAnswers: [0] }
  assert.equal(keywordText(q), '')
  assert.ok(validateQuizQuestion(q).keywords)
  assert.ok(validateQuizQuestion({ ...q, fillBlankKeywords: ' , ; ' }).keywords)
  const imported = { ...q, correctAnswers: ['HCI'] }
  assert.deepEqual(answerKeywords(imported), ['HCI'])
  assert.ok(validateQuizQuestion({ ...imported, fillBlankKeywords: '' }).keywords)
  assert.deepEqual(answerKeywords({ ...q, fillBlankKeywords: '0, không' }), ['0', 'không'])
})

test('Câu đúng sai và tự luận không yêu cầu nhập các phương án trắc nghiệm', () => {
  for (const questionType of ['true_false', 'short_answer']) {
    assert.deepEqual(validateQuizQuestion({ ...question, options: [], questionType }), {})
  }
})
