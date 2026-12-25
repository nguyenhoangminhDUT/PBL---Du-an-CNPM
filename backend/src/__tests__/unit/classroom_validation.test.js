jest.mock('../../infrastructure/database/postgres', () => ({ query: jest.fn(), getClient: jest.fn() }));
jest.mock('../../infrastructure/services/AuditService', () => ({ log: jest.fn() }));

const { query, getClient } = require('../../infrastructure/database/postgres');
const { validateClassroom } = require('../../domain/services/ClassroomValidation');
const Schedule = require('../../domain/services/ScheduleConflictService');
const {
  CreateClassroomUseCase, UpdateClassroomUseCase, CheckScheduleConflictUseCase
} = require('../../application/use_cases/classroom/ClassroomUseCases');

const currentUser = { role: 'teacher', id: 'gv1' };
const input = {
  name: 'Công nghệ phần mềm', code: '22.11', room: 'F302',
  schedule: 'Thứ 2 (Tiết 1-3)', semester: 'HK1 (2026-2027)', academicYear: '2026-2027',
  currentUser
};
const create = new CreateClassroomUseCase();
const update = new UpdateClassroomUseCase();
const preview = new CheckScheduleConflictUseCase();

beforeEach(() => jest.resetAllMocks());

describe('Dữ liệu lớp học phần', () => {
  test.each(['22.11', '22.12', '23NH89', '23NH89.111', '23NH89.123', 'CNPM01', 'CNPM-K21-01'])(
    'chuẩn hóa mã %s', code => {
      expect(validateClassroom({ ...input, code: '  ' + code.toLowerCase() + ' ' }).code).toBe(code);
    }
  );

  test.each(['FG', 'f', ' ', '123', '22.', '22..11', '22.11.', '23 NH89', 'a1', '!@#', null, 123, {}, ['22.11']])(
    'không cho tạo với mã %p', async code => {
      await expect(create.execute({ ...input, code })).rejects.toMatchObject({ statusCode: 400 });
      expect(getClient).not.toHaveBeenCalled();
    }
  );

  test.each([
    { name: ' ' }, { name: 'f' }, { name: '123' }, { name: 'a'.repeat(151) }, { name: 2 },
    { subjectId: 'không đúng' }, { room: '   ' }, { room: 'a'.repeat(51) }, { room: false },
    { semester: 'HK9' }, { academicYear: '2026-2026' }, { academicYear: '2027-2028' }
  ])('từ chối thông tin sai %p', async change => {
    await expect(create.execute({ ...input, ...change })).rejects.toMatchObject({ statusCode: 400 });
  });

  test.each([
    'Thứ 9', 'Thứ 9 (Tiết 1-3)', 'Thứ 8 (1-2)', 'Thứ 20 (1-3)', 'Thứ 2', 'Thứ 2 rác (1-3)',
    'T2 (0-4)', 'T2 (-1-4)', 'T3 (1-13)', 'Thứ 3 (Tiết 6-3)', 'T5 (5-7', 'T2 (Tiết 3) abc',
    'T2 (1-3), Thứ 9', 'Thứ 9, T3 (1-3)', 'T3 (1-2),', 'T3 (1-2) + T3 (2-5)', 'CN (2), CN (2)',
    Array(9).fill(0).map((_, i) => 'T2 (' + (i + 1) + ')').join(','),
    null, undefined, '', '  ', 9, ['Thứ 3']
  ])('kiểm tra trước và lưu đều từ chối lịch %p', async schedule => {
    for (const useCase of [preview, create]) {
      await expect(useCase.execute({ ...input, schedule })).rejects.toMatchObject({ statusCode: 400 });
    }
    expect(query).not.toHaveBeenCalled();
    expect(getClient).not.toHaveBeenCalled();
  });

  test('giữ cách viết tắt, Chủ Nhật, tiết đơn và nhiều buổi hợp lệ', () => {
    expect(Schedule.validateSchedule('Thu hai (1-3) và T2 tiết 4; Thứ Bảy (7 đến 9) + CN (10–12)'))
      .toBe('Thứ 2 (Tiết 1-3), Thứ 2 (Tiết 4-4), Thứ 7 (Tiết 7-9), Chủ Nhật (Tiết 10-12)');
  });

  test('không bỏ sót buổi đúng trong bản ghi cũ có một buổi sai', () => {
    expect(Schedule.findScheduleOverlap('Thứ 9; T2 (2-3)', input.schedule)).toMatchObject({ isOverlap: true });
  });

  test('cùng học kỳ nhưng khác năm hoặc khác học kỳ không bị báo trùng', () => {
    expect(Schedule.isSameSemester('HK1', '2025-2026', 'HK1', '2026-2027')).toBe(false);
    expect(Schedule.isSameSemester('HK1', '2025-2026', 'HK2', '2025-2026')).toBe(false);
    expect(Schedule.isSameSemester('Học kỳ 1 (2026-2027)', null, 'HK1', '2026-2027')).toBe(true);
  });
});

