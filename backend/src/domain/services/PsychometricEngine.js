/**
 * PBL3: Computerized Adaptive Testing (CAT) - Psychometric Engine
 * Cung cấp các thuật toán đo lường tâm trắc học:
 * - Cầu nối Rasch 1PL IRT & Elo Rating
 * - Cập nhật năng lực động (Dynamic K-factor)
 * - Tự động cân chỉnh ngân hàng câu hỏi (Self-calibrating Item Bank)
 * - Lựa chọn câu hỏi tối ưu (Maximum Information & Distance Minimization)
 * - Tiêu chuẩn dừng bài thi (Convergence SEM & Length Stopping)
 */

class PsychometricEngine {
  // Điểm năng lực cơ sở
  static DEFAULT_THETA = 1200;
  static MIN_THETA = 600;
  static MAX_THETA = 2400;

  // Thang cấp độ tương ứng với điểm Elo / IRT
  static PROFICIENCY_LEVELS = [
    { name: 'Cơ bản (Beginner)', min: 0, max: 1000, color: '#38bdf8' },
    { name: 'Thông hiểu (Intermediate)', min: 1001, max: 1350, color: '#4ade80' },
    { name: 'Vận dụng (Advanced)', min: 1351, max: 1700, color: '#facc15' },
    { name: 'Thành thạo (Expert)', min: 1701, max: 9999, color: '#f87171' }
  ];

  /**
   * Tính xác suất làm đúng câu hỏi dựa trên hàm Logistic Rasch 1PL / Elo
   * P(θ, b) = 1 / (1 + 10^((b - θ) / 400))
   * @param {number} theta - Năng lực thí sinh
   * @param {number} difficulty - Độ khó câu hỏi
   * @returns {number} Xác suất (0.0 đến 1.0)
   */
  static getExpectedScore(theta, difficulty) {
    const exponent = (difficulty - theta) / 400;
    return 1 / (1 + Math.pow(10, exponent));
  }

  /**
   * Tính hệ số nhảy bước (Dynamic K-factor)
   * Ở các câu đầu, K lớn để nhanh chóng tìm ra dải năng lực
   * Ở các câu sau, K nhỏ để điểm số hội tụ ổn định
   * @param {number} stepNumber - Số thứ tự câu hỏi hiện tại (1, 2, 3...)
   * @returns {number} K-factor
   */
  static getDynamicKFactor(stepNumber) {
    if (stepNumber <= 3) return 48; // Giai đoạn thăm dò mạnh
    if (stepNumber <= 7) return 32; // Giai đoạn thu hẹp dải
    if (stepNumber <= 12) return 24; // Giai đoạn tinh chỉnh
    return 16;                      // Giai đoạn hội tụ
  }

  /**
   * Cập nhật năng lực thí sinh sau khi trả lời
   * θ_new = θ_old + K * (Actual - Expected)
   * @param {number} currentTheta - Năng lực hiện tại
   * @param {number} difficulty - Độ khó câu hỏi vừa làm
   * @param {boolean|number} isCorrect - 1 nếu đúng, 0 nếu sai (hoặc fraction)
   * @param {number} stepNumber - Thứ tự câu
   * @returns {number} Năng lực mới đã làm tròn và kẹp trong ngưỡng
   */
  static updateTheta(currentTheta, difficulty, isCorrect, stepNumber = 1) {
    const actual = typeof isCorrect === 'boolean' ? (isCorrect ? 1 : 0) : Number(isCorrect);
    const expected = this.getExpectedScore(currentTheta, difficulty);
    const k = this.getDynamicKFactor(stepNumber);
    const delta = k * (actual - expected);
    const newTheta = Math.round(currentTheta + delta);
    return Math.max(this.MIN_THETA, Math.min(this.MAX_THETA, newTheta));
  }

  /**
   * Tự động cân chỉnh độ khó câu hỏi (Crowd-sourced calibration)
   * b_new = b_old + K_item * (Expected - Actual)
   * Nếu thí sinh giỏi làm sai, độ khó tăng; nếu thí sinh yếu làm đúng, độ khó giảm
   */
  static updateItemDifficulty(currentDifficulty, theta, isCorrect, kFactorItem = 16) {
    const actual = typeof isCorrect === 'boolean' ? (isCorrect ? 1 : 0) : Number(isCorrect);
    const expected = this.getExpectedScore(theta, currentDifficulty);
    const delta = kFactorItem * (expected - actual);
    const newDiff = Math.round(currentDifficulty + delta);
    return Math.max(700, Math.min(2200, newDiff));
  }

  /**
   * Ước lượng sai số chuẩn SEM (Standard Error of Measurement)
   * SEM ≈ 1 / sqrt( sum( P_i * (1 - P_i) ) )
   */
  static calculateSEM(history = []) {
    if (history.length === 0) return 999;
    let informationSum = 0;
    for (const h of history) {
      const p = this.getExpectedScore(h.thetaBefore, h.difficultyRating);
      informationSum += p * (1 - p);
    }
    if (informationSum <= 0.0001) return 999;
    // Chuẩn hóa SEM sang thang Elo (nhân 400)
    return Number((400 / Math.sqrt(informationSum)).toFixed(2));
  }

