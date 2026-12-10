'use client'

import { useUI } from '@/lib/store'
import { SECTIONS, getSectionsForChapter } from '@/data/structure'
import { ALL_CONCEPTS } from '@/data/concepts-2'
import { EXERCISES } from '@/data/exercises'
import { BOOK_PROBLEMS } from '@/data/book-problems'
import { BOOK_POTENTIALS } from '@/data/book-potentials'
import { CH4_TOPICS } from '@/data/ch4-topics'
import { TAREA5_PROBLEMS } from '@/data/tarea5'
import { TAREA6_PROBLEMS } from '@/data/tarea6'
import { CH5_TOPICS } from '@/data/ch5-topics'
import { SM_LESSONS } from '@/data/sm-lessons'
import { usePotentialsProgress } from '@/lib/potentials-progress'
import { useCh4Progress } from '@/lib/ch4-progress'
import { useCh5Progress } from '@/lib/ch5-progress'
import { useSmProgress } from '@/lib/sm-progress'
import { useSmProblemsProgress } from '@/lib/sm-problems-progress'
import { TOTAL_SM_PROBLEMS } from '@/data/sm-problems'
import { useTarea5Progress } from '@/lib/tarea5-progress'
import { useTarea6Progress } from '@/lib/tarea6-progress'
import { MODEL_PROBLEMS } from '@/data/model-problems'
import { getSubject, type Subject, type SubjectId } from '@/data/subjects'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, BookOpen, ListChecks, GitBranch, Network, Atom,
  GraduationCap, Timer, BarChart3, ChevronDown, ChevronRight, Waves, Brain, Star, Share2, X, Zap, CalendarDays,
  BookMarked, Spline, Orbit, ClipboardList, Boxes, ClipboardCheck, FlaskConical, AlarmClock, NotebookPen,
} from 'lucide-react'
import { useState } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR DE LA PLATAFORMA — QuantumNeo · estudio de Física.
// Arriba: conmutador entre las dos asignaturas (Mecánica Cuántica / Mecánica
// Estadística). Debajo, la navegación de la asignatura activa; abajo, las
// herramientas globales de la plataforma.
// ─────────────────────────────────────────────────────────────────────────────
export function Sidebar() {
  const { view, setView, sidebarOpen, setSidebarOpen, sidebarCollapsed, activeSubject } = useUI()
  const { masteredCount: potentialsMastered } = usePotentialsProgress()
  const { masteredCount: ch4Mastered } = useCh4Progress()
  const { masteredCount: t5Mastered } = useTarea5Progress()
  const { masteredCount: t6Mastered } = useTarea6Progress()
  const { masteredCount: ch5Mastered } = useCh5Progress()
  const { masteredCount: smMastered } = useSmProgress()
  const { masteredCount: smProblemsMastered } = useSmProblemsProgress()
  const chapter = getSectionsForChapter('ch2')
  const sections = chapter.length > 0 ? chapter : SECTIONS.filter(s => s.chapterId === 'ch2')
  const [openSections, setOpenSections] = useState<Set<string>>(new Set([sections[0]?.id]))

  const isQuantum = activeSubject === 'mecanica-cuantica'

  const toggleSection = (id: string) => {
    setOpenSections(prev => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  // Navega y cierra el drawer en móvil; en desktop el sidebar es fijo (lg:translate-x-0)
  const go = (fn: () => void) => () => {
    fn()
    setSidebarOpen(false)
  }

  const navItem = (label: string, icon: any, active: boolean, onClick: () => void, count?: number | string) => {
    // Los componentes JSX deben empezar en mayúscula (icon → Icon);
    // en minúscula React lo trata como etiqueta DOM desconocida y no renderiza nada.
    const Icon = icon
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'group flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-all',
          active
            ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-sm'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )}
      >
        <Icon className={cn('h-4 w-4 shrink-0 transition-transform', !active && 'group-hover:scale-110')} />
        <span className="flex-1 text-left">{label}</span>
        {count !== undefined && (
          <span className={cn('rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums',
            active ? 'bg-white/25' : 'bg-muted group-hover:bg-background')}>
            {count}
          </span>
        )}
      </button>
    )
  }

  const groupLabel = (text: string) => (
    <div className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
      {text}
    </div>
  )

  return (
    <>
      {/* mobile overlay with blur */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-40 w-72 shrink-0 border-r border-border bg-sidebar/95 backdrop-blur transition-all duration-300 ease-out lg:static lg:translate-x-0 lg:bg-sidebar',
        sidebarOpen ? 'translate-x-0 shadow-xl lg:shadow-none' : '-translate-x-full',
        // Escritorio: la barra es minimizable — al contraerse su ancho cierra a 0
        // y el contenido principal queda centrado en la pantalla. `lg:invisible`
        // (con transition-all) la oculta solo al final del colapso, para que la
        // animación se vea y los elementos ocultos salgan del orden de tabulación.
        // En móvil nada cambia: la barra sigue siendo un drawer (sidebarOpen).
        sidebarCollapsed && 'lg:w-0 lg:overflow-hidden lg:border-r-0 lg:shadow-none lg:invisible'
      )}>
        <div className="flex h-full flex-col">
          {/* Marca de la plataforma → click lleva al home de la plataforma */}
          <div className="flex items-center justify-between gap-2.5 border-b border-sidebar-border px-4 py-4">
            <button type="button" onClick={go(() => setView({ name: 'dashboard' }))} className="flex items-center gap-2.5 rounded-md text-left" title="Inicio · plataforma">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm">
                <Atom className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">QuantumNeo</div>
                <div className="text-[11px] text-muted-foreground">Plataforma de estudio de Física</div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted lg:hidden"
              aria-label="Cerrar menú"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Conmutador de asignaturas */}
          <SubjectSwitcher activeSubject={activeSubject} onSelect={(id) => {
            setView({ name: 'subject', subjectId: id })
            setSidebarOpen(false)
          }} />

          <nav className="flex-1 space-y-1 overflow-y-auto p-3">
            {isQuantum ? (
              <>
                {/* ————— MECÁNICA CUÁNTICA ————— */}
                {navItem('Panel de la asignatura', LayoutDashboard,
                  view.name === 'subject' && view.subjectId === 'mecanica-cuantica',
                  go(() => setView({ name: 'subject', subjectId: 'mecanica-cuantica' })))}
                {groupLabel('Mecánica Cuántica · Griffiths')}
                {navItem('Conceptos · cap. 2', BookOpen, view.name === 'concept' || view.name === 'chapter-map', go(() => setView({ name: 'chapter-map' })), ALL_CONCEPTS.length)}
                {navItem('Ejercicios guiados', ListChecks, view.name === 'exercises-list' || view.name === 'exercise', go(() => setView({ name: 'exercises-list' })), EXERCISES.length)}
                {navItem('Problemas del libro', BookMarked, view.name === 'book-problems' || view.name === 'book-problem', go(() => setView({ name: 'book-problems' })), BOOK_PROBLEMS.length)}
                {navItem('Potenciales del libro', Spline, view.name === 'book-potentials' || view.name === 'book-potential', go(() => setView({ name: 'book-potentials' })), `${potentialsMastered}/${BOOK_POTENTIALS.length}`)}
                {navItem('Mapa de relaciones', Share2, view.name === 'concept-graph', go(() => setView({ name: 'concept-graph' })))}

                {groupLabel('Capítulos y tareas')}
                {navItem('Capítulo 4 · 3D y espín', Orbit, view.name === 'ch4-topics' || view.name === 'ch4-topic', go(() => setView({ name: 'ch4-topics' })), `${ch4Mastered}/${CH4_TOPICS.length}`)}
                {navItem('Capítulo 5 · Partículas idénticas', Boxes, view.name === 'ch5-topics' || view.name === 'ch5-topic', go(() => setView({ name: 'ch5-topics' })), `${ch5Mastered}/${CH5_TOPICS.length}`)}
                {navItem('Tarea 5 · cap. 4', ClipboardList, view.name === 'tarea5' || view.name === 'tarea5-problem', go(() => setView({ name: 'tarea5' })), `${t5Mastered}/${TAREA5_PROBLEMS.length}`)}
                {navItem('Tarea 6 · cap. 5', ClipboardCheck, view.name === 'tarea6' || view.name === 'tarea6-problem', go(() => setView({ name: 'tarea6' })), `${t6Mastered}/${TAREA6_PROBLEMS.length}`)}

                {groupLabel('Herramientas')}
                {navItem('TISE Lab · Assignment 4', FlaskConical, view.name === 'tise', go(() => setView({ name: 'tise' })))}
                {navItem('Examen · simulacro escrito', AlarmClock, view.name === 'exam-prep', go(() => setView({ name: 'exam-prep' })))}
                {navItem('Árbol de decisión', Network, view.name === 'decision-tree', go(() => setView({ name: 'decision-tree' })))}
                {navItem('¿Qué hace Griffiths?', GraduationCap, view.name === 'model-problem', go(() => setView({ name: 'model-problem', problemId: MODEL_PROBLEMS[0].id })), MODEL_PROBLEMS.length)}
                {navItem('Visualizaciones', Waves, view.name === 'visualizations', go(() => setView({ name: 'visualizations' })))}

                {/* Secciones del capítulo 2 (árbol de conceptos) */}
                <div className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Capítulo 2 — secciones y conceptos
                </div>
                {sections.map(s => {
                  const open = openSections.has(s.id)
                  const conceptCount = ALL_CONCEPTS.filter(c => c.sectionId === s.id).length
                  return (
                    <div key={s.id}>
                      <button
                        type="button"
                        onClick={() => toggleSection(s.id)}
                        className="flex w-full items-center gap-1.5 rounded-md px-3 py-1.5 text-left text-sm text-muted-foreground hover:bg-muted"
                      >
                        {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                        <span className="flex-1 truncate">{s.id} · {s.title}</span>
                        <span className="text-[10px] text-muted-foreground">{conceptCount}</span>
                      </button>
                      {open && (
                        <div className="ml-3 border-l border-sidebar-border pl-2.5">
                          {ALL_CONCEPTS.filter(c => c.sectionId === s.id).map(c => {
                            const isActive = view.name === 'concept' && view.conceptId === c.id
                            return (
                              <button
                                key={c.id}
                                type="button"
                                onClick={go(() => setView({ name: 'concept', conceptId: c.id }))}
                                className={cn(
                                  'group flex w-full items-start gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-all',
                                  isActive
                                    ? 'bg-teal-50 font-medium text-teal-900 dark:bg-teal-950/40 dark:text-teal-100 nav-active-bar pl-3'
                                    : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                                )}
                              >
                                <span className={cn(
                                  'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                                  isActive ? 'bg-teal-500' : 'bg-current/30 group-hover:bg-current/50'
                                )} />
                                <span className="flex-1 leading-snug">{c.title}</span>
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </>
            ) : (
              <>
                {/* ————— MECÁNICA ESTADÍSTICA ————— */}
                {navItem('Panel de la asignatura', LayoutDashboard,
                  view.name === 'subject' && view.subjectId === 'mecanica-estadistica',
                  go(() => setView({ name: 'subject', subjectId: 'mecanica-estadistica' })))}
                {groupLabel('Mecánica Estadística · Prof. Eduardo Ludeña')}
                {navItem('Clases del curso', NotebookPen, view.name === 'sm-course' || view.name === 'sm-lesson', go(() => setView({ name: 'sm-course' })), `${smMastered}/${SM_LESSONS.length}`)}
                {navItem('Tareas y Study Problems', ClipboardList, view.name === 'sm-problems' || view.name === 'sm-problem', go(() => setView({ name: 'sm-problems' })), `${smProblemsMastered}/${TOTAL_SM_PROBLEMS}`)}
                {navItem('Simulador de examen', Timer, view.name === 'sm-exam', go(() => setView({ name: 'sm-exam' })))}
              </>
            )}
          </nav>

          {/* Herramientas globales y de estudio */}
          <div className="space-y-1 border-t border-sidebar-border p-3">
            {isQuantum && (
              <>
                {navItem('Repaso adaptativo', Brain, view.name === 'review', go(() => setView({ name: 'review' })))}
                {navItem('Memoria a largo plazo', Zap, view.name === 'spaced-repetition', go(() => setView({ name: 'spaced-repetition' })))}
                {navItem('Modo examen', Timer, view.name === 'exam', go(() => setView({ name: 'exam' })))}
                {navItem('Entrenamiento', GitBranch, view.name === 'training', go(() => setView({ name: 'training' })))}
              </>
            )}
            {navItem('Mis favoritos', Star, view.name === 'bookmarks', go(() => setView({ name: 'bookmarks' })))}
            {navItem('Mi progreso', BarChart3, view.name === 'progress', go(() => setView({ name: 'progress' })))}
            {navItem('Calendario', CalendarDays, view.name === 'study-calendar', go(() => setView({ name: 'study-calendar' })))}
          </div>
        </div>
      </aside>
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Conmutador de asignaturas: dos botones con igual peso visual. El de cuántica
// usa el acento teal/emerald de siempre; el de estadística estrena el ámbar.
// ─────────────────────────────────────────────────────────────────────────────
function SubjectSwitcher({
  activeSubject,
  onSelect,
}: {
  activeSubject: SubjectId
  onSelect: (id: SubjectId) => void
}) {
  const quantum: Subject = getSubject('mecanica-cuantica')
  const stats: Subject = getSubject('mecanica-estadistica')

  const items = [
    { subject: quantum, active: activeSubject === quantum.id },
    { subject: stats, active: activeSubject === stats.id },
  ]

  return (
    <div className="grid grid-cols-2 gap-2 border-b border-sidebar-border p-3" role="tablist" aria-label="Asignaturas">
      {items.map(({ subject, active }) => {
        const Icon = subject.icon
        return (
          <button
            key={subject.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(subject.id)}
            className={cn(
              'flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-center transition-all',
              active
                ? subject.accent === 'teal'
                  ? 'border-teal-500/60 bg-gradient-to-b from-teal-500/15 to-emerald-500/10 text-teal-800 shadow-sm dark:text-teal-200'
                  : 'border-amber-500/60 bg-gradient-to-b from-amber-500/15 to-orange-500/10 text-amber-800 shadow-sm dark:text-amber-200'
                : 'border-sidebar-border bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <span
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-md',
                active
                  ? subject.accent === 'teal'
                    ? 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white'
                    : 'bg-gradient-to-br from-amber-500 to-orange-600 text-white'
                  : 'bg-muted text-muted-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-semibold leading-tight">{subject.name}</span>
            <span className="text-[9px] font-medium uppercase tracking-wide opacity-70">
              {subject.source.kind === 'textbook' ? 'Griffiths' : 'Prof. Ludeña'}
            </span>
          </button>
        )
      })}
    </div>
  )
}
