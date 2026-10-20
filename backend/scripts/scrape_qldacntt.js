const https = require('https');
const fs = require('fs');
const path = require('path');

/**
 * Script cào toàn bộ 15 bộ đề trắc nghiệm "Quản lý dự án công nghệ thông tin"
 * Nguồn: https://voviethoang.com/trac-nghiem-kinh-doanh-va-quan-ly/trac-nghiem-quan-tri-du-an/trac-nghiem-quan-ly-du-an-cong-nghe-thong-tin
 */

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function scrapeQLDACNTT() {
  console.log("====================================================================");
  console.log("🚀 BẮT ĐẦU CÀO BỘ ĐỀ QUẢN LÝ DỰ ÁN CNTT TỪ VOVIETHOANG.COM");
  console.log("====================================================================\n");

  const totalSets = 15;
  const allQuizzes = [];
  let totalQuestionsCount = 0;

  for (let i = 1; i <= totalSets; i++) {
    const url = `https://voviethoang.com/bo-${i}-trac-nghiem-quan-ly-du-an-cong-nghe-thong-tin`;
    process.stdout.write(`⏳ Đang tải Bộ ${i}/${totalSets}... `);

    try {
      const html = await fetchHtml(url);

      // Bóc tách biến JavaScript full_data chứa toàn bộ câu hỏi và đáp án
      const match = html.match(/full_data:\s*({[\s\S]*?}),\s*timer_minutes/);
      if (!match) {
        console.log(`⚠️ Không tìm thấy biến full_data trong mã HTML!`);
        continue;
      }

      const rawData = JSON.parse(match[1]);
      const setKey = Object.keys(rawData)[0];
      const setData = rawData[setKey];
      const questions = setData.questions || [];
      const logicMap = setData.logic_map || {};

      const formattedQuestions = questions.map((q, idx) => {
        const correctOptId = logicMap[q.id];
        const correctOpt = q.options.find(opt => opt.id === correctOptId);

        return {
          question_number: idx + 1,
          question_text: q.text,
          options: q.options.map(opt => ({
            id: opt.id,
            content: opt.content
          })),
          correct_answer_id: correctOptId,
          correct_answer_content: correctOpt ? correctOpt.content : '',
          explanation: q.explanation || ''
        };
      });

      allQuizzes.push({
        set_number: i,
        title: `Bộ ${i} - Trắc nghiệm Quản lý dự án công nghệ thông tin`,
        url: url,
        question_count: formattedQuestions.length,
        questions: formattedQuestions
      });

      totalQuestionsCount += formattedQuestions.length;
      console.log(`✅ Thành công (${formattedQuestions.length} câu)`);
    } catch (err) {
      console.log(`❌ Lỗi: ${err.message}`);
    }
  }

  // Lưu file JSON
  const outputDir = path.join(__dirname, '../data');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'quan_ly_du_an_cntt.json');
  fs.writeFileSync(outputPath, JSON.stringify(allQuizzes, null, 2), 'utf8');

  console.log("\n====================================================================");
  console.log(`🎉 HOÀN THÀNH: Đã cào ${allQuizzes.length}/${totalSets} bộ đề!`);
  console.log(`📊 Tổng số câu hỏi thu thập được: ${totalQuestionsCount} câu`);
  console.log(`📁 Dữ liệu được lưu tại: ${outputPath}`);
  console.log("====================================================================");
}

scrapeQLDACNTT();
