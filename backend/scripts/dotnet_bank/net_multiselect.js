// Bộ 44 Câu hỏi Chọn nhiều đáp án (Multi-Select: từ 2 đến 3 đáp án đúng) phủ khắp 6 chuyên đề NET1–NET6
// Thiết kế sát đề thi thực tế môn Lập trình .NET & C# (Khoa CNTT - ĐH Bách khoa ĐN)
module.exports = [
  // ==================== NET1: CLR & C# CORE (6 câu) ====================
  {
    chapter: 'NET1',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: '(Chọn nhiều đáp án) Trong hệ thống kiểu dữ liệu CTS của C# / .NET, những kiểu nào dưới đây thuộc nhóm **Kiểu giá trị (Value Types)**?',
    options: [
      'Kiểu cấu trúc `struct` (ví dụ `DateTime`, `Point` hoặc `struct` tự định nghĩa).',
      'Kiểu liệt kê `enum` (ví dụ `enum OrderStatus { Pending, Paid }`).',
      'Kiểu chuỗi văn bản `string` (`System.String`).',
      'Kiểu giao diện `interface` và kiểu ủy quyền `delegate`.'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Kiến thức cốt lõi: Hệ thống kiểu C# chia làm **Value Types** (lưu trực tiếp giá trị: các kiểu số nguyên/thực `int, double, decimal`, `bool`, `char`, mọi **`struct`** và mọi **`enum`**) và **Reference Types** (lưu tham chiếu trên Managed Heap: `class`, `interface`, `delegate`, `object`, `string`, `array`).',
      '✅ Giải thích các đáp án đúng: Cả `struct` và `enum` đều kế thừa ngầm từ `System.ValueType` nên là **Value Types** chính hiệu.',
      '⚠️ Bẫy rất hay nhầm trong đề thi nhiều đáp án: Rất nhiều bạn tưởng `string` là kiểu nguyên thủy Value Type vì cú pháp viết thường — thực tế **`string` (`System.String`) là một `sealed class` (Reference Type)**!'
    ].join('\n')
  },
  {
    chapter: 'NET1',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: '(Chọn nhiều đáp án) Những từ khóa nào trong khai báo tham số phương thức C# cho phép truyền biến theo **cơ chế tham chiếu (Pass by Reference)** thay vì tạo bản sao giá trị?',
    options: [
      'Từ khóa `ref` (truyền tham chiếu hai chiều, biến phải khởi tạo trước khi gọi).',
      'Từ khóa `out` (truyền tham chiếu đầu ra, bắt buộc gán giá trị bên trong hàm).',
      'Từ khóa `in` (truyền tham chiếu chỉ đọc từ C# 7.2+, cấm sửa giá trị bên trong hàm).',
      'Từ khóa `params` (gom danh sách đối số rời rạc ở cuối hàm thành mảng một chiều).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: C# hiện đại có đúng bộ ba từ khóa truyền địa chỉ tham chiếu vùng nhớ của biến đối số là **`ref`**, **`out`** và **`in`**.',
      '✅ Giải thích các đáp án đúng: `ref` (đọc & sửa), `out` (bắt buộc gán đầu ra), và `in` (tham chiếu chỉ đọc giúp tránh chi phí copy `struct` lớn mà vẫn an toàn không bị sửa).',
      '⚠️ Bẫy đề thi: Từ khóa `params` chỉ là cú pháp đường gom các đối số thành mảng `T[]` truyền theo giá trị tham chiếu mảng thông thường chứ KHÔNG truyền tham chiếu tới bản thân biến của nơi gọi (không thể kết hợp `params` với `ref`/`out`/`in`).'
    ].join('\n')
  },
  {
    chapter: 'NET1',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: '(Chọn nhiều đáp án) Những khẳng định nào sau đây là ĐÚNG về cơ chế hoạt động của **Garbage Collector (GC)** trên nền tảng CLR (.NET)?',
    options: [
      'GC phân chia các đối tượng trên Managed Heap thành đúng 3 thế hệ là Generation 0, Generation 1 và Generation 2.',
      'GC tự động thu hồi vùng nhớ của các đối tượng không còn gốc tham chiếu nào trỏ tới tại thời điểm không tất định.',
      'GC tự động đóng tức thì mọi kết nối `SqlConnection` và `FileStream` ngay tại dấu ngoặc nhọn kết thúc hàm.',
      'Lập trình viên C# bắt buộc phải dùng toán tử `delete` để kích hoạt GC sau mỗi lần dùng toán tử `new`.'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Kiến thức cốt lõi: Bộ thu gom rác của CLR quản lý **Managed Heap** theo mô hình 3 thế hệ (**Gen 0, Gen 1, Gen 2**) và hoạt động theo chu kỳ không tất định (non-deterministic) khi có áp lực cấp phát bộ nhớ.',
      '✅ Giải thích các đáp án đúng: Hai mệnh đề về 3 thế hệ (0, 1, 2) và thu hồi tự động đối tượng mồ côi trên Managed Heap là chuẩn xác 100%.',
      '⚠️ Bẫy loại trừ: GC **không tự đóng tức thì** tài nguyên Unmanaged (`SqlConnection`, `FileStream` phải giải phóng chủ động qua `IDisposable.Dispose()` / khối `using`), và C# hoàn toàn **không có toán tử `delete`**.'
    ].join('\n')
  },
  {
    chapter: 'NET1',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: '(Chọn nhiều đáp án) Trong câu lệnh phân nhánh `switch (expr)` chuẩn của ngôn ngữ C#, biểu thức `expr` được phép mang những kiểu dữ liệu nào dưới đây?',
    options: [
      'Kiểu số nguyên 64-bit `long` và số nguyên 32-bit `int`.',
      'Kiểu chuỗi ký tự `string` và kiểu liệt kê `enum`.',
      'Kiểu ký tự đơn `char` và kiểu số nguyên `byte`.',
      'Một đối tượng `SqlConnection` chưa dùng biểu thức đối sánh mẫu (pattern matching).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với C/C++ (chỉ cho số nguyên/`char`/`enum`) hay Java (cấm `long` trong `switch`), ngôn ngữ **C# hỗ trợ cực rộng** trong `switch` truyền thống: mọi kiểu số nguyên (`byte, short, int, long` có dấu và không dấu), `char`, `bool`, `enum` và **`string`**!',
      '✅ Giải thích các đáp án đúng: Cả 3 nhóm `(long, int)`, `(string, enum)` và `(char, byte)` đều hợp lệ 100% trong `switch` của C#.',
      '⚠️ Lưu ý: Đối tượng `class` bất kỳ như `SqlConnection` không phải hằng biên dịch nên không dùng làm hằng nhãn `case` truyền thống được.'
    ].join('\n')
  },
  {
    chapter: 'NET1',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: '(Chọn nhiều đáp án) Khi so sánh trường hằng **`const`** và trường chỉ đọc **`readonly`** trong một lớp C#, những phát biểu nào sau đây là CHÍNH XÁC?',
    options: [
      'Trường `const` bắt buộc phải gán giá trị cố định ngay tại dòng khai báo ở thời điểm biên dịch (compile-time).',
      'Trường `readonly` cho phép gán hoặc tính toán giá trị động bên trong hàm dựng (Constructor) của lớp đó.',
      'Trường `const` luôn ngầm định là thành viên tĩnh (`static`), nếu viết gộp `static const` sẽ bị lỗi biên dịch.',
      'Trường `readonly` chỉ áp dụng được cho kiểu `int`, hoàn toàn không dùng được cho kiểu tham chiếu như `AppDbContext`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: `const` là hằng biên dịch ngầm định `static`, còn `readonly` là trường chỉ đọc thời gian chạy (hỗ trợ cả instance lẫn `static readonly`, và dùng được cho **mọi kiểu đối tượng** như `private readonly AppDbContext _db;`).',
      '✅ Giải thích các đáp án đúng: Ba phát biểu về thời điểm gán compile-time của `const`, gán trong Constructor của `readonly`, và tính chất ngầm định `static` của `const` đều hoàn toàn chính xác.',
      '⚠️ Bẫy thường gặp: Phương án cuối sai vì trong ASP.NET Core MVC, mọi service/DbContext tiêm qua Constructor đều được khai báo là `private readonly`!'
    ].join('\n')
  },
  {
    chapter: 'NET1',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: '(Chọn nhiều đáp án) Những điều kiện nào là BẮT BUỘC để một thư viện `.dll` trong .NET trở thành **Shared Assembly** lưu trữ dùng chung cho nhiều ứng dụng trong **Global Assembly Cache (GAC)**?',
    options: [
      'Assembly phải được ký định danh **Strong Name** bằng cặp khóa mật mã công khai / bí mật (`.snk`).',
      'Assembly được đăng ký cài đặt vào kho GAC thông qua công cụ SDK chuẩn như `GacUtil.exe` (hoặc Windows Installer).',
      'Assembly bắt buộc phải xóa bỏ hoàn toàn phần siêu dữ liệu Assembly Manifest trước khi biên dịch.',
      'Mọi lớp bên trong Assembly bắt buộc phải khai báo phạm vi truy cập là `private` hoặc `internal`.'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Kiến thức cốt lõi: Để khắc phục sự cố "DLL Hell" và cho phép nhiều phiên bản của cùng một thư viện chạy song song trên một máy chủ, Shared Assembly trong **GAC** yêu cầu định danh duy nhất toàn cầu.',
      '✅ Giải thích các đáp án đúng: Bắt buộc phải ký **Strong Name** (tạo bởi `sn.exe`, lưu tên + version + culture + public key token trong Manifest) và cài đặt vào GAC (qua `GacUtil.exe` hoặc bộ cài MSI).',
      '⚠️ Bẫy loại trừ: Mọi Assembly .NET đều bắt buộc có Manifest, và thư viện chia sẻ cho bên ngoài dùng đương nhiên phải có các lớp `public`!'
    ].join('\n')
  },

  // ==================== NET2: OOP, DELEGATE, EVENT & EXCEPTION (6 câu) ====================
  {
    chapter: 'NET2',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: '(Chọn nhiều đáp án) Những phát biểu nào sau đây là ĐÚNG về **Hàm dựng (Constructor)** trong lập trình hướng đối tượng C#?',
    options: [
      'Một lớp có thể có nhiều instance constructors cùng tên nhưng khác danh sách tham số (nạp chồng — Overloading).',
      'Một lớp có thể khai báo `static` constructor (không tham số, không từ khóa phạm vi truy cập) để khởi tạo thành viên tĩnh.',
      'Một constructor có thể được đặt phạm vi `private` để ngăn các lớp bên ngoài tự ý khởi tạo đối tượng bằng `new`.',
      'Mọi constructor trong C# bắt buộc phải khai báo tường minh kiểu trả về là `void` đứng trước tên lớp.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Constructor trong C# trùng tên với lớp và **tuyệt đối không có kiểu trả về** (kể cả chữ `void` — nếu viết `public void Student()` trong `class Student` thì trình biên dịch báo lỗi thành viên trùng tên lớp!).',
      '✅ Giải thích các đáp án đúng: C# hỗ trợ đầy đủ **Constructor Overloading**, **Static Constructor** (`static MyClass()` tự chạy đúng 1 lần duy nhất) và **Private Constructor** (ứng dụng trong mẫu Singleton / lớp hằng tiện ích).',
      '⚠️ Nhớ kỹ cho câu nhiều đáp án: Trong đề giữa kỳ DUT từng bẫy thí sinh tưởng constructor không thể là `private` hoặc không thể là `static` — cả hai đều HỢP LỆ trong C#!'
    ].join('\n')
  },
  {
    chapter: 'NET2',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: '(Chọn nhiều đáp án) Khi so sánh **Lớp trừu tượng (`abstract class`)** và **Giao diện (`interface`)** trong C#, những nhận định nào dưới đây là CHÍNH XÁC?',
    options: [
      'Cả `abstract class` và `interface` đều không thể khởi tạo thể hiện trực tiếp bằng toán tử `new`.',
      'Một lớp C# chỉ được kế thừa từ tối đa 1 `abstract class`, nhưng được phép cài đặt đồng thời nhiều `interface`.',
      '`abstract class` có thể khai báo trường dữ liệu thể hiện (instance fields) và hàm dựng (constructors), còn `interface` thì không.',
      'Một lớp thông thường (không `abstract`) khi cài đặt `interface` có quyền bỏ trống một nửa số phương thức của `interface` đó.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: `abstract class` phục vụ quan hệ kế thừa bản chất *"is-a"* có chia sẻ trạng thái (`fields`) và chuỗi khởi tạo (`constructors`), còn `interface` định nghĩa hợp đồng năng lực *"can-do"* hỗ trợ đa kế thừa giao diện.',
      '✅ Giải thích các đáp án đúng: Không thể `new` trực tiếp cả hai; đơn kế thừa lớp vs đa thực thi interface; và chỉ `abstract class` mới chứa instance fields cùng constructors.',
      '⚠️ Bẫy loại trừ: C# **không cho phép partial implementation** của interface trên lớp cụ thể — lớp không `abstract` bắt buộc phải thực thi đủ 100% thành viên chưa có thân mặc định của interface!'
    ].join('\n')
  },
  {
    chapter: 'NET2',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: '(Chọn nhiều đáp án) Trong cơ chế xử lý ngoại lệ của C#, những cấu trúc tổ hợp khối lệnh `try` nào dưới đây là HỢP LỆ về mặt cú pháp biên dịch?',
    options: [
      'Khối `try` đi kèm một hoặc nhiều khối `catch` (sắp xếp từ ngoại lệ con cụ thể đến ngoại lệ cha tổng quát).',
      'Khối `try` đi kèm duy nhất một khối `finally` mà không có khối `catch` nào (`try ... finally`).',
      'Khối `try` đi kèm các khối `catch` và kết thúc bằng đúng một khối `finally` (`try ... catch ... finally`).',
      'Khối `try` đứng độc lập một mình hoặc đi kèm liên tiếp hai khối `finally` trong cùng một câu lệnh.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Quy tắc cốt lõi: Một khối `try` trong C# bắt buộc phải đi kèm **ít nhất một `catch` HOẶC một `finally`** (và mỗi `try` chỉ có tối đa 1 `finally`).',
      '✅ Giải thích các đáp án đúng: Cả 3 dạng `try-catch`, `try-finally` (cực kỳ phổ biến khi câu lệnh `using` tự biên dịch ra nhằm dọn tài nguyên mà vẫn để ngoại lệ bay lên tầng gọi xử lý!) và `try-catch-finally` đều hợp lệ 100%.',
      '⚠️ Bẫy đề thi: Khối `try` đứng trơ trọi một mình hoặc gắn 2 khối `finally` cho 1 `try` luôn bị báo lỗi biên dịch.'
    ].join('\n')
  },
  {
    chapter: 'NET2',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: '(Chọn nhiều đáp án) Những phát biểu nào sau đây là ĐÚNG về **`Delegate`** và từ khóa sự kiện **`event`** trong ngôn ngữ C#?',
    options: [
      '`Delegate` là kiểu tham chiếu (`Reference Type`) an toàn kiểu, dùng để trỏ tới một hoặc nhiều phương thức có cùng chữ ký.',
      'Mọi `Delegate` trong C# đều hỗ trợ **Multicast** (kết nối nhiều hàm vào danh sách gọi bằng toán tử `+=` và gỡ bằng `-=`).',
      'Khi khai báo `public event EventHandler Clicked;`, các lớp bên ngoài chỉ được phép dùng `+=` và `-=`, không được tự ý gọi phát sự kiện.',
      'Một phương thức gắn vào `Delegate` trong C# bắt buộc luôn phải có kiểu trả về là `object` và không được nhận tham số.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: `Delegate` kế thừa từ `System.MulticastDelegate` (kiểu tham chiếu, an toàn kiểu lúc compile, hỗ trợ gọi chuỗi nhiều hàm `+=` / `-=`), và từ khóa `event` bọc bảo vệ delegate khỏi việc bị lớp ngoài gán `= null` hoặc kích hoạt giả mạo.',
      '✅ Giải thích các đáp án đúng: Các mệnh đề đúng bao quát trọn vẹn bản chất của `Delegate`, `MulticastDelegate` và tính đóng gói của `event`.',
      '⚠️ Liên hệ đề cuối kỳ DUT (`CK#18`): Phương thức cuối sai vì `Delegate` chấp nhận chữ ký có bất kỳ danh sách tham số và bất kỳ kiểu trả về nào (`void`, `int`, `bool`, `Task`...), không bắt buộc trả về `object`!'
    ].join('\n')
  },
  {
    chapter: 'NET2',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1550,
    questionText: '(Chọn nhiều đáp án) Khi viết một lớp Generic `public class Service<T>` trong C#, những cú pháp ràng buộc kiểu (`where T : ...`) nào dưới đây là HỢP LỆ?',
    options: [
      '`where T : class, new()` (yêu cầu `T` là kiểu tham chiếu và có hàm dựng công khai không tham số, với `new()` đặt ở cuối).',
      '`where T : struct` (yêu cầu `T` phải là kiểu giá trị không cho phép null).',
      '`where T : BaseEntity, IDisposable` (yêu cầu `T` kế thừa `BaseEntity` đứng đầu rồi cài đặt giao diện `IDisposable`).',
      '`where T : new(), class` (đặt ràng buộc `new()` đứng trước ràng buộc chính `class`).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Quy tắc cú pháp **Generic Constraints** trong C#: Ràng buộc chính (`class`, `struct`, hoặc tên `BaseClass`) nếu có thì **phải đứng ĐẦU TIÊN**; tiếp theo là các `Interface`; và ràng buộc **`new()` bắt buộc phải đứng CUỐI CÙNG**!',
      '✅ Giải thích các đáp án đúng: `where T : class, new()`, `where T : struct` và `where T : BaseEntity, IDisposable` đều tuân thủ chuẩn xác thứ tự ngữ pháp của trình biên dịch Roslyn.',
      '⚠️ Bẫy biên dịch: Viết `where T : new(), class` lập tức dính lỗi biên dịch `CS0401: The new() constraint must be the last constraint specified`!'
    ].join('\n')
  },
  {
    chapter: 'NET2',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: '(Chọn nhiều đáp án) Những thành phần nào sau đây được phép khai báo bên trong một **`interface`** chuẩn của C# (mà không phải là trường dữ liệu trạng thái thể hiện)?',
    options: [
      'Khai báo chữ ký Phương thức (Methods) và Thuộc tính (Properties `{ get; set; }`).',
      'Khai báo Sự kiện (`event`) và Bộ chỉ mục (`Indexer`, ví dụ `string this[int index] { get; }`).',
      'Trường dữ liệu thể hiện lưu trạng thái đối tượng (`private int _age;`).',
      'Hàm dựng khởi tạo đối tượng thể hiện (`public IStudent(string name)`).'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Kiến thức cốt lõi: Theo đặc tả C#, một **`interface`** định nghĩa bản hợp đồng hành vi gồm 4 nhóm thành viên thể hiện kinh điển: **Methods**, **Properties**, **Events**, và **Indexers**!',
      '✅ Giải thích các đáp án đúng: Properties `{ get; set; }` và Indexers/Events trên interface thực chất biên dịch thành các cặp phương thức `get_`/`set_` và `add_`/`remove_` nên hoàn toàn hợp lệ.',
      '⚠️ Bẫy kinh điển: `interface` tuyệt đối **KHÔNG ĐƯỢC chứa instance fields (`private int _age;`)** và **KHÔNG ĐƯỢC có instance constructors**!'
    ].join('\n')
  },

  // ==================== NET3: WINDOWS FORMS & GUI (6 câu) ====================
  {
    chapter: 'NET3',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: '(Chọn nhiều đáp án — Câu gốc đa lựa chọn đề cuối kỳ DUT `CK#48`) Những sự kiện nào sau đây có thể xảy ra **NHIỀU LẦN** trên cửa sổ chính (Main Window) trong suốt một phiên chạy của ứng dụng Windows Forms?',
    options: [
      'Sự kiện `Activated` (hoặc `Activate` — kích hoạt lại mỗi khi cửa sổ nhận tiêu điểm làm việc).',
      'Sự kiện `Deactivate` (kích hoạt lại mỗi khi người dùng bấm chuyển sang cửa sổ khác làm mất tiêu điểm).',
      'Sự kiện `Load` (chỉ chạy đúng 1 lần duy nhất trước khi biểu mẫu hiển thị lần đầu tiên).',
      'Sự kiện `Shown` (chỉ chạy đúng 1 lần duy nhất ngay sau khi biểu mẫu xuất hiện lần đầu tiên).'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Kiến thức cốt lõi: Đây chính là câu hỏi đa đáp án nguyên bản trong đề thi cuối kỳ .NET DUT (`CK#48`)! Trong vòng đời của một thể hiện `Form`, `Load`, `Shown` và `FormClosed` chỉ xảy ra **1 lần**, trong khi cặp **`Activated`** và **`Deactivate`** bắn lặp đi lặp lại mỗi khi người dùng chuyển đổi cửa sổ (`Alt + Tab` hoặc mở Form phụ).',
      '✅ Giải thích các đáp án đúng: Chọn đủ cả hai sự kiện **`Activated`** và **`Deactivate`**.',
      '⚠️ Lưu ý: Riêng sự kiện `FormClosing` chỉ lặp lại trong trường hợp đặc biệt khi code chặn đóng bằng `e.Cancel = true`, còn hoạt động bình thường thì cặp lặp lại chuẩn luôn là `Activated` + `Deactivate`.'
    ].join('\n')
  },
  {
    chapter: 'NET3',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: '(Chọn nhiều đáp án) Trong ứng dụng Windows Forms, một thanh thực đơn chính **`MenuStrip`** có thể chứa trực tiếp những phần tử giao diện chuẩn nào dưới đây?',
    options: [
      '`ToolStripMenuItem` (các mục chọn menu chính và menu con thả xuống).',
      '`ToolStripSeparator` (đường kẻ ngang phân cách giữa các nhóm lệnh trong menu).',
      '`ToolStripComboBox` và `ToolStripTextBox` (ô chọn nhanh hoặc ô tìm kiếm gắn ngay trên menu).',
      '`SqlDataAdapter` và `SqlConnection` (các lớp kết nối cơ sở dữ liệu không có giao diện).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi (Câu `CK#53` đề cuối kỳ DUT): Hệ thống thực đơn `MenuStrip` kế thừa từ `ToolStrip` nên hỗ trợ nhúng linh hoạt các item họ `ToolStripItem`.',
      '✅ Giải thích các đáp án đúng: `ToolStripMenuItem`, `ToolStripSeparator`, `ToolStripComboBox` và `ToolStripTextBox` đều là các phần tử con hợp lệ có sẵn trong trình thiết kế `MenuStrip` của Visual Studio.',
      '⚠️ Loại trừ: Các đối tượng ADO.NET (`SqlDataAdapter`, `SqlConnection`) không kế thừa `ToolStripItem` nên không thể chứa trong `MenuStrip`.'
    ].join('\n')
  },
  {
    chapter: 'NET3',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: '(Chọn nhiều đáp án) Để thiết lập và hiển thị đúng một cửa sổ con `childForm` nằm bên trong vùng làm việc của cửa sổ cha `mainForm` theo mô hình đa tài liệu **MDI (Multiple Document Interface)** trên Windows Forms, những thao tác nào sau đây là ĐÚNG và BẮT BUỘC?',
    options: [
      'Thiết lập thuộc tính `mainForm.IsMdiContainer = true;` trên biểu mẫu cha.',
      'Gán thuộc tính `childForm.MdiParent = mainForm;` cho biểu mẫu con trước khi hiển thị.',
      'Hiển thị biểu mẫu con bằng phương thức không chặn `childForm.Show();`.',
      'Hiển thị biểu mẫu con bằng phương thức hộp thoại chặn `childForm.ShowDialog();`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Quy tắc cốt lõi của **MDI WinForms**: Cần bật khung chứa trên cha (`IsMdiContainer = true`), nối dây cha cho con (`MdiParent = mainForm`) và mở ở chế độ Modeless (`Show()`).',
      '✅ Giải thích các đáp án đúng: Cả 3 bước `IsMdiContainer = true`, `MdiParent = mainForm` và `childForm.Show()` hợp thành quy trình chuẩn duy nhất mở MDI Child.',
      '⚠️ Bẫy chết người: Phương án thứ 4 (`ShowDialog()`) là **SAI** — gọi `ShowDialog()` trên một Form đã có `MdiParent != null` sẽ lập tức làm sập ứng dụng với ngoại lệ `InvalidOperationException`!'
    ].join('\n')
  },
  {
    chapter: 'NET3',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: '(Chọn nhiều đáp án) Khi nạp danh sách các Khoa từ một `DataTable` lên điều khiển `ComboBox cboKhoa` trên Windows Forms để người dùng nhìn thấy Tên khoa nhưng khi lưu xuống DB thì lấy được Mã khoa (`KhoaId`), những thuộc tính nào cần cấu hình?',
    options: [
      'Gán bảng hoặc danh sách nguồn dữ liệu vào thuộc tính `cboKhoa.DataSource`.',
      'Chỉ định tên cột hiển thị văn bản qua thuộc tính `cboKhoa.DisplayMember = "TenKhoa"`.',
      'Chỉ định tên cột giữ mã khóa ngầm qua thuộc tính `cboKhoa.ValueMember = "KhoaId"` (đọc bằng `SelectedValue`).',
      'Bật thuộc tính `cboKhoa.PasswordChar = \'*\'` để khóa danh sách thả xuống.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Cơ chế **Complex Data Binding** trên `ComboBox` và `ListBox` trong WinForms luôn vận hành bằng bộ ba thuộc tính vàng: **`DataSource`**, **`DisplayMember`** và **`ValueMember`**.',
      '✅ Giải thích các đáp án đúng: `DataSource` cung cấp tập bản ghi, `DisplayMember` chọn cột hiện tên ra UI, và `ValueMember` giữ khóa chính để lấy ngay bằng `cboKhoa.SelectedValue`.',
      '⚠️ Bẫy loại trừ: `ComboBox` không hề có thuộc tính `PasswordChar` (thuộc tính đó chỉ thuộc về `TextBox`!).'
    ].join('\n')
  },
  {
    chapter: 'NET3',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: '(Chọn nhiều đáp án) Trong kiến trúc **3 Lớp (3-Layer Architecture: `GUI` – `BLL` – `DAL`)** áp dụng cho phần mềm quản lý trên .NET, những nguyên tắc thiết kế nào dưới đây là ĐÚNG chuẩn?',
    options: [
      'Tầng `GUI` (Presentation) chỉ đảm nhận hiển thị giao diện, thu thập dữ liệu người dùng và gọi xuống tầng `BLL`.',
      'Tầng `BLL` (Business Logic) kiểm tra các quy tắc ràng buộc nghiệp vụ trước khi yêu cầu tầng `DAL` đọc/ghi dữ liệu.',
      'Các đối tượng `DTO` (hoặc POCO Entities) được dùng làm gói dữ liệu trung chuyển sạch xuyên suốt giữa các tầng.',
      'Tầng `DAL` (Data Access) được phép truy cập trực tiếp biến `txtPassword` trên Form và tự gọi `MessageBox.Show()`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Mục tiêu tối thượng của Kiến trúc 3 Lớp là **tách biệt mối quan tâm (Separation of Concerns)** theo chiều phụ thuộc một hướng `GUI → BLL → DAL`.',
      '✅ Giải thích các đáp án đúng: `GUI` lo tương tác màn hình, `BLL` lo luật nghiệp vụ, `DAL` chuyên trách CSDL, và `DTO` đóng gói dữ liệu vận chuyển giữa 3 tầng.',
      '⚠️ Bẫy vi phạm kiến trúc: `DAL` tuyệt đối **không được phụ thuộc ngược lên thư viện `System.Windows.Forms` (`MessageBox`, `TextBox`)** — nếu lỗi xảy ra ở `DAL`, nó ném Exception hoặc trả kết quả về để `BLL`/`GUI` quyết định cách thông báo!'
    ].join('\n')
  },
  {
    chapter: 'NET3',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: '(Chọn nhiều đáp án) Những hộp thoại dựng sẵn (Common Dialogs) nào dưới đây trong `System.Windows.Forms` là lớp cụ thể (concrete class) cho phép khởi tạo trực tiếp bằng từ khóa `new` và mở bằng `.ShowDialog()`?',
    options: [
      '`OpenFileDialog` (hộp thoại duyệt chọn mở tập tin).',
      '`SaveFileDialog` (hộp thoại chọn vị trí và tên lưu tập tin).',
      '`ColorDialog` và `FontDialog` (hộp thoại chọn màu sắc và phông chữ).',
      '`FileDialog` (lớp cơ sở dùng chung của hộp thoại tập tin).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Trong cây kế thừa hộp thoại chuẩn của WinForms, `OpenFileDialog`, `SaveFileDialog`, `FolderBrowserDialog`, `ColorDialog` và `FontDialog` đều là các lớp cụ thể (`sealed class`) sẵn sàng khởi tạo bằng `new`.',
      '✅ Giải thích các đáp án đúng: `OpenFileDialog`, `SaveFileDialog`, `ColorDialog` (cùng `FontDialog`, `FolderBrowserDialog`) đều khởi tạo trực tiếp và gọi `.ShowDialog() == DialogResult.OK` bình thường.',
      '⚠️ Bẫy đề thi giữa kỳ DUT: Riêng lớp **`FileDialog` là lớp trừu tượng (`public abstract class FileDialog`)** — viết `new FileDialog()` sẽ báo lỗi biên dịch ngay lập tức!'
    ].join('\n')
  },

  // ==================== NET4: ADO.NET & LINQ (6 câu) ====================
  {
    chapter: 'NET4',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: '(Chọn nhiều đáp án) Trên đối tượng `SqlCommand` của ADO.NET, những phương thức nào dưới đây là các phương thức chuẩn dùng để thực thi câu lệnh SQL xuống SQL Server?',
    options: [
      '`ExecuteReader()` — thực thi truy vấn `SELECT` và trả về luồng đọc tuần tự `SqlDataReader`.',
      '`ExecuteNonQuery()` — thực thi lệnh `INSERT`, `UPDATE`, `DELETE` và trả về số dòng `int` bị tác động.',
      '`ExecuteScalar()` — thực thi truy vấn thống kê và trả về giá trị đơn `object` tại dòng đầu, cột đầu.',
      '`Fill()` — phương thức tự động đóng mở kết nối để đổ dữ liệu vào `DataSet`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Bộ ba phương thức thực thi kinh điển của `SqlCommand` (`DbCommand`) là **`ExecuteReader()`**, **`ExecuteNonQuery()`** và **`ExecuteScalar()`** (cùng `ExecuteXmlReader()`).',
      '✅ Giải thích các đáp án đúng: Bộ ba `ExecuteReader()`, `ExecuteNonQuery()` và `ExecuteScalar()` nêu chính xác mục đích sử dụng và kiểu trả về của `SqlCommand`.',
      '⚠️ Bẫy phân biệt lớp: Phương thức `Fill()` (cùng `Update()`) thuộc về lớp **`SqlDataAdapter`** chứ KHÔNG tồn tại trên lớp `SqlCommand`!'
    ].join('\n')
  },
  {
    chapter: 'NET4',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: '(Chọn nhiều đáp án) Khi làm việc với dữ liệu ngoại tuyến trong bộ nhớ theo **Kiến trúc Ngắt kết nối (Disconnected Architecture)** của ADO.NET, những lớp nào dưới đây là thành phần dữ liệu ngoại tuyến độc lập với kết nối `SqlConnection`?',
    options: [
      'Lớp `DataSet` (kho đệm chứa nhiều bảng và mối quan hệ trong bộ nhớ RAM).',
      'Lớp `DataTable` và `DataView` (bảng dữ liệu trong RAM và khung nhìn lọc/sắp xếp ngoại tuyến).',
      'Lớp `DataRelation` (định nghĩa liên kết khóa cha - con giữa hai `DataTable` trong `DataSet`).',
      'Lớp `SqlDataReader` (luồng con trỏ đọc tuần tự một chiều từ máy chủ SQL Server).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Toàn bộ họ lớp trong `System.Data` gồm **`DataSet`**, **`DataTable`** (`DataRow`, `DataColumn`), **`DataRelation`** và **`DataView`** hoạt động hoàn toàn trên RAM ngay cả sau khi `SqlConnection` đã đóng và hủy.',
      '✅ Giải thích các đáp án đúng: `DataSet`, `DataTable`/`DataRow`/`DataColumn`/`DataRelation`, và cầu nối `SqlDataAdapter` đều thuộc mô hình Disconnected của ADO.NET.',
      '⚠️ Bẫy đối lập: **`SqlDataReader` thuộc mô hình Connected** — bắt buộc giữ kết nối `SqlConnection` mở liên tục trong suốt quá trình gọi `reader.Read()`, hễ đóng kết nối là `DataReader` ngừng đọc ngay!'
    ].join('\n')
  },
  {
    chapter: 'NET4',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: '(Chọn nhiều đáp án) Trong ngôn ngữ truy vấn **LINQ**, những toán tử mở rộng nào dưới đây hoạt động theo cơ chế **Thực thi trì hoãn (Deferred Execution)** — nghĩa là chưa truy xuất dữ liệu ngay tại dòng khai báo cho tới khi tập kết quả được duyệt qua?',
    options: [
      'Toán tử lọc `.Where(x => x.IsActive)` và toán tử chiếu `.Select(x => x.Name)`.',
      'Toán tử phân trang `.Skip(10)` và `.Take(5)`.',
      'Toán tử sắp xếp `.OrderBy(x => x.Price)` và `.ThenBy(x => x.Id)`.',
      'Toán tử chuyển đổi `.ToList()`, `.ToArray()` và toán tử đếm `.Count()`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Quy tắc phân biệt nhanh **Deferred vs Immediate Execution** trong LINQ:',
      '- Các toán tử trả về giao diện chuỗi truy vấn `IEnumerable<T>` / `IQueryable<T>` / `IOrderedQueryable<T>` (`Where`, `Select`, `SelectMany`, `Skip`, `Take`, `OrderBy`, `ThenBy`, `GroupBy`) đều là **Deferred Execution** (chỉ xây dựng biểu thức truy vấn).',
      '- Các toán tử chốt ra danh sách cụ thể (`ToList`, `ToArray`, `ToDictionary`) hoặc chốt ra 1 giá trị đơn (`Count`, `Sum`, `Average`, `First`, `Single`, `Any`, `All`) đều là **Immediate Execution** (chạy truy vấn ngay lập tức!).',
      '✅ Giải thích các đáp án đúng: `Where/Select`, `Skip/Take`, và `OrderBy/ThenBy` đều là **Deferred Execution**.',
      '⚠️ Nhờ cả 3 nhóm này trì hoãn thực thi nên trong EF Core bạn nối bao nhiêu bước lọc/sắp xếp/phân trang cũng chưa tốn query nào cho tới dòng `.ToListAsync()` cuối cùng!'
    ].join('\n')
  },
  {
    chapter: 'NET4',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: '(Chọn nhiều đáp án) Khi gọi phương thức **`query.SingleOrDefault(x => x.Code == "CNTT")`** trong LINQ / Entity Framework, những tình huống nào dưới đây mô tả ĐÚNG hành vi thực tế của hàm này?',
    options: [
      'Nếu không có bản ghi nào khớp điều kiện (0 phần tử), hàm trả về giá trị mặc định `default(T)` (ví dụ `null` đối với kiểu lớp) mà không ném ngoại lệ.',
      'Nếu có đúng 1 bản ghi duy nhất khớp điều kiện (1 phần tử), hàm trả về chính đối tượng bản ghi đó.',
      'Nếu có từ 2 bản ghi trở lên cùng khớp điều kiện (>= 2 phần tử), hàm lập tức **ném ngoại lệ `InvalidOperationException`**.',
      'Nếu có từ 2 bản ghi trở lên cùng khớp điều kiện, hàm tự động lấy bản ghi đầu tiên giống hệt như `FirstOrDefault()`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Chữ `OrDefault` trong **`SingleOrDefault`** chỉ cứu trường hợp **tập rỗng (0 phần tử → trả `null`/`default`)**, còn chữ **`Single`** vẫn giữ nguyên kỷ luật thép: **tuyệt đối không chấp nhận nhiều hơn 1 phần tử**!',
      '✅ Giải thích các đáp án đúng: `0` phần tử → `null`; `1` phần tử → trả đối tượng đó; `>= 2` phần tử → ném **`InvalidOperationException: Sequence contains more than one matching element`**!',
      '⚠️ Bẫy cực nhiều người dính: Phương án thứ 4 là hành vi của `FirstOrDefault()`, hoàn toàn KHÔNG phải hành vi của `SingleOrDefault()`!'
    ].join('\n')
  },
  {
    chapter: 'NET4',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: '(Chọn nhiều đáp án) Những biện pháp kỹ thuật nào sau đây giúp phòng chống hiệu quả lỗ hổng tấn công **SQL Injection** khi truy xuất cơ sở dữ liệu trong ứng dụng .NET?',
    options: [
      'Sử dụng `SqlCommand` với câu lệnh SQL tham số hóa (`@Param`) và truyền giá trị qua tập hợp `cmd.Parameters.Add(...)`.',
      'Sử dụng truy vấn biểu thức LINQ to Entities chuẩn trên `DbSet<T>` của Entity Framework (ví dụ `db.Users.Where(u => u.Email == input)`).',
      'Khi cần chạy SQL thuần trong EF Core, sử dụng `FromSqlInterpolated($"SELECT * FROM Users WHERE Email = {input}")`.',
      'Nối chuỗi trực tiếp bằng toán tử `+`: `"SELECT * FROM Users WHERE Email = \'" + input + "\'"` rồi gọi `ExecuteReader()`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Nguyên lý chống **SQL Injection**: Mọi dữ liệu đầu vào từ người dùng bắt buộc phải được gửi xuống HQTCSDL dưới dạng **`DbParameter` tách biệt hoàn toàn với cấu trúc câu lệnh SQL**.',
      '✅ Giải thích các đáp án đúng: Cả 3 kỹ thuật `SqlCommand.Parameters`, biểu thức **LINQ của EF**, và **`FromSqlInterpolated`** của EF Core đều tự động đóng gói biến `input` thành tham số `@p0` an toàn tuyệt đối.',
      '⚠️ Cảnh báo: Nối chuỗi trực tiếp bằng dấu `+` (hoặc truyền `$"..."` vào `FromSqlRaw`) chính là nguyên nhân trực tiếp gây ra lỗ hổng SQL Injection!'
    ].join('\n')
  },
  {
    chapter: 'NET4',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: '(Chọn nhiều đáp án) Trong chuỗi kết nối `SqlConnection.ConnectionString` làm việc với Microsoft SQL Server, những cặp khóa đồng nghĩa hoặc cấu hình nào sau đây là HỢP LỆ?',
    options: [
      '`Data Source` (hoặc `Server`) dùng để chỉ định địa chỉ máy chủ và tên instance SQL Server.',
      '`Initial Catalog` (hoặc `Database`) dùng để chỉ định tên cơ sở dữ liệu đích cần kết nối.',
      '`Integrated Security=True` (hoặc `Trusted_Connection=True`) dùng để xác thực bằng tài khoản Windows hiện hành.',
      '`ViewBag=True` dùng để tự động truyền bảng kết quả SQL sang trang giao diện Razor View.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Trình phân tích chuỗi kết nối của `SqlConnection` chấp nhận các bí danh chuẩn tương đương: `Data Source` ≡ `Server`; `Initial Catalog` ≡ `Database`; `Integrated Security=True` ≡ `Trusted_Connection=True` (còn xác thực tài khoản SQL riêng dùng `User ID=...;Password=...;`).',
      '✅ Giải thích các đáp án đúng: Ba cấu hình đầu là kiến thức nền tảng của mọi chuỗi kết nối ADO.NET & EF Code First.',
      '⚠️ Bẫy loại trừ: `ViewBag` là đối tượng truyền dữ liệu của tầng ASP.NET MVC Controller, nếu đưa `ViewBag=True` vào `SqlConnection` sẽ ném `ArgumentException: Keyword not supported` ngay!'
    ].join('\n')
  },

  // ==================== NET5: ENTITY FRAMEWORK & CODE FIRST (10 câu trọng tâm) ====================
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: '(Chọn nhiều đáp án — Câu gốc đa lựa chọn đề cuối kỳ DUT `CK#35`) Trong hướng tiếp cận **Entity Framework 6 Code-First**, hai loại cơ chế di trú cơ sở dữ liệu (Database Migrations) nào được hỗ trợ chính thức?',
    options: [
      '**Code-based Migrations** (sinh các tệp mã C# chứa rõ phương thức `Up()` và `Down()` thông qua lệnh `Add-Migration`).',
      '**Automated Migrations** (tự động phát hiện và cập nhật ngầm thay đổi lược đồ khi bật `AutomaticMigrationsEnabled = true`).',
      '**ViewState Migrations** (lưu lịch sử thay đổi bảng vào thẻ ẩn HTML trên trình duyệt người dùng).',
      '**WinForms Designer Migrations** (kéo thả nút bấm trên Form để tự động đổi kiểu cột SQL Server).'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Kiến thức cốt lõi: Đây chính là câu hỏi đa đáp án xuất hiện trong cả đề cuối kỳ .NET DUT (`CK#35`) lẫn đề chuyên đề EF! EF 6 Code-First hỗ trợ đúng 2 chế độ là **Code-based Migrations** và **Automated Migrations**.',
      '✅ Giải thích các đáp án đúng: Chọn đủ **`Code-based Migrations`** và **`Automated Migrations`**.',
      '⚠️ Ghi nhớ thêm khi giảng viên hỏi mở rộng sang EF Core: Lên tới **EF Core** hiện đại, Microsoft giữ lại và chuẩn hóa hoàn toàn theo **Code-based Migrations** (loại bỏ Automated Migrations để quản lý mã nguồn nhóm trên Git an toàn tuyệt đối).'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: '(Chọn nhiều đáp án) Theo quy ước mặc định (**Conventions**) của **EF Code First** khi bạn KHÔNG gắn `[Key]` và KHÔNG cấu hình `HasKey` trong Fluent API, những khai báo thuộc tính nào bên trong lớp `public class Course` sẽ được tự động nhận diện làm **Khóa chính (Primary Key)**?',
    options: [
      '`public int Id { get; set; }` (thuộc tính đặt tên chính xác là `Id`, không phân biệt chữ hoa/thường).',
      '`public int CourseId { get; set; }` (thuộc tính đặt tên theo mẫu `<TenLop>Id`, không phân biệt chữ hoa/thường).',
      '`public string CourseCode { get; set; }` (thuộc tính đặt hậu tố `Code` bất kỳ).',
      '`public int MaKhoaHoc { get; set; }` (thuộc tính đặt tên tiếng Việt không theo mẫu `Id`).'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Quy tắc vàng của **EF Code First Primary Key Convention**: Bộ quét quy ước của EF chỉ tự động chọn thuộc tính `public` có tên là **`Id`** hoặc **`<ClassName>Id`** (không phân biệt hoa thường, ví dụ `id`, `ID`, `CourseId`, `courseid`) làm khóa chính!',
      '✅ Giải thích các đáp án đúng: Với lớp `Course`, cả `Id` và `CourseId` đều được nhận diện tự động (và vì kiểu `int` nên tự bật `IDENTITY(1,1)` dưới SQL Server).',
      '⚠️ Lưu ý thực hành: Nếu đặt tên khóa chính là `CourseCode` hay `MaKhoaHoc`, bạn **bắt buộc phải gắn `[Key]`** hoặc gọi `.HasKey(c => c.MaKhoaHoc)`, nếu không lệnh `Add-Migration` sẽ báo lỗi thiếu khóa chính!'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: '(Chọn nhiều đáp án) Khi phương thức `db.SaveChanges()` (hoặc `await db.SaveChangesAsync()`) được gọi trên `DbContext`, những thực thể đang mang trạng thái **`EntityState`** nào trong `ChangeTracker` sẽ khiến Entity Framework sinh câu lệnh SQL thay đổi dữ liệu (`INSERT`, `UPDATE`, `DELETE`) gửi xuống cơ sở dữ liệu?',
    options: [
      '`EntityState.Added` (sinh câu lệnh SQL `INSERT` chèn bản ghi mới).',
      '`EntityState.Modified` (sinh câu lệnh SQL `UPDATE` cập nhật các cột bị sửa).',
      '`EntityState.Deleted` (sinh câu lệnh SQL `DELETE` xóa bản ghi theo khóa chính).',
      '`EntityState.Unchanged` và `EntityState.Detached` (các thực thể chưa sửa hoặc nằm ngoài bộ theo dõi).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Trong 5 giá trị của `EntityState` (`Added`, `Modified`, `Deleted`, `Unchanged`, `Detached`), chỉ có đúng **3 trạng thái "bẩn" (dirty states)** cần đồng bộ xuống Database khi gọi `SaveChanges()`.',
      '✅ Giải thích các đáp án đúng: `Added` → `INSERT`, `Modified` → `UPDATE`, `Deleted` → `DELETE`. Sau khi `SaveChanges()` hoàn tất thành công, `Added` và `Modified` chuyển về `Unchanged`, còn `Deleted` bị gỡ sang `Detached`.',
      '⚠️ Loại trừ: Các thực thể ở trạng thái `Unchanged` và `Detached` (như thực thể nạp qua `.AsNoTracking()`) hoàn toàn không phát sinh bất kỳ câu lệnh SQL nào khi gọi `SaveChanges()`.'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: '(Chọn nhiều đáp án) Những kỹ thuật nào dưới đây là các chiến lược chuẩn được Entity Framework cung cấp để **nạp dữ liệu từ các bảng có quan hệ khóa ngoại (Loading Related Entities)** thông qua Navigation Properties?',
    options: [
      '**Eager Loading (Nạp sớm)**: sử dụng `.Include(...)` và `.ThenInclude(...)` để gộp `JOIN` lấy dữ liệu liên quan ngay trong câu truy vấn đầu.',
      '**Explicit Loading (Nạp tường minh)**: sử dụng `db.Entry(entity).Collection(...).Load()` hoặc `.Reference(...).Load()` để chủ động nạp sau khi đã có thực thể chính.',
      '**Lazy Loading (Nạp trễ)**: đánh dấu thuộc tính điều hướng là `virtual` kết hợp Proxy để tự động bắn truy vấn nạp ngầm khi thuộc tính được đọc lần đầu.',
      '**ViewState Loading**: sử dụng `SqlDataAdapter.Fill()` ngay bên trong tệp giao diện Razor `.cshtml`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Bất kỳ đề thi lý thuyết hay vấn đáp Entity Framework nào hỏi về *"Các cơ chế nạp dữ liệu liên quan"* đều xoay quanh đúng bộ ba: **Eager Loading**, **Explicit Loading** và **Lazy Loading**.',
      '✅ Giải thích các đáp án đúng:',
      '- **Eager Loading (`.Include` / `.ThenInclude`)**: khuyên dùng nhất trong Web MVC để tránh lỗi N+1 queries!',
      '- **Explicit Loading (`Entry().Collection/Reference().Load()`)**: hữu ích khi chỉ nạp tập con nếu rơi vào nhánh điều kiện `if` nhất định.',
      '- **Lazy Loading (`virtual` + Proxies)**: tiện viết nhưng phải hết sức cẩn thận lỗi **N+1 queries** trong vòng lặp và lỗi `ObjectDisposedException` sau khi đóng Context!',
      '⚠️ Bẫy loại trừ: `ViewState Loading` với `SqlDataAdapter.Fill()` trong `.cshtml` là tên hư cấu ghép lung tung giữa Web Forms, ADO.NET và Razor.'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: '(Chọn nhiều đáp án) Trong **EF Code First** (đặc biệt trên EF6 và EF Core trước bản 7.0, hoặc trong mọi thiết kế chuẩn), những yêu cầu cấu hình mô hình nào dưới đây **BẮT BUỘC hoặc CHỈ CÓ THỂ thực hiện bằng Fluent API (`OnModelCreating`)** chứ Data Annotations cơ bản không đáp ứng được?',
    options: [
      'Cấu hình hành vi khi xóa bản ghi cha như `.OnDelete(DeleteBehavior.Restrict)` (hoặc `.WillCascadeOnDelete(false)` trong EF6) để chặn lỗi Multiple Cascade Paths trên SQL Server.',
      'Định nghĩa bộ lọc truy vấn toàn cục cho xóa mềm `modelBuilder.Entity<T>().HasQueryFilter(e => !e.IsDeleted)` và nạp dữ liệu khởi tạo `HasData(...)`.',
      'Định nghĩa Khóa chính phức hợp gồm nhiều cột `modelBuilder.Entity<Enrollment>().HasKey(e => new { e.StudentId, e.CourseId })` trên EF6 / EF Core <= 6.',
      'Đánh dấu một thuộc tính chuỗi đơn lẻ bắt buộc khác rỗng (`NOT NULL`), giới hạn tối đa 100 ký tự và đổi tên cột vật lý dưới bảng SQL Server.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Data Annotations chỉ bao phủ một tập nhỏ các cấu hình cơ bản trên từng thuộc tính; trong khi **Fluent API (`OnModelCreating`)** là công cụ cấu hình đầy đủ 100% tính năng và có **độ ưu tiên cao nhất** (`Fluent API > Data Annotations > Conventions`).',
      '✅ Giải thích các đáp án đúng: Tùy chỉnh hành vi `OnDelete(DeleteBehavior.Restrict)`, Global Query Filters `HasQueryFilter` / Seed `HasData`, và Composite Key `HasKey(e => new { ... })` (trên EF6 / EF Core <= 6) đều là lãnh địa bắt buộc của **Fluent API**!',
      '⚠️ Loại trừ: Yêu cầu `NOT NULL` + giới hạn 100 ký tự + đổi tên cột làm được dễ dàng bằng Data Annotations `[Required]`, `[MaxLength(100)]` và `[Column("...")]`.'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: '(Chọn nhiều đáp án) Những Data Annotations nào dưới đây thuộc không gian tên `System.ComponentModel.DataAnnotations` hoặc `.Schema` có tác động trực tiếp làm thay đổi **cấu trúc bảng/cột vật lý** được sinh ra trong tệp **Code First Migration**?',
    options: [
      '`[Table("tbl_Students")]` và `[Column("student_name", TypeName = "nvarchar(120)")]`.',
      '`[Required]` và `[MaxLength(100)]` (hoặc `[StringLength(100)]`).',
      '`[NotMapped]` và `[DatabaseGenerated(DatabaseGeneratedOption.None)]`.',
      '`[Display(Name = "Họ và tên sinh viên")]`, `[DataType(DataType.Password)]` và `[Compare("Password")]`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Phân biệt cực hay giữa **Schema/Mapping Annotations** và **Pure UI/Validation Annotations**:',
      '- Nhóm tác động thẳng xuống **Database Schema** khi `Add-Migration`: `[Key]`, `[ForeignKey]`, `[InverseProperty]`, **`[Table]`**, **`[Column]`**, **`[Required]`** (`NOT NULL`), **`[MaxLength]` / `[StringLength]`** (`nvarchar(100)`), **`[NotMapped]`** (bỏ cột), **`[DatabaseGenerated]`** (`IDENTITY` hay không), `[Timestamp]` (`rowversion`).',
      '- Nhóm **chỉ phục vụ UI & Model Validation trên tầng C#/MVC**: **`[Display(Name = "...")]`**, **`[Compare("...")]`**, `[EmailAddress]`, `[Phone]`, `[RegularExpression]`, `[DataType]`.',
      '✅ Giải thích các đáp án đúng: Các nhóm `[Table]`/`[Column]`, `[Required]`/`[MaxLength]`, `[NotMapped]`/`[DatabaseGenerated]` đều thay đổi trực tiếp câu lệnh `CREATE TABLE` trong Migration.',
      '⚠️ Bẫy loại trừ: Nhóm `[Display]`, `[DataType]`, `[Compare]` chỉ phục vụ nhãn giao diện và kiểm tra Form trên tầng C#/MVC, hoàn toàn KHÔNG sinh thêm cột hay ràng buộc nào dưới SQL Server!'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: '(Chọn nhiều đáp án) Khi sử dụng phương thức **`.AsNoTracking()`** trong câu truy vấn `var list = await db.Products.AsNoTracking().ToListAsync();` của Entity Framework Core, những nhận định nào sau đây là ĐÚNG?',
    options: [
      'Tăng tốc độ thực thi truy vấn và giảm tiêu thụ RAM vì `DbContext` không cần khởi tạo bản chụp theo dõi trong `ChangeTracker`.',
      'Các đối tượng `Product` trả về trong `list` đều mang trạng thái `EntityState.Detached`.',
      'Rất phù hợp cho các màn hình danh sách chỉ đọc (`GET Index`, `Details`, báo cáo thống kê) trong ASP.NET MVC.',
      'Nếu sửa `list[0].Price = 999;` rồi gọi ngay `await db.SaveChangesAsync();` (mà không gọi `Update`/`Attach`), giá mới vẫn tự động lưu xuống SQL Server.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: `.AsNoTracking()` tắt bộ theo dõi thay đổi cho câu truy vấn đó, cực kỳ lý tưởng cho các HTTP Request `GET` chỉ đọc dữ liệu đổ ra Razor View hoặc JSON API.',
      '✅ Giải thích các đáp án đúng: Nhanh hơn & nhẹ RAM hơn, thực thể mang trạng thái `EntityState.Detached`, và là best practice cho truy vấn chỉ đọc.',
      '⚠️ Bẫy loại trừ: Vì thực thể đang ở trạng thái `Detached`, sửa thuộc tính trên RAM rồi gọi `SaveChangesAsync()` sẽ **KHÔNG lưu gì xuống DB** (`0` dòng thay đổi) trừ khi bạn đính kèm lại qua `db.Products.Update(list[0])`!'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: '(Chọn nhiều đáp án) Khi bạn chạy lệnh `dotnet ef migrations add InitDb` rồi chạy tiếp `dotnet ef database update` trên một dự án **EF Core Code First** kết nối tới cơ sở dữ liệu SQL Server mới, những hành động nào sẽ diễn ra?',
    options: [
      'Lệnh đầu tiên tạo ra tệp lớp Migration chứa hai hàm `Up()` / `Down()` cùng tệp chụp mô hình `<Context>ModelSnapshot.cs` trong thư mục `Migrations/`.',
      'Lệnh thứ hai kết nối xuống SQL Server, tự động tạo Database (nếu chưa có) và thực thi phương thức `Up()` để tạo các bảng, khóa chính, khóa ngoại.',
      'Lệnh thứ hai tự động tạo bảng hệ thống `__EFMigrationsHistory` dưới Database và ghi nhận mã `MigrationId` vừa áp dụng.',
      'Lệnh đầu tiên (`migrations add`) tự động xóa sạch toàn bộ dữ liệu đang có trong máy chủ SQL Server ngay lập tức mà chưa cần chạy `database update`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Phân biệt rạch ròi 2 bước của **Code First Migrations**:',
      '- Bước 1 (**`Add-Migration` / `dotnet ef migrations add`**): **100% chỉ sinh file code C# trên ổ đĩa dự án** (so sánh class C# với `ModelSnapshot.cs`), hoàn toàn CHƯA đụng chạm hay sửa xóa gì dưới SQL Server!',
      '- Bước 2 (**`Update-Database` / `dotnet ef database update`**): mới thực sự mở kết nối tới SQL Server, kiểm tra bảng **`__EFMigrationsHistory`**, chạy hàm `Up()` của các bản Migration mới và chèn dòng lịch sử vào `__EFMigrationsHistory`.',
      '✅ Giải thích các đáp án đúng: Các phương án đúng mô tả chính xác 100% cơ chế sinh tệp `Up()/Down()`, tạo bảng vật lý và ghi lịch sử vào `__EFMigrationsHistory`.',
      '⚠️ Bẫy loại trừ: Lệnh `Add-Migration` chỉ sinh mã nguồn C# trong thư mục `Migrations/`, tuyệt đối chưa kết nối xuống xóa hay sửa dữ liệu trên máy chủ SQL Server!'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: '(Chọn nhiều đáp án) Vì sao trong ứng dụng Web **ASP.NET Core MVC**, đối tượng `AppDbContext` của Entity Framework Core luôn được đăng ký với vòng đời **`Scoped`** (mặc định của `AddDbContext`) và những nguyên tắc nào dưới đây PHẢI tuân thủ khi dùng `DbContext`?',
    options: [
      '`DbContext` **không an toàn đa luồng (NOT thread-safe)**, nên không bao giờ được đăng ký là `Singleton` dùng chung cho nhiều HTTP Request đồng thời.',
      'Trên cùng một thể hiện `DbContext`, không được chạy song song hai tác vụ truy vấn bất đồng bộ cùng lúc (`Task.WhenAll`) mà phải `await` tuần tự từng truy vấn.',
      'Vòng đời `Scoped` đảm bảo mọi Repository/Service tham gia trong cùng 1 HTTP Request chia sẻ chung đúng 1 Unit of Work và tự động `Dispose` khi hết Request.',
      'Nên tiêm trực tiếp `AppDbContext` (`Scoped`) vào bên trong hàm dựng của một dịch vụ `AddSingleton` để lưu đệm kết nối vĩnh viễn.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức thực chiến sống còn khi kết hợp **EF Core + ASP.NET Core MVC**:',
      '1. `DbContext` không thread-safe → cấm dùng chung đa luồng / cấm `Singleton`.',
      '2. Cấm gọi 2 lệnh `Async` chồng lấn cùng lúc trên 1 `DbContext` → luôn phải `await` xong lệnh trước rồi mới gọi lệnh sau.',
      '3. `Scoped` (1 instance / 1 HTTP Request) vừa giữ chung `ChangeTracker` trong suốt 1 request, vừa tự động giải phóng sạch sẽ cuối request!',
      '✅ Giải thích các đáp án đúng: Các nguyên tắc không dùng `Singleton`, không chạy `Task.WhenAll` chồng lấn trên cùng 1 `DbContext`, và giữ vòng đời `Scoped` là quy chuẩn bắt buộc trong ASP.NET Core MVC.',
      '⚠️ Bẫy nghiêm trọng: Tiêm `AppDbContext` (`Scoped`) vào hàm dựng dịch vụ `AddSingleton` gây lỗi **Captive Dependency** (`InvalidOperationException: Cannot consume scoped service from singleton`) làm hỏng toàn bộ ứng dụng!'
    ].join('\n')
  },
  {
    chapter: 'NET5',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: '(Chọn nhiều đáp án) Khi cấu hình nạp dữ liệu mẫu ban đầu (**Data Seeding**) bằng phương thức `modelBuilder.Entity<Category>().HasData(...)` bên trong `OnModelCreating` của EF Core Code First, những quy tắc nào dưới đây là BẮT BUỘC?',
    options: [
      'Phải cung cấp giá trị **Khóa chính tường minh** (ví dụ `Id = 1`, `Id = 2`), kể cả khi cột `Id` được cấu hình tự tăng `IDENTITY`.',
      'Nếu thực thể có quan hệ với bảng khác, phải gán liên kết thông qua **thuộc tính Khóa ngoại vô hướng** (ví dụ `ParentId = 1`) thay vì nhúng đối tượng lồng vào Navigation Property.',
      'Cần tạo Migration mới (`Add-Migration`) và chạy `Update-Database` để EF sinh các lệnh `INSERT` / `UPDATE` dữ liệu mẫu xuống CSDL.',
      'Phải truyền `Id = 0` cho tất cả các phần tử bên trong `HasData(...)` để SQL Server tự sinh số ngẫu nhiên.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Quy tắc của **`HasData(...)` trong EF Core**: Dữ liệu Seed được quản lý phiên bản ngay trong các tệp Migration, nên EF bắt buộc phải biết định danh khóa chính cố định để phân biệt thêm mới, cập nhật hay xóa qua các lần Migration.',
      '✅ Giải thích các đáp án đúng: Bắt buộc gán khóa chính khác 0 (`Id = 1`), liên kết qua cột FK (`ParentId = 1`), và áp dụng qua quy trình `Add-Migration` → `Update-Database`.',
      '⚠️ Bẫy thường gặp: Để `Id = 0` (hoặc bỏ trống `Id` kiểu `int`) trong `HasData(...)` sẽ bị lệnh `Add-Migration` chặn báo lỗi ngay lập tức!'
    ].join('\n')
  },

  // ==================== NET6: ASP.NET MVC & CORE MVC (10 câu trọng tâm) ====================
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: '(Chọn nhiều đáp án) Trong một Action của ASP.NET MVC Controller, nếu bạn gán dữ liệu rồi kết thúc Action bằng lệnh chuyển hướng **`return RedirectToAction("Index");`** (HTTP 302), những cơ chế lưu trữ nào dưới đây sẽ **BỊ MẤT DỮ LIỆU (`null`)** khi sang tới request `GET /Index` kế tiếp?',
    options: [
      'Đối tượng từ điển `ViewData["Message"]`.',
      'Đối tượng kiểu động `ViewBag.Message`.',
      'Đối tượng truyền qua chuyển hướng `TempData["Message"]`.',
      'Biến phiên làm việc máy chủ `HttpContext.Session`.'
    ],
    correctAnswers: [0, 1],
    explanation: [
      '💡 Quy tắc cốt lõi: `RedirectToAction` buộc trình duyệt gửi một **HTTP Request mới**. Trong ASP.NET MVC:',
      '- **`ViewData`** và **`ViewBag`** (dùng chung 1 bộ nhớ theo phạm vi request hiện tại): **CHẾT ngay khi hết request đầu**, sang trang đích đều bằng **`null`**!',
      '- **`TempData`**: sống qua đúng **1 lần Redirect** để hiển thị thông báo Toast/Alert rồi tự hủy sau khi đọc.',
      '- **`Session`**: sống xuyên suốt nhiều request trong cả phiên làm việc của người dùng.',
      '✅ Giải thích các đáp án đúng: Hai cơ chế bị mất dữ liệu sau `RedirectToAction` là **`ViewData`** và **`ViewBag`**.',
      '⚠️ Lưu ý tránh nhầm: `TempData` và `HttpContext.Session` KHÔNG bị mất sau `RedirectToAction` — đặc biệt `TempData` sinh ra chính là để truyền thông báo qua 1 lần Redirect!'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: '(Chọn nhiều đáp án) Để phòng chống hoàn chỉnh cuộc tấn công giả mạo yêu cầu liên trang **CSRF (Cross-Site Request Forgery)** trên một biểu mẫu thêm/sửa/xóa dữ liệu trong **ASP.NET Core MVC**, những thành phần nào cần phối hợp cùng nhau?',
    options: [
      'Sử dụng phương thức gửi biểu mẫu `method="post"` kèm mã thông báo ẩn trong `<form>` (sinh tự động bởi Form Tag Helper `<form asp-action="...">` hoặc gọi `@Html.AntiForgeryToken()`).',
      'Đặt thuộc tính bộ lọc **`[ValidateAntiForgeryToken]`** trên Action `[HttpPost]` tương ứng (hoặc đăng ký `[AutoValidateAntiforgeryToken]` toàn cục).',
      'Trình duyệt gửi đồng thời cả Anti-Forgery Cookie `HttpOnly` lẫn trường ẩn `__RequestVerificationToken` trong Form lên để Server đối chiếu khớp cặp.',
      'Đổi toàn bộ các thao tác xóa tài khoản và chuyển tiền sang phương thức `HTTP GET` công khai trên thanh địa chỉ URL.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức bảo mật Web MVC cốt lõi: Cơ chế Anti-Forgery của ASP.NET Core MVC dựa trên việc đối chiếu cặp mã bí mật: **Anti-Forgery Cookie** + **Form Hidden Input (`__RequestVerificationToken`)**.',
      '✅ Giải thích các đáp án đúng: Cần đủ cả phía View (Form POST có sinh token ẩn), phía Controller (`[ValidateAntiForgeryToken]` / `[AutoValidateAntiforgeryToken]`), và cơ chế gửi kèm cặp Cookie + Hidden Field lên Server kiểm tra.',
      '⚠️ Cảnh báo nguy hiểm: Đưa thao tác xóa/chuyển tiền sang `HTTP GET` làm lỗ hổng CSRF còn trầm trọng gấp bội (chỉ cần nhúng 1 thẻ `<img>` là kích hoạt ngay)!'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: '(Chọn nhiều đáp án) Trong lớp kế thừa `Controller` của **ASP.NET Core MVC**, một phương thức Action có kiểu trả về là giao diện **`IActionResult`** có thể hợp lệ trả về kết quả từ những phương thức trợ giúp (Helper Methods) nào dưới đây?',
    options: [
      '`return View(model);` (trả về `ViewResult` kết xuất trang HTML từ tệp Razor `.cshtml`).',
      '`return RedirectToAction("Index");` (trả về `RedirectToActionResult` chuyển hướng HTTP 302 sang Action khác).',
      '`return Json(data);` và `return NotFound();` (trả về dữ liệu JSON hoặc mã lỗi HTTP 404).',
      '`return void;` (từ khóa `void` không cài đặt giao diện `IActionResult`).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Giao diện **`IActionResult`** là hợp đồng chung cho mọi loại phản hồi HTTP từ Controller trong ASP.NET Core MVC.',
      '✅ Giải thích các đáp án đúng: `View()`, `PartialView()`, `RedirectToAction()`, `Redirect()`, `Json()`, `Content()`, `File()`, `Ok()`, `BadRequest()`, `Unauthorized()`, `Forbid()`, `NotFound()` tất cả đều trả về các lớp cài đặt `IActionResult`!',
      '⚠️ Loại trừ: Cú pháp `return void;` vừa sai cú pháp C# vừa không phải là một đối tượng `IActionResult`.'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: '(Chọn nhiều đáp án) Trong tệp `Program.cs` của ứng dụng **ASP.NET Core MVC**, những quy tắc sắp xếp thứ tự **Middleware** nào sau đây trong đường ống xử lý HTTP Request là ĐÚNG chuẩn?',
    options: [
      '`app.UseExceptionHandler(...)` (hoặc `UseDeveloperExceptionPage`) phải đặt ở ngay đầu đường ống để bắt được ngoại lệ của các tầng chạy phía sau.',
      '`app.UseRouting()` phải được gọi đứng trước `app.UseAuthentication()`, `app.UseAuthorization()` và `app.MapControllerRoute(...)`.',
      '`app.UseAuthentication()` (xác thực danh tính) bắt buộc phải đặt đứng **TRƯỚC** `app.UseAuthorization()` (kiểm tra phân quyền).',
      '`app.UseSession()` nếu sử dụng thì phải đặt ở phía **SAU** dòng `app.Run()` ở cuối cùng của tệp `Program.cs`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Quy tắc bất biến của **ASP.NET Core Middleware Pipeline**:',
      '- `UseExceptionHandler` đặt ở ngoài cùng (đầu ống) để bọc `try-catch` toàn bộ pipeline.',
      '- `UseStaticFiles` → **`UseRouting`** → **`UseAuthentication`** → **`UseAuthorization`** → (`UseSession`) → **`MapControllerRoute`** → **`app.Run()`**.',
      '✅ Giải thích các đáp án đúng: Các quy tắc đặt `UseExceptionHandler` ở đầu ống, gọi `UseRouting` trước Auth/Endpoint và gọi `UseAuthentication` trước `UseAuthorization` hoàn toàn chính xác theo chuẩn Microsoft.',
      '⚠️ Bẫy nghiêm trọng: `app.Run()` là lệnh khởi chạy chặn luồng lắng nghe máy chủ (terminal) — bất kỳ cấu hình middleware nào viết phía sau `app.Run()` sẽ không bao giờ được đăng ký vào pipeline trước khi server chạy (và trong middleware pipeline, middleware đặt sau một terminal middleware không gọi `next()` sẽ không bao giờ được thực thi)!'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: '(Chọn nhiều đáp án) Khi người dùng gửi một yêu cầu HTTP tới một Action của **ASP.NET Core MVC** mà tham số không gắn thuộc tính ép nguồn riêng, bộ **Default Model Binder** sẽ tự động tìm và ánh xạ dữ liệu theo tên tham số từ những nguồn nào dưới đây?',
    options: [
      '**Form values** (`Request.Form` — dữ liệu các ô `<input>`, `<select>`, `<textarea>` từ biểu mẫu `POST`).',
      '**Route values** (`RouteData.Values` — các phân đoạn tham số trích xuất từ mẫu đường dẫn URL như `{id}`).',
      '**Query string** (`Request.Query` — các cặp tham số nằm sau dấu `?` trên thanh địa chỉ URL như `?page=2&sort=asc`).',
      '**Tệp cấu hình `appsettings.json`** trên ổ đĩa máy chủ (tự động cho phép người dùng ngoài trình duyệt ghi đè tham số Action từ `appsettings.json`).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi: Ba nhà cung cấp giá trị mặc định (**Default Value Providers**) của MVC Model Binding theo đúng thứ tự ưu tiên từ cao xuống thấp là: **`1. Form values` → `2. Route values` → `3. Query string`**!',
      '✅ Giải thích các đáp án đúng: Model Binder tự động quét cả 3 nguồn `Form`, `Route` và `Query string` không phân biệt chữ hoa/thường để điền giá trị cho tham số Action và các thuộc tính của ViewModel.',
      '⚠️ Lưu ý thêm: `appsettings.json` là cấu hình nội bộ phía Server đọc qua `IConfiguration`, không phải nguồn dữ liệu HTTP Request của Model Binder (và nếu muốn đọc thân JSON `application/json` trong MVC Controller thường thì gắn thêm `[FromBody]`).'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: '(Chọn nhiều đáp án) Khi thiết kế giao diện bằng **Strongly-Typed Razor View** cho màn hình Chi tiết Sinh viên (`Details.cshtml`), những phát biểu nào sau đây về cú pháp **`@model`** và **`@Model`** là CHÍNH XÁC?',
    options: [
      'Ở đầu tệp `.cshtml`, dùng từ khóa viết thường `@model MyProject.Models.Student` để khai báo kiểu dữ liệu tĩnh cho View.',
      'Ở phần thân HTML, dùng thuộc tính viết hoa chữ M như `@Model.FullName`, `@Model.Age` để truy xuất dữ liệu của đối tượng được Controller truyền sang.',
      'Khai báo Strongly-Typed `@model` giúp Visual Studio bật gợi ý mã **IntelliSense** và bắt lỗi gõ sai tên thuộc tính ngay lúc **Compile/Build**.',
      'Một tệp `.cshtml` đơn lẻ có thể khai báo cùng lúc 3 dòng `@model Student`, `@model Course`, `@model Faculty` ở đầu trang.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Nhắc lại điểm cốt lõi anh Đặng Hoài Phương nhấn mạnh ở cuối buổi giảng MVC:',
      '- **`@model` (`m` thường)**: chỉ thị khai báo **kiểu** ở đầu trang (giúp chấm một cái là IntelliSense xổ ra ngay `Id`, `Name`, `Age` không sợ gõ sai!).',
      '- **`@Model` (`M` hoa)**: đối tượng **dữ liệu thật** nhận từ `return View(student);` của Controller.',
      '✅ Giải thích các đáp án đúng: Các phát biểu về `@model` (`m` thường khai báo kiểu), `@Model` (`M` hoa đọc dữ liệu) và lợi ích bật IntelliSense/kiểm lỗi lúc Build đều chuẩn xác 100%.',
      '⚠️ Bẫy loại trừ: Mỗi tệp Razor View chỉ được phép có **tối đa 1 chỉ thị `@model` duy nhất** — nếu cần truyền nhiều bảng dữ liệu lên cùng 1 màn hình, ta gom chúng vào 1 lớp **`ViewModel`** chung!'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: '(Chọn nhiều đáp án) Vì sao trong kiến trúc dự án thực tế kết hợp **ASP.NET Core MVC + EF Code First**, các lập trình viên chuyên nghiệp luôn tạo lớp **`ViewModel` (DTO)** riêng cho các màn hình Biểu mẫu thay vì truyền trực tiếp lớp **EF Entity** xuống View và nhận lại ở `[HttpPost]`?',
    options: [
      'Ngăn chặn triệt để lỗ hổng bảo mật **Over-Posting (Mass Assignment)** khiến kẻ xấu chèn lén các cột nhạy cảm như `Role`, `IsAdmin`, `Balance`.',
      'Cho phép thêm các trường và quy tắc Validation chỉ phục vụ riêng giao diện biểu mẫu đó (như `ConfirmPassword`, `RememberMe`, `IFormFile Avatar`) mà không làm bẩn bảng CSDL.',
      'Cho phép kết hợp linh hoạt dữ liệu từ nhiều bảng Entity khác nhau kèm danh sách `SelectList` cho dropdown vào chung một đối tượng `@model` duy nhất.',
      'Vì Razor View Engine bị lỗi biên dịch không bao giờ cho phép truyền một lớp POCO Entity vào câu lệnh `return View(entity)`.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức thiết kế kiến trúc chuẩn mực cho cả thi lý thuyết lẫn bảo vệ đồ án .NET:',
      '1. **Bảo mật**: Chặn đứng Over-Posting (chỉ bind đúng những trường có trong ViewModel).',
      '2. **Tách biệt UI Validation khỏi DB Schema**: `ConfirmPassword` hay `IFormFile` thuộc về Form UI, không phải cột lưu dưới SQL Server.',
      '3. **Tổng hợp dữ liệu màn hình**: Gộp dữ liệu từ 3–4 bảng vào 1 ViewModel gọn đẹp cho `@model`.',
      '✅ Giải thích các đáp án đúng: Ba lý do bảo mật chống Over-Posting, tách biệt UI Validation khỏi DB Schema và gộp dữ liệu nhiều bảng giải thích trọn vẹn vì sao kiến trúc MVC thực tế luôn tách tầng `ViewModel` khỏi `EF Entity`.',
      '⚠️ Loại trừ: Về mặt kỹ thuật C#, Razor vẫn cho phép truyền thẳng `return View(entity)` bình thường (như bài demo làm quen buổi đầu), nhưng trong sản phẩm hoàn chỉnh thì tách `ViewModel` là chuẩn thực hành tốt nhất (Best Practice).'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: '(Chọn nhiều đáp án) Với mẫu định tuyến quy ước mặc định `"{controller=Home}/{action=Index}/{id?}"` trong ứng dụng ASP.NET Core MVC, những đường dẫn URL nào dưới đây khi người dùng truy cập sẽ cùng triệu gọi vào phương thức **`HomeController.Index()`**?',
    options: [
      'Đường dẫn gốc `"/"` (cả `{controller}` và `{action}` đều dùng giá trị mặc định `Home` và `Index`).',
      'Đường dẫn `"/Home"` (`{controller}` là `Home`, còn `{action}` tự động dùng giá trị mặc định `Index`).',
      'Đường dẫn `"/Home/Index"` và `"/Home/Index/5"` (`{id?}` là tham số tùy chọn nên vắng mặt hay có mặt đều khớp!).',
      'Đường dẫn `"/Student/Index"` (khớp vào `StudentController.Index()` chứ không phải `HomeController`).'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi (Giải thích đúng thắc mắc ở trang 2 bản ghi buổi học MVC): Nhờ cặp giá trị mặc định `controller=Home`, `action=Index` và dấu chấm hỏi tùy chọn `id?`, bộ định tuyến khớp linh hoạt từ phải sang trái khi các phân đoạn cuối được lược bỏ!',
      '✅ Giải thích các đáp án đúng: Cả `"/"`, `"/Home"`, `"/Home/Index"` và `"/Home/Index/5"` đều điều hướng chính xác vào **`HomeController.Index`**.',
      '⚠️ Loại trừ: `"/Student/Index"` đã chỉ định tường minh phân đoạn đầu `{controller} = "Student"` nên sẽ gọi sang `StudentController`.'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: '(Chọn nhiều đáp án) Những nhận định nào sau đây là ĐÚNG về vai trò của hệ thống các tệp bố cục trong thư mục `Views/` của **ASP.NET Core MVC** (`_Layout.cshtml`, `_ViewStart.cshtml`, `_ViewImports.cshtml`)?',
    options: [
      '`Views/Shared/_Layout.cshtml` định nghĩa khung giao diện chung (Header, Footer, CSS/JS) và dùng `@RenderBody()` để nhúng nội dung của từng View con.',
      '`Views/_ViewStart.cshtml` chạy tự động trước khi render các View thông thường, thường dùng để gán mặc định `Layout = "_Layout";` một lần duy nhất.',
      '`Views/_ViewImports.cshtml` dùng để khai báo chung các chỉ thị `@using` và kích hoạt Tag Helpers (`@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers`).',
      'Một View con bất kỳ một khi đã có `_ViewStart.cshtml` thì hoàn toàn không còn cách nào tắt Layout (như đặt `Layout = null;`) để in trang độc lập được nữa.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Tổng hợp trọn bộ 3 tệp hạ tầng của Razor View Engine:',
      '- **`_Layout.cshtml`**: bộ khung trang chủ đạo chứa `@RenderBody()` và `@await RenderSectionAsync("Scripts", required: false)`.',
      '- **`_ViewStart.cshtml`**: thiết lập `Layout = "_Layout";` chung cho mọi View.',
      '- **`_ViewImports.cshtml`**: import namespaces & kích hoạt Tag Helpers toàn cục.',
      '✅ Giải thích các đáp án đúng: Các mô tả về `_Layout.cshtml`, `_ViewStart.cshtml` và `_ViewImports.cshtml` đều đúng 100%.',
      '⚠️ Bẫy loại trừ: Vì `_ViewStart.cshtml` chạy **TRƯỚC** mã bên trong từng View con, nên bất kỳ View con nào (như trang in hóa đơn PDF hoặc trang Login riêng) chỉ cần viết `@{ Layout = null; }` (hoặc `Layout = "_AdminLayout";`) ở đầu tệp là **ghi đè thành công 100%**!'
    ].join('\n')
  },
  {
    chapter: 'NET6',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: '(Chọn nhiều đáp án) Khi so sánh 3 phương thức đăng ký vòng đời **Dependency Injection (DI)** trong `Program.cs` của ASP.NET Core MVC là `AddTransient`, `AddScoped` và `AddSingleton`, những khẳng định nào dưới đây là ĐÚNG?',
    options: [
      '`AddTransient`: tạo mới một thể hiện (instance) ở mỗi lần dịch vụ được yêu cầu tiêm vào bất kỳ lớp nào.',
      '`AddScoped`: tạo đúng một thể hiện duy nhất cho mỗi HTTP Request và dùng chung thể hiện đó cho mọi lớp trong suốt phạm vi Request đó.',
      '`AddSingleton`: tạo một thể hiện duy nhất dùng chung xuyên suốt toàn bộ vòng đời ứng dụng cho mọi HTTP Request của mọi người dùng.',
      '`AddSingleton` là vòng đời mặc định và bắt buộc phải dùng khi đăng ký `AppDbContext` của Entity Framework Core.'
    ],
    correctAnswers: [0, 1, 2],
    explanation: [
      '💡 Kiến thức cốt lõi (Câu hỏi chắc chắn phải nắm vững khi thi ASP.NET Core MVC):',
      '- **`AddTransient`**: mới mỗi lần xin (`per injection`).',
      '- **`AddScoped`**: 1 bản mỗi HTTP Request (`per HTTP request`).',
      '- **`AddSingleton`**: 1 bản cho toàn ứng dụng (`per application lifetime`).',
      '✅ Giải thích các đáp án đúng: Các định nghĩa về `AddTransient`, `AddScoped` và `AddSingleton` đều chính xác tuyệt đối.',
      '⚠️ Bẫy kinh điển cần loại trừ: `AppDbContext` của EF Core mặc định và chuẩn mực phải là **`Scoped`** (`AddDbContext` đăng ký `Scoped`), tuyệt đối KHÔNG dùng `AddSingleton`!'
    ].join('\n')
  }
];
