'use client'

// ════════════════════════════════════════════════════════════════════════════
// «EXAMEN · SIMULACRO ESCRITO» — tres versiones del examen final
// ════════════════════════════════════════════════════════════════════════════
// El examen final (7-dic, 17:00) es ESCRITO: tres preguntas (3D · hidrógeno ·
// partículas idénticas), cada una dividida en literales encadenados — la
// metodología del profesor. Esta vista ofrece:
//   · pantalla de selección: Versión 1 · 2 · 3
//   · modo EXAMEN: enunciados visibles, soluciones ocultas y revelado
//     progresivo literal por literal, con autoevaluación
//   · modo ESTUDIO: pistas, solución de siete bloques, errores frecuentes
// Ambos modos comparten el mismo contenido académico. Progreso persistido.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useState } from 'react'
import { useUI } from '@/lib/store'
import {
  EXAM_META, MOCK_EXAM_VERSIONS, SOLUTION_BLOCK_META, countLiterals,
  type ExamLiteral, type ExamProblem, type MockExamVersion, type TheoryLink,
} from '@/data/mock-exam'
import {
  useMockExam, useMockExamPrefs, setMockExamPrefs, setRevealed, toggleSolved,
  setProblemRevealed, resetVersionProgress,
} from '@/lib/mock-exam-progress'
import { BookMarkdown } from '@/components/book-problems-view'
import { M } from '@/components/math'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  AlarmClock, CalendarClock, ClipboardCheck, FilePenLine, GraduationCap, BookOpen,
  ChevronDown, ChevronUp, Link2, Lightbulb, Timer, Eye, EyeOff, CheckCircle2,
  RotateCcw, ArrowLeft, Award, MapPin, AlertTriangle, ListOrdered, Sparkles,
} from 'lucide-react'

// ── Cuenta regresiva (hidratación-segura) ────────────────────────────────────
function ExamCountdown() {
  const [state, setState] = useState<{ label: string; tone: 'ok' | 'urgent' | 'past' } | null>(null)
  useEffect(() => {
    const start = new Date(EXAM_META.dateISO).getTime()
    const end = new Date(EXAM_META.endISO).getTime()
    const tick = () => {
      const now = Date.now()
      if (now >= end) {
        setState({ label: 'Examen terminado', tone: 'past' })
        return
      }
      if (now >= start) {
        setState({ label: 'Examen en curso — Assignment 6 se entrega al final', tone: 'urgent' })
        return
      }
      const ms = start - now
      const d = Math.floor(ms / 86_400_000)
      const h = Math.floor((ms % 86_400_000) / 3_600_000)
      const m = Math.floor((ms % 3_600_000) / 60_000)
      const parts: string[] = []
      if (d > 0) parts.push(`${d} ${d === 1 ? 'día' : 'días'}`)
      if (h > 0) parts.push(`${h} h`)
      parts.push(`${m} min`)
      setState({ label: `Faltan ${parts.join(' ')}`, tone: ms < 24 * 3_600_000 ? 'urgent' : 'ok' })
    }
    tick()
    const iv = window.setInterval(tick, 30_000)
    return () => window.clearInterval(iv)
  }, [])
  if (state === null) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground" suppressHydrationWarning>
        <CalendarClock className="h-4 w-4 shrink-0" aria-hidden />
        <span className="min-w-0">{EXAM_META.dateLabel}</span>
      </div>
    )
  }
  if (state.tone === 'past') {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <AlarmClock className="h-4 w-4" aria-hidden /> {state.label}
      </div>
    )
  }
  const urgent = state.tone === 'urgent'
  return (
    <div
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium tabular-nums', urgent ? 'text-rose-700 dark:text-rose-300' : 'text-amber-700 dark:text-amber-300')}
      suppressHydrationWarning
    >
      <AlarmClock className={cn('h-4 w-4 shrink-0', urgent && 'animate-pulse')} aria-hidden />
      <span className="min-w-0">{state.label}</span>
    </div>
  )
}

