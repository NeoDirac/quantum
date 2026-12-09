'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM EXAM — Simulador de Examen Final de Física Estadística (Prof. Ludeña).
// ════════════════════════════════════════════════════════════════════════════
// Cuatro simulacros completos en cuatro fases:
//   · select        — tarjetas de los 4 simulacros + historial de intentos.
//   · instructions  — instrucciones del profesor y elección de temporizador.
//   · running       — el examen: reloj de pared (sticky), un problema a la
//                     vez con literales (a)(b)(c) y textarea por literal con
//                     autoguardado. SIN soluciones ni pistas visibles.
//   · review        — tu respuesta vs respuesta esperada, checklist de
//                     criterios, solucionario de 7 bloques tras «Mostrar
//                     solución», «resuelto por mi cuenta», errores comunes,
//                     enlaces a las clases y autocalificación 0–5 por problema.
//
// Persistencia (sm-exam-progress, localStorage 'qm-sm-exam-v1'): el intento
// en curso sobrevive recargas (respuestas + tiempo) y la revisión queda
// «abierta» hasta que se cierra («Reanudar revisión» en el selector).
//
// DESCARGO HONESTO: los simulacros NO predicen el examen real; son preguntas
// nuevas calibradas con el estilo de las evaluaciones disponibles del
// profesor (EVAL_STYLE, HW4/HW5, midterm, study sets). Se declara en el
// banner del selector y en la cabecera de data/sm-exam/index.ts.

import { useEffect, useMemo, useRef, useState } from 'react'
import { useUI } from '@/lib/store'
import {
  SM_MOCK_EXAMS, getSmMockExam, countSmLiterals, smLiteralKey,
  SM_EXAM_DIFFICULTY, SM_SOLUTION_BLOCK_META,
} from '@/data/sm-exam'
import type { SmMockExam, SmExamProblem, SmExamLiteral } from '@/data/sm-exam'
import {
  useSmExamProgress, startSmExamAttempt, setSmExamAnswers, submitSmExamAttempt,
  abandonSmExamAttempt, closeSmExamReview, setSmSelfScore,
  setSmLiteralRevealed, toggleSmLiteralSolved, answeredLiteralKeys, totalSelfScore,
} from '@/lib/sm-exam-progress'
import type { SmExamFinishedAttempt } from '@/lib/sm-exam-progress'
import { recordView } from '@/lib/recently-viewed'
import { BookMarkdown } from '@/components/book-markdown'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader,
  AlertDialogTitle, AlertDialogDescription, AlertDialogFooter,
  AlertDialogAction, AlertDialogCancel,
} from '@/components/ui/alert-dialog'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  Timer, ClipboardCheck, ChevronLeft, ChevronRight, Eye, EyeOff, CheckCircle2,
  Award, History, Info, PlayCircle, Hourglass, Star, Send, Trash2,
  AlertTriangle, ArrowLeft, NotebookPen,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Utilidades
// ─────────────────────────────────────────────────────────────────────────────

type Phase = 'select' | 'instructions' | 'running' | 'review'

/** mm:ss (minutos sin límite superior: 90:00, 120:00…). */
function fmtClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** 4 → «4», 3.5 → «3.5». */
function fmtPts(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
}

function fmtDate(ts: number): string {
  return new Date(ts).toLocaleDateString('es', {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
  })
}

