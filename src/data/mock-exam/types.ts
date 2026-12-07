// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO DEL EXAMEN ESCRITO — tipos de datos
// ════════════════════════════════════════════════════════════════════════════
// Rediseño del módulo: el examen final es ESCRITO (no oral). Cada simulacro
// reproduce la metodología del profesor: una pregunta general dividida en
// literales (a, b, c, d) encadenados — cada literal entrega instrucciones,
// resultados intermedios o condiciones que usan los literales siguientes.
//
// Cada literal trae una solución de siete bloques (qué se pide · qué
// conocimientos hacen falta · cómo abordarlo · desarrollo · justificación ·
// resultado · interpretación física) e hipervínculos a la teoría concreta.
// ════════════════════════════════════════════════════════════════════════════

/** Destino de navegación hacia un módulo teórico de Quantum. */
export type TheoryView =
  | { name: 'ch4-topics' }
  | { name: 'ch4-topic'; topicId: string }
  | { name: 'ch5-topics' }
  | { name: 'ch5-topic'; topicId: string }
  | { name: 'tarea5' }
  | { name: 'tarea5-problem'; problemId: string }
  | { name: 'tarea6' }
  | { name: 'tarea6-problem'; problemId: string }
  | { name: 'tise' }
  | { name: 'book-potentials' }
  | { name: 'book-potential'; potentialId: string }

/** Hipervínculo a una sección teórica concreta. */
export interface TheoryLink {
  label: string
  view: TheoryView
}

/** Las siete partes de la solución de un literal. */
export type SolutionKind =
  | 'asked'          // Qué se está pidiendo
  | 'knowledge'      // Qué conocimientos se necesitan
  | 'approach'       // Cómo abordar el problema
  | 'development'    // Desarrollo matemático (puede repetirse)
  | 'justification'  // Justificación de cada paso
  | 'result'         // Resultado destacado
  | 'interpretation' // Interpretación física

export interface SolutionBlock {
  kind: SolutionKind
  text: string   // BookMarkdown ligero + LaTeX ($...$, $$...$$)
}

/** Un literal (a, b, c, d) de una pregunta. */
export interface ExamLiteral {
  id: string                 // 'a' | 'b' | 'c' | 'd'
  prompt: string             // enunciado del literal (lo que el examen pide)
  /** Qué resultado de literales anteriores se reutiliza aquí. */
  usesFrom?: string
  /** Pistas graduadas (modo estudio). */
  hints: string[]
  /** Solución completa en siete bloques (interpretación opcional). */
  solution: SolutionBlock[]
  /** Teoría concreta que respalda este literal. */
  links: TheoryLink[]
}

/** Una pregunta principal del examen (con sus literales encadenados). */
export interface ExamProblem {
  id: string                 // 'p1' | 'p2' | 'p3'
  number: 1 | 2 | 3
  theme: '3d' | 'hydrogen' | 'identical'
  themeLabel: string         // «Mecánica cuántica en tres dimensiones»
  title: string              // título corto del problema
  /** Pregunta general tal como la plantearía el profesor. */
  statement: string
  minutes: number            // minutos sugeridos
  lectures: string           // clases/apuntes que construyeron este problema
  literals: ExamLiteral[]    // 3–4 literales encadenados
  /** Errores frecuentes y procedimientos que hay que dominar. */
  commonMistakes: string[]
  /** Enlaces generales de la pregunta (además de los de cada literal). */
  links: TheoryLink[]
}

/** Una versión completa del simulacro: exactamente tres preguntas. */
export interface MockExamVersion {
  id: 'v1' | 'v2' | 'v3'
  label: string              // «Versión 1»
  subtitle: string           // qué explora esta versión
  /** Lo que hace distinta cada versión (se muestra en el selector). */
  focus: string[]
  problems: ExamProblem[]    // exactamente 3: 3D · hidrógeno · idénticas
}

/** Clave de progreso de un literal: 'v1:p1:a'. */
export function literalKey(versionId: string, problemId: string, literalId: string): string {
  return `${versionId}:${problemId}:${literalId}`
}

/** Total de literales de una versión. */
export function countLiterals(v: MockExamVersion): number {
  return v.problems.reduce((s, p) => s + p.literals.length, 0)
}

/** Metadatos del examen (review del profesor, L47 pág. 7). */
export const EXAM_META = {
  dateISO: '2026-12-07T17:00:00-05:00',
  endISO: '2026-12-07T19:00:00-05:00',
  dateLabel: 'lunes 7 de diciembre · 17:00–19:00 (ext. 20:00)',
  typeLabel: 'Examen final ESCRITO',
  scope: 'Capítulos 4 y 5 de Griffiths (1.ª ed.)',
  structure: 'Tres preguntas · cada una dividida en literales progresivos (a–d)',
  questionsNote: 'Pregunta 1: MQ en tres dimensiones · Pregunta 2: átomo de hidrógeno · Pregunta 3: partículas idénticas',
  assignmentNote: 'Assignment 6 = 5.27, 5.29 y 5.30 — entrega al final del examen',
  source: 'Review del profesor en la clase del 3 de diciembre (L47, pág. 7)',
  convention: 'Convención de ángulos del profesor: φ = polar, θ = azimutal (inversa que Griffiths)',
} as const
