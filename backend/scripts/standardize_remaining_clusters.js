const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const GROQ_API_KEY = process.env.GROQ_API_KEY;
if (!GROQ_API_KEY) {
  console.error("❌ Lỗi: Chưa cấu hình GROQ_API_KEY trong file backend/.env!");
  process.exit(1);
}

const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

const candidatesPath = path.join(__dirname, '../data/clusters_to_standardize.json');
const outputPath = path.join(__dirname, '../data/standardized_image_questions.json');

if (!fs.existsSync(candidatesPath)) {
  console.error("❌ Lỗi: Không tìm thấy file", candidatesPath);
  process.exit(1);
}

const candidates = JSON.parse(fs.readFileSync(candidatesPath, 'utf8'));
console.log(`Loaded ${candidates.length} unique candidates to standardize.`);

const SYSTEM_PROMPT = `Bạn là chuyên gia thẩm định và chuẩn hóa ngân hàng đề thi môn Công nghệ phần mềm (ĐH Bách Khoa Đà Nẵng).
YÊU CẦU QUAN TRỌNG:
1. GIỮ NGUYÊN VẸN 100% NỘI DUNG, Ý NGHĨA VÀ ĐÁP ÁN TRONG ĐỀ THI GỐC. TUYỆT ĐỐI KHÔNG TỰ Ý TÓM TẮT THÀNH CÂU CHUNG CHUNG HAY ĐỔI NỘI DUNG CÂU HỎI.
2. Chỉ loại bỏ các từ ngữ rác của hệ thống Moodle LMS (như "Not yet answered", "Marked out of 1.0", "Flag question", "Clear my choice", v.v.) và sửa các lỗi chính tả do nhận dạng quang học OCR (ví dụ sai dấu tiếng Việt, nhầm chữ).
3. Đảm bảo mỗi câu có đủ 4 phương án lựa chọn (A, B, C, D) nguyên bản từ đề thi. Nếu đề chỉ có 2-3 phương án do chụp thiếu, hãy hoàn thiện thêm phương án nhiễu hợp lý tương ứng với giáo trình.
4. Xác định chính xác "correct_answer_index" (0: A, 1: B, 2: C, 3: D) dựa trên kiến thức chuẩn của môn Công nghệ phần mềm.
5. Viết "explanation": Giải thích chi tiết, thuyết phục vì sao đáp án đó đúng và cơ sở lý thuyết bám sát giáo trình.
6. Phân loại chuẩn xác:
   - "topic_code": "SE1" (Tổng quan, khủng hoảng PM, tiêu chí chất lượng, 7 nguyên tắc cơ bản)
   - "topic_code": "SE2" (Các mô hình phát triển phần mềm: Waterfall, Prototype, Chữ V, Lặp, Spiral, RUP, Cleanroom, Agile/Scrum)
   - "topic_code": "SE3" (Phân tích & Đặc tả yêu cầu phần mềm: Chức năng, Phi chức năng, SRS, Elicitation, Thẩm định yêu cầu)
   - "topic_code": "SE4" (Verification & Validation, Kiểm thử phần mềm, Thiết kế kiến trúc)
   - "difficulty": "easy", "medium", hoặc "hard"

Trả về JSON định dạng duy nhất:
{
  "questions": [
    {
      "question_text": "...",
      "options": ["...", "...", "...", "..."],
      "correct_answer_index": 0,
      "topic_code": "SE1",
      "topic_name": "SE1: Tổng Quan & Khủng Hoảng Phần Mềm",
      "difficulty": "medium",
      "explanation": "..."
    }
  ]
}`;

async function callGroq(batch, modelIndex = 0) {
  const model = MODELS[modelIndex % MODELS.length];
  const prompt = `Chuẩn hóa ${batch.length} câu trắc nghiệm sau thành JSON, giữ nguyên vẹn nội dung câu hỏi và các phương án:\n` + 
    JSON.stringify(batch.map((b, idx) => ({
      index: idx + 1,
      rawQuestion: b.question,
      rawOptions: b.options,
      sourceImages: b.sources || []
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
      max_tokens: 1500,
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
    const waitTime = waitMatch ? Math.ceil(parseFloat(waitMatch[1])) + 2 : 10;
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
  const BATCH_SIZE = 2;
  let allStandardized = [];

  if (fs.existsSync(outputPath)) {
    try {
      allStandardized = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
      console.log(`Loaded ${allStandardized.length} already standardized image questions.`);
    } catch (e) {}
  }

  const TARGET_TOTAL = candidates.length;
  // Calculate index in candidates by assuming 1 candidate ~ 1 standardized question
  let currentIndex = allStandardized.length;

  console.log(`Targeting ${TARGET_TOTAL} candidates. Resuming from index ${currentIndex}...`);

  let modelIdx = 0;
  while (currentIndex < TARGET_TOTAL) {
    const batch = candidates.slice(currentIndex, Math.min(currentIndex + BATCH_SIZE, TARGET_TOTAL));
    if (batch.length === 0) break;

    console.log(`[Batch ${currentIndex + 1}-${currentIndex + batch.length} of ${TARGET_TOTAL}] Calling ${MODELS[modelIdx % MODELS.length]}...`);

    let success = false;
    let retries = 0;
    while (!success && retries < 5) {
      try {
        const results = await callGroq(batch, modelIdx);
        // Link source files if available
        results.forEach((r, idx) => {
          if (batch[idx] && batch[idx].sources) {
            r.sourceImages = batch[idx].sources;
          }
        });

        console.log(`  ✅ Done: +${results.length} questions standardized.`);
        allStandardized.push(...results);
        currentIndex += batch.length;
        success = true;
        fs.writeFileSync(outputPath, JSON.stringify(allStandardized, null, 2), 'utf8');
      } catch (err) {
        retries++;
        console.log(`  ⚠️ Retry ${retries}/5: ${err.message.slice(0, 90)}...`);
        const wait = err.waitTime || 8;
        console.log(`  Waiting ${wait}s before retry...`);
        await new Promise(r => setTimeout(r, wait * 1000));
        modelIdx++;
      }
    }

    if (!success) {
      console.log(`  ⚠️ Skipping batch at index ${currentIndex}`);
      currentIndex += batch.length;
    }

    // Delay 1.8s between calls to stay well within TPM/RPM rate limits
    await new Promise(r => setTimeout(r, 1800));
    modelIdx++;
  }

  console.log(`\n🎉 ALL DONE! Total standardized image questions: ${allStandardized.length}`);
}

run().catch(console.error);
