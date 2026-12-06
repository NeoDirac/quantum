// ════════════════════════════════════════════════════════════════════════════
// TIPOS del sistema «Tarea 6» — Further Problems del Capítulo 5 (Griffiths)
// ════════════════════════════════════════════════════════════════════════════
// Tres problemas de tarea (5.27, 5.29 y 5.30 de la 1.ª edición, 1994) con
// enunciado parafraseado, derivación guiada, resultados clave, MUCHAS pistas
// graduadas (con aplicación paso a paso), respuesta final del solucionario,
// preguntas de examen y errores comunes. Cada problema enlaza con los temas
// del capítulo 5 (y con los del capítulo 4 y los potenciales del capítulo 2)
// que conviene dominar antes.
//
// Todo el texto pedagógico es ORIGINAL de la plataforma (los enunciados se
// parafrasean; no se reproduce el texto del libro); solo se usan las
// ecuaciones estándar de la mecánica cuántica (conocimiento común).

import type {
  PotentialHint, PotentialKeyResult, PotentialExamQuestion, PotentialStep,
} from '../potentials/types'

/** Un problema de la Tarea 6, con solución guiada completa */
export interface Tarea6Problem {
  id: string            // 't6-1'
  order: number         // posición en la lista (1..3)
  /** Número del problema en el libro del curso (1.ª ed., 1994) */
  number: string        // '5.27'
  title: string         // «La ley de desplazamiento de Wien»
  tagline: string       // una línea: qué ejercita el problema
  difficulty: 1 | 2 | 3 // 1 = álgebra elemental · 3 = técnica exigente
  /** Página aproximada en el libro (1.ª ed.) */
  bookPage: number
  /** Dónde buscarlo en el solucionario del usuario (numeración de la 2.ª ed.) */
  solutionManual: {
    problemNumber: string  // '5.30'
    page: number           // ≈ 148
  }
  /** El enunciado, parafraseado (bloques markdown + LaTeX) */
  statement: string[]
  /** Por qué este problema está en la tarea y qué evalúa (markdown + LaTeX) */
  vignette: string
  /** Conceptos que ejercita (chips en la tarjeta) */
  topics: string[]
  /** La solución guiada completa: el corazón del problema */
  derivation: {
    intro: string
    steps: PotentialStep[]
  }
  keyResults: PotentialKeyResult[]
  /** MUCHAS pistas (8–10 por problema) */
  hints: PotentialHint[]
  /** La respuesta final, tal como la espera el solucionario */
  finalAnswer: {
    answer: string   // markdown + LaTeX
    note?: string    // aclaración / referencia de página
  }
  examQuestions: PotentialExamQuestion[]
  commonMistakes: string[]
  /** Temas del capítulo 5 que conviene dominar antes (ids ch5-xx) */
  ch5Prerequisites?: string[]
  /** Temas del capítulo 4 que conviene dominar antes (ids ch4-xx) */
  ch4Prerequisites?: string[]
  /** Puentes con el capítulo 2: potencial de la sección conectada */
  ch2Connections?: { sectionId: string; note: string }[]
}
