'use client'

import { useUI, type View } from '@/lib/store'
import { getSubject } from '@/data/subjects'
import { SECTIONS } from '@/data/structure'
import { ALL_CONCEPTS } from '@/data/concepts-2'
import { EXERCISES } from '@/data/exercises'
import { MODEL_PROBLEMS } from '@/data/model-problems'
import { BOOK_PROBLEMS } from '@/data/book-problems'
import { BOOK_POTENTIALS } from '@/data/book-potentials'
import { CH4_TOPICS } from '@/data/ch4-topics'
import { CH5_TOPICS } from '@/data/ch5-topics'
import { TAREA5_PROBLEMS } from '@/data/tarea5'
import { TAREA6_PROBLEMS } from '@/data/tarea6'
import { usePotentialsProgress } from '@/lib/potentials-progress'
import { useCh4Progress } from '@/lib/ch4-progress'
import { useCh5Progress } from '@/lib/ch5-progress'
import { useTarea5Progress } from '@/lib/tarea5-progress'
import { useTarea6Progress } from '@/lib/tarea6-progress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/stat-card'
import {
  Atom, BookOpen, ListChecks, Network, GraduationCap, Waves, Timer, GitBranch,
  ArrowRight, BookMarked, Spline, ClipboardList, ClipboardCheck, FlaskConical, AlarmClock, Orbit, Boxes,
  BrainCircuit, Star, Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Home de la asignatura Mecánica Cuántica: todo el contenido desarrollado del
// Griffiths (caps. 2, 4 y 5), organizado por capítulos y materiales.
export function SubjectQuantumHome() {
  const { setView } = useUI()
  const subject = getSubject('mecanica-cuantica')
  const { masteredCount: potentialsMastered } = usePotentialsProgress()
  const { masteredCount: ch4Mastered } = useCh4Progress()
  const { masteredCount: ch5Mastered } = useCh5Progress()
  const { masteredCount: t5Mastered } = useTarea5Progress()
  const { masteredCount: t6Mastered } = useTarea6Progress()

  // Capítulos desarrollados con su vista de entrada y sus cifras reales.
  const chapterCards = [
    {
      unit: subject.units[0],
      icon: BookOpen,
      to: { name: 'chapter-map' } as View,
      stats: [
        `${ALL_CONCEPTS.length} conceptos`,
        `${EXERCISES.length} ejercicios`,
        `${BOOK_PROBLEMS.length} problemas del libro`,
      ],
    },
    {
      unit: subject.units[1],
      icon: Orbit,
      to: { name: 'ch4-topics' } as View,
      stats: [
        `${CH4_TOPICS.length} temas`,
        `${ch4Mastered}/${CH4_TOPICS.length} dominados`,
        `Tarea 5 · ${t5Mastered}/${TAREA5_PROBLEMS.length}`,
      ],
    },
    {
      unit: subject.units[2],
      icon: Boxes,
      to: { name: 'ch5-topics' } as View,
      stats: [
        `${CH5_TOPICS.length} temas`,
        `${ch5Mastered}/${CH5_TOPICS.length} dominados`,
        `Tarea 6 · ${t6Mastered}/${TAREA6_PROBLEMS.length}`,
      ],
    },
  ]

  // Materiales de estudio transversales (libro, tareas, laboratorio, simulacro).
  const materials = [
    { label: 'Problemas del libro', desc: 'Los 49 originales del cap. 2, con solucionario correlacionado', icon: BookMarked, to: { name: 'book-problems' } as View, count: `${BOOK_PROBLEMS.length}` },
    { label: 'Potenciales del libro', desc: '§2.2–§2.6: derivaciones y pistas de aplicación', icon: Spline, to: { name: 'book-potentials' } as View, count: `${potentialsMastered}/${BOOK_POTENTIALS.length}` },
    { label: 'Tarea 5 · cap. 4', desc: 'Further Problems: 4.22, 4.23, 4.24…', icon: ClipboardList, to: { name: 'tarea5' } as View, count: `${t5Mastered}/${TAREA5_PROBLEMS.length}` },
    { label: 'Tarea 6 · cap. 5', desc: 'Assignment 6: 5.27, 5.29 y 5.30', icon: ClipboardCheck, to: { name: 'tarea6' } as View, count: `${t6Mastered}/${TAREA6_PROBLEMS.length}` },
    { label: 'TISE Lab · Assignment 4', desc: 'Resolución numérica de la TISE', icon: FlaskConical, to: { name: 'tise' } as View },
    { label: 'Examen · simulacro escrito', desc: '3 versiones con justificación por paso', icon: AlarmClock, to: { name: 'exam-prep' } as View, count: '3' },
  ]

  return (
    <div className="space-y-6">
      {/* Encabezado de la asignatura */}
      <header className="relative space-y-3 overflow-hidden rounded-2xl border border-teal-200/30 bg-gradient-to-br from-teal-50/80 via-emerald-50/40 to-transparent p-6 dark:border-teal-900/40 dark:from-teal-950/30 dark:via-emerald-950/10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-12 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setView({ name: 'dashboard' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground"
            >
              <ArrowRight className="h-3 w-3 rotate-180" /> Plataforma
            </button>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/50 bg-white/70 px-3 py-1 text-xs font-medium text-teal-700 shadow-sm backdrop-blur dark:bg-teal-950/40 dark:text-teal-300">
              <Atom className="h-3.5 w-3.5" /> {subject.source.label} · caps. 2 · 4 · 5
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Mecánica <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent dark:from-teal-400 dark:to-emerald-400">Cuántica</span>
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Aquí no memorizas procedimientos: aprendes a <span className="font-semibold text-foreground">reconocer</span> qué tipo de problema tienes delante,
            <span className="font-semibold text-foreground"> por qué</span> funciona cada método, y
            <span className="font-semibold text-foreground"> qué significa físicamente</span> cada paso.
          </p>
        </div>
      </header>

      {/* Cifras de la asignatura */}
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Conceptos" value={ALL_CONCEPTS.length} icon={BookOpen} tone="teal" />
        <StatCard label="Ejercicios guiados" value={EXERCISES.length} icon={ListChecks} tone="sky" />
        <StatCard label="Problemas modelo" value={MODEL_PROBLEMS.length} icon={GraduationCap} tone="violet" />
      </div>

      {/* Capítulos del Griffiths */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <BookOpen className="h-5 w-5 text-teal-600" /> Capítulos del Griffiths
          <span className="text-sm font-normal text-muted-foreground">· {SECTIONS.length} secciones en el cap. 2</span>
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {chapterCards.map(({ unit, icon: Icon, to, stats }) => (
            <Card key={unit.id} className="cursor-pointer lift-on-hover hover:border-teal-400/70">
              <button className="w-full text-left" onClick={() => setView(to)}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 dark:text-teal-400">
                    <span className="rounded bg-teal-50 px-1.5 py-0.5 font-mono dark:bg-teal-950/50">{unit.label}</span>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <CardTitle className="text-base leading-snug">{unit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-3 text-xs text-muted-foreground">{unit.subtitle}</p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                    {stats.map(s => (
                      <span key={s} className="inline-flex items-center rounded-full bg-muted/60 px-2 py-0.5">{s}</span>
                    ))}
                  </div>
                </CardContent>
              </button>
            </Card>
          ))}
        </div>
      </div>

      {/* Materiales de estudio */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <ListChecks className="h-5 w-5 text-teal-600" /> Materiales de estudio
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {materials.map(m => {
            const Icon = m.icon
            return (
              <Card key={m.label} className="cursor-pointer lift-on-hover hover:border-teal-400/70">
                <button className="flex w-full items-center gap-3 p-4 text-left" onClick={() => setView(m.to)}>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-600 dark:bg-teal-950/40 dark:text-teal-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {m.label}
                      {m.count !== undefined && (
                        <span className="rounded-full bg-muted/60 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-muted-foreground">{m.count}</span>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{m.desc}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </button>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Flujo de estudio */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-teal-600" /> Flujo de estudio recomendado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { n: 1, t: 'Estudia los conceptos', d: 'Cada concepto en 5 capas: intuición, matemática, interpretación, conexión con Griffiths y comprobación.', to: () => setView({ name: 'chapter-map' }), icon: BookOpen, tone: 'teal' },
              { n: 2, t: 'Recorre el árbol de decisión', d: 'Aprende a reconocer qué tipo de problema tienes delante y qué método usar. Cada nodo explica por qué.', to: () => setView({ name: 'decision-tree' }), icon: Network, tone: 'amber' },
              { n: 3, t: 'Mira "¿Qué hace Griffiths?"', d: 'Disección de cada problema modelo: objetivo, método, condiciones, resultado, significado físico.', to: () => setView({ name: 'model-problem', problemId: MODEL_PROBLEMS[0].id }), icon: GraduationCap, tone: 'violet' },
              { n: 4, t: 'Resuelve ejercicios guiados', d: 'Preguntas orientadoras, pistas progresivas, solución paso a paso con botón "¿Por qué?".', to: () => setView({ name: 'exercises-list' }), icon: ListChecks, tone: 'sky' },
              { n: 5, t: 'Juega con las visualizaciones', d: 'Mueve parámetros y observa cómo cambia la física: pozos, oscilador, barreras, tunneling.', to: () => setView({ name: 'visualizations' }), icon: Waves, tone: 'emerald' },
              { n: 6, t: 'Ponte a prueba: modo examen', d: 'Sin pistas, preguntas variadas, y al final un informe de conceptos a reforzar.', to: () => setView({ name: 'exam' }), icon: Timer, tone: 'rose' },
            ].map(s => {
              const Icon = s.icon
              const toneMap: Record<string, string> = {
                teal: 'from-teal-500 to-emerald-600',
                amber: 'from-amber-500 to-orange-600',
                violet: 'from-violet-500 to-purple-600',
                sky: 'from-sky-500 to-blue-600',
                emerald: 'from-emerald-500 to-green-600',
                rose: 'from-rose-500 to-pink-600',
              }
              return (
                <li key={s.n}>
                  <button onClick={s.to} className="group relative h-full w-full overflow-hidden rounded-xl border border-border bg-card/70 p-4 text-left lift-on-hover hover:border-teal-400/70">
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className={cn('flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white shadow-sm', toneMap[s.tone])}>{s.n}</span>
                      <Icon className="h-4 w-4 text-muted-foreground transition-transform group-hover:scale-110" />
                    </div>
                    <div className="mb-1 font-semibold text-sm">{s.t}</div>
                    <p className="text-xs text-muted-foreground">{s.d}</p>
                  </button>
                </li>
              )
            })}
          </ol>
        </CardContent>
      </Card>

      {/* Training & exam & review */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="cursor-pointer border-amber-200/60 bg-amber-50/40 dark:bg-amber-950/20 lift-on-hover" >
          <button className="w-full p-6 text-left" onClick={() => setView({ name: 'training' })}>
            <div className="mb-2 flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-amber-600" />
              <span className="font-semibold">Entrenamiento intensivo</span>
            </div>
            <p className="text-sm text-muted-foreground">Elige 30 min, 1 h o 10 problemas, de ejercicios guiados o de los problemas del libro. La sesión se adapta: refuerza lo que fallaste, acelera lo que dominas.</p>
          </button>
        </Card>
        <Card className="cursor-pointer border-violet-200/60 bg-violet-50/40 dark:bg-violet-950/20 lift-on-hover">
          <button className="w-full p-6 text-left" onClick={() => setView({ name: 'review' })}>
            <div className="mb-2 flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-violet-600" />
              <span className="font-semibold">Repaso adaptativo</span>
            </div>
            <p className="text-sm text-muted-foreground">Analiza tu progreso y construye una sesión a medida: refuerza tus conceptos más débiles primero.</p>
          </button>
        </Card>
        <Card className="cursor-pointer border-rose-200/60 bg-rose-50/40 dark:bg-rose-950/20 lift-on-hover">
          <button className="w-full p-6 text-left" onClick={() => setView({ name: 'exam' })}>
            <div className="mb-2 flex items-center gap-2">
              <Timer className="h-5 w-5 text-rose-600" />
              <span className="font-semibold">Modo examen</span>
            </div>
            <p className="text-sm text-muted-foreground">Sin pistas. Elige ejercicios de la plataforma o los problemas del libro y compara con el solucionario. Al final: informe de conceptos y secciones a reforzar.</p>
          </button>
        </Card>
      </div>

      {/* Bookmarks + SM-2 shortcuts */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="cursor-pointer border-amber-200/40 bg-gradient-to-r from-amber-50/30 to-transparent dark:from-amber-950/10 lift-on-hover">
          <button className="flex w-full items-center gap-4 p-5 text-left" onClick={() => setView({ name: 'bookmarks' })}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
              <Star className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">Mis favoritos</div>
              <p className="text-sm text-muted-foreground">Conceptos y ejercicios marcados para revisar más tarde.</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>
        </Card>
        <Card className="cursor-pointer border-sky-200/40 bg-gradient-to-r from-sky-50/30 to-transparent dark:from-sky-950/10 lift-on-hover">
          <button className="flex w-full items-center gap-4 p-5 text-left" onClick={() => setView({ name: 'spaced-repetition' })}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300">
              <Zap className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">Memoria a largo plazo (SM-2)</div>
              <p className="text-sm text-muted-foreground">Repetición espaciada: optimiza el tiempo de estudio.</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>
        </Card>
      </div>
    </div>
  )
}
