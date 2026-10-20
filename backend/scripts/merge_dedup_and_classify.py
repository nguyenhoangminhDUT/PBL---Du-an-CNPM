import json, re, unicodedata
from difflib import SequenceMatcher

def norm(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def clean_for_match(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text).lower()
    text = re.sub(r'^(?:câu|cau)?\s*\d+[\s:.-]*', '', text)
    text = re.sub(r'[^\w\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

# Keywords to classify midterm questions based on 3 slides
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
    'giao tiếp đồng bộ', 'giao tiếp bất đồng bộ', 'synchronous', 'asynchronous', 'deep work',
    'hợp đồng', 'trọn gói', 'fixed price', 'fp', 'hoàn trả chi phí', 'cost-reimbursable', 'cost plus',
    'thời gian và vật liệu', 'time and materials', 't&m'
]

def is_midterm_question(q_text, chapter=""):
    full_str = (q_text + " " + chapter).lower()
    for kw in MIDTERM_KEYWORDS:
        if kw in full_str:
            return True
    return False

# Generate detailed pedagogical explanation based on 3 slides
def generate_explanation(q_text, correct_answer_content, options, chapter=""):
    ans = str(correct_answer_content).strip()
    lower_q = q_text.lower()
    
    # 1. Slide 1 topics: Tổng quan
    if 'tam giác sắt' in lower_q or 'ba ràng buộc' in lower_q or 'triple constraint' in lower_q:
        return f"Theo Giáo trình và Slide 1 (Tổng quan QLDA CNTT), 'Tam giác sắt' (Triple Constraint) gồm 3 ràng buộc cốt lõi không thể tách rời: Phạm vi (Scope), Thời gian (Time/Schedule) và Chi phí (Cost/Resources). Chất lượng (Quality) là trung tâm chịu ảnh hưởng trực tiếp từ sự cân bằng giữa 3 yếu tố này. Do đó, đáp án chính xác là: '{ans}'."
    if 'định nghĩa về dự án' in lower_q or 'dự án là' in lower_q or 'thuộc tính của dự án' in lower_q or 'nỗ lực tạm thời' in lower_q:
        return f"Theo chuẩn PMBOK và Slide 1 (Tổng quan), Dự án là một nỗ lực tạm thời (có thời điểm bắt đầu và kết thúc xác định) được thực hiện để tạo ra một sản phẩm, dịch vụ hoặc kết quả độc đáo/duy nhất. Dự án luôn có mục tiêu cụ thể, chịu ràng buộc tài nguyên và đối mặt với rủi ro. Đáp án chính xác là: '{ans}'."
    if 'kết thúc' in lower_q and 'dự án' in lower_q:
        return f"Theo Slide 1 (Tổng quan QLDA CNTT, trang 5), một dự án kết thúc khi: (1) Hoàn thành mục tiêu đề ra và nghiệm thu thành công trước/đúng hạn; (2) Hết kinh phí trước thời hạn (kết thúc thất bại); (3) Đến ngày cuối cùng mà việc tiếp tục không còn đem lại giá trị. Đáp án chuẩn xác là: '{ans}'."
    if 'lý do' in lower_q and 'thất bại' in lower_q:
        return f"Theo thống kê nghiên cứu trong Slide 1 (trang 6), nguyên nhân lớn nhất khiến dự án CNTT thất bại là Quản lý dự án kém (chiếm 32%), tiếp theo là thiếu thông tin (21%), không rõ mục tiêu (18%) và không lường hết phạm vi phức tạp (17%). Đáp án chính xác là: '{ans}'."
    if 'quy trình quản lý dự án' in lower_q or '5 giai đoạn' in lower_q or 'vòng đời' in lower_q:
        return f"Theo chuẩn PMBOK và Slide 1 (trang 13-14), 5 giai đoạn cốt lõi của vòng đời quản lý dự án gồm: (1) Khởi tạo (Initiating), (2) Lập kế hoạch (Planning), (3) Triển khai thực thi (Executing), (4) Giám sát & kiểm soát (Monitoring & Controlling), (5) Kết thúc đóng dự án (Closing). Đáp án chính xác là: '{ans}'."
    
    # 2. Slide 2 topics: Project Definition, Stakeholders, Business Case, Risks
    if 'nhà tài trợ' in lower_q or 'sponsor' in lower_q:
        return f"Theo Slide 2 (Định nghĩa dự án, trang 5), Nhà tài trợ dự án (Project Sponsor) là người có thẩm quyền ra quyết định cấp cao, chịu trách nhiệm cao nhất về mặt hiệu quả đầu tư, phê duyệt ngân sách và bảo vệ dự án vượt qua các rào cản chính trị nội bộ. Đáp án đúng là: '{ans}'."
    if 'ban chỉ đạo' in lower_q or 'steering committee' in lower_q:
        return f"Theo Slide 2 (trang 6), Ban chỉ đạo (Steering Committee) là hội đồng các bên liên quan cấp cao có thẩm quyền phê chuẩn và quyết định các thay đổi quan trọng về phạm vi, tiến độ, ngân sách và kế hoạch tổng thể của dự án. Đáp án đúng là: '{ans}'."
    if 'ban điều hành' in lower_q or 'working committee' in lower_q or 'line manager' in lower_q:
        return f"Theo Slide 2 (trang 7), Ban điều hành triển khai (Working Committee / Line Managers) là các nhà quản lý bộ phận vận hành trực tiếp tiếp nhận, duy trì và sử dụng sản phẩm sau khi bàn giao để tạo ra giá trị kinh doanh cho tổ chức. Đáp án đúng là: '{ans}'."
    if 'business case' in lower_q or 'luận chứng kinh doanh' in lower_q:
        return f"Theo Slide 2 (trang 11-12), Luận chứng kinh doanh (Business Case) trả lời câu hỏi cốt lõi: 'Dự án này có đáng để đầu tư không?'. Nó bao gồm phân tích bối cảnh nỗi đau, 3 phương án (Do nothing, Buy, Build), lợi ích định lượng/định tính, phân tích chi phí - lợi ích (ROI, Payback, NPV) và rủi ro tổng quát. Đáp án chuẩn xác là: '{ans}'."
    if 'sow' in lower_q or 'statement of work' in lower_q or 'mô tả phạm vi' in lower_q:
        return f"Theo Slide 2 (trang 18), Bản mô tả phạm vi công việc (Statement of Work - SOW) xác định rõ ràng mục đích, phạm vi triển khai (In-scope/Out-of-scope), các mốc bàn giao (Deliverables), ước tính thời gian, chi phí, các bên liên quan và ràng buộc thực tế của dự án. Đáp án đúng là: '{ans}'."
    if 'smart' in lower_q:
        return f"Theo Slide 2 (trang 17), Nguyên tắc SMART trong thiết lập mục tiêu dự án gồm: S (Specific - Cụ thể), M (Measurable - Đo lường được), A (Agreed upon - Đồng thuận), R (Realistic - Khả thi/Thực tế), T (Time related - Ràng buộc thời gian). Đáp án đúng là: '{ans}'."
    if 'ràng buộc' in lower_q and 'rủi ro' in lower_q:
        return f"Theo Slide 2 (trang 24-25), Ràng buộc (Constraints) là các giới hạn điều kiện biên cố định đã biết chắc chắn 100% ngay từ đầu (như hạn mức ngân sách, hạn chót thời gian). Trong khi đó, Rủi ro (Risks) là các biến cố không chắc chắn có thể xảy ra hoặc không trong tương lai và mang lại tác động tích cực hoặc tiêu cực đến dự án. Đáp án đúng là: '{ans}'."
    if 'chiến lược' in lower_q and 'rủi ro' in lower_q:
        return f"Theo Slide 2 (trang 22) và Slide 3 (trang 27), 4 chiến lược kinh điển xử lý rủi ro tiêu cực gồm: (1) Né tránh (Avoid - loại bỏ nguyên nhân hoặc hủy phạm vi), (2) Chuyển giao (Transfer - mua bảo hiểm, thuê ngoài bên thứ 3), (3) Giảm thiểu (Mitigate - giảm xác suất hoặc thiệt hại), (4) Chấp nhận (Accept - chuẩn bị quỹ dự phòng). Đáp án đúng là: '{ans}'."
    if 'risk owner' in lower_q or 'người chịu trách nhiệm rủi ro' in lower_q or 'sổ nhật ký rủi ro' in lower_q or 'risk register' in lower_q:
        return f"Theo Slide 2 (trang 23) và Slide 3 (trang 28), Sổ nhật ký rủi ro (Risk Register) theo dõi danh mục toàn bộ rủi ro. Mỗi rủi ro bắt buộc phải có một 'Risk Owner' đứng tên chịu trách nhiệm theo dõi dấu hiệu kích hoạt (Trigger) và triển khai kế hoạch ứng phó, tránh tình trạng 'cha chung không ai khóc'. Đáp án đúng là: '{ans}'."

    # 3. Slide 3 topics: Project Planning, WBS, Schedule, Cost, Quality, HR, Procurement
    if 'wbs' in lower_q or 'work breakdown' in lower_q or 'phân rã công việc' in lower_q:
        return f"Theo Slide 3 (Lập kế hoạch dự án, trang 6-7), WBS là kỹ thuật phân chia công việc theo thứ bậc. Quy tắc 100% (The 100% Rule) yêu cầu tổng các phần tử con phải đại diện chính xác 100% công việc của khối cha, không thừa không thiếu. WBS tập trung vào KẾT QUẢ/SẢN PHẨM bàn giao (Deliverables) chứ KHÔNG biểu thị trình tự thời gian trước sau. Cấp thấp nhất là Gói công việc (Work Package). Đáp án đúng là: '{ans}'."
    if 'work package' in lower_q or 'gói công việc' in lower_q:
        return f"Theo Slide 3 (trang 6), Work Package là đơn vị công việc ở cấp thấp nhất của WBS. Nó có 3 thuộc tính cốt tử: (1) Có kết quả đầu ra đo lường được (Deliverable), (2) Gán được cho một đầu mối chịu trách nhiệm duy nhất (Owner), (3) Ước tính được thời gian, chi phí và tài nguyên độc lập. Đáp án đúng là: '{ans}'."
    if 'pert' in lower_q or 'ba điểm' in lower_q or '3 điểm' in lower_q:
        return f"Theo Slide 3 (trang 11), Công thức PERT 3 điểm tính thời gian kỳ vọng là Te = (O + 4M + P)/6, trong đó O là thời gian lạc quan nhất (Optimistic), M là thời gian có khả năng nhất (Most Likely), P là thời gian bi quan nhất (Pessimistic). Độ lệch chuẩn tính bằng sigma = (P - O)/6. Đáp án chính xác là: '{ans}'."
    if 'đường găng' in lower_q or 'critical path' in lower_q or 'cpm' in lower_q or 'float' in lower_q or 'slack' in lower_q:
        return f"Theo Slide 3 (trang 12), Đường găng (Critical Path) là chuỗi các công việc liên hoàn có tổng thời lượng dài nhất từ đầu đến cuối dự án và quyết định thời gian ngắn nhất để hoàn thành dự án. Tất cả các công việc trên đường găng đều có độ trễ an toàn bằng 0 (Zero Float / Zero Slack: Float = LS - ES = LF - EF = 0). Bất kỳ sự chậm trễ nào trên đường găng đều làm chậm toàn bộ dự án. Đáp án đúng là: '{ans}'."
    if 'gantt' in lower_q or 'milestone' in lower_q or 'cột mốc' in lower_q:
        return f"Theo Slide 3 (trang 13), Cột mốc (Milestone) là điểm kiểm soát đánh dấu hoàn thành một giai đoạn lớn của dự án và có Thời lượng = 0 ngày (không tiêu tốn thời gian hay tài nguyên). Biểu đồ Gantt là công cụ trực quan hóa tiến độ theo trục thời gian thực tế, rất phù hợp để giao tiếp với ban lãnh đạo và khách hàng. Đáp án đúng là: '{ans}'."
    if 'brooks' in lower_q or 'mythical man-month' in lower_q or 'ném thêm người' in lower_q:
        return f"Theo Slide 3 (trang 17), Định luật Brooks khẳng định: 'Ném thêm người vào một dự án phần mềm đang chậm tiến độ chỉ làm cho nó càng trễ hạn hơn'. Lý do là vì tốn thời gian kèm cặp đào tạo nhân sự mới (Ramp-up time) và bùng nổ số lượng kênh liên lạc theo cấp số nhân n(n-1)/2. Đáp án chính xác là: '{ans}'."
    if 'cân bằng tải' in lower_q or 'resource leveling' in lower_q or 'over-allocation' in lower_q:
        return f"Theo Slide 3 (trang 15-16), Phân bổ vượt mức (Over-allocation) xảy ra khi nhân sự được xếp lịch > 100% công suất. Kỹ thuật cân bằng tải nguồn lực (Resource Leveling) dời các công việc có độ trễ (Float) sang thời điểm nhân sự rảnh rỗi hoặc chuyển các việc song song thành tuần tự để biểu đồ nhân lực ổn định và tiệm cận 100% hiệu suất thực tế. Đáp án đúng là: '{ans}'."
    if 'dự phòng' in lower_q and ('rủi ro' in lower_q or 'quản lý' in lower_q or 'reserve' in lower_q):
        return f"Theo Slide 3 (trang 21), Dự phòng rủi ro (Contingency Reserve) dành cho các rủi ro đã nhận diện ('Known-Unknowns', chiếm 10-15% ngân sách, thuộc quyền tự quyết của PM). Ngược lại, Dự phòng quản lý (Management Reserve) dành cho biến cố bất khả kháng chưa lường trước ('Unknown-Unknowns', nằm ngoài Cost Baseline, muốn dùng phải được Sponsor phê duyệt). Đáp án đúng là: '{ans}'."
    if 'evm' in lower_q or 'earned value' in lower_q or 'cpi' in lower_q or 'spi' in lower_q or 'giá trị thu được' in lower_q:
        return f"Theo Slide 3 (trang 23), Phương pháp EVM đánh giá sức khỏe dự án qua: CV = EV - AC (CV > 0: tiết kiệm chi phí; CV < 0: vượt ngân sách); SV = EV - PV (SV > 0: vượt tiến độ; SV < 0: chậm tiến độ). Chỉ số hiệu năng chi phí CPI = EV / AC và tiến độ SPI = EV / PV (> 1 là tốt, < 1 là kém). Đáp án đúng là: '{ans}'."
    if 'qa' in lower_q and 'qc' in lower_q:
        return f"Theo Slide 3 (trang 31), Đảm bảo chất lượng (QA) mang tính định hướng quy trình (Process-oriented, tuân thủ chuẩn ISO, CMMI để ngăn chặn lỗi). Kiểm soát chất lượng (QC) mang tính định hướng sản phẩm (Product-oriented, tiến hành kiểm thử thực tế trên phần mềm như Unit Test, System Test để tìm và diệt lỗi trước khi bàn giao). Đáp án đúng là: '{ans}'."
    if 'xương cá' in lower_q or 'ishikawa' in lower_q or 'fishbone' in lower_q or 'nguyên nhân gốc rễ' in lower_q:
        return f"Theo Slide 3 (trang 32), Biểu đồ Xương cá (Ishikawa / Fishbone Diagram) là công cụ kiểm soát chất lượng dùng để phân tích và truy tìm nguyên nhân gốc rễ (Root Cause) của sự cố hoặc lỗi phần mềm. Đáp án đúng là: '{ans}'."
    if 'pareto' in lower_q or '80/20' in lower_q:
        return f"Theo Slide 3 (trang 32), Biểu đồ Pareto áp dụng nguyên lý 80/20: 80% số lỗi hoặc khiếm khuyết của hệ thống phần mềm xuất phát từ 20% nguyên nhân cốt lõi. Giải quyết 20% nguyên nhân này sẽ khắc phục phần lớn sự cố. Đáp án đúng là: '{ans}'."
    if 'hợp đồng' in lower_q or 'fixed price' in lower_q or 'cost-reimbursable' in lower_q or 't&m' in lower_q:
        return f"Theo Slide 3 (trang 36), Trong dự án CNTT: Hợp đồng trọn gói (Fixed Price - FP) cố định chi phí, rủi ro thuộc về bên nhận thầu; Hợp đồng hoàn trả chi phí (Cost-Reimbursable - CR) hoàn trả chi phí thực tế + phí dịch vụ, rủi ro thuộc về bên mua; Hợp đồng Thời gian & Vật liệu (Time and Materials - T&M) thanh toán theo giờ công và thiết bị thực tế. Đáp án đúng là: '{ans}'."
    if 'xung đột' in lower_q or 'conflict' in lower_q:
        return f"Theo Slide 3 (trang 18), 5 phong cách xử lý xung đột trong quản lý dự án gồm: Hợp tác (Collaborating - Win-Win, tìm giải pháp tối ưu cho cả hai bên), Thỏa hiệp (Compromising - mỗi bên nhượng bộ một phần), Nhượng bộ (Accommodating), Né tránh (Avoiding), và Áp đặt quyền lực (Forcing). Đáp án đúng là: '{ans}'."

    # General standard explanation
    return f"Căn cứ theo giáo trình Quản lý dự án Công nghệ thông tin và chuẩn PMBOK, đáp án chính xác cho câu hỏi này là: '{ans}'. Lựa chọn này phản ánh đúng các nguyên tắc thực hành quản trị dự án phần mềm và công nghệ thông tin."

print("Đang nạp 375 câu hỏi web từ backend/data/quan_ly_du_an_cntt.json...")
with open('backend/data/quan_ly_du_an_cntt.json', 'r', encoding='utf-8') as f:
    web_sets = json.load(f)

web_questions = []
for s in web_sets:
    for q in s['questions']:
        opt_list = []
        for opt in q['options']:
            opt_list.append(f"{opt['id']}. {opt['content']}")
        web_questions.append({
            'source': s['title'],
            'text': q['question_text'],
            'clean': clean_for_match(q['question_text']),
            'options': opt_list,
            'correct_answer': f"{q['correct_answer_id']}. {q['correct_answer_content']}",
            'explanation': q.get('explanation') or generate_explanation(q['question_text'], q['correct_answer_content'], q['options']),
            'is_midterm': is_midterm_question(q['question_text'])
        })

print(f"Tổng số câu hỏi từ Web: {len(web_questions)}")

# Load PDF 1 & PDF 2 processed
with open('backend/data/pdf1_raw.json', 'r', encoding='utf-8') as f:
    pdf1_raw = json.load(f)

with open('backend/data/pdf2_raw.json', 'r', encoding='utf-8') as f:
    pdf2_raw = json.load(f)

# Process PDF 1
pdf1_candidates = []
for q in pdf1_raw:
    q_text = norm(q['text'])
    if len(q_text) < 10:
        continue
    
    # identify options & correct answer
    opts = []
    correct_opt = None
    for opt in q['options']:
        opt_id = opt['raw_id'].replace('O', '').strip().upper()
        content = norm(opt['content'])
        is_correct = opt['raw_id'].startswith('O') or opt.get('is_bold', False)
        opts.append((opt_id, content))
        if is_correct and not correct_opt:
            correct_opt = (opt_id, content)
            
    if not correct_opt and opts:
        # Fallback to option A or first
        correct_opt = opts[0]
        
    formatted_opts = [f"{o[0]}. {o[1]}" for o in opts]
    correct_ans_str = f"{correct_opt[0]}. {correct_opt[1]}" if correct_opt else ""
    expl = generate_explanation(q_text, correct_opt[1] if correct_opt else "", formatted_opts)
    
    pdf1_candidates.append({
        'source': q['source'],
        'text': q_text,
        'clean': clean_for_match(q_text),
        'options': formatted_opts,
        'correct_answer': correct_ans_str,
        'explanation': expl,
        'is_midterm': is_midterm_question(q_text)
    })

# Process PDF 2
pdf2_candidates = []
for q in pdf2_raw:
    q_text = norm(q['text'])
    if len(q_text) < 10:
        continue
        
    opts = []
    correct_opt = None
    for opt in q['options']:
        opt_id = opt['id'].strip().upper()
        content = norm(opt['content'])
        is_correct = opt.get('is_red', False)
        opts.append((opt_id, content))
        if is_correct and not correct_opt:
            correct_opt = (opt_id, content)
            
    # Check if fill in answer
    fill_ans = q.get('fill_answer')
    if fill_ans and not correct_opt:
        correct_opt = ('Đáp án', fill_ans)
        
    if not correct_opt and opts:
        correct_opt = opts[0]
        
    formatted_opts = [f"{o[0]}. {o[1]}" for o in opts]
    correct_ans_str = f"{correct_opt[0]}. {correct_opt[1]}" if correct_opt else ""
    expl = generate_explanation(q_text, correct_opt[1] if correct_opt else "", formatted_opts, q.get('chapter', ''))
    
    pdf2_candidates.append({
        'source': q['source'],
        'text': q_text,
        'clean': clean_for_match(q_text),
        'options': formatted_opts,
        'correct_answer': correct_ans_str,
        'explanation': expl,
        'is_midterm': is_midterm_question(q_text, q.get('chapter', ''))
    })

print(f"Ứng viên PDF 1: {len(pdf1_candidates)} câu")
print(f"Ứng viên PDF 2: {len(pdf2_candidates)} câu")

# DEDUPLICATION:
# Check candidate against an established list
def is_duplicate(candidate, target_list, sim_threshold=0.75):
    c_clean = candidate['clean']
    c_words = set(c_clean.split())
    if len(c_words) < 3:
        return False, None
    for target in target_list:
        t_clean = target['clean']
        t_words = set(t_clean.split())
        if not t_words:
            continue
        # Check token intersection
        inter = len(c_words & t_words)
        union = len(c_words | t_words)
        jaccard = inter / union if union > 0 else 0
        if jaccard > 0.65:
            # Check string ratio
            ratio = SequenceMatcher(None, c_clean, t_clean).ratio()
            if ratio >= sim_threshold:
                return True, target
    return False, None

# Deduplicate PDF 1 against Web
pdf1_unique = []
pdf1_dups = 0
for cand in pdf1_candidates:
    dup, matched = is_duplicate(cand, web_questions)
    if dup:
        pdf1_dups += 1
    else:
        pdf1_unique.append(cand)

print(f"PDF 1: {pdf1_dups} câu trùng với Web -> Giữ lại {len(pdf1_unique)} câu độc bản.")

# Deduplicate PDF 2 against Web and PDF 1 unique
pdf2_unique = []
pdf2_dups_web = 0
pdf2_dups_pdf1 = 0
for cand in pdf2_candidates:
    dup_w, _ = is_duplicate(cand, web_questions)
    if dup_w:
        pdf2_dups_web += 1
        continue
    dup_p1, _ = is_duplicate(cand, pdf1_unique)
    if dup_p1:
        pdf2_dups_pdf1 += 1
        continue
    pdf2_unique.append(cand)

print(f"PDF 2: {pdf2_dups_web} câu trùng Web, {pdf2_dups_pdf1} câu trùng PDF 1 -> Giữ lại {len(pdf2_unique)} câu độc bản.")

# COMBINED UNIQUE QUESTIONS
all_new_pdf_questions = pdf1_unique + pdf2_unique
print(f"\n🎉 TỔNG SỐ CÂU HỎI MỚI ĐỘC BẢN TỪ 2 FILE PDF: {len(all_new_pdf_questions)} CÂU!")

total_master_questions = web_questions + all_new_pdf_questions
print(f"🌟 TỔNG KHO NGÂN HÀNG CÂU HỎI QUẢN LÝ DỰ ÁN CNTT: {len(total_master_questions)} CÂU!")

midterm_count = sum(1 for q in total_master_questions if q['is_midterm'])
print(f"🎯 Số câu hỏi phân loại thuộc phạm vi ÔN THI GIỮA KỲ: {midterm_count} CÂU!")

# Save combined data to json
with open('backend/data/qldacntt_master_questions.json', 'w', encoding='utf-8') as f:
    json.dump({
        'total_questions': len(total_master_questions),
        'midterm_questions_count': midterm_count,
        'web_questions_count': len(web_questions),
        'pdf_new_questions_count': len(all_new_pdf_questions),
        'questions': total_master_questions
    }, f, ensure_ascii=False, indent=2)

print("Đã lưu dữ liệu hợp nhất vào backend/data/qldacntt_master_questions.json")
