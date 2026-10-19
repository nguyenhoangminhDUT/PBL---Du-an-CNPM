const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '../data/all_comprehensive_questions.json');
const questions = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

// Topic metadata
const topicMeta = {
  SE1: {
    code: 'SE1',
    name: 'SE1: Tổng quan Công nghệ phần mềm',
    desc: 'Bản chất phần mềm, khủng hoảng phần mềm, đặc tính chất lượng, chi phí vòng đời, nghiên cứu khả thi và công cụ CASE.'
  },
  SE2: {
    code: 'SE2',
    name: 'SE2: Quản lý dự án & Các mô hình phát triển phần mềm',
    desc: 'Các mô hình phát triển (Thác nước, Bản mẫu, Chữ V, Xoắn ốc, Gia tăng, Agile/Scrum) và Quản lý dự án (WBS, Lập lịch, Quản lý rủi ro, SCM).'
  },
  SE3: {
    code: 'SE3',
    name: 'SE3: Phân tích & Đặc tả yêu cầu phần mềm',
    desc: 'Kỹ nghệ yêu cầu, Yêu cầu chức năng/phi chức năng/miền, Tài liệu đặc tả SRS chuẩn IEEE 830/29148, Biểu đồ Use Case và Thẩm định yêu cầu.'
  },
  SE4: {
    code: 'SE4',
    name: 'SE4: Thiết kế phần mềm & Kiến trúc hệ thống',
    desc: 'Thiết kế mô-đun, Độ gắn kết (Cohesion), Độ ghép nối (Coupling), Mẫu kiến trúc (MVC, Phân lớp, Repository, Client-Server, Pipe & Filter) và Thiết kế giao diện (UI/GUI).'
  },
  SE5: {
    code: 'SE5',
    name: 'SE5: Lập trình & Kiểm thử phần mềm',
    desc: 'Verification & Validation (Boehm), Các mức kiểm thử (Unit, Integration [Stub/Driver], System, Regression), Kỹ thuật Hộp đen (Biên, Tương đương), Hộp trắng (ĐTLĐK, Cyclomatic).'
  }
};

