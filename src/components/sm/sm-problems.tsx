'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM PROBLEMS — «Tareas y Study Problems resueltos» · Física Estadística.
// ════════════════════════════════════════════════════════════════════════════
// El banco de problemas RESUELTOS Y EXPLICADOS del curso: los seis documentos
// de evaluación del Lote Final (HW 4, HW 5, Study Problems 5 y 6, el set de
// BEC y el midterm real), 59 problemas con la resolución didáctica de cada
// literal paso a paso en notación de Tong. La vista lista: los paneles de
// la notación de Tong y la caja de herramientas (el diccionario del banco),
// el selector de sets con el peso de examen de cada uno y la lista de
// problemas del set elegido. Cada problema abre la ficha didáctica (sm-problem).
// Acento visual: ámbar (el de la asignatura).

import { useState } from 'react'
import { useUI } from '@/lib/store'
import {
  SM_PROBLEM_SETS, TOTAL_SM_PROBLEMS, TONG_NOTATION, TONG_TOOLBOX,
} from '@/data/sm-problems'
import type { SmProblemSet, SmProblemSetKind } from '@/data/sm-problems'
import { useSmProblemsProgress } from '@/lib/sm-problems-progress'
import { BookMarkdown } from '@/components/book-markdown'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { InlineMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import {
  ClipboardList, NotebookPen, GraduationCap, ChevronRight, ArrowLeft, Star,
  CheckCircle2, Thermometer, Wrench, BookMarked, Target, Layers, FileText,
  PenLine, KeyRound, ChevronDown, Footprints, AlertTriangle,
} from 'lucide-react'

const KIND_META: Record<SmProblemSetKind, { icon: any; label: string; tone: string }> = {
  homework: { icon: PenLine, label: 'Tarea del curso', tone: 'text-amber-700 dark:text-amber-300' },
  study: { icon: NotebookPen, label: 'Set de estudio', tone: 'text-violet-700 dark:text-violet-300' },
  exam: { icon: FileText, label: 'Examen real', tone: 'text-rose-700 dark:text-rose-300' },
}

export function SmProblemsView() {
  const { setView } = useUI()
  const { progress, masteredCount, clearAll } = useSmProblemsProgress()
  const [openSet, setOpenSet] = useState<string | null>(null)
  const set = openSet ? SM_PROBLEM_SETS.find(s => s.id === openSet) : undefined

  const selectSet = (id: string | null) => setOpenSet(id)

  if (set) return <SetDetailView set={set} onBack={() => selectSet(null)} progress={progress} />

  const pct = TOTAL_SM_PROBLEMS > 0 ? Math.round((masteredCount / TOTAL_SM_PROBLEMS) * 100) : 0
  const totalParts = SM_PROBLEM_SETS.reduce((s, x) => s + x.problems.reduce((a, p) => a + p.parts.length, 0), 0)

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <ClipboardList className="h-6 w-6 text-amber-600 dark:text-amber-400" /> Tareas y Study Problems — resueltos y explicados
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-50/70 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300">
            <Thermometer className="h-3 w-3" aria-hidden /> Física Estadística · Prof. Eduardo Ludeña
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {TOTAL_SM_PROBLEMS} problemas · {totalParts} literales · 6 documentos · notación de Tong
          </span>
        </div>
        <p className="text-muted-foreground">
          Todos los problemas de las <strong>tareas y los study problems</strong> que subiste, con la{' '}
          <strong>resolución didáctica de cada pregunta</strong>: qué pide, por dónde empezar, el desarrollo
          paso a paso sin saltos y el resultado recuadrado — para que, si el examen toma una de estas
          preguntas, <strong>la puedas resolver tú</strong>. El método de estudio: lee el enunciado,
          <strong> inténtalo primero</strong>, y pide los pasos de uno en uno.
        </p>
      </header>

      {/* Panel de progreso */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            <svg viewBox="0 0 44 44" className="absolute inset-0 h-12 w-12 -rotate-90" aria-hidden>
              <circle cx="22" cy="22" r="19" fill="none" strokeWidth="4" className="stroke-muted" />
              <circle
                cx="22" cy="22" r="19" fill="none" strokeWidth="4" strokeLinecap="round"
                className="stroke-amber-500 transition-all duration-500"
                strokeDasharray={2 * Math.PI * 19}
                strokeDashoffset={2 * Math.PI * 19 * (1 - (TOTAL_SM_PROBLEMS > 0 ? masteredCount / TOTAL_SM_PROBLEMS : 0))}
              />
            </svg>
            <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">{pct}%</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden />
              {masteredCount} / {TOTAL_SM_PROBLEMS} problemas dominados
            </div>
            <div className="text-[11px] text-muted-foreground">
              Marca «Dominado» cuando puedas reproducir la resolución sin mirar — se guarda en este navegador
            </div>
          </div>
        </div>
        {masteredCount > 0 && (
          <button
            type="button"
            onClick={() => { if (confirm(`¿Reiniciar el progreso de los ${TOTAL_SM_PROBLEMS} problemas?`)) clearAll() }}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-transparent bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:from-amber-700 hover:to-orange-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 sm:ml-auto"
          >
            Reiniciar progreso
          </button>
        )}
      </div>

      {/* La notación de Tong + la caja de herramientas (el diccionario del banco) */}
      <div className="grid gap-3 lg:grid-cols-2">
        <TongNotationPanel />
        <ToolboxPanel />
      </div>

      {/* Los seis documentos, en orden de estudio */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Layers className="h-5 w-5 text-amber-600" aria-hidden /> Los seis documentos
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">ordenados por prioridad de examen</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {SM_PROBLEM_SETS.map((s, i) => (
            <SetCard key={s.id} set={s} progress={progress} index={i} onOpen={() => selectSet(s.id)} />
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          El orden es el plan de estudio: el <strong>HW 5</strong> y el set de <strong>BEC</strong> son el
          pronóstico más fuerte del contenido del final (el tramo que el propio profesor eligió cerrar el
          curso); el <strong>Study 6</strong> es el índice de temas priorizado por él; el resto consolida
          ensambles y formato. Los enunciados son fieles a cada documento; las resoluciones rellenan
          todos los saltos que los documentos dejan.
        </p>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Panel: la notación de Tong (colapsable).
// ─────────────────────────────────────────────────────────────────────────────
function TongNotationPanel() {
  const [open, setOpen] = useState(false)
  return (
    <Card className="border-amber-200/50 bg-gradient-to-br from-amber-50/50 to-transparent dark:border-amber-800/40 dark:from-amber-950/20">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center gap-2 p-4 text-left"
        aria-expanded={open}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
          <BookMarked className="h-4 w-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold">La notación de Tong</div>
          <div className="truncate text-[11px] text-muted-foreground">
            z, λ, g_n(z), ζ — las convenciones que el curso declara usar
          </div>
        </div>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <CardContent className="space-y-4 border-t border-border/60 pt-4">
          <BookMarkdown text={TONG_NOTATION.intro} />
          <div className="space-y-2.5">
            {TONG_NOTATION.symbols.map(sym => (
              <div key={sym.name} className="rounded-lg border border-border/70 bg-background/70 p-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="overflow-x-auto text-sm font-medium"><InlineMath math={sym.latex} /></div>
                  <Badge variant="secondary" className="text-[10px]">{sym.name}</Badge>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{sym.note}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-amber-300/50 bg-amber-50/60 p-3 dark:border-amber-800/50 dark:bg-amber-950/30">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              <Target className="h-3.5 w-3.5" aria-hidden /> Las tres relaciones maestras del gas de Bose
            </div>
            <div className="space-y-2.5">
              {TONG_NOTATION.relations.map((r, i) => (
                <div key={i}>
                  <div className="overflow-x-auto text-sm"><InlineMath math={r.latex} /></div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{r.note}</p>
                </div>
              ))}
            </div>
          </div>
          <BookMarkdown text={TONG_NOTATION.closing} className="text-xs" />
        </CardContent>
      )}
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Panel: la caja de herramientas (colapsable).
// ─────────────────────────────────────────────────────────────────────────────
function ToolboxPanel() {
  const [open, setOpen] = useState(false)
  return (
    <Card className="border-violet-200/50 bg-gradient-to-br from-violet-50/40 to-transparent dark:border-violet-800/40 dark:from-violet-950/20">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center gap-2 p-4 text-left"
        aria-expanded={open}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
          <Wrench className="h-4 w-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold">La caja de herramientas</div>
          <div className="truncate text-[11px] text-muted-foreground">
            las ocho operaciones matemáticas que se repiten en todo el banco
          </div>
        </div>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <CardContent className="max-h-[560px] space-y-2.5 overflow-y-auto border-t border-border/60 pt-4">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Si las dominas aquí, los problemas se leen casi como un periódico. Cada herramienta trae
            su enunciado en palabras y dónde la vas a necesitar.
          </p>
          {TONG_TOOLBOX.map(t => (
            <div key={t.id} className="rounded-lg border border-border/70 bg-background/70 p-3">
              <div className="text-[13px] font-bold">{t.name}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.purpose}</p>
              <div className="my-2 overflow-x-auto rounded-md border border-border/60 bg-muted/40 px-3 py-2 text-center">
                <InlineMath math={t.latex} />
              </div>
              <p className="text-xs leading-relaxed">{t.reading}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {t.usedIn.map(u => (
                  <span key={u} className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-900/60 dark:text-violet-300">{u}</span>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      )}
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Tarjeta de un set (documento) en la parrilla.
// ─────────────────────────────────────────────────────────────────────────────
function SetCard({ set, progress, index, onOpen }: {
  set: SmProblemSet
  progress: Record<string, { mastered?: boolean } | undefined>
  index: number
  onOpen: () => void
}) {
  const meta = KIND_META[set.kind]
  const Icon = meta.icon
  const mastered = set.problems.filter(p => progress[p.id]?.mastered).length
  const total = set.problems.length
  const parts = set.problems.reduce((a, p) => a + p.parts.length, 0)
  const avgDiff = set.problems.length > 0
    ? set.problems.reduce((a, p) => a + p.difficulty, 0) / set.problems.length : 0

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: Math.min(index * 0.05, 0.25) }}>
      <Card className={cn(
        'group h-full cursor-pointer transition-colors hover:border-amber-400',
        mastered > 0 && 'border-emerald-300/60',
      )}>
        <button
          type="button"
          onClick={onOpen}
          className="h-full w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={`Abrir el set ${set.label}: ${set.title}`}
        >
          <CardContent className="flex h-full flex-col gap-2.5 p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">{set.label}</div>
                  <div className={cn('text-[10px] font-semibold uppercase tracking-wide', meta.tone)}>{meta.label}</div>
                </div>
              </div>
              {set.examWeight === 1 ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-900/60 dark:text-rose-300" title="Máxima prioridad para el examen final">
                  <Target className="h-3 w-3" aria-hidden /> prioridad examen
                </span>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground" title={`Prioridad de estudio para el examen: ${set.examWeight} de 3`}>
                  prioridad {set.examWeight}
                </span>
              )}
            </div>
            <div className="text-sm font-semibold leading-snug">{set.title}</div>
            <p className="line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">{set.subtitle}</p>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono">{total} problemas</span>
              <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono">{parts} literales</span>
              <span className="inline-flex items-center gap-0.5 rounded-full border border-border bg-background/70 px-2 py-0.5" title={`Dificultad media: ${avgDiff.toFixed(1)}/3`}>
                <Star className="h-2.5 w-2.5 fill-current text-amber-500" aria-hidden /> {avgDiff.toFixed(1)}
              </span>
              <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono">{set.coverage}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                  style={{ width: `${total > 0 ? (mastered / total) * 100 : 0}%` }}
                />
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-muted-foreground">
                {mastered > 0 && <CheckCircle2 className="h-3 w-3 text-emerald-600" aria-hidden />}
                {mastered}/{total}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
            </div>
          </CardContent>
        </button>
      </Card>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Detalle de un set: cabecera del documento + la lista de sus problemas.
// ─────────────────────────────────────────────────────────────────────────────
function SetDetailView({ set, onBack, progress }: {
  set: SmProblemSet
  onBack: () => void
  progress: Record<string, { mastered?: boolean } | undefined>
}) {
  const { setView } = useUI()
  const meta = KIND_META[set.kind]
  const Icon = meta.icon
  const mastered = set.problems.filter(p => progress[p.id]?.mastered).length
  const totalSteps = set.problems.reduce((a, p) => a + p.parts.reduce((b, q) => b + q.steps.length, 0), 0)

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" aria-hidden /> Los seis documentos
      </button>

      <header className="space-y-3 rounded-2xl border border-amber-200/50 bg-gradient-to-br from-amber-50/70 via-orange-50/30 to-transparent p-5 dark:border-amber-800/50 dark:from-amber-950/20 dark:via-orange-950/10">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <div className="text-lg font-bold leading-tight">{set.label}</div>
            <div className={cn('text-[10px] font-semibold uppercase tracking-wide', meta.tone)}>{meta.label}</div>
          </div>
          {set.date && (
            <span className="ml-auto rounded-full border border-amber-300/50 bg-white/70 px-2.5 py-1 font-mono text-[10px] text-amber-700 shadow-sm dark:border-amber-800/50 dark:bg-amber-950/40 dark:text-amber-300">
              {set.date}
            </span>
          )}
        </div>
        <div>
          <h1 className="text-xl font-bold leading-snug sm:text-2xl">{set.title}</h1>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{set.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
          <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono">{set.problems.length} problemas</span>
          <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono">{totalSteps} pasos de resolución</span>
          <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono">{set.coverage}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-mono font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
            <CheckCircle2 className="h-3 w-3" aria-hidden /> {mastered}/{set.problems.length} dominados
          </span>
        </div>
        <p className="border-l-2 border-amber-400/60 pl-3 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Fuente:</span> {set.source}
        </p>
        {set.note && (
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-800/50 dark:bg-amber-950/30">
            <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
            <p className="text-xs leading-relaxed text-amber-900 dark:text-amber-200">{set.note}</p>
          </div>
        )}
      </header>

      <div className="grid gap-3">
        {set.problems.map((p, i) => {
          const e = progress[p.id]
          const done = !!e?.mastered
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.25) }}>
              <Card className={cn(
                'group cursor-pointer transition-colors hover:border-amber-400',
                done && 'border-emerald-300/70 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/20',
              )}>
                <button
                  type="button"
                  onClick={() => setView({ name: 'sm-problem', problemId: p.id })}
                  className="w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  aria-label={`Abrir el problema ${p.number}: ${p.title}`}
                >
                  <CardContent className="flex items-start gap-3.5 p-4">
                    <div className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-bold',
                      done
                        ? 'border-emerald-300/70 bg-emerald-100 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-900/60 dark:text-emerald-300'
                        : 'border-amber-200/60 bg-amber-50/70 text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300',
                    )}>
                      {p.number}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-0.5" title={`Dificultad: ${p.difficulty} de 3`}>
                          {Array.from({ length: p.difficulty }).map((_, k) => <Star key={k} className="h-3 w-3 fill-current text-amber-500" aria-hidden />)}
                        </span>
                        {p.parts.length > 1 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                            {p.parts.length} literales
                          </span>
                        )}
                        {done && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" aria-hidden /> dominado
                          </span>
                        )}
                        {p.tongNote && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Este problema trae nota de notación de Tong">
                            <BookMarked className="h-3 w-3" aria-hidden /> Tong
                          </span>
                        )}
                      </div>
                      <div className="font-semibold leading-snug">{p.title}</div>
                      <div className="line-clamp-2 text-xs leading-5 text-muted-foreground">{p.tagline}</div>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {p.topics.slice(0, 4).map(t => (
                          <span key={t} className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[10px] text-muted-foreground">{t}</span>
                        ))}
                      </div>
                    </div>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </CardContent>
                </button>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 p-4">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" aria-hidden />
          Método recomendado: lee el enunciado e <strong>inténtalo</strong> antes de pedir los pasos —
          la ficha te da la estrategia primero y la resolución de a un paso por clic.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
        >
          <Footprints className="h-3.5 w-3.5" aria-hidden /> Cambiar de documento
        </button>
      </div>
    </div>
  )
}
