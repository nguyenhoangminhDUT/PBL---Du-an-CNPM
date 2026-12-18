// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "chapter": "NET1",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "Which of the following are value types in C#? Select all that apply.",
    "options": [
      "struct types such as DateTime and Point",
      "enum types",
      "string",
      "interface and delegate types"
    ],
    "correctAnswers": [
      0,
      1
    ],
    "explanation": "Đáp án đúng: A, B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Hệ thống kiểu C# chia làm **Value Types** (lưu trực tiếp giá trị: các kiểu số nguyên/thực `int, double, decimal`, `bool`, `char`, mọi **`struct`** và mọi **`enum`**) và **Reference Types** (lưu tham chiếu trên Managed Heap: `class`, `interface`, `delegate`, `object`, `string`, `array`).\n✅ Giải thích các đáp án đúng: Cả `struct` và `enum` đều kế thừa ngầm từ `System.ValueType` nên là **Value Types** chính hiệu.\n⚠️ Bẫy rất hay nhầm trong đề thi nhiều đáp án: Rất nhiều bạn tưởng `string` là kiểu nguyên thủy Value Type vì cú pháp viết thường — thực tế **`string` (`System.String`) là một `sealed class` (Reference Type)**!",
    "bankId": "NET1-M001",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET1",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "Which parameter modifiers support passing a variable by reference? Select all that apply.",
    "options": [
      "out",
      "in",
      "params",
      "ref"
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: C# hiện đại có đúng bộ ba từ khóa truyền địa chỉ tham chiếu vùng nhớ của biến đối số là **`ref`**, **`out`** và **`in`**.\n✅ Giải thích các đáp án đúng: `ref` (đọc & sửa), `out` (bắt buộc gán đầu ra), và `in` (tham chiếu chỉ đọc giúp tránh chi phí copy `struct` lớn mà vẫn an toàn không bị sửa).\n⚠️ Bẫy đề thi: Từ khóa `params` chỉ là cú pháp đường gom các đối số thành mảng `T[]` truyền theo giá trị tham chiếu mảng thông thường chứ KHÔNG truyền tham chiếu tới bản thân biến của nơi gọi (không thể kết hợp `params` với `ref`/`out`/`in`).",
    "bankId": "NET1-M002",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET1",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "Which statements about .NET garbage collection are correct? Select all that apply.",
    "options": [
      "Every connection and stream is closed immediately at a method's closing brace.",
      "delete must be called after every new.",
      "Objects are classified into generations 0, 1 and 2.",
      "Unreachable managed objects can be reclaimed at a nondeterministic time."
    ],
    "correctAnswers": [
      2,
      3
    ],
    "explanation": "Đáp án đúng: C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Bộ thu gom rác của CLR quản lý **Managed Heap** theo mô hình 3 thế hệ (**Gen 0, Gen 1, Gen 2**) và hoạt động theo chu kỳ không tất định (non-deterministic) khi có áp lực cấp phát bộ nhớ.\n✅ Giải thích các đáp án đúng: Hai mệnh đề về 3 thế hệ (0, 1, 2) và thu hồi tự động đối tượng mồ côi trên Managed Heap là chuẩn xác 100%.\n⚠️ Bẫy loại trừ: GC **không tự đóng tức thì** tài nguyên Unmanaged (`SqlConnection`, `FileStream` phải giải phóng chủ động qua `IDisposable.Dispose()` / khối `using`), và C# hoàn toàn **không có toán tử `delete`**.",
    "bankId": "NET1-M003",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 2
  },
  {
    "chapter": "NET1",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "Before C# 7.0 pattern matching, which types are valid switch governing types? Select all that apply.",
    "options": [
      "SqlConnection without a user-defined conversion",
      "long and int",
      "string and enum",
      "char and byte"
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nCâu này giới hạn ở switch cổ điển trước C# 7.0 và giả định không có phép chuyển đổi ngầm do người dùng định nghĩa. int, long, string, enum, char và byte là các kiểu hợp lệ trong các lựa chọn. SqlConnection không phải kiểu điều khiển hợp lệ trong bối cảnh đó. Switch với pattern matching ở C# mới cho phép nhiều kiểu biểu thức hơn, nên không được dùng quy tắc cũ để kết luận cho mọi phiên bản.",
    "bankId": "NET1-M004",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET1",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1560,
    "questionText": "Which statements about const and readonly fields are correct? Select all that apply.",
    "options": [
      "const requires a compile-time constant initializer.",
      "readonly can be initialized in the appropriate constructor.",
      "A const field is implicitly static; static const is invalid.",
      "readonly supports only int, never reference types."
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: `const` là hằng biên dịch ngầm định `static`, còn `readonly` là trường chỉ đọc thời gian chạy (hỗ trợ cả instance lẫn `static readonly`, và dùng được cho **mọi kiểu đối tượng** như `private readonly AppDbContext _db;`).\n✅ Giải thích các đáp án đúng: Ba phát biểu về thời điểm gán compile-time của `const`, gán trong Constructor của `readonly`, và tính chất ngầm định `static` của `const` đều hoàn toàn chính xác.\n⚠️ Bẫy thường gặp: Phương án cuối sai vì trong ASP.NET Core MVC, mọi service/DbContext tiêm qua Constructor đều được khai báo là `private readonly`!",
    "bankId": "NET1-M005",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET1",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "Which requirements apply to installing a shared assembly in the .NET Framework GAC? Select all that apply.",
    "options": [
      "The assembly must be installed in the GAC, for example by an installer or GacUtil.",
      "The assembly manifest must be removed.",
      "Every class must be private or internal.",
      "The assembly must have a strong name."
    ],
    "correctAnswers": [
      0,
      3
    ],
    "explanation": "Đáp án đúng: A, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Để khắc phục sự cố \"DLL Hell\" và cho phép nhiều phiên bản của cùng một thư viện chạy song song trên một máy chủ, Shared Assembly trong **GAC** yêu cầu định danh duy nhất toàn cầu.\n✅ Giải thích các đáp án đúng: Bắt buộc phải ký **Strong Name** (tạo bởi `sn.exe`, lưu tên + version + culture + public key token trong Manifest) và cài đặt vào GAC (qua `GacUtil.exe` hoặc bộ cài MSI).\n⚠️ Bẫy loại trừ: Mọi Assembly .NET đều bắt buộc có Manifest, và thư viện chia sẻ cho bên ngoài dùng đương nhiên phải có các lớp `public`!",
    "bankId": "NET1-M006",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET2",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "Which statements about C# constructors are correct? Select all that apply.",
    "options": [
      "An instance constructor can be private.",
      "Every constructor explicitly returns void.",
      "Instance constructors can be overloaded.",
      "A static constructor has no parameters or access modifier."
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Constructor trong C# trùng tên với lớp và **tuyệt đối không có kiểu trả về** (kể cả chữ `void` — nếu viết `public void Student()` trong `class Student` thì trình biên dịch báo lỗi thành viên trùng tên lớp!).\n✅ Giải thích các đáp án đúng: C# hỗ trợ đầy đủ **Constructor Overloading**, **Static Constructor** (`static MyClass()` tự chạy đúng 1 lần duy nhất) và **Private Constructor** (ứng dụng trong mẫu Singleton / lớp hằng tiện ích).\n⚠️ Nhớ kỹ cho câu nhiều đáp án: Trong đề giữa kỳ DUT từng bẫy thí sinh tưởng constructor không thể là `private` hoặc không thể là `static` — cả hai đều HỢP LỆ trong C#!",
    "bankId": "NET2-M007",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET2",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1590,
    "questionText": "Which statements about abstract classes and interfaces are correct? Select all that apply.",
    "options": [
      "A concrete class may omit arbitrary required abstract interface members.",
      "Neither can be instantiated directly.",
      "A class can inherit one base class and implement multiple interfaces.",
      "Abstract classes can have instance fields and constructors; interfaces cannot have instance fields or instance constructors."
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: `abstract class` phục vụ quan hệ kế thừa bản chất *\"is-a\"* có chia sẻ trạng thái (`fields`) và chuỗi khởi tạo (`constructors`), còn `interface` định nghĩa hợp đồng năng lực *\"can-do\"* hỗ trợ đa kế thừa giao diện.\n✅ Giải thích các đáp án đúng: Không thể `new` trực tiếp cả hai; đơn kế thừa lớp vs đa thực thi interface; và chỉ `abstract class` mới chứa instance fields cùng constructors.\n⚠️ Bẫy loại trừ: C# **không cho phép partial implementation** của interface trên lớp cụ thể — lớp không `abstract` bắt buộc phải thực thi đủ 100% thành viên chưa có thân mặc định của interface!",
    "bankId": "NET2-M008",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET2",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "Which try statement structures are valid? Select all that apply.",
    "options": [
      "try with appropriately ordered catch clauses",
      "try with one finally and no catch",
      "try with catch clauses followed by one finally",
      "A standalone try, or one try with two finally clauses"
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: Một khối `try` trong C# bắt buộc phải đi kèm **ít nhất một `catch` HOẶC một `finally`** (và mỗi `try` chỉ có tối đa 1 `finally`).\n✅ Giải thích các đáp án đúng: Cả 3 dạng `try-catch`, `try-finally` (cực kỳ phổ biến khi câu lệnh `using` tự biên dịch ra nhằm dọn tài nguyên mà vẫn để ngoại lệ bay lên tầng gọi xử lý!) và `try-catch-finally` đều hợp lệ 100%.\n⚠️ Bẫy đề thi: Khối `try` đứng trơ trọi một mình hoặc gắn 2 khối `finally` cho 1 `try` luôn bị báo lỗi biên dịch.",
    "bankId": "NET2-M009",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET2",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "Which statements about delegates and events are correct? Select all that apply.",
    "options": [
      "C# delegate instances support multicast invocation lists.",
      "External code can subscribe to an event but cannot invoke it directly.",
      "Delegate targets must return object and accept no parameters.",
      "Delegates are type-safe reference types for compatible methods."
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: `Delegate` kế thừa từ `System.MulticastDelegate` (kiểu tham chiếu, an toàn kiểu lúc compile, hỗ trợ gọi chuỗi nhiều hàm `+=` / `-=`), và từ khóa `event` bọc bảo vệ delegate khỏi việc bị lớp ngoài gán `= null` hoặc kích hoạt giả mạo.\n✅ Giải thích các đáp án đúng: Các mệnh đề đúng bao quát trọn vẹn bản chất của `Delegate`, `MulticastDelegate` và tính đóng gói của `event`.\n⚠️ Liên hệ đề cuối kỳ DUT (`CK#18`): Phương thức cuối sai vì `Delegate` chấp nhận chữ ký có bất kỳ danh sách tham số và bất kỳ kiểu trả về nào (`void`, `int`, `bool`, `Task`...), không bắt buộc trả về `object`!",
    "bankId": "NET2-M010",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET2",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1550,
    "questionText": "Which generic constraints are valid for class Service<T>? Select all that apply.",
    "options": [
      "where T : BaseEntity, IDisposable",
      "where T : new(), class",
      "where T : class, new()",
      "where T : struct"
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cú pháp **Generic Constraints** trong C#: Ràng buộc chính (`class`, `struct`, hoặc tên `BaseClass`) nếu có thì **phải đứng ĐẦU TIÊN**; tiếp theo là các `Interface`; và ràng buộc **`new()` bắt buộc phải đứng CUỐI CÙNG**!\n✅ Giải thích các đáp án đúng: `where T : class, new()`, `where T : struct` và `where T : BaseEntity, IDisposable` đều tuân thủ chuẩn xác thứ tự ngữ pháp của trình biên dịch Roslyn.\n⚠️ Bẫy biên dịch: Viết `where T : new(), class` lập tức dính lỗi biên dịch `CS0401: The new() constraint must be the last constraint specified`!",
    "bankId": "NET2-M011",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET2",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which declarations can appear as instance contracts in a C# interface? Select all that apply.",
    "options": [
      "Instance constructors",
      "Methods and properties",
      "Events and indexers",
      "Instance fields storing object state"
    ],
    "correctAnswers": [
      1,
      2
    ],
    "explanation": "Đáp án đúng: B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Theo đặc tả C#, một **`interface`** định nghĩa bản hợp đồng hành vi gồm 4 nhóm thành viên thể hiện kinh điển: **Methods**, **Properties**, **Events**, và **Indexers**!\n✅ Giải thích các đáp án đúng: Properties `{ get; set; }` và Indexers/Events trên interface thực chất biên dịch thành các cặp phương thức `get_`/`set_` và `add_`/`remove_` nên hoàn toàn hợp lệ.\n⚠️ Bẫy kinh điển: `interface` tuyệt đối **KHÔNG ĐƯỢC chứa instance fields (`private int _age;`)** và **KHÔNG ĐƯỢC có instance constructors**!",
    "bankId": "NET2-M012",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET3",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "Which main-window events can occur repeatedly in a Windows Forms application? Select all that apply.",
    "options": [
      "Activated",
      "Deactivate",
      "Load",
      "Shown"
    ],
    "correctAnswers": [
      0,
      1
    ],
    "explanation": "Đáp án đúng: A, B.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 20, câu 48. Nguồn dùng tên Activate/Close không nhất quán với API và bỏ qua khả năng hủy Closing rồi đóng lại. Câu bổ sung dùng Activated/Deactivate và nêu vòng đời chuẩn.\n\n💡 Kiến thức cốt lõi: Đây chính là câu hỏi đa đáp án nguyên bản trong đề thi cuối kỳ .NET DUT (`CK#48`)! Trong vòng đời của một thể hiện `Form`, `Load`, `Shown` và `FormClosed` chỉ xảy ra **1 lần**, trong khi cặp **`Activated`** và **`Deactivate`** bắn lặp đi lặp lại mỗi khi người dùng chuyển đổi cửa sổ (`Alt + Tab` hoặc mở Form phụ).\n✅ Giải thích các đáp án đúng: Chọn đủ cả hai sự kiện **`Activated`** và **`Deactivate`**.\n⚠️ Lưu ý: Riêng sự kiện `FormClosing` chỉ lặp lại trong trường hợp đặc biệt khi code chặn đóng bằng `e.Cancel = true`, còn hoạt động bình thường thì cặp lặp lại chuẩn luôn là `Activated` + `Deactivate`.",
    "bankId": "NET3-M013",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 20,
      "questionNumber": "48",
      "note": "Nguồn dùng tên Activate/Close không nhất quán với API và bỏ qua khả năng hủy Closing rồi đóng lại. Câu bổ sung dùng Activated/Deactivate và nêu vòng đời chuẩn."
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET3",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "Which elements can appear in a WinForms MenuStrip menu system, including its dropdown menus? Select all that apply.",
    "options": [
      "ToolStripSeparator",
      "ToolStripComboBox and ToolStripTextBox",
      "SqlDataAdapter and SqlConnection",
      "ToolStripMenuItem"
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 22, câu 53. Nguồn có tên ToolStrip MarkTextBox không hợp lệ. Câu bổ sung dùng tên control đúng và bao gồm menu xổ xuống.\n\n💡 Kiến thức cốt lõi (Câu `CK#53` đề cuối kỳ DUT): Hệ thống thực đơn `MenuStrip` kế thừa từ `ToolStrip` nên hỗ trợ nhúng linh hoạt các item họ `ToolStripItem`.\n✅ Giải thích các đáp án đúng: `ToolStripMenuItem`, `ToolStripSeparator`, `ToolStripComboBox` và `ToolStripTextBox` đều là các phần tử con hợp lệ có sẵn trong trình thiết kế `MenuStrip` của Visual Studio.\n⚠️ Loại trừ: Các đối tượng ADO.NET (`SqlDataAdapter`, `SqlConnection`) không kế thừa `ToolStripItem` nên không thể chứa trong `MenuStrip`.",
    "bankId": "NET3-M014",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 22,
      "questionNumber": "53",
      "note": "Nguồn có tên ToolStrip MarkTextBox không hợp lệ. Câu bổ sung dùng tên control đúng và bao gồm menu xổ xuống."
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET3",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "Which steps configure and display an MDI child form? Select all that apply.",
    "options": [
      "Call childForm.Show().",
      "Call childForm.ShowDialog() for the MDI child.",
      "Set mainForm.IsMdiContainer = true.",
      "Set childForm.MdiParent = mainForm."
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **MDI WinForms**: Cần bật khung chứa trên cha (`IsMdiContainer = true`), nối dây cha cho con (`MdiParent = mainForm`) và mở ở chế độ Modeless (`Show()`).\n✅ Giải thích các đáp án đúng: Cả 3 bước `IsMdiContainer = true`, `MdiParent = mainForm` và `childForm.Show()` hợp thành quy trình chuẩn duy nhất mở MDI Child.\n⚠️ Bẫy chết người: Phương án thứ 4 (`ShowDialog()`) là **SAI** — gọi `ShowDialog()` trên một Form đã có `MdiParent != null` sẽ lập tức làm sập ứng dụng với ngoại lệ `InvalidOperationException`!",
    "bankId": "NET3-M015",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET3",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "Which ComboBox properties bind a faculty table to displayed names and underlying identifiers? Select all that apply.",
    "options": [
      "PasswordChar = '*'",
      "DataSource",
      "DisplayMember = \"TenKhoa\"",
      "ValueMember = \"KhoaId\""
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Cơ chế **Complex Data Binding** trên `ComboBox` và `ListBox` trong WinForms luôn vận hành bằng bộ ba thuộc tính vàng: **`DataSource`**, **`DisplayMember`** và **`ValueMember`**.\n✅ Giải thích các đáp án đúng: `DataSource` cung cấp tập bản ghi, `DisplayMember` chọn cột hiện tên ra UI, và `ValueMember` giữ khóa chính để lấy ngay bằng `cboKhoa.SelectedValue`.\n⚠️ Bẫy loại trừ: `ComboBox` không hề có thuộc tính `PasswordChar` (thuộc tính đó chỉ thuộc về `TextBox`!).",
    "bankId": "NET3-M016",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET3",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1540,
    "questionText": "Which principles apply to a conventional GUI/BLL/DAL design? Select all that apply.",
    "options": [
      "GUI handles presentation and calls BLL.",
      "BLL applies business rules before using DAL.",
      "DTOs can transfer data between layers.",
      "DAL directly reads form TextBoxes and displays MessageBoxes."
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mục tiêu tối thượng của Kiến trúc 3 Lớp là **tách biệt mối quan tâm (Separation of Concerns)** theo chiều phụ thuộc một hướng `GUI → BLL → DAL`.\n✅ Giải thích các đáp án đúng: `GUI` lo tương tác màn hình, `BLL` lo luật nghiệp vụ, `DAL` chuyên trách CSDL, và `DTO` đóng gói dữ liệu vận chuyển giữa 3 tầng.\n⚠️ Bẫy vi phạm kiến trúc: `DAL` tuyệt đối **không được phụ thuộc ngược lên thư viện `System.Windows.Forms` (`MessageBox`, `TextBox`)** — nếu lỗi xảy ra ở `DAL`, nó ném Exception hoặc trả kết quả về để `BLL`/`GUI` quyết định cách thông báo!",
    "bankId": "NET3-M017",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET3",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "Which concrete WinForms dialogs can be instantiated and displayed? Select all that apply.",
    "options": [
      "SaveFileDialog",
      "ColorDialog and FontDialog",
      "FileDialog",
      "OpenFileDialog"
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong cây kế thừa hộp thoại chuẩn của WinForms, `OpenFileDialog`, `SaveFileDialog`, `FolderBrowserDialog`, `ColorDialog` và `FontDialog` đều là các lớp cụ thể (`sealed class`) sẵn sàng khởi tạo bằng `new`.\n✅ Giải thích các đáp án đúng: `OpenFileDialog`, `SaveFileDialog`, `ColorDialog` (cùng `FontDialog`, `FolderBrowserDialog`) đều khởi tạo trực tiếp và gọi `.ShowDialog() == DialogResult.OK` bình thường.\n⚠️ Bẫy đề thi giữa kỳ DUT: Riêng lớp **`FileDialog` là lớp trừu tượng (`public abstract class FileDialog`)** — viết `new FileDialog()` sẽ báo lỗi biên dịch ngay lập tức!",
    "bankId": "NET3-M018",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET4",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "Which are SqlCommand execution methods? Select all that apply.",
    "options": [
      "ExecuteScalar()",
      "Fill()",
      "ExecuteReader()",
      "ExecuteNonQuery()"
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Bộ ba phương thức thực thi kinh điển của `SqlCommand` (`DbCommand`) là **`ExecuteReader()`**, **`ExecuteNonQuery()`** và **`ExecuteScalar()`** (cùng `ExecuteXmlReader()`).\n✅ Giải thích các đáp án đúng: Bộ ba `ExecuteReader()`, `ExecuteNonQuery()` và `ExecuteScalar()` nêu chính xác mục đích sử dụng và kiểu trả về của `SqlCommand`.\n⚠️ Bẫy phân biệt lớp: Phương thức `Fill()` (cùng `Update()`) thuộc về lớp **`SqlDataAdapter`** chứ KHÔNG tồn tại trên lớp `SqlCommand`!",
    "bankId": "NET4-M019",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET4",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "Which objects belong to ADO.NET's disconnected in-memory data model? Select all that apply.",
    "options": [
      "SqlDataReader",
      "DataSet",
      "DataTable and DataView",
      "DataRelation"
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Toàn bộ họ lớp trong `System.Data` gồm **`DataSet`**, **`DataTable`** (`DataRow`, `DataColumn`), **`DataRelation`** và **`DataView`** hoạt động hoàn toàn trên RAM ngay cả sau khi `SqlConnection` đã đóng và hủy.\n✅ Giải thích các đáp án đúng: `DataSet`, `DataTable`/`DataRow`/`DataColumn`/`DataRelation`, và cầu nối `SqlDataAdapter` đều thuộc mô hình Disconnected của ADO.NET.\n⚠️ Bẫy đối lập: **`SqlDataReader` thuộc mô hình Connected** — bắt buộc giữ kết nối `SqlConnection` mở liên tục trong suốt quá trình gọi `reader.Read()`, hễ đóng kết nối là `DataReader` ngừng đọc ngay!",
    "bankId": "NET4-M020",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET4",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "Which LINQ-to-Objects operators use deferred execution? Select all that apply.",
    "options": [
      "Where and Select",
      "Skip and Take",
      "OrderBy and ThenBy",
      "ToList, ToArray and Count"
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc phân biệt nhanh **Deferred vs Immediate Execution** trong LINQ:\n- Các toán tử trả về giao diện chuỗi truy vấn `IEnumerable<T>` / `IQueryable<T>` / `IOrderedQueryable<T>` (`Where`, `Select`, `SelectMany`, `Skip`, `Take`, `OrderBy`, `ThenBy`, `GroupBy`) đều là **Deferred Execution** (chỉ xây dựng biểu thức truy vấn).\n- Các toán tử chốt ra danh sách cụ thể (`ToList`, `ToArray`, `ToDictionary`) hoặc chốt ra 1 giá trị đơn (`Count`, `Sum`, `Average`, `First`, `Single`, `Any`, `All`) đều là **Immediate Execution** (chạy truy vấn ngay lập tức!).\n✅ Giải thích các đáp án đúng: `Where/Select`, `Skip/Take`, và `OrderBy/ThenBy` đều là **Deferred Execution**.\n⚠️ Nhờ cả 3 nhóm này trì hoãn thực thi nên trong EF Core bạn nối bao nhiêu bước lọc/sắp xếp/phân trang cũng chưa tốn query nào cho tới dòng `.ToListAsync()` cuối cùng!",
    "bankId": "NET4-M021",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET4",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "Which behaviors of SingleOrDefault(predicate) are correct? Select all that apply.",
    "options": [
      "One match returns that element.",
      "Multiple matches throw InvalidOperationException.",
      "Multiple matches silently return the first element.",
      "Zero matches returns default(T)."
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Chữ `OrDefault` trong **`SingleOrDefault`** chỉ cứu trường hợp **tập rỗng (0 phần tử → trả `null`/`default`)**, còn chữ **`Single`** vẫn giữ nguyên kỷ luật thép: **tuyệt đối không chấp nhận nhiều hơn 1 phần tử**!\n✅ Giải thích các đáp án đúng: `0` phần tử → `null`; `1` phần tử → trả đối tượng đó; `>= 2` phần tử → ném **`InvalidOperationException: Sequence contains more than one matching element`**!\n⚠️ Bẫy cực nhiều người dính: Phương án thứ 4 là hành vi của `FirstOrDefault()`, hoàn toàn KHÔNG phải hành vi của `SingleOrDefault()`!",
    "bankId": "NET4-M022",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET4",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "Which approaches parameterize untrusted query values? Select all that apply.",
    "options": [
      "FromSqlInterpolated with the value as an interpolated argument",
      "Concatenating input directly into SQL text",
      "SqlCommand with placeholders and SqlParameter values",
      "A normal EF LINQ predicate comparing a property with an input variable"
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Nguyên lý chống **SQL Injection**: Mọi dữ liệu đầu vào từ người dùng bắt buộc phải được gửi xuống HQTCSDL dưới dạng **`DbParameter` tách biệt hoàn toàn với cấu trúc câu lệnh SQL**.\n✅ Giải thích các đáp án đúng: Cả 3 kỹ thuật `SqlCommand.Parameters`, biểu thức **LINQ của EF**, và **`FromSqlInterpolated`** của EF Core đều tự động đóng gói biến `input` thành tham số `@p0` an toàn tuyệt đối.\n⚠️ Cảnh báo: Nối chuỗi trực tiếp bằng dấu `+` (hoặc truyền `$\"...\"` vào `FromSqlRaw`) chính là nguyên nhân trực tiếp gây ra lỗ hổng SQL Injection!",
    "bankId": "NET4-M023",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET4",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "Which SQL Server connection-string settings are valid? Select all that apply.",
    "options": [
      "ViewBag=True sends query data to Razor automatically.",
      "Data Source or Server specifies the server instance.",
      "Initial Catalog or Database specifies the database.",
      "Integrated Security=True or Trusted_Connection=True selects integrated authentication."
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trình phân tích chuỗi kết nối của `SqlConnection` chấp nhận các bí danh chuẩn tương đương: `Data Source` ≡ `Server`; `Initial Catalog` ≡ `Database`; `Integrated Security=True` ≡ `Trusted_Connection=True` (còn xác thực tài khoản SQL riêng dùng `User ID=...;Password=...;`).\n✅ Giải thích các đáp án đúng: Ba cấu hình đầu là kiến thức nền tảng của mọi chuỗi kết nối ADO.NET & EF Code First.\n⚠️ Bẫy loại trừ: `ViewBag` là đối tượng truyền dữ liệu của tầng ASP.NET MVC Controller, nếu đưa `ViewBag=True` vào `SqlConnection` sẽ ném `ArgumentException: Keyword not supported` ngay!",
    "bankId": "NET4-M024",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "How many types of db migrations are supported by EF 6 Code-First approach?",
    "options": [
      "Code based",
      "Automated",
      "Another Answer",
      "Configuration based"
    ],
    "correctAnswers": [
      0,
      1
    ],
    "explanation": "Đáp án đúng: A, B.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 16, câu 35.\n\n💡 Kiến thức cốt lõi: Đây chính là câu hỏi đa đáp án xuất hiện trong cả đề cuối kỳ .NET DUT (`CK#35`) lẫn đề chuyên đề EF! EF 6 Code-First hỗ trợ đúng 2 chế độ là **Code-based Migrations** và **Automated Migrations**.\n✅ Giải thích các đáp án đúng: Chọn đủ **`Code-based Migrations`** và **`Automated Migrations`**.\n⚠️ Ghi nhớ thêm khi giảng viên hỏi mở rộng sang EF Core: Lên tới **EF Core** hiện đại, Microsoft giữ lại và chuẩn hóa hoàn toàn theo **Code-based Migrations** (loại bỏ Automated Migrations để quản lý mã nguồn nhóm trên Git an toàn tuyệt đối).",
    "bankId": "NET5-M025",
    "correctAnswerIndex": 0,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 16,
      "questionNumber": "35"
    }
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "Consider each declaration separately in an otherwise keyless Course entity. Which names are discovered as primary keys by convention? Select all that apply.",
    "options": [
      "public int Id { get; set; }",
      "public int CourseId { get; set; }",
      "public string CourseCode { get; set; }",
      "public int MaKhoaHoc { get; set; }"
    ],
    "correctAnswers": [
      0,
      1
    ],
    "explanation": "Đáp án đúng: A, B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nXét từng khai báo trong một entity riêng chưa có khóa: Id hoặc CourseId đều có thể được nhận diện làm khóa của Course. Nếu cả Id và CourseId cùng tồn tại, quy ước ưu tiên Id; không tự tạo hai khóa chính độc lập hoặc một khóa phức hợp chỉ vì có hai tên này. CourseCode và MaKhoaHoc cần cấu hình rõ bằng annotation hoặc Fluent API.",
    "bankId": "NET5-M026",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "Which entity states normally produce data-changing SQL during SaveChanges? Select all that apply.",
    "options": [
      "Modified",
      "Deleted",
      "Unchanged and Detached",
      "Added"
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong 5 giá trị của `EntityState` (`Added`, `Modified`, `Deleted`, `Unchanged`, `Detached`), chỉ có đúng **3 trạng thái \"bẩn\" (dirty states)** cần đồng bộ xuống Database khi gọi `SaveChanges()`.\n✅ Giải thích các đáp án đúng: `Added` → `INSERT`, `Modified` → `UPDATE`, `Deleted` → `DELETE`. Sau khi `SaveChanges()` hoàn tất thành công, `Added` và `Modified` chuyển về `Unchanged`, còn `Deleted` bị gỡ sang `Detached`.\n⚠️ Loại trừ: Các thực thể ở trạng thái `Unchanged` và `Detached` (như thực thể nạp qua `.AsNoTracking()`) hoàn toàn không phát sinh bất kỳ câu lệnh SQL nào khi gọi `SaveChanges()`.",
    "bankId": "NET5-M027",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "Which are supported strategies for loading related entities? Select all that apply.",
    "options": [
      "Proxy-based lazy loading with suitable virtual navigations and proxy configuration",
      "ViewState loading through SqlDataAdapter in Razor",
      "Eager loading using Include and, in EF Core, ThenInclude",
      "Explicit loading using Entry(...).Collection/Reference(...).Load()"
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Bất kỳ đề thi lý thuyết hay vấn đáp Entity Framework nào hỏi về *\"Các cơ chế nạp dữ liệu liên quan\"* đều xoay quanh đúng bộ ba: **Eager Loading**, **Explicit Loading** và **Lazy Loading**.\n✅ Giải thích các đáp án đúng:\n- **Eager Loading (`.Include` / `.ThenInclude`)**: khuyên dùng nhất trong Web MVC để tránh lỗi N+1 queries!\n- **Explicit Loading (`Entry().Collection/Reference().Load()`)**: hữu ích khi chỉ nạp tập con nếu rơi vào nhánh điều kiện `if` nhất định.\n- **Lazy Loading (`virtual` + Proxies)**: tiện viết nhưng phải hết sức cẩn thận lỗi **N+1 queries** trong vòng lặp và lỗi `ObjectDisposedException` sau khi đóng Context!\n⚠️ Bẫy loại trừ: `ViewState Loading` với `SqlDataAdapter.Fill()` trong `.cshtml` là tên hư cấu ghép lung tung giữa Web Forms, ADO.NET và Razor.",
    "bankId": "NET5-M028",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1620,
    "questionText": "In EF Core 6, which configurations require Fluent API rather than the built-in mapping annotations alone? Select all that apply.",
    "options": [
      "A required string with a maximum length and custom column name",
      "Delete behavior such as OnDelete(DeleteBehavior.Restrict)",
      "Global query filters and HasData model-managed data",
      "Composite primary keys using HasKey"
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nCâu hỏi áp dụng riêng EF Core 6: Fluent API cấu hình được OnDelete, HasQueryFilter, HasData và khóa phức hợp HasKey. Các annotation Required, MaxLength/StringLength và Column đáp ứng phương án cuối nên không thuộc nhóm chỉ làm bằng Fluent API. EF6 có thể khai báo khóa phức hợp bằng Key và Column(Order), còn EF Core 7+ có PrimaryKey; không suy rộng kết luận của EF Core 6 sang các phiên bản đó.",
    "bankId": "NET5-M029",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "Which annotation groups affect the mapped database schema? Select all that apply.",
    "options": [
      "Table and Column",
      "Required and MaxLength/StringLength",
      "NotMapped and DatabaseGenerated",
      "Display, DataType.Password and Compare"
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Phân biệt cực hay giữa **Schema/Mapping Annotations** và **Pure UI/Validation Annotations**:\n- Nhóm tác động thẳng xuống **Database Schema** khi `Add-Migration`: `[Key]`, `[ForeignKey]`, `[InverseProperty]`, **`[Table]`**, **`[Column]`**, **`[Required]`** (`NOT NULL`), **`[MaxLength]` / `[StringLength]`** (`nvarchar(100)`), **`[NotMapped]`** (bỏ cột), **`[DatabaseGenerated]`** (`IDENTITY` hay không), `[Timestamp]` (`rowversion`).\n- Nhóm **chỉ phục vụ UI & Model Validation trên tầng C#/MVC**: **`[Display(Name = \"...\")]`**, **`[Compare(\"...\")]`**, `[EmailAddress]`, `[Phone]`, `[RegularExpression]`, `[DataType]`.\n✅ Giải thích các đáp án đúng: Các nhóm `[Table]`/`[Column]`, `[Required]`/`[MaxLength]`, `[NotMapped]`/`[DatabaseGenerated]` đều thay đổi trực tiếp câu lệnh `CREATE TABLE` trong Migration.\n⚠️ Bẫy loại trừ: Nhóm `[Display]`, `[DataType]`, `[Compare]` chỉ phục vụ nhãn giao diện và kiểm tra Form trên tầng C#/MVC, hoàn toàn KHÔNG sinh thêm cột hay ràng buộc nào dưới SQL Server!",
    "bankId": "NET5-M030",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1600,
    "questionText": "Which statements about an ordinary AsNoTracking entity query are correct? Select all that apply.",
    "options": [
      "The returned entities are not tracked by the context.",
      "It is useful for read-only lists and reports.",
      "Editing a result and calling SaveChanges without attaching it automatically persists the change.",
      "It avoids change-tracking snapshots and can reduce overhead for read-only queries."
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: `.AsNoTracking()` tắt bộ theo dõi thay đổi cho câu truy vấn đó, cực kỳ lý tưởng cho các HTTP Request `GET` chỉ đọc dữ liệu đổ ra Razor View hoặc JSON API.\n✅ Giải thích các đáp án đúng: Nhanh hơn & nhẹ RAM hơn, thực thể mang trạng thái `EntityState.Detached`, và là best practice cho truy vấn chỉ đọc.\n⚠️ Bẫy loại trừ: Vì thực thể đang ở trạng thái `Detached`, sửa thuộc tính trên RAM rồi gọi `SaveChangesAsync()` sẽ **KHÔNG lưu gì xuống DB** (`0` dòng thay đổi) trừ khi bạn đính kèm lại qua `db.Products.Update(list[0])`!",
    "bankId": "NET5-M031",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "For a first SQL Server migration, what do migrations add InitDb and database update normally do? Select all that apply.",
    "options": [
      "Record applied migration identifiers in __EFMigrationsHistory.",
      "migrations add immediately deletes all existing server data.",
      "Generate migration files and a model snapshot.",
      "Create the database if needed and apply schema changes, given sufficient permissions."
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Phân biệt rạch ròi 2 bước của **Code First Migrations**:\n- Bước 1 (**`Add-Migration` / `dotnet ef migrations add`**): **100% chỉ sinh file code C# trên ổ đĩa dự án** (so sánh class C# với `ModelSnapshot.cs`), hoàn toàn CHƯA đụng chạm hay sửa xóa gì dưới SQL Server!\n- Bước 2 (**`Update-Database` / `dotnet ef database update`**): mới thực sự mở kết nối tới SQL Server, kiểm tra bảng **`__EFMigrationsHistory`**, chạy hàm `Up()` của các bản Migration mới và chèn dòng lịch sử vào `__EFMigrationsHistory`.\n✅ Giải thích các đáp án đúng: Các phương án đúng mô tả chính xác 100% cơ chế sinh tệp `Up()/Down()`, tạo bảng vật lý và ghi lịch sử vào `__EFMigrationsHistory`.\n⚠️ Bẫy loại trừ: Lệnh `Add-Migration` chỉ sinh mã nguồn C# trong thư mục `Migrations/`, tuyệt đối chưa kết nối xuống xóa hay sửa dữ liệu trên máy chủ SQL Server!",
    "bankId": "NET5-M032",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1570,
    "questionText": "For a typical scoped DbContext in an ASP.NET Core request, which statements are correct? Select all that apply.",
    "options": [
      "A singleton should directly capture the scoped context permanently.",
      "DbContext is not thread-safe and should not be shared across concurrent requests.",
      "Operations on one context must not overlap; await them before reusing it.",
      "A scoped registration shares the same resolved context within the request and disposes it at scope end."
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức thực chiến sống còn khi kết hợp **EF Core + ASP.NET Core MVC**:\n1. `DbContext` không thread-safe → cấm dùng chung đa luồng / cấm `Singleton`.\n2. Cấm gọi 2 lệnh `Async` chồng lấn cùng lúc trên 1 `DbContext` → luôn phải `await` xong lệnh trước rồi mới gọi lệnh sau.\n3. `Scoped` (1 instance / 1 HTTP Request) vừa giữ chung `ChangeTracker` trong suốt 1 request, vừa tự động giải phóng sạch sẽ cuối request!\n✅ Giải thích các đáp án đúng: Các nguyên tắc không dùng `Singleton`, không chạy `Task.WhenAll` chồng lấn trên cùng 1 `DbContext`, và giữ vòng đời `Scoped` là quy chuẩn bắt buộc trong ASP.NET Core MVC.\n⚠️ Bẫy nghiêm trọng: Tiêm `AppDbContext` (`Scoped`) vào hàm dựng dịch vụ `AddSingleton` gây lỗi **Captive Dependency** (`InvalidOperationException: Cannot consume scoped service from singleton`) làm hỏng toàn bộ ứng dụng!",
    "bankId": "NET5-M033",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET5",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "When HasData is maintained through migrations, which statements are correct? Select all that apply.",
    "options": [
      "Provide explicit primary-key values, including for generated keys.",
      "Use scalar foreign-key values for relationships rather than nested navigation entities.",
      "Generate and apply a migration to propagate changed model-managed data to an existing database.",
      "Set every key to zero so SQL Server invents random identifiers."
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc của **`HasData(...)` trong EF Core**: Dữ liệu Seed được quản lý phiên bản ngay trong các tệp Migration, nên EF bắt buộc phải biết định danh khóa chính cố định để phân biệt thêm mới, cập nhật hay xóa qua các lần Migration.\n✅ Giải thích các đáp án đúng: Bắt buộc gán khóa chính khác 0 (`Id = 1`), liên kết qua cột FK (`ParentId = 1`), và áp dụng qua quy trình `Add-Migration` → `Update-Database`.\n⚠️ Bẫy thường gặp: Để `Id = 0` (hoặc bỏ trống `Id` kiểu `int`) trong `HasData(...)` sẽ bị lệnh `Add-Migration` chặn báo lỗi ngay lập tức!",
    "bankId": "NET5-M034",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "Which request-local values do not automatically survive RedirectToAction? Select all that apply.",
    "options": [
      "ViewBag.Message",
      "TempData[\"Message\"]",
      "Server-side session data",
      "ViewData[\"Message\"]"
    ],
    "correctAnswers": [
      0,
      3
    ],
    "explanation": "Đáp án đúng: A, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: `RedirectToAction` buộc trình duyệt gửi một **HTTP Request mới**. Trong ASP.NET MVC:\n- **`ViewData`** và **`ViewBag`** (dùng chung 1 bộ nhớ theo phạm vi request hiện tại): **CHẾT ngay khi hết request đầu**, sang trang đích đều bằng **`null`**!\n- **`TempData`**: sống qua đúng **1 lần Redirect** để hiển thị thông báo Toast/Alert rồi tự hủy sau khi đọc.\n- **`Session`**: sống xuyên suốt nhiều request trong cả phiên làm việc của người dùng.\n✅ Giải thích các đáp án đúng: Hai cơ chế bị mất dữ liệu sau `RedirectToAction` là **`ViewData`** và **`ViewBag`**.\n⚠️ Lưu ý tránh nhầm: `TempData` và `HttpContext.Session` KHÔNG bị mất sau `RedirectToAction` — đặc biệt `TempData` sinh ra chính là để truyền thông báo qua 1 lần Redirect!",
    "bankId": "NET6-M035",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "Which components participate in antiforgery validation of a cookie-authenticated MVC form POST? Select all that apply.",
    "options": [
      "The antiforgery cookie and corresponding request token",
      "Changing money transfers to public GET requests",
      "A POST form carrying a generated request token",
      "Server-side ValidateAntiForgeryToken or equivalent automatic validation"
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức bảo mật Web MVC cốt lõi: Cơ chế Anti-Forgery của ASP.NET Core MVC dựa trên việc đối chiếu cặp mã bí mật: **Anti-Forgery Cookie** + **Form Hidden Input (`__RequestVerificationToken`)**.\n✅ Giải thích các đáp án đúng: Cần đủ cả phía View (Form POST có sinh token ẩn), phía Controller (`[ValidateAntiForgeryToken]` / `[AutoValidateAntiforgeryToken]`), và cơ chế gửi kèm cặp Cookie + Hidden Field lên Server kiểm tra.\n⚠️ Cảnh báo nguy hiểm: Đưa thao tác xóa/chuyển tiền sang `HTTP GET` làm lỗ hổng CSRF còn trầm trọng gấp bội (chỉ cần nhúng 1 thẻ `<img>` là kích hoạt ngay)!",
    "bankId": "NET6-M036",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which helpers can return an IActionResult? Select all that apply.",
    "options": [
      "return void;",
      "View(model)",
      "RedirectToAction(\"Index\")",
      "Json(data) and NotFound()"
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Giao diện **`IActionResult`** là hợp đồng chung cho mọi loại phản hồi HTTP từ Controller trong ASP.NET Core MVC.\n✅ Giải thích các đáp án đúng: `View()`, `PartialView()`, `RedirectToAction()`, `Redirect()`, `Json()`, `Content()`, `File()`, `Ok()`, `BadRequest()`, `Unauthorized()`, `Forbid()`, `NotFound()` tất cả đều trả về các lớp cài đặt `IActionResult`!\n⚠️ Loại trừ: Cú pháp `return void;` vừa sai cú pháp C# vừa không phải là một đối tượng `IActionResult`.",
    "bankId": "NET6-M037",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "Which ordering choices are appropriate in a conventional authenticated MVC pipeline? Select all that apply.",
    "options": [
      "Place exception-handling middleware before the downstream components it should protect.",
      "Place UseRouting before authentication, authorization and conventional endpoint execution.",
      "Place UseAuthentication before UseAuthorization.",
      "Place UseSession after the blocking app.Run() call."
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc bất biến của **ASP.NET Core Middleware Pipeline**:\n- `UseExceptionHandler` đặt ở ngoài cùng (đầu ống) để bọc `try-catch` toàn bộ pipeline.\n- `UseStaticFiles` → **`UseRouting`** → **`UseAuthentication`** → **`UseAuthorization`** → (`UseSession`) → **`MapControllerRoute`** → **`app.Run()`**.\n✅ Giải thích các đáp án đúng: Các quy tắc đặt `UseExceptionHandler` ở đầu ống, gọi `UseRouting` trước Auth/Endpoint và gọi `UseAuthentication` trước `UseAuthorization` hoàn toàn chính xác theo chuẩn Microsoft.\n⚠️ Bẫy nghiêm trọng: `app.Run()` là lệnh khởi chạy chặn luồng lắng nghe máy chủ (terminal) — bất kỳ cấu hình middleware nào viết phía sau `app.Run()` sẽ không bao giờ được đăng ký vào pipeline trước khi server chạy (và trong middleware pipeline, middleware đặt sau một terminal middleware không gọi `next()` sẽ không bao giờ được thực thi)!",
    "bankId": "NET6-M038",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "For normal MVC action parameters without binding-source attributes or ApiController inference, which sources can default model binding read? Select all that apply.",
    "options": [
      "Route values",
      "Query-string values",
      "appsettings.json as user-provided action arguments",
      "Form values"
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Ba nhà cung cấp giá trị mặc định (**Default Value Providers**) của MVC Model Binding theo đúng thứ tự ưu tiên từ cao xuống thấp là: **`1. Form values` → `2. Route values` → `3. Query string`**!\n✅ Giải thích các đáp án đúng: Model Binder tự động quét cả 3 nguồn `Form`, `Route` và `Query string` không phân biệt chữ hoa/thường để điền giá trị cho tham số Action và các thuộc tính của ViewModel.\n⚠️ Lưu ý thêm: `appsettings.json` là cấu hình nội bộ phía Server đọc qua `IConfiguration`, không phải nguồn dữ liệu HTTP Request của Model Binder (và nếu muốn đọc thân JSON `application/json` trong MVC Controller thường thì gắn thêm `[FromBody]`).",
    "bankId": "NET6-M039",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "Which statements about strongly typed Razor views are correct? Select all that apply.",
    "options": [
      "A typed model supports IntelliSense and compilation checks for property names.",
      "A view can declare three separate @model directives.",
      "@model declares the view's model type.",
      "@Model accesses the supplied model instance."
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Nhắc lại điểm cốt lõi anh Đặng Hoài Phương nhấn mạnh ở cuối buổi giảng MVC:\n- **`@model` (`m` thường)**: chỉ thị khai báo **kiểu** ở đầu trang (giúp chấm một cái là IntelliSense xổ ra ngay `Id`, `Name`, `Age` không sợ gõ sai!).\n- **`@Model` (`M` hoa)**: đối tượng **dữ liệu thật** nhận từ `return View(student);` của Controller.\n✅ Giải thích các đáp án đúng: Các phát biểu về `@model` (`m` thường khai báo kiểu), `@Model` (`M` hoa đọc dữ liệu) và lợi ích bật IntelliSense/kiểm lỗi lúc Build đều chuẩn xác 100%.\n⚠️ Bẫy loại trừ: Mỗi tệp Razor View chỉ được phép có **tối đa 1 chỉ thị `@model` duy nhất** — nếu cần truyền nhiều bảng dữ liệu lên cùng 1 màn hình, ta gom chúng vào 1 lớp **`ViewModel`** chung!",
    "bankId": "NET6-M040",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "Why use a dedicated input/display ViewModel with EF entities? Select all that apply.",
    "options": [
      "Razor cannot render any POCO entity as a model.",
      "It limits bindable fields and helps prevent overposting when values are mapped explicitly.",
      "It supports UI-specific fields and validation without changing the entity schema.",
      "It can combine data from multiple entities and dropdown lists."
    ],
    "correctAnswers": [
      1,
      2,
      3
    ],
    "explanation": "Đáp án đúng: B, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức thiết kế kiến trúc chuẩn mực cho cả thi lý thuyết lẫn bảo vệ đồ án .NET:\n1. **Bảo mật**: Chặn đứng Over-Posting (chỉ bind đúng những trường có trong ViewModel).\n2. **Tách biệt UI Validation khỏi DB Schema**: `ConfirmPassword` hay `IFormFile` thuộc về Form UI, không phải cột lưu dưới SQL Server.\n3. **Tổng hợp dữ liệu màn hình**: Gộp dữ liệu từ 3–4 bảng vào 1 ViewModel gọn đẹp cho `@model`.\n✅ Giải thích các đáp án đúng: Ba lý do bảo mật chống Over-Posting, tách biệt UI Validation khỏi DB Schema và gộp dữ liệu nhiều bảng giải thích trọn vẹn vì sao kiến trúc MVC thực tế luôn tách tầng `ViewModel` khỏi `EF Entity`.\n⚠️ Loại trừ: Về mặt kỹ thuật C#, Razor vẫn cho phép truyền thẳng `return View(entity)` bình thường (như bài demo làm quen buổi đầu), nhưng trong sản phẩm hoàn chỉnh thì tách `ViewModel` là chuẩn thực hành tốt nhất (Best Practice).",
    "bankId": "NET6-M041",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 1
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "With the default Home/Index conventional route and matching actions, which URLs select HomeController.Index? Select all that apply.",
    "options": [
      "/",
      "/Home",
      "/Home/Index and /Home/Index/5",
      "/Student/Index"
    ],
    "correctAnswers": [
      0,
      1,
      2
    ],
    "explanation": "Đáp án đúng: A, B, C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Giải thích đúng thắc mắc ở trang 2 bản ghi buổi học MVC): Nhờ cặp giá trị mặc định `controller=Home`, `action=Index` và dấu chấm hỏi tùy chọn `id?`, bộ định tuyến khớp linh hoạt từ phải sang trái khi các phân đoạn cuối được lược bỏ!\n✅ Giải thích các đáp án đúng: Cả `\"/\"`, `\"/Home\"`, `\"/Home/Index\"` và `\"/Home/Index/5\"` đều điều hướng chính xác vào **`HomeController.Index`**.\n⚠️ Loại trừ: `\"/Student/Index\"` đã chỉ định tường minh phân đoạn đầu `{controller} = \"Student\"` nên sẽ gọi sang `StudentController`.",
    "bankId": "NET6-M042",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "Which statements about Razor layout files are correct? Select all that apply.",
    "options": [
      "_ViewStart commonly assigns a default layout for full views.",
      "_ViewImports supplies common directives and Tag Helpers.",
      "A view can never override or disable a layout assigned by _ViewStart.",
      "_Layout defines shared markup and renders child content."
    ],
    "correctAnswers": [
      0,
      1,
      3
    ],
    "explanation": "Đáp án đúng: A, B, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Tổng hợp trọn bộ 3 tệp hạ tầng của Razor View Engine:\n- **`_Layout.cshtml`**: bộ khung trang chủ đạo chứa `@RenderBody()` và `@await RenderSectionAsync(\"Scripts\", required: false)`.\n- **`_ViewStart.cshtml`**: thiết lập `Layout = \"_Layout\";` chung cho mọi View.\n- **`_ViewImports.cshtml`**: import namespaces & kích hoạt Tag Helpers toàn cục.\n✅ Giải thích các đáp án đúng: Các mô tả về `_Layout.cshtml`, `_ViewStart.cshtml` và `_ViewImports.cshtml` đều đúng 100%.\n⚠️ Bẫy loại trừ: Vì `_ViewStart.cshtml` chạy **TRƯỚC** mã bên trong từng View con, nên bất kỳ View con nào (như trang in hóa đơn PDF hoặc trang Login riêng) chỉ cần viết `@{ Layout = null; }` (hoặc `Layout = \"_AdminLayout\";`) ở đầu tệp là **ghi đè thành công 100%**!",
    "bankId": "NET6-M043",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  },
  {
    "chapter": "NET6",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "Which service-lifetime statements are correct? Select all that apply.",
    "options": [
      "Singleton shares an instance across the root service provider's lifetime.",
      "Singleton is mandatory for EF Core DbContext.",
      "Transient creates an instance per resolution.",
      "Scoped shares an instance within a request scope."
    ],
    "correctAnswers": [
      0,
      2,
      3
    ],
    "explanation": "Đáp án đúng: A, C, D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Câu hỏi chắc chắn phải nắm vững khi thi ASP.NET Core MVC):\n- **`AddTransient`**: mới mỗi lần xin (`per injection`).\n- **`AddScoped`**: 1 bản mỗi HTTP Request (`per HTTP request`).\n- **`AddSingleton`**: 1 bản cho toàn ứng dụng (`per application lifetime`).\n✅ Giải thích các đáp án đúng: Các định nghĩa về `AddTransient`, `AddScoped` và `AddSingleton` đều chính xác tuyệt đối.\n⚠️ Bẫy kinh điển cần loại trừ: `AppDbContext` của EF Core mặc định và chuẩn mực phải là **`Scoped`** (`AddDbContext` đăng ký `Scoped`), tuyệt đối KHÔNG dùng `AddSingleton`!",
    "bankId": "NET6-M044",
    "source": {
      "kind": "supplemental"
    },
    "correctAnswerIndex": 0
  }
];
