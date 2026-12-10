// ════════════════════════════════════════════════════════════════════════════
// REGISTRO del banco «Tareas y Study Problems resueltos» — Física Estadística.
// ════════════════════════════════════════════════════════════════════════════
// Los seis documentos del Lote Final, en orden de estudio recomendado para el
// examen final (los gases cuánticos primero — el HW5 y el set de BEC son el
// pronóstico más fuerte del contenido del final):
//
//   1. HW 5          · «Ideal Fermi Gas, Ideal Bose Gas, and BEC» (el tramo
//                      que el propio profesor declaró el clímax del curso)
//   2. BEC Study     · el nivel Tong completo — el puente notas→Tong
//   3. Study 6       · el índice de estudio priorizado por el profesor
//   4. HW 4          · el repaso de ensambles
//   5. Study 5       · el repaso ampliado 5+5+5
//   6. Midterm       · el examen REAL del semestre anterior
//
// Cada set declara su procedencia honesta (EVAL_* del Lote Final) y cada
// problema enlaza con las clases (sm-13…sm-32) que desarrollan su contenido.

import type { SmProblemSet, SmSolvedProblem } from './types'
import { HW4_SET } from './hw4'
import { HW5_SET } from './hw5'
import { STUDY5_SET } from './study5'
import { STUDY6_SET } from './study6'
import { BEC_STUDY_SET } from './bec-study'
import { MIDTERM_SET } from './midterm'

export type { SmProblemSet, SmSolvedProblem, SmProblemPart, SmSolutionStep, SmKeyFormula, SmSelfTest, SmProblemLink, SmProblemSetKind } from './types'
export { TONG_NOTATION, TONG_TOOLBOX } from './primer'
export type { TongSymbol, ToolboxItem } from './primer'

export const SM_PROBLEM_SETS: SmProblemSet[] = [
  HW5_SET,
  BEC_STUDY_SET,
  STUDY6_SET,
  HW4_SET,
  STUDY5_SET,
  MIDTERM_SET,
]

export const TOTAL_SM_PROBLEMS: number = SM_PROBLEM_SETS.reduce((s, x) => s + x.problems.length, 0)

export function getSmProblemSet(id: string): SmProblemSet | undefined {
  return SM_PROBLEM_SETS.find(s => s.id === id)
}

/** Busca un problema por id en todos los sets. */
export function getSmProblem(problemId: string):
  { set: SmProblemSet; problem: SmSolvedProblem; index: number } | undefined {
  for (const set of SM_PROBLEM_SETS) {
    const index = set.problems.findIndex(p => p.id === problemId)
    if (index >= 0) return { set, problem: set.problems[index], index }
  }
  return undefined
}

/** Vecino anterior y siguiente DENTRO del mismo set (null en los extremos). */
export function getSmProblemNeighbors(problemId: string):
  { prev: SmSolvedProblem | null; next: SmSolvedProblem | null } {
  const found = getSmProblem(problemId)
  if (!found) return { prev: null, next: null }
  const { set, index } = found
  return {
    prev: index > 0 ? set.problems[index - 1] : null,
    next: index < set.problems.length - 1 ? set.problems[index + 1] : null,
  }
}

/** Todos los problemas del banco en una lista plana (para el buscador). */
export function allSmSolvedProblems(): { set: SmProblemSet; problem: SmSolvedProblem }[] {
  const out: { set: SmProblemSet; problem: SmSolvedProblem }[] = []
  for (const set of SM_PROBLEM_SETS) {
    for (const problem of set.problems) out.push({ set, problem })
  }
  return out
}
