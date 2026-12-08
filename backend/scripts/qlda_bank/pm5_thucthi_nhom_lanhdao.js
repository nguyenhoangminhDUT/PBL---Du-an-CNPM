// Chuyên đề PM5: Thực hiện dự án, Tổ chức, Lãnh đạo, Động lực & Xung đột - RACI, Tuckman, Hawthorne, Atkinson, DESC (Bám sát 100% Slide 4.Project_Excution.pdf & PMBOK)
module.exports = [
  // ==================== HARD (14 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Khi kiểm tra Ma trận phân công trách nhiệm RACI của một dự án ngân hàng số, PM phát hiện ở hàng công việc "Phê duyệt kiến trúc bảo mật hệ thống" có tới 3 người (Trưởng nhóm Backend, Trưởng nhóm Hạ tầng và Kiến trúc sư trưởng) cùng được điền chữ A (Accountable), trong khi hàng công việc "Viết tài liệu hướng dẫn vận hành" chỉ có chữ C và chữ I mà không có chữ R hay chữ A nào. Bản RACI này đã vi phạm hai nguyên tắc thiết kế cốt lõi nào?',
    options: [
      'Vi phạm quy tắc mỗi việc chỉ có duy nhất một chữ A và mỗi việc phải có ít nhất một chữ R.',
      'Vi phạm quy tắc mỗi hàng bắt buộc phải điền đủ tối thiểu ba chữ A và cấm xuất hiện chữ C cùng hàng với chữ I.',
      'Vi phạm quy tắc chỉ được phép giao chữ R cho Nhà tài trợ dự án và cấm giao chữ A cho Kiến trúc sư trưởng.',
      'Vi phạm quy tắc mỗi thành viên trong nhóm chỉ được phép xuất hiện duy nhất một lần trên toàn bộ bảng ma trận RACI.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Quy tắc vàng thiết kế Ma trận RACI):
4 chữ cái RACI: R = Responsible (người trực tiếp thực thi, có thể >= 1 người), A = Accountable (người chịu trách nhiệm giải trình tối hậu & có quyền phê duyệt Veto), C = Consulted (tham vấn 2 chiều), I = Informed (thông báo 1 chiều).
✅ Giải thích đáp án đúng: Quy tắc sống còn trên từng hàng (từng đầu việc) của RACI:
1. Bắt buộc có ĐÚNG DUY NHẤT 1 chữ A ("cha chung không ai khóc" — nếu có 3 chữ A thì khi sự cố xảy ra sẽ đùn đẩy trách nhiệm cho nhau);
2. Bắt buộc có ÍT NHẤT 1 chữ R (nếu thiếu R thì không có ai bắt tay vào làm việc đó).
⚠️ Lưu ý bẫy thi: Một hàng có thể có nhiều R, nhiều C, nhiều I (hoặc không có C/I), nhưng chữ A trên mỗi hàng LUÔN LUÔN phải bằng đúng 1!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1645,
    questionText: 'Theo Lý thuyết động cơ thành tích của John Atkinson (Ts = Ms × Ps × Is, với giá trị khích lệ thành công Is = 1 - Ps) được giảng dạy trong bài giảng Chương 4, một kỹ sư có thiên hướng khao khát thành tích cao (Ms > Maf) sẽ đạt mức động lực hành động mạnh mẽ nhất khi được giao nhiệm vụ có xác suất thành công dự kiến (Ps) ở mức nào?',
    options: [
      'Xác suất thành công khoảng 50% (Ps = 0,5), vì tích số Ps × (1 - Ps) đạt cực đại 0,25 tại nhiệm vụ vừa sức nhưng đủ thách thức.',
      'Xác suất thành công bằng 100% (Ps = 1,0), vì công việc dễ chắc chắn thắng tuyệt đối luôn tạo cảm giác tự hào cao nhất.',
      'Xác suất thành công xấp xỉ 0% (Ps = 0,01), vì nhiệm vụ bất khả thi luôn duy trì sự hứng khởi lâu dài cho mọi nhân viên.',
      'Xác suất thành công ở hai cực 5% hoặc 95%, vì con người luôn né tránh các mục tiêu có độ khó trung bình 50%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Lý thuyết động cơ thành tích của John Atkinson):
Trong mô hình Atkinson trên slide:
- Ts = Ms × Ps × Is, trong đó Is = 1 - Ps (việc càng khó thì niềm tự hào khi chinh phục càng cao).
- Xét hàm bậc hai Ps × (1 - Ps):
  + Nếu việc quá dễ (Ps = 1,0) => Is = 0 => Ts = 0 (làm xong thấy nhàm chán, chẳng có gì đáng tự hào).
  + Nếu việc quá khó bất khả thi (Ps → 0) => Ts → 0 (thấy tuyệt vọng không có cơ hội thắng).
  + Đạt CỰC ĐẠI toán học tại đúng Ps = 0,5 (50%): 0,5 × 0,5 = 0,25!
✅ Giải thích đáp án đúng: Động cơ thành tích đạt đỉnh ở mức độ khó trung bình – thách thức vừa tầm với xác suất thành công Ps = 50% (0,5).
⚠️ Lưu ý bẫy thi: Con số 50% (0,5 × 0,5 = 0,25) của lý thuyết Atkinson trong Slide 4 là câu hỏi phân loại cực hay mà người không đọc kỹ slide rất dễ chọn nhầm sang 90%–100%!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Một lập trình viên trong nhóm liên tục đẩy mã nguồn lên nhánh chính lúc cuối ngày mà không chạy bộ kiểm thử đơn vị, khiến bản dựng tự động bị lỗi 3 lần trong tuần và làm cả đội phải chờ đợi. Áp dụng đúng 4 bước của phương pháp giao tiếp quyết đoán DESC (Describe – Explain – Specify – Choose) trong bài giảng Chương 4, lời trao đổi nào của PM là chuẩn mực nhất?',
    options: [
      'Tuần này bạn có 3 lần đẩy mã chưa qua Unit Test làm gãy bản dựng, khiến 5 người mất 2 giờ chờ; từ nay hãy chạy xanh Unit Test trước khi tạo PR để nhóm tích hợp đúng hạn, nếu không tôi phải khóa quyền đẩy trực tiếp.',
      'Bạn là lập trình viên thiếu trách nhiệm và cẩu thả nhất mà tôi từng gặp trong sự nghiệp quản lý dự án của mình, nếu ngày mai còn tái phạm dù chỉ một dòng cảnh báo nhỏ thì tôi sẽ lập tức đề xuất phòng nhân sự chấm dứt hợp đồng lao động với bạn ngay trong tuần này.',
      'Thôi không sao đâu, chắc dạo này bạn bận nhiều việc cá nhân nên hơi mệt, để tối nay tôi tự thức khuya ngồi viết và chạy lại toàn bộ các bài kiểm thử đơn vị thay cho phần mã nguồn của bạn để mọi người trong nhóm không ai phàn nàn gì nhé.',
      'Tôi đã âm thầm thu hồi toàn bộ quyền truy cập kho mã nguồn của bạn từ sáng nay mà không cần trao đổi trước, đồng thời gửi thư phê bình công khai tên bạn tới toàn bộ Ban giám đốc và khách hàng để làm gương cho các thành viên khác.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Giao tiếp quyết đoán Assertive Communication & Quy trình 4 bước DESC):
Phương pháp DESC giúp PM xử lý hành vi sai lệch một cách Quyết đoán (Assertive — thẳng thắn, tôn trọng, không công kích cá nhân như Aggressive và không nhu nhược ôm việc như Passive):
1. D - Describe (Mô tả khách quan hành vi cụ thể dựa trên dữ kiện: 3 lần đẩy code chưa chạy Unit Test làm gãy build);
2. E - Explain (Giải thích tác động thực tế và cảm nhận: 5 người mất 2 giờ chờ, ảnh hưởng tiến độ);
3. S - Specify (Chỉ rõ hành vi thay đổi mong muốn cụ thể: chạy xanh Unit Test cục bộ trước khi mở PR);
4. C - Choose (Nêu rõ hệ quả tích cực nếu hợp tác và hệ quả chế tài quản trị nếu không tuân thủ).
✅ Giải thích đáp án đúng: Tuân thủ đầy đủ, mạch lạc và đúng tinh thần Quyết đoán của cả 4 bước D – E – S – C.
⚠️ Lưu ý bẫy thi: Phương án công kích nhân cách là Hung hăng (Aggressive); phương án tự ôm làm thay không dám góp ý là Thụ động/Ba phải (Passive).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1615,
    questionText: 'Một lập trình viên giỏi nhất nhóm vốn rất đam mê tự nghiên cứu tối ưu thuật toán (nội động lực cao). Sau khi công ty áp dụng chế độ gắn camera chấm điểm từng thao tác chuột mỗi 5 phút kèm thưởng/phạt tiền lặt vặt theo số dòng code gõ hàng giờ, kỹ sư này bỗng mất hẳn hứng thú sáng tạo và chỉ gõ code đối phó cho đủ chỉ tiêu. Học thuyết tạo động lực nào trong bài giảng Chương 4 giải thích trực tiếp hiện tượng này?',
    options: [
      'Lý thuyết Định lượng nhận thức: kiểm soát ngoại tại quá mức làm mất cảm nhận Tự chủ và Năng lực nên triệt tiêu Nội động lực.',
      'Thuyết X của McGregor: khẳng định bản chất mọi kỹ sư phần mềm sinh ra đều ghét làm việc nên càng giám sát vi mô mỗi 5 phút thì sự sáng tạo càng tăng cao.',
      'Tháp nhu cầu Maslow bậc 1: khẳng định khi nhu cầu sinh lý ăn mặc đã được đáp ứng thì con người không còn bất kỳ nhu cầu tự thể hiện bản thân nào nữa.',
      'Thực nghiệm nhà máy Hawthorne: khẳng định việc tăng cường độ ánh sáng đèn văn phòng luôn làm giảm năng suất lao động của công nhân xuống bằng không.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Lý thuyết Định lượng / Đánh giá nhận thức - Cognitive Evaluation Theory):
Slide Chương 4 chỉ rõ: Nội động lực (Intrinsic motivation) được nuôi dưỡng bởi hai trụ cột tâm lý cốt lõi là cảm nhận về **Năng lực (Competence)** và **Sự tự chủ (Autonomy)**. Khi tổ chức áp đặt ngoại động lực mang tính kiểm soát cưỡng bức, giám sát vi mô (micro-manage) làm nhân viên thấy mình mất quyền tự chủ và bị biến thành cỗ máy bị điều khiển, phần thưởng/phạt ngoại tại đó sẽ bào mòn và phá hủy Nội động lực sẵn có!
✅ Giải thích đáp án đúng: Cognitive Evaluation Theory — mất cảm nhận Tự chủ (Autonomy) & Năng lực (Competence) làm suy giảm Nội động lực.
⚠️ Lưu ý bẫy thi: Đây cũng là cơ sở tâm lý học đằng sau nguyên tắc lãnh đạo IT nổi tiếng trên Slide 4: "Don't micro-manage!" (Đừng quản lý vi mô cầm tay chỉ việc với kỹ sư tri thức).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Khi cần chọn một đồng nghiệp vào cặp lập trình đôi (Pair Programming) cho một mô-đun thuật toán cực khó quyết định thành bại của dự án, Kỹ sư A (người không mấy thân thiết ngoài đời nhưng là chuyên gia thuật toán xuất sắc nhất công ty) và Kỹ sư B (người bạn thân hay đi ăn trưa cùng nhưng kỹ năng lập trình mảng này còn yếu). Theo lý thuyết Động cơ xã hội trong bài giảng Chương 4, một thành viên có "Động cơ thành tích" (Need for Achievement) cao và một thành viên có "Động cơ tương tác/liên kết" (Need for Affiliation) cao sẽ lần lượt chọn ai?',
    options: [
      'Người có Động cơ thành tích cao chọn Kỹ sư A theo năng lực chuyên môn; người có Động cơ tương tác cao chọn Kỹ sư B theo tình thân.',
      'Người có Động cơ thành tích cao chọn Kỹ sư B để dễ tâm sự; người có Động cơ tương tác cao chọn Kỹ sư A để tranh luận gay gắt.',
      'Cả hai người đều chắc chắn chọn Kỹ sư B vì trong mọi dự án công nghệ thông tin thì tình bạn cá nhân luôn quan trọng hơn năng lực kỹ thuật.',
      'Cả hai người đều từ chối làm việc nhóm vì lý thuyết động cơ xã hội khẳng định con người không bao giờ hợp tác với đồng nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Động cơ xã hội: Động cơ thành tích vs Động cơ tương tác):
Thực nghiệm tâm lý học tổ chức được nêu trực tiếp trong bài giảng Chương 4 chỉ ra hành vi lựa chọn cộng sự đối lập rất rõ:
- Người có Động cơ thành tích (Achievement motivation) nổi trội: khi làm việc khó, họ đặt kết quả hoàn thành mục tiêu lên hàng đầu nên sẽ chọn cộng sự có **năng lực chuyên môn giỏi nhất** (Kỹ sư A), dù không phải bạn thân.
- Người có Động cơ tương tác / liên kết xã hội (Affiliation motivation) nổi trội: đặt sự gắn bó tình cảm, tránh va chạm và không khí thân mật lên đầu nên có xu hướng chọn **bạn bè thân quen** (Kỹ sư B).
✅ Giải thích đáp án đúng: Động cơ thành tích -> chọn theo năng lực (A); Động cơ tương tác -> chọn theo quan hệ thân thiết (B).
⚠️ Lưu ý bẫy thi: Hiểu rõ sự khác biệt này giúp PM ghép nhóm dự án khách quan, tránh các nhóm "toàn bạn thân vui vẻ nhưng thiếu năng lực kỹ thuật lõi".`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1585,
    questionText: 'Trong một buổi họp bàn giải pháp kiến trúc khẩn cấp cho sự cố nghẽn cơ sở dữ liệu, vừa mới nêu phương án đầu tiên được 2 phút thì toàn bộ 8 thành viên trong phòng lập tức gật đầu đồng ý 100% không một lời phản biện, hoặc khi có hai ý kiến khác nhau thì trưởng nhóm đề xuất "tung đồng xu / lấy biểu quyết đa số cho nhanh". Theo nguyên tắc đạt đồng thuận nhóm của Jay Hall trong bài giảng Chương 4, người Quản lý dự án nên đánh giá và xử lý thế nào?',
    options: [
      'Cảnh giác đào sâu các góc nhìn phản biện và không dùng biểu quyết đa số hay tung đồng xu để áp đặt ý kiến thiểu số.',
      'Ăn mừng ngay lập tức và chốt biên bản họp trong 30 giây vì sự im lặng không phản biện luôn chứng minh phương án đầu tiên đã hoàn hảo tuyệt đối.',
      'Áp dụng ngay hình thức bỏ phiếu kín lấy quá bán 5/8 phiếu để tiết kiệm thời gian và cấm 3 người thiểu số phát biểu lý do kỹ thuật.',
      'Lấy trung bình cộng số lượng máy chủ mà hai phe đề xuất mà không cần phân tích tải thực tế của hệ thống cơ sở dữ liệu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Nguyên tắc đồng thuận nhóm của Jay Hall):
Slide Chương 4 trích dẫn quy tắc điều hành thảo luận nhóm nổi tiếng của Jay Hall chống lại hiện tượng Tư duy bầy đàn (Groupthink):
1. "Nếu một thỏa thuận đạt được quá dễ dàng, hãy nghi ngờ nó!" — đồng ý chóng vánh thường do cả nể hoặc lười suy nghĩ phản biện.
2. Không lạm dụng các thủ thuật cắt ngang tranh luận như: biểu quyết đa số áp đảo thiểu số, lấy trung bình cộng cơ học, hay tung đồng xu may rủi (vì trong kỹ thuật CNTT, đôi khi 1 kỹ sư thiểu số mới là người phát hiện ra lỗ hổng chí mạng!).
3. Coi sự khác biệt ý kiến là nguồn lực sáng tạo giúp tìm ra giải pháp toàn diện hơn.
✅ Giải thích đáp án đúng: Khuyến khích phản biện thực chất theo nguyên tắc Jay Hall, tránh Groupthink và các thủ thuật biểu quyết/tung đồng xu hình thức.
⚠️ Lưu ý bẫy thi: Câu trích dẫn "Nếu một thỏa thuận đạt được quá dễ, hãy nghi ngờ" trên Slide 4 gắn liền với tên học giả Jay Hall.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Theo Học thuyết Giá trị – Kỳ vọng của Victor Vroom (Động lực = Cơ hội/Kỳ vọng thành công × Sự hấp dẫn/Giá trị của mục tiêu phần thưởng) trong bài giảng Chương 4, trường hợp nào dưới đây sẽ làm động lực phấn đấu của đội dự án sụt giảm về XẤP XỈ BẰNG 0?',
    options: [
      'Công ty treo thưởng lớn 500 triệu nhưng ép hoàn thành cả hệ thống ERP 20 phân hệ trong 3 ngày nên khả năng đạt được bằng 0.',
      'Công ty giao mục tiêu cải thiện 20% tốc độ truy vấn hoàn toàn khả thi nếu nỗ lực và cam kết thưởng nóng một tháng lương đúng sở thích của cả nhóm.',
      'Người quản lý dự án vừa cung cấp khóa đào tạo công cụ mới giúp tăng niềm tin thành công vừa gắn kết quả dự án với lộ trình thăng bậc lương rõ ràng.',
      'Nhiệm vụ có xác suất hoàn thành cao nhờ kế hoạch WBS khả thi và phần thưởng vinh danh đi kèm kỳ nghỉ phép có lương được toàn đội mong đợi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Học thuyết Kỳ vọng của Victor Vroom):
Mô hình Vroom biểu diễn động lực bằng PHÉP NHÂN (chứ không phải phép cộng!):
Động lực = Expectancy (Kỳ vọng / Niềm tin nỗ lực sẽ đạt mục tiêu: 0..1) × Instrumentality × Valence (Sự hấp dẫn của phần thưởng).
✅ Giải thích đáp án đúng: Vì là phép nhân, chỉ cần MỘT trong hai thừa số bằng 0 (hoặc mục tiêu bất khả thi khiến Kỳ vọng thành công = 0; hoặc phần thưởng vô giá trị không ai cần khiến Sự hấp dẫn = 0) thì tích số Động lực lập tức tụt về 0 (0 × 500 triệu = 0)!
⚠️ Lưu ý bẫy thi: Treo thưởng thật to cho một deadline phi thực tế không tạo ra động lực mà chỉ gây tâm lý buông xuôi hoặc bức xúc vì cảm thấy bị đánh đố.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: 'Khảo sát mối quan hệ giữa "Mức độ gắn kết nhóm" (Group Cohesiveness) và "Sự đồng thuận với mục tiêu tổ chức" (Goal Alignment) trong động lực học nhóm ở Chương 4, tổ hợp nào dưới đây dẫn đến NĂNG SUẤT THẤP NHẤT và nguy hiểm nhất cho dự án?',
    options: [
      'Độ gắn kết nội bộ nhóm RẤT CAO nhưng chuẩn mực ngầm của nhóm lại ĐI NGƯỢC mục tiêu chung của dự án.',
      'Độ gắn kết nội bộ nhóm RẤT CAO và chuẩn mực của nhóm ĐỒNG THUẬN chặt chẽ với mục tiêu chất lượng, tiến độ của dự án.',
      'Độ gắn kết nội bộ nhóm ở mức TRUNG BÌNH và các thành viên đều ủng hộ hoàn thành đúng các cột mốc kế hoạch của dự án.',
      'Độ gắn kết nội bộ nhóm còn THẤP ở tuần đầu mới thành lập nhưng toàn bộ thành viên đều hướng tới mục tiêu thành công chung.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Group Cohesiveness & Norms vs Productivity):
Nhiều người lầm tưởng "nhóm càng đoàn kết gắn bó thì năng suất luôn càng cao", nhưng nghiên cứu hành vi tổ chức trong Chương 4 chỉ ra ma trận 2 chiều rất sâu sắc:
- Gắn kết CAO + Chuẩn mực nhóm ủng hộ mục tiêu dự án => Năng suất CAO NHẤT.
- Gắn kết CAO + Chuẩn mực ngầm (Norms) chống đối/ngược mục tiêu dự án => Năng suất THẤP NHẤT (vì cả nhóm đoàn kết đồng lòng ghìm năng suất, tẩy chay ai làm chăm chỉ vượt chuẩn ngầm!).
✅ Giải thích đáp án đúng: Gắn kết cao nhưng lệch chuẩn mục tiêu tổ chức gây thiệt hại năng suất nặng nề nhất.
⚠️ Lưu ý bẫy thi: PM không chỉ xây dựng sự gắn kết (team building) mà bắt buộc phải định hướng chuẩn mực nhóm (Norms) đồng hành với mục tiêu dự án.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Một doanh nghiệp phần mềm tổ chức theo mô hình Ma trận (Matrix Organization), trong đó lập trình viên Minh vừa chịu sự phân công tiến độ hàng ngày của Quản lý dự án Hoàng, vừa chịu sự đánh giá chuyên môn và xét tăng lương cuối năm từ Trưởng phòng Kỹ thuật Vũ. Minh liên tục rơi vào cảnh bối rối vì hai người giao hai ưu tiên trái ngược nhau trong cùng một tuần. Nhược điểm kinh điển nào của mô hình Ma trận đang bộc lộ và giải pháp quản trị nào phù hợp nhất?',
    options: [
      'Hội chứng "hai sếp" của mô hình Ma trận; PM cần thống nhất rõ RACI và lịch phân bổ nguồn lực bằng văn bản với Functional Manager.',
      'Nhược điểm cô lập chuyên môn của mô hình Dự án thuần túy (Pure-Project); PM cần giải tán ngay toàn bộ các phòng ban chuyên môn của công ty.',
      'Nhược điểm thiếu đầu mối dự án của mô hình Chức năng (Functional); Minh cần tự ý bỏ làm cả hai việc để giữ sự công bằng.',
      'Hội chứng "xong 90%" của giai đoạn đóng dự án; PM cần cắt giảm một nửa tiền lương của Minh cho đến khi hai sếp tự làm lành.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 3 mô hình cơ cấu tổ chức: Functional, Pure-Project, Matrix):
Mô hình Ma trận (Matrix) phổ biến nhất trong các công ty CNTT vì tận dụng linh hoạt chuyên gia liên dự án, nhưng mang nhược điểm chí mạng được tô đậm trên slide là **tình trạng "hai sếp" (dual reporting / two-boss syndrome)** làm nhân viên chịu áp lực xung đột ưu tiên.
✅ Giải thích đáp án đúng: Nhận diện đúng hội chứng "hai sếp" của mô hình Matrix và giải quyết bằng đàm phán thống nhất cam kết phân bổ nguồn lực + RACI giữa PM và Functional Manager.
⚠️ Lưu ý bẫy thi: Trong Weak Matrix quyền lực nghiêng về Functional Manager; Balanced Matrix chia đều; Strong Matrix quyền lực nghiêng mạnh về PM.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1525,
    questionText: 'Tại sao bài giảng Chương 4 nhấn mạnh nguyên tắc tổ chức "Đội ngũ Kiểm thử / Đảm bảo chất lượng (QA/QC) cần có tính độc lập về mặt báo cáo và đánh giá so với đội ngũ Lập trình phát triển (Development)"?',
    options: [
      'Để tránh xung đột lợi ích và áp lực giấu lỗi sát hạn giao, giữ cho báo cáo chất lượng khách quan trung thực.',
      'Để cấm tuyệt đối lập trình viên và kiểm thử viên không bao giờ được nói chuyện hay trao đổi tài liệu yêu cầu với nhau trong suốt dự án.',
      'Để đội lập trình viên hoàn toàn không phải chịu bất kỳ trách nhiệm nào về việc viết mã sạch hay chạy kiểm thử đơn vị.',
      'Để tăng gấp ba lần số lượng kênh giao tiếp không chính thức và kéo dài thời gian sửa mỗi lỗi phần mềm lên tối thiểu một tháng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Tính độc lập giữa Development và QA):
Khi người viết code tự kiểm tra sản phẩm của chính mình (hoặc khi nhóm Test bị đặt hoàn toàn dưới quyền ép tiến độ của Tech Lead nhóm Dev), thiên kiến xác nhận (confirmation bias) và áp lực kịp deadline rất dễ dẫn tới việc nương tay bỏ qua lỗi nghiêm trọng.
✅ Giải thích đáp án đúng: Sự độc lập tổ chức giữa Dev và QA đảm bảo góc nhìn phản biện khách quan, trung thực về mức độ sẵn sàng chất lượng sản phẩm.
⚠️ Lưu ý bẫy thi: "Độc lập về đánh giá và tuyến báo cáo chất lượng" KHÔNG có nghĩa là thù địch hay cắt đứt giao tiếp phối hợp nghiệp vụ hàng ngày.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1510,
    questionText: 'Một kỹ sư phần mềm bị giao làm song song 3 dự án khác nhau trong cùng một ngày, cứ mỗi 20 phút lại phải đóng môi trường lập trình dự án này để mở tài liệu trả lời tin nhắn và gỡ lỗi cho dự án kia. Theo phân tích về "Chuyển ngữ cảnh công việc" (Switch-tasking / Multitasking) trong bài giảng Chương 4, hệ quả thực tế nào xảy ra đối với năng suất tổng thể?',
    options: [
      'Năng suất thực sụt giảm nặng do mất 20%–40% thời gian nạp lại ngữ cảnh tư duy và tỷ lệ lỗi tăng cao.',
      'Tổng sản lượng đầu ra tăng gấp đúng ba lần nhờ não bộ con người xử lý song song đa luồng giống hệt các nhân vi xử lý máy chủ.',
      'Thời gian hoàn thành của cả ba dự án đều được rút ngắn một nửa mà không phát sinh bất kỳ mệt mỏi hay căng thẳng nhận thức nào.',
      'Chi phí chuyển ngữ cảnh chỉ tồn tại ở công nhân vận hành máy cơ khí chứ hoàn toàn bằng không đối với lao động trí óc lập trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Tác hại của Switch-tasking trong dự án CNTT):
Lập trình và thiết kế hệ thống đòi hỏi nạp một mô hình logic phức tạp vào trí nhớ làm việc (Working Memory). Slide Chương 4 chỉ rõ: Switch-tasking (nhảy qua nhảy lại liên tục giữa nhiều task chưa xong) tiêu tốn "Context-switching cost" rất lớn mỗi lần quay lại, làm cả 3 việc đều hoàn thành TRỄ HƠN và nhiều bug hơn hẳn so với làm tuần tự tập trung (Timeboxing / Focus).
✅ Giải thích đáp án đúng: Hao hụt nặng thời gian chuyển ngữ cảnh (20%–40%+), tăng lỗi và kéo dài thời gian hoàn tất của tất cả các đầu việc.
⚠️ Lưu ý bẫy thi: Con người không thực sự "multitask" đồng thời hai tác vụ tư duy phức tạp mà thực chất là "switch-tasking" tuần tự cực nhanh kèm hao phí lớn.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1495,
    questionText: 'Hai kiến trúc sư trưởng của dự án xảy ra tranh luận gay gắt về việc chọn cơ sở dữ liệu quan hệ PostgreSQL hay NoSQL MongoDB cho phân hệ nhật ký giao dịch thời gian thực; cuộc tranh luận vẫn còn đủ thời gian phân tích và quyết định này ảnh hưởng sống còn đến hiệu năng hệ thống 5 năm tới. Theo Ma trận 5 phong cách giải quyết xung đột trong bài giảng Chương 4, PM nên sử dụng phong cách nào để đạt kết quả tối ưu nhất?',
    options: [
      'Hợp tác / Giải quyết vấn đề (Collaborating): cùng đối chiếu tiêu chí kỹ thuật và chạy benchmark thực tế để tìm giải pháp Thắng – Thắng.',
      'Né tránh (Avoiding — Cứng rắn thấp & Hợp tác thấp): tảng lờ cuộc tranh luận và hoãn việc chọn cơ sở dữ liệu cho đến tuần cuối trước ngày bàn giao.',
      'Cạnh tranh / Áp đặt (Competing / Forcing — Cứng rắn cao & Hợp tác thấp): ép buộc chọn theo ý thích cá nhân của PM mà không nghe bất kỳ số liệu kỹ thuật nào.',
      'Nhường nhịn / Phục tùng (Accommodating / Smoothing — Cứng rắn thấp & Hợp tác cao): chọn đại phương án của người lớn tuổi hơn chỉ để giữ hòa khí bề mặt.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Ma trận 5 kỹ thuật xử lý xung đột Thomas-Kilmann):
2 trục của ma trận: Tính quyết đoán/cứng rắn bảo vệ mục tiêu (Assertiveness) & Tính hợp tác quan tâm bên kia (Cooperativeness).
- Khi vấn đề mang tính chiến lược sống còn (kiến trúc lõi 5 năm) và còn thời gian phân tích -> phong cách tối ưu số 1 của PM luôn là **Hợp tác / Kết hợp / Giải quyết vấn đề (Collaborating / Confronting / Problem-solving: Cao – Cao -> Win-Win)**, có thể dẫn tới kiến trúc Polyglot kết hợp cả hai đúng chỗ dựa trên dữ liệu benchmark khách quan.
✅ Giải thích đáp án đúng: Hợp tác / Giải quyết vấn đề (Collaborating / Problem-solving).
⚠️ Lưu ý bẫy thi: Competing/Forcing chỉ dùng trong tình huống khẩn cấp cháy nhà/an toàn bảo mật cấp bách không có thời gian họp bàn; Avoiding chỉ dùng cho chuyện vặt vãnh hoặc khi cần tạm hạ nhiệt cảm xúc nóng giận.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1480,
    questionText: 'Một dự án lớn bất ngờ gặp sự cố nghiêm trọng: nhà cung cấp dịch vụ thanh toán trung gian thông báo ngừng hỗ trợ API cũ sớm hơn dự kiến 2 tháng khiến nhóm phải thiết kế lại mô-đun thanh toán. Theo nguyên tắc "Phân phối thông tin trong giai đoạn thực thi" ở cuối bài giảng Chương 4, người Quản lý dự án cần truyền đạt thông tin bất lợi này như thế nào?',
    options: [
      'Chia sẻ trung thực, kịp thời cả tin tốt lẫn tin xấu qua kênh chính thống kèm định hướng phân tích phương án ứng phó.',
      'Giấu nhẹm tin xấu không cho các thành viên trong nhóm biết để giữ tinh thần lạc quan giả tạo cho đến ngày API cũ bị ngắt kết nối thật.',
      'Chỉ rỉ tai riêng cho một vài thành viên thân thiết bên bàn trà để thông tin tự lan truyền dưới dạng tin đồn hành lang không kiểm soát.',
      'Đổ toàn bộ lỗi lên đầu đội ngũ kiểm thử nội bộ trong email gửi Nhà tài trợ để che giấu nguyên nhân từ phía đối tác tích hợp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phân phối thông tin trong thực thi dự án):
Slide cuối Chương 4 nhấn mạnh đạo đức và nguyên tắc truyền thông của PM: phải thông báo minh bạch cả thành tích (tin tốt) lẫn khó khăn/nguy cơ (tin xấu) qua kênh chính thức cho toàn đội ngũ liên quan. Nếu PM giấu tin xấu, tin đồn hành lang (informal grapevine) sẽ bóp méo sự thật gây hoang mang gấp bội và làm nhóm mất thời gian quý báu để xoay xở kỹ thuật.
✅ Giải thích đáp án đúng: Truyền thông minh bạch, kịp thời cả tin tốt lẫn tin xấu qua kênh chính thống kèm hướng xử lý.
⚠️ Lưu ý bẫy thi: Câu châm ngôn kinh điển của QLDA: "Bad news does not get better with age" (Tin xấu càng giấu lâu càng thối rữa thành thảm họa).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1470,
    questionText: 'Khi chia quỹ thưởng hiệu suất cuối giai đoạn thực thi cho một đội dự án phần mềm nơi có 2 kỹ sư chủ chốt gánh vác 70% khối lượng việc khó nhất và làm thêm nhiều đêm, trong khi 1 thành viên khác liên tục trễ việc và làm cầm chừng. So sánh hai nguyên tắc phân phối "Cào bằng" (Equality - chia đều mỗi người như nhau) và "Công bằng theo đóng góp" (Equity) trong bài giảng Chương 4, hệ quả nào xảy ra nếu PM chọn chia Cào bằng tuyệt đối?',
    options: [
      'Gây cảm giác bất công làm triệt tiêu động lực cống hiến của nhân sự xuất sắc và dung túng hành vi ỷ lại ăn theo.',
      'Giúp hai kỹ sư chủ chốt tăng gấp đôi động lực sáng tạo ở giai đoạn tiếp theo vì họ không quan tâm đến sự ghi nhận công bằng.',
      'Khiến thành viên làm việc cầm chừng tự động biến thành chuyên gia xuất sắc nhất nhóm ngay trong ngày hôm sau.',
      'Đảm bảo tuân thủ tuyệt đối Học thuyết Kỳ vọng của Victor Vroom về mối liên hệ chặt chẽ giữa nỗ lực cá nhân và phần thưởng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Xử lý mâu thuẫn phân phối nội bộ nhóm: Cào bằng vs Theo đóng góp):
Theo Thuyết Công bằng (Adams' Equity Theory) và nội dung quản lý mâu thuẫn nội bộ trên Slide 4: nhân viên luôn so sánh tỷ số (Phần thưởng nhận được / Công sức đóng góp) của mình với đồng nghiệp. Chia thưởng "Cào bằng" để né tránh va chạm tạm thời chính là sự bất công lớn nhất đối với người giỏi, dẫn tới chảy máu chất xám và nuôi dưỡng tâm lý ỷ lại (social loafing / free-riding).
✅ Giải thích đáp án đúng: Chia cào bằng làm nản lòng nhân sự chủ chốt và dung túng hành vi ỷ lại.
⚠️ Lưu ý bẫy thi: Sự công bằng (Equity — thưởng xứng đáng theo mức đóng góp minh bạch) hoàn toàn khác với Cào bằng (Equality — chia bình quân chủ nghĩa bất kể làm nhiều hay làm ít).`
  },

  // ==================== MEDIUM (22 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Tại sao bài giảng Chương 4 nhấn mạnh rằng "Chi phí thực hiện một thay đổi yêu cầu hoặc sửa một lỗi thiết kế tăng vọt theo cấp số nhân" khi dự án bước sâu vào giai đoạn Thực thi (Executing) và gần Kết thúc?',
    options: [
      'Vì mã nguồn và cơ sở dữ liệu đã tích hợp liên hoàn nên thay đổi đòi hỏi sửa lại diện rộng và kiểm thử hồi quy.',
      'Vì ở giai đoạn Khởi tạo và Lập kế hoạch, tiền lương theo giờ của người quản lý dự án luôn bằng 0 đồng.',
      'Vì nhà cung cấp điện toán đám mây luôn tự động tăng giá thuê máy chủ gấp mười lần vào tháng cuối cùng của mọi hợp đồng.',
      'Vì ở giai đoạn Thực thi, đội dự án không còn sử dụng hệ thống quản lý phiên bản mã nguồn hay sổ đăng ký rủi ro nữa.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Quy luật chi phí thay đổi tăng dần theo vòng đời dự án):
Ở pha Khởi tạo/Lập kế hoạch, thay đổi chỉ là sửa vài dòng chữ trên tài liệu SRS/Prototype (chi phí rất thấp, tính linh hoạt cao nhất). Sang pha Thực thi và Đóng dự án, các thành phần phần cứng – mã nguồn – CSDL – kiểm thử đã đan cài chặt chẽ, nên thay đổi gây hiệu ứng domino phải thiết kế lại, code lại và test lại toàn bộ.
✅ Giải thích đáp án đúng: Chi phí đập đi làm lại (rework) trên các sản phẩm đã xây dựng và tích hợp làm chi phí thay đổi tăng theo cấp số nhân.
⚠️ Lưu ý bẫy thi: Đồ thị kinh điển vòng đời dự án có 2 đường cắt chéo nhau: Mức độ rủi ro & Khả năng ảnh hưởng giảm dần, còn Chi phí thay đổi/sửa lỗi tăng vọt về cuối dự án.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Sự khác biệt cốt lõi giữa "Quản lý" (Managing) và "Lãnh đạo" (Leading) đối với một Project Manager được bài giảng Chương 4 phân biệt như thế nào?',
    options: [
      'Quản lý tập trung lập kế hoạch, giám sát và giữ trật tự; còn Lãnh đạo xác lập tầm nhìn, truyền cảm hứng và tạo sự nể trọng.',
      'Quản lý chỉ dành cho các giám đốc cấp cao không bao giờ gặp nhân viên; còn Lãnh đạo chỉ là việc đứng kiểm đếm giờ chấm công vân tay mỗi sáng.',
      'Quản lý hoàn toàn dựa trên cảm xúc ngẫu hứng không cần lịch trình; còn Lãnh đạo hoàn toàn dựa trên các hình phạt trừ lương hành chính cứng nhắc.',
      'Một người Quản lý dự án CNTT chỉ được phép chọn làm Quản lý hoặc làm Lãnh đạo chứ tuyệt đối không được kết hợp cả hai vai trò này.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phân biệt Managing vs Leading):
Slide Chương 4 đối chiếu rõ hai vế bổ sung cho nhau của một PM xuất sắc:
- Managing (Quản lý — làm đúng cách / Doing things right): gắn với hệ thống, kế hoạch, ngân sách, theo dõi tiến độ, kiểm soát độ lệch để tạo sự ổn định.
- Leading (Lãnh đạo — làm điều đúng / Doing the right things): gắn với con người, định hướng tầm nhìn, khích lệ tinh thần, xây dựng lòng tin và sự nể phục để dẫn dắt đội ngũ vượt qua thay đổi.
✅ Giải thích đáp án đúng: Managing = lập kế hoạch, giám sát, kiểm soát trật tự; Leading = tầm nhìn, truyền cảm hứng, tạo sự nể trọng đồng hành.
⚠️ Lưu ý bẫy thi: Một PM giỏi bắt buộc phải kết hợp nhuần nhuyễn cả hai: vừa là Manager sắc bén về kế hoạch, vừa là Leader truyền lửa cho đội ngũ!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Kết luận đột phá nhất rút ra từ "Thực nghiệm nhà máy Hawthorne" (Elton Mayo, 1927–1932) được giới thiệu trong phần Động lực làm việc của bài giảng Chương 4 là gì?',
    options: [
      'Năng suất tăng chủ yếu nhờ người lao động cảm nhận được sự quan tâm, tôn trọng, lắng nghe và sự gắn kết xã hội trong nhóm.',
      'Năng suất lao động chỉ phụ thuộc duy nhất vào cường độ ánh sáng bóng đèn huỳnh quang trong xưởng và giảm ngay lập tức khi giảm ánh sáng nhẹ.',
      'Con người hoàn toàn chỉ làm việc vì tiền thưởng theo sản phẩm và không chịu bất kỳ ảnh hưởng nào từ thái độ của cấp quản lý hay đồng nghiệp.',
      'Mọi hình thức giao tiếp xã hội giữa các thành viên trong giờ giải lao đều làm sụt giảm một nửa sản lượng đầu ra của doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Thực nghiệm nhà máy Hawthorne 1927–1932):
Tại nhà máy Hawthorne (Western Electric), nhóm nghiên cứu của Elton Mayo ban đầu thử tăng rồi giảm độ sáng đèn xưởng, nhưng bất ngờ thay ở cả hai chiều năng suất công nhân đều tăng! Giải mã nguyên nhân: chính sự quan tâm chú ý của người quản lý/nhà nghiên cứu, cảm giác mình có giá trị được lắng nghe và bầu không khí tâm lý xã hội tích cực trong nhóm mới là động lực thúc đẩy hiệu suất (**Hiệu ứng Hawthorne**).
✅ Giải thích đáp án đúng: Sự quan tâm, tôn trọng con người và yếu tố tâm lý – xã hội của nhóm đóng vai trò quyết định đối với năng suất.
⚠️ Lưu ý bẫy thi: Thực nghiệm Hawthorne đánh dấu bước ngoặt lịch sử chuyển từ Quản trị cơ học Taylor sang Trường phái Quan hệ con người (Human Relations Movement).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Trong công thức hành vi con người B = f(P, S) (hay B = P × S) của nhà tâm lý học Kurt Lewin được nêu ở bài giảng Chương 4, ba ký hiệu B, P và S lần lượt biểu thị những yếu tố nào?',
    options: [
      'B là Hành vi (Behavior), P là Cá nhân nội tại (Person), và S là Tình huống môi trường (Situation).',
      'B là Ngân sách (Budget), P là Lợi nhuận ròng (Profit), và S là Tiến độ lịch trình mạng (Schedule).',
      'B là Lỗi phần mềm (Bug), P là Chương trình nguồn (Program), và S là Máy chủ vật lý (Server).',
      'B là Tiền thưởng (Bonus), P là Khoản tiền phạt (Penalty), và S là Tiền lương cơ bản (Salary).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phương trình hành vi Kurt Lewin: B = P × S):
Kurt Lewin chỉ ra rằng Hành vi làm việc thực tế của một thành viên (B - Behavior) không chỉ do bản chất cá nhân người đó (P - Person: năng lực, nhu cầu, nội lực Drive) quyết định một chiều, mà là kết quả tương tác với bối cảnh môi trường quản trị xung quanh (S - Situation / Environment: cơ chế khuyến khích Incentive, văn hóa nhóm, cách lãnh đạo của PM).
✅ Giải thích đáp án đúng: B = Behavior (Hành vi), P = Person (Cá nhân), S = Situation (Tình huống/Môi trường).
⚠️ Lưu ý bẫy thi: Ý nghĩa thực tiễn cho PM: khi nhân viên làm việc kém hiệu quả, đừng vội quy kết toàn bộ do "bản tính cá nhân P kém" (lỗi quy kết cơ bản) mà hãy kiểm tra xem "môi trường làm việc S" có đang kìm hãm họ không!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Đối chiếu hai giả định đối lập về bản chất con người trong Thuyết X và Thuyết Y của Douglas McGregor (bài giảng Chương 4), phong cách điều hành nào tương ứng đúng với người quản lý tin vào Thuyết Y?',
    options: [
      'Tin nhân viên có khả năng tự định hướng, thích sáng tạo và dám nhận trách nhiệm, nên ưu tiên trao quyền và tạo môi trường tự chủ.',
      'Tin rằng mọi nhân viên bẩm sinh đều lười biếng, ghét làm việc và luôn trốn tránh trách nhiệm, từ đó áp dụng cơ chế giám sát kè kè kèm đe dọa trừng phạt nghiêm khắc.',
      'Tin rằng nhân viên chỉ hoạt động tốt khi không có bất kỳ mục tiêu dự án, lịch trình cột mốc hay phản hồi kết quả nào từ người quản lý.',
      'Tin rằng việc thay thế toàn bộ đội ngũ kỹ sư phần mềm bằng lao động thời vụ thay đổi mỗi tuần là chìa khóa duy nhất để giữ chất lượng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Thuyết X và Thuyết Y của Douglas McGregor):
- Thuyết X (góc nhìn tiêu cực truyền thống): giả định con người vốn ghét làm việc, lười biếng, né trách nhiệm, chỉ quan tâm an toàn cá nhân -> dẫn tới phong cách cai trị độc đoán, ép buộc, kiểm soát vi mô.
- Thuyết Y (góc nhìn tích cực hiện đại — rất hợp đội ngũ kỹ sư tri thức CNTT): giả định làm việc là nhu cầu tự nhiên, con người có khả năng tự kiểm soát, giàu óc sáng tạo và chủ động gánh vác trách nhiệm -> dẫn tới phong cách lãnh đạo trao quyền (Empowerment) và tham gia.
✅ Giải thích đáp án đúng: Giả định con người tự chủ, sáng tạo, sẵn sàng nhận trách nhiệm -> trao quyền và tạo điều kiện phát huy.
⚠️ Lưu ý bẫy thi: Phương án nhiễu thứ hai mô tả chính xác giả định của Thuyết X (đừng nhầm ngược X với Y!).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'So sánh ba mô hình cơ cấu tổ chức doanh nghiệp (Chức năng – Functional, Dự án thuần túy – Pure-Project/Projectized, và Ma trận – Matrix), quyền hạn chính thức của người Quản lý dự án (PM) biến thiên tăng dần theo thứ tự nào?',
    options: [
      'Thấp nhất ở Tổ chức Chức năng → Tăng dần qua Ma trận yếu, Ma trận cân bằng, Ma trận mạnh → Cao nhất (toàn quyền) ở Tổ chức Dự án thuần túy.',
      'Thấp nhất ở Tổ chức Dự án thuần túy → Trung bình ở Tổ chức Ma trận mạnh → Cao nhất (toàn quyền) ở Tổ chức Chức năng.',
      'Bằng nhau tuyệt đối ở cả ba mô hình tổ chức vì trong mọi công ty người Quản lý dự án đều nắm toàn quyền tuyển dụng và trả lương.',
      'Cao nhất ở Tổ chức Ma trận yếu → Giảm dần về Tổ chức Ma trận mạnh → Bằng không ở Tổ chức Dự án thuần túy.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 & PMBOK - Thẩm quyền PM theo Cơ cấu tổ chức):
Phổ quyền lực của PM từ thấp đến cao theo PMBOK:
1. Functional (Chức năng): quyền PM rất thấp/hầu như không có (thường chỉ đóng vai trò Project Expediter hoặc Coordinator, ngân sách do Functional Manager nắm).
2. Weak Matrix (Ma trận yếu): quyền PM hạn chế < Functional Manager.
3. Balanced Matrix (Ma trận cân bằng): chia sẻ quyền lực ngang nhau với Functional Manager.
4. Strong Matrix (Ma trận mạnh): quyền PM cao > Functional Manager (PM chuyên trách toàn thời gian).
5. Projectized / Pure-Project (Dự án thuần túy): quyền PM CAO NHẤT (gần như tuyệt đối về ngân sách, nhân sự chuyên trách 100%).
✅ Giải thích đáp án đúng: Functional -> Weak/Balanced/Strong Matrix -> Pure-Project (Projectized).
⚠️ Lưu ý bẫy thi: Đề thi hay hỏi lẻ "Trong Ma trận mạnh (Strong Matrix) quyền lực tập trung chủ yếu vào ai?" -> Chọn Project Manager (PM)!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Nhược điểm lớn nhất của mô hình tổ chức "Dự án thuần túy" (Pure-Project / Projectized Organization) so với mô hình Chức năng và Ma trận là gì?',
    options: [
      'Dễ trùng lặp nguồn lực chuyên môn giữa các dự án và gây tâm lý lo lắng nơi làm việc tiếp theo khi dự án sắp đóng.',
      'Người quản lý dự án hoàn toàn không có thẩm quyền điều động nhân sự trong nhóm và phản ứng cực kỳ chậm chạp trước yêu cầu khách hàng.',
      'Các thành viên dự án phải báo cáo đồng thời cho bốn trưởng phòng chức năng khác nhau dẫn tới xung đột mệnh lệnh mỗi ngày.',
      'Không ai trong tổ chức chịu trách nhiệm rõ ràng về mục tiêu tiến độ cuối cùng của dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Ưu và nhược điểm mô hình Pure-Project):
Mô hình Pure-Project (gom riêng 1 đội full-time độc lập chỉ làm 1 dự án dưới toàn quyền PM) có ưu điểm tốc độ ra quyết định cực nhanh, mục tiêu rõ và gắn kết cao. Tuy nhiên nhược điểm cố hữu là:
1. Kém hiệu quả kinh tế theo quy mô do mỗi dự án phải giữ riêng chuyên gia DBA/Security/QA dù không dùng hết 100% thời gian (trùng lặp nguồn lực);
2. Khi dự án gần đóng (Adjourning), nhân sự lo lắng không biết đi đâu tiếp theo ("Projectitis / No home after project closes") làm giảm tập trung cuối kỳ.
✅ Giải thích đáp án đúng: Trùng lặp nguồn lực chuyên môn giữa các dự án và tâm lý bất an về công việc sau khi dự án đóng.
⚠️ Lưu ý bẫy thi: Ba phương án nhiễu còn lại lần lượt là nhược điểm của Functional và Matrix chứ không phải Pure-Project.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Trong mô hình 5 giai đoạn phát triển nhóm của Bruce Tuckman (Forming → Storming → Norming → Performing → Adjourning), giai đoạn nào thường xuất hiện nhiều va chạm cá tính, tranh cãi về cách làm việc và thách thức vai trò nhất đòi hỏi PM phải kiên nhẫn huấn luyện giải quyết xung đột?',
    options: [
      'Giai đoạn Xung đột / Bão tố (Storming).',
      'Giai đoạn Hình thành làm quen xã giao (Forming).',
      'Giai đoạn Hiệu quả tự chủ đỉnh cao (Performing).',
      'Giai đoạn Giải tán bàn giao cuối kỳ (Adjourning).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 5 giai đoạn phát triển nhóm của Tuckman):
- Forming (Hình thành): mới gặp nhau, lịch sự dè dặt, phụ thuộc vào chỉ dẫn định hướng của PM.
- Storming (Xung đột / Bão tố): bắt tay vào việc thật -> bộc lộ khác biệt quan điểm kỹ thuật, tranh giành ảnh hưởng, cọ xát quy trình (giai đoạn sóng gió nhất, nếu không vượt qua được nhóm sẽ tan rã hoặc trì trệ).
- Norming (Bình thường hóa / Ổn định): thiết lập được quy chuẩn chung (Norms), tin tưởng và tôn trọng vai trò nhau.
- Performing (Hiệu quả): phối hợp ăn ý tự chủ như một khối thống nhất năng suất cao, PM trao quyền tối đa.
- Adjourning (Điều chỉnh / Giải tán): hoàn tất dự án, tổng kết và chuyển sang nhiệm vụ mới.
✅ Giải thích đáp án đúng: Giai đoạn Xung đột / Bão tố (Storming).
⚠️ Lưu ý bẫy thi: Xung đột ở pha Storming là quy luật phát triển tự nhiên của nhóm mới; PM không nên đàn áp thô bạo mà cần dẫn dắt nhóm thống nhất quy tắc để tiến sang Norming.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Phân biệt giữa "Mâu thuẫn chức năng" (Functional Conflict) và "Mâu thuẫn phi chức năng" (Dysfunctional Conflict) trong quản lý nhóm dự án Chương 4, nhận định nào sau đây là ĐÚNG?',
    options: [
      'Mâu thuẫn chức năng tranh biện giải pháp giúp ra quyết định tốt hơn; còn mâu thuẫn phi chức năng công kích cá nhân gây chia rẽ nhóm.',
      'Mâu thuẫn chức năng luôn luôn có hại cần bị triệt tiêu bằng mệnh lệnh hành chính; còn mâu thuẫn phi chức năng luôn cần được khuyến khích mở rộng trong mọi cuộc họp.',
      'Mâu thuẫn chức năng chỉ xảy ra giữa các nhân viên phòng kế toán; còn mâu thuẫn phi chức năng chỉ xảy ra giữa các thiết bị phần cứng không tương thích.',
      'Trong một đội dự án lý tưởng, mọi ý kiến bất đồng chuyên môn đều bị coi là mâu thuẫn phi chức năng và phải xử lý kỷ luật ngay lập tức.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Mặt tích cực vs Mặt tiêu cực của Mâu thuẫn):
Quan điểm quản trị hiện đại trong bài giảng Chương 4 không coi mọi mâu thuẫn đều xấu:
- Functional Conflict (Mâu thuẫn chức năng / Xây dựng): tranh biện thẳng thắn về kiến trúc, thuật toán, cách tối ưu quy trình dựa trên sự tôn trọng -> chống trì trệ Groupthink, nâng cao chất lượng quyết định.
- Dysfunctional Conflict (Mâu thuẫn phi chức năng / Phá hoại): thù ghét cá nhân, phe phái, giấu thông tin chơi xấu nhau -> làm sụp đổ niềm tin và tiến độ.
✅ Giải thích đáp án đúng: Khuyến khích tranh biện chuyên môn lành mạnh (Functional) và ngăn chặn/hóa giải xung đột cá nhân phá hoại (Dysfunctional).
⚠️ Lưu ý bẫy thi: Một nhóm có mức mâu thuẫn bằng 0 tuyệt đối thường đang rơi vào trạng thái thờ ơ, cả nể và thiếu sức sống sáng tạo.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Phân biệt giữa "Nội động lực" (Intrinsic Motivation) và "Ngoại động lực" (Extrinsic Motivation) trong đội ngũ kỹ sư CNTT, yếu tố nào dưới đây là nguồn tạo Nội động lực điển hình nhất?',
    options: [
      'Niềm đam mê giải bài toán khó, tự hào làm chủ kỹ năng mới và thấy sản phẩm mang lại giá trị thực.',
      'Khoản tiền phạt trừ trực tiếp vào bảng lương hàng tháng nếu đi làm trễ quá 10 phút so với giờ quy định hành chính.',
      'Chế độ thưởng hoa hồng tiền mặt tính theo từng phiếu lỗi đóng xong trong đợt cao điểm cuối quý.',
      'Quy định bắt buộc phải hoàn thành khóa học tuân thủ nếu không muốn bị hạ bậc đánh giá thi đua cuối năm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Nội động lực vs Ngoại động lực):
- Intrinsic Motivation (Nội động lực): động lực xuất phát từ bên trong bản thân ý nghĩa và niềm vui của chính công việc (sự hứng thú giải quyết bài toán khó, sự tự chủ, phát triển năng lực, ý nghĩa đóng góp) -> bền vững và thúc đẩy sáng tạo mạnh nhất.
- Extrinsic Motivation (Ngoại động lực): động lực đến từ các hệ quả tách rời bên ngoài công việc như tiền lương, tiền thưởng, thăng chức hoặc nỗi sợ bị phạt/kỷ luật.
✅ Giải thích đáp án đúng: Đam mê giải bài toán khó, cảm giác làm chủ năng lực và ý nghĩa sản phẩm là Nội động lực thuần khiết.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại (tiền thưởng, tiền phạt, xếp loại thi đua) đều là các tác nhân Ngoại động lực.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Theo Thuyết Hai nhân tố của Frederick Herzberg thường kết hợp cùng Tháp Maslow trong quản trị nhân sự dự án, nếu công ty chỉ đảm bảo mức lương cơ bản hợp lý, văn phòng máy lạnh sạch sẽ và chính sách bảo hiểm đầy đủ (Các nhân tố duy trì - Hygiene Factors) nhưng công việc lại nhàm chán, không có sự ghi nhận hay cơ hội phát triển (Các nhân tố tạo động lực - Motivators), trạng thái tâm lý của kỹ sư sẽ là gì?',
    options: [
      'Nhân viên chỉ hết bất mãn (không phàn nàn về điều kiện làm việc) nhưng vẫn chưa thực sự có động lực hăng hái bứt phá năng suất cao.',
      'Nhân viên lập tức đạt mức động lực cống hiến tối đa 100% suốt nhiều năm mà không cần bất kỳ sự ghi nhận hay thử thách nghề nghiệp nào.',
      'Nhân viên rơi vào trạng thái bất mãn tột độ và đồng loạt nộp đơn nghỉ việc ngay lập tức vì văn phòng quá sạch sẽ.',
      'Các nhân tố duy trì tự động chuyển hóa hoàn toàn thành nhu cầu tự thể hiện bản thân ở đỉnh cao nhất của tháp Maslow.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Handbook of PM & Hành vi tổ chức - Herzberg's Two-Factor Theory):
Herzberg tách rạch ròi 2 nhóm nhân tố:
1. Hygiene Factors (Nhân tố duy trì: lương cơ bản, điều kiện làm việc vật chất, an toàn công việc, chính sách hành chính): nếu thiếu thì gây BẤT MÃN nặng, nhưng có đủ thì chỉ giúp đạt trạng thái "Không bất mãn" (trung tính) chứ chưa tạo sự hưng phấn lâu dài.
2. Motivators (Nhân tố thúc đẩy: thành tựu công việc, sự ghi nhận, bản chất công việc thú vị, trách nhiệm được trao, cơ hội thăng tiến phát triển): mới chính là đòn bẩy tạo ra SỰ HÀI LÒNG và ĐỘNG LỰC cao!
✅ Giải thích đáp án đúng: Đủ Hygiene Factors giúp xóa bỏ sự bất mãn, nhưng muốn có động lực bứt phá phải xây dựng các Motivators.
⚠️ Lưu ý bẫy thi: Đối lập của "Bất mãn" theo Herzberg là "Không bất mãn", còn đối lập của "Hài lòng" là "Chưa hài lòng" — hai thang đo độc lập!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Khi hai bên liên quan chủ chốt của dự án đang căng thẳng gay gắt và không chịu lắng nghe nhau, PM biết cả hai người đều rất đam mê chạy bộ marathon nên mở đầu buổi gặp bằng vài phút trò chuyện vui vẻ về giải chạy cuối tuần để giảm bầu không khí đối đầu trước khi quay lại bàn giải pháp công việc. PM đang khéo léo vận dụng yếu tố tâm lý nào?',
    options: [
      'Tạo điểm chung thiện cảm làm dịu căng thẳng cảm xúc để đưa xung đột quay về giải quyết vấn đề xây dựng.',
      'Sử dụng chiến lược Cạnh tranh áp đặt (Forcing) để ép cả hai bên phải từ bỏ hoàn toàn quyền lợi chuyên môn của phòng ban mình.',
      'Hủy bỏ vĩnh viễn nội dung cuộc họp dự án để chuyển toàn bộ ngân sách phần mềm sang tài trợ giải chạy thể thao.',
      'Áp dụng kỹ thuật kiểm toán tài chính độc lập (Project Audit) nhằm tìm bằng chứng kỷ luật cả hai bên liên quan.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 & Đề thi chuẩn IS208 - Kỹ năng hòa giải & Hóa giải căng thẳng cảm xúc):
Khi cảm xúc đối kháng đang ở đỉnh cao, đi thẳng ngay vào tranh cãi kỹ thuật thường thất bại do tâm lý phòng thủ. Khơi gợi sở thích chung tích cực (common ground / rapport building) giúp phá băng cảm xúc, nhắc hai bên nhìn nhận nhau như đồng đội con người thay vì kẻ địch, tạo tiền đề bước vào bước Giải quyết vấn đề (Problem-solving).
✅ Giải thích đáp án đúng: Tạo cầu nối thiện cảm làm dịu căng thẳng cảm xúc trước khi dẫn dắt giải quyết vấn đề thực chất.
⚠️ Lưu ý bẫy thi: Làm dịu không khí ở phần mở đầu là bước đệm thông minh để tiến tới Collaborating, khác hẳn với Smoothing/Avoiding nếu dừng luôn ở đó không giải quyết gốc rễ công việc.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Trong Ma trận 5 kỹ thuật xử lý xung đột (bài giảng Chương 4), phong cách "Thỏa hiệp" (Compromising — nằm ở chính giữa ma trận với mức độ Cứng rắn trung bình và Hợp tác trung bình) có đặc điểm bản chất là gì?',
    options: [
      'Mỗi bên đều chấp nhận nhượng bộ một phần yêu cầu để nhanh chóng đạt giải pháp dung hòa khi thời gian gấp.',
      'Một bên giành chiến thắng tuyệt đối 100% mọi yêu cầu bằng quyền lực chức vụ, còn bên kia chịu thua thiệt hoàn toàn.',
      'Cả hai bên đều rút lui không trao đổi và mặc kệ vấn đề tự trôi qua mà không đưa ra bất kỳ quyết định nào.',
      'Cả hai bên cùng đào sâu sáng tạo ra phương án mới thỏa mãn trọn vẹn 100% mọi mong muốn cốt lõi của đôi bên mà không ai phải hy sinh gì.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phong cách Thỏa hiệp / Compromising):
- Collaborating (Cao – Cao): Thắng – Thắng trọn vẹn (Win-Win).
- Competing (Cao – Thấp): Thắng – Thua (Win-Lose).
- Accommodating (Thấp – Cao): Thua – Thắng (Lose-Win).
- Avoiding (Thấp – Thấp): Thua – Thua / Bỏ ngỏ (Lose-Lose).
- Compromising (Trung bình – Trung bình): "Give and take" (Đôi bên cùng lùi một bước, mỗi bên thắng một phần và mất một phần — đôi khi gọi là "Lose-Lose một phần" hoặc thỏa thuận trung dung khả dĩ).
✅ Giải thích đáp án đúng: Mỗi bên nhượng bộ một phần ("give and take") để đạt phương án dung hòa nhanh.
⚠️ Lưu ý bẫy thi: Thỏa hiệp (mỗi bên chịu thiệt một nửa) KHÔNG phải lựa chọn tối ưu số 1 như Hợp tác (Collaborating / Problem-solving - cả hai cùng đạt 100% mục tiêu cốt lõi).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'So sánh ba kiểu phong cách giao tiếp cá nhân trong bài giảng Chương 4 (Hung hăng – Aggressive, Thụ động/Ba phải – Passive, và Quyết đoán – Assertive), đặc trưng cốt lõi của "Giao tiếp quyết đoán" (Assertive Communication) là gì?',
    options: [
      'Bày tỏ rõ ràng, thẳng thắn quan điểm và giới hạn chính đáng của mình đồng thời lắng nghe, tôn trọng người đối diện.',
      'Lớn tiếng áp đảo, quy chụp lỗi lầm và hạ thấp nhân phẩm người khác để giành phần thắng bằng mọi giá trong mọi cuộc họp.',
      'Luôn im lặng chịu đựng, không bao giờ dám nói "không" trước các yêu cầu vô lý rồi sau lưng âm thầm bất mãn làm trễ việc.',
      'Chỉ giao tiếp thông qua các mệnh lệnh trừng phạt một chiều bằng văn bản và từ chối nghe bất kỳ lời giải thích thực tế nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 3 kiểu giao tiếp: Aggressive, Passive, Assertive):
- Passive (Thụ động / Ba phải): Tôi thua – Bạn thắng (nhún nhường quá mức, không dám bảo vệ ranh giới dự án -> dẫn tới Scope Creep và kiệt sức).
- Aggressive (Hung hăng): Tôi thắng – Bạn thua (tấn công cá nhân, áp đặt thô bạo -> phá vỡ quan hệ hợp tác).
- Assertive (Quyết đoán): Tôi tôn trọng tôi VÀ Tôi tôn trọng bạn (trình bày lập luận sắc bén, dám từ chối yêu cầu phi thực tế dựa trên dữ liệu, nhưng luôn lịch thiệp và cầu thị).
✅ Giải thích đáp án đúng: Thẳng thắn bảo vệ mục tiêu/giới hạn chính đáng trên nền tảng tôn trọng đối phương.
⚠️ Lưu ý bẫy thi: Trong tiếng Việt đời thường hay nhầm "quyết đoán" với "độc đoán", nhưng trong tâm lý học QLDA (Assertive), nó là trạng thái cân bằng lành mạnh nhất ở giữa Passive và Aggressive.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Trong các biến thể của Ma trận phân công trách nhiệm RAM (Responsibility Assignment Matrix) được giới thiệu ở bài giảng Chương 4 bên cạnh RACI, bảng RAM còn có thể sử dụng bộ ký hiệu 5 vai trò S – P – A – R – I, trong đó chữ S (Sign-off) hoặc A (Approve) và chữ P (Perform) giúp làm rõ điều gì?',
    options: [
      'Ánh xạ gói công việc WBS với sơ đồ tổ chức OBS, làm rõ ai trực tiếp làm, ai rà soát và ai ký phê duyệt.',
      'Thay thế hoàn toàn nhu cầu ước tính ngân sách dự án bằng cách gán mức lương cố định cho từng chữ cái trong bảng.',
      'Dùng để mã hóa mật khẩu truy cập cơ sở dữ liệu sản xuất theo thuật toán bảng chữ cái năm ký tự.',
      'Biểu diễn thứ tự thời gian bắt đầu sớm và kết thúc muộn của các công việc nằm trên đường găng mạng AON.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - RAM ánh xạ WBS × OBS & Biến thể RACI / SPARI):
RAM (Responsibility Assignment Matrix) là tên gọi chung của họ ma trận kết nối **WBS** (các gói công việc theo hàng) với **OBS** (các đơn vị/cá nhân thực hiện theo cột). Ngoài bộ chữ phổ biến nhất là RACI, Slide 4 còn giới thiệu các ký hiệu mở rộng của RAM như P (Participant/Perform), A (Accountable/Approve), R (Review Required), I (Input Required), S (Sign-off Required).
✅ Giải thích đáp án đúng: Ánh xạ WBS với OBS để phân định tường minh vai trò thực thi, rà soát, đóng góp đầu vào và ký phê duyệt.
⚠️ Lưu ý bẫy thi: Nhớ câu hỏi điền khuyết kinh điển: "Một ___ ánh xạ công việc của dự án trong WBS cho những người chịu trách nhiệm thực hiện trong OBS" => đáp án là RAM (hoặc RACI)!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Theo 8 nguyên tắc lãnh đạo đội ngũ kỹ thuật CNTT trong bài giảng Chương 4, tại sao nguyên tắc "Don\'t micro-manage" (Đừng quản lý vi mô cầm tay chỉ việc từng chi tiết nhỏ) lại đặc biệt quan trọng đối với lập trình viên có chuyên môn?',
    options: [
      'Vì quản lý vi mô làm mất lòng tin, triệt tiêu tự chủ sáng tạo và biến chính PM thành nút cổ chai gây trễ việc.',
      'Vì người Quản lý dự án không được phép quan tâm đến các cột mốc bàn giao hay tiêu chí nghiệm thu cuối cùng của các gói công việc.',
      'Vì các lập trình viên luôn làm việc hoàn toàn không cần tài liệu yêu cầu hay bất kỳ cuộc họp đồng bộ tiến độ định kỳ nào.',
      'Vì quản lý vi mô giúp người Quản lý dự án có quá nhiều thời gian nhàn rỗi không biết làm công việc điều phối gì khác.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 8 nguyên tắc lãnh đạo nhóm IT: Don't micro-manage):
PM giỏi làm rõ "Cần đạt kết quả gì, tiêu chí chất lượng ra sao và khi nào cần xong" (What & When), sau đó trao quyền cho chuyên gia kỹ thuật chủ động chọn cách giải quyết tối ưu (How) kèm cơ chế hỗ trợ khi gặp vướng mắc. Can thiệp soi mói từng dòng code/từng nửa giờ vừa giết chết động lực tự chủ, vừa khiến PM ngập đầu trong chi tiết vụn vặt mà bỏ quên bức tranh chiến lược.
✅ Giải thích đáp án đúng: Giữ sự tin tưởng, nuôi dưỡng tự chủ sáng tạo và tránh biến PM thành điểm nghẽn (bottleneck).
⚠️ Lưu ý bẫy thi: "Không quản lý vi mô" khác hoàn toàn với "bỏ mặc không giám sát" (laissez-faire) — PM vẫn kiểm soát chặt qua các cột mốc Deliverables và chỉ số tiến độ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Theo Lý thuyết Quy kết nhân quả (Attribution Theory) trong phần Động lực làm việc của bài giảng Chương 4, "lỗi quy kết cơ bản" thường xảy ra như thế nào khi đánh giá nguyên nhân thất bại trong nhóm dự án?',
    options: [
      'Hay quy chụp thất bại của người khác do yếu kém nội tại của họ, nhưng khi mình thất bại lại đổ cho hoàn cảnh khách quan.',
      'Khi dự án thành công vang dội, mọi thành viên đều tự nhận toàn bộ lỗi lầm về mình và nhường hết công lao cho các đối thủ cạnh tranh.',
      'Người quản lý dự án luôn dựa trên 100% số liệu thống kê biểu đồ xương cá khách quan mà không bao giờ mắc bất kỳ thiên kiến nhận thức nào.',
      'Mọi thành viên luôn quy kết mọi sự cố đứt cáp quang biển quốc tế là do lỗi viết sai cú pháp của chính bản thân mình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Quy kết nhân quả / Attribution Theory):
Lý thuyết Quy kết nghiên cứu cách con người giải thích nguyên nhân của hành vi và kết quả (do nguyên nhân nội tại ổn định như năng lực/cố gắng hay do nguyên nhân ngoại cảnh/may rủi). Thiên kiến tự phục vụ và lỗi quy kết cơ bản khiến quản lý dễ vội vàng dán nhãn nhân viên "yếu kém/thiếu cố gắng" mà bỏ qua các rào cản hệ thống/quy trình khách quan đang cản trở họ.
✅ Giải thích đáp án đúng: Khắt khe quy cho lỗi cá nhân nội tại khi phán xét người khác, nhưng lại viện dẫn hoàn cảnh ngoại cảnh khi giải thích thất bại của chính mình.
⚠️ Lưu ý bẫy thi: Nhận thức được thiên kiến quy kết giúp PM tìm hiểu đầy đủ bối cảnh hệ thống (bước Describe khách quan) trước khi phán xét nhân sự.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Trong quy trình 7 bước giải quyết mâu thuẫn có cấu trúc ở bài giảng Chương 4, tại sao bước "Lắng nghe tích cực và làm rõ vấn đề/nhu cầu thực sự đằng sau lập trường của từng bên" bắt buộc phải đi trước bước "Đề xuất và lựa chọn giải pháp"?',
    options: [
      'Vì nếu chưa tách cảm xúc khỏi sự kiện và chưa hiểu lợi ích cốt lõi của mỗi bên, giải pháp vội vã sẽ sai hướng.',
      'Vì mục tiêu chính của bước lắng nghe là kéo dài cuộc họp sang tuần sau để vấn đề tự biến mất mà không cần giải quyết.',
      'Vì người quản lý dự án cần thu thập lời nói trong lúc nóng giận của hai bên để lập biên bản xử phạt hành chính cả hai.',
      'Vì sau khi lắng nghe xong thì người quản lý dự án được phép dùng hình thức tung đồng xu để chọn ngẫu nhiên một bên thắng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 7 bước giải quyết mâu thuẫn):
Quy trình giải quyết xung đột bài bản đi từ: (1) Thừa nhận và xác định vấn đề khách quan → (2) Thiết lập bầu không khí tôn trọng, lắng nghe tích cực quan điểm các bên → (3) Tìm hiểu nhu cầu/lợi ích cốt lõi thực sự đằng sau lập trường bề mặt → (4) Cùng động não nhiều phương án khả thi → (5) Đánh giá các phương án theo tiêu chí khách quan → (6) Thống nhất kế hoạch hành động → (7) Theo dõi thực thi.
✅ Giải thích đáp án đúng: Hiểu đúng lợi ích gốc rễ (Interests) đằng sau lập trường cứng nhắc (Positions) là chìa khóa mở ra giải pháp Win-Win.
⚠️ Lưu ý bẫy thi: Lao ngay vào ép chọn giải pháp khi các bên chưa được lắng nghe sẽ khiến họ cảm thấy bị áp đặt và ngầm chống đối thực thi.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1210,
    questionText: 'Ba phong cách lãnh đạo cơ bản được phân loại trong bài giảng Chương 4 (Hướng nhiệm vụ – Task-oriented, Hướng nhân viên/con người – Employee-oriented, và Dựa trên phần thưởng – Reward-based/Transactional) nên được người Quản lý dự án vận dụng như thế nào?',
    options: [
      'Linh hoạt điều chỉnh và kết hợp theo giai đoạn dự án, độ trưởng thành của nhóm và mức khẩn cấp của công việc.',
      'Chỉ sử dụng duy nhất phong cách Hướng nhiệm vụ cứng nhắc trong mọi hoàn cảnh từ lúc mới lập nhóm cho tới lúc giải tán dự án.',
      'Chỉ sử dụng phong cách Hướng con người bằng cách bỏ qua hoàn toàn mọi cột mốc thời gian và tiêu chuẩn chất lượng của khách hàng.',
      'Chỉ sử dụng tiền thưởng vật chất cho mọi yêu cầu nhỏ hàng ngày và từ chối mọi hoạt động hướng dẫn chuyên môn hay gắn kết nhóm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 3 phong cách lãnh đạo & Lãnh đạo theo tình huống):
Không có một phong cách lãnh đạo đơn lẻ nào tối ưu cho mọi thời điểm:
- Khi nhóm mới Forming hoặc gặp khủng hoảng deadline khẩn cấp -> cần tăng tính định hướng rõ ràng của Task-oriented.
- Khi nhóm ở pha Storming/Norming hoặc chịu áp lực tinh thần cao -> cần sự thấu cảm, gắn kết của Employee-oriented.
- Khi cần ghi nhận đóng góp đạt mốc rõ ràng -> kết hợp cơ chế khuyến khích công bằng của Reward-based.
✅ Giải thích đáp án đúng: Linh hoạt tùy biến theo độ chín của đội ngũ và bối cảnh thực tế của dự án (Situational Leadership).
⚠️ Lưu ý bẫy thi: Trong quản trị hiện đại, bất kỳ đáp án nào mang tính cực đoan "chỉ dùng duy nhất 1 phong cách cứng nhắc cho mọi tình huống" đều sai.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Khái niệm "Chuẩn mực nhóm" (Group Norms) trong động lực học nhóm ở bài giảng Chương 4 đề cập đến yếu tố nào?',
    options: [
      'Các quy tắc ứng xử chung được tập thể nhóm chia sẻ và chấp nhận để điều chỉnh hành vi hàng ngày của thành viên.',
      'Bản hợp đồng thương mại ký kết chính thức giữa Tổng giám đốc công ty với nhà cung cấp dịch vụ viễn thông bên ngoài.',
      'Bộ thông số cấu hình phần cứng tối thiểu về dung lượng RAM và tốc độ xung nhịp CPU của máy chủ cơ sở dữ liệu.',
      'Danh sách các điều luật thuế giá trị gia tăng do Bộ Tài chính ban hành áp dụng cho các doanh nghiệp xuất khẩu phần mềm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Các khái niệm động lực học nhóm: Roles, Norms, Size, Cohesiveness):
Group Norms (Chuẩn mực nhóm) là những tiêu chuẩn hành vi được các thành viên trong nhóm ngầm hiểu hoặc chính thức đồng thuận (ví dụ: văn hóa luôn review code cho nhau trong vòng 4 giờ, đi họp đúng giờ, sẵn sàng báo sớm khi gặp blocker mà không sợ bị chê cười).
✅ Giải thích đáp án đúng: Quy tắc hành vi được tập thể nhóm chấp nhận và tự giác duy trì.
⚠️ Lưu ý bẫy thi: Chuẩn mực nhóm tích cực ở giai đoạn Norming có sức mạnh tự điều chỉnh hành vi đồng đội hiệu quả hơn nhiều so với mệnh lệnh hành chính đơn thuần từ PM.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Nhóm quy trình Thực thi (Direct and Manage Project Work) nhận đầu vào quan trọng nhất là Kế hoạch quản lý dự án đã duyệt và tạo ra hai kết quả đầu ra cốt lõi trực tiếp nhất nào theo chuẩn PMBOK và bài giảng Chương 4?',
    options: [
      'Các sản phẩm bàn giao thực tế (Deliverables) và Dữ liệu hiệu suất công việc thô (Work Performance Data).',
      'Điều lệ khai sinh dự án (Project Charter) và Nghiên cứu tiền khả thi kinh tế (Pre-feasibility Study) cho dự án mới.',
      'Biên bản thanh lý đóng toàn bộ dự án (Final Closure Report) và quyết định giải thể doanh nghiệp chủ quản.',
      'Bộ luật đấu thầu quốc gia và giấy chứng nhận đăng ký kinh doanh lần đầu của nhà thầu phụ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 & PMBOK - Direct and Manage Project Work Outputs):
Trong quá trình chỉ huy và quản lý thực thi dự án:
1. Đội dự án trực tiếp xây dựng tạo ra các **Deliverables** (sản phẩm/phân hệ bàn giao);
2. Đồng thời ghi nhận các số liệu đo đếm thô hàng ngày gọi là **Work Performance Data** (dữ liệu hiệu suất thô: ngày bắt đầu thực tế, AC đã tiêu, số test cases chạy...), để chuyển sang nhóm Giám sát & Kiểm soát phân tích thành Work Performance Information (SV, CV, CPI, SPI).
✅ Giải thích đáp án đúng: Deliverables và Work Performance Data.
⚠️ Lưu ý bẫy thi: Nhớ chuỗi biến đổi dữ liệu chuẩn PMBOK: Executing sinh ra **Work Performance Data** (số thô) → Monitoring & Controlling phân tích thành **Work Performance Information** (chỉ số độ lệch) → tổng hợp thành **Work Performance Reports** (báo cáo trình lãnh đạo).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1195,
    questionText: 'Vai trò của mạng lưới "Truyền thông phi chính thức" (Informal Communications — trò chuyện giải lao, ăn trưa cùng nhóm, trao đổi nhanh tại bàn làm việc) trong giai đoạn thực thi dự án được bài giảng Chương 4 nhìn nhận như thế nào?',
    options: [
      'Giúp gắn kết lòng tin và nắm sớm vướng mắc thực tế, nhưng không thay thế văn bản chính thức khi chốt phạm vi hay hợp đồng.',
      'Là hành vi vi phạm kỷ luật nghiêm trọng cần bị cấm tuyệt đối bằng cách dựng vách ngăn cách âm giữa tất cả các thành viên trong đội dự án.',
      'Là kênh duy nhất có giá trị pháp lý để phê duyệt thay đổi Đường cơ sở chi phí và thanh lý hợp đồng mua sắm với khách hàng.',
      'Là nguyên nhân duy nhất gây ra lỗi biên dịch mã nguồn trong các hệ thống phần mềm hướng đối tượng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Informal Communications & Management By Walking Around):
Truyền thông phi chính thức tồn tại tự nhiên trong mọi tập thể con người. Một PM tinh tế biết tận dụng các cuộc trò chuyện thân mật (Management By Walking Around - MBWA) để xây dựng sự thấu cảm, phát hiện sớm xung đột ngầm hoặc khó khăn kỹ thuật trước khi chúng bùng phát, song song với việc chốt mọi quyết định thay đổi Baseline bằng văn bản chính thức.
✅ Giải thích đáp án đúng: Rất hữu ích để xây dựng gắn kết và lắng nghe tín hiệu sớm, nhưng không thay thế văn bản chính thức khi chốt phạm vi/hợp đồng.
⚠️ Lưu ý bẫy thi: Không cực đoan cấm giao tiếp phi chính thức, cũng không dùng lời nói miệng hành lang để thay đổi Scope Baseline.`
  },

  // ==================== EASY (24 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong Ma trận phân công trách nhiệm RACI, bốn chữ cái R – A – C – I lần lượt là viết tắt của những vai trò tiếng Anh nào?',
    options: [
      'Responsible (Thực thi), Accountable (Chịu trách nhiệm cuối), Consulted (Tham vấn), Informed (Thông báo).',
      'Review (Rà soát mã), Archive (Lưu trữ kho), Cancel (Hủy yêu cầu), Ignore (Bỏ qua cảnh báo hệ thống).',
      'Risk (Quản trị rủi ro), Asset (Quản lý tài sản), Cost (Dự toán chi phí), Income (Hạch toán doanh thu).',
      'Remote (Làm việc từ xa), Automatic (Tự động hóa), Central (Tập trung hóa), Internal (Vận hành nội bộ).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Ma trận RACI):
4 vai trò chuẩn quốc tế của RACI:
- R = Responsible: người trực tiếp bắt tay làm công việc;
- A = Accountable: người chịu trách nhiệm giải trình tối hậu về kết quả và có quyền phê duyệt cuối cùng;
- C = Consulted: chuyên gia/bên liên quan được hỏi ý kiến tham vấn trước khi quyết định (giao tiếp 2 chiều);
- I = Informed: người được cập nhật thông báo kết quả sau khi quyết định/hoàn thành (giao tiếp 1 chiều).
✅ Giải thích đáp án đúng: Responsible, Accountable, Consulted, Informed.
⚠️ Lưu ý bẫy thi: Rất nhiều người dịch nhầm chữ A thành "Assistant" (Trợ lý) — thực tế chữ A (Accountable) mới là người chịu trách nhiệm cao nhất trên đầu việc đó!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Theo quy tắc chuẩn mực của Ma trận RACI, trên mỗi hàng (tương ứng với mỗi đầu việc hoặc sản phẩm bàn giao), vai trò nào bắt buộc chỉ được gán cho DUY NHẤT MỘT cá nhân?',
    options: [
      'Vai trò A – Accountable (Người chịu trách nhiệm giải trình cuối cùng).',
      'Vai trò I – Informed (Người được nhận thông báo kết quả một chiều).',
      'Vai trò C – Consulted (Người được tham khảo ý kiến chuyên môn sâu).',
      'Vai trò R – Responsible (Người trực tiếp tham gia thực hiện công việc).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Quy tắc duy nhất 1 chữ A trong RACI):
Một công việc có thể cần 3 lập trình viên cùng làm (3 chữ R), hỏi ý kiến 2 chuyên gia (2 chữ C) và báo tin cho 5 phòng ban (5 chữ I), nhưng bắt buộc chỉ có ĐÚNG 1 chữ A duy nhất chịu trách nhiệm giải trình cuối cùng.
✅ Giải thích đáp án đúng: Vai trò A – Accountable.
⚠️ Lưu ý bẫy thi: Đây là quy tắc vàng kinh điển xuất hiện trong hầu hết các đề thi trắc nghiệm về RACI.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Năm giai đoạn phát triển của một đội nhóm dự án theo mô hình của Bruce Tuckman, xếp theo đúng trình tự thời gian từ khi mới thành lập đến khi kết thúc dự án, là gì?',
    options: [
      'Hình thành (Forming) → Xung đột (Storming) → Bình thường hóa (Norming) → Hiệu quả (Performing) → Giải tán (Adjourning).',
      'Xung đột (Storming) → Hình thành (Forming) → Giải tán (Adjourning) → Bình thường hóa (Norming) → Hiệu quả (Performing).',
      'Hiệu quả (Performing) → Bình thường hóa (Norming) → Xung đột (Storming) → Hình thành (Forming) → Giải tán (Adjourning).',
      'Giải tán (Adjourning) → Hình thành (Forming) → Hiệu quả (Performing) → Xung đột (Storming) → Bình thường hóa (Norming).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Mô hình 5 giai đoạn nhóm của Tuckman):
Trình tự 5 vần "-ing" nổi tiếng của Bruce Tuckman (1965, bổ sung giai đoạn 5 năm 1977):
1. Forming (Hình thành)
2. Storming (Xung đột / Bão tố)
3. Norming (Bình thường hóa / Thiết lập chuẩn mực)
4. Performing (Hoạt động hiệu quả cao)
5. Adjourning (Giải tán / Chuyển giao khi đóng dự án)
✅ Giải thích đáp án đúng: Forming → Storming → Norming → Performing → Adjourning.
⚠️ Lưu ý bẫy thi: Mẹo nhớ thứ tự chữ cái đầu rất dễ: F – S – N – P – A!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Ba mô hình cơ cấu tổ chức doanh nghiệp kinh điển ảnh hưởng trực tiếp đến quyền hạn của người Quản lý dự án và cách bố trí nhân sự được trình bày trong bài giảng Chương 4 là gì?',
    options: [
      'Tổ chức theo Chức năng (Functional), Tổ chức Dự án thuần túy (Pure-Project / Projectized) và Tổ chức Ma trận (Matrix).',
      'Tổ chức Thác nước (Waterfall), Tổ chức Xoắn ốc (Spiral) và Tổ chức Chữ V (V-Model).',
      'Tổ chức Giá cố định (Fixed Price), Tổ chức Hoàn trả chi phí (Cost-Plus) và Tổ chức Thời gian – Vật tư (T&M).',
      'Tổ chức Lạc quan (Optimistic), Tổ chức Khả dĩ (Most Likely) và Tổ chức Bi quan (Pessimistic).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 3 mô hình cơ cấu tổ chức):
3 cấu trúc tổ chức nền tảng trong QLDA:
1. Functional Organization (Tổ chức theo phòng ban chức năng chuyên môn);
2. Pure-Project / Projectized Organization (Tổ chức theo dự án độc lập);
3. Matrix Organization (Tổ chức ma trận — kết hợp cả trục chức năng lẫn trục dự án).
✅ Giải thích đáp án đúng: Functional, Pure-Project (Projectized) và Matrix.
⚠️ Lưu ý bẫy thi: Waterfall/Spiral là mô hình phát triển phần mềm; FP/Cost-Plus/T&M là loại hợp đồng mua sắm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Trong ba mô hình tổ chức cơ bản, mô hình nào kết hợp đồng thời đường quản lý theo phòng ban chuyên môn dọc và đường điều phối theo dự án ngang, rất phổ biến trong các công ty CNTT nhưng có đặc trưng nhân viên phải báo cáo cho "hai sếp"?',
    options: [
      'Mô hình tổ chức Ma trận (Matrix Organization).',
      'Mô hình tổ chức Chức năng thuần túy (Functional Organization).',
      'Mô hình tổ chức Dự án độc lập (Pure-Project Organization).',
      'Mô hình hộ kinh doanh cá thể một thành viên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Matrix Organization):
Mô hình Ma trận (Matrix) đặt nhân viên tại giao điểm của hai tuyến quản lý: Quản lý chức năng (Functional Manager - theo chiều dọc chuyên môn) và Quản lý dự án (Project Manager - theo chiều ngang dự án).
✅ Giải thích đáp án đúng: Mô hình tổ chức Ma trận (Matrix Organization).
⚠️ Lưu ý bẫy thi: Hễ thấy từ khóa "kết hợp chuyên môn và dự án" hoặc "báo cáo cho hai sếp" là chọn ngay Matrix Organization.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Theo Tháp nhu cầu 5 bậc của Abraham Maslow được trình bày trong bài giảng Chương 4, thứ tự đúng từ bậc nhu cầu cơ bản nhất ở đáy tháp đi lên tới đỉnh cao nhất của tháp là gì?',
    options: [
      'Nhu cầu Sinh lý → Nhu cầu An toàn → Nhu cầu Xã hội/Gắn kết → Nhu cầu Được quý trọng → Nhu cầu Tự thể hiện bản thân.',
      'Nhu cầu Tự thể hiện bản thân → Nhu cầu Được quý trọng → Nhu cầu Xã hội → Nhu cầu An toàn → Nhu cầu Sinh lý.',
      'Nhu cầu Được quý trọng → Nhu cầu Sinh lý → Nhu cầu Tự thể hiện bản thân → Nhu cầu An toàn → Nhu cầu Xã hội.',
      'Nhu cầu Xã hội → Nhu cầu An toàn → Nhu cầu Tự thể hiện bản thân → Nhu cầu Sinh lý → Nhu cầu Được quý trọng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Tháp nhu cầu Maslow):
5 tầng nhu cầu từ thấp lên cao của Maslow:
1. Physiological (Sinh lý: ăn, ở, lương đủ sống);
2. Safety (An toàn: công việc ổn định, bảo hiểm, môi trường an toàn);
3. Social / Belongingness (Xã hội: thuộc về đội nhóm, tình đồng nghiệp);
4. Esteem (Được tôn trọng: ghi nhận thành tích, danh tiếng, chức danh);
5. Self-actualization (Tự hiện thực hóa / Tự thể hiện bản thân: phát huy tối đa tiềm năng sáng tạo).
✅ Giải thích đáp án đúng: Sinh lý → An toàn → Xã hội → Được quý trọng → Tự thể hiện bản thân.
⚠️ Lưu ý bẫy thi: Đọc kỹ đề hỏi thứ tự "từ đáy lên đỉnh" (Sinh lý -> Tự thể hiện) hay "từ đỉnh xuống đáy" để chọn chiều mũi tên chuẩn xác.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Học giả nào là tác giả của học thuyết phân biệt hai góc nhìn quản trị đối lập về bản chất người lao động mang tên "Thuyết X và Thuyết Y"?',
    options: [
      'Douglas McGregor.',
      'Henry Gantt.',
      'Kaoru Ishikawa.',
      'Vilfredo Pareto.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Thuyết X và Thuyết Y):
Năm 1960, Giáo sư Douglas McGregor (MIT Sloan) công bố tác phẩm "The Human Side of Enterprise" giới thiệu cặp khái niệm kinh điển Thuyết X và Thuyết Y về giả định của nhà quản lý đối với nhân viên.
✅ Giải thích đáp án đúng: Douglas McGregor.
⚠️ Lưu ý bẫy thi: Ishikawa là tác giả biểu đồ xương cá; Pareto là tác giả quy luật phân phối 80/20; Gantt là tác giả biểu đồ lịch trình thanh ngang.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Trong Ma trận 5 kỹ thuật xử lý xung đột của Thomas-Kilmann (bài giảng Chương 4), hai trục tọa độ dùng để định vị 5 phong cách (Cạnh tranh, Hợp tác, Thỏa hiệp, Né tránh, Nhường nhịn) là hai trục nào?',
    options: [
      'Trục Tính cứng rắn vì mục tiêu của mình (Assertiveness) và Trục Tính hợp tác với bên kia (Cooperativeness).',
      'Trục Chi phí thực tế đã chi tiêu (Actual Cost) và Trục Tiến độ ngân sách kế hoạch ban đầu (Planned Value).',
      'Trục Xác suất xảy ra biến cố rủi ro (Probability) và Trục Mức độ thiệt hại tài chính dự kiến (Cost Impact).',
      'Trục Quy mô số lượng nhân sự nhóm (Group Size) và Trục Tuổi đời hoạt động của doanh nghiệp (Company Age).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - 2 trục của Ma trận giải quyết xung đột):
Mô hình Thomas-Kilmann xây dựng trên 2 chiều hành vi:
1. Assertiveness (Tính cứng rắn / Quyết đoán): mức độ một người nỗ lực thỏa mãn mối quan tâm/mục tiêu của chính bên mình.
2. Cooperativeness (Tính hợp tác): mức độ một người nỗ lực thỏa mãn mối quan tâm của phía bên kia.
✅ Giải thích đáp án đúng: Trục Cứng rắn/Quyết đoán (Assertiveness) và Trục Hợp tác (Cooperativeness).
⚠️ Lưu ý bẫy thi: Nhớ tọa độ 5 điểm: Cao-Cao = Hợp tác (Collaborating); Cao-Thấp = Cạnh tranh (Competing); Thấp-Cao = Nhường nhịn (Accommodating); Thấp-Thấp = Né tránh (Avoiding); Giữa-Giữa = Thỏa hiệp (Compromising).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Theo chuẩn PMBOK và bài giảng Chương 4, kỹ thuật giải quyết xung đột nào hướng tới giải pháp Thắng – Thắng (Win-Win) bền vững lâu dài và thường mang lại lựa chọn tốt nhất cho người Quản lý dự án?',
    options: [
      'Hợp tác giải quyết vấn đề (Collaborating / Problem-solving).',
      'Né tránh rút lui bỏ mặc vấn đề (Avoiding / Total Withdrawal).',
      'Áp đặt mệnh lệnh một chiều Thắng – Thua (Competing / Forcing).',
      'Xoa dịu bề mặt bỏ qua gốc rễ (Accommodating / Smoothing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 & Đề thi chuẩn IS208 - Best Conflict Resolution Technique):
Hợp tác / Giải quyết vấn đề (Collaborating, trong PMBOK còn gọi là Confrontation / Problem-solving) nhìn thẳng vào gốc rễ bất đồng trên tinh thần cởi mở, dựa trên dữ kiện khách quan để tìm phương án Win-Win làm hài lòng cả đôi bên và bảo vệ lợi ích dự án.
✅ Giải thích đáp án đúng: Hợp tác / Giải quyết vấn đề (Collaborating / Problem-solving).
⚠️ Lưu ý bẫy thi: Từ tiếng Anh "Confrontation" trong PMBOK mang nghĩa tích cực là "đương đầu trực diện với VẤN ĐỀ để cùng giải quyết" (= Problem-solving), không phải cãi lộn công kích cá nhân!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong phương pháp giao tiếp quyết đoán 4 bước DESC được giảng dạy ở cuối bài giảng Chương 4, bốn chữ cái D – E – S – C lần lượt đại diện cho bốn bước tiếng Anh nào?',
    options: [
      'Describe (Mô tả việc), Explain (Giải thích tác động), Specify (Đề xuất cụ thể), Choose (Nêu hệ quả).',
      'Design (Thiết kế mẫu), Execute (Thực thi mã nguồn), Stop (Tạm dừng máy chủ), Close (Đóng hợp đồng).',
      'Delete (Xóa dữ liệu lỗi), Export (Xuất báo cáo tuần), Send (Gửi thư điện tử), Copy (Sao lưu dự phòng).',
      'Demand (Ra yêu sách cứng), Enforce (Cưỡng chế kỷ luật), Scold (Khiển trách nặng lời), Cut (Cắt tiền thưởng).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Kịch bản giao tiếp quyết đoán DESC):
4 bước chuẩn của công thức DESC (Sharon & Gordon Bower):
- D = Describe: mô tả khách quan, cụ thể hành vi/tình huống thực tế;
- E = Explain: giải thích ảnh hưởng của hành vi đó tới công việc/nhóm và cảm nhận của mình;
- S = Specify: nêu rõ sự thay đổi hoặc hành động cụ thể mong muốn;
- C = Choose: chỉ rõ kết quả tích cực nếu thực hiện (và hệ quả nếu không).
✅ Giải thích đáp án đúng: Describe, Explain, Specify, Choose.
⚠️ Lưu ý bẫy thi: Học thuộc đúng 4 từ khóa D-E-S-C của Slide 4 vì đây là kiến thức đặc trưng rất riêng của học phần QLDA CNTT tại trường.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Khi dự án vừa hoàn thành nghiệm thu và đội ngũ chuẩn bị tổng kết, bàn giao công việc để giải tán hoặc chuyển sang dự án mới, nhóm đang bước vào giai đoạn thứ mấy và có tên gọi là gì trong mô hình Tuckman?',
    options: [
      'Giai đoạn 5: Điều chỉnh / Giải tán (Adjourning).',
      'Giai đoạn 1: Hình thành ban đầu (Forming).',
      'Giai đoạn 2: Xung đột nội bộ (Storming).',
      'Giai đoạn 3: Bình thường hóa quy chuẩn (Norming).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Giai đoạn Adjourning của Tuckman):
Adjourning (giai đoạn thứ 5 cuối cùng của mô hình Tuckman, đôi khi gọi là Mourning) diễn ra khi công việc dự án hoàn tất, nhóm đóng gói kết quả, ghi nhận thành tựu và chia tay để nhận nhiệm vụ mới.
✅ Giải thích đáp án đúng: Giai đoạn 5 – Điều chỉnh / Giải tán (Adjourning).
⚠️ Lưu ý bẫy thi: Ở pha Adjourning, PM cần chú ý ghi nhận đóng góp, viết đánh giá năng lực và hỗ trợ tâm lý chuyển tiếp cho các thành viên.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Trong mô hình tổ chức Ma trận mạnh (Strong Matrix Organization), quyền quyết định điều phối công việc và ngân sách dự án tập trung chủ yếu vào vai trò nào?',
    options: [
      'Người quản lý dự án (Project Manager).',
      'Nhân viên thực tập thử việc (Intern).',
      'Trưởng phòng hành chính văn thư (Office Clerk).',
      'Nhà cung cấp văn phòng phẩm bên ngoài (Vendor).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 & PMBOK - Weak vs Balanced vs Strong Matrix):
- Weak Matrix (Ma trận yếu): quyền lực nghiêng về Functional Manager.
- Balanced Matrix (Ma trận cân bằng): chia sẻ quyền lực ngang nhau.
- Strong Matrix (Ma trận mạnh): có đội ngũ PM chuyên nghiệp toàn thời gian (thường trực thuộc PMO), quyền quyết định dự án và ngân sách nghiêng mạnh về **Project Manager**.
✅ Giải thích đáp án đúng: Người quản lý dự án (Project Manager).
⚠️ Lưu ý bẫy thi: Ngược lại, nếu đề hỏi "Ma trận yếu (Weak Matrix) quyền lực thuộc về ai?" thì chọn Quản lý chức năng (Functional Manager).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Trong Ma trận RACI, hai vai trò C (Consulted) và I (Informed) khác nhau cơ bản nhất ở chiều hướng giao tiếp như thế nào?',
    options: [
      'C là giao tiếp tham vấn HAI CHIỀU trước quyết định, còn I là thông báo MỘT CHIỀU sau khi đã quyết định.',
      'C (Consulted) là người trực tiếp ngồi viết toàn bộ mã nguồn, còn I (Informed) là người duy nhất có quyền ký duyệt giải ngân vốn.',
      'C (Consulted) chỉ nhận bản tin tự động một chiều, còn I (Informed) bắt buộc phải tham gia tranh luận hai chiều trong mọi cuộc họp.',
      'C và I hoàn toàn không có bất kỳ sự khác biệt nào về chiều hướng hay thời điểm trao đổi thông tin.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phân biệt C vs I trong RACI):
- Consulted (C): chuyên gia SME hoặc bên liên quan cần được hỏi ý kiến đóng góp đầu vào TRƯỚC khi chốt -> truyền thông **2 chiều** (Two-way communication).
- Informed (I): bên liên quan chỉ cần được cập nhật tiến độ/quyết định SAU khi đã chốt -> truyền thông **1 chiều** (One-way communication).
✅ Giải thích đáp án đúng: C = tham vấn 2 chiều trước quyết định; I = thông báo 1 chiều sau quyết định.
⚠️ Lưu ý bẫy thi: Gán quá nhiều chữ C không cần thiết sẽ làm chậm tốc độ ra quyết định của dự án do phải chờ họp hỏi ý kiến quá nhiều người.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Chuỗi nghiên cứu nổi tiếng tiến hành từ năm 1927 đến 1932 của Elton Mayo đặt nền móng cho tâm lý học quản trị và tạo động lực nhóm trong bài giảng Chương 4 mang tên là gì?',
    options: [
      'Thực nghiệm nhà máy Hawthorne (Hawthorne Studies).',
      'Chương trình tên lửa tàu ngầm hạt nhân Polaris.',
      'Dự án phóng vệ tinh thăm dò sao Kim năm 1978.',
      'Hội nghị kỹ thuật công nghệ phần mềm NATO 1968.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Thực nghiệm nhà máy Hawthorne):
Chuỗi thực nghiệm tại nhà máy Hawthorne Works (1927–1932) do Elton Mayo và cộng sự tiến hành đã khám phá ra "Hiệu ứng Hawthorne", chứng minh vai trò to lớn của sự quan tâm xã hội, thái độ lãnh đạo và chuẩn mực nhóm đối với động lực làm việc.
✅ Giải thích đáp án đúng: Thực nghiệm nhà máy Hawthorne (Hawthorne Studies).
⚠️ Lưu ý bẫy thi: Polaris gắn với PERT; NATO 1968 và vệ tinh sao Kim 1978 gắn với lịch sử Khủng hoảng phần mềm môn CNPM.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Theo Thuyết X của Douglas McGregor, người quản lý mang định kiến truyền thống tiêu cực thường giả định như thế nào về thái độ tự nhiên của nhân viên đối với công việc?',
    options: [
      'Con người vốn ghét làm việc và né trách nhiệm nên phải bị ép buộc, kiểm soát chặt và đe dọa phạt.',
      'Con người luôn đam mê cống hiến tự giác như một trò chơi giải trí và không cần bất kỳ sự giám sát nào.',
      'Mọi nhân viên đều chủ động xin nhận thêm trách nhiệm khó mà không cần quan tâm đến sự an toàn hay tiền lương.',
      'Khả năng sáng tạo giải quyết vấn đề phân bố rộng rãi ở mọi nhân viên và luôn được phát huy tối đa.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Giả định của Thuyết X):
Thuyết X đại diện cho góc nhìn quản lý kiểu cũ ("cây gậy"): coi nhân viên bẩm sinh lười biếng, thiếu tham vọng, ghét sự thay đổi và né tránh trách nhiệm -> dẫn tới kiểm soát cưỡng chế.
✅ Giải thích đáp án đúng: Giả định con người ghét làm việc, né trách nhiệm, phải ép buộc/kiểm soát chặt.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại đều là các giả định tích cực của Thuyết Y!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong Học thuyết Kỳ vọng của Victor Vroom trình bày ở bài giảng Chương 4, mức độ Động lực làm việc của một cá nhân tỷ lệ thuận với tích số của hai yếu tố cốt lõi nào?',
    options: [
      'Cơ hội/Kỳ vọng đạt thành công nhân với Sự hấp dẫn/Giá trị của mục tiêu phần thưởng.',
      'Số năm thâm niên làm việc tại công ty nhân với Khoảng cách từ nhà đến văn phòng dự án.',
      'Tổng số kênh giao tiếp trong nhóm nhân với Độ lệch chuẩn thời lượng của sơ đồ mạng PERT.',
      'Chi phí thực tế đã chi tiêu (AC) nhân với Quỹ dự phòng quản lý của Nhà tài trợ dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Công thức Thuyết Kỳ vọng Vroom):
Slide Chương 4 nêu trực quan công thức Vroom:
Động lực = (Cơ hội thành công / Kỳ vọng đạt mục tiêu) × (Sự hấp dẫn / Giá trị phần thưởng của mục tiêu).
✅ Giải thích đáp án đúng: Cơ hội thành công × Sự hấp dẫn của mục tiêu phần thưởng.
⚠️ Lưu ý bẫy thi: Nhớ bản chất phép NHÂN của công thức Vroom để suy luận cả câu lý thuyết lẫn câu tình huống.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Trong Tháp nhu cầu 5 bậc của Maslow, việc doanh nghiệp tổ chức các buổi sinh hoạt câu lạc bộ, gắn kết đồng đội (team-building) và xây dựng môi trường đồng nghiệp thân thiện giúp đáp ứng trực tiếp bậc nhu cầu nào?',
    options: [
      'Bậc 3: Nhu cầu Xã hội / Thuộc về tập thể (Social / Belongingness Needs).',
      'Bậc 1: Nhu cầu Sinh lý tồn tại cơ bản (Physiological Needs).',
      'Bậc 2: Nhu cầu An toàn thân thể và bảo hiểm (Safety Needs).',
      'Bậc 5: Nhu cầu Tự hiện thực hóa tiềm năng tối đa (Self-actualization).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Ứng dụng Tháp Maslow trong QLDA):
- Lương đủ ăn mặc ở -> Bậc 1 (Sinh lý);
- Hợp đồng lao động ổn định, bảo hiểm, an toàn -> Bậc 2 (An toàn);
- Giao lưu đồng đội, cảm giác được chấp nhận thuộc về một tập thể gắn bó -> Bậc 3 (Xã hội);
- Vinh danh khen thưởng, thăng chức -> Bậc 4 (Được tôn trọng);
- Trao bài toán thách thức sáng tạo phát huy hết tài năng -> Bậc 5 (Tự thể hiện).
✅ Giải thích đáp án đúng: Bậc 3 – Nhu cầu Xã hội / Thuộc về tập thể.
⚠️ Lưu ý bẫy thi: Ánh xạ đúng từng chính sách đãi ngộ/lãnh đạo vào 5 bậc tháp Maslow là dạng câu hỏi rất quen thuộc khi thi.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Phong cách xử lý xung đột nào có mức độ Cứng rắn THẤP và mức độ Hợp tác cũng THẤP, biểu hiện qua việc trì hoãn, rút lui hoặc tạm thời làm ngơ không đối diện với cuộc tranh chấp?',
    options: [
      'Né tránh (Avoiding / Withdrawal).',
      'Hợp tác (Collaborating / Problem-solving).',
      'Cạnh tranh (Competing / Forcing).',
      'Nhường nhịn (Accommodating / Smoothing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phong cách Né tránh / Avoiding):
Tại góc dưới bên trái của ma trận xung đột (Assertiveness Thấp + Cooperativeness Thấp), cá nhân không bảo vệ mục tiêu của mình và cũng không hỗ trợ bên kia giải quyết vấn đề -> gọi là Né tránh / Rút lui (Avoiding / Withdrawal).
✅ Giải thích đáp án đúng: Né tránh (Avoiding / Withdrawal).
⚠️ Lưu ý bẫy thi: Avoiding chỉ tạm hữu ích khi vấn đề quá nhỏ nhặt hoặc hai bên đang quá nóng giận cần thời gian "hạ nhiệt" trước khi quay lại bàn đàm phán.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1005,
    questionText: 'Phong cách xử lý xung đột nào đặt mối quan hệ hòa thuận lên trên mục tiêu cá nhân (Cứng rắn THẤP nhưng Hợp tác CAO), sẵn sàng nhún nhường chấp nhận theo ý bên kia khi nhận thấy mình sai hoặc vấn đề đó quan trọng với đồng đội hơn nhiều?',
    options: [
      'Nhường nhịn / Chấp nhận (Accommodating / Smoothing).',
      'Cạnh tranh / Thống trị áp đặt (Competing / Forcing).',
      'Né tránh / Bỏ mặc cả hai bên (Avoiding / Withdrawal).',
      'Đấu tranh đối đầu gay gắt (Aggressive Confronting).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Phong cách Phục tùng / Chấp nhận / Accommodating):
Ở góc Cứng rắn THẤP + Hợp tác CAO, một bên chủ động nhường bước để thỏa mãn mối quan tâm của bên kia nhằm giữ gìn thiện chí hợp tác lâu dài (hợp lý khi mình nhận ra mình chưa đúng, hoặc chuyện đó nhỏ với mình nhưng lại rất lớn với đối tác).
✅ Giải thích đáp án đúng: Nhường nhịn / Phục tùng / Chấp nhận (Accommodating / Smoothing).
⚠️ Lưu ý bẫy thi: Trong slide tiếng Việt của học phần, thuật ngữ này được dịch là "Phục tùng / Chấp nhận" (đối lập chéo góc với "Cạnh tranh / Thống trị").`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Nhóm quy trình nào trong 5 nhóm quy trình quản lý dự án tiêu tốn tỷ trọng ngân sách lớn nhất và huy động số lượng nguồn nhân lực đông đảo nhất để trực tiếp tạo ra các sản phẩm bàn giao?',
    options: [
      'Nhóm quy trình Thực thi / Triển khai (Executing).',
      'Nhóm quy trình Khởi tạo ban đầu (Initiating).',
      'Nhóm quy trình Kết thúc đóng dự án (Closing).',
      'Nhóm quy trình Lựa chọn danh mục tiền dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 4 - Đặc trưng giai đoạn Thực thi):
Giai đoạn Thực thi (Executing) là lúc toàn bộ đội ngũ kỹ sư, nhà thầu, mua sắm hạ tầng và đảm bảo chất lượng vận hành để biến bản kế hoạch thành sản phẩm thực tế -> luôn chiếm phần lớn nhất về ngân sách chi tiêu (phần dốc đứng nhất của S-Curve) và nhân lực.
✅ Giải thích đáp án đúng: Nhóm quy trình Thực thi / Triển khai (Executing).
⚠️ Lưu ý bẫy thi: Planning tốn công tư duy lập kế hoạch, nhưng Executing mới là pha tiêu thụ tài chính và nhân công lớn nhất.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Động lực xuất phát từ các phần thưởng hoặc chế tài bên ngoài bản thân công việc như tiền lương, tiền thưởng nóng, thăng chức hoặc kỷ luật trừ lương được phân loại là gì?',
    options: [
      'Ngoại động lực (Extrinsic Motivation).',
      'Nội động lực (Intrinsic Motivation).',
      'Chuẩn mực ngầm (Informal Norm).',
      'Độ trễ tự do (Free Float).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Extrinsic Motivation):
Extrinsic Motivation (Ngoại động lực) bắt nguồn từ các tác nhân kích thích bên ngoài (tiền bạc, danh hiệu, phần thưởng vật chất hoặc sự né tránh hình phạt).
✅ Giải thích đáp án đúng: Ngoại động lực (Extrinsic Motivation).
⚠️ Lưu ý bẫy thi: Phân biệt nhanh bằng tiếp đầu ngữ tiếng Anh: "In-" (Intrinsic) = Bên trong; "Ex-" (Extrinsic) = Bên ngoài!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Theo mô hình Tuckman, ở giai đoạn nào đội ngũ dự án đã đạt tới sự ăn ý, tin tưởng lẫn nhau cao độ, tự chủ phối hợp giải quyết công việc trơn tru với hiệu suất đỉnh cao mà ít cần sự can thiệp chỉ đạo sát sao của PM?',
    options: [
      'Giai đoạn Hiệu quả (Performing).',
      'Giai đoạn Hình thành (Forming).',
      'Giai đoạn Xung đột (Storming).',
      'Giai đoạn Giải tán (Adjourning).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Giai đoạn Performing của Tuckman):
Ở giai đoạn Performing (thứ 4), cấu trúc và quy chuẩn nhóm đã hoàn toàn chín muồi; toàn bộ năng lượng của nhóm dồn vào thực thi mục tiêu chung với năng suất cao nhất, PM chuyển sang vai trò trao quyền (delegating) và gỡ rào cản bên ngoài.
✅ Giải thích đáp án đúng: Giai đoạn Hiệu quả (Performing).
⚠️ Lưu ý bẫy thi: Không phải mọi nhóm đều tự động lên tới Performing — nếu kẹt ở Storming mà không hóa giải được mâu thuẫn, nhóm sẽ giậm chân ở hiệu suất thấp.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 985,
    questionText: 'Trong mô hình tổ chức nào dưới đây các nhân viên chỉ có duy nhất một cấp trên trực tiếp là Trưởng phòng chuyên môn (như Trưởng phòng Kỹ thuật, Trưởng phòng Kế toán), còn người điều phối dự án có rất ít hoặc hầu như không có thẩm quyền chính thức?',
    options: [
      'Mô hình tổ chức theo Chức năng (Functional Organization).',
      'Mô hình tổ chức Dự án thuần túy (Pure-Project Organization).',
      'Mô hình tổ chức Ma trận mạnh (Strong Matrix Organization).',
      'Mô hình tổ chức Văn phòng PMO Chỉ đạo (Directive PMO).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Functional Organization):
Trong Functional Organization (cơ cấu hình cây truyền thống chia theo chuyên môn sâu), mỗi nhân viên có đúng 1 sếp chuyên môn trực tiếp; các công việc dự án được chia về từng phòng tự làm phần mình nên quyền hạn của PM là thấp nhất.
✅ Giải thích đáp án đúng: Mô hình tổ chức theo Chức năng (Functional Organization).
⚠️ Lưu ý bẫy thi: Ưu điểm của Functional là lộ trình phát triển chuyên môn sâu rõ ràng và chỉ có 1 sếp; nhược điểm là phối hợp liên phòng ban chậm chạp.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Hành động người Quản lý dự án can thiệp quá sâu, đứng kè kè kiểm soát từng thao tác vụn vặt và không cho phép các kỹ sư có chuyên môn bất kỳ không gian chủ động nào trong cách thực hiện công việc được gọi bằng thuật ngữ nào?',
    options: [
      'Quản lý vi mô (Micromanagement).',
      'Lãnh đạo phục vụ (Servant Leadership).',
      'Trao quyền tự chủ (Empowerment).',
      'Đào tạo chéo kỹ năng (Cross-training).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 - Don't micro-manage):
Micromanagement (Quản lý vi mô) là thói quen kiểm soát thái quá đến từng chi tiết nhỏ nhặt, làm triệt tiêu sự chủ động, gây ức chế tâm lý cho kỹ sư và là điều bài giảng Chương 4 khuyên PM phải tuyệt đối tránh ("Don't micro-manage").
✅ Giải thích đáp án đúng: Quản lý vi mô (Micromanagement).
⚠️ Lưu ý bẫy thi: Ngược lại hoàn toàn với Micromanagement là Empowerment (Trao quyền) và Servant Leadership (Lãnh đạo phục vụ).`
  }
];