// ── Texto corto con math inline ($...$) para chips y píldoras ────────────────
/** Renderiza prosa mezclada con fragmentos $...$ como math de KaTeX. */
function InlineMathText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g).filter(Boolean)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('$') && p.endsWith('$') && p.length > 2 ? (
          <M key={i}>{p.slice(1, -1)}</M>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

// ── Botones de enlace teórico ────────────────────────────────────────────────
function TheoryLinkChips({ links }: { links: TheoryLink[] }) {
  const { setView } = useUI()
  if (links.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Teoría:</span>
      {links.map(l => (
        <button
          key={l.label}
          type="button"
          onClick={() => setView(l.view as any)}
          className="inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-amber-50/50 px-2 py-0.5 text-[11px] font-medium text-amber-800 transition-colors hover:border-amber-400 hover:bg-amber-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
        >
          <Link2 className="h-3 w-3" aria-hidden /> {l.label}
        </button>
      ))}
    </div>
  )
}

// ── Solución de siete bloques ────────────────────────────────────────────────
// El bloque «Resultado» se renderiza como una tarjeta de RESPUESTA FINAL
// visualmente inconfundible: borde grueso esmeralda + \boxed{} en el contenido.
function SolutionView({ literal }: { literal: ExamLiteral }) {
  return (
    <div className="space-y-3 rounded-lg border border-emerald-200/70 bg-emerald-50/30 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20 sm:p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
        <Sparkles className="h-3.5 w-3.5" aria-hidden /> Solución desarrollada
      </div>
      <ol className="space-y-3">
        {literal.solution.map((block, i) => {
          const meta = SOLUTION_BLOCK_META[block.kind]
          if (block.kind === 'result') {
            return (
              <li key={i} className="w-full">
                <div className="rounded-lg border-2 border-emerald-400/90 bg-gradient-to-br from-emerald-50/90 to-white p-3.5 shadow-sm sm:p-4 dark:border-emerald-600/80 dark:from-emerald-950/50 dark:to-transparent">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                    Respuesta final — literal ({literal.id})
                  </div>
                  <div className="mt-2 min-w-0 text-[13px] leading-relaxed text-foreground/90 sm:text-sm">
                    <BookMarkdown text={block.text} />
                  </div>
                </div>
              </li>
            )
          }
          return (
            <li key={i} className="flex gap-3">
              <span
                className={cn(
                  'mt-0.5 inline-flex h-5 shrink-0 items-center rounded-full px-2 text-[10px] font-bold uppercase tracking-wide',
                  meta.badgeClass,
                )}
              >
                {meta.label}
              </span>
              <div className="min-w-0 flex-1 text-[13px] leading-relaxed text-foreground/90 sm:text-sm">
                <BookMarkdown text={block.text} />
              </div>
            </li>
          )
        })}
      </ol>
      {literal.links.length > 0 && (
        <div className="border-t border-emerald-200/60 pt-2.5 dark:border-emerald-900/40">
          <TheoryLinkChips links={literal.links} />
        </div>
      )}
    </div>
  )
}

// ── Un literal (a, b, c, d) ─────────────────────────────────────────────────
function LiteralBlock({
  versionId, problem, literal, mode,
}: {
  versionId: string
  problem: ExamProblem
  literal: ExamLiteral
  mode: 'exam' | 'study'
}) {
  const progress = useMockExam()
  const [showHints, setShowHints] = useState(false)
  const key = `${versionId}:${problem.id}:${literal.id}`
  const entry = progress[key]
  const revealed = !!entry?.revealed
  const solved = !!entry?.solved
  const letter = literal.id

  return (
    <li className="rounded-lg border border-border/70 bg-muted/25 p-3.5 sm:p-4">
      {/* Enunciado del literal */}
      <div className="flex gap-3">
        <span
          className={cn(
            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-[13px] font-bold',
            solved
              ? 'border-emerald-400 bg-emerald-100 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
              : 'border-violet-300 bg-violet-100 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
          )}
          aria-hidden
        >
          {letter}
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm leading-relaxed text-foreground/90">
            <BookMarkdown text={literal.prompt} />
          </div>
          {literal.usesFrom && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-teal-100/60 px-2 py-0.5 text-[11px] font-medium text-teal-800 dark:bg-teal-950/40 dark:text-teal-300">
              <ListOrdered className="h-3 w-3 shrink-0" aria-hidden /> <InlineMathText text={literal.usesFrom} />
            </div>
          )}
        </div>
      </div>

      {/* Controles por modo */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/50 pt-3">
        {mode === 'exam' ? (
          <>
            <Button
              type="button"
              variant={revealed ? 'outline' : 'default'}
              size="sm"
              onClick={() => setRevealed(key, !revealed)}
              className={cn('h-8', !revealed && 'bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400')}
            >
              {revealed
                ? <><EyeOff className="mr-1.5 h-3.5 w-3.5" aria-hidden /> Ocultar solución</>
                : <><Eye className="mr-1.5 h-3.5 w-3.5" aria-hidden /> Revelar solución</>}
            </Button>
            <button
              type="button"
              onClick={() => toggleSolved(key)}
              aria-pressed={solved}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40',
                solved
                  ? 'border-emerald-400 bg-emerald-100 text-emerald-700 hover:bg-emerald-200/70 dark:border-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 dark:hover:bg-emerald-900/70'
                  : 'border-border bg-background text-muted-foreground hover:border-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-300',
              )}
              title={solved ? 'Resuelto por mi cuenta — clic para desmarcar' : 'Marcar como resuelto por mi cuenta'}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
              {solved ? 'Resuelto por mi cuenta' : 'Marcar como resuelto'}
            </button>
          </>
        ) : (
          <>
            {literal.hints.length > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowHints(h => !h)}
                aria-expanded={showHints}
                className="h-8 border-amber-300/70 text-amber-700 hover:bg-amber-50 dark:border-amber-800/60 dark:text-amber-300 dark:hover:bg-amber-950/40"
              >
                <Lightbulb className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                {showHints ? 'Ocultar pistas' : `Pistas (${literal.hints.length})`}
              </Button>
            )}
            <Button
              type="button"
              variant={revealed ? 'outline' : 'default'}
              size="sm"
              onClick={() => setRevealed(key, !revealed)}
              className={cn('h-8', !revealed && 'bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400')}
            >
              {revealed
                ? <><EyeOff className="mr-1.5 h-3.5 w-3.5" aria-hidden /> Ocultar solución</>
                : <><Eye className="mr-1.5 h-3.5 w-3.5" aria-hidden /> Ver solución</>}
            </Button>
          </>
        )}
      </div>

      {/* Pistas (modo estudio) */}
      {mode === 'study' && showHints && literal.hints.length > 0 && (
        <div className="mt-3 space-y-2 rounded-lg border border-dashed border-amber-400/70 bg-amber-50/40 p-3 dark:border-amber-800/60 dark:bg-amber-950/25">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden /> Pistas
          </div>
          {literal.hints.map((h, i) => (
            <div key={i} className="text-[13px] leading-relaxed text-amber-900/80 dark:text-amber-200/80">
              <BookMarkdown text={h} />
            </div>
          ))}
        </div>
      )}

      {/* Solución */}
      {revealed && (
        <div className="mt-3">
          <SolutionView literal={literal} />
        </div>
      )}
    </li>
  )
}

