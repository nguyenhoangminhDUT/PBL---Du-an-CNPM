/**
 * ScheduleConflictService (Domain Service)
 * Cung cấp thuật toán phân tích, bóc tách và phát hiện xung đột lịch học, lịch giảng dạy,
 * và lịch phòng học trong hệ thống Khảo thí & Lớp học phần DUTQuiz.
 *
 * Tiêu chuẩn định dạng thời khóa biểu trường ĐH Bách Khoa - ĐH Đà Nẵng (DUT):
 * - Thứ trong tuần: Thứ 2 -> Thứ 7, Chủ Nhật (hoặc T2..T7, CN, Thứ Hai..Thứ Bảy)
 * - Tiết học: Tiết 1-3, Tiết 4-5, Tiết 7-9, Tiết 10-12 (hoặc 1-3, 7-9)
 * - Một lớp có thể có 1 hoặc nhiều buổi trong tuần (ngăn cách bởi dấu phẩy, chấm phẩy, hoặc "và")
 */

const { ValidationError } = require('../errors/DomainError');
const { lastPeriod, maxScheduleLength } = require('./classroomRules.json');

const fold = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
const days = ['hai', 'ba', 'tu', 'nam', 'sau', 'bay'];

class ScheduleConflictService {
  static _segments(schedule) {
    return schedule.normalize('NFC').split(/[,;+\n]|\s+(?:và|va|and)\s+/i).map(s => s.trim());
  }

  // Đọc cả các buổi hợp lệ trong bản ghi cũ bị lỗi để không bỏ lọt trùng lịch.
  static parseSchedule(schedule) {
    if (typeof schedule !== 'string') return [];
    return this._segments(schedule).map(segment => this._parseSingleSlot(segment)).filter(Boolean);
  }

