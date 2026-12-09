// ════════════════════════════════════════════════════════════════════════════
// ÍNDICE DEL SIMULADOR DE EXAMEN FINAL — Física Estadística (Prof. Ludeña).
// ════════════════════════════════════════════════════════════════════════════
// CUATRO simulacros completos (SIM_1…SIM_4): 4 problemas × 5 puntos, literales
// encadenados (a)(b)(c) y solucionario en 7 bloques por literal, pensados para
// practicar en condiciones de examen (temporizador, respuesta escrita y
// autocalificación guiada).
//
// DESCARGO HONESTO — cómo se construyeron:
// Los simulacros NO son el examen real ni pretenden predecirlo. Son preguntas
// NUEVAS escritas a partir del estilo y los contenidos documentados del
// material de evaluación disponible del profesor (EVAL_STYLE, HW4/HW5, el
// midterm de sem2-2025 y los study sets del Lote Final): derivaciones
// canónicas «demuestre que» (~60% de la nota), conteo tocable, una estimación
// numérica realista y justificación conceptual. Sirven para EJERCITAR el
// formato y el ritmo, no para adivinar qué caerá.
// ════════════════════════════════════════════════════════════════════════════

import { SIM_1 } from './sim-1'
import { SIM_2 } from './sim-2'
import { SIM_3 } from './sim-3'
import { SIM_4 } from './sim-4'
import type { SmMockExam } from './types'

export type {
  SmMockExam, SmExamProblem, SmExamLiteral, SmSolutionBlock,
  SmSolutionKind, SmTheoryLink,
} from './types'
export { SM_SOLUTION_BLOCK_META } from './types'

/** Los cuatro simulacros del banco, en orden de curso. */
export const SM_MOCK_EXAMS: SmMockExam[] = [SIM_1, SIM_2, SIM_3, SIM_4]

/** Busca un simulacro por su id ('sim-1'…'sim-4'). */
export function getSmMockExam(id: string): SmMockExam | undefined {
  return SM_MOCK_EXAMS.find(e => e.id === id)
}

/** Total de literales de un simulacro (los ítems que se responden por escrito). */
export function countSmLiterals(exam: SmMockExam): number {
  return exam.problems.reduce((s, p) => s + p.literals.length, 0)
}

/** Clave estable de un literal: 'sim-1:p2:b' — respuestas, revelado y dominio. */
export function smLiteralKey(examId: string, problemId: string, literalId: string): string {
  return `${examId}:${problemId}:${literalId}`
}

/** Dificultad declarada de cada simulacro (etiqueta de la tarjeta). */
export const SM_EXAM_DIFFICULTY: Record<string, { stars: 1 | 2 | 3; label: string }> = {
  'sim-1': { stars: 2, label: 'Base — fundamentos y conteo' },
  'sim-2': { stars: 2, label: 'Media — ensambles y estadísticas' },
  'sim-3': { stars: 3, label: 'Alta — aplicaciones cuánticas' },
  'sim-4': { stars: 3, label: 'Integradora — recta final del curso' },
}
