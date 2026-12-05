// Chuyên đề SE4: Thiết kế phần mềm, Kiến trúc & Giao diện người dùng (Slide SE4-Thiet_ke_phan_mem-New.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: 'Hãy sắp xếp ĐẦY ĐỦ 7 mức Độ gắn kết nội tại của mô-đun (Cohesion) theo đúng thứ tự từ TỆ NHẤT (gắn kết yếu nhất, cần tránh) đến TỐT NHẤT (gắn kết cao nhất, lý tưởng) theo bài giảng Thiết kế phần mềm SE4:',
    options: [
      'Functional < Sequential < Communicational < Procedural < Temporal < Logical < Coincidental',
      'Coincidental (Ngẫu nhiên) < Logical (Lô-gíc) < Temporal (Thời điểm) < Procedural (Thủ tục) < Communicational (Truyền thông) < Sequential (Tuần tự) < Functional (Chức năng)',
      'Coincidental < Temporal < Logical < Communicational < Procedural < Sequential < Functional',
      'Content < Common < Control < Stamp < Data < Sequential < Functional'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Thang đo 7 mức COHESION từ Thấp (Xấu) → Cao (Tốt nhất) bắt buộc thuộc lòng khi thi SE4:
1. Coincidental (Ngẫu nhiên — TỆ NHẤT): Gom các lệnh chẳng liên quan gì vào chung 1 hàm chỉ cho tiện.
2. Logical (Lô-gíc): Gom các chức năng cùng thể loại (vd \`inputAll(flag)\` nhập từ chuột/phím/file tùy cờ \`flag\`).
3. Temporal (Thời điểm): Gom các việc khác nhau nhưng cần chạy CÙNG MỘT LÚC (vd \`initSystem()\`: mở file log + xóa màn hình + khởi tạo biến đếm).
4. Procedural (Thủ tục): Các bước bắt buộc chạy theo thứ tự lưu đồ điều khiển nhưng thao tác trên dữ liệu khác nhau.
5. Communicational (Truyền thông): Nhiều thao tác cùng đọc/ghi trên CÙNG MỘT tập dữ liệu vào/ra.
6. Sequential (Tuần tự): Đầu ra (Output) của phần tử trước là Đầu vào (Input) trực tiếp của phần tử kế tiếp như dây chuyền.
7. Functional (Chức năng — TỐT NHẤT): Mọi phần tử cùng phối hợp thực hiện TRỌN VẸN ĐÚNG MỘT nhiệm vụ duy nhất!
⚠️ Lưu ý tránh bẫy: Content/Common/Control/Stamp/Data là các mức của Coupling (Ghép nối), không phải Cohesion!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Hãy sắp xếp 5 mức Độ ghép nối giữa các mô-đun (Coupling) theo đúng thứ tự từ TỐT NHẤT (lỏng lẻo nhất, dễ bảo trì nhất) đến XẤU NHẤT (chặt chẽ nhất, nguy hiểm nhất) theo bài giảng SE4:',
    options: [
      'Content (Nội dung) → Common (Chung) → Control (Điều khiển) → Stamp (Nhãn/Cấu trúc) → Data (Dữ liệu)',
      'Data (Dữ liệu — tốt nhất) → Stamp (Nhãn/Cấu trúc) → Control (Điều khiển) → Common (Chung/Toàn cục) → Content (Nội dung — xấu nhất)',
      'Stamp → Data → Common → Control → Content',
      'Functional → Sequential → Control → Common → Coincidental'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Thang đo 5 mức COUPLING từ Lỏng/Tốt nhất → Chặt/Xấu nhất (ngoài mức No direct coupling):
1. Data Coupling (Ghép nối Dữ liệu — TỐT NHẤT): Chỉ truyền qua tham số đúng các giá trị dữ liệu nguyên tố mà mô-đun con thực sự cần dùng.
2. Stamp Coupling (Ghép nối Nhãn / Bản ghi): Truyền nguyên cả một cấu trúc \`struct / Object\` lớn trong khi mô-đun con chỉ cần 1–2 trường bên trong (làm lộ dữ liệu thừa và phụ thuộc vào định dạng bản ghi!).
3. Control Coupling (Ghép nối Điều khiển): Mô-đun A truyền một biến cờ điều khiển (\`flag / mode\`) để ra lệnh cho nhánh \`if/switch\` bên trong mô-đun B phải chạy như thế nào.
4. Common Coupling (Ghép nối Chung): Nhiều mô-đun cùng truy cập/sửa đổi chung một vùng dữ liệu/biến toàn cục (\`Global variables\`).
5. Content Coupling (Ghép nối Nội dung — XẤU NHẤT): Mô-đun A thọc sâu sửa trực tiếp biến cục bộ/mã lệnh của mô-đun B hoặc nhảy \`goto\` vào giữa thân mô-đun B!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Xét hai tình huống thiết kế thực tế sau:\n• Tình huống 1: Hàm `tinhPhiGiaoHang(DonHang dh)` nhận vào nguyên đối tượng `DonHang` (chứa 25 thuộc tính khách hàng, giỏ hàng, thẻ tín dụng...), dù bên trong hàm chỉ đọc duy nhất trường `dh.khoangCachKm`.\n• Tình huống 2: Mô-đun `KhoiTaoUngDung()` thực hiện lần lượt: kết nối CSDL, nạp tệp cấu hình ngôn ngữ, xóa thư mục tạm và bật bộ đếm giờ lúc chương trình vừa khởi động.\nHãy xác định ĐÚNG loại Coupling của Tình huống 1 và loại Cohesion của Tình huống 2!',
    options: [
      'Tình huống 1 là Data Coupling; Tình huống 2 là Functional Cohesion.',
      'Tình huống 1 là Stamp Coupling (Ghép nối nhãn/cấu trúc); Tình huống 2 là Temporal Cohesion (Gắn kết thời điểm).',
      'Tình huống 1 là Content Coupling; Tình huống 2 là Sequential Cohesion.',
      'Tình huống 1 là Control Coupling; Tình huống 2 là Coincidental Cohesion.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Phân tích tình huống vận dụng rất hay gặp trong đề thi cuối kỳ CNPM:
1. Tình huống 1: Hàm chỉ cần con số \`khoangCachKm\` nhưng lại truyền cả bản ghi \`DonHang\` -> chính xác là **Stamp Coupling**! (Để tối ưu thành **Data Coupling**, nên đổi chữ ký hàm thành \`tinhPhiGiaoHang(double khoangCachKm)\`).
2. Tình huống 2: Các công việc mở DB, đọc config, xóa file tạm không truyền dữ liệu nối tiếp cho nhau, nhưng được gom chung vì ĐỀU CẦN CHẠY TẠI CÙNG MỘT THỜI ĐIỂM (lúc khởi động app, hoặc lúc tắt app/xử lý lỗi) -> chính xác là **Temporal Cohesion**!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Theo bài giảng SE4 về lý thuyết Mô-đun hóa, nếu gọi `C(P)` là độ phức tạp nhận thức của bài toán `P` và `E(P)` là công sức (Effort) giải quyết nó thì khi gộp hai bài toán `P1, P2` ta có `C(P1 + P2) > C(P1) + C(P2)` dẫn tới `E(P1 + P2) > E(P1) + E(P2)`. Tuy nhiên, nhìn trên đồ thị tổng chi phí theo số lượng mô-đun, điều gì xảy ra nếu ta chia hệ thống thành QUÁ NHIỀU mô-đun siêu nhỏ?',
    options: [
      'Tổng chi phí phần mềm giảm dần tiến về 0 khi số lượng mô-đun tiến ra vô cùng.',
      'Chi phí phát triển từng mô-đun riêng lẻ giảm xuống, NHƯNG chi phí giao tiếp và tích hợp giữa các mô-đun (Integration & Interface cost) lại tăng vọt khiến đường tổng chi phí đi lên trở lại (tạo đồ thị hình chữ U có một vùng "Số lượng mô-đun tối ưu").',
      'Số lượng mô-đun không ảnh hưởng gì đến công sức phát triển và tích hợp.',
      'Chia càng ít mô-đun (gộp hết vào 1 hàm duy nhất) thì tổng chi phí luôn thấp nhất.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô-đun hóa & Đường cong chữ U chi phí tối ưu - SE4):
- Nhờ bất đẳng thức \`E(P1 + P2) > E(P1) + E(P2)\` ("Chia để trị"), ban đầu khi tăng số mô-đun thì công sức viết từng mô-đun giảm mạnh.
- NHƯNG mỗi mô-đun sinh thêm giao diện gọi hàm, truyền tham số và kiểm thử tích hợp -> đường "Chi phí tích hợp mô-đun" tăng dần theo số mô-đun.
- Cộng hai đường lại ta thu được **Đường cong tổng chi phí hình chữ U**, đáy chữ U chính là vùng **Số mô-đun tối ưu (Optimal number of modules M*)** — không quá to cồng kềnh mà cũng không chia vụn quá mức!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Trong Mô hình Kiến trúc `4 + 1 Khung nhìn` (4+1 View Model của Philippe Kruchten) được giảng dạy ở Chương 4, hãy ghép nối chính xác nhiệm vụ của từng khung nhìn kiến trúc:',
    options: [
      'Logical View mô tả phần cứng mạng; Physical View mô tả sơ đồ lớp OOP; Development View mô tả tiến trình đa luồng.',
      'Logical View (cấu trúc lớp/đối tượng phục vụ chức năng) | Process View (đồng thời, đa luồng, hiệu năng lúc chạy) | Development View (tổ chức phân hệ, gói package/module trong môi trường lập trình) | Physical View (ánh xạ phần mềm lên nút phần cứng/mạng vật lý) | +1 Scenarios / Use Cases (kịch bản gắn kết và kiểm chứng cả 4 khung nhìn trên).',
      'Mô hình 4+1 gồm 4 pha của RUP cộng thêm 1 pha Bảo trì.',
      'Development View dùng để chỉ cách phân bố máy chủ cơ sở dữ liệu trên các châu lục.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo nhớ nhanh Mô hình 4+1 Views (Kruchten) để không bao giờ dính bẫy đề thi:
• Logical View (Khung nhìn Lô-gíc): Trừu tượng hóa đối tượng/lớp đáp ứng yêu cầu chức năng (Class/Object diagram).
• Process View (Khung nhìn Tiến trình): Tương tác lúc chạy (Runtime), luồng đồng thời, đồng bộ hóa, thông lượng.
• Development View (Khung nhìn Phát triển): Tổ chức tệp mã nguồn, thư viện, package/component cho lập trình viên quản lý build.
• Physical / Deployment View (Khung nhìn Vật lý): Phần mềm triển khai lên máy chủ, thiết bị mạng nào (Deployment diagram).
• +1 Use Case / Scenarios: Các ca sử dụng cốt lõi đóng vai trò chất keo kết dính 4 khung nhìn.
⚠️ Bẫy rất hay gặp: Nói Development View biểu diễn phân bố trên mạng vật lý -> SAI (đó là Physical View)!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Khi thiết kế kiến trúc phần mềm để đáp ứng các Yêu cầu phi chức năng đối lập nhau (Hiệu suất, Khả năng bảo trì, Bảo mật, An toàn, Tính khả dụng), chiến lược kiến trúc nào sau đây là ĐÚNG theo bài giảng SE4?',
    options: [
      'Để tăng Hiệu suất (Performance) nên chia hệ thống thành thật nhiều thành phần hạt mịn phân tán qua mạng; còn để dễ Bảo trì (Maintainability) nên gom hết vào một khối hạt thô duy nhất.',
      'Để tối ưu Hiệu suất (Performance): cục bộ hóa các xử lý quan trọng vào ít thành phần hạt thô (Coarse-grained) nhằm giảm giao tiếp mạng; ngược lại để tối ưu Khả năng bảo trì (Maintainability): tách thành các thành phần hạt mịn (Fine-grained) độc lập dễ thay thế; còn để tối ưu Bảo mật (Security): dùng kiến trúc phân lớp đặt tài sản nhạy cảm nhất ở lớp trong cùng.',
      'Để tăng Tính khả dụng (Availability) thì phải loại bỏ mọi thành phần dự phòng dư thừa.',
      'Kiến trúc phần mềm hoàn toàn không ảnh hưởng đến Hiệu suất hay Bảo mật.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Bảng tóm tắt vàng "Kiến trúc ↔ Thuộc tính phi chức năng" (Slide Kiến trúc hệ thống - SE4):
1. Hiệu suất (Performance): Gom xử lý tới hạn vào ít thành phần hạt thô (Coarse-grained) để GIẢM truyền thông liên tiến trình/mạng!
2. Bảo trì (Maintainability): Dùng các thành phần hạt mịn (Fine-grained), tự chứa, ít phụ thuộc để dễ sửa/thay thế -> XUNG ĐỘT trực tiếp với Hiệu suất!
3. Bảo mật (Security): Kiến trúc phân lớp đồng tâm (Layered protection) — dữ liệu tối mật đặt ở lớp lõi sâu nhất có nhiều tầng kiểm tra quyền bọc ngoài.
4. An toàn (Safety): Cô lập các thao tác liên quan an toàn sinh mạng vào một số ít hệ con chuyên biệt để giảm chi phí thẩm định an toàn.
5. Khả dụng / Sẵn sàng (Availability): Bố trí các thành phần dư thừa (Redundant components / Fault tolerance) để chuyển mạch dự phòng nóng mà không dừng hệ thống.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Khi lựa chọn trong 5 Mẫu kiến trúc kinh điển (`MVC`, `Layered`, `Repository`, `Client-Server`, `Pipe and Filter`), tại sao mẫu `Pipe and Filter` (Ống dẫn và Bộ lọc) là lựa chọn hoàn hảo cho Trình biên dịch (Compiler) hoặc hệ thống xử lý hóa đơn theo lô, nhưng lại KHÔNG phù hợp cho hệ thống giao diện tương tác thời gian thực (Interactive GUI)?',
    options: [
      'Vì `Pipe and Filter` bắt buộc mọi bộ lọc phải truy cập chung vào một bảng cơ sở dữ liệu duy nhất.',
      'Vì `Pipe and Filter` biến đổi luồng dữ liệu một chiều tuần tự qua các bộ lọc độc lập (`Phân tích từ vựng → Cú pháp → Ngữ nghĩa → Sinh mã`), không duy trì trạng thái hiển thị chung và rất khó xử lý các sự kiện tương tác người dùng bất đồng bộ đòi hỏi phản hồi tức thời cũng như phải thống nhất định dạng truyền dữ liệu giữa các ống.',
      'Vì `Pipe and Filter` không cho phép tái sử dụng bất kỳ bộ lọc nào.',
      'Vì Trình biên dịch bắt buộc dùng kiến trúc `MVC` chứ không dùng được `Pipe and Filter`.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Phân biệt nhanh 5 Mẫu kiến trúc (Architectural Patterns - Slide SE4):
1. MVC (Model-View-Controller): Tách dữ liệu & nghiệp vụ (Model) khỏi hiển thị (View) và điều phối sự kiện (Controller) -> Rất hợp Web / GUI nhiều cách hiển thị dữ liệu!
2. Layered (Phân lớp): Tầng trên chỉ gọi dịch vụ tầng kề dưới -> dễ thay thế từng tầng, hợp bảo mật; nhược: khó giữ tách biệt sạch tuyệt đối và giảm hiệu năng nếu đi qua quá nhiều tầng.
3. Repository (Kho dữ liệu trung tâm): Mọi hệ con trao đổi qua 1 kho chung (vd: bộ công cụ IDE/CASE cùng thao tác cây cú pháp chung) -> dễ chia sẻ dữ liệu lớn; nhược: Kho trung tâm là điểm hỏng duy nhất (Single point of failure) và khó phân tán!
4. Client-Server: Phân tán dịch vụ qua mạng; nhược: mạng là điểm nghẽn và máy chủ dễ quá tải/bị tấn công.
5. Pipe & Filter: Luồng dữ liệu đi qua chuỗi bộ lọc biến đổi (Compiler, Batch processing) -> dễ ghép nối tái sử dụng filter, chạy song song được; nhược: KHÔNG hợp hệ thống tương tác sự kiện GUI!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: 'Một nhóm sinh viên thiết kế ứng dụng đặt vé trực tuyến: khi người dùng lỡ tay bấm nút "Xóa hành trình đang chọn", hệ thống xóa vĩnh viễn toàn bộ dữ liệu đã nhập trong 10 phút mà không có thông báo xác nhận hay nút "Hoàn tác (Undo)", đồng thời ở trang thanh toán người dùng phải tự nhớ mã chuyến bay 12 ký tự từ màn hình trước để gõ lại bằng tay. Thiết kế này đã vi phạm trực tiếp hai Quy tắc vàng nào của Ben Shneiderman?',
    options: [
      'Vi phạm quy tắc "Chỉ dùng giao diện dòng lệnh CLI" và quy tắc "Tăng số lượng màu sắc".',
      'Vi phạm quy tắc "Cho phép đảo ngược hành động dễ dàng (Permit easy reversal of actions)" và quy tắc "Giảm tải trí nhớ ngắn hạn của con người (Reduce short-term memory load)".',
      'Vi phạm quy tắc "Cung cấp phím tắt cho chuyên gia" và quy tắc "Đóng gói hướng đối tượng".',
      'Không vi phạm quy tắc nào vì giúp máy chủ tiết kiệm bộ nhớ tạm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 7/8 Quy tắc vàng thiết kế Giao diện người dùng của Ben Shneiderman & Plaisant (Slide UI Design - SE4):
1. Phấn đấu vì tính nhất quán (Strive for consistency): thuật ngữ, màu sắc, vị trí nút đồng nhất.
2. Đáp ứng tính phổ quát / Cung cấp lối tắt (Shortcuts): phím tắt, macro cho người dùng thành thạo thao tác nhanh.
3. Cung cấp phản hồi thông tin rõ ràng (Offer informative feedback): mọi thao tác đều có phản hồi trực quan tương xứng.
4. Thiết kế hội thoại có điểm kết thúc rõ ràng (Design dialogs to yield closure): có mở đầu – giữa – màn hình xác nhận hoàn tất để người dùng giải phóng tâm trí sang việc mới.
5. Phòng ngừa lỗi & xử lý lỗi đơn giản (Prevent errors & simple error handling): chặn nhập sai (chọn lịch thay vì gõ tay), báo lỗi thân thiện chỉ rõ cách sửa.
6. Cho phép đảo ngược hành động dễ dàng (Permit easy reversal of actions - Undo): giảm lo âu khi khám phá phần mềm! -> Khớp lỗi 1!
7. Giảm tải trí nhớ ngắn hạn (Reduce short-term memory load - quy luật 7±2 mục): giữ thông tin chuyển tiếp giữa các màn hình, nhận diện thay vì bắt nhớ thuộc lòng! -> Khớp lỗi 2!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Trong các nguyên tắc nền tảng về chất lượng Thiết kế phần mềm được nhấn mạnh ở Chương 4, phát biểu nào dưới đây là SAI?',
    options: [
      'Thiết kế không phải là mã nguồn (code), và mã nguồn cũng không phải là bản thiết kế.',
      'Mô hình thiết kế phải cung cấp bức tranh hoàn chỉnh về kiến trúc, dữ liệu, giao diện và thành phần cần thiết để hiện thực hóa các yêu cầu phân tích.',
      'Chất lượng của bản thiết kế CHỈ nên được đem ra đánh giá sau khi toàn bộ mã nguồn đã viết xong và phát sinh sự cố khi chạy.',
      'Thiết kế phần mềm phải hướng tới sự thay đổi (Design for change) để giảm thiểu tác động dây chuyền khi bảo trì.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide Các nguyên tắc Thiết kế phần mềm - Pressman / SE4):
- Thiết kế là cầu nối chuyển từ không gian bài toán (WHAT) sang không gian giải pháp (HOW); thiết kế ở mức trừu tượng cao hơn mã nguồn ("Design is not coding, coding is not design").
- Nguyên tắc sống còn: Chất lượng thiết kế phải được ĐÁNH GIÁ LIÊN TỤC NGAY TRONG KHI ĐANG TẠO BẢN THIẾT KẾ (thông qua Technical Reviews), tuyệt đối KHÔNG đợi đến khi viết code xong hay khi gặp sự cố mới kiểm tra!`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1375,
    questionText: 'Ba mức độ thiết kế phần mềm đi từ tổng thể xuống chi tiết trong bài giảng SE4 bao gồm những mức nào?',
    options: [
      '(1) Thiết kế Kiến trúc (xác định các hệ con/thành phần tổng thể và quan hệ giữa chúng), (2) Thiết kế Mức cao / Giao diện (phân rã hệ con thành các mô-đun và đặc tả giao diện kết nối), và (3) Thiết kế Chi tiết (thiết kế cấu trúc dữ liệu cục bộ và giải thuật bên trong từng mô-đun).',
      '(1) Thiết kế Mạng LAN, (2) Thiết kế Tủ rack máy chủ, (3) Thiết kế Bàn phím.',
      '(1) Kiểm thử đơn vị, (2) Kiểm thử tích hợp, (3) Kiểm thử hệ thống.',
      '(1) Khảo sát, (2) Đấu thầu, (3) Bảo hành.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 mức Thiết kế phần mềm - SE4):
1. Thiết kế Kiến trúc (Architectural Design): Khung xương tổng thể của toàn hệ thống.
2. Thiết kế Mức cao (High-level / Interface Design): Phân rã các phân hệ thành mô-đun, tại bước thiết kế giao diện mỗi mô-đun được nhìn như một "hộp đen" qua đặc tả đầu vào/đầu ra với các tác tử khác.
3. Thiết kế Chi tiết (Detailed Design): Đi vào bên trong hộp đen (cấu trúc dữ liệu chi tiết + thuật toán xử lý).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Trong 6 giai đoạn (hoạt động) của tiến trình Thiết kế phần mềm tổng quát, ở hoạt động "Thiết kế giao diện thành phần" (Interface Design), mỗi thành phần phần mềm được xem xét dưới góc nhìn nào?',
    options: [
      'Như một hộp trắng phơi bày toàn bộ các biến đếm vòng lặp bên trong cho mọi thành phần khác sửa đổi.',
      'Như một "hộp đen" (Black box) chỉ công khai đặc tả rõ ràng các dịch vụ cung cấp/yêu cầu ở biên giao tiếp với các tác tử bên ngoài mà che giấu hoàn toàn cách cài đặt bên trong.',
      'Chỉ là bản vẽ phối cảnh màu sắc logo trang chủ.',
      'Là bước viết kịch bản kiểm thử chấp nhận của khách hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 6 giai đoạn Thiết kế - SE4):
6 hoạt động thiết kế: Thiết kế kiến trúc -> Đặc tả trừu tượng -> Thiết kế giao diện (Interface design between subsystems/modules) -> Thiết kế thành phần -> Thiết kế cấu trúc dữ liệu -> Thiết kế giải thuật.
Khi đặc tả giao diện thành phần đã rõ ràng và chuẩn xác, nhiều lập trình viên có thể phát triển song song phần ruột của các thành phần khác nhau mà không giẫm chân lên nhau!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Khi so sánh hai chiến lược thiết kế: Thiết kế hướng chức năng (Function-Oriented Design) và Thiết kế hướng đối tượng (Object-Oriented Design), điểm khác biệt căn bản nhất về cách quản lý trạng thái dữ liệu là gì?',
    options: [
      'Thiết kế hướng chức năng không có hàm, còn Thiết kế hướng đối tượng không có dữ liệu.',
      'Thiết kế hướng chức năng tập trung phân rã các thao tác xử lý và thường có trạng thái dữ liệu tập trung dùng chung truyền qua các hàm; còn Thiết kế hướng đối tượng xem hệ thống là tập các đối tượng tương tác, mỗi đối tượng ĐÓNG GÓI và ẨN trạng thái dữ liệu riêng bên trong cùng các phương thức của nó.',
      'Thiết kế hướng chức năng luôn dễ bảo trì và tái sử dụng hơn Thiết kế hướng đối tượng cho các hệ thống lớn.',
      'Hai chiến lược hoàn toàn không thể kết hợp trong cùng một hệ thống phần mềm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Chiến lược Thiết kế Hướng chức năng vs Hướng đối tượng - SE4):
- Hướng chức năng: Dữ liệu/trạng thái hệ thống tập trung (shared state), các hàm truyền và biến đổi dữ liệu -> khi cấu trúc dữ liệu trung tâm thay đổi, hàng loạt hàm bị ảnh hưởng.
- Hướng đối tượng (OOD): Phân tán trạng thái vào từng đối tượng độc lập (che giấu thông tin - Information Hiding), giao tiếp bằng truyền thông điệp -> khi đổi cấu trúc dữ liệu nội bộ của 1 lớp, các lớp ngoài không bị ảnh hưởng -> Dễ bảo trì và tái sử dụng cao hơn nhiều!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1315,
    questionText: 'Về chiến lược triển khai phân rã thiết kế từ trên xuống (`Top-down`) so với tích hợp từ dưới lên (`Bottom-up`) trong thực tế kỹ thuật phần mềm hiện đại, nhận định nào sau đây là chính xác nhất?',
    options: [
      'Chỉ được phép dùng thuần túy `Top-down` và cấm dùng lại các thư viện bậc thấp.',
      'Chỉ được phép dùng thuần túy `Bottom-up` mà không cần kiến trúc tổng thể.',
      '`Top-down` giúp định hình rõ khung kiến trúc tổng thể từ yêu cầu bài toán, trong khi `Bottom-up` tận dụng tốt việc tái sử dụng các thành phần/thư viện nền tảng sẵn có; do đó thiết kế thực tế luôn KẾT HỢP cả `Top-down` và `Bottom-up` gặp nhau ở tầng giữa!',
      'Cả hai chiến lược đều chỉ dùng trong giai đoạn bảo trì.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide Top-down vs Bottom-up Design - SE4):
Không dự án thực tế nào thiết kế thuần túy 100% một chiều: Kiến trúc sư đi \`Top-down\` từ bài toán tổng thể xuống phân hệ, đồng thời đi \`Bottom-up\` từ các dịch vụ hạ tầng/thư viện/CSDL tái sử dụng để hai nhánh khớp khít với nhau.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Trong 4 loại Kiến trúc ứng dụng đặc thù (Application Architectures) ở bài giảng SE4, hệ thống rút tiền tự động ATM và đặt vé máy bay trực tuyến (nơi nhiều người dùng gửi yêu cầu đọc/cập nhật CSDL từ xa cần đảm bảo tính toàn vẹn nguyên tử ACID) thuộc loại kiến trúc ứng dụng nào và gồm các tầng xử lý chuẩn nào?',
    options: [
      'Hệ thống xử lý theo lô (Batch processing) — gom cuối tháng mới trừ tiền.',
      'Hệ thống xử lý giao dịch (Transaction Processing System) — luồng kiến trúc chuẩn gồm: Xử lý vào/ra (I/O Processing) → Lô-gíc ứng dụng (Application Logic) → Bộ quản lý giao dịch (Transaction Manager) → Cơ sở dữ liệu (Database).',
      'Hệ thống xử lý ngôn ngữ (Language Processing System) — gồm bộ phân tích từ vựng và sinh mã.',
      'Hệ thống soạn thảo đồ họa đơn máy.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Phân biệt 4 Kiến trúc ứng dụng chuẩn (Slide SE4):
1. Xử lý theo lô (Data/Batch processing): Đọc lô bản ghi đầu vào -> Xử lý định kỳ không cần người dùng tương tác -> Xuất báo cáo/cập nhật tệp chủ (vd tính lương/sao kê cuối tháng).
2. Xử lý giao dịch (Transaction processing): Đáp ứng yêu cầu tức thời của người dùng truy vấn/cập nhật DB thông qua Bộ quản lý giao dịch (ATM, ngân hàng, thương mại điện tử, đặt vé).
3. Xử lý sự kiện (Event processing): Đáp ứng sự kiện thời gian thực từ môi trường/người dùng (trò chơi, soạn thảo văn bản, hệ nhúng).
4. Xử lý ngôn ngữ (Language processing): Dịch ngôn ngữ nguồn sang biểu diễn khác/thực thi (Trình biên dịch Compiler, Trình thông dịch).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1275,
    questionText: 'Khi đối chiếu Giao diện dòng lệnh (`CLI - Command Line Interface`) với Giao diện đồ họa (`GUI - Graphical User Interface / WIMP`), trong trường hợp nào `CLI` vẫn vượt trội hơn `GUI`?',
    options: [
      'Khi phục vụ người dùng phổ thông mới làm quen máy tính lần đầu và không nhớ cú pháp lệnh.',
      'Khi phục vụ quản trị viên hệ thống / chuyên gia kỹ thuật cần kết hợp chuỗi lệnh phức tạp bằng kịch bản tự động hóa (Scripting / Piping), điều khiển máy chủ từ xa băng thông cực thấp và thao tác lặp lại tốc độ cao bằng bàn phím.',
      '`CLI` luôn dễ học hơn và ít lỗi gõ sai cú pháp hơn `GUI` đối với trẻ em.',
      '`CLI` không thể chạy trên các hệ điều hành hiện đại như Linux hay macOS.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide CLI vs GUI - SE4):
• GUI (Windows, Icons, Menus, Pointing): Trực quan WYSIWYG, rất dễ học cho người dùng phổ thông, thao tác trực tiếp, ít lỗi cú pháp.
• CLI: Khó học, đòi hỏi nhớ lệnh chính xác (tải bộ nhớ cao cho người mới), NHƯNG cực kỳ mạnh mẽ, linh hoạt, tốn ít tài nguyên và viết script tự động hóa hàng ngàn tác vụ dễ hơn GUI gấp nhiều lần cho chuyên gia!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Quy trình thiết kế Giao diện người dùng (UI Design Process) trong bài giảng SE4 diễn ra theo vòng lặp gồm các bước cốt lõi nào?',
    options: [
      'Lập trình cơ sở dữ liệu trước → Đóng gói bộ cài đặt → Viết hướng dẫn sử dụng.',
      'Phân tích & hiểu người dùng + tác vụ của họ → Phác thảo nguyên mẫu trên giấy (Paper prototype) → Xây dựng nguyên mẫu động (Executable prototype) → Đánh giá tính khả dụng cùng người dùng cuối (Evaluate design with end-users) rồi tinh chỉnh lặp lại.',
      'Do một lập trình viên Backend tự thiết kế trong phòng kín mà không bao giờ thử nghiệm với người dùng thật.',
      'Chỉ kiểm tra màu sắc màn hình ở ngày cuối cùng trước khi bàn giao.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Tiến trình thiết kế GUI - SE4):
Thiết kế giao diện BẮT BUỘC là quy trình LẶP lấy người dùng làm trung tâm (User-centered iterative process): Phân tích người dùng -> Bản mẫu giấy rẻ tiền -> Bản mẫu giao diện tương tác -> Cho người dùng thật dùng thử & đánh giá -> Cải tiến trước khi cài đặt hoàn chỉnh.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong Thiết kế phần mềm hướng mô-đun, tiêu chí vàng để đạt được một cấu trúc mô-đun dễ hiểu, dễ kiểm thử độc lập và dễ bảo trì nhất là gì?',
    options: [
      'Độ gắn kết cao (High Cohesion) bên trong mỗi mô-đun và Độ ghép nối lỏng / thấp (Low / Loose Coupling) giữa các mô-đun.',
      'Độ gắn kết thấp (Low Cohesion) và Độ ghép nối chặt (High / Tight Coupling).',
      'Cả Độ gắn kết và Độ ghép nối đều phải cao tối đa.',
      'Cả Độ gắn kết và Độ ghép nối đều phải bằng không.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Khẩu quyết VÀNG xuyên suốt môn Công nghệ phần mềm:
👉 **HIGH COHESION (Gắn kết nội tại CAO) + LOW COUPLING (Ghép nối liên mô-đun THẤP/LỎNG)!**
- High Cohesion: Mỗi mô-đun chuyên tâm làm trọn vẹn đúng 1 việc -> dễ hiểu, dễ tái sử dụng.
- Low Coupling: Các mô-đun ít phụ thuộc nhau -> sửa mô-đun A không gây hiệu ứng domino làm hỏng mô-đun B và cực kỳ dễ tách riêng để chạy Unit Test!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Trong quá trình phát triển phần mềm, bản chất của hoạt động "Thiết kế phần mềm" (Software Design) là gì?',
    options: [
      'Nhận diện bài toán thực tế và thu thập mong muốn ban đầu của khách hàng.',
      'Xây dựng không gian giải pháp kỹ thuật (Solution Space — kiến trúc, dữ liệu, giao diện, thành phần) cho bài toán đã được đặc tả.',
      'Thực thi chương trình với bộ dữ liệu thử để tìm lỗi.',
      'Viết biên bản nghiệm thu thanh lý hợp đồng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Phân biệt nhanh 4 định nghĩa hay ghép thành 4 đáp án A, B, C, D trong đề thi DUT:
• Đặc tả yêu cầu: Nhận biết vấn đề, bài toán thực tế & yêu cầu người dùng (Problem Space - WHAT).
• Thiết kế phần mềm: Xây dựng KHÔNG GIAN GIẢI PHÁP cho vấn đề (Solution Space - HOW).
• Lập trình (Coding): Xây dựng hệ thống thực hiện được dựa vào bản thiết kế.
• Kiểm thử / Thẩm định: Đánh giá tính đúng đắn của giải pháp so với đặc tả & nhu cầu ban đầu.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Tài liệu xuất phẩm nào sau đây được tạo ra trực tiếp trong giai đoạn Thiết kế phần mềm?',
    options: [
      'Tài liệu thiết kế kiến trúc và thiết kế chi tiết hệ thống (SDD - Software Design Description).',
      'Đề xuất dự án ban đầu (Project Proposal).',
      'Biên bản phỏng vấn khảo sát sơ bộ.',
      'Nhật ký lỗi do khách hàng phản ánh sau 2 năm vận hành.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi:
Đầu vào của pha Thiết kế là tài liệu đặc tả yêu cầu SRS; đầu ra của pha Thiết kế là Tài liệu đặc tả thiết kế phần mềm (SDD - gồm Thiết kế kiến trúc, Thiết kế dữ liệu, Thiết kế giao diện và Thiết kế chi tiết mô-đun).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 930,
    questionText: 'Lý do căn bản nhất khiến Thiết kế phần mềm luôn phải tuân theo nguyên lý "Hướng tới sự thay đổi" (Anticipation of Change) là gì?',
    options: [
      'Vì sự thay đổi (yêu cầu nghiệp vụ mới, môi trường phần cứng/pháp lý đổi, nâng cấp tính năng) là bản chất tất yếu không thể tránh khỏi trong suốt vòng đời phần mềm.',
      'Vì lập trình viên muốn xóa đi viết lại phần mềm hàng tuần.',
      'Vì trình biên dịch bắt buộc đổi tên hàm mỗi tháng một lần.',
      'Vì khách hàng không bao giờ sử dụng phần mềm sau khi nhận bàn giao.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Nguyên tắc CNPM & Thiết kế):
Phần mềm sống trong thế giới nghiệp vụ biến động liên tục. Một thiết kế đóng gói tốt, ghép nối lỏng giúp cô lập thay đổi trong phạm vi 1 vài mô-đun thay vì phải đập đi xây lại toàn hệ thống.`
  }
];
