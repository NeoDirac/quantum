// ════════════════════════════════════════════════════════════════════════════
// SISTEMA «CAPÍTULO 4 — GRIFFITHS» — registro y metadatos
// ════════════════════════════════════════════════════════════════════════════
// Mecánica cuántica en tres dimensiones (§4.1–§4.4.3): siete temas, cada uno
// con montaje, derivación guiada paso a paso, resultados clave, MUCHAS pistas
// graduadas (con aplicación paso a paso), preguntas típicas de examen y
// errores comunes. Los temas traen además prerrequisitos (otros temas del
// capítulo) y puentes con el capítulo 2.
//
// Contenido pedagógico ORIGINAL de la plataforma; las ecuaciones son las
// estándar de la mecánica cuántica (conocimiento científico común).

import { PART_A_TOPICS } from './ch4-topics/part-a'
import { PART_B_TOPICS } from './ch4-topics/part-b'
import { PART_C_TOPICS } from './ch4-topics/part-c'
import { PART_D_TOPICS } from './ch4-topics/part-d'

export type {
  Ch4Topic, Ch4Figure,
} from './ch4-topics/types'
export type {
  PotentialHintKind, PotentialStep, PotentialHint, PotentialKeyResult, PotentialExamQuestion,
} from '@/data/potentials/types'

import type { Ch4Topic } from './ch4-topics/types'

export const CH4_TOPICS: Ch4Topic[] = [
  ...PART_A_TOPICS,
  ...PART_B_TOPICS,
  ...PART_C_TOPICS,
  ...PART_D_TOPICS,
].sort((a, b) => a.order - b.order)

export function getCh4Topic(id: string): Ch4Topic | undefined {
  return CH4_TOPICS.find(t => t.id === id)
}

/** Total de pasos de aplicación de todos los temas (para estadísticas). */
export function totalCh4AppSteps(t: Ch4Topic): number {
  return t.hints.reduce((s, h) => s + (h.application?.steps.length ?? 0), 0)
}

/** Etiqueta corta del libro para cada sección del capítulo 4. */
export const CH4_SECTION_LABELS: Record<string, string> = {
  '4.1': 'Ecuaciones de Schrödinger en coordenadas esféricas',
  '4.2': 'El átomo de hidrógeno',
  '4.3': 'Momento angular',
  '4.4.1': 'Espín 1/2',
  '4.4.2': 'El electrón en un campo magnético',
  '4.4.3': 'Suma de momentos angulares',
}