function determineTopic(q, index) {
  const qText = q.question_text.toLowerCase();
  const expl = (q.explanation || '').toLowerCase();
  const optionsText = q.options.join(' ').toLowerCase();
  const fullText = qText + ' ' + optionsText + ' ' + expl;

  // Rule 0: Specific docx files
  // 17-4-2026.docx is 100% testing & V&V -> SE5
  if (q.source_file === '17-4-2026.docx' || (q._source && q._source.includes('17-4-2026'))) {
    return 'SE5';
  }

  // 13-3-2026.docx is 100% requirements & SRS -> SE3
  if (q.source_file === '13-3-2026.docx' || (q._source && q._source.includes('13-3-2026'))) {
    return 'SE3';
  }

  // Process Sequence & SDLC Steps -> SE2
  if (qText.includes('tiến trình phát triển hệ thống') || qText.includes('trình tự phát triển đúng')) {
    return 'SE2';
  }

  // Rule 1: Testing & V&V (SE5)
  if (
    qText.includes('kiểm thử') ||
    qText.includes('gỡ rối') ||
    qText.includes('gỡ lỗi') ||
    qText.includes('debugging') ||
    (qText.includes('verification') && qText.includes('validation')) ||
    (qText.includes('xác minh') && qText.includes('xác nhận') && qText.includes('boehm')) ||
    qText.includes('hộp trắng') ||
    qText.includes('hộp đen') ||
    qText.includes('hộp ñen') ||
    qText.includes('white-box') ||
    qText.includes('black-box') ||
    qText.includes('luồng điều khiển') ||
    (qText.includes('luồng dữ liệu') && qText.includes('kiểm thử')) ||
    qText.includes('cyclomat') ||
    qText.includes('giá trị biên') ||
    qText.includes('lớp tương đương') ||
    qText.includes('nút trám') ||
    qText.includes('stub') ||
    (qText.includes('driver') && qText.includes('trình điều khiển')) ||
    qText.includes('test case') ||
    qText.includes('ca kiểm thử') ||
    qText.includes('dữ liệu thử') ||
    qText.includes('phán xét kiểm thử') ||
    qText.includes('kịch bản kiểm thử') ||
    qText.includes('mức kiểm thử') ||
    qText.includes('tdd') ||
    qText.includes('test-driven')
  ) {
    // If asking about requirements review/validation without testing context -> SE3
    if ((qText.includes('thẩm định yêu cầu') || qText.includes('xác nhận yêu cầu') || qText.includes('đánh giá yêu cầu')) &&
        !qText.includes('hộp trắng') && !qText.includes('hộp đen') && !qText.includes('ca kiểm thử')) {
      return 'SE3';
    }
    return 'SE5';
  }

  // Rule 2: Software Design & Architecture & UI (SE4)
  if (
    qText.includes('coupling') ||
    qText.includes('cohesion') ||
    qText.includes('ghép nối') ||
    qText.includes('gắn kết') ||
    qText.includes('thiết kế kiến trúc') ||
    qText.includes('kiến trúc phần mềm') ||
    qText.includes('kiến trúc thành phần') ||
    qText.includes('mẫu thiết kế') ||
    qText.includes('mvc') ||
    qText.includes('pipe and filter') ||
    qText.includes('client-server') ||
    qText.includes('kho lưu trữ') && qText.includes('kiến trúc') ||
    qText.includes('repository architecture') ||
    qText.includes('giao diện người dùng') ||
    qText.includes('thiết kế giao diện') ||
    qText.includes('shneerman') ||
    qText.includes('mô hình 4+1') ||
    qText.includes('độ đo chất lượng thiết kế') ||
    qText.includes('thiết kế phần mềm') ||
    qText.includes('pha thiết kế') ||
    qText.includes('tài liệu thiết kế') ||
    qText.includes('thiết kế hướng đến sự thay đổi') ||
    qText.includes('thiết kế hướng đối tượng') ||
    qText.includes('thiết kế hướng chức năng') ||
    qText.includes('nói về thiết kế') ||
    qText.includes('đặc trưng của một thiết kế') ||
    fullText.includes('loose coupling') ||
    fullText.includes('high cohesion')
  ) {
    return 'SE4';
  }

  // Rule 3: Requirements Engineering & SRS & Use Case (SE3)
  if (
    qText.includes('yêu cầu') ||
    qText.includes('srs') ||
    qText.includes('use case') ||
    qText.includes('lược đồ use case') ||
    qText.includes('actor') ||
    qText.includes('tác nhân') ||
    qText.includes('khơi gợi') ||
    qText.includes('khơi mở') ||
    qText.includes('eliciting') ||
    qText.includes('elicitation') ||
    qText.includes('ieee 830') ||
    qText.includes('ieee 29148') ||
    qText.includes('đặc tả yêu cầu') ||
    qText.includes('đặc tả hệ thống') ||
    qText.includes('yêu cầu chức năng') ||
    qText.includes('yêu cầu phi chức năng') ||
    qText.includes('yêu cầu miền') ||
    qText.includes('đánh giá yêu cầu') ||
    qText.includes('thẩm định yêu cầu') ||
    qText.includes('xác nhận yêu cầu') ||
    (qText.includes('mượn sách') && qText.includes('đăng nhập')) ||
    (qText.includes('thủ thư') && qText.includes('mượn sách')) ||
    qText.includes('fast (facilitated application specification') ||
    qText.includes('delphi') ||
    qText.includes('phân tích yêu cầu') ||
    qText.includes('thu thập yêu cầu') ||
    qText.includes('hoạt động đặc tả phần mềm') ||
    qText.includes('ràng buộc về quyền hạn (authorization)') ||
    qText.includes('dữ liệu của người dùng a')
  ) {
    return 'SE3';
  }

  // Rule 4: Project Management & SDLC Models (SE2)
  if (
    qText.includes('mô hình phát triển') ||
    qText.includes('mô hình tiến trình') ||
    qText.includes('vòng đời phát triển') ||
    qText.includes('thác nước') ||
    qText.includes('waterfall') ||
    qText.includes('prototype') ||
    qText.includes('prototyping') ||
    qText.includes('bản mẫu') ||
    qText.includes('mẫu thử') ||
    qText.includes('chế thử') ||
    qText.includes('xoắn ốc') ||
    qText.includes('spiral') ||
    qText.includes('gia tăng') ||
    qText.includes('incremental') ||
    qText.includes('tuần tự tuyến tính') ||
    qText.includes('chữ v') ||
    qText.includes('v-model') ||
    qText.includes('agile') ||
    qText.includes('scrum') ||
    qText.includes('sprint') ||
    qText.includes('user story') ||
    qText.includes('product backlog') ||
    qText.includes('kanban') ||
    qText.includes('extreme programming') ||
    qText.includes('quản lý dự án') ||
    qText.includes('wbs') ||
    qText.includes('lập lịch') ||
    qText.includes('kế hoạch dự án') ||
    qText.includes('quản lý rủi ro') ||
    qText.includes('quản lý cấu hình') ||
    qText.includes('scm') ||
    qText.includes('tổ dự án') ||
    (qText.includes('nhóm') && (qText.includes('ngang quyền') || qText.includes('quyền lực'))) ||
    qText.includes('nhân tố hạn chế (constraints)') ||
    qText.includes('trình tự phát triển đúng') ||
    qText.includes('giai đoạn nào trong vòng đời')
  ) {
    return 'SE2';
  }

  // Rule 5: SE1 (Overview, Crisis, Software Nature, Feasibility, CASE, Costs)
  return 'SE1';
}

const classified = questions.map((q, idx) => {
  const code = determineTopic(q, idx);
  return {
    ...q,
    topic_code: code,
    topic_name: topicMeta[code].name
  };
});

// Calculate statistics
const stats = { SE1: 0, SE2: 0, SE3: 0, SE4: 0, SE5: 0 };
classified.forEach(q => {
  stats[q.topic_code]++;
});

console.log("=== KẾT QUẢ PHÂN LOẠI CHÍNH XÁC ===");
console.log(`- SE1: ${stats.SE1} câu (${topicMeta.SE1.name})`);
console.log(`- SE2: ${stats.SE2} câu (${topicMeta.SE2.name})`);
console.log(`- SE3: ${stats.SE3} câu (${topicMeta.SE3.name})`);
console.log(`- SE4: ${stats.SE4} câu (${topicMeta.SE4.name})`);
console.log(`- SE5: ${stats.SE5} câu (${topicMeta.SE5.name})`);
console.log(`\n=> TỔNG CÂU ÔN THI GIỮA KỲ (SE1 + SE2 + SE3): ${stats.SE1 + stats.SE2 + stats.SE3} CÂU`);
console.log(`=> TỔNG CÂU ÔN THI CUỐI KỲ / CHUYÊN ĐỀ (SE4 + SE5): ${stats.SE4 + stats.SE5} CÂU`);
console.log(`=> TỔNG CỘNG TOÀN BỘ NGÂN HÀNG: ${classified.length} CÂU`);

// Write back to all_comprehensive_questions.json
fs.writeFileSync(inputPath, JSON.stringify(classified, null, 2), 'utf8');
console.log(`\n💾 Đã cập nhật file: ${inputPath}`);
