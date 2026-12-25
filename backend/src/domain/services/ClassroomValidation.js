const { ValidationError } = require('../errors/DomainError');
const Schedule = require('./ScheduleConflictService');
const SequentialStudentIdGenerator = require('./SequentialStudentIdGenerator');
const rules = require('./classroomRules.json');

const codePattern = new RegExp(rules.codePattern, 'i');

function isUuid(id) {
  return typeof id === 'string' && /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(id);
}

function text(value, label, maxLength) {
  if (typeof value !== 'string' || !value.trim() || value.includes('\0')) {
    throw new ValidationError('Vui lòng nhập ' + label + ' hợp lệ.');
  }
  const clean = value.trim().normalize('NFC');
  if (clean.length > maxLength) throw new ValidationError(label + ' quá dài.');
  return clean;
}

function validateTerm(semester, academicYear) {
  const tag = text(semester, 'học kỳ', 50).match(/^HK\s*([123])(?:\s*\((\d{4}-\d{4})\))?$/i);
  if (!tag) throw new ValidationError('Học kỳ phải là HK1, HK2 hoặc HK3.');
  const year = text(academicYear === undefined ? tag[2] || '2026-2027' : academicYear, 'năm học', 30);
  if (!/^[1-9]\d{3}-\d{4}$/.test(year) || Number(year.slice(5)) !== Number(year.slice(0, 4)) + 1) {
    throw new ValidationError('Năm học gồm hai năm liên tiếp, ví dụ 2026-2027.');
  }
  if (tag[2] && tag[2] !== year) throw new ValidationError('Học kỳ và năm học không khớp.');
  return { semester: 'HK' + tag[1] + ' (' + year + ')', academicYear: year };
}

function validateMeeting({ room, schedule, semester = 'HK1', academicYear }) {
  const cleanRoom = text(room, 'phòng học', 50).replace(/\s+/g, ' ');
  if (!/[\p{L}\d]/u.test(cleanRoom)) throw new ValidationError('Phòng học không hợp lệ.');
  const term = validateTerm(semester, academicYear);
  const cleanSchedule = Schedule.validateSchedule(text(schedule, 'lịch học', rules.maxScheduleLength));
  return { ...term, room: cleanRoom, schedule: cleanSchedule };
}

function validateClassroom(input) {
  const code = text(input.code, 'mã lớp học phần', 50);
  if (!codePattern.test(code)) {
    throw new ValidationError('Mã lớp học phần không đúng định dạng. Ví dụ ' + rules.codeExamples + '.');
  }
  const name = text(input.name, 'tên lớp học phần', 150);
  if (name.length < 2 || !/\p{L}/u.test(name)) {
    throw new ValidationError('Tên lớp học phần cần ít nhất 2 ký tự và phải có chữ cái.');
  }
  const description = input.description ?? '';
  if (typeof description !== 'string' || description.includes('\0')) {
    throw new ValidationError('Mô tả lớp học phần không hợp lệ.');
  }
  const subjectId = input.subjectId === '' ? null : input.subjectId ?? null;
  if (subjectId !== null && !isUuid(subjectId)) {
    throw new ValidationError('Môn học liên kết không hợp lệ.');
  }
  return { ...validateMeeting(input), name, code: code.toUpperCase(), subjectId, description: description.trim() };
}

function validateStudent(item, allowEmailOnly = false) {
  const id = item?.studentCode ?? item?.studentId ?? item?.mssv ?? item?.code ?? '';
  if (!['string', 'number'].includes(typeof id)) throw new ValidationError('MSSV không hợp lệ.');
  const code = String(id).trim();
  const email = item?.studentEmail ?? item?.email;
  const name = item?.studentName ?? item?.fullName ?? item?.name;
  const studentClass = item?.studentClass ?? item?.lop;
  const cleanEmail = email ? text(email, 'email', 150).toLowerCase() : '';
  if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new ValidationError('Email sinh viên không hợp lệ.');
  }
  if ((code || !allowEmailOnly || !cleanEmail) && !SequentialStudentIdGenerator.isValidStudentId(code)) {
    throw new ValidationError('MSSV phải gồm 8 đến 12 chữ số.');
  }
  const emailId = cleanEmail.match(/^(\d+)@sv\d*\.dut\.udn\.vn$/)?.[1];
  if (emailId && code && emailId !== code) throw new ValidationError('Email trường không khớp với MSSV.');
  return {
    studentId: code, email: cleanEmail || null,
    fullName: name ? text(name, 'họ tên', 100) : null,
    studentClass: studentClass ? text(studentClass, 'lớp sinh hoạt', 50) : '22T_DT1'
  };
}

module.exports = { isUuid, validateMeeting, validateClassroom, validateStudent };
