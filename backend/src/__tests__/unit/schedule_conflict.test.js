const ScheduleConflictService = require('../../domain/services/ScheduleConflictService');

describe('PBL3: Schedule Conflict Detection Service (Xung đột lịch học & giảng dạy)', () => {
  describe('parseSchedule', () => {
    it('Nên bóc tách chính xác định dạng chuẩn: Thứ 3 (Tiết 1-3)', () => {
      const slots = ScheduleConflictService.parseSchedule('Thứ 3 (Tiết 1-3)');
      expect(slots).toHaveLength(1);
      expect(slots[0].dayOfWeek).toBe(3);
      expect(slots[0].dayName).toBe('Thứ 3');
      expect(slots[0].startPeriod).toBe(1);
      expect(slots[0].endPeriod).toBe(3);
    });

    it('Nên bóc tách chính xác định dạng viết tắt: T5 (7-9)', () => {
      const slots = ScheduleConflictService.parseSchedule('T5 (7-9)');
      expect(slots).toHaveLength(1);
      expect(slots[0].dayOfWeek).toBe(5);
      expect(slots[0].startPeriod).toBe(7);
      expect(slots[0].endPeriod).toBe(9);
    });

    it('Nên bóc tách được lịch gồm nhiều buổi trong tuần', () => {
      const slots = ScheduleConflictService.parseSchedule('Thứ 2 (Tiết 1-3), Thứ 5 (Tiết 7-9)');
      expect(slots).toHaveLength(2);
      expect(slots[0].dayOfWeek).toBe(2);
      expect(slots[0].startPeriod).toBe(1);
      expect(slots[0].endPeriod).toBe(3);

      expect(slots[1].dayOfWeek).toBe(5);
      expect(slots[1].startPeriod).toBe(7);
      expect(slots[1].endPeriod).toBe(9);
    });
  });

  describe('areSlotsOverlapping', () => {
    it('Phát hiện trùng khi cùng Thứ và khoảng tiết lồng nhau', () => {
      const slotA = { dayOfWeek: 3, startPeriod: 1, endPeriod: 3 };
      const slotB = { dayOfWeek: 3, startPeriod: 2, endPeriod: 4 };
      expect(ScheduleConflictService.areSlotsOverlapping(slotA, slotB)).toBe(true);
    });

    it('Phát hiện trùng khi chạm đầu mút tiết học', () => {
      const slotA = { dayOfWeek: 3, startPeriod: 1, endPeriod: 3 };
      const slotB = { dayOfWeek: 3, startPeriod: 3, endPeriod: 5 };
      expect(ScheduleConflictService.areSlotsOverlapping(slotA, slotB)).toBe(true);
    });

    it('Không trùng khi cùng Thứ nhưng khác khoảng tiết rời rạc', () => {
      const slotA = { dayOfWeek: 3, startPeriod: 1, endPeriod: 3 };
      const slotB = { dayOfWeek: 3, startPeriod: 4, endPeriod: 6 };
      expect(ScheduleConflictService.areSlotsOverlapping(slotA, slotB)).toBe(false);
    });

    it('Không trùng khi khác Thứ trong tuần', () => {
      const slotA = { dayOfWeek: 3, startPeriod: 1, endPeriod: 3 };
      const slotB = { dayOfWeek: 4, startPeriod: 1, endPeriod: 3 };
      expect(ScheduleConflictService.areSlotsOverlapping(slotA, slotB)).toBe(false);
    });
  });

  describe('detectClassroomConflicts', () => {
    const existingClassrooms = [
      {
        id: 'class-1',
        name: 'Công nghệ phần mềm',
        code: '22.11',
        teacher_id: 'teacher-minh',
        teacher_name: 'ThS. Nguyễn Hoàng Minh',
        room: 'F302',
        schedule: 'Thứ 3 (Tiết 1-3)',
        semester: 'HK1 (2026-2027)'
      },
      {
        id: 'class-2',
        name: 'Kiến trúc phần mềm',
        code: '22.12',
        teacher_id: 'teacher-hung',
        teacher_name: 'TS. Trần Hùng',
        room: 'A204',
        schedule: 'Thứ 5 (Tiết 7-9)',
        semester: 'HK1 (2026-2027)'
      }
    ];

    it('Phát hiện TRÙNG LỊCH GIẢNG DẠY khi Giảng viên Minh dạy 2 lớp cùng Thứ 3 Tiết 1-3', () => {
      const check = ScheduleConflictService.detectClassroomConflicts({
        teacherId: 'teacher-minh',
        room: 'B101', // Phòng khác nhưng trùng GV và giờ
        schedule: 'Thứ 3 (Tiết 2-4)',
        semester: 'HK1 (2026-2027)',
        existingClassrooms
      });

      expect(check.hasConflict).toBe(true);
      expect(check.teacherConflict).not.toBeNull();
      expect(check.teacherConflict.conflictingClass.code).toBe('22.11');
      expect(check.errors[0]).toContain('Trùng lịch giảng dạy');
    });

    it('Phát hiện TRÙNG LỊCH PHÒNG HỌC khi Giảng viên khác xếp vào phòng F302 cùng giờ', () => {
      const check = ScheduleConflictService.detectClassroomConflicts({
        teacherId: 'teacher-other',
        room: 'F302', // Cùng phòng F302
        schedule: 'Thứ 3 (Tiết 1-3)',
        semester: 'HK1 (2026-2027)',
        existingClassrooms
      });

      expect(check.hasConflict).toBe(true);
      expect(check.roomConflict).not.toBeNull();
      expect(check.roomConflict.conflictingClass.code).toBe('22.11');
      expect(check.errors[0]).toContain('Trùng lịch phòng học');
    });

    it('Phát hiện ĐỒNG THỜI cả trùng giảng dạy và trùng phòng học', () => {
      const check = ScheduleConflictService.detectClassroomConflicts({
        teacherId: 'teacher-minh',
        room: 'F302',
        schedule: 'Thứ 3 (Tiết 1-3)',
        semester: 'HK1 (2026-2027)',
        existingClassrooms
      });

      expect(check.hasConflict).toBe(true);
      expect(check.teacherConflict).not.toBeNull();
      expect(check.roomConflict).not.toBeNull();
      expect(check.errors.length).toBe(2);
    });

    it('Hợp lệ khi cùng phòng nhưng khác tiết học (Tiết 4-6)', () => {
      const check = ScheduleConflictService.detectClassroomConflicts({
        teacherId: 'teacher-minh',
        room: 'F302',
        schedule: 'Thứ 3 (Tiết 4-6)',
        semester: 'HK1 (2026-2027)',
        existingClassrooms
      });

      expect(check.hasConflict).toBe(false);
      expect(check.errors).toHaveLength(0);
    });

    it('Bỏ qua kiểm tra trùng phòng đối với phòng học Trực tuyến / Online', () => {
      const check = ScheduleConflictService.detectClassroomConflicts({
        teacherId: 'teacher-other',
        room: 'Online Zoom',
        schedule: 'Thứ 3 (Tiết 1-3)',
        semester: 'HK1 (2026-2027)',
        existingClassrooms: [
          {
            id: 'class-online',
            name: 'Lớp lý thuyết trực tuyến',
            code: 'ONLINE.01',
            teacher_id: 'teacher-minh',
            room: 'Online Zoom',
            schedule: 'Thứ 3 (Tiết 1-3)',
            semester: 'HK1 (2026-2027)'
          }
        ]
      });

      expect(check.hasConflict).toBe(false);
    });
  });

  describe('detectStudentConflict', () => {
    const enrolledClasses = [
      {
        id: 'c-1',
        name: 'Công nghệ phần mềm',
        code: '22.11',
        schedule: 'Thứ 3 (Tiết 1-3)',
        semester: 'HK1 (2026-2027)'
      }
    ];

    it('Phát hiện sinh viên trùng lịch học khi đăng ký lớp khác cùng Thứ 3 Tiết 2-4', () => {
      const res = ScheduleConflictService.detectStudentConflict({
        studentId: 'sv-01',
        studentName: 'Nguyễn Văn A',
        newSchedule: 'Thứ 3 (Tiết 2-4)',
        semester: 'HK1 (2026-2027)',
        enrolledClasses
      });

      expect(res.hasConflict).toBe(true);
      expect(res.error).toContain('Trùng lịch học');
    });

    it('Không xung đột nếu sinh viên học lớp khác vào Thứ 4', () => {
      const res = ScheduleConflictService.detectStudentConflict({
        studentId: 'sv-01',
        studentName: 'Nguyễn Văn A',
        newSchedule: 'Thứ 4 (Tiết 1-3)',
        semester: 'HK1 (2026-2027)',
        enrolledClasses
      });

      expect(res.hasConflict).toBe(false);
    });
  });
});
