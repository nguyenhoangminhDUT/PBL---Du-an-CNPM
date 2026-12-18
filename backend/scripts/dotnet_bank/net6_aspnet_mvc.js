// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "difficulty": "hard",
    "difficultyRating": 1690,
    "questionText": "After the redirect to GET /Student/Index, what values are available to the view?\n\n```csharp\n[HttpPost]\n[ValidateAntiForgeryToken]\npublic IActionResult Create(StudentViewModel vm) {\n    if (!ModelState.IsValid) return View(vm);\n    _service.Create(vm);\n    ViewBag.SuccessMsg = \"Student added successfully!\";\n    TempData[\"ToastMsg\"] = \"Record saved to the database!\";\n    return RedirectToAction(\"Index\");\n}\n```",
    "options": [
      "Both values persist permanently across refreshes.",
      "ViewBag persists; TempData is lost immediately.",
      "ViewBag.SuccessMsg is null; TempData[\"ToastMsg\"] retains the saved message until read.",
      "TempData cannot be used in an HttpPost action."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc sống còn phân biệt **`ViewData` / `ViewBag` vs `TempData`** (Câu hỏi chắc chắn xuất hiện trong mọi đề thi ASP.NET MVC!):\n- **`RedirectToAction(\"Index\")`** trả về mã **HTTP 302 Found** yêu cầu trình duyệt của người dùng **tạo một HTTP Request `GET /Student/Index` MỚI HOÀN TOÀN**!\n- **`ViewData` và `ViewBag`**: chỉ tồn tại trong phạm vi **1 HTTP Request duy nhất** (khi trả thẳng `return View(...)`). Hễ gặp `RedirectToAction`, request cũ kết thúc nên `ViewBag` và `ViewData` **mất sạch 100% (`null`)**!\n- **`TempData`** (lưu tạm qua Cookie hoặc Session): được thiết kế chuyên biệt để **sống sót qua 1 lần Redirect** sang request kế tiếp, và tự động bị xóa ngay cuối request mà nó được đọc lần đầu!\n✅ Giải thích đáp án đúng: Ở trang `Index`, `ViewBag.SuccessMsg` là `null`, còn `TempData[\"ToastMsg\"]` đọc được thông báo thành công.\n⚠️ Mở rộng cực hay hỏi thi: Nếu đã đọc `TempData[\"ToastMsg\"]` một lần mà vẫn muốn giữ nó sống tiếp cho request sau nữa, bạn gọi **`TempData.Keep(\"ToastMsg\")`** hoặc đọc mà không đánh dấu xóa bằng **`TempData.Peek(\"ToastMsg\")`**!",
    "bankId": "NET6-S001",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1680,
    "questionText": "Which conventional middleware sequence is appropriate for public static files and authenticated MVC endpoints?",
    "options": [
      "UseAuthorization before UseAuthentication",
      "MapControllerRoute must always precede every middleware.",
      "The framework alphabetically reorders all middleware automatically.",
      "UseStaticFiles, UseRouting, UseAuthentication, UseAuthorization, MapControllerRoute"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **ASP.NET Core Middleware Pipeline**: Các Middleware xếp nối tiếp nhau thành đường ống hai chiều — **thứ tự gọi `app.Use...` trong `Program.cs` quyết định trực tiếp thứ tự chạy của mọi HTTP Request**!\n✅ Giải thích tại sao thứ tự `(1) → (2) → (3) → (4) → (5)` là bất di bất dịch:\n1. `UseStaticFiles()`: trả nhanh ngay các file ảnh/CSS/JS trong `wwwroot` ở đầu ống mà không tốn công đi qua kiểm tra routing/auth.\n2. `UseRouting()`: phân tích URL để biết request này khớp với Controller/Action nào và gắn metadata `[Authorize]` nào.\n3. **`UseAuthentication()` (Xác thực — Bạn là ai?)**: giải mã Cookie/JWT để dựng danh tính `HttpContext.User` — **BẮT BUỘC đứng trước `UseAuthorization()`**!\n4. **`UseAuthorization()` (Phân quyền — Bạn được phép làm gì?)**: kiểm tra `HttpContext.User` vừa dựng ở bước 3 có thỏa `[Authorize(Roles = \"Admin\")]` hay không.\n5. `MapControllerRoute(...)`: thực thi Action của Controller nếu đã vượt qua chốt phân quyền.\n⚠️ Bẫy kinh điển gây mất hàng giờ debug: Viết đảo `UseAuthorization()` lên trước `UseAuthentication()` — khi đó lúc kiểm tra quyền thì `User` vẫn chưa được đọc từ Cookie nên dù đã đăng nhập đúng vẫn bị đá ra trang Login liên tục!",
    "bankId": "NET6-S002",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1670,
    "questionText": "With scope validation enabled, what happens when a singleton directly captures a scoped AppDbContext?",
    "options": [
      "Dependency validation fails because of a captive scoped dependency.",
      "All users safely share the context with improved performance.",
      "The singleton is automatically converted to Transient.",
      "The C# compiler rejects all constructor parameters of type DbContext."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nSingleton không nên giữ trực tiếp một DbContext có vòng đời Scoped. Khi bật kiểm tra phạm vi hoặc kiểm tra dịch vụ lúc build/resolve, container phát hiện phụ thuộc sai vòng đời; lỗi thường là InvalidOperationException, có thể được bọc trong AggregateException khi kiểm tra toàn bộ dịch vụ. Nếu tắt kiểm tra, ứng dụng vẫn có lỗi vòng đời và nguy cơ dùng chung DbContext không an toàn đa luồng.",
    "bankId": "NET6-S003",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1660,
    "questionText": "When both conventional routes have valid action candidates, how should the intended blog route be prioritized for /tin-tuc/2026/hoc-dotnet?\n\n```csharp\napp.MapControllerRoute(\n    name: \"default\",\n    pattern: \"{controller=Home}/{action=Index}/{id?}\");\n\napp.MapControllerRoute(\n    name: \"blog\",\n    pattern: \"tin-tuc/{year:int}/{slug}\",\n    defaults: new { controller = \"Article\", action = \"Detail\" });\n```",
    "options": [
      "The last route always wins regardless of order.",
      "Register the more specific blog route before the default route.",
      "Every request is sent to HomeController.Index.",
      "Only one conventional route can be registered."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nTrong conventional routing, route được đăng ký trước có độ ưu tiên cao hơn khi có các action/controller thực sự phù hợp. Vì vậy nên đặt route blog cụ thể trước route default trong tình huống hai route đều có ứng viên hợp lệ. Không thể khẳng định route default luôn chặn rồi trả 404 nếu tên controller/action không tồn tại: route không có ứng viên endpoint tương ứng sẽ không tự động thắng.",
    "bankId": "NET6-S004",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1650,
    "questionText": "What vulnerability results from binding a profile form directly to a User entity containing Role?\n\n```csharp\n[HttpPost]\npublic async Task<IActionResult> UpdateProfile(User user) {\n    _db.Users.Update(user);\n    await _db.SaveChangesAsync();\n    return RedirectToAction(\"Index\");\n}\n```",
    "options": [
      "SQL injection caused by every EF Update call.",
      "No vulnerability; the model binder reads the view and rejects hidden fields.",
      "Overposting; use an input ViewModel and map only permitted fields.",
      "Async HttpPost actions cannot return Task<IActionResult>."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức bảo mật trọng tâm của ASP.NET MVC (**Over-Posting / Mass Assignment Vulnerability**):\n- **Model Binder** hoàn toàn KHÔNG biết tệp `.cshtml` của bạn vẽ mấy ô `<input>` — nó cứ đối chiếu mọi cặp `key=value` gửi lên trong HTTP POST Form/JSON với TẤT CẢ các thuộc tính `public { get; set; }` của lớp tham số `User`!\n- Nếu lớp Entity `User` có thuộc tính `public string Role { get; set; }` hay `public bool IsApproved { get; set; }`, kẻ xấu chỉ cần gửi thêm `Role=Admin` trong payload POST là tự nâng quyền lên Admin ngay lập tức!\n✅ Giải thích đáp án đúng: Tạo **`ViewModel` / `InputDto`** chỉ khai báo đúng các trường cho phép sửa (`FullName`, `Phone`), nạp Entity thật từ DB (`FindAsync`) và ánh xạ đúng 2 trường đó sang!\n⚠️ Giải pháp phụ trợ của MVC: Có thể giới hạn danh sách thuộc tính cho phép bind bằng **`[Bind(\"FullName,Phone\")]`** hoặc chặn riêng trường nhạy cảm bằng `[BindNever]`.",
    "bankId": "NET6-S005",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1640,
    "questionText": "For a normal MVC controller without ApiController or explicit binding attributes, POST /Users/Edit/42?notify=true includes form id=99. Which id is bound?\n\n```csharp\n[HttpPost]\npublic IActionResult Edit(int id, string name, bool notify) { ... }\n```",
    "options": [
      "0; query values always override every other source.",
      "AmbiguousMatchException whenever names occur in multiple sources.",
      "The binder cannot read POST form fields.",
      "99; form values are considered before route and query values."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **ASP.NET Core Model Binding Value Providers Order** (Thứ tự ưu tiên từ cao xuống thấp):\n1. **`FormValueProvider` (`Request.Form`)**: dữ liệu các trường gửi từ `<form method=\"post\">`.\n2. **`RouteValueProvider` (`RouteData.Values`)**: các tham số trích từ mẫu đường dẫn `{controller}/{action}/{id}`.\n3. **`QueryStringValueProvider` (`Request.Query`)**: các tham số sau dấu `?` trên URL (`?page=2&notify=true`).\n✅ Giải thích đáp án đúng: Vì `Form` đứng số 1 trước `Route`, nếu trong Form có `<input type=\"hidden\" name=\"id\" value=\"99\" />` trong khi URL là `/Users/Edit/42`, thì `id` nhận **`99`**! Và nếu request gửi dạng **JSON body (`application/json`)** cho AJAX/Fetch API, Default Value Providers sẽ không đọc JSON trừ khi tham số có **`[FromBody]`** (hoặc Controller gắn `[ApiController]`)!\n⚠️ Các Attribute chỉ định nguồn chính xác cần thuộc: `[FromForm]`, `[FromRoute]`, `[FromQuery]`, `[FromBody]` (JSON), `[FromHeader]`, và `[FromServices]` (tiêm thẳng DI Service vào riêng 1 Action!).",
    "bankId": "NET6-S006",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1630,
    "questionText": "A layout calls RenderSection(\"Scripts\"), but the view defines no Scripts section. What happens?\n\n```html\n@RenderSection(\"Scripts\")\n```",
    "options": [
      "Rendering fails; use required: false if the section is optional.",
      "All sections are optional by default.",
      "The layout is silently ignored.",
      "Program.cs necessarily fails to compile."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **Razor Layout (`@RenderBody` vs `@RenderSection`)**:\n- **`@RenderBody()`**: xuất hiện **đúng 1 lần bắt buộc** trong `_Layout.cshtml`, là khe cắm chính nhúng toàn bộ phần nội dung tự do (không nằm trong `@section`) của View con.\n- **`@RenderSection(\"TenSection\", required: bool)`**: nhúng các vùng nội dung phụ có đặt tên (như `@section Scripts` ở cuối body hay `@section Styles` trên `<head>`). Chữ ký mặc định của `@RenderSection(\"Scripts\")` có **`required = true`**!\n✅ Giải thích đáp án đúng: Nếu quên truyền **`required: false`**, bất kỳ View con nào không viết `@section Scripts { ... }` đều làm sập trang với lỗi `InvalidOperationException: The layout page '/Views/Shared/_Layout.cshtml' cannot find the section 'Scripts' in the content page`! Vì vậy trong mọi project mẫu của Microsoft luôn viết: **`@await RenderSectionAsync(\"Scripts\", required: false)`**.\n⚠️ Một câu hỏi bẫy thực tế cực kỳ phổ biến trong các bài kiểm tra trắc nghiệm và vấn đáp đồ án ASP.NET MVC!",
    "bankId": "NET6-S007",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1620,
    "questionText": "Which attribute prevents a public controller helper from being discovered as an action?",
    "options": [
      "[AllowAnonymous]",
      "[NonAction]",
      "[ActionName(\"Hidden\")]",
      "[NotMapped]"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi về **Public Methods trong MVC Controller**:\n- Mặc định trong ASP.NET MVC, **TẤT CẢ các phương thức `public` không tĩnh (non-static)** khai báo bên trong lớp kế thừa `Controller` đều tự động được phơi ra làm **Action Method** có thể triệu gọi từ trình duyệt qua URL `/{Controller}/{MethodName}`!\n- Nếu phương thức chỉ dùng nội bộ trong Controller thì giải pháp đơn giản nhất là đổi nó sang **`private`**. Nhưng nếu vì lý do kế thừa/kiểm thử mà phương thức phải giữ là **`public`**, bạn bắt buộc gắn Action Selector **`[NonAction]`** để báo cho bộ định tuyến MVC loại trừ nó hoàn toàn khỏi bảng Action!\n✅ Giải thích đáp án đúng: **`[NonAction]`** biến một phương thức `public` trong Controller thành hàm C# bình thường (truy cập qua URL sẽ trả về **404 Not Found**).\n⚠️ Phân biệt 3 Action Selectors của MVC: **`[ActionName(\"...\")]`** (đổi tên bí danh Action trên URL), **`[NonAction]`** (không phải Action), và **Action Verbs** (`[HttpGet]`, `[HttpPost]`, `[HttpPut]`, `[HttpDelete]`).",
    "bankId": "NET6-S008",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "Which statement correctly describes the MVC filter pipeline?",
    "options": [
      "Result filters must render the response before authorization.",
      "Action filters always run before authorization.",
      "Authorization and resource filters run before model binding; action filters surround action execution; exception filters handle eligible unhandled exceptions; result filters surround result execution.",
      "Exception filters are the only filter type and run before model binding on every request."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nAuthorization filter kiểm tra quyền trước; resource filter bao quanh phần lớn xử lý MVC và chạy trước model binding; action filter bao quanh lời gọi action; result filter bao quanh thực thi kết quả. Exception filter chỉ xử lý các ngoại lệ chưa được xử lý trong phạm vi nó hỗ trợ, không phải một bước luôn chạy sau action filter ở mọi request. Ngoại lệ từ resource filter, result filter hoặc thực thi result không mặc nhiên được exception filter bắt.",
    "bankId": "NET6-S009",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1600,
    "questionText": "Which combination validates antiforgery protection for a cookie-authenticated form POST?",
    "options": [
      "Change every state-changing request to GET.",
      "Use Razor HTML encoding alone.",
      "Apply AllowAnonymous to the action.",
      "Generate an antiforgery token in the form and validate it on the server."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức bảo mật Web MVC cốt lõi (**Synchronizer Token / Double-Submit Cookie Pattern chống CSRF**):\n- Trình duyệt tự động đính kèm Cookie đăng nhập của người dùng mỗi khi bất kỳ trang web xấu nào gửi `<form action=\"https://bank.com/Transfer\" method=\"post\">`.\n- Khi dùng **`@Html.AntiForgeryToken()`** (hoặc `<form asp-controller=\"...\" asp-action=\"...\" method=\"post\">` trong ASP.NET Core tự động chèn sẵn!), MVC phát hành **2 mảnh ghép khớp nhau**: (1) một Anti-Forgery Cookie `HttpOnly` và (2) một thẻ `<input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"...\" />` nằm ngay trong HTML của form thật (trang web độc hại ở domain khác bị chính sách Same-Origin chặn nên không thể đọc được token ẩn này!).\n- Ở phía Server, **`[ValidateAntiForgeryToken]`** đối chiếu token trong Form với token trong Cookie; nếu thiếu hoặc lệch sẽ chặn đứng ngay bằng mã **HTTP 400 Bad Request**!\n✅ Giải thích đáp án đúng: Luôn nhớ cặp đôi bất khả phân ly: **`@Html.AntiForgeryToken()` / Form Tag Helper** trên View + **`[ValidateAntiForgeryToken]`** trên Action `[HttpPost]`!\n⚠️ Phân biệt rõ 3 lỗ hổng bảo mật Web trong đề thi: **SQL Injection** → chống bằng Parameterized Queries / EF LINQ; **XSS (Cross-Site Scripting)** → chống bằng Razor HTML Encoding `@`; **CSRF** → chống bằng `AntiForgeryToken`!",
    "bankId": "NET6-S010",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1590,
    "questionText": "How do Razor output encoding and Html.Raw differ for untrusted CommentText?",
    "options": [
      "Normal Razor output HTML-encodes text; Html.Raw can enable stored XSS.",
      "Html.Raw automatically sanitizes script tags.",
      "Both always execute embedded scripts.",
      "A string containing angle brackets causes a C# compilation error."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Cơ chế chống XSS mặc định của Razor View Engine**):\n- Mọi biểu thức xuất bằng ký tự **`@`** trong Razor (`@Model.CommentText`, `@ViewBag.Name`) mặc định đều tự động đi qua bộ **HTML Encoder** (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`, `\"` → `&quot;`), biến mọi đoạn script chèn lén thành văn bản hiển thị vô hại trên màn hình!\n- Ngược lại, **`@Html.Raw(...)`** tắt hoàn toàn HTML Encoding và in nguyên văn chuỗi HTML thô ra trang — nếu truyền dữ liệu người dùng chưa qua bộ lọc khử độc (HTML Sanitizer) vào `@Html.Raw(...)`, ứng dụng dính ngay lỗ hổng **Stored / Reflected XSS (Cross-Site Scripting)**!\n✅ Giải thích đáp án đúng: Luôn dùng `@Model.Prop` mặc định cho dữ liệu người dùng; chỉ dùng `@Html.Raw` cho nội dung quản trị tin cậy tuyệt đối hoặc đã lọc trắng thẻ an toàn bằng thư viện chuyên dụng (như `HtmlSanitizer`).\n⚠️ Lưu ý thêm: Ngay cả với Cookie phiên đăng nhập, cũng nên luôn bật cờ **`HttpOnly = true`** để `document.cookie` trên JavaScript không thể đọc được token phiên!",
    "bankId": "NET6-S011",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "Which form markup supports binding an uploaded file to IFormFile avatarFile?",
    "options": [
      "GET with application/x-www-form-urlencoded",
      "method=\"post\", enctype=\"multipart/form-data\", and input type=\"file\" name=\"avatarFile\"",
      "text/plain with a string parameter",
      "Uploads require FTP rather than HTML forms."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc kinh điển (Lỗi số 1 khiến sinh viên làm đồ án MVC tải ảnh lên cứ thấy `IFormFile == null`!):\n- Mặc định một thẻ `<form method=\"post\">` HTML dùng kiểu mã hóa `application/x-www-form-urlencoded`, vốn **chỉ gửi tên chuỗi văn bản** chứ KHÔNG gửi luồng byte nhị phân của tệp tin!\n- Muốn trình duyệt đóng gói luồng nhị phân của tệp gửi lên để Model Binder ánh xạ vào **`IFormFile`** (hoặc `HttpPostedFileBase` trên MVC 5 cũ, hay `List<IFormFile>` cho nhiều tệp), thẻ `<form>` **BẮT BUỘC phải có `method=\"post\"` VÀ `enctype=\"multipart/form-data\"`**!\n✅ Giải thích đáp án đúng: Bộ ba bắt buộc của Upload File trong ASP.NET Core MVC: `method=\"post\"` + **`enctype=\"multipart/form-data\"`** + kiểu **`IFormFile`** khớp tên `name`/`asp-for` (sau đó kiểm tra `if (avatarFile != null && avatarFile.Length > 0)`, kiểm tra đuôi file an toàn và lưu bằng `await avatarFile.CopyToAsync(fileStream)`).\n⚠️ Bảo mật khi lưu file upload: Không bao giờ dùng trực tiếp `avatarFile.FileName` gốc của người dùng để ghép đường dẫn mà nên lấy phần mở rộng hợp lệ (`.jpg`/`.png`) ghép với `Guid.NewGuid()` để chống tấn công Path Traversal (`../../`) và ghi đè file!",
    "bankId": "NET6-S012",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1570,
    "questionText": "Which MVC feature is suitable for reusable UI that needs its own service-based data retrieval?",
    "options": [
      "SQL queries embedded directly in _Layout",
      "Duplicate query logic in every controller action",
      "View Component",
      "Database queries in _ViewImports"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Phân biệt **Partial View** vs **View Component** trong ASP.NET Core MVC):\n- **Partial View (`_StudentRow.cshtml`)**: rất nhẹ, chỉ dùng để **tách và tái sử dụng mã giao diện Razor** nhận dữ liệu truyền sẵn từ View/Controller cha (`<partial name=\"_Card\" model=\"item\" />`) — Partial View **không có lớp C# xử lý nghiệp vụ hay DI riêng**.\n- **View Component (`CartSummaryViewComponent : ViewComponent`)**: hoạt động như một \"mini-Controller + mini-View\" độc lập hoàn toàn với vòng đời định tuyến HTTP (không thể gọi trực tiếp qua URL trình duyệt!): nhận `AppDbContext` / `ICartService` qua Constructor DI, chạy `public async Task<IViewComponentResult> InvokeAsync()` và nhúng gọn vào `_Layout.cshtml` bằng `@await Component.InvokeAsync(\"CartSummary\")`!\n✅ Giải thích đáp án đúng: Khối UI dùng chung có kèm truy vấn dữ liệu độc lập (Menu động, Giỏ hàng, Top thông báo) là bài toán sinh ra dành riêng cho **View Component**!\n⚠️ Lưu ý lịch sử nâng cấp: Trong ASP.NET MVC 5 cũ người ta hay dùng `@Html.Action(\"Cart\", \"Home\")` kèm `[ChildActionOnly]`; lên ASP.NET Core MVC, `[ChildActionOnly]` đã bị loại bỏ và thay thế hoàn toàn bởi **View Component** nhanh và sạch hơn nhiều.",
    "bankId": "NET6-S013",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1560,
    "questionText": "What advantage does ActionResult<StudentDto> offer?",
    "options": [
      "It cannot return NotFound or BadRequest.",
      "IActionResult can return only a single view name.",
      "ActionResult<T> supports only int and bool.",
      "It supports a StudentDto or action result and exposes the response data type for API metadata."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (3 kiểu trả về của Action trong ASP.NET Core MVC / Web API):\n1. **Kiểu cụ thể (`StudentDto` hoặc `ViewResult`)**: rõ kiểu nhưng cứng nhắc — nếu không tìm thấy sinh viên thì không thể `return NotFound();`!\n2. **`IActionResult`**: cực kỳ linh hoạt cho MVC truyền thống (`if (sv == null) return NotFound(); if (!ModelState.IsValid) return View(vm); return RedirectToAction(\"Index\");`), nhưng khi làm API trả dữ liệu thì Swagger không tự biết kiểu JSON trả về ở mã 200 nếu không gắn thêm `[ProducesResponseType(typeof(StudentDto), 200)]`.\n3. **`ActionResult<T>`**: kết hợp ưu điểm của cả hai! Lớp `ActionResult<T>` định nghĩa sẵn `implicit operator` từ cả `ActionResult` (`NotFound()`, `BadRequest()`, `Forbid()`) LẪN từ chính kiểu dữ liệu `T` (`return dto;` → tự bọc HTTP 200 JSON) và giúp Swagger/OpenAPI đọc được schema `T` tự động!\n✅ Giải thích đáp án đúng: Với MVC trả HTML View/Redirect ta thường dùng `IActionResult` (hoặc `Task<IActionResult>`), còn với các endpoint API trả dữ liệu JSON trong dự án, **`ActionResult<TDto>`** là chuẩn mực số 1!\n⚠️ Lưu ý nhỏ: C# không áp dụng implicit conversion trực tiếp trên giao diện (`interface`), nên nếu kết quả của bạn đang ở biến kiểu giao diện `IEnumerable<StudentDto> list` muốn trả về từ `ActionResult<IEnumerable<StudentDto>>`, hãy bọc `return Ok(list);` hoặc dùng `List<StudentDto>`!",
    "bankId": "NET6-S014",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1550,
    "questionText": "Which feature organizes separate Admin and public controller sections?",
    "options": [
      "Areas, an Area attribute and an area-aware route",
      "Duplicate controller classes in the same namespace",
      "Admin C# files placed under wwwroot/css",
      "Renaming DbContext to AdminController"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Areas trong ASP.NET MVC / Core MVC**):\n- **Areas** chia một ứng dụng Web MVC lớn thành các phân hệ chức năng bán độc lập (ví dụ `Areas/Admin`, `Areas/Teacher`, `Areas/Identity`), mỗi Area có bộ thư mục `Controllers`, `Models`, `Views` riêng của nó!\n- Trên ASP.NET Core MVC: gắn attribute **`[Area(\"Admin\")]`** (kèm `[Authorize(Roles = \"Admin\")]`) lên các Controller trong vùng Admin, dùng Tag Helper `asp-area=\"Admin\"` trên các thẻ `<a>` / `<form>`, và khai báo route `\"{area:exists}/{controller=Dashboard}/{action=Index}/{id?}\"` **ở phía TRÊN** route `default`!\n✅ Giải thích đáp án đúng: Tổ hợp `Areas/<AreaName>/...` + `[Area(\"Admin\")]` + `{area:exists}` là kiến trúc phân vùng chuẩn mực của mọi đồ án Web bán hàng / Quản lý đào tạo bằng ASP.NET MVC.\n⚠️ Bẫy cực hay gặp khi dùng Tag Helper trong Area: Khi bạn đang đứng ở một trang bên trong Area `Admin`, mọi link `<a asp-controller=\"Home\" asp-action=\"Index\">` mặc định sẽ giữ nguyên `area=\"Admin\"` (`/Admin/Home/Index`); muốn bấm nút \"Về trang chủ khách hàng\" thoát khỏi Area, bạn phải ghi rõ **`asp-area=\"\"`**!",
    "bankId": "NET6-S015",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1540,
    "questionText": "Which actions handle GET /khoa-hoc/15 and GET /khoa-hoc/lap-trinh-dotnet with the shown constraints?\n\n```csharp\n[Route(\"khoa-hoc\")]\npublic class CourseController : Controller {\n    [HttpGet(\"{id:int:min(1)}\")]\n    public IActionResult Details(int id) => View();\n\n    [HttpGet(\"{slug:minlength(3)}\")]\n    public IActionResult DetailsBySlug(string slug) => View();\n}\n```",
    "options": [
      "Both necessarily cause AmbiguousMatchException.",
      "Details(15) and DetailsBySlug(\"lap-trinh-dotnet\")",
      "The controller route prefix cannot combine with action routes.",
      "The min(1) constraint accepts id = 0."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Attribute Routing & Route Constraints** trong ASP.NET MVC):\n1. **Ghép nối tiền tố cấp lớp + cấp Action**: `[Route(\"khoa-hoc\")]` trên Controller đóng vai trò tiền tố gốc, nối với `[HttpGet(\"{id:int:min(1)}\")]` (không bắt đầu bằng dấu `/`) thành mẫu đầy đủ `khoa-hoc/{id:int:min(1)}`. (Lưu ý: nếu ở Action viết dấu `/` hoặc `~/` ở đầu như `[HttpGet(\"/trang-chu\")]`, nó sẽ ghi đè bỏ qua tiền tố của lớp!).\n2. **Sức mạnh của Route Constraints (`:int`, `:guid`, `:min(1)`, `:range(1,100)`, `:alpha`, `:minlength(3)`)**: không chỉ chặn sớm dữ liệu rác (ví dụ `/khoa-hoc/0` hay `/khoa-hoc/-5` không thỏa `:min(1)` và không đủ 3 ký tự cho `minlength(3)` nên trả ngay **404 Not Found**), mà còn giúp **phân biệt hai Action có cùng cấu trúc URL** (1 Action nhận ID số, 1 Action nhận chuỗi Slug chuẩn SEO)!\n✅ Giải thích đáp án đúng: `/khoa-hoc/15` vào `Details(15)` và `/khoa-hoc/lap-trinh-dotnet` vào `DetailsBySlug(\"lap-trinh-dotnet\")` trơn tru 100%.\n⚠️ Bẫy thực hành: Nếu bạn xóa ràng buộc `:int` đi mà để hai Action cùng là `[HttpGet(\"{id}\")]` và `[HttpGet(\"{slug}\")]`, lúc đó bộ định tuyến không phân biệt được nên mới ném **`AmbiguousMatchException`**!",
    "bankId": "NET6-S016",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1530,
    "questionText": "How is ASP.NET Core session enabled and how are complex objects stored?",
    "options": [
      "Assign arbitrary objects to Session without any configuration.",
      "Call UseSession only after app.Run.",
      "Register a distributed-cache implementation and AddSession, add UseSession before endpoints, and serialize complex values to bytes, for example as JSON.",
      "All session data is stored directly in browser localStorage."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Khác biệt rất hay hỏi giữa **Session của ASP.NET Core MVC** và **MVC 5 cổ điển**):\n- Trong MVC 5 cũ (`.NET Framework`, chế độ mặc định `InProc`), `Session[\"User\"] = obj;` bật sẵn và lưu thẳng tham chiếu C# trên RAM của 1 máy chủ đơn lẻ (khó mở rộng ra cụm nhiều server / Load Balancer!).\n- Trong **ASP.NET Core MVC**, để nhẹ và sẵn sàng mở rộng đa máy chủ (Cloud/Redis), Session là thành phần tùy chọn cần bật qua 2 bước trong `Program.cs`:\n  1. Đăng ký backing store + dịch vụ: `builder.Services.AddDistributedMemoryCache();` (hoặc Redis) + **`builder.Services.AddSession(opt => opt.IdleTimeout = TimeSpan.FromMinutes(30));`**.\n  2. Đưa vào pipeline: **`app.UseSession();`** (sau `UseRouting()`, trước `MapControllerRoute()`).\n- Và vì hỗ trợ Distributed Cache (như Redis), `HttpContext.Session` chỉ nhận dữ liệu tuần tự hóa được (`SetString`, `GetString`, `SetInt32`, `GetInt32`, hoặc viết Extension Method `SetObjectAsJson` / `GetObjectFromJson`).\n✅ Giải thích đáp án đúng: Trình duyệt chỉ giữ một Cookie mã phiên `SessionId` (không giữ dữ liệu thật!), còn dữ liệu thật nằm an toàn ở bộ nhớ Server/Distributed Cache.\n⚠️ Bẫy rất hay gặp khi quên `app.UseSession()`: Nếu chỉ `AddSession()` mà quên `app.UseSession()`, ngay khi Controller chạm vào `HttpContext.Session` sẽ nổ lỗi `InvalidOperationException: Session has not been configured for this application or request`!",
    "bankId": "NET6-S017",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1440,
    "questionText": "How are responsibilities separated in MVC?",
    "options": [
      "View runs financial transactions; Controller contains CSS; Model contains PNG files.",
      "Controller is the physical database server.",
      "All SQL must be written directly in Razor views.",
      "Model represents data/domain concerns; View presents output; Controller coordinates requests and results."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Trái tim của kiến trúc MVC):\n- **Model**: dữ liệu & logic miền nghiệp vụ (Entities, ViewModels, Data Annotations, Business Services) — hoàn toàn không phụ thuộc vào HTML hay HTTP.\n- **View (`.cshtml`)**: tầng hiển thị thụ động (\"dumb view\") biến Model thành HTML sạch cho trình duyệt — không chứa logic truy vấn CSDL hay xử lý nghiệp vụ phức tạp.\n- **Controller (`*Controller.cs`)**: nhạc trưởng điều phối luồng HTTP Request → gọi Service/Model → trả `IActionResult` (`View`, `RedirectToAction`, `Json`...).\n✅ Giải thích đáp án đúng: Phân tách rõ ràng giúp giao diện dễ nâng cấp, logic dễ tái sử dụng và đặc biệt cho phép viết **Unit Test** độc lập cho `Controller` và `Model` mà không cần chạy máy chủ Web hay trình duyệt!\n⚠️ Quy tắc kiểm tra nhanh trong bài thi: Hễ phương án nào cho **View gọi thẳng xuống Database** hoặc cho **Model phụ thuộc vào `HttpContext`/HTML** là vi phạm nguyên lý MVC!",
    "bankId": "NET6-S018",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "How does MVC differ from traditional ASP.NET Web Forms?",
    "options": [
      "MVC separates controller/view concerns and does not use the Web Forms ViewState/PostBack page model.",
      "MVC requires __VIEWSTATE; Web Forms has no ViewState.",
      "Web Forms pages derive from Windows.Forms.Form.",
      "MVC cannot use JavaScript, AJAX or CSS."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Vừa nắm vững bản chất MVC hiện đại, vừa trả lời đúng các câu hỏi Web nền tảng trong PDF ôn tập!):\n- Trong **ASP.NET Web Forms** cổ điển: mỗi trang `.aspx` kế thừa **`System.Web.UI.Page`**, các server controls kế thừa `System.Web.UI.Control`, kiểm tra tải lại trang qua `Page.IsPostBack` và duy trì trạng thái qua thẻ ẩn **`__VIEWSTATE`**.\n- Trong **ASP.NET MVC / Core MVC**: loại bỏ hoàn toàn `ViewState` và mô hình PostBack giả lập; định tuyến URL thân thiện chuẩn SEO (`/san-pham/laptop`) tới thẳng **Controller Action**, trả về HTML gọn nhẹ tích hợp cực mượt với Bootstrap, Tailwind, Fetch/AJAX và dễ dàng Unit Test!\n✅ Giải thích đáp án đúng: Không có `ViewState`, tôn trọng HTTP Stateless, SoC rõ ràng, kiểm soát trọn vẹn HTML và dễ Unit Test chính là 4 lý do khiến ASP.NET MVC thay thế Web Forms.\n⚠️ Đính chính lỗi tài liệu cũ: Trong file PDF tiếng Anh trên mạng (trang 46), có câu in sai đáp án Web Form kế thừa `System.Web.UI.Form` — lớp đúng trong .NET là **`System.Web.UI.Page`**!",
    "bankId": "NET6-S019",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "Which statement about ViewData and ViewBag is correct?",
    "options": [
      "ViewBag is permanently stored in SQL Server.",
      "ViewBag is a dynamic wrapper over the same ViewData dictionary.",
      "ViewBag property names are compile-time checked.",
      "They always use completely independent storage."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (`ViewData` vs `ViewBag` vs `@model` Strongly-Typed View):\n- **Cùng chung 1 kho lưu trữ bên dưới!** `ViewBag` thực chất chỉ là một wrapper dùng kiểu **`dynamic`** (DLR C# 4.0) trỏ thẳng vào từ điển `ViewData`: nếu trong Controller bạn gán `ViewData[\"Note\"] = \"Xin chào\";` thì sang View bạn viết `@ViewBag.Note` vẫn in ra `\"Xin chào\"` bình thường!\n- Khác biệt cú pháp: Với `ViewData[\"Students\"]`, khi muốn duyệt `foreach` trên View bạn **bắt buộc phải ép kiểu** `(IEnumerable<Student>)ViewData[\"Students\"]` và kiểm tra `null`; còn `ViewBag.Students` là `dynamic` nên phân giải lúc runtime không cần ép kiểu.\n✅ Giải thích đáp án đúng: Với dữ liệu chính của màn hình, luôn ưu tiên **Strongly-Typed View (`@model`)**, chỉ dùng `ViewData[\"Title\"]` / `ViewBag` cho dữ liệu phụ nhỏ lẻ.\n⚠️ Lưu ý bẫy thi: Cả `ViewData` lẫn `ViewBag` đều không bắt lỗi gõ sai tên lúc compile và **đều biến mất về `null` nếu gọi `RedirectToAction`**!",
    "bankId": "NET6-S020",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "How do @model and @Model differ in Razor?",
    "options": [
      "@Model declares the type; @model prints values.",
      "They are case-insensitive synonyms.",
      "@model declares the type; @Model accesses the model instance.",
      "A view can declare three separate @model directives."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cú pháp cực hay bị gõ nhầm khi làm bài thi viết code / trắc nghiệm Razor:\n- **`@model <TypeName>` (`m` thường — Directive)**: đặt ở đầu tệp `.cshtml`, báo cho trình biên dịch Razor kế thừa trang từ `RazorPage<StudentViewModel>` để bật kiểm tra kiểu tĩnh và IntelliSense!\n- **`@Model` (`M` hoa — Property)**: chính là thuộc tính `public TModel Model { get; }` chứa thể hiện dữ liệu mà Controller truyền sang qua `return View(studentObj);` — dùng trong thân HTML để đọc `@Model.Id`, `@Model.FullName`, `@foreach (var item in Model.Items)`!\n✅ Giải thích đáp án đúng: Nhớ câu thần chú 6 chữ: **`@model` khai báo KIỂU, `@Model` đọc DỮ LIỆU**!\n⚠️ Câu hỏi mở rộng rất thực tế: Vì mỗi View chỉ có tối đa **1 dòng `@model`**, làm sao khi một màn hình Trang chủ cần hiển thị cùng lúc cả Danh sách Khóa học mới, Danh sách Giảng viên VÀ Thống kê? Câu trả lời chuẩn: Tạo một lớp **`HomeDashboardViewModel`** gom cả 3 danh sách đó thành 3 thuộc tính bên trong rồi khai báo `@model HomeDashboardViewModel`!",
    "bankId": "NET6-S021",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "How do Transient, Scoped and Singleton service lifetimes differ?",
    "options": [
      "Scoped creates per statement; Transient per application; Singleton per request.",
      "All are destroyed before an action returns.",
      "Singleton services never need thread safety.",
      "New per resolution, one per scope, and one per root service provider, respectively."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức nền tảng số 1 của **ASP.NET Core Dependency Injection** (học 1 lần dùng suốt sự nghiệp .NET!):\n- **`AddTransient<IService, Service>()`**: nhẹ, không giữ trạng thái (stateless validators, formatters, email message builders) → ai xin cũng `new` mới.\n- **`AddScoped<IRepo, Repo>()`** (và **`AddDbContext<AppDbContext>()`**): chuẩn mực nhất cho các dịch vụ gắn theo **1 phiên HTTP Request / Unit of Work** → nếu trong 1 request cả `OrderController` và `PaymentService` đều xin `AppDbContext` (hoặc `IOrderRepository`), DI Container đưa **cùng đúng 1 instance** cho cả hai, và tự `Dispose` khi request kết thúc!\n- **`AddSingleton<ICache, MemoryCacheService>()`**: cấu hình toàn cục, in-memory cache → tạo 1 lần dùng mãi cho mọi request đồng thời!\n✅ Giải thích đáp án đúng: Định nghĩa rõ nét ranh giới theo lần gọi (`Transient`), theo HTTP Request (`Scoped`) và theo vòng đời toàn ứng dụng (`Singleton`).\n⚠️ Bẫy thường gặp: Mọi dịch vụ đăng ký `Singleton` bắt buộc phải viết **Thread-Safe** (an toàn đa luồng) và không được giữ trực tiếp `DbContext` (`Scoped`)!",
    "bankId": "NET6-S022",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "Why check ModelState.IsValid and return View(model) when invalid?\n\n```csharp\n[HttpPost]\npublic IActionResult Register(RegisterViewModel model) {\n    if (!ModelState.IsValid) {\n        return View(model);\n    }\n    // Save to the database...\n    return RedirectToAction(\"Login\");\n}\n```",
    "options": [
      "It checks binding/validation errors and redisplays submitted data and errors.",
      "It checks whether SQL migrations have run.",
      "Redirect automatically preserves every ModelState error and form value.",
      "Server validation is unnecessary when JavaScript validation exists."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi về **Server-side Model Validation trong ASP.NET MVC**:\n1. Trước khi bước vào thân hàm `Register(...)`, Model Binder đã tự động gán dữ liệu và chạy toàn bộ bộ kiểm tra Data Annotations trên `RegisterViewModel`, ghi mọi lỗi vi phạm vào từ điển **`ModelState`**.\n2. Bạn cũng có thể thêm lỗi nghiệp vụ tùy chỉnh (ví dụ kiểm tra trùng Email dưới DB): **`ModelState.AddModelError(\"Email\", \"Email này đã được sử dụng!\");`** → lập tức làm `ModelState.IsValid` chuyển sang `false`!\n3. Khi `return View(model);`, Razor giữ lại toàn bộ dữ liệu người dùng đã điền và hiển thị lỗi qua `<span asp-validation-for=\"Email\"></span>` / `@Html.ValidationMessageFor(...)`.\n✅ Giải thích đáp án đúng: Nếu dùng `RedirectToAction`, trình duyệt tạo request `GET` mới làm xóa trắng cả form lẫn `ModelState`!\n⚠️ Cảnh báo bảo mật: Luôn bắt buộc kiểm tra **`if (!ModelState.IsValid)` ở phía Server** ngay cả khi đã bật Client-side Validation, vì kẻ xấu có thể tắt JavaScript hoặc gọi thẳng bằng Postman!",
    "bankId": "NET6-S023",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "Where does View(product) in ProductsController.Details normally look for its view, outside Areas?",
    "options": [
      "Only wwwroot/Details.html",
      "Views/Products/Details.cshtml, then Views/Shared/Details.cshtml",
      "Controllers/ProductsController/Details.cs",
      "Only an explicitly supplied absolute disk path"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Convention over Configuration** — Quy ước thay cho cấu hình rườm rà trong ASP.NET MVC):\n- Tên lớp `ProductsController` (bỏ hậu tố `Controller` còn **`Products`**) ánh xạ tự động tới thư mục con **`Views/Products/`**.\n- Tên Action `Details` ánh xạ tự động tới tên tệp **`Details.cshtml`**.\n- Thứ tự tìm kiếm chuẩn của Razor View Engine: (1) `Views/{ControllerName}/{ActionName}.cshtml` → (2) `Views/Shared/{ActionName}.cshtml` (nếu đang ở trong Area thì tìm `Areas/{Area}/Views/{Controller}/{Action}.cshtml` → `Areas/{Area}/Views/Shared/{Action}.cshtml` → `Views/Shared/{Action}.cshtml`).\n✅ Giải thích đáp án đúng: Tìm **`Views/Products/Details.cshtml`** trước, rồi tới **`Views/Shared/Details.cshtml`**.\n⚠️ Bẫy nhỏ khi muốn truyền một biến kiểu **`string`** làm Model cho View: Nếu Action `Index()` có dữ liệu cần truyền là một chuỗi `string message = \"Xin chào\";` mà bạn viết `return View(message);`, C# sẽ gọi nhầm bản nạp chồng `View(string viewName)` và đi tìm tệp `Views/Home/Xin chào.cshtml` gây lỗi! Lúc đó phải ép kiểu `return View((object)message);` hoặc `return View(\"Index\", message);`!",
    "bankId": "NET6-S024",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "What are the roles of _ViewStart.cshtml and _ViewImports.cshtml?",
    "options": [
      "They display the home page and import Excel data.",
      "They replace Kestrel and install NuGet packages.",
      "_ViewStart initializes full views, commonly the layout; _ViewImports supplies shared Razor directives.",
      "They apply only to partial views."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Bộ ba tệp hạ tầng trong thư mục `Views/` mà mọi sinh viên thi MVC phải phân biệt rõ):\n1. **`Views/Shared/_Layout.cshtml`**: khung giao diện chung của toàn trang (Header, Navbar, `@RenderBody()`, Footer, `@RenderSection`).\n2. **`Views/_ViewStart.cshtml`**: chạy tự động đầu tiên trước khi mỗi View (không tính Partial View!) được render — chứa `@{ Layout = \"_Layout\"; }` giúp bạn không phải gõ lặp dòng `Layout = \"_Layout\"` ở đầu 50 tệp View khác nhau!\n3. **`Views/_ViewImports.cshtml`**: gom các dòng `@using MyProject.Models` và đặc biệt là dòng kích hoạt Tag Helpers **`@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers`** cho mọi View!\n✅ Giải thích đáp án đúng: Phân tách rõ việc khởi tạo `Layout` (`_ViewStart`) và việc import namespace/TagHelpers (`_ViewImports`).\n⚠️ Bẫy thường gặp: Nếu lỡ xóa dòng `@addTagHelper` trong `_ViewImports.cshtml`, toàn bộ `asp-controller`, `asp-action`, `asp-for` trên các trang `.cshtml` sẽ ngừng hoạt động!",
    "bankId": "NET6-S025",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "For an Email property annotated with EmailAddress and Required, what does the input asp-for Tag Helper generate with client validation enabled?",
    "options": [
      "Only a blue border",
      "A password upload on each keystroke",
      "Client-only JavaScript unsupported by the server",
      "Appropriate id, name, value, input type and data-val-* attributes"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nInput Tag Helper dùng biểu thức asp-for và metadata của model để sinh id, name, kiểu input và thuộc tính xác thực phù hợp. Tên thuộc tính Email tự nó không đảm bảo type=email; câu hỏi đã nêu EmailAddress và Required, cùng việc bật xác thực phía trình duyệt. Trong form lồng nhau, prefix cũng có thể làm id/name khác chuỗi Email đơn lẻ.",
    "bankId": "NET6-S026",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "Which annotations validate a numeric range and a matching confirmation password?",
    "options": [
      "[Range(1000, 50000000)] and [Compare(\"Password\")]",
      "[MaxLength(50000000)] and [Equals(\"Password\")]",
      "[StringLength(1000)] and [ForeignKey(\"Password\")]",
      "[Key] and [Timestamp]"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Bộ 6 **Validation Data Annotations** (`System.ComponentModel.DataAnnotations`) xuất hiện nhiều nhất trong bài thi ASP.NET MVC:\n1. **`[Required]`**: bắt buộc không để trống (với chuỗi không nhận rỗng/khoảng trắng).\n2. **`[StringLength(max, MinimumLength = min)]`**: kiểm tra độ dài tối thiểu & tối đa của chuỗi.\n3. **`[Range(min, max)]`**: kiểm tra miền giá trị số (`int`, `double`, `decimal` với bản overload `typeof(decimal)`)!\n4. **`[EmailAddress]`**, **`[Phone]`**, **`[Url]`**: kiểm tra định dạng chuẩn.\n5. **`[RegularExpression(@\"^[A-Z]{2}\\d{4}$\")]`**: kiểm tra khớp mẫu biểu thức chính quy Regex.\n6. **`[Compare(nameof(Password))]`**: đối chiếu 2 thuộc tính phải bằng nhau (kinh điển cho Mật khẩu & Xác nhận mật khẩu!).\n✅ Giải thích đáp án đúng: `[Range(...)]` cho miền giá trị số và `[Compare(...)]` cho xác nhận khớp trường.\n⚠️ Bẫy rất hay nhầm: Dùng `[StringLength]` hoặc `[MaxLength]` đặt lên biến kiểu `int`/`decimal` để mong chặn giá trị lớn — thực tế muốn chặn giá trị số từ A đến B bắt buộc phải dùng **`[Range(A, B)]`**!",
    "bankId": "NET6-S027",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "What is the purpose of paired HttpGet Create() and HttpPost Create(ViewModel) actions?",
    "options": [
      "Both execute sequentially for every GET.",
      "Display the form and process its submitted values, respectively.",
      "GET deletes data; POST only reads it.",
      "Different HTTP verb attributes always cause ambiguous routing."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nCặp action phân biệt rõ HttpGet và HttpPost hỗ trợ hai bước: mở form và xử lý submit. Phương thức không gắn thuộc tính động từ không mặc nhiên chỉ nhận GET; nó có thể là ứng viên cho nhiều động từ. Vì vậy câu đã dùng HttpGet tường minh để mô tả đúng giới hạn của action.",
    "bankId": "NET6-S028",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1330,
    "questionText": "Which Controller helper returns JSON data to an AJAX caller?",
    "options": [
      "View(provinces)",
      "RedirectToAction(\"Provinces\")",
      "Json(provinces)",
      "File(provinces)"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Bảng tổng hợp hệ phân cấp **`ActionResult` / `IActionResult`** và phương thức Helper tương ứng trên `Controller` (thuộc lòng bảng này là ăn chắc mọi câu hỏi về kiểu trả về của Controller!):\n- `View(...)` → **`ViewResult`** (render trang Razor `.cshtml` đầy đủ).\n- `PartialView(...)` → **`PartialViewResult`** (render một mảnh `.cshtml` không kèm `_Layout.cshtml` — rất hợp cho AJAX nạp HTML cục bộ!).\n- **`Json(data)`** → **`JsonResult`** (tuần tự hóa đối tượng sang JSON với `Content-Type: application/json`).\n- `Content(\"text\")` → **`ContentResult`** (trả chuỗi văn bản thuần `text/plain` hoặc tùy chỉnh MIME).\n- `File(bytes, contentType, fileName)` → **`FileResult`** (cho tải file PDF, Excel, ảnh).\n- `Redirect(url)` → **`RedirectResult`** (chuyển hướng URL bất kỳ); `RedirectToAction(\"Index\")` → **`RedirectToActionResult`**. \n- `NotFound()` (`HttpNotFound()` ở MVC 5) → **404**; `BadRequest()` → **400**; `Unauthorized()` → **401**; `Forbid()` → **403**.\n✅ Giải thích đáp án đúng: Trả dữ liệu JSON cho AJAX trên MVC Controller dùng **`return Json(data);`** (`JsonResult`).\n⚠️ Bẫy thường gặp: Khi truyền thực thể EF có quan hệ hai chiều trực tiếp vào `Json(entity)` rất dễ bị lỗi vòng lặp tham chiếu (Circular Reference) — nên chiếu sang DTO/ViewModel trước khi trả JSON!",
    "bankId": "NET6-S029",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1320,
    "questionText": "Which is the default web root for static assets in ASP.NET Core?",
    "options": [
      "Controllers",
      "Views/Shared",
      "Migrations",
      "wwwroot"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Tách biệt bảo mật Content Root vs Web Root trong ASP.NET Core):\n- Trong ASP.NET MVC 5 cũ, các thư mục `Content/`, `Scripts/` nằm lẫn cùng cấp với `Web.config` và code nên phải cấu hình chặn từng loại tệp nhạy cảm.\n- Sang **ASP.NET Core MVC**, Microsoft tách bạch hoàn toàn: **chỉ duy nhất những tệp đặt bên trong thư mục `wwwroot`** mới được `app.UseStaticFiles()` phục vụ công khai ra trình duyệt! Mọi tệp bên ngoài `wwwroot` (`appsettings.json`, `.cs`, `.cshtml`) đều an toàn tuyệt đối không bao giờ bị tải lộ qua đường dẫn tĩnh.\n✅ Giải thích đáp án đúng: Tài nguyên tĩnh công khai (CSS, JS, Images, Bootstrap) luôn đặt trong **`wwwroot`** (trên Razor dùng dấu ngã `~/css/site.css` để trỏ về gốc ứng dụng tương ứng `wwwroot`).\n⚠️ Lưu ý bẫy thi: Khi truy cập trên trình duyệt, đường dẫn URL là `/css/site.css` (KHÔNG gõ chữ `/wwwroot/css/site.css` trên URL!).",
    "bankId": "NET6-S030",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1310,
    "questionText": "Where is a conventional connection-string configuration stored and how is DefaultConnection read?",
    "options": [
      "appsettings.json; builder.Configuration.GetConnectionString(\"DefaultConnection\")",
      "App.config requiring Windows Forms",
      "An HTML comment in _ViewStart",
      "Only a const field inside an entity"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Đối chiếu cấu hình giữa ASP.NET Core MVC và MVC 5 truyền thống):\n- **ASP.NET Core MVC (`.NET 6 / 8 / 10+`)**: dùng hệ thống cấu hình phân tầng linh hoạt với tệp chính **`appsettings.json`** (mục `\"ConnectionStrings\": { \"DefaultConnection\": \"Server=...;Database=...;\" }`), đọc bằng `builder.Configuration.GetConnectionString(\"DefaultConnection\")`.\n- **ASP.NET MVC 5 cũ (`.NET Framework`)**: dùng tệp XML **`Web.config`** thẻ `<connectionStrings>`.\n✅ Giải thích đáp án đúng: `appsettings.json` + `Configuration.GetConnectionString(\"...\")` là kiến thức thiết yếu của mọi dự án ASP.NET Core MVC + EF Code First.\n⚠️ Bảo mật thực tế: Tuyệt đối không đẩy mật khẩu DB thật trong `appsettings.json` lên Git công khai — hãy dùng User Secrets lúc dev và Biến môi trường (`ConnectionStrings__DefaultConnection`) khi deploy!",
    "bankId": "NET6-S031",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1300,
    "questionText": "Which attribute allows a Help action to bypass controller-level Authorize requirements?",
    "options": [
      "[NonAction]",
      "[AllowAnonymous]",
      "[ValidateAntiForgeryToken]",
      "It is impossible without removing authorization from the entire controller."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Cặp bài trùng **`[Authorize]`** & **`[AllowAnonymous]`** trong bảo mật ASP.NET MVC):\n- Cách bảo mật an toàn nhất (\"Secure by Default\") là đặt **`[Authorize]`** ở cấp **Controller** (ví dụ `AccountController` hoặc `AdminController`) — thậm chí đặt Fallback Policy toàn cục — để đảm bảo khi thêm Action mới không bao giờ sợ quên khóa quyền.\n- Riêng những Action công khai ngoại lệ bên trong Controller đó (như `Login`, `Register`, `ForgotPassword`, `Help`), ta chỉ cần đánh dấu **`[AllowAnonymous]`** để ghi đè mở quyền truy cập ẩn danh!\n✅ Giải thích đáp án đúng: **`[AllowAnonymous]`** cho phép bỏ qua kiểm tra xác thực trên Action cụ thể bên trong một Controller đang có `[Authorize]`.\n⚠️ Lưu ý quan trọng: Nếu trên CÙNG một Action vừa gắn `[AllowAnonymous]` vừa gắn `[Authorize]`, thì **`[AllowAnonymous]` luôn thắng** (bỏ qua mọi `[Authorize]` trên đường đi đó) — vì vậy hãy hết sức cẩn thận đừng đặt nhầm `[AllowAnonymous]` ở cấp lớp của Controller nhạy cảm!",
    "bankId": "NET6-S032",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1290,
    "questionText": "How do a partial Tag Helper and PartialView action result differ?",
    "options": [
      "PartialView always renders the full layout.",
      "Each partial helper automatically sends a browser HTTP request.",
      "The helper embeds a server-rendered fragment; the action result returns a fragment, normally without a layout.",
      "Partial views cannot receive a model."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi về **Partial View** (quy ước đặt tên bắt đầu bằng dấu gạch dưới như `_StudentCard.cshtml`, `_LoginPartial.cshtml`, `_ValidationScriptsPartial.cshtml`):\n1. **Dùng lúc tổng hợp trang trên Server**: Bên trong `Index.cshtml` lặp `@foreach (var s in Model) { <partial name=\"_StudentCard\" model=\"s\" /> }` (mọi thứ chạy chung trong 1 lần render trên Server, không phát sinh HTTP Request phụ nào, và tái sử dụng lại được chính `_StudentCard.cshtml` ở trang Tìm kiếm!).\n2. **Dùng cho AJAX Partial Page Update từ Controller**: Action gọi `return PartialView(\"_StudentCard\", s);` — khác biệt then chốt với `return View(...)` là **`PartialView()` BỎ QUA `_ViewStart.cshtml` nên KHÔNG nhúng `_Layout.cshtml`**, trả về đúng khối `<div class=\"card\">...</div>` gọn sạch để JavaScript nhét vào DOM!\n✅ Giải thích đáp án đúng: Nắm trọn cả 2 kịch bản sử dụng của Partial View trong thực tế.\n⚠️ Lưu ý trên ASP.NET Core: Luôn dùng phiên bản bất đồng bộ **`@await Html.PartialAsync(...)`** hoặc Tag Helper **`<partial name=\"...\" />`** thay cho `@Html.Partial(...)` đồng bộ cũ để tránh nguy cơ deadlock luồng render!",
    "bankId": "NET6-S033",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1280,
    "questionText": "Which Razor syntax outputs a literal @ and creates a server-side comment?",
    "options": [
      "HTML comments are always removed from page source.",
      "Razor cannot display @.",
      "#comment ... #endcomment",
      "@@ and @* ... *@"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi về **Cú pháp Razor Parser (`.cshtml`)**:\n- **Nhận diện thông minh & Thoát ký tự `@`**: Bộ phân tích Razor thấy chữ cái đứng sát ngay TRƯỚC dấu `@` (như `support@dut.udn.vn`) thì tự hiểu là địa chỉ email và in nguyên văn; còn khi cần in ký tự `@` độc lập (ví dụ `@username` trên mạng xã hội), ta viết gấp đôi **`@@username`** → xuất ra `@username`!\n- **Phân biệt 2 loại chú thích trên View**:\n  1. **Razor Server-side Comment (`@* ... *@`)**: bị loại bỏ hoàn toàn ngay trên máy chủ lúc render — trình duyệt bấm `View Source` **KHÔNG HỀ THẤY**!\n  2. **HTML Comment (`<!-- ... -->`)**: vẫn được gửi nguyên văn trong gói tin HTML xuống trình duyệt khách (người dùng mở F12 / Ctrl+U đọc được hết)!\n✅ Giải thích đáp án đúng: Thoát `@` dùng **`@@`**, chú thích ẩn phía server dùng **`@* ... *@`**.\n⚠️ Bẫy thường gặp: Đừng ghi chú thích chứa logic/gợi ý API nội bộ bằng `<!-- ... -->` vì toàn bộ người dùng ngoài Internet đều đọc được trong Page Source!",
    "bankId": "NET6-S034",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1270,
    "questionText": "Which combination binds a FacultyId dropdown to a SelectList?",
    "options": [
      "ViewBag.Faculties = new SelectList(db.Faculties, \"Id\", \"FacultyName\"); with <select asp-for=\"FacultyId\" asp-items=\"ViewBag.Faculties\"></select>",
      "<input type=\"dropdown\" asp-for=\"FacultyId\" /> without items",
      "A Windows.Forms.ComboBox passed to Razor",
      "[SelectList] on AppDbContext"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức thực chiến cực kỳ quen thuộc khi làm chức năng Thêm / Sửa bản ghi có Khóa ngoại (1–N) trong đồ án MVC + EF Code First (ví dụ Thêm Sinh viên chọn Khoa, Thêm Sản phẩm chọn Danh mục):\n- Ở **Controller**: `new SelectList(items, dataValueField: \"Id\", dataTextField: \"FacultyName\", selectedValue)` đóng gói danh sách thành các `SelectListItem` có sẵn `Value` (khóa ngoại gửi lên) và `Text` (tên hiển thị).\n- Ở **Razor View**: Tag Helper **`<select asp-for=\"FacultyId\" asp-items=\"ViewBag.Faculties\">`** (tương đương HTML Helper `@Html.DropDownListFor(m => m.FacultyId, (SelectList)ViewBag.Faculties)`) tự động sinh toàn bộ các thẻ `<option value=\"...\">...</option>` và tự động gắn `selected=\"selected\"` cho đúng khoa hiện tại khi mở form Chỉnh sửa!\n✅ Giải thích đáp án đúng: Cặp đôi **`SelectList` (`\"Id\"`, `\"Name\"`) + `<select asp-for=\"...\" asp-items=\"...\">`**!\n⚠️ Bẫy rất hay quên ở nhánh lỗi `[HttpPost]`: Khi `if (!ModelState.IsValid) return View(vm);`, đừng quên **gán lại `ViewBag.Faculties = new SelectList(...)` trước khi `return View(vm)`** (vì `ViewBag` của lần `GET` trước đã hết hiệu lực, nếu quên nạp lại thì lúc form báo lỗi tải lại ô `<select>` sẽ bị rỗng hoặc nổ lỗi `ArgumentNullException`)!",
    "bankId": "NET6-S035",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1260,
    "questionText": "Which standard partial loads the jQuery unobtrusive validation scripts?",
    "options": [
      "A second _Layout",
      "_ValidationScriptsPartial",
      "AppDbContext.cs embedded in a script tag",
      "No scripts are needed because browsers compile C# ViewModels."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Cơ chế phối hợp **2 đầu** của **Unobtrusive Client-side Validation** trong ASP.NET MVC:\n1. **Phía Server (Razor)**: Các Tag Helpers `asp-for` / `EditorFor` đọc Data Annotations trên C# ViewModel và sinh ra các thuộc tính HTML5 **`data-val=\"true\"`**, `data-val-required=\"...\"`, `data-val-range-min=\"...\"` trên thẻ `<input>`.\n2. **Phía Client (Browser JS)**: Tệp **`_ValidationScriptsPartial.cshtml`** nạp `jquery.validate` và **`jquery.validate.unobtrusive`** tự động quét `data-val-*` để chặn Submit và báo lỗi tức thì trên trình duyệt!\n✅ Giải thích đáp án đúng: Nhúng `<partial name=\"_ValidationScriptsPartial\" />` trong `@section Scripts` ở các trang Create/Edit/Login.\n⚠️ Lưu ý thứ tự thư viện JS: Hai tệp trong `_ValidationScriptsPartial` phụ thuộc vào `jquery.min.js` (đã nạp ở cuối `_Layout.cshtml` ngay trước `@RenderSectionAsync(\"Scripts\", required: false)`) nên phải đặt trong `@section Scripts`!",
    "bankId": "NET6-S036",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "How do Controller and ControllerBase differ?",
    "options": [
      "Controller is for Console apps; only ControllerBase supports View.",
      "ControllerBase is sealed and unrelated to Controller.",
      "Controller adds view-related features to ControllerBase; ControllerBase is suitable for APIs.",
      "Controller cannot return JSON or NotFound."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức kiến trúc thống nhất rất hay của **ASP.NET Core**:\n- Gốc là **`ControllerBase`**: chứa `Request`, `Response`, `HttpContext`, `ModelState`, `User`, `Ok()`, `BadRequest()`, `NotFound()`... → Dùng cho **RESTful Web API** (`[ApiController]`).\n- Lớp con **`Controller : ControllerBase`**: kế thừa 100% mọi thứ của `ControllerBase` và cộng thêm hỗ trợ **Razor View Engine**: `View()`, `PartialView()`, `ViewData`, `ViewBag`, `TempData`, `Json()` → Dùng cho **MVC Web App**!\n✅ Giải thích đáp án đúng: Làm Web MVC có Razor `.cshtml` → kế thừa **`Controller`**; làm thuần REST API JSON → kế thừa **`ControllerBase`**.\n⚠️ Bẫy thường gặp: Nếu lỡ cho MVC Controller kế thừa `ControllerBase` rồi bên trong gọi `return View();` hoặc `ViewBag.Title = ...`, trình biên dịch sẽ báo lỗi không tìm thấy phương thức `View`!",
    "bankId": "NET6-S037",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1240,
    "questionText": "With the default conventional route, which call redirects to /Courses/Details/10?",
    "options": [
      "RedirectToAction(\"Details\", \"CoursesController\", 10)",
      "View(\"Courses\", \"Details\", new { id = 10 })",
      "RedirectToRoute(\"Details\", \"Courses\", 10)",
      "RedirectToAction(\"Details\", \"Courses\", new { id = 10 })"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **`RedirectToAction`**:\n1. Trong **cùng Controller**: `return RedirectToAction(\"Details\", new { id = 10 });`.\n2. Sang **Controller khác**: truyền `(actionName, controllerName, routeValues)` trong đó **`controllerName` LUÔN BỎ HẬU TỐ `\"Controller\"`** (`\"Courses\"`), và tham số truyền qua kiểu ẩn danh `new { id = 10 }`.\n✅ Giải thích đáp án đúng: `return RedirectToAction(\"Details\", \"Courses\", new { id = 10 });` sinh đúng HTTP 302 tới `/Courses/Details/10`.\n⚠️ Bẫy rất hay mắc khi mới code MVC: Viết thừa chữ `\"CoursesController\"` làm đường dẫn nhảy sai sang `/CoursesController/Details` báo lỗi 404!",
    "bankId": "NET6-S038",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1235,
    "questionText": "Why use Post/Redirect/Get after a successful form submission?",
    "options": [
      "To make ordinary page refresh repeat a GET rather than resubmit the POST.",
      "View results are forbidden inside HttpPost actions.",
      "RedirectToAction automatically saves database changes.",
      "A view cannot display a newly generated order identifier."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức thiết kế Web cốt lõi (**PRG Pattern — Post / Redirect / Get**):\n- Nếu kết thúc Action `[HttpPost]` thành công bằng `return View(...)` (HTTP 200), request cuối cùng của tab trình duyệt vẫn là `POST`. Người dùng bấm `F5` sẽ gửi lặp lại gói tin `POST` gây nhân đôi đơn hàng / trừ tiền hai lần!\n- Chuyển hướng `RedirectToAction` (HTTP 302) đưa trình duyệt sang yêu cầu `GET` an toàn có thể nhấn `F5` hay chia sẻ link thoải mái.\n✅ Giải thích đáp án đúng: Công thức vàng của mọi Action `[HttpPost]` trong MVC: **Lỗi Validation → `return View(model)`; Lưu thành công → `return RedirectToAction(...)`**!\n⚠️ Mẹo đi kèm: Muốn gửi thông báo `\"Đặt hàng thành công!\"` đi xuyên qua lệnh `RedirectToAction` của mẫu PRG, hãy đặt thông báo đó vào **`TempData`**!",
    "bankId": "NET6-S039",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1230,
    "questionText": "Which error-handling setup is appropriate for production?",
    "options": [
      "Always show developer stack traces to every visitor.",
      "UseExceptionHandler with a safe error endpoint; reserve detailed developer error pages for development.",
      "Disable handling so any error stops the server.",
      "Error middleware must run after every endpoint."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Quản lý môi trường & Xử lý ngoại lệ tập trung trong ASP.NET Core MVC):\n- `app.Environment.IsDevelopment()` kiểm tra biến môi trường `ASPNETCORE_ENVIRONMENT`.\n- **`UseDeveloperExceptionPage()`**: hiển thị trang chẩn đoán chi tiết — **chỉ dành riêng cho lập trình viên lúc Dev**, tuyệt đối không phơi ra Production!\n- **`app.UseExceptionHandler(\"/Home/Error\")`**: bọc `try-catch` quanh toàn bộ pipeline phía sau, ghi log vào `ILogger` và hiển thị giao diện `Error.cshtml` lịch sự cho người dùng.\n✅ Giải thích đáp án đúng: Nhớ vị trí của `UseExceptionHandler` luôn ở **đầu ống (outermost middleware)**.\n⚠️ Bẫy thường gặp: Đặt `UseExceptionHandler` ở cuối ống phía sau `MapControllerRoute` sẽ khiến nó không bao giờ bắt được ngoại lệ ném ra từ các Controller!",
    "bankId": "NET6-S040",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1225,
    "questionText": "How should a controller normally receive IStudentService and AppDbContext?",
    "options": [
      "Construct every dependency manually in each action.",
      "Share one static global DbContext.",
      "Constructor injection",
      "Require the browser to send service class names."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Dependency Injection & Inversion of Control — IoC** tích hợp sẵn từ gốc trong ASP.NET Core):\n- Thay vì `StudentController` tự `new` phụ thuộc cấp thấp, Controller chỉ khai báo phụ thuộc vào giao diện (`IStudentService`) ngay trên **Constructor** để DI Container tự khởi tạo và truyền vào theo từng HTTP Request.\n✅ Giải thích đáp án đúng: **Constructor Injection** lưu vào trường `private readonly` là chuẩn thiết kế số 1 trong ASP.NET Core MVC.\n⚠️ Lỗi rất hay gặp khi quên đăng ký DI: Nếu đã viết tham số `IStudentService` trên Constructor của Controller mà quên gọi `builder.Services.AddScoped<IStudentService, StudentService>();` trong `Program.cs`, khi mở trang sẽ báo lỗi `InvalidOperationException: Unable to resolve service for type...`!",
    "bankId": "NET6-S041",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "What does MVC stand for?",
    "options": [
      "Main, Variable, Class",
      "Memory, Virtual, Compiler",
      "Microsoft, Visual, Code",
      "Model, View, Controller"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **MVC** là viết tắt của **Model – View – Controller**, mẫu kiến trúc phần mềm kinh điển tách ứng dụng Web thành 3 thành phần có trách nhiệm độc lập rõ ràng.\n✅ Giải thích đáp án đúng: `M` = **Model**, `V` = **View**, `C` = **Controller**.\n⚠️ Mẹo nhớ luồng đi cơ bản: Trình duyệt gửi HTTP Request → gặp **Controller** đầu tiên (qua Routing) → Controller làm việc với **Model** → Controller chọn **View** và truyền Model sang → **View** render HTML trả HTTP Response về trình duyệt!",
    "bankId": "NET6-S042",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1145,
    "questionText": "Which extension identifies a C# Razor view?",
    "options": [
      ".cshtml",
      ".aspx",
      ".WinForm",
      ".sql"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **Razor** là công cụ kết xuất giao diện (View Engine) chuẩn của ASP.NET MVC cho phép nhúng mượt mà mã C# vào bên trong đánh dấu HTML. Tập tin Razor dùng với C# luôn có đuôi là **`.cshtml`** (còn dùng với VB.NET có đuôi `.vbhtml`).\n✅ Giải thích đáp án đúng: Giao diện Razor C# có phần mở rộng **`.cshtml`**.\n⚠️ Lưu ý: Trình duyệt của người dùng KHÔNG bao giờ tải trực tiếp tệp `.cshtml`; Razor View Engine trên Server biên dịch và chạy `.cshtml` để xuất ra mã **HTML thuần** gửi về trình duyệt.",
    "bankId": "NET6-S043",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which character introduces Razor C# expressions?",
    "options": [
      "$",
      "@",
      "<?php ?>",
      "#"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Ký tự **`@`** là dấu hiệu nhận diện đặc trưng của **Razor Syntax**:\n- Biểu thức nội tuyến: `<p>Xin chào @Model.Name</p>` hoặc biểu thức phức tạp bọc ngoặc tròn `@(Model.Price * 1.1m)`.\n- Khối mã C# nhiều dòng: `@{ var title = \"Trang chủ\"; int count = 5; }`.\n- Cấu trúc điều khiển: `@if (...)`, `@foreach (...)`, `@switch (...)`, `@using (...)`.\n✅ Giải thích đáp án đúng: Ký tự chuyển sang C# trong Razor là **`@`**.\n⚠️ Lưu ý đúng lời dặn trong bài giảng: Nếu trên `.cshtml` gõ `ViewBag.Message` mà quên dấu `@` phía trước thì trình duyệt chỉ in ra dòng chữ tĩnh `\"ViewBag.Message\"` chứ không lấy giá trị biến!",
    "bankId": "NET6-S044",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1135,
    "questionText": "Which class name and usual project folder fit the default Student controller convention?",
    "options": [
      "StudentView deriving from RazorPage in wwwroot/js",
      "Controller_Student in Migrations",
      "StudentController deriving from Controller, usually in Controllers",
      "StudentForm deriving from Windows.Forms.Form"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nStudentController là tên lớp theo quy ước phổ biến, thường kế thừa Controller và đặt trong thư mục Controllers để tổ chức dự án. Thư mục Controllers không phải điều kiện bắt buộc để runtime phát hiện controller. MVC xác định controller từ kiểu và metadata, không chỉ dựa vào đường dẫn tệp nguồn.",
    "bankId": "NET6-S045",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "With {controller=Home}/{action=Index}/{id?}, which action handles the root URL?",
    "options": [
      "HTTP 404 unless /Home/Index is written explicitly",
      "Program.Main() rendered as a console",
      "AdminController.Login() unconditionally",
      "HomeController.Index()"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Giải phẫu mẫu định tuyến mặc định kinh điển **`\"{controller=Home}/{action=Index}/{id?}\"`**:\n- `{controller=Home}`: nếu URL thiếu phân đoạn 1, giá trị mặc định của `controller` là **`Home`** (`HomeController`).\n- `{action=Index}`: nếu URL thiếu phân đoạn 2, giá trị mặc định của `action` là **`Index`** (`Index()`).\n- `{id?}`: dấu chấm hỏi **`?`** ở cuối chỉ ra tham số phân đoạn 3 `id` là **tùy chọn (optional)**!\n✅ Giải thích đáp án đúng: Truy cập `/` (hoặc `/Home`, hoặc `/Home/Index`) đều khớp và triệu gọi **`HomeController.Index()`**.\n⚠️ Mẹo tùy biến trang mặc định: Nếu đồ án của bạn muốn vừa mở web `/` là vào thẳng trang danh sách sản phẩm `ProductController.Catalog()`, chỉ cần sửa mẫu default thành `\"{controller=Product}/{action=Catalog}/{id?}\"`!",
    "bankId": "NET6-S046",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1125,
    "questionText": "Which Razor call renders the child view's main content in a conventional layout?",
    "options": [
      "RenderBody()",
      "RenderHeaderOnly()",
      "ExecuteNonQuery()",
      "SaveChanges()"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Tệp `_Layout.cshtml` đóng vai trò tương tự Master Page, giữ cố định khung HTML, `<head>`, Navbar và Footer. Vị trí đặt **`@RenderBody()`** ở phần `<main>` chính là nơi Razor lắp ghép nội dung của từng trang View con vào.\n✅ Giải thích đáp án đúng: Mỗi tệp Layout bắt buộc phải gọi **`@RenderBody()`** đúng 1 lần duy nhất.\n⚠️ Lưu ý bẫy thi: Nếu trong `_Layout.cshtml` quên gọi `@RenderBody()` (hoặc gọi `@RenderBody()` 2 lần), Razor sẽ ném ngoại lệ `InvalidOperationException`!",
    "bankId": "NET6-S047",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "Which result interface allows MVC actions to return views, redirects and status results?",
    "options": [
      "IDisposable",
      "IActionResult",
      "IEnumerable",
      "SqlDataReader"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong ASP.NET Core MVC, mọi kết quả phản hồi HTTP (`ViewResult`, `RedirectToActionResult`, `JsonResult`, `NotFoundResult`, `FileResult`, `ContentResult`...) đều cài đặt chung giao diện **`IActionResult`** (kế thừa từ lớp `ActionResult` trong MVC 5).\n✅ Giải thích đáp án đúng: Khai báo `public IActionResult Details(int? id)` hoặc `public async Task<IActionResult> Details(int? id)` cho phép trả linh hoạt `BadRequest()`, `NotFound()`, `View(student)` trong cùng 1 phương thức.\n⚠️ Bẫy bất đồng bộ: Khi Action có từ khóa `async`, kiểu trả về phải bọc trong **`Task<IActionResult>`** (tuyệt đối không viết `async void` cho MVC Action!).",
    "bankId": "NET6-S048",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1115,
    "questionText": "Which helper returns HTTP 404 for a missing student?",
    "options": [
      "Ok()",
      "View(null)",
      "NotFound()",
      "Application.Exit()"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Các mã trạng thái HTTP (HTTP Status Codes) và Helper Method tương ứng trong ASP.NET Core MVC cần thuộc:\n- **200 OK**: `Ok(data)` hoặc `View(model)` thành công.\n- **302 Found (Redirect)**: `RedirectToAction(...)` / `Redirect(...)`.\n- **400 Bad Request**: `BadRequest()` — yêu cầu thiếu tham số hoặc dữ liệu đầu vào sai quy cách.\n- **401 Unauthorized**: `Unauthorized()` — chưa xác thực đăng nhập.\n- **403 Forbidden**: `Forbid()` — đã đăng nhập nhưng không đủ quyền hạn.\n- **404 Not Found**: **`NotFound()`** (MVC 5: **`HttpNotFound()`**) — không tìm thấy tài nguyên theo ID.\n✅ Giải thích đáp án đúng: Không tìm thấy bản ghi theo `id` luôn trả **`return NotFound();`**!\n⚠️ Bẫy thực hành: Quên kiểm tra `if (sv == null) return NotFound();` mà truyền thẳng `null` xuống `View(sv)` sẽ làm sập trang với lỗi HTTP 500 `NullReferenceException`!",
    "bankId": "NET6-S049",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "Which attribute restricts an action to POST requests?",
    "options": [
      "[HttpGet]",
      "[Key]",
      "[NotMapped]",
      "[HttpPost]"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Các Action thay đổi trạng thái dữ liệu (Thêm mới, Cập nhật, Xóa, Đăng nhập, Đăng xuất, Thanh toán) **bắt buộc phải giới hạn bằng `[HttpPost]`** (hoặc `[HttpPut]`, `[HttpDelete]` đối với REST API). Nếu một Action xóa dữ liệu mà quên gắn `[HttpPost]` (mặc định nhận cả `GET`!), chỉ cần trình duyệt tải trước link (prefetch) hoặc ai đó gửi thẻ `<img src=\"/Students/Delete/5\">` là bản ghi bị xóa mất ngay!\n✅ Giải thích đáp án đúng: Giới hạn chỉ nhận yêu cầu `POST` dùng **`[HttpPost]`**.\n⚠️ Lưu ý: Nếu một Action không gắn bất kỳ verb attribute nào (`[HttpGet]`, `[HttpPost]`...), mặc định nó sẽ chấp nhận yêu cầu `GET` (và các động từ HTTP khác nếu không có bản nạp chồng chặn lại).",
    "bankId": "NET6-S050",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1105,
    "questionText": "What maps HTTP request values to action parameters and model properties?",
    "options": [
      "Model binding",
      "Garbage collection",
      "Lazy loading",
      "Boxing"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Nhờ **Model Binding**, bạn không còn phải viết hàng chục dòng lặp đi lặp lại kiểu `int id = int.Parse(Request.Query[\"id\"]); string name = Request.Form[\"FullName\"];` như thời Web cổ điển nữa — MVC tự động tìm theo tên (case-insensitive), chuyển đổi kiểu dữ liệu và khởi tạo trọn vẹn cả đối tượng lồng nhau `StudentViewModel` truyền sẵn vào tham số hàm Action!\n✅ Giải thích đáp án đúng: Quá trình ánh xạ dữ liệu HTTP Request → tham số C# của Action gọi là **Model Binding**.\n⚠️ Điều kiện để Model Binding gán được vào thuộc tính của lớp ViewModel: Các thuộc tính trên ViewModel phải có **`public` getter và setter (`{ get; set; }`)** và lớp ViewModel có hàm dựng không tham số!",
    "bankId": "NET6-S051",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1100,
    "questionText": "Which annotation supplies the display label Student full name?",
    "options": [
      "[Column(\"Student full name\")]",
      "[Display(Name = \"Student full name\")]",
      "[Table(\"Student full name\")]",
      "[Compare(\"Student full name\")]"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Nếu không gắn gì, `<label asp-for=\"FullName\"></label>` sẽ in nguyên tên biến tiếng Anh viết dính liền `\"FullName\"`. Khi gắn **`[Display(Name = \"Họ và tên students\")]`** (hoặc `[DisplayName(\"...\")]`), mọi thẻ `<label asp-for=\"FullName\">`, `@Html.DisplayNameFor(...)` và thông báo lỗi `{0}` đều hiển thị tiếng Việt chuẩn đẹp!\n✅ Giải thích đáp án đúng: Định nghĩa nhãn hiển thị trên UI dùng **`[Display(Name = \"...\")]`**.\n⚠️ Phân biệt với EF Code First: `[Column(\"...\")]` và `[Table(\"...\")]` đổi tên cột/bảng vật lý dưới SQL Server, hoàn toàn không đổi nhãn `<label>` trên giao diện MVC!",
    "bankId": "NET6-S052",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1095,
    "questionText": "Which Anchor Tag Helper links to ProductController.Details with id = 7?",
    "options": [
      "<a controller=\"ProductController\" action=\"Details\" route-id=\"7\">Details</a>",
      "<a asp-table=\"Product\" asp-column=\"Details\" asp-primary-key=\"7\">Details</a>",
      "<a asp-controller=\"Product\" asp-action=\"Details\" asp-route-id=\"7\">Details</a>",
      "<a asp-for=\"Product.Details\" asp-value=\"7\">Details</a>"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cực dễ nhớ của **Anchor Tag Helper (`<a>`)** trong ASP.NET Core MVC:\n- **`asp-controller=\"Product\"`**: tên Controller (bỏ chữ `Controller`).\n- **`asp-action=\"Details\"`**: tên Action method.\n- **`asp-route-<TenThamSo>=\"GiaTri\"`**: truyền bất kỳ tham số route/query nào! Ví dụ tham số tên `id` → viết **`asp-route-id=\"7\"`**.\n✅ Giải thích đáp án đúng: Anchor Tag Helper tự động tra bảng Routing để sinh thuộc tính `href=\"/Product/Details/7\"` chuẩn xác.\n⚠️ Bẫy thường gặp: Quên tiền tố `asp-` (viết `controller=\"...\"`) hoặc truyền dư hậu tố `ProductController` sẽ khiến liên kết sinh sai hoặc không có `href`!",
    "bankId": "NET6-S053",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1090,
    "questionText": "Which HTML Helper generates a link to Product/Details/7?",
    "options": [
      "@Html.TextBox(\"Details\", \"Details\", \"Product\")",
      "@Html.CheckBox(\"Details\")",
      "@Html.Raw(\"Product\", \"Details\", 7)",
      "@Html.ActionLink(\"Details\", \"Details\", \"Product\", new { id = 7 }, null)"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Thứ tự tham số rất hay hỏi thi của **`@Html.ActionLink`**):\n- Bản 2 tham số (cùng Controller hiện tại): `@Html.ActionLink(linkText: \"Danh sách\", actionName: \"Index\")`.\n- Bản 3 tham số (khác Controller): `@Html.ActionLink(linkText: \"Trang chủ\", actionName: \"Index\", controllerName: \"Home\")`.\n- Bản 5 tham số (có cả `routeValues` và `htmlAttributes`): **`@Html.ActionLink(\"Xem chi tiết\", \"Details\", \"Product\", new { id = 7 }, new { @class = \"btn btn-sm btn-primary\" })`**!\n✅ Giải thích đáp án đúng: Luôn nhớ tham số **đầu tiên** của `Html.ActionLink` là **chữ hiển thị của đường link (`linkText`)**, tham số **thứ hai** mới là **`actionName`**, và tham số **thứ ba** là **`controllerName`**!\n⚠️ Bẫy kinh điển của `Html.ActionLink`: Nếu gọi bản 4 tham số `@Html.ActionLink(\"Xem\", \"Details\", new { id = 7 }, null)` thì đúng cho cùng Controller; nhưng nếu gọi 4 tham số với `\"Product\"` ở vị trí thứ 3 kèm `new { id = 7 }` ở vị trí thứ 4 mà thiếu `null` thứ 5, C# sẽ nhầm `\"Product\"` là `routeValues` và `new { id = 7 }` là `htmlAttributes`! Vì vậy khi truyền cả `controllerName` và `routeValues`, luôn truyền đủ 5 tham số (tham số cuối `htmlAttributes` để `null` hoặc `new { @class = \"...\" }`)!",
    "bankId": "NET6-S054",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1085,
    "questionText": "Which service registration includes MVC controllers and views?",
    "options": [
      "builder.Services.AddControllersWithViews()",
      "builder.Services.AddControllers()",
      "Application.EnableVisualStyles()",
      "Console.ReadKey()"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Phân biệt rõ 3 hàm đăng ký dịch vụ Web trong `Program.cs` của ASP.NET Core:\n1. **`builder.Services.AddControllersWithViews();`**: chuẩn cho dự án **ASP.NET Core MVC** (hỗ trợ đầy đủ Controllers, Model Binding, Filters, Anti-forgery VÀ Razor View Engine `.cshtml`, Tag Helpers, `TempData`)!\n2. `builder.Services.AddControllers();`: chuẩn cho dự án thuần **RESTful Web API** (bỏ phần Razor View Engine cho nhẹ).\n3. `builder.Services.AddRazorPages();`: dành cho mô hình Razor Pages.\n✅ Giải thích đáp án đúng: Dự án MVC có giao diện View luôn đăng ký bằng **`AddControllersWithViews()`**.\n⚠️ Bẫy thường gặp: Tạo project từ template Web API (`AddControllers()`) rồi thêm file `.cshtml` và gọi `return View()` sẽ bị lỗi thiếu dịch vụ View Engine nếu chưa đổi lên `AddControllersWithViews()`!",
    "bankId": "NET6-S055",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1080,
    "questionText": "Which helper returns pdfBytes as a downloadable PDF named Report.pdf?",
    "options": [
      "Json(pdfBytes, \"application/pdf\", \"Report.pdf\")",
      "File(pdfBytes, \"application/pdf\", \"Report.pdf\")",
      "NotFound(\"Report.pdf\")",
      "RedirectToAction(\"Report.pdf\")"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Phương thức **`File(...)`** trên `Controller` hỗ trợ trả về tập tin từ mảng `byte[]` (`FileContentResult`), từ luồng `Stream` (`FileStreamResult`), hoặc từ đường dẫn trong `wwwroot` (`VirtualFileResult`):\n- Nếu **KHÔNG** truyền tham số thứ 3 (`fileDownloadName`): trình duyệt mở xem trực tiếp trên tab (`Content-Disposition: inline`).\n- Nếu **CÓ** truyền tham số thứ 3 `\"BaoCao.pdf\"`: MVC gắn `Content-Disposition: attachment; filename=\"BaoCao.pdf\"` kích hoạt tải tệp về máy!\n✅ Giải thích đáp án đúng: Xuất file PDF, Excel (`.xlsx`), CSV hay ZIP từ Controller luôn dùng **`return File(bytesOrStream, contentType, fileName)`**.\n⚠️ Mẹo MIME Type hay gặp: PDF là `\"application/pdf\"`, CSV là `\"text/csv\"`, Excel `.xlsx` là `\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet\"`.",
    "bankId": "NET6-S056",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1075,
    "questionText": "Which attribute normally requires an authenticated user?",
    "options": [
      "[AllowAnonymous]",
      "[Required]",
      "[Authorize]",
      "[Serializable]"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`[Authorize]`** (`Microsoft.AspNetCore.Authorization.AuthorizeAttribute`) là bộ lọc bảo vệ truy cập nền tảng của ASP.NET MVC:\n- `[Authorize]` không tham số: chỉ cần đã đăng nhập (`User.Identity.IsAuthenticated == true`).\n- `[Authorize(Roles = \"Admin,Teacher\")]`: phải đăng nhập VÀ thuộc vai trò `Admin` HOẶC `Teacher`.\n✅ Giải thích đáp án đúng: Yêu cầu đăng nhập trước khi vào Action/Controller dùng **`[Authorize]`**.\n⚠️ Bẫy phân quyền `OR` vs `AND`: Viết chung 1 dòng `[Authorize(Roles = \"Admin,Teacher\")]` là phép **`OR`** (1 trong 2 quyền là vào được); còn đặt 2 dòng `[Authorize(Roles = \"Admin\")]` và `[Authorize(Roles = \"Teacher\")]` chồng nhau là phép **`AND`** (phải có đồng thời cả 2 quyền)!",
    "bankId": "NET6-S057",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1070,
    "questionText": "Which Tag Helper displays model-level validation errors?",
    "options": [
      "<div asp-controller-summary=\"ErrorList\"></div>",
      "<div asp-route-validation=\"AllErrors\"></div>",
      "<div asp-action-validate=\"SummaryOnly\"></div>",
      "<div asp-validation-summary=\"ModelOnly\"></div>"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Phân biệt 2 chế độ cực hữu ích của **`asp-validation-summary`** (`ValidationSummary` enum):\n- **`ModelOnly`**: chỉ hiển thị ở khung đầu form những lỗi chung cấp toàn form (`ModelState.AddModelError(\"\", \"Sai tài khoản hoặc mật khẩu!\");`), còn lỗi riêng từng ô nhường cho `<span asp-validation-for=\"...\">` hiển thị!\n- **`All`**: gom liệt kê tất cả cả lỗi chung lẫn lỗi từng ô lên đầu form.\n✅ Giải thích đáp án đúng: Hiển thị khung tóm tắt lỗi xác thực trên form dùng **`asp-validation-summary`** (tương đương HTML Helper `@Html.ValidationSummary(...)`).\n⚠️ Bẫy thường gặp: Nếu đặt `asp-validation-summary=\"None\"` thì thẻ `<div>` sẽ tắt không hiển thị bất kỳ lỗi tổng hợp nào!",
    "bankId": "NET6-S058",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1065,
    "questionText": "Where are ordinary cookies and ASP.NET Core session data stored?",
    "options": [
      "Cookies in the browser; session data in server-side backing storage identified by a session cookie.",
      "Cookies only in SQL Server; session data only in the public URL.",
      "Cookies support unlimited multi-gigabyte storage.",
      "Users cannot delete or modify ordinary cookies."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (So sánh **Cookie** vs **Session** trong lập trình Web .NET):\n- **Cookie (Client-side)**: nằm trên máy người dùng (`Response.Cookies.Append(...)` / `Request.Cookies[...]`), dung lượng nhỏ ~**4 KB**.\n- **Session (Server-side)**: dữ liệu thật nằm trên RAM/Redis của Server, hết hạn sau thời gian không hoạt động (`IdleTimeout`, thường 20–30 phút).\n✅ Giải thích đáp án đúng: Cookie lưu ở **Client Browser**, còn dữ liệu Session lưu ở **Server**.\n⚠️ Bảo mật Cookie bắt buộc nhớ: Không lưu thông tin nhạy cảm dạng rõ trong Cookie và luôn bật `HttpOnly = true`, `Secure = true`, `SameSite = Lax/Strict` cho Cookie xác thực!",
    "bankId": "NET6-S059",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1060,
    "questionText": "Which object exposes Request, Response, User, Session and Connection for the current request?",
    "options": [
      "DbContext",
      "HttpContext",
      "GraphicsContext",
      "AppDomain"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mỗi khi máy chủ Web nhận một yêu cầu HTTP mới, ASP.NET Core gói toàn bộ thông tin của vòng đời yêu cầu đó vào đối tượng **`HttpContext`**:\n- `HttpContext.Request`: đọc `Headers`, `Cookies`, `Query`, `Form`, `Method`, `Path`.\n- `HttpContext.Response`: ghi `StatusCode`, `Headers`, `Cookies`.\n- `HttpContext.User` (`ClaimsPrincipal`): đọc thông tin người dùng đã đăng nhập (`User.Identity.Name`, `User.IsInRole(\"Admin\")`, `User.FindFirstValue(ClaimTypes.NameIdentifier)`).\n- `HttpContext.Session`: đọc/ghi Session.\n✅ Giải thích đáp án đúng: Ngữ cảnh bao trùm mọi thông tin HTTP trong một request là **`HttpContext`** (trên `ControllerBase` còn có các thuộc tính tắt trỏ thẳng vào nó là `this.Request`, `this.Response`, `this.User`).\n⚠️ Lưu ý khi cần truy cập `HttpContext` bên ngoài Controller (ví dụ trong lớp Service): Đăng ký `builder.Services.AddHttpContextAccessor();` và tiêm giao diện `IHttpContextAccessor`!",
    "bankId": "NET6-S060",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1055,
    "questionText": "What is a ViewModel?",
    "options": [
      "A mandatory database table for each screen",
      "A JavaScript replacement for Razor",
      "A class tailored to a view's display/input and validation needs.",
      "Another name for DbContext"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Tại sao mọi dự án ASP.NET MVC + EF Code First chuyên nghiệp đều tách riêng **Entity** (trong `Models/Entities`) và **ViewModel** (trong `ViewModels`)?\n1. **Gom dữ liệu đa bảng**: Màn hình Chi tiết Khóa học cần cả thông tin `Course`, danh sách `Lessons` và `SelectList` Giảng viên trong đúng 1 đối tượng `@model`!\n2. **Validation riêng theo từng màn hình**: Form Đăng ký cần thêm `ConfirmPassword` (cột không tồn tại dưới DB!).\n3. **Bảo mật chống Over-Posting**: Ngăn người dùng sửa lén các cột `Role`, `CreatedAt`, `PasswordHash` của Entity thật!\n✅ Giải thích đáp án đúng: `ViewModel` là lớp C# phục vụ riêng cho tầng View/Controller, hoàn toàn KHÔNG khai báo làm bảng `DbSet` trong `DbContext`!\n⚠️ Mẹo thực tế: Trong dự án lớn, người ta thường dùng thư viện `AutoMapper` / `Mapster` (hoặc viết hàm mở rộng `.ToViewModel()`) để ánh xạ nhanh giữa Entity và ViewModel.",
    "bankId": "NET6-S061",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1050,
    "questionText": "Which Razor loop renders one table row per Student in Model?",
    "options": [
      "foreach (var sv in @model) { <tr><td>sv.StudentCode</td><td>sv.FullName</td></tr> }",
      "@loop (Model as sv) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }",
      "@while (Student sv in Model) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }",
      "@foreach (var sv in Model) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc chuyển ngữ cảnh tự động cực thông minh của Razor bên trong khối `@foreach (...) { ... }` hoặc `@if (...) { ... }`:\n- Bắt đầu vòng lặp bằng **`@foreach (var sv in Model)`** (chú ý chữ **`Model` viết hoa chữ `M`**, và bên trong ngoặc tròn của `@foreach` đã là vùng code C# sẵn nên không viết `@Model` dư dấu `@` nữa!).\n- Bên trong `{ ... }`, ngay khi Razor gặp một thẻ mở HTML như **`<tr>`**, nó tự động chuyển về ngữ cảnh HTML; bên trong thẻ `<td>`, muốn in giá trị biến C# bạn đặt dấu **`@`** trước biểu thức: **`<td>@sv.FullName</td>`**!\n✅ Giải thích đáp án đúng: `@foreach (var sv in Model) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }` là đoạn mã kinh điển trên mọi trang danh sách MVC.\n⚠️ Bẫy cú pháp: Viết `in @model` (chữ `m` thường) hoặc quên dấu `@` trước `sv.FullName` bên trong `<td>` đều là lỗi rất hay gặp khi mới viết Razor!",
    "bankId": "NET6-S062",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1045,
    "questionText": "What does the parameterless app.Run() call do in a typical minimal-hosting Program.cs?",
    "options": [
      "Starts the web host and blocks until shutdown.",
      "Deletes and recreates the database.",
      "Opens a Windows Forms window on Linux.",
      "Only checks Razor syntax and immediately exits."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Cấu trúc 4 bước mạch lạc của tệp `Program.cs` trong mọi dự án **ASP.NET Core MVC** hiện đại:\n1. `var builder = WebApplication.CreateBuilder(args);` (nạp cấu hình `appsettings.json`, logging, DI builder).\n2. `builder.Services.Add...` (đăng ký DI: `AddControllersWithViews()`, `AddDbContext<AppDbContext>(...)`, `AddScoped<...>()`).\n3. `var app = builder.Build();` và cấu hình **Middleware Pipeline**.\n4. **`app.Run();`**: chính thức kích hoạt Web Host / **Kestrel Web Server** lắng nghe cổng mạng phục vụ người dùng cho tới khi nhận tín hiệu tắt server!\n✅ Giải thích đáp án đúng: `app.Run();` khởi chạy máy chủ Web lắng nghe các HTTP Requests.\n⚠️ Lưu ý: Mọi cấu hình `builder.Services.Add...` bắt buộc phải viết **TRƯỚC** dòng `var app = builder.Build();`, và mọi `app.Use...` / `app.Map...` phải viết **TRƯỚC** dòng `app.Run();`!",
    "bankId": "NET6-S063",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1040,
    "questionText": "Which helper returns a plain-text success response?",
    "options": [
      "View(\"OK - Server Healthy\")",
      "Content(\"OK - Server Healthy\", \"text/plain\")",
      "PartialView(\"OK - Server Healthy\")",
      "NotFound(\"OK - Server Healthy\")"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Phương thức **`Content(string content, string contentType)`** tạo ra một **`ContentResult`** ghi thẳng chuỗi văn bản vào thân HTTP Response với mã HTTP 200 OK mà không đi qua Razor View Engine.\n✅ Giải thích đáp án đúng: Rất tiện lợi cho các endpoint kiểm tra sức khỏe hệ thống (`/health`), webhook xác thực domain hoặc trả nội dung văn bản/XML/HTML động tùy chỉnh.\n⚠️ Bẫy cực hay gặp: Viết `return View(\"Xin chào\");` vì tưởng `View(...)` sẽ in chữ `\"Xin chào\"` ra màn hình — thực tế `View(\"Xin chào\")` hiểu chuỗi đó là **tên tệp `.cshtml` cần tìm** nên lập tức ném lỗi không tìm thấy `Views/Home/Xin chào.cshtml`! Muốn in thẳng chuỗi văn bản phải dùng **`return Content(\"Xin chào\");`**!",
    "bankId": "NET6-S064",
    "source": {
      "kind": "supplemental"
    }
  }
];
