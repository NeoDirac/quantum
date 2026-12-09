// ════════════════════════════════════════════════════════════════════════════
// REGISTRO Y METADATOS del sistema «Apuntes de Física Estadística»
// ════════════════════════════════════════════════════════════════════════════
// Las notas del profesor Eduardo Ludeña llegan por lotes de ~10 PDF; cada
// nota se analiza en el repositorio statistical-knowledge/ y aquí se registra
// su versión didáctica. La numeración y los títulos originales se conservan
// SIEMPRE (Nota 13, 13p, 13pp, 14, 14p, 15, 16, 17, 18, 18a…); no se inventan
// notas ni se renumera.
//
// Lote 1 (Notas 13–18a): microestados y entropía, herramientas matemáticas,
// entropía del gas ideal, ensembles y las tres estadísticas.
// El Lote 2 (Notas 18p–27) se incorpora con su propio archivo part-*.ts en
// cuanto esté analizado.

import { PART_A_TOPICS } from './part-a'
import { PART_B_TOPICS } from './part-b'
import { PART_C_TOPICS } from './part-c'

export type { SmTopic, SmFigure } from './types'

import type { SmTopic } from './types'

export const SM_TOPICS: SmTopic[] = [
  ...PART_A_TOPICS,
  ...PART_B_TOPICS,
  ...PART_C_TOPICS,
].sort((a, b) => a.order - b.order)

export function getSmTopic(id: string): SmTopic | undefined {
  return SM_TOPICS.find(t => t.id === id)
}

/** Total de pasos de aplicación de todas las notas (para estadísticas). */
export function totalSmAppSteps(t: SmTopic): number {
  return t.hints.reduce((s, h) => s + (h.application?.steps.length ?? 0), 0)
}

/** Cabecera descriptiva de cada lote de recepción (agrupa la lista). */
export const SM_LOTE_LABELS: Record<1 | 2, string> = {
  1: 'Lote 1 · Fundamentos — del conteo de microestados a las tres estadísticas (Notas 13–18a)',
  2: 'Lote 2 · Aplicaciones — funciones de partición, fotones, cristales y el gas de Fermi (Notas 18p–27)',
}
