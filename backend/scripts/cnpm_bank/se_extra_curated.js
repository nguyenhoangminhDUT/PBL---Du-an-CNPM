// Bộ câu hỏi bổ sung chọn lọc & bài tập vận dụng chuyên sâu theo từng chương (SE0 - SE6)
module.exports = {
  SE0: [
    {
      difficulty: 'hard',
      difficultyRating: 1590,
      questionText: 'Trong ngôn ngữ lập trình C++ (`template`) và Java (`Generics`), cơ chế lập trình tổng quát (Generic Programming) giải quyết bài toán đa hình trên kiểu dữ liệu bằng nguyên tắc nào?',
      options: [
        'Tham số hóa kiểu dữ liệu (Type parameterization): viết một thuật toán/cấu trúc dữ liệu duy nhất độc lập với kiểu cụ thể, sau đó trình biên dịch kiểm tra an toàn kiểu và khởi tạo/ràng buộc cho từng kiểu dữ liệu thực tế.',
        'Sao chép thủ công cùng một đoạn mã ra 10 tệp khác nhau bằng tay.',
        'Tắt hoàn toàn bộ kiểm tra kiểu của trình biên dịch.',
        'Chỉ cho phép dùng với kiểu ký tự `char`.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi (Slide Đa hình kiểu dữ liệu - SE5-Lập trình):
Thay vì phải viết lặp lại \`StackInt\`, \`StackFloat\`, \`StackStudent\` dễ sai sót và khó bảo trì, \`template <typename T>\` (C++) và \`Stack<T>\` (Java) cho phép tham số hóa kiểu \`T\`, vừa tái sử dụng mã tối đa (nguyên tắc Generality) vừa giữ nguyên tính an toàn kiểm tra kiểu.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1290,
      questionText: 'Tại sao bài giảng Lập trình trong Công nghệ phần mềm khẳng định "Không tồn tại một ngôn ngữ lập trình vạn năng tối ưu cho mọi dự án"?',
      options: [
        'Vì mỗi miền bài toán có các ràng buộc đối lập nhau: hệ nhúng cần điều khiển thanh ghi/bộ nhớ sát phần cứng (`C/Assembly`), hệ chuyên gia cần suy diễn mệnh đề (`Prolog`), ứng dụng doanh nghiệp/mạng cần thư viện lớn, an toàn bộ nhớ và đa nền tảng (`Java/.NET`).',
        'Vì mọi ngôn ngữ lập trình chỉ dùng được trong vòng 1 năm rồi bị cấm sử dụng.',
        'Vì máy tính chỉ hiểu được duy nhất ngôn ngữ Pascal.',
        'Vì ngôn ngữ bậc cao không thể thực hiện các phép cộng trừ số học.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi (Slide Lựa chọn NNLT):
Mỗi ngôn ngữ được thiết kế tối ưu cho một triết lý và miền ứng dụng riêng (hiệu năng phần cứng vs tốc độ phát triển vs suy diễn tri thức vs khả chuyển web/mạng), do đó kỹ sư phần mềm phải chọn ngôn ngữ theo đặc thù dự án và yêu cầu bảo trì của khách hàng.`
    }
  ],

  SE1: [
    {
      difficulty: 'hard',
      difficultyRating: 1580,
      questionText: 'Dự án hệ điều hành lịch sử **IBM OS/360** (1963–1966) được nêu trong bài giảng Tổng quan CNPM như một minh chứng điển hình dẫn đến thuật ngữ "Khủng hoảng phần mềm" và tác phẩm *The Mythical Man-Month* của Fred Brooks vì những con số thực tế nào?',
      options: [
        'Chỉ gồm 5.000 dòng lệnh do 2 sinh viên viết xong sớm trước hạn 6 tháng.',
        'Quy mô vượt hơn 1 triệu dòng lệnh, tiêu tốn khoảng 5.000 người-năm (nhân công) và 200 triệu USD kinh phí, liên tục trễ hạn bàn giao, vượt xa ngân sách và vẫn tồn đọng hàng ngàn lỗi khi phát hành.',
        'Viết bằng ngôn ngữ Java và thất bại do thiếu kết nối Wi-Fi.',
        'Bị hủy bỏ ngay từ tuần đầu tiên trước khi viết bất kỳ dòng mã nào.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide Các dự án lớn gặp khủng hoảng - SE1):
Nhớ bộ con số lịch sử của dự án **OS/360** (Fred Brooks làm giám đốc dự án):
• Thời gian: 1963–1966 | Quy mô: > 1.000.000 dòng lệnh | Nỗ lực: ~5.000 nhân công (person-years) | Chi phí: ~200 triệu USD!
Chính trải nghiệm xương máu từ OS/360 đã thúc đẩy ra đời ngành Công nghệ phần mềm (1968) và cuốn sách kinh điển *The Mythical Man-Month* (1975).`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1310,
      questionText: 'Trong quy trình Phân tích hướng đối tượng (OOA), sơ đồ UML nào mô tả các chức năng của hệ thống dưới góc nhìn tương tác từ phía ngoài của người dùng/tác nhân, và sơ đồ nào mô tả cấu trúc tĩnh của các lớp bên trong?',
      options: [
        'Sơ đồ Trường hợp sử dụng (Use Case Diagram) mô tả chức năng từ góc nhìn người dùng; còn Sơ đồ Lớp (Class Diagram) mô tả cấu trúc tĩnh các lớp và quan hệ giữa chúng.',
        'Sơ đồ Thành phần (Component Diagram) mô tả người dùng; còn Use Case Diagram mô tả bảng vật lý CSDL.',
        'Sơ đồ Triển khai (Deployment Diagram) mô tả luồng vòng lặp bên trong một hàm.',
        'Cả hai đều dùng Sơ đồ Mạch điện.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Phân biệt nhanh các biểu đồ UML hay hỏi:
• **Use Case Diagram**: Góc nhìn chức năng bên ngoài giữa Tác nhân (Actor) và Hệ thống.
• **Class Diagram**: Cấu trúc tĩnh (Lớp, Thuộc tính, Phương thức, Kế thừa/Kết hợp).
• **Sequence Diagram**: Tương tác động theo trình tự thời gian truyền thông điệp giữa các đối tượng.
• **Activity / State Diagram**: Luồng hoạt động nghiệp vụ / chuyển đổi trạng thái.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1270,
      questionText: 'Trong phân loại năng lực chuyên môn cốt lõi của một Kỹ sư phần mềm (Software Engineer) khi tham gia phát triển kỹ thuật trực tiếp, kỹ năng nào là nền tảng kỹ thuật bắt buộc hàng ngày, trong khi kỹ năng quản lý dự án đóng vai trò bổ trợ khi thăng tiến lên vai trò quản lý?',
      options: [
        'Kỹ sư phần mềm bắt buộc thành thạo lập trình, cấu trúc dữ liệu/CSDL và phân tích thiết kế hệ thống; còn kinh nghiệm Quản lý dự án là năng lực của vai trò Project Manager chứ không bắt buộc phải có ngay với mọi kỹ sư lập trình mới.',
        'Kỹ sư phần mềm không cần biết bất kỳ ngôn ngữ lập trình hay cơ sở dữ liệu nào.',
        'Kỹ sư phần mềm chỉ cần biết kế toán tài chính.',
        'Kỹ sư phần mềm không cần hiểu đặc tả thiết kế.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi (Câu hỏi phân loại kỹ năng Kỹ sư phần mềm trong ngân hàng đề DUT):
Nền tảng chuyên môn bắt buộc của mọi Software Engineer gồm: Phân tích & Thiết kế hệ thống, Cơ sở dữ liệu và Lập trình/Kiểm thử thành thạo; còn kinh nghiệm Quản lý dự án chuyên sâu thuộc trách nhiệm của Trưởng dự án (PM).`
    }
  ],

  SE2: [
    {
      difficulty: 'hard',
      difficultyRating: 1560,
      questionText: 'Để xây dựng một hệ thống thanh toán liên ngân hàng có yêu cầu đã được quy định chặt chẽ bởi Ngân hàng Nhà nước, đòi hỏi độ tin cậy cực cao và hồ sơ đối chiếu kiểm thử nghiêm ngặt cho từng pha phát triển, mô hình tiến trình nào phù hợp nhất trong các lựa chọn sau?',
      options: [
        'Mô hình Chữ V (`V-Model`) — thiết kế kế hoạch kiểm chứng và thẩm định song hành đối xứng với từng giai đoạn đặc tả và thiết kế.',
        'Mô hình Nguyên mẫu loại bỏ không viết tài liệu.',
        'Lập trình tự do (`Code and Fix`) sửa lỗi trực tiếp trên môi trường thật.',
        'Mô hình Xử lý theo lô không kiểm thử tích hợp.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi (Chọn mô hình theo bài toán thực tế - SE2):
Khi yêu cầu đã chuẩn hóa rõ ràng + đòi hỏi độ tin cậy/kiểm định hồ sơ nghiêm ngặt (ngân hàng lõi, thiết bị điều khiển chuẩn ngành), **V-Model** vượt trội nhờ gắn chặt từng tài liệu đặc tả/thiết kế ở nhánh trái với kịch bản kiểm thử tương ứng ở nhánh phải.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1295,
      questionText: 'Một công ty khởi nghiệp phát triển ứng dụng đặt đồ ăn trên điện thoại di động trong bối cảnh thị hiếu người dùng thay đổi hàng tuần và cần liên tục ra mắt tính năng nhỏ để đo phản hồi thị trường. Mô hình nào tối ưu nhất?',
      options: [
        'Mô hình Linh hoạt `Agile` (`Scrum` / `Kanban`) phát triển lặp tăng trưởng theo các vòng Sprint ngắn (1–4 tuần).',
        'Mô hình Thác nước (`Waterfall`) khóa cứng mọi yêu cầu trong 18 tháng.',
        'Mô hình Phòng sạch (`Cleanroom`) chứng minh toán học toàn bộ giao diện khuyến mãi.',
        'Mô hình Chữ V đóng băng thiết kế từ ngày đầu.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi:
Với sản phẩm thương mại hướng người dùng cuối có yêu cầu biến động liên tục và cần Time-to-market nhanh, **Agile (Scrum/Kanban)** cho phép thích ứng thay đổi ở đầu mỗi Sprint và nhận phản hồi thực tế sớm nhất.`
    }
  ],

  SE3A: [
    {
      difficulty: 'hard',
      difficultyRating: 1550,
      questionText: 'Mục tiêu cốt lõi của kỹ thuật thu thập yêu cầu cộng tác **FAST (`Facilitated Application Specification Technique`) / JAD** khi đưa đại diện khách hàng và đội kỹ sư phần mềm làm việc trực tiếp cùng nhau dưới sự dẫn dắt của người điều phối trung lập là gì?',
      options: [
        'Để khách hàng trực tiếp ngồi viết mã nguồn cùng lập trình viên.',
        'Xóa bỏ tư duy đối đầu "chúng tôi – họ", nhanh chóng giải quyết xung đột và thống nhất danh mục các đối tượng miền bài toán, dịch vụ chức năng, ràng buộc và tiêu chí thẩm định ban đầu.',
        'Thay thế hoàn toàn giai đoạn Thiết kế kiến trúc và Kiểm thử hệ thống.',
        'Đào tạo khách hàng sử dụng trình biên dịch C++.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Kỹ thuật thu thập yêu cầu nâng cao FAST/JAD - SE3):
Trong phỏng vấn riêng lẻ, các phòng ban thường đưa ra yêu cầu mâu thuẫn nhau. Buổi họp tập trung có điều phối (FAST/JAD Workshop) đặt tất cả các bên liên quan ngồi chung bàn theo quy tắc chuẩn bị trước để thống nhất tập yêu cầu cơ sở nhanh gấp nhiều lần phỏng vấn rời rạc.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1340,
      questionText: 'Trong tài liệu SRS chuẩn `ISO/IEC/IEEE 29148` (kế thừa và hiện đại hóa chuẩn `IEEE 830-1993`), mục **`Scope` (Phạm vi sản phẩm)** ở Phần 1 và mục **`External Interfaces` (Giao diện bên ngoài)** ở Phần 3.1 lần lượt đặc tả những nội dung gì?',
      options: [
        '`Scope` liệt kê giá tiền từng máy chủ; `External Interfaces` liệt kê bàn phím, chuột và màn hình.',
        '`Scope` định danh sản phẩm phần mềm, nêu rõ phần mềm sẽ làm gì / KHÔNG làm gì cùng mục tiêu và lợi ích ứng dụng; còn `External Interfaces` đặc tả đầy đủ 4 nhóm giao tiếp biên hệ thống: Giao diện Người dùng (`UI`), Phần cứng (`Hardware`), Phần mềm khác (`Software/API`) và Truyền thông mạng (`Communication`).',
        '`Scope` chứa mã nguồn hàm `main`; `External Interfaces` chứa sơ đồ nhân sự công ty.',
        'Cả hai mục đều dùng để viết cẩm nang hướng dẫn người dùng cuối.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Nhớ chuẩn cấu trúc SRS IEEE 830 -> ISO/IEC/IEEE 29148 hay ra thi:
- Chuẩn mới thay thế IEEE 830-1993 là **ISO/IEC/IEEE 29148**.
- Phần 1 (\`Introduction -> Scope\`): Khoanh vùng ranh giới hệ thống (In-scope / Out-of-scope) & lợi ích nghiệp vụ.
- Phần 3.1 (\`External Interface Requirements\`): Bắt buộc nhớ bộ 4 giao diện biên: **User, Hardware, Software, Communications**!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1260,
      questionText: 'Trong giai đoạn Phân tích yêu cầu dữ liệu và hiệu năng của một hệ thống nghiệp vụ, thông số **"Độ lớn / Khối lượng giao dịch" (`Volume`)** và ràng buộc **"Dữ liệu của người dùng A tuyệt đối không được phép hiển thị trái phép cho người dùng B"** lần lượt phản ánh điều gì?',
      options: [
        '`Volume` là số lượng máy tính văn phòng; phân quyền dữ liệu thuộc sơ đồ phần cứng.',
        '`Volume` mô tả tần suất/số lượng các nghiệp vụ hoặc bản ghi dữ liệu phát sinh mà hệ thống phải xử lý trong một chu kỳ xác định; còn ràng buộc cô lập quyền truy cập dữ liệu giữa các người dùng thuộc nhóm đặc tả **Yêu cầu phi chức năng về Bảo mật & Phân quyền (`Security / Authorization`)**.',
        'Cả hai đều là hướng dẫn cài đặt mạng nội bộ.',
        '`Volume` là dung lượng phông chữ trên màn hình.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (SE3):
- \`Volume\` (Độ lớn/Tải lượng nghiệp vụ): ví dụ 10.000 đơn hàng/ngày hoặc dữ liệu tăng 100 MB/năm -> quyết định yêu cầu mở rộng (Scalability) và kiến trúc lưu trữ.
- Cô lập dữ liệu đa người dùng (Authorization / Access Control): ràng buộc chất lượng sống còn thuộc Yêu cầu phi chức năng về Bảo mật (Security).`
    }
  ],

  SE3B: [
    {
      difficulty: 'hard',
      difficultyRating: 1620,
      questionText: 'Trong bài giảng SE3b về Mạng Petri mô hình hóa bài toán **Đèn giao thông tại ngã tư giao cắt 2 luồng đường Bắc–Nam và Đông–Tây** (hoặc 2 tiến trình dùng chung tài nguyên găng), làm thế nào mạng Petri đảm bảo tuyệt đối tính chất **An toàn / Loại trừ tương hỗ (`Mutual Exclusion`)** — tức không bao giờ cả hai hướng cùng bật đèn Xanh gây tai nạn?',
      options: [
        'Đặt 2 thẻ (Tokens) vào cả hai nút Đèn Xanh ngay từ lúc khởi tạo.',
        'Bố trí một **Nút khóa an toàn / Tài nguyên dùng chung (`Mutex / Safe Place`)** chứa duy nhất **1 thẻ (`1 Token`)** làm đầu vào bắt buộc cho chuyển tiếp "Đổi Đỏ → Xanh" của cả hai hướng; hướng nào lấy thẻ này để sang Xanh thì hướng kia bị khóa ở Đỏ cho đến khi hướng đang Xanh chuyển về Vàng → Đỏ và hoàn trả lại thẻ vào nút khóa!',
        'Nối trực tiếp hai nút Đèn Xanh với nhau bằng một cung không qua chuyển tiếp.',
        'Mạng Petri không thể biểu diễn được bài toán đèn giao thông hay loại trừ tương hỗ.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Ứng dụng kinh điển của Mạng Petri trong Slide SE3b (Đèn giao thông & Producer-Consumer):
Nhờ nút trung gian \`Mutex Place\` chỉ giữ **đúng 1 Token**:
- Để \`T_Xanh_DongTay\` nổ, nó phải rút 1 Token từ \`Mutex\` -> lúc này \`Mutex = 0\` nên \`T_Xanh_BacNam\` KHÔNG THỂ NỔ!
- Chỉ khi luồng Đông–Tây hết chu kỳ về lại Đỏ, chuyển tiếp \`T_VeDo_DongTay\` mới trả lại 1 Token vào \`Mutex\`, mở khóa cho hướng Bắc–Nam!
👉 Nhờ đó bất biến an toàn \`M(Xanh_DT) + M(Xanh_BN) <= 1\` luôn được chứng minh toán học đúng 100%!`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1580,
      questionText: 'Xét đặc tả Đại số `ADT Vector` (hoặc hình tròn `Circle`) trong không gian 2 chiều theo bài giảng SE3b:\n```text\nsort Vector\nimports Real, Boolean\noperations\n  Create : Real x Real -> Vector\n  Abscissa : Vector -> Real\n  Ordinate : Vector -> Real\n  Add : Vector x Vector -> Vector\naxioms\n  Abscissa(Create(x, y)) = x\n  Ordinate(Create(x, y)) = y\n  Add(Create(x1, y1), Create(x2, y2)) = Create(x1 + x2, y1 + y2)\nwith x, y, x1, y1, x2, y2 : Real\n```\nLợi ích thiết kế lớn nhất của việc đặc tả `Vector` bằng `ADT` như trên là gì và giá trị của `Ordinate(Add(Create(3, 4), Create(1, -6)))` bằng bao nhiêu?',
      options: [
        'Bắt buộc lập trình viên phải lưu `Vector` bằng mảng tĩnh; giá trị bằng `4`.',
        'Định nghĩa kiểu hoàn toàn thông qua **hành vi bên ngoài của các phép toán** độc lập với cách biểu diễn dữ liệu bên trong (có thể cài bằng tọa độ Đề-các `(x, y)` hoặc tọa độ cực `(r, θ)` mà không ảnh hưởng mã gọi bên ngoài); và giá trị rút gọn bằng `4 + (-6) = -2`.',
        'Giúp bỏ qua việc kiểm tra kiểu số thực; giá trị bằng `7`.',
        'Chỉ áp dụng được trong ngôn ngữ Prolog; giá trị bằng `-2`.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Ví dụ \`sort Vector\` trực tiếp trong Slide SE3b - TS. Lê Thị Mỹ Hạnh):
1. Thế tiên đề: \`Add(Create(3, 4), Create(1, -6)) = Create(3 + 1, 4 + (-6)) = Create(4, -2)\`.
   Sau đó \`Ordinate(Create(4, -2)) = -2\` (tung độ \`y\`; còn \`Abscissa\` là hoành độ \`x = 4\`).
2. Ý nghĩa CNPM của ADT: Tách biệt tuyệt đối **Đặc tả hành vi ("What operations do")** khỏi **Biểu diễn cài đặt ("How data is stored")** — nền tảng toán học của Đóng gói & Che giấu thông tin (Information Hiding)!`
    }
  ],

  SE4: [
    {
      difficulty: 'hard',
      difficultyRating: 1645,
      questionText: 'Ba mức độ gắn kết bậc cao trong Thiết kế mô-đun rất hay bị sinh viên nhầm lẫn với nhau là **`Procedural` (Thủ tục)**, **`Communicational` (Truyền thông)** và **`Sequential` (Tuần tự)**. Hãy phân biệt chính xác 3 mức này qua tình huống cụ thể!',
      options: [
        'Ba mức này hoàn toàn giống hệt nhau, chỉ khác tên gọi tiếng Anh.',
        '• **Procedural**: Các bước chạy theo quy trình điều khiển (vd: Kiểm tra quyền → Ghi nhật ký → Đóng cửa sổ) nhưng thao tác trên các dữ liệu KHÁC NHAU.\n• **Communicational**: Các hàm con cùng truy cập/xử lý trên CÙNG MỘT bản ghi dữ liệu vào/ra (vd: vừa in bảng điểm vừa tính học bổng từ cùng mảng `DiemSV` nhưng thứ tự 2 việc đổi chỗ được).\n• **Sequential**: Dữ liệu ĐẦU RA của bước 1 truyền thẳng làm ĐẦU VÀO cho bước 2 như dây chuyền (`Đọc thô → Chuẩn hóa → Tính tổng`).',
        '`Sequential` yếu hơn `Procedural` và yếu hơn `Logical`.',
        '`Communicational` nghĩa là hai máy tính truyền tin qua cáp mạng.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Bí quyết phân biệt 3 giây không bao giờ sai 3 mức Cohesion bậc trung-cao (Slide SE4):
1. **Sequential (mức 6 - chỉ sau Functional)**: Có dòng chảy dữ liệu nối đuôi \`A -> output1 -> B -> output2 -> C\` (không đảo thứ tự được vì B chờ kết quả của A!).
2. **Communicational (mức 5)**: Cùng vây quanh **1 cục dữ liệu chung** (\`Data -> A\` và \`Data -> B\`), không phụ thuộc đầu ra của nhau!
3. **Procedural (mức 4)**: Cùng theo thứ tự bước nghiệp vụ/lưu đồ điều khiển nhưng **không dùng chung dữ liệu** và cũng không truyền kết quả cho nhau.`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1610,
      questionText: 'Một hệ thống công cụ phát triển tích hợp (`IDE / CASE Environment` gồm Trình soạn thảo thông minh, Trình kiểm tra quy tắc tĩnh, Trình sinh mã và Trình vẽ sơ đồ UML) cần cùng đọc, phân tích và cập nhật liên tục một mô hình dữ liệu cây cú pháp dự án dung lượng lớn. Mẫu kiến trúc (`Architectural Pattern`) nào trong Chương 4 phù hợp nhất cho bài toán này và điểm yếu cần lưu ý của nó là gì?',
      options: [
        'Mẫu `Pipe and Filter` — điểm yếu là không chạy được trên máy tính để bàn.',
        'Mẫu **Kho lưu trữ trung tâm (`Repository Architecture`)** — ưu điểm là nhiều công cụ độc lập chia sẻ dữ liệu lớn nhất quán mà không cần biết chi tiết nội bộ của nhau; điểm yếu là Kho trung tâm trở thành điểm thắt cổ chai / điểm hỏng duy nhất (`Single point of failure`) và mọi công cụ phải thống nhất lược đồ dữ liệu chung.',
        'Mẫu Giao diện dòng lệnh đơn lẻ.',
        'Mẫu Xử lý lô định kỳ hàng năm.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Ví dụ kinh điển của Mẫu kiến trúc Repository trong Slide SE4 (Sommerville):
Khi hệ thống gồm nhiều công cụ/phân hệ tạo lập và khai thác một khối dữ liệu chung lớn (điển hình nhất là **Bộ công cụ CASE / IDE**, hệ thống CAD, hệ chỉ huy C3I hoặc AI Blackboard), **Repository Pattern** là lựa chọn số 1!`
    }
  ],

  SE5: [
    {
      difficulty: 'hard',
      difficultyRating: 1670,
      questionText: 'Trong bài toán kinh điển **Phân loại Tam giác** nhận vào 3 số nguyên dương `a, b, c` (ví dụ minh họa trong bài giảng Kiểm thử hộp đen của TS. Lê Thị Mỹ Hạnh), tại sao chỉ kiểm tra điều kiện miền giá trị `a, b, c > 0` là CHƯA ĐỦ và những lớp tương đương đầu ra nào bắt buộc phải có ca kiểm thử phủ hết?',
      options: [
        'Chỉ cần 3 ca kiểm thử cho Tam giác đều, Tam giác cân và Tam giác thường là đủ 100%.',
        'Ngoài miền hợp lệ/không hợp lệ của từng cạnh (`≤ 0`), bắt buộc phải kiểm tra **bất đẳng thức tam giác** ở các trường hợp biên: (1) **Không phải tam giác** khi `a + b = c` (biên suy biến thẳng hàng!) và `a + b < c` (hoán vị cả 3 cặp `a+b`, `b+c`, `a+c`), cùng 3 lớp tam giác hợp lệ: (2) **Tam giác đều**, (3) **Tam giác cân** (đủ 3 hoán vị `a=b`, `b=c`, `a=c`), và (4) **Tam giác thường / vuông**.',
        'Tam giác chỉ cần kiểm thử hộp trắng chứ không áp dụng được kiểm thử hộp đen.',
        'Trường hợp `a = 2, b = 3, c = 5` là một tam giác thường hợp lệ.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Bài toán Tam giác kinh điển của Glenford Myers trong Slide SE7 (Kiểm thử hộp đen):
Rất nhiều sinh viên chỉ test \`(3,3,3)\` đều, \`(3,3,4)\` cân, \`(3,4,5)\` thường mà quên 2 bẫy lớn nhất Myers nhấn mạnh:
1. **Biên suy biến \`a + b = c\`** (ví dụ \`a=2, b=3, c=5\` -> KHÔNG PHẢI TAM GIÁC! Lập trình viên viết nhầm \`a + b >= c\` thay vì \`a + b > c\` sẽ chết ngay ở ca test này!).
2. **Hoán vị vị trí tham số**: Phải test đủ hoán vị cho cả Không thành tam giác (\`1,2,4\`; \`1,4,2\`; \`4,1,2\`) lẫn Tam giác cân (\`3,3,4\`; \`3,4,3\`; \`4,3,3\`)!`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1615,
      questionText: 'Khi áp dụng kỹ thuật **Phân tích giá trị biên (`Boundary Value Analysis`)** cho một hàm xử lý **Mảng hoặc Danh sách có thứ tự gồm `n` phần tử** (đánh chỉ số từ `1` đến `n`), bài giảng Kiểm thử hộp đen SE7 hướng dẫn cần ưu tiên kiểm tra các trường hợp biên nào của danh sách?',
      options: [
        'Chỉ kiểm tra đúng phần tử nằm chính giữa danh sách `A[n/2]`.',
        'Kiểm tra danh sách rỗng (`0` phần tử), danh sách có `1` phần tử, và truy cập kiểm tra tại **phần tử đầu tiên (`1`), phần tử thứ hai (`2`), phần tử kế cuối (`n - 1`) và phần tử cuối cùng (`n`)** (kèm biên tràn ngoài `0` và `n + 1` nếu kiểm tra bền vững).',
        'Chỉ kiểm tra khi mảng có đúng 1.000.000 phần tử giống hệt nhau.',
        'Giá trị biên không áp dụng được cho cấu trúc dữ liệu mảng hay danh sách.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Quy tắc Giá trị biên trên Cấu trúc dữ liệu Mảng / Danh sách trong Slide SE7:
Lỗi lập trình vòng lặp mảng (\`for i = 0\` vs \`1\`, \`i < n\` vs \`i <= n\`) hầu như luôn nổ tại 4 vị trí nhạy cảm ở 2 đầu mút danh sách: **Đầu tiên (1), Thứ hai (2), Kế cuối (n-1), Cuối cùng (n)** cùng trường hợp suy biến **mảng rỗng / mảng 1 phần tử**!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1330,
      questionText: 'Trong giai đoạn **Kiểm thử đơn vị (`Unit Testing`)**, chiến lược kết hợp phương pháp thiết kế ca kiểm thử nào mang lại hiệu quả đảm bảo chất lượng cao nhất cho từng mô-đun?',
      options: [
        'Chỉ dùng duy nhất Kiểm thử hộp đen, tuyệt đối không đọc mã nguồn.',
        'Chỉ dùng duy nhất Kiểm thử hộp trắng mà không cần đối chiếu đặc tả của mô-đun.',
        '**Kết hợp cả hai kỹ thuật Hộp trắng và Hộp đen**: dùng Hộp đen để kiểm tra mô-đun thỏa mãn đặc tả giao diện vào/ra và các giá trị biên, đồng thời dùng Hộp trắng để đảm bảo bao phủ hết các nhánh rẽ và đường dẫn logic bên trong mã nguồn.',
        'Bỏ qua Kiểm thử đơn vị và đợi đến Kiểm thử chấp nhận mới kiểm tra.'
      ],
      correctAnswerIndex: 2,
      explanation: `💡 Kiến thức cốt lõi (Slide Các mức độ kiểm thử - SE7):
- Nếu chỉ Hộp trắng: phủ 100% nhánh code đã viết nhưng KHÔNG phát hiện được **chức năng bị lập trình viên bỏ quên chưa viết** (Missing logic)!
- Nếu chỉ Hộp đen: kiểm tra đặc tả nhưng có thể bỏ sót các nhánh xử lý nội bộ đặc thù trong code.
👉 Ở **Unit Testing**, kết hợp **Hộp đen + Hộp trắng** là chuẩn mực vàng! (Còn ở **Validation / Acceptance Testing**, chỉ dùng **Hộp đen**).`
    }
  ],

  SE6: [
    {
      difficulty: 'hard',
      difficultyRating: 1605,
      questionText: 'Trong Quản lý rủi ro phần mềm theo bài giảng SE7, nguyên tắc **Pareto `80–20`** khi lập danh sách theo dõi rủi ro và cấu trúc một **Hồ sơ dự án (`Project Dossier / Project Portfolio`)** được áp dụng như thế nào?',
      options: [
        'Theo dõi dàn trải hàng trăm rủi ro nhỏ như nhau và không cần lưu hồ sơ dự án sau khi nghiệm thu.',
        'Áp dụng quy tắc **Pareto 80–20**: tập trung quản trị, lập phương án phòng ngừa và dự phòng cho nhóm **~20% các rủi ro nghiêm trọng hàng đầu** (vì chúng gây ra khoảng **80% tổn thất/nguy cơ thất bại** của dự án); đồng thời lưu trữ đầy đủ **Hồ sơ dự án** (từ đề án, hợp đồng, lịch biểu, biên bản họp, báo cáo rủi ro đến tài liệu kỹ thuật/kiểm thử) để kiểm toán và làm dữ liệu lịch sử ước lượng cho các dự án tương lai.',
        'Xóa bỏ mọi rủi ro có xác suất dưới 90%.',
        'Hồ sơ dự án chỉ gồm bảng chấm công hàng tháng.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide Quản lý rủi ro & Hồ sơ dự án - SE7-ProjectManagement):
1. Trong thực tế có thể liệt kê ra 50–100 rủi ro nhưng PM không thể phân tán nguồn lực theo dõi tất cả -> Chọn lọc danh sách rút gọn Top Risks (~20% rủi ro có \`Xác suất × Tác động\` lớn nhất chiếm ~80% rủi ro dự án).
2. **Hồ sơ dự án (Project Dossier)**: Kho tư liệu toàn diện ghi lại toàn bộ lịch sử quản lý và kỹ thuật của dự án, cực kỳ quý giá cho bảo trì lâu dài và ước lượng chi phí dự án mới dựa trên dữ liệu quá khứ!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1320,
      questionText: 'Trong hệ thống Quản lý phiên bản (`Version Control`) thuộc Quản lý cấu hình phần mềm (`SCM`), cặp thao tác **`Check-out` / `Check-in`** và cấu trúc **`Version Graph` (Đồ thị phiên bản)** có ý nghĩa chính xác là gì?',
      options: [
        '`Check-out` là xóa mã nguồn khỏi kho; `Check-in` là tắt máy chủ.',
        '**`Check-out`** là trích xuất/sao chép thành phần cấu hình từ kho lưu trữ chung (`Repository`) về không gian làm việc riêng (`Private Workspace`) để chỉnh sửa mà không ảnh hưởng người khác; **`Check-in` (Commit)** là đưa phiên bản đã hoàn thiện và kiểm tra trở lại kho chung tạo nút mới trên **`Version Graph`** (cấu trúc biểu diễn lịch sử tiến hóa tuyến tính, phân nhánh `Branching` và hợp nhất `Merging`).',
        '`Check-out` là thủ tục thanh toán hợp đồng với khách hàng.',
        '`Version Graph` là biểu đồ luồng dữ liệu DFD mức 0.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (SCM & Version Management - SE7):
Để nhiều lập trình viên cùng sửa hệ thống mà không ghi đè mất code của nhau, hệ thống kiểm soát phiên bản tách bạch **Kho chung (Controlled Repository)** với **Không gian làm việc cá nhân (Workspace)** qua cơ chế \`Check-out -> Chỉnh sửa & Test -> Check-in / Merge\` trên đồ thị phiên bản **Version Graph**.`
    }
  ]
};
