'use client'

// ════════════════════════════════════════════════════════════════════════════
// BookMarkdown — el renderer compartido de la prosa de la plataforma.
// ════════════════════════════════════════════════════════════════════════════
// Markdown ligero + LaTeX para TODO el contenido pedagógico:
//   · párrafos separados por saltos de línea simples;
//   · `$...$` LaTeX inline y `$$...$$` en línea propia (display, centrado);
//   · `**negrita**` y `*cursiva*`;
//   · `(a)` al inicio de línea = chip de literal (viola-magenta, para enun-
//     ciados de exámenes y ejercicios multi-parte).
//
// Extraído de book-problems-view.tsx (su lugar de nacimiento) para que el
// resto de vistas pueda importarlo sin arrastrar el sistema de referencias
// cruzadas del libro — la variante con enlaces (linkRefs) sigue viva allí.

import { InlineMath, BlockMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import { cn } from '@/lib/utils'

export function renderInline(text: string, keyPrefix: string) {
  // Split by inline math $...$ while respecting **bold** and *italic*
  const parts: React.ReactNode[] = []
  const regex = /\$([^$]+)\$/g
  let last = 0
  let m: RegExpExecArray | null
  let idx = 0
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(...renderEmphasis(text.slice(last, m.index), `${keyPrefix}-t${idx}`))
    parts.push(<InlineMath key={`${keyPrefix}-m${idx}`} math={m[1]} />)
    last = m.index + m[0].length
    idx++
  }
  if (last < text.length) parts.push(...renderEmphasis(text.slice(last), `${keyPrefix}-t${idx}`))
  return parts
}

export function renderEmphasis(text: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let idx = 0
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const token = m[0]
    if (token.startsWith('**')) parts.push(<strong key={`${keyPrefix}-b${idx}`}>{token.slice(2, -2)}</strong>)
    else parts.push(<em key={`${keyPrefix}-i${idx}`}>{token.slice(1, -1)}</em>)
    last = m.index + m[0].length
    idx++
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

const PART_RE = /^\(([a-z])\)\s*/

export function BookMarkdown({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n')
  return (
    <div className={cn('space-y-2.5 text-[15px] leading-7', className)}>
      {lines.map((ln, i) => {
        const s = ln.trim()
        if (s === '') return null
        if (s.startsWith('$$') && s.endsWith('$$') && s.length > 4) {
          return (
            <div key={i} className="my-2 overflow-x-auto py-1 text-center">
              <BlockMath math={s.slice(2, -2)} />
            </div>
          )
        }
        const partMatch = s.match(PART_RE)
        if (partMatch) {
          return (
            <p key={i} className="flex gap-2 pl-1 sm:pl-2">
              <span className="mt-[2px] shrink-0 rounded bg-violet-100 px-1.5 font-mono text-[13px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                ({partMatch[1]})
              </span>
              <span className="min-w-0 flex-1">{renderInline(s.slice(partMatch[0].length), `l${i}`)}</span>
            </p>
          )
        }
        return <p key={i}>{renderInline(s, `l${i}`)}</p>
      })}
    </div>
  )
}