// ── Una pregunta completa ───────────────────────────────────────────────────
function ProblemCard({
  version, problem, mode,
}: {
  version: MockExamVersion
  problem: ExamProblem
  mode: 'exam' | 'study'
}) {
  const progress = useMockExam()
  const [open, setOpen] = useState(true)
  const total = problem.literals.length
  const solved = problem.literals.filter(l => progress[`${version.id}:${problem.id}:${l.id}`]?.solved).length
  const revealedCount = problem.literals.filter(l => progress[`${version.id}:${problem.id}:${l.id}`]?.revealed).length
  const pct = Math.round((solved / total) * 100)
  const complete = solved === total

  return (
    <Card className={cn('border-amber-200/60 dark:border-amber-900/50', complete && 'border-emerald-300/70 dark:border-emerald-800/60')}>
      <CardContent className="p-0">
        {/* Cabecera clicable */}
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 sm:items-center sm:p-5"
          aria-expanded={open}
        >
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 font-mono text-sm font-bold text-white shadow-sm sm:mt-0">
            {problem.number}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="max-w-full whitespace-normal text-left leading-snug bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
              >
                Pregunta {problem.number} · {problem.themeLabel}
              </Badge>
              <span className="text-base font-semibold leading-tight">{problem.title}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Timer className="h-3 w-3" aria-hidden /> {problem.minutes} min</span>
              <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" aria-hidden /> {problem.lectures}</span>
              <span className="inline-flex items-center gap-1"><ListOrdered className="h-3 w-3" aria-hidden /> {total} literales</span>
              <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold',
                complete
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                  : solved > 0
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                    : 'bg-muted text-muted-foreground')}>
                {solved}/{total} resueltos
              </span>
              {revealedCount > 0 && (
                <span className="text-muted-foreground/80">· {revealedCount} revelados</span>
              )}
            </div>
          </div>
          {open ? <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden /> : <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
        </button>

        {open && (
          <div className="border-t border-border/60 px-4 pb-5 pt-4 sm:px-5">
            {/* Enunciado general */}
            <div className="rounded-lg border border-border/70 bg-background p-3.5 shadow-sm sm:p-4">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <FilePenLine className="h-3.5 w-3.5" aria-hidden /> Enunciado
              </div>
              <div className="text-sm leading-relaxed text-foreground/95">
                <BookMarkdown text={problem.statement} />
              </div>
              {problem.links.length > 0 && (
                <div className="mt-3 border-t border-border/60 pt-2.5">
                  <TheoryLinkChips links={problem.links} />
                </div>
              )}
            </div>

            {/* Literales */}
            <div className="mt-2 flex items-center justify-between gap-2">
              <div className="flex flex-1 items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn('h-full rounded-full transition-all', complete ? 'bg-emerald-500' : 'bg-amber-500')}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] text-muted-foreground">{pct}%</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-[11px] text-muted-foreground"
                onClick={() => setProblemRevealed(version.id, problem.id, problem.literals.map(l => l.id), revealedCount < total)}
              >
                {revealedCount < total
                  ? <><Eye className="mr-1 h-3 w-3" aria-hidden /> Revelar todas</>
                  : <><EyeOff className="mr-1 h-3 w-3" aria-hidden /> Ocultar todas</>}
              </Button>
            </div>

            <ol className="mt-3 space-y-3">
              {problem.literals.map(l => (
                <LiteralBlock
                  key={l.id}
                  versionId={version.id}
                  problem={problem}
                  literal={l}
                  mode={mode}
                />
              ))}
            </ol>

            {/* Errores frecuentes (modo estudio) */}
            {mode === 'study' && problem.commonMistakes.length > 0 && (
              <div className="mt-4 rounded-lg border border-rose-200/70 bg-rose-50/30 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> Errores frecuentes — qué debes dominar
                </div>
                <ul className="space-y-1.5">
                  {problem.commonMistakes.map((m, i) => (
                    <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-rose-950/80 dark:text-rose-200/80">
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-rose-500">{String.fromCharCode(8211)}</span>
                      <span><BookMarkdown text={m} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ── Pantalla de selección de versión ─────────────────────────────────────────
function VersionSelector({ onSelect }: { onSelect: (id: string) => void }) {
  const progress = useMockExam()
  return (
    <div className="space-y-5">
      {/* Tarjetas de versión */}
      <div className="grid gap-4 lg:grid-cols-3">
        {MOCK_EXAM_VERSIONS.map(v => {
          const total = countLiterals(v)
          const solved = v.problems.reduce(
            (s, p) => s + p.literals.filter(l => progress[`${v.id}:${p.id}:${l.id}`]?.solved).length, 0)
          const pct = Math.round((solved / total) * 100)
          const started = solved > 0
          return (
            <Card key={v.id} className="flex flex-col border-amber-200/60 transition-shadow hover:shadow-md dark:border-amber-900/50">
              <CardContent className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">{v.label}</Badge>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    3 preguntas · {total} literales
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold leading-snug">{v.subtitle}</h3>
                <ul className="mt-3 flex-1 space-y-2">
                  {v.focus.map((f, i) => (
                    <li key={i} className="flex gap-2 text-[12px] leading-relaxed text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-amber-400 to-orange-500" aria-hidden />
                      <span><BookMarkdown text={f} /></span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn('h-full rounded-full transition-all', pct === 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-amber-500 to-orange-600')}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-foreground">
                    {solved}/{total} · {pct}%
                  </span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  className={cn('mt-4 w-full', started
                    ? 'border-amber-300 bg-background text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300'
                    : 'bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700')}
                  onClick={() => onSelect(v.id)}
                >
                  <FilePenLine className="mr-1.5 h-4 w-4" aria-hidden />
                  {started ? 'Reanudar simulacro' : 'Abrir simulacro'}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Cómo usar el simulacro */}
      <Card className="border-border/60">
        <CardContent className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <GraduationCap className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden /> Cómo entrenar con el simulacro
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
              <div className="text-xs font-semibold">1 · Modo examen</div>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                Resuelve **en papel y con reloj** (35–40 min por pregunta, como el examen de 2 h). Las soluciones
                permanecen ocultas: márcalas como «resuelto por mi cuenta» al terminar cada literal.
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
              <div className="text-xs font-semibold">2 · Revelado progresivo</div>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                Terminado el intento (o atascado en un literal), revela **literal por literal** y autoevalúa: la
                solución usa el resultado del literal anterior — comprueba que tu cadena intermedia era correcta.
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
              <div className="text-xs font-semibold">3 · Modo estudio</div>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                Con pistas, la solución de siete bloques (qué se pide · conocimientos · estrategia · desarrollo ·
                justificación · resultado · interpretación) y los errores frecuentes. Con hipervínculos a la teoría.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// ── Banner del examen ────────────────────────────────────────────────────────
function ExamBanner() {
  return (
    <Card className="border-amber-300/60 bg-gradient-to-br from-amber-50/70 to-orange-50/40 dark:border-amber-800/50 dark:from-amber-950/30 dark:to-orange-950/20">
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Award className="h-4 w-4" aria-hidden /> {EXAM_META.typeLabel} · simulacro escrito
            </div>
            <h1 className="text-xl font-bold sm:text-2xl">Tres preguntas, literales encadenados</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{EXAM_META.questionsNote}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{EXAM_META.structure}</p>
          </div>
          <div className="flex max-w-full flex-col items-start gap-2 sm:items-end">
            <ExamCountdown />
            <Badge
              variant="outline"
              className="max-w-full whitespace-normal bg-sky-50 text-left text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
            >
              <ClipboardCheck className="mr-1 h-3 w-3 shrink-0" aria-hidden /> {EXAM_META.assignmentNote}
            </Badge>
          </div>
        </div>
        <p className="mt-3 border-t border-amber-200/60 pt-3 text-[11px] text-muted-foreground dark:border-amber-800/40">
          Fuente: {EXAM_META.source} · {EXAM_META.scope} · {EXAM_META.convention}
        </p>
      </CardContent>
    </Card>
  )
}

// ── Vista principal ─────────────────────────────────────────────────────────
export function ExamPrepView() {
  const { setView } = useUI()
  // Preferencias (versión + modo) hidratación-segura (useSyncExternalStore).
  const { versionId: versionIdPref, mode } = useMockExamPrefs()
  const version = versionIdPref ? MOCK_EXAM_VERSIONS.find(v => v.id === versionIdPref) : undefined

  const selectVersion = (id: string) => {
    setMockExamPrefs({ versionId: id, mode })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const backToSelector = () => {
    setMockExamPrefs({ versionId: null, mode })
  }
  const switchMode = (m: 'exam' | 'study') => {
    setMockExamPrefs({ versionId: versionIdPref ?? null, mode: m })
  }

  return (
    <div className="space-y-6">
      <ExamBanner />

      {!version ? (
        <VersionSelector onSelect={selectVersion} />
      ) : (
        <>
          {/* Cabecera de la versión */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-muted-foreground"
                onClick={backToSelector}
              >
                <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden /> Versiones
              </Button>
              <div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">{version.label}</Badge>
                  <span className="text-sm font-semibold">{version.subtitle}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  3 preguntas · {countLiterals(version)} literales · {EXAM_META.scope}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Conmutador de modo */}
              <div className="inline-flex overflow-hidden rounded-lg border border-border bg-muted/40 p-0.5" role="tablist" aria-label="Modo del simulacro">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'exam'}
                  onClick={() => switchMode('exam')}
                  className={cn(
                    'inline-flex h-7 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40',
                    mode === 'exam'
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Timer className="h-3.5 w-3.5" aria-hidden /> Modo examen
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'study'}
                  onClick={() => switchMode('study')}
                  className={cn(
                    'inline-flex h-7 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40',
                    mode === 'study'
                      ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden /> Modo estudio
                </button>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-[11px] text-muted-foreground"
                title="Reiniciar el progreso de esta versión"
                onClick={() => {
                  if (!window.confirm('¿Reiniciar el progreso de esta versión (literales resueltos y revelados)?')) return
                  const keys: string[] = []
                  version.problems.forEach(p => p.literals.forEach(l => keys.push(`${version.id}:${p.id}:${l.id}`)))
                  resetVersionProgress(version.id, keys)
                }}
              >
                <RotateCcw className="mr-1 h-3.5 w-3.5" aria-hidden /> Reiniciar
              </Button>
            </div>
          </div>

          {/* Descripción del modo activo */}
          <div className={cn(
            'rounded-lg border px-4 py-2.5 text-[12px] leading-relaxed',
            mode === 'exam'
              ? 'border-amber-300/60 bg-amber-50/40 text-amber-900/80 dark:border-amber-800/50 dark:bg-amber-950/25 dark:text-amber-200/80'
              : 'border-teal-300/60 bg-teal-50/40 text-teal-900/80 dark:border-teal-800/50 dark:bg-teal-950/25 dark:text-teal-200/80',
          )}>
            {mode === 'exam' ? (
              <>Estás en <strong>modo examen</strong>: las soluciones están ocultas. Desarrolla cada problema en papel,
              marca los literales que resuelvas por tu cuenta y revela las soluciones cuando termines (o cuando te
              atasques). Los enlaces teóricos siguen disponibles.</>
            ) : (
              <>Estás en <strong>modo estudio</strong>: consulta las pistas, abre la solución de siete bloques literal
              por literal y revisa los errores frecuentes de cada pregunta. Mismo contenido académico que el modo
              examen.</>
            )}
          </div>

          {/* Las tres preguntas */}
          {version.problems.map(p => (
            <ProblemCard key={p.id} version={version} problem={p} mode={mode} />
          ))}

          {/* Pie: accesos de última milla */}
          <div className="flex flex-wrap items-center gap-2 pb-2">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Última milla:</span>
            <button
              type="button"
              onClick={() => setView({ name: 'tarea6' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/60 bg-sky-50/50 px-2.5 py-1 text-[11px] font-medium text-sky-800 transition-colors hover:bg-sky-100/70 dark:border-sky-800/60 dark:bg-sky-950/30 dark:text-sky-200"
            >
              <ClipboardCheck className="h-3 w-3" aria-hidden /> Tarea 6 · 5.27 / 5.29 / 5.30
            </button>
            <button
              type="button"
              onClick={() => setView({ name: 'ch5-topics' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/60 bg-rose-50/50 px-2.5 py-1 text-[11px] font-medium text-rose-800 transition-colors hover:bg-rose-100/70 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200"
            >
              <GraduationCap className="h-3 w-3" aria-hidden /> Capítulo 5 completo
            </button>
            <button
              type="button"
              onClick={() => setView({ name: 'ch4-topics' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/60 bg-orange-50/50 px-2.5 py-1 text-[11px] font-medium text-orange-800 transition-colors hover:bg-orange-100/70 dark:border-orange-800/60 dark:bg-orange-950/30 dark:text-orange-200"
            >
              <GraduationCap className="h-3 w-3" aria-hidden /> Capítulo 4 completo
            </button>
          </div>
        </>
      )}
    </div>
  )
}
