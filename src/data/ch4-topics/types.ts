// ════════════════════════════════════════════════════════════════════════════
// TIPOS del sistema «Capítulo 4 — Griffiths» (Mecánica cuántica en 3D)
// ════════════════════════════════════════════════════════════════════════════
// Siete temas que cubren el capítulo 4 completo (§4.1–§4.4.3): el pozo
// esférico, el átomo de hidrógeno, el momento angular, el espín 1/2, el
// momento magnético y Stern-Gerlach, la precesión de Larmor y la suma de
// momentos angulares. Reutiliza el sistema de pistas graduadas de los
// potenciales del libro (mismas clases, incluida «interpretacion»), la
// derivación guiada paso a paso y las preguntas de examen.
//
// Todo el texto pedagógico es ORIGINAL de la plataforma; solo se usan las
// ecuaciones estándar de la mecánica cuántica (conocimiento científico común).

import type {
  PotentialHint, PotentialKeyResult, PotentialExamQuestion, PotentialStep,
} from '../potentials/types'

/** Figura SVG representativa del tema (lista pequeña + detalle grande) */
export type Ch4Figure =
  | 'spherical-well'   // V(r): pozo esférico infinito
  | 'coulomb'          // V(r): −e²/4πε₀r del hidrógeno
  | 'ladder'           // diagrama de escalera L± y niveles m
  | 'spinor'           // espín 1/2: flecha en la esfera de Bloch
  | 'stern-gerlach'    // haz que se parte en dos
  | 'precession'       // cono de precesión alrededor de B
  | 'addition'         // suma de dos momentos angulares

/** Un tema del capítulo 4, con derivación guiada completa */
export interface Ch4Topic {
  id: string            // 'ch4-41'
  sectionId: string     // '4.1' | '4.2' | '4.3' | '4.4.1' | '4.4.2' | '4.4.3'
  order: number         // posición en la lista (1..7)
  title: string         // «El pozo esférico infinito»
  tagline: string       // una línea: qué es físicamente
  difficulty: 1 | 2 | 3 // 1 = álgebra elemental · 3 = técnica exigente
  figure: Ch4Figure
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
  /** Temas del propio capítulo que conviene dominar antes (ids ch4-xx) */
  prerequisites?: string[]
  /** Puentes con el capítulo 2: sección y por qué conectan */
  ch2Connections?: { sectionId: string; note: string }[]
}
