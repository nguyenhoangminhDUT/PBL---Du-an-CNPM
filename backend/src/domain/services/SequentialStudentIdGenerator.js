const { ValidationError } = require('../errors/DomainError');

/**
 * SequentialStudentIdGenerator (Domain Service)
 * Hỗ trợ sinh dải MSSV liên tiếp và kết hợp danh sách sinh viên học lại/ngoài dải.
 */
class SequentialStudentIdGenerator {
  /**
   * Validate định dạng MSSV (chỉ gồm chữ số, độ dài 8 - 12 ký tự)
   * @param {string} studentId
   * @returns {boolean}
   */
  static isValidStudentId(studentId) {
    if (!studentId || typeof studentId !== 'string') return false;
    const clean = studentId.trim();
    return /^\d{8,12}$/.test(clean);
  }

  /**
   * Sinh danh sách MSSV theo dải liên tiếp kết hợp sinh viên học lại
   * @param {object} params
   * @param {string} params.startStudentId - MSSV bắt đầu (chỉ số, độ dài 8-12)
   * @param {number} params.count - Số lượng sinh viên trong dải (1 <= count <= 200)
   * @param {Array<string>} [params.excludedIds] - Danh sách MSSV bảo lưu/nghỉ học cần loại trừ
   * @param {Array<string>} [params.extraStudentIds] - Danh sách MSSV học lại/ngoài dải
   * @returns {Array<{ studentId: string, source: 'sequential' | 'extra' }>}
   */
  static generate({ startStudentId, count, excludedIds = [], extraStudentIds = [] }) {
    const cleanStart = (startStudentId || '').toString().trim();
    if (!this.isValidStudentId(cleanStart)) {
      throw new ValidationError('MSSV bắt đầu không hợp lệ (phải là chuỗi số từ 8 đến 12 chữ số)');
    }

    const numCount = Number(count);
    if (!Number.isInteger(numCount) || numCount < 1 || numCount > 200) {
      throw new ValidationError('Số lượng sinh viên tạo theo dải phải từ 1 đến 200');
    }

    const excludedSet = new Set(
      (excludedIds || []).map(id => (id || '').toString().trim()).filter(Boolean)
    );

    const result = [];
    const seen = new Set();

    // 1. Sinh dải liên tiếp
    const startBig = BigInt(cleanStart);
    const targetLength = cleanStart.length;

    for (let i = 0; i < numCount; i++) {
      const currentId = String(startBig + BigInt(i)).padStart(targetLength, '0');
      if (!excludedSet.has(currentId) && !seen.has(currentId)) {
        seen.add(currentId);
        result.push({
          studentId: currentId,
          source: 'sequential'
        });
      }
    }

    // 2. Hợp nhất danh sách sinh viên học lại / ngoài dải
    if (Array.isArray(extraStudentIds)) {
      for (const rawExtra of extraStudentIds) {
        const extraId = (rawExtra || '').toString().trim();
        if (this.isValidStudentId(extraId) && !excludedSet.has(extraId) && !seen.has(extraId)) {
          seen.add(extraId);
          result.push({
            studentId: extraId,
            source: 'extra'
          });
        }
      }
    }

    return result;
  }
}

module.exports = SequentialStudentIdGenerator;
