// ════════════════════════════════════════════════════════════════════════════
// ASIGNATURAS DE LA PLATAFORMA — capa de organización superior
// ════════════════════════════════════════════════════════════════════════════
// QuantumNeo es una plataforma de estudio de Física con DOS asignaturas:
//
//   • Mecánica Cuántica     → fuente: libro de texto (Griffiths), caps. 2, 4, 5
//   • Mecánica Estadística  → fuente: apuntes de clase (Prof. Eduardo Ludeña)
//
// Cada asignatura declara sus UNIDADES: capítulos del libro o unidades de las
// notas del profesor, según el tipo de fuente. Incorporar contenido futuro =
// añadir una unidad aquí + su vista correspondiente; la navegación no hay que
// rediseñarla.
//
// REGLA (protocolo de trabajo): no se inventan unidades ni contenido. La
// asignatura de Mecánica Estadística tiene units: [] hasta que lleguen los
// apuntes del profesor, que se incorporan por lotes conservando la numeración
// y paginación originales de las notas.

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
  entry?: 'subject' | 'chapter-map' | 'ch4-topics' | 'ch5-topics'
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
      'Mecánica estadística basada en las clases del profesor Eduardo Ludeña. Sus apuntes se incorporan por lotes: unidades temáticas con la numeración original, teoría desarrollada, demostraciones paso a paso y ejercicios representativos.',
    source: { kind: 'professor-notes', label: 'Apuntes de clase · Prof. Eduardo Ludeña' },
    accent: 'amber',
    icon: Thermometer,
    status: 'in-preparation',
    units: [
      // Sin unidades registradas: el contenido llega con los apuntes del
      // profesor (lotes). Aquí NO se inventan unidades para llenar el espacio.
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
 * Hoy todo el contenido desarrollado es de Mecánica Cuántica; cuando lleguen
 * los apuntes de Mecánica Estadística, sus vistas se registrarán aquí.
 */
export function subjectOfView(viewName: string, subjectId?: string): SubjectId | null {
  if (
    viewName === 'subject' &&
    (subjectId === 'mecanica-cuantica' || subjectId === 'mecanica-estadistica')
  ) {
    return subjectId
  }
  if (GLOBAL_VIEW_NAMES.has(viewName)) return null
  return 'mecanica-cuantica'
}
