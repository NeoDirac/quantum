'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM LESSON — el LECTOR DE CLASES de Física Estadística (Prof. Eduardo Ludeña).
// ════════════════════════════════════════════════════════════════════════════
// Una vista de LECTURA (no una sucesión de tarjetas): columna única centrada
// max-w-3xl con tipografía generosa y, en lg+, un índice (TOC) sticky lateral
// con anclas a las secciones y estado de scroll (IntersectionObserver). En
// móvil, un subheader sticky abre el índice en un Sheet.
//
// Secciones en orden: cabecera (badges + figura + «Marcar como dominada»),
// objetivos, motivación, prerrequisitos, el montaje, desarrollo guiado
// (stepper persistido), resultados clave, ejemplos resueltos (siempre
// visibles), ejercicios propuestos (solución diferida con confirmación
// suave, persistida), preguntas tipo examen (checklist), escalera de pistas
// (revelado gradual + aplicación paso a paso), errores comunes, aplicaciones,
// síntesis y pie con navegación Anterior/Siguiente y procedencia.
//
// El contenido proviene EXCLUSIVAMENTE de los campos de la SmLesson (ficha
// base + enriquecimiento fusionado en data/sm-lessons/index.ts); aquí solo
// se construye la interfaz. Persistencia: sm-progress (localStorage).

import { useEffect, useMemo, useState } from 'react'
import { useUI } from '@/lib/store'
import {
  SM_LESSONS, getSmLesson, SM_LOTE_LABELS, totalSmAppSteps,
} from '@/data/sm-lessons'
import type {
  SmLesson, SmLessonEnrichment, SmHint, SmExample, SmExercise, SmHintKind,
} from '@/data/sm-lessons'
import { POTENTIAL_KIND_META } from '@/data/book-potentials'
import { useSmProgress } from '@/lib/sm-progress'
import { recordView } from '@/lib/recently-viewed'
import { BookMarkdown } from '@/components/book-markdown'
import { SmFigureGraph } from '@/components/sm/sm-figure'
import { SmVisual, hasSmVisual } from '@/components/sm/sm-visuals'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { BlockMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  ArrowLeft, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Star,
  CheckCircle2, Lock, Lightbulb, RotateCcw, PlayCircle, BadgeCheck,
  PenLine, Wrench, Eye, Footprints, XCircle, Award, Link2, BookMarked,
  Sparkles, Hourglass, Dumbbell, ListOrdered, Info,
} from 'lucide-react'

/** La lección tal como llega del registro: base + enriquecimiento fusionado. */
type EnrichedLesson = SmLesson & Partial<SmLessonEnrichment>

/** Etiquetas de tipo de ejercicio. */
const EXERCISE_TYPE_LABEL: Record<SmExercise['type'], string> = {
  conceptual: 'Conceptual',
  derivacion: 'Derivación',
  calculo: 'Cálculo',
  integrador: 'Integrador',
}

// Estrellas de dificultad técnica (1–3), convención de puntos.
function DifficultyStars({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400" title={`Dificultad técnica: ${n} de 3`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden />)}
    </span>
  )
}

