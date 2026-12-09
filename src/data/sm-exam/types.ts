// ════════════════════════════════════════════════════════════════════════════
// TIPOS DEL SIMULADOR DE EXAMEN FINAL — Física Estadística (Prof. Ludeña).
// ════════════════════════════════════════════════════════════════════════════
// Solo la declaración de tipos del futuro Simulador de Examen Final (se
// alimenta en una ola posterior con el material de evaluación del Lote
// Final: assessments/EVAL_* — midterm, HW, study problems, syllabus ECFN-1008).
// Cada problema replica el estilo real de examen del curso: literales (a)(b)(c)
// con solucionario completo en 7 bloques, autoevaluación y enlaces a las
// clases de la asignatura (lessonId = 'sm-26' → vista sm-lesson).

export interface SmTheoryLink {
  /** Etiqueta corta: «Nota 26 · El gas de Fermi». */
  label: string
  /** Clase de la asignatura: 'sm-26' → vista sm-lesson. */
  lessonId: string
}

/** Los 7 bloques del solucionario, en el orden de estudio de un examen. */
export type SmSolutionKind =
  | 'asked'
  | 'knowledge'
  | 'approach'
  | 'development'
  | 'justification'
  | 'result'
  | 'interpretation'

export interface SmSolutionBlock {
  kind: SmSolutionKind
  /** Párrafos BookMarkdown del bloque. */
  text: string
}

export interface SmExamLiteral {
  /** 'a' | 'b' | 'c' — la letra del literal. */
  id: string
  /** Enunciado del literal (BookMarkdown). */
  prompt: string
  /** Qué resultado de literales anteriores se reutiliza (p.ej. «la Q del literal (a)»). */
  usesFrom?: string
  /** Respuesta esperada en una línea (autoevaluación). */
  expected: string
  /** Lista de verificación para autoevaluarse antes de mirar el solucionario. */
  criteria: string[]
  /** Solucionario completo en 7 bloques. */
  solution: SmSolutionBlock[]
  /** Clases de la asignatura que sostienen este literal. */
  links: SmTheoryLink[]
}

export interface SmExamProblem {
  id: string
  /** Número del problema en el examen (1–4). */
  number: 1 | 2 | 3 | 4
  /** Puntuación del problema. */
  points: number
  /** Etiqueta del tema: «Gas de Fermi», «Cuerpo negro»… */
  themeLabel: string
  title: string
  /** Enunciado general del problema (BookMarkdown). */
  statement: string
  /** Tiempo sugerido en minutos. */
  minutes: number
  literals: SmExamLiteral[]
  commonMistakes: string[]
  links: SmTheoryLink[]
}

export interface SmMockExam {
  /** 'sim-1'...'sim-4'. */
  id: string
  label: string
  subtitle: string
  /** Alcance del simulacro: «U2 completa · Notas 13–15». */
  scope: string
  /** Foco temático del simulacro. */
  focus: string[]
  /** Duración sugerida total. */
  suggestedMinutes: number
  points: number
  instructions: string[]
  problems: SmExamProblem[]
}

export const SM_SOLUTION_BLOCK_META: Record<SmSolutionKind, { label: string; description: string }> = {
  asked: {
    label: 'Qué se pide',
    description: 'El literal desmenuzado: qué objeto hay que producir y en qué forma (fórmula, gráfica, estimación).',
  },
  knowledge: {
    label: 'Qué conocimientos hacen falta',
    description: 'Las clases, resultados y técnicas concretas del curso que este literal ejercita.',
  },
  approach: {
    label: 'Cómo abordarlo',
    description: 'El plan de ataque en dos o tres líneas: por dónde empezar y en qué orden.',
  },
  development: {
    label: 'Desarrollo',
    description: 'La resolución completa paso a paso, sin saltos, tal como se escribe en el examen.',
  },
  justification: {
    label: 'Justificación',
    description: 'Por qué cada paso es válido: hipótesis usadas, teoremas, límites de validez.',
  },
  result: {
    label: 'Resultado',
    description: 'La respuesta final, limpia y recuadrada, con sus unidades y límites.',
  },
  interpretation: {
    label: 'Interpretación física',
    description: 'Qué dice el resultado sobre el sistema: órdenes de magnitud, límites, conexiones.',
  },
}
