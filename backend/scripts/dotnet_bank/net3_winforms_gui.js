// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "difficulty": "hard",
    "difficultyRating": 1660,
    "questionText": "You are developing a data-entry application that receives user input in multiple\ndata fields. The application allows users to enter the data either by using a keyboard or\nby using a bar-code scanner. When a code is entered, a picture of the product appears\nonscreen. The application also needs to log its operation to a console window.\nOccasionally, the operator will look at the console window to monitor communication\nwith the scanner. What project should you choose to create such an application?",
    "options": [
      "a console application project with the Output type set to Windows Application",
      "a Windows Forms application project",
      "a Windows Forms application project with the Output type set to Console\n      Application",
      "a console application project"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 1, câu 2.\n\n💡 Kiến thức cốt lõi: Trong dự án .NET trên Windows, thuộc tính **Output type** của project quyết định subsystem khởi chạy tệp `.exe` (`Windows Application` ẩn cửa sổ Console, còn `Console Application` gắn sẵn một cửa sổ Console chuẩn `stdout`/`stderr` cho tiến trình).\n✅ Giải thích đáp án đúng: Khi tạo dự án **Windows Forms Application** (có sẵn toàn bộ trình thiết kế Form, `PictureBox` hiển thị ảnh sản phẩm và vòng lặp `Application.Run`) rồi chỉnh **Output type = `Console Application`**, Windows sẽ tự động mở cửa sổ Console đi kèm ngay khi khởi chạy và hiển thị Form giao diện bình thường — mọi lệnh `Console.WriteLine(...)` đều hiện trực tiếp theo thời gian thực!\n⚠️ Bẫy thường gặp: Nếu giữ nguyên `Output type = Windows Application`, các lệnh `Console.WriteLine` không hiển thị cửa sổ Console ngoài màn hình người dùng.",
    "bankId": "NET3-S001",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 1,
      "questionNumber": "2"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1650,
    "questionText": "Which sequence describes the initial display and later closing of a typical main Windows Form?",
    "options": [
      "Shown, Load, FormClosed, FormClosing, Constructor",
      "Load after Shown; FormClosed can cancel closing.",
      "Constructor, Load, Activated, Shown, optional Deactivate/Activated cycles, FormClosing, FormClosed",
      "Activated runs once; Load runs on every Alt+Tab."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Tổng hợp 3 câu hỏi vòng đời Form trong đề thi .NET DUT `CK#37`, `CK#48`):\n1. **`Load`**: chạy **1 lần duy nhất TRƯỚC KHI** Form hiển thị ra màn hình lần đầu tiên — dùng để khởi tạo biến, nạp danh mục ComboBox/DataGridView.\n2. **`Activated` / `Deactivate`**: có thể xảy ra **NHIỀU LẦN** trong suốt thời gian chạy mỗi khi cửa sổ nhận lại tiêu điểm (focus) hoặc mất focus sang cửa sổ khác.\n3. **`Shown`**: chạy **1 lần duy nhất NGAY SAU KHI** Form đã vẽ hiển thị lần đầu trên màn hình.\n4. **`FormClosing`**: xảy ra **trước khi** Form đóng — tham số `FormClosingEventArgs e` có thuộc tính **`e.Cancel = true;`** giúp chặn đóng Form (ví dụ hộp thoại *\"Bạn có muốn lưu thay đổi trước khi thoát?\"*).\n5. **`FormClosed`**: xảy ra **sau khi** Form đã thực sự đóng (không thể hủy đóng được nữa).\n✅ Giải thích đáp án đúng: Nắm trọn sơ đồ vòng đời này giúp bạn giải quyết chính xác mọi câu hỏi về sự kiện Form trong đề thi!\n⚠️ Bẫy thường gặp: Đảo ngược `Load` với `Shown`, hoặc đặt `e.Cancel = true` ở `FormClosed` thay vì `FormClosing`.",
    "bankId": "NET3-S002",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1640,
    "questionText": "A background thread causes a cross-thread exception when updating lblStatus.Text. What should be done?",
    "options": [
      "A Label's Text can never be changed at runtime.",
      "Remove Application.Run.",
      "Declare the control static const.",
      "Marshal the update to the UI thread using Invoke or an appropriate awaited UI continuation."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Thread Affinity của Windows GUI): Mọi control WinForms đều gắn chặt với handle cửa sổ Win32 (`HWND`) do **UI Thread** chính tạo ra và xử lý qua hàng đợi thông điệp (Message Pump). Nếu một Worker Thread tự ý sửa thuộc tính UI sẽ gây tranh chấp vẽ màn hình (race condition / deadlock).\n✅ Giải thích đáp án đúng: Có hai cách xử lý chuẩn mực:\n1. Kiểm tra `control.InvokeRequired`: nếu `true`, gọi **`control.Invoke(new Action(() => lblStatus.Text = \"Hoàn tất!\"))`** (đồng bộ) hoặc `BeginInvoke` (bất đồng bộ) để gửi thông điệp nhờ luồng UI thực thi.\n2. Hiện đại hơn: dùng **`async` / `await`** ngay trên hàm sự kiện UI (`private async void btnLoad_Click(...)`) — sau dòng `await Task.Run(...)`, `SynchronizationContext` của WinForms tự động đưa đoạn mã phía sau quay trở về đúng luồng UI một cách an toàn!\n⚠️ Cảnh báo thực hành: Tuyệt đối không dùng mẹo xấu `Control.CheckForIllegalCrossThreadCalls = false;` vì chỉ tắt cảnh báo chứ vẫn gây treo/sập ứng dụng ngẫu nhiên!",
    "bankId": "NET3-S003",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1630,
    "questionText": "You are developing a Windows–based application that will be deployed by several\ncustomers. The customers would like to have flexibility in specifying settings such as\nwhere the database is located. You need a solution with minimum coding. Where\nshould you store this setting?",
    "options": [
      "Resource file",
      "XML file deployed with the executable",
      "web.config",
      "app.config"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 16, câu 36.\n\n💡 Kiến thức cốt lõi (Phân biệt tệp cấu hình trong hệ sinh thái .NET):\n- **Ứng dụng Desktop (WinForms, WPF, Console .NET Framework)**: dùng **`App.config`** (sau khi Build sẽ tự đổi tên thành `MyApp.exe.config` nằm cạnh `MyApp.exe`). Khách hàng chỉ cần mở file `.exe.config` đổi thẻ `<connectionStrings>` hoặc `<appSettings>` rồi mở lại app là nhận cấu hình mới ngay!\n- **Ứng dụng Web ASP.NET / MVC 5**: dùng **`Web.config`**; còn **ASP.NET Core / .NET 6+**: dùng **`appsettings.json`**.\n✅ Giải thích đáp án đúng: Với bài toán *\"Windows-based application deployed by several customers... minimum coding\"*, đáp án chính xác là **`App.config`**.\n⚠️ Bẫy thường gặp: Rất nhiều thí sinh quen làm web khoanh nhầm `Web.config`, hoặc chọn nhầm `Resource file` (vốn dùng để lưu ảnh/icon/chuỗi đa ngôn ngữ biên dịch cứng vào assembly).",
    "bankId": "NET3-S004",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 16,
      "questionNumber": "36"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1620,
    "questionText": "Which responsibility split is appropriate for a three-layer application?",
    "options": [
      "GUI presents data; BLL handles business rules; DAL accesses storage.",
      "GUI executes every SQL statement; DAL changes button colors.",
      "DAL reads TextBox values and displays message boxes.",
      "The layers must run on three separate physical servers."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Phân biệt rạch ròi 3-Layer vs 3-Tier và trách nhiệm từng lớp):\n- **Presentation Layer (GUI / UI)**: hiển thị Form/View, nhận thao tác người dùng; tuyệt đối không chứa câu lệnh SQL.\n- **Business Logic Layer (BLL)**: trái tim xử lý quy tắc nghiệp vụ (tính học phí, kiểm tra điều kiện tín chỉ, phân quyền), gọi `DAL`.\n- **Data Access Layer (DAL)**: chuyên trách giao tiếp CSDL (ADO.NET / Entity Framework), thực thi CRUD.\n- **DTO (Data Transfer Object) / Entities**: các lớp POCO nhẹ dùng làm gói dữ liệu trung chuyển xuyên qua 3 lớp.\n✅ Giải thích đáp án đúng: Luồng phụ thuộc một chiều chuẩn là `GUI → BLL → DAL` (cả 3 cùng biết `DTO`). Lớp `DAL` tuyệt đối không được biết hay gọi `MessageBox.Show` của `GUI` để sau này có thể thay `GUI` từ WinForms sang Web ASP.NET MVC mà giữ nguyên 100% `BLL` và `DAL`!\n⚠️ Phân biệt thêm: **3-Layer** là phân tầng **logic phần mềm** (có thể chạy chung trong 1 tiến trình), còn **3-Tier** là phân tầng **triển khai vật lý** (Client – Application Server – Database Server).",
    "bankId": "NET3-S005",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "How should an MDI child form be displayed inside mainForm?",
    "options": [
      "Set mainForm.TopMost = false and call childForm.ShowDialog().",
      "Set mainForm.IsMdiContainer = true, assign childForm.MdiParent = mainForm, then call Show().",
      "Set childForm.IsMdiContainer = true and assign mainForm to CancelButton.",
      "Call Application.Exit before showing the child."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Kiến trúc **MDI (Multiple Document Interface)** trong WinForms yêu cầu xác lập rõ hai phía:\n1. Trên Form cha (khung chứa ngoài): bật thuộc tính **`IsMdiContainer = true`** (vùng nền Form cha sẽ chuyển sang `MdiClient` màu xám thẫm).\n2. Trên mỗi Form con: gán thuộc tính **`childForm.MdiParent = this;`** (trỏ về Form cha) rồi gọi **`childForm.Show()`**.\n✅ Giải thích đáp án đúng: Đúng cặp thuộc tính `IsMdiContainer = true` và `MdiParent = mainForm` cùng `Show()`.\n⚠️ Bẫy cực hay ra thi: Một MDI Child Form **KHÔNG THỂ hiển thị dạng Modal bằng `childForm.ShowDialog()`** — nếu gọi `ShowDialog()` trên Form đã gán `MdiParent`, WinForms sẽ ném `InvalidOperationException` ngay lập tức (phải dùng `Show()`)!",
    "bankId": "NET3-S006",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1600,
    "questionText": "For a character key, what is the usual keyboard-event order, and how can KeyPress suppress the character?",
    "options": [
      "KeyUp, KeyPress, KeyDown; call Application.Restart.",
      "KeyPress, KeyUp, KeyDown; KeyPress also handles every modifier key.",
      "KeyDown, KeyPress, KeyUp; set e.Handled = true.",
      "Only KeyClick exists; set the TextBox to null."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Chuỗi sự kiện bàn phím trong WinForms):\n1. **`KeyDown` (`KeyEventArgs`)**: kích hoạt ngay khi nhấn phím vật lý xuống — nhận diện mã phím vật lý **`e.KeyCode`** (bắt được MỌI phím kể cả `F1..F12`, `Shift`, `Ctrl`, `Alt`, mũi tên) và có `e.SuppressKeyPress = true`.\n2. **`KeyPress` (`KeyPressEventArgs`)**: chỉ kích hoạt đối với các phím **sinh ra ký tự văn bản (`char`)** — cung cấp **`e.KeyChar`** (phân biệt rõ `'a'` và `'A'`); gán **`e.Handled = true;`** sẽ đánh dấu đã xử lý xong để `TextBox` bỏ qua không chèn ký tự đó vào ô nhập!\n3. **`KeyUp` (`KeyEventArgs`)**: kích hoạt cuối cùng khi người dùng nhả ngón tay khỏi phím.\n✅ Giải thích đáp án đúng: Thứ tự chuẩn `KeyDown → KeyPress → KeyUp` và chặn nhập ở `KeyPress` bằng `e.Handled = true;` (ví dụ `if (!char.IsDigit(e.KeyChar) && !char.IsControl(e.KeyChar)) e.Handled = true;` để chỉ cho nhập số).\n⚠️ Bẫy thường gặp: Phím `F5` hay phím mũi tên chỉ kích hoạt `KeyDown` và `KeyUp`, KHÔNG kích hoạt `KeyPress`!",
    "bankId": "NET3-S007",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1590,
    "questionText": "How does ShowDialog() differ from Show()?",
    "options": [
      "Show blocks the entire operating system; ShowDialog displays only a tray icon.",
      "ShowDialog always disposes the form automatically.",
      "ShowDialog returns void; Show returns DialogResult.",
      "ShowDialog is modal and returns DialogResult after closing; Show is modeless and returns immediately."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Modal vs Modeless Forms):\n- **`ShowDialog()` (Modal)**: chặn người dùng bấm về cửa sổ cha cho tới khi xử lý xong hộp thoại hiện tại; dòng code gọi `DialogResult res = dlg.ShowDialog();` đợi tại chỗ và nhận kết quả `DialogResult.OK` / `Cancel`.\n- **`Show()` (Modeless)**: hiển thị cửa sổ độc lập không chặn cửa sổ cha, trả về `void` và thực thi dòng lệnh kế tiếp ngay lập tức.\n✅ Giải thích đáp án đúng: Nêu chính xác cơ chế chặn tương tác, luồng thực thi mã và giá trị trả về `DialogResult` của `ShowDialog()`.\n⚠️ Chi tiết quản lý bộ nhớ rất đáng chú ý: Ngược với suy nghĩ thông thường, Form mở bằng `Show()` sẽ tự động được gọi `Dispose()` khi người dùng nhấn nút `X` đóng lại; còn Form mở bằng **`ShowDialog()` KHÔNG tự động `Dispose()` khi đóng** (để code bên ngoài còn đọc được các thuộc tính dữ liệu người dùng vừa nhập trên dialog đó!), vì vậy chuẩn thực hành tốt nhất là bọc `using (var dlg = new LoginForm()) { if (dlg.ShowDialog() == DialogResult.OK) ... }`!",
    "bankId": "NET3-S008",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "Which of the following interactive event procedures are true?",
    "options": [
      "Delegate – User – Event handling – Update GUI",
      "User – Event object – Event handling – Update GUI",
      "User – Event handling – Event object – Update GUI",
      "Event object – Delegate – Event handling – User – Update GUI"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 9, câu 20.\n\n💡 Kiến thức cốt lõi (Chu trình Event-Driven GUI Programming trên slide bài giảng .NET DUT):\n1. **User**: Người dùng thực hiện hành động vật lý (nhấp chuột, gõ phím, chọn mục).\n2. **Event object**: Hệ điều hành & Control nhận thông điệp, đóng gói thành đối tượng sự kiện (`EventArgs`, `MouseEventArgs`...) và phát sự kiện thông qua Delegate đã đăng ký.\n3. **Event handling**: Phương thức xử lý sự kiện (`EventHandler`, ví dụ `btnSave_Click`) thực thi logic nghiệp vụ.\n4. **Update GUI**: Trạng thái kết quả mới được phản hồi cập nhật lại lên các điều khiển trên màn hình giao diện.\n✅ Giải thích đáp án đúng: Trình tự 4 bước chuẩn xác tuyệt đối là **`User – Event object – Event handling – Update GUI`**.\n⚠️ Bẫy thường gặp: Nhầm thứ tự giữa `Event object` và `Event handling` (phải hình thành đối tượng thông tin sự kiện `EventArgs` trước rồi mới truyền vào hàm `Event handling`).",
    "bankId": "NET3-S009",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 9,
      "questionNumber": "20"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1570,
    "questionText": "How should a ComboBox display FacultyName while exposing FacultyId as the selected value?",
    "options": [
      "Set DataSource, DisplayMember = \"FacultyName\" and ValueMember = \"FacultyId\".",
      "Set Text, Name and Tag instead.",
      "Set Items = dtFaculty and Checked = true.",
      "Call ShowDialog with the DataTable."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Data Binding cho `ComboBox` và `ListBox` trong đồ án & bài thi thực hành WinForms):\n- **`DataSource`**: nhận tập nguồn dữ liệu (`DataTable`, `DataView`, hoặc `List<Faculty>`).\n- **`DisplayMember`**: tên cột/thuộc tính dùng để **hiển thị văn bản** trên giao diện (`\"FacultyName\"`).\n- **`ValueMember`**: tên cột/thuộc tính giữ **giá trị khóa ngầm bên dưới** (`\"FacultyId\"`), lấy ra cực nhanh qua **`cboFaculty.SelectedValue`**!\n✅ Giải thích đáp án đúng: Bộ ba `DataSource` + `DisplayMember` + `ValueMember` (đọc bằng `SelectedValue`) là mẫu chuẩn mực nhất trong WinForms.\n⚠️ Mẹo thực chiến tránh bẫy sự kiện: Nếu bạn có gắn sự kiện `SelectedIndexChanged`, hãy gán `DisplayMember` và `ValueMember` **TRƯỚC KHI** gán `DataSource` — vì ngay khoảnh khắc gán `DataSource`, sự kiện `SelectedIndexChanged` sẽ bắn ngay lần đầu; nếu lúc đó `ValueMember` chưa gán thì `SelectedValue` sẽ trả về cả đối tượng `DataRowView` thay vì mã `int`!",
    "bankId": "NET3-S010",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "Which event is used to initialize variables and perform tasks before a Windows Form\nis displayed to the user?",
    "options": [
      "Shown",
      "Enter",
      "FormOpen",
      "Load"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 16, câu 37.\n\n💡 Kiến thức cốt lõi: Sự kiện **`Form.Load`** xảy ra sau khi handle cửa sổ được cấp phát nhưng **trước khi Form được vẽ hiển thị lần đầu tiên** ra màn hình người dùng.\n✅ Giải thích đáp án đúng: Khởi tạo biến và nạp dữ liệu trước khi Form hiển thị luôn đặt trong sự kiện **`Load`**.\n⚠️ Phân biệt sắc nét với `Shown`: Nếu bạn cần đặt con trỏ nhập liệu `txtSearch.Focus()` hoặc bật một popup chào mừng đè lên sau khi Form chính đã hiện rõ trên màn hình, khi đó mới dùng `Shown`!",
    "bankId": "NET3-S011",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 16,
      "questionNumber": "37"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "Which property of form to get or set the button control that will be clicked when\nthe user presses the Esc key?",
    "options": [
      "AbortButton",
      "AcceptButton",
      "CancelButton",
      "EscButton"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 3, câu 6.\n\n💡 Kiến thức cốt lõi: Lớp `System.Windows.Forms.Form` cung cấp sẵn hai thuộc tính kiểu `IButtonControl` cực kỳ tiện lợi cho trải nghiệm bàn phím:\n- **`AcceptButton`**: nút mặc định được nhấn khi người dùng ấn phím **`Enter`** ở bất kỳ ô nhập nào trên Form.\n- **`CancelButton`**: nút hủy được nhấn khi người dùng ấn phím **`Esc` (Escape)**.\n✅ Giải thích đáp án đúng: `Enter` ↔ **`AcceptButton`** và `Esc` ↔ **`CancelButton`**.\n⚠️ Bẫy thường gặp: Đề thi rất hay bịa ra các tên nghe có vẻ hợp lý nhưng KHÔNG hề tồn tại như `EscButton`, `EnterButton` hay `AbortButton`!",
    "bankId": "NET3-S012",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 3,
      "questionNumber": "6"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "Which of the following are possible values for the Checked property of a CheckBox\ncontrol?",
    "options": [
      "Checked / Unchecked",
      "Checked / NotChecked",
      "True / False",
      "Indeterminate"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 2, câu 4.\n\n💡 Kiến thức cốt lõi: Đọc thật kỹ tên thuộc tính mà đề bài hỏi trên `CheckBox`:\n- **`checkBox.Checked`**: có kiểu **`bool`** → chỉ có thể mang 2 giá trị **`true`** hoặc **`false`** (`True / False`).\n- **`checkBox.CheckState`**: có kiểu **`CheckState` enum** → mang 3 trạng thái `CheckState.Checked`, `CheckState.Unchecked`, và `CheckState.Indeterminate` (ô vuông nửa chọn khi `ThreeState = true`, lưu ý khi ở `Indeterminate` thì thuộc tính `Checked` vẫn trả về `true`!).\n✅ Giải thích đáp án đúng: Với câu hỏi *\"Which of the following are possible values for the `Checked` property of a `CheckBox` control?\"*, đáp án chuẩn xác là **`True / False`**.\n⚠️ Bẫy thường gặp: Thí sinh không đọc kỹ chữ `Checked property` (tưởng hỏi `CheckState`) nên khoanh nhầm vào `Checked / Unchecked` hoặc `Indeterminate`!",
    "bankId": "NET3-S013",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 2,
      "questionNumber": "4"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "What advanced control would you use to enter a Social Security number or telephone\nnumber?",
    "options": [
      "MaskedTextBox",
      "ListView",
      "OpenTextBox",
      "CheckListBox"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 12, câu 28.\n\n💡 Kiến thức cốt lõi: **`MaskedTextBox`** là điều khiển kế thừa mở rộng từ `TextBoxBase`, sử dụng thuộc tính **`Mask`** (ví dụ `\"(999) 000-0000\"`, trong đó `0` là chữ số bắt buộc, `9` là chữ số tùy chọn, `L` là chữ cái bắt buộc) để hướng dẫn trực quan và tự động chặn ký tự sai định dạng ngay lúc gõ.\n✅ Giải thích đáp án đúng: Nhập SĐT, SSN, mã bưu chính theo khuôn định dạng dùng **`MaskedTextBox`** (kèm sự kiện `MaskInputRejected` khi gõ sai).\n⚠️ Lưu ý: Thuộc tính `MaskCompleted` (kiểu `bool`) trên `MaskedTextBox` giúp kiểm tra ngay lập tức xem người dùng đã điền đủ toàn bộ các vị trí bắt buộc của mặt nạ hay chưa!",
    "bankId": "NET3-S014",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 12,
      "questionNumber": "28"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "What common Windows Forms container control is used to contain other controls but\nhas no inherent functionality?",
    "options": [
      "Panel",
      "Groupbox",
      "TabControl",
      "SplitContainer"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 18, câu 43.\n\n💡 Kiến thức cốt lõi (So sánh kinh điển `Panel` vs `GroupBox` trong WinForms):\n- **`Panel`**: khung chứa phẳng không có tiêu đề (`Caption`) hiển thị, **hỗ trợ cuộn `AutoScroll = true`** khi các control bên trong vượt quá kích thước khung.\n- **`GroupBox`**: khung chứa **có đường viền bao quanh kèm nhãn tiêu đề `Text`** ở góc trên trái (ví dụ *\"Giới tính\"* chứa các `RadioButton`), nhưng **không hỗ trợ thanh cuộn `AutoScroll`**.\n✅ Giải thích đáp án đúng: Container gom nhóm đơn thuần không có chức năng/tiêu đề hiển thị sẵn chính là **`Panel`**.\n⚠️ Điểm chung hữu ích: Cả `Panel` và `GroupBox` đều tạo vùng phân nhóm độc lập cho các `RadioButton` đặt bên trong nó, và khi đặt `panel.Enabled = false` hoặc `Visible = false`, toàn bộ các control con bên trong đều tự động khóa/ẩn theo!",
    "bankId": "NET3-S015",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 18,
      "questionNumber": "43"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "What is a system of menus and sub-menus for the user to navigate the\nfunctionality of your application?",
    "options": [
      "MenuStrip",
      "ToolStripContainer",
      "ContextMenuStrip",
      "ToolStrip"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 22, câu 10.\n\n💡 Kiến thức cốt lõi (Phân biệt họ điều khiển `*Strip` trong WinForms .NET 2.0+):\n- **`MenuStrip`**: thanh thực đơn chính & menu con điều hướng ứng dụng (File, Edit, View, Quản lý...), chứa `ToolStripMenuItem`, `ToolStripSeparator`, `ToolStripComboBox`, `ToolStripTextBox`.\n- **`ContextMenuStrip`**: thực đơn ngữ cảnh bật lên tại vị trí con trỏ khi người dùng **nhấp chuột phải** vào một control (gán qua `control.ContextMenuStrip`).\n- **`ToolStrip`**: thanh công cụ chứa các nút biểu tượng thao tác nhanh (Save, Print, Undo).\n- **`StatusStrip`**: thanh trạng thái nằm dưới đáy cửa sổ hiển thị thông tin tóm tắt hoặc tiến độ.\n✅ Giải thích đáp án đúng: Hệ thống menus & sub-menus điều hướng chính của ứng dụng là **`MenuStrip`**.\n⚠️ Đính chính dữ liệu cũ: Trong bộ JSON cũ chưa kiểm duyệt (`Order 260`), câu hỏi này từng bị map nhầm sang `ContextMenuStrip`; đáp án chuẩn xác của Microsoft là **`MenuStrip`**!",
    "bankId": "NET3-S016",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 22,
      "questionNumber": "10"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "Which pair of Form events can recur when the user switches between windows?",
    "options": [
      "Load and Load",
      "Activated and Deactivate",
      "Shown and Shown",
      "FormClosed and FormClosed"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong vòng đời của một thể hiện `Form`:\n- Các sự kiện **chỉ xảy ra đúng 1 lần**: `Load`, `Shown`, `FormClosed` (riêng `FormClosing` chỉ có thể lặp lại nếu lần trước ta chặn đóng bằng `e.Cancel = true`).\n- Các sự kiện **xảy ra nhiều lần bình thường**: **`Activated`** (khi người dùng click quay lại cửa sổ hoặc `Alt+Tab` vào Form) và **`Deactivate`** (khi người dùng click ra ngoài sang ứng dụng khác hoặc sang một Form khác).\n✅ Giải thích đáp án đúng: Cả `Activated` và `Deactivate` đều xảy ra nhiều lần trên Main Window (trong đề thi trắc nghiệm một lựa chọn, nếu cả hai xuất hiện riêng lẻ thì `Activated` / `Deactivate` là nhóm sự kiện lặp lại khi đổi focus cửa sổ).\n⚠️ Lưu ý: Khi chuyển focus giữa các control *bên trong cùng một Form* (ví dụ từ `txtName` sang `txtAge`), sự kiện kích hoạt là `Control.Enter` và `Control.Leave`, chứ `Form.Activated` không bắn lại.",
    "bankId": "NET3-S017",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "Which control provides a prebuilt file dialog for opening files in the file system?",
    "options": [
      "TreeView",
      "FileViewer",
      "FileDialog",
      "OpenFileDialog"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 3, câu 8.\n\n💡 Kiến thức cốt lõi: Trong `System.Windows.Forms`, **`FileDialog`** là một **`abstract class`** chứa các thuộc tính chung như `Filter` (ví dụ `\"Excel Files (*.xlsx)|*.xlsx|All Files (*.*)|*.*\"`), `InitialDirectory`, `Title`, `FileName`, `FileNames`.\n✅ Giải thích đáp án đúng: Để mở tập tin ta dùng lớp con cụ thể **`OpenFileDialog`** (hỗ trợ thêm `Multiselect = true`), còn để chọn nơi lưu tập tin mới ta dùng **`SaveFileDialog`**.\n⚠️ Bẫy rất hay gặp trong đề thi giữa kỳ DUT: Đề đưa cả `A. FileDialog` và `D. OpenFileDialog` vào 4 phương án — nhớ chọn **`OpenFileDialog`** vì `FileDialog` là `abstract` không thể khởi tạo trực tiếp!",
    "bankId": "NET3-S018",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 3,
      "questionNumber": "8"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "How do CheckBox and RadioButton selections differ within the same container?",
    "options": [
      "RadioButtons allow all selections; CheckBoxes are mutually exclusive.",
      "Both allow only one selection across the entire form.",
      "CheckBoxes are independent; RadioButtons are mutually exclusive by default.",
      "CheckBox displays only pictures; RadioButton accepts multiline text."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`CheckBox` (Hộp kiểm vuông)**: đại diện cho các tùy chọn **độc lập (independent options)** bật/tắt riêng lẻ (ví dụ sở thích: `[x] Đọc sách`, `[x] Nghe nhạc`, `[ ] Du lịch`).\n- **`RadioButton` (Nút chọn tròn)**: đại diện cho các lựa chọn **loại trừ lẫn nhau (mutually exclusive options)** trong cùng một container (`Form`, `GroupBox` hoặc `Panel`) — chọn một nút sẽ tự động tắt các nút còn lại trong cùng container đó.\n✅ Giải thích đáp án đúng: Muốn có 2 câu hỏi trắc nghiệm độc lập dùng `RadioButton` trên cùng 1 Form (ví dụ nhóm \"Giới tính\" và nhóm \"Ca học\"), ta chỉ cần đặt mỗi nhóm vào một `GroupBox` hoặc `Panel` riêng!\n⚠️ Lưu ý: Cả `CheckBox` và `RadioButton` đều kích hoạt sự kiện `CheckedChanged` mỗi khi trạng thái `.Checked` thay đổi.",
    "bankId": "NET3-S019",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "What is SelectedIndex when no ListBox or ComboBox item is selected?",
    "options": [
      "0",
      "NullReferenceException",
      "false",
      "-1"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Bộ thuộc tính truy xuất lựa chọn trên `ListBox` / `ComboBox` cực hay hỏi trong đề thi DUT):\n- **`SelectedIndex`** (kiểu `int`): trả về vị trí chỉ số (0-based: `0, 1, 2...`) của mục đang được chọn; nếu **chưa chọn mục nào** thì trả về **`-1`**! (Bạn cũng có thể gán `listBox1.SelectedIndex = -1;` bằng code để xóa lựa chọn hiện tại).\n- **`SelectedItem`** (kiểu `object`): trả về chính đối tượng dữ liệu của mục đang chọn (`null` nếu chưa chọn).\n- **`Items.Count`**: tổng số mục hiện có trong danh sách.\n✅ Giải thích đáp án đúng: Chỉ số bắt đầu từ `0`, và trạng thái chưa chọn mục nào luôn là **`-1`**.\n⚠️ Bẫy thường gặp: Viết `listBox1.Items[listBox1.SelectedIndex]` mà quên kiểm tra `if (listBox1.SelectedIndex != -1)` sẽ gây lỗi `ArgumentOutOfRangeException` khi người dùng chưa click chọn dòng nào!",
    "bankId": "NET3-S020",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1330,
    "questionText": "The pointer enters a control, pauses long enough to hover, then presses and releases a mouse button. Which event order matches these actions?",
    "options": [
      "MouseEnter, MouseHover, MouseDown, MouseUp",
      "MouseUp, then MouseDown",
      "MouseLeave on entering the control",
      "KeyPress for every mouse action"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Các sự kiện chuột chuẩn trong WinForms):\n- **`MouseEnter`** / **`MouseLeave`**: con trỏ chuột đi vào / rời khỏi vùng biên của control.\n- **`MouseMove`** (`MouseEventArgs`): con trỏ di chuyển bên trong control (cung cấp tọa độ `e.X`, `e.Y`).\n- **`MouseHover`**: con trỏ đặt dừng yên trên vùng control trong khoảng hover-time của hệ thống.\n- **`MouseDown`** (`MouseEventArgs`): nhấn nút chuột xuống (kiểm tra `e.Button == MouseButtons.Left` hoặc `Right`).\n- **`MouseUp`** (`MouseEventArgs`): **nhả nút chuột ra** (câu hỏi đề thi giữa kỳ DUT: *\"Which event occurs when the mouse pointer is over the control and a mouse button is released?\"* → **`MouseUp`**!).\n✅ Giải thích đáp án đúng: Mô tả đúng trình tự tự nhiên và vai trò chính xác của từng sự kiện chuột.\n⚠️ Lưu ý câu chữ đề cũ (`CK#38`): Nếu câu hỏi tiếng Anh hỏi sự kiện tiêu điểm đầu vào tổng quát (*\"input focus enters the control\"* với các đáp án `KeyPress, Click, Leave, Enter`) thì đối xứng với `Leave` là **`Enter`**; còn nếu hỏi riêng con trỏ chuột đặt lên vùng control thì là `MouseEnter` / `MouseHover`.",
    "bankId": "NET3-S021",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1320,
    "questionText": "Which DataGridView properties specify a bound source and a table within a DataSet?",
    "options": [
      "Text and PasswordChar",
      "DataSource and DataMember",
      "Filter and Text",
      "Data binding is not supported."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`DataGridView`** là điều khiển hiển thị dữ liệu dạng bảng mạnh nhất của WinForms:\n- Cách 1 (phổ biến nhất): gán trực tiếp 1 bảng hoặc danh sách `dgvStudents.DataSource = dtStudents;` (hoặc `context.Students.ToList()`). Mặc định `AutoGenerateColumns = true` sẽ tự sinh các cột tương ứng!\n- Cách 2: nếu gán cả `DataSet` nhiều bảng `dgvStudents.DataSource = myDataSet;`, ta thiết lập thêm **`dgvStudents.DataMember = \"Students\";`** để chỉ rõ bảng cần hiển thị.\n✅ Giải thích đáp án đúng: Bộ đôi **`DataSource`** và **`DataMember`** là kiến thức trọng tâm kết nối WinForms với ADO.NET / EF.\n⚠️ Mẹo thực hành: Khi muốn tự định nghĩa tiêu đề cột tiếng Việt (\"Mã SV\", \"Họ và tên\") trên Designer mà không bị sinh trùng thêm cột tiếng Anh từ DB, hãy đặt `dgv.AutoGenerateColumns = false;` và ánh xạ từng cột qua thuộc tính `DataPropertyName`!",
    "bankId": "NET3-S022",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1310,
    "questionText": "Which of the following is the incorrect way to add a control to a form at design\ntime?",
    "options": [
      "Select a control in the Toolbox and draw the form with the mouse",
      "Select a control in the Toolbox then press Enter key",
      "Select the control in the PropertiesBox and drag it to the form",
      "Double-click the control in the Toolbox"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 47, câu 2.\n\n💡 Kiến thức cốt lõi (Phân biệt 3 cửa sổ công cụ nền tảng trong Visual Studio IDE):\n- **`Toolbox` (`Ctrl + Alt + X`)**: kho chứa các điều khiển (`Button`, `TextBox`, `DataGridView`, `Timer`...) để **kéo-thả (drag & drop)** lên Windows Form Designer.\n- **`Properties Window` (`F4`)**: chỉnh sửa giá trị các thuộc tính (Properties) và gắn hàm sự kiện (Events - tab tia sét) của thành phần đang được chọn.\n- **`Solution Explorer` (`Ctrl + Alt + L`)**: quản lý cây thư mục Solution, Projects, References và các tệp mã nguồn `.cs`.\n✅ Giải thích đáp án đúng: Bạn chỉ có thể kéo control từ **`Toolbox`**, hoàn toàn **KHÔNG THỂ kéo control mới từ `Properties window`**!\n⚠️ Lưu ý: Đây là câu hỏi trắc nghiệm thực tế trong đề giữa kỳ .NET DUT (*\"Which of the following CANNOT be done using the Properties window? -> Dragging a control onto a form\"*).",
    "bankId": "NET3-S023",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 47,
      "questionNumber": "2"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1300,
    "questionText": "How does System.Windows.Forms.Timer operate?",
    "options": [
      "It raises Click on a remote server; Interval is in minutes.",
      "It freezes the UI for the entire interval.",
      "It raises Tick on the UI thread; Interval is measured in milliseconds.",
      "It runs only when Enabled is false; Interval is in hours."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khác với `System.Timers.Timer` hay `System.Threading.Timer` (chạy trên luồng nền ThreadPool), **`System.Windows.Forms.Timer`** được tối ưu riêng cho ứng dụng WinForms đơn luồng UI: nó gửi thông điệp `WM_TIMER` vào hàng đợi thông điệp cửa sổ nên sự kiện **`Tick` chạy trực tiếp trên UI Thread**, cho phép bạn cập nhật `lblClock.Text = DateTime.Now.ToString(\"HH:mm:ss\");` hoàn toàn an toàn không bao giờ bị lỗi Cross-thread!\n✅ Giải thích đáp án đúng: Sự kiện là **`Tick`**, bật chạy bằng `Enabled = true` (hoặc `timer1.Start()`), và `Interval` tính bằng **mili-giây (`1000 ms = 1 s`, mặc định `100 ms`)**.\n⚠️ Bẫy thường gặp: Muốn tạm dừng UI mà không đóng băng cửa sổ trong WinForms, hãy dùng `Timer` hoặc `await Task.Delay(1000);` chứ tuyệt đối tránh gọi `Thread.Sleep(...)` trên UI Thread!",
    "bankId": "NET3-S024",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1290,
    "questionText": "Which ComboBox setting prevents typing arbitrary text?",
    "options": [
      "DropDownStyle = ComboBoxStyle.DropDown",
      "DropDownStyle = ComboBoxStyle.Simple",
      "ReadOnly = true",
      "DropDownStyle = ComboBoxStyle.DropDownList"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Điều khiển `ComboBox` là sự kết hợp giữa một `TextBox` và một `ListBox` thả xuống, có 3 chế độ `DropDownStyle`:\n- `ComboBoxStyle.DropDown` (mặc định): danh sách thả xuống khi bấm mũi tên, nhưng phần ô phía trên **vẫn cho phép người dùng gõ chữ tùy ý**.\n- **`ComboBoxStyle.DropDownList`**: khóa phần gõ tự do, **chỉ cho phép chọn đúng các mục có sẵn** trong danh sách thả xuống (chế độ chuẩn dùng cho chọn Khoa, Lớp, Vai trò, Tỉnh/Thành!).\n- `ComboBoxStyle.Simple`: hiển thị luôn cả ô gõ chữ và khung danh sách bên dưới không cần bấm mũi tên.\n✅ Giải thích đáp án đúng: Chặn gõ tùy ý trên `ComboBox` phải dùng **`ComboBoxStyle.DropDownList`**.\n⚠️ Bẫy cực hay gặp khi code thực hành: `ComboBox` **KHÔNG CÓ** thuộc tính `.ReadOnly` như `TextBox`! Ai viết `cboRole.ReadOnly = true;` sẽ bị lỗi biên dịch ngay!",
    "bankId": "NET3-S025",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1280,
    "questionText": "What is ErrorProvider commonly used for?",
    "options": [
      "Displaying an error icon and tooltip beside invalid input",
      "Fixing C# compilation errors",
      "Backing up SQL Server on every Backspace",
      "Replacing all exception handling in the DAL"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khi kiểm tra dữ liệu biểu mẫu WinForms (ví dụ tên không được rỗng, email sai định dạng), việc bật liên tục `MessageBox.Show` gây trải nghiệm người dùng rất tệ. Thành phần **`ErrorProvider`** cho phép gọi `errorProvider1.SetError(txtEmail, \"Email không hợp lệ!\");` để gắn icon chấm than đỏ ngay sát cạnh `txtEmail` (và xóa lỗi bằng `errorProvider1.SetError(txtEmail, \"\");` hoặc `.Clear()`).\n✅ Giải thích đáp án đúng: `ErrorProvider` kết hợp sự kiện `Validating` (có `CancelEventArgs e.Cancel = true` giữ focus nếu cần) là chuẩn xác thực giao diện trên WinForms.\n⚠️ Mẹo đi kèm rất thực tế: Khi dùng `e.Cancel = true` trong sự kiện `Validating`, để người dùng vẫn bấm được nút \"Hủy / Thoát\" mà không bị kẹt ở ô đang lỗi, hãy đặt thuộc tính **`btnCancel.CausesValidation = false;`** trên nút Hủy!",
    "bankId": "NET3-S026",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1270,
    "questionText": "What do STAThread, EnableVisualStyles and Application.Run do in a traditional WinForms entry point?",
    "options": [
      "Compile the form to HTML and exit.",
      "Configure the COM apartment, enable visual styles and start the application message loop.",
      "Start 64 rendering threads and remove the need for a message loop.",
      "Only configure SQL Server connectivity."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Giải phẫu hàm `Main` của ứng dụng WinForms):\n- **`[STAThread]` (Single-Threaded Apartment)**: bắt buộc cho WinForms để các thành phần dựa trên COM như `OpenFileDialog`, `SaveFileDialog`, `Clipboard`, Drag-and-Drop hoạt động không bị lỗi `ThreadStateException`!\n- **`Application.EnableVisualStyles()`**: áp dụng theme giao diện hiện đại của hệ điều hành Windows cho các nút bấm, thanh tiến trình.\n- **`Application.Run(new MainForm())`**: hiển thị `MainForm` và bắt đầu **Windows Message Loop** lắng nghe chuột/bàn phím trên luồng hiện tại cho tới khi `MainForm` đóng thì chương trình mới kết thúc.\n✅ Giải thích đáp án đúng: Câu hỏi đề thi giữa kỳ DUT cũng hỏi trực tiếp *\"Which method starts a standard application message loop on the current thread and makes the specified form visible?\"* → **`Application.Run`**!\n⚠️ Bẫy thường gặp: Nếu trong `Main()` bạn chỉ viết `new MainForm().Show();` mà KHÔNG gọi `Application.Run(...)`, cửa sổ chỉ chớp lên 1 phần nghìn giây rồi hàm `Main` kết thúc làm tắt luôn toàn bộ chương trình!",
    "bankId": "NET3-S027",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "What application supports all standard Windows application User Interface\nelements?",
    "options": [
      "DLL Forms",
      "Windows controllers",
      "WinForms",
      "Window boxes"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 2, câu 3.\n\n💡 Kiến thức cốt lõi: **Windows Forms (WinForms)** thuộc không gian tên `System.Windows.Forms` là nền tảng GUI hướng sự kiện trên Desktop của .NET cung cấp trọn bộ các phần tử giao diện chuẩn của Windows (Forms, Buttons, TextBoxes, Menus, Dialogs, DataGridView...).\n✅ Giải thích đáp án đúng: Đáp án chính xác là **WinForms** (3 phương án còn lại là các tên hư cấu gây nhiễu trong đề thi).\n⚠️ Lưu ý: Trên .NET hiện đại (.NET 6/8/10), WinForms vẫn tiếp tục được Microsoft duy trì chính thức cho phát triển ứng dụng Desktop Windows cùng với WPF và WinUI.",
    "bankId": "NET3-S028",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 2,
      "questionNumber": "3"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which Windows Forms application window shows the hierarchical view of all\nfiles and folders?",
    "options": [
      "Program.cs",
      "Solution Explorer window",
      "Windows Form Designer",
      "Properties window"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 4, câu 12.\n\n💡 Kiến thức cốt lõi: **`Solution Explorer`** hiển thị sơ đồ phân cấp từ cấp `Solution` (`.sln`) xuống từng `Project` (`.csproj`), `Dependencies/References`, thư mục và các tập tin `.cs`, `.Designer.cs`, `App.config`...\n✅ Giải thích đáp án đúng: Quản lý cây phân cấp tệp và dự án là **`Solution Explorer window`**.\n⚠️ Mẹo phân biệt nhanh với câu kế tiếp: **Xem cây thư mục/tệp dự án** → `Solution Explorer`; **Sửa giá trị thuộc tính của Form/Control** → `Properties window`!",
    "bankId": "NET3-S029",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 4,
      "questionNumber": "12"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "Which window is used to modify values for various solutions, project forms, and\ncontrols?",
    "options": [
      "Solution Explorer window",
      "Program.cs",
      "Properties window",
      "Windows Form Designer"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 9, câu 19.\n\n💡 Kiến thức cốt lõi: **`Properties window`** liệt kê toàn bộ các thuộc tính thiết kế (Design-time properties) và danh sách sự kiện (Events) của bất kỳ đối tượng nào đang được click chọn trên Form Designer hoặc trong Solution Explorer.\n✅ Giải thích đáp án đúng: Sửa giá trị thuộc tính cho solutions, project forms và controls là **`Properties window`**.\n⚠️ Lưu ý thực hành: Mọi thay đổi bạn chỉnh trong `Properties window` đều được Visual Studio tự động sinh thành các dòng lệnh C# bên trong phương thức `InitializeComponent()` của tệp `*.Designer.cs`!",
    "bankId": "NET3-S030",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 9,
      "questionNumber": "19"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "Which basic input control is a read-only text area that provides information to\nthe user?",
    "options": [
      "ListBox",
      "Anchor",
      "Label",
      "Textbox"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 20, câu 16.\n\n💡 Kiến thức cốt lõi: **`Label`** dùng để hiển thị văn bản mô tả hoặc chú thích chỉ đọc trên biểu mẫu (người dùng không thể đặt con trỏ gõ chữ vào `Label`, nhưng mã C# vẫn thay đổi nội dung động dễ dàng qua `lblMessage.Text = \"...\";`).\n✅ Giải thích đáp án đúng: Hiển thị văn bản chỉ đọc dùng **`Label`**.\n⚠️ Mở rộng nhỏ: Khi cần hiển thị văn bản dạng đường dẫn siêu liên kết có gạch chân bấm được như trên web, WinForms cung cấp điều khiển con kế thừa từ `Label` là **`LinkLabel`**.",
    "bankId": "NET3-S031",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 20,
      "questionNumber": "16"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "Which of the following statements correctly describes ComboBoxes?",
    "options": [
      "Only allow data input by textbox",
      "Allow to select one or more objects from ListBox",
      "It displays a text box combined with a ListBox",
      "No drop down list"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 27, câu 3.\n\n💡 Kiến thức cốt lõi: Tên gọi **`ComboBox`** (Combination Box) xuất phát đúng từ việc kết hợp một **`TextBox`** (hiển thị mục hiện hành hoặc cho phép gõ tìm nhanh) với một **`ListBox`** thả xuống (tiết kiệm diện tích màn hình Form).\n✅ Giải thích đáp án đúng: *\"A `TextBox` combined with a `ListBox`\"* là định nghĩa chuẩn trong tài liệu Microsoft Docs và đề thi DUT.\n⚠️ Lưu ý: Sự kiện thông dụng nhất khi người dùng chọn đổi một mục khác trong `ComboBox` là **`SelectedIndexChanged`**.",
    "bankId": "NET3-S032",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 27,
      "questionNumber": "3"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1105,
    "questionText": "Which advanced input control generates a hierarchical view of information\nsimilar to a file structure?",
    "options": [
      "CheckListBox",
      "ListView",
      "MaskedTextBox",
      "TreeView"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 47, câu 8.\n\n💡 Kiến thức cốt lõi: **`TreeView`** hiển thị cấu trúc phân cấp gồm các đối tượng **`TreeNode`** có thể thu gọn (collapse) hoặc mở rộng (expand) dấu `+`/`-`. Mỗi `TreeNode` lại sở hữu thuộc tính `.Nodes` riêng để chứa các nhánh con sâu vô hạn tầng.\n✅ Giải thích đáp án đúng: Hiển thị cấu trúc cây phân cấp giống hệ thống thư mục tệp tin là **`TreeView`** (thường kết hợp đôi với `ListView` ở khung bên phải để hiển thị chi tiết các tệp trong thư mục đang chọn).\n⚠️ Sự kiện hay dùng: Khi người dùng chọn một nút trên cây `TreeView`, ta bắt sự kiện **`AfterSelect`** và đọc nút đang chọn qua `treeView1.SelectedNode`.",
    "bankId": "NET3-S033",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 47,
      "questionNumber": "8"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1100,
    "questionText": "Which TextBox properties enable multiline input and mask password characters, respectively?",
    "options": [
      "AutoSize and TabIndex",
      "Checked and SelectedIndex",
      "Multiline and PasswordChar",
      "IsMdiContainer and MdiParent"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Các thuộc tính trọng tâm của `TextBox` trong WinForms):\n- **`Multiline = true`**: cho phép ô văn bản kéo giãn chiều cao và xuống dòng (kết hợp `ScrollBars = ScrollBars.Vertical` để hiện thanh cuộn dọc, và `WordWrap = true` tự ngắt dòng).\n- **`PasswordChar = '*'`** hoặc **`UseSystemPasswordChar = true`**: ẩn ký tự hiển thị trên màn hình cho ô nhập mật khẩu trong khi thuộc tính `.Text` vẫn giữ nguyên chuỗi mật khẩu thật để kiểm tra đăng nhập.\n- **`ReadOnly = true`**: cho phép người dùng bôi đen copy văn bản nhưng không sửa được (khác với `Enabled = false` làm mờ xám và không cho copy!).\n✅ Giải thích đáp án đúng: `Multiline = true` cho nhiều dòng và `PasswordChar` / `UseSystemPasswordChar` cho ô mật khẩu.\n⚠️ Lưu ý: Chế độ che mật khẩu `PasswordChar` mặc định chỉ hoạt động trên `TextBox` một dòng (`Multiline = false`).",
    "bankId": "NET3-S034",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1095,
    "questionText": "Which call displays a confirmation dialog with Yes and No buttons?",
    "options": [
      "Console.ReadLine(\"Delete record?\", \"Confirm\", MessageBoxButtons.YesNo, MessageBoxIcon.Question)",
      "Application.Exit(\"Delete record?\", \"Confirm\", MessageBoxButtons.YesNo, MessageBoxIcon.Question)",
      "Environment.Exit(\"Delete record?\", \"Confirm\", MessageBoxButtons.YesNo, MessageBoxIcon.Question)",
      "MessageBox.Show(\"Delete record?\", \"Confirm\", MessageBoxButtons.YesNo, MessageBoxIcon.Question)"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Lớp **`MessageBox`** trong `System.Windows.Forms` không khởi tạo bằng `new` mà gọi trực tiếp qua các bản nạp chồng của phương thức tĩnh **`MessageBox.Show(...)`**, trả về kiểu **`DialogResult`** (`DialogResult.OK`, `Cancel`, `Yes`, `No`, `Retry`...).\n✅ Giải thích đáp án đúng: `if (MessageBox.Show(..., MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes) { ... }` là đoạn mã xác nhận thao tác xóa kinh điển trong mọi bài thực hành WinForms.\n⚠️ Lưu ý thứ tự tham số nạp chồng của `MessageBox.Show`: `(string text, string caption, MessageBoxButtons buttons, MessageBoxIcon icon)` — nội dung thông báo đứng trước, tiêu đề thanh cửa sổ đứng thứ hai!",
    "bankId": "NET3-S035",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1090,
    "questionText": "Which control displays images and supports PictureBoxSizeMode.Zoom?",
    "options": [
      "PictureBox",
      "NumericUpDown",
      "DateTimePicker",
      "RichTextBox"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`PictureBox`** chuyên hiển thị hình ảnh trên biểu mẫu thông qua thuộc tính `Image` (ví dụ `picAvatar.Image = Image.FromFile(path);`) hoặc `ImageLocation`, và điều chỉnh chế độ khung ảnh bằng **`SizeMode`** (`Normal`, `StretchImage` kéo khít khung dễ méo tỷ lệ, `AutoSize`, `CenterImage`, **`Zoom`** co giãn vừa khung giữ nguyên tỷ lệ chuẩn!).\n✅ Giải thích đáp án đúng: Hiển thị ảnh sản phẩm / ảnh đại diện sinh viên trên WinForms dùng **`PictureBox`**.\n⚠️ Mẹo tránh khóa file ảnh trên ổ đĩa: `Image.FromFile(path)` giữ khóa đọc file gốc cho tới khi `Image` được `Dispose`; nếu cần xóa/ghi đè file ảnh ngay sau khi hiển thị, hãy nạp qua `MemoryStream` hoặc dùng `pic.Load(path)`!",
    "bankId": "NET3-S036",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1085,
    "questionText": "How do Dock and Anchor differ?",
    "options": [
      "Dock hides a control; Anchor changes its font.",
      "Dock attaches a control to an edge or fills its parent; Anchor preserves distances to selected parent edges.",
      "Dock applies only to local variables; Anchor connects to SQL Server.",
      "Both prevent the form from being resized."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Hai công cụ Responsive Layout nền tảng của WinForms):\n- **`Dock`**: neo dính sát rìa container — ví dụ `MenuStrip` mặc định `Dock = DockStyle.Top`, `StatusStrip` mặc định `Dock = DockStyle.Bottom`, và `DataGridView` ở giữa đặt `Dock = DockStyle.Fill` để tự động lấp đầy toàn bộ diện tích còn lại!\n- **`Anchor`** (mặc định `Top | Left`): giữ khoảng cách từ control tới rìa Form — ví dụ nút \"Lưu\" ở góc dưới phải đặt `Anchor = Bottom | Right` sẽ luôn trượt theo góc dưới phải; ô tìm kiếm đặt `Anchor = Top | Left | Right` sẽ tự kéo dài chiều ngang khi phóng to Form!\n✅ Giải thích đáp án đúng: Phân biệt rõ ràng cơ chế ép sát cạnh (`Dock`) so với giữ khoảng cách biên (`Anchor`).\n⚠️ Lưu ý: Hai thuộc tính `Dock` và `Anchor` loại trừ nhau — khi bạn đặt `Dock` khác `None`, WinForms sẽ tự động đưa `Anchor` về mặc định.",
    "bankId": "NET3-S037",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1080,
    "questionText": "Which control provides a calendar-based date selector and a DateTime Value?",
    "options": [
      "TrackBar",
      "ColorDialog",
      "DateTimePicker",
      "Splitter"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`DateTimePicker`** cho phép chọn ngày giờ tiện lợi qua lịch popup, lấy giá trị trực tiếp kiểu `DateTime` qua **`dtpBirthDate.Value`** (không cần `DateTime.Parse` chuỗi thủ công!) và tùy biến định dạng hiển thị tiếng Việt `dd/MM/yyyy` bằng cách đặt `Format = DateTimePickerFormat.Custom` và `CustomFormat = \"dd/MM/yyyy\"`.\n✅ Giải thích đáp án đúng: Chọn ngày tháng qua lịch thả xuống và đọc `.Value` là **`DateTimePicker`** (ngoài ra còn có `MonthCalendar` nếu muốn hiển thị nguyên tờ lịch mở sẵn trên Form).\n⚠️ Lưu ý: Sự kiện kích hoạt khi người dùng đổi ngày trên `DateTimePicker` là **`ValueChanged`**.",
    "bankId": "NET3-S038",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1075,
    "questionText": "Which control accepts numeric input using increment and decrement buttons?",
    "options": [
      "CheckBox",
      "PictureBox",
      "SaveFileDialog",
      "NumericUpDown"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`NumericUpDown`** (Spin box) chuyên dùng cho dữ liệu số có chặn biên `Minimum` (ví dụ `0`), `Maximum` (ví dụ `10`), bước nhảy `Increment` và số chữ số thập phân `DecimalPlaces`.\n✅ Giải thích đáp án đúng: `NumericUpDown` giúp loại bỏ hoàn toàn công sức viết code chặn người dùng gõ chữ cái vào ô số. Lưu ý thuộc tính **`numScore.Value`** có kiểu **`decimal`**, nên nếu cần gán sang `int` ta ép kiểu tường minh `int qty = (int)numQuantity.Value;`.\n⚠️ Bẫy nhỏ khi gán code: Nếu gán `num.Value = 150;` trong khi `num.Maximum` mặc định đang là `100`, WinForms sẽ ném `ArgumentOutOfRangeException` — hãy thiết lập `Minimum`/`Maximum` trước khi gán `Value`!",
    "bankId": "NET3-S039",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1070,
    "questionText": "Which property determines keyboard Tab order?",
    "options": [
      "TabIndex",
      "ZIndex",
      "SelectedIndex",
      "MaxLength"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mỗi khi người dùng nhấn phím `Tab`, tiêu điểm (focus) trên Form di chuyển lần lượt theo thứ tự tăng dần của thuộc tính **`TabIndex`** (`0 → 1 → 2 → ...`) đối với các control đang hiển thị, `Enabled = true` và có **`TabStop = true`** (nhấn `Shift + Tab` để lùi ngược lại).\n✅ Giải thích đáp án đúng: Quy định thứ tự nhấn phím `Tab` trên Form là **`TabIndex`**.\n⚠️ Mẹo thiết kế nhanh trên Visual Studio: Trên Form Designer, chọn menu **View → Tab Order**, Visual Studio sẽ hiện ô số trên từng control để bạn chỉ cần click chuột lần lượt từ trên xuống dưới là đánh số `TabIndex` chuẩn toàn bộ Form trong 5 giây!",
    "bankId": "NET3-S040",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1065,
    "questionText": "Which dialogs select a color and a font, respectively?",
    "options": [
      "OpenFileDialog and PrintDialog",
      "ColorDialog and FontDialog",
      "ProgressBar and StatusStrip",
      "FolderBrowserDialog for both"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Bộ 5 Common Dialogs chuẩn của WinForms cần nhớ):\n1. `OpenFileDialog`: chọn mở tệp tin (`.FileName`).\n2. `SaveFileDialog`: chọn nơi lưu tệp tin (`.FileName`).\n3. `FolderBrowserDialog`: chọn đường dẫn thư mục (`.SelectedPath`).\n4. **`ColorDialog`**: bảng chọn màu (`.Color`, ví dụ `txtNote.ForeColor = colorDlg.Color;`).\n5. **`FontDialog`**: bảng chọn phông/cỡ chữ (`.Font`, ví dụ `txtNote.Font = fontDlg.Font;`).\n✅ Giải thích đáp án đúng: Chọn màu dùng **`ColorDialog`** và chọn phông chữ dùng **`FontDialog`** (tất cả đều mở bằng `.ShowDialog() == DialogResult.OK`).\n⚠️ Lưu ý: Khi kéo các Dialog hoặc `Timer`, `ErrorProvider`, `ToolTip` vào Form Designer, chúng xuất hiện ở thanh khay **Component Tray** phía dưới chân Designer vì chúng không phải là control hiển thị cố định trên mặt Form.",
    "bankId": "NET3-S041",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1060,
    "questionText": "Which Button event is normally raised when the button is activated?",
    "options": [
      "TextChanged",
      "Scroll",
      "Click",
      "FormClosed"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mỗi điều khiển WinForms có một **sự kiện mặc định (Default Event)** sẽ tự động được Visual Studio sinh hàm xử lý khi bạn nhấp đúp (double-click) vào điều khiển đó trên Form Designer:\n- `Form` → `Load`\n- **`Button`** → **`Click`**\n- `TextBox` → `TextChanged`\n- `CheckBox` / `RadioButton` → `CheckedChanged`\n- `ComboBox` / `ListBox` → `SelectedIndexChanged`\n- `Timer` → `Tick`\n✅ Giải thích đáp án đúng: Sự kiện mặc định của `Button` là **`Click`**.\n⚠️ Mẹo thực hành: Luôn đặt tên `Name` có ý nghĩa cho Button (ví dụ `btnSave`, `btnCancel`) **TRƯỚC KHI** nhấp đúp vào nút để hàm sinh ra mang tên đẹp `btnSave_Click` thay vì `button1_Click`!",
    "bankId": "NET3-S042",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1055,
    "questionText": "How do Enabled = false and Visible = false differ?",
    "options": [
      "Disabled controls are permanently deleted.",
      "Invisible controls remain clickable on screen.",
      "The two properties have identical behavior.",
      "Disabled controls remain visible but cannot be used; invisible controls are hidden."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`Enabled = false`** (hoặc `.Enabled`): điều khiển vẫn hiện diện đúng vị trí trên bố cục giao diện nhưng chuyển sang trạng thái mờ vô hiệu (grayed out / disabled) để người dùng biết tính năng tồn tại nhưng chưa đủ điều kiện bấm (ví dụ chưa chọn dòng nào trên bảng nên nút \"Xóa\" tạm mờ).\n- **`Visible = false`** (tương đương gọi `btnDelete.Hide()`, bật lại bằng `Visible = true` hoặc `Show()`): ẩn hoàn toàn điều khiển khỏi màn hình (ví dụ ẩn nút \"Quản trị hệ thống\" khi tài khoản đăng nhập chỉ là Sinh viên).\n✅ Giải thích đáp án đúng: Phân biệt rõ trạng thái vô hiệu hóa làm mờ (`Enabled = false`) và ẩn khỏi giao diện (`Visible = false`).\n⚠️ Lưu ý bảo mật: Khi phân quyền cho vai trò thường, ngoài việc ẩn nút trên giao diện (`Visible = false`), ở tầng `BLL` / Server vẫn luôn phải kiểm tra quyền thực tế của người dùng!",
    "bankId": "NET3-S043",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1050,
    "questionText": "Which call requests that a Windows Forms application close all application windows and message loops?",
    "options": [
      "Application.Exit()",
      "this.Hide()",
      "this.Text = \"\"",
      "Console.Clear()"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`this.Close()`**: đóng biểu mẫu hiện tại (kích hoạt `FormClosing` → `FormClosed`). Nếu biểu mẫu đó chính là `MainForm` truyền vào `Application.Run(new MainForm())`, chương trình sẽ kết thúc; nhưng nếu `MainForm` chỉ đang bị `Hide()` ở màn hình Login thì đóng Form con bằng `this.Close()` sẽ để lại tiến trình chạy ngầm không tắt!\n- **`Application.Exit()`**: yêu cầu dừng toàn bộ các vòng lặp thông điệp và đóng gọn tất cả các cửa sổ đang mở của ứng dụng (vẫn kích hoạt `FormClosing` trên các Form mở).\n✅ Giải thích đáp án đúng: Đóng toàn bộ ứng dụng WinForms an toàn dùng **`Application.Exit()`** (hoặc đóng Form gốc của `Application.Run`).\n⚠️ Lỗi kinh điển của sinh viên làm đồ án WinForms: Ở `LoginForm` gọi `this.Hide(); new MainForm().Show();` — đến khi người dùng bấm dấu `X` đóng `MainForm` thì `LoginForm` ẩn vẫn còn sống khiến app kẹt ngầm trong RAM! Khắc phục bằng cách ở sự kiện `MainForm_FormClosed` gọi `Application.Exit();` hoặc mở `LoginForm` bằng `ShowDialog()` trước `Application.Run(new MainForm())`.",
    "bankId": "NET3-S044",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1045,
    "questionText": "What type represents a page in TabControl.TabPages?",
    "options": [
      "DataRow",
      "TabPage",
      "TreeNode",
      "SqlParameter"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`TabControl`** quản lý danh sách các trang thẻ thông qua thuộc tính `TabPages` (`TabPageCollection`), trong đó mỗi phần tử là một **`TabPage`** (kế thừa từ `Panel`!). Bạn có thể đọc hoặc chuyển tab đang mở bằng `tabControl1.SelectedTab` hoặc `tabControl1.SelectedIndex` (kèm sự kiện `SelectedIndexChanged`).\n✅ Giải thích đáp án đúng: Mỗi trang con trong `TabControl` là một **`TabPage`**.\n⚠️ Ghi nhớ cặp đôi Collection – Item trong WinForms: `TabControl` chứa `TabPage`; `TreeView` chứa `TreeNode`; `ListView` chứa `ListViewItem`; `MenuStrip` chứa `ToolStripMenuItem`.",
    "bankId": "NET3-S045",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1040,
    "questionText": "Which setting initially centers a form on the screen?",
    "options": [
      "StartPosition = FormStartPosition.Manual",
      "WindowState = FormWindowState.Minimized",
      "StartPosition = FormStartPosition.CenterScreen",
      "FormBorderStyle = FormBorderStyle.None"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`FormStartPosition.CenterScreen`**: tự động tính độ phân giải màn hình hiện tại và đặt biểu mẫu ngay chính giữa màn hình (rất chuẩn cho màn hình Đăng nhập và MainForm).\n- **`FormStartPosition.CenterParent`**: đặt hộp thoại con (`ShowDialog`) nằm ngay chính giữa cửa sổ Form cha đã gọi nó.\n- `WindowState` (`Normal`, `Minimized`, `Maximized`): điều khiển trạng thái thu nhỏ/phóng to toàn màn hình.\n- `FormBorderStyle` (`Sizable`, `FixedSingle`, `FixedDialog`, `None`): điều khiển kiểu khung viền và cho phép kéo giãn biên hay không.\n✅ Giải thích đáp án đúng: Căn giữa màn hình khi mở Form là **`FormStartPosition.CenterScreen`**.\n⚠️ Lưu ý: Thuộc tính `StartPosition` cần được thiết lập trên Designer hoặc trong Constructor **trước khi** gọi `Show()` / `ShowDialog()` mới có hiệu lực.",
    "bankId": "NET3-S046",
    "source": {
      "kind": "supplemental"
    }
  }
];
