# Rà soát ngân hàng .NET/C# — 18/12/2026

Ngân hàng hiện có 430 câu ở NET1–NET6. Câu hỏi và các lựa chọn dùng tiếng Anh; dòng đáp án đúng, thông tin nguồn và giải thích dùng tiếng Việt.

## Phạm vi nguyên bản

- 100 câu đối chiếu với PDF: giữ nguyên câu chữ, đoạn mã, số lựa chọn và thứ tự phương án. Chỉ bỏ số trang/chú thích bên lề và thêm khối định dạng mã.
- 15 câu được sửa từ bản nguồn có lỗi hoặc thiếu bối cảnh; ghi rõ `source.kind = adapted` và lý do trong giải thích.
- 315 câu bổ sung gồm 282 câu đã chuyển sang tiếng Anh và 33 câu mới biên soạn.

Nguồn đối chiếu: `DotNET_GK.pdf`, `C# Programming Exam Questions (2).pdf`, `Đề thi cuối kỳ DUT 2025.pdf`. Tên tệp, trang và số câu của mỗi câu nguyên bản được lưu trong `backend/data/dotnet_original_questions.json`.

| Chuyên đề | Số câu |
| --- | ---: |
| NET1 | 74 |
| NET2 | 86 |
| NET3 | 56 |
| NET4 | 62 |
| NET5 | 78 |
| NET6 | 74 |

Tổng cộng: 375 câu đơn lựa chọn và 55 câu nhiều lựa chọn. Câu NET1-S007 của PDF in trùng đáp án A và C (`2112121`); giữ nguyên cả hai và chấm dạng nhiều lựa chọn. Các câu gốc có thể có 2, 3, 4 hoặc 5 phương án; không thêm lựa chọn giả để ép về bốn.

## Đề 40 câu theo 10 chủ đề

