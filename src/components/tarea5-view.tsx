'use client'

// ════════════════════════════════════════════════════════════════════════════
// «TAREA 5» — Further Problems del Capítulo 4 (Griffiths, 1.ª ed.)
// ════════════════════════════════════════════════════════════════════════════
// Seis problemas (4.39, 4.41, 4.43, 4.46, 4.48 y 4.53) con entrega en clase:
// lista con cuenta regresiva, repaso exprés de espín («desde cero») y ficha
// completa por problema (enunciado parafraseado, por qué está en la tarea,
// solución guiada paso a paso, resultados clave, respuesta final del
// solucionario con su numeración de 2.ª ed., escalera de pistas graduadas con
// aplicación paso a paso, preguntas de examen y errores comunes).
// Reutiliza el sistema visual de ch4-topics-view (BookMarkdown, escalera de
// pistas, stepper) y la persistencia de tarea5-progress (localStorage).
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useMemo, useState } from 'react'
import { useUI } from '@/lib/store'
import { POTENTIAL_KIND_META } from '@/data/book-potentials'
import type { PotentialHint, PotentialHintKind } from '@/data/book-potentials'
import {
  TAREA5_PROBLEMS, TAREA5_META, TAREA5_PRIMER, getTarea5Problem, totalTarea5AppSteps,
} from '@/data/tarea5'
import type { Tarea5Problem } from '@/data/tarea5'
import { getCh4Topic } from '@/data/ch4-topics'
import { BOOK_POTENTIALS } from '@/data/book-potentials'
import { useTarea5Progress } from '@/lib/tarea5-progress'
import { recordView } from '@/lib/recently-viewed'
import { BookMarkdown } from '@/components/book-problems-view'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { BlockMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  ClipboardList, CalendarClock, ArrowLeft, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Star, CheckCircle2, Lock, Lightbulb, RotateCcw, PlayCircle, BadgeCheck,
  Compass, PenLine, Wrench, Eye, Footprints, Activity, XCircle,
  GraduationCap, Award, Info, Link2, BookMarked, Sparkles, ArrowRight, Orbit,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Cuenta regresiva a la entrega (solo cliente; sin mismatch de hidratación).
// ─────────────────────────────────────────────────────────────────────────────

function useCountdown(iso: string): { label: string; urgent: boolean; past: boolean } | null {
  const [state, setState] = useState<{ label: string; urgent: boolean; past: boolean } | null>(null)
  useEffect(() => {
    const due = new Date(iso).getTime()
    const tick = () => {
      const ms = due - Date.now()
      if (ms <= 0) { setState({ label: 'Entrega vencida — ¿ya la entregaste?', urgent: false, past: true }); return }
      const d = Math.floor(ms / 86_400_000)
      const h = Math.floor((ms % 86_400_000) / 3_600_000)
      const m = Math.floor((ms % 3_600_000) / 60_000)
      setState({
        label: d > 0 ? `${d} ${d === 1 ? 'día' : 'días'} ${h} h` : h > 0 ? `${h} h ${m} min` : `${m} min`,
        urgent: ms < 48 * 3_600_000,
        past: false,
      })
    }
    tick()
    const iv = window.setInterval(tick, 60_000)
    return () => window.clearInterval(iv)
  }, [iso])
  return state
}

// Estrellas de dificultad técnica (1–3).
function DifficultyStars({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400" title={`Dificultad técnica: ${n} de 3`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden />)}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LISTA — los seis problemas de la tarea
// ─────────────────────────────────────────────────────────────────────────────

export function Tarea5List() {
  const { setView } = useUI()
  const { progress, masteredCount } = useTarea5Progress()
  const countdown = useCountdown(TAREA5_META.dueISO)
  const [primerOpen, setPrimerOpen] = useState(false)

  const problems = useMemo(() => [...TAREA5_PROBLEMS].sort((a, b) => a.order - b.order), [])

  const entries = Object.values(progress).filter(Boolean)
  const totalHintsUsed = entries.reduce((s, e) => s + (e?.hintsUsed ?? 0), 0)
  const totalDerivSteps = entries.reduce((s, e) => s + (e?.derivationSteps ?? 0), 0)
  const inCourse = entries.filter(e =>
    e && !e.mastered && (e.derivationSteps > 0 || e.hintsUsed > 0 || (e.questionsDone?.length ?? 0) > 0)
  ).length

  const total = problems.length
  const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <ClipboardList className="h-6 w-6 text-sky-600 dark:text-sky-400" /> Tarea 5 · Capítulo 4
        </h1>
        <p className="text-sm font-semibold text-muted-foreground">
          {TAREA5_META.source}
        </p>
        <p className="text-muted-foreground">
          Los <strong>seis problemas de la entrega</strong> ({TAREA5_META.numbers.join(', ')}), cada uno con
          <strong> enunciado parafraseado</strong>, <strong>solución guiada paso a paso</strong>, la escalera completa de
          <strong> pistas graduadas</strong>, la <strong>respuesta del solucionario</strong> (¡con su numeración de 2.ª ed.!)
          y las preguntas que te pueden hacer al defenderla. Trabaja siempre con <strong>tu libro al lado</strong>.
        </p>
      </header>

      {/* Entrega + progreso */}
      <div className="space-y-3 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <svg viewBox="0 0 44 44" className="absolute inset-0 h-12 w-12 -rotate-90" aria-hidden>
                <circle cx="22" cy="22" r="19" fill="none" strokeWidth="4" className="stroke-muted" />
                <circle
                  cx="22" cy="22" r="19" fill="none" strokeWidth="4" strokeLinecap="round"
                  className="stroke-sky-500 transition-all duration-500"
                  strokeDasharray={2 * Math.PI * 19}
                  strokeDashoffset={2 * Math.PI * 19 * (1 - (total > 0 ? masteredCount / total : 0))}
                />
              </svg>
              <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-300">{pct}%</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden />
                {masteredCount} / {total || 6} problemas dominados
              </div>
              <div className="text-[11px] text-muted-foreground">
                Marca «Ya sé resolverlo» cuando puedas reproducir la solución sin mirar — se guarda en este navegador
              </div>
            </div>
          </div>
          {/* Cuenta regresiva a la entrega */}
          <div className={cn(
            'flex items-center gap-2.5 rounded-lg border px-3.5 py-2 sm:ml-auto',
            countdown?.past
              ? 'border-border bg-muted/40'
              : countdown?.urgent
                ? 'border-rose-300/70 bg-rose-50/60 dark:border-rose-800/60 dark:bg-rose-950/30'
                : 'border-sky-300/60 bg-sky-50/60 dark:border-sky-800/50 dark:bg-sky-950/20',
          )}>
            <CalendarClock className={cn('h-4 w-4 shrink-0',
              countdown?.past ? 'text-muted-foreground' : countdown?.urgent ? 'text-rose-500' : 'text-sky-600 dark:text-sky-400')} aria-hidden />
            <div className="min-w-0">
              <div className={cn('font-mono text-sm font-bold leading-none',
                countdown?.urgent && !countdown?.past ? 'text-rose-700 dark:text-rose-300' : 'text-sky-700 dark:text-sky-300')}>
                {countdown ? countdown.label : '…'}
              </div>
              <div className="mt-0.5 truncate text-[10px] text-muted-foreground">
                {TAREA5_META.dueLabel}
              </div>
            </div>
          </div>
        </div>

        {/* Tira de estadísticas */}
        <div className="grid grid-cols-3 gap-2 border-t border-border/60 pt-3">
          <div title="Problemas con actividad (pasos, pistas o preguntas) que aún no marcas como dominados" className="flex items-center gap-2.5 rounded-lg bg-amber-50/60 px-3 py-2 transition-colors hover:bg-amber-100/70 dark:bg-amber-950/20 dark:hover:bg-amber-950/40">
            <Activity className="h-4 w-4 shrink-0 text-amber-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-amber-700 dark:text-amber-300">{inCourse}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">en curso</div>
            </div>
          </div>
          <div title="Pistas graduadas reveladas entre todos los problemas" className="flex items-center gap-2.5 rounded-lg bg-rose-50/60 px-3 py-2 transition-colors hover:bg-rose-100/70 dark:bg-rose-950/20 dark:hover:bg-rose-950/40">
            <Lightbulb className="h-4 w-4 shrink-0 text-rose-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-rose-700 dark:text-rose-300">{totalHintsUsed}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pistas reveladas</div>
            </div>
          </div>
          <div title="Pasos de la solución guiada revelados en total" className="flex items-center gap-2.5 rounded-lg bg-sky-50/60 px-3 py-2 transition-colors hover:bg-sky-100/70 dark:bg-sky-950/20 dark:hover:bg-sky-950/40">
            <Footprints className="h-4 w-4 shrink-0 text-sky-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-sky-700 dark:text-sky-300">{totalDerivSteps}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pasos de solución</div>
            </div>
          </div>
        </div>
      </div>

      {/* Repaso exprés: el espín desde cero (para quien aún no lo ha visto) */}
      <Card className="border-sky-300/60 bg-gradient-to-br from-sky-50/50 to-cyan-50/30 dark:border-sky-800/60 dark:from-sky-950/20 dark:to-cyan-950/10">
        <CardContent className="p-0">
          <button
            type="button"
            onClick={() => setPrimerOpen(o => !o)}
            className="flex w-full items-center gap-2.5 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
            aria-expanded={primerOpen}
          >
            <Sparkles className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">{TAREA5_PRIMER.title}</div>
              <div className="text-[11.5px] leading-4 text-muted-foreground">{TAREA5_PRIMER.intro}</div>
            </div>
            {primerOpen ? <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden /> : <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
          </button>
          {primerOpen && (
            <div className="space-y-3 border-t border-sky-200/60 px-4 py-4 dark:border-sky-800/50">
              {TAREA5_PRIMER.blocks.map(b => (
                <div key={b.heading} className="rounded-lg border border-border/60 bg-card p-3">
                  <div className="mb-1 text-[12px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">{b.heading}</div>
                  <BookMarkdown text={b.body} className="text-[13px] leading-6" />
                </div>
              ))}
              {/* Enlaces a los temas completos del capítulo 4 */}
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-sky-300/70 bg-sky-50/30 px-3 py-2 dark:border-sky-800/60 dark:bg-sky-950/20">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 dark:text-sky-200">
                  <Orbit className="h-3.5 w-3.5" aria-hidden /> Los temas que lo desarrollan:
                </span>
                {TAREA5_PRIMER.ch4Links.map(id => {
                  const t = getCh4Topic(id)
                  if (!t) return null
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setView({ name: 'ch4-topic', topicId: t.id })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/60 bg-background px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-sky-400 hover:bg-sky-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:border-sky-800/60 dark:hover:bg-sky-950/40"
                      title={`Abrir el tema del capítulo 4: ${t.title}`}
                    >
                      <span className="font-mono text-[10px] text-sky-700 dark:text-sky-300">§{t.sectionId}</span>
                      <span>{t.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lista de problemas */}
      {total === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center">
          <ClipboardList className="mx-auto h-8 w-8 text-muted-foreground/50" aria-hidden />
          <div className="mt-3 text-sm font-semibold">Los problemas están en preparación</div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Los seis problemas de la tarea se están redactando. Vuelve a cargar en unos minutos.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {problems.map(p => {
            const e = progress[p.id]
            return (
              <Tarea5ProblemCard
                key={p.id}
                p={p}
                mastered={!!e?.mastered}
                hintsUsed={e?.hintsUsed ?? 0}
                hintsTotal={p.hints.length}
                derivUsed={Math.min(e?.derivationSteps ?? 0, p.derivation.steps.length)}
                derivTotal={p.derivation.steps.length}
                onOpen={() => setView({ name: 'tarea5-problem', problemId: p.id })}
              />
            )
          })}
        </div>
      )}

      {/* Guía de estudio de la tarea */}
      <div className="flex items-start gap-2.5 rounded-lg border border-sky-300/60 bg-sky-50/60 p-4 text-[13px] leading-6 text-muted-foreground dark:border-sky-800 dark:bg-sky-950/30">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden />
        <div>
          Plan sugerido para los días que quedan: <strong>4.39</strong> y <strong>4.41</strong> son los más directos (empieza ahí para
          asegurar puntos); <strong>4.43</strong> es higiene algebraica (hazlo con calma); <strong>4.46</strong> y <strong>4.48</strong>{' '}
          necesitan el espín — abre el <strong>repaso exprés</strong> de arriba primero; y <strong>4.53</strong> es el más formal:
          basta con dominar el «lema del operador». Los enunciados están <strong>parafraseados</strong>: contrástalos con tu libro
          (las páginas están en cada ficha) antes de resolver.
        </div>
      </div>
    </div>
  )
}

function Tarea5ProblemCard({ p, onOpen, mastered, hintsUsed, hintsTotal, derivUsed, derivTotal }: {
  p: Tarea5Problem
  onOpen: () => void
  mastered: boolean
  hintsUsed: number
  hintsTotal: number
  derivUsed: number
  derivTotal: number
}) {
  return (
    <Card className={cn('cursor-pointer transition-colors hover:border-sky-400',
      mastered && 'border-emerald-300/70 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/20')}>
      <button
        type="button"
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl"
        onClick={onOpen}
        aria-label={`Abrir el problema ${p.number}: ${p.title}`}
      >
        <CardContent className="flex items-start gap-3.5 p-4">
          <div className="flex w-[64px] shrink-0 flex-col items-center gap-1 rounded-lg border border-sky-200/60 bg-gradient-to-br from-sky-50/70 to-cyan-50/40 px-1.5 py-2 dark:border-sky-800/50 dark:from-sky-950/30 dark:to-cyan-950/10">
            <span className="font-mono text-[13px] font-bold text-sky-700 dark:text-sky-300">{p.number}</span>
            <DifficultyStars n={p.difficulty} />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {mastered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300" title="Marcado como «Ya sé resolverlo»">
                  <CheckCircle2 className="h-3 w-3" aria-hidden /> listo
                </span>
              )}
              {p.needsSpin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:bg-sky-900/60 dark:text-sky-300" title="Este problema usa espín: abre el repaso exprés de la lista">
                  <Sparkles className="h-3 w-3" aria-hidden /> usa espín
                </span>
              )}
              {hintsUsed > 0 && hintsTotal > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Pistas graduadas reveladas en este problema">
                  <Lightbulb className="h-3 w-3" aria-hidden /> {hintsUsed}/{hintsTotal} pistas
                </span>
              )}
              {derivUsed > 0 && derivTotal > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-900/60 dark:text-violet-300" title="Pasos de la solución guiada revelados">
                  <Footprints className="h-3 w-3" aria-hidden /> {derivUsed}/{derivTotal} solución
                </span>
              )}
            </div>
            <div className="font-semibold leading-snug">{p.title}</div>
            <div className="line-clamp-2 text-xs leading-5 text-muted-foreground">{p.tagline}</div>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {p.topics.slice(0, 4).map(t => (
                <span key={t} className="rounded-full border border-border/60 bg-muted/40 px-2 py-0.5 text-[9.5px] text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>
          <div className="flex w-[92px] shrink-0 flex-col items-end gap-1 text-right">
            <span className="text-[9px] leading-3 text-muted-foreground">libro 1.ª ed.</span>
            <span className="font-mono text-[10px] text-muted-foreground">p. ≈ {p.bookPage}</span>
            <span className="text-[9px] leading-3 text-muted-foreground">solucionario 2.ª ed.</span>
            <span className="font-mono text-[10px] text-muted-foreground">{p.solutionManual.problemNumber} · p. ≈ {p.solutionManual.page}</span>
          </div>
          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        </CardContent>
      </button>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DETALLE — la ficha completa de un problema
// ─────────────────────────────────────────────────────────────────────────────

export function Tarea5Detail({ problemId }: { problemId: string }) {
  const { setView } = useUI()
  const p = getTarea5Problem(problemId)
  const { progress, setHintsUsed, toggleMastered } = useTarea5Progress()
  const mastered = p ? !!progress[p.id]?.mastered : false
  const [flashHint, setFlashHint] = useState<number | null>(null)

  // Registrar la visita para «Visto recientemente» (panel de inicio).
  useEffect(() => {
    if (p) recordView({ type: 'tarea5-problem', id: p.id, title: `${p.number} · ${p.title}`, sectionId: p.number })
  }, [problemId])

  if (!p) {
    return (
      <div className="rounded-lg border border-border bg-muted/30 p-8 text-center">
        <div className="text-lg font-semibold">Problema no encontrado</div>
        <p className="mt-1 text-sm text-muted-foreground">El problema solicitado no existe en la Tarea 5.</p>
      </div>
    )
  }

  // Anterior / siguiente dentro de la tarea.
  const sorted = [...TAREA5_PROBLEMS].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex(x => x.id === p.id)
  const prev = idx > 0 ? sorted[idx - 1] : null
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null

  // Prerrequisitos: temas del capítulo 4 que conviene dominar antes.
  const prereqs = (p.ch4Prerequisites ?? [])
    .map(id => getCh4Topic(id))
    .filter((x): x is NonNullable<typeof x> => !!x)

  // Puentes con el capítulo 2.
  const ch2 = p.ch2Connections ?? []

  // Lleva a la pista que ataca una pregunta de examen.
  const goToHint = (hintIndex: number) => {
    const revealed = progress[p.id]?.hintsUsed ?? 0
    if (revealed <= hintIndex) setHintsUsed(p.id, hintIndex + 1)
    setFlashHint(hintIndex)
    window.setTimeout(() => {
      document.getElementById(`t5-pista-${hintIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 90)
    window.setTimeout(() => setFlashHint(f => (f === hintIndex ? null : f)), 2600)
  }

  return (
    <div className="space-y-5">
      {/* Cabecera */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => setView({ name: 'tarea5' })}
            className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
            title="Volver a la lista de la Tarea 5"
            aria-label="Volver a la lista de la Tarea 5"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-base font-bold text-sky-700 dark:text-sky-300">Problema {p.number}</span>
              <span>·</span>
              <span>Tarea 5 · entrega {TAREA5_META.dueLabel}</span>
              <span>·</span>
              <span>dificultad</span>
              <DifficultyStars n={p.difficulty} />
            </div>
            <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{p.title}</h1>
            <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">
              {p.tagline}
              {' '}· <span className="whitespace-nowrap">libro 1.ª ed. p. ≈ {p.bookPage}</span>
              {' '}· <span className="whitespace-nowrap">en tu solucionario: <strong>{p.solutionManual.problemNumber}</strong>, p. ≈ {p.solutionManual.page}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleMastered(p.id)}
          aria-pressed={mastered}
          className={cn('inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
            mastered
              ? 'border-emerald-400 bg-emerald-100 text-emerald-800 shadow-sm dark:border-emerald-700 dark:bg-emerald-900 dark:text-emerald-100'
              : 'border-border text-muted-foreground hover:border-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-300')}
          title={mastered ? 'Quitar la marca «Ya sé resolverlo»' : 'Márcalo cuando puedas reproducir la solución completa sin mirar'}
        >
          <Star className={cn('h-4 w-4', mastered && 'fill-current')} aria-hidden />
          {mastered ? '¡Ya sé resolverlo!' : 'Ya sé resolverlo'}
        </button>
      </div>

      {/* Aviso: este problema usa espín */}
      {p.needsSpin && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-sky-300/70 bg-sky-50/40 px-3 py-2 text-xs dark:border-sky-800/60 dark:bg-sky-950/20">
          <span className="inline-flex items-center gap-1.5 font-semibold text-sky-800 dark:text-sky-200">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Este problema usa espín:
          </span>
          <span className="text-muted-foreground">aún no lo has visto en clase —</span>
          <button
            type="button"
            onClick={() => setView({ name: 'tarea5' })}
            className="inline-flex items-center gap-1 font-semibold text-sky-700 underline decoration-dotted underline-offset-2 transition-colors hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:text-sky-300 dark:hover:text-sky-100"
          >
            abre el repaso exprés <ArrowRight className="h-3 w-3" aria-hidden />
          </button>
        </div>
      )}

      {/* El enunciado */}
      <Card className="border-sky-300/60 bg-gradient-to-br from-sky-50/50 to-cyan-50/30 dark:border-sky-800/60 dark:from-sky-950/20 dark:to-cyan-950/10">
        <CardContent className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-sky-200/60 pb-3 dark:border-sky-800/50">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
              <BookMarked className="h-4 w-4" aria-hidden /> El enunciado
            </div>
            <span className="text-[10px] text-muted-foreground">parafraseado — contrástalo con tu libro (p. ≈ {p.bookPage})</span>
          </div>
          <div className="space-y-2.5">
            {p.statement.map((block, i) => <BookMarkdown key={i} text={block} />)}
          </div>
        </CardContent>
      </Card>

      {/* Prerrequisitos + puentes */}
      {(prereqs.length > 0 || ch2.length > 0) && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-sky-300/70 bg-sky-50/30 px-3 py-2 text-xs dark:border-sky-800/60 dark:bg-sky-950/20">
          <span className="inline-flex items-center gap-1.5 font-semibold text-sky-800 dark:text-sky-200">
            <Link2 className="h-3.5 w-3.5" aria-hidden /> Antes te conviene:
          </span>
          {prereqs.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setView({ name: 'ch4-topic', topicId: t.id })}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-sky-400 hover:bg-sky-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:border-sky-800/60 dark:hover:bg-sky-950/40"
              title={`Abrir el tema del capítulo 4: ${t.title}`}
            >
              <span className="font-mono text-[10px] text-sky-700 dark:text-sky-300">§{t.sectionId}</span>
              <span>{t.title}</span>
            </button>
          ))}
          {ch2.map(c => {
            const pot = BOOK_POTENTIALS.find(x => x.sectionId === c.sectionId)
            if (!pot) return null
            return (
              <button
                key={c.sectionId}
                type="button"
                onClick={() => setView({ name: 'book-potential', potentialId: pot.id })}
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-teal-400 hover:bg-teal-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/50 dark:border-teal-800/60 dark:hover:bg-teal-950/40"
                title={`Abrir el potencial del libro: ${pot.title} — ${c.note}`}
              >
                <span className="font-mono text-[10px] text-teal-700 dark:text-teal-300">§{c.sectionId}</span>
                <span>{pot.title}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* Por qué está en la tarea */}
      <Card className="border-sky-300/60 bg-gradient-to-br from-sky-50/50 to-cyan-50/30 dark:border-sky-800/60 dark:from-sky-950/20 dark:to-cyan-950/10">
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-sky-200/60 pb-3 dark:border-sky-800/50">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
              <Lightbulb className="h-4 w-4" aria-hidden /> Por qué está en la tarea
            </div>
            <span className="text-[10px] text-muted-foreground">qué evalúa y cómo se defiende en el oral</span>
          </div>
          <BookMarkdown text={p.vignette} />
        </CardContent>
      </Card>

      {/* Solución guiada */}
      <T5DerivationSection p={p} />

      {/* Resultados clave */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden /> Resultados clave
          </div>
          <span className="text-[10px] text-muted-foreground">lo que hay que saber escribir en la entrega</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {p.keyResults.map((kr, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.2) }}
              className="min-w-0 rounded-lg border border-border bg-card p-3.5"
            >
              <div className="text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">{kr.label}</div>
              <div className="mt-1.5 overflow-x-auto py-0.5 text-center">
                <BlockMath math={kr.latex} />
              </div>
              {kr.note && <div className="mt-1.5 border-t border-border/50 pt-1.5 text-[11.5px] leading-5 text-muted-foreground">{kr.note}</div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Respuesta final (solucionario) */}
      <Card className="border-emerald-300/60 bg-gradient-to-br from-emerald-50/40 to-teal-50/30 dark:border-emerald-800/60 dark:from-emerald-950/20 dark:to-teal-950/10">
        <CardContent className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-emerald-200/60 pb-3 dark:border-emerald-800/50">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              <BadgeCheck className="h-4 w-4" aria-hidden /> Respuesta final
            </div>
            <span className="text-[10px] text-muted-foreground">
              solucionario: problema {p.solutionManual.problemNumber} (2.ª ed.), p. ≈ {p.solutionManual.page}
            </span>
          </div>
          <BookMarkdown text={p.finalAnswer.answer} />
          {p.finalAnswer.note && (
            <p className="border-t border-emerald-200/50 pt-2 text-[11.5px] leading-5 text-muted-foreground dark:border-emerald-800/40">
              {p.finalAnswer.note}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Pistas graduadas */}
      <T5HintsSection p={p} flash={flashHint} />

      {/* Preguntas de examen */}
      <T5ExamQuestionsSection p={p} onGoToHint={goToHint} />

      {/* Errores comunes */}
      <Card className="border-rose-300/50 dark:border-rose-800/50">
        <CardContent className="space-y-2.5 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
              <XCircle className="h-4 w-4" aria-hidden /> Errores comunes
            </div>
            <span className="text-[10px] text-muted-foreground">lo que cuesta puntos en este problema</span>
          </div>
          <ul className="space-y-2">
            {p.commonMistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-2.5 rounded-lg border border-rose-200/60 bg-rose-50/40 p-2.5 dark:border-rose-900/40 dark:bg-rose-950/20">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" aria-hidden />
                <BookMarkdown text={m} className="text-[13px] leading-6" />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Guía de uso */}
      <div className="flex items-start gap-2.5 rounded-lg border border-sky-300/60 bg-sky-50/60 p-4 text-[13px] leading-6 text-muted-foreground dark:border-sky-800 dark:bg-sky-950/30">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden />
        <div>
          Forma de trabajo: intenta cada paso de la <strong>solución guiada</strong> con lápiz y papel antes de
          revelarlo; pide una <strong>pista</strong> solo cuando tu intento se haya atascado de verdad; despliega la{' '}
          <strong>aplicación paso a paso</strong> para ver la técnica aplicada a este problema; y marca{' '}
          <strong>«Ya sé resolverlo»</strong> cuando la solución completa salga sin mirar. Todo tu progreso
          (pasos, pistas, preguntas y dominio) se guarda en este navegador.
        </div>
      </div>

      {/* Anterior / siguiente */}
      <div className="flex items-stretch justify-between gap-3 pt-1">
        {prev ? (
          <button
            type="button"
            onClick={() => setView({ name: 'tarea5-problem', problemId: prev.id })}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">Anterior · {prev.number}</div>
              <div className="truncate text-sm font-medium">{prev.title}</div>
            </div>
          </button>
        ) : <div className="flex-1" />}
        {next ? (
          <button
            type="button"
            onClick={() => setView({ name: 'tarea5-problem', problemId: next.id })}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-lg border border-border p-3 text-right transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">Siguiente · {next.number}</div>
              <div className="truncate text-sm font-medium">{next.title}</div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
          </button>
        ) : <div className="flex-1" />}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SOLUCIÓN GUIADA — stepper paso a paso persistido (localStorage).
// ─────────────────────────────────────────────────────────────────────────────

function T5DerivationSection({ p }: { p: Tarea5Problem }) {
  const { progress, setDerivationSteps } = useTarea5Progress()
  const total = p.derivation.steps.length
  const shown = Math.min(progress[p.id]?.derivationSteps ?? 0, total)
  const done = shown >= total

  return (
    <div className="overflow-hidden rounded-xl border border-sky-300/60 bg-gradient-to-b from-sky-50/30 to-transparent dark:border-sky-800/70 dark:from-sky-950/20">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/60 px-4 py-3 dark:border-sky-800/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-sky-800 dark:text-sky-200">
          <Footprints className="h-4 w-4" aria-hidden /> Solución guiada
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-mono" aria-live="polite">{shown}/{total}</span>
          {shown > 0 && (
            <button
              type="button"
              onClick={() => setDerivationSteps(p.id, 0)}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
              title="Ocultar todos los pasos y empezar de nuevo"
            >
              <RotateCcw className="h-3 w-3" aria-hidden /> reiniciar
            </button>
          )}
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="h-0.5 w-full bg-border/40" role="presentation">
        <div
          className="h-full bg-sky-400 transition-all duration-300"
          style={{ width: `${total > 0 ? (shown / total) * 100 : 0}%` }}
        />
      </div>

      <div className="space-y-2.5 px-4 py-3.5">
        <p className="text-[12.5px] leading-5 text-muted-foreground">{p.derivation.intro}</p>

        {/* Pasos en línea de tiempo */}
        <ol className="space-y-2">
          {p.derivation.steps.slice(0, shown).map((s, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2.5"
            >
              <div className="flex flex-col items-center pt-1" aria-hidden>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-[10px] font-bold tabular-nums text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
                  {j + 1}
                </span>
                {(j < shown - 1 || !done) && (
                  <span className={cn('mt-1 w-px flex-1',
                    j < shown - 1 ? 'bg-border' : 'bg-gradient-to-b from-border/80 to-transparent')} />
                )}
              </div>
              <div className="min-w-0 flex-1 rounded-md border border-border/60 bg-card p-2.5 transition-colors hover:border-foreground/20">
                <div className="mb-1 text-[12px] font-semibold leading-4">{s.title}</div>
                <BookMarkdown text={s.text} className="text-[13px] leading-6" />
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Control de revelado */}
        {!done ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDerivationSteps(p.id, Math.min(shown + 1, total))}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/70 bg-sky-50/60 px-3 py-1.5 text-[11px] font-semibold text-sky-800 transition-all hover:border-sky-500 hover:bg-sky-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:border-sky-800/60 dark:bg-sky-950/30 dark:text-sky-200 dark:hover:bg-sky-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total} de la solución`}
            >
              Siguiente paso ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setDerivationSteps(p.id, total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
            >
              mostrar todos
            </button>
          </div>
        ) : (
          <p className="flex items-center gap-1.5 rounded-md border border-emerald-200/60 bg-emerald-50/30 px-2.5 py-1.5 text-[11.5px] leading-5 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Solución completa — reprodúcela con lápiz y papel antes de darla por dominada.
          </p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PISTAS GRADUADAS — escalera con 5 clases (reconocer → plantear → técnica →
// interpretar → verificar). Mismos estilos de clase que ch4/potenciales.
// ─────────────────────────────────────────────────────────────────────────────

const T5_HINT_STYLES: Record<PotentialHintKind, {
  icon: typeof Compass
  border: string
  chip: string
  iconColor: string
  bar: string
  short: string
}> = {
  reconocimiento: {
    icon: Compass,
    border: 'border-l-amber-400',
    chip: 'bg-amber-100 dark:bg-amber-900/50',
    iconColor: 'text-amber-600 dark:text-amber-300',
    bar: 'bg-amber-400',
    short: 'Reconocer',
  },
  planteamiento: {
    icon: PenLine,
    border: 'border-l-violet-400',
    chip: 'bg-violet-100 dark:bg-violet-900/50',
    iconColor: 'text-violet-600 dark:text-violet-300',
    bar: 'bg-violet-400',
    short: 'Plantear',
  },
  tecnica: {
    icon: Wrench,
    border: 'border-l-teal-400',
    chip: 'bg-teal-100 dark:bg-teal-900/50',
    iconColor: 'text-teal-600 dark:text-teal-300',
    bar: 'bg-teal-400',
    short: 'Técnica',
  },
  interpretacion: {
    icon: Eye,
    border: 'border-l-rose-400',
    chip: 'bg-rose-100 dark:bg-rose-900/50',
    iconColor: 'text-rose-600 dark:text-rose-300',
    bar: 'bg-rose-400',
    short: 'Interpretar',
  },
  verificacion: {
    icon: BadgeCheck,
    border: 'border-l-emerald-400',
    chip: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    bar: 'bg-emerald-400',
    short: 'Verificar',
  },
}

function T5HintsSection({ p, flash }: { p: Tarea5Problem; flash: number | null }) {
  const { progress, setHintsUsed } = useTarea5Progress()
  const revealed = progress[p.id]?.hintsUsed ?? 0
  const total = p.hints.length
  const allRevealed = revealed >= total

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-amber-300/60 bg-gradient-to-b from-amber-50/30 to-transparent dark:border-amber-800/70 dark:from-amber-950/20">
        {/* Cabecera */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 px-4 py-3 dark:border-amber-800/60">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
            <Lightbulb className="h-4 w-4" aria-hidden /> Pistas graduadas
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="font-mono" aria-live="polite">{revealed}/{total}</span>
            {revealed > 0 && (
              <button
                type="button"
                onClick={() => setHintsUsed(p.id, 0)}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
                title="Ocultar todas las pistas y empezar de nuevo"
              >
                <RotateCcw className="h-3 w-3" aria-hidden /> reiniciar
              </button>
            )}
          </div>
        </div>

        {/* Filosofía */}
        <p className="px-4 py-2.5 text-[12.5px] leading-5 text-muted-foreground">
          La escalera completa de este problema: <strong>reconoce</strong> la situación → <strong>plántalo</strong>{' '}
          (objetos y condiciones) → aplica la <strong>técnica</strong> → <strong>interpreta</strong> el resultado →{' '}
          <strong>verifica</strong>. Cada pista trae además su <strong>aplicación paso a paso</strong>:
          despliégala solo cuando tu propio intento se haya atascado de verdad.
        </p>

        {/* Peldaños */}
        <div className="space-y-2 px-4 pb-4">
          {p.hints.map((h, i) => {
            const meta = T5_HINT_STYLES[h.kind]
            const Icon = meta.icon
            if (i < revealed) {
              return (
                <motion.div
                  key={h.id}
                  id={`t5-pista-${i}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn('rounded-lg border border-l-[3px] bg-card p-3 transition-shadow duration-500', meta.border,
                    flash === i && 'ring-2 ring-rose-400/80 ring-offset-2 ring-offset-background')}
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full', meta.chip)}>
                      <Icon className={cn('h-3 w-3', meta.iconColor)} aria-hidden />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      Pista {i + 1} · {meta.short}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-foreground/90">{h.title}</span>
                    {h.application && (
                      <span className="shrink-0 font-mono text-[9.5px] text-muted-foreground/70" title="Pasos de la aplicación de esta pista">
                        +{h.application.steps.length} pasos
                      </span>
                    )}
                  </div>
                  <BookMarkdown text={h.text} />
                  {h.application && (
                    <T5HintApplication problemId={p.id} hintIndex={i} app={h.application} meta={meta} />
                  )}
                </motion.div>
              )
            }
            if (i === revealed) {
              return (
                <button
                  key={h.id}
                  id={`t5-pista-${i}`}
                  type="button"
                  onClick={() => setHintsUsed(p.id, i + 1)}
                  className="group flex w-full items-center gap-3 rounded-lg border border-dashed border-amber-400/70 bg-amber-50/30 p-3 text-left transition-colors hover:border-amber-500 hover:bg-amber-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:bg-amber-950/20 dark:hover:bg-amber-950/40"
                  aria-label={`Mostrar pista ${i + 1} de ${total}: ${meta.short}`}
                >
                  <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full', meta.chip)}>
                    <Icon className={cn('h-4 w-4', meta.iconColor)} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-amber-900 dark:text-amber-100">
                      Mostrar pista {i + 1} · {meta.short}
                    </span>
                    <span className="block text-[11px] leading-4 text-muted-foreground">
                      {POTENTIAL_KIND_META[h.kind].description}
                    </span>
                  </span>
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:scale-110" aria-hidden />
                </button>
              )
            }
            return (
              <div
                key={h.id}
                id={`t5-pista-${i}`}
                className="flex items-center gap-3 rounded-lg border border-dashed border-border/60 bg-muted/20 p-3 opacity-60"
                aria-label={`Pista ${i + 1} de ${total} (bloqueada)`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                </span>
                <span className="text-[13px] font-medium text-muted-foreground">
                  Pista {i + 1} · {i === revealed + 1 ? meta.short : '?????'}
                </span>
              </div>
            )
          })}

          {allRevealed && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-300/50 bg-emerald-50/30 px-3 py-2 text-[12.5px] text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
              Toda la escalera está a la vista: cierra la ficha, reproduce la solución con lápiz y papel y{' '}
              <strong>marca «Ya sé resolverlo»</strong> cuando salga sin mirar.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APLICACIÓN de una pista a ESTE problema: stepper persistido por
// (problemId, hintIndex) — réplica del patrón ch4/potenciales.
// ─────────────────────────────────────────────────────────────────────────────

function T5HintApplication({ problemId, hintIndex, app, meta }: {
  problemId: string
  hintIndex: number
  app: NonNullable<PotentialHint['application']>
  meta: (typeof T5_HINT_STYLES)[PotentialHintKind]
}) {
  const { progress, setAppSteps } = useTarea5Progress()
  const [open, setOpen] = useState(false)
  const total = app.steps.length
  const shown = Math.min(progress[problemId]?.appSteps?.[hintIndex] ?? 0, total)
  const done = shown >= total
  const KindIcon = meta.icon
  const showStep = (n: number | ((prev: number) => number)) =>
    setAppSteps(problemId, hintIndex, prev => Math.min(typeof n === 'function' ? n(prev) : n, total))

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => { setOpen(true); if (shown === 0) showStep(1) }}
        className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/30 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
        aria-expanded={false}
        aria-label={`Desplegar la aplicación de la pista ${hintIndex + 1} a este problema, ${total} pasos`}
      >
        <PlayCircle className="h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden />
        Aplicación a este problema · {total} pasos
        {shown > 0 && <span className="font-mono tabular-nums">({shown}/{total})</span>}
        <ChevronDown className="h-3 w-3" aria-hidden />
      </button>
    )
  }

  return (
    <div className={cn('mt-2.5 overflow-hidden rounded-lg border border-l-[3px] bg-muted/20', meta.border)}>
      {/* Cabecera del desplegable */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-border/60 px-3 py-2">
        <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
          <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full', meta.chip)}>
            <KindIcon className={cn('h-2.5 w-2.5', meta.iconColor)} aria-hidden />
          </span>
          <span className="truncate">Aplicación de la pista {hintIndex + 1} · {meta.short}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[10px] tabular-nums text-muted-foreground" aria-live="polite">
            {shown}/{total}
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
            aria-label="Plegar la aplicación"
          >
            <ChevronUp className="h-3 w-3" aria-hidden /> plegar
          </button>
        </div>
      </div>

      {/* Barra de progreso de los pasos */}
      <div className="h-0.5 w-full bg-border/40" role="presentation">
        <div
          className={cn('h-full transition-all duration-300', meta.bar)}
          style={{ width: `${total > 0 ? (shown / total) * 100 : 0}%` }}
        />
      </div>

      {/* Intro puente + pasos en línea de tiempo */}
      <div className="space-y-2.5 px-3 py-3">
        {app.intro && (
          <p className="text-[12.5px] leading-6 text-muted-foreground">{app.intro}</p>
        )}
        <ol className="space-y-2">
          {app.steps.slice(0, shown).map((s, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2.5"
            >
              <div className="flex flex-col items-center pt-1" aria-hidden>
                <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold tabular-nums', meta.chip, meta.iconColor)}>
                  {j + 1}
                </span>
                {(j < shown - 1 || !done) && (
                  <span className={cn('mt-1 w-px flex-1',
                    j < shown - 1 ? 'bg-border' : 'bg-gradient-to-b from-border/80 to-transparent')} />
                )}
              </div>
              <div className="min-w-0 flex-1 rounded-md border border-border/60 bg-card p-2.5 transition-colors hover:border-foreground/20">
                <div className="mb-1 text-[12px] font-semibold leading-4">{s.title}</div>
                <BookMarkdown text={s.text} className="text-[13px] leading-6" />
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Control de revelado: un paso cada vez */}
        {!done ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => showStep(prev => prev + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-50/60 px-3 py-1.5 text-[11px] font-semibold text-amber-800 transition-all hover:border-amber-500 hover:bg-amber-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total}`}
            >
              Siguiente paso ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"
            >
              mostrar todos
            </button>
          </div>
        ) : (
          <p className="flex items-center gap-1.5 rounded-md border border-emerald-200/60 bg-emerald-50/30 px-2.5 py-1.5 text-[11.5px] leading-5 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Aplicación completa — ahora reproduce estos pasos con lápiz y papel antes de pasar a la siguiente pista.
          </p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTAS DE EXAMEN — checklist persistido + enlace a la pista.
// ─────────────────────────────────────────────────────────────────────────────

function T5ExamQuestionsSection({ p, onGoToHint }: { p: Tarea5Problem; onGoToHint: (hintIndex: number) => void }) {
  const { progress, toggleQuestion } = useTarea5Progress()
  const doneSet = new Set(progress[p.id]?.questionsDone ?? [])
  const done = p.examQuestions.filter(q => doneSet.has(q.id)).length

  return (
    <Card>
      <CardContent className="space-y-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
            <GraduationCap className="h-4 w-4" aria-hidden /> Preguntas para defender la entrega
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
            {done}/{p.examQuestions.length} listas
          </span>
        </div>
        <p className="text-[12px] leading-5 text-muted-foreground">
          Marca cada pregunta cuando sepas responderla de principio a fin — el enlace «pista» lleva directo a la
          pista que enseña a atacarla (suele caer al defender la tarea en el oral).
        </p>
        <ul className="space-y-2">
          {p.examQuestions.map((q, i) => {
            const domId = `${p.id}-q-${q.id}`
            const hintTarget = q.hintIndex !== undefined && q.hintIndex >= 0 && q.hintIndex < p.hints.length ? q.hintIndex : null
            return (
              <li
                key={q.id}
                className={cn('flex items-start gap-2.5 rounded-lg border p-3 transition-colors',
                  doneSet.has(q.id)
                    ? 'border-emerald-300/60 bg-emerald-50/30 dark:border-emerald-800/50 dark:bg-emerald-950/20'
                    : 'border-border bg-card hover:border-sky-300/60')}
              >
                <Checkbox
                  id={domId}
                  checked={doneSet.has(q.id)}
                  onCheckedChange={() => toggleQuestion(p.id, q.id)}
                  className="mt-1"
                  aria-label={`Pregunta ${i + 1}: ${q.q.replace(/\$[^$]*\$/g, '…')}`}
                />
                <label htmlFor={domId} className="min-w-0 flex-1 cursor-pointer">
                  <BookMarkdown text={q.q} className={cn('text-[13.5px] leading-6', doneSet.has(q.id) && 'opacity-60')} />
                </label>
                {hintTarget !== null && (
                  <button
                    type="button"
                    onClick={() => onGoToHint(hintTarget)}
                    className="mt-0.5 shrink-0 whitespace-nowrap rounded-full border border-dashed border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:border-amber-400 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:hover:text-amber-300"
                    title={`Ir a la pista ${hintTarget + 1}, que ataca esta pregunta`}
                  >
                    → pista {hintTarget + 1}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
