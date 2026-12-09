// ════════════════════════════════════════════════════════════════════════════
// REGISTRO Y FUSIÓN — «Clases de Física Estadística · Prof. Eduardo Ludeña»
// ════════════════════════════════════════════════════════════════════════════
// Un registro por NOTA del profesor: 26 clases (Notas 13–32) organizadas en
// tres lotes de recepción. La numeración y los títulos originales se conservan
// SIEMPRE (Nota 13, 13p, 13pp, 14… 32); no se inventan notas ni se renumera.
//
// PATRÓN DE DOS CAPAS:
//   · FICHA BASE — lote1-*.ts (el Lote 1 validado) y notes/*.ts (los stubs de
//     los Lotes 2–3 hasta que llegue su ola de contenido). Trae la estructura
//     académica: viñeta, montaje, derivación guiada, resultados clave, pistas,
//     preguntas de examen y errores comunes.
//   · ENRIQUECIMIENTO — enrich/<nota>.ts: las adiciones didácticas de primera
//     clase (objetivos, ejemplos resueltos, ejercicios con solución diferida,
//     aplicaciones, síntesis, fecha, sílabo, procedencia) que convierten la
//     ficha en CLASE COMPLETA. Se fusiona aquí, SIN sobrescribir ningún campo
//     de la base.
//
// REGLA (protocolo statistical-knowledge/): no se inventa contenido — cada
// clase se construye SOLO a partir del análisis de su nota
// (notes/NOTA_NN.md) y de la orientación didáctica registrada.

import { LESSON_L1_A } from './lote1-a'
import { LESSON_L1_B } from './lote1-b'
import { LESSON_L1_C } from './lote1-c'
import { LESSON_18P } from './notes/18p'
import { LESSON_19 } from './notes/19'
import { LESSON_20 } from './notes/20'
import { LESSON_21 } from './notes/21'
import { LESSON_22 } from './notes/22'
import { LESSON_23 } from './notes/23'
import { LESSON_24 } from './notes/24'
import { LESSON_25 } from './notes/25'
import { LESSON_26 } from './notes/26'
import { LESSON_27 } from './notes/27'
import { LESSON_28 } from './notes/28'
import { LESSON_29 } from './notes/29'
import { LESSON_30 } from './notes/30'
import { LESSON_30P } from './notes/30p'
import { LESSON_31 } from './notes/31'
import { LESSON_32 } from './notes/32'
import { ENRICH_13 } from './enrich/13'
import { ENRICH_13P } from './enrich/13p'
import { ENRICH_13PP } from './enrich/13pp'
import { ENRICH_14 } from './enrich/14'
import { ENRICH_14P } from './enrich/14p'
import { ENRICH_15 } from './enrich/15'
import { ENRICH_16 } from './enrich/16'
import { ENRICH_17 } from './enrich/17'
import { ENRICH_18 } from './enrich/18'
import { ENRICH_18A } from './enrich/18a'
import { ENRICH_18P } from './enrich/18p'
import { ENRICH_19 } from './enrich/19'
import { ENRICH_20 } from './enrich/20'
import { ENRICH_21 } from './enrich/21'
import { ENRICH_22 } from './enrich/22'
import { ENRICH_23 } from './enrich/23'
import { ENRICH_24 } from './enrich/24'
import { ENRICH_25 } from './enrich/25'
import { ENRICH_26 } from './enrich/26'
import { ENRICH_27 } from './enrich/27'
import { ENRICH_28 } from './enrich/28'
import { ENRICH_29 } from './enrich/29'
import { ENRICH_30 } from './enrich/30'
import { ENRICH_30P } from './enrich/30p'
import { ENRICH_31 } from './enrich/31'
import { ENRICH_32 } from './enrich/32'

import type { SmLesson, SmLessonEnrichment } from './types'

export type {
  SmLesson, SmLessonEnrichment, SmLote, SmFigure, SmStep, SmKeyResult,
  SmHint, SmHintKind, SmHintApplicationStep, SmExamQuestion,
  SmExample, SmExercise,
} from './types'
export { SM_UNITS, SM_LOTE_LABELS } from './units'
export type { SmUnitMeta } from './units'

/** Enriquecimientos registrados: la clave es el id de la lección base.
 * Las 26 clases del curso tienen su enriquecimiento de primera clase
 * (objetivos, ejemplos resueltos, ejercicios, aplicaciones y síntesis). */
const ENRICHMENTS: Record<string, SmLessonEnrichment> = {
  'sm-13': ENRICH_13,
  'sm-13p': ENRICH_13P,
  'sm-13pp': ENRICH_13PP,
  'sm-14': ENRICH_14,
  'sm-14p': ENRICH_14P,
  'sm-15': ENRICH_15,
  'sm-16': ENRICH_16,
  'sm-17': ENRICH_17,
  'sm-18': ENRICH_18,
  'sm-18a': ENRICH_18A,
  'sm-18p': ENRICH_18P,
  'sm-19': ENRICH_19,
  'sm-20': ENRICH_20,
  'sm-21': ENRICH_21,
  'sm-22': ENRICH_22,
  'sm-23': ENRICH_23,
  'sm-24': ENRICH_24,
  'sm-25': ENRICH_25,
  'sm-26': ENRICH_26,
  'sm-27': ENRICH_27,
  'sm-28': ENRICH_28,
  'sm-29': ENRICH_29,
  'sm-30': ENRICH_30,
  'sm-30p': ENRICH_30P,
  'sm-31': ENRICH_31,
  'sm-32': ENRICH_32,
}

/** Fusiona la ficha base con su enriquecimiento SIN sobrescribir campos base:
 *  solo se añaden objectives/examples/exercises/applications/synthesis y los
 *  metadatos date/syllabus/provenance. */
function pickEnrich(base: SmLesson, e: SmLessonEnrichment): SmLesson {
  const merged: SmLesson = { ...base }
  const keys: (keyof SmLessonEnrichment)[] = [
    'objectives', 'examples', 'exercises', 'applications', 'synthesis',
    'date', 'syllabus', 'provenance',
  ]
  for (const k of keys) {
    const v = e[k]
    if (v !== undefined) (merged as unknown as Record<string, unknown>)[k] = v
  }
  return merged
}

const BASE: SmLesson[] = [
  ...LESSON_L1_A,
  ...LESSON_L1_B,
  ...LESSON_L1_C,
  LESSON_18P, LESSON_19, LESSON_20, LESSON_21, LESSON_22, LESSON_23,
  LESSON_24, LESSON_25, LESSON_26, LESSON_27,
  LESSON_28, LESSON_29, LESSON_30, LESSON_30P, LESSON_31, LESSON_32,
].sort((a, b) => a.order - b.order)

/** Las 26 clases del curso: los tres lotes con su enriquecimiento fusionado. */
export const SM_LESSONS: SmLesson[] = BASE.map(l => {
  const e = ENRICHMENTS[l.id]
  return e ? pickEnrich(l, e) : l
})

export function getSmLesson(id: string): SmLesson | undefined {
  return SM_LESSONS.find(l => l.id === id)
}

/** Total de pasos de aplicación de todas las pistas de una clase (estadísticas). */
export function totalSmAppSteps(l: SmLesson): number {
  return l.hints.reduce((s, h) => s + (h.application?.steps.length ?? 0), 0)
}

/** Ids de las clases que ya tienen enriquecimiento de primera clase. */
export function enrichedLessons(): string[] {
  const registered = new Set(SM_LESSONS.map(l => l.id))
  return Object.keys(ENRICHMENTS).filter(id => registered.has(id))
}
