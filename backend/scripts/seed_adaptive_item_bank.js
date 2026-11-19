require('dotenv').config();
const { pool } = require('../src/infrastructure/database/postgres');

const ADAPTIVE_QUIZ_ID = '55555555-5555-5555-5555-555555555555';

// Ngân hàng 32 câu hỏi thích ứng Clean Architecture & Design Patterns
// Trải rộng trên 4 cấp độ nhận thức với difficulty_rating chuẩn IRT / Elo Rating [850 - 1950]
const ADAPTIVE_QUESTIONS = [
  // ==========================================
  // DẢI 1: CƠ BẢN (BEGINNER) - THETA [850 - 1050]
  // ==========================================
  {
    text: 'Trong kiến trúc Clean Architecture, tầng nào là hạt nhân trung tâm chứa toàn bộ quy tắc nghiệp vụ cốt lõi (Enterprise Business Rules)?',
    difficulty: 'easy',
    rating: 850,
    options: [
      'Tầng Domain (Entities)',
      'Tầng Infrastructure',
      'Tầng Presentation (Web / UI)',
      'Tầng Database'
    ],
    correctIdx: 0,
    explanation: 'Theo Uncle Bob, tầng Entities (Domain) là trung tâm của các vòng tròn đồng tâm, chứa các quy tắc nghiệp vụ quan trọng nhất và không phụ thuộc vào bất kỳ tầng nào khác.'
  },
  {
    text: 'Nguyên lý Single Responsibility Principle (SRP) trong SOLID định nghĩa một lớp chỉ nên có:',
    difficulty: 'easy',
    rating: 880,
    options: [
      'Một và chỉ một lý do duy nhất để thay đổi (One actor/reason to change)',
      'Một phương thức công khai (public method) duy nhất',
      'Tối đa 100 dòng mã lệnh để dễ đọc',
      'Một giao diện (interface) duy nhất'
    ],
    correctIdx: 0,
    explanation: 'SRP phát biểu rằng một module hay class chỉ nên chịu trách nhiệm trước một đối tượng người dùng (actor) duy nhất, nghĩa là chỉ có một lý do duy nhất để thay đổi.'
  },
  {
    text: 'Khái niệm DTO (Data Transfer Object) được sử dụng chủ yếu để làm gì giữa các tầng kiến trúc?',
    difficulty: 'easy',
    rating: 920,
    options: [
      'Chuyển giao dữ liệu thuần túy không chứa logic nghiệp vụ giữa các tầng',
      'Lưu trữ trực tiếp các bảng quan hệ trong cơ sở dữ liệu',
      'Thay thế hoàn toàn các Entity nghiệp vụ trong tầng Domain',
      'Quản lý vòng đời kết nối kết nối TCP/IP của socket'
    ],
    correctIdx: 0,
    explanation: 'DTO là đối tượng vận chuyển dữ liệu tuần tự hóa (serialized), chỉ chứa thuộc tính không có hành vi nghiệp vụ, giúp tách biệt giao thức truyền dữ liệu khỏi mô hình nghiệp vụ nội bộ.'
  },
  {
    text: 'Trong Domain-Driven Design (DDD), điểm khác biệt cơ bản nhất giữa Entity và Value Object là gì?',
    difficulty: 'easy',
    rating: 960,
    options: [
      'Entity được định danh bằng ID phân biệt, Value Object được định danh bằng giá trị các thuộc tính',
      'Entity không được chứa logic, Value Object chứa toàn bộ logic ứng dụng',
      'Entity chỉ dùng trong cơ sở dữ liệu NoSQL, Value Object dùng trong SQL',
      'Value Object có thể thay đổi giá trị (mutable), còn Entity luôn bất biến (immutable)'
    ],
    correctIdx: 0,
    explanation: 'Entity có danh tính (Identity / ID) duy nhất xuyên suốt vòng đời. Value Object không có danh tính, hai đối tượng cùng thuộc tính là bình đẳng và luôn bất biến.'
  },
  {
    text: 'Dependency Injection (DI) là kỹ thuật nhằm mục đích gì trong thiết kế hướng đối tượng?',
    difficulty: 'easy',
    rating: 1000,
    options: [
      'Cung cấp các phụ thuộc từ bên ngoài vào thay vì để đối tượng tự khởi tạo bằng từ khóa new',
      'Bắt buộc toàn bộ các hàm phải chạy đa luồng (multi-threaded)',
      'Tăng tốc độ truy vấn cơ sở dữ liệu bằng cách gom nhóm query',
      'Biên dịch mã nguồn JavaScript sang WebAssembly'
    ],
    correctIdx: 0,
    explanation: 'DI là một dạng của Inversion of Control (IoC), truyền dependency qua constructor/method/property giúp mã nguồn loosely coupled, dễ viết unit test với mock.'
  },
  {
    text: 'Design Pattern Singleton thuộc nhóm mẫu thiết kế nào theo phân loại GoF (Gang of Four)?',
    difficulty: 'easy',
    rating: 1020,
    options: [
      'Creational Patterns (Khởi tạo)',
      'Structural Patterns (Cấu trúc)',
      'Behavioral Patterns (Hành vi)',
      'Architectural Patterns (Kiến trúc)'
    ],
    correctIdx: 0,
    explanation: 'Singleton, Factory Method, Abstract Factory, Builder và Prototype thuộc nhóm Creational Patterns - kiểm soát cách thức khởi tạo đối tượng.'
  },
  {
    text: 'Interface trong lập trình hướng đối tượng đóng vai trò gì theo nguyên lý thiết kế Clean Architecture?',
    difficulty: 'easy',
    rating: 1040,
    options: [
      'Hợp đồng (Contract) giao ước hành vi giúp tầng trong gọi tầng ngoài mà không bị dính phụ thuộc',
      'Một bảng tạm trong RAM để lưu trữ bộ nhớ đệm cache',
      'Một cơ chế thay thế hoàn toàn cho lập trình hàm (Functional Programming)',
      'Một lớp cơ sở luôn có phần triển khai mã nguồn mặc định'
    ],
    correctIdx: 0,
    explanation: 'Interface xác lập hợp đồng trừu tượng, cho phép tầng Application định nghĩa cổng (Port) và tầng Infrastructure triển khai bộ điều hợp (Adapter).'
  },
  {
    text: 'Nguyên lý Open/Closed Principle (OCP) quy định các thành phần phần mềm cần:',
    difficulty: 'easy',
    rating: 1050,
    options: [
      'Mở cho việc mở rộng (Open for extension), đóng cho việc sửa đổi (Closed for modification)',
      'Mở mã nguồn cho cộng đồng và đóng toàn bộ các cổng mạng mạng',
      'Chỉ mở kết nối database khi có người dùng truy cập và đóng ngay sau đó',
      'Luôn mở quyền truy cập public cho tất cả các trường dữ liệu'
    ],
    correctIdx: 0,
    explanation: 'OCP giúp hệ thống mở rộng tính năng mới thông qua kế thừa hoặc đa hình mà không phải sửa lại mã nguồn hiện có, giảm thiểu rủi ro sinh lỗi hồi quy (regression).'
  },

  // ==========================================
  // DẢI 2: THÔNG HIỂU (INTERMEDIATE) - THETA [1100 - 1350]
  // ==========================================
  {
    text: 'Quy tắc Dependency Rule cốt lõi trong Clean Architecture của Robert C. Martin quy định chiều phụ thuộc của mã nguồn như thế nào?',
    difficulty: 'medium',
    rating: 1120,
    options: [
      'Các phụ thuộc mã nguồn chỉ được hướng vào trong, từ vòng ngoài vào vòng trong',
      'Các phụ thuộc chỉ được hướng từ trong ra ngoài',
      'Mọi tầng đều có thể tự do tham chiếu trực tiếp chéo nhau để tối ưu tốc độ',
      'Tầng Domain phải phụ thuộc vào thư viện ORM ở tầng Infrastructure'
    ],
    correctIdx: 0,
    explanation: 'Quy tắc vàng: Tên của bất kỳ đối tượng nào ở vòng ngoài (DB, Web, UI, ORM) tuyệt đối không được xuất hiện trong mã nguồn của vòng trong (Domain, Use Cases).'
  },
  {
    text: 'Repository Pattern mang lại giá trị kiến trúc quan trọng nhất là gì trong ứng dụng phân tầng?',
    difficulty: 'medium',
    rating: 1150,
    options: [
      'Trừu tượng hóa việc truy xuất dữ liệu, giúp tầng Use Cases thao tác như với một tập hợp trong bộ nhớ (in-memory collection)',
      'Tự động sao lưu cơ sở dữ liệu hàng ngày lên đám mây',
      'Thay thế hoàn toàn toàn bộ câu lệnh SQL bằng các biểu thức chính quy Regex',
      'Mã hóa toàn bộ các bản ghi trong cơ sở dữ liệu'
    ],
    correctIdx: 0,
    explanation: 'Repository giả lập một tập hợp in-memory, tách biệt hoàn toàn chi tiết lưu trữ (Postgres, Mongo, In-memory) khỏi nghiệp vụ ứng dụng.'
  },
  {
    text: 'Mẫu thiết kế Unit of Work thường được kết hợp với Repository Pattern nhằm giải quyết bài toán gì?',
    difficulty: 'medium',
    rating: 1180,
    options: [
      'Duy trì danh sách các thay đổi trong một nghiệp vụ và ghi nhận tất cả vào database trong một transaction duy nhất',
      'Tính toán thời gian phản hồi của từng CPU core',
      'Tự động viết unit test cho các lớp Controller',
      'Định tuyến các HTTP Request tới các Microservice phù hợp'
    ],
    correctIdx: 0,
    explanation: 'Unit of Work theo dõi các đối tượng bị thêm, sửa, xóa trong một ngữ cảnh nghiệp vụ và commit đồng loạt (Atomic Transaction), tránh nhiều lượt round-trip tới DB.'
  },
  {
    text: 'Tầng Application (Use Cases / Interactors) trong Clean Architecture chịu trách nhiệm chính về điều gì?',
    difficulty: 'medium',
    rating: 1210,
    options: [
      'Điều phối luồng dữ liệu đến và đi từ các Entity, hiện thực hóa các ca sử dụng cụ thể của ứng dụng',
      'Render giao diện HTML/CSS và quản lý DOM của trình duyệt',
      'Thiết kế bảng biểu, chỉ mục Index và Khóa ngoại trong PostgreSQL',
      'Quản lý cấu hình tường lửa và chứng chỉ SSL/TLS'
    ],
    correctIdx: 0,
    explanation: 'Tầng Use Cases chứa các quy tắc nghiệp vụ đặc thù của ứng dụng (Application-specific business rules), điều phối các Entity để hoàn thành ca sử dụng của người dùng.'
  },
  {
    text: 'Tại sao trong Clean Architecture, việc tầng Domain nhập khẩu (import) thư viện Sequelize/Mongoose/TypeORM lại bị coi là vi phạm nghiêm trọng?',
    difficulty: 'medium',
    rating: 1250,
    options: [
      'Vì làm tầng Domain bị gắn chặt với công nghệ lưu trữ, vi phạm tính độc lập với Framework',
      'Vì Sequelize không hỗ trợ ngôn ngữ JavaScript ES6',
      'Vì sẽ làm tăng dung lượng file package.json lên gấp đôi',
      'Vì trình duyệt web không thể tải được các thư viện ORM'
    ],
    correctIdx: 0,
    explanation: 'Domain phải là Pure Business Logic. Nếu gắn với ORM, khi thay đổi database hoặc framework, toàn bộ nghiệp vụ cốt lõi sẽ bị ảnh hưởng theo.'
  },
  {
    text: 'Nguyên lý Liskov Substitution Principle (LSP) yêu cầu rằng:',
    difficulty: 'medium',
    rating: 1280,
    options: [
      'Các đối tượng lớp con phải có thể thay thế cho đối tượng lớp cha mà không làm thay đổi tính đúng đắn của chương trình',
      'Mọi lớp cha bắt buộc phải là một Abstract Class',
      'Không được phép sử dụng kế thừa quá 2 cấp trong toàn bộ dự án',
      'Lớp con phải ghi đè (override) toàn bộ tất cả phương thức của lớp cha'
    ],
    correctIdx: 0,
    explanation: 'LSP bảo đảm rằng lớp kế thừa không phá vỡ các hành vi và ràng buộc (invariants) mà lớp cơ sở đã cam kết với các thành phần sử dụng nó.'
  },
  {
    text: 'Interface Segregation Principle (ISP) khuyến nghị điều gì khi thiết kế giao diện trong hệ thống?',
    difficulty: 'medium',
    rating: 1300,
    options: [
      'Nhiều giao diện hẹp, chuyên biệt hóa tốt hơn một giao diện chung cồng kềnh với nhiều phương thức không dùng tới',
      'Giao diện người dùng (UI) phải luôn được chia thành ít nhất 5 màn hình con',
      'Tất cả các hàm trong Interface bắt buộc phải nhận vào kiểu dữ liệu string',
      'Mỗi module chỉ được phép có tối đa một giao diện duy nhất'
    ],
    correctIdx: 0,
    explanation: 'ISP ngăn chặn tình trạng khách hàng (clients) bị ép buộc phải phụ thuộc vào các phương thức mà họ không hề sử dụng.'
  },
  {
    text: 'Factory Method Pattern giải quyết vấn đề gì tốt hơn so với việc gọi trực tiếp toán tử new?',
    difficulty: 'medium',
    rating: 1320,
    options: [
      'Ủy thác việc khởi tạo đối tượng cụ thể cho các lớp con hoặc hàm chuyên biệt, che giấu lớp triển khai thực tế',
      'Bảo đảm chỉ có một đối tượng tồn tại trong toàn bộ ứng dụng',
      'Tự động giải phóng bộ nhớ khi đối tượng không còn được trỏ tới',
      'Tăng tốc độ khởi động của Node.js runtime'
    ],
    correctIdx: 0,
    explanation: 'Factory Method đóng gói logic tạo lập, cho phép mã nguồn gọi sử dụng giao diện trừu tượng mà không bị phụ thuộc vào tên lớp cụ thể (Concrete Product).'
  },
  {
    text: 'Strategy Pattern thường được sử dụng nhằm mục đích gì trong thiết kế hướng đối tượng?',
    difficulty: 'medium',
    rating: 1340,
    options: [
      'Định nghĩa một họ các thuật toán, đóng gói từng thuật toán và cho phép chúng hoán đổi linh hoạt trong thời gian chạy',
      'Chuyển đổi giao diện của một lớp thành giao diện khác mà client mong đợi',
      'Cung cấp một giao diện thống nhất cho một tập hợp các giao diện trong một hệ thống con',
      'Gắn thêm trách nhiệm mới cho một đối tượng một cách động'
    ],
    correctIdx: 0,
    explanation: 'Strategy Pattern thay thế các cấu trúc điều kiện switch/case hoặc if/else phức tạp bằng các đối tượng thuật toán có thể thay thế cho nhau tại runtime.'
  },
  {
    text: 'Adapter Pattern hữu ích nhất trong tình huống nào sau đây?',
    difficulty: 'medium',
    rating: 1350,
    options: [
      'Khi cần tích hợp một thư viện hoặc dịch vụ bên thứ ba có giao diện không tương thích với giao diện mà hệ thống yêu cầu',
      'Khi cần tạo ra một bản sao chính xác của một đối tượng phức tạp',
      'Khi muốn giám sát trạng thái của một đối tượng và thông báo cho nhiều đối tượng khác',
      'Khi muốn gom nhiều câu truy vấn SQL thành một truy vấn đơn'
    ],
    correctIdx: 0,
    explanation: 'Adapter hoạt động như một bộ chuyển đổi phích cắm, chuyển đổi interface của lớp hiện có sang interface mà mã nghiệp vụ của bạn kỳ vọng.'
  },

  // ==========================================
  // DẢI 3: VẬN DỤNG (ADVANCED) - THETA [1400 - 1650]
  // ==========================================
  {
    text: 'Trong kiến trúc CQRS (Command Query Responsibility Segregation), lý do cốt lõi của việc tách biệt Model Đọc (Query) và Model Ghi (Command) là gì?',
    difficulty: 'hard',
    rating: 1420,
    options: [
      'Mô hình đọc và ghi có yêu cầu về hiệu năng, cấu trúc dữ liệu và tính nhất quán hoàn toàn khác nhau',
      'Để tránh việc lập trình viên phải viết chung một file mã nguồn',
      'Bắt buộc phải sử dụng 2 nhà cung cấp đám mây khác nhau cho tính sẵn sàng',
      'Chỉ để tuân thủ cú pháp mới của TypeScript 5'
    ],
    correctIdx: 0,
    explanation: 'Ghi đòi hỏi kiểm tra nghiệp vụ phức tạp, bảo toàn Invariants; trong khi Đọc đòi hỏi tối ưu tốc độ, phẳng hóa dữ liệu (denormalization) để trả về UI ngay lập tức.'
  },
  {
    text: 'Specification Pattern giúp ích gì khi xây dựng các câu truy vấn nghiệp vụ phức tạp trong DDD?',
    difficulty: 'hard',
    rating: 1460,
    options: [
      'Đóng gói quy tắc nghiệp vụ thành đối tượng có thể kiểm tra (IsSatisfiedBy) và ghép nối logic AND/OR/NOT tái sử dụng',
      'Tự động tạo ra các biểu đồ Sequence Diagram từ mã nguồn Java',
      'Chuyển đổi tự động từ cơ sở dữ liệu SQL sang MongoDB',
      'Quản lý quyền đọc ghi file trên hệ điều hành Linux'
    ],
    correctIdx: 0,
    explanation: 'Specification đóng gói vị từ nghiệp vụ (Predicate), vừa dùng để lọc dữ liệu trong Repository, vừa dùng để xác thực hợp lệ trên một Entity trong bộ nhớ.'
  },
  {
    text: 'Transactional Outbox Pattern giải quyết thách thức nào trong kiến trúc Event-Driven Microservices?',
    difficulty: 'hard',
    rating: 1510,
    options: [
      'Bảo đảm tính nguyên tử (Atomicity): Cập nhật DB và phát Domain Event vào Message Broker (Kafka/RabbitMQ) cùng thành công hoặc cùng thất bại',
      'Nén kích thước email trước khi gửi ra ngoài mạng Internet',
      'Chống tấn công DDoS vào cổng API Gateway',
      'Tự động khôi phục mật khẩu người dùng bị mất'
    ],
    correctIdx: 0,
    explanation: 'Lưu Event vào bảng outbox cùng transaction với dữ liệu nghiệp vụ, sau đó một worker riêng đọc và đẩy vào Message Broker, loại bỏ hoàn toàn hiện tượng dual-write thất bại.'
  },
  {
    text: 'Decorator Pattern trong triển khai Clean Architecture thường được áp dụng hiệu quả nhất cho mục đích nào?',
    difficulty: 'hard',
    rating: 1560,
    options: [
      'Bổ sung các mối quan tâm xuyên suốt (Cross-cutting concerns như Caching, Logging, Performance Metrics, Retry) quanh Use Case',
      'Thay đổi giao diện màu sắc của các nút bấm trên website',
      'Tạo ra các hiệu ứng hoạt họa Animation cho ứng dụng React',
      'Tự động định dạng lại thụt đầu dòng (indentation) của file source code'
    ],
    correctIdx: 0,
    explanation: 'Decorator bọc lấy Interface Use Case/Repository để chèn Logging, Caching, Audit Trail mà không phải sửa một dòng mã nghiệp vụ nào bên trong Use Case gốc.'
  },
  {
    text: 'Domain Events trong Domain-Driven Design đại diện cho điều gì và nên được phát sinh từ đâu?',
    difficulty: 'hard',
    rating: 1600,
    options: [
      'Ghi nhận một sự kiện nghiệp vụ quan trọng đã diễn ra trong quá khứ, phát sinh từ bên trong Aggregate Root',
      'Là các sự kiện click chuột hoặc gõ phím từ phía giao diện người dùng',
      'Là các tín hiệu phần cứng từ card mạng Ethernet',
      'Là các câu thông báo lỗi HTTP 500 do web server trả về'
    ],
    correctIdx: 0,
    explanation: 'Domain Event là đối tượng bất biến mô tả điều gì đó đã xảy ra trong miền nghiệp vụ (ví dụ: OrderPaid, StudentEnrolled), do Aggregate sinh ra khi thay đổi trạng thái thành công.'
  },
  {
    text: 'Circuit Breaker Pattern bảo vệ hệ thống phân tán khỏi tình huống sự cố nào?',
    difficulty: 'hard',
    rating: 1630,
    options: [
      'Ngăn chặn sự cố sụp đổ dây chuyền (Cascading Failure) khi một dịch vụ phụ thuộc phản hồi chậm hoặc bị treo',
      'Bảo vệ server khỏi hiện tượng đoản mạch phần cứng nguồn điện',
      'Tự động ngắt kết nối của các tài khoản đăng nhập sai quá 5 lần',
      'Xóa sạch các file log khi dung lượng ổ cứng đầy trên 90%'
    ],
    correctIdx: 0,
    explanation: 'Khi phát hiện downstream service bị lỗi liên tục, Circuit Breaker ngắt mạch ngay (OPEN state) để trả về fallback nhanh, không tiêu tốn thread và tài nguyên vô ích.'
  },
  {
    text: 'Khi thiết kế ranh giới Aggregate trong DDD, nguyên tắc vàng nào sau đây cần được tuân thủ nghiêm ngặt?',
    difficulty: 'hard',
    rating: 1650,
    options: [
      'Mọi thay đổi trạng thái bên trong Aggregate bắt buộc phải đi qua Aggregate Root và trong một Transaction chỉ sửa một Aggregate',
      'Mọi bảng trong database phải gom chung vào một Aggregate duy nhất',
      'Một Aggregate phải chứa ít nhất 20 Entities khác nhau',
      'Các Entity bên ngoài được phép trực tiếp sửa đổi thuộc tính của Entity bên trong Aggregate'
    ],
    correctIdx: 0,
    explanation: 'Aggregate Root là cổng duy nhất kiểm soát Invariants. Tham chiếu từ bên ngoài chỉ được trỏ tới ID của Root, không được sửa các Entity nội bộ bên trong.'
  },

  // ==========================================
  // DẢI 4: THÀNH THẠO / CHUYÊN GIA (EXPERT) - THETA [1700 - 1950]
  // ==========================================
  {
    text: 'Trong kiến trúc Event Sourcing, trạng thái hiện tại (Current State) của một đối tượng được xác định bằng cách nào?',
    difficulty: 'hard',
    rating: 1720,
    options: [
      'Bằng cách phát lại (replaying) toàn bộ chuỗi các Domain Events tuần tự từ điểm khởi đầu (hoặc từ Snapshot gần nhất)',
      'Bằng cách đọc một bản ghi duy nhất được ghi đè liên tục trong bảng SQL',
      'Bằng cách tải file PDF sao lưu hàng tuần của hệ thống',
      'Bằng cách truy vấn trực tiếp vào bộ nhớ RAM của người dùng cuối'
    ],
    correctIdx: 0,
    explanation: 'Event Sourcing không lưu trạng thái cuối, mà lưu trữ nguồn sự thật duy nhất (Source of Truth) là chuỗi các biến cố lịch sử (Event Stream), cho phép audit và time-traveling hoàn hảo.'
  },
  {
    text: 'Optimistic Offline Lock (Khóa lạc quan) thường được triển khai như thế nào trong kiến trúc cơ sở dữ liệu phân tán?',
    difficulty: 'hard',
    rating: 1780,
    options: [
      'Sử dụng trường version (hoặc timestamp), khi UPDATE kiểm tra version cũ và tăng version mới; nếu không khớp báo lỗi ConcurrencyConflict',
      'Khóa toàn bộ bảng dữ liệu trong suốt thời gian người dùng mở form sửa trên trình duyệt',
      'Tắt hoàn toàn tính năng đa luồng của cơ sở dữ liệu',
      'Bắt buộc người dùng phải xếp hàng và chờ người trước hoàn tất tác vụ'
    ],
    correctIdx: 0,
    explanation: 'WHERE id = $id AND version = $old_version. Nếu số dòng ảnh hưởng bằng 0, chứng tỏ có phiên khác đã can thiệp, hệ thống ném ngoại lệ xung đột đồng thời để xử lý.'
  },
  {
    text: 'Saga Pattern trong kiến trúc Microservices giải quyết bài toán giao dịch phân tán (Distributed Transactions) thay thế cho giải pháp 2PC như thế nào?',
    difficulty: 'hard',
    rating: 1840,
    options: [
      'Thực hiện một chuỗi các giao dịch cục bộ độc lập, và nếu một bước thất bại sẽ kích hoạt các giao dịch bù trừ (Compensating Transactions) theo chiều ngược lại',
      'Bắt buộc các cơ sở dữ liệu phải dùng chung một ổ cứng vật lý',
      'Bỏ qua toàn bộ lỗi và ghi nhận giao dịch thành công trong mọi trường hợp',
      'Chuyển toàn bộ dữ liệu về một máy chủ đơn để xử lý tuần tự'
    ],
    correctIdx: 0,
    explanation: 'Saga thay thế giao dịch phân tán 2PC cồng kềnh bằng chuỗi Local Transactions kèm Compensating Actions (hành động đảo ngược), áp dụng qua Choreography hoặc Orchestration.'
  },
  {
    text: 'Kiến trúc Hexagonal Architecture (Ports and Adapters) của Alistair Cockburn có mối quan hệ tương đồng cốt lõi như thế nào với Clean Architecture?',
    difficulty: 'hard',
    rating: 1880,
    options: [
      'Cùng chung tư tưởng: Đặt Business Logic ở trung tâm, giao tiếp với thế giới bên ngoài thông qua Ports (giao diện) và Adapters (triển khai kỹ thuật)',
      'Hexagonal chỉ dùng cho ứng dụng di động, còn Clean Architecture chỉ dùng cho web',
      'Hexagonal bắt buộc mọi lớp phải có đúng 6 phương thức công khai',
      'Hai kiến trúc hoàn toàn trái ngược nhau và không thể kết hợp trong thực tế'
    ],
    correctIdx: 0,
    explanation: 'Cả hai đều là kiến trúc hướng tâm (Inverted Dependency), phân biệt Driver/Driven Ports và Adapters giúp kiểm thử độc lập mà không cần môi trường ngoài.'
  },
  {
    text: 'Khái niệm "Anemic Domain Model" (Mô hình miền thiếu máu) bị Martin Fowler coi là một Anti-pattern nghiêm trọng vì lý do gì?',
    difficulty: 'hard',
    rating: 1920,
    options: [
      'Các Entity chỉ toàn chứa getters/setters thụ động (chỉ có dữ liệu), trong khi toàn bộ logic nghiệp vụ bị dồn vào các lớp Service, làm mất tính đóng gói của OOP',
      'Hệ thống tiêu tốn quá nhiều bộ nhớ RAM khi chạy trong môi trường Kubernetes',
      'Ứng dụng không có giao diện đồ họa cho người dùng',
      'Cơ sở dữ liệu bị thiếu các chỉ mục Index quan trọng'
    ],
    correctIdx: 0,
    explanation: 'Anemic Model biến đối tượng thành túi chứa dữ liệu thuần túy (như lập trình thủ tục), khiến nghiệp vụ bị phân tán rải rác trong các Services, khó kiểm soát Invariants.'
  },
  {
    text: 'Để tối ưu hóa hiệu năng cực cao (Zero-allocation / Sub-millisecond latency) trong lõi Domain của hệ thống tài chính Clean Architecture, kỹ thuật nào sau đây được ưu tiên?',
    difficulty: 'hard',
    rating: 1950,
    options: [
      'Tái sử dụng đối tượng (Object Pooling), hạn chế cấp phát bộ nhớ động (avoid GC pauses), và dùng cấu trúc dữ liệu nguyên thủy phù hợp',
      'Gọi API OpenAI để sinh mã tối ưu hóa tự động tại thời điểm chạy',
      'Thêm nhiều tầng trừu tượng Interface hơn nữa để trình biên dịch tự tối ưu',
      'Chuyển toàn bộ logic sang chạy trên Stored Procedures của cơ sở dữ liệu'
    ],
    correctIdx: 0,
    explanation: 'Trong hệ thống xử lý giao dịch cao cấp (HFT, FinTech), Garbage Collection Pause là rủi ro lớn nhất; việc hạn chế cấp phát heap và tối ưu CPU cache alignment là chìa khóa.'
  }
];

