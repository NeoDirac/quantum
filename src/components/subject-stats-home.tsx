'use client'

import { useUI } from '@/lib/store'
import { getSubject } from '@/data/subjects'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Thermometer, ArrowRight, ArrowLeft, BookOpen, ListOrdered, PenLine, Repeat,
  Star, CalendarDays, BarChart3, FileStack, Info, CheckCircle2, Hourglass, NotebookPen, Timer,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Home de la asignatura MECÁNICA ESTADÍSTICA.
//
// Panel de entrada de la asignatura: identidad y fuente, estado del curso
// (26 notas del profesor Eduardo Ludeña incorporadas en 3 lotes, con su
// numeración original), la tarjeta destacada del Simulador de Examen Final,
// el registro de unidades y las herramientas globales. La materia vive en las
// vistas sm-course / sm-lesson / sm-exam — aquí no se inventa contenido.
// ─────────────────────────────────────────────────────────────────────────────
export function SubjectStatsHome() {
  const { setView } = useUI()
  const subject = getSubject('mecanica-estadistica')
  const registered = subject.units.length
  const developed = subject.units.filter(u => u.status === 'developed')

  const framework = [
    {
      icon: ListOrdered,
      title: 'Unidades temáticas',
      desc: 'Organizadas según la numeración original de los apuntes del profesor, con referencia a sus páginas.',
    },
    {
      icon: BookOpen,
      title: 'Teoría desarrollada',
      desc: 'Cada tema con introducción, desarrollo matemático, interpretación física y conexiones.',
    },
    {
      icon: PenLine,
      title: 'Demostraciones completas',
      desc: 'Paso a paso: objetivo, punto de partida, hipótesis, desarrollo y justificación de cada transformación.',
    },
    {
      icon: Repeat,
      title: 'Ejercicios representativos',
      desc: 'Al menos uno por tema, con enunciado, fundamento, resolución detallada e interpretación del resultado.',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Encabezado de la asignatura */}
      <header className="relative space-y-3 overflow-hidden rounded-2xl border border-amber-200/40 bg-gradient-to-br from-amber-50/80 via-orange-50/40 to-transparent p-6 dark:border-amber-900/40 dark:from-amber-950/30 dark:via-orange-950/10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-12 h-40 w-40 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="relative space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setView({ name: 'dashboard' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3 w-3" /> Plataforma
            </button>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-white/70 px-3 py-1 text-xs font-medium text-amber-700 shadow-sm backdrop-blur dark:bg-amber-950/40 dark:text-amber-300">
              <Thermometer className="h-3.5 w-3.5" /> {subject.source.label}
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Mecánica <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent dark:from-amber-400 dark:to-orange-400">Estadística</span>
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Espacio de la asignatura de Física Estadística, basada en las clases del profesor{' '}
            <span className="font-semibold text-foreground">Eduardo Ludeña</span>. Sus apuntes se incorporan
            aquí por lotes, conservando la numeración y paginación originales de las notas.
          </p>
        </div>
      </header>

      {/* Estado real del curso */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50/60 p-4 dark:border-amber-800/50 dark:bg-amber-950/20">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="text-sm">
          <div className="font-semibold text-amber-900 dark:text-amber-200">Curso completo — 26 notas en 3 lotes</div>
          <p className="mt-0.5 text-muted-foreground">
            <span className="font-medium text-foreground">Lote 1</span> (Notas 13–18a: del conteo de microestados a
            las tres estadísticas) · <span className="font-medium text-foreground">Lote 2</span> (18p–27: funciones
            de partición, cristales, cuerpo negro y gas de Fermi) · <span className="font-medium text-foreground">Lote
            3</span> (28–32: paramagnetismo, gases cuánticos, BEC y matriz densidad). Cada clase trae objetivos,
            ejemplos resueltos, ejercicios y síntesis; la numeración original del profesor se conserva siempre y el
            contenido no se inventa: solo lo que venga de las notas de clase.
          </p>
        </div>
      </div>

      {/* Qué hay en esta área */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileStack className="h-4 w-4 text-amber-600" /> Qué hay en esta área
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {framework.map(f => {
              const Icon = f.icon
              return (
                <div key={f.title} className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{f.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Los tres lotes ya están incorporados con su desarrollo completo, con control de calidad por entrega y
            progreso persistido por clase.
          </p>
        </CardContent>
      </Card>

      {/* Tarjeta destacada: el simulador del examen final */}
      <Card className="border-amber-300/60 bg-gradient-to-r from-amber-50/70 via-card to-orange-50/40 lift-on-hover dark:border-amber-800/50 dark:from-amber-950/20 dark:to-orange-950/10">
        <CardContent className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
                <Timer className="h-6 w-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <div className="font-semibold">Simulador de Examen Final</div>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  4 simulacros con temporizador, solucionario en 7 bloques por literal y autocalificación guiada
                  0–5. No predicen el examen real: replican el estilo documentado del profesor para ejercitar
                  formato y ritmo.
                </p>
              </div>
            </div>
            <Button
              className="shrink-0 bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700"
              onClick={() => setView({ name: 'sm-exam' })}
            >
              <Timer className="mr-1.5 h-3.5 w-3.5" /> Abrir el simulador
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Registro de unidades */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ListOrdered className="h-4 w-4 text-amber-600" /> Registro de unidades
            <span className="rounded-full bg-muted/60 px-2 py-0.5 text-xs font-semibold text-muted-foreground">
              {registered} registradas · {developed.length} accesibles
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {subject.units.map(u => {
            const ready = u.status === 'developed'
            return (
              <div
                key={u.id}
                className={
                  ready
                    ? 'rounded-xl border border-amber-200/60 bg-gradient-to-r from-amber-50/50 to-transparent p-4 dark:border-amber-800/50 dark:from-amber-950/20'
                    : 'rounded-xl border border-dashed border-border bg-muted/20 p-4'
                }
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-amber-300/50 bg-white/70 px-2.5 py-0.5 text-xs font-semibold text-amber-700 shadow-sm dark:border-amber-800/50 dark:bg-amber-950/40 dark:text-amber-300">
                    {u.label}
                  </span>
                  {ready ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> incorporado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      <Hourglass className="h-3 w-3" /> en análisis
                    </span>
                  )}
                </div>
                <div className="mt-2 font-semibold">{u.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{u.subtitle}</p>
                {ready && (
                  <Button
                    size="sm"
                    className="mt-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700"
                    onClick={() => setView({ name: 'sm-course' })}
                  >
                    <NotebookPen className="mr-1.5 h-3.5 w-3.5" /> Entrar a las clases del curso
                  </Button>
                )}
              </div>
            )
          })}
          <p className="text-xs text-muted-foreground">
            Cada unidad conserva la numeración y paginación originales de las notas del profesor (Nota 13,
            13p, 13pp… 32). Las 26 clases de los tres lotes están incorporadas al curso con su contenido completo.
          </p>
        </CardContent>
      </Card>

      {/* Herramientas globales de estudio */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <BarChart3 className="h-5 w-5 text-amber-600" /> Herramientas de la plataforma
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="cursor-pointer border-amber-200/40 bg-gradient-to-r from-amber-50/30 to-transparent dark:from-amber-950/10 lift-on-hover">
            <button className="flex w-full items-center gap-4 p-5 text-left" onClick={() => setView({ name: 'bookmarks' })}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                <Star className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">Mis favoritos</div>
                <p className="text-xs text-muted-foreground">Material marcado para revisar más tarde.</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </Card>
          <Card className="cursor-pointer border-teal-200/40 bg-gradient-to-r from-teal-50/30 to-transparent dark:from-teal-950/10 lift-on-hover">
            <button className="flex w-full items-center gap-4 p-5 text-left" onClick={() => setView({ name: 'progress' })}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-600 dark:bg-teal-950/40 dark:text-teal-300">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">Mi progreso</div>
                <p className="text-xs text-muted-foreground">Panel global de actividad y avance.</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </Card>
          <Card className="cursor-pointer border-sky-200/40 bg-gradient-to-r from-sky-50/30 to-transparent dark:from-sky-950/10 lift-on-hover">
            <button className="flex w-full items-center gap-4 p-5 text-left" onClick={() => setView({ name: 'study-calendar' })}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300">
                <CalendarDays className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">Calendario de estudio</div>
                <p className="text-xs text-muted-foreground">Planifica tus sesiones de las dos asignaturas.</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </Card>
        </div>
      </div>

      {/* Volver a la plataforma */}
      <div className="flex justify-center">
        <Button variant="outline" onClick={() => setView({ name: 'dashboard' })}>
          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Volver a la plataforma
        </Button>
      </div>
    </div>
  )
}