  static _parseSingleSlot(segment) {
    const match = fold(segment).match(/^(?:thu\s*([2-7]|hai|ba|tu|nam|sau|bay)|t([2-7])|chu\s*nhat|cn)(?=\s|\()\s*(.+)$/);
    if (!match) return null;
    const day = match[1] || match[2];
    const dayOfWeek = day ? Number(day) || days.indexOf(day) + 2 : 8;
    let periods = match[3];
    if (periods.startsWith('(') && periods.endsWith(')')) periods = periods.slice(1, -1).trim();
    const range = periods.match(/^(?:tiet\s*)?(\d{1,2})(?:\s*(?:[-–—]|den|to|\.\.)\s*(\d{1,2}))?$/);
    if (!range) return null;
    const startPeriod = Number(range[1]);
    const endPeriod = Number(range[2] ?? range[1]);
    if (startPeriod < 1 || startPeriod > endPeriod || endPeriod > lastPeriod) return null;
    const dayName = dayOfWeek === 8 ? 'Chủ Nhật' : 'Thứ ' + dayOfWeek;
    return { dayOfWeek, dayName, startPeriod, endPeriod, raw: segment };
  }

  // Khi nhập mới, mọi buổi phải hợp lệ và không được chồng tiết lên nhau.
  static validateSchedule(schedule) {
    if (typeof schedule !== 'string' || !schedule.trim() || schedule.length > maxScheduleLength) {
      throw new ValidationError('Vui lòng nhập lịch học hợp lệ.');
    }
    const slots = [];
    for (const segment of this._segments(schedule.trim())) {
      const slot = this._parseSingleSlot(segment);
      if (!slot) {
        throw new ValidationError('Buổi ' + (slots.length + 1) + ' không hợp lệ. Chọn Thứ 2 đến Thứ 7 hoặc Chủ Nhật, tiết 1–' + lastPeriod + ' theo thứ tự tăng dần. Ví dụ Thứ 2 (Tiết 1-3).');
      }
      if (slots.some(other => this.areSlotsOverlapping(slot, other))) {
        throw new ValidationError('Các buổi học trong lớp bị trùng tiết vào ' + slot.dayName + '.');
      }
      slots.push(slot);
    }
    const canonical = slots.map(s => s.dayName + ' (Tiết ' + s.startPeriod + '-' + s.endPeriod + ')').join(', ');
    if (canonical.length > maxScheduleLength) {
      throw new ValidationError('Lịch học sau khi chuẩn hóa vượt quá ' + maxScheduleLength + ' ký tự.');
    }
    return canonical;
  }

  /**
   * Kiểm tra 2 slot thời gian có giao nhau (trùng nhau) hay không.
   * Giao nhau khi cùng Thứ và khoảng [startA, endA] lồng/cắt qua [startB, endB]
   */
  static areSlotsOverlapping(slotA, slotB) {
    if (!slotA || !slotB) return false;
    if (slotA.dayOfWeek !== slotB.dayOfWeek) return false;

    // Hai khoảng thời gian giao nhau khi startA <= endB && startB <= endA
    return slotA.startPeriod <= slotB.endPeriod && slotB.startPeriod <= slotA.endPeriod;
  }

  /**
   * Tìm điểm giao nhau giữa 2 chuỗi thời khóa biểu.
   * @returns {{ isOverlap: boolean, dayName?: string, periodA?: string, periodB?: string } | null}
   */
  static findScheduleOverlap(scheduleStrA, scheduleStrB) {
    if (!scheduleStrA || !scheduleStrB) return null;

    const slotsA = this.parseSchedule(scheduleStrA);
    const slotsB = this.parseSchedule(scheduleStrB);

    for (const a of slotsA) {
      for (const b of slotsB) {
        if (this.areSlotsOverlapping(a, b)) {
          return {
            isOverlap: true,
            dayName: a.dayName,
            periodA: `${a.dayName} (Tiết ${a.startPeriod}-${a.endPeriod})`,
            periodB: `${b.dayName} (Tiết ${b.startPeriod}-${b.endPeriod})`
          };
        }
      }
    }

    return null;
  }

  /**
   * Kiểm tra xem 2 lớp có nằm trong cùng một Học kỳ và Năm học không.
   */
  static isSameSemester(semesterA, academicYearA, semesterB, academicYearB) {
    const term = (semester, year) => {
      const normalized = fold(semester || '').replace(/\s+/g, '');
      const tag = normalized.match(/^(?:hk|hocky|ky)([123])/)?.[1] || (/he/.test(normalized) ? '3' : normalized);
      return { tag, year: normalized.match(/\d{4}-\d{4}/)?.[0] || year };
    };
    const a = term(semesterA, academicYearA);
    const b = term(semesterB, academicYearB);
    if (a.year && b.year && a.year !== b.year) return false;
    return !a.tag || !b.tag || a.tag === b.tag;
  }

  static roomKey(room) {
    return (room || '').toLowerCase().replace(/\s+/g, '');
  }

  /**
   * Kiểm tra trùng phòng học
   */
  static isPhysicalRoom(room) {
    if (!room || typeof room !== 'string') return false;
    const clean = room.trim().toLowerCase();
    if (!clean) return false;
    // Bỏ qua phòng ảo / trực tuyến
    if (/online|trực\s*tuyến|truc\s*tuyen|zoom|meet|teams|webinar/i.test(clean)) {
      return false;
    }
    return true;
  }

  /**
   * Kiểm tra toàn diện xung đột lịch khi tạo/sửa lớp học phần:
   * 1. Trùng lịch giảng dạy của Giảng viên (Teacher conflict)
   * 2. Trùng lịch phòng học (Room conflict)
   *
   * @param {Object} params
   * @param {string} params.teacherId - ID của giảng viên phụ trách
   * @param {string} params.room - Phòng học dự kiến (e.g. "F302")
   * @param {string} params.schedule - Lịch học dự kiến (e.g. "Thứ 3 (Tiết 1-3)")
   * @param {string} params.semester - Học kỳ (e.g. "HK1 (2026-2027)")
   * @param {string} params.academicYear - Năm học
   * @param {Array<Object>} params.existingClassrooms - Danh sách các lớp học phần hiện có trong DB
   * @param {string} [params.excludeClassId] - Bỏ qua ID lớp hiện tại nếu đang cập nhật
   * @returns {{ hasConflict: boolean, teacherConflict: Object|null, roomConflict: Object|null, errors: string[] }}
   */
  static detectClassroomConflicts({
    teacherId,
    room,
    schedule,
    semester,
    academicYear,
    existingClassrooms = [],
    excludeClassId = null
  }) {
    const result = {
      hasConflict: false,
      teacherConflict: null,
      roomConflict: null,
      errors: []
    };

    if (!schedule) return result;

    const isPhysical = this.isPhysicalRoom(room);
    const cleanRoom = this.roomKey(room);

    for (const other of existingClassrooms) {
      if (excludeClassId && String(other.id) === String(excludeClassId)) {
        continue;
      }

      // Kiểm tra cùng học kỳ
      const sameSem = this.isSameSemester(semester, academicYear, other.semester, other.academic_year || other.academicYear);
      if (!sameSem) continue;

      // Kiểm tra giao lịch thời gian
      const overlap = this.findScheduleOverlap(schedule, other.schedule);
      if (!overlap || !overlap.isOverlap) continue;

      // 1. Kiểm tra TRÙNG LỊCH GIẢNG DẠY (Cùng giảng viên)
      if (teacherId && String(other.teacher_id) === String(teacherId)) {
        result.hasConflict = true;
        result.teacherConflict = {
          conflictingClass: {
            id: other.id,
            name: other.name,
            code: other.code,
            schedule: other.schedule,
            room: other.room,
            semester: other.semester
          },
          overlapDetail: overlap
        };
        result.errors.push(
          `Trùng lịch giảng dạy: Giảng viên đã có lịch dạy lớp "${other.name}" (${other.code}) vào ${other.schedule} tại phòng ${other.room || 'F302'} trong cùng học kỳ!`
        );
      }

      // 2. Kiểm tra TRÙNG LỊCH PHÒNG HỌC (Cùng phòng vật lý)
      if (isPhysical && other.room && this.roomKey(other.room) === cleanRoom) {
        result.hasConflict = true;
        result.roomConflict = {
          conflictingClass: {
            id: other.id,
            name: other.name,
            code: other.code,
            schedule: other.schedule,
            room: other.room,
            teacherName: other.teacher_name || 'Giảng viên khác',
            semester: other.semester
          },
          overlapDetail: overlap
        };
        result.errors.push(
          `Trùng lịch phòng học: Phòng ${other.room} đã được xếp cho lớp "${other.name}" (${other.code}) vào ${other.schedule} trong cùng học kỳ!`
        );
      }
    }

    return result;
  }

  /**
   * Kiểm tra trùng lịch học của sinh viên khi đăng ký / thêm vào lớp
   */
  static detectStudentConflict({
    studentId,
    studentName,
    newSchedule,
    semester,
    academicYear,
    enrolledClasses = [],
    excludeClassId = null
  }) {
    if (!newSchedule) return { hasConflict: false };

    for (const cls of enrolledClasses) {
      if (excludeClassId && String(cls.id) === String(excludeClassId)) continue;

      const sameSem = this.isSameSemester(semester, academicYear, cls.semester, cls.academic_year || cls.academicYear);
      if (!sameSem) continue;

      const overlap = this.findScheduleOverlap(newSchedule, cls.schedule);
      if (overlap && overlap.isOverlap) {
        return {
          hasConflict: true,
          conflictingClass: {
            id: cls.id,
            name: cls.name,
            code: cls.code,
            schedule: cls.schedule
          },
          overlapDetail: overlap,
          error: `Trùng lịch học: Sinh viên ${studentName || studentId} đã có lịch học lớp "${cls.name}" (${cls.code}) vào ${cls.schedule}!`
        };
      }
    }

    return { hasConflict: false };
  }
}

module.exports = ScheduleConflictService;
