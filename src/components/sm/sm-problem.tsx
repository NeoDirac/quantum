'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM PROBLEM — la ficha didáctica de un problema resuelto del banco.
// ════════════════════════════════════════════════════════════════════════════
// El corazón de la sección «Tareas y Study Problems resueltos»: cada pregunta
// con su resolución didáctica completa. El diseño obliga al método de estudio
// correcto: el enunciado y el plan de ataque (asks/approach) se ven SIEMPRE;
// los PASOS de la resolución se revelan de uno en uno (primero inténtalo tú);
// el resultado aparece cuando todos los pasos del literal están a la vista.
// Cierra la ficha: fórmulas firma, notación de Tong, cómo puede caer en el
// examen, errores comunes, autopruebas «¿Entendiste?» y las clases que lo
// sostienen. Progreso persistido por problema (sm-problems-progress).

import { useEffect, useMemo } from 'react'
import { useUI } from '@/lib/store'
import { getSmProblem, getSmProblemNeighbors } from '@/data/sm-problems'
import type { SmProblemPart, SmSolvedProblem } from '@/data/sm-problems'
import { useSmProblemsProgress } from '@/lib/sm-problems-progress'
import { recordView } from '@/lib/recently-viewed'
import { BookMarkdown } from '@/components/book-markdown'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { BlockMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import {
  ArrowLeft, ArrowRight, Star, CheckCircle2, Eye, Footprints, RotateCcw,
  KeyRound, BookMarked, Target, XCircle, HelpCircle, NotebookPen, PenLine,
  Wrench, ListOrdered, GraduationCap, ChevronDown,
} from 'lucide-react'

export function SmProblemView({ problemId }: { problemId: string }) {
  const { setView } = useUI()
  const { progress, setStepsRevealed, revealSelfTest, toggleMastered } = useSmProblemsProgress()

  const found = getSmProblem(problemId)
  const neighbors = useMemo(() => getSmProblemNeighbors(problemId), [problemId])

  useEffect(() => {
    if (found) {
      recordView({
        type: 'sm-problem', id: found.problem.id,
        title: `${found.set.label} · P${found.problem.number} — ${found.problem.title}`,
        sectionId: found.set.label,
      })
    }
  }, [found])

  if (!found) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">No se encontró el problema «{problemId}».</p>
        <button
          type="button"
          onClick={() => setView({ name: 'sm-problems' })}
          className="rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Volver al banco de problemas
        </button>
      </div>
    )
  }

  const { set, problem } = found
  const entry = progress[problem.id]
  const revealed = entry?.stepsRevealed ?? 0
  const totalSteps = problem.parts.reduce((a, p) => a + p.steps.length, 0)

  return (
    <div className="space-y-5">
      {/* Volver + navegación entre problemas del set */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setView({ name: 'sm-problems' })}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden /> {set.label} — los {set.problems.length} problemas
        </button>
        <div className="ml-auto flex items-center gap-1.5">
          {neighbors.prev && (
            <button
              type="button"
              onClick={() => setView({ name: 'sm-problem', problemId: neighbors.prev!.id })}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              title={`Anterior: ${neighbors.prev.title}`}
            >
              <ArrowLeft className="h-3 w-3" aria-hidden /> P{neighbors.prev.number}
            </button>
          )}
          {neighbors.next && (
            <button
              type="button"
              onClick={() => setView({ name: 'sm-problem', problemId: neighbors.next!.id })}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              title={`Siguiente: ${neighbors.next.title}`}
            >
              Siguiente · P{neighbors.next.number} <ArrowRight className="h-3 w-3" aria-hidden />
            </button>
          )}
        </div>
      </div>

      {/* Cabecera del problema */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/60 bg-amber-50/80 font-mono text-base font-bold text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300">
            {problem.number}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
              <span className="rounded-full border border-amber-300/50 bg-amber-50/70 px-2 py-0.5 font-semibold text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300">
                {set.label}
              </span>
              <span className="inline-flex items-center gap-0.5" title={`Dificultad: ${problem.difficulty} de 3`}>
                {Array.from({ length: problem.difficulty }).map((_, k) => (
                  <Star key={k} className="h-3 w-3 fill-current text-amber-500" aria-hidden />
                ))}
              </span>
              <span className="font-mono">{problem.parts.length} {problem.parts.length === 1 ? 'literal' : 'literales'} · {totalSteps} pasos</span>
            </div>
            <h1 className="mt-0.5 text-xl font-bold leading-snug sm:text-2xl">{problem.title}</h1>
          </div>
          <button
            type="button"
            onClick={() => toggleMastered(problem.id)}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50',
              entry?.mastered
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-border bg-background text-muted-foreground hover:text-foreground',
            )}
            title={entry?.mastered ? 'Marcado como dominado — clic para desmarcar' : '¿Puedes reproducir la resolución sin mirar? Márcalo'}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            {entry?.mastered ? 'Dominado' : 'Marcar dominado'}
          </button>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{problem.tagline}</p>
        <div className="flex flex-wrap gap-1.5">
          {problem.topics.map(t => (
            <span key={t} className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[10px] text-muted-foreground">{t}</span>
          ))}
        </div>
      </header>

      {/* El enunciado */}
      <Card className="border-border">
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <PenLine className="h-3.5 w-3.5 text-amber-600" aria-hidden /> El enunciado — tal como aparece en el documento
          </div>
          <BookMarkdown text={problem.statement} className="text-[15px] leading-7" />
        </CardContent>
      </Card>

      {/* Los literales con la resolución progresiva */}
      <ProblemParts
        problem={problem}
        revealed={revealed}
        onReveal={(n) => setStepsRevealed(problem.id, n)}
      />

      {/* Fórmulas firma */}
      {problem.keyFormulas.length > 0 && (
        <Card className="border-emerald-200/60 dark:border-emerald-800/50">
          <CardContent className="space-y-2.5 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              <KeyRound className="h-3.5 w-3.5" aria-hidden /> Fórmulas firma — las que hay que sacar en la hoja
            </div>
            <div className="grid gap-2">
              {problem.keyFormulas.map((f, i) => (
                <div key={i} className="rounded-lg border border-border/70 bg-muted/30 px-3 py-2.5">
                  <div className="mb-1 text-[11px] font-semibold text-muted-foreground">{f.label}</div>
                  <div className="overflow-x-auto"><BlockMath math={f.latex} /></div>
                  {f.note && <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{f.note}</p>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* La notación de Tong en este problema */}
      {problem.tongNote && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50/60 p-4 dark:border-amber-800/50 dark:bg-amber-950/30">
          <BookMarked className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">La notación de Tong en este problema</div>
            <BookMarkdown text={problem.tongNote} className="mt-1 text-[13.5px] leading-6" />
          </div>
        </div>
      )}

      {/* Cómo puede caer en el examen */}
      {problem.examTips && problem.examTips.length > 0 && (
        <Card className="border-violet-200/60 dark:border-violet-800/50">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden /> Cómo puede caer en el examen
            </div>
            <ul className="space-y-1.5">
              {problem.examTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm leading-6">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" aria-hidden />
                  <BookMarkdown text={tip} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Errores comunes */}
      {problem.commonMistakes.length > 0 && (
        <Card className="border-rose-200/60 dark:border-rose-800/50">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">
              <XCircle className="h-3.5 w-3.5" aria-hidden /> Errores comunes — lo que cuesta puntos
            </div>
            <ul className="space-y-1.5">
              {problem.commonMistakes.map((m, i) => (
                <li key={i} className="flex items-start gap-2 text-sm leading-6">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" aria-hidden />
                  <BookMarkdown text={m} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Autoprueba */}
      {problem.selfTest.length > 0 && (
        <Card className="border-sky-200/60 dark:border-sky-800/50">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden /> ¿Entendiste? — respóndelas sin mirar
            </div>
            <div className="space-y-2.5">
              {problem.selfTest.map((st, i) => {
                const key = `${i}`
                const done = entry?.selfTestDone?.includes(key)
                return (
                  <div key={i} className="rounded-lg border border-border/70 bg-muted/20 p-3">
                    <p className="text-sm font-medium leading-6">{st.q}</p>
                    {!done ? (
                      <button
                        type="button"
                        onClick={() => revealSelfTest(problem.id, key)}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-[11px] font-semibold text-sky-700 transition-colors hover:bg-sky-200 dark:bg-sky-900/60 dark:text-sky-300 dark:hover:bg-sky-900"
                      >
                        <Eye className="h-3 w-3" aria-hidden /> Ver la respuesta
                      </button>
                    ) : (
                      <div className="mt-2 rounded-md border-l-2 border-sky-400 bg-sky-50/60 px-3 py-2 text-[13.5px] leading-6 dark:bg-sky-950/30">
                        <BookMarkdown text={st.a} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Clases que lo sostienen */}
      {problem.links.length > 0 && (
        <Card>
          <CardContent className="space-y-2.5 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              <NotebookPen className="h-3.5 w-3.5 text-amber-600" aria-hidden /> Clases del curso que lo sostienen
            </div>
            <div className="flex flex-wrap gap-2">
              {problem.links.map(l => (
                <button
                  key={l.lessonId}
                  type="button"
                  onClick={() => setView({ name: 'sm-lesson', lessonId: l.lessonId })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-amber-700 shadow-sm transition-all hover:border-amber-400 hover:bg-amber-100 active:scale-[0.98] dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-950/50"
                  title={`Abrir la clase ${l.label}`}
                >
                  <NotebookPen className="h-3 w-3" aria-hidden /> {l.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navegación inferior */}
      <div className="flex items-center justify-between gap-3 pb-4">
        {neighbors.prev ? (
          <button
            type="button"
            onClick={() => setView({ name: 'sm-problem', problemId: neighbors.prev!.id })}
            className="inline-flex min-w-0 items-center gap-1.5 rounded-xl border border-border px-3.5 py-2.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:border-amber-400 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wide">Anterior</span>
              <span className="block truncate">P{neighbors.prev.number} · {neighbors.prev.title}</span>
            </span>
          </button>
        ) : <span />}
        {neighbors.next ? (
          <button
            type="button"
            onClick={() => setView({ name: 'sm-problem', problemId: neighbors.next!.id })}
            className="inline-flex min-w-0 items-center justify-end gap-1.5 rounded-xl border border-border px-3.5 py-2.5 text-right text-xs font-medium text-muted-foreground transition-colors hover:border-amber-400 hover:text-foreground"
          >
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wide">Siguiente</span>
              <span className="block truncate">P{neighbors.next.number} · {neighbors.next.title}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </button>
        ) : <span />}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Los literales del problema: resolución progresiva paso a paso.
// El contador `revealed` es global al problema (orden de lectura): el literal i
// muestra sus pasos j con partStart + j < revealed.
// ─────────────────────────────────────────────────────────────────────────────
function ProblemParts({ problem, revealed, onReveal }: {
  problem: SmSolvedProblem
  revealed: number
  onReveal: (n: number) => void
}) {
  // Índice de inicio de cada literal dentro del orden de lectura (sumas de
  // prefijo, calculadas de forma funcional — sin mutación durante render).
  const starts = problem.parts.map((_, i) =>
    problem.parts.slice(0, i).reduce((a, p) => a + p.steps.length, 0)
  )
  const total = problem.parts.reduce((a, p) => a + p.steps.length, 0)

  return (
    <div className="space-y-4">
      {/* Barra de control global */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-3">
        <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
          <Footprints className="h-4 w-4 shrink-0 text-violet-500" aria-hidden />
          <span className="font-mono font-semibold text-violet-700 dark:text-violet-300">{Math.min(revealed, total)}/{total}</span>
          pasos revelados
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          {revealed < total && (
            <>
              <button
                type="button"
                onClick={() => onReveal(revealed + 1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-all hover:from-violet-700 hover:to-fuchsia-700 active:scale-[0.98]"
              >
                <Eye className="h-3 w-3" aria-hidden /> Siguiente paso
              </button>
              <button
                type="button"
                onClick={() => onReveal(total)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
                title="Modo lectura: revelar toda la resolución"
              >
                <ListOrdered className="h-3 w-3" aria-hidden /> Ver todo
              </button>
            </>
          )}
          {revealed > 0 && (
            <button
              type="button"
              onClick={() => onReveal(0)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
              title="Ocultar todos los pasos y practicar de nuevo"
            >
              <RotateCcw className="h-3 w-3" aria-hidden /> Ocultar pasos
            </button>
          )}
        </div>
      </div>

      {problem.parts.map((part, i) => (
        <PartBlock
          key={part.id}
          part={part}
          isLast={i === problem.parts.length - 1}
          partStart={starts[i]}
          revealed={revealed}
          onReveal={onReveal}
        />
      ))}
    </div>
  )
}

function PartBlock({ part, partStart, revealed, onReveal, isLast }: {
  part: SmProblemPart
  partStart: number
  revealed: number
  onReveal: (n: number) => void
  isLast: boolean
}) {
  const shown = Math.max(0, Math.min(revealed - partStart, part.steps.length))
  const complete = shown >= part.steps.length
  const single = part.label === '(i)'

  return (
    <Card className={cn(
      'overflow-hidden border-border',
      complete && 'border-emerald-200/70 dark:border-emerald-800/50',
    )}>
      <CardContent className="space-y-3 p-5">
        {/* Enunciado del literal */}
        <div className="flex items-start gap-3">
          {!single && (
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-300/60 bg-amber-50 font-mono text-xs font-bold text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/40 dark:text-amber-300">
              {part.label.replace(/[()]/g, '')}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <BookMarkdown text={part.prompt} className="text-[14.5px] leading-7" />
          </div>
        </div>

        {/* Qué pide + el plan (siempre visibles: la estrategia no se oculta) */}
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-border/70 bg-muted/30 p-3">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Qué se pide</div>
            <BookMarkdown text={part.asks} className="text-[13px] leading-6" />
          </div>
          <div className="rounded-lg border border-violet-200/60 bg-violet-50/40 p-3 dark:border-violet-800/40 dark:bg-violet-950/20">
            <div className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
              <Wrench className="h-3 w-3" aria-hidden /> El plan de ataque
            </div>
            <BookMarkdown text={part.approach} className="text-[13px] leading-6" />
          </div>
        </div>

        {/* Los pasos, revelados de a uno */}
        <div className="space-y-2.5">
          {part.steps.slice(0, shown).map((step, j) => (
            <motion.div
              key={j}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-lg border border-border/70 bg-background/70 p-3.5"
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 font-mono text-[10px] font-bold text-violet-700 dark:bg-violet-900/60 dark:text-violet-300">
                  {j + 1}
                </span>
                <div className="text-[13px] font-bold leading-snug">{step.title}</div>
              </div>
              <BookMarkdown text={step.text} className="pl-7 text-[13.5px] leading-7" />
            </motion.div>
          ))}
        </div>

        {/* Controles del literal */}
        {!complete && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onReveal(Math.max(revealed, partStart) + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-all hover:from-amber-700 hover:to-orange-700 active:scale-[0.98]"
            >
              <Eye className="h-3 w-3" aria-hidden />
              {shown === 0 ? 'Mostrar el primer paso' : 'Mostrar el siguiente paso'}
              <ChevronDown className="h-3 w-3" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onReveal(partStart + part.steps.length)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <ListOrdered className="h-3 w-3" aria-hidden /> Ver toda la resolución
              {!single && <span className="font-mono">de {part.label}</span>}
            </button>
            <span className="text-[10px] text-muted-foreground">
              {shown}/{part.steps.length} pasos — inténtalo tú primero
            </span>
          </div>
        )}

        {/* Resultado final del literal */}
        {complete && part.result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="rounded-lg border-2 border-emerald-300/70 bg-emerald-50/50 px-4 py-3 dark:border-emerald-700/60 dark:bg-emerald-950/30"
          >
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden /> Resultado{!single && <span className="font-mono">· {part.label}</span>}
            </div>
            <div className="overflow-x-auto"><BlockMath math={part.result} /></div>
          </motion.div>
        )}
        {complete && !part.result && (
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Resolución completa{!single && ` del literal ${part.label}`} — el resultado está en el último paso.
          </div>
        )}
        {!isLast && <div className="border-t border-dashed border-border/60" aria-hidden />}
      </CardContent>
    </Card>
  )
}
