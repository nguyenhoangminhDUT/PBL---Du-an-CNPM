import React from 'react'

/**
 * Parse inline **bold** and `code` tokens safely into React elements (zero XSS risk).
 */
function renderInlineTokens(text, keyPrefix = 'in') {
  if (!text) return null
  // Match either `inline code` or **bold text**
  const tokenRegex = /(`[^`\n]+`|\*\*[^*\n]+\*\*)/g
  const parts = String(text).split(tokenRegex)

  return parts.map((part, idx) => {
    if (!part) return null
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      const codeContent = part.slice(1, -1)
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="rounded-md border border-slate-200/80 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-brand-700 dark:border-white/10 dark:bg-white/10 dark:text-brand-300"
        >
          {codeContent}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      const boldContent = part.slice(2, -2)
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-bold text-slate-900 dark:text-white">
          {renderInlineTokens(boldContent, `${keyPrefix}-bn-${idx}`)}
        </strong>
      )
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>
  })
}

/**
 * Render formatted study text supporting:
 * - Fenced code / specification blocks (```c ... ```)
 * - Inline `code` and **bold**
 * - Structured pedagogical callout lines in explanations (💡, ✅, ⚠️, 👉, •)
 */
export default function RichStudyText({ text, variant = 'default', className = '' }) {
  if (text === null || text === undefined || text === '') return null
  const raw = String(text)

  // Split out fenced ```lang\n...\n``` blocks first
  const segments = []
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g
  let lastIdx = 0
  let match
  while ((match = fenceRegex.exec(raw)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: 'prose', content: raw.slice(lastIdx, match.index) })
    }
    segments.push({
      type: 'code',
      lang: (match[1] || '').trim(),
      content: (match[2] || '').replace(/\n$/, '')
    })
    lastIdx = match.index + match[0].length
  }
  if (lastIdx < raw.length) {
    segments.push({ type: 'prose', content: raw.slice(lastIdx) })
  }

  if (variant === 'inline') {
    return <span className={className}>{renderInlineTokens(raw, 'inl')}</span>
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {segments.map((seg, sIdx) => {
        if (seg.type === 'code') {
          return (
            <div
              key={`seg-code-${sIdx}`}
              className="my-2.5 overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900 text-slate-100 shadow-sm dark:border-white/15 dark:bg-slate-950"
            >
              {seg.lang && seg.lang !== 'text' && (
                <div className="border-b border-slate-800 bg-slate-800/80 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {seg.lang}
                </div>
              )}
              <pre className="overflow-x-auto p-3.5 font-mono text-xs sm:text-sm leading-relaxed select-text">
                <code>{seg.content}</code>
              </pre>
            </div>
          )
        }

        const lines = seg.content.split('\n').filter((l, idx, arr) => {
          // Trim leading/trailing blank lines around code blocks while keeping intentional inner breaks
          if ((idx === 0 || idx === arr.length - 1) && l.trim() === '') return false
          return true
        })

        if (variant === 'explanation') {
          return (
            <div key={`seg-exp-${sIdx}`} className="space-y-1.5">
              {lines.map((line, lIdx) => {
                const trimmed = line.trim()
                if (!trimmed) return <div key={`br-${lIdx}`} className="h-1" />

                if (trimmed.startsWith('💡')) {
                  return (
                    <div
                      key={`ln-${lIdx}`}
                      className="rounded-lg border border-sky-200/80 bg-sky-50/80 px-3 py-2 text-xs sm:text-sm font-semibold text-sky-950 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200"
                    >
                      {renderInlineTokens(trimmed, `exp-${sIdx}-${lIdx}`)}
                    </div>
                  )
                }

                if (trimmed.startsWith('✅')) {
                  return (
                    <div
                      key={`ln-${lIdx}`}
                      className="rounded-lg border border-emerald-200/90 bg-emerald-50/85 px-3 py-2 text-xs sm:text-sm text-emerald-950 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-200"
                    >
                      {renderInlineTokens(trimmed, `exp-${sIdx}-${lIdx}`)}
                    </div>
                  )
                }

                if (trimmed.startsWith('⚠️')) {
                  return (
                    <div
                      key={`ln-${lIdx}`}
                      className="rounded-lg border border-amber-200/90 bg-amber-50/85 px-3 py-2 text-xs sm:text-sm text-amber-950 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200"
                    >
                      {renderInlineTokens(trimmed, `exp-${sIdx}-${lIdx}`)}
                    </div>
                  )
                }

                const isIndentedBullet = /^([•\-👉]|\d+\.)\s/.test(trimmed)
                return (
                  <p
                    key={`ln-${lIdx}`}
                    className={`text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200 ${
                      isIndentedBullet ? 'pl-2.5' : ''
                    }`}
                  >
                    {renderInlineTokens(trimmed, `exp-${sIdx}-${lIdx}`)}
                  </p>
                )
              })}
            </div>
          )
        }

        return (
          <div key={`seg-prose-${sIdx}`} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              if (!line.trim()) return <div key={`pbr-${lIdx}`} className="h-1" />
              return (
                <p key={`pln-${lIdx}`} className="leading-relaxed">
                  {renderInlineTokens(line, `pr-${sIdx}-${lIdx}`)}
                </p>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}
