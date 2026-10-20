import json, re, unicodedata
from difflib import SequenceMatcher
from collections import defaultdict

def norm_nfc(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def clean_key(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text).lower()
    text = re.sub(r'^(?:câu|cau)?\s*\d+[\s:.-]*', '', text)
    text = re.sub(r'^[0-9]+[\s:.-]+', '', text)
    text = re.sub(r'[^\w\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

# Pedagogical explanation generator based on 3 Slides
def generate_explanation(q_text, correct_opt_content):
    ans = str(correct_opt_content).strip()
    lower_q = q_text.lower()
    
    # Slide 1
    if 'tam giác sắt' in lower_q or 'triple constraint' in lower_q:
        return f"Theo Giáo trình và Slide 1 (Tổng quan QLDA CNTT), 'Tam giác sắt' (Triple Constraint) gồm 3 ràng buộc cốt lõi không thể tách rời: Phạm vi (Scope), Thời gian (Time/Schedule) và Chi phí (Cost/Resources). Chất lượng (Quality) là trung tâm chịu ảnh hưởng trực tiếp từ 3 yếu tố này. Đáp án chính xác là: '{ans}'."
    if 'định nghĩa về dự án' in lower_q or 'dự án là' in lower_q or 'nỗ lực tạm thời' in lower_q or 'thuộc tính của dự án' in lower_q:
        return f"Theo chuẩn PMBOK và Slide 1 (Tổng quan), Dự án là một nỗ lực tạm thời (có khởi đầu và kết thúc xác định) nhằm tạo ra một sản phẩm, dịch vụ hoặc kết quả độc nhất/duy nhất. Đáp án chuẩn xác là: '{ans}'."
    if 'kết thúc' in lower_q and 'dự án' in lower_q:
        return f"Theo Slide 1 (Tổng quan QLDA CNTT, trang 5), dự án kết thúc khi hoàn thành mục tiêu đề ra và nghiệm thu thành công, hoặc hết kinh phí/không còn khả thi. Đáp án đúng là: '{ans}'."
    if 'thất bại' in lower_q and 'dự án' in lower_q:
        return f"Theo thống kê trong Slide 1 (trang 6), nguyên nhân lớn nhất khiến dự án CNTT thất bại là Quản lý dự án kém (32%), tiếp theo là thiếu thông tin (21%) và mục tiêu không rõ ràng (18%). Đáp án đúng là: '{ans}'."
    if '5 giai đoạn' in lower_q or 'vòng đời' in lower_q or 'quy trình quản lý' in lower_q:
        return f"Theo chuẩn PMBOK và Slide 1 (trang 13-14), 5 giai đoạn cốt lõi của vòng đời quản lý dự án gồm: (1) Khởi tạo, (2) Lập kế hoạch, (3) Triển khai thực thi, (4) Giám sát & kiểm soát, (5) Kết thúc đóng dự án. Đáp án đúng là: '{ans}'."
    
    # Slide 2
    if 'nhà tài trợ' in lower_q or 'sponsor' in lower_q:
        return f"Theo Slide 2 (Định nghĩa dự án, trang 5), Nhà tài trợ (Project Sponsor) là người có thẩm quyền cao nhất phê duyệt ngân sách, bảo vệ dự án và chịu trách nhiệm về mặt hiệu quả đầu tư kinh doanh. Đáp án đúng là: '{ans}'."
    if 'ban chỉ đạo' in lower_q or 'steering committee' in lower_q:
        return f"Theo Slide 2 (trang 6), Ban chỉ đạo (Steering Committee) là hội đồng các bên liên quan cấp cao có thẩm quyền phê chuẩn thay đổi lớn về phạm vi, ngân sách và kế hoạch tổng thể. Đáp án đúng là: '{ans}'."
    if 'business case' in lower_q or 'luận chứng kinh doanh' in lower_q:
        return f"Theo Slide 2 (trang 11-12), Luận chứng kinh doanh (Business Case) trả lời câu hỏi cốt lõi 'Dự án này có đáng đầu tư không?', so sánh 3 phương án (Do nothing, Buy, Build) và phân tích chi phí - lợi ích (ROI, Payback, NPV). Đáp án đúng là: '{ans}'."
    if 'sow' in lower_q or 'statement of work' in lower_q:
        return f"Theo Slide 2 (trang 18), Bản mô tả phạm vi công việc (Statement of Work - SOW) xác định rõ ràng mục đích, phạm vi trong/ngoài (In/Out-of-scope), các mốc bàn giao (Deliverables) và ràng buộc thực tế. Đáp án đúng là: '{ans}'."
    if 'smart' in lower_q:
        return f"Theo Slide 2 (trang 17), Tiêu chí SMART trong thiết lập mục tiêu dự án: S (Specific - Cụ thể), M (Measurable - Đo lường được), A (Agreed upon - Đồng thuận), R (Realistic - Khả thi), T (Time-bound - Có hạn định thời gian). Đáp án đúng là: '{ans}'."
    if 'rủi ro' in lower_q and ('chiến lược' in lower_q or 'đối phó' in lower_q or 'ứng phó' in lower_q):
        return f"Theo Slide 2 (trang 22) và Slide 3 (trang 27), 4 chiến lược ứng phó rủi ro tiêu cực gồm: Né tránh (Avoid), Chuyển giao (Transfer), Giảm thiểu (Mitigate), Chấp nhận (Accept). Đáp án đúng là: '{ans}'."
    if 'ràng buộc' in lower_q and 'rủi ro' in lower_q:
        return f"Theo Slide 2 (trang 24-25), Ràng buộc là các giới hạn điều kiện biên cố định chắc chắn 100%, trong khi Rủi ro là biến cố không chắc chắn trong tương lai có thể tác động đến dự án. Đáp án đúng là: '{ans}'."
    
    # Slide 3
    if 'wbs' in lower_q or 'cấu trúc phân rã công việc' in lower_q or 'work breakdown' in lower_q:
        return f"Theo Slide 3 (trang 4-5), Cấu trúc phân rã công việc (WBS) phân rã toàn bộ phạm vi dự án thành các gói công việc (Work Packages) có thể bàn giao được. Quy tắc 100% bắt buộc WBS phải bao quát 100% công việc của dự án, không thừa không thiếu. Đáp án đúng là: '{ans}'."
    if 'đường găng' in lower_q or 'cpm' in lower_q or 'critical path' in lower_q:
        return f"Theo Slide 3 (trang 10-12), Đường găng (Critical Path) là chuỗi công việc dài nhất từ đầu đến cuối dự án, quyết định thời gian tối thiểu để hoàn thành dự án. Tất cả các công việc trên đường găng đều có độ trôi tổng thể Float = 0 (Slack = 0). Đáp án đúng là: '{ans}'."
    if 'pert' in lower_q:
        return f"Theo Slide 3 (trang 13), Phương pháp PERT sử dụng công thức trung bình có trọng số 3 điểm: Thời gian mong đợi Te = (O + 4M + P) / 6 (trong đó O: Lạc quan, M: Khả dĩ nhất, P: Bi quan). Độ lệch chuẩn sigma = (P - O) / 6. Đáp án đúng là: '{ans}'."
    if 'brooks' in lower_q:
        return f"Theo Slide 3 (trang 19), Định luật Brooks (Brooks' Law) phát biểu: 'Thêm nhân lực vào một dự án phần mềm đang chậm tiến độ sẽ chỉ làm cho nó càng chậm hơn' do chi phí giao tiếp, trao đổi và đào tạo tăng theo hàm số mũ. Đáp án đúng là: '{ans}'."
    if 'evm' in lower_q or 'giá trị thu được' in lower_q or 'earned value' in lower_q or 'cpi' in lower_q or 'spi' in lower_q:
        return f"Theo Slide 3 (trang 24-25), Kỹ thuật Quản lý giá trị thu được (EVM) sử dụng 3 tham số PV, EV, AC: Sai lệch chi phí CV = EV - AC, Sai lệch tiến độ SV = EV - PV, Chỉ số hiệu suất chi phí CPI = EV / AC, Chỉ số hiệu suất tiến độ SPI = EV / PV. CPI > 1 là dưới ngân sách (tốt), SPI > 1 là vượt tiến độ (tốt). Đáp án đúng là: '{ans}'."
    if 'pareto' in lower_q or '80/20' in lower_q:
        return f"Theo Slide 3 (trang 26), Nguyên tắc Pareto (80/20) trong quản lý chất lượng chỉ ra rằng: 80% khuyết tật, lỗi sai bắt nguồn từ 20% các nguyên nhân cốt lõi (vấn đề sống còn - vital few). Đáp án đúng là: '{ans}'."
    if 'ishikawa' in lower_q or 'xương cá' in lower_q or 'fishbone' in lower_q or 'nguyên nhân kết quả' in lower_q:
        return f"Theo Slide 3 (trang 26), Biểu đồ xương cá Ishikawa (Fishbone diagram) dùng để phân tích và tìm ra nguyên nhân gốc rễ (Root Cause) của một vấn đề chất lượng trong dự án. Đáp án đúng là: '{ans}'."
    if 'qa' in lower_q and 'qc' in lower_q:
        return f"Theo Slide 3 (trang 26), Đảm bảo chất lượng (QA) tập trung vào quy trình sản xuất nhằm ngăn ngừa lỗi từ đầu (Prevention over Inspection), còn Kiểm soát chất lượng (QC) tập trung vào kiểm tra sản phẩm đầu ra để phát hiện lỗi. Đáp án đúng là: '{ans}'."
    if 'hợp đồng' in lower_q or 'fixed price' in lower_q or 't&m' in lower_q:
        return f"Theo Slide 3 (trang 29), Hợp đồng trọn gói (Fixed Price - FP) mang rủi ro lớn nhất cho nhà thầu/bên bán; Hợp đồng hoàn trả chi phí (Cost-Reimbursable/Cost Plus) mang rủi ro lớn nhất cho bên mua/khách hàng; Hợp đồng theo thời gian & vật liệu (T&M) là giải pháp lai ghép. Đáp án đúng là: '{ans}'."
    
    return f"Theo tài liệu bài giảng và chuẩn Quản lý dự án CNTT, đáp án chính xác cho câu hỏi này là '{ans}'."

MIDTERM_KEYWORDS = [
    'tam giác sắt', 'triple constraint', 'phạm vi', 'thời gian', 'chi phí', 'chất lượng',
    'định nghĩa dự án', 'tạm thời', 'độc đáo', 'duy nhất', 'vòng đời', 'khởi tạo', 'lập kế hoạch',
    'triển khai', 'giám sát', 'kiểm soát', 'kết thúc', 'sponsor', 'nhà tài trợ', 'project manager',
    'giám đốc dự án', 'ban chỉ đạo', 'steering committee', 'ban điều hành', 'working committee',
    'quản lý chức năng', 'functional manager', 'business case', 'luận chứng kinh doanh',
    'chi phí - lợi ích', 'cost-benefit', 'cba', 'roi', 'payback', 'npv', 'thu hồi vốn',
    'do nothing', 'make-or-buy', 'build', 'buy', 'outsource', 'feasibility', 'khả thi',
    'smart', 'sow', 'statement of work', 'phạm vi công việc', 'ràng buộc', 'constraint',
    'rủi ro', 'risk', 'xác suất', 'ảnh hưởng', 'probability', 'impact', 'ma trận p-i',
    'né tránh', 'avoid', 'chuyển giao', 'transfer', 'giảm thiểu', 'mitigate', 'chấp nhận', 'accept',
    'risk register', 'sổ nhật ký rủi ro', 'risk owner', 'người sở hữu rủi ro',
    'wbs', 'work breakdown structure', 'cấu trúc phân rã công việc', 'quy tắc 100%', '100% rule',
    'work package', 'gói công việc', 'deliverable', 'sản phẩm bàn giao', 'sơ đồ mạng',
    'network diagram', 'aon', 'activity on node', 'finish-to-start', 'fs', 'start-to-start', 'ss',
    'finish-to-finish', 'ff', 'start-to-finish', 'sf', 'lead', 'lag', 'độ sớm', 'độ trễ',
    'pert', 'ước lượng 3 điểm', 'lạc quan', 'khả dĩ', 'bi quan', 'đường găng', 'critical path',
    'cpm', 'float', 'slack', 'zero float', 'biểu đồ gantt', 'gantt chart', 'cột mốc', 'milestone',
    'nguồn lực', 'nhân sự', 'ngày-công', 'person-day', 'man-month', 'effort', 'nỗ lực',
    'duration', 'thời lượng', 'cân bằng tải', 'resource leveling', 'resource loading', 'over-allocation',
    'định luật brooks', "brooks' law", 'xung đột', 'conflict', 'collaborating', 'compromising',
    'ước tính chi phí', 'rom', 'budget estimate', 'definitive estimate', 'analogous', 'parametric',
    'bottom-up', 'chi phí trực tiếp', 'chi phí gián tiếp', 'direct cost', 'indirect cost',
    'dòng tiền', 'cash flow', 'quỹ dự phòng', 'contingency reserve', 'management reserve',
    'known-unknowns', 'unknown-unknowns', 'đường cong chữ s', 's-curve', 'cost baseline',
    'đường cơ sở', 'evm', 'earned value', 'pv', 'ev', 'ac', 'cv', 'sv', 'cpi', 'spi',
    'bảo đảm chất lượng', 'kiểm soát chất lượng', 'qa', 'qc', 'prevention over inspection',
    'six sigma', '3-sigma', 'biểu đồ xương cá', 'ishikawa', 'fishbone', 'nguyên nhân gốc rễ',
    'root cause', 'pareto', '80/20', 'chi phí chất lượng', 'coq', 'truyền thông', 'communication',
    'hợp đồng', 'trọn gói', 'fixed price', 'fp', 'hoàn trả chi phí', 'cost-reimbursable', 't&m'
]

def is_midterm(q_text):
    t = q_text.lower()
    for kw in MIDTERM_KEYWORDS:
        if kw in t:
            return True
    return False
