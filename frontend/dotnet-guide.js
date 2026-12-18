import { readFileSync } from 'node:fs'
import { marked } from 'marked'

// Only the checked-in study guides are published. No runtime Markdown input.
const guide = 'CAM_NANG_ON_THI_DOTNET_TIENG_ANH_VA_MEO_DAT_DIEM_CAO.md'
const review = 'DOTNET_QUESTION_REVIEW.md'
const lecture = 'BAI_GIANG_CHI_TIET_MVC_CODE_FIRST.md'
const read = name => readFileSync(new URL('../docs/' + name, import.meta.url), 'utf8')

function render(markdown, title, file) {
  const body = marked.parse(markdown.replace(/^> \[!\w+\]$/gm, ''))
    .replaceAll(`href="${review}"`, 'href="nguon-dotnet.html"')
    .replaceAll('<table>', '<div class="scroll"><table>')
    .replaceAll('</table>', '</table></div>')
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · DUTQuiz</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f8fafc;color:#1e293b;font:1rem/1.7 system-ui,sans-serif}
nav,main{max-width:65rem;margin:auto;padding:1.3rem clamp(1rem,4vw,3rem)}
nav{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;font-size:.9rem}
nav a:first-child{font-weight:800;margin-right:auto}
main{background:white;border:1px solid #e2e8f0;border-radius:1rem;overflow-wrap:anywhere}
h1,h2,h3{line-height:1.3;color:#112d55;text-wrap:balance}
h1{font-size:clamp(1.8rem,4vw,2.6rem)} h2{margin-top:2em}
a{color:#1254b2;text-underline-offset:.19em}
pre,code{background:#edf3fa;border-radius:.25rem;font-size:.95em}
code{padding:.1rem .2rem}
pre{background:#132742;color:#f0f9ff;padding:1rem;overflow:auto}
pre code{background:transparent;padding:0}
.scroll{overflow-x:auto}
table{width:100%;min-width:38rem;border-collapse:collapse;font-size:.94rem;overflow-wrap:normal}
td,th{text-align:left;vertical-align:top;padding:.7rem;border:1px solid #dbe4f0}
th{background:#e8f0fd}tr:nth-child(even){background:#f8fafc}
hr{border:0;border-top:1px solid #cbd5e1;margin:2rem 0}
@media print{nav{display:none}main{padding:0;border:0}table{min-width:0;font-size:9pt}tr,pre{break-inside:avoid}pre{white-space:pre-wrap}}
</style></head>
<body><nav><a href="/quizzes?category=L%E1%BA%ADp+tr%C3%ACnh+.NET">DUTQuiz · Kho đề .NET</a>
<a href="/on-thi-dotnet.html">Cẩm nang</a><a href="/${file}" download>Tải bản Markdown</a></nav>
<main>${body}</main></body></html>`
}

function pages() {
  const files = { [guide]: read(guide), [review]: read(review), [lecture]: read(lecture) }
  files['on-thi-dotnet.html'] = render(files[guide], 'Ôn thi .NET và C#', guide)
  files['nguon-dotnet.html'] = render(files[review], 'Nguồn câu hỏi .NET', review)
  return files
}

export default function dotnetGuide() {
  return {
    name: 'dotnet-study-guide',
    generateBundle() {
      for (const [fileName, source] of Object.entries(pages())) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = req.url.split('?')[0].slice(1)
        if (![guide, review, lecture, 'on-thi-dotnet.html', 'nguon-dotnet.html'].includes(name)) return next()
        const mime = name.endsWith('.html') ? 'text/html' : 'text/markdown'
        res.setHeader('Content-Type', mime + '; charset=utf-8')
        res.end(pages()[name])
      })
    }
  }
}
