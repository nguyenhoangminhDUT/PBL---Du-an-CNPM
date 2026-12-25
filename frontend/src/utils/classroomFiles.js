// Giữ ô trống khi dán từ Excel và dấu phẩy nằm trong ô CSV có ngoặc kép.
function splitRow(line) {
  const separator = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ','
  let value = ''
  let quoted = false
  const cells = []
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"' && quoted && line[i + 1] === '"') {
      value += '"'
      i++
    } else if (char === '"') {
      quoted = !quoted
    } else if (char === separator && !quoted) {
      cells.push(value.trim())
      value = ''
    } else {
      value += char
    }
  }
  return quoted ? [] : [...cells, value.trim()]
}

export function parseRoster(text) {
  const items = []
  const errors = []
  const seen = new Set()
  const emails = new Set()
  let offset = 0
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    if (!line.trim()) continue
    const cells = splitRow(line)
    if (!items.length && /^stt$/i.test(cells[0]) && /^mssv$/i.test(cells[1])) {
      offset = 1
      continue
    }
    if (!items.length && /^(mssv|mã sv|mã sinh viên)$/i.test(cells[0])) continue
    const [first = '', name, address, studentClass] = cells.slice(offset)
    const emailOnly = first.includes('@') && cells.length === 1
    const studentCode = emailOnly ? first.split('@')[0] : first
    const email = (emailOnly ? first : address || `${studentCode}@sv1.dut.udn.vn`).toLowerCase()
    let problem
    if (!/^\d{8,12}$/.test(studentCode)) problem = 'MSSV cần 8–12 chữ số.'
    else if (seen.has(studentCode)) problem = 'Trùng MSSV ' + studentCode + '.'
    else if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = 'Email không hợp lệ.'
    else if (emails.has(email)) problem = 'Trùng email ' + email + '.'
    else if (name?.length > 100 || studentClass?.length > 50) problem = 'Họ tên hoặc lớp sinh hoạt quá dài.'
    if (problem) {
      errors.push(`Dòng ${index + 1} – ${problem}`)
      continue
    }
    seen.add(studentCode)
    emails.add(email)
    items.push({ studentCode, name: name || `Sinh viên DUT (${studentCode})`, email, studentClass: studentClass || '22T_DT1' })
  }
  return { items, errors }
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function csvCell(value) {
  const text = String(value ?? '')
  const safe = /^\s*[=+\-@]/.test(text) ? "'" + text : text
  return '"' + safe.replaceAll('"', '""') + '"'
}

export function downloadRoster({ classroom, students }) {
  const headers = ['STT', 'MSSV', 'Họ và tên', 'Email', 'Lớp sinh hoạt', 'Số bài đã làm', 'Điểm trung bình', 'Trạng thái']
  const rows = students.map((st, i) => [
    i + 1, st.student_code, st.name, st.email, st.student_class, st.quizzes_taken || 0,
    st.average_score ?? 'Chưa có', st.status === 'enrolled' ? 'Đang học' : 'Nghỉ'
  ])
  const csv = [headers, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n')
  download(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' }), `DSSV_${classroom.code}.csv`)
}

export async function downloadGradebook({ classroom, quizzes, gradeMatrix }) {
  const { default: ExcelJS } = await import('exceljs')
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet('Bảng điểm', { views: [{ state: 'frozen', ySplit: 1, xSplit: 3 }] })
  sheet.addRow(['STT', 'MSSV', 'Họ và tên', 'Lớp', ...quizzes.map(q => q.title), 'ĐTB (thang 10)'])
  sheet.getRow(1).font = { bold: true }
  gradeMatrix.forEach((row, i) => {
    const data = sheet.addRow([
      i + 1, row.student_code, row.name, row.student_class,
      ...quizzes.map(q => row.scores[q.id]?.scale10 ?? null),
      row.completedCount ? row.averageScale10 : null
    ])
    quizzes.forEach((q, j) => {
      if (row.scores[q.id]?.isDisqualified) {
        const cell = data.getCell(5 + j)
        cell.note = 'Đình chỉ'
        cell.font = { bold: true, color: { argb: 'FFB91C1C' } }
      }
    })
  })
  sheet.columns.forEach((col, i) => {
    col.width = [7, 17, 30, 16][i] || 24
    if (i >= 4) col.numFmt = '0.00'
  })
  const buffer = await workbook.xlsx.writeBuffer()
  download(new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `BangDiem_${classroom.code}.xlsx`)
}
