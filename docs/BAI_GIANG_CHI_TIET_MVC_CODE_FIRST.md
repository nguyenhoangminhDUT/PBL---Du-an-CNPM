# BÀI GIẢNG CHI TIẾT TỪ GỐC ĐẾN NGỌN: ASP.NET CORE MVC & ENTITY FRAMEWORK CODE FIRST

> [!IMPORTANT]
> **Mục tiêu của tài liệu này:** Giúp bạn hiểu **tận gốc bản chất** từng dòng lệnh, từng thư mục và từng quy ước ngầm của **ASP.NET Core MVC** kết hợp **Entity Framework (EF Core) Code First** — đúng theo mạch giảng trên lớp của thầy/anh **Đặng Hoài Phương** (đã giải mã toàn bộ phần ghi âm buổi 1 trên Teams và giảng nối tiếp trọn vẹn sang Phần 2: **EF Code First, Migrations, Dependency Injection & Full CRUD 1–N**), kèm hệ thống **20 bẫy trắc nghiệm đơn & đa lựa chọn** sát đề thi thực tế tại DUT.

---

## Mục Lục Nhanh
1. [Chương 1 — Giải phẫu từng thư mục Project ASP.NET Core MVC vừa tạo](#chương-1--giải-phẫu-từng-thư-mục-project-aspnet-core-mvc-vừa-tạo)
2. [Chương 2 — Đường đi của một URL: Routing & Quy ước Controller → View](#chương-2--đường-đi-của-một-url-routing--quy-ước-controller--view)
3. [Chương 3 — Razor View `.cshtml`, Bố cục "3 Phòng" `_Layout.cshtml` & Tag Helpers](#chương-3--razor-view-cshtml-bố-cục-3-phòng-_layoutcshtml--tag-helpers)
4. [Chương 4 — Bản chất 4 Con Đường Truyền Dữ Liệu (`ViewData`, `ViewBag`, `TempData`, `@model` vs `@Model`)](#chương-4--bản-chất-4-con-đường-truyền-dữ-liệu-viewdata-viewbag-tempdata-model-vs-model)
5. [Chương 5 — Phần 2 Bài Giảng: Bản chất Entity Framework Core Code First (Từ Class C# Sinh Ra Database)](#chương-5--phần-2-bài-giảng-bản-chất-entity-framework-core-code-first-từ-class-c-sinh-ra-database)
6. [Chương 6 — Kết nối Dependency Injection, Chạy Migrations & Full CRUD 1–N Thực Chiến](#chương-6--kết-nối-dependency-injection-chạy-migrations--full-crud-1n-thực-chiến)
7. [Chương 7 — Bảng Đối Chiếu Nhanh 1 Trang & 20 Bẫy Trắc Nghiệm Kinh Điển (1 Đáp Án & Chọn Nhiều Đáp Án)](#chương-7--bảng-đối-chiếu-nhanh-1-trang--20-bẫy-trắc-nghiệm-kinh-điển-1-đáp-án--chọn-nhiều-đáp-án)

---

## Chương 1 — Giải phẫu từng thư mục Project ASP.NET Core MVC vừa tạo

Khi bạn mở Visual Studio → chọn mẫu **ASP.NET Core Web App (Model-View-Controller)** → bấm **Create**, Visual Studio sinh sẵn một cây thư mục. Đừng học vẹt — hãy nhìn đúng vai trò vật lý của từng thành phần từ trên xuống dưới như lúc mở Solution Explorer trên lớp:

```text
WebStudentMVC/
├── bin/ & obj/                     # (Ẩn trong Solution Explorer, hiện trong File Explorer)
├── Connected Services/             # Kết nối dịch vụ ngoài (Azure, gRPC, OpenAPI...)
├── Dependencies/                   # Nơi chứa các gói thư viện NuGet (EF Core, Bootstrap...)
├── Properties/
│   └── launchSettings.json         # Cấu hình cổng chạy thử cục bộ (http / https / IIS Express)
├── wwwroot/                        # Web Root: Chứa TÀI NGUYÊN TĨNH công khai (css, js, lib/bootstrap, ảnh)
├── Controllers/                    # Chứa các lớp điều phối nhận Request (HomeController.cs, StudentController.cs)
├── Models/                         # Chứa các lớp dữ liệu nghiệp vụ, EF Entities & ViewModels (Student.cs, ErrorViewModel.cs)
├── Views/                          # Chứa các tệp giao diện Razor (.cshtml)
│   ├── Home/                       # View riêng của HomeController (Index.cshtml, Privacy.cshtml)
│   ├── Shared/                     # Khung giao diện dùng chung (_Layout.cshtml, Error.cshtml)
│   ├── _ViewImports.cshtml         # Khai báo @using và kích hoạt Tag Helpers dùng chung toàn bộ Views
│   └── _ViewStart.cshtml           # Tự chạy đầu tiên trước mọi View để gán mặc định Layout = "_Layout"
├── appsettings.json                # Lưu cấu hình ứng dụng & Chuỗi kết nối CSDL (ConnectionStrings)
└── Program.cs                      # Trái tim khởi động: Đăng ký Dịch vụ (DI) + Đường ống Middleware + Routing
```

### 1.1. Giải thích bản chất từng thành phần dễ nhầm nhất

1. **`bin/` và `obj/` (Build Artifacts — vì sao nộp bài/đẩy Git luôn xóa hoặc đưa vào `.gitignore`?)**
   - Khi bấm `Build` / `F5`, trình biên dịch C# (`Roslyn`) biên dịch mã nguồn `.cs` thành mã trung gian **CIL/MSIL** nằm trong các tệp `.dll` / `.exe` ở thư mục `bin/` (Binary), còn các tệp trung gian ghép nối từng phần nằm ở `obj/` (Object).
   - **Bản chất:** Xóa sạch 2 thư mục `bin/` và `obj/` đi rồi bấm `Build` lại, Visual Studio sẽ tái tạo mới 100%. Khi gửi bài cho giảng viên hoặc đẩy Git, bỏ 2 thư mục này giúp dung lượng giảm từ hàng trăm MB xuống chỉ còn vài trăm KB.

2. **`Properties/launchSettings.json`**
   - Chứa các **Run Profiles** (`http`, `https`, `IIS Express`) quyết định khi bạn bấm nút tam giác xanh trên Visual Studio thì trình duyệt sẽ mở ở cổng nào (ví dụ `https://localhost:7125` hay `http://localhost:5042`) và biến môi trường `ASPNETCORE_ENVIRONMENT` là `"Development"`.
   - **Điểm hay hỏi thi:** Tệp này **chỉ dùng trên máy lập trình viên khi chạy Debug cục bộ**, không dùng để cấu hình máy chủ Production khi đã Publish.

3. **`wwwroot/` (Web Root — Cửa ngõ duy nhất phục vụ tệp tĩnh)**
   - Trong ASP.NET Core MVC, mọi tệp mã nguồn ở ngoài (`Controllers/`, `Models/`, `appsettings.json`) đều bị chặn tuyệt đối không cho trình duyệt tải trực tiếp vì lý do bảo mật.
   - **Chỉ những tệp đặt bên trong `wwwroot/`** (như `wwwroot/css/site.css`, `wwwroot/js/site.js`, `wwwroot/lib/bootstrap/...`, ảnh logo) mới được phục vụ trực tiếp qua URL tĩnh (ví dụ gõ `/css/site.css` trên trình duyệt) nhờ Middleware **`app.UseStaticFiles()`** trong `Program.cs`.
   - Trong mẫu mặc định, thư mục `wwwroot/lib/bootstrap` đã cài sẵn thư viện CSS **Bootstrap** — đó là lý do trong View chỉ cần viết `class="text-center text-primary btn btn-success"` là chữ tự căn giữa, đổi màu và đóng khung nút bấm đẹp ngay mà không cần tự viết CSS thủ công.

4. **Ba trụ cột kiến trúc MVC (`Models` – `Views` – `Controllers`)**
   - **`Model` (`Models/`)**: Đại diện cho **dữ liệu, cấu trúc bảng CSDL (Entities), ViewModels và quy tắc kiểm tra hợp lệ (Validation/Business Logic)**. *Lưu ý:* `Model` hoàn toàn không biết HTML hay giao diện trông như thế nào.
   - **`View` (`Views/*.cshtml`)**: Chỉ chịu trách nhiệm **hiển thị (Presentation)** dữ liệu nhận được thành mã HTML trả về trình duyệt. *Tuyệt đối không viết câu lệnh kết nối SQL hay xử lý nghiệp vụ phức tạp trực tiếp trong View.*
   - **`Controller` (`Controllers/*Controller.cs`)**: Là **"nhạc trưởng" điều phối** — tiếp nhận yêu cầu HTTP từ người dùng, gọi tầng Model/DbContext lấy hoặc lưu dữ liệu, rồi quyết định chọn View nào (hoặc chuyển hướng đi đâu) để phản hồi.

> [!TIP]
> **Bảng "Giải mã nhanh" bản chép tự động Microsoft Teams buổi giảng MVC 1 (giúp bạn đối chiếu 1-1 với file Word trên lớp):**
> - *"pin và ốc rác"* → Hai thư mục biên dịch **`bin/`** và **`obj/`**.
> - *"Đất nước rút"* → Thư mục tài nguyên tĩnh **`wwwroot/`**.
> - *"bút / bút cát / test sinh tờ"* → Thư viện CSS **`Bootstrap`** và class căn giữa **`text-center`**.
> - *"còn trailer / còn cho lơ"* → Lớp điều phối **`Controller`** (`HomeController`, `StudentController`).
> - *"cái rút / defor value"* → Mẫu định tuyến **`Route`** (`{controller=Home}/{action=Index}/{id?}`) và **Default Value**.
> - *"Race Pay / viết cố suy sáp / Chấm CSH Timail"* → Trang **Razor Page / Razor View** viết code C# trong tệp **`.cshtml`**.
> - *"3 phòng: HD, Footer, IBDonet"* → Tệp bố cục **`_Layout.cshtml`** gồm Header, **`@RenderBody()`** và Footer.
> - *"Yêu data / bepack / view bát / đèn anamit / ca cằm"* → **`ViewData`**, **`ViewBag`** kiểu động **`dynamic`**, và ký tự **`@`** (a còng).
> - *"mua đồ"* → Lớp dữ liệu **`Model`** (`@model` / `@Model`).

---

## Chương 2 — Đường đi của một URL: Routing & Quy ước Controller → View

### 2.1. Sơ đồ vòng đời xử lý 1 HTTP Request trong ASP.NET Core MVC

```mermaid
sequenceDiagram
    autonumber
    actor User as "Trình duyệt (Người dùng)"
    participant Pipe as "Middleware & Routing (Program.cs)"
    participant Ctrl as "StudentController.cs"
    participant DB as "Model / AppDbContext (SQL Server)"
    participant View as "Razor View (Views/Student/Index.cshtml)"

    User->>Pipe: Gửi HTTP GET /Student/Index
    Pipe->>Pipe: Khớp mẫu "{controller=Home}/{action=Index}/{id?}"
    Pipe->>Ctrl: Khởi tạo StudentController (tiêm AppDbContext qua DI) & gọi Index()
    Ctrl->>DB: Truy vấn danh sách sinh viên (_db.Students.Include(...).ToListAsync())
    DB-->>Ctrl: Trả về List<Student>
    Ctrl->>View: Gọi return View(students)
    View->>View: Ghép vào @RenderBody() của _Layout.cshtml & chạy mã C# (@)
    View-->>User: Trả về trang HTML hoàn chỉnh (HTTP 200 OK)
```

### 2.2. Giải phẫu mẫu định tuyến mặc định (Conventional Routing)

Mở cuối tệp `Program.cs`, bạn sẽ thấy đoạn cấu hình định tuyến kinh điển:

```csharp
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");
```

Hãy bóc tách từng mảnh của chuỗi `"{controller=Home}/{action=Index}/{id?}"`:
1. **`{controller=Home}`**: Phân đoạn thứ 1 sau tên miền là tên **Controller** (không kèm chữ `Controller`). Nếu người dùng bỏ trống không gõ phân đoạn này, hệ thống tự lấy giá trị mặc định là **`Home`** (tức gọi lớp **`HomeController`**).
2. **`{action=Index}`**: Phân đoạn thứ 2 là tên **phương thức Action** công khai (`public`) bên trong Controller đó. Nếu người dùng bỏ trống phân đoạn thứ 2, hệ thống tự lấy giá trị mặc định là **`Index`** (tức gọi hàm **`Index()`**).
3. **`{id?}`**: Phân đoạn thứ 3 là tham số `id`. Dấu chấm hỏi **`?`** ở cuối nghĩa là **tham số tùy chọn (Optional)** — có truyền trên URL cũng khớp, mà không truyền vẫn khớp bình thường!

**Ví dụ thực tế cực hay ra thi trắc nghiệm:**

| URL người dùng gõ trên trình duyệt | `{controller}` | `{action}` | `{id?}` | Lớp & Hàm C# được gọi thực tế |
| :--- | :--- | :--- | :--- | :--- |
| `/` (chỉ vào trang chủ) | `Home` *(mặc định)* | `Index` *(mặc định)* | `null` | `HomeController.Index()` |
| `/Home` | `Home` | `Index` *(mặc định)* | `null` | `HomeController.Index()` |
| `/Home/Index` | `Home` | `Index` | `null` | `HomeController.Index()` |
| `/Home/Index/15` | `Home` | `Index` | `"15"` | `HomeController.Index(int? id)` với `id = 15` |
| `/Home/Privacy` | `Home` | `Privacy` | `null` | `HomeController.Privacy()` |
| `/Student` | `Student` | `Index` *(mặc định)* | `null` | `StudentController.Index()` |
| `/Student/Details/7` | `Student` | `Details` | `"7"` | `StudentController.Details(7)` |

> [!NOTE]
> **Định tuyến bằng Thuộc tính (Attribute Routing):** Ngoài bảng định tuyến quy ước ở `Program.cs`, ASP.NET Core MVC còn cho phép gắn trực tiếp đường dẫn lên trên đầu lớp hoặc hàm Action, ví dụ `[Route("sinh-vien")]` và `[HttpGet("chi-tiet/{id:int}")]`. Khi một Action đã gắn **Attribute Routing**, nó sẽ **ưu tiên dùng đường dẫn của Attribute đó** thay vì mẫu Conventional Routing mặc định.

### 2.3. Quy ước tự động tìm tệp giao diện View (Convention over Configuration)

Tại sao trong `StudentController`, hàm `public IActionResult Index()` chỉ viết gọn đúng một câu `return View();` mà không hề ghi tên file, nhưng ASP.NET vẫn tìm đúng trang giao diện?

Quy ước bất biến của **Razor View Engine**:
1. Lấy tên lớp `StudentController` → **cắt bỏ hậu tố `"Controller"`** → còn lại **`"Student"`**.
2. Lấy tên hàm Action đang chạy → **`"Index"`**.
3. Tự động dò tìm tệp `.cshtml` theo đúng **thứ tự 2 nơi**:
   - **Ưu tiên 1:** `Views/Student/Index.cshtml` (`Views/<TênControllerBỏHậuTố>/<TênAction>.cshtml`)
   - **Ưu tiên 2 (nếu nơi 1 không có):** `Views/Shared/Index.cshtml` (`Views/Shared/<TênAction>.cshtml`)
   - **Nếu cả 2 nơi đều không có:** Ném ngoại lệ Runtime `InvalidOperationException: The view 'Index' was not found. The following locations were searched: /Views/Student/Index.cshtml, /Views/Shared/Index.cshtml`.

### 2.4. Phân biệt rạch ròi 3 câu lệnh trả về trong Action (Cực dễ sập bẫy!)

Giả sử bạn đang đứng trong phương thức `Index()` của `HomeController`:

```csharp
public class HomeController : Controller
{
    // Trường hợp 1: Trả về View mặc định trùng tên Action -> tìm Views/Home/Index.cshtml
    public IActionResult Index()
    {
        return View();
    }

    // Trường hợp 2: Vẫn ở URL /Home/UseOtherView, KHÔNG chạy hàm Index1(),
    // chỉ mượn tệp giao diện Views/Home/Index1.cshtml để hiển thị HTML!
    public IActionResult UseOtherView()
    {
        // Cách A: Ghi tên View trong cùng thư mục Views/Home/
        return View("Index1");
        // Cách B: Ghi đường dẫn tuyệt đối tính từ gốc dự án (phải có đuôi .cshtml)
        // return View("~/Views/Student/Index.cshtml");
    }

    // Trường hợp 3: Trả mã HTTP 302 bảo trình duyệt ĐỔI URL sang /Home/Privacy
    // và gửi một HTTP Request MỚI tinh để chạy hàm Privacy() từ đầu!
    public IActionResult GoToPrivacy()
    {
        return RedirectToAction("Privacy");
        // Nếu chuyển sang Controller khác: return RedirectToAction("Index", "Student");
    }
}
```

- **`return View("Privacy");`**: Thanh địa chỉ trình duyệt **giữ nguyên URL cũ**, Server **KHÔNG** chạy code trong hàm `Privacy()`, chỉ lấy file `Privacy.cshtml` đắp lên trả về HTTP `200 OK` (nếu `Privacy.cshtml` cần dữ liệu mà bạn chưa nạp thì sẽ bị `NullReferenceException`!).
- **`return RedirectToAction("Privacy");`**: Server trả về HTTP `302 Found`, thanh địa chỉ trình duyệt **nhảy sang `/Home/Privacy`**, trình duyệt gọi lại Server chạy trọn vẹn toàn bộ code bên trong hàm `Privacy()`!

---

## Chương 3 — Razor View `.cshtml`, Bố cục "3 Phòng" `_Layout.cshtml` & Tag Helpers

### 3.1. Cú pháp Razor (`@`) — Viết C# mượt mà ngay giữa lòng HTML

Tệp `.cshtml` (C# + HTML) được **Razor View Engine** biên dịch và thực thi **100% ở phía Máy chủ (Server-side)** thành mã HTML thuần túy rồi mới gửi xuống trình duyệt (trình duyệt không bao giờ nhìn thấy code C# của bạn!).

```html
@* 1. Chú thích phía Server: Hoàn toàn BIẾN MẤT khi người dùng bấm Ctrl+U View Source trên trình duyệt! *@
<!-- Chú thích HTML thường: Vẫn xuất hiện công khai trong mã nguồn trang trên trình duyệt -->

@{
    // 2. Khối lệnh C# nhiều dòng (Razor Code Block): Khai báo biến, tính toán (kết thúc lệnh bằng dấu ;)
    ViewData["Title"] = "Danh sách Sinh viên";
    int currentYear = DateTime.Now.Year;
    string alertHtml = "<b>Thông báo khẩn!</b>";
}

<!-- 3. Biểu thức C# nội tuyến (@): Tự động HTML-Encode để CHỐNG TẤN CÔNG XSS! -->
<p>Năm học hiện tại: @currentYear - Điểm cộng: @(8.5 + 1.0)</p>
<p>Chuỗi đã mã hóa an toàn (in ra nguyên chữ &lt;b&gt;): @alertHtml</p>

<!-- 4. In HTML thô không mã hóa (CHỈ DÙNG khi dữ liệu sạch 100%, cẩn thận lỗ hổng XSS!): -->
<p>Chuỗi in đậm thật: @Html.Raw(alertHtml)</p>

<!-- 5. In ký tự @ thật trong địa chỉ Email (dùng hai dấu @@): -->
<p>Liên hệ hỗ trợ: support@@dut.udn.vn</p>

<!-- 6. Cấu trúc điều khiển @if và @foreach: -->
@if (currentYear >= 2026)
{
    <span class="badge bg-success">Chương trình chuẩn mới</span>
}
```

### 3.2. Mô hình "3 Phòng" của `Views/Shared/_Layout.cshtml`

Nếu một website có 50 màn hình mà màn hình nào cũng copy-paste lại thanh Menu (Header), link Bootstrap CSS và chân trang (Footer), khi muốn thêm 1 mục Menu bạn sẽ phải mở sửa cả 50 tệp!
Vì vậy ASP.NET Core MVC sinh ra tệp khung xương chung **`Views/Shared/_Layout.cshtml`** chia trang web thành **3 vùng rõ rệt**:

```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="utf-8" />
    <!-- Lấy tiêu đề từng trang con gán qua ViewData["Title"] -->
    <title>@ViewData["Title"] - Quản Lý Sinh Viên DUT</title>
    <link rel="stylesheet" href="~/lib/bootstrap/dist/css/bootstrap.min.css" />
</head>
<body>
    <!-- [PHÒNG 1] HEADER: Thanh điều hướng (Navbar) xuất hiện ở mọi trang -->
    <header>
        <nav class="navbar navbar-expand-sm navbar-light bg-white border-bottom mb-3">
            <div class="container-fluid">
                <a class="navbar-brand" asp-controller="Home" asp-action="Index">DUT Portal</a>
                <ul class="navbar-nav flex-grow-1">
                    <li class="nav-item">
                        <a class="nav-link text-dark" asp-controller="Home" asp-action="Index">Trang chủ</a>
                    </li>
                    <!-- Gắn thêm mục Quản lý Sinh viên trỏ tới StudentController.Index() -->
                    <li class="nav-item">
                        <a class="nav-link text-dark" asp-controller="Student" asp-action="Index">Sinh viên</a>
                    </li>
                </ul>
            </div>
        </nav>
    </header>

    <!-- [PHÒNG 2] PHẦN RUỘT ĐỘNG: Bắt buộc có ĐÚNG 1 LẦN @RenderBody() -->
    <div class="container">
        <main role="main" class="pb-3">
            @RenderBody()
        </main>
    </div>

    <!-- [PHÒNG 3] FOOTER & SCRIPTS CUỐI TRANG -->
    <footer class="border-top footer text-muted">
        <div class="container">&copy; 2026 - Khoa CNTT</div>
    </footer>

    <script src="~/lib/jquery/dist/jquery.min.js"></script>
    <script src="~/lib/bootstrap/dist/js/bootstrap.bundle.min.js"></script>
    <!-- Vùng nhúng JS tùy chọn của từng trang con (required: false nghĩa là trang con KHÔNG có @section Scripts cũng không lỗi!) -->
    @await RenderSectionAsync("Scripts", required: false)
</body>
</html>
```

### 3.3. Ai tự động gắn `_Layout.cshtml` cho mọi View? (`_ViewStart.cshtml` & `_ViewImports.cshtml`)

- **`Views/_ViewStart.cshtml`**: Chứa đoạn mã:
  ```csharp
  @{
      Layout = "_Layout";
  }
  ```
  Tệp này **chạy tự động TRƯỚC khi bất kỳ View con nào được render**. Nhờ đó bạn không cần lặp lại dòng `Layout = "_Layout";` ở từng file `.cshtml`.
  - *Câu hỏi bẫy hay gặp:* Nếu một trang con đặc biệt (ví dụ trang `Login.cshtml` hoặc trang xuất phiếu điểm in PDF) **không muốn dùng khung `_Layout` chung** thì làm thế nào? → Chỉ cần mở đầu tệp `Login.cshtml` và ghi đè **`@{ Layout = null; }`** (hoặc `@{ Layout = "_AdminLayout"; }`)! Vì code của View con chạy **sau** `_ViewStart.cshtml` nên nó ghi đè hoàn toàn hợp lệ!
- **`Views/_ViewImports.cshtml`**: Khai báo sẵn các không gian tên `@using WebStudentMVC.Models` và dòng kích hoạt **Tag Helpers** `@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers` cho tất cả các View trong thư mục.
- **Tag Helpers (`asp-controller`, `asp-action`, `asp-route-id`, `asp-for`)**: Thay vì gõ cứng thẻ `<a href="/Student/Edit/5">` rất dễ vỡ link khi đổi cấu hình Route, ta viết:
  ```html
  <a asp-controller="Student" asp-action="Edit" asp-route-id="@item.Id" class="btn btn-sm btn-warning">Sửa</a>
  ```
  Razor ở phía Server sẽ tự động tra bảng Routing và sinh ra `<a href="/Student/Edit/5" class="btn btn-sm btn-warning">Sửa</a>` chuẩn xác 100%!

---

## Chương 4 — Bản chất 4 Con Đường Truyền Dữ Liệu (`ViewData`, `ViewBag`, `TempData`, `@model` vs `@Model`)

Trong buổi giảng trên lớp, bạn đã thấy lần lượt các cách gửi dữ liệu từ `Controller` sang `View`. Hãy đặt cả **4 cơ chế** lên bàn cân để thấy rõ từng điểm khác biệt cốt tử:

### 4.1. `ViewData` vs `ViewBag` — Hai chiếc cửa mở vào CÙNG MỘT căn phòng!

```csharp
public IActionResult DemoData()
{
    // 1. ViewData: Kiểu ViewDataDictionary (khóa chuỗi string -> giá trị kiểu object)
    ViewData["Message"] = "Xin chào lớp .NET!";
    ViewData["BonusPoint"] = 2;

    // 2. ViewBag: Kiểu động (dynamic) bọc ngay bên ngoài chính từ điển ViewData!
    ViewBag.SchoolName = "ĐH Bách Khoa - ĐHĐN";

    // BẪY ĐỌC CODE CỰC ĐẮT: Vì dùng CHUNG bộ nhớ không phân biệt hoa thường ở khóa:
    ViewData["Title"] = "Tiêu đề cũ";
    ViewBag.Title = "Tiêu đề MỚI ghi đè!"; // -> Đọc @ViewData["Title"] ngoài View sẽ ra "Tiêu đề MỚI ghi đè!"

    return View();
}
```

- **Khác biệt khi dùng ngoài View:**
  - `ViewData["BonusPoint"]` trả về kiểu gốc `object`. Nếu chỉ in ra màn hình `@ViewData["BonusPoint"]` thì C# tự gọi `.ToString()`, nhưng nếu muốn **cộng trừ hoặc lặp `foreach`** thì **BẮT BUỘC phải ép kiểu (Cast)**: `@((int)ViewData["BonusPoint"] + 8)` hoặc `@foreach (var sv in (List<Student>)ViewData["ListSV"])`.
  - `ViewBag.BonusPoint` có kiểu **`dynamic`** (giải quyết kiểu lúc **Runtime** thay vì lúc Compile) nên viết thẳng `@(ViewBag.BonusPoint + 8)` không cần ép kiểu — nhưng nhược điểm là **không có gợi ý code IntelliSense**, gõ nhầm chữ `ViewBag.BonussPoint` lúc Build vẫn xanh mượt, đến lúc mở web chạy mới nổ lỗi hoặc ra rỗng!
- **Điểm yếu chung của cả `ViewData` lẫn `ViewBag`:** Chỉ sống trong **ĐÚNG 1 HTTP Request hiện tại**. Nếu kết thúc Action bằng `return RedirectToAction("Index");`, cả hai đều **biến mất sạch (`null`)**!

### 4.2. `TempData` — "Chuyến phà" duy nhất chở thông báo qua `RedirectToAction`

Khi bạn bấm nút **Lưu Sinh Viên Mới (`POST /Student/Create`)** thành công rồi gọi `return RedirectToAction("Index");` để quay về danh sách và hiện dòng thông báo xanh *"Đã thêm sinh viên thành công!"*, dùng gì? → Bắt buộc dùng **`TempData`**!

```csharp
[HttpPost]
public async Task<IActionResult> Create(Student sv)
{
    // ... lưu DB thành công ...
    TempData["SuccessMsg"] = "Đã thêm sinh viên mới thành công!";
    return RedirectToAction(nameof(Index)); // HTTP 302 sang request GET /Student/Index
}
```

- **Cơ chế tự hủy sau 1 lần đọc:** Mặc định `TempData["SuccessMsg"]` (lưu dưới dạng Cookie mã hóa hoặc Session) sẽ **bị đánh dấu xóa ngay sau khi trang `Index.cshtml` đọc nó lần đầu tiên** (F5 tải lại lần nữa thông báo sẽ tự biến mất rất gọn gàng).
- **Nếu muốn giữ lại cho cả request kế tiếp nữa:** Gọi **`TempData.Keep("SuccessMsg")`** sau khi đọc, hoặc đọc không đánh dấu xóa bằng **`TempData.Peek("SuccessMsg")`**.

### 4.3. Strongly-Typed View (`@model` chữ `m` thường vs `@Model` chữ `M` hoa) — Chuẩn mực số 1!

Đây chính là khúc cuối trang 8–9 của buổi học MVC 1 mà anh Phương nhấn mạnh: *"Vì sao truyền `return View(student);` rồi sang View gõ `@Model.` nó không xổ gợi ý `Id`, `Name`, `Age`?"*

Hãy nhìn thật kỹ **sự khác biệt giữa chữ `m` viết thường và chữ `M` viết hoa**:

```csharp
// 1. Tệp Models/Student.cs
namespace WebStudentMVC.Models
{
    public class Student
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int Age { get; set; }
    }
}

// 2. Tệp Controllers/StudentController.cs
public IActionResult Details()
{
    var sv = new Student { Id = 10223001, Name = "Nguyễn Hoàng Minh", Age = 21 };
    return View(sv); // Truyền đối tượng model vào View mặc định Views/Student/Details.cshtml
}
```

```html
@* 3. Tệp Views/Student/Details.cshtml *@
@model WebStudentMVC.Models.Student
@* ↑ CHỮ 'm' THƯỜNG (@model) đặt ở đầu trang: Chỉ thị KHAI BÁO KIỂU DỮ LIỆU cho View (không có dấu ; ở cuối!).
     Nhờ dòng này, Visual Studio bật ngay gợi ý IntelliSense và kiểm tra lỗi gõ sai tên thuộc tính ngay lúc Build! *@

<div class="card p-3">
    <h3>Hồ sơ sinh viên</h3>
    @* ↓ CHỮ 'M' HOA (@Model): Là ĐỐI TƯỢNG DỮ LIỆU THẬT nhận được từ Controller! *@
    <p>Mã số: <strong>@Model.Id</strong></p>
    <p>Họ tên: <strong>@Model.Name</strong></p>
    <p>Tuổi: <strong>@Model.Age</strong></p>
</div>
```

> [!WARNING]
> **Hai cú lừa kinh điển về hàm `View(...)` trong đề thi .NET MVC:**
> 1. **Truyền sang View tên khác kèm Model (2 tham số):** Nếu muốn đổ `sv` sang tệp `Index1.cshtml`, phải truyền **`return View("Index1", sv);`** (`View(viewName, model)` — tên View đứng trước, đối tượng Model đứng sau).
> 2. **Bẫy truyền Model kiểu chuỗi `string`:** Nếu bạn viết `string greeting = "Hello"; return View(greeting);`, C# sẽ khớp nhầm vào hàm nạp chồng `View(string viewName)` và đi tìm tệp tên là **`Views/.../Hello.cshtml`** dẫn tới nổ lỗi *View 'Hello' was not found*! Muốn truyền một chuỗi `string` làm `@model string` cho View mặc định, phải ép kiểu tham số sang `object`: **`return View((object)greeting);`** hoặc chỉ rõ tên View **`return View("Index", greeting);`**!

---

## Chương 5 — Phần 2 Bài Giảng: Bản chất Entity Framework Core Code First (Từ Class C# Sinh Ra Database)

Ở 4 chương đầu, dữ liệu `new Student { ... }` mới chỉ nằm tạm trên thanh RAM — tắt chương trình là mất sạch! Sang **Phần 2 (trọng tâm thi & làm đồ án)**: Làm sao kết nối và quản lý cơ sở dữ liệu **SQL Server** bằng **Entity Framework Core theo hướng tiếp cận Code First**?

### 5.1. Tại sao gọi là "Code First"? Khác gì "Database First"?

```mermaid
flowchart LR
    subgraph CF["Hướng tiếp cận CODE FIRST (Hiện đại - Chuẩn ASP.NET Core)"]
        C1["1. Viết các Class C# (POCO Entities)<br/>& Lớp AppDbContext"] --> C2["2. Chạy Add-Migration<br/>Sinh kịch bản C# Up() / Down()"]
        C2 --> C3["3. Chạy Update-Database<br/>Tự động tạo Database & Bảng SQL Server"]
    end
    subgraph DF["Hướng tiếp cận DATABASE FIRST (Hệ thống cũ có sẵn DB)"]
        D1["1. Thiết kế Bảng thủ công<br/>trong SSMS (SQL Server)"] --> D2["2. Chạy lệnh Scaffold-DbContext<br/>Sinh ngược ra các Class C#"]
    end
```

- **Bản chất của EF Core (ORM — Object-Relational Mapper):** Ánh xạ tự động từng **Bảng (Table)** dưới SQL Server thành một **Lớp (Class C#)**, từng **Dòng bản ghi (Row)** thành một **Đối tượng (Object)**, và từng **Cột (Column)** thành một **Thuộc tính (Property)** — giúp bạn truy vấn bằng **LINQ C# có kiểm kiểu chặt chẽ** thay vì phải nối chuỗi SQL thủ công như thời ADO.NET thuần.
- **Ưu điểm vượt trội của Code First:** Toàn bộ cấu trúc Database nằm ngay trong code C# và các tệp **Migrations** được quản lý lịch sử bằng **Git**! Cả nhóm làm PBL chỉ cần `git pull` về rồi gõ đúng 1 lệnh `Update-Database` là máy ai cũng có bộ CSDL giống hệt nhau 100%.

### 5.2. Ba gói thư viện NuGet cần cài cho dự án ASP.NET Core MVC + SQL Server

Mở **Tools → NuGet Package Manager → Manage NuGet Packages for Solution** và cài bộ 3 gói cùng phiên bản `.NET` của dự án:
1. **`Microsoft.EntityFrameworkCore.SqlServer`**: Trình cung cấp (Database Provider) giúp EF Core dịch câu lệnh LINQ sang ngôn ngữ **T-SQL** của Microsoft SQL Server.
2. **`Microsoft.EntityFrameworkCore.Tools`**: Cung cấp bộ lệnh trong cửa sổ **Package Manager Console (PMC)** của Visual Studio như `Add-Migration`, `Update-Database`, `Remove-Migration`, `Drop-Database`.
3. **`Microsoft.EntityFrameworkCore.Design`**: Công cụ hỗ trợ phân tích thiết kế mô hình lúc tạo Migration (cần thiết khi dùng CLI `dotnet ef ...`).

### 5.3. Thiết kế cặp Thực thể quan hệ `1 – Nhiều` chuẩn mực: `Faculty` (Khoa) & `Student` (Sinh viên)

Mọi đề thi thực hành và trắc nghiệm EF Code First đều xoay quanh bài toán quan hệ **Một – Nhiều (`1–N`)**: *Một Khoa (`Faculty`) có nhiều Sinh viên (`Student`), mỗi Sinh viên thuộc về một Khoa*.

```mermaid
erDiagram
    FACULTIES ||--o{ STUDENTS : "1 Khoa có N Sinh viên"
    FACULTIES {
        int Id PK "IDENTITY(1,1)"
        nvarchar_100 Name "NOT NULL"
    }
    STUDENTS {
        int Id PK "IDENTITY(1,1)"
        nvarchar_20 StudentCode "NOT NULL, UNIQUE"
        nvarchar_100 FullName "NOT NULL"
        int Age "NOT NULL"
        int FacultyId FK "NOT NULL -> Faculties(Id)"
    }
```

#### Bước 1: Viết 2 lớp POCO Entity trong thư mục `Models/` (Kết hợp Conventions & Data Annotations)

*(**POCO** = **Plain Old CLR Object**: Lớp C# thuần khiết chỉ chứa các thuộc tính dữ liệu, không cần kế thừa bất kỳ lớp đặc biệt nào của EF!)*

```csharp
// Tệp Models/Faculty.cs (Đầu 1 - Principal Entity)
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WebStudentMVC.Models
{
    [Table("Faculties")] // Tùy chọn đặt tên bảng vật lý dưới SQL Server
    public class Faculty
    {
        // Quy ước ngầm (Convention): Thuộc tính tên "Id" hoặc "FacultyId" kiểu int
        // tự động trở thành PRIMARY KEY + tự tăng IDENTITY(1, 1)!
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Tên khoa không được để trống")]
        [MaxLength(100)] // Sinh cột SQL: nvarchar(100) NOT NULL (nếu thiếu MaxLength trên string sẽ ra nvarchar(max)!)
        [Display(Name = "Tên Khoa")] // CHỈ đổi nhãn hiển thị trên giao diện MVC, KHÔNG sinh gì dưới SQL!
        public string Name { get; set; } = string.Empty;

        // Collection Navigation Property (Thuộc tính điều hướng tập hợp ở đầu 1):
        // Khởi tạo sẵn HashSet/List rỗng để không bao giờ bị NullReferenceException khi .Add()!
        public ICollection<Student> Students { get; set; } = new List<Student>();
    }
}
```

```csharp
// Tệp Models/Student.cs (Đầu Nhiều - Dependent Entity chứa Khóa ngoại)
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WebStudentMVC.Models
{
    [Table("Students")]
    public class Student
    {
        public int Id { get; set; } // Tự động là PK IDENTITY(1,1) theo Convention!

        [Required(ErrorMessage = "Vui lòng nhập Mã số sinh viên")]
        [StringLength(20)]
        [Column("StudentCode", TypeName = "varchar(20)")] // Ép chính xác tên cột & kiểu SQL
        public string Code { get; set; } = string.Empty;

        [Required(ErrorMessage = "Vui lòng nhập Họ và tên")]
        [MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Range(17, 60, ErrorMessage = "Tuổi sinh viên phải từ 17 đến 60")]
        public int Age { get; set; }

        // 1. Thuộc tính Khóa ngoại vô hướng (Scalar Foreign Key Property):
        // Đặt tên đúng quy ước <TênNavigation>Id ("FacultyId") -> EF tự nhận diện là FK!
        // LƯU Ý SỐNG CÒN:
        // - Kiểu `int` (không null)  => Quan hệ BẮT BUỘC (NOT NULL) + Mặc định ON DELETE CASCADE!
        // - Kiểu `int?` (cho phép null) => Quan hệ TÙY CHỌN (NULL) + Mặc định KHÔNG xóa dây chuyền!
        [Display(Name = "Khoa quản lý")]
        public int FacultyId { get; set; }

        // 2. Reference Navigation Property (Thuộc tính điều hướng tham chiếu trỏ về đầu 1):
        // Để dấu `?` (Faculty?) để khi Post Form từ giao diện (chỉ gửi số FacultyId lên, không gửi cả object Faculty)
        // bộ ModelState.IsValid trong ASP.NET Core (.NET 6+) KHÔNG báo lỗi thiếu trường Faculty!
        [ForeignKey(nameof(FacultyId))]
        public Faculty? Faculty { get; set; }

        // [NotMapped]: Thuộc tính tính toán trên C#, EF sẽ BỎ QUA KHÔNG TẠO CỘT dưới bảng SQL!
        [NotMapped]
        public string SummaryInfo => $"{Code} - {FullName} ({Age} tuổi)";
    }
}
```

> [!CAUTION]
> **Ghi nhớ câu hỏi phân loại cực hay về `[NotMapped]` và Nullable Reference Types:**
> - Trong dự án C# hiện đại bật `<Nullable>enable</Nullable>` (mặc định từ `.NET 6+`), thuộc tính `public string Note { get; set; }` (không có dấu `?`) được EF Core hiểu ngầm là **`NOT NULL`** dưới SQL! Muốn cột SQL cho phép `NULL`, hãy khai báo **`public string? Note { get; set; }`**.
> - Cũng chính vì `<Nullable>enable</Nullable>`, trên thực thể `Student`, thuộc tính điều hướng `public Faculty? Faculty { get; set; }` **phải có dấu `?`** (hoặc gắn `[ValidateNever]`). Nếu bạn viết `public Faculty Faculty { get; set; }` không có `?`, khi người dùng điền Form Thêm Sinh viên (Form chỉ gửi số `FacultyId = 1` lên), **`ModelState.IsValid` sẽ luôn bằng `false`** vì MVC tưởng trường `Faculty` bị bỏ trống! Đây là lỗi số 1 khiến sinh viên làm đồ án bấm nút Lưu không chạy mà không hiểu vì sao!

### 5.4. Viết lớp `AppDbContext` và Cấu hình nâng cao bằng Fluent API (`OnModelCreating`)

Trong Code First có **3 tầng cấu hình mô hình** theo thứ tự quyền lực từ **CAO nhất xuống THẤP nhất**:

$$\text{Fluent API (\texttt{OnModelCreating})} \;>\; \text{Data Annotations (\texttt{[Attributes]})} \;>\; \text{Conventions (Quy ước mặc định)}$$

Nghĩa là nếu Data Annotation ghi `[MaxLength(100)]` nhưng trong `OnModelCreating` bạn viết `.HasMaxLength(250)`, EF Core sẽ nghe theo **Fluent API (`250`)**! Đồng thời, những cấu hình nâng cao như **tắt xóa dây chuyền (`DeleteBehavior.Restrict`)**, **chỉ mục duy nhất (`HasIndex().IsUnique()`)**, **khóa chính nhiều cột trên EF6/EF Core cũ (`HasKey(x => new { ... })`)**, hay **nạp dữ liệu mẫu (`HasData`)** đều được viết cực kỳ mạch lạc trong `OnModelCreating`:

```csharp
// Tệp Data/AppDbContext.cs
using Microsoft.EntityFrameworkCore;
using WebStudentMVC.Models;

namespace WebStudentMVC.Data
{
    public class AppDbContext : DbContext
    {
        // BẮT BUỘC có hàm dựng nhận DbContextOptions<AppDbContext> để nhận cấu hình từ Program.cs (DI)!
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Mỗi DbSet<T> đại diện cho 1 Bảng (Table) để truy vấn LINQ và thêm/sửa/xóa
        public DbSet<Faculty> Faculties { get; set; }
        public DbSet<Student> Students { get; set; }

        // Cấu hình Fluent API (Độ ưu tiên CAO NHẤT)
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // 1. Đánh chỉ mục UNIQUE cho cột Mã số sinh viên (không cho phép 2 SV trùng mã)
            modelBuilder.Entity<Student>()
                .HasIndex(s => s.Code)
                .IsUnique();

            // 2. Cấu hình tường minh quan hệ 1 - Nhiều (1 Faculty - N Students)
            // và CHẶN xóa nhầm Khoa đang còn Sinh viên (DeleteBehavior.Restrict thay vì Cascade mặc định)
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Faculty)
                .WithMany(f => f.Students)
                .HasForeignKey(s => s.FacultyId)
                .OnDelete(DeleteBehavior.Restrict);

            // 3. Nạp dữ liệu mẫu ban đầu (Data Seeding bằng HasData):
            // QUY TẮC BẮT BUỘC CỦA HasData: Phải truyền tường minh giá trị Khóa chính (Id = 1, 2...)
            // và liên kết bảng con qua cột Khóa ngoại vô hướng (FacultyId = 1)!
            modelBuilder.Entity<Faculty>().HasData(
                new Faculty { Id = 1, Name = "Công nghệ Thông tin" },
                new Faculty { Id = 2, Name = "Điện tử - Viễn thông" }
            );

            modelBuilder.Entity<Student>().HasData(
                new Student { Id = 1, Code = "102230001", FullName = "Nguyễn Hoàng Minh", Age = 21, FacultyId = 1 }
            );
        }
    }
}
```

---

## Chương 6 — Kết nối Dependency Injection, Chạy Migrations & Full CRUD 1–N Thực Chiến

### 6.1. Khai báo Chuỗi kết nối (`appsettings.json`) & Đăng ký DI (`Program.cs`)

**Bước 1 — Khai báo `ConnectionStrings` trong `appsettings.json`:**
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*",
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=DutStudentCodeFirstDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
  }
}
```
*(Lưu ý thực tế: Với SQL Server 2022 / gói `Microsoft.Data.SqlClient` mới, luôn nhớ thêm **`TrustServerCertificate=True`** vào chuỗi kết nối cục bộ để không bị lỗi chứng chỉ SSL khi chạy `Update-Database`!)*

**Bước 2 — Đăng ký `AppDbContext` vào DI Container & sắp xếp chuẩn Middleware trong `Program.cs`:**
```csharp
using Microsoft.EntityFrameworkCore;
using WebStudentMVC.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Đăng ký dịch vụ MVC (Controllers + Razor Views)
builder.Services.AddControllersWithViews();

// 2. Đăng ký AppDbContext vào DI Container (Vòng đời mặc định là SCOPED: 1 instance / 1 HTTP Request!)
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

// 3. ĐƯỜNG ỐNG MIDDLEWARE (THỨ TỰ CỰC KỲ QUAN TRỌNG - HAY RA THI!)
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error"); // Đặt đầu ống để tóm mọi ngoại lệ phía sau
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();      // Mở quyền truy cập tệp tĩnh trong wwwroot/

app.UseRouting();          // Phân tích URL khớp với Endpoint

app.UseAuthentication();   // (Nếu có đăng nhập) Xác thực "Bạn là ai?" - PHẢI ĐỨNG TRƯỚC UseAuthorization!
app.UseAuthorization();    // Kiểm tra quyền "Bạn được phép vào đây không?"

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();                 // Chặn luồng lắng nghe HTTP Request (mọi middleware viết sau app.Run() đều vô tác dụng!)
```

> [!IMPORTANT]
> **Ba vòng đời Dependency Injection (DI Lifetimes) bắt buộc thuộc lòng khi đi thi:**
> - **`AddTransient<IFoo, Foo>()`**: Tạo mới 1 đối tượng **mỗi lần được yêu cầu tiêm** (trong cùng 1 HTTP Request nếu 2 lớp cùng xin `IFoo` thì nhận 2 bản khác nhau).
> - **`AddScoped<IFoo, Foo>()`** *(mặc định của `AddDbContext`)*: Tạo **đúng 1 đối tượng duy nhất cho mỗi HTTP Request**, dùng chung xuyên suốt Request đó rồi tự động gọi `Dispose()` giải phóng kết nối khi Request kết thúc.
> - **`AddSingleton<IFoo, Foo>()`**: Tạo **1 đối tượng duy nhất cho toàn bộ vòng đời ứng dụng**, mọi người dùng chia sẻ chung. **TUYỆT ĐỐI CẤM** đăng ký `DbContext` là `Singleton` hay tiêm `DbContext` (`Scoped`) vào một lớp `Singleton` (**lỗi Captive Dependency**), vì `DbContext` **không an toàn đa luồng (NOT thread-safe)** và sẽ tích tụ bộ nhớ `ChangeTracker` gây tràn RAM!

### 6.2. Chạy bộ lệnh Code First Migrations — Chuyện gì thực sự xảy ra bên dưới?

Mở **Tools → NuGet Package Manager → Package Manager Console (PMC)** (hoặc Terminal dùng `dotnet ef`):

| Mục đích thực hiện | Lệnh trên Package Manager Console (Visual Studio) | Lệnh tương đương trên Terminal (`.NET CLI`) |
| :--- | :--- | :--- |
| **1. Chụp thay đổi C# sinh tệp Migration** | `Add-Migration InitDatabase` | `dotnet ef migrations add InitDatabase` |
| **2. Áp dụng Migration xuống SQL Server** | `Update-Database` | `dotnet ef database update` |
| **3. Gỡ tệp Migration cuối (CHƯA update DB)** | `Remove-Migration` | `dotnet ef migrations remove` |
| **4. Hạ cấp DB lùi về bản Migration cũ** | `Update-Database TenBanMigrationCu` | `dotnet ef database update TenBanMigrationCu` |
| **5. Xóa trắng toàn bộ Database để làm lại** | `Drop-Database` | `dotnet ef database drop` |

**Hiểu sâu bản chất 3 thành phần được sinh ra (Rất hay hỏi trong đề trắc nghiệm!):**
1. **Tệp `<Timestamp>_InitDatabase.cs` trong thư mục `Migrations/`**: Chứa đúng 2 phương thức:
   - **`Up(MigrationBuilder)`**: Chứa các lệnh tiến lên (`CreateTable`, `AddColumn`, `InsertData`...) chạy khi bạn gọi `Update-Database`.
   - **`Down(MigrationBuilder)`**: Chứa các lệnh đảo ngược hoàn hảo (`DropTable`, `DropColumn`...) chạy khi bạn hạ cấp (rollback) CSDL về phiên bản trước đó!
2. **Tệp `AppDbContextModelSnapshot.cs`**: Lưu "bản chụp X-quang" trạng thái hiện tại của toàn bộ mô hình C#. Lần sau khi bạn thêm cột `Email` vào lớp `Student` rồi gõ `Add-Migration AddStudentEmail`, EF Core **KHÔNG kết nối xuống SQL Server để so sánh**, mà nó **so sánh lớp `Student.cs` hiện tại với tệp `ModelSnapshot.cs`** để biết chính xác chỉ cần sinh lệnh `AddColumn("Email")`!
3. **Bảng hệ thống `__EFMigrationsHistory` dưới SQL Server**: Khi `Update-Database` chạy, EF Core tự tạo bảng `__EFMigrationsHistory` (gồm 2 cột `MigrationId` và `ProductVersion`) để ghi sổ xem những bản Migration nào đã chạy rồi, đảm bảo lần sau chỉ chạy tiếp những bản Migration mới chưa có trong bảng này.
   - *Quy tắc an toàn:* Nếu bạn đã lỡ chạy `Update-Database` đẩy bản Migration mới xuống SQL Server rồi mà muốn gỡ bỏ tệp Migration đó, bạn **KHÔNG ĐƯỢC gọi ngay `Remove-Migration`** (sẽ bị chặn báo lỗi!), mà phải gọi **`Update-Database <TênBảnMigrationTrướcĐó>`** để EF chạy hàm `Down()` gỡ thay đổi dưới DB trước, rồi mới gọi `Remove-Migration`!

### 6.3. Vòng đời 5 Trạng thái Thực thể (`EntityState`) trong `ChangeTracker`

Khi bạn làm việc với `AppDbContext`, bộ theo dõi **`ChangeTracker`** gắn cho mỗi đối tượng 1 trong **5 trạng thái `EntityState`**:

```mermaid
stateDiagram-v2
    [*] --> Detached : "new Student() hoặc truy vấn .AsNoTracking()"
    Detached --> Added : "_db.Students.Add(sv)"
    [*] --> Unchanged : "Truy vấn mặc định _db.Students.FindAsync(id)"
    Unchanged --> Modified : "Sửa thuộc tính sv.FullName = 'Mới'"
    Detached --> Modified : "_db.Students.Update(sv)"
    Unchanged --> Deleted : "_db.Students.Remove(sv)"
    Added --> Unchanged : "SaveChangesAsync() -> Sinh SQL INSERT"
    Modified --> Unchanged : "SaveChangesAsync() -> Sinh SQL UPDATE"
    Deleted --> Detached : "SaveChangesAsync() -> Sinh SQL DELETE"
```

- Chỉ đúng **3 trạng thái "bẩn"** (**`Added` → `INSERT`**, **`Modified` → `UPDATE`**, **`Deleted` → `DELETE`**) mới phát sinh câu lệnh SQL trong một giao dịch (**Transaction**) khi gọi **`SaveChanges()` / `SaveChangesAsync()`**.
- Hai trạng thái **`Unchanged`** và **`Detached`** hoàn toàn không sinh câu lệnh SQL nào.

### 6.4. Code Hoàn Chỉnh `StudentController.cs` (Đủ CRUD 1–N, Chống N+1, Chống CSRF, Mẫu PRG)

```csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using WebStudentMVC.Data;
using WebStudentMVC.Models;

namespace WebStudentMVC.Controllers
{
    public class StudentController : Controller
    {
        private readonly AppDbContext _db;

        // Constructor Injection: Hệ thống DI tự động khởi tạo và tiêm AppDbContext (Scoped) vào đây!
        public StudentController(AppDbContext db)
        {
            _db = db;
        }

        // 1. READ - Danh sách Sinh viên kèm tên Khoa + Tìm kiếm lọc dưới SQL Server
        // GET: /Student hoặc /Student?keyword=Minh
        [HttpGet]
        public async Task<IActionResult> Index(string? keyword)
        {
            // Bắt đầu bằng IQueryable<Student> (CHƯA bắn SQL xuống DB, mới đang lắp ghép cây biểu thức!)
            // - .AsNoTracking(): Tắt ChangeTracker giúp trang danh sách chạy nhanh & nhẹ RAM hơn!
            // - .Include(s => s.Faculty): EAGER LOADING (gộp SQL JOIN lấy luôn tên Khoa trong 1 câu truy vấn,
            //   tránh lỗi s.Faculty bị null và tránh lỗi N+1 Queries!)
            IQueryable<Student> query = _db.Students
                .AsNoTracking()
                .Include(s => s.Faculty);

            if (!string.IsNullOrWhiteSpace(keyword))
            {
                // Vì query đang là IQueryable<Student>, mệnh đề Where này được dịch thành SQL WHERE dưới SQL Server!
                // (CẢNH BÁO BẪY: Nếu bạn gán vào IEnumerable<Student> hoặc gọi .ToList() sớm trước .Where(),
                // EF sẽ kéo TOÀN BỘ cả triệu dòng của bảng Students lên RAM máy chủ Web rồi mới lọc -> sập RAM!)
                query = query.Where(s => s.FullName.Contains(keyword) || s.Code.Contains(keyword));
            }

            // Chỉ khi gặp toán tử kết thúc (.ToListAsync(), .FirstOrDefaultAsync(), .CountAsync())
            // câu lệnh SQL mới thực sự được bắn xuống SQL Server (Deferred Execution - Thực thi trì hoãn)!
            List<Student> students = await query.OrderBy(s => s.Code).ToListAsync();
            ViewBag.Keyword = keyword;
            return View(students); // Truyền sang @model IEnumerable<Student> của Views/Student/Index.cshtml
        }

        // 2A. CREATE (GET) - Hiển thị biểu mẫu thêm mới kèm Dropdown chọn Khoa
        [HttpGet]
        public async Task<IActionResult> Create()
        {
            await LoadFacultiesDropdownAsync();
            return View();
        }

        // 2B. CREATE (POST) - Nhận dữ liệu Form, kiểm tra ModelState, lưu DB và Redirect (Mẫu PRG)
        [HttpPost]
        [ValidateAntiForgeryToken] // Kiểm tra cặp Cookie + __RequestVerificationToken chống tấn công CSRF!
        public async Task<IActionResult> Create([Bind("Code,FullName,Age,FacultyId")] Student student)
        {
            // Kiểm tra trùng mã sinh viên
            if (await _db.Students.AnyAsync(s => s.Code == student.Code))
            {
                ModelState.AddModelError(nameof(Student.Code), "Mã số sinh viên này đã tồn tại!");
            }

            if (!ModelState.IsValid)
            {
                // QUAN TRỌNG: Khi trả lại View để báo lỗi đỏ, PHẢI nạp lại SelectList cho Dropdown Khoa,
                // nếu quên dòng này trang Create.cshtml sẽ nổ lỗi NullReferenceException ở thẻ <select>!
                await LoadFacultiesDropdownAsync(student.FacultyId);
                return View(student);
            }

            _db.Students.Add(student);           // Đưa vào trạng thái EntityState.Added
            await _db.SaveChangesAsync();        // Thực thi SQL INSERT xuống SQL Server

            TempData["SuccessMsg"] = $"Đã thêm sinh viên {student.FullName} thành công!";
            // Mẫu PRG (Post - Redirect - Get): Chuyển hướng sang GET Index để người dùng bấm F5 không bị nhân đôi bản ghi!
            return RedirectToAction(nameof(Index));
        }

        // 3A. EDIT (GET) - Nạp dữ liệu cũ lên Form sửa (/Student/Edit/5)
        [HttpGet]
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null) return BadRequest();

            var student = await _db.Students.FindAsync(id); // Tìm theo Khóa chính (ưu tiên kiểm trong RAM trước!)
            if (student == null) return NotFound();

            await LoadFacultiesDropdownAsync(student.FacultyId);
            return View(student);
        }

        // 3B. EDIT (POST) - Lưu cập nhật
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("Id,Code,FullName,Age,FacultyId")] Student student)
        {
            if (id != student.Id) return BadRequest();

            if (!ModelState.IsValid)
            {
                await LoadFacultiesDropdownAsync(student.FacultyId);
                return View(student);
            }

            _db.Students.Update(student);        // Đưa vào trạng thái EntityState.Modified
            await _db.SaveChangesAsync();        // Thực thi SQL UPDATE

            TempData["SuccessMsg"] = "Cập nhật thông tin sinh viên thành công!";
            return RedirectToAction(nameof(Index));
        }

        // 4. DELETE (POST) - Xóa bản ghi an toàn qua HTTP POST (KHÔNG BAO GIỜ xóa dữ liệu bằng HTTP GET!)
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(int id)
        {
            var student = await _db.Students.FindAsync(id);
            if (student == null) return NotFound();

            _db.Students.Remove(student);        // Đưa vào trạng thái EntityState.Deleted
            await _db.SaveChangesAsync();        // Thực thi SQL DELETE

            TempData["SuccessMsg"] = "Đã xóa hồ sơ sinh viên!";
            return RedirectToAction(nameof(Index));
        }

        // Hàm phụ trợ nạp SelectList cho thẻ <select asp-for="FacultyId" asp-items="ViewBag.Faculties">
        private async Task LoadFacultiesDropdownAsync(int? selectedId = null)
        {
            var faculties = await _db.Faculties.AsNoTracking().OrderBy(f => f.Name).ToListAsync();
            // Tham số 2 ("Id"): giá trị gửi về Server (value) | Tham số 3 ("Name"): chữ hiển thị trên Dropdown
            ViewBag.Faculties = new SelectList(faculties, "Id", "Name", selectedId);
        }
    }
}
```

### 6.5. Giao diện Razor View mẫu đi kèm (`Index.cshtml` & `Create.cshtml`)

**1. `Views/Student/Index.cshtml` (Nhận `@model IEnumerable<Student>`, hiển thị `TempData` & tên Khoa):**
```html
@model IEnumerable<WebStudentMVC.Models.Student>
@{
    ViewData["Title"] = "Danh sách Sinh viên";
}

<div class="d-flex justify-content-between align-items-center mb-3">
    <h2>Quản lý Sinh viên</h2>
    <a asp-action="Create" class="btn btn-primary">+ Thêm Sinh viên mới</a>
</div>

@if (TempData["SuccessMsg"] != null)
{
    <div class="alert alert-success">@TempData["SuccessMsg"]</div>
}

<table class="table table-bordered table-striped">
    <thead>
        <tr>
            <th>Mã SV</th>
            <th>Họ và tên</th>
            <th>Tuổi</th>
            <th>Khoa (từ bảng Faculties)</th>
            <th>Thao tác</th>
        </tr>
    </thead>
    <tbody>
        @foreach (var item in Model)
        {
            <tr>
                <td>@item.Code</td>
                <td>@item.FullName</td>
                <td>@item.Age</td>
                @* Nhờ có .Include(s => s.Faculty) trong Controller nên item.Faculty?.Name có đầy đủ dữ liệu! *@
                <td>@item.Faculty?.Name</td>
                <td>
                    <a asp-action="Edit" asp-route-id="@item.Id" class="btn btn-sm btn-warning">Sửa</a>
                    <form asp-action="Delete" asp-route-id="@item.Id" method="post" class="d-inline"
                          onsubmit="return confirm('Bạn chắc chắn muốn xóa sinh viên này?');">
                        <button type="submit" class="btn btn-sm btn-danger">Xóa</button>
                    </form>
                </td>
            </tr>
        }
    </tbody>
</table>
```

**2. `Views/Student/Create.cshtml` (Form Tag Helpers tự sinh Anti-Forgery Token, Dropdown Khoa & Validation):**
```html
@model WebStudentMVC.Models.Student
@{
    ViewData["Title"] = "Thêm Sinh viên";
}

<h2>Thêm Sinh viên mới</h2>

@* Thẻ <form asp-action="Create"> mặc định method="post" và TỰ ĐỘNG chèn input ẩn __RequestVerificationToken! *@
<form asp-action="Create" method="post" class="mt-3">
    <div asp-validation-summary="ModelOnly" class="text-danger mb-2"></div>

    <div class="mb-3">
        <label asp-for="Code" class="form-label">Mã số sinh viên</label>
        <input asp-for="Code" class="form-control" />
        <span asp-validation-for="Code" class="text-danger"></span>
    </div>

    <div class="mb-3">
        <label asp-for="FullName" class="form-label">Họ và tên</label>
        <input asp-for="FullName" class="form-control" />
        <span asp-validation-for="FullName" class="text-danger"></span>
    </div>

    <div class="mb-3">
        <label asp-for="Age" class="form-label">Tuổi</label>
        <input asp-for="Age" class="form-control" />
        <span asp-validation-for="Age" class="text-danger"></span>
    </div>

    <div class="mb-3">
        <label asp-for="FacultyId" class="form-label"></label>
        @* asp-for gắn với khóa ngoại FacultyId; asp-items đổ danh sách SelectList từ ViewBag.Faculties *@
        <select asp-for="FacultyId" asp-items="ViewBag.Faculties" class="form-select">
            <option value="">-- Chọn Khoa --</option>
        </select>
        <span asp-validation-for="FacultyId" class="text-danger"></span>
    </div>

    <button type="submit" class="btn btn-success">Lưu Sinh viên</button>
    <a asp-action="Index" class="btn btn-secondary">Quay lại</a>
</form>

@* Nhúng script kiểm tra dữ liệu tức thì phía Client (jQuery Unobtrusive Validation) vào @RenderSectionAsync("Scripts") *@
@section Scripts {
    @{ await Html.RenderPartialAsync("_ValidationScriptsPartial"); }
}
```

> [!TIP]
> **Tại sao trong dự án lớn người ta tách thêm lớp `StudentFormViewModel` thay vì dùng thẳng `Student` Entity ở Form?**
> Vì kẻ gian có thể mở F12 chèn thêm `<input name="IsAdmin" value="true">` gửi lên Action `[HttpPost]` (**lỗ hổng Over-Posting / Mass Assignment**). Khi bạn tạo `StudentFormViewModel` chỉ chứa đúng 4 trường cho phép nhập (`Code`, `FullName`, `Age`, `FacultyId`) — hoặc gắn `[Bind("Code,FullName,Age,FacultyId")]` — kẻ gian dù gửi thêm 100 trường nhạy cảm khác lên cũng bị bộ Model Binder bỏ qua hoàn toàn!

---

## Chương 7 — Bảng Đối Chiếu Nhanh 1 Trang & 20 Bẫy Trắc Nghiệm Kinh Điển (1 Đáp Án & Chọn Nhiều Đáp Án)

### 7.1. Bảng Tra Cứu Siêu Tốc 12 Cặp Khái Niệm Hay Hỏi Nhất

| Cặp khái niệm dễ nhầm | Vế A (Bản chất cốt lõi) | Vế B (Bản chất cốt lõi) |
| :--- | :--- | :--- |
| **`return View("Privacy")`** vs **`RedirectToAction("Privacy")`** | Giữ URL cũ, **không** chạy hàm `Privacy()`, chỉ render file `Privacy.cshtml` (HTTP `200`). | Trả HTTP `302`, trình duyệt đổi URL & gửi Request mới chạy hàm `Privacy()` từ đầu. |
| **`ViewData["X"]`** vs **`ViewBag.X`** | Từ điển `string -> object`, phải ép kiểu khi tính toán/lặp, sống 1 Request. | Vỏ `dynamic` dùng **chung bộ nhớ** với `ViewData`, không cần ép kiểu, sống 1 Request. |
| **`ViewBag/ViewData`** vs **`TempData["X"]`** | Mất sạch (`null`) ngay khi gọi `RedirectToAction`. | Sống qua **1 lần `RedirectToAction`** (dùng `Keep()` / `Peek()` để giữ lâu hơn). |
| **`@model`** vs **`@Model`** | Chữ `m` thường ở đầu file: khai báo **kiểu dữ liệu** (bật IntelliSense). | Chữ `M` hoa ở thân HTML: truy xuất **đối tượng dữ liệu thật** (`@Model.FullName`). |
| **`@RenderBody()`** vs **`@RenderSectionAsync`** | Nhúng phần ruột chính của View con; bắt buộc có **đúng 1 lần** trong `_Layout`. | Nhúng vùng phụ theo tên (`Scripts`, `Styles`); đặt `required: false` để tùy chọn. |
| **`Add-Migration`** vs **`Update-Database`** | Chỉ sinh tệp code C# `Up()/Down()` & `ModelSnapshot` trên ổ đĩa, **chưa đụng DB**. | Mở kết nối xuống SQL Server chạy `Up()` và ghi bảng `__EFMigrationsHistory`. |
| **3 tầng cấu hình EF Code First** | **Cao nhất:** `Fluent API (OnModelCreating)` | **Nhì:** `Data Annotations` → **Ba:** `Conventions` (quy ước mặc định). |
| **`IQueryable<T>`** vs **`IEnumerable<T>`** | Dịch biểu thức LINQ sang **SQL chạy dưới SQL Server** (tối ưu tuyệt đối!). | Kéo dữ liệu lên **RAM ứng dụng C#** rồi mới lọc trong bộ nhớ. |
| **Eager (`.Include`)** vs **Lazy (`virtual`)** | `JOIN` lấy dữ liệu bảng liên quan ngay trong 1 lần truy vấn (tránh lỗi N+1). | Bắn thêm N câu SQL ngầm mỗi khi chạm vào thuộc tính điều hướng trong vòng lặp. |
| **Tracking mặc định** vs **`.AsNoTracking()`** | Lưu bản chụp trong `ChangeTracker` để sửa rồi `SaveChanges()` sinh `UPDATE`. | Thực thể ở trạng thái `Detached`, chạy nhanh & nhẹ RAM cho màn hình chỉ đọc (`GET`). |
| **`DbSet.Find(id)`** vs **`FirstOrDefault(...)`** | Tìm theo PK: kiểm trong bộ nhớ **`ChangeTracker` trên RAM trước**, không có mới hỏi DB. | Luôn bắn câu truy vấn SQL thẳng xuống Database mỗi lần gọi. |
| **`AddScoped`** vs **`AddTransient` / `AddSingleton`** | **1 instance / 1 HTTP Request** (chuẩn bắt buộc cho `AppDbContext`). | `Transient`: mới mỗi lần tiêm; `Singleton`: 1 bản toàn ứng dụng (cấm dùng cho `DbContext`!). |

### 7.2. Top 20 Bẫy Trắc Nghiệm Sát Đề Thi Thực Tế (Gồm cả dạng Chọn Từ 2 Đáp Án Trở Lên!)

1. **Bẫy 1 (Đọc code `ViewData` đè `ViewBag`):** `ViewData["Msg"] = "A"; ViewBag.msg = "B";` → Ra ngoài View in `@ViewData["Msg"]` ra **`"B"`** (vì cả hai chung 1 từ điển không phân biệt chữ hoa/thường!).
2. **Bẫy 2 (Truyền `string` vào `View()`):** `string s = "Welcome"; return View(s);` → **Lỗi Runtime** không tìm thấy tệp `Welcome.cshtml`! Phải viết `return View((object)s);` hoặc `return View("Index", s);`.
3. **Bẫy 3 (Số lượng `@model` và `@RenderBody()`):** Mỗi tệp `.cshtml` chỉ có tối đa **1 dòng `@model`**; mỗi tệp `_Layout.cshtml` chỉ được gọi **đúng 1 lần `@RenderBody()`**. Muốn truyền 3 bảng lên 1 View thì gom vào **1 lớp `ViewModel`**.
4. **Bẫy 4 *(Chọn nhiều đáp án)* — URL nào gọi vào `HomeController.Index()` với mẫu `"{controller=Home}/{action=Index}/{id?}"`?** → Cả **`"/"`**, **`"/Home"`**, **`"/Home/Index"`** và **`"/Home/Index/99"`** đều đúng!
5. **Bẫy 5 *(Chọn nhiều đáp án)* — Cơ chế nào bị mất dữ liệu (`null`) sau `return RedirectToAction("Index")`?** → Chọn cả **`ViewData`** và **`ViewBag`** (còn `TempData` và `Session` vẫn giữ được dữ liệu!).
6. **Bẫy 6 *(Chọn nhiều đáp án)* — Nguồn dữ liệu mặc định của MVC Model Binder theo thứ tự ưu tiên?** → Chọn cả 3 nguồn: **`1. Form values` → `2. Route values` → `3. Query string`** (không tự đọc `appsettings.json`, còn body JSON cần `[FromBody]`).
7. **Bẫy 7 *(Chọn nhiều đáp án)* — Thứ tự Middleware chuẩn trong `Program.cs`?** → `UseExceptionHandler` ở đầu ống; **`UseRouting()` đứng trước `UseAuthentication()`, `UseAuthorization()` và `MapControllerRoute()`**; **`UseAuthentication()` bắt buộc đứng trước `UseAuthorization()`**; không đặt middleware sau `app.Run()`.
8. **Bẫy 8 *(Chọn nhiều đáp án)* — Bộ 3 chống tấn công CSRF trên Form MVC?** → Form `method="post"` có sinh input ẩn `__RequestVerificationToken` (Form Tag Helper tự sinh) + gắn **`[ValidateAntiForgeryToken]`** (hoặc `[AutoValidateAntiforgeryToken]`) trên Controller + Server đối chiếu khớp cặp **Anti-Forgery Cookie** và **Form Token**.
9. **Bẫy 9 (Quên `.Include()` khi đọc Navigation Property):** Mặc định EF Core **không bật Lazy Loading**. Nếu chỉ gọi `_db.Students.ToList()` mà không có `.Include(s => s.Faculty)`, thì `student.Faculty` sẽ bằng **`null`** dù cột `student.FacultyId` vẫn bằng `1`!
10. **Bẫy 10 *(Chọn nhiều đáp án)* — 3 chiến lược nạp dữ liệu bảng liên quan của EF?** → Chọn đủ bộ ba: **Eager Loading (`.Include` / `.ThenInclude`)**, **Explicit Loading (`Entry(e).Collection/Reference().Load()`)**, và **Lazy Loading (`virtual` + Proxies)**.
11. **Bẫy 11 (Sửa đối tượng `.AsNoTracking()` rồi gọi `SaveChanges()`):** `var sv = _db.Students.AsNoTracking().First(); sv.Age = 25; _db.SaveChanges();` → **Không lỗi nhưng `0` dòng được cập nhật dưới DB** vì `sv` đang ở trạng thái `EntityState.Detached`!
12. **Bẫy 12 *(Chọn nhiều đáp án)* — Trạng thái `EntityState` nào sinh câu lệnh SQL khi gọi `SaveChanges()`?** → Chọn đúng 3 trạng thái: **`Added` (`INSERT`)**, **`Modified` (`UPDATE`)**, **`Deleted` (`DELETE`)** (loại trừ `Unchanged` và `Detached`).
13. **Bẫy 13 (Khóa ngoại `int` vs `int?` trong Code First):** `public int FacultyId { get; set; }` sinh cột `NOT NULL` + mặc định **`Cascade Delete`** (xóa Khoa tự xóa luôn toàn bộ Sinh viên khoa đó!). Còn `public int? FacultyId { get; set; }` sinh cột `NULL` + tùy chọn không bắt buộc có Khoa.
14. **Bẫy 14 *(Chọn nhiều đáp án)* — Data Annotations nào thay đổi trực tiếp cấu trúc bảng SQL trong Migration?** → Chọn nhóm **`[Table]`, `[Column]`, `[Key]`, `[ForeignKey]`, `[Required]`, `[MaxLength]`/`[StringLength]`, `[NotMapped]`, `[DatabaseGenerated]`**; loại trừ nhóm chỉ phục vụ UI/Validation MVC như `[Display]`, `[Compare]`, `[EmailAddress]`, `[DataType]`.
15. **Bẫy 15 *(Chọn nhiều đáp án)* — Cấu hình nào bắt buộc dùng Fluent API (`OnModelCreating`)?** → Tùy chỉnh hành vi xóa **`.OnDelete(DeleteBehavior.Restrict)`**, bộ lọc xóa mềm toàn cục **`.HasQueryFilter(...)`**, nạp dữ liệu mẫu **`.HasData(...)`**, và khóa chính phức hợp nhiều cột `.HasKey(x => new { ... })` (trên EF6 / EF Core <= 6).
16. **Bẫy 16 *(Chọn nhiều đáp án)* — Quy tắc bắt buộc của `modelBuilder.Entity<T>().HasData(...)`?** → Phải truyền **giá trị Khóa chính tường minh khác 0** (`Id = 1`, kể cả cột `IDENTITY`), gán quan hệ qua **cột Khóa ngoại vô hướng** (`FacultyId = 1`), và chạy `Add-Migration` → `Update-Database`.
17. **Bẫy 17 (Bẫy hiệu năng `IEnumerable` vs `IQueryable`):** `IEnumerable<Student> q = _db.Students; var res = q.Where(x => x.Age > 20).ToList();` → Vẫn chạy ra kết quả đúng nhưng **kéo toàn bộ bảng `Students` dưới SQL lên RAM** rồi mới lọc `Age > 20` bằng LINQ to Objects! Đổi kiểu biến `q` thành **`IQueryable<Student>`** (hoặc `var`) thì SQL Server mới lọc `WHERE Age > 20`.
18. **Bẫy 18 *(Chọn nhiều đáp án)* — Quy tắc sống còn khi dùng `AppDbContext` trong ASP.NET Core?** → Đăng ký **`Scoped`** (không dùng `Singleton` vì `DbContext` không thread-safe), **không chạy song song `Task.WhenAll` hai truy vấn trên cùng 1 instance `DbContext`** (phải `await` tuần tự), và không tiêm `DbContext` vào dịch vụ `Singleton`.
19. **Bẫy 19 (Xóa Migration đã `Update-Database`):** Không gọi thẳng `Remove-Migration` được ngay — phải chạy `Update-Database <TênMigrationTrướcĐó>` để thực thi hàm `Down()` dưới SQL Server trước rồi mới `Remove-Migration`.
20. **Bẫy 20 (Bẫy `ModelState.IsValid == false` ngầm trên `.NET 6+`):** Trong thực thể `Student`, nếu quên dấu `?` ở Navigation Property (`public Faculty Faculty { get; set; }` thay vì `public Faculty? Faculty { get; set; }`), khi Post Form thêm mới chỉ gửi `FacultyId`, `ModelState.IsValid` sẽ luôn trả về `false`!
