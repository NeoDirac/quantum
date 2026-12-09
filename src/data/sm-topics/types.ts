// ════════════════════════════════════════════════════════════════════════════
// TIPOS del sistema «Apuntes de Física Estadística — Prof. Eduardo Ludeña»
// ════════════════════════════════════════════════════════════════════════════
// Una tarjeta por NOTA del profesor (numeración y títulos originales SIEMPRE
// conservados: Nota 13, Nota 13p, Nota 13pp, Nota 18p…), organizadas en lotes
// de recepción. Cada nota trae: viñeta (por qué importa en el curso), el
// montaje, la derivación guiada paso a paso, resultados clave, la escalera de
// pistas graduadas (con aplicación paso a paso), preguntas típicas de examen
// y errores comunes.
//
// REGLA (protocolo del repositorio statistical-knowledge/): no se inventa
// contenido — cada tarjeta se construye SOLO a partir del análisis de su
// nota (notes/NOTA_NN.md) y de la orientación didáctica registrada
// (DIDACTIC_ORIENTATION.md). Las ecuaciones son las estándar de la física
// estadística tal como aparecen en los apuntes del profesor.
//
// Todo el texto pedagógico es ORIGINAL de la plataforma.

import type {
  PotentialHint, PotentialKeyResult, PotentialExamQuestion, PotentialStep,
} from '../potentials/types'

/** Figura SVG representativa de la nota (lista pequeña + detalle grande) */
export type SmFigure =
  | 'phase-space'    // la elipse de energía del oscilador en el plano (q,p)
  | 'sphere'         // la N-esfera de momentos: conteo de estados por volumen
  | 'gamma'          // la función Γ: el factorial continuo
  | 'counting'       // conteo de microestados: celdas y repartos de energía
  | 'gaussian'      // la campana gaussiana y el truco del producto de integrales
  | 'entropy'       // S = k ln Ω: el puente micro→macro
  | 'ensemble'       // el ensemble: copias del sistema en el espacio de fases
  | 'bath'           // sistema + reservorio: canónica y gran canónica
  | 'statistics'     // la tabla de las tres distribuciones MB/BE/FD
  | 'boltzmann'     // el factor de Boltzmann e^{-βE}
  | 'partition'     // la función de partición canónica
  | 'crystal'       // la red cristalina de osciladores (Einstein/Debye)
  | 'photon'        // el espectro del cuerpo negro de Planck
  | 'fermi'         // el mar de Fermi y el gas de electrones

/** Una nota de Física Estadística del profesor, con desarrollo didáctico completo */
export interface SmTopic {
  /** id interno: 'sm-13' | 'sm-13p' | 'sm-18p'… */
  id: string
  /** Número ORIGINAL de la nota del profesor: 'Nota 13' | 'Nota 13p'… (se muestra SIEMPRE) */
  nota: string
  /** Título ORIGINAL en inglés de la nota (se conserva SIEMPRE) */
  originalTitle: string
  /** Lote de recepción en que llegó la nota */
  lote: 1 | 2
  order: number         // posición en la lista (1..N)
  title: string         // título didáctico en español
  tagline: string       // una línea: qué se estudia en esta nota
  difficulty: 1 | 2 | 3 // 1 = conceptual · 3 = técnica exigente
  /** Nº de páginas de la nota original (procedencia) */
  pages: number
  figure: SmFigure
  /** Por qué importa esta nota y qué papel juega en el curso (markdown + LaTeX) */
  vignette: string
  /** El montaje: los objetos, las ecuaciones y las condiciones del tema */
  setup: string[]
  /** La derivación guiada completa: el corazón de la nota */
  derivation: {
    intro: string
    steps: PotentialStep[]
  }
  keyResults: PotentialKeyResult[]
  /** Escalera de pistas graduadas (típicamente 5–9 por nota) */
  hints: PotentialHint[]
  examQuestions: PotentialExamQuestion[]
  commonMistakes: string[]
  /** Notas previas (sm-xx) que conviene dominar antes */
  prerequisites?: string[]
}
