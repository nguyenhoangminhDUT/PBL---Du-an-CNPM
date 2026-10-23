import json
import re
from difflib import SequenceMatcher

def clean_txt(t):
    t = re.sub(r'^[0-9]+[\.\:\)]\s*', '', t)
    t = re.sub(r'[^\w\s]', ' ', t.lower())
    return ' '.join(t.split())

STOPWORDS = set([
    'trong', 'quản', 'lý', 'dự', 'án', 'cntt', 'của', 'là', 'gì', 'nào', 'sau', 'đây',
    'được', 'hiểu', 'như', 'thế', 'nào', 'theo', 'bạn', 'có', 'ý', 'nghĩa', 'đặc', 'điểm',
    'khái', 'niệm', 'cho', 'biết', 'hãy', 'đâu', 'phát', 'biểu', 'đúng', 'sai', 'về',
    'phương', 'pháp', 'kỹ', 'thuật', 'mô', 'hình', 'một', 'các', 'những', 'để', 'và',
    'với', 'khi', 'thường', 'nhất', 'chính', 'yếu', 'tố', 'nội', 'dung', 'áp', 'dụng'
])

def extract_keywords(text):
    text = re.sub(r'[^\w\s]', ' ', text.lower())
    words = [w for w in text.split() if w not in STOPWORDS and len(w) > 1]
    return set(words)

def score_question_quality(q):
    score = 0
    exp = q.get('explanation', '')
    if exp:
        score += min(len(exp), 300) / 10
    opts = q.get('options', [])
    if len(opts) == 4:
        score += 20
        if all(len(o) > 2 for o in opts):
            score += 10
        if not any('kênh' == o.strip() or 'b.' == o.strip().lower() for o in opts):
            score += 20
        else:
            score -= 50
    txt = q.get('text', '')
    if 30 <= len(txt) <= 250:
        score += 20
    if not txt.endswith('?'):
        score -= 5
    return score

