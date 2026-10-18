const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const GROQ_API_KEY = process.env.GROQ_API_KEY;
if (!GROQ_API_KEY) {
  console.error("❌ Lỗi: Chưa cấu hình GROQ_API_KEY trong file backend/.env!");
  process.exit(1);
}

const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

const clustersPath = path.join(__dirname, '../data/cleaned_clusters.json');
const outputPath = path.join(__dirname, '../data/standardized_questions.json');

const clusters = JSON.parse(fs.readFileSync(clustersPath, 'utf8'));

// Filter out noise
const validCandidates = clusters.filter(c => {
  if (c.question.length < 15) return false;
  if (c.options.length < 2) return false;
  if (/^quiz navigation/i.test(c.question)) return false;
  return true;
});

const SYSTEM_PROMPT = `Bạn là chuyên gia Công nghệ phần mềm chấm thi giữa kỳ (SE1, SE2, SE3) ĐH Bách Khoa Đà Nẵng.
SE1: Tổng quan, khủng hoảng 1960, tiêu chí chất lượng (Đúng đắn, Tin cậy, Dễ bảo trì, Tái sử dụng, Hiệu quả, Thân thiện), 7 nguyên tắc (Mô-đun hóa: low coupling & high cohesion, Phòng ngừa thay đổi, Chia nhỏ, Trừu tượng), 3 đặc trưng (Thủ tục, Phương pháp, Công cụ CASE).
SE2: Mô hình phát triển: Thác nước (tuần tự, khó đổi), Nguyên mẫu Prototype (yêu cầu chưa rõ), Chữ V (kiểm thử song hành), Lặp tăng dần Incremental, Xoắn ốc Spiral (rủi ro), RUP (4 pha Inception, Elaboration, Construction, Transition), Cleanroom hình thức (toán học y tế/hàng không).
SE3: Yêu cầu chức năng (WHAT), phi chức năng (ràng buộc hiệu năng, bảo mật, bộ nhớ), yêu cầu miền, SRS IEEE, Thẩm định yêu cầu (phân tích viên & khách hàng, bản mẫu, kiểm thử, CASE).

Trả về JSON duy nhất:
{
  "questions": [
    {
      "question_text": "Câu hỏi chuẩn tiếng Việt không lỗi OCR",
      "options": ["A", "B", "C", "D"],
      "correct_answer_index": 0,
      "topic_code": "SE1", // hoặc SE2, SE3
      "topic_name": "SE1: Tổng quan Công nghệ phần mềm",
      "difficulty": "medium", // easy, medium, hard
      "explanation": "Giải thích chi tiết theo giáo trình môn học"
    }
  ]
}`;

async function callGroq(batch, modelIndex = 0) {
  const model = MODELS[modelIndex % MODELS.length];
  const prompt = `Chuẩn hóa ${batch.length} câu sau thành JSON:\n` + 
    JSON.stringify(batch.map((b, idx) => ({
      index: idx + 1,
      rawQuestion: b.question,
      rawOptions: b.options
    })));

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: model,
      temperature: 0.1,
      max_tokens: 1000,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    const waitMatch = errText.match(/try again in ([\d\.]+)s/i);
    const waitTime = waitMatch ? Math.ceil(parseFloat(waitMatch[1])) + 2 : 12;
    const error = new Error(`Groq HTTP error ${res.status}: ${errText}`);
    error.status = res.status;
    error.waitTime = waitTime;
    throw error;
  }

  const json = await res.json();
  const rawContent = json.choices[0].message.content;
  let parsed = JSON.parse(rawContent);

  if (Array.isArray(parsed)) return parsed;
  if (parsed.questions && Array.isArray(parsed.questions)) return parsed.questions;
  if (parsed.data && Array.isArray(parsed.data)) return parsed.data;
  return Object.values(parsed).find(v => Array.isArray(v)) || [];
}

async function run() {
  const BATCH_SIZE = 2; // small batch to avoid TPM limit
  let allStandardized = [];

  if (fs.existsSync(outputPath)) {
    try {
      allStandardized = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
      console.log(`Loaded ${allStandardized.length} existing standardized questions.`);
    } catch (e) {}
  }

  const TARGET_TOTAL = Math.min(80, validCandidates.length);
  let currentIndex = allStandardized.length;

  console.log(`Targeting ${TARGET_TOTAL} questions. Starting from index ${currentIndex}...`);

  let modelIdx = 0;
  while (currentIndex < TARGET_TOTAL) {
    const batch = validCandidates.slice(currentIndex, Math.min(currentIndex + BATCH_SIZE, TARGET_TOTAL));
    if (batch.length === 0) break;

    console.log(`[Item ${currentIndex + 1}-${currentIndex + batch.length}/${TARGET_TOTAL}] Processing with ${MODELS[modelIdx % MODELS.length]}...`);

    let success = false;
    let retries = 0;
    while (!success && retries < 5) {
      try {
        const results = await callGroq(batch, modelIdx);
        console.log(`  -> OK: +${results.length} questions.`);
        allStandardized.push(...results);
        currentIndex += batch.length;
        success = true;
        fs.writeFileSync(outputPath, JSON.stringify(allStandardized, null, 2), 'utf8');
      } catch (err) {
        retries++;
        console.log(`  -> Failed (retry ${retries}): ${err.message.slice(0, 80)}...`);
        const wait = err.waitTime || 8;
        console.log(`  -> Waiting ${wait}s before retry / model switch...`);
        await new Promise(r => setTimeout(r, wait * 1000));
        modelIdx++; // switch model
      }
    }

    if (!success) {
      console.log(`  -> Skipping problematic batch at index ${currentIndex}`);
      currentIndex += batch.length;
    }

    // Gentle delay between requests
    await new Promise(r => setTimeout(r, 2500));
    modelIdx++;
  }

  console.log(`\nALL DONE! Final standardized questions: ${allStandardized.length}`);
}

run().catch(console.error);
