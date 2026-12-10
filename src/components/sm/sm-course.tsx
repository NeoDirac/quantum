'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM COURSE — el inicio del curso «Física Estadística · Prof. Eduardo Ludeña».
// ════════════════════════════════════════════════════════════════════════════
// La vista de entrada de la asignatura: el curso completo (26 clases, una por
// NOTA del profesor con su numeración y título originales SIEMPRE conservados)
// agrupado por LOTES de recepción (las unidades del curso). Cada clase abre el
// LECTOR DE CLASES (sm-lesson). Hereda del viejo SmTopicsList el panel de
// progreso con anillo y contadores (persistidos en localStorage vía
// sm-progress) y el patrón de tarjeta con figura, badge de nota y dificultad.
// El curso está COMPLETO: los tres lotes con su ficha base y enriquecimiento
// de primera clase fusionados. Acento visual: ámbar.

import { useMemo } from 'react'
import { useUI } from '@/lib/store'
import { SM_LESSONS, SM_UNITS, SM_LOTE_LABELS } from '@/data/sm-lessons'
import type { SmLesson } from '@/data/sm-lessons'
import { useSmProgress } from '@/lib/sm-progress'
import { SmFigureGraph } from '@/components/sm/sm-figure'
import { hasSmVisual } from '@/components/sm/sm-visuals'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  NotebookPen, ChevronRight, Star, CheckCircle2, Lightbulb, RotateCcw,
  Activity, BadgeCheck, Footprints, Layers, Hourglass, Thermometer, Clapperboard,
} from 'lucide-react'

// Estrellas de dificultad técnica (1–3), convención de puntos.
function DifficultyStars({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400" title={`Dificultad técnica: ${n} de 3`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden />)}
    </span>
  )
}

