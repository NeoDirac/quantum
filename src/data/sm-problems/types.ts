// ════════════════════════════════════════════════════════════════════════════
// TIPOS del sistema «Tareas y Study Problems resueltos» — Física Estadística.
// ════════════════════════════════════════════════════════════════════════════
// El banco de problemas RESUELTOS Y EXPLICADOS del curso: los seis documentos
// de evaluación del Lote Final (HW 4, HW 5, Study Problems 5, Study Problems 6,
// BEC Study Problems y el midterm real sem2-2025). Cada problema conserva su
// enunciado original (inglés del documento) y trae la resolución DIDÁCTICA
// completa de cada literal: qué pide, por dónde empezar, desarrollo paso a
// paso sin saltos (notación de Tong: z = e^{βμ}, λ, g_n(z), ζ), resultado
// recuadrado, fórmulas firma, consejos de examen, errores comunes y
// autoprueba «¿Entendiste?».
//
// REGLA de procedencia (protocolo statistical-knowledge/): no se inventan
// enunciados — cada problema es fiel a su documento fuente (transcripción
// TRANS-LF-*), y la resolución desarrolla la solución de referencia del
// documento (cuando existe) rellenando TODOS los pasos que el documento
// salta, con las convenciones de Tong que el curso declara usar.

/** Enlace a la clase del curso que sostiene el problema. */
export interface SmProblemLink {
  /** Etiqueta corta: «Nota 30 · BEC: T_c». */
  label: string
  /** Clase de la asignatura: 'sm-30' → vista sm-lesson. */
  lessonId: string
}

/** Un paso de la resolución didáctica (BookMarkdown: $…$ y $$…$$). */
export interface SmSolutionStep {
  /** 'Paso 1 · El punto de partida: …' — qué se hace y para qué. */
  title: string
  /** La explicación del paso (por qué + cómo + con qué hipótesis). */
  text: string
}

/** Un literal / sub-pregunta del problema, con su resolución completa. */
export interface SmProblemPart {
  id: string        // 'hw5-1-a' — único en todo el banco
  label: string     // '(a)', '(b)'… o '(i)' si es problema de una sola parte
  /** Enunciado del literal, fiel al documento fuente (inglés). */
  prompt: string
  /** Una línea en español: QUÉ objeto hay que producir (fórmula, número, gráfica). */
  asks: string
  /** El plan de ataque en 1–3 líneas: por dónde empezar y en qué orden. */
  approach: string
  /** Desarrollo completo paso a paso, sin saltos (4–9 pasos típicamente). */
  steps: SmSolutionStep[]
  /** Resultado final del literal (LaTeX display, se muestra recuadrado). */
  result?: string
}

/** Fórmula-firma del problema (para la ficha de repaso rápido). */
export interface SmKeyFormula {
  label: string
  latex: string
  note?: string
}

/** Autoprueba «¿Entendiste?» — pregunta y respuesta revelable. */
export interface SmSelfTest {
  q: string
  a: string
}

/** Un problema resuelto y explicado. */
export interface SmSolvedProblem {
  id: string            // 'hw4-1' — único en todo el banco
  /** Número del problema EN SU DOCUMENTO fuente (1, 2, 3…). */
  number: number
  /** Título didáctico en español. */
  title: string
  /** Una línea: qué ejercita este problema. */
  tagline: string
  difficulty: 1 | 2 | 3 // 1 = aplicación directa · 3 = técnica exigente
  /** Chips de contenido (aparecen en la tarjeta y en el buscador). */
  topics: string[]
  /** Enunciado general del problema, fiel al documento fuente (inglés). */
  statement: string
  /** Los literales con su resolución. Un problema sin literales trae 1 parte. */
  parts: SmProblemPart[]
  /** Fórmulas-firma: las que hay que sacar en la hoja del examen. */
  keyFormulas: SmKeyFormula[]
  /** La notación de Tong que este problema usa y de dónde sale (cuando aplica). */
  tongNote?: string
  /** Cómo se puede transformar en pregunta de examen / cómo escribirlo. */
  examTips?: string[]
  /** Errores comunes al resolverlo (lo que el profesor penaliza). */
  commonMistakes: string[]
  /** Autopruebas estilo «¿Entendiste?» — atacan el paso que se suele saltar. */
  selfTest: SmSelfTest[]
  /** Clases del curso que desarrollan lo que este problema usa. */
  links: SmProblemLink[]
}

export type SmProblemSetKind = 'homework' | 'study' | 'exam'

/** Un documento de problemas completo (una tarea, un set de estudio o el examen). */
export interface SmProblemSet {
  id: string            // 'hw4', 'hw5', 'study5', 'study6', 'bec-study', 'midterm'
  kind: SmProblemSetKind
  /** Etiqueta del documento: 'Homework 4', 'Study Problems # 6'… */
  label: string
  /** Título didáctico en español. */
  title: string
  /** Una línea: qué cubre el set. */
  subtitle: string
  /** Fecha / comanda del documento, cuando existe. */
  date?: string
  /** Procedencia del documento (quién lo produjo — registro honesto). */
  source: string
  /** Qué notas del curso cubre: 'Notas 25–31'. */
  coverage: string
  /** Prioridad de estudio para el examen final: 1 = máxima. */
  examWeight: 1 | 2 | 3
  /** Nota especial del set (advertencias, valor para el examen…). */
  note?: string
  problems: SmSolvedProblem[]
}
