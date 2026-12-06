// ════════════════════════════════════════════════════════════════════════════
// TIPOS del sistema «Capítulo 5 — Griffiths» (Partículas idénticas)
// ════════════════════════════════════════════════════════════════════════════
// Siete temas que cubren el capítulo 5 completo (§5.1–§5.4): sistemas de dos
// partículas y coordenadas CM/relativa, el operador de intercambio y Pauli,
// el pozo infinito a dos partículas y las fuerzas de intercambio, espín⊗espacio
// y el átomo de helio, el gas de electrones libres y la energía de Fermi, el
// teorema de Bloch y la estructura de bandas, y las tres distribuciones con el
// cuerpo negro. Reutiliza el sistema de pistas graduadas de los potenciales del
// libro (mismas clases, incluida «interpretacion»), la derivación guiada paso
// a paso y las preguntas de examen.
//
// Todo el texto pedagógico es ORIGINAL de la plataforma; solo se usan las
// ecuaciones estándar de la mecánica cuántica (conocimiento científico común).

import type {
  PotentialHint, PotentialKeyResult, PotentialExamQuestion, PotentialStep,
} from '../potentials/types'

/** Figura SVG representativa del tema (lista pequeña + detalle grande) */
export type Ch5Figure =
  | 'two-particles'   // dos partículas: r₁, r₂, R (CM) y r (relativa)
  | 'exchange'        // intercambio 1↔2 con λ = ±1 (bosones/fermiones)
  | 'well-pair'       // pozo infinito con dos partículas: base E₁₂ = 5E₁
  | 'spin-space'      // espín⊗espacio: singlete ↑↓ vs triplete ↑↑
  | 'fermi-sea'       // mar de Fermi: llenado hasta E_F al nivel T = 0
  | 'bands'           // bandas permitidas y gaps del sólido periódico
  | 'blackbody'       // espectro de Planck con el máximo de Wien

/** Un tema del capítulo 5, con derivación guiada completa */
export interface Ch5Topic {
  id: string            // 'ch5-51'
  sectionId: string     // '5.1' | '5.1.1' | '5.1.2' | '5.2' | '5.3.1' | '5.3.2' | '5.4'
  order: number         // posición en la lista (1..7)
  title: string         // «Dos partículas: centro de masa y partículas idénticas»
  tagline: string       // una línea: qué es físicamente
  difficulty: 1 | 2 | 3 // 1 = álgebra elemental · 3 = técnica exigente
  figure: Ch5Figure
  /** Por qué importa este tema y cuándo aparece en examen (markdown + LaTeX) */
  vignette: string
  /** El montaje: los objetos, las ecuaciones y las condiciones del tema */
  setup: string[]
  /** La derivación guiada completa: el corazón del tema */
  derivation: {
    intro: string
    steps: PotentialStep[]
  }
  keyResults: PotentialKeyResult[]
  /** MUCHAS pistas (típicamente 9–11 por tema) */
  hints: PotentialHint[]
  examQuestions: PotentialExamQuestion[]
  commonMistakes: string[]
  /** Temas propios (ch5-xx) o del capítulo 4 (ch4-xx) que conviene dominar antes */
  prerequisites?: string[]
  /** Puentes con el capítulo 2: sección y por qué conectan */
  ch2Connections?: { sectionId: string; note: string }[]
}
