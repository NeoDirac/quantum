// ════════════════════════════════════════════════════════════════════════════
// SISTEMA «CAPÍTULO 5 — GRIFFITHS» — registro y metadatos
// ════════════════════════════════════════════════════════════════════════════
// Partículas idénticas (§5.1–§5.4): siete temas, cada uno con montaje,
// derivación guiada paso a paso, resultados clave, MUCHAS pistas graduadas
// (con aplicación paso a paso), preguntas típicas de examen y errores
// comunes. Los temas traen además prerrequisitos (temas propios del cap. 5
// o del cap. 4) y puentes con el capítulo 2.
//
// La pregunta 3 del examen (lunes 2026-12-07, 17:00–19:00) es EXACTAMENTE
// «partículas idénticas: distinguibles, bosones, fermiones» — esta sección
// cubre la cadena completa: H a N cuerpos → distinguibles ab → idénticas →
// [P̂,H]=0 → λ=±1 → Ψ± → Pauli → pozo 2 part. (5E₁) → espín⊗espacio → helio
// → mar de Fermi → Bloch → distribuciones y cuerpo negro.
//
// Contenido pedagógico ORIGINAL de la plataforma; las ecuaciones son las
// estándar de la mecánica cuántica (conocimiento científico común).

import { PART_A_TOPICS } from './ch5-topics/part-a'
import { PART_B_TOPICS } from './ch5-topics/part-b'
import { PART_C_TOPICS } from './ch5-topics/part-c'
import { PART_D_TOPICS } from './ch5-topics/part-d'

export type {
  Ch5Topic, Ch5Figure,
} from './ch5-topics/types'
export type {
  PotentialHintKind, PotentialStep, PotentialHint, PotentialKeyResult, PotentialExamQuestion,
} from '@/data/potentials/types'

import type { Ch5Topic } from './ch5-topics/types'

export const CH5_TOPICS: Ch5Topic[] = [
  ...PART_A_TOPICS,
  ...PART_B_TOPICS,
  ...PART_C_TOPICS,
  ...PART_D_TOPICS,
].sort((a, b) => a.order - b.order)

export function getCh5Topic(id: string): Ch5Topic | undefined {
  return CH5_TOPICS.find(t => t.id === id)
}

/** Total de pasos de aplicación de todos los temas (para estadísticas). */
export function totalCh5AppSteps(t: Ch5Topic): number {
  return t.hints.reduce((s, h) => s + (h.application?.steps.length ?? 0), 0)
}

/** Etiqueta corta del libro para cada sección del capítulo 5. */
export const CH5_SECTION_LABELS: Record<string, string> = {
  '5.1': 'Sistemas de dos partículas',
  '5.1.1': 'Bosones y fermiones',
  '5.1.2': 'Fuerzas de intercambio',
  '5.2': 'Átomos: el helio',
  '5.3.1': 'El gas de electrones libres',
  '5.3.2': 'La estructura de bandas',
  '5.4': 'Mecánica estadística cuántica',
}
