'use client'

// ════════════════════════════════════════════════════════════════════════════
// «EXAMEN · SIMULACRO ORAL» — repaso de las tres preguntas confirmadas
// ════════════════════════════════════════════════════════════════════════════
// La review del 3 de diciembre (L47, pág. 7) confirmó: examen lunes 7-dic,
// 17:00–19:00 (ext. 20:00), capítulos 4 y 5, tres preguntas (3D modelo
// simple · átomo de hidrógeno · partículas idénticas) y la Assignment 6
// (5.27, 5.29, 5.30) entregada al final. Esta vista pone las tres cadenas de
// derivación del profesor en una sola hoja de repaso, con firma de pasos
// («ya lo sé decir en la pizarra») persistida en localStorage.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useState } from 'react'
import { useUI } from '@/lib/store'
import { EXAM_META, EXAM_QUESTIONS, EXAM_PROTOCOL, type OralQuestion } from '@/data/exam-prep'
import { useExamPrep, toggleExamPrepStep } from '@/lib/exam-prep-progress'
import { BookMarkdown } from '@/components/book-problems-view'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  AlarmClock, CalendarClock, GraduationCap, CheckCircle2, ChevronDown, ChevronUp,
  Link2, ClipboardCheck, PlayCircle, MapPin, Award,
} from 'lucide-react'

// Cuenta regresiva hidratación-segura: solo tras el montaje (mismo patrón
// que useCountdown de la Tarea 5 — sin setState directo en el cuerpo).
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
      setState({ label: `Faltan ${parts.join(' ')} · ${EXAM_META.dateLabel}`, tone: ms < 24 * 3_600_000 ? 'urgent' : 'ok' })
    }
    tick()
    const iv = window.setInterval(tick, 30_000)
    return () => window.clearInterval(iv)
  }, [])
  if (state === null) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground" suppressHydrationWarning>
        <CalendarClock className="h-4 w-4" aria-hidden />
        <span>{EXAM_META.dateLabel}</span>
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
      className={cn('flex items-center gap-2 text-sm font-medium tabular-nums', urgent ? 'text-rose-700 dark:text-rose-300' : 'text-amber-700 dark:text-amber-300')}
      suppressHydrationWarning
    >
      <AlarmClock className={cn('h-4 w-4', urgent && 'animate-pulse')} aria-hidden />
      {state.label}
    </div>
  )
}

