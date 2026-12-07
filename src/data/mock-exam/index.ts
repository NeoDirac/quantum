// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO DEL EXAMEN ESCRITO — registro
// ════════════════════════════════════════════════════════════════════════════
// Tres versiones completas del examen final escrito (7-dic). Cada versión:
// exactamente tres preguntas (3D · hidrógeno · partículas idénticas), cada una
// con literales encadenados y soluciones completas de siete bloques.
//
// Metodología reproducida del profesor: pregunta general → literales (a)–(d)
// en secuencia de resolución, con resultados intermedios que usan los
// siguientes. Fuente de los temas y de las anclas: los apuntes de clase
// (L27–L47) y las tareas asignadas (Tarea 5, Assignment 6).
// ════════════════════════════════════════════════════════════════════════════

import { VERSION_1 } from './v1'
import { VERSION_2 } from './v2'
import { VERSION_3 } from './v3'

export type {
  TheoryView, TheoryLink, SolutionKind, SolutionBlock,
  ExamLiteral, ExamProblem, MockExamVersion,
} from './types'
export { EXAM_META, literalKey, countLiterals } from './types'

import type { MockExamVersion } from './types'
import { countLiterals } from './types'

export const MOCK_EXAM_VERSIONS: MockExamVersion[] = [VERSION_1, VERSION_2, VERSION_3]

export function getMockExamVersion(id: string): MockExamVersion | undefined {
  return MOCK_EXAM_VERSIONS.find(v => v.id === id)
}

/** Total de literales de todo el simulacro (las tres versiones). */
export function totalMockLiterals(): number {
  return MOCK_EXAM_VERSIONS.reduce((s, v) => s + countLiterals(v), 0)
}

/** Etiqueta corta de cada bloque de solución (los siete apartados). */
export const SOLUTION_BLOCK_META: Record<
  string,
  { label: string; badgeClass: string }
> = {
  asked: { label: 'Qué se pide', badgeClass: 'bg-slate-100 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300' },
  knowledge: { label: 'Qué necesitas saber', badgeClass: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300' },
  approach: { label: 'Cómo abordarlo', badgeClass: 'bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300' },
  development: { label: 'Desarrollo', badgeClass: 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300' },
  justification: { label: 'Justificación', badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' },
  result: { label: 'Resultado', badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' },
  interpretation: { label: 'Interpretación física', badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' },
}