[Đề luyện riêng](https://pbl-du-an-cnpm.vercel.app/quiz/play/e1000000-0000-4000-9000-000000000104?mode=practice) dùng các câu trong `net_review.js`. Từng câu cũng xuất hiện trong chương tương ứng và bộ tổng hợp. Mỗi nhóm có ba câu đơn và một câu nhiều lựa chọn. Bảy câu được lấy nguyên văn từ hai đề đã có trên máy, 33 câu còn lại do người biên soạn bổ sung. Không gán nguồn nguyên văn cho bất kỳ tệp slide nào trong bảng vì liên kết OneDrive yêu cầu đăng nhập.

| Tên tệp chọn theo danh mục | Mã trong ngân hàng | Kiến thức bổ sung |
| --- | --- | --- |
| `2_C#_Fundamental.pdf` | NET1-R001–004 | Phạm vi, toán tử, tràn số |
| `3_OOP_With_C#.pdf` | NET2-R005–008 | Phương thức trừu tượng, đa hình, composition |
| `3-layers.pdf` | NET3-R009–012 | DTO, quy tắc nghiệp vụ, giao dịch, kiểm thử |
| `4_ExceptionHandling.pdf` | NET2-R013–016 | Bộ lọc, ngoại lệ gốc, giải phóng tài nguyên |
| `5_Interfaces&Collections.pdf` | NET2-R017–020 | Interface, Dictionary, so sánh, Stack |
| `6_GeneticProgrammingNET.pdf` | NET2-R021–024 | Tạm hiểu là Generic Programming, gồm tham số kiểu và ràng buộc |
| `7_Assemblies.pdf` | NET1-R025–028 | GAC, phiên bản, tài nguyên, namespace |
| `8_Delegate&Event.pdf` | NET2-R029–032 | Thứ tự gọi, ngoại lệ, hủy đăng ký |
| `10_ADO.NET.pdf` | NET4-R033–036 | DataReader, DBNull, phiên bản dòng, tham số đầu ra |
| `EntityFramework.pdf` | NET5-R037–040 | EF6 Designer, EDMX, Find, vòng đời DbContext |

Đối chiếu kỹ thuật với Microsoft Learn về [kiến trúc phân lớp](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures), [lớp generic](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/generic-classes), [assembly manifest](https://learn.microsoft.com/en-us/dotnet/standard/assembly/manifest), [DataReader](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/retrieving-data-using-a-datareader) và [Database First trong EF6](https://learn.microsoft.com/en-us/ef/ef6/modeling/designer/workflows/database-first).

## Các biến thể nguồn đã sửa

| Mã câu | Nguồn | Lý do không gắn nhãn nguyên văn |
| --- | --- | --- |
| NET1-S021 | DotNET_GK.pdf, tr. 18, câu 24 | Phương án gốc dùng mô tả sai lệch về dynamic; giữ câu so sánh được viết lại chính xác. |
| NET1-S027 | C# Programming Exam Questions (2).pdf, tr. 13, câu 58 | Câu bổ sung hỏi cài đặt GAC; câu nguồn hỏi định danh và phiên bản assembly, không phải cùng nguyên văn. |
| NET1-S030 | Đề thi cuối kỳ DUT 2025.pdf, tr. 15, câu 34 | Không có phương án C# hợp lệ: single không phải từ khóa C#, các thân hàm thiếu return hoặc sai chữ ký. |
| NET1-S031 | DotNET_GK.pdf, tr. 20, câu 15 | Câu bổ sung kết hợp COM+ và Remoting; câu nguồn chỉ hỏi namespace xử lý giao dịch. |
| NET1-S033 | DotNET_GK.pdf, tr. 9, câu 22 | WPF/WCF/WF ra đời ở .NET 3.0, không phải lần đầu ở 3.5; sửa mốc phiên bản trong câu bổ sung. |
| NET2-S007 | Đề thi cuối kỳ DUT 2025.pdf, tr. 7, câu 17 | Phương án C chỉ kiểm tra index < 5, bỏ sót index âm; câu bổ sung kiểm tra đủ cả hai biên. |
| NET2-S012 | C# Programming Exam Questions (2).pdf, tr. 27, câu 10 | Các lựa chọn nguồn viết chữ ký toán tử thiếu kiểu trả về; không dùng key All of the above làm đáp án chuẩn. |
| NET2-S014 | Đề thi cuối kỳ DUT 2025.pdf, tr. 22, câu 54 | Nguồn có hai phát biểu sai: struct rỗng hợp lệ và không được khai báo kiểu struct trong thân phương thức. Câu bổ sung bỏ mơ hồ. |
| NET2-S021 | Đề thi cuối kỳ DUT 2025.pdf, tr. 11, câu 24 | Key A sai thứ tự thân constructor; đáp án C mới phản ánh thân constructor cha chạy trước thân constructor con. Câu bổ sung làm rõ đối tượng được tạo. |
| NET2-S022 | DotNET_GK.pdf, tr. 10, câu 25 | Câu nguồn không nêu abstract class hoặc default interface members; câu bổ sung dùng interface cụ thể và lớp concrete. |
| NET3-M013 | Đề thi cuối kỳ DUT 2025.pdf, tr. 20, câu 48 | Nguồn dùng tên Activate/Close không nhất quán với API và bỏ qua khả năng hủy Closing rồi đóng lại. Câu bổ sung dùng Activated/Deactivate và nêu vòng đời chuẩn. |
| NET3-M014 | Đề thi cuối kỳ DUT 2025.pdf, tr. 22, câu 53 | Nguồn có tên ToolStrip MarkTextBox không hợp lệ. Câu bổ sung dùng tên control đúng và bao gồm menu xổ xuống. |
| NET4-S002 | Đề thi cuối kỳ DUT 2025.pdf, tr. 13, câu 31 | Câu bổ sung chuẩn hóa cú pháp SQL và điều kiện HAVING; không gắn nhãn nguyên văn. |
| NET4-S015 | Đề thi cuối kỳ DUT 2025.pdf, tr. 10, câu 22 | Các phương án mô tả cả định nghĩa và ví dụ có thể dùng Input; không có một tập đáp án duy nhất nếu thiếu bối cảnh. Câu bổ sung hỏi định nghĩa rõ ràng. |
| NET4-S035 | Đề thi cuối kỳ DUT 2025.pdf, tr. 19, câu 45 | Nguồn in ExecuteNoneQuery() thay vì ExecuteNonQuery(); không có phương án đúng về tên API. |

## Hiệu chỉnh kiến thức

- Khôi phục câu in `obj1.x` và `obj2.y` đúng mã gốc: kết quả `5, 9`, thay vì kết quả `5, 8` của mã viết lại.
- Phân biệt `IEnumerable` đọc theo luồng với `ToList` lưu toàn bộ kết quả; không kết luận luôn tải hết một triệu dòng.
- `DataAdapter.Update`: dòng thêm/sửa thành công về `Unchanged`, dòng đã xóa được loại khỏi bảng sau `AcceptChanges`.
- Nêu phiên bản C# cho `switch`, EF Core 6 cho khóa phức hợp, và bối cảnh SqlClient cũ cho `Asynchronous Processing`.
- Sửa mô tả thứ tự conventional routing và phạm vi exception filter của MVC.
- Nêu điều kiện bật kiểm tra phạm vi khi phát hiện singleton giữ scoped DbContext; nêu `DetectChanges` khi hỏi trạng thái snapshot.

Tài liệu kỹ thuật được dùng để đối chiếu: [C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes), [switch](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/switch), [EF client evaluation](https://learn.microsoft.com/ef/core/querying/client-eval), [MVC routing](https://learn.microsoft.com/aspnet/core/mvc/controllers/routing), [MVC filters](https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/filters?view=aspnetcore-10.0).

## Kiểm tra và cập nhật

```sh
npm --prefix backend run db:check:dotnet
npm --prefix backend test -- --runTestsByPath src/__tests__/unit/dotnet_bank.test.js
node backend/scripts/dotnet_bank/verify_csharp.js
node backend/scripts/dotnet_bank/seed_dotnet_complete.js --rollback
npm --prefix backend run db:seed:dotnet
```

Bộ kiểm tra C# biên dịch và chạy 30 đoạn mã, đồng thời kiểm tra 3 trường hợp phải lỗi biên dịch. Các lệnh chờ bàn phím được bỏ riêng trong môi trường kiểm tra; các phép tính và câu lệnh xuất giữ nguyên. Việc này không có nghĩa toàn bộ câu EF/WinForms/MVC đã được chạy tích hợp trên mọi phiên bản.

Script seed giữ thứ tự phương án đã lưu, không xáo A/B/C/D/E. 100 câu nguyên bản giữ đúng thứ tự PDF; các câu bổ sung/sửa lỗi được phân bố vị trí đáp án ngay trong dữ liệu chuẩn để tránh dồn đáp án vào A. Trước khi thay ngân hàng, câu hỏi cũ đã được trả lời cùng các lựa chọn được lưu thành bản chụp không gắn đề thi và có trạng thái `REJECTED`, chỉ để phục vụ lịch sử. Liên kết câu trả lời cũ chuyển sang bản chụp. Script so sánh toàn bộ nội dung xem lại, điểm số và bản nháp trước/sau trong cùng giao dịch, hoàn tác nếu có thay đổi ngoài dự kiến. Bản nháp chưa có đáp án giữ nguyên; nếu phát hiện bản nháp đã có đáp án, script dừng để bảo toàn bài đang làm.

Phím 1–5/A–E hỗ trợ tối đa năm lựa chọn trên giao diện; việc kiểm tra chỉ số vẫn theo số lựa chọn thực tế của từng câu.