function QuestionCard({ q, prep }: { q: OralQuestion; prep: Record<string, boolean> }) {
  const { setView } = useUI()
  const [open, setOpen] = useState(true)
  const done = q.chain.filter((_, i) => prep[`${q.id}-${i}`]).length
  const total = q.chain.length
  const pct = Math.round((done / total) * 100)
  const complete = done === total

  return (
    <Card className={cn('border-amber-200/60 dark:border-amber-900/50', complete && 'border-emerald-300/70 dark:border-emerald-800/60')}>
      <CardContent className="p-0">
        {/* Cabecera clicable */}
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          className="flex w-full items-start gap-3 p-5 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 sm:items-center"
          aria-expanded={open}
        >
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm sm:mt-0">
            <GraduationCap className="h-5 w-5" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">{q.label}</Badge>
              <span className="text-base font-semibold leading-tight">{q.title}</span>
              <span className="text-[10px] text-muted-foreground">{q.minutes} min/pasada</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{q.question}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" aria-hidden /> {q.lectures}</span>
              <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold',
                complete
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                  : done > 0
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                    : 'bg-muted text-muted-foreground')}>
                {done}/{total} pasos firmados {complete && '· lista'}
              </span>
            </div>
          </div>
          {open ? <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden /> : <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
        </button>

        {open && (
          <div className="border-t border-border/60 px-5 pb-5 pt-4">
            {/* Barra de progreso */}
            <div className="mb-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn('h-full rounded-full transition-all', complete ? 'bg-emerald-500' : 'bg-amber-500')}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-10 text-right font-mono text-[11px] text-muted-foreground">{pct}%</span>
            </div>

            {/* Cadena de pasos */}
            <ol className="space-y-2.5">
              {q.chain.map((step, i) => {
                const key = `${q.id}-${i}`
                const stepDone = !!prep[key]
                return (
                  <li key={key} className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => toggleExamPrepStep(key)}
                      className={cn(
                        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50',
                        stepDone
                          ? 'border-emerald-400 bg-emerald-100 text-emerald-600 dark:border-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                          : 'border-amber-300 bg-amber-50/60 text-amber-400 hover:border-amber-400 hover:bg-amber-100/60 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-500 dark:hover:bg-amber-950/50'
                      )}
                      title={stepDone ? 'Paso firmado — clic para desmarcar' : 'Firmar: «ya lo sé decir en la pizarra»'}
                      aria-pressed={stepDone}
                      aria-label={`Paso ${i + 1}: ${step.title} ${stepDone ? '(firmado)' : '(sin firmar)'}`}
                    >
                      {stepDone ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <span className="text-[11px] font-bold">{i + 1}</span>}
                    </button>
                    <div className={cn('min-w-0 flex-1 rounded-lg px-3 py-2', stepDone ? 'bg-emerald-50/40 dark:bg-emerald-950/20' : 'bg-muted/40')}>
                      <div className={cn('text-sm font-semibold', stepDone && 'text-emerald-800 line-through decoration-emerald-500/60 dark:text-emerald-200')}>
                        {step.title}
                      </div>
                      <div className={cn('mt-1 text-[13px] leading-relaxed text-muted-foreground', stepDone && 'opacity-70')}>
                        <BookMarkdown text={step.text} />
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Material de apoyo */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Material:</span>
              {q.links.map(l => (
                <button
                  key={l.label}
                  type="button"
                  onClick={() => setView(l.view as any)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-50/50 px-2.5 py-1 text-[11px] font-medium text-amber-800 transition-colors hover:border-amber-400 hover:bg-amber-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
                >
                  <Link2 className="h-3 w-3" aria-hidden /> {l.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function ExamPrepView() {
  const prep = useExamPrep()
  const { setView } = useUI()
  const totalSteps = EXAM_QUESTIONS.reduce((s, q) => s + q.chain.length, 0)
  const doneSteps = EXAM_QUESTIONS.reduce((s, q) => s + q.chain.filter((_, i) => prep[`${q.id}-${i}`]).length, 0)
  const overallPct = Math.round((doneSteps / totalSteps) * 100)

  return (
    <div className="space-y-6">
      {/* Banner del examen */}
      <Card className="border-amber-300/60 bg-gradient-to-br from-amber-50/70 to-orange-50/40 dark:border-amber-800/50 dark:from-amber-950/30 dark:to-orange-950/20">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Award className="h-4 w-4" aria-hidden /> Examen oral · simulacro
              </div>
              <h1 className="text-xl font-bold sm:text-2xl">Tres preguntas, tres cadenas de pizarra</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">{EXAM_META.questionsNote}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{EXAM_META.scope}</p>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <ExamCountdown />
              <Badge variant="outline" className="bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300">
                <ClipboardCheck className="mr-1 h-3 w-3" aria-hidden /> {EXAM_META.assignmentNote}
              </Badge>
            </div>
          </div>
          <p className="mt-3 border-t border-amber-200/60 pt-3 text-[11px] text-muted-foreground dark:border-amber-800/40">
            Fuente: {EXAM_META.source} · {EXAM_META.dateLabel}
          </p>
        </CardContent>
      </Card>

      {/* Progreso global */}
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className={cn('h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-600 transition-all', overallPct === 100 && 'from-emerald-500 to-teal-600')}
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">
          {doneSteps}/{totalSteps} pasos firmados · {overallPct}%
        </span>
      </div>

      {/* Protocolo de ensayo */}
      <Card className="border-border/60">
        <CardContent className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <PlayCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden /> Cómo ensayar cada pregunta
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {EXAM_PROTOCOL.map(p => (
              <div key={p.title} className="rounded-lg border border-border/60 bg-muted/30 p-3">
                <div className="text-xs font-semibold">{p.title}</div>
                <div className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  <BookMarkdown text={p.text.replace('{minutes}', '25')} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Las tres preguntas */}
      {EXAM_QUESTIONS.map(q => (
        <QuestionCard key={q.id} q={q} prep={prep} />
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
    </div>
  )
}