async function seedAdaptiveItemBank() {
  console.log('🚀 Bắt đầu cập nhật Ngân hàng câu hỏi Thích ứng CAT (Adaptive Item Bank)...');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Kiểm tra đề thi Clean Architecture
    let quizRes = await client.query('SELECT id, title FROM quizzes WHERE id = $1', [ADAPTIVE_QUIZ_ID]);
    if (quizRes.rows.length === 0) {
      console.log('⚠️ Không tìm thấy ID cố định, tìm theo tiêu đề...');
      quizRes = await client.query("SELECT id, title FROM quizzes WHERE title ILIKE '%Clean Architecture%' LIMIT 1");
    }

    let targetQuizId = ADAPTIVE_QUIZ_ID;
    if (quizRes.rows.length > 0) {
      targetQuizId = quizRes.rows[0].id;
    }

    console.log(`📌 Đề thi mục tiêu: "${quizRes.rows[0]?.title || 'Clean Architecture'}" (ID: ${targetQuizId})`);

    // 2. Cập nhật cấu hình đề thi thành CAT
    await client.query(`
      UPDATE quizzes 
      SET 
        is_adaptive = true,
        min_questions = 8,
        max_questions = 15,
        quiz_type = 'exam',
        is_published = true,
        title = 'Khảo Thí Thích Ứng Năng Lực Kiến Trúc Clean Architecture & SOLID (CAT Elo-IRT)',
        description = 'Bài thi khảo thí thích ứng máy tính (Computerized Adaptive Testing). Độ khó câu hỏi tự động căn chỉnh thời gian thực theo năng lực thí sinh dựa trên hàm Logistic Rasch 1PL và xếp hạng Elo.'
      WHERE id = $1
    `, [targetQuizId]);

    // 3. Xóa các câu hỏi cũ của đề này
    const delRes = await client.query('DELETE FROM questions WHERE quiz_id = $1', [targetQuizId]);
    console.log(`🗑️ Đã xóa ${delRes.rowCount} câu hỏi cũ để nạp ngân hàng câu hỏi thích ứng chuẩn hóa.`);

    // 4. Chèn 32 câu hỏi mới với độ khó tâm trắc học đa dạng
    let insertedCount = 0;
    for (let i = 0; i < ADAPTIVE_QUESTIONS.length; i++) {
      const q = ADAPTIVE_QUESTIONS[i];
      const qRes = await client.query(`
        INSERT INTO questions (
          quiz_id, question_text, question_type, correct_answer_index,
          explanation, time_limit_seconds, difficulty, difficulty_rating,
          times_served, times_correct, status, question_order
        )
        VALUES ($1, $2, 'single_choice', $3, $4, 60, $5, $6, 0, 0, 'APPROVED', $7)
        RETURNING id
      `, [
        targetQuizId,
        q.text,
        q.correctIdx,
        q.explanation,
        q.difficulty,
        q.rating,
        i + 1
      ]);

      const qId = qRes.rows[0].id;

      // Chèn các lựa chọn
      for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
        await client.query(`
          INSERT INTO question_options (question_id, option_index, option_text, is_correct)
          VALUES ($1, $2, $3, $4)
        `, [
          qId,
          optIdx,
          q.options[optIdx],
          optIdx === q.correctIdx
        ]);
      }
      insertedCount++;
    }

    console.log(`✅ Đã nạp thành công ${insertedCount} câu hỏi thích ứng với đầy đủ 4 dải năng lực [850 - 1950]!`);

    // 5. Cân chỉnh độ khó toàn bộ ngân hàng câu hỏi còn lại trong hệ thống
    // Tạo phân bổ độ khó thực tế theo Gauss/Uniform để khi bất kỳ đề nào bật thích ứng cũng chạy chuẩn
    console.log('🔄 Đang cân chỉnh Item Difficulty Rating cho toàn bộ ngân hàng câu hỏi hệ thống...');
    await client.query(`
      UPDATE questions
      SET difficulty_rating = CASE
        WHEN difficulty = 'easy' THEN (850 + (abs(hashtext(id::text)) % 200))
        WHEN difficulty = 'hard' THEN (1450 + (abs(hashtext(id::text)) % 350))
        ELSE (1150 + (abs(hashtext(id::text)) % 200))
      END
      WHERE quiz_id != $1
    `, [targetQuizId]);

    await client.query('COMMIT');
    console.log('🎉 Hoàn tất cập nhật Ngân hàng câu hỏi thích ứng và cân chỉnh tâm trắc học!');

    // In thống kê kiểm tra
    const stats = await client.query(`
      SELECT 
        CASE 
          WHEN difficulty_rating < 1100 THEN '1. Cơ bản (800-1099)'
          WHEN difficulty_rating < 1400 THEN '2. Thông hiểu (1100-1399)'
          WHEN difficulty_rating < 1700 THEN '3. Vận dụng (1400-1699)'
          ELSE '4. Chuyên gia (1700+)'
        END AS tier,
        COUNT(*) as total,
        ROUND(AVG(difficulty_rating)) as avg_rating,
        MIN(difficulty_rating) as min_rating,
        MAX(difficulty_rating) as max_rating
      FROM questions 
      WHERE quiz_id = $1
      GROUP BY 1
      ORDER BY 1
    `, [targetQuizId]);

    console.log('\n📊 Phân bổ ngân hàng câu hỏi theo dải năng lực IRT / Elo:');
    console.table(stats.rows);

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Lỗi nạp ngân hàng câu hỏi thích ứng:', err);
    process.exit(1);
  } finally {
    client.release();
    process.exit(0);
  }
}

seedAdaptiveItemBank();