describe('Lưu lớp và kiểm tra xung đột', () => {
  const old = { ...input, id: 'lop', teacher_id: 'gv1', academic_year: input.academicYear, subject_id: null };
  const client = { query: jest.fn(), release: jest.fn() };
  let others;
  beforeEach(() => {
    others = [];
    getClient.mockResolvedValue(client);
    client.query.mockImplementation(async (sql, values) => {
      if (sql.includes('FOR UPDATE')) return { rows: [old] };
      if (sql.includes('shares_students')) return { rows: others };
      if (sql.includes('UPPER(TRIM(code))')) return { rows: others.filter(c => c.code === values[0]) };
      if (/^(INSERT|UPDATE)/.test(sql)) return { rows: [{ ...old, name: values[0], code: values[1], schedule: values[7] }] };
      return { rows: [] };
    });
  });
  test.each([{ code: 'FG' }, { code: '' }, { schedule: 'Thứ 9' }, { schedule: null }, { room: ' ' }])(
    'không thể dùng cập nhật để lưu %p', async change => {
      await expect(update.execute({ classroomId: 'lop', currentUser, ...change })).rejects.toMatchObject({ statusCode: 400 });
      expect(client.query).not.toHaveBeenCalledWith(expect.stringMatching(/^UPDATE/), expect.anything());
      expect(client.query).toHaveBeenCalledWith('ROLLBACK');
      expect(client.release).toHaveBeenCalled();
    }
  );

  test('cập nhật một phần bảo toàn các trường còn lại', async () => {
    const saved = await update.execute({ classroomId: 'lop', currentUser, code: ' 23nh89 ' });
    expect(saved).toMatchObject({ code: '23NH89', name: input.name, schedule: input.schedule });
    expect(client.query).toHaveBeenCalledWith('COMMIT');
  });

  test('từ chối sửa lớp giảng viên khác', async () => {
    await expect(update.execute({ classroomId: 'lop', currentUser: { ...currentUser, id: 'gv2' } }))
      .rejects.toMatchObject({ statusCode: 403 });
  });

  test('mã trùng kể cả khi đổi lịch', async () => {
    others = [{ ...old, id: 'lop2', code: 'CNPM01', schedule: 'Thứ 4 (Tiết 4-6)' }];
    await expect(update.execute({ classroomId: 'lop', currentUser, code: ' cnpm01 ' }))
      .rejects.toMatchObject({ statusCode: 409 });
  });

  test.each([
    ['giảng dạy', { teacher_id: 'gv1' }],
    ['phòng học', { room: ' f 302 ' }],
    ['sinh viên', { shares_students: true }]
  ])('kiểm tra lại trùng lịch %s khi lưu', async (message, match) => {
    others = [{ ...old, id: 'lop2', code: '22.12', teacher_id: 'gv2', room: 'A201', schedule: 'T2 (3-5)', ...match }];
    await expect(update.execute({ classroomId: 'lop', currentUser })).rejects.toMatchObject({
      statusCode: 409, message: expect.stringContaining(message)
    });
    expect(client.query).toHaveBeenCalledWith('ROLLBACK');
  });

  test('khi quản trị viên sửa, kiểm tra giảng viên phụ trách lớp', async () => {
    query.mockResolvedValueOnce({ rows: [old] }).mockResolvedValueOnce({ rows: [{ ...old, id: 'lop2', room: 'A201' }] });
    const result = await preview.execute({ ...input, excludeClassId: 'lop', currentUser: { id: 'admin', role: 'admin' } });
    expect(result.teacherConflict).not.toBeNull();
  });
});

describe('Kiểm tra danh sách sinh viên', () => {
  const { validateStudent } = require('../../domain/services/ClassroomValidation');
  const generator = require('../../domain/services/SequentialStudentIdGenerator');

  test.each([
    null, { studentId: 'ABC' }, { studentId: ['102210101'] },
    { studentId: '102210101', email: '102210102@sv1.dut.udn.vn' },
    { studentId: '102210101', email: 'abc@' }, { studentId: '102210101', studentClass: 42 }
  ])('không nhận thông tin sai %p', item => {
    expect(() => validateStudent(item)).toThrow();
  });

  test('giữ nguyên số 0 đầu MSSV khi đọc danh sách', () => {
    expect(validateStudent({ studentCode: ' 012345678 ', name: ' Lê An ' }))
      .toMatchObject({ studentId: '012345678', fullName: 'Lê An' });
  });

  test.each([
    { startStudentId: '999999999999' }, { extraStudentIds: ['FG'] },
    { excludedIds: '102210101' }, { count: true }
  ])('không bỏ qua dữ liệu sai khi tạo dải %p', changes => {
    expect(() => generator.generate({ startStudentId: '102210101', count: 2, ...changes })).toThrow();
  });
});