export function SmCourseView() {
  const { setView } = useUI()
  const { progress, masteredCount, startedCount, clearAll } = useSmProgress()

  const lessons = useMemo(() => [...SM_LESSONS].sort((a, b) => a.order - b.order), [])

  const entries = Object.values(progress).filter(Boolean)
  const totalHintsUsed = entries.reduce((s, e) => s + (e?.hintsUsed ?? 0), 0)
  const totalDerivSteps = entries.reduce((s, e) => s + (e?.derivationSteps ?? 0), 0)

  const total = lessons.length
  const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <NotebookPen className="h-6 w-6 text-amber-600 dark:text-amber-400" /> Física Estadística — Clases del curso
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-50/70 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300">
            <Thermometer className="h-3 w-3" aria-hidden /> Apuntes de clase · Prof. Eduardo Ludeña
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {total} clases · Notas 13–32 · 3 lotes de recepción
          </span>
        </div>
        <p className="text-muted-foreground">
          Cada clase es una <strong>nota del profesor</strong> con su numeración y título originales conservados
          (Nota 13, 13p, 13pp, 14… 32), ordenada como el curso y agrupada por <strong>lotes de recepción</strong>.
          Los tres lotes están completos: teoría, derivaciones, ejemplos resueltos y ejercicios en cada clase.
          Método de estudio: leer la <strong>motivación</strong>, reproducir el{' '}
          <strong>montaje</strong> y la <strong>derivación guiada</strong> con lápiz y papel, y solo después
          pedir <strong>pistas</strong>.
        </p>
      </header>

      {/* Panel de progreso */}
      <div className="space-y-3 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <svg viewBox="0 0 44 44" className="absolute inset-0 h-12 w-12 -rotate-90" aria-hidden>
                <circle cx="22" cy="22" r="19" fill="none" strokeWidth="4" className="stroke-muted" />
                <circle
                  cx="22" cy="22" r="19" fill="none" strokeWidth="4" strokeLinecap="round"
                  className="stroke-amber-500 transition-all duration-500"
                  strokeDasharray={2 * Math.PI * 19}
                  strokeDashoffset={2 * Math.PI * 19 * (1 - (total > 0 ? masteredCount / total : 0))}
                />
              </svg>
              <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">{pct}%</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden />
                {masteredCount} / {total} clases dominadas
              </div>
              <div className="text-[11px] text-muted-foreground">
                Marca «Dominada» cuando puedas reproducir la derivación de la clase sin mirar — se guarda en este navegador
              </div>
            </div>
          </div>
          {(masteredCount > 0 || startedCount > 0) && (
            <button
              type="button"
              onClick={() => { if (confirm(`¿Reiniciar el progreso de las ${total} clases? Se borrarán pasos, pistas, preguntas, ejercicios y dominios.`)) clearAll() }}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-transparent bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:from-amber-700 hover:to-orange-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 sm:ml-auto"
              title="Borrar pasos, pistas, preguntas, ejercicios y dominios de todas las clases"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reiniciar progreso
            </button>
          )}
        </div>

        {/* Tira de estadísticas */}
        <div className="grid grid-cols-3 gap-2 border-t border-border/60 pt-3">
          <div title="Clases con actividad (pasos, pistas o preguntas)" className="flex items-center gap-2.5 rounded-lg bg-amber-50/60 px-3 py-2 transition-colors hover:bg-amber-100/70 dark:bg-amber-950/20 dark:hover:bg-amber-950/40">
            <Activity className="h-4 w-4 shrink-0 text-amber-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-amber-700 dark:text-amber-300">{startedCount}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">iniciadas</div>
            </div>
          </div>
          <div title="Pistas graduadas reveladas entre todas las clases" className="flex items-center gap-2.5 rounded-lg bg-orange-50/60 px-3 py-2 transition-colors hover:bg-orange-100/70 dark:bg-orange-950/20 dark:hover:bg-orange-950/40">
            <Lightbulb className="h-4 w-4 shrink-0 text-orange-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-orange-700 dark:text-orange-300">{totalHintsUsed}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pistas reveladas</div>
            </div>
          </div>
          <div title="Pasos de derivación guiada revelados en total" className="flex items-center gap-2.5 rounded-lg bg-violet-50/60 px-3 py-2 transition-colors hover:bg-violet-100/70 dark:bg-violet-950/20 dark:hover:bg-violet-950/40">
            <Footprints className="h-4 w-4 shrink-0 text-violet-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-violet-700 dark:text-violet-300">{totalDerivSteps}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pasos de derivación</div>
            </div>
          </div>
        </div>
      </div>

      {/* Clases agrupadas por lote (las unidades del curso) */}
      <div className="space-y-6">
        {SM_UNITS.map(unit => {
          const group = lessons.filter(l => l.lote === unit.lote)
          if (group.length === 0) return null
          const masteredInGroup = group.filter(l => progress[l.id]?.mastered).length
          const stubsInGroup = group.filter(l => isStub(l)).length
          return (
            <section key={unit.lote} className="space-y-2.5" aria-label={SM_LOTE_LABELS[unit.lote]}>
              {/* Tarjeta de unidad */}
              <div className="rounded-xl border border-amber-200/60 bg-gradient-to-r from-amber-50/60 to-transparent p-4 dark:border-amber-800/50 dark:from-amber-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                    <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden /> {unit.label}
                  </h2>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {group.length} clases · {masteredInGroup} dominada{masteredInGroup === 1 ? '' : 's'}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-semibold leading-snug">{unit.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{unit.subtitle}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {unit.notas}
                  </span>
                  {stubsInGroup > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      <Hourglass className="h-3 w-3" aria-hidden /> {stubsInGroup} en incorporación
                    </span>
                  )}
                </div>
              </div>

              {/* Tarjetas de clase del lote */}
              <div className="grid gap-3">
                {group.map((l, i) => {
                  const e = progress[l.id]
                  return (
                    <motion.div
                      key={l.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.2) }}
                    >
                      <SmLessonCard
                        l={l}
                        mastered={!!e?.mastered}
                        hintsUsed={e?.hintsUsed ?? 0}
                        derivUsed={Math.min(e?.derivationSteps ?? 0, l.derivation.steps.length)}
                        onOpen={() => setView({ name: 'sm-lesson', lessonId: l.id })}
                      />
                    </motion.div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

/** Un stub (clase sin cuerpo todavía): solo cabecera registrada. */
function isStub(l: SmLesson): boolean {
  return l.setup.length === 0 && l.hints.length === 0
}

function SmLessonCard({ l, onOpen, mastered, hintsUsed, derivUsed }: {
  l: SmLesson
  onOpen: () => void
  mastered: boolean
  hintsUsed: number
  derivUsed: number
}) {
  const stub = isStub(l)
  const hintsTotal = l.hints.length
  const derivTotal = l.derivation.steps.length
  return (
    <Card className={cn('cursor-pointer transition-colors hover:border-amber-400',
      stub && 'border-dashed opacity-80',
      mastered && 'border-emerald-300/70 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/20')}>
      <button
        type="button"
        className="w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        onClick={onOpen}
        aria-label={`Abrir la clase ${l.nota}: ${l.title}`}
      >
        <CardContent className="flex items-start gap-3.5 p-4">
          <div
            className="w-[104px] shrink-0 rounded-lg border border-amber-200/60 bg-gradient-to-br from-amber-50/70 to-amber-100/40 p-1.5 dark:border-amber-800/50 dark:from-amber-950/30 dark:to-amber-900/10"
            aria-hidden
          >
            <SmFigureGraph type={l.figure} />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="font-mono text-[10px]">{l.nota}</Badge>
              <DifficultyStars n={l.difficulty} />
              {stub && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground" title="La clase completa llega con la ola de contenido de su nota">
                  <Hourglass className="h-3 w-3" aria-hidden /> en incorporación
                </span>
              )}
              {!stub && hasSmVisual(l.id) && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Esta clase trae una visualización interactiva: mueve los controles y mira la física en vivo">
                  <Clapperboard className="h-3 w-3" aria-hidden /> interactiva
                </span>
              )}
              {mastered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300" title="Marcada como «Dominada»">
                  <CheckCircle2 className="h-3 w-3" aria-hidden /> dominada
                </span>
              )}
              {!stub && hintsUsed > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Pistas graduadas reveladas en esta clase">
                  <Lightbulb className="h-3 w-3" aria-hidden /> {hintsUsed}/{hintsTotal} pistas
                </span>
              )}
              {!stub && derivUsed > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-900/60 dark:text-violet-300" title="Pasos de la derivación guiada revelados">
                  <Footprints className="h-3 w-3" aria-hidden /> {derivUsed}/{derivTotal} derivación
                </span>
              )}
            </div>
            <div className="font-semibold leading-snug">{l.title}</div>
            <div className="truncate text-[11px] italic text-muted-foreground/80">{l.originalTitle}</div>
            <div className={cn('text-xs leading-5 text-muted-foreground', !stub && 'line-clamp-2')}>{l.tagline}</div>
          </div>
          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        </CardContent>
      </button>
    </Card>
  )
}
