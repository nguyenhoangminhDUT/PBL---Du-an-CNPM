// Giữ thứ tự các trường giống trên biểu mẫu để xác định lỗi đầu tiên.
export function validateQuizSettings(meta, incompleteDates = {}) {
  const errors = {}
  if (!meta.title.trim()) errors.title = 'Vui lòng nhập tiêu đề đề thi.'
  else if ([...meta.title.trim()].length > 200) errors.title = 'Rút gọn tiêu đề còn tối đa 200 ký tự.'
  if ([...meta.category.trim()].length > 100) errors.category = 'Rút gọn tên môn học hoặc thể loại còn tối đa 100 ký tự.'

  if (meta.quizType !== 'practice') {
    if ([...meta.accessCode.trim()].length > 50) errors.accessCode = 'Mã PIN chỉ được chứa tối đa 50 ký tự.'
    const { startTime, endTime } = meta
    if (incompleteDates.startTime || (startTime && !Number.isFinite(Date.parse(startTime)))) {
      errors.startTime = 'Nhập đủ ngày và giờ mở đề hoặc xóa để trống.'
    }
    if (incompleteDates.endTime || (endTime && !Number.isFinite(Date.parse(endTime)))) {
      errors.endTime = 'Nhập đủ ngày và giờ đóng đề hoặc xóa để trống.'
    } else if (!errors.startTime && startTime && endTime && Date.parse(endTime) <= Date.parse(startTime)) {
      errors.endTime = 'Chọn thời gian đóng đề sau thời gian mở đề.'
    }
  }

  if (meta.isAdaptive) {
    const min = Number(meta.minQuestions)
    const max = Number(meta.maxQuestions)
    if (!Number.isInteger(min) || min < 3 || min > 30) {
      errors.minQuestions = 'Nhập số nguyên từ 3 đến 30.'
    }
    if (!Number.isInteger(max) || max < 5 || max > 50) {
      errors.maxQuestions = 'Nhập số nguyên từ 5 đến 50.'
    } else if (!errors.minQuestions && max < min) {
      errors.maxQuestions = `Số câu tối đa phải từ ${min} trở lên.`
    }
  }
  return errors
}

export function keywordText(q) {
  if (typeof q.fillBlankKeywords === 'string') return q.fillBlankKeywords
  // Chỉ lấy từ khóa dạng chữ từ câu điền khuyết nhập sẵn. Chỉ số phương án 0 không phải từ khóa.
  return q.questionType === 'fill_blank' && Array.isArray(q.correctAnswers)
    ? q.correctAnswers.filter(value => typeof value === 'string').join(', ')
    : ''
}

export function answerKeywords(q) {
  return keywordText(q).split(/[,;\n]/).map(s => s.trim()).filter(Boolean)
}

export function selectedAnswers(q) {
  return q.questionType === 'multiple_choice' && Array.isArray(q.correctAnswers)
    ? q.correctAnswers.map(Number)
    : [Number(q.correctAnswer ?? 0)]
}

// Khi bỏ qua phương án trống, dịch chỉ số đáp án cùng với phương án tương ứng.
export function compactChoices(q) {
  const selected = selectedAnswers(q)
  const options = []
  const correctAnswers = []
  q.options.forEach((option, index) => {
    if (!option.trim()) return
    if (selected.includes(index)) correctAnswers.push(options.length)
    options.push(option.trim())
  })
  return { options, correctAnswer: correctAnswers[0], correctAnswers }
}

export function validateQuizQuestion(q) {
  const errors = {}
  if (!q.question.trim()) errors.question = 'Vui lòng nhập nội dung câu hỏi.'

  const type = q.questionType || 'single_choice'
  if (type === 'single_choice' || type === 'multiple_choice') {
    const selected = selectedAnswers(q)
    const options = q.options
    const empty = options.findIndex(value => !value.trim())
    if (options.filter(value => value.trim()).length < 2) {
      errors[`option-${empty}`] = 'Nhập ít nhất 2 phương án trả lời cho câu hỏi này.'
    } else if (!selected.length || selected.some(i => !Number.isInteger(i) || i < 0 || i >= options.length)) {
      errors.selection = 'Bấm nút bên cạnh ít nhất một phương án đúng.'
    } else {
      options.forEach((value, i) => {
        if (selected.includes(i) && !value.trim()) {
          errors[`option-${i}`] = `Nhập nội dung phương án ${String.fromCharCode(65 + i)} hoặc chọn đáp án đúng khác.`
        }
      })
    }
  } else if (type === 'fill_blank' && !answerKeywords(q).length) {
    errors.keywords = 'Nhập ít nhất một từ khóa đúng. Dùng dấu phẩy để tách các từ khóa.'
  }

  const seconds = Number(q.timeLimitSeconds)
  if (!Number.isInteger(seconds) || seconds < 10 || seconds > 300) {
    errors.timeLimitSeconds = 'Nhập số giây là số nguyên từ 10 đến 300.'
  }
  return errors
}
