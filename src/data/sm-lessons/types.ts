// ════════════════════════════════════════════════════════════════════════════
// TIPOS del sistema «Clases de Física Estadística — Prof. Eduardo Ludeña».
// ════════════════════════════════════════════════════════════════════════════
// Una CLASE por NOTA del profesor (numeración y títulos originales SIEMPRE
// conservados), organizada en lotes de recepción. El contenido del Lote 1
// vive en lote1-*.ts (fichas validadas); las adiciones didácticas de primera
// clase (objetivos, ejemplos, ejercicios, síntesis) viven en enrich/<nota>.ts
// y se fusionan en index.ts. REGLA del protocolo statistical-knowledge/:
// no se inventa contenido — clase se construye SOLO a partir del análisis
// de su nota (notes/NOTA_NN.md) y la orientación didáctica registrada.

export type SmLote = 1 | 2 | 3

export type SmFigure =
  | 'phase-space'    // la elipse de energía del oscilador en el plano (q,p)
  | 'sphere'         // la N-esfera de momentos: conteo de estados por volumen
  | 'gamma'          // la función Γ: el factorial continuo
  | 'counting'       // conteo de microestados: celdas y repartos de energía
  | 'gaussian'      // la campana gaussiana y el truco del producto de integrales
  | 'entropy'       // S = k ln Ω: el puente micro→macro
  | 'ensemble'      // el ensemble: copias del sistema en el espacio de fases
  | 'bath'          // sistema + reservorio: canónica y gran canónica
  | 'statistics'    // la tabla de las tres distribuciones MB/BE/FD
  | 'boltzmann'     // el factor de Boltzmann e^{-βE}
  | 'partition'     // la función de partición canónica
  | 'crystal'       // la red cristalina de osciladores (Einstein/Debye)
  | 'photon'        // el espectro del cuerpo negro de Planck
  | 'fermi'         // el mar de Fermi y el gas de electrones

/** Peldaño de la escalera de pistas. */
export type SmHintKind = 'reconocimiento' | 'planteamiento' | 'tecnica' | 'interpretacion' | 'verificacion'

export interface SmStep { title: string; text: string }
export interface SmKeyResult { label: string; latex: string; note?: string }
export interface SmHintApplicationStep { title: string; text: string }
export interface SmHint {
  id: string
  kind: SmHintKind
  title: string
  text: string
  application?: { intro?: string; steps: SmHintApplicationStep[] }
}
export interface SmExamQuestion { id: string; q: string; hintIndex?: number }

/** Ejemplo resuelto de primera clase. */
export interface SmExample {
  id: string
  title: string
  /** 'professor' = ejemplo propio de la nota del profesor; 'complement' = añadido por la plataforma. */
  source: 'professor' | 'complement'
  statement: string            // BookMarkdown
  solution: string[]            // párrafos BookMarkdown = solución completa paso a paso
  result?: string               // resultado final (LaTeX, se muestra recuadrado)
}

/** Ejercicio propuesto con solución diferida. */
export interface SmExercise {
  id: string
  title: string
  source: 'professor' | 'complement'
  difficulty: 1 | 2 | 3
  type: 'conceptual' | 'derivacion' | 'calculo' | 'integrador'
  statement: string
  hint?: string                 // UNA pista suave
  solution: string[]            // solución completa, oculta hasta revelar
}

/** Adiciones didácticas que convierten la ficha en clase completa. */
export interface SmLessonEnrichment {
  objectives: string[]          // 3–6 objetivos de aprendizaje
  examples: SmExample[]         // ≥1 (típicamente 2–3)
  exercises: SmExercise[]       // ≥2 (típicamente 3–4)
  applications?: string[]      // aplicaciones físicas (BookMarkdown)
  synthesis: string[]           // síntesis de los conceptos fundamentales
  date?: string                 // fecha de clase del profesor (p.ej. '20-3-2025')
  syllabus?: string             // etiqueta de unidad del sílabo (p.ej. 'U2 · Tema 15')
  provenance?: string          // nota de procedencia (qué es del profesor y qué es desarrollo propio)
}

/** Una clase = una nota del profesor. */
export interface SmLesson {
  id: string
  nota: string                  // 'Nota 13' (numeración original, se muestra SIEMPRE)
  originalTitle: string         // título original en inglés (verbatim)
  lote: SmLote
  order: number
  title: string                 // título didáctico en español
  tagline: string
  difficulty: 1 | 2 | 3
  pages: number
  figure: SmFigure
  vignette: string              // motivación: por qué importa esta nota
  setup: string[]               // el montaje: definiciones, hipótesis, condiciones
  derivation: { intro: string; steps: SmStep[] }
  keyResults: SmKeyResult[]
  hints: SmHint[]
  examQuestions: SmExamQuestion[]
  commonMistakes: string[]
  prerequisites?: string[]       // ids de lecciones previas
}
