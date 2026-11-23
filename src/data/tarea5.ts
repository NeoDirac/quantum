// ════════════════════════════════════════════════════════════════════════════
// SISTEMA «TAREA 5» — registro, metadatos de la entrega y repaso de espín
// ════════════════════════════════════════════════════════════════════════════
// Further Problems to Chapter 4 de Griffiths (1.ª ed., 1994): 4.39, 4.41,
// 4.43, 4.46, 4.48 y 4.53. Entrega en clase. Cada problema trae enunciado
// parafraseado, solución guiada paso a paso, resultados clave, MUCHAS pistas
// graduadas (con aplicación paso a paso), respuesta final del solucionario,
// preguntas de examen y errores comunes, con enlaces a los temas del capítulo
// 4 y a los potenciales del capítulo 2.
//
// Nota de edición: el solucionario del usuario sigue la numeración de la 2.ª
// ed. — cada problema declara su equivalente (4.38, 4.40, 4.43, 4.52, 4.55 y
// 4.61 respectivamente) con la página aproximada.
//
// Contenido pedagógico ORIGINAL de la plataforma; las ecuaciones son las
// estándar de la mecánica cuántica (conocimiento científico común).

import { PART_A_PROBLEMS } from './tarea5/part-a'
import { PART_B_PROBLEMS } from './tarea5/part-b'

export type { Tarea5Problem } from './tarea5/types'
export type {
  PotentialHintKind, PotentialStep, PotentialHint, PotentialKeyResult, PotentialExamQuestion,
} from '@/data/potentials/types'

import type { Tarea5Problem } from './tarea5/types'

/** Metadatos de la entrega (la comanda del curso). */
export const TAREA5_META = {
  title: 'Tarea 5 · Further Problems del Capítulo 4',
  source: 'Griffiths, «Introduction to Quantum Mechanics» (1.ª ed., 1994) — Further Problems to Chapter 4',
  numbers: ['4.39', '4.41', '4.43', '4.46', '4.48', '4.53'],
  /** Fecha y hora de entrega (en clase): martes 24 de noviembre, 15:00. */
  dueISO: '2026-11-24T15:00:00-05:00',
  dueLabel: 'martes 24 de noviembre · 15:00 · entregar en clase',
  dueNote: 'Comanda: 4.39, 4.41, 4.43, 4.46, 4.48 y 4.53, con entrega en clase a las 15:00.',
} as const

export const TAREA5_PROBLEMS: Tarea5Problem[] = [
  ...PART_A_PROBLEMS,
  ...PART_B_PROBLEMS,
].sort((a, b) => a.order - b.order)

export function getTarea5Problem(id: string): Tarea5Problem | undefined {
  return TAREA5_PROBLEMS.find(p => p.id === id)
}

/** Total de pasos de aplicación de un problema (para estadísticas). */
export function totalTarea5AppSteps(p: Tarea5Problem): number {
  return p.hints.reduce((s, h) => s + (h.application?.steps.length ?? 0), 0)
}

// ─────────────────────────────────────────────────────────────────────────────
// REPASO EXPRÉS · «El espín desde cero» — para quien aún no lo ha visto.
// Cuatro bloques compactos + enlaces a los temas del capítulo 4 que lo
// desarrollan con derivación completa.
// ─────────────────────────────────────────────────────────────────────────────

export const TAREA5_PRIMER = {
  title: 'Repaso exprés · el espín desde cero',
  intro: 'Aún no has visto el espín en clase y dos problemas de la tarea (4.46 y 4.48) lo usan. Esto es lo mínimo indispensable — cada bloque enlaza al tema completo del capítulo 4 si quieres la derivación.',
  blocks: [
    {
      heading: '1 · Qué es el espín',
      body: 'El espín es un momento angular **intrínseco**: no viene de que la partícula «gire» en el espacio (una bolita cargada girando no funciona — el radio clásico del electrón ni siquiera existe como tal). Es un número cuántico $s$ fijo **por especie de partícula**: el electrón, el protón y el neutrón tienen $s = \\frac{1}{2}$; el fotón, $s = 1$. Cumple **toda** el álgebra del momento angular: $[S_x, S_y] = i\\hbar S_z$ (y cíclicas), $S^2 = s(s+1)\\hbar^2$ y $S_z = m_s\\hbar$ con $m_s = -s, \\dots, s$ en pasos de 1. Para el electrón: **dos** valores de $m_s$: $\\pm\\frac{1}{2}$.',
    },
    {
      heading: '2 · Espín 1/2 en cuatro líneas (lo que usa el 4.46)',
      body: 'El espacio de espín del electrón tiene **dimensión 2**: los estados base son los espinorios\n$$\\chi_+ = \\begin{pmatrix}1\\\\0\\end{pmatrix} \\;(\\uparrow,\\ m_s = +\\tfrac{1}{2}), \\qquad \\chi_- = \\begin{pmatrix}0\\\\1\\end{pmatrix} \\;(\\downarrow,\\ m_s = -\\tfrac{1}{2}).$$\nLos operadores son $\\vec S = \\frac{\\hbar}{2}\\vec\\sigma$ con las matrices de Pauli. Medir $S_z$ da $\\pm\\frac{\\hbar}{2}$ **siempre**; medir $S^2$ da $\\frac{3}{4}\\hbar^2$ **siempre**. Un espinor general $\\chi = (a, b)^T$ da $P(\\uparrow) = |a|^2$. Para espín $s$ arbitrario la base tiene $2s+1$ estados $|s\\,m\\rangle$ — el 4.46 usa $s = \\frac{3}{2}$ (4 estados).',
    },
    {
      heading: '3 · La escalera y la suma de momentos (lo que usa el 4.48)',
      body: 'Los operadores $S_\\pm = S_x \\pm iS_y$ suben y bajan $m$:\n$$S_\\pm|s\\,m\\rangle = \\hbar\\sqrt{s(s+1)-m(m\\pm1)}\\,|s, m\\pm 1\\rangle$$\n(misma fórmula que $L_\\pm$). Y cuando el electrón tiene **además** momento orbital, el total es $\\vec J = \\vec L + \\vec S$: los estados se re-ordenan en $|j\\,m_j\\rangle$ con $j = l \\pm \\frac{1}{2}$ mediante los coeficientes de Clebsch-Gordan. Para el 4.48 necesitas los dos renglones de la tabla $1\\otimes\\frac{1}{2}$ — están escritos ahí mismo en la solución guiada.',
    },
    {
      heading: '4 · Potencial vector (lo que usa el 4.53)',
      body: 'Cuando hay campos electromagnéticos, el Hamiltoniano cambia $\\vec p \\to \\vec p - q\\vec A$ (**acoplamiento mínimo**), con $\\vec B = \\nabla\\times\\vec A$. Los potenciales no son únicos: el 4.53 demuestra que cambiarlos ($\\phi\' = \\phi - \\partial_t\\Lambda$, $\\vec A\' = \\vec A + \\nabla\\Lambda$) no cambia ni los campos ni la física — la función de onda solo gana una fase $e^{iq\\Lambda/\\hbar}$.',
    },
  ],
  /** Temas del capítulo 4 que desarrollan cada bloque con derivación completa. */
  ch4Links: ['ch4-44', 'ch4-45', 'ch4-46', 'ch4-47'],
} as const
