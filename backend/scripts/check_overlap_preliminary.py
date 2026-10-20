import json, re, unicodedata

def clean_for_match(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text).lower()
    # Remove question prefix like "câu 1:", "1.", etc.
    text = re.sub(r'^(?:câu|cau)?\s*\d+[\s:.-]*', '', text)
    # Remove punctuation & extra spaces
    text = re.sub(r'[^\w\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

# Load 375 web questions
with open('backend/data/quan_ly_du_an_cntt.json', 'r', encoding='utf-8') as f:
    web_sets = json.load(f)

web_questions = []
for s in web_sets:
    for q in s['questions']:
        web_questions.append({
            'source': s['title'],
            'text': q['question_text'],
            'clean': clean_for_match(q['question_text']),
            'options': q['options'],
            'correct_answer': q.get('correct_answer_content') or q.get('correct_answer_id'),
            'explanation': q.get('explanation')
        })

print(f"Total web questions: {len(web_questions)}")

# Load PDF 1
with open('backend/data/extracted_pdf1.json', 'r', encoding='utf-8') as f:
    pdf1_qs = json.load(f)

# Load PDF 2
with open('backend/data/extracted_pdf2.json', 'r', encoding='utf-8') as f:
    pdf2_qs = json.load(f)

def find_match(clean_q, target_list, threshold=0.75):
    q_words = set(clean_q.split())
    if not q_words:
        return None, 0.0
    best_match = None
    best_score = 0.0
    for target in target_list:
        t_words = set(target['clean'].split())
        if not t_words:
            continue
        # Jaccard similarity of word tokens
        intersection = len(q_words & t_words)
        union = len(q_words | t_words)
        score = intersection / union if union > 0 else 0
        if score > best_score:
            best_score = score
            best_match = target
    if best_score >= threshold:
        return best_match, best_score
    return None, best_score

# Check PDF 1 against Web
pdf1_matched_web = 0
pdf1_unique = []
for q in pdf1_qs:
    c_q = clean_for_match(q['text'])
    m, score = find_match(c_q, web_questions)
    if m:
        pdf1_matched_web += 1
    else:
        pdf1_unique.append(q)

print(f"PDF 1 vs Web: {pdf1_matched_web} matches with web, {len(pdf1_unique)} unique questions in PDF 1")

# Check PDF 2 against Web
pdf2_matched_web = 0
pdf2_unique = []
for q in pdf2_qs:
    c_q = clean_for_match(q['text'])
    m, score = find_match(c_q, web_questions)
    if m:
        pdf2_matched_web += 1
    else:
        pdf2_unique.append(q)

print(f"PDF 2 vs Web: {pdf2_matched_web} matches with web, {len(pdf2_unique)} unique questions in PDF 2")

# Check PDF 2 unique vs PDF 1 unique
pdf2_unique_clean = [{'clean': clean_for_match(q['text']), 'data': q} for q in pdf2_unique]
pdf1_and_pdf2_overlap = 0
all_pdf_unique = list(pdf1_unique)

for q in pdf2_unique:
    c_q = clean_for_match(q['text'])
    m, score = find_match(c_q, [{'clean': clean_for_match(x['text'])} for x in pdf1_unique])
    if m:
        pdf1_and_pdf2_overlap += 1
    else:
        all_pdf_unique.append(q)

print(f"Overlap between PDF 1 unique and PDF 2 unique: {pdf1_and_pdf2_overlap}")
print(f"Total NEW UNIQUE questions from both PDFs combined: {len(all_pdf_unique)}")

