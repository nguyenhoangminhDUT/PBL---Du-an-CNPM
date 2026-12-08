// Chuyên đề PM4: Lập kế hoạch Chi phí, Rủi ro, Chất lượng, Truyền thông & Mua sắm - EVM, Reserve, Six Sigma, COQ, Hợp đồng (Slide 3.Project_planning.pdf & PMBOK)
module.exports = [
  // ==================== HARD (16 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Một dự án phần mềm có Tổng ngân sách khi hoàn thành BAC = 1.000 triệu VNĐ, thực hiện đều trong 10 tháng. Cuối tháng thứ 5, giá trị kế hoạch PV = 500 triệu VNĐ, khối lượng công việc thực tế đã hoàn thành tương ứng giá trị thu được EV = 400 triệu VNĐ, và chi phí thực tế đã chi ra AC = 500 triệu VNĐ. Đánh giá sức khỏe dự án và dự báo tổng chi phí khi hoàn thành EAC = BAC / CPI nào sau đây là CHÍNH XÁC?',
    options: [
      'Dự án đang chậm tiến độ (SPI = 0,80), vượt ngân sách (CPI = 0,80) và dự báo tổng chi phí EAC = 1.250 triệu VNĐ.',
      'Dự án đang vượt tiến độ (SPI = 1,25), tiết kiệm ngân sách (CPI = 1,25) và dự báo tổng chi phí EAC = 800 triệu VNĐ.',
      'Dự án đang đúng tiến độ (SPI = 1,00), vượt ngân sách (CPI = 0,80) và dự báo tổng chi phí EAC = 1.100 triệu VNĐ.',
      'Dự án đang chậm tiến độ (SPI = 0,80), đúng ngân sách (CPI = 1,00) và dự báo tổng chi phí EAC = 1.000 triệu VNĐ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Bài tập tổng hợp EVM):
Từ dữ kiện BAC = 1.000, PV = 500, EV = 400, AC = 500:
- Chỉ số hiệu suất tiến độ: SPI = EV / PV = 400 / 500 = 0,80 (< 1 => chậm tiến độ, SV = 400 - 500 = -100tr).
- Chỉ số hiệu suất chi phí: CPI = EV / AC = 400 / 500 = 0,80 (< 1 => vượt ngân sách / lạm chi, CV = 400 - 500 = -100tr).
- Dự báo tổng chi phí khi hoàn thành (giả định hiệu suất CPI hiện tại tiếp diễn): EAC = BAC / CPI = 1.000 / 0,80 = 1.250 triệu VNĐ (cần chi thêm ETC = EAC - AC = 750tr).
✅ Giải thích đáp án đúng: SPI = 0,80 (chậm tiến độ), CPI = 0,80 (vượt ngân sách), EAC = 1.250 triệu VNĐ.
⚠️ Lưu ý bẫy thi: Đừng thấy PV = 500 và AC = 500 bằng nhau mà tưởng dự án đúng ngân sách! So sánh ngân sách luôn phải đặt EV (400) cạnh AC (500), không bao giờ so PV với AC.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Trong quá trình lập ngân sách dự án ERP, tổng chi phí ước tính cộng dồn từ các gói công việc WBS là 2,0 tỷ VNĐ. PM trích lập Quỹ dự phòng rủi ro đã nhận diện (Contingency Reserve) là 200 triệu VNĐ, và Nhà tài trợ phê duyệt thêm Quỹ dự phòng quản lý (Management Reserve) cho các biến cố chưa biết là 150 triệu VNĐ. Đường cơ sở chi phí (Cost Baseline) và Tổng ngân sách dự án (Total Project Budget) lần lượt bằng bao nhiêu?',
    options: [
      'Cost Baseline = 2,20 tỷ VNĐ và Tổng ngân sách dự án = 2,35 tỷ VNĐ.',
      'Cost Baseline = 2,00 tỷ VNĐ và Tổng ngân sách dự án = 2,20 tỷ VNĐ.',
      'Cost Baseline = 2,35 tỷ VNĐ và Tổng ngân sách dự án = 2,35 tỷ VNĐ.',
      'Cost Baseline = 2,15 tỷ VNĐ và Tổng ngân sách dự án = 2,00 tỷ VNĐ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cấu trúc Ngân sách dự án & Hai loại Quỹ dự phòng):
Theo chuẩn PMBOK và Slide 3:
- Cost Baseline (Đường cơ sở chi phí) = Ước tính chi phí công việc (2,0 tỷ) + Contingency Reserve cho Known-Unknowns (0,20 tỷ) = 2,20 tỷ VNĐ (PM có thẩm quyền điều hành trong khung này).
- Total Project Budget (Tổng ngân sách dự án) = Cost Baseline (2,20 tỷ) + Management Reserve cho Unknown-Unknowns (0,15 tỷ) = 2,35 tỷ VNĐ (muốn dùng 150tr này PM phải xin Sponsor phê duyệt).
✅ Giải thích đáp án đúng: Cost Baseline = 2,20 tỷ VNĐ; Total Project Budget = 2,35 tỷ VNĐ.
⚠️ Lưu ý bẫy thi: Nhớ quy tắc bất di bất dịch: Contingency Reserve NẰM TRONG Cost Baseline; Management Reserve NẰM NGOÀI Cost Baseline!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Một dự án thương mại điện tử thực hiện Phân tích cây quyết định (Decision Tree) để chọn giữa hai kiến trúc máy chủ: Phương án A có 70% xác suất thu lợi nhuận +100.000 USD và 30% xác suất chịu lỗ -20.000 USD; Phương án B có 50% xác suất thu lợi nhuận +130.000 USD và 50% xác suất chịu lỗ -10.000 USD. Dựa trên Giá trị tiền tệ kỳ vọng (EMV), phương án nào tối ưu hơn và EMV của hai phương án lần lượt là bao nhiêu?',
    options: [
      'Chọn Phương án A vì EMV(A) = +64.000 USD cao hơn EMV(B) = +60.000 USD.',
      'Chọn Phương án B vì EMV(B) = +70.000 USD cao hơn EMV(A) = +50.000 USD.',
      'Chọn Phương án B vì EMV(B) = +60.000 USD cao hơn EMV(A) = +56.000 USD.',
      'Hai phương án tương đương nhau vì cả hai đều có EMV bằng đúng +64.000 USD.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Handbook of PM - Expected Monetary Value / EMV):
Công thức EMV = Σ (Xác suất P_i × Giá trị tiền tệ Impact_i):
- EMV(A) = 0,70 × (+100.000) + 0,30 × (-20.000) = +70.000 - 6.000 = +64.000 USD.
- EMV(B) = 0,50 × (+130.000) + 0,50 × (-10.000) = +65.000 - 5.000 = +60.000 USD.
✅ Giải thích đáp án đúng: EMV(A) = +64.000 USD > EMV(B) = +60.000 USD => Chọn Phương án A.
⚠️ Lưu ý bẫy thi: Khoản lỗ bắt buộc phải mang dấu ÂM (-) khi nhân xác suất và cộng đại số vào tổng EMV!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Đối chiếu hai tình huống thực tế sau theo khái niệm Chất lượng (Quality) và Cấp bậc/Đẳng cấp (Grade) trong bài giảng Chương 3: (1) Ứng dụng ghi chú văn bản đơn giản chỉ có 3 tính năng cơ bản nhưng chạy mượt, không hề có lỗi mất dữ liệu; (2) Siêu ứng dụng văn phòng tích hợp 50 tính năng AI cao cấp nhưng liên tục treo máy và làm hỏng tệp của người dùng. Nhận định nào sau đây chuẩn xác theo PMBOK?',
    options: [
      '(1) là Cấp bậc thấp nhưng Chất lượng cao (chấp nhận tốt); (2) là Cấp bậc cao nhưng Chất lượng thấp (không chấp nhận).',
      '(1) là Chất lượng thấp và Cấp bậc cao (phải hủy bỏ); (2) là Chất lượng cao và Cấp bậc thấp (đạt tiêu chuẩn bàn giao ngay).',
      'Cả (1) và (2) đều có Chất lượng thấp như nhau vì số lượng tính năng càng ít thì chất lượng phần mềm mặc nhiên càng kém.',
      'Cả (1) và (2) đều đạt chuẩn Six Sigma vì cấp bậc tính năng và chất lượng vận hành luôn luôn tỷ lệ thuận tuyệt đối.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Phân biệt Quality vs Grade):
Slide 3 trích dẫn nguyên lý vàng của PMBOK:
- Grade (Cấp bậc / Đẳng cấp): hạng mục phân loại theo số lượng tính năng/tiện nghi kỹ thuật (ít tính năng = Low Grade; nhiều tính năng cao cấp = High Grade).
- Quality (Chất lượng): mức độ các đặc tính vốn có đáp ứng đúng yêu cầu và không có khuyết tật vận hành.
- Nguyên lý cốt lõi: "Cấp bậc thấp (Low Grade) có thể hoàn toàn không phải vấn đề, nhưng Chất lượng thấp (Low Quality) LUÔN LUÔN là một vấn đề nghiêm trọng / thảm họa!".
✅ Giải thích đáp án đúng: (1) Low Grade + High Quality (tốt, đúng mục đích sản phẩm tối giản); (2) High Grade + Low Quality (thảm họa cần khắc phục).
⚠️ Lưu ý bẫy thi: Không bao giờ đánh đồng "ít tính năng" với "chất lượng kém"!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Doanh nghiệp A cần thuê đối tác ngoài xây dựng cổng thông tin giới thiệu sản phẩm đã có bản đặc tả giao diện và tính năng chốt cứng 100% (Bối cảnh 1). Ngược lại, Viện nghiên cứu B cần thuê đội chuyên gia thử nghiệm mô hình AI chẩn đoán y khoa tiên phong chưa từng có tiền lệ, phạm vi thuật toán phải khám phá và thay đổi liên tục (Bối cảnh 2). Loại hợp đồng mua sắm nào phân bổ rủi ro hợp lý nhất cho Bối cảnh 1 và Bối cảnh 2?',
    options: [
      'Bối cảnh 1 dùng Hợp đồng trọn gói giá cố định (Fixed Price); Bối cảnh 2 dùng Hợp đồng hoàn trả chi phí (Cost-Reimbursable / Cost-Plus).',
      'Bối cảnh 1 dùng Hợp đồng hoàn trả chi phí (Cost-Reimbursable); Bối cảnh 2 dùng Hợp đồng trọn gói giá cố định (Fixed Price).',
      'Cả hai bối cảnh đều bắt buộc dùng Hợp đồng giá cố định cứng (FFP) để chuyển 100% rủi ro nghiên cứu R&D sang nhà thầu.',
      'Bối cảnh 1 không cần ký hợp đồng văn bản; Bối cảnh 2 chỉ thanh toán sau 10 năm nếu bệnh viện không thay đổi công nghệ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Phân tích 3 loại Hợp đồng mua sắm: FP, CR, T&M):
- Fixed Price (FP - Giá cố định): tổng giá chốt trước, rủi ro vượt chi phí thuộc về NHÀ THẦU (Seller) -> chỉ phù hợp khi phạm vi/yêu cầu đã định nghĩa cực kỳ rõ ràng, ổn định (Bối cảnh 1).
- Cost-Reimbursable / Cost-Plus (CR - Hoàn trả chi phí thực tế + phí thưởng/lợi nhuận): rủi ro chi phí thuộc về BÊN MUA (Buyer) -> phù hợp với dự án R&D tiên phong có độ bất định cao, chưa thể chốt cứng phạm vi từ đầu (Bối cảnh 2; nếu ép Fixed Price nhà thầu sẽ từ chối hoặc cộng phí rủi ro cực đắt).
✅ Giải thích đáp án đúng: Bối cảnh 1 = Fixed Price; Bối cảnh 2 = Cost-Reimbursable.
⚠️ Lưu ý bẫy thi: Nhớ trục rủi ro chi phí: Fixed Price -> Rủi ro cao nhất cho Seller (Nhà thầu); Cost-Plus -> Rủi ro cao nhất cho Buyer (Chủ đầu tư).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Phân loại bốn khoản chi sau theo mô hình Chi phí chất lượng (COQ - Cost of Quality) trong bài giảng Chương 3: (1) đào tạo quy chuẩn lập trình an toàn cho kỹ sư; (2) chạy kiểm thử tải và rà soát mã nguồn nội bộ trước phát hành; (3) lập trình viên phải viết lại mô-đun lỗi do đội QA nội bộ phát hiện; (4) bồi thường thiệt hại SLA và xử lý khủng hoảng do hệ thống sập trên môi trường khách hàng thật. Đâu là cách ghép nhóm ĐÚNG?',
    options: [
      'Chi phí tuân thủ gồm Phòng ngừa (1) và Thẩm định (2); Chi phí không tuân thủ gồm Hỏng hóc nội bộ (3) và bên ngoài (4).',
      'Chi phí tuân thủ gồm Hỏng hóc nội bộ (3) và bên ngoài (4); Chi phí không tuân thủ gồm Phòng ngừa (1) và Thẩm định (2).',
      'Chi phí tuân thủ gồm (1), (2) và (3); chỉ duy nhất khoản bồi thường khách hàng (4) thuộc nhóm Chi phí không tuân thủ.',
      'Khoản (1) là Hỏng hóc nội bộ, khoản (2) là Phòng ngừa, khoản (3) là Thẩm định và khoản (4) là Chi phí gián tiếp văn phòng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Mô hình COQ / Cost of Quality):
COQ chia làm 2 nhánh lớn (4 nhóm nhỏ):
1. Cost of Conformance (Chi phí phù hợp / tuân thủ — chi tiền chủ động để không ra lỗi):
   - Prevention costs (Chi phí phòng ngừa): đào tạo, xây dựng quy trình chuẩn, mua công cụ tốt ((1)).
   - Appraisal costs (Chi phí thẩm định/đánh giá): review, inspection, chạy kiểm thử tìm lỗi ((2)).
2. Cost of Non-conformance (Chi phí không phù hợp / thất bại — trả giá do sản phẩm lỗi):
   - Internal failure costs (Lỗi phát hiện nội bộ trước bàn giao): rework, sửa bug, test lại ((3)).
   - External failure costs (Lỗi lọt ra tay khách hàng sau bàn giao): bảo hành, đền bù SLA, thu hồi, mất uy tín ((4) — đắt đỏ nhất!).
✅ Giải thích đáp án đúng: (1) Prevention + (2) Appraisal = Conformance; (3) Internal Failure + (4) External Failure = Non-conformance.
⚠️ Lưu ý bẫy thi: Triết lý cốt lõi của quản trị chất lượng hiện đại là "Prevention over Inspection" — đầu tư 1 đồng vào (1) giúp tiết kiệm hàng chục đến hàng trăm đồng ở (3) và (4).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Đối chiếu bốn biện pháp xử lý rủi ro tiêu cực trong một dự án Cloud: (1) loại bỏ hoàn toàn một thư viện mã nguồn mở bản thử nghiệm không ổn định khỏi kiến trúc; (2) mua gói bảo hiểm an ninh mạng và thuê nhà cung cấp CDN chịu phạt tài chính nếu bị DDoS; (3) thiết lập cụm máy chủ dự phòng đa vùng và kiểm thử tự động để giảm xác suất cùng thiệt hại gián đoạn; (4) ghi nhận rủi ro biến động nhẹ tỷ giá USD và trích sẵn quỹ dự phòng để dùng nếu xảy ra. Bốn biện pháp (1), (2), (3), (4) lần lượt tương ứng với chiến lược nào?',
    options: [
      '(1) Né tránh (Avoid), (2) Chuyển giao (Transfer), (3) Giảm thiểu (Mitigate), (4) Chấp nhận (Accept).',
      '(1) Giảm thiểu (Mitigate), (2) Né tránh (Avoid), (3) Chấp nhận (Accept), (4) Chuyển giao (Transfer).',
      '(1) Chuyển giao (Transfer), (2) Giảm thiểu (Mitigate), (3) Né tránh (Avoid), (4) Khai thác (Exploit).',
      '(1) Chấp nhận (Accept), (2) Chia sẻ (Share), (3) Tăng cường (Enhance), (4) Né tránh rủi ro (Avoid).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 4 chiến lược ứng phó rủi ro tiêu cực):
- Avoid (Né tránh): đổi kế hoạch/cắt bỏ tác nhân gây rủi ro để đưa xác suất hoặc tác động về 0 ((1)).
- Transfer (Chuyển giao): đẩy tác động tài chính của rủi ro sang bên thứ ba qua bảo hiểm, bảo lãnh, hợp đồng SLA/Fixed Price ((2) — lưu ý rủi ro không biến mất mà chuyển chủ chịu trách nhiệm tài chính).
- Mitigate (Giảm thiểu): hành động sớm để hạ thấp xác suất xảy ra (P) và/hoặc mức độ thiệt hại (I) xuống dưới ngưỡng chấp nhận ((3)).
- Accept (Chấp nhận): không thay đổi kế hoạch gốc; nếu lập sẵn quỹ dự phòng Contingency Reserve gọi là Active Acceptance ((4)).
✅ Giải thích đáp án đúng: (1) Avoid, (2) Transfer, (3) Mitigate, (4) Active Accept.
⚠️ Lưu ý bẫy thi: Cứ thấy "bảo hiểm, bảo hành, thuê ngoài chịu phạt SLA" là chọn ngay Transfer; thấy "bỏ hẳn tính năng/thư viện rủi ro hoặc không tham gia gói thầu" là chọn ngay Avoid!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Trong Quản lý rủi ro theo chuẩn PMBOK, ngoài các rủi ro tiêu cực (Threats), dự án còn có các rủi ro tích cực / cơ hội (Opportunities). Nếu dự án có cơ hội nhận khoản thưởng lớn khi bàn giao sớm 2 tuần, việc PM điều động ngay các kỹ sư giỏi nhất và công nghệ tốt nhất vào đường găng để đảm bảo chắc chắn 100% cơ hội đó xảy ra được gọi là chiến lược nào?',
    options: [
      'Khai thác (Exploit) — loại bỏ sự bất định để đảm bảo cơ hội tích cực chắc chắn trở thành hiện thực.',
      'Né tránh (Avoid) — thay đổi phạm vi dự án để ngăn cản khoản thưởng bàn giao sớm xảy ra.',
      'Chuyển giao (Transfer) — mua hợp đồng bảo hiểm thiệt hại tài sản từ công ty bảo hiểm bên ngoài.',
      'Chấp nhận thụ động (Passive Accept) — không làm bất kỳ điều gì và chờ đợi may rủi ngẫu nhiên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - 4 chiến lược cho Rủi ro tích cực / Opportunities):
Đối xứng với 4 chiến lược tiêu cực (Avoid, Transfer, Mitigate, Accept), PMBOK có 4 chiến lược cho Cơ hội tích cực:
1. Exploit (Khai thác — đối xứng với Avoid): dồn nguồn lực tinh nhuệ nhất để biến xác suất cơ hội thành chắc chắn 100%!
2. Share (Chia sẻ — đối xứng với Transfer): liên doanh/hợp tác với đối tác có năng lực để cùng nắm bắt cơ hội và chia sẻ lợi ích.
3. Enhance (Tăng cường — đối xứng với Mitigate): tác động làm tăng xác suất (P) hoặc quy mô lợi ích (I) của cơ hội.
4. Accept (Chấp nhận): sẵn sàng đón nhận nếu cơ hội tự đến mà không tốn nguồn lực chủ động theo đuổi.
✅ Giải thích đáp án đúng: Exploit (Khai thác) — đảm bảo chắc chắn 100% đạt được cơ hội.
⚠️ Lưu ý bẫy thi: Phân biệt sắc nét Exploit (đưa xác suất cơ hội lên 100%) với Enhance (chỉ tăng xác suất cơ hội cao hơn nhưng chưa đạt 100%).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Trên Biểu đồ kiểm soát quá trình (Control Chart) có Đường trung tâm (Mean = 200ms) và Giới hạn kiểm soát trên/dưới (UCL = 260ms, LCL = 140ms), đội QA đo thời gian phản hồi API qua 8 đợt kiểm tra liên tiếp thu được dãy giá trị: 215, 220, 218, 225, 230, 228, 235, 240 (ms). Dù chưa có điểm nào vượt quá UCL = 260ms, kết luận nào sau đây là ĐÚNG theo quy tắc kiểm soát thống kê chất lượng?',
    options: [
      'Quy trình đã mất kiểm soát theo Quy tắc số 7 (trên 7 điểm liên tiếp nằm cùng phía đường Mean) và cần điều tra ngay.',
      'Quy trình hoàn toàn ổn định bình thường và không cần kiểm tra gì cho đến khi có ít nhất 3 điểm vượt lên trên ngưỡng 500ms.',
      'Quy trình tự động đạt chứng nhận Six Sigma vì tất cả 8 điểm đo đều nằm thấp hơn giới hạn kiểm soát trên UCL = 260ms.',
      'Đội QA bắt buộc phải nâng giới hạn kiểm soát trên UCL lên 500ms để đường trung tâm tự động dịch chuyển theo dữ liệu mới.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Control Chart & Rule of Seven):
Một quá trình trên Control Chart bị coi là Out of Control (mất kiểm soát, xuất hiện biến thiên có nguyên nhân đặc biệt chứ không còn ngẫu nhiên) trong 2 trường hợp chính:
1. Có bất kỳ 1 điểm dữ liệu nào vượt ra ngoài UCL hoặc LCL (±3σ); HOẶC
2. Vi phạm Rule of Seven (Quy tắc số 7): có 7 điểm liên tiếp nằm cùng một phía (toàn bộ trên hoặc toàn bộ dưới) đường Mean, hoặc 7 điểm liên tiếp cùng tăng/cùng giảm đơn điệu!
✅ Giải thích đáp án đúng: Cả 8 điểm (215..240ms) đều nằm hoàn toàn phía trên đường Mean (200ms) -> vi phạm Rule of Seven (> 7 điểm liên tiếp cùng phía), báo hiệu hệ thống đang bị suy giảm hiệu năng có hệ thống (ví dụ rò rỉ bộ nhớ).
⚠️ Lưu ý bẫy thi: Rất nhiều thí sinh chỉ nhìn xem điểm có vượt UCL/LCL không mà quên mất Quy tắc 7 điểm liên tiếp (Rule of Seven)!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Tại sao bài giảng Chương 3 nhấn mạnh việc áp dụng ưu tiên giao tiếp "Bất đồng bộ" (Asynchronous communication như Ticket, Wiki, Email chuẩn hóa) thay vì lạm dụng họp trực tiếp đồng bộ (Synchronous) liên miên trong đội phát triển phần mềm?',
    options: [
      'Vì giao tiếp bất đồng bộ vừa lưu bằng chứng văn bản pháp lý, vừa bảo vệ khung giờ tập trung sâu (Deep Work) của kỹ sư.',
      'Vì giao tiếp bất đồng bộ được dùng duy nhất để giải quyết các cuộc khủng hoảng sập hệ thống khẩn cấp đòi hỏi phản ứng tức thì trong vài giây.',
      'Vì chuẩn PMBOK nghiêm cấm người quản lý dự án tổ chức bất kỳ cuộc họp trực tiếp hay gọi video nào trong suốt vòng đời dự án.',
      'Vì giao tiếp bất đồng bộ giúp đội dự án không cần phải lập Kế hoạch quản lý truyền thông hay xác định đối tượng nhận báo cáo.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Truyền thông Synchronous vs Asynchronous & Deep Work):
Slide Chương 3 phân tích rõ ưu nhược điểm hai kênh truyền thông trong dự án CNTT:
- Synchronous (Đồng bộ - họp mặt, gọi điện/video tức thời): tốt cho xử lý khủng hoảng khẩn cấp, tháo gỡ xung đột phức tạp, brainstorming; nhưng nếu lạm dụng sẽ cắt vụn thời gian làm việc của lập trình viên.
- Asynchronous (Bất đồng bộ - Jira ticket, tài liệu Confluence/Wiki, Email chính thức): lưu vết lịch sử minh bạch có giá trị đối chiếu/pháp lý VÀ bảo vệ trạng thái tập trung sâu (Deep Work) không bị switch-tasking cho đội ngũ kỹ sư!
✅ Giải thích đáp án đúng: Lưu vết bằng chứng văn bản + bảo vệ Deep Work cho lập trình viên.
⚠️ Lưu ý bẫy thi: Khủng hoảng sập server khẩn cấp (Severity 1) hoặc hóa giải mâu thuẫn nhạy cảm thì phải dùng Synchronous, còn trao đổi đặc tả/báo cáo thường nhật ưu tiên Asynchronous.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1515,
    questionText: 'Một dự án có tổng ngân sách đủ 3 tỷ VNĐ và tổng dự toán chi phí chỉ hết 2,7 tỷ VNĐ. Tuy nhiên ở tháng thứ 3, dự án phải thanh toán ngay 1,2 tỷ VNĐ tiền mua máy chủ cho nhà cung cấp trong khi chủ đầu tư theo tiến độ hợp đồng đến tháng thứ 5 mới giải ngân đợt tiếp theo, khiến tài khoản dự án chỉ còn 400 triệu VNĐ và bị đình trệ. Sai sót này thuộc khía cạnh nào của Quản lý chi phí trong bài giảng Chương 3?',
    options: [
      'Thất bại trong Quản lý dòng tiền do lệch pha thời điểm tiền thu vào và tiền chi ra trên Đường cong chữ S.',
      'Thất bại do áp dụng phương pháp ước tính từ dưới lên (Bottom-up Estimating) quá chi tiết cho từng gói công việc WBS.',
      'Thất bại do chỉ số hiệu suất chi phí CPI của dự án quá cao vượt mức 1,50 ngay từ giai đoạn khởi tạo.',
      'Thất bại do người quản lý dự án không cho phép các trưởng nhóm kê khống ngầm (padding) 50% vào từng đầu việc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cash Flow Management & Cost Baseline S-Curve):
Slide Chương 3 lưu ý rất thực tế: Tổng ngân sách > Tổng chi phí mới chỉ là điều kiện cần! Nếu kế hoạch cấp vốn (Funding Requirements theo từng bậc thang) thấp hơn nhu cầu chi tiêu cộng dồn trên đường cong S-Curve tại một thời điểm bất kỳ (tháng thứ 3 thiếu 800 triệu thanh khoản), dự án vẫn "chết lâm sàng" vì đứt dòng tiền.
✅ Giải thích đáp án đúng: Quản lý dòng tiền (Cash Flow Management) yếu kém — lệch pha thời điểm cấp vốn (Funding) và thời điểm thanh toán thực tế.
⚠️ Lưu ý bẫy thi: Đường Funding Limit trên biểu đồ S-Curve luôn phải là đường bậc thang nằm PHÍA TRÊN đường Cost Baseline tại mọi thời điểm để không bao giờ âm tiền mặt.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1500,
    questionText: 'Khi dự án đang ở giai đoạn Khởi tạo mới có ý tưởng sơ bộ (Thời điểm 1), PM cần báo cáo khoảng ước tính chi phí nhanh cho Ban lãnh đạo; sau đó ở cuối giai đoạn Lập kế hoạch khi đã có WBS chi tiết từng Work Package (Thời điểm 2), PM chốt dự toán chuẩn để lập Cost Baseline. Cặp cấp độ ước tính và biên độ sai số chuẩn theo bài giảng Chương 3 cho Thời điểm 1 và Thời điểm 2 lần lượt là gì?',
    options: [
      'Thời điểm 1 dùng Ước tính sơ bộ ROM (-25% đến +75%); Thời điểm 2 dùng Ước tính xác định chi tiết Definitive (-5% đến +10%).',
      'Thời điểm 1 dùng Ước tính xác định Definitive (-5% đến +10%); Thời điểm 2 dùng Ước tính sơ bộ ROM (-25% đến +75%).',
      'Thời điểm 1 dùng Ước tính ngân sách Budget (-1% đến +1%); Thời điểm 2 dùng Ước tính tương tự Analogous (-50% đến +200%).',
      'Cả hai thời điểm đều bắt buộc phải đạt biên độ sai số tuyệt đối bằng 0% không được chênh lệch một đồng nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 3 cấp độ độ chính xác của ước tính chi phí):
Slide Chương 3 quy chuẩn 3 bậc ước tính chi phí theo độ chín thông tin dự án:
1. ROM / Ballpark (Rough Order of Magnitude - Ước tính khái toán sơ bộ ở giai đoạn Khởi tạo): sai số rộng từ -25% đến +75%.
2. Budget Estimate (Ước tính ngân sách trung gian): sai số từ -10% đến +25%.
3. Definitive / Detailed Estimate (Ước tính chi tiết xác định ở giai đoạn Lập kế hoạch dựa trên Bottom-up WBS): sai số hẹp nhất từ -5% đến +10%.
✅ Giải thích đáp án đúng: Thời điểm 1 = ROM (-25% đến +75%); Thời điểm 2 = Definitive (-5% đến +10%).
⚠️ Lưu ý bẫy thi: Ghi nhớ chính xác 3 cặp con số phần trăm chuẩn Schwalbe/Slide 3: ROM (-25%..+75%), Budget (-10%..+25%), Definitive (-5%..+10%).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1490,
    questionText: 'Một rủi ro nghiêm trọng "Sự cố trễ bàn giao thiết bị tường lửa chuyên dụng qua hải quan trong tháng 4" đã được trích lập 80 triệu VNĐ từ Quỹ dự phòng rủi ro (Contingency Reserve) và phân công Trưởng nhóm Hạ tầng làm Chủ sở hữu rủi ro (Risk Owner). Đến ngày 25/04, lô thiết bị đã thông quan an toàn và lắp đặt xong đúng hạn mà không tốn khoản dự phòng nào. Hành động quản trị rủi ro chuẩn mực tiếp theo là gì?',
    options: [
      'Cập nhật đóng rủi ro trên Sổ đăng ký rủi ro và giải phóng khoản dự phòng 80 triệu VNĐ minh bạch theo quy chế.',
      'Giữ bí mật tình trạng đã thông quan và lấy 80 triệu VNĐ đó chia thưởng tiền mặt không hóa đơn cho riêng nhóm hạ tầng.',
      'Tự ý dùng 80 triệu VNĐ đó lập trình thêm một trò chơi giải trí ngoài phạm vi hợp đồng (Gold Plating) mà không báo cáo.',
      'Xóa toàn bộ tệp Sổ đăng ký rủi ro của dự án vì chỉ cần một rủi ro không xảy ra thì mọi rủi ro còn lại cũng tự biến mất.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Quản lý Sổ đăng ký rủi ro & Giải phóng dự phòng):
Slide Chương 3 nêu rõ quy tắc vận hành Risk Register và Contingency Reserve: mỗi khoản dự phòng gắn với các rủi ro xác định (Known-Unknowns). Khi cửa sổ thời gian của rủi ro đã khép lại an toàn mà rủi ro không xảy ra, PM và Risk Owner phải cập nhật trạng thái rủi ro là "Closed/Expired" trên Risk Register và giải phóng (release) phần dự phòng gắn với rủi ro đó một cách minh bạch.
✅ Giải thích đáp án đúng: Cập nhật đóng rủi ro trên Risk Register và giải phóng khoản dự phòng 80 triệu VNĐ minh bạch.
⚠️ Lưu ý bẫy thi: Quỹ dự phòng rủi ro tuyệt đối không phải "quỹ đen" để tiêu xài tùy ý hay làm Gold Plating khi rủi ro không xảy ra.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1480,
    questionText: 'Nhóm thống kê lỗi của một hệ thống thương mại điện tử trong quý vừa qua phát hiện tổng cộng 500 sự cố từ 20 nhóm nguyên nhân khác nhau, trong đó riêng 4 nhóm nguyên nhân (thiếu kiểm tra đầu vào API, lỗi khóa phiên thanh toán, cấu hình hết hạn cache và truy vấn N+1) đã gây ra tới 410 sự cố. Biểu đồ chất lượng nào giúp trực quan hóa quy luật này để đội dự án tập trung nguồn lực sửa 4 nhóm nguyên nhân cốt lõi trước tiên?',
    options: [
      'Biểu đồ Pareto (quy luật 80/20) sắp xếp tần suất lỗi giảm dần kết hợp đường phần trăm tích lũy.',
      'Biểu đồ phân tán (Scatter Diagram) chỉ vẽ các chấm tọa độ ngẫu nhiên không phân nhóm danh mục lỗi.',
      'Sơ đồ mạng PERT 3 điểm dùng để tính phương sai thời lượng của các gói công việc trên đường găng.',
      'Ma trận phân công trách nhiệm RACI dùng để quy định ai được thông báo một chiều qua thư điện tử.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Biểu đồ Pareto & Quy luật 80/20):
4 trên 20 nhóm nguyên nhân (= 20% nguyên nhân) gây ra 410 trên 500 sự cố (= 82% tổng số lỗi) — minh họa hoàn hảo Nguyên lý Pareto 80/20 (khoảng 80% hậu quả/lỗi bắt nguồn từ 20% nguyên nhân then chốt - "vital few").
✅ Giải thích đáp án đúng: Biểu đồ Pareto xếp cột tần suất lỗi từ cao xuống thấp kèm đường cong tỷ lệ tích lũy giúp xác định thứ tự ưu tiên khắc phục mang lại hiệu quả lớn nhất.
⚠️ Lưu ý bẫy thi: Muốn tìm "nguyên nhân gốc rễ sâu xa" của 1 lỗi -> dùng Ishikawa/Fishbone; muốn "xếp hạng ưu tiên nhóm lỗi nào gây ra 80% tổng thiệt hại để xử lý trước" -> dùng Pareto!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1470,
    questionText: 'Trong phân tích "Tự làm hay Đi mua" (Make-or-Buy Analysis) của bài giảng Chương 3, khi nào một công ty công nghệ nên ưu tiên chọn phương án "Tự phát triển nội bộ" (Make) thay vì mua hoặc thuê ngoài (Buy/Outsource) dù chi phí mua sẵn ban đầu rẻ hơn đôi chút?',
    options: [
      'Khi phân hệ chứa bí quyết thuật toán lõi cần bảo mật sở hữu trí tuệ lâu dài và đội nội bộ đủ năng lực làm.',
      'Khi đó chỉ là tiện ích gửi tin nhắn SMS thông thường đã chuẩn hóa đại trà trên thị trường và công ty không có sẵn hạ tầng viễn thông.',
      'Khi dự án đang thiếu hụt hoàn toàn nhân sự chuyên môn về mảng phụ trợ đó và cần có giải pháp đóng gói chạy ngay trong tuần tới.',
      'Khi nhà cung cấp bên ngoài có quy mô kinh tế vượt trội, chi phí bảo trì rẻ bằng một phần mười và không ảnh hưởng bí mật kinh doanh.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 4 tiêu chí phân tích Make-or-Buy):
Slide Chương 3 chỉ rõ 4 tiêu chí cân nhắc Make-or-Buy: (1) Chi phí trực tiếp & TCO dài hạn, (2) Năng lực & công suất nhân sự nội bộ sẵn có, (3) Nhu cầu kiểm soát chất lượng/tiến độ, và (4) Bảo mật sở hữu trí tuệ & Năng lực lõi chiến lược (Core Competency).
✅ Giải thích đáp án đúng: Những gì thuộc năng lực lõi chiến lược và bí quyết sở hữu trí tuệ nhạy cảm của doanh nghiệp thì nên giữ lại tự làm (Make) để làm chủ hoàn toàn.
⚠️ Lưu ý bẫy thi: Ba phương án nhiễu còn lại đều là các trường hợp điển hình nên chọn Đi mua / Thuê ngoài (Buy).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1460,
    questionText: 'Tại sao Chuẩn đạo đức nghề nghiệp của PMI và bài giảng Chương 3 lại nghiêm cấm thói quen "Kê khống ngầm" (Padding — từng thành viên hay PM tự ý nhân đôi thời gian/chi phí ước tính ẩn vào từng công việc) và yêu cầu thay thế bằng gì?',
    options: [
      'Vì Padding làm sai lệch Baseline và gây trễ theo luật Parkinson; thay vào đó phải ước tính trung thực kèm Quỹ dự phòng rủi ro minh bạch.',
      'Vì Padding làm giảm tổng ngân sách dự án xuống dưới mức chi phí thực tế; thay vào đó phải cắt bỏ toàn bộ quỹ dự phòng của nhà tài trợ.',
      'Vì Padding chỉ áp dụng được cho hợp đồng hoàn trả chi phí; thay vào đó lập trình viên phải tự bỏ tiền lương cá nhân bù vào chi phí phát sinh.',
      'Vì Padding làm cho chỉ số CPI và SPI luôn bằng đúng 1,00; thay vào đó phải giấu toàn bộ bảng dự toán chi tiết không cho nhà tài trợ xem.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cấm đạo đức Padding vs Minh bạch Contingency Reserve):
Nếu dev kê khống task 3 ngày thành 6 ngày, trưởng nhóm nhân thêm 1,5 lần thành 9 ngày, PM nhân tiếp thành 14 ngày -> báo giá phình to phi thực tế, mất tính cạnh tranh, không ai biết dự phòng thật sự nằm ở đâu và theo Định luật Parkinson ("công việc luôn nở ra chiếm hết thời gian được cấp"), nhân sự sẽ đủng đỉnh tiêu hết phần kê khống đó.
✅ Giải thích đáp án đúng: Phải ước tính sát thực tế từng Work Package rồi gom phần phòng ngừa rủi ro thành khoản mục Contingency Reserve công khai, minh bạch dựa trên phân tích rủi ro.
⚠️ Lưu ý bẫy thi: Padding = ẩn giấu/kê khống phi đạo đức (cấm); Contingency Reserve = dự phòng tính toán minh bạch theo rủi ro (chuẩn PMBOK).`
  },

  // ==================== MEDIUM (23 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'So sánh ba kỹ thuật ước tính chi phí trong bài giảng Chương 3 (Analogous, Parametric, Bottom-up), nhận định nào sau đây phản ánh đúng sự đánh đổi giữa tốc độ/chi phí lập ước tính và độ chính xác?',
    options: [
      'Analogous nhanh và ít tốn công nhất nhưng kém chính xác nhất; Bottom-up tốn công nhất nhưng đạt độ chính xác cao nhất.',
      'Analogous đòi hỏi phải có WBS hoàn chỉnh đến từng giờ công nên chính xác tuyệt đối; Bottom-up chỉ dùng cảm tính của một lãnh đạo ở ngày đầu khởi tạo.',
      'Parametric không sử dụng bất kỳ thông số định lượng hay đơn giá lịch sử nào mà chỉ dựa vào biểu quyết ẩn danh của khách hàng.',
      'Cả ba kỹ thuật Analogous, Parametric và Bottom-up đều cho cùng một biên độ sai số và tiêu tốn thời gian thực hiện ngang bằng nhau.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 3 kỹ thuật ước tính chi phí: Analogous, Parametric, Bottom-up):
- Analogous (Top-down / Tương tự): đối chiếu nhanh với dự án tương tự đã làm trong quá khứ -> rất nhanh, rẻ (hay dùng cho ROM ở đầu dự án), độ chính xác thấp.
- Parametric (Tham số): dùng công thức toán học/thống kê nhân thông số quy mô với đơn giá định mức (ví dụ số Function Points × $500/FP, số m² × đơn giá/m²).
- Bottom-up (Từ dưới lên): ước tính chi tiết từng Work Package ở đáy WBS rồi cộng dồn lên toàn dự án -> tốn nhiều công nhất nhưng chính xác nhất và tạo cam kết cao từ đội thực hiện.
✅ Giải thích đáp án đúng: Analogous nhanh nhất nhưng kém chính xác nhất; Bottom-up tốn công nhất nhưng chính xác nhất.
⚠️ Lưu ý bẫy thi: Khi đề mô tả "ước tính chi phí dựa trên diện tích bộ vuông / số điểm chức năng Function Points nhân với hệ số định mức", nhớ chọn ngay Parametric Estimating!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Khoản chi phí nào dưới đây được xếp vào nhóm "Chi phí trực tiếp" (Direct Costs) của một dự án phát triển phần mềm thay vì "Chi phí gián tiếp" (Indirect / Overhead Costs)?',
    options: [
      'Tiền lương lập trình viên chuyên trách 100% cho dự án và phí bản quyền thư viện mua riêng cho dự án đó.',
      'Chi phí thuê mặt bằng trụ sở chính, tiền điện chiếu sáng hành lang chung và lương bộ phận bảo vệ toàn tòa nhà công ty.',
      'Chi phí lương hàng tháng của Tổng giám đốc điều hành và phòng pháp chế chung phục vụ đồng thời cho 30 dự án khác nhau.',
      'Khoản phí kiểm toán báo cáo tài chính thường niên bắt buộc của toàn bộ pháp nhân doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Direct Costs vs Indirect Costs):
- Direct Costs (Chi phí trực tiếp): gắn trực tiếp và quy thuộc rõ ràng 100% cho riêng một dự án cụ thể (lương nhân sự full-time của dự án, thiết bị/license mua riêng cho dự án, công tác phí riêng của dự án).
- Indirect Costs / Overhead (Chi phí gián tiếp / Chi phí quản lý chung): chi phí dùng chung cho nhiều dự án và hoạt động toàn công ty, phải phân bổ theo tỷ lệ (điện nước văn phòng chung, bảo vệ, lễ tân, ban giám đốc).
✅ Giải thích đáp án đúng: Lương dev chuyên trách 100% và license mua riêng cho dự án là Direct Costs.
⚠️ Lưu ý bẫy thi: Mẹo kiểm tra nhanh: "Nếu dừng riêng dự án này lại, khoản chi đó có biến mất trực tiếp theo dự án không?" -> Có = Direct Cost; Vẫn tồn tại cho toàn công ty = Indirect Cost.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Tại sao đồ thị Đường cơ sở chi phí cộng dồn theo thời gian của hầu hết các dự án đều có hình dạng "Đường cong chữ S" (S-Curve)?',
    options: [
      'Vì chi tiêu khởi đầu chậm ở Khởi tạo/Lập kế hoạch, tăng dốc mạnh nhất ở giai đoạn Thực thi, rồi thoải dần khi Đóng dự án.',
      'Vì tổng chi phí cộng dồn của dự án liên tục tăng lên rồi lại giảm xuống về bằng 0 nhiều lần theo hình sóng sin trong suốt vòng đời.',
      'Vì toàn bộ 90% ngân sách dự án luôn được giải ngân hết sạch ngay trong tuần đầu tiên khởi tạo rồi giữ phẳng suốt phần đời còn lại.',
      'Vì chữ S là chữ cái đầu của từ Schedule nên mọi biểu đồ chi phí bắt buộc phải vẽ cong nhân tạo bất kể số liệu thực tế.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cost Baseline & S-Curve):
Đồ thị chi phí tích lũy (Cumulative Cost) theo trục thời gian tạo hình chữ S mềm mại bởi quy luật phân bổ nguồn lực dự án:
- Đầu dự án (Initiating/Planning): ít người tham gia -> chi tiêu thấp, đường cong thoải nhẹ.
- Giữa dự án (Executing): toàn bộ đội ngũ và mua sắm thiết bị hoạt động hết công suất -> chi tiêu tăng vọt, độ dốc lớn nhất.
- Cuối dự án (Closing): nhân sự rút dần, chỉ còn nghiệm thu bàn giao -> chi tiêu chậm hẳn lại, đường cong tiệm cận ngang mức BAC.
✅ Giải thích đáp án đúng: Đầu thoải -> Giữa dốc đứng -> Cuối thoải dần tạo thành S-Curve.
⚠️ Lưu ý bẫy thi: Chi phí cộng dồn (cumulative) là hàm không giảm nên không bao giờ đi tụt xuống như hình sin.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Nếu một hạng mục công việc WBS có Chi phí thực tế đã bỏ ra AC = 1.500 USD và Giá trị thu được thực tế EV = 2.000 USD, thì Độ lệch chi phí (CV - Cost Variance) bằng bao nhiêu và trạng thái chi phí của hạng mục đó như thế nào?',
    options: [
      'CV = +500 USD, hạng mục đang tiết kiệm hơn (thấp hơn) so với ngân sách kế hoạch cho phần việc đã làm.',
      'CV = -500 USD, hạng mục đang bị lạm chi (vượt quá) ngân sách kế hoạch cho phần việc đã làm.',
      'CV = +3.500 USD, hạng mục đang bị đình trệ hoàn toàn do chưa giải ngân hết định mức.',
      'CV = +1,33 USD, hạng mục đang bị chậm tiến độ nghiêm trọng so với đường găng dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Bài tập chuẩn EVM - Cost Variance):
Công thức Độ lệch chi phí: CV = EV - AC = 2.000 - 1.500 = +500 USD.
- Quy tắc dấu EVM: CV > 0 (và CPI = EV/AC = 2000/1500 = 1,33 > 1) là TỐT -> làm được giá trị 2.000 USD mà chỉ tốn 1.500 USD, tức chi phí thực tế thấp hơn ngân sách (Under budget / tiết kiệm chi phí).
✅ Giải thích đáp án đúng: CV = +500 USD, thấp hơn ngân sách (tiết kiệm được 500 USD).
⚠️ Lưu ý bẫy thi: Trong EVM, EV LUÔN LUÔN đứng đầu trong mọi công thức hiệu và thương: CV = EV - AC, SV = EV - PV, CPI = EV / AC, SPI = EV / PV!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Một dự án đã đi được nửa chặng đường ghi nhận Chỉ số hiệu suất lịch trình SPI = 110% (1,10) và Chỉ số hiệu suất chi phí CPI = 95% (0,95). Trạng thái hiện tại của dự án này được chẩn đoán chính xác là gì?',
    options: [
      'Đang vượt trước tiến độ kế hoạch (Ahead of schedule) nhưng lại bị vượt quá ngân sách chi phí (Over budget).',
      'Đang bị trễ tiến độ kế hoạch (Behind schedule) nhưng tiết kiệm được ngân sách chi phí (Under budget).',
      'Đang vừa vượt trước tiến độ kế hoạch vừa tiết kiệm được 5% ngân sách chi phí.',
      'Đang vừa bị trễ tiến độ 10% vừa bị lạm chi vượt quá ngân sách 95%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Đọc hiểu chỉ số CPI & SPI trong EVM):
- SPI = 110% = 1,10 > 1,0 => khối lượng làm được nhiều hơn kế hoạch tại thời điểm kiểm tra -> Vượt trước tiến độ (Ahead of schedule).
- CPI = 95% = 0,95 < 1,0 => cứ bỏ ra 1 đồng chi phí chỉ tạo ra 0,95 đồng giá trị -> Vượt quá ngân sách / Lạm chi (Over budget).
✅ Giải thích đáp án đúng: Vượt trước tiến độ (SPI > 1) nhưng vượt quá ngân sách (CPI < 1) — tình huống thường gặp khi PM đẩy nhanh tiến độ bằng cách cho tăng ca hoặc Crashing tốn thêm tiền.
⚠️ Lưu ý bẫy thi: Nhớ mốc chuẩn 1,0 (100%): Lớn hơn 1 là Tốt (nhanh hơn / rẻ hơn); Nhỏ hơn 1 là Xấu (trễ hạn / tốn kém hơn).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Sự khác biệt tinh tế giữa ba khái niệm "Khẩu vị rủi ro" (Risk Appetite), "Sức chịu đựng rủi ro" (Risk Tolerance) và "Ngưỡng cảnh báo rủi ro" (Risk Threshold) trong bài giảng Chương 3 là gì?',
    options: [
      'Appetite là mức rủi ro sẵn lòng chấp nhận; Tolerance là biên độ dao động chịu được; Threshold là ngưỡng cắt kích hoạt hành động.',
      'Appetite là con số tiền phạt cụ thể ghi trong hợp đồng; Tolerance là tên người chủ sở hữu rủi ro; Threshold là danh sách các cơ hội tích cực bên ngoài.',
      'Appetite chỉ áp dụng cho lỗi giao diện người dùng; Tolerance chỉ áp dụng cho phần cứng máy chủ; Threshold chỉ áp dụng sau khi đã đóng dự án.',
      'Ba thuật ngữ này hoàn toàn giống hệt nhau và đều dùng để chỉ tổng số tiền lương trả cho đội kiểm thử bảo mật hệ thống.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Risk Appetite vs Risk Tolerance vs Risk Threshold):
Ví dụ minh họa trực quan trên slide để hiểu ngay 3 cấp độ từ định tính đến điểm cắt định lượng:
- Risk Appetite (Khẩu vị): định hướng chung mang tính chiến lược ("công ty khởi nghiệp có khẩu vị chấp nhận rủi ro công nghệ cao để chiếm lĩnh thị trường sớm").
- Risk Tolerance (Sức chịu đựng / Dung sai): khoảng biên độ dao động chấp nhận được ("chấp nhận chi phí xê dịch trong khoảng ±10%").
- Risk Threshold (Ngưỡng kích hoạt / Giới hạn đỏ): con số ranh giới cụ thể mà hễ chạm tới là báo động đỏ và phải hành động ("nếu trượt tiến độ quá 5 ngày hoặc chi phí vượt > 10% thì phải trình ngay Ban chỉ đạo").
✅ Giải thích đáp án đúng: Appetite = mức độ sẵn lòng chung -> Tolerance = biên độ chịu đựng -> Threshold = điểm cắt kích hoạt hành động.
⚠️ Lưu ý bẫy thi: Cứ thấy "điểm giới hạn cụ thể chạm tới là bật báo động đỏ / phải hành động" thì chọn Risk Threshold.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Trong Cấu trúc phân rã rủi ro (RBS - Risk Breakdown Structure) của bài giảng Chương 3, bốn nhóm nguồn gốc rủi ro cấp 1 tiêu chuẩn của dự án CNTT bao gồm những nhóm nào?',
    options: [
      'Rủi ro Kỹ thuật (Technical), Rủi ro Tổ chức (Organizational), Rủi ro Quản lý dự án (PM) và Rủi ro Bên ngoài (External).',
      'Rủi ro Phần cứng (Hardware), Rủi ro Phần mềm (Software), Rủi ro Cơ sở dữ liệu (Database) và Rủi ro Giao diện (Frontend).',
      'Rủi ro Tuyển dụng (Hiring), Rủi ro Khen thưởng (Rewarding), Rủi ro Chấm công (Attendance) và Rủi ro Nghỉ phép (Leave).',
      'Rủi ro Tiếp thị (Marketing), Rủi ro Quảng cáo (Advertising), Rủi ro Khuyến mãi (Promotion) và Rủi ro Bán lẻ (Retailing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - RBS 4 nhóm nguồn rủi ro):
RBS phân loại có hệ thống các nguồn phát sinh rủi ro thành 4 nhánh chính giúp đội dự án không bỏ sót góc khuất nào khi Brainstorming:
1. Technical (Kỹ thuật: yêu cầu phức tạp, công nghệ mới chưa kiểm chứng, hiệu năng, bảo mật);
2. Organizational (Tổ chức nội bộ: xung đột ưu tiên nguồn lực, cắt giảm vốn cấp công ty, thiếu hậu thuẫn);
3. Project Management (Quản lý dự án: ước tính sai, lập lịch kém, giao tiếp yếu);
4. External (Bên ngoài: nhà thầu phụ phá sản, thay đổi luật pháp, tỷ giá, thiên tai).
✅ Giải thích đáp án đúng: Technical, Organizational, Project Management và External.
⚠️ Lưu ý bẫy thi: RBS trong Quản lý rủi ro là Risk Breakdown Structure (còn trong Quản lý tài nguyên cũng có chữ viết tắt RBS cho Resource Breakdown Structure — xem ngữ cảnh câu hỏi để nhận biết).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Đặc điểm cốt lõi nào giúp Kỹ thuật Delphi (Delphi Technique) tránh được tâm lý đám đông và sự chi phối áp đặt của những người có chức vụ cao khi nhận diện và ước lượng rủi ro dự án?',
    options: [
      'Khảo sát hội đồng chuyên gia qua nhiều vòng bảng hỏi ẩn danh có phản hồi tổng hợp cho đến khi đạt đồng thuận.',
      'Tổ chức một cuộc tranh luận công khai nơi người có chức danh cao nhất phát biểu trước và quyết định thay cho toàn bộ thành viên còn lại.',
      'Giao toàn bộ quyền phán đoán rủi ro cho một thực tập sinh mới vào nghề chưa từng tiếp xúc với dự án tương tự.',
      'Sử dụng phần mềm sinh số ngẫu nhiên một lần duy nhất mà không tham khảo bất kỳ chuyên gia lĩnh vực nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Đề thi chuẩn QLDA - Delphi Technique):
Kỹ thuật Delphi mời một nhóm chuyên gia trả lời các vòng khảo sát một cách ẨN DANH (không ai biết câu trả lời nào của ai). Sau mỗi vòng, người điều phối tổng hợp thống kê ẩn danh gửi lại để chuyên gia cân nhắc điều chỉnh ở vòng tiếp theo cho tới khi đạt đồng thuận.
✅ Giải thích đáp án đúng: Khảo sát chuyên gia ẩn danh qua nhiều vòng lặp để đạt đồng thuận khách quan, triệt tiêu hiệu ứng "sếp nói sao nghe vậy" (bandwagon/Halo effect).
⚠️ Lưu ý bẫy thi: Hai từ khóa nhận diện ngay Delphi trên đề thi: "ẩn danh" (anonymous) + "lặp lại nhiều vòng bảng hỏi giữa các chuyên gia để đạt đồng thuận".`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Công cụ phân tích rủi ro định lượng nào sử dụng máy tính chạy mô phỏng lặp lại hàng nghìn lần dựa trên phân phối xác suất ngẫu nhiên của chi phí và thời lượng từng công việc để dự báo đường cong xác suất hoàn thành dự án đúng hạn?',
    options: [
      'Mô phỏng Monte Carlo (Monte Carlo Simulation).',
      'Sơ đồ xương cá Ishikawa (Fishbone Diagram).',
      'Ma trận phân công trách nhiệm RACI.',
      'Biểu đồ thanh ngang Gantt cơ bản.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Handbook of PM - Monte Carlo Simulation):
Mô phỏng Monte Carlo là kỹ thuật phân tích rủi ro ĐỊNH LƯỢNG (Quantitative Risk Analysis) hàng đầu: chạy hàng nghìn kịch bản ngẫu nhiên từ phân phối thời lượng/chi phí của các tác vụ để trả lời câu hỏi kiểu "Dự án có 85% xác suất hoàn thành trước ngày 15/10 với chi phí không quá 1,2 tỷ VNĐ".
✅ Giải thích đáp án đúng: Mô phỏng Monte Carlo (Monte Carlo Simulation).
⚠️ Lưu ý bẫy thi: Phân biệt rõ: Ma trận P × I (Đỏ/Vàng/Xanh) là phân tích rủi ro ĐỊNH TÍNH (Qualitative - xếp hạng ưu tiên); còn Monte Carlo, EMV và Decision Tree là phân tích rủi ro ĐỊNH LƯỢNG (Quantitative - tính ra con số xác suất/tiền tệ tổng thể).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Sự khác biệt cốt lõi nhất giữa Đảm bảo chất lượng (Quality Assurance - QA) và Kiểm soát chất lượng (Quality Control - QC) được bài giảng Chương 3 nhấn mạnh là gì?',
    options: [
      'QA hướng quy trình nhằm phòng ngừa không cho lỗi sinh ra; còn QC hướng sản phẩm nhằm kiểm tra tìm và sửa lỗi trên sản phẩm.',
      'QA chỉ thực hiện sau khi khách hàng đã báo lỗi trên môi trường thật; còn QC chỉ viết tài liệu quy chuẩn ISO trước khi dự án khởi tạo.',
      'QA có nhiệm vụ duy nhất là lập trình mã nguồn giao diện; còn QC có nhiệm vụ duy nhất là phê duyệt ngân sách dự phòng quản lý.',
      'QA và QC hoàn toàn giống hệt nhau, đều chỉ kiểm tra sản phẩm ở ngày cuối cùng trước khi bàn giao mà không quan tâm quy trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Phân biệt sắc nét QA vs QC):
Bảng so sánh vàng trên Slide 3:
- QA (Quality Assurance - Đảm bảo chất lượng): Process-oriented (hướng quy trình), chủ động xây dựng chuẩn, audit quy trình để NGĂN NGỪA lỗi (Prevention) thuộc giai đoạn Thực thi.
- QC (Quality Control - Kiểm soát chất lượng): Product-oriented (hướng sản phẩm), tiến hành testing, inspection trên deliverables cụ thể để PHÁT HIỆN & LOẠI BỎ lỗi (Inspection/Detection) thuộc giai đoạn Giám sát & Kiểm soát.
✅ Giải thích đáp án đúng: QA = Process-oriented & Phòng ngừa lỗi; QC = Product-oriented & Kiểm tra tìm lỗi trên sản phẩm.
⚠️ Lưu ý bẫy thi: Đây là một trong những câu hỏi phân biệt xuất hiện với tần suất cao nhất trong mọi kỳ thi QLDA CNTT và CNPM!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'So sánh bản chất giữa tiêu chuẩn ISO 9001 và phương pháp luận Six Sigma trong quản lý chất lượng dự án, phát biểu nào sau đây là ĐÚNG?',
    options: [
      'ISO 9001 chuẩn hóa hệ thống quy trình chất lượng, còn Six Sigma dùng thống kê giảm biến thiên xuống tối đa 3,4 lỗi/1 triệu cơ hội.',
      'ISO 9001 chỉ áp dụng riêng cho ngành sản xuất ốc vít cơ khí, còn Six Sigma cho phép tỷ lệ sản phẩm lỗi lên tới 34% tổng sản lượng bàn giao.',
      'ISO 9001 yêu cầu bỏ qua hoàn toàn mọi tài liệu quy trình, còn Six Sigma cấm sử dụng các biểu đồ thống kê kiểm soát chất lượng.',
      'Cả ISO 9001 và Six Sigma đều quy định mức độ hoàn hảo thống kê tương đương đúng 68,3% sản phẩm đầu ra không có lỗi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Schwalbe - ISO 9001 vs 3-Sigma vs Six Sigma):
- ISO 9001: bộ tiêu chuẩn hệ thống quản lý chất lượng ("nói những gì bạn làm, làm đúng những gì đã nói, chứng minh và cải tiến liên tục").
- 3-Sigma: đạt 99,73% trong giới hạn (~2,7 đến 3 lỗi / 1.000 đơn vị).
- Six Sigma (6σ): mục tiêu hoàn hảo thống kê đạt 99,99966% (xét độ trượt 1,5σ thực tế, hoặc 99,9999998% lý thuyết), tương đương tối đa KHÔNG QUÁ 3,4 lỗi trên 1.000.000 cơ hội (DPMO) theo chu trình DMAIC (Define – Measure – Analyze – Improve – Control).
✅ Giải thích đáp án đúng: Nêu chính xác bản chất hệ thống quy trình của ISO 9001 và mục tiêu thống kê 3,4 lỗi/1 triệu cơ hội của Six Sigma.
⚠️ Lưu ý bẫy thi: Con số kinh điển bắt buộc phải thuộc lòng của Six Sigma là "3,4 lỗi trên 1 triệu cơ hội" (3.4 defects per million opportunities)!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Khi đội dự án muốn khảo sát xem liệu "số giờ làm thêm liên tục mỗi tuần của lập trình viên" (biến X) có mối tương quan thuận hay nghịch với "mật độ lỗi phát sinh trên mỗi nghìn dòng mã" (biến Y) hay không, công cụ nào trong 7 công cụ chất lượng cơ bản là phù hợp nhất?',
    options: [
      'Biểu đồ phân tán (Scatter Diagram).',
      'Phiếu kiểm tra danh mục (Checklist).',
      'Sơ đồ luồng quy trình (Flowchart).',
      'Biểu đồ cột mốc lịch trình (Milestone Chart).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK - 7 Basic Quality Tools: Scatter Diagram):
Scatter Diagram (Biểu đồ phân tán) biểu diễn các cặp giá trị (X, Y) lên mặt phẳng tọa độ nhằm kiểm chứng xem giữa hai biến số có tồn tại mối tương quan (correlation: tương quan thuận, tương quan nghịch hay không tương quan) hay không — các điểm càng tụ sát đường chéo thì tương quan càng mạnh.
✅ Giải thích đáp án đúng: Biểu đồ phân tán (Scatter Diagram).
⚠️ Lưu ý bẫy thi: Nhớ từ khóa phản xạ nhanh: "kiểm tra mối quan hệ / tương quan giữa HAI biến số" => chọn ngay Scatter Diagram!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Theo chuẩn PMBOK về Quản lý truyền thông dự án, ba phương thức truyền thông cơ bản (Communication Methods) được phân loại dựa trên cách thức luồng thông tin truyền tới người nhận là gì?',
    options: [
      'Truyền thông tương tác (Interactive), Truyền thông đẩy (Push) và Truyền thông kéo (Pull).',
      'Truyền thông bằng tiếng Anh, Truyền thông bằng tiếng Việt và Truyền thông bằng ký hiệu.',
      'Truyền thông ca buổi sáng, Truyền thông ca buổi chiều và Truyền thông ngoài giờ làm việc.',
      'Truyền thông qua cáp đồng, Truyền thông qua cáp quang và Truyền thông qua vệ tinh địa tĩnh.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - 3 Communication Methods):
1. Interactive Communication (Tương tác hai/đa chiều thời gian thực): họp trực tiếp, gọi điện, hội nghị video — hiệu quả nhất để đạt sự thấu hiểu chung tức thì.
2. Push Communication (Truyền thông đẩy): gửi thẳng tới danh sách người nhận xác định (Email, bản tin báo cáo, thư) — đảm bảo đã gửi đi nhưng chưa đảm bảo người nhận đã đọc hiểu.
3. Pull Communication (Truyền thông kéo): đặt khối lượng thông tin lớn lên cổng chung (Intranet, Confluence Wiki, kho tài liệu e-learning) để người nhận chủ động vào tra cứu theo nhu cầu.
✅ Giải thích đáp án đúng: Interactive, Push và Pull Communication.
⚠️ Lưu ý bẫy thi: Đăng tài liệu thiết kế lên trang Wiki nội bộ cho đội dự án tự vào đọc là Pull; gửi email báo cáo tuần tới hộp thư Sponsor là Push.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Tại sao Hợp đồng theo Thời gian và Vật tư (Time & Materials - T&M) vừa linh hoạt khi thuê chuyên gia theo giờ công thực tế, nhưng bài giảng Chương 3 lại cảnh báo Bên mua bắt buộc phải cài điều khoản gì để tự bảo vệ?',
    options: [
      'Phải gắn mức trần ngân sách tối đa và giám sát chặt giờ công để tránh chi phí đội lên không giới hạn.',
      'Phải cấm chuyên gia bên ngoài bàn giao bất kỳ mã nguồn hay báo cáo tiến độ nào trong suốt thời gian thuê.',
      'Phải trả trước toàn bộ 100% tiền mặt cho 5 năm làm việc ngay ở ngày đầu tiên dù chưa biết phạm vi công việc.',
      'Phải chuyển đổi toàn bộ nhân sự chính thức của công ty sang làm việc miễn phí cho nhà cung cấp bên ngoài.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Hợp đồng Time & Materials / T&M):
Hợp đồng T&M là dạng lai ghép (Hybrid): ấn định đơn giá cố định trên mỗi giờ công/vật tư (giống Fixed Price ở phần đơn giá), nhưng tổng số giờ thanh toán lại tính theo thực tế sử dụng (giống Cost-Reimbursable ở phần khối lượng mở). Rất hợp khi cần thuê gấp chuyên gia Dev/QA tăng cường mà chưa chốt được tổng khối lượng chính xác.
✅ Giải thích đáp án đúng: Nếu không đặt mức trần ngân sách tối đa (Ceiling / Not-to-Exceed limit) và kiểm soát timesheet sát sao, nhà thầu không có động lực kết thúc sớm khiến Bên mua gánh rủi ro đội vốn lớn.
⚠️ Lưu ý bẫy thi: T&M linh hoạt ở quy mô nhỏ/ngắn hạn, nhưng khi kéo dài không có trần khống chế thì rủi ro chi phí nghiêng mạnh về phía Bên mua.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Trình tự chuẩn của 6 bước trong Quy trình quản lý mua sắm (Procurement Process) theo bài giảng Chương 3 là gì?',
    options: [
      'Lập kế hoạch mua sắm → Phát hành RFP/RFQ → Đánh giá nhà thầu → Đàm phán & ký HĐ → Quản lý HĐ → Đóng HĐ.',
      'Ký hợp đồng ngay → Đóng hợp đồng → Phát hành RFP → Lập kế hoạch mua sắm → Đánh giá nhà thầu → Đàm phán giá.',
      'Phát hành RFP → Thanh toán đủ 100% giá trị → Bỏ qua đánh giá nhà thầu → Tự làm nội bộ → Hủy hợp đồng → Khởi tạo dự án.',
      'Đóng hợp đồng → Quản lý hợp đồng → Ký hợp đồng → Chọn nhà thầu → Phát hành RFP → Phân tích Make-or-Buy.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Quy trình mua sắm 6 bước):
Slide Chương 3 chuẩn hóa luồng 6 bước mua sắm:
1. Lập kế hoạch mua sắm (gồm phân tích Make-or-Buy, chọn loại hợp đồng, lập SOW mua sắm);
2. Phát hành hồ sơ mời thầu / yêu cầu báo giá (RFP / RFQ / IFB);
3. Tiếp nhận hồ sơ dự thầu, đánh giá theo tiêu chí và chọn nhà thầu;
4. Đàm phán các điều khoản và ký kết hợp đồng pháp lý;
5. Quản lý và giám sát việc thực thi hợp đồng, nghiệm thu từng mốc;
6. Hoàn tất quyết toán và đóng hợp đồng (Close Procurements).
✅ Giải thích đáp án đúng: Đúng mạch logic 6 bước từ Lập kế hoạch -> RFP/RFQ -> Đánh giá -> Đàm phán & Ký -> Quản lý HĐ -> Đóng HĐ.
⚠️ Lưu ý bẫy thi: Phân biệt RFP (Request for Proposal - mời đề xuất giải pháp kỹ thuật + giá khi bài toán phức tạp) với RFQ (Request for Quotation - hỏi báo giá đơn thuần khi hàng hóa/cấu hình tiêu chuẩn đã rõ).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Khi xây dựng Kế hoạch quản lý truyền thông (Communications Management Plan) ở bài giảng Chương 3, năm câu hỏi cốt lõi cần được xác định tường minh cho từng luồng thông tin là gì?',
    options: [
      'Gửi cho Ai, Nội dung thông tin Gì, Tần suất Khi nào, Qua kênh định dạng Nào và Ai chịu trách nhiệm gửi.',
      'Ai viết trình biên dịch, Dùng hệ điều hành gì, Máy chủ đặt ở tầng mấy, Cáp mạng màu gì và Ổ cứng bao nhiêu vòng quay.',
      'Ngân hàng nào cho vay vốn, Lãi suất bao nhiêu, Thuế suất giá trị gia tăng mấy phần trăm, Khấu hao mấy năm và Cổ tức chia khi nào.',
      'Ai ngồi cạnh cửa sổ, Giờ nghỉ trưa mấy phút, Thực đơn căng tin món gì, Bãi đỗ xe ở đâu và Đồng phục màu gì.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 5 câu hỏi của Communication Plan):
Kế hoạch truyền thông hiệu quả đảm bảo "gửi đúng thông tin, tới đúng người, vào đúng thời điểm, qua đúng kênh với chi phí hợp lý" bằng cách trả lời 5 câu hỏi:
1. Stakeholder / Audience (Ai cần nhận thông tin?);
2. Information / Deliverable (Nội dung thông tin/báo cáo gì?);
3. Frequency / Timing (Khi nào gửi, tần suất hàng ngày/tuần/tháng/cột mốc?);
4. Method / Format (Qua kênh nào: họp, email, dashboard, wiki?);
5. Owner / Sender (Ai chịu trách nhiệm soạn và phân phối?).
✅ Giải thích đáp án đúng: Bao quát trọn vẹn 5 câu hỏi thiết kế ma trận truyền thông dự án.
⚠️ Lưu ý bẫy thi: Gửi tràn lan mọi chi tiết kỹ thuật cho tất cả mọi người là truyền thông KÉM (gây nhiễu loạn thông tin), không phải truyền thông tốt!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Sáu nhóm thông tin cốt lõi cần được ghi nhận cho mỗi rủi ro trong Sổ đăng ký rủi ro (Risk Register) theo bài giảng Chương 3 bao gồm những thông tin nào?',
    options: [
      'Mã rủi ro, Mô tả sự kiện, Điểm xác suất – tác động P×I, Dấu hiệu kích hoạt Trigger, Kế hoạch ứng phó và Risk Owner.',
      'Họ tên nhân viên, Ngày tháng năm sinh, Quê quán thường trú, Số căn cước công dân, Chiều cao cân nặng và Nhóm máu.',
      'Tên bảng cơ sở dữ liệu, Kiểu dữ liệu cột, Khóa chính tự tăng, Ràng buộc khóa ngoại, Chỉ mục tìm kiếm và Câu lệnh sao lưu.',
      'Mã hóa đơn mua hàng, Tên nhà cung cấp văn phòng phẩm, Đơn giá bút viết, Thuế giá trị gia tăng, Ngày xuất kho và Chữ ký thủ kho.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cấu trúc 6 cột cốt lõi của Risk Register):
Bảng Risk Register chuẩn trên slide gồm:
1. Risk ID (Mã định danh rủi ro);
2. Risk Description (Mô tả nguyên nhân -> sự kiện rủi ro -> tác động);
3. Probability & Impact / Score (Điểm định tính P × I xếp vùng Đỏ/Vàng/Xanh);
4. Trigger (Dấu hiệu cảnh báo sớm);
5. Response Strategy & Action Plan (Chiến lược Avoid/Transfer/Mitigate/Accept & phương án dự phòng);
6. Risk Owner (Cá nhân duy nhất chịu trách nhiệm canh chừng Trigger và thực thi kế hoạch ứng phó).
✅ Giải thích đáp án đúng: Đầy đủ 6 cột chuẩn mực của Risk Register trên Slide 3.
⚠️ Lưu ý bẫy thi: Một rủi ro trong Risk Register không được gán Risk Owner cụ thể thì khi sự cố nổ ra sẽ không có ai đứng ra kích hoạt phương án ứng phó.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Trên Ma trận Xác suất – Mức độ tác động (Probability and Impact Matrix) dùng thang điểm từ 1 đến 5 cho cả hai trục trong bài giảng Chương 3, một rủi ro rơi vào "Vùng Đỏ" (Điểm rủi ro P × I cao nhất, ví dụ 20 hoặc 25 điểm) đòi hỏi cách xử lý nào?',
    options: [
      'Ưu tiên hàng đầu, gán ngay Risk Owner và lập kế hoạch ứng phó chủ động kèm giám sát sát sao.',
      'Có thể bỏ qua hoàn toàn không cần ghi vào Sổ đăng ký rủi ro vì điểm số càng cao chứng tỏ rủi ro càng an toàn.',
      'Chỉ cần lưu vào danh sách theo dõi thụ động (Watchlist) và chờ đến khi dự án đóng xong mới đem ra thảo luận.',
      'Tự động hạ điểm xác suất và mức tác động xuống bằng 1 để báo cáo dự án trông đẹp mắt hơn khi trình Nhà tài trợ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Ma trận P-I thang 1–5: Vùng Đỏ / Vàng / Xanh):
Điểm mức độ nghiêm trọng của rủi ro: Risk Score = Probability (1..5) × Impact (1..5) (từ 1 đến 25):
- Vùng Đỏ (High Risk): ưu tiên số 1 -> bắt buộc hành động chủ động ngay (Avoid / Mitigate / Transfer), theo dõi liên tục.
- Vùng Vàng (Medium Risk): lập kế hoạch dự phòng (Contingency Plan + Trigger) và giám sát định kỳ.
- Vùng Xanh (Low Risk): đưa vào Watchlist (danh sách theo dõi), chấp nhận rủi ro (Accept).
✅ Giải thích đáp án đúng: Ưu tiên số 1, gán Risk Owner và thực hiện chiến lược ứng phó chủ động ngay lập tức.
⚠️ Lưu ý bẫy thi: Watchlist (danh sách theo dõi các rủi ro ưu tiên thấp) dành cho Vùng Xanh, tuyệt đối không dùng cho Vùng Đỏ!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1210,
    questionText: 'Phân biệt giữa "Giới hạn kiểm soát" (Control Limits: UCL/LCL) và "Giới hạn đặc tả kỹ thuật" (Specification Limits: USL/LSL) trên Biểu đồ kiểm soát chất lượng, phát biểu nào sau đây là ĐÚNG?',
    options: [
      'Control Limits tính thống kê từ dữ liệu vận hành thực của quy trình (±3σ), còn Specification Limits là ngưỡng yêu cầu từ khách hàng.',
      'Control Limits do khách hàng tùy ý viết trong hợp đồng thương mại, còn Specification Limits luôn tự động thay đổi mỗi ngày theo độ lệch chuẩn ngẫu nhiên của máy móc.',
      'Một quy trình tốt bắt buộc phải có khoảng Control Limits rộng gấp đôi khoảng Specification Limits để tạo ra thật nhiều sản phẩm vượt ngoài yêu cầu khách hàng.',
      'Control Limits và Specification Limits luôn trùng khít lên nhau ở mọi điểm trên tất cả các biểu đồ kiểm soát chất lượng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Control Limits vs Specification Limits):
- Control Limits (UCL / LCL): tiếng nói của QUY TRÌNH (Voice of the Process), tính bằng toán thống kê Mean ± 3σ từ dữ liệu đo thực tế -> cho biết quy trình có ổn định (In control) hay mất ổn định.
- Specification Limits (USL / LSL): tiếng nói của KHÁCH HÀNG (Voice of the Customer) ghi trong SRS/SLA -> cho biết sản phẩm đạt yêu cầu hay bị phế phẩm (Defect). Quy trình đạt chuẩn khi khoảng [LCL, UCL] nằm gọn an toàn bên trong khoảng [LSL, USL].
✅ Giải thích đáp án đúng: Control Limits tính từ thống kê quy trình (±3σ); Specification Limits do yêu cầu khách hàng/hợp đồng đặt ra.
⚠️ Lưu ý bẫy thi: Đừng bao giờ nhầm UCL/LCL (tính từ quy trình) là ngưỡng do khách hàng đặt ra!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Chuyên gia tiên phong nào đã phổ biến 14 nguyên tắc quản lý chất lượng toàn diện tại Nhật Bản sau Thế chiến II cùng chu trình cải tiến liên tục Plan – Do – Check – Act (PDCA)?',
    options: [
      'W. Edwards Deming.',
      'Bruce Tuckman.',
      'Abraham Maslow.',
      'Victor Vroom.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Schwalbe / Handbook of PM & Đề thi QLDA - W. Edwards Deming):
Tiến sĩ W. Edwards Deming là bậc thầy về quản trị chất lượng thống kê hiện đại, người khởi xướng 14 nguyên tắc quản lý chất lượng cho ban lãnh đạo và phổ biến chu trình cải tiến liên tục Deming (PDCA: Plan – Do – Check – Act) giúp công nghiệp Nhật Bản bứt phá thần kỳ.
✅ Giải thích đáp án đúng: W. Edwards Deming.
⚠️ Lưu ý bẫy thi: Tuckman (5 giai đoạn nhóm), Maslow (tháp 5 bậc nhu cầu) và Vroom (thuyết kỳ vọng) đều là các học giả về hành vi tổ chức/nhân sự ở Chương 4, không phải chuyên gia chất lượng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Một nhóm dự án CNTT quyết định hủy kế hoạch nâng cấp lên phiên bản thử nghiệm (Beta) sắp phát hành của một hệ quản trị cơ sở dữ liệu bên thứ ba và giữ lại bản LTS ổn định hiện tại vì nhận thấy bản Beta có nguy cơ gây lỗi mất dữ liệu giao dịch. Nhóm đang áp dụng chiến lược ứng phó rủi ro nào?',
    options: [
      'Né tránh rủi ro (Risk Avoidance).',
      'Chuyển giao rủi ro (Risk Transference).',
      'Chấp nhận rủi ro thụ động (Passive Risk Acceptance).',
      'Chia sẻ cơ hội tích cực (Opportunity Sharing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Đề thi chuẩn IS208/PMBOK - Risk Avoidance):
Bằng cách quyết định KHÔNG sử dụng hoàn toàn bản Beta tiềm ẩn nguy cơ lỗi, đội dự án đã cắt đứt tận gốc nguồn gây rủi ro đó (xác suất xảy ra lỗi do bản Beta = 0%).
✅ Giải thích đáp án đúng: Né tránh rủi ro (Risk Avoidance).
⚠️ Lưu ý bẫy thi: Tương tự, việc một công ty quyết định không nộp hồ sơ dự thầu một dự án có điều khoản phạt bất khả thi cũng là ví dụ kinh điển của Risk Avoidance.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1195,
    questionText: 'Quy trình "Phân bổ tổng chi phí ước tính vào từng gói công việc WBS hoặc từng giai đoạn thời gian nhằm thiết lập một Đường cơ sở chi phí (Cost Baseline) chính thức để đo lường và kiểm soát hiệu suất dự án" được gọi là gì?',
    options: [
      'Xác định ngân sách chi phí (Determine Budget).',
      'Thu thập yêu cầu người dùng (Collect Requirements).',
      'Kiểm toán chất lượng quy trình (Quality Audit).',
      'Giải quyết xung đột nhân sự (Conflict Resolution).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Cost Management Processes):
Phân biệt 4 quy trình Quản lý chi phí:
1. Plan Cost Management: lập quy chế quản lý chi phí;
2. Estimate Costs: ước tính chi phí cần cho từng hoạt động;
3. Determine Budget (Cost Budgeting): tổng hợp và phân bổ chi phí ước tính vào từng hạng mục WBS theo trục thời gian để tạo ra **Cost Baseline**!
4. Control Costs: theo dõi chi phí thực tế so với Cost Baseline bằng EVM.
✅ Giải thích đáp án đúng: Xác định ngân sách / Lập ngân sách chi phí (Determine Budget / Cost Budgeting).
⚠️ Lưu ý bẫy thi: Đầu ra tạo thành Cost Baseline (S-Curve) luôn thuộc quy trình Determine Budget (Cost Budgeting), không phải Estimate Costs.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1190,
    questionText: 'Nhận được hóa đơn yêu cầu thanh toán từ nhà thầu trong một Hợp đồng giá cố định gắn lịch thanh toán theo sự hoàn tất các cột mốc (Milestone-based Fixed Price Contract), bước kiểm tra đầu tiên mà người Quản lý dự án phải thực hiện trước khi ký duyệt chi tiền là gì?',
    options: [
      'Đối chiếu biên bản nghiệm thu xem nhà thầu đã hoàn thành đạt chuẩn sản phẩm bàn giao của cột mốc đó hay chưa.',
      'Chuyển tiền thanh toán ngay lập tức 100% theo hóa đơn để giữ quan hệ xã giao rồi ba tháng sau mới kiểm tra sản phẩm bàn giao.',
      'Từ chối thanh toán vô thời hạn cho đến khi toàn bộ các dự án khác trong công ty cũng kết thúc cùng một lúc.',
      'Yêu cầu nhà thầu nộp toàn bộ bảng lương cá nhân của từng nhân viên để chuyển sang tính tiền theo hợp đồng hoàn trả chi phí.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Đề thi tình huống Mua sắm - Quản lý hợp đồng Fixed Price):
Trong hợp đồng giá cố định thanh toán theo cột mốc (Milestone payments), nghĩa vụ thanh toán chỉ phát sinh khi Deliverable của cột mốc đó đã được kiểm chứng chất lượng và nghiệm thu chính thức theo tiêu chí trong hợp đồng/SOW.
✅ Giải thích đáp án đúng: Kiểm tra, xác nhận sự hoàn tất đạt chuẩn của sản phẩm bàn giao thuộc cột mốc đó trước khi phê duyệt thanh toán hóa đơn.
⚠️ Lưu ý bẫy thi: Trong Fixed Price, Bên mua kiểm soát nghiệm thu Deliverable của mốc chứ không kiểm toán bảng lương nội bộ nhà thầu như hợp đồng Cost-Reimbursable.`
  },

  // ==================== EASY (25 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Từ viết tắt EVM của kỹ thuật đo lường hiệu suất dự án thông qua việc tích hợp đồng thời cả ba dữ liệu Phạm vi, Tiến độ và Chi phí có nghĩa tiếng Anh là gì?',
    options: [
      'Earned Value Management (Quản lý giá trị thu được).',
      'External Vendor Monitoring (Giám sát nhà cung cấp bên ngoài).',
      'Early Version Migration (Chuyển đổi phiên bản sớm).',
      'Enterprise Virtual Machine (Máy ảo doanh nghiệp).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Slide 5 - EVM):
EVM là viết tắt của Earned Value Management (Quản lý giá trị thu được / Quản lý giá trị kiếm được), phương pháp chuẩn mực của PMBOK kết hợp đo lường Phạm vi – Thời gian – Chi phí để đánh giá khách quan tiến độ và ngân sách dự án.
✅ Giải thích đáp án đúng: Earned Value Management (Quản lý giá trị thu được).
⚠️ Lưu ý bẫy thi: Hễ đề bài có câu điền khuyết "... là kỹ thuật đo lường sự thực hiện dự án thông qua việc tích hợp dữ liệu phạm vi, thời gian và chi phí" thì đáp án chắc chắn là EVM!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Trong hệ thống ký hiệu của phương pháp EVM, ba đại lượng cơ bản PV, EV và AC lần lượt tương ứng với ba tên gọi truyền thống nào trong bài giảng?',
    options: [
      'PV tương ứng BCWS; EV tương ứng BCWP; AC tương ứng ACWP.',
      'PV tương ứng ACWP; EV tương ứng BCWS; AC tương ứng BCWP.',
      'PV tương ứng BCWP; EV tương ứng ACWP; AC tương ứng BCWS.',
      'PV, EV và AC đều là tên viết tắt của cùng một đại lượng ACWP.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Slide 5 - Ánh xạ thuật ngữ mới/cũ của EVM):
Slide 3 dùng ký hiệu hiện đại (PV, EV, AC) còn Slide 5 dùng cả ký hiệu truyền thống (BCWS, BCWP, ACWP) nên sinh viên bắt buộc phải thuộc cặp ánh xạ này:
- PV (Planned Value - Giá trị kế hoạch) = BCWS (Budgeted Cost of Work Scheduled).
- EV (Earned Value - Giá trị thu được) = BCWP (Budgeted Cost of Work Performed).
- AC (Actual Cost - Chi phí thực tế) = ACWP (Actual Cost of Work Performed).
✅ Giải thích đáp án đúng: PV = BCWS, EV = BCWP, AC = ACWP.
⚠️ Lưu ý bẫy thi: Mẹo nhớ trong 3 giây: Scheduled (Kế hoạch) -> PV; Budgeted Performed (Giá trị việc đã làm) -> EV; Actual Cost (Chi phí thật đã tiêu) -> AC!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Trong kỹ thuật Quản lý giá trị thu được (EVM), công thức đúng để tính Độ lệch chi phí (CV - Cost Variance) và Độ lệch tiến độ (SV - Schedule Variance) là gì?',
    options: [
      'CV = EV - AC và SV = EV - PV.',
      'CV = AC - EV và SV = PV - EV.',
      'CV = PV - AC và SV = BAC - EV.',
      'CV = BAC - AC và SV = EAC - PV.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Slide 5 - Công thức CV và SV):
- Độ lệch chi phí: CV = EV - AC (hoặc BCWP - ACWP). Nếu CV > 0 là tiết kiệm ngân sách; CV < 0 là vượt ngân sách (lạm chi).
- Độ lệch tiến độ: SV = EV - PV (hoặc BCWP - BCWS). Nếu SV > 0 là vượt tiến độ; SV < 0 là chậm tiến độ.
✅ Giải thích đáp án đúng: CV = EV - AC và SV = EV - PV.
⚠️ Lưu ý bẫy thi: Tuyệt đối không đảo ngược thành AC - EV hay PV - EV! Hãy nhớ: EV (BCWP) luôn đứng ĐẦU TIÊN bên trái dấu trừ.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Công thức chuẩn để tính Chỉ số hiệu suất chi phí (CPI - Cost Performance Index) và Chỉ số hiệu suất tiến độ (SPI - Schedule Performance Index) trong EVM là gì?',
    options: [
      'CPI = EV / AC và SPI = EV / PV.',
      'CPI = AC / EV và SPI = PV / EV.',
      'CPI = PV / AC và SPI = BAC / EV.',
      'CPI = BAC / AC và SPI = EAC / PV.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Công thức CPI và SPI):
- CPI = EV / AC (> 1: hiệu quả chi phí tốt, dưới ngân sách; < 1: vượt ngân sách).
- SPI = EV / PV (> 1: nhanh hơn tiến độ kế hoạch; < 1: chậm hơn tiến độ kế hoạch).
✅ Giải thích đáp án đúng: CPI = EV / AC và SPI = EV / PV.
⚠️ Lưu ý bẫy thi: Giống như phép trừ, trong phép chia EVM thì EV luôn luôn nằm ở TỬ SỐ!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Khoản ngân sách dự phòng nằm BÊN TRONG Đường cơ sở chi phí (Cost Baseline), do Người quản lý dự án chủ động quản lý để ứng phó với các rủi ro đã nhận diện trước ("Known-Unknowns"), được gọi là gì?',
    options: [
      'Quỹ dự phòng rủi ro (Contingency Reserve).',
      'Quỹ dự phòng quản lý cấp cao (Management Reserve).',
      'Khoản chi phí chìm đã phát sinh (Sunk Cost).',
      'Khoản khấu hao tài sản cố định (Depreciation).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Contingency Reserve):
Contingency Reserve (Quỹ dự phòng rủi ro, thường ước tính khoảng 10%–15% tùy mức rủi ro) dành cho các rủi ro đã được nhận diện trong Risk Register (Known-Unknowns), nằm TRONG Cost Baseline và thuộc quyền điều phối của PM khi Trigger xảy ra.
✅ Giải thích đáp án đúng: Quỹ dự phòng rủi ro (Contingency Reserve).
⚠️ Lưu ý bẫy thi: Nhớ cặp đôi: Known-Unknowns + Trong Cost Baseline + PM quản lý = Contingency Reserve.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Khoản ngân sách dự phòng nằm BÊN NGOÀI Đường cơ sở chi phí (Cost Baseline) dành cho các biến cố hoàn toàn bất ngờ chưa từng dự liệu trước ("Unknown-Unknowns") và đòi hỏi phải xin phép Nhà tài trợ (Sponsor) trước khi sử dụng được gọi là gì?',
    options: [
      'Quỹ dự phòng quản lý (Management Reserve).',
      'Quỹ dự phòng rủi ro hoạt động (Contingency Reserve).',
      'Chi phí lao động trực tiếp (Direct Labor Cost).',
      'Giá trị thu được tích lũy (Earned Value).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Management Reserve):
Management Reserve (Quỹ dự phòng quản lý) dùng cho các tình huống hoàn toàn bất khả kháng/chưa từng biết trước (Unknown-Unknowns). Khoản này thuộc Tổng ngân sách dự án nhưng nằm NGOÀI Cost Baseline; khi được Sponsor phê duyệt cấp xuống sử dụng thì mới được chuyển bổ sung vào Cost Baseline qua kiểm soát thay đổi.
✅ Giải thích đáp án đúng: Quỹ dự phòng quản lý (Management Reserve).
⚠️ Lưu ý bẫy thi: Nhớ cặp đôi: Unknown-Unknowns + Ngoài Cost Baseline + Phải xin Sponsor = Management Reserve.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Cấp độ ước tính chi phí khái toán sơ bộ ROM (Rough Order of Magnitude / Ballpark Estimate) được thực hiện ở giai đoạn Khởi tạo dự án có biên độ sai số tiêu chuẩn trong bài giảng Chương 3 là bao nhiêu?',
    options: [
      'Từ -25% đến +75%.',
      'Từ -5% đến +10%.',
      'Từ -1% đến +1%.',
      'Đúng bằng 0%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Biên độ sai số của ROM Estimate):
Ở giai đoạn Khởi tạo khi thông tin còn rất sơ lược, ước tính ROM (Ballpark) có khoảng sai số chuẩn trên slide là từ -25% đến +75%.
✅ Giải thích đáp án đúng: Từ -25% đến +75%.
⚠️ Lưu ý bẫy thi: Khoảng -5% đến +10% là biên độ của ước tính chi tiết xác định (Definitive Estimate) ở cuối pha Lập kế hoạch.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Kỹ thuật ước tính chi phí nào chia nhỏ dự án xuống từng Gói công việc (Work Package) ở đáy WBS để ước tính chi tiết rồi cộng dồn toàn bộ lên trên nhằm đạt độ chính xác cao nhất?',
    options: [
      'Ước tính từ dưới lên (Bottom-up Estimating).',
      'Ước tính tương tự từ trên xuống (Analogous / Top-down Estimating).',
      'Phán đoán cảm tính một điểm (Single Guess).',
      'Tung đồng xu ngẫu nhiên (Coin Flipping).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Bottom-up Estimating):
Bottom-up Estimating ước tính tài nguyên và chi phí ở mức hạt mịn nhất (từng Work Package hoặc Activity của WBS) rồi tổng hợp ngược lên cấp dự án -> cho độ chính xác cao nhất (Definitive).
✅ Giải thích đáp án đúng: Ước tính từ dưới lên (Bottom-up Estimating).
⚠️ Lưu ý bẫy thi: Điều kiện cần để làm được Bottom-up Estimating là dự án phải xây dựng xong WBS chi tiết.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Tài liệu trung tâm của Quản lý rủi ro dùng để ghi chép và cập nhật danh sách các rủi ro đã nhận diện, điểm xác suất – tác động, dấu hiệu kích hoạt, kế hoạch ứng phó và người phụ trách được gọi là gì?',
    options: [
      'Sổ đăng ký rủi ro (Risk Register).',
      'Điều lệ khai sinh dự án (Project Charter).',
      'Từ điển cấu trúc công việc (WBS Dictionary).',
      'Biểu đồ thanh lịch trình (Gantt Chart).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Risk Register):
Risk Register (Sổ đăng ký rủi ro / Hồ sơ rủi ro) khởi tạo từ bước Identify Risks và liên tục được cập nhật thêm kết quả phân tích định tính, định lượng, kế hoạch ứng phó và trạng thái giám sát xuyên suốt dự án.
✅ Giải thích đáp án đúng: Sổ đăng ký rủi ro (Risk Register).
⚠️ Lưu ý bẫy thi: Câu hỏi điền khuyết "___ là tài liệu chứa kết quả của các quá trình quản lý rủi ro khác nhau, thường hiển thị dưới dạng bảng tính" chính là Risk Register.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Quy trình quản lý rủi ro nào tập trung vào việc đánh giá và xếp hạng mức độ ưu tiên của các rủi ro đã nhận diện dựa trên sự kết hợp giữa Xác suất xảy ra (Probability) và Mức độ tác động (Impact)?',
    options: [
      'Thực hiện phân tích rủi ro định tính (Perform Qualitative Risk Analysis).',
      'Thực hiện đóng hợp đồng mua sắm (Close Procurements).',
      'Xác định danh sách hoạt động lịch trình (Define Activities).',
      'Kiểm thử chấp nhận người dùng cuối (User Acceptance Testing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Qualitative Risk Analysis):
Phân tích rủi ro định tính (Qualitative Risk Analysis) sử dụng Ma trận P × I (Probability and Impact Matrix) để chấm điểm và xếp hạng ưu tiên rủi ro vào các vùng Đỏ (Cao), Vàng (Trung bình), Xanh (Thấp) một cách nhanh chóng cho mọi dự án.
✅ Giải thích đáp án đúng: Thực hiện phân tích rủi ro định tính (Perform Qualitative Risk Analysis).
⚠️ Lưu ý bẫy thi: Xếp hạng ưu tiên theo thang P-I (1..5 hoặc Cao/Trung bình/Thấp) = Định tính (Qualitative); tính mô phỏng số tiền EMV hay Monte Carlo = Định lượng (Quantitative).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Cá nhân được chỉ định chính thức trong Sổ đăng ký rủi ro để chịu trách nhiệm theo dõi sát dấu hiệu cảnh báo (Trigger) và trực tiếp chỉ huy thực hiện kế hoạch ứng phó khi một rủi ro cụ thể xảy ra được gọi là ai?',
    options: [
      'Chủ sở hữu rủi ro (Risk Owner).',
      'Kiểm toán viên bên ngoài (External Auditor).',
      'Khách hàng vãng lai (End Consumer).',
      'Nhân viên trực tổng đài (Receptionist).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Vai trò Risk Owner):
Mỗi rủi ro trọng yếu trong Risk Register phải được giao cho một Risk Owner (Chủ sở hữu rủi ro — thường là thành viên am hiểu nhất về mảng kỹ thuật/nghiệp vụ của rủi ro đó, không phải PM ôm hết một mình!) để canh chừng Trigger và kích hoạt ứng phó tức thì.
✅ Giải thích đáp án đúng: Chủ sở hữu rủi ro (Risk Owner).
⚠️ Lưu ý bẫy thi: PM quản lý tổng thể quy trình rủi ro, còn từng rủi ro cụ thể phải có Risk Owner chuyên trách.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Mục đích cốt lõi nhất của Quản lý chất lượng dự án (Project Quality Management) theo chuẩn PMBOK và bài giảng Chương 3 là gì?',
    options: [
      'Đảm bảo dự án thỏa mãn đầy đủ các nhu cầu và yêu cầu chất lượng mà vì đó dự án được thực hiện.',
      'Bổ sung càng nhiều tính năng thừa ngoài yêu cầu khách hàng càng tốt bất kể đội vốn và trễ hạn.',
      'Cắt giảm toàn bộ chi phí đào tạo và kiểm thử về bằng không để tăng lợi nhuận ngắn hạn.',
      'Thay thế hoàn toàn vai trò của Nhà tài trợ trong việc phê duyệt Điều lệ khai sinh dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Purpose of Project Quality Management):
Định nghĩa kinh điển của PMBOK / ISO: Chất lượng là mức độ mà một tập hợp các đặc tính vốn có đáp ứng các yêu cầu (Conformance to requirements & Fitness for use). Mục đích của Quản lý chất lượng dự án là đảm bảo dự án thỏa mãn đúng những nhu cầu mà vì đó nó được triển khai.
✅ Giải thích đáp án đúng: Đảm bảo dự án thỏa mãn các nhu cầu và yêu cầu đề ra.
⚠️ Lưu ý bẫy thi: Chất lượng hiện đại là "đáp ứng đúng yêu cầu và phù hợp mục đích sử dụng", tuyệt đối không phải "mạ vàng vượt yêu cầu" (Gold Plating).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Nguyên lý vàng nào của quản trị chất lượng hiện đại khẳng định rằng chi phí ngăn chặn sai sót ngay từ trong quy trình thiết kế – lập trình luôn rẻ hơn rất nhiều so với chi phí đi tìm và sửa lỗi sau khi sản phẩm đã hoàn thành?',
    options: [
      'Phòng ngừa hơn kiểm tra (Prevention over Inspection).',
      'Kiểm tra cuối kỳ thay cho lập kế hoạch (Inspection over Planning).',
      'Sửa lỗi trên môi trường khách hàng thật (Fix in Production).',
      'Tốc độ cao hơn sự đúng đắn (Speed over Correctness).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Prevention over Inspection):
"Quality is planned, designed, and built in — not inspected in" (Chất lượng được lên kế hoạch và xây dựng từ bên trong quy trình chứ không phải chờ làm xong mới kiểm tra lọc lỗi). Đó chính là nguyên lý "Prevention over Inspection" (Phòng ngừa hơn kiểm tra).
✅ Giải thích đáp án đúng: Phòng ngừa hơn kiểm tra (Prevention over Inspection).
⚠️ Lưu ý bẫy thi: Chi phí sửa một lỗi phần mềm khi đã lọt ra tay khách hàng (External Failure) đắt gấp hàng chục tới hàng trăm lần so với ngăn ngừa từ khâu yêu cầu/thiết kế.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Theo tiêu chuẩn chất lượng Six Sigma được giới thiệu trong bài giảng Chương 3, một quy trình đạt mức 6-Sigma cho phép tối đa bao nhiêu lỗi trên mỗi một triệu cơ hội (DPMO)?',
    options: [
      'Tối đa 3,4 lỗi trên 1.000.000 cơ hội.',
      'Tối đa 3.400 lỗi trên 1.000.000 cơ hội.',
      'Tối đa 68.300 lỗi trên 1.000.000 cơ hội.',
      'Tối đa 317.000 lỗi trên 1.000.000 cơ hội.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Tiêu chuẩn Six Sigma):
Trong khi chuẩn 3-Sigma (99,73%) vẫn còn khoảng 2.700–3.000 lỗi trên 1 triệu đơn vị (~3 lỗi/1.000), chuẩn Six Sigma hướng tới sự hoàn hảo gần như tuyệt đối với tối đa chỉ 3,4 lỗi trên 1 triệu cơ hội (3.4 Defects Per Million Opportunities).
✅ Giải thích đáp án đúng: Tối đa 3,4 lỗi trên 1.000.000 cơ hội.
⚠️ Lưu ý bẫy thi: Cẩn thận dấu phẩy thập phân: là 3,4 lỗi / 1 triệu (chứ không phải 3,4% hay 3.400 lỗi)!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Biểu đồ chất lượng nào có hình dáng giống bộ xương cá (còn gọi là biểu đồ Ishikawa hay biểu đồ Nhân – Quả) dùng để truy tìm đến tận cùng Nguyên nhân gốc rễ (Root Cause) gây ra một vấn đề lỗi hệ thống?',
    options: [
      'Biểu đồ xương cá Nhân – Quả (Fishbone / Ishikawa).',
      'Biểu đồ thanh ngang lịch trình dự án (Gantt Chart).',
      'Đường cong chi phí ngân sách tích lũy (S-Curve).',
      'Biểu đồ cột tần suất nguồn nhân lực (Resource Histogram).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Biểu đồ Ishikawa / Fishbone):
Do Giáo sư Kaoru Ishikawa phát triển, biểu đồ Xương cá đặt Vấn đề/Hậu quả (Effect) ở đầu cá và phân nhánh các nhóm nguyên nhân lớn (Con người, Quy trình, Công nghệ/Máy móc, Môi trường, Dữ liệu...) kết hợp kỹ thuật hỏi "5 Whys" để tìm ra Root Cause thực sự thay vì chỉ chữa triệu chứng bề mặt.
✅ Giải thích đáp án đúng: Biểu đồ xương cá / Ishikawa / Cause-and-Effect Diagram.
⚠️ Lưu ý bẫy thi: Nhớ đủ 3 tên gọi đồng nghĩa trên đề thi: Ishikawa = Fishbone (Xương cá) = Cause-and-Effect (Nhân – Quả) => luôn gắn với từ khóa "tìm nguyên nhân gốc rễ (Root Cause)".`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Công cụ chất lượng nào sử dụng các ký hiệu hình học và mũi tên luồng bước đi của một quy trình để giúp nhóm dự án hiểu rõ cách các bước liên kết với nhau và phát hiện điểm nghẽn hoặc bước kiểm tra bị thiếu?',
    options: [
      'Lưu đồ tiến trình (Flowchart / Process Diagram).',
      'Sổ đăng ký các bên liên quan (Stakeholder Register).',
      'Hợp đồng trọn gói giá cố định (Fixed Price Contract).',
      'Tuyên bố loại trừ phạm vi (Project Exclusions).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Đề thi chuẩn IS208 - Flowcharts in Quality Management):
Flowchart (Lưu đồ tiến trình) biểu diễn trực quan trình tự các bước xử lý, các nút rẽ nhánh quyết định và vòng lặp phản hồi của một quy trình, giúp nhận diện đâu là khâu dư thừa hoặc nơi tiềm ẩn phát sinh lỗi chất lượng.
✅ Giải thích đáp án đúng: Lưu đồ tiến trình (Flowchart).
⚠️ Lưu ý bẫy thi: Đây là 1 trong 7 công cụ chất lượng cơ bản (7 Basic Quality Tools: Ishikawa, Flowchart, Checksheet, Pareto, Histogram, Control Chart, Scatter Diagram).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Công cụ chất lượng nào hiển thị dữ liệu theo thời gian với một đường trung tâm (Mean) cùng hai đường giới hạn kiểm soát trên (UCL) và dưới (LCL) nhằm xác định một quy trình đang nằm trong tầm kiểm soát hay vượt ngoài tầm kiểm soát?',
    options: [
      'Biểu đồ kiểm soát (Control Chart).',
      'Cấu trúc phân rã công việc (WBS).',
      'Ma trận truy vết yêu cầu (RTM).',
      'Bản mô tả công việc (SOW).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Control Chart):
Control Chart (Biểu đồ kiểm soát) theo dõi độ ổn định của quy trình theo thời gian dựa trên đường trung bình (Mean), giới hạn kiểm soát trên (UCL) và giới hạn kiểm soát dưới (LCL).
✅ Giải thích đáp án đúng: Biểu đồ kiểm soát (Control Chart).
⚠️ Lưu ý bẫy thi: Cứ gặp câu hỏi "công cụ xác định quy trình nằm trong tầm kiểm soát (in control) hay ngoài tầm kiểm soát (out of control)" -> chọn ngay Control Chart.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Từ viết tắt COQ trong quản lý chất lượng dự án là viết tắt của thuật ngữ tiếng Anh nào?',
    options: [
      'Cost of Quality (Chi phí chất lượng).',
      'Center of Queue (Trung tâm hàng đợi).',
      'Chain of Query (Chuỗi truy vấn dữ liệu).',
      'Code of Quarter (Mã định danh quý tài chính).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cost of Quality / COQ):
COQ là viết tắt của Cost of Quality (Chi phí chất lượng), bao gồm tổng tất cả chi phí bỏ ra để ngăn ngừa không tuân thủ yêu cầu (Cost of Conformance) cộng với chi phí phát sinh do thất bại không đáp ứng yêu cầu (Cost of Non-conformance).
✅ Giải thích đáp án đúng: Cost of Quality (Chi phí chất lượng).
⚠️ Lưu ý bẫy thi: COQ không chỉ tính tiền mua tool test mà tính cả chi phí đào tạo phòng ngừa lẫn thiệt hại sửa lỗi/bảo hành.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1005,
    questionText: 'Trong ba nhóm hợp đồng mua sắm chính của dự án CNTT, loại hợp đồng nào quy định một mức tổng giá thanh toán cố định cho một phạm vi sản phẩm đã định nghĩa rõ ràng, qua đó đặt phần lớn rủi ro vượt chi phí lên vai Nhà thầu (Seller)?',
    options: [
      'Hợp đồng trọn gói giá cố định (Fixed-Price / Lump-Sum Contract).',
      'Hợp đồng hoàn trả chi phí cộng phí (Cost-Reimbursable / Cost-Plus Contract).',
      'Hợp đồng theo thời gian và vật tư mở không trần (Open T&M Contract).',
      'Thỏa thuận ghi nhớ không ràng buộc tài chính (Non-binding MOU).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Fixed-Price / Lump-Sum Contract):
Fixed-Price Contract (còn gọi là Lump-Sum) chốt cứng tổng mức giá cho sản phẩm/dịch vụ đã đặc tả rõ. Nếu Nhà thầu quản lý kém làm đội chi phí lên cao hơn giá ký thì Nhà thầu phải tự chịu lỗ -> rủi ro chi phí cao nhất thuộc về Nhà thầu (Seller), thấp nhất cho Bên mua (Buyer).
✅ Giải thích đáp án đúng: Hợp đồng trọn gói giá cố định (Fixed-Price / Lump-Sum Contract).
⚠️ Lưu ý bẫy thi: Cặp từ khóa đối lập luôn đi đôi: Fixed-Price = Rủi ro Seller cao nhất; Cost-Reimbursable = Rủi ro Buyer cao nhất.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Trong quy trình mua sắm và đấu thầu dự án CNTT, tài liệu mời thầu do Bên mua phát hành để yêu cầu các nhà cung cấp tiềm năng gửi đề xuất giải pháp kỹ thuật chi tiết kèm phương án triển khai và giá dự thầu có tên viết tắt là gì?',
    options: [
      'RFP (Request for Proposal - Hồ sơ yêu cầu đề xuất).',
      'RAM (Random Access Memory - Bộ nhớ truy cập ngẫu nhiên).',
      'ROI (Return on Investment - Tỷ suất hoàn vốn đầu tư).',
      'RBS (Risk Breakdown Structure - Cấu trúc phân rã rủi ro).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - RFP vs RFQ):
RFP (Request for Proposal - Yêu cầu gửi đề xuất / Hồ sơ mời thầu giải pháp) được dùng khi bài toán dự án CNTT cần nhà thầu đề xuất kiến trúc giải pháp kỹ thuật, phương pháp triển khai, năng lực đội ngũ và báo giá tổng thể.
✅ Giải thích đáp án đúng: RFP (Request for Proposal).
⚠️ Lưu ý bẫy thi: Nếu chỉ mua thiết bị phần cứng tiêu chuẩn đã biết rõ mã model và chỉ cần so giá rẻ nhất thì dùng RFQ (Request for Quotation - Yêu cầu báo giá).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Phân tích dùng để quyết định xem một sản phẩm hay dịch vụ cụ thể nên do đội ngũ dự án tự phát triển nội bộ hay nên mua/thuê ngoài từ nhà cung cấp bên thứ ba được gọi là gì?',
    options: [
      'Phân tích Tự làm hay Đi mua (Make-or-Buy Analysis).',
      'Phân tích Giá trị thu được (Earned Value Analysis).',
      'Phân tích Đường găng mạng (Critical Path Analysis).',
      'Phân tích Phương sai thời lượng (Duration Variance Analysis).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Make-or-Buy Analysis):
Make-or-Buy Analysis là kỹ thuật cốt lõi ở bước Lập kế hoạch mua sắm (Plan Procurement Management) để cân nhắc chi phí, năng lực nội bộ, tiến độ và bảo mật sở hữu trí tuệ trước khi quyết định tự xây dựng (Make) hay mua/thuê ngoài (Buy).
✅ Giải thích đáp án đúng: Phân tích Tự làm hay Đi mua (Make-or-Buy Analysis).
⚠️ Lưu ý bẫy thi: Make-or-Buy luôn được thực hiện TRƯỚC khi phát hành RFP/RFQ ra bên ngoài.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Hình thức giao tiếp nào dưới đây thuộc loại "Giao tiếp đồng bộ" (Synchronous Communication) đòi hỏi tất cả các bên tham gia phải hiện diện và trao đổi trực tiếp tại cùng một thời điểm?',
    options: [
      'Cuộc họp trực tiếp tại phòng họp hoặc cuộc gọi hội nghị truyền hình trực tuyến (Video Call).',
      'Cập nhật tài liệu hướng dẫn kiến trúc lên trang Wiki nội bộ để đồng nghiệp đọc vào tuần sau.',
      'Gửi thư điện tử báo cáo tổng hợp cuối ngày vào hộp thư của các bên liên quan ở khác múi giờ.',
      'Ghi nhận phiếu mô tả lỗi (Bug Ticket) trên hệ thống quản lý công việc để lập trình viên xử lý theo hàng đợi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Synchronous vs Asynchronous Communication):
Synchronous Communication (Giao tiếp đồng bộ) diễn ra theo thời gian thực (real-time), các bên cùng online/có mặt và phản hồi tức thì như họp trực tiếp, điện thoại, Zoom/Google Meet.
✅ Giải thích đáp án đúng: Họp trực tiếp hoặc Video Call trực tuyến.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại (Wiki, Email lệch múi giờ, Ticket hàng đợi) đều là ví dụ kinh điển của Giao tiếp bất đồng bộ (Asynchronous).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 985,
    questionText: 'Ví dụ nào dưới đây KHÔNG được coi là hình thức truyền thông chính thức bằng văn bản (Formal Written Communication) trong quản lý hợp đồng và thay đổi dự án?',
    options: [
      'Lời trò chuyện tán gẫu miệng không ghi biên bản bên hành lang quán cà phê giữa hai lập trình viên.',
      'Điều lệ dự án (Project Charter) có chữ ký phê duyệt chính thức của Nhà tài trợ.',
      'Hợp đồng mua sắm pháp lý và phụ lục điều chỉnh phạm vi đã ký đóng dấu với nhà thầu.',
      'Phiếu yêu cầu thay đổi (Formal Change Request) đã được Hội đồng kiểm soát thay đổi phê duyệt.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Đề thi thực tế QLDA - Formal vs Informal Communication):
Trong PMBOK, các vấn đề liên quan đến Hợp đồng pháp lý, Project Charter, Project Management Plan và Yêu cầu thay đổi phạm vi/ngân sách bắt buộc phải dùng Formal Written (văn bản chính thức). Trò chuyện hành lang/cà phê là Informal Verbal (truyền thông miệng phi chính thức).
✅ Giải thích đáp án đúng: Trò chuyện miệng bên hành lang quán cà phê không phải truyền thông chính thức.
⚠️ Lưu ý bẫy thi: Truyền thông phi chính thức giúp gắn kết quan hệ nhóm tốt, nhưng tuyệt đối không có giá trị pháp lý để thay đổi phạm vi hay hợp đồng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Kết quả đầu ra "Điều chỉnh quy trình" (Process Adjustments / Change Requests để cải tiến quy trình) bắt nguồn trực tiếp từ hoạt động đo lường và kiểm định trong quản lý chất lượng nhằm mục đích gì?',
    options: [
      'Khắc phục nguyên nhân gây sai lệch và phòng ngừa lỗi tái diễn ở các chu kỳ sản xuất tiếp theo.',
      'Hủy bỏ hoàn toàn dự án ngay khi phát hiện ra một lỗi chính tả nhỏ trên giao diện thử nghiệm.',
      'Tăng gấp đôi số lượng cuộc họp hành chính mỗi ngày mà không sửa đổi bất kỳ bước kỹ thuật nào.',
      'Xóa bỏ các giới hạn kiểm soát thống kê để mọi sản phẩm lỗi đều tự động được tính là đạt chuẩn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Đề thi IS208 - Process Adjustments in Quality Control/Manage Quality):
Khi hoạt động Kiểm soát chất lượng (Control Quality) phát hiện quy trình có xu hướng mất kiểm soát hoặc sinh lỗi lặp lại, kết quả đo lường sẽ dẫn tới hành động điều chỉnh/cải tiến quy trình (Process Adjustments / Corrective & Preventive Actions) để ngăn lỗi tái diễn.
✅ Giải thích đáp án đúng: Sửa lệch quy trình và ngăn ngừa lỗi tái diễn về sau.
⚠️ Lưu ý bẫy thi: Sửa bản thân sản phẩm đang hỏng gọi là Defect Repair (Rework); còn sửa lại cách làm để sản phẩm sau không hỏng nữa gọi là Process Adjustment / Preventive Action.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 975,
    questionText: 'Trong dự báo chi phí hoàn thành của phương pháp EVM, ký hiệu BAC dùng để chỉ đại lượng nào của dự án?',
    options: [
      'Budget at Completion (Tổng ngân sách kế hoạch được duyệt cho toàn bộ dự án khi hoàn thành).',
      'Bug after Coding (Tổng số lỗi phần mềm phát sinh sau giai đoạn viết mã nguồn).',
      'Bonus at Closing (Khoản tiền thưởng chia cho đội dự án trong buổi tiệc đóng dự án).',
      'Backup Archive Copy (Bản sao lưu dữ liệu lưu trữ dự phòng trên đám mây).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - BAC trong EVM):
BAC là viết tắt của Budget at Completion (Ngân sách khi hoàn thành), chính là tổng giá trị của Đường cơ sở chi phí (Cost Baseline) tại điểm kết thúc cuối cùng của đường cong chữ S (tổng PV của toàn bộ dự án).
✅ Giải thích đáp án đúng: Budget at Completion (Tổng ngân sách kế hoạch cho toàn dự án).
⚠️ Lưu ý bẫy thi: Phân biệt rõ BAC (Ngân sách gốc được duyệt ban đầu) với EAC (Estimate at Completion - Dự báo tổng chi phí thực tế lúc hoàn thành dựa trên hiệu suất hiện tại).`
  }
];