  /**
   * Kiểm tra điều kiện dừng bài thi dựa trên sự hội tụ (Convergence Stopping)
   * Nếu trong 3-4 câu gần nhất, biến thiên điểm số rất nhỏ và đã đạt số câu tối thiểu
   */
  static isAbilityConverged(history = [], minQuestions = 8, varianceThreshold = 30) {
    if (history.length < minQuestions) return false;
    const windowSize = Math.min(4, history.length);
    const recent = history.slice(-windowSize);
    const thetas = recent.map(r => r.thetaAfter);
    const maxTheta = Math.max(...thetas);
    const minTheta = Math.min(...thetas);
    return (maxTheta - minTheta) <= varianceThreshold;
  }

  /**
   * Thuật toán lựa chọn câu hỏi tối ưu tiếp theo (Item Selection)
   * Tiêu chuẩn: Gần năng lực hiện tại nhất (Min Distance), cân bằng chủ đề, tránh câu đã hỏi
   * @param {Array} availableQuestions - Toàn bộ câu hỏi trong đề/ngân hàng
   * @param {number} currentTheta - Năng lực hiện tại của thí sinh
   * @param {Array<string>} askedQuestionIds - Danh sách ID câu hỏi đã làm
   * @param {string|null} preferredTopicId - Ưu tiên chủ đề nếu có
   * @returns {object|null} Câu hỏi được chọn
   */
  static selectNextQuestion(availableQuestions, currentTheta, askedQuestionIds = [], preferredTopicId = null, options = {}) {
    if (!Array.isArray(availableQuestions) || availableQuestions.length === 0) return null;

    const askedSet = new Set(askedQuestionIds);
    const candidates = availableQuestions.filter(q => !askedSet.has(q.id));
    if (candidates.length === 0) return null;

    // Chuẩn hóa điểm độ khó của từng câu hỏi
    const scoredCandidates = candidates.map(q => {
      let rating = q.difficultyRating;
      if (typeof rating !== 'number' || isNaN(rating)) {
        // Mapeo từ chuỗi difficulty sang điểm Elo chuẩn nếu chưa có rating
        if (q.difficulty === 'easy') rating = 950;
        else if (q.difficulty === 'hard') rating = 1550;
        else rating = 1200;
      }
      const distance = Math.abs(rating - currentTheta);
      const isPreferredTopic = preferredTopicId && q.topicId === preferredTopicId;
      return {
        question: q,
        difficultyRating: rating,
        distance,
        isPreferredTopic
      };
    });

    // Sắp xếp: Ưu tiên chủ đề cân bằng trước, sau đó sắp xếp theo khoảng cách độ khó
    scoredCandidates.sort((a, b) => {
      if (a.isPreferredTopic && !b.isPreferredTopic) return -1;
      if (!a.isPreferredTopic && b.isPreferredTopic) return 1;
      return a.distance - b.distance;
    });

    const { randomize = true, tolerance = 25 } = options;
    const bestDistance = scoredCandidates[0].distance;

    // Chọn câu hỏi: nếu randomize bật, chỉ lấy ngẫu nhiên giữa các câu có khoảng cách gần sát bestDistance (<= tolerance)
    if (randomize) {
      const equivalentCandidates = scoredCandidates.filter(c => Math.abs(c.distance - bestDistance) <= tolerance);
      const chosen = equivalentCandidates[Math.floor(Math.random() * equivalentCandidates.length)];
      return {
        ...chosen.question,
        difficultyRating: chosen.difficultyRating
      };
    }

    const chosen = scoredCandidates[0];
    return {
      ...chosen.question,
      difficultyRating: chosen.difficultyRating
    };
  }

  /**
   * Quy đổi điểm năng lực θ sang Thang điểm 10 và thống kê kết quả bài thi
   */
  static evaluatePerformance(finalTheta, history = []) {
    // Quy đổi θ từ dải [800, 1800] sang thang điểm 10 [0.0 -> 10.0]
    const normalizedScore = Math.max(0, Math.min(10, ((finalTheta - 800) / (1800 - 800)) * 10));
    const roundedScore = Number(normalizedScore.toFixed(1));

    const totalAnswered = history.length;
    const correctCount = history.filter(h => h.isCorrect).length;
    const accuracyRate = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

    // Xác định cấp độ năng lực
    let level = this.PROFICIENCY_LEVELS[0];
    for (const lvl of this.PROFICIENCY_LEVELS) {
      if (finalTheta >= lvl.min && finalTheta <= lvl.max) {
        level = lvl;
        break;
      }
    }

    // Biểu đồ quỹ đạo năng lực qua từng câu
    const trajectory = history.map((h, idx) => ({
      step: idx + 1,
      questionId: h.questionId,
      questionText: h.questionText,
      difficultyRating: h.difficultyRating,
      isCorrect: h.isCorrect,
      thetaAfter: h.thetaAfter
    }));

    return {
      finalTheta,
      scale10Score: roundedScore,
      percentage: Math.round(roundedScore * 10),
      totalAnswered,
      correctCount,
      accuracyRate,
      proficiencyLevel: level.name,
      levelColor: level.color,
      sem: this.calculateSEM(history),
      trajectory
    };
  }
}

module.exports = PsychometricEngine;
