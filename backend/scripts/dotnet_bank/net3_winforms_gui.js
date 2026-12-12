// Chuyên đề NET3: Windows Forms, Điều khiển GUI, Xử lý Sự kiện & Kiến trúc 3 Lớp (46 câu: 10 Hard, 17 Medium, 19 Easy)
module.exports = [
  // ==================== HARD (10 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Bạn cần phát triển một ứng dụng nhập liệu chạy trên Windows cho nhân viên kho: ứng dụng phải hiển thị giao diện biểu mẫu có hình ảnh sản phẩm, đồng thời mở song song một cửa sổ dòng lệnh Console để ghi log trực tiếp luồng dữ liệu giao tiếp với máy quét mã vạch (trích đề thi giữa kỳ .NET DUT). Cách cấu hình dự án nào trong Visual Studio đáp ứng chính xác và gọn nhất yêu cầu này?',
    options: [
      'Tạo dự án **Windows Forms Application**, sau đó trong mục Project Properties chuyển cấu hình **Output type** sang **Console Application**.',
      'Tạo dự án **ASP.NET Web Application** chạy trên IIS rồi gọi hàm `Console.WriteLine` để bật cửa sổ đen trên máy khách.',
      'Tạo dự án **Class Library (`.dll`)** thuần túy mà không có tệp thực thi `.exe` để Windows tự động sinh cả Form lẫn Console.',
      'Viết hai phần mềm rời rạc không liên kết và bắt buộc nhân viên kho phải sao chép thủ công từng dòng văn bản qua Clipboard.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong dự án .NET trên Windows, thuộc tính **Output type** của project quyết định subsystem khởi chạy tệp `.exe` (`Windows Application` ẩn cửa sổ Console, còn `Console Application` gắn sẵn một cửa sổ Console chuẩn `stdout`/`stderr` cho tiến trình).',
      '✅ Giải thích đáp án đúng: Khi tạo dự án **Windows Forms Application** (có sẵn toàn bộ trình thiết kế Form, `PictureBox` hiển thị ảnh sản phẩm và vòng lặp `Application.Run`) rồi chỉnh **Output type = `Console Application`**, Windows sẽ tự động mở cửa sổ Console đi kèm ngay khi khởi chạy và hiển thị Form giao diện bình thường — mọi lệnh `Console.WriteLine(...)` đều hiện trực tiếp theo thời gian thực!',
      '⚠️ Bẫy thường gặp: Nếu giữ nguyên `Output type = Windows Application`, các lệnh `Console.WriteLine` không hiển thị cửa sổ Console ngoài màn hình người dùng.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Khi một người dùng mở một biểu mẫu Windows Forms mới (`MainForm`), điền dữ liệu, chuyển qua cửa sổ khác rồi quay lại và cuối cùng nhấn nút `X` để đóng Form, chuỗi thứ tự kích hoạt các sự kiện vòng đời (Form Lifecycle Events) nào dưới đây là CHÍNH XÁC?',
    options: [
      '`Constructor` → `Load` → `Activated` → `Shown` → (`Deactivate` / `Activated` lặp lại khi chuyển cửa sổ) → `FormClosing` → `FormClosed`.',
      '`Shown` → `Load` → `FormClosed` → `FormClosing` → `Constructor` (sự kiện `Load` luôn xảy ra nhiều lần mỗi khi người dùng di chuyển chuột).',
      '`Load` chạy sau `Shown`, và sự kiện `FormClosed` cho phép đặt `e.Cancel = true` để giữ cửa sổ không bị đóng khi người dùng chưa lưu bài.',
      '`Activated` chỉ xảy ra đúng 1 lần duy nhất trong suốt vòng đời ứng dụng, trong khi `Load` tự động chạy lại mỗi khi người dùng nhấn phím `Alt + Tab`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Tổng hợp 3 câu hỏi vòng đời Form trong đề thi .NET DUT `CK#37`, `CK#48`):',
      '1. **`Load`**: chạy **1 lần duy nhất TRƯỚC KHI** Form hiển thị ra màn hình lần đầu tiên — dùng để khởi tạo biến, nạp danh mục ComboBox/DataGridView.',
      '2. **`Activated` / `Deactivate`**: có thể xảy ra **NHIỀU LẦN** trong suốt thời gian chạy mỗi khi cửa sổ nhận lại tiêu điểm (focus) hoặc mất focus sang cửa sổ khác.',
      '3. **`Shown`**: chạy **1 lần duy nhất NGAY SAU KHI** Form đã vẽ hiển thị lần đầu trên màn hình.',
      '4. **`FormClosing`**: xảy ra **trước khi** Form đóng — tham số `FormClosingEventArgs e` có thuộc tính **`e.Cancel = true;`** giúp chặn đóng Form (ví dụ hộp thoại *"Bạn có muốn lưu thay đổi trước khi thoát?"*).',
      '5. **`FormClosed`**: xảy ra **sau khi** Form đã thực sự đóng (không thể hủy đóng được nữa).',
      '✅ Giải thích đáp án đúng: Nắm trọn sơ đồ vòng đời này giúp bạn giải quyết chính xác mọi câu hỏi về sự kiện Form trong đề thi!',
      '⚠️ Bẫy thường gặp: Đảo ngược `Load` với `Shown`, hoặc đặt `e.Cancel = true` ở `FormClosed` thay vì `FormClosing`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: 'Trong ứng dụng Windows Forms sử dụng luồng nền (`Task.Run` hoặc `Thread`) để tải dữ liệu nặng, khi luồng nền cố gán trực tiếp `lblStatus.Text = "Hoàn tất!";` thì ứng dụng ném ngoại lệ `InvalidOperationException: Cross-thread operation not valid`. Nguyên nhân và cách khắc phục chuẩn trong WinForms là gì?',
    options: [
      'Các điều khiển UI không an toàn đa luồng; cần kiểm tra `lblStatus.InvokeRequired` và ủy quyền về luồng UI qua `lblStatus.Invoke(...)` hoặc `async`/`await`.',
      'Điều khiển `Label` là điều khiển chỉ đọc ở thời điểm biên dịch nên không bao giờ cho phép thay đổi thuộc tính `.Text` bằng mã C# tại thời điểm chạy.',
      'Cần xóa bỏ câu lệnh `Application.Run()` trong `Program.cs` để tắt bộ kiểm tra đa luồng của hệ điều hành Windows.',
      'Phải khai báo biến `lblStatus` là `static const` để mọi luồng nền đều ghi đè trực tiếp vào vùng nhớ card màn hình cùng lúc.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Thread Affinity của Windows GUI): Mọi control WinForms đều gắn chặt với handle cửa sổ Win32 (`HWND`) do **UI Thread** chính tạo ra và xử lý qua hàng đợi thông điệp (Message Pump). Nếu một Worker Thread tự ý sửa thuộc tính UI sẽ gây tranh chấp vẽ màn hình (race condition / deadlock).',
      '✅ Giải thích đáp án đúng: Có hai cách xử lý chuẩn mực:',
      '1. Kiểm tra `control.InvokeRequired`: nếu `true`, gọi **`control.Invoke(new Action(() => lblStatus.Text = "Hoàn tất!"))`** (đồng bộ) hoặc `BeginInvoke` (bất đồng bộ) để gửi thông điệp nhờ luồng UI thực thi.',
      '2. Hiện đại hơn: dùng **`async` / `await`** ngay trên hàm sự kiện UI (`private async void btnLoad_Click(...)`) — sau dòng `await Task.Run(...)`, `SynchronizationContext` của WinForms tự động đưa đoạn mã phía sau quay trở về đúng luồng UI một cách an toàn!',
      '⚠️ Cảnh báo thực hành: Tuyệt đối không dùng mẹo xấu `Control.CheckForIllegalCrossThreadCalls = false;` vì chỉ tắt cảnh báo chứ vẫn gây treo/sập ứng dụng ngẫu nhiên!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Bạn đang phát triển một phần mềm Desktop Windows Forms sẽ triển khai cài đặt cho nhiều khách hàng doanh nghiệp khác nhau. Mỗi khách hàng muốn tự cấu hình linh hoạt địa chỉ máy chủ cơ sở dữ liệu sau khi cài đặt mà KHÔNG cần sửa mã nguồn hay biên dịch lại (câu `CK#36` đề thi cuối kỳ DUT). Bạn nên lưu thông tin cấu hình này ở đâu để viết ít mã nhất?',
    options: [
      'Lưu trong tệp cấu hình ứng dụng chuẩn **`App.config`** (khi biên dịch tự động xuất ra `<TenUngDung>.exe.config` đi kèm tệp `.exe` và đọc bằng `ConfigurationManager`).',
      'Lưu trong tệp **`Web.config`** (tệp cấu hình chỉ dành riêng cho ứng dụng Web ASP.NET chạy trên máy chủ IIS).',
      'Nhúng cứng trong tệp tài nguyên nhị phân **`Resource (.resx)`** đã đóng gói chết bên trong tệp `.exe` không thể sửa bằng trình soạn thảo ngoài.',
      'Gán cứng chuỗi kết nối vào một hằng số `private const string ConnStr` nằm sâu trong lớp Data Access Layer.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt tệp cấu hình trong hệ sinh thái .NET):',
      '- **Ứng dụng Desktop (WinForms, WPF, Console .NET Framework)**: dùng **`App.config`** (sau khi Build sẽ tự đổi tên thành `MyApp.exe.config` nằm cạnh `MyApp.exe`). Khách hàng chỉ cần mở file `.exe.config` đổi thẻ `<connectionStrings>` hoặc `<appSettings>` rồi mở lại app là nhận cấu hình mới ngay!',
      '- **Ứng dụng Web ASP.NET / MVC 5**: dùng **`Web.config`**; còn **ASP.NET Core / .NET 6+**: dùng **`appsettings.json`**.',
      '✅ Giải thích đáp án đúng: Với bài toán *"Windows-based application deployed by several customers... minimum coding"*, đáp án chính xác là **`App.config`**.',
      '⚠️ Bẫy thường gặp: Rất nhiều thí sinh quen làm web khoanh nhầm `Web.config`, hoặc chọn nhầm `Resource file` (vốn dùng để lưu ảnh/icon/chuỗi đa ngôn ngữ biên dịch cứng vào assembly).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Trong kiến trúc 3 lớp (3-Layer Architecture: `GUI / Presentation` – `BLL / Business Logic` – `DAL / Data Access` kèm `DTO`) thường áp dụng cho đồ án Windows Forms & ADO.NET tại Khoa CNTT ĐHBK ĐN, nguyên tắc phụ thuộc và phân tách trách nhiệm nào sau đây là ĐÚNG chuẩn?',
    options: [
      '`GUI` xử lý hiển thị và gọi `BLL`; `BLL` kiểm tra nghiệp vụ và gọi `DAL`; riêng `DAL` mở kết nối thực thi SQL và truyền dữ liệu qua các đối tượng `DTO`.',
      'Lớp `GUI` viết trực tiếp toàn bộ câu lệnh `SqlConnection` và `SELECT / DELETE` ngay bên trong hàm `btnDelete_Click`, còn `DAL` chỉ dùng để đổi màu nền cho các nút bấm.',
      'Lớp `DAL` được phép tham chiếu ngược lên lớp `GUI` và gọi trực tiếp `MessageBox.Show()` cũng như đọc thẳng `txtUsername.Text` trên biểu mẫu.',
      'Kiến trúc 3 lớp bắt buộc chương trình phải triển khai trên đúng 3 máy chủ vật lý đặt ở 3 tòa nhà khác nhau thì mới biên dịch được.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt rạch ròi 3-Layer vs 3-Tier và trách nhiệm từng lớp):',
      '- **Presentation Layer (GUI / UI)**: hiển thị Form/View, nhận thao tác người dùng; tuyệt đối không chứa câu lệnh SQL.',
      '- **Business Logic Layer (BLL)**: trái tim xử lý quy tắc nghiệp vụ (tính học phí, kiểm tra điều kiện tín chỉ, phân quyền), gọi `DAL`.',
      '- **Data Access Layer (DAL)**: chuyên trách giao tiếp CSDL (ADO.NET / Entity Framework), thực thi CRUD.',
      '- **DTO (Data Transfer Object) / Entities**: các lớp POCO nhẹ dùng làm gói dữ liệu trung chuyển xuyên qua 3 lớp.',
      '✅ Giải thích đáp án đúng: Luồng phụ thuộc một chiều chuẩn là `GUI → BLL → DAL` (cả 3 cùng biết `DTO`). Lớp `DAL` tuyệt đối không được biết hay gọi `MessageBox.Show` của `GUI` để sau này có thể thay `GUI` từ WinForms sang Web ASP.NET MVC mà giữ nguyên 100% `BLL` và `DAL`!',
      '⚠️ Phân biệt thêm: **3-Layer** là phân tầng **logic phần mềm** (có thể chạy chung trong 1 tiến trình), còn **3-Tier** là phân tầng **triển khai vật lý** (Client – Application Server – Database Server).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Trong lập trình giao diện đa tài liệu MDI (Multiple Document Interface) trên Windows Forms — nơi một cửa sổ chính chứa nhiều cửa sổ con bên trong vùng làm việc của nó — hai thiết lập thuộc tính nào bằng mã C# là BẮT BUỘC để mở `childForm` nằm gọn bên trong `mainForm`?',
    options: [
      'Đặt `mainForm.IsMdiContainer = true;` trên Form cha, sau đó gán `childForm.MdiParent = mainForm;` trước khi gọi `childForm.Show();`.',
      'Đặt `mainForm.TopMost = false;` trên Form cha, sau đó gọi `childForm.ShowDialog();` mà không thiết lập quan hệ cha con.',
      'Đặt `childForm.IsMdiContainer = true;` trên Form con, sau đó truyền `mainForm` vào thuộc tính `childForm.CancelButton`.',
      'Gọi `Application.Exit()` ngay trước khi gọi `childForm.Show()` để hợp nhất hai cửa sổ thành một luồng duy nhất.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Kiến trúc **MDI (Multiple Document Interface)** trong WinForms yêu cầu xác lập rõ hai phía:',
      '1. Trên Form cha (khung chứa ngoài): bật thuộc tính **`IsMdiContainer = true`** (vùng nền Form cha sẽ chuyển sang `MdiClient` màu xám thẫm).',
      '2. Trên mỗi Form con: gán thuộc tính **`childForm.MdiParent = this;`** (trỏ về Form cha) rồi gọi **`childForm.Show()`**.',
      '✅ Giải thích đáp án đúng: Đúng cặp thuộc tính `IsMdiContainer = true` và `MdiParent = mainForm` cùng `Show()`.',
      '⚠️ Bẫy cực hay ra thi: Một MDI Child Form **KHÔNG THỂ hiển thị dạng Modal bằng `childForm.ShowDialog()`** — nếu gọi `ShowDialog()` trên Form đã gán `MdiParent`, WinForms sẽ ném `InvalidOperationException` ngay lập tức (phải dùng `Show()`)!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Khi người dùng gõ một ký tự chữ cái (ví dụ phím `A`) vào một ô `TextBox` đang có tiêu điểm trên Windows Forms, ba sự kiện bàn phím chuẩn sẽ lần lượt được kích hoạt theo đúng thứ tự nào, và muốn chặn không cho ký tự số xuất hiện trong `TextBox` tại sự kiện `KeyPress` thì thiết lập thuộc tính nào?',
    options: [
      'Thứ tự là `KeyDown` → `KeyPress` → `KeyUp`; để chặn ký tự không hợp lệ trong `KeyPress`, ta kiểm tra `e.KeyChar` và gán `e.Handled = true;`.',
      'Thứ tự là `KeyUp` → `KeyPress` → `KeyDown`; để chặn ký tự trong `KeyPress`, ta gọi lệnh `Application.Restart();`.',
      'Thứ tự là `KeyPress` → `KeyUp` → `KeyDown`; sự kiện `KeyPress` cũng được kích hoạt cho các phím điều khiển thuần như `F1`, `Shift`, `Ctrl` hay phím mũi tên.',
      'Chỉ có duy nhất một sự kiện `KeyClick` tồn tại trong Windows Forms và phải xóa dữ liệu bằng cách đặt `TextBox = null`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Chuỗi sự kiện bàn phím trong WinForms):',
      '1. **`KeyDown` (`KeyEventArgs`)**: kích hoạt ngay khi nhấn phím vật lý xuống — nhận diện mã phím vật lý **`e.KeyCode`** (bắt được MỌI phím kể cả `F1..F12`, `Shift`, `Ctrl`, `Alt`, mũi tên) và có `e.SuppressKeyPress = true`.',
      '2. **`KeyPress` (`KeyPressEventArgs`)**: chỉ kích hoạt đối với các phím **sinh ra ký tự văn bản (`char`)** — cung cấp **`e.KeyChar`** (phân biệt rõ `\'a\'` và `\'A\'`); gán **`e.Handled = true;`** sẽ đánh dấu đã xử lý xong để `TextBox` bỏ qua không chèn ký tự đó vào ô nhập!',
      '3. **`KeyUp` (`KeyEventArgs`)**: kích hoạt cuối cùng khi người dùng nhả ngón tay khỏi phím.',
      '✅ Giải thích đáp án đúng: Thứ tự chuẩn `KeyDown → KeyPress → KeyUp` và chặn nhập ở `KeyPress` bằng `e.Handled = true;` (ví dụ `if (!char.IsDigit(e.KeyChar) && !char.IsControl(e.KeyChar)) e.Handled = true;` để chỉ cho nhập số).',
      '⚠️ Bẫy thường gặp: Phím `F5` hay phím mũi tên chỉ kích hoạt `KeyDown` và `KeyUp`, KHÔNG kích hoạt `KeyPress`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Sự khác biệt cốt lõi giữa việc mở một biểu mẫu phụ bằng phương thức `form.ShowDialog()` (Modal Form) so với `form.Show()` (Modeless Form) trong Windows Forms là gì?',
    options: [
      '`ShowDialog()` mở Modal khóa cửa sổ khác, đợi đóng mới chạy tiếp và trả về `DialogResult`; còn `Show()` mở Modeless không chặn cửa sổ cha và chạy tiếp dòng mã sau ngay.',
      '`Show()` khóa cứng toàn bộ hệ điều hành Windows không cho di chuyển chuột, còn `ShowDialog()` chỉ hiển thị biểu tượng thu nhỏ dưới khay hệ thống mà không mở giao diện.',
      'Sau khi người dùng đóng một Form mở bằng `Show()`, đối tượng Form vẫn còn nguyên vùng nhớ `Disposed = false`; trong khi `ShowDialog()` luôn tự động gọi `Dispose()` ngay khi đóng nên không cần bọc trong `using`.',
      '`ShowDialog()` không bao giờ trả về giá trị nào (`void`), trong khi `Show()` luôn trả về mã `DialogResult.OK` hoặc `DialogResult.Cancel`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Modal vs Modeless Forms):',
      '- **`ShowDialog()` (Modal)**: chặn người dùng bấm về cửa sổ cha cho tới khi xử lý xong hộp thoại hiện tại; dòng code gọi `DialogResult res = dlg.ShowDialog();` đợi tại chỗ và nhận kết quả `DialogResult.OK` / `Cancel`.',
      '- **`Show()` (Modeless)**: hiển thị cửa sổ độc lập không chặn cửa sổ cha, trả về `void` và thực thi dòng lệnh kế tiếp ngay lập tức.',
      '✅ Giải thích đáp án đúng: Nêu chính xác cơ chế chặn tương tác, luồng thực thi mã và giá trị trả về `DialogResult` của `ShowDialog()`.',
      '⚠️ Chi tiết quản lý bộ nhớ rất đáng chú ý: Ngược với suy nghĩ thông thường, Form mở bằng `Show()` sẽ tự động được gọi `Dispose()` khi người dùng nhấn nút `X` đóng lại; còn Form mở bằng **`ShowDialog()` KHÔNG tự động `Dispose()` khi đóng** (để code bên ngoài còn đọc được các thuộc tính dữ liệu người dùng vừa nhập trên dialog đó!), vì vậy chuẩn thực hành tốt nhất là bọc `using (var dlg = new LoginForm()) { if (dlg.ShowDialog() == DialogResult.OK) ... }`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Theo mô hình lập trình hướng sự kiện tương tác GUI trong bài giảng và đề thi cuối kỳ .NET DUT (`CK#20`), trình tự luồng xử lý một thao tác tương tác sự kiện giao diện diễn ra theo đúng các bước nào?',
    options: [
      '`User` (Người dùng) → `Event object` (Đối tượng sự kiện) → `Event handling` (Hàm xử lý sự kiện) → `Update GUI` (Cập nhật giao diện).',
      '`Delegate` → `User` → `Event handling` → `Update GUI` (Ủy quyền tự chạy trước khi người dùng chạm vào chuột hay bàn phím).',
      '`Update GUI` → `Event handling` → `Event object` → `User` (Giao diện tự cập nhật xong rồi mới tạo sự kiện báo ngược cho người dùng).',
      '`Event object` → `Delegate` → `Event handling` → `User` → `Update GUI` (Người dùng chỉ xuất hiện sau khi hàm xử lý sự kiện đã chạy xong).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Chu trình Event-Driven GUI Programming trên slide bài giảng .NET DUT):',
      '1. **User**: Người dùng thực hiện hành động vật lý (nhấp chuột, gõ phím, chọn mục).',
      '2. **Event object**: Hệ điều hành & Control nhận thông điệp, đóng gói thành đối tượng sự kiện (`EventArgs`, `MouseEventArgs`...) và phát sự kiện thông qua Delegate đã đăng ký.',
      '3. **Event handling**: Phương thức xử lý sự kiện (`EventHandler`, ví dụ `btnSave_Click`) thực thi logic nghiệp vụ.',
      '4. **Update GUI**: Trạng thái kết quả mới được phản hồi cập nhật lại lên các điều khiển trên màn hình giao diện.',
      '✅ Giải thích đáp án đúng: Trình tự 4 bước chuẩn xác tuyệt đối là **`User – Event object – Event handling – Update GUI`**.',
      '⚠️ Bẫy thường gặp: Nhầm thứ tự giữa `Event object` và `Event handling` (phải hình thành đối tượng thông tin sự kiện `EventArgs` trước rồi mới truyền vào hàm `Event handling`).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Khi thực hiện ràng buộc dữ liệu phức hợp (Complex Data Binding) cho điều khiển `ComboBox` trên Windows Forms từ một `DataTable` gồm hai cột `FacultyId` (khóa chính ẩn để lưu xuống DB) và `FacultyName` (tên khoa hiển thị cho sinh viên chọn), bộ ba thuộc tính nào của `ComboBox` phải được cấu hình đúng?',
    options: [
      'Gán `cboFaculty.DataSource = dtFaculty;`, thiết lập `cboFaculty.DisplayMember = "FacultyName";` và `cboFaculty.ValueMember = "FacultyId";` (đọc mã khoa đang chọn qua `cboFaculty.SelectedValue`).',
      'Gán `cboFaculty.Text = dtFaculty;`, thiết lập `cboFaculty.Name = "FacultyName";` và `cboFaculty.Tag = "FacultyId";` (đọc mã khoa đang chọn qua `cboFaculty.Width`).',
      'Gán `cboFaculty.Items = dtFaculty;`, thiết lập `cboFaculty.Checked = true;` và `cboFaculty.Multiline = false;` (đọc mã khoa qua `cboFaculty.PasswordChar`).',
      'Chỉ cần gọi `cboFaculty.ShowDialog()` truyền `dtFaculty` vào mà không cần phân biệt cột hiển thị và cột giá trị khóa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Data Binding cho `ComboBox` và `ListBox` trong đồ án & bài thi thực hành WinForms):',
      '- **`DataSource`**: nhận tập nguồn dữ liệu (`DataTable`, `DataView`, hoặc `List<Faculty>`).',
      '- **`DisplayMember`**: tên cột/thuộc tính dùng để **hiển thị văn bản** trên giao diện (`"FacultyName"`).',
      '- **`ValueMember`**: tên cột/thuộc tính giữ **giá trị khóa ngầm bên dưới** (`"FacultyId"`), lấy ra cực nhanh qua **`cboFaculty.SelectedValue`**!',
      '✅ Giải thích đáp án đúng: Bộ ba `DataSource` + `DisplayMember` + `ValueMember` (đọc bằng `SelectedValue`) là mẫu chuẩn mực nhất trong WinForms.',
      '⚠️ Mẹo thực chiến tránh bẫy sự kiện: Nếu bạn có gắn sự kiện `SelectedIndexChanged`, hãy gán `DisplayMember` và `ValueMember` **TRƯỚC KHI** gán `DataSource` — vì ngay khoảnh khắc gán `DataSource`, sự kiện `SelectedIndexChanged` sẽ bắn ngay lần đầu; nếu lúc đó `ValueMember` chưa gán thì `SelectedValue` sẽ trả về cả đối tượng `DataRowView` thay vì mã `int`!'
    ].join('\n')
  },

  // ==================== MEDIUM (17 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: 'Sự kiện nào của biểu mẫu Windows Form được sử dụng để khởi tạo các biến, nạp dữ liệu ban đầu và thực hiện các tác vụ chuẩn bị TRƯỚC KHI biểu mẫu được hiển thị lần đầu tiên cho người dùng (câu `CK#37` đề thi cuối kỳ & giữa kỳ DUT)?',
    options: [
      'Sự kiện `Load` (tương ứng phương thức `Form_Load`).',
      'Sự kiện `Shown` (chỉ kích hoạt sau khi biểu mẫu đã xuất hiện trên màn hình).',
      'Sự kiện `FormClosed` (chỉ kích hoạt sau khi người dùng đã đóng biểu mẫu).',
      'Sự kiện `FormOpen` (tên sự kiện không tồn tại trong lớp `System.Windows.Forms.Form`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Sự kiện **`Form.Load`** xảy ra sau khi handle cửa sổ được cấp phát nhưng **trước khi Form được vẽ hiển thị lần đầu tiên** ra màn hình người dùng.',
      '✅ Giải thích đáp án đúng: Khởi tạo biến và nạp dữ liệu trước khi Form hiển thị luôn đặt trong sự kiện **`Load`**.',
      '⚠️ Phân biệt sắc nét với `Shown`: Nếu bạn cần đặt con trỏ nhập liệu `txtSearch.Focus()` hoặc bật một popup chào mừng đè lên sau khi Form chính đã hiện rõ trên màn hình, khi đó mới dùng `Shown`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: 'Trên một biểu mẫu đăng nhập Windows Forms, hai thuộc tính nào của `Form` cho phép gán nút "Đăng nhập" tự động được kích hoạt khi nhấn phím `Enter` và nút "Thoát" tự động được kích hoạt khi nhấn phím `Esc` (câu `CK#33` đề thi cuối kỳ & giữa kỳ DUT)?',
    options: [
      'Gán nút "Đăng nhập" cho thuộc tính `AcceptButton` (phím `Enter`) và gán nút "Thoát" cho thuộc tính `CancelButton` (phím `Esc`).',
      'Gán nút "Đăng nhập" cho thuộc tính `EnterButton` và gán nút "Thoát" cho thuộc tính `EscButton` của biểu mẫu.',
      'Gán nút "Đăng nhập" cho thuộc tính `CancelButton` và gán nút "Thoát" cho thuộc tính `AcceptButton` của biểu mẫu.',
      'Gán cả hai nút vào thuộc tính `AbortButton` của biểu mẫu để Windows tự động phân biệt theo nhãn văn bản trên nút.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Lớp `System.Windows.Forms.Form` cung cấp sẵn hai thuộc tính kiểu `IButtonControl` cực kỳ tiện lợi cho trải nghiệm bàn phím:',
      '- **`AcceptButton`**: nút mặc định được nhấn khi người dùng ấn phím **`Enter`** ở bất kỳ ô nhập nào trên Form.',
      '- **`CancelButton`**: nút hủy được nhấn khi người dùng ấn phím **`Esc` (Escape)**.',
      '✅ Giải thích đáp án đúng: `Enter` ↔ **`AcceptButton`** và `Esc` ↔ **`CancelButton`**.',
      '⚠️ Bẫy thường gặp: Đề thi rất hay bịa ra các tên nghe có vẻ hợp lý nhưng KHÔNG hề tồn tại như `EscButton`, `EnterButton` hay `AbortButton`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: 'Đối với điều khiển hộp kiểm `CheckBox` trong Windows Forms, thuộc tính `Checked` có thể nhận những giá trị nào, và nó khác gì với thuộc tính `CheckState` (câu `CK#4` đề thi cuối kỳ DUT)?',
    options: [
      '`Checked` kiểu `bool` nhận `true` hoặc `false` (`True / False`), còn `CheckState` mới nhận 3 trạng thái gồm cả `Indeterminate`.',
      'Thuộc tính `Checked` có kiểu chuỗi văn bản nên nhận 2 giá trị `"Checked"` và `"NotChecked"` khi người dùng bấm chọn.',
      'Thuộc tính `Checked` chỉ nhận duy nhất một giá trị là `Indeterminate` trong mọi trường hợp thiết kế biểu mẫu.',
      'Điều khiển `CheckBox` không có thuộc tính `Checked`, muốn kiểm tra chọn hay chưa phải đọc thuộc tính `SelectedIndex`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Đọc thật kỹ tên thuộc tính mà đề bài hỏi trên `CheckBox`:',
      '- **`checkBox.Checked`**: có kiểu **`bool`** → chỉ có thể mang 2 giá trị **`true`** hoặc **`false`** (`True / False`).',
      '- **`checkBox.CheckState`**: có kiểu **`CheckState` enum** → mang 3 trạng thái `CheckState.Checked`, `CheckState.Unchecked`, và `CheckState.Indeterminate` (ô vuông nửa chọn khi `ThreeState = true`, lưu ý khi ở `Indeterminate` thì thuộc tính `Checked` vẫn trả về `true`!).',
      '✅ Giải thích đáp án đúng: Với câu hỏi *"Which of the following are possible values for the `Checked` property of a `CheckBox` control?"*, đáp án chuẩn xác là **`True / False`**.',
      '⚠️ Bẫy thường gặp: Thí sinh không đọc kỹ chữ `Checked property` (tưởng hỏi `CheckState`) nên khoanh nhầm vào `Checked / Unchecked` hoặc `Indeterminate`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: 'Khi thiết kế biểu mẫu nhập liệu yêu cầu người dùng nhập Số điện thoại cố định định dạng `(090) 000-0000`, Ngày sinh `00/00/0000` hoặc Mã số an sinh xã hội (SSN) theo đúng khuôn mặt nạ ký tự định sẵn (câu `CK#28` đề thi cuối kỳ DUT), bạn nên sử dụng điều khiển nâng cao nào của Windows Forms?',
    options: [
      'Điều khiển `MaskedTextBox` (thiết lập khuôn định dạng qua thuộc tính `Mask`).',
      'Điều khiển `ListView` (dùng để hiển thị danh sách biểu tượng tệp tin).',
      'Điều khiển `ProgressBar` (thanh hiển thị phần trăm tiến trình tải).',
      'Điều khiển `OpenTextBox` (tên điều khiển không tồn tại trong WinForms).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`MaskedTextBox`** là điều khiển kế thừa mở rộng từ `TextBoxBase`, sử dụng thuộc tính **`Mask`** (ví dụ `"(999) 000-0000"`, trong đó `0` là chữ số bắt buộc, `9` là chữ số tùy chọn, `L` là chữ cái bắt buộc) để hướng dẫn trực quan và tự động chặn ký tự sai định dạng ngay lúc gõ.',
      '✅ Giải thích đáp án đúng: Nhập SĐT, SSN, mã bưu chính theo khuôn định dạng dùng **`MaskedTextBox`** (kèm sự kiện `MaskInputRejected` khi gõ sai).',
      '⚠️ Lưu ý: Thuộc tính `MaskCompleted` (kiểu `bool`) trên `MaskedTextBox` giúp kiểm tra ngay lập tức xem người dùng đã điền đủ toàn bộ các vị trí bắt buộc của mặt nạ hay chưa!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Điều khiển khung chứa (Container Control) phổ biến nào trong Windows Forms được dùng để gom nhóm chứa các điều khiển con khác, hỗ trợ thanh cuộn tự động (`AutoScroll = true`), nhưng KHÔNG có thanh tiêu đề văn bản (`Caption/Text`) hiển thị trên khung viền (câu `CK#43` đề thi cuối kỳ DUT)?',
    options: [
      'Điều khiển `Panel`.',
      'Điều khiển `GroupBox`.',
      'Điều khiển `TabControl`.',
      'Điều khiển `MenuStrip`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (So sánh kinh điển `Panel` vs `GroupBox` trong WinForms):',
      '- **`Panel`**: khung chứa phẳng không có tiêu đề (`Caption`) hiển thị, **hỗ trợ cuộn `AutoScroll = true`** khi các control bên trong vượt quá kích thước khung.',
      '- **`GroupBox`**: khung chứa **có đường viền bao quanh kèm nhãn tiêu đề `Text`** ở góc trên trái (ví dụ *"Giới tính"* chứa các `RadioButton`), nhưng **không hỗ trợ thanh cuộn `AutoScroll`**.',
      '✅ Giải thích đáp án đúng: Container gom nhóm đơn thuần không có chức năng/tiêu đề hiển thị sẵn chính là **`Panel`**.',
      '⚠️ Điểm chung hữu ích: Cả `Panel` và `GroupBox` đều tạo vùng phân nhóm độc lập cho các `RadioButton` đặt bên trong nó, và khi đặt `panel.Enabled = false` hoặc `Visible = false`, toàn bộ các control con bên trong đều tự động khóa/ẩn theo!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Điều khiển nào trong Windows Forms cung cấp hệ thống thanh thực đơn chính và các thực đơn con thả xuống (menus and sub-menus) gắn ở phía trên cửa sổ để người dùng điều hướng các chức năng của ứng dụng, và nó có thể chứa những phần tử chuẩn nào (câu `Order 260` & `CK#53` đề thi DUT)?',
    options: [
      'Điều khiển **`MenuStrip`**, có thể chứa `ToolStripMenuItem`, `ToolStripSeparator`, `ToolStripComboBox` và `ToolStripTextBox`.',
      'Điều khiển **`ContextMenuStrip`**, vì `ContextMenuStrip` là thanh thực đơn cố định luôn hiển thị trên đỉnh cửa sổ ứng dụng ngay khi mở máy.',
      'Điều khiển **`StatusStrip`**, vì `StatusStrip` là hệ thống thực đơn phân cấp đa tầng thay thế hoàn toàn cho mọi nút bấm trên Form.',
      'Điều khiển **`ToolTip`**, dùng để tạo thanh thực đơn File / Edit / View ở góc trên cùng bên trái của biểu mẫu.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt họ điều khiển `*Strip` trong WinForms .NET 2.0+):',
      '- **`MenuStrip`**: thanh thực đơn chính & menu con điều hướng ứng dụng (File, Edit, View, Quản lý...), chứa `ToolStripMenuItem`, `ToolStripSeparator`, `ToolStripComboBox`, `ToolStripTextBox`.',
      '- **`ContextMenuStrip`**: thực đơn ngữ cảnh bật lên tại vị trí con trỏ khi người dùng **nhấp chuột phải** vào một control (gán qua `control.ContextMenuStrip`).',
      '- **`ToolStrip`**: thanh công cụ chứa các nút biểu tượng thao tác nhanh (Save, Print, Undo).',
      '- **`StatusStrip`**: thanh trạng thái nằm dưới đáy cửa sổ hiển thị thông tin tóm tắt hoặc tiến độ.',
      '✅ Giải thích đáp án đúng: Hệ thống menus & sub-menus điều hướng chính của ứng dụng là **`MenuStrip`**.',
      '⚠️ Đính chính dữ liệu cũ: Trong bộ JSON cũ chưa kiểm duyệt (`Order 260`), câu hỏi này từng bị map nhầm sang `ContextMenuStrip`; đáp án chuẩn xác của Microsoft là **`MenuStrip`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Trong một cửa sổ chính (Main Window) của ứng dụng Windows Forms, cặp sự kiện nào sau đây có thể xảy ra LẶP ĐI LẶP LẠI NHIỀU LẦN trong suốt phiên làm việc của người dùng (câu `CK#48` đề thi cuối kỳ DUT)?',
    options: [
      'Sự kiện `Activated` (hoặc `Activate`) và `Deactivate` mỗi khi cửa sổ nhận tiêu điểm làm việc hoặc chuyển tiêu điểm sang cửa sổ khác.',
      'Sự kiện `Load` vì mỗi lần người dùng gõ một chữ cái vào `TextBox` thì sự kiện `Form.Load` đều tự động chạy lại từ đầu.',
      'Sự kiện `Shown` vì sự kiện `Shown` được kích hoạt liên tục 60 lần mỗi giây để vẽ lại thanh tiêu đề của Form.',
      'Sự kiện `FormClosed` vì một thể hiện Form sau khi đã đóng và hủy vẫn có thể tự phát sự kiện `FormClosed` nhiều lần nữa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong vòng đời của một thể hiện `Form`:',
      '- Các sự kiện **chỉ xảy ra đúng 1 lần**: `Load`, `Shown`, `FormClosed` (riêng `FormClosing` chỉ có thể lặp lại nếu lần trước ta chặn đóng bằng `e.Cancel = true`).',
      '- Các sự kiện **xảy ra nhiều lần bình thường**: **`Activated`** (khi người dùng click quay lại cửa sổ hoặc `Alt+Tab` vào Form) và **`Deactivate`** (khi người dùng click ra ngoài sang ứng dụng khác hoặc sang một Form khác).',
      '✅ Giải thích đáp án đúng: Cả `Activated` và `Deactivate` đều xảy ra nhiều lần trên Main Window (trong đề thi trắc nghiệm một lựa chọn, nếu cả hai xuất hiện riêng lẻ thì `Activated` / `Deactivate` là nhóm sự kiện lặp lại khi đổi focus cửa sổ).',
      '⚠️ Lưu ý: Khi chuyển focus giữa các control *bên trong cùng một Form* (ví dụ từ `txtName` sang `txtAge`), sự kiện kích hoạt là `Control.Enter` và `Control.Leave`, chứ `Form.Activated` không bắn lại.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Khi cần mở hộp thoại chọn tập tin có sẵn của hệ điều hành Windows để người dùng duyệt tìm và chọn một tệp `.xlsx` mở lên đọc trong Windows Forms, bạn khởi tạo lớp nào và tại sao KHÔNG THỂ khởi tạo trực tiếp `new FileDialog()` (trích đề thi giữa kỳ DUT)?',
    options: [
      'Khởi tạo lớp **`OpenFileDialog`**; không thể `new FileDialog()` vì `FileDialog` là lớp cơ sở trừu tượng (`abstract class`).',
      'Khởi tạo trực tiếp `new FileDialog()` vì `OpenFileDialog` đã bị xóa bỏ hoàn toàn khỏi thư viện `System.Windows.Forms`.',
      'Khởi tạo lớp `FolderBrowserDialog` vì hộp thoại chọn thư mục cho phép chọn từng tập tin `.xlsx` lẻ bên trong.',
      'Khởi tạo lớp `FontDialog` và truyền bộ lọc `Filter = "Excel Files|*.xlsx"` để duyệt cây ổ đĩa cứng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong `System.Windows.Forms`, **`FileDialog`** là một **`abstract class`** chứa các thuộc tính chung như `Filter` (ví dụ `"Excel Files (*.xlsx)|*.xlsx|All Files (*.*)|*.*"`), `InitialDirectory`, `Title`, `FileName`, `FileNames`.',
      '✅ Giải thích đáp án đúng: Để mở tập tin ta dùng lớp con cụ thể **`OpenFileDialog`** (hỗ trợ thêm `Multiselect = true`), còn để chọn nơi lưu tập tin mới ta dùng **`SaveFileDialog`**.',
      '⚠️ Bẫy rất hay gặp trong đề thi giữa kỳ DUT: Đề đưa cả `A. FileDialog` và `D. OpenFileDialog` vào 4 phương án — nhớ chọn **`OpenFileDialog`** vì `FileDialog` là `abstract` không thể khởi tạo trực tiếp!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Sự khác biệt về hành vi lựa chọn giữa hai điều khiển `CheckBox` và `RadioButton` khi đặt nhiều mục trong cùng một khung nhóm `GroupBox` trên Windows Forms là gì?',
    options: [
      '`CheckBox` cho phép chọn độc lập đồng thời nhiều mục, còn các `RadioButton` trong cùng khung chứa loại trừ nhau chỉ cho chọn tối đa 1 mục.',
      '`RadioButton` cho phép người dùng chọn cùng lúc tất cả các mục trong nhóm, còn `CheckBox` tự động bỏ chọn các ô khác ngay khi tích vào một ô mới.',
      'Cả `CheckBox` và `RadioButton` đều chỉ cho phép chọn tối đa duy nhất một mục trên toàn bộ biểu mẫu bất kể có chia vào nhiều `GroupBox` hay không.',
      '`CheckBox` chỉ dùng để hiển thị hình ảnh tĩnh không bấm được, còn `RadioButton` dùng để nhập đoạn văn bản nhiều dòng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`CheckBox` (Hộp kiểm vuông)**: đại diện cho các tùy chọn **độc lập (independent options)** bật/tắt riêng lẻ (ví dụ sở thích: `[x] Đọc sách`, `[x] Nghe nhạc`, `[ ] Du lịch`).',
      '- **`RadioButton` (Nút chọn tròn)**: đại diện cho các lựa chọn **loại trừ lẫn nhau (mutually exclusive options)** trong cùng một container (`Form`, `GroupBox` hoặc `Panel`) — chọn một nút sẽ tự động tắt các nút còn lại trong cùng container đó.',
      '✅ Giải thích đáp án đúng: Muốn có 2 câu hỏi trắc nghiệm độc lập dùng `RadioButton` trên cùng 1 Form (ví dụ nhóm "Giới tính" và nhóm "Ca học"), ta chỉ cần đặt mỗi nhóm vào một `GroupBox` hoặc `Panel` riêng!',
      '⚠️ Lưu ý: Cả `CheckBox` và `RadioButton` đều kích hoạt sự kiện `CheckedChanged` mỗi khi trạng thái `.Checked` thay đổi.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong điều khiển danh sách `ListBox` (hoặc `ComboBox`) trên Windows Forms, thuộc tính `SelectedIndex` trả về giá trị bao nhiêu khi hiện tại CHƯA có bất kỳ mục nào trong danh sách được người dùng chọn?',
    options: [
      'Trả về giá trị nguyên `-1` (khi có mục được chọn thì chỉ số bắt đầu đếm từ `0` cho mục đầu tiên).',
      'Trả về giá trị nguyên `0` (trùng với chỉ số của phần tử đầu tiên trong danh sách).',
      'Ném ngay ngoại lệ `NullReferenceException` nếu đọc thuộc tính `SelectedIndex` khi chưa chọn mục nào.',
      'Trả về giá trị logic `false` vì thuộc tính `SelectedIndex` được khai báo kiểu `bool`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bộ thuộc tính truy xuất lựa chọn trên `ListBox` / `ComboBox` cực hay hỏi trong đề thi DUT):',
      '- **`SelectedIndex`** (kiểu `int`): trả về vị trí chỉ số (0-based: `0, 1, 2...`) của mục đang được chọn; nếu **chưa chọn mục nào** thì trả về **`-1`**! (Bạn cũng có thể gán `listBox1.SelectedIndex = -1;` bằng code để xóa lựa chọn hiện tại).',
      '- **`SelectedItem`** (kiểu `object`): trả về chính đối tượng dữ liệu của mục đang chọn (`null` nếu chưa chọn).',
      '- **`Items.Count`**: tổng số mục hiện có trong danh sách.',
      '✅ Giải thích đáp án đúng: Chỉ số bắt đầu từ `0`, và trạng thái chưa chọn mục nào luôn là **`-1`**.',
      '⚠️ Bẫy thường gặp: Viết `listBox1.Items[listBox1.SelectedIndex]` mà quên kiểm tra `if (listBox1.SelectedIndex != -1)` sẽ gây lỗi `ArgumentOutOfRangeException` khi người dùng chưa click chọn dòng nào!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Khi người dùng di chuyển con trỏ chuột đi vào vùng ranh giới hiển thị của một điều khiển trên Windows Forms, bấm giữ nút chuột rồi nhả nút chuột ra, chuỗi sự kiện chuột nào được kích hoạt đúng theo hành động vật lý?',
    options: [
      '`MouseEnter` (đi vào vùng control) → `MouseHover` (dừng trỏ chuột) → `MouseDown` (nhấn nút chuột) → `MouseUp` (nhả nút chuột).',
      '`MouseUp` kích hoạt ngay khi bắt đầu nhấn nút chuột xuống, còn `MouseDown` chỉ kích hoạt sau khi người dùng đã nhả tay khỏi nút chuột.',
      '`MouseLeave` kích hoạt ngay khoảnh khắc con trỏ chuột vừa chạm vào chính giữa nút bấm trên biểu mẫu.',
      '`KeyPress` là sự kiện duy nhất dùng để xác định tọa độ `(e.X, e.Y)` và phân biệt nút chuột trái hay chuột phải khi nhấp chuột.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Các sự kiện chuột chuẩn trong WinForms):',
      '- **`MouseEnter`** / **`MouseLeave`**: con trỏ chuột đi vào / rời khỏi vùng biên của control.',
      '- **`MouseMove`** (`MouseEventArgs`): con trỏ di chuyển bên trong control (cung cấp tọa độ `e.X`, `e.Y`).',
      '- **`MouseHover`**: con trỏ đặt dừng yên trên vùng control trong khoảng hover-time của hệ thống.',
      '- **`MouseDown`** (`MouseEventArgs`): nhấn nút chuột xuống (kiểm tra `e.Button == MouseButtons.Left` hoặc `Right`).',
      '- **`MouseUp`** (`MouseEventArgs`): **nhả nút chuột ra** (câu hỏi đề thi giữa kỳ DUT: *"Which event occurs when the mouse pointer is over the control and a mouse button is released?"* → **`MouseUp`**!).',
      '✅ Giải thích đáp án đúng: Mô tả đúng trình tự tự nhiên và vai trò chính xác của từng sự kiện chuột.',
      '⚠️ Lưu ý câu chữ đề cũ (`CK#38`): Nếu câu hỏi tiếng Anh hỏi sự kiện tiêu điểm đầu vào tổng quát (*"input focus enters the control"* với các đáp án `KeyPress, Click, Leave, Enter`) thì đối xứng với `Leave` là **`Enter`**; còn nếu hỏi riêng con trỏ chuột đặt lên vùng control thì là `MouseEnter` / `MouseHover`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Điều khiển lưới dữ liệu `DataGridView` trong Windows Forms sử dụng thuộc tính nào để gắn kết và hiển thị trực tiếp một bảng dữ liệu (`DataTable`, `DataView`, hoặc `BindingList<Student>`), và khi gán nguyên một `DataSet` chứa nhiều bảng vào `DataSource` thì cần chỉ định thêm thuộc tính nào?',
    options: [
      'Gán dữ liệu vào thuộc tính **`DataSource`**, và khi truyền cả `DataSet` nhiều bảng thì chỉ định tên bảng qua **`DataMember`**.',
      'Gán nguồn dữ liệu vào thuộc tính `Text` của `DataGridView` và chỉ định tên bảng qua thuộc tính `PasswordChar`.',
      'Phải ép kiểu `DataTable` sang chuỗi văn bản rồi truyền vào thuộc tính `Filter` của `DataGridView`.',
      '`DataGridView` không hỗ trợ Data Binding tự động mà bắt buộc luôn phải dùng 2 vòng lặp `for` vẽ từng pixel bằng GDI+.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`DataGridView`** là điều khiển hiển thị dữ liệu dạng bảng mạnh nhất của WinForms:',
      '- Cách 1 (phổ biến nhất): gán trực tiếp 1 bảng hoặc danh sách `dgvStudents.DataSource = dtStudents;` (hoặc `context.Students.ToList()`). Mặc định `AutoGenerateColumns = true` sẽ tự sinh các cột tương ứng!',
      '- Cách 2: nếu gán cả `DataSet` nhiều bảng `dgvStudents.DataSource = myDataSet;`, ta thiết lập thêm **`dgvStudents.DataMember = "Students";`** để chỉ rõ bảng cần hiển thị.',
      '✅ Giải thích đáp án đúng: Bộ đôi **`DataSource`** và **`DataMember`** là kiến thức trọng tâm kết nối WinForms với ADO.NET / EF.',
      '⚠️ Mẹo thực hành: Khi muốn tự định nghĩa tiêu đề cột tiếng Việt ("Mã SV", "Họ và tên") trên Designer mà không bị sinh trùng thêm cột tiếng Anh từ DB, hãy đặt `dgv.AutoGenerateColumns = false;` và ánh xạ từng cột qua thuộc tính `DataPropertyName`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong Visual Studio khi thiết kế giao diện Windows Forms, thao tác nào sau đây là KHÔNG THỂ thực hiện được (trích câu hỏi bẫy trong đề ôn tập giữa kỳ .NET DUT)?',
    options: [
      'Kéo và thả (Drag and Drop) một điều khiển giao diện mới từ cửa sổ **Properties window** vào bề mặt thiết kế Form.',
      'Kéo và thả một điều khiển giao diện mới từ thanh công cụ **Toolbox** vào bề mặt thiết kế Form.',
      'Chỉnh sửa thuộc tính màu nền `BackColor`, phông chữ `Font` và văn bản `Text` của nút bấm trong cửa sổ **Properties window**.',
      'Chuyển cửa sổ **Properties window** sang tab biểu tượng tia sét (**Events**) để nhấp đúp sinh tự động hàm xử lý sự kiện cho điều khiển.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt 3 cửa sổ công cụ nền tảng trong Visual Studio IDE):',
      '- **`Toolbox` (`Ctrl + Alt + X`)**: kho chứa các điều khiển (`Button`, `TextBox`, `DataGridView`, `Timer`...) để **kéo-thả (drag & drop)** lên Windows Form Designer.',
      '- **`Properties Window` (`F4`)**: chỉnh sửa giá trị các thuộc tính (Properties) và gắn hàm sự kiện (Events - tab tia sét) của thành phần đang được chọn.',
      '- **`Solution Explorer` (`Ctrl + Alt + L`)**: quản lý cây thư mục Solution, Projects, References và các tệp mã nguồn `.cs`.',
      '✅ Giải thích đáp án đúng: Bạn chỉ có thể kéo control từ **`Toolbox`**, hoàn toàn **KHÔNG THỂ kéo control mới từ `Properties window`**!',
      '⚠️ Lưu ý: Đây là câu hỏi trắc nghiệm thực tế trong đề giữa kỳ .NET DUT (*"Which of the following CANNOT be done using the Properties window? -> Dragging a control onto a form"*).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Điều khiển `Timer` (`System.Windows.Forms.Timer`) trong hộp công cụ Windows Forms hoạt động theo cơ chế nào và đơn vị tính của thuộc tính `Interval` là gì?',
    options: [
      'Kích hoạt sự kiện `Tick` định kỳ trên UI Thread khi `Enabled = true`, với thuộc tính `Interval` tính theo **mili-giây (milliseconds)**.',
      'Kích hoạt sự kiện `Click` trên một máy chủ từ xa, với thuộc tính `Interval` luôn tính bằng đơn vị **phút (minutes)**.',
      'Tự động đóng băng toàn bộ giao diện giống lệnh `Thread.Sleep` làm người dùng không thể di chuyển cửa sổ trong suốt thời gian đếm.',
      'Chỉ hoạt động được nếu đặt `Enabled = false` và đơn vị của thuộc tính `Interval` tính bằng **giờ (hours)**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với `System.Timers.Timer` hay `System.Threading.Timer` (chạy trên luồng nền ThreadPool), **`System.Windows.Forms.Timer`** được tối ưu riêng cho ứng dụng WinForms đơn luồng UI: nó gửi thông điệp `WM_TIMER` vào hàng đợi thông điệp cửa sổ nên sự kiện **`Tick` chạy trực tiếp trên UI Thread**, cho phép bạn cập nhật `lblClock.Text = DateTime.Now.ToString("HH:mm:ss");` hoàn toàn an toàn không bao giờ bị lỗi Cross-thread!',
      '✅ Giải thích đáp án đúng: Sự kiện là **`Tick`**, bật chạy bằng `Enabled = true` (hoặc `timer1.Start()`), và `Interval` tính bằng **mili-giây (`1000 ms = 1 s`, mặc định `100 ms`)**.',
      '⚠️ Bẫy thường gặp: Muốn tạm dừng UI mà không đóng băng cửa sổ trong WinForms, hãy dùng `Timer` hoặc `await Task.Delay(1000);` chứ tuyệt đối tránh gọi `Thread.Sleep(...)` trên UI Thread!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Trong điều khiển `ComboBox` trên Windows Forms, nếu bạn muốn bắt buộc người dùng CHỈ ĐƯỢC CHỌN một trong các mục có sẵn trong danh sách thả xuống mà KHÔNG ĐƯỢC PHÉP gõ văn bản tùy ý vào ô đầu vào, bạn cần thiết lập thuộc tính `DropDownStyle` thành giá trị nào?',
    options: [
      'Thiết lập `cboRole.DropDownStyle = ComboBoxStyle.DropDownList;`.',
      'Thiết lập `cboRole.DropDownStyle = ComboBoxStyle.DropDown;` (giá trị mặc định vẫn cho phép gõ chữ tự do vào ô TextBox).',
      'Thiết lập `cboRole.DropDownStyle = ComboBoxStyle.Simple;` (luôn mở bung danh sách cố định và vẫn cho phép gõ chữ).',
      'Thiết lập `cboRole.ReadOnly = true;` (thuộc tính `ReadOnly` không tồn tại trên lớp `ComboBox`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Điều khiển `ComboBox` là sự kết hợp giữa một `TextBox` và một `ListBox` thả xuống, có 3 chế độ `DropDownStyle`:',
      '- `ComboBoxStyle.DropDown` (mặc định): danh sách thả xuống khi bấm mũi tên, nhưng phần ô phía trên **vẫn cho phép người dùng gõ chữ tùy ý**.',
      '- **`ComboBoxStyle.DropDownList`**: khóa phần gõ tự do, **chỉ cho phép chọn đúng các mục có sẵn** trong danh sách thả xuống (chế độ chuẩn dùng cho chọn Khoa, Lớp, Vai trò, Tỉnh/Thành!).',
      '- `ComboBoxStyle.Simple`: hiển thị luôn cả ô gõ chữ và khung danh sách bên dưới không cần bấm mũi tên.',
      '✅ Giải thích đáp án đúng: Chặn gõ tùy ý trên `ComboBox` phải dùng **`ComboBoxStyle.DropDownList`**.',
      '⚠️ Bẫy cực hay gặp khi code thực hành: `ComboBox` **KHÔNG CÓ** thuộc tính `.ReadOnly` như `TextBox`! Ai viết `cboRole.ReadOnly = true;` sẽ bị lỗi biên dịch ngay!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Thành phần không giao diện trực quan `ErrorProvider` trong Windows Forms thường kết hợp với sự kiện `Validating` của `TextBox` để thực hiện chức năng gì?',
    options: [
      'Hiện biểu tượng cảnh báo nhấp nháy cạnh ô nhập lỗi kèm tooltip hướng dẫn mà không làm gián đoạn bằng `MessageBox`.',
      'Tự động sửa mọi lỗi biên dịch cú pháp C# trong tệp `Program.cs` trước khi khởi động Visual Studio.',
      'Tự động sao lưu toàn bộ cơ sở dữ liệu SQL Server ra đám mây mỗi khi người dùng nhấn phím `Backspace`.',
      'Thay thế hoàn toàn khối lệnh `try - catch` để chặn mọi ngoại lệ chia cho 0 trong tầng Data Access Layer.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi kiểm tra dữ liệu biểu mẫu WinForms (ví dụ tên không được rỗng, email sai định dạng), việc bật liên tục `MessageBox.Show` gây trải nghiệm người dùng rất tệ. Thành phần **`ErrorProvider`** cho phép gọi `errorProvider1.SetError(txtEmail, "Email không hợp lệ!");` để gắn icon chấm than đỏ ngay sát cạnh `txtEmail` (và xóa lỗi bằng `errorProvider1.SetError(txtEmail, "");` hoặc `.Clear()`).',
      '✅ Giải thích đáp án đúng: `ErrorProvider` kết hợp sự kiện `Validating` (có `CancelEventArgs e.Cancel = true` giữ focus nếu cần) là chuẩn xác thực giao diện trên WinForms.',
      '⚠️ Mẹo đi kèm rất thực tế: Khi dùng `e.Cancel = true` trong sự kiện `Validating`, để người dùng vẫn bấm được nút "Hủy / Thoát" mà không bị kẹt ở ô đang lỗi, hãy đặt thuộc tính **`btnCancel.CausesValidation = false;`** trên nút Hủy!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Trong tệp điểm vào `Program.cs` chuẩn của một dự án Windows Forms, ba câu lệnh khởi động bên trong hàm `[STAThread] static void Main()` gồm `Application.EnableVisualStyles();`, `Application.SetCompatibleTextRenderingDefault(false);` và `Application.Run(new MainForm());` có vai trò chính là gì?',
    options: [
      '`[STAThread]` bật mô hình luồng đơn cho COM/Dialogs; `EnableVisualStyles()` bật theme hiện đại; còn `Application.Run(...)` chạy Message Loop và mở Form chính.',
      '`Application.Run(new MainForm())` chỉ biên dịch tệp mã nguồn sang HTML rồi thoát ngay lập tức mà không giữ cho cửa sổ biểu mẫu hiển thị trên màn hình.',
      '`[STAThread]` dùng để chia biểu mẫu thành 64 luồng chạy song song trên card đồ họa, và nếu xóa `Application.Run` thì biểu mẫu chính vẫn tự động mở bình thường.',
      'Ba câu lệnh trên chỉ dùng để kết nối cơ sở dữ liệu SQL Server, hoàn toàn không liên quan tới việc hiển thị cửa sổ giao diện Windows Forms.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Giải phẫu hàm `Main` của ứng dụng WinForms):',
      '- **`[STAThread]` (Single-Threaded Apartment)**: bắt buộc cho WinForms để các thành phần dựa trên COM như `OpenFileDialog`, `SaveFileDialog`, `Clipboard`, Drag-and-Drop hoạt động không bị lỗi `ThreadStateException`!',
      '- **`Application.EnableVisualStyles()`**: áp dụng theme giao diện hiện đại của hệ điều hành Windows cho các nút bấm, thanh tiến trình.',
      '- **`Application.Run(new MainForm())`**: hiển thị `MainForm` và bắt đầu **Windows Message Loop** lắng nghe chuột/bàn phím trên luồng hiện tại cho tới khi `MainForm` đóng thì chương trình mới kết thúc.',
      '✅ Giải thích đáp án đúng: Câu hỏi đề thi giữa kỳ DUT cũng hỏi trực tiếp *"Which method starts a standard application message loop on the current thread and makes the specified form visible?"* → **`Application.Run`**!',
      '⚠️ Bẫy thường gặp: Nếu trong `Main()` bạn chỉ viết `new MainForm().Show();` mà KHÔNG gọi `Application.Run(...)`, cửa sổ chỉ chớp lên 1 phần nghìn giây rồi hàm `Main` kết thúc làm tắt luôn toàn bộ chương trình!'
    ].join('\n')
  },

  // ==================== EASY (19 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: 'Loại khuôn mẫu ứng dụng nào trong nền tảng .NET Framework / .NET Desktop hỗ trợ đầy đủ tất cả các phần tử giao diện người dùng đồ họa chuẩn của hệ điều hành Windows (câu `CK#3` đề thi cuối kỳ DUT)?',
    options: [
      'Ứng dụng **WinForms** (Windows Forms).',
      'Tệp thư viện **DLL Forms** không giao diện.',
      'Bộ điều khiển dịch vụ nền **Windows Controllers**.',
      'Tệp cấu hình văn bản **Window Boxes**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Windows Forms (WinForms)** thuộc không gian tên `System.Windows.Forms` là nền tảng GUI hướng sự kiện trên Desktop của .NET cung cấp trọn bộ các phần tử giao diện chuẩn của Windows (Forms, Buttons, TextBoxes, Menus, Dialogs, DataGridView...).',
      '✅ Giải thích đáp án đúng: Đáp án chính xác là **WinForms** (3 phương án còn lại là các tên hư cấu gây nhiễu trong đề thi).',
      '⚠️ Lưu ý: Trên .NET hiện đại (.NET 6/8/10), WinForms vẫn tiếp tục được Microsoft duy trì chính thức cho phát triển ứng dụng Desktop Windows cùng với WPF và WinUI.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: 'Trong môi trường tích hợp Visual Studio, cửa sổ nào hiển thị cấu trúc cây phân cấp quản lý toàn bộ Solution, các Projects, thư mục, tham chiếu thư viện và tập tin mã nguồn (trích đề thi giữa kỳ DUT)?',
    options: [
      'Cửa sổ **Solution Explorer**.',
      'Cửa sổ **Properties window**.',
      'Cửa sổ **Toolbox window**.',
      'Cửa sổ **Immediate window**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`Solution Explorer`** hiển thị sơ đồ phân cấp từ cấp `Solution` (`.sln`) xuống từng `Project` (`.csproj`), `Dependencies/References`, thư mục và các tập tin `.cs`, `.Designer.cs`, `App.config`...',
      '✅ Giải thích đáp án đúng: Quản lý cây phân cấp tệp và dự án là **`Solution Explorer window`**.',
      '⚠️ Mẹo phân biệt nhanh với câu kế tiếp: **Xem cây thư mục/tệp dự án** → `Solution Explorer`; **Sửa giá trị thuộc tính của Form/Control** → `Properties window`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: 'Trong Visual Studio, cửa sổ nào được sử dụng để xem và chỉnh sửa các giá trị thuộc tính (như `Text`, `Name`, `Size`, `BackColor`, `Dock`) của các Solution, Project, biểu mẫu Windows Form và từng điều khiển Control đang chọn (câu `CK#19` đề thi cuối kỳ DUT)?',
    options: [
      'Cửa sổ **Properties window**.',
      'Cửa sổ **Solution Explorer window**.',
      'Tập tin mã nguồn **Program.cs**.',
      'Cửa sổ **Error List window**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`Properties window`** liệt kê toàn bộ các thuộc tính thiết kế (Design-time properties) và danh sách sự kiện (Events) của bất kỳ đối tượng nào đang được click chọn trên Form Designer hoặc trong Solution Explorer.',
      '✅ Giải thích đáp án đúng: Sửa giá trị thuộc tính cho solutions, project forms và controls là **`Properties window`**.',
      '⚠️ Lưu ý thực hành: Mọi thay đổi bạn chỉnh trong `Properties window` đều được Visual Studio tự động sinh thành các dòng lệnh C# bên trong phương thức `InitializeComponent()` của tệp `*.Designer.cs`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: 'Điều khiển cơ bản nào trong Windows Forms được thiết kế chuyên dụng để hiển thị văn bản tĩnh chỉ đọc (như tiêu đề trường "Họ và tên:", hướng dẫn hoặc kết quả thông báo) mà người dùng không thể trực tiếp gõ sửa nội dung trên giao diện (trích đề thi giữa kỳ DUT)?',
    options: [
      'Điều khiển `Label`.',
      'Điều khiển `TextBox`.',
      'Điều khiển `Button`.',
      'Điều khiển `CheckBox`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`Label`** dùng để hiển thị văn bản mô tả hoặc chú thích chỉ đọc trên biểu mẫu (người dùng không thể đặt con trỏ gõ chữ vào `Label`, nhưng mã C# vẫn thay đổi nội dung động dễ dàng qua `lblMessage.Text = "...";`).',
      '✅ Giải thích đáp án đúng: Hiển thị văn bản chỉ đọc dùng **`Label`**.',
      '⚠️ Mở rộng nhỏ: Khi cần hiển thị văn bản dạng đường dẫn siêu liên kết có gạch chân bấm được như trên web, WinForms cung cấp điều khiển con kế thừa từ `Label` là **`LinkLabel`**.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: 'Điều khiển `ComboBox` trong Windows Forms về bản chất giao diện là sự kết hợp chức năng của hai điều khiển cơ bản nào (trích đề thi giữa kỳ .NET DUT)?',
    options: [
      'Một ô nhập văn bản **`TextBox`** kết hợp với một danh sách thả xuống **`ListBox`**.',
      'Một nút bấm **`Button`** kết hợp với một thanh trượt **`TrackBar`**.',
      'Một hộp kiểm **`CheckBox`** kết hợp với một khung ảnh **`PictureBox`**.',
      'Một thanh tiến trình **`ProgressBar`** kết hợp với một bộ đếm **`Timer`**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Tên gọi **`ComboBox`** (Combination Box) xuất phát đúng từ việc kết hợp một **`TextBox`** (hiển thị mục hiện hành hoặc cho phép gõ tìm nhanh) với một **`ListBox`** thả xuống (tiết kiệm diện tích màn hình Form).',
      '✅ Giải thích đáp án đúng: *"A `TextBox` combined with a `ListBox`"* là định nghĩa chuẩn trong tài liệu Microsoft Docs và đề thi DUT.',
      '⚠️ Lưu ý: Sự kiện thông dụng nhất khi người dùng chọn đổi một mục khác trong `ComboBox` là **`SelectedIndexChanged`**.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1105,
    questionText: 'Điều khiển nào trong Windows Forms chuyên dùng để hiển thị tập dữ liệu có cấu trúc phân cấp cha - con dạng nhánh cây (tương tự như cây thư mục bên cột trái của Windows File Explorer, trích đề thi giữa kỳ DUT)?',
    options: [
      'Điều khiển `TreeView` (quản lý cây phân cấp qua các nút `TreeNode`).',
      'Điều khiển `TextBox` (chỉ hiển thị chuỗi văn bản phẳng một hoặc nhiều dòng).',
      'Điều khiển `RadioButton` (chỉ biểu diễn một nút tròn lựa chọn đơn lẻ).',
      'Điều khiển `ProgressBar` (chỉ biểu diễn thanh phần trăm tiến độ tuyến tính).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`TreeView`** hiển thị cấu trúc phân cấp gồm các đối tượng **`TreeNode`** có thể thu gọn (collapse) hoặc mở rộng (expand) dấu `+`/`-`. Mỗi `TreeNode` lại sở hữu thuộc tính `.Nodes` riêng để chứa các nhánh con sâu vô hạn tầng.',
      '✅ Giải thích đáp án đúng: Hiển thị cấu trúc cây phân cấp giống hệ thống thư mục tệp tin là **`TreeView`** (thường kết hợp đôi với `ListView` ở khung bên phải để hiển thị chi tiết các tệp trong thư mục đang chọn).',
      '⚠️ Sự kiện hay dùng: Khi người dùng chọn một nút trên cây `TreeView`, ta bắt sự kiện **`AfterSelect`** và đọc nút đang chọn qua `treeView1.SelectedNode`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1100,
    questionText: 'Để một ô nhập liệu `TextBox` trong Windows Forms có thể nhập văn bản nhiều dòng (giống khung Ghi chú) HOẶC ẩn các ký tự mật khẩu thành dấu sao `*`, lập trình viên lần lượt thiết lập hai thuộc tính nào?',
    options: [
      'Đặt `Multiline = true` để nhập nhiều dòng, và đặt `PasswordChar = \'*\'` để che ký tự mật khẩu.',
      'Đặt `AutoSize = false` để tự động biến thành ô mật khẩu, và đặt `TabIndex = -1` để mở chế độ nhiều dòng.',
      'Đặt `Checked = true` để nhập nhiều dòng, và đặt `SelectedIndex = 0` để che ký tự mật khẩu thành dấu chấm.',
      'Đặt `IsMdiContainer = true` trên `TextBox` để biến ô văn bản thành trình soạn thảo nhiều cửa sổ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Các thuộc tính trọng tâm của `TextBox` trong WinForms):',
      '- **`Multiline = true`**: cho phép ô văn bản kéo giãn chiều cao và xuống dòng (kết hợp `ScrollBars = ScrollBars.Vertical` để hiện thanh cuộn dọc, và `WordWrap = true` tự ngắt dòng).',
      '- **`PasswordChar = \'*\'`** hoặc **`UseSystemPasswordChar = true`**: ẩn ký tự hiển thị trên màn hình cho ô nhập mật khẩu trong khi thuộc tính `.Text` vẫn giữ nguyên chuỗi mật khẩu thật để kiểm tra đăng nhập.',
      '- **`ReadOnly = true`**: cho phép người dùng bôi đen copy văn bản nhưng không sửa được (khác với `Enabled = false` làm mờ xám và không cho copy!).',
      '✅ Giải thích đáp án đúng: `Multiline = true` cho nhiều dòng và `PasswordChar` / `UseSystemPasswordChar` cho ô mật khẩu.',
      '⚠️ Lưu ý: Chế độ che mật khẩu `PasswordChar` mặc định chỉ hoạt động trên `TextBox` một dòng (`Multiline = false`).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong Windows Forms, phương thức tĩnh nào dùng để hiển thị nhanh một hộp thoại thông báo bật lên (popup message) chứa nội dung cảnh báo, tiêu đề, các nút `Yes/No` và biểu tượng dấu hỏi cho người dùng xác nhận?',
    options: [
      '`MessageBox.Show("Xóa bản ghi?", "Xác nhận", MessageBoxButtons.YesNo, MessageBoxIcon.Question)`.',
      '`Console.ReadLine("Xóa bản ghi?", "Xác nhận", MessageBoxButtons.YesNo, MessageBoxIcon.Question)`.',
      '`Application.Exit("Xóa bản ghi?", "Xác nhận", MessageBoxButtons.YesNo, MessageBoxIcon.Question)`.',
      '`Environment.Exit("Xóa bản ghi?", "Xác nhận", MessageBoxButtons.YesNo, MessageBoxIcon.Question)`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Lớp **`MessageBox`** trong `System.Windows.Forms` không khởi tạo bằng `new` mà gọi trực tiếp qua các bản nạp chồng của phương thức tĩnh **`MessageBox.Show(...)`**, trả về kiểu **`DialogResult`** (`DialogResult.OK`, `Cancel`, `Yes`, `No`, `Retry`...).',
      '✅ Giải thích đáp án đúng: `if (MessageBox.Show(..., MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes) { ... }` là đoạn mã xác nhận thao tác xóa kinh điển trong mọi bài thực hành WinForms.',
      '⚠️ Lưu ý thứ tự tham số nạp chồng của `MessageBox.Show`: `(string text, string caption, MessageBoxButtons buttons, MessageBoxIcon icon)` — nội dung thông báo đứng trước, tiêu đề thanh cửa sổ đứng thứ hai!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Điều khiển nào trong Windows Forms được dùng để nạp và hiển thị một tập tin hình ảnh (`.png`, `.jpg`, `.bmp`) lên biểu mẫu, đi kèm thuộc tính `SizeMode = PictureBoxSizeMode.Zoom` để co giãn ảnh giữ đúng tỷ lệ khung hình?',
    options: [
      'Điều khiển `PictureBox`.',
      'Điều khiển `NumericUpDown`.',
      'Điều khiển `DateTimePicker`.',
      'Điều khiển `RichTextBox`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`PictureBox`** chuyên hiển thị hình ảnh trên biểu mẫu thông qua thuộc tính `Image` (ví dụ `picAvatar.Image = Image.FromFile(path);`) hoặc `ImageLocation`, và điều chỉnh chế độ khung ảnh bằng **`SizeMode`** (`Normal`, `StretchImage` kéo khít khung dễ méo tỷ lệ, `AutoSize`, `CenterImage`, **`Zoom`** co giãn vừa khung giữ nguyên tỷ lệ chuẩn!).',
      '✅ Giải thích đáp án đúng: Hiển thị ảnh sản phẩm / ảnh đại diện sinh viên trên WinForms dùng **`PictureBox`**.',
      '⚠️ Mẹo tránh khóa file ảnh trên ổ đĩa: `Image.FromFile(path)` giữ khóa đọc file gốc cho tới khi `Image` được `Dispose`; nếu cần xóa/ghi đè file ảnh ngay sau khi hiển thị, hãy nạp qua `MemoryStream` hoặc dùng `pic.Load(path)`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Khi thiết kế giao diện Windows Forms có khả năng co giãn mượt mà theo kích thước cửa sổ khi người dùng phóng to (Maximize), sự khác biệt cơ bản giữa hai thuộc tính bố cục `Dock` và `Anchor` của một điều khiển là gì?',
    options: [
      '`Dock` ép sát một cạnh hoặc lấp đầy (`Fill`) khung chứa cha, còn `Anchor` neo giữ khoảng cách cố định từ control tới các cạnh khung cha.',
      '`Dock` dùng để ẩn hoàn toàn điều khiển khỏi màn hình, còn `Anchor` dùng để đổi phông chữ của điều khiển sang in nghiêng.',
      '`Dock` chỉ áp dụng được cho biến cục bộ trong hàm `Main`, còn `Anchor` chỉ dùng để kết nối cơ sở dữ liệu SQL Server.',
      'Cả `Dock` và `Anchor` đều khóa chết kích thước cửa sổ không cho người dùng kéo giãn biên biểu mẫu bằng chuột.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Hai công cụ Responsive Layout nền tảng của WinForms):',
      '- **`Dock`**: neo dính sát rìa container — ví dụ `MenuStrip` mặc định `Dock = DockStyle.Top`, `StatusStrip` mặc định `Dock = DockStyle.Bottom`, và `DataGridView` ở giữa đặt `Dock = DockStyle.Fill` để tự động lấp đầy toàn bộ diện tích còn lại!',
      '- **`Anchor`** (mặc định `Top | Left`): giữ khoảng cách từ control tới rìa Form — ví dụ nút "Lưu" ở góc dưới phải đặt `Anchor = Bottom | Right` sẽ luôn trượt theo góc dưới phải; ô tìm kiếm đặt `Anchor = Top | Left | Right` sẽ tự kéo dài chiều ngang khi phóng to Form!',
      '✅ Giải thích đáp án đúng: Phân biệt rõ ràng cơ chế ép sát cạnh (`Dock`) so với giữ khoảng cách biên (`Anchor`).',
      '⚠️ Lưu ý: Hai thuộc tính `Dock` và `Anchor` loại trừ nhau — khi bạn đặt `Dock` khác `None`, WinForms sẽ tự động đưa `Anchor` về mặc định.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Điều khiển nào trong Windows Forms cung cấp giao diện lịch thả xuống trực quan để người dùng chọn Ngày / Tháng / Năm hợp lệ thông qua thuộc tính kiểu `DateTime` là `.Value` mà không lo nhập sai ngày 31/02?',
    options: [
      'Điều khiển `DateTimePicker`.',
      'Điều khiển `TrackBar`.',
      'Điều khiển `ColorDialog`.',
      'Điều khiển `Splitter`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`DateTimePicker`** cho phép chọn ngày giờ tiện lợi qua lịch popup, lấy giá trị trực tiếp kiểu `DateTime` qua **`dtpBirthDate.Value`** (không cần `DateTime.Parse` chuỗi thủ công!) và tùy biến định dạng hiển thị tiếng Việt `dd/MM/yyyy` bằng cách đặt `Format = DateTimePickerFormat.Custom` và `CustomFormat = "dd/MM/yyyy"`.',
      '✅ Giải thích đáp án đúng: Chọn ngày tháng qua lịch thả xuống và đọc `.Value` là **`DateTimePicker`** (ngoài ra còn có `MonthCalendar` nếu muốn hiển thị nguyên tờ lịch mở sẵn trên Form).',
      '⚠️ Lưu ý: Sự kiện kích hoạt khi người dùng đổi ngày trên `DateTimePicker` là **`ValueChanged`**.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Để nhập một số nguyên hoặc số thập phân (như Số lượng, Điểm số, Tuổi) bằng cách bấm hai mũi tên tăng/giảm trong giới hạn từ `Minimum` đến `Maximum` trên Windows Forms, điều khiển nào phù hợp nhất?',
    options: [
      'Điều khiển `NumericUpDown` (đọc giá trị số qua thuộc tính `.Value`).',
      'Điều khiển `CheckBox` (chỉ trả về giá trị đúng hoặc sai `bool`).',
      'Điều khiển `PictureBox` (chỉ dùng để hiển thị tập tin hình ảnh).',
      'Điều khiển `SaveFileDialog` (hộp thoại chọn đường dẫn lưu tập tin).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`NumericUpDown`** (Spin box) chuyên dùng cho dữ liệu số có chặn biên `Minimum` (ví dụ `0`), `Maximum` (ví dụ `10`), bước nhảy `Increment` và số chữ số thập phân `DecimalPlaces`.',
      '✅ Giải thích đáp án đúng: `NumericUpDown` giúp loại bỏ hoàn toàn công sức viết code chặn người dùng gõ chữ cái vào ô số. Lưu ý thuộc tính **`numScore.Value`** có kiểu **`decimal`**, nên nếu cần gán sang `int` ta ép kiểu tường minh `int qty = (int)numQuantity.Value;`.',
      '⚠️ Bẫy nhỏ khi gán code: Nếu gán `num.Value = 150;` trong khi `num.Maximum` mặc định đang là `100`, WinForms sẽ ném `ArgumentOutOfRangeException` — hãy thiết lập `Minimum`/`Maximum` trước khi gán `Value`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Khi thiết kế biểu mẫu Windows Forms, thuộc tính kiểu `int` nào có trên mọi điều khiển (`TextBox`, `ComboBox`, `Button`...) dùng để quy định thứ tự di chuyển tiêu điểm nhập liệu mỗi khi người dùng nhấn phím `Tab` trên bàn phím?',
    options: [
      'Thuộc tính `TabIndex` (số không âm tăng dần `0, 1, 2...`, kết hợp `TabStop = true`).',
      'Thuộc tính `ZIndex` (thuộc tính của CSS trên trang Web, không tồn tại trên Control WinForms).',
      'Thuộc tính `SelectedIndex` (chỉ có trên các điều khiển danh sách như `ListBox` và `ComboBox`).',
      'Thuộc tính `MaxLength` (chỉ dùng để giới hạn số ký tự tối đa gõ vào `TextBox`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mỗi khi người dùng nhấn phím `Tab`, tiêu điểm (focus) trên Form di chuyển lần lượt theo thứ tự tăng dần của thuộc tính **`TabIndex`** (`0 → 1 → 2 → ...`) đối với các control đang hiển thị, `Enabled = true` và có **`TabStop = true`** (nhấn `Shift + Tab` để lùi ngược lại).',
      '✅ Giải thích đáp án đúng: Quy định thứ tự nhấn phím `Tab` trên Form là **`TabIndex`**.',
      '⚠️ Mẹo thiết kế nhanh trên Visual Studio: Trên Form Designer, chọn menu **View → Tab Order**, Visual Studio sẽ hiện ô số trên từng control để bạn chỉ cần click chuột lần lượt từ trên xuống dưới là đánh số `TabIndex` chuẩn toàn bộ Form trong 5 giây!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Trong Windows Forms, cặp hộp thoại có sẵn (Prebuilt Dialogs) nào cho phép người dùng chọn một màu sắc tùy ý (trả về thuộc tính `.Color`) và chọn kiểu phông chữ/cỡ chữ (trả về thuộc tính `.Font`) để định dạng văn bản?',
    options: [
      'Hộp thoại **`ColorDialog`** (chọn màu sắc) và hộp thoại **`FontDialog`** (chọn phông chữ, kiểu chữ, cỡ chữ).',
      'Hộp thoại `OpenFileDialog` (chọn màu sắc) và hộp thoại `PrintDialog` (chọn kiểu phông chữ).',
      'Điều khiển `ProgressBar` (chọn màu sắc) và điều khiển `StatusStrip` (chọn kiểu phông chữ).',
      'Hộp thoại `FolderBrowserDialog` (dùng chung cho cả việc chọn bảng màu RGB lẫn chọn cỡ chữ).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bộ 5 Common Dialogs chuẩn của WinForms cần nhớ):',
      '1. `OpenFileDialog`: chọn mở tệp tin (`.FileName`).',
      '2. `SaveFileDialog`: chọn nơi lưu tệp tin (`.FileName`).',
      '3. `FolderBrowserDialog`: chọn đường dẫn thư mục (`.SelectedPath`).',
      '4. **`ColorDialog`**: bảng chọn màu (`.Color`, ví dụ `txtNote.ForeColor = colorDlg.Color;`).',
      '5. **`FontDialog`**: bảng chọn phông/cỡ chữ (`.Font`, ví dụ `txtNote.Font = fontDlg.Font;`).',
      '✅ Giải thích đáp án đúng: Chọn màu dùng **`ColorDialog`** và chọn phông chữ dùng **`FontDialog`** (tất cả đều mở bằng `.ShowDialog() == DialogResult.OK`).',
      '⚠️ Lưu ý: Khi kéo các Dialog hoặc `Timer`, `ErrorProvider`, `ToolTip` vào Form Designer, chúng xuất hiện ở thanh khay **Component Tray** phía dưới chân Designer vì chúng không phải là control hiển thị cố định trên mặt Form.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Sự kiện mặc định phổ biến nhất của điều khiển nút bấm `Button` trong Windows Forms được kích hoạt khi người dùng nhấp chuột trái vào nút (hoặc nhấn phím `Space`/`Enter` khi nút đang có focus) là sự kiện nào?',
    options: [
      'Sự kiện `Click`.',
      'Sự kiện `TextChanged`.',
      'Sự kiện `Scroll`.',
      'Sự kiện `FormClosed`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mỗi điều khiển WinForms có một **sự kiện mặc định (Default Event)** sẽ tự động được Visual Studio sinh hàm xử lý khi bạn nhấp đúp (double-click) vào điều khiển đó trên Form Designer:',
      '- `Form` → `Load`',
      '- **`Button`** → **`Click`**',
      '- `TextBox` → `TextChanged`',
      '- `CheckBox` / `RadioButton` → `CheckedChanged`',
      '- `ComboBox` / `ListBox` → `SelectedIndexChanged`',
      '- `Timer` → `Tick`',
      '✅ Giải thích đáp án đúng: Sự kiện mặc định của `Button` là **`Click`**.',
      '⚠️ Mẹo thực hành: Luôn đặt tên `Name` có ý nghĩa cho Button (ví dụ `btnSave`, `btnCancel`) **TRƯỚC KHI** nhấp đúp vào nút để hàm sinh ra mang tên đẹp `btnSave_Click` thay vì `button1_Click`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Sự khác biệt giữa hai thuộc tính `Enabled = false` và `Visible = false` trên một điều khiển Windows Forms (ví dụ nút `btnDelete`) là gì?',
    options: [
      '`Enabled = false` vẫn hiện nút nhưng làm mờ xám và khóa tương tác; còn `Visible = false` ẩn hoàn toàn nút khỏi màn hình.',
      '`Enabled = false` xóa vĩnh viễn điều khiển khỏi bộ nhớ Heap không thể bật lại được, còn `Visible = false` chỉ đổi màu chữ của nút sang màu đỏ.',
      '`Visible = false` vẫn vẽ rõ nút bấm trên biểu mẫu và cho phép người dùng nhấp chuột kích hoạt sự kiện `Click` bình thường.',
      'Hai thuộc tính `Enabled` và `Visible` hoàn toàn giống hệt nhau về mặt hiển thị trên màn hình Windows Forms.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`Enabled = false`** (hoặc `.Enabled`): điều khiển vẫn hiện diện đúng vị trí trên bố cục giao diện nhưng chuyển sang trạng thái mờ vô hiệu (grayed out / disabled) để người dùng biết tính năng tồn tại nhưng chưa đủ điều kiện bấm (ví dụ chưa chọn dòng nào trên bảng nên nút "Xóa" tạm mờ).',
      '- **`Visible = false`** (tương đương gọi `btnDelete.Hide()`, bật lại bằng `Visible = true` hoặc `Show()`): ẩn hoàn toàn điều khiển khỏi màn hình (ví dụ ẩn nút "Quản trị hệ thống" khi tài khoản đăng nhập chỉ là Sinh viên).',
      '✅ Giải thích đáp án đúng: Phân biệt rõ trạng thái vô hiệu hóa làm mờ (`Enabled = false`) và ẩn khỏi giao diện (`Visible = false`).',
      '⚠️ Lưu ý bảo mật: Khi phân quyền cho vai trò thường, ngoài việc ẩn nút trên giao diện (`Visible = false`), ở tầng `BLL` / Server vẫn luôn phải kiểm tra quyền thực tế của người dùng!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Để đóng hoàn toàn ứng dụng Windows Forms đang chạy và kết thúc vòng lặp thông điệp trên toàn bộ các biểu mẫu đang mở khi người dùng chọn menu "Thoát chương trình", câu lệnh nào thường được sử dụng?',
    options: [
      'Gọi `Application.Exit();` (hoặc gọi `this.Close();` trên chính biểu mẫu chính đã được truyền vào `Application.Run(mainForm)`).',
      'Gọi `this.Hide();` trên biểu mẫu phụ (vì `Hide()` chỉ ẩn cửa sổ mà tiến trình vẫn chạy ngầm trong Task Manager!).',
      'Gán `this.Text = "";` để xóa tiêu đề cửa sổ là hệ điều hành tự động đóng ứng dụng.',
      'Gọi `Console.Clear();` để xóa màn hình giao diện đồ họa Windows Forms.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`this.Close()`**: đóng biểu mẫu hiện tại (kích hoạt `FormClosing` → `FormClosed`). Nếu biểu mẫu đó chính là `MainForm` truyền vào `Application.Run(new MainForm())`, chương trình sẽ kết thúc; nhưng nếu `MainForm` chỉ đang bị `Hide()` ở màn hình Login thì đóng Form con bằng `this.Close()` sẽ để lại tiến trình chạy ngầm không tắt!',
      '- **`Application.Exit()`**: yêu cầu dừng toàn bộ các vòng lặp thông điệp và đóng gọn tất cả các cửa sổ đang mở của ứng dụng (vẫn kích hoạt `FormClosing` trên các Form mở).',
      '✅ Giải thích đáp án đúng: Đóng toàn bộ ứng dụng WinForms an toàn dùng **`Application.Exit()`** (hoặc đóng Form gốc của `Application.Run`).',
      '⚠️ Lỗi kinh điển của sinh viên làm đồ án WinForms: Ở `LoginForm` gọi `this.Hide(); new MainForm().Show();` — đến khi người dùng bấm dấu `X` đóng `MainForm` thì `LoginForm` ẩn vẫn còn sống khiến app kẹt ngầm trong RAM! Khắc phục bằng cách ở sự kiện `MainForm_FormClosed` gọi `Application.Exit();` hoặc mở `LoginForm` bằng `ShowDialog()` trước `Application.Run(new MainForm())`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Trong điều khiển `TabControl` trên Windows Forms (dùng để chia một màn hình nhiều thông tin thành các thẻ tab gọn gàng như "Thông tin chung", "Điểm học tập", "Lịch sử"), mỗi trang thẻ con bên trong tập hợp `tabControl1.TabPages` là một đối tượng thuộc lớp nào?',
    options: [
      'Lớp `TabPage` (hoạt động như một khung chứa các điều khiển nằm trên tab đó).',
      'Lớp `DataRow` (dòng dữ liệu của bảng ADO.NET, không phải điều khiển giao diện).',
      'Lớp `TreeNode` (nút nhánh chỉ dùng riêng bên trong điều khiển cây `TreeView`).',
      'Lớp `SqlParameter` (tham số truy vấn cơ sở dữ liệu SQL Server).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`TabControl`** quản lý danh sách các trang thẻ thông qua thuộc tính `TabPages` (`TabPageCollection`), trong đó mỗi phần tử là một **`TabPage`** (kế thừa từ `Panel`!). Bạn có thể đọc hoặc chuyển tab đang mở bằng `tabControl1.SelectedTab` hoặc `tabControl1.SelectedIndex` (kèm sự kiện `SelectedIndexChanged`).',
      '✅ Giải thích đáp án đúng: Mỗi trang con trong `TabControl` là một **`TabPage`**.',
      '⚠️ Ghi nhớ cặp đôi Collection – Item trong WinForms: `TabControl` chứa `TabPage`; `TreeView` chứa `TreeNode`; `ListView` chứa `ListViewItem`; `MenuStrip` chứa `ToolStripMenuItem`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Thuộc tính `StartPosition` của một biểu mẫu `Form` trong Windows Forms nên được đặt thành giá trị nào để ngay khi mở lên, cửa sổ biểu mẫu tự động nằm ngay chính giữa màn hình máy tính của người dùng?',
    options: [
      'Đặt `StartPosition = FormStartPosition.CenterScreen;` (hoặc `CenterParent` nếu muốn căn giữa so với cửa sổ cha mở nó).',
      'Đặt `StartPosition = FormStartPosition.Manual;` mà không gán tọa độ `Location` (luôn nhảy về góc trên cùng bên trái `(0, 0)`).',
      'Đặt `WindowState = FormWindowState.Minimized;` (thu nhỏ biểu mẫu xuống thanh Taskbar không nhìn thấy).',
      'Đặt `FormBorderStyle = FormBorderStyle.None;` (chỉ xóa viền cửa sổ chứ không tự căn giữa màn hình).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`FormStartPosition.CenterScreen`**: tự động tính độ phân giải màn hình hiện tại và đặt biểu mẫu ngay chính giữa màn hình (rất chuẩn cho màn hình Đăng nhập và MainForm).',
      '- **`FormStartPosition.CenterParent`**: đặt hộp thoại con (`ShowDialog`) nằm ngay chính giữa cửa sổ Form cha đã gọi nó.',
      '- `WindowState` (`Normal`, `Minimized`, `Maximized`): điều khiển trạng thái thu nhỏ/phóng to toàn màn hình.',
      '- `FormBorderStyle` (`Sizable`, `FixedSingle`, `FixedDialog`, `None`): điều khiển kiểu khung viền và cho phép kéo giãn biên hay không.',
      '✅ Giải thích đáp án đúng: Căn giữa màn hình khi mở Form là **`FormStartPosition.CenterScreen`**.',
      '⚠️ Lưu ý: Thuộc tính `StartPosition` cần được thiết lập trên Designer hoặc trong Constructor **trước khi** gọi `Show()` / `ShowDialog()` mới có hiệu lực.'
    ].join('\n')
  }
];
