'use client'

import { useUI } from '@/lib/store'
import { getSubject } from '@/data/subjects'
import { ALL_CONCEPTS } from '@/data/concepts-2'
import { EXERCISES } from '@/data/exercises'
import { BOOK_PROBLEMS } from '@/data/book-problems'
import { CH4_TOPICS } from '@/data/ch4-topics'
import { CH5_TOPICS } from '@/data/ch5-topics'
import { Card, CardContent } from '@/components/ui/card'
import { StudyStreakWidget } from '@/components/study-streak-widget'
import { ContinueStudyingCard } from '@/components/continue-studying-card'
import { RecentlyViewedList } from '@/components/recently-viewed-list'
import {
  Atom, Thermometer, ArrowRight, Sparkles, BookOpen, ListChecks, BookMarked,
  Orbit, Boxes, Star, BarChart3, CalendarDays, NotebookPen, Timer,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// ─────────────────────────────────────────────────────────────────────────────
// HOME DE LA PLATAFORMA — QuantumNeo, estudio de Física.
// Presenta las DOS grandes áreas con igual peso: Mecánica Cuántica (Griffiths)
// y Mecánica Estadística (apuntes del Prof. Eduardo Ludeña). El resto de la
// página son herramientas globales de estudio (racha, continuar, favoritos…).
// ─────────────────────────────────────────────────────────────────────────────
export function Dashboard() {
  const { setView } = useUI()
  const quantum = getSubject('mecanica-cuantica')
  const stats = getSubject('mecanica-estadistica')

  return (
    <div className="space-y-6">
      {/* Identidad de la plataforma */}
      <header className="relative space-y-3 overflow-hidden rounded-2xl border border-teal-200/30 bg-gradient-to-br from-teal-50/80 via-emerald-50/40 to-transparent p-6 dark:border-teal-900/40 dark:from-teal-950/30 dark:via-emerald-950/10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-12 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/50 bg-white/70 px-3 py-1 text-xs font-medium text-teal-700 shadow-sm backdrop-blur dark:bg-teal-950/40 dark:text-teal-300">
            <Sparkles className="h-3.5 w-3.5" /> QuantumNeo · Plataforma de estudio de Física
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Dos asignaturas de la Física,{' '}
            <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-amber-600 bg-clip-text text-transparent dark:from-teal-400 dark:via-emerald-400 dark:to-amber-400">
              una sola plataforma
            </span>
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Aprende <span className="font-semibold text-foreground">mecánica cuántica</span> basada en el
            Griffiths y <span className="font-semibold text-foreground">física estadística</span> basada en las
            clases del profesor Eduardo Ludeña. Aquí no memorizas procedimientos: aprendes a{' '}
            <span className="font-semibold text-foreground">reconocer</span> qué tipo de problema tienes delante,{' '}
            <span className="font-semibold text-foreground">por qué</span> funciona cada método y{' '}
            <span className="font-semibold text-foreground">qué significa físicamente</span> cada paso.
          </p>
        </div>
      </header>

      {/* Las dos grandes áreas de estudio */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* — Mecánica Cuántica — */}
        <Card className="group cursor-pointer overflow-hidden border-teal-300/40 bg-gradient-to-br from-teal-50/60 via-card to-emerald-50/30 lift-on-hover hover:border-teal-400/70 dark:border-teal-800/40 dark:from-teal-950/20 dark:to-emerald-950/10">
          <button className="w-full p-6 text-left" onClick={() => setView({ name: 'subject', subjectId: quantum.id })}>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm">
                <Atom className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/50 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
                <BookOpen className="h-3 w-3" /> Griffiths · caps. 2 · 4 · 5
              </span>
            </div>
            <h2 className="text-xl font-bold">Mecánica Cuántica</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {quantum.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><BookOpen className="h-3 w-3" />{ALL_CONCEPTS.length} conceptos</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><ListChecks className="h-3 w-3" />{EXERCISES.length} ejercicios</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><BookMarked className="h-3 w-3" />{BOOK_PROBLEMS.length} problemas del libro</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><Orbit className="h-3 w-3" />{CH4_TOPICS.length} temas · cap. 4</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><Boxes className="h-3 w-3" />{CH5_TOPICS.length} temas · cap. 5</span>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-300">
              Entrar a la asignatura
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </Card>

        {/* — Mecánica Estadística — */}
        <Card className="group cursor-pointer overflow-hidden border-amber-300/40 bg-gradient-to-br from-amber-50/60 via-card to-orange-50/30 lift-on-hover hover:border-amber-400/70 dark:border-amber-800/40 dark:from-amber-950/20 dark:to-orange-950/10">
          <button className="w-full p-6 text-left" onClick={() => setView({ name: 'sm-course' })}>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
                <Thermometer className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/60 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                <BookOpen className="h-3 w-3" /> Curso activo · 26 clases
              </span>
            </div>
            <h2 className="text-xl font-bold">Mecánica Estadística</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {stats.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><NotebookPen className="h-3 w-3" />26 clases · 3 lotes</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5"><Timer className="h-3 w-3" />Simulador de examen final</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5">Prof. Eduardo Ludeña</span>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
              Entrar a las clases del curso
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </Card>
      </div>

      {/* Racha de estudio */}
      <StudyStreakWidget />

      {/* Continuar donde lo dejaste */}
      <ContinueStudyingCard />

      {/* Visto recientemente */}
      <RecentlyViewedList />

      {/* Herramientas globales */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <Star className="h-5 w-5 text-amber-500" /> Herramientas de la plataforma
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <GlobalTool label="Mis favoritos" desc="Material marcado en cualquier asignatura." icon={Star} tone="amber" onClick={() => setView({ name: 'bookmarks' })} />
          <GlobalTool label="Mi progreso" desc="Panel global de actividad y avance." icon={BarChart3} tone="teal" onClick={() => setView({ name: 'progress' })} />
          <GlobalTool label="Calendario de estudio" desc="Planifica tus sesiones de estudio." icon={CalendarDays} tone="sky" onClick={() => setView({ name: 'study-calendar' })} />
        </div>
      </div>
    </div>
  )
}

function GlobalTool({ label, desc, icon: Icon, tone, onClick }: { label: string; desc: string; icon: any; tone: 'amber' | 'teal' | 'sky'; onClick: () => void }) {
  const toneClasses: Record<string, string> = {
    amber: 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300',
    teal: 'bg-teal-100 text-teal-600 dark:bg-teal-950/40 dark:text-teal-300',
    sky: 'bg-sky-100 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300',
  }
  return (
    <Card className="group cursor-pointer lift-on-hover">
      <button className="flex w-full items-center gap-4 p-5 text-left" onClick={onClick}>
        <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <div className="font-semibold">{label}</div>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </button>
    </Card>
  )
}
