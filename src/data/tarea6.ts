// ════════════════════════════════════════════════════════════════════════════
// SISTEMA «TAREA 6» — registro y metadatos de la entrega
// ════════════════════════════════════════════════════════════════════════════
// Further Problems to Chapter 5 de Griffiths (1.ª ed., 1994): 5.27, 5.29 y
// 5.30. Se entrega AL FINAL del examen oral (lunes 7 de diciembre, 17:00–19:00).
// Cada problema trae enunciado parafraseado, solución guiada paso a paso,
// resultados clave, MUCHAS pistas graduadas (con aplicación paso a paso),
// respuesta final del solucionario, preguntas de examen y errores comunes,
// con enlaces a los temas del capítulo 5 (y a los puentes con los capítulos
// 2 y 4).
//
// Nota de edición: el solucionario del usuario sigue la numeración de la 2.ª
// ed. — cada problema declara su equivalente (5.30, 5.33 y 5.34) con la
// página aproximada.
//
// Contenido pedagógico ORIGINAL de la plataforma; las ecuaciones son las
// estándar de la mecánica cuántica (conocimiento científico común).

import { PART_A_PROBLEMS } from './tarea6/part-a'
import { PART_B_PROBLEMS } from './tarea6/part-b'

export type { Tarea6Problem } from './tarea6/types'
export type {
  PotentialHintKind, PotentialStep, PotentialHint, PotentialKeyResult, PotentialExamQuestion,
} from '@/data/potentials/types'

import type { Tarea6Problem } from './tarea6/types'

/** Metadatos de la entrega (la comanda del curso). */
export const TAREA6_META = {
  title: 'Tarea 6 · Further Problems del Capítulo 5',
  source: 'Griffiths, «Introduction to Quantum Mechanics» (1.ª ed., 1994) — Further Problems to Chapter 5',
  numbers: ['5.27', '5.29', '5.30'],
  /** Fecha y hora del examen: la tarea se entrega al final (17:00–19:00, ext. 20:00). */
  dueISO: '2026-12-07T19:00:00-05:00',
  dueLabel: 'lunes 7 de diciembre · examen 17:00–19:00 · entregar al final',
  dueNote: 'Assignment 6 confirmada en la review de clase (L47): 5.27, 5.29 y 5.30, entrega al final del examen (17:00–19:00, ext. 20:00).',
} as const

export const TAREA6_PROBLEMS: Tarea6Problem[] = [
  ...PART_A_PROBLEMS,
  ...PART_B_PROBLEMS,
].sort((a, b) => a.order - b.order)

export function getTarea6Problem(id: string): Tarea6Problem | undefined {
  return TAREA6_PROBLEMS.find(p => p.id === id)
}

/** Total de pasos de aplicación de un problema (para estadísticas). */
export function totalTarea6AppSteps(p: Tarea6Problem): number {
  return p.hints.reduce((s, h) => s + (h.application?.steps.length ?? 0), 0)
}