/** Una sección anclada del lector: título h2 con borde inferior suave. */
function Section({ id, title, hint, children }: {
  id: string
  title: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 pt-1">
      <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-border/70 pb-2">
        <h2 className="text-lg font-bold tracking-tight text-amber-800 dark:text-amber-200">{title}</h2>
        {hint && <span className="text-[10.5px] text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </section>
  )
}

/** Las secciones anclables que existen en ESTA lección (para el TOC). */
function buildSections(l: EnrichedLesson): { id: string; label: string }[] {
  const out: { id: string; label: string }[] = []
  if (l.objectives?.length) out.push({ id: 'objetivos', label: 'Objetivos' })
  if (l.vignette) out.push({ id: 'motivacion', label: 'Motivación' })
  if (l.prerequisites?.length) out.push({ id: 'prerrequisitos', label: 'Prerrequisitos' })
  if (l.setup.length) out.push({ id: 'montaje', label: 'El montaje' })
  if (hasSmVisual(l.id)) out.push({ id: 'visual', label: 'Visualización' })
  if (l.derivation.steps.length) out.push({ id: 'desarrollo', label: 'Desarrollo guiado' })
  if (l.keyResults.length) out.push({ id: 'resultados', label: 'Resultados clave' })
  if (l.examples?.length) out.push({ id: 'ejemplos', label: 'Ejemplos resueltos' })
  if (l.exercises?.length) out.push({ id: 'ejercicios', label: 'Ejercicios propuestos' })
  if (l.examQuestions.length) out.push({ id: 'examen', label: 'Preguntas tipo examen' })
  if (l.hints.length) out.push({ id: 'pistas', label: 'Escalera de pistas' })
  if (l.commonMistakes.length) out.push({ id: 'errores', label: 'Errores comunes' })
  if (l.applications?.length) out.push({ id: 'aplicaciones', label: 'Aplicaciones' })
  if (l.synthesis?.length) out.push({ id: 'sintesis', label: 'Síntesis' })
  return out
}

// ─────────────────────────────────────────────────────────────────────────────
// VISTA PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────────

export function SmLessonView({ lessonId }: { lessonId: string }) {
  const { setView } = useUI()
  const l = getSmLesson(lessonId)
  const { progress, setHintsUsed, toggleQuestion, toggleMastered } = useSmProgress()
  // Destello temporal de la pista a la que lleva el enlace de una pregunta de examen.
  const [flashHint, setFlashHint] = useState<number | null>(null)
  const [tocOpen, setTocOpen] = useState(false)
  const [active, setActive] = useState('')

  const sections = useMemo(
    () => (l ? buildSections(l as EnrichedLesson) : []),
    [lessonId],
  )

  // Registrar la visita para «Visto recientemente» (panel de inicio).
  useEffect(() => {
    if (l) recordView({ type: 'sm-lesson', id: l.id, title: `${l.nota} — ${l.originalTitle}`, sectionId: l.nota })
  }, [lessonId])

  // Estado de scroll: qué sección está en pantalla (para el TOC).
  useEffect(() => {
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [lessonId, sections])

  if (!l) {
    return (
      <div className="rounded-lg border border-border bg-muted/30 p-8 text-center">
        <div className="text-lg font-semibold">Clase no encontrada</div>
        <p className="mt-1 text-sm text-muted-foreground">La nota solicitada no existe en el registro del curso.</p>
        <button
          type="button"
          onClick={() => setView({ name: 'sm-course' })}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Volver al curso
        </button>
      </div>
    )
  }

  const lesson = l as EnrichedLesson
  const mastered = !!progress[lesson.id]?.mastered
  const stub = lesson.setup.length === 0 && lesson.hints.length === 0

  // Anterior / siguiente dentro del orden del curso (por order).
  const sorted = [...SM_LESSONS].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex(x => x.id === lesson.id)
  const prev = idx > 0 ? sorted[idx - 1] : null
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null

  // Identificador de la nota para el pie de procedencia: 'Nota 13p' → '13P'.
  const notaSlug = lesson.nota.replace(/^Nota\s*/i, '').toUpperCase()

  // Lleva a la pista que ataca una pregunta de examen: la revela si aún está
  // bloqueada, hace scroll suave y la destaca un instante.
  const goToHint = (hintIndex: number) => {
    const revealed = progress[lesson.id]?.hintsUsed ?? 0
    if (revealed <= hintIndex) setHintsUsed(lesson.id, hintIndex + 1)
    setFlashHint(hintIndex)
    window.setTimeout(() => {
      document.getElementById(`sm-pista-${hintIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 90)
    window.setTimeout(() => setFlashHint(f => (f === hintIndex ? null : f)), 2600)
  }

  const goToSection = (id: string) => {
    setTocOpen(false)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  // ── STUB: la clase llega en una ola de contenido (estado transitorio) ──────
  if (stub) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => setView({ name: 'sm-course' })}
            className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            title="Volver al curso"
            aria-label="Volver a las clases del curso"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="font-mono text-[10px]">{lesson.nota}</Badge>
              <Badge variant="outline" className="text-[10px]" title={SM_LOTE_LABELS[lesson.lote]}>Lote {lesson.lote}</Badge>
              <DifficultyStars n={lesson.difficulty} />
              <span>·</span>
              <span>{lesson.pages} {lesson.pages === 1 ? 'página' : 'páginas'}</span>
            </div>
            <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{lesson.title}</h1>
            <p className="text-xs italic text-muted-foreground">{lesson.originalTitle}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{lesson.tagline}</p>
          </div>
        </div>

        <Card className="border-dashed">
          <CardContent className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
              <Hourglass className="h-6 w-6" aria-hidden />
            </div>
            <div className="text-base font-semibold">Esta clase se está incorporando</div>
            <p className="mx-auto max-w-md text-sm leading-6 text-muted-foreground">
              La nota <strong>{lesson.nota}</strong> ya está registrada y analizada en el repositorio del curso
              (<span className="font-mono text-[11px]">statistical-knowledge/notes/NOTA_{notaSlug}.md</span>).
              Su clase completa —motivación, montaje, derivación guiada, pistas y ejercicios— llega en la
              próxima ola de contenido, siguiendo el orden del curso.
            </p>
            <div className="flex justify-center rounded-xl border border-amber-200/50 bg-background/70 p-3 dark:border-amber-800/40">
              <SmFigureGraph type={lesson.figure} large className="max-w-md" />
            </div>
            <button
              type="button"
              onClick={() => setView({ name: 'sm-course' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Volver a las clases del curso
            </button>
          </CardContent>
        </Card>

        <PrereqButtons lesson={lesson} />

        <PrevNextNav prev={prev} next={next} onGo={id => setView({ name: 'sm-lesson', lessonId: id })} />
      </div>
    )
  }

  // ── El TOC (compartido por el aside de escritorio y el Sheet móvil) ───────
  const tocList = (
    <ol className="space-y-0.5">
      {sections.map(s => (
        <li key={s.id}>
          <button
            type="button"
            onClick={() => goToSection(s.id)}
            aria-current={active === s.id ? 'true' : undefined}
            className={cn(
              'flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50',
              active === s.id
                ? 'bg-amber-100/70 font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full transition-colors', active === s.id ? 'bg-amber-500' : 'bg-muted-foreground/40')} aria-hidden />
            <span className="leading-snug">{s.label}</span>
          </button>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8 xl:gap-12">
      {/* TOC sticky lateral (escritorio) */}
      <aside className="hidden lg:block" aria-label="Índice de la clase">
        <nav className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-8 pr-1">
          <div className="mb-2 flex items-center gap-2 px-2.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <ListOrdered className="h-3.5 w-3.5" aria-hidden /> Índice de la clase
          </div>
          {tocList}
          <div className="mt-4 rounded-lg border border-dashed border-border/70 bg-muted/20 px-2.5 py-2 text-[10.5px] leading-4 text-muted-foreground">
            <span className="font-mono">{lesson.nota}</span> · {lesson.originalTitle}
          </div>
        </nav>
      </aside>

      {/* Columna de lectura */}
      <div className="min-w-0 max-w-3xl">
        {/* Subheader sticky móvil: botón Índice */}
        <div className="sticky top-14 z-10 -mx-1 mb-4 flex items-center gap-2 rounded-lg border border-border/70 bg-background/95 px-2.5 py-2 backdrop-blur lg:hidden">
          <Badge variant="secondary" className="font-mono text-[10px]">{lesson.nota}</Badge>
          <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{lesson.title}</span>
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-amber-400 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:hover:text-amber-300"
            aria-label="Abrir el índice de la clase"
          >
            <ListOrdered className="h-3.5 w-3.5" aria-hidden /> Índice
          </button>
        </div>

        {/* 1 · Cabecera */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setView({ name: 'sm-course' })}
                className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
                title="Volver al curso"
                aria-label="Volver a las clases del curso"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </button>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="font-mono text-[10px]">{lesson.nota}</Badge>
                  <Badge variant="outline" className="text-[10px]" title={SM_LOTE_LABELS[lesson.lote]}>Lote {lesson.lote}</Badge>
                  <span>dificultad</span>
                  <DifficultyStars n={lesson.difficulty} />
                  <span>·</span>
                  <span>{lesson.pages} {lesson.pages === 1 ? 'página' : 'páginas'}</span>
                  {lesson.date && (
                    <>
                      <span>·</span>
                      <span className="font-mono text-[11px]">{lesson.date}</span>
                    </>
                  )}
                  {lesson.syllabus && (
                    <Badge variant="outline" className="text-[10px] text-amber-700 dark:text-amber-300">{lesson.syllabus}</Badge>
                  )}
                </div>
                <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{lesson.title}</h1>
                <p className="text-sm italic text-muted-foreground">{lesson.originalTitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggleMastered(lesson.id)}
              aria-pressed={mastered}
              className={cn('inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
                mastered
                  ? 'border-emerald-400 bg-emerald-100 text-emerald-800 shadow-sm dark:border-emerald-700 dark:bg-emerald-900 dark:text-emerald-100'
                  : 'border-border text-muted-foreground hover:border-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-300')}
              title={mastered ? 'Quitar la marca «Dominada»' : 'Márcala cuando puedas reproducir la derivación completa sin mirar'}
            >
              <BadgeCheck className="h-4 w-4" aria-hidden />
              {mastered ? '¡Dominada!' : 'Marcar como dominada'}
            </button>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{lesson.tagline}</p>
          <div className="flex justify-center rounded-xl border border-amber-200/60 bg-gradient-to-br from-amber-50/60 to-amber-100/30 p-4 dark:border-amber-800/50 dark:from-amber-950/20 dark:to-amber-900/10">
            <SmFigureGraph type={lesson.figure} large className="max-w-lg" />
          </div>
        </header>

        <div className="mt-8 space-y-10">
          {/* 2 · Objetivos */}
          {lesson.objectives && lesson.objectives.length > 0 && (
            <Section id="objetivos" title="Objetivos" hint="qué debes saber hacer al terminar esta clase">
              <ul className="space-y-2.5">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-card p-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <BookMarkdown text={o} className="min-w-0 flex-1 text-[14.5px]" />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* 3 · Motivación */}
          {lesson.vignette && (
            <Section id="motivacion" title="Motivación" hint="por qué importa esta clase en el curso">
              <div className="rounded-xl border border-amber-300/50 bg-gradient-to-br from-amber-50/50 to-amber-100/25 p-4 dark:border-amber-800/50 dark:from-amber-950/20 dark:to-amber-900/10 sm:p-5">
                <BookMarkdown text={lesson.vignette} />
              </div>
            </Section>
          )}

          {/* 4 · Prerrequisitos */}
          <PrereqSection lesson={lesson} />

          {/* 5 · El montaje */}
          {lesson.setup.length > 0 && (
            <Section id="montaje" title="El montaje" hint="las definiciones, hipótesis y condiciones de la nota">
              <ol className="space-y-2.5">
                {lesson.setup.map((block, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-[10px] font-bold tabular-nums text-amber-700 dark:bg-amber-900/50 dark:text-amber-300" aria-hidden>
                      {i + 1}
                    </span>
                    <BookMarkdown text={block} className="min-w-0 flex-1 text-[14.5px]" />
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {/* 5.5 · Visualización interactiva (complemento de la plataforma) */}
          {hasSmVisual(lesson.id) && (
            <Section id="visual" title="Visualización interactiva" hint="complemento de la plataforma — mueve los controles y mira la física de esta clase">
              <SmVisual lessonId={lesson.id} />
            </Section>
          )}

          {/* 6 · Desarrollo guiado */}
          {lesson.derivation.steps.length > 0 && (
            <Section id="desarrollo" title="Desarrollo guiado" hint="la derivación de la nota, paso a paso">
              <SmDerivation lesson={lesson} />
            </Section>
          )}

          {/* 7 · Resultados clave */}
          {lesson.keyResults.length > 0 && (
            <Section id="resultados" title="Resultados clave" hint="lo que hay que saber escribir en el examen">
              <div className="grid gap-2.5 sm:grid-cols-2">
                {lesson.keyResults.map((kr, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.2) }}
                    className="min-w-0 rounded-xl border border-border bg-card p-3.5"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                      <Award className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden /> {kr.label}
                    </div>
                    <div className="mt-1.5 overflow-x-auto py-0.5 text-center">
                      <BlockMath math={kr.latex} />
                    </div>
                    {kr.note && <div className="mt-1.5 border-t border-border/50 pt-1.5 text-[11.5px] leading-5 text-muted-foreground">{kr.note}</div>}
                  </motion.div>
                ))}
              </div>
            </Section>
          )}

          {/* 8 · Ejemplos resueltos */}
          {lesson.examples && lesson.examples.length > 0 && (
            <Section id="ejemplos" title="Ejemplos resueltos" hint="se estudian: van completos, sin ocultarse">
              <div className="space-y-4">
                {lesson.examples.map(ex => <ExampleCard key={ex.id} ex={ex} />)}
              </div>
            </Section>
          )}

          {/* 9 · Ejercicios propuestos */}
          {lesson.exercises && lesson.exercises.length > 0 && (
            <Section id="ejercicios" title="Ejercicios propuestos" hint="inténtalos antes de mirar la solución">
              <div className="space-y-4">
                {lesson.exercises.map(ej => (
                  <ExerciseCard key={ej.id} lessonId={lesson.id} ej={ej} />
                ))}
              </div>
            </Section>
          )}

          {/* 10 · Preguntas tipo examen */}
          {lesson.examQuestions.length > 0 && (
            <Section id="examen" title="Preguntas tipo examen" hint="marca cada una cuando sepas responderla de principio a fin">
              <ExamQuestions lesson={lesson} onGoToHint={goToHint} />
            </Section>
          )}

          {/* 11 · Escalera de pistas */}
          {lesson.hints.length > 0 && (
            <Section id="pistas" title="Escalera de pistas" hint="reconocer → plantear → técnica → interpretar → verificar">
              <SmHints lesson={lesson} flash={flashHint} />
            </Section>
          )}

          {/* 12 · Errores comunes */}
          {lesson.commonMistakes.length > 0 && (
            <Section id="errores" title="Errores comunes" hint="lo que cuesta puntos en esta clase">
              <ul className="space-y-2">
                {lesson.commonMistakes.map((m, i) => (
                  <li key={i} className="flex items-start gap-2.5 rounded-lg border border-red-200/60 bg-red-50/40 p-3 dark:border-red-900/40 dark:bg-red-950/20">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" aria-hidden />
                    <BookMarkdown text={m} className="min-w-0 flex-1 text-[13.5px] leading-6" />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Aplicaciones */}
          {lesson.applications && lesson.applications.length > 0 && (
            <Section id="aplicaciones" title="Aplicaciones" hint="dónde vuelve a aparecer esta clase en el curso y en la física">
              <ul className="space-y-2.5">
                {lesson.applications.map((a, i) => (
                  <li key={i} className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-card p-3">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden />
                    <BookMarkdown text={a} className="min-w-0 flex-1 text-[14px]" />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* 13 · Síntesis */}
          {lesson.synthesis && lesson.synthesis.length > 0 && (
            <Section id="sintesis" title="Síntesis" hint="las ideas fundamentales de la clase">
              <div className="rounded-xl border border-amber-300/60 bg-gradient-to-br from-amber-50/70 to-amber-100/40 p-4 dark:border-amber-800/60 dark:from-amber-950/30 dark:to-amber-900/10 sm:p-5">
                <ul className="space-y-2.5">
                  {lesson.synthesis.map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-200/70 font-mono text-[10px] font-bold text-amber-800 dark:bg-amber-900/60 dark:text-amber-200" aria-hidden>
                        {i + 1}
                      </span>
                      <BookMarkdown text={s} className="min-w-0 flex-1 text-[14.5px]" />
                    </li>
                  ))}
                </ul>
              </div>
            </Section>
          )}

          {/* Guía de estudio */}
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-300/60 bg-amber-50/60 p-4 text-[13px] leading-6 text-muted-foreground dark:border-amber-800 dark:bg-amber-950/30">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
            <div>
              Forma de estudio: intenta cada paso del <strong>desarrollo guiado</strong> con lápiz y papel antes de
              revelarlo; pide una <strong>pista</strong> solo cuando tu intento se haya atascado de verdad; despliega la{' '}
              <strong>aplicación paso a paso</strong> para ver la técnica aplicada a esta nota; resuelve los{' '}
              <strong>ejercicios</strong> antes de mirar su solución; y marca{' '}
              <strong>«Marcar como dominada»</strong> cuando puedas reproducir la derivación completa sin mirar.
              Todo tu progreso se guarda en este navegador.
            </div>
          </div>

          {/* 14 · Pie: navegación */}
          <PrevNextNav prev={prev} next={next} onGo={id => setView({ name: 'sm-lesson', lessonId: id })} />

          {/* Pie: procedencia */}
          <ProvenanceFooter lesson={lesson} notaSlug={notaSlug} />
        </div>
      </div>

      {/* Índice móvil (Sheet) */}
      <Sheet open={tocOpen} onOpenChange={setTocOpen}>
        <SheetContent side="left" className="w-80 overflow-y-auto" aria-describedby={undefined}>
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-base">
              <ListOrdered className="h-4 w-4 text-amber-600" aria-hidden /> Índice de la clase
            </SheetTitle>
            <p className="text-xs text-muted-foreground">
              <span className="font-mono">{lesson.nota}</span> · {lesson.originalTitle}
            </p>
          </SheetHeader>
          <div className="px-4 pb-6">{tocList}</div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PRERREQUISITOS
// ─────────────────────────────────────────────────────────────────────────────

function PrereqSection({ lesson }: { lesson: EnrichedLesson }) {
  const { setView } = useUI()
  if (!lesson.prerequisites || lesson.prerequisites.length === 0) return null
  return (
    <Section id="prerrequisitos" title="Prerrequisitos" hint="clases previas que conviene dominar antes">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {lesson.prerequisites.map(id => {
          const p = getSmLesson(id)
          if (!p) return null
          return (
            <button
              key={id}
              type="button"
              onClick={() => setView({ name: 'sm-lesson', lessonId: p.id })}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-amber-400 hover:bg-amber-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:hover:bg-amber-950/40"
              title={`Abrir la clase prerrequisito: ${p.nota} — ${p.title}`}
            >
              <Link2 className="h-3 w-3 text-amber-600 dark:text-amber-400" aria-hidden />
              <span className="font-mono text-[10px] text-amber-700 dark:text-amber-300">{p.nota}</span>
              <span>{p.title}</span>
            </button>
          )
        })}
      </div>
    </Section>
  )
}

/** Botones sueltos de prerrequisitos (para el aviso de stub). */
function PrereqButtons({ lesson }: { lesson: EnrichedLesson }) {
  const { setView } = useUI()
  if (!lesson.prerequisites || lesson.prerequisites.length === 0) return null
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
          <Link2 className="h-4 w-4" aria-hidden /> Prerrequisitos
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {lesson.prerequisites.map(id => {
            const p = getSmLesson(id)
            if (!p) return null
            return (
              <button
                key={id}
                type="button"
                onClick={() => setView({ name: 'sm-lesson', lessonId: p.id })}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-amber-400 hover:bg-amber-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:hover:bg-amber-950/40"
              >
                <span className="font-mono text-[10px] text-amber-700 dark:text-amber-300">{p.nota}</span>
                <span>{p.title}</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVEGACIÓN ANTERIOR / SIGUIENTE + PROVENIENCIA
// ─────────────────────────────────────────────────────────────────────────────

function PrevNextNav({ prev, next, onGo }: {
  prev: SmLesson | null
  next: SmLesson | null
  onGo: (lessonId: string) => void
}) {
  return (
    <nav className="flex items-stretch justify-between gap-3 pt-1" aria-label="Navegación entre clases">
      {prev ? (
        <button
          type="button"
          onClick={() => onGo(prev.id)}
          className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
        >
          <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
          <div className="min-w-0">
            <div className="font-mono text-[11px] text-muted-foreground">Anterior · {prev.nota}</div>
            <div className="truncate text-sm font-medium">{prev.title}</div>
          </div>
        </button>
      ) : <div className="flex-1" />}
      {next ? (
        <button
          type="button"
          onClick={() => onGo(next.id)}
          className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-lg border border-border p-3 text-right transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
        >
          <div className="min-w-0">
            <div className="font-mono text-[11px] text-muted-foreground">Siguiente · {next.nota}</div>
            <div className="truncate text-sm font-medium">{next.title}</div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
        </button>
      ) : <div className="flex-1" />}
    </nav>
  )
}

function ProvenanceFooter({ lesson, notaSlug }: { lesson: EnrichedLesson; notaSlug: string }) {
  return (
    <footer className="space-y-2.5 pb-4">
      {lesson.provenance && (
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-200/60 bg-amber-50/40 px-3.5 py-3 text-[12px] leading-6 text-muted-foreground dark:border-amber-800/50 dark:bg-amber-950/20">
          <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600/80 dark:text-amber-400/80" aria-hidden />
          <div><span className="font-semibold text-foreground/80">Procedencia:</span> {lesson.provenance}</div>
        </div>
      )}
      <div className="flex items-start gap-2.5 rounded-lg border border-dashed border-border/70 bg-muted/20 px-3.5 py-2.5 text-[11px] leading-5 text-muted-foreground">
        <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600/70 dark:text-amber-400/70" aria-hidden />
        <div>
          <span className="font-semibold">Fuente:</span> {lesson.nota} — {lesson.originalTitle} · {lesson.pages}{' '}
          {lesson.pages === 1 ? 'página' : 'páginas'} · análisis:{' '}
          <span className="font-mono text-[10px]">statistical-knowledge/notes/NOTA_{notaSlug}.md</span> · transcripción VLM:{' '}
          <span className="font-mono text-[10px]">TRANS-L{lesson.lote}-N{notaSlug}.md</span>
        </div>
      </div>
    </footer>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DESARROLLO GUIADO — stepper paso a paso persistido (localStorage).
// ─────────────────────────────────────────────────────────────────────────────

function SmDerivation({ lesson }: { lesson: EnrichedLesson }) {
  const { progress, setDerivationSteps } = useSmProgress()
  const total = lesson.derivation.steps.length
  const shown = Math.min(progress[lesson.id]?.derivationSteps ?? 0, total)
  const done = shown >= total

  return (
    <div className="overflow-hidden rounded-xl border border-amber-300/60 bg-gradient-to-b from-amber-50/30 to-transparent dark:border-amber-800/70 dark:from-amber-950/20">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 px-4 py-3 dark:border-amber-800/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
          <Footprints className="h-4 w-4" aria-hidden /> La derivación de la nota
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-mono" aria-live="polite">Paso {shown} de {total}</span>
          {shown > 0 && (
            <button
              type="button"
              onClick={() => setDerivationSteps(lesson.id, 0)}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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
          className="h-full bg-amber-400 transition-all duration-300"
          style={{ width: `${total > 0 ? (shown / total) * 100 : 0}%` }}
        />
      </div>

      <div className="space-y-2.5 px-4 py-3.5">
        <p className="text-[12.5px] leading-5 text-muted-foreground">{lesson.derivation.intro}</p>

        {/* Pasos en línea de tiempo */}
        <ol className="space-y-2">
          {lesson.derivation.steps.slice(0, shown).map((s, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2.5"
            >
              {/* Carril: número + conector hacia el siguiente paso */}
              <div className="flex flex-col items-center pt-1" aria-hidden>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-[10px] font-bold tabular-nums text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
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
              onClick={() => setDerivationSteps(lesson.id, Math.min(shown + 1, total))}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-50/60 px-3 py-1.5 text-[11px] font-semibold text-amber-800 transition-all hover:border-amber-500 hover:bg-amber-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total} de la derivación`}
            >
              Revelar paso siguiente ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setDerivationSteps(lesson.id, total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            >
              mostrar todos
            </button>
          </div>
        ) : (
          <p className="flex items-center gap-1.5 rounded-md border border-emerald-200/60 bg-emerald-50/30 px-2.5 py-1.5 text-[11.5px] leading-5 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Derivación completa — reprodúcela con lápiz y papel antes de darla por dominada.
          </p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// EJEMPLOS RESUELTOS — siempre visibles: se estudian, no se ocultan.
// ─────────────────────────────────────────────────────────────────────────────

function ExampleCard({ ex }: { ex: SmExample }) {
  const fromProfessor = ex.source === 'professor'
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-muted/30 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden />
          </span>
          <h3 className="min-w-0 truncate text-sm font-semibold">{ex.title}</h3>
        </div>
        {fromProfessor ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Ejemplo propio de la nota del profesor">
            Del profesor
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground" title="Añadido por la plataforma">
            Complemento académico
          </span>
        )}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <BookMarkdown text={ex.statement} />
        <div className="space-y-2.5 border-l-2 border-amber-300/60 pl-4 dark:border-amber-700/50">
          <div className="text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">Solución paso a paso</div>
          {ex.solution.map((p, i) => <BookMarkdown key={i} text={p} className="text-[14.5px]" />)}
        </div>
        {ex.result && (
          <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/40 p-4 text-center dark:border-emerald-800/60 dark:bg-emerald-950/20">
            <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Resultado</div>
            <div className="overflow-x-auto py-1">
              <BlockMath math={`\\boxed{${ex.result}}`} />
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// EJERCICIOS PROPUESTOS — pista suave desplegable + solución diferida tras
// confirmación suave («Inténtalo primero»), con estado revelado persistido.
// ─────────────────────────────────────────────────────────────────────────────

function ExerciseCard({ lessonId, ej }: { lessonId: string; ej: SmExercise }) {
  const { progress, toggleExercise } = useSmProgress()
  const [confirming, setConfirming] = useState(false)
  const revealed = (progress[lessonId]?.exercisesDone ?? []).includes(ej.id)

  const reveal = () => {
    if (!revealed) toggleExercise(lessonId, ej.id)
    setConfirming(false)
  }

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-border/70 bg-muted/30 px-4 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
            <Dumbbell className="h-3.5 w-3.5" aria-hidden />
          </span>
          <h3 className="min-w-0 truncate text-sm font-semibold">{ej.title}</h3>
        </div>
        <DifficultyStars n={ej.difficulty} />
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">{EXERCISE_TYPE_LABEL[ej.type]}</span>
        {ej.source === 'professor' ? (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300">Del profesor</span>
        ) : (
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">Complemento</span>
        )}
      </div>
      <div className="space-y-3.5 p-4 sm:p-5">
        <BookMarkdown text={ej.statement} />

        {/* Pista suave (desplegable) */}
        {ej.hint && (
          <Collapsible>
            <CollapsibleTrigger className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/30 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50">
              <Lightbulb className="h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden />
              Ver pista
              <ChevronDown className="h-3 w-3 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-2 rounded-lg border border-l-[3px] border-l-amber-400 border-border/70 bg-amber-50/40 p-3 dark:border-amber-800/50 dark:bg-amber-950/20">
                <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">Una pista suave</div>
                <BookMarkdown text={ej.hint} className="text-[13.5px]" />
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}

        {/* Solución diferida */}
        {revealed ? (
          <div className="space-y-2.5 rounded-lg border border-emerald-200/70 bg-emerald-50/25 p-3.5 dark:border-emerald-800/50 dark:bg-emerald-950/15">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Solución
            </div>
            {ej.solution.map((p, i) => <BookMarkdown key={i} text={p} className="text-[14px]" />)}
          </div>
        ) : confirming ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300/60 bg-amber-50/50 px-3.5 py-2.5 dark:border-amber-800/50 dark:bg-amber-950/25">
            <p className="min-w-0 flex-1 text-[12.5px] leading-5 text-amber-800 dark:text-amber-200">
              <strong>Inténtalo primero.</strong> La solución no se vuelve a esconder: conviene haber luchado con el
              ejercicio antes de mirarla.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={reveal}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-100/70 px-3 py-1.5 text-[11px] font-semibold text-amber-800 transition-all hover:bg-amber-200/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-700 dark:bg-amber-900/50 dark:text-amber-200"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden /> Mostrar la solución
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-full px-2 py-1.5 text-[11px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
              >
                volver
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/20 px-3.5 py-1.5 text-[11.5px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/50 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden /> Mostrar solución
          </button>
        )}
      </div>
    </article>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTAS TIPO EXAMEN — checklist persistido + enlace a la pista que ataca
// cada pregunta (scroll suave + destello).
// ─────────────────────────────────────────────────────────────────────────────

function ExamQuestions({ lesson, onGoToHint }: { lesson: EnrichedLesson; onGoToHint: (hintIndex: number) => void }) {
  const { progress, toggleQuestion } = useSmProgress()
  const doneSet = new Set(progress[lesson.id]?.questionsDone ?? [])
  const done = lesson.examQuestions.filter(q => doneSet.has(q.id)).length

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-end">
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
          {done}/{lesson.examQuestions.length} listas
        </span>
      </div>
      <ul className="space-y-2">
        {lesson.examQuestions.map((q, i) => {
          const domId = `${lesson.id}-q-${q.id}`
          const hintTarget = q.hintIndex !== undefined && q.hintIndex >= 0 && q.hintIndex < lesson.hints.length ? q.hintIndex : null
          return (
            <li
              key={q.id}
              className={cn('flex items-start gap-2.5 rounded-lg border p-3 transition-colors',
                doneSet.has(q.id)
                  ? 'border-emerald-300/60 bg-emerald-50/30 dark:border-emerald-800/50 dark:bg-emerald-950/20'
                  : 'border-border bg-card hover:border-amber-300/60')}
            >
              <Checkbox
                id={domId}
                checked={doneSet.has(q.id)}
                onCheckedChange={() => toggleQuestion(lesson.id, q.id)}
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
                  ataca la pista {hintTarget + 1}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ESCALERA DE PISTAS — revelado gradual con 5 clases (reconocer → plantear →
// técnica → interpretar → verificar) + aplicación paso a paso por pista.
// ─────────────────────────────────────────────────────────────────────────────

const SM_HINT_STYLES: Record<SmHintKind, {
  icon: typeof Lightbulb
  border: string
  chip: string
  iconColor: string
  bar: string
  short: string
}> = {
  reconocimiento: {
    icon: Lightbulb,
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
    border: 'border-l-orange-400',
    chip: 'bg-orange-100 dark:bg-orange-900/50',
    iconColor: 'text-orange-600 dark:text-orange-300',
    bar: 'bg-orange-400',
    short: 'Interpretar',
  },
  verificacion: {
    icon: Footprints,
    border: 'border-l-emerald-400',
    chip: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    bar: 'bg-emerald-400',
    short: 'Verificar',
  },
}

function SmHints({ lesson, flash }: { lesson: EnrichedLesson; flash: number | null }) {
  const { progress, setHintsUsed } = useSmProgress()
  const revealed = progress[lesson.id]?.hintsUsed ?? 0
  const total = lesson.hints.length
  const allRevealed = revealed >= total

  return (
    <div className="overflow-hidden rounded-xl border border-amber-300/60 bg-gradient-to-b from-amber-50/30 to-transparent dark:border-amber-800/70 dark:from-amber-950/20">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 px-4 py-3 dark:border-amber-800/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
          <Lightbulb className="h-4 w-4" aria-hidden /> Pistas graduadas
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-mono" aria-live="polite">Pista {revealed} de {total}</span>
          {revealed > 0 && (
            <button
              type="button"
              onClick={() => setHintsUsed(lesson.id, 0)}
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
        La escalera completa de esta clase: <strong>reconoce</strong> la situación → <strong>plántalo</strong>{' '}
        (objetos y condiciones) → aplica la <strong>técnica</strong> → <strong>interpreta</strong> el resultado →{' '}
        <strong>verifica</strong>. Cada pista trae además su <strong>aplicación paso a paso</strong>:
        despliégala solo cuando tu propio intento se haya atascado de verdad.{' '}
        <span className="font-mono text-[10px]">({totalSmAppSteps(lesson)} pasos de aplicación en total)</span>
      </p>

      {/* Peldaños */}
      <div className="space-y-2 px-4 pb-4">
        {lesson.hints.map((h, i) => {
          const meta = SM_HINT_STYLES[h.kind]
          const Icon = meta.icon
          if (i < revealed) {
            return (
              <motion.div
                key={h.id}
                id={`sm-pista-${i}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={cn('rounded-lg border border-l-[3px] bg-card p-3 transition-shadow duration-500', meta.border,
                  flash === i && 'ring-2 ring-amber-400/80 ring-offset-2 ring-offset-background')}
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
                  <SmHintApplication lessonId={lesson.id} hintIndex={i} app={h.application} meta={meta} />
                )}
              </motion.div>
            )
          }
          if (i === revealed) {
            // El siguiente peldaño: botón de revelado explícito.
            return (
              <button
                key={h.id}
                id={`sm-pista-${i}`}
                type="button"
                onClick={() => setHintsUsed(lesson.id, i + 1)}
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
          // Peldaños futuros: bloqueados.
          return (
            <div
              key={h.id}
              id={`sm-pista-${i}`}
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
            Toda la escalera está a la vista: cierra la clase, reproduce la derivación con lápiz y papel y{' '}
            <strong>marca «Dominada»</strong> cuando salga sin mirar.
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APLICACIÓN de una pista a ESTA clase: stepper paso a paso persistido por
// (lessonId, hintIndex) — réplica del HintApplication de book-potentials-view.
// ─────────────────────────────────────────────────────────────────────────────

function SmHintApplication({ lessonId, hintIndex, app, meta }: {
  lessonId: string
  hintIndex: number
  app: NonNullable<SmHint['application']>
  meta: (typeof SM_HINT_STYLES)[SmHintKind]
}) {
  const { progress, setAppSteps } = useSmProgress()
  const [open, setOpen] = useState(false)
  const total = app.steps.length
  // Estado derivado del progreso persistido (clamp por si cambia el contenido).
  const shown = Math.min(progress[lessonId]?.appSteps?.[hintIndex] ?? 0, total)
  const done = shown >= total
  const KindIcon = meta.icon
  const showStep = (n: number | ((prev: number) => number)) =>
    setAppSteps(lessonId, hintIndex, prev => Math.min(typeof n === 'function' ? n(prev) : n, total))

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => { setOpen(true); if (shown === 0) showStep(1) }}
        className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/30 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
        aria-expanded={false}
        aria-label={`Desplegar la aplicación de la pista ${hintIndex + 1} a esta clase, ${total} pasos`}
      >
        <PlayCircle className="h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden />
        Aplicación a esta clase · {total} pasos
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
            className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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
              Revelar paso siguiente ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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
