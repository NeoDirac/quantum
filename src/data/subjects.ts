// ════════════════════════════════════════════════════════════════════════════
// ASIGNATURAS DE LA PLATAFORMA — capa de organización superior
// ════════════════════════════════════════════════════════════════════════════
// QuantumNeo es una plataforma de estudio de Física con DOS asignaturas:
//
//   • Mecánica Cuántica     → fuente: libro de texto (Griffiths), caps. 2, 4, 5
//   • Mecánica Estadística  → fuente: apuntes de clase (Prof. Eduardo Ludeña)
//
// Cada asignatura declara sus UNIDADES: capítulos del libro o lotes de las
// notas del profesor, según el tipo de fuente. Incorporar contenido futuro =
// añadir una unidad aquí + su vista correspondiente; la navegación no hay que
// rediseñarla.
//
// REGLA (protocolo de trabajo): no se inventan unidades ni contenido. Las
// unidades de Mecánica Estadística son los LOTES de notas del profesor,
// incorporadas conservando la numeración y paginación originales.

import type { LucideIcon } from 'lucide-react'
import { Atom, Thermometer } from 'lucide-react'

export type SubjectId = 'mecanica-cuantica' | 'mecanica-estadistica'
export type SubjectAccent = 'teal' | 'amber'

/** Unidad temática de una asignatura (capítulo de libro o unidad de apuntes). */
export interface SubjectUnit {
  id: string
  /** Etiqueta corta con la numeración DE LA FUENTE: «Capítulo 2», «Unidad 1»… */
  label: string
  title: string
  subtitle: string
  status: 'developed' | 'pending'
  /** Vista de entrada cuando la unidad tiene contenido desarrollado. */
  entry?: 'subject' | 'chapter-map' | 'ch4-topics' | 'ch5-topics' | 'sm-course'
}

export interface SubjectSource {
  /** Tipo de fuente: capítulos de un libro de texto o notas del profesor. */
  kind: 'textbook' | 'professor-notes'
  label: string
}

export interface Subject {
  id: SubjectId
  name: string
  description: string
  source: SubjectSource
  accent: SubjectAccent
  icon: LucideIcon
  status: 'active' | 'in-preparation'
  units: SubjectUnit[]
}

export const SUBJECTS: Subject[] = [
  {
    id: 'mecanica-cuantica',
    name: 'Mecánica Cuántica',
    description:
      'Mecánica cuántica basada en el Griffiths (Introduction to Quantum Mechanics): conceptos en capas, los 49 problemas del libro correlacionados con el solucionario, potenciales, tareas, visualizaciones y modo examen.',
    source: { kind: 'textbook', label: 'Griffiths · Introduction to Quantum Mechanics' },
    accent: 'teal',
    icon: Atom,
    status: 'active',
    units: [
      {
        id: 'ch2',
        label: 'Capítulo 2',
        title: 'La ecuación de Schrödinger independiente del tiempo',
        subtitle: 'Estados estacionarios · pozos · oscilador armónico · partícula libre · dispersión',
        status: 'developed',
        entry: 'chapter-map',
      },
      {
        id: 'ch4',
        label: 'Capítulo 4',
        title: 'Cuantización en tres dimensiones y espín',
        subtitle: 'MQ en 3D · átomo de hidrógeno · espín · adición de momentos angulares',
        status: 'developed',
        entry: 'ch4-topics',
      },
      {
        id: 'ch5',
        label: 'Capítulo 5',
        title: 'Partículas idénticas',
        subtitle: 'Bosones y fermiones · átomo de helio · distribuciones estadísticas',
        status: 'developed',
        entry: 'ch5-topics',
      },
    ],
  },
  {
    id: 'mecanica-estadistica',
    name: 'Mecánica Estadística',
    description:
      'Curso completo basado en las clases del profesor Eduardo Ludeña: 26 notas en 3 lotes (13–32, con su numeración original), cada una con teoría, derivaciones guiadas, ejemplos y ejercicios, más el simulador de examen final (4 simulacros con solucionario y autocalificación).',
    source: { kind: 'professor-notes', label: 'Apuntes de clase · Prof. Eduardo Ludeña' },
    accent: 'amber',
    icon: Thermometer,
    status: 'active',
    units: [
      {
        id: 'lote-1',
        label: 'Lote 1 · Notas 13–18a',
        title: 'Fundamentos: del conteo de microestados a las tres estadísticas',
        subtitle: 'Espacio de fases · Ω y entropía · Γ y N-esfera · herramientas · gas ideal · ensembles · MB, BE y FD',
        status: 'developed',
        entry: 'sm-course',
      },
      {
        id: 'lote-2',
        label: 'Lote 2 · Notas 18p–27',
        title: 'Aplicaciones: funciones de partición, fotones, cristales y el gas de Fermi',
        subtitle: 'McQuarrie cap. 18 · distribuciones · Einstein y Debye · cuerpo negro · gas de Fermi · metales',
        status: 'developed',
        entry: 'sm-course',
      },
      {
        id: 'lote-3',
        label: 'Lote 3 · Notas 28–32',
        title: 'Paramagnetismo, gases cuánticos, BEC y matriz densidad',
        subtitle: 'Pauli vs Curie · el gas de Bose · condensación de Bose–Einstein · transición de fase · ρ̂',
        status: 'developed',
        entry: 'sm-course',
      },
    ],
  },
]

export function getSubject(id: SubjectId): Subject {
  const s = SUBJECTS.find(x => x.id === id)
  if (!s) throw new Error(`Asignatura desconocida: ${id}`)
  return s
}

/** Vistas globales: pertenecen a la plataforma, no a una asignatura concreta. */
const GLOBAL_VIEW_NAMES = new Set([
  'dashboard',
  'subject',
  'bookmarks',
  'study-calendar',
  'progress',
])

/**
 * Asignatura a la que pertenece una vista (null = vista global/plataforma).
 * Las vistas sm-* son de Mecánica Estadística (clases del profesor); el
 * resto de vistas de contenido son de Mecánica Cuántica.
 */
export function subjectOfView(viewName: string, subjectId?: string): SubjectId | null {
  if (
    viewName === 'subject' &&
    (subjectId === 'mecanica-cuantica' || subjectId === 'mecanica-estadistica')
  ) {
    return subjectId
  }
  if (viewName === 'sm-course' || viewName === 'sm-lesson' || viewName === 'sm-exam' || viewName === 'sm-problems' || viewName === 'sm-problem') {
    return 'mecanica-estadistica'
  }
  if (GLOBAL_VIEW_NAMES.has(viewName)) return null
  return 'mecanica-cuantica'
}