def main():
    json_path = 'backend/data/qldacntt_master_questions.json'
    with open(json_path, 'r', encoding='utf-8') as f:
        master = json.load(f)

    all_questions = master['questions']
    midterm = [q for q in all_questions if q.get('is_midterm')]
    non_midterm = [q for q in all_questions if not q.get('is_midterm')]

    print(f"Tổng số câu ban đầu trong master: {len(all_questions)}")
    print(f"  - Số câu ôn thi giữa kỳ ban đầu: {len(midterm)}")
    print(f"  - Số câu chuyên đề khác (cuối kỳ): {len(non_midterm)}")

    # Bước 1: Loại bỏ các câu lỗi format chỉ có 2 options Đúng/Sai từ PDF thô (119 câu)
    quality_midterm = [
        q for q in midterm 
        if q.get('options') != ['A. Đúng', 'B. Sai'] 
        and q.get('options') != ['Đúng', 'Sai']
    ]
    print(f"\n[Bước 1] Loại bỏ {len(midterm) - len(quality_midterm)} câu lỗi Đúng/Sai. Còn lại {len(quality_midterm)} câu 4 đáp án đầy đủ.")

    # Bước 2: Nhận diện và gom cụm các câu hỏi trùng lặp theo ngữ nghĩa / nội dung
    n = len(quality_midterm)
    adj = {i: set() for i in range(n)}

    for i in range(n):
        for j in range(i + 1, n):
            t1 = clean_txt(quality_midterm[i]['text'])
            t2 = clean_txt(quality_midterm[j]['text'])
            r = SequenceMatcher(None, t1, t2).ratio()
            
            kw1 = extract_keywords(quality_midterm[i]['text'])
            kw2 = extract_keywords(quality_midterm[j]['text'])
            jaccard = len(kw1 & kw2) / max(len(kw1 | kw2), 1)
            
            ans1 = clean_txt(re.sub(r'^[A-D][\.\:\)]\s*', '', quality_midterm[i]['correct_answer']))
            ans2 = clean_txt(re.sub(r'^[A-D][\.\:\)]\s*', '', quality_midterm[j]['correct_answer']))
            ans_sim = SequenceMatcher(None, ans1, ans2).ratio()
            
            is_dup = False
            if r >= 0.70:
                is_dup = True
            elif r >= 0.55 and (ans_sim >= 0.60 or jaccard >= 0.55):
                is_dup = True
            elif jaccard >= 0.60 and ans_sim >= 0.55:
                is_dup = True
            elif ans1 == ans2 and len(ans1) > 8 and jaccard >= 0.35:
                is_dup = True
            elif 'brooks' in t1 and 'brooks' in t2:
                is_dup = True
            elif 'pareto' in t1 and 'pareto' in t2:
                is_dup = True
            elif 'scope creep' in t1 and 'scope creep' in t2:
                is_dup = True
            elif 'tuckman' in t1 and 'tuckman' in t2 and ('storming' in ans1 or 'sóng gió' in ans1) and ('storming' in ans2 or 'sóng gió' in ans2):
                is_dup = True
            elif ('100%' in t1 or '100 phần trăm' in t1) and ('100%' in t2 or '100 phần trăm' in t2) and 'wbs' in t1 and 'wbs' in t2:
                is_dup = True
            elif ('resource leveling' in t1 or 'san bằng nguồn lực' in t1) and ('resource leveling' in t2 or 'san bằng nguồn lực' in t2) and ('kéo dài' in ans1 and 'kéo dài' in ans2):
                is_dup = True
            elif ('project charter' in t1 or 'điều lệ dự án' in t1 or 'tuyên ngôn dự án' in t1) and ('project charter' in t2 or 'điều lệ dự án' in t2 or 'tuyên ngôn dự án' in t2):
                is_dup = True
            elif 'lessons learned' in t1 and 'lessons learned' in t2 and ('suốt' in ans1 and 'suốt' in ans2):
                is_dup = True
            elif ('mvp' in t1 or 'sản phẩm khả thi tối thiểu' in t1 or 'minimum viable product' in t1) and ('mvp' in t2 or 'sản phẩm khả thi tối thiểu' in t2 or 'minimum viable product' in t2):
                is_dup = True
            elif 'pert' in t1 and 'pert' in t2 and '(o + 4m + p)' in ans1 and '(o + 4m + p)' in ans2:
                is_dup = True
            elif 'scrum' in t1 and 'scrum' in t2 and 'product backlog' in t1 and 'product backlog' in t2 and 'product owner' in ans1 and 'product owner' in ans2:
                is_dup = True
            elif 'wbs' in t1 and 'wbs' in t2 and ('thấp nhất' in t1 or 'nhỏ nhất' in t1) and ('thấp nhất' in t2 or 'nhỏ nhất' in t2) and 'gói công việc' in ans1 and 'gói công việc' in ans2:
                is_dup = True
            elif 'critical path' in t1 and 'critical path' in t2 and ('dài nhất' in ans1 or 'sớm nhất' in ans1 or 'float bằng' in ans1) and ('dài nhất' in ans2 or 'sớm nhất' in ans2 or 'float bằng' in ans2):
                is_dup = True
            elif 'kênh' in t1 and 'kênh' in t2 and ('thành viên' in t1 or 'người' in t1) and ('thành viên' in t2 or 'người' in t2):
                is_dup = True
            elif 'cpi' in t1 and 'cpi' in t2 and ('0.8' in t1 or '0.75' in t1 or '0.85' in t1) and ('0.8' in t2 or '0.75' in t2 or '0.85' in t2):
                is_dup = True
            elif ('hợp đồng' in t1 and 'hợp đồng' in t2) and ('nhà thầu' in t1 or 'người bán' in t1 or 'seller' in t1) and ('nhà thầu' in t2 or 'người bán' in t2 or 'seller' in t2) and ('ffp' in ans1 or 'fixed price' in ans1 or 'trọn gói' in ans1) and ('ffp' in ans2 or 'fixed price' in ans2 or 'trọn gói' in ans2):
                is_dup = True

            if is_dup:
                adj[i].add(j)
                adj[j].add(i)

    visited = set()
    components = []
    for i in range(n):
        if i not in visited:
            comp = []
            q = [i]
            visited.add(i)
            while q:
                curr = q.pop()
                comp.append(curr)
                for neighbor in adj[curr]:
                    if neighbor not in visited:
                        visited.add(neighbor)
                        q.append(neighbor)
            components.append(comp)

    # Bước 3: Trong mỗi cụm trùng lặp, chỉ giữ lại DUY NHẤT 1 câu có chất lượng câu hỏi + đáp án + giải thích tốt nhất
    kept_midterm = []
    removed_midterm_duplicates = 0

    for comp in components:
        comp.sort(key=lambda idx: score_question_quality(quality_midterm[idx]), reverse=True)
        best_q = quality_midterm[comp[0]]
        kept_midterm.append(best_q)
        removed_midterm_duplicates += len(comp) - 1

    print(f"\n[Bước 2 & 3] Đã gom nhóm và loại bỏ thêm {removed_midterm_duplicates} câu trùng lặp ngữ nghĩa.")
    print(f"✅ Số câu hỏi ôn thi giữa kỳ ĐỘC BẢN, CHUẨN XÁC, KHÔNG TRÙNG LẶP còn lại: {len(kept_midterm)} câu!")

    # Tổng hợp danh sách câu hỏi mới
    final_questions = kept_midterm + non_midterm

    updated_master = {
        "title": "Ngân hàng câu hỏi trắc nghiệm Quản lý dự án Công nghệ thông tin (Đã khử sạch trùng lặp ngữ nghĩa)",
        "updated_at": "2026-10-23",
        "total_questions": len(final_questions),
        "midterm_questions_count": len(kept_midterm),
        "final_questions_count": len(non_midterm),
        "questions": final_questions
    }

    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(updated_master, f, ensure_ascii=False, indent=2)

    print(f"\n🎉 Đã cập nhật thành công file: {json_path}")
    print(f"  - Tổng số câu trong ngân hàng: {len(final_questions)}")
    print(f"  - Số câu ôn giữa kỳ: {len(kept_midterm)}")
    print(f"  - Số câu còn lại: {len(non_midterm)}")

if __name__ == '__main__':
    main()