/** Estrellas de dificultad (1–3), convención de puntos del curso. */
function DifficultyStars({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400" title={`Dificultad: ${n} de 3`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden />)}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// VISTA PRINCIPAL — máquina de fases DERIVADA (sin setState en efectos):
//   · La intención del usuario (userPhase) es estado.
//   · La fase efectiva se deriva de userPhase + progreso persistido: si hay
//     intento en curso se reanuda 'running'; si quedó una revisión sin
//     cerrar se reanuda 'review'; si no, 'select'. Así el intento (respuestas
//     + reloj de pared) y la revisión sobreviven recargas y navegación.
// ─────────────────────────────────────────────────────────────────────────────

/** Intención de navegación del usuario; 'auto' = resolver por progreso. */
type UserPhase = 'auto' | 'select' | 'instructions' | 'running' | 'review'

export function SmExamView() {
  const progress = useSmExamProgress()
  const [userPhase, setUserPhase] = useState<UserPhase>('auto')
  const [chosenExamId, setChosenExamId] = useState<string | null>(null)

  // «Visto recientemente»: una entrada por el simulador completo.
  useEffect(() => {
    recordView({
      type: 'sm-exam', id: 'sm-exam',
      title: 'Simulador de Examen Final — Física Estadística',
      sectionId: 'Simulador',
    })
  }, [])

  const openReviewValid =
    !!progress.openReviewExamId &&
    !!getSmMockExam(progress.openReviewExamId) &&
    progress.finished.some(f => f.examId === progress.openReviewExamId)

  // Fase efectiva: derivada, nunca escrita desde un efecto.
  const phase: Phase = useMemo(() => {
    switch (userPhase) {
      case 'instructions':
        return chosenExamId ? 'instructions' : 'select'
      case 'running':
        // El intento desapareció (entregado o descartado): revisión o selector.
        if (progress.ongoing) return 'running'
        return openReviewValid ? 'review' : 'select'
      case 'review':
        return openReviewValid ? 'review' : 'select'
      default:
        // 'auto' (entrada): SOLO el intento en curso se reanuda directo (el
        // examen está en marcha); una revisión abierta se ofrece desde el
        // selector («Reanudar revisión»), no se impone al entrar.
        return progress.ongoing ? 'running' : 'select'
    }
  }, [userPhase, chosenExamId, progress, openReviewValid])

  // Simulacro activo según la fase (el intento en curso manda en 'running').
  const examId: string | null = useMemo(() => {
    if (phase === 'running' && progress.ongoing) return progress.ongoing.examId
    if (phase === 'review') return openReviewValid ? progress.openReviewExamId! : chosenExamId
    return chosenExamId
  }, [phase, progress, openReviewValid, chosenExamId])

  const exam = examId ? getSmMockExam(examId) : undefined

  return (
    <div className="space-y-5">
      {phase === 'select' && (
        <SmSelectScreen
          onStart={(id) => { setChosenExamId(id); setUserPhase('instructions') }}
          onResumeReview={(id) => { setChosenExamId(id); setUserPhase('review') }}
        />
      )}
      {phase === 'instructions' && exam && (
        <SmInstructionsScreen
          exam={exam}
          onBack={() => setUserPhase('select')}
          onBegin={(minutes) => {
            startSmExamAttempt(exam.id, minutes)
            setChosenExamId(exam.id)
            setUserPhase('running')
          }}
        />
      )}
      {phase === 'running' && exam && progress.ongoing && progress.ongoing.examId === exam.id && (
        <SmRunningScreen
          exam={exam}
          onSubmitted={() => setUserPhase('review')}
          onAbandoned={() => setUserPhase('select')}
        />
      )}
      {phase === 'review' && exam && progress.finished.some(f => f.examId === exam.id) && (
        <SmReviewScreen
          exam={exam}
          onExit={() => { closeSmExamReview(); setUserPhase('select') }}
        />
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FASE 1 · SELECTOR — banner honesto, 4 tarjetas e historial de intentos.
// ─────────────────────────────────────────────────────────────────────────────

function SmSelectScreen({ onStart, onResumeReview }: {
  onStart: (examId: string) => void
  onResumeReview: (examId: string) => void
}) {
  const progress = useSmExamProgress()
  const history = progress.finished.slice(0, 8)
  const totals = useMemo(() => ({
    problems: SM_MOCK_EXAMS.reduce((s, e) => s + e.problems.length, 0),
    literals: SM_MOCK_EXAMS.reduce((s, e) => s + countSmLiterals(e), 0),
  }), [])

  return (
    <>
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <Timer className="h-6 w-6 text-amber-600 dark:text-amber-400" /> Simulador de Examen Final — Física Estadística
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-50/70 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300">
            <NotebookPen className="h-3 w-3" aria-hidden /> Prof. Eduardo Ludeña
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {SM_MOCK_EXAMS.length} simulacros · {totals.problems} problemas · {totals.literals} literales · 20 pts cada uno
          </span>
        </div>
      </header>

      {/* Banner honesto */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50/60 p-4 dark:border-amber-800/50 dark:bg-amber-950/20">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="text-sm">
          <div className="font-semibold text-amber-900 dark:text-amber-200">Cómo hay que leer estos simulacros</div>
          <p className="mt-0.5 leading-relaxed text-muted-foreground">
            <strong className="text-foreground">No predicen el examen real.</strong> Son preguntas nuevas escritas a
            partir del estilo y los contenidos de las evaluaciones disponibles del profesor (HW4/HW5, el midterm y los
            study sets): <strong className="text-foreground">4 problemas × 5 puntos</strong> con literales encadenados
            (a)(b)(c), alrededor del <strong className="text-foreground">60% de «demuestre que»</strong>, conteo tocable,
            una estimación numérica realista y justificación conceptual. Sirven para ejercitar el formato y el ritmo
            del examen en condiciones reales: papel, lápiz y reloj.
          </p>
        </div>
      </div>

      {/* Tarjetas de los simulacros */}
      <div className="grid gap-3 md:grid-cols-2">
        {SM_MOCK_EXAMS.map((exam, i) => {
          const reviewOpen = progress.openReviewExamId === exam.id
          const literals = countSmLiterals(exam)
          const diff = SM_EXAM_DIFFICULTY[exam.id] ?? { stars: 2, label: 'Media' }
          return (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(i * 0.05, 0.2) }}
            >
              <Card className="flex h-full flex-col border-amber-200/60 transition-colors hover:border-amber-400 dark:border-amber-800/50">
                <CardContent className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold leading-snug">{exam.label}</div>
                    <DifficultyStars n={diff.stars} />
                  </div>
                  <div className="text-sm text-muted-foreground">{exam.subtitle}</div>
                  <p className="rounded-lg border border-border bg-muted/30 p-2.5 text-xs leading-relaxed text-muted-foreground">
                    {exam.scope}
                  </p>
                  <ul className="space-y-1 text-[11px] leading-snug text-muted-foreground">
                    {exam.focus.slice(0, 4).map((f, j) => (
                      <li key={j} className="flex gap-1.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-500" aria-hidden />
                        <span>{j === 3 && exam.focus.length > 4 ? `+ ${exam.focus.length - 3} focos más…` : f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
                    <span className="rounded-full bg-muted/60 px-2 py-0.5">{exam.problems.length} problemas</span>
                    <span className="rounded-full bg-muted/60 px-2 py-0.5">{literals} literales</span>
                    <span className="rounded-full bg-muted/60 px-2 py-0.5">{exam.suggestedMinutes} min sugeridos</span>
                    <span className="rounded-full bg-amber-100/70 px-2 py-0.5 font-medium text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                      {diff.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {reviewOpen ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300"
                          onClick={() => onResumeReview(exam.id)}
                        >
                          <ClipboardCheck className="mr-1.5 h-3.5 w-3.5" /> Reanudar revisión
                        </Button>
                        <Button size="sm" variant="ghost" className="text-muted-foreground" onClick={() => onStart(exam.id)}>
                          Comenzar de nuevo
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700"
                        onClick={() => onStart(exam.id)}
                      >
                        <PlayCircle className="mr-1.5 h-3.5 w-3.5" /> Comenzar
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Historial de intentos */}
      <Card>
        <CardContent className="p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <History className="h-4 w-4 text-amber-600" /> Historial de intentos
            <span className="rounded-full bg-muted/60 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
              {history.length} de un máximo de 8
            </span>
          </div>
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Todavía no hay intentos. Cuando entregues un simulacro quedará aquí: fecha, duración, tu autocalificación
              y los literales que respondiste.
            </p>
          ) : (
            <div className="max-h-96 space-y-2 overflow-y-auto pr-1 [scrollbar-width:thin]">
              {history.map((f, i) => {
                const ex = getSmMockExam(f.examId)
                const answered = answeredLiteralKeys(f).length
                const litTotal = ex ? countSmLiterals(ex) : 0
                const scored = Object.keys(f.selfScores).length
                return (
                  <div
                    key={`${f.examId}-${f.finishedAt}-${i}`}
                    className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs"
                  >
                    <span className="min-w-[150px] font-semibold">{ex?.label ?? f.examId}</span>
                    <span className="text-muted-foreground">{fmtDate(f.finishedAt)}</span>
                    <span className="text-muted-foreground">
                      {fmtPts(f.elapsedMin)} min{f.durationMin ? ` (límite ${f.durationMin})` : ' · sin límite'}
                    </span>
                    <span className={cn('font-mono font-bold', scored > 0 ? 'text-amber-700 dark:text-amber-300' : 'text-muted-foreground')}>
                      <Award className="mr-1 inline h-3.5 w-3.5" aria-hidden />
                      {scored > 0 ? `${fmtPts(totalSelfScore(f))}/20` : 'sin calificar'}
                    </span>
                    <span className="text-muted-foreground">
                      {answered}/{litTotal} literales respondidos
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FASE 2 · INSTRUCCIONES — reglas del simulacro y elección del temporizador.
// ─────────────────────────────────────────────────────────────────────────────

function SmInstructionsScreen({ exam, onBack, onBegin }: {
  exam: SmMockExam
  onBack: () => void
  onBegin: (minutes: number | null) => void
}) {
  // Chips de duración: 45/60/90/120 + sin límite; por defecto la sugerida.
  const chips = useMemo(() => {
    const base = [45, 60, 90, 120, exam.suggestedMinutes]
    return [...new Set(base)].sort((a, b) => a - b)
  }, [exam.suggestedMinutes])
  const [minutes, setMinutes] = useState<number | null>(exam.suggestedMinutes)

  return (
    <>
      <header className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 text-muted-foreground" onClick={onBack}>
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Volver al selector
        </Button>
        <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-2xl font-bold tracking-tight">
          {exam.label}
        </h2>
        <p className="text-sm text-muted-foreground">{exam.subtitle}</p>
        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
          <span className="rounded-full bg-muted/60 px-2 py-0.5">{exam.problems.length} problemas × {exam.problems[0]?.points ?? 5} pts</span>
          <span className="rounded-full bg-muted/60 px-2 py-0.5">{countSmLiterals(exam)} literales encadenados</span>
          <span className="rounded-full bg-muted/60 px-2 py-0.5">{exam.suggestedMinutes} min sugeridos</span>
        </div>
      </header>

      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="text-sm font-semibold">Instrucciones del simulacro</div>
          <ol className="space-y-2.5">
            {exam.instructions.map((ins, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-[11px] font-bold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1 text-sm">
                  <BookMarkdown text={ins} className="text-[13px] leading-6" />
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-5">
          <div>
            <div className="text-sm font-semibold">Duración del intento</div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              El reloj corre contra el reloj de pared desde el primer segundo. Por defecto: {exam.suggestedMinutes} min
              (lo sugerido para este simulacro). Al llegar a cero el simulacro se entrega solo.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Duración del intento">
            {chips.map(m => (
              <button
                key={m}
                type="button"
                onClick={() => setMinutes(m)}
                aria-pressed={minutes === m}
                className={cn(
                  'min-h-11 rounded-full border px-4 text-sm font-medium transition-all',
                  minutes === m
                    ? 'border-amber-500 bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-sm'
                    : 'border-border bg-muted/40 text-muted-foreground hover:border-amber-300 hover:text-foreground',
                )}
              >
                {m} min
              </button>
            ))}
            <button
              type="button"
              onClick={() => setMinutes(null)}
              aria-pressed={minutes === null}
              className={cn(
                'min-h-11 rounded-full border px-4 text-sm font-medium transition-all',
                minutes === null
                  ? 'border-amber-500 bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-sm'
                  : 'border-border bg-muted/40 text-muted-foreground hover:border-amber-300 hover:text-foreground',
              )}
            >
              <Hourglass className="mr-1 inline h-3.5 w-3.5" /> Sin límite
            </button>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Las respuestas se autoguardan en este navegador: si recargas o sales y vuelves, el intento en curso se
            reanuda con el tiempo restante. Durante el intento no se muestra ninguna solución, pista ni respuesta
            esperada — como en el examen.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700"
            onClick={() => onBegin(minutes)}
          >
            <PlayCircle className="mr-2 h-4 w-4" /> Comenzar examen
          </Button>
        </CardContent>
      </Card>
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FASE 3 · EXAMEN — barra sticky (reloj + P1–P4 + contador + entregar) y un
// problema a la vez. PROHIBIDO mostrar soluciones/pistas/expected aquí.
// ─────────────────────────────────────────────────────────────────────────────

function SmRunningScreen({ exam, onSubmitted, onAbandoned }: {
  exam: SmMockExam
  onSubmitted: () => void
  onAbandoned: () => void
}) {
  const { toast } = useToast()
  const progress = useSmExamProgress()
  const attempt = progress.ongoing
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>(() => ({ ...attempt?.answers }))
  const answersRef = useRef<Record<string, string>>(answers)
  const submittedRef = useRef(false)
  const [now, setNow] = useState(() => Date.now())

  const problems = exam.problems
  const problem = problems[Math.min(idx, problems.length - 1)]
  const totalLiterals = countSmLiterals(exam)

  // Reloj: 1 s (reloj de pared: startedAt + duración, no un contador acumulado).
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  // Autoguardado con debounce (600 ms): mantiene el ref al día (fuera del
  // render, como exige React Compiler) y vuelca al localStorage al desmontar.
  useEffect(() => {
    answersRef.current = answers
    const t = setTimeout(() => setSmExamAnswers(answers), 600)
    return () => clearTimeout(t)
  }, [answers])
  useEffect(
    () => () => setSmExamAnswers(answersRef.current),
    [],
  )

  const deadline = attempt?.durationMin ? attempt.startedAt + attempt.durationMin * 60000 : null
  const remainingSec = deadline ? Math.ceil((deadline - now) / 1000) : null
  const elapsedSec = attempt ? Math.floor((now - attempt.startedAt) / 1000) : 0
  const lowTime = remainingSec !== null && remainingSec <= 300

  // Auto-entrega al llegar a cero.
  useEffect(() => {
    if (remainingSec === null || remainingSec > 0 || submittedRef.current) return
    submittedRef.current = true
    submitSmExamAttempt(answersRef.current)
    toast({
      title: 'Tiempo agotado',
      description: 'El simulacro se entregó automáticamente. Ahora toca revisar con el solucionario.',
    })
    onSubmitted()
  }, [remainingSec])

  // Al cambiar de problema, volver arriba.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [idx])

  const answeredOf = (p: SmExamProblem) =>
    p.literals.filter(l => (answers[smLiteralKey(exam.id, p.id, l.id)] ?? '').trim() !== '').length
  const answeredCount = problems.reduce((s, p) => s + answeredOf(p), 0)

  const submit = () => {
    if (submittedRef.current) return
    submittedRef.current = true
    submitSmExamAttempt(answersRef.current)
    toast({
      title: 'Simulacro entregado',
      description: 'Compara tus respuestas con el solucionario y autocalifica cada problema.',
    })
    onSubmitted()
  }

  if (!attempt || attempt.examId !== exam.id) return null

  return (
    <>
      {/* Barra sticky del examen */}
      <div className="sticky top-14 z-10 -mx-1 mb-5 rounded-xl border border-amber-200/70 bg-background/95 px-3 py-2.5 shadow-sm backdrop-blur dark:border-amber-800/50">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span
            className={cn(
              'font-mono text-lg font-bold tabular-nums',
              lowTime ? 'animate-pulse text-red-600 dark:text-red-400' : 'text-amber-700 dark:text-amber-300',
            )}
            title={deadline ? 'Tiempo restante' : 'Tiempo transcurrido (sin límite)'}
          >
            <Timer className="mr-1 inline h-4 w-4" aria-hidden />
            {remainingSec !== null ? fmtClock(remainingSec) : fmtClock(elapsedSec)}
            {remainingSec === null && <span className="ml-1 text-[10px] font-medium text-muted-foreground">/ transcurrido</span>}
          </span>
          <nav className="flex items-center gap-1" aria-label="Problemas del simulacro">
            {problems.map((p, i) => {
              const done = answeredOf(p) === p.literals.length
              const any = answeredOf(p) > 0
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-current={i === idx}
                  className={cn(
                    'min-h-9 rounded-md px-2.5 font-mono text-xs font-bold transition-all',
                    i === idx
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-sm'
                      : done
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : any
                          ? 'bg-amber-100/70 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'bg-muted/60 text-muted-foreground hover:bg-muted',
                  )}
                  title={`Problema ${p.number}: ${p.title} (${answeredOf(p)}/${p.literals.length} literales)`}
                >
                  P{p.number}
                  {done && <CheckCircle2 className="ml-1 inline h-3 w-3" aria-hidden />}
                </button>
              )
            })}
          </nav>
          <span className="font-mono text-xs text-muted-foreground" aria-live="polite">
            {answeredCount}/{totalLiterals} literales
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="h-9 text-muted-foreground" title="Descartar el intento">
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Descartar el intento</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>¿Descartar el intento?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Se perderán las {answeredCount} respuestas escritas y el intento no quedará en el historial.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Continuar el examen</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-white hover:bg-destructive/90"
                    onClick={() => {
                      submittedRef.current = true
                      abandonSmExamAttempt()
                      onAbandoned()
                    }}
                  >
                    Descartar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="sm" className="h-9 bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700">
                  <Send className="mr-1.5 h-3.5 w-3.5" /> Entregar
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>¿Entregar el simulacro?</AlertDialogTitle>
                  <AlertDialogDescription>
                    {answeredCount < totalLiterals ? (
                      <>
                        Ojo: te quedan <strong>{totalLiterals - answeredCount} literales sin responder</strong> de{' '}
                        {totalLiterals}. Se acepta entregar igual — como en el examen real.
                      </>
                    ) : (
                      'Tienes todos los literales respondidos.'
                    )}{' '}
                    Al entregar pasas a la revisión con el solucionario y la autocalificación.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Seguir en el examen</AlertDialogCancel>
                  <AlertDialogAction onClick={submit}>Entregar</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      {/* Enunciado del problema actual */}
      <motion.div key={problem.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        <Card>
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold leading-snug">
                Problema {problem.number} — {problem.title}
              </h2>
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
                <Badge variant="secondary" className="font-medium">{problem.themeLabel}</Badge>
                <span className="rounded-full bg-muted/60 px-2 py-0.5">{problem.points} pts</span>
                <span className="rounded-full bg-muted/60 px-2 py-0.5">~{problem.minutes} min</span>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <BookMarkdown text={problem.statement} />
            </div>
            {problem.literals.map(l => {
              const key = smLiteralKey(exam.id, problem.id, l.id)
              return (
                <div key={l.id} className="rounded-xl border border-amber-200/60 bg-card p-4 dark:border-amber-800/40">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-violet-100 px-1.5 font-mono text-[13px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                      ({l.id})
                    </span>
                    {l.usesFrom && (
                      <Badge variant="outline" className="text-[10px]">reutiliza: {l.usesFrom}</Badge>
                    )}
                  </div>
                  <BookMarkdown text={l.prompt} className="mb-3" />
                  <Textarea
                    value={answers[key] ?? ''}
                    onChange={e => setAnswers(a => ({ ...a, [key]: e.target.value }))}
                    placeholder="Escribe aquí tu resolución completa: planteamiento, desarrollo y resultado con unidades…"
                    aria-label={`Tu respuesta al literal (${l.id})`}
                    className="min-h-36 leading-6"
                  />
                  <div className="mt-1.5 text-[10px] text-muted-foreground">Se guarda sola en este navegador.</div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </motion.div>

      {/* Navegación entre problemas */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" disabled={idx === 0} onClick={() => setIdx(i => i - 1)}>
          <ChevronLeft className="mr-1 h-4 w-4" /> Anterior
        </Button>
        <span className="text-xs text-muted-foreground">Problema {idx + 1} de {problems.length}</span>
        {idx < problems.length - 1 ? (
          <Button variant="outline" onClick={() => setIdx(i => i + 1)}>
            Siguiente <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        ) : (
          <span className="text-xs text-muted-foreground">último problema</span>
        )}
      </div>
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FASE 4 · REVISIÓN — respuesta vs esperada, checklist, solucionario (7
// bloques) tras «Mostrar solución», resuelto por mi cuenta, errores comunes,
// enlaces a las clases y autocalificación 0–5 por problema.
// ─────────────────────────────────────────────────────────────────────────────

function SmReviewScreen({ exam, onExit }: { exam: SmMockExam; onExit: () => void }) {
  const progress = useSmExamProgress()
  const { setView } = useUI()
  const attempt = progress.finished.find(f => f.examId === exam.id)
  if (!attempt) return null

  const answered = answeredLiteralKeys(attempt)
  const totalLiterals = countSmLiterals(exam)
  const total = totalSelfScore(attempt)
  const gradedCount = Object.keys(attempt.selfScores).length
  const solvedCount = exam.problems.reduce(
    (s, p) => s + p.literals.filter(l => progress.review.solved[smLiteralKey(exam.id, p.id, l.id)]).length, 0)
  // Problemas «no resueltos»: les falta algún literal por marcar como resuelto.
  const unsolvedProblems = exam.problems.filter(p =>
    p.literals.some(l => !progress.review.solved[smLiteralKey(exam.id, p.id, l.id)]))

  return (
    <>
      <header className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <ClipboardCheck className="h-6 w-6 text-amber-600 dark:text-amber-400" /> Revisión — {exam.label}
          </h2>
          <Button variant="outline" size="sm" onClick={onExit}>
            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Volver al selector
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
          <span className="rounded-full bg-muted/60 px-2 py-0.5">entregado el {fmtDate(attempt.finishedAt)}</span>
          <span className="rounded-full bg-muted/60 px-2 py-0.5">{fmtPts(attempt.elapsedMin)} min de {attempt.durationMin ?? '∞'}{attempt.durationMin ? ' min' : ''}</span>
          <span className="rounded-full bg-muted/60 px-2 py-0.5">{answered.length}/{totalLiterals} literales respondidos</span>
        </div>
      </header>

      {/* Resumen con autocalificación */}
      <Card className="border-amber-200/60 dark:border-amber-800/50">
        <CardContent className="space-y-4 p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
                <Award className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <div className="font-mono text-2xl font-bold leading-none text-amber-700 dark:text-amber-300">
                  {fmtPts(total)}<span className="text-base text-muted-foreground">/20</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {gradedCount > 0
                    ? `autocalificación · ${gradedCount}/${exam.problems.length} problemas calificados`
                    : 'sin calificar — ponte nota por problema abajo'}
                </div>
              </div>
            </div>
            <div className="text-[11px] leading-relaxed text-muted-foreground">
              Sé honesto: 5 = ruta completa y resultado correcto · 4–4.5 = ruta correcta con descuidos · 2.5–3.5 =
              mitad de la ruta · 0–2 = no salió. Los literales marcados como resueltos por mi cuenta:{' '}
              <strong className="text-foreground">{solvedCount}/{totalLiterals}</strong>.
            </div>
          </div>

          {/* Resumen por tema */}
          <div className="grid gap-2 sm:grid-cols-2">
            {exam.problems.map(p => {
              const score = attempt.selfScores[p.id]
              return (
                <div key={p.id} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs">
                  <span className="min-w-0 truncate">
                    <span className="font-mono font-bold text-amber-700 dark:text-amber-300">P{p.number}</span>{' '}
                    <span className="text-muted-foreground">{p.themeLabel}</span>
                  </span>
                  <span className={cn('shrink-0 font-mono font-bold', score === undefined ? 'text-muted-foreground' : 'text-amber-700 dark:text-amber-300')}>
                    {score === undefined ? 'sin nota' : `${fmtPts(score)}/5`}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Repaso recomendado de los problemas no resueltos */}
          {unsolvedProblems.length > 0 && (
            <div className="rounded-xl border border-dashed border-amber-300/60 bg-amber-50/40 p-4 dark:border-amber-800/50 dark:bg-amber-950/20">
              <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">Repaso recomendado — problemas con literales sin marcar como resueltos</div>
              <div className="mt-2 space-y-2">
                {unsolvedProblems.map(p => (
                  <div key={p.id} className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="mr-1 font-semibold">P{p.number} · {p.themeLabel}:</span>
                    {p.links.map(link => (
                      <button
                        key={link.lessonId}
                        type="button"
                        onClick={() => setView({ name: 'sm-lesson', lessonId: link.lessonId })}
                        className="min-h-8 rounded-full border border-amber-300/60 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800/60 dark:text-amber-200 dark:hover:bg-amber-950/40"
                      >
                        <NotebookPen className="mr-1 inline h-3 w-3" aria-hidden /> {link.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Problemas, uno por tarjeta */}
      <div className="space-y-4">
        {exam.problems.map(p => (
          <ProblemReview
            key={p.id}
            exam={exam}
            problem={p}
            attempt={attempt}
            revealed={progress.review.revealed}
            solved={progress.review.solved}
          />
        ))}
      </div>

      <div className="flex justify-center">
        <Button variant="outline" onClick={onExit}>
          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Volver al selector
        </Button>
      </div>
    </>
  )
}

/** La revisión de UN problema: enunciado, literales, autocalificación. */
function ProblemReview({ exam, problem, attempt, revealed, solved }: {
  exam: SmMockExam
  problem: SmExamProblem
  attempt: SmExamFinishedAttempt
  revealed: Record<string, boolean>
  solved: Record<string, boolean>
}) {
  const score = attempt.selfScores[problem.id]
  const anyRevealed = problem.literals.some(l => revealed[smLiteralKey(exam.id, problem.id, l.id)])
  const solvedAll = problem.literals.every(l => solved[smLiteralKey(exam.id, problem.id, l.id)])

  return (
    <Card className={cn('transition-colors', solvedAll && 'border-emerald-300/70 dark:border-emerald-800/70')}>
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold leading-snug">
              Problema {problem.number} — {problem.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
              <Badge variant="secondary" className="font-medium">{problem.themeLabel}</Badge>
              <span className="rounded-full bg-muted/60 px-2 py-0.5">{problem.points} pts</span>
              <span className="rounded-full bg-muted/60 px-2 py-0.5">~{problem.minutes} min</span>
              {solvedAll && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" aria-hidden /> resuelto por mi cuenta
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Autocalificación</span>
            <Select
              value={score === undefined ? '' : String(score)}
              onValueChange={v => setSmSelfScore(exam.id, problem.id, v === 'none' ? null : Number(v))}
            >
              <SelectTrigger className="h-9 w-[130px]" aria-label={`Autocalificación del problema ${problem.number}`}>
                <SelectValue placeholder="Sin calificar" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 11 }, (_, i) => i / 2).map(v => (
                  <SelectItem key={v} value={String(v)}>{fmtPts(v)} / 5 pts</SelectItem>
                ))}
                <SelectItem value="none">Sin calificar</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <details className="rounded-xl border border-border bg-muted/20">
          <summary className="cursor-pointer select-none px-4 py-2.5 text-sm font-medium text-muted-foreground">
            Enunciado del problema {problem.number}
          </summary>
          <div className="border-t border-border px-4 py-3">
            <BookMarkdown text={problem.statement} />
          </div>
        </details>

        {problem.literals.map(l => (
          <LiteralReview
            key={l.id}
            exam={exam}
            problem={problem}
            literal={l}
            answer={attempt.answers[smLiteralKey(exam.id, problem.id, l.id)] ?? ''}
            revealed={!!revealed[smLiteralKey(exam.id, problem.id, l.id)]}
            solved={!!solved[smLiteralKey(exam.id, problem.id, l.id)]}
          />
        ))}

        {/* Errores comunes: solo tras revelar el solucionario */}
        {anyRevealed && (
          <div className="rounded-xl border border-red-200/70 bg-red-50/50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
            <div className="flex items-center gap-2 text-sm font-semibold text-red-800 dark:text-red-300">
              <AlertTriangle className="h-4 w-4" aria-hidden /> Errores comunes en este problema
            </div>
            <ul className="mt-2 space-y-1.5 text-sm leading-6 text-muted-foreground">
              {problem.commonMistakes.map((m, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

/** La revisión de UN literal: tu respuesta, la esperada, el checklist y el
 * solucionario de 7 bloques tras «Mostrar solución». */
function LiteralReview({ exam, problem, literal, answer, revealed, solved }: {
  exam: SmMockExam
  problem: SmExamProblem
  literal: SmExamLiteral
  answer: string
  revealed: boolean
  solved: boolean
}) {
  const { setView } = useUI()
  const key = smLiteralKey(exam.id, problem.id, literal.id)
  const [checked, setChecked] = useState<Set<number>>(new Set())

  const toggleCriteria = (i: number) => {
    setChecked(prev => {
      const n = new Set(prev)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })
  }

  return (
    <div className="rounded-xl border border-border p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="rounded bg-violet-100 px-1.5 font-mono text-[13px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
          ({literal.id})
        </span>
        {literal.usesFrom && <Badge variant="outline" className="text-[10px]">reutiliza: {literal.usesFrom}</Badge>}
        <span className="ml-auto font-mono text-[10px] text-muted-foreground">{checked.size}/{literal.criteria.length} criterios</span>
      </div>
      <BookMarkdown text={literal.prompt} className="mb-3" />

      {/* Tu respuesta */}
      <div className="mb-3">
        <div className="mb-1 text-xs font-semibold text-muted-foreground">Tu respuesta</div>
        <Textarea
          readOnly
          value={answer}
          placeholder="(sin respuesta escrita)"
          aria-label={`Tu respuesta al literal (${literal.id})`}
          className="min-h-24 resize-none bg-muted/40 text-[13px] leading-6"
        />
      </div>

      {/* Respuesta esperada (autoevaluación antes del solucionario) */}
      <div className="mb-3 rounded-lg border border-emerald-200/80 bg-emerald-50/60 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/20">
        <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
          Respuesta esperada
        </div>
        <BookMarkdown text={literal.expected} className="mt-1 text-[13px] leading-6" />
      </div>

      {/* Checklist de criterios (informativo) */}
      <div className="mb-3 rounded-lg border border-dashed border-border bg-muted/20 p-3">
        <div className="text-[11px] font-semibold text-muted-foreground">
          Checklist antes de abrir el solucionario — marca lo que cumpliste
        </div>
        <div className="mt-2 space-y-1.5">
          {literal.criteria.map((c, i) => (
            <label
              key={i}
              className="flex cursor-pointer items-start gap-2.5 rounded-md px-1 py-0.5 text-[13px] leading-6 transition-colors hover:bg-muted/40"
            >
              <Checkbox
                checked={checked.has(i)}
                onCheckedChange={() => toggleCriteria(i)}
                className="mt-1"
                aria-label={`Criterio ${i + 1}`}
              />
              <span className={cn(checked.has(i) && 'text-muted-foreground line-through')}>{c}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Solucionario: 7 bloques tras «Mostrar solución» (revelado persistido) */}
      {!revealed ? (
        <Button variant="outline" size="sm" onClick={() => setSmLiteralRevealed(key, true)}>
          <Eye className="mr-1.5 h-3.5 w-3.5" /> Mostrar solución
        </Button>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold">Solución guiada — 7 bloques</span>
            <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={() => setSmLiteralRevealed(key, false)}>
              <EyeOff className="mr-1 h-3 w-3" /> Ocultar
            </Button>
          </div>
          {literal.solution.map((b, i) => {
            const meta = SM_SOLUTION_BLOCK_META[b.kind]
            if (b.kind === 'result') {
              return (
                <div
                  key={i}
                  className="rounded-lg border-2 border-emerald-300/80 bg-emerald-50/70 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/25"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    {meta.label}
                  </div>
                  <BookMarkdown text={b.text} className="mt-1 text-[14px] leading-7" />
                </div>
              )
            }
            return (
              <div key={i} className="rounded-lg border border-border bg-muted/25 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  {meta.label}
                </div>
                <BookMarkdown
                  text={b.text}
                  className={cn('mt-1', b.kind === 'development' ? 'text-[14px] leading-7' : 'text-[13px] leading-6')}
                />
              </div>
            )
          })}

          {/* Marcar como resuelto por mi cuenta (persistido) */}
          <Button
            variant={solved ? 'default' : 'outline'}
            size="sm"
            className={cn(solved && 'bg-emerald-600 text-white hover:bg-emerald-700')}
            onClick={() => toggleSmLiteralSolved(key)}
          >
            <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
            {solved ? 'Resuelto por mi cuenta' : 'Marcar como resuelto por mi cuenta'}
          </Button>

          {/* Enlaces a las clases que sostienen el literal */}
          {literal.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-muted-foreground">Teoría:</span>
              {literal.links.map(link => (
                <button
                  key={link.lessonId + link.label}
                  type="button"
                  onClick={() => setView({ name: 'sm-lesson', lessonId: link.lessonId })}
                  className="min-h-8 rounded-full border border-amber-300/60 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800/60 dark:text-amber-200 dark:hover:bg-amber-950/40"
                >
                  <NotebookPen className="mr-1 inline h-3 w-3" aria-hidden /> {link.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
