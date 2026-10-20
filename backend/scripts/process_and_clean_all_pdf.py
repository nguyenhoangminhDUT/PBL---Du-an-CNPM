import json, re, unicodedata

def clean_text(t):
    if not t:
        return ""
    t = unicodedata.normalize('NFC', t)
    t = re.sub(r'\s+', ' ', t)
    return t.strip()

with open('backend/data/extracted_pdf1.json', 'r', encoding='utf-8') as f:
    pdf1_raw = json.load(f)

with open('backend/data/extracted_pdf2.json', 'r', encoding='utf-8') as f:
    pdf2_raw = json.load(f)

print(f"Loaded PDF1: {len(pdf1_raw)} questions, PDF2: {len(pdf2_raw)} questions")

# Let us analyze each question in PDF 1
pdf1_processed = []
for q in pdf1_raw:
    q_text = clean_text(q['text'])
    if not q_text or len(q_text) < 5:
        continue
    
    # Check options
    options = []
    correct_opt_id = None
    correct_opt_content = None
    
    # Detect answers from O prefix or bold
    for opt in q['options']:
        opt_id = opt['id'].replace('O', '').strip().upper()
        content = clean_text(opt['content'])
        is_correct = opt['id'].startswith('O') or (opt['is_bold'] and not q.get('is_q_bold', False))
        
        options.append({
            'id': opt_id,
            'content': content,
            'is_marked_correct': is_correct
        })
        if is_correct and not correct_opt_id:
            correct_opt_id = opt_id
            correct_opt_content = content
            
    pdf1_processed.append({
        'source': q['source'],
        'num': q['num'],
        'question_text': q_text,
        'options': options,
        'correct_answer_id': correct_opt_id,
        'correct_answer_content': correct_opt_content,
        'page': q['page']
    })

# Analyze PDF 2
pdf2_processed = []
for q in pdf2_raw:
    q_text = clean_text(q['text'])
    if not q_text or len(q_text) < 5:
        continue
        
    options = []
    correct_opt_id = None
    correct_opt_content = None
    
    for opt in q['options']:
        opt_id = opt['id'].strip().upper()
        content = clean_text(opt['content'])
        is_correct = opt.get('is_red', False)
        options.append({
            'id': opt_id,
            'content': content,
            'is_marked_correct': is_correct
        })
        if is_correct and not correct_opt_id:
            correct_opt_id = opt_id
            correct_opt_content = content
            
    # If fill in the blank answer exists
    fill_ans = q.get('has_fill_answer')
    if fill_ans and not correct_opt_content:
        correct_opt_content = fill_ans
        
    pdf2_processed.append({
        'source': q['source'],
        'chapter': q.get('chapter', 'Tổng quan'),
        'num': q['num'],
        'question_text': q_text,
        'options': options,
        'correct_answer_id': correct_opt_id,
        'correct_answer_content': correct_opt_content,
        'fill_answer': fill_ans,
        'page': q['page']
    })

p1_with_ans = sum(1 for q in pdf1_processed if q['correct_answer_id'])
p2_with_ans = sum(1 for q in pdf2_processed if q['correct_answer_id'] or q['fill_answer'])

print(f"PDF 1 Processed: {len(pdf1_processed)} valid questions ({p1_with_ans} with marked answers)")
print(f"PDF 2 Processed: {len(pdf2_processed)} valid questions ({p2_with_ans} with marked answers)")

with open('backend/data/pdf1_processed.json', 'w', encoding='utf-8') as f:
    json.dump(pdf1_processed, f, ensure_ascii=False, indent=2)

with open('backend/data/pdf2_processed.json', 'w', encoding='utf-8') as f:
    json.dump(pdf2_processed, f, ensure_ascii=False, indent=2)
