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

class ScheduleConflictService {
  /**
   * Bóc tách một chuỗi lịch học thành danh sách các slot thời gian chuẩn hóa
   * @param {string} scheduleStr - Ví dụ: "Thứ 3 (Tiết 1-3)", "Thứ 2 (1-3), Thứ 5 (7-9)"
   * @returns {Array<{ dayOfWeek: number, dayName: string, startPeriod: number, endPeriod: number, raw: string }>}
   */
  static parseSchedule(scheduleStr) {
    if (!scheduleStr || typeof scheduleStr !== 'string') return [];

    // Tách các buổi nếu có nhiều buổi (ngăn cách bằng dấu phẩy, chấm phẩy, dấu cộng, xuống dòng, hoặc từ "và")
    const rawSegments = scheduleStr
      .split(/[,;\n\+]|\bvà\b|\band\b/i)
      .map(s => s.trim())
      .filter(Boolean);

    const slots = [];
    for (const segment of rawSegments) {
      const slot = this._parseSingleSlot(segment);
      if (slot) {
        slots.push(slot);
      }
    }
    return slots;
  }

  /**
   * Parse một phân đoạn đơn lẻ (ví dụ: "Thứ 3 (Tiết 1-3)" hoặc "T5 (7-9)")
   */
  static _parseSingleSlot(segment) {
    const text = segment.trim();
    if (!text) return null;

    // 1. Nhận diện Thứ trong tuần
    let dayOfWeek = null;
    let dayName = '';

    if (/chủ\s*nhật|chu\s*nhat|\bcn\b/i.test(text)) {
      dayOfWeek = 8;
      dayName = 'Chủ Nhật';
    } else if (/thứ\s*2|thu\s*2|\bt2\b|thứ\s*hai|thu\s*hai/i.test(text)) {
      dayOfWeek = 2;
      dayName = 'Thứ 2';
    } else if (/thứ\s*3|thu\s*3|\bt3\b|thứ\s*ba|thu\s*ba/i.test(text)) {
      dayOfWeek = 3;
      dayName = 'Thứ 3';
    } else if (/thứ\s*4|thu\s*4|\bt4\b|thứ\s*tư|thu\s*tu/i.test(text)) {
      dayOfWeek = 4;
      dayName = 'Thứ 4';
    } else if (/thứ\s*5|thu\s*5|\bt5\b|thứ\s*năm|thu\s*nam/i.test(text)) {
      dayOfWeek = 5;
      dayName = 'Thứ 5';
    } else if (/thứ\s*6|thu\s*6|\bt6\b|thứ\s*sáu|thu\s*sau/i.test(text)) {
      dayOfWeek = 6;
      dayName = 'Thứ 6';
    } else if (/thứ\s*7|thu\s*7|\bt7\b|thứ\s*bảy|thu\s*bay/i.test(text)) {
      dayOfWeek = 7;
      dayName = 'Thứ 7';
    }

    if (!dayOfWeek) {
      return null;
    }

    // 2. Nhận diện Tiết học (Start Period - End Period)
    // Trường hợp: "Tiết 1-3", "Tiết 1 - 3", "(1-3)", "1-3", "Tiết 1 đến 3", "Tiết 1..3"
    let startPeriod = 1;
    let endPeriod = 12;

    const periodRangeMatch = text.match(/(?:tiết|tiet)?\s*\(?\s*(\d{1,2})\s*(?:[-–—]|đến|to|\.\.)\s*(\d{1,2})\s*\)?/i);
    if (periodRangeMatch) {
      startPeriod = parseInt(periodRangeMatch[1], 10);
      endPeriod = parseInt(periodRangeMatch[2], 10);
      if (startPeriod > endPeriod) {
        const temp = startPeriod;
        startPeriod = endPeriod;
        endPeriod = temp;
      }
    } else {
      // Trường hợp chỉ có 1 tiết đơn: "Tiết 3"
      const singlePeriodMatch = text.match(/(?:tiết|tiet)\s*(\d{1,2})/i);
      if (singlePeriodMatch) {
        startPeriod = parseInt(singlePeriodMatch[1], 10);
        endPeriod = startPeriod;
      }
    }

    return {
      dayOfWeek,
      dayName,
      startPeriod,
      endPeriod,
      raw: text
    };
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

    // Fallback: nếu chuỗi giống hệt nhau mà không parse được tiết
    const cleanA = scheduleStrA.trim().toLowerCase();
    const cleanB = scheduleStrB.trim().toLowerCase();
    if (cleanA && cleanB && cleanA === cleanB) {
      return {
        isOverlap: true,
        dayName: scheduleStrA,
        periodA: scheduleStrA,
        periodB: scheduleStrB
      };
    }

    return null;
  }

  /**
   * Kiểm tra xem 2 lớp có nằm trong cùng một Học kỳ và Năm học không.
   */
  static isSameSemester(semesterA, academicYearA, semesterB, academicYearB) {
    if (!semesterA || !semesterB) return true;

    const normalize = (str) => (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const normSemA = normalize(semesterA);
    const normSemB = normalize(semesterB);

    // Nếu chuỗi học kỳ khớp nhau hoàn toàn
    if (normSemA === normSemB) return true;

    // So khớp mã học kỳ chính: HK1, HK2, HK3
    const getHkTag = (s) => {
      if (s.includes('hk1') || s.includes('hocky1') || s.includes('ky1')) return 'hk1';
      if (s.includes('hk2') || s.includes('hocky2') || s.includes('ky2')) return 'hk2';
      if (s.includes('hk3') || s.includes('hocky3') || s.includes('he')) return 'hk3';
      return s;
    };

    const tagA = getHkTag(normSemA);
    const tagB = getHkTag(normSemB);

    if (tagA !== tagB) return false;

    // Nếu cùng tag học kỳ, kiểm tra thêm năm học nếu cả 2 đều có
    if (academicYearA && academicYearB) {
      return normalize(academicYearA) === normalize(academicYearB);
    }

    return true;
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
    const cleanRoom = (room || '').trim().toLowerCase();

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
      if (isPhysical && other.room && other.room.trim().toLowerCase() === cleanRoom) {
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
