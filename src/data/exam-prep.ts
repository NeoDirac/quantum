// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO DEL EXAMEN ORAL — datos (confirmados en la review de la L47)
// ════════════════════════════════════════════════════════════════════════════
// Examen: lunes 7 de diciembre de 2026, 17:00–19:00 (extendible a 20:00),
// capítulos 4 y 5, tres preguntas. Assignment 6 (5.27, 5.29, 5.30) entregada
// al final del examen. Cada pregunta trae la cadena de derivación que el
// profesor construyó en clase — la firma paso a paso como «ya lo sé decir en
// la pizarra». Contenido pedagógico original; las ecuaciones son las
// estándar de la mecánica cuántica.
// ════════════════════════════════════════════════════════════════════════════

export interface PrepStep {
  title: string
  text: string   // BookMarkdown ligero + LaTeX
}

export interface PrepLink {
  label: string
  view:
    | { name: 'ch4-topics' }
    | { name: 'ch4-topic'; topicId: string }
    | { name: 'ch5-topics' }
    | { name: 'ch5-topic'; topicId: string }
    | { name: 'tarea5' }
    | { name: 'tarea5-problem'; problemId: string }
    | { name: 'tarea6' }
    | { name: 'tarea6-problem'; problemId: string }
    | { name: 'tise' }
}

export interface OralQuestion {
  id: string            // 'p1'
  label: string         // «Pregunta 1»
  title: string
  question: string      // el enunciado tal como lo anuncia el profesor
  minutes: number       // minutos de ensayo sugeridos por pasada
  lectures: string      // clases que construyeron esta cadena
  chain: PrepStep[]
  links: PrepLink[]
}

export const EXAM_META = {
  dateISO: '2026-12-07T17:00:00-05:00',
  endISO: '2026-12-07T19:00:00-05:00',
  dateLabel: 'lunes 7 de diciembre · 17:00–19:00 (ext. 20:00)',
  scope: 'Capítulos 4 y 5 de Griffiths (1.ª ed.)',
  questionsNote: 'Tres preguntas: 3D modelo simple · átomo de hidrógeno · partículas idénticas',
  assignmentNote: 'Assignment 6 = 5.27, 5.29 y 5.30 — entrega al final del examen',
  source: 'Review del profesor en la clase del 3 de diciembre (L47, pág. 7)',
} as const

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 1 · Mecánica cuántica en tres dimensiones («modelo simple»)
// ─────────────────────────────────────────────────────────────────────────────
const P1: OralQuestion = {
  id: 'p1',
  label: 'Pregunta 1',
  title: 'MQ en tres dimensiones: el modelo simple',
  question: '«Mecánica cuántica en 3D sobre un modelo simple de potencial.»',
  minutes: 25,
  lectures: 'L27 · L28 · L34 · L35 · L36',
  chain: [
    {
      title: 'Abre el problema: separar variables esféricas',
      text: 'Para $V(r)$ central, escribe la EDE 3D y separa $\\Psi(r,\\theta,\\phi) = R(r)Y(\\theta,\\phi)$. El laplaciano en esféricas parte en un bloque radial y uno angular — la simetría del potencial es lo que *permite* la separación (ese es el argumento físico, dilo primero).',
    },
    {
      title: 'Cuantización de m por monodromía',
      text: 'La parte azimutal $e^{im\\phi}$ debe ser unívoca al dar una vuelta: $e^{im(\\phi+2\\pi)}=e^{im\\phi}$ ⇒ $m\\in\\mathbb{Z}$. La primera cuantización de la clase llega *antes* de cualquier potencial concreto.',
    },
    {
      title: 'La parte angular: Legendre y Yℓᵐ',
      text: 'El bloque angular es la ecuación de Legendre con $\\lambda = \\ell(\\ell+1)$: las soluciones regulares son los armónicos esféricos $Y_\\ell^m(\\theta,\\phi)$, normalizados, con $|m| \\le \\ell$. (Ojo con la convención de ángulos del profesor: $\\phi$ = polar, $\\theta$ = azimutal — contraria a Griffiths.)',
    },
    {
      title: 'Ecuación radial con barrera centrífuga',
      text: 'Con $\\lambda_r = \\ell(\\ell+1)$ fijo, el bloque radial en $u = rR$ queda como un problema 1D con la **barrera centrífuga** $\\frac{\\hbar^2\\ell(\\ell+1)}{2mr^2}$ sobre $V(r)$. Estructura: el 3D se convierte en una familia de problemas 1D etiquetada por $\\ell$.',
    },
    {
      title: 'Los conmutadores del momento angular',
      text: 'Los componentes no conmutan: $[L_x,L_y] = i\\hbar L_z$ (y cíclicas). Pero $[L^2,L_z] = [L^2,L_x] = [L^2,L_y] = 0$: el cuadrado sí conmuta con cada componente. Por eso $L^2$ y $L_z$ comparten autoestados $|\\ell m\\rangle$ — la puerta del álgebra.',
    },
    {
      title: 'La escalera: L± sube y baja m',
      text: 'Define $L_\\pm = L_x \\pm iL_y$. Del conmutador sale la joya:\n$$[L_z,L_\\pm] = \\pm\\hbar L_\\pm \\;\\Rightarrow\\; L_z\\,(L_\\pm|\\ell m\\rangle) = \\hbar(m\\pm1)(L_\\pm|\\ell m\\rangle).$$\nEs decir: $L_\\pm|\\ell m\\rangle$ es *otro autoestado de $L_z$* con $m\\pm1$ (sin normalizar — los coeficientes $A_\\pm$ llegan con el espín).',
    },
    {
      title: 'Top y bottom rung → ħ²ℓ(ℓ+1)',
      text: 'La escalera no es infinita: hay un tope $|\\ell\\ell\\rangle$ con $L_+|\\ell\\ell\\rangle = 0$ y un fondo $|\\ell,{-\\ell}\\rangle$ con $L_-|\\ell,{-\\ell}\\rangle = 0$. Evaluando $L^2$ en los extremos (con $L^2 = L_-L_+ + L_z^2 + \\hbar L_z$):\n$$L^2|\\ell m\\rangle = \\hbar^2\\ell(\\ell+1)|\\ell m\\rangle, \\qquad L_z|\\ell m\\rangle = \\hbar m|\\ell m\\rangle.$$',
    },
    {
      title: 'Conteo N = 2ℓ: ℓ entero o semi-entero',
      text: 'De $-\\ell$ a $+\\ell$ hay $N = 2\\ell$ pasos de $\\hbar$: $\\ell = N/2$ puede ser entero (bosones) o semi-entero (fermiones). Cada escalera tiene $2\\ell+1$ peldaños — el germen de la degeneración $n^2$ del hidrógeno.',
    },
    {
      title: 'Cierre: autoestados comunes de H',
      text: 'Con $V(r)$: $[L_z, H] = 0$ y $[L^2, H] = 0$ — el Hamiltoniano central conmuta con el momento angular, así que puedes elegir $|\\ell m\\rangle$ como base común: $\\Psi = R_{n\\ell}(r)Y_\\ell^m$. Estructura final del «modelo simple»: $R$ resuelve el 1D con barrera, $Y$ lo da la simetría, y la etiqueta común es $|n\\ell m\\rangle$.',
    },
    {
      title: 'Complemento del profesor: ⟨L⟩ se conserva',
      text: 'En un autoestado de $L^2$ y $L_z$: $\\langle L_z\\rangle = \\hbar m$ constante y $\\langle L_x\\rangle = \\langle L_y\\rangle = 0$ por ortogonalidad de los peldaños — «Conservation of Angular Momentum» cuando el potencial es $V(r)$.',
    },
  ],
  links: [
    { label: 'Capítulo 4 · 3D y espín (7 temas)', view: { name: 'ch4-topics' } },
    { label: 'Tema §4.3 momento angular', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
    { label: 'Tarea 5 · 4.39 y 4.41 (3D)', view: { name: 'tarea5' } },
    { label: 'TISE Lab (numérico 3D)', view: { name: 'tise' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 2 · El átomo de hidrógeno
// ─────────────────────────────────────────────────────────────────────────────
const P2: OralQuestion = {
  id: 'p2',
  label: 'Pregunta 2',
  title: 'El átomo de hidrógeno: espectro y funciones de onda',
  question: '«El modelo sencillo del átomo de hidrógeno.»',
  minutes: 25,
  lectures: 'L27 · L28 · L29 (×3 grabaciones) · L30',
  chain: [
    {
      title: 'El Hamiltoniano («Bohr Hamiltonian» del profesor)',
      text: 'Dos cuerpos: electrón y protón con $V = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$. Primero centro de masa y relativa ($\\mu$ = masa reducida), y el problema queda **unidireccional en $r$**: la energía potencial solo depende de la distancia.',
    },
    {
      title: 'Separar y quedarse con u = rR',
      text: 'Del 3D al 1D: $\\Psi = R(r)Y_\\ell^m$ y $u = rR$ eliminan el término $2/r\\,R\'$ — el price: la condición $u(0) = 0$. El bloque radial es la ecuación con la barrera centrífuga $\\frac{\\hbar^2\\ell(\\ell+1)}{2\\mu r^2}$ más el coulombiano.',
    },
    {
      title: 'Cambiar a ρ = κr y el corte ρ₀',
      text: 'Con $E < 0$, define $\\kappa = \\sqrt{2\\mu|E|}/\\hbar$ y $\\rho = \\kappa r$. El parámetro sin dimensión que queda es $\\rho_0 = \\frac{\\mu e^2}{2\\pi\\varepsilon_0\\hbar^2\\kappa}$ — **la energía está escondida en $\\rho_0$** (cuanto más ligada, más grande $\\rho_0$).',
    },
    {
      title: 'Asintóticos antes de Frobenius',
      text: 'La ecuación de $v(\\rho)$ pide: para $\\rho\\to\\infty$, $e^{-\\rho}$ domina; cerca de $0$, $\\rho^{\\ell+1}$. El ansatz completo:\n$$u(\\rho) = \\rho^{\\ell+1}e^{-\\rho}\\,v(\\rho).$$\nLa frontera $u(0)=0$ ya está satisfecha por el factor $\\rho^{\\ell+1}$.',
    },
    {
      title: 'Frobenius: la serie y su recursión',
      text: 'La ecuación de $v$ queda con polinomios en $\\rho$ y la serie $v = \\sum c_j\\rho^j$ con recursión\n$$(j+1)(2j + 2\\ell + 2 - \\rho_0)c_{j+1} + (\\rho_0 - 2(j+\\ell+1))c_j \\;\\text{…}$$\n— escribe la recursión *de tu pizarra* (profesor la derivó tres clases seguidas: es el corazón del método).',
    },
    {
      title: 'Terminación de la serie',
      text: 'Si la serie no termina, $v$ crece como $e^{2\\rho}$ y mata a $e^{-\\rho}$: la normalización exige que la serie **corte** en algún $j_{\\max}$. La terminación fija $\\rho_0$ en números enteros.',
    },
    {
      title: 'ρ₀ = 2n: el espectro cae solo',
      text: 'Con $j_{\\max}$ arbitrario, define $n = j_{\\max} + \\ell + 1$; la condición de corte leída en $\\rho_0$ da $\\rho_0 = 2n$. Como $\\rho_0$ depende de $\\kappa$ (o sea de $E$), despejar $E$:\n$$E_n = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\frac{1}{n^2} = -\\frac{13{.}6\\ \\text{eV}}{n^2}\\;\\text{(con } \\mu \\approx m_e).$$',
    },
    {
      title: 'Las funciones: Laguerre y Ψₙℓᵐ',
      text: 'La $v$ que corta son los polinomios asociados de Laguerre $L_{n-\\ell-1}^{2\\ell+1}$. La función completa:\n$$\\Psi_{n\\ell m} = R_{n\\ell}(r)\\,Y_\\ell^m(\\theta,\\phi), \\qquad R_{n\\ell} \\propto \\left(\\tfrac{2r}{na}\\right)^{\\ell} e^{-r/na}\\,L_{n-\\ell-1}^{2\\ell+1}\\!\\left(\\tfrac{2r}{na}\\right)$$\ncon $\\ell \\le n-1$.',
    },
    {
      title: 'Degeneración n² y por qué',
      text: 'Para cada $n$: $\\ell = 0\\ldots n-1$ y $m = -\\ell\\ldots\\ell$ — el conteo da $\\sum_\\ell (2\\ell+1) = n^2$ estados con la MISMA energía. Dos regalos de la simetría: el coulombiano (degeneración «accidental» extra, $\\ell$-mezcla) y la rotacional (la $m$).',
    },
    {
      title: 'Cierre operativo',
      text: 'Sabe decir en una frase: «separé, normalicé la frontera con $u = rR$, eliminé los asintóticos, Frobenius me dio una recursión que solo es normalizable si corta — y el corte es el espectro». Esa frase ES la pregunta 2 del examen.',
    },
  ],
  links: [
    { label: 'Capítulo 4 · el átomo de hidrógeno', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
    { label: 'Tarea 5 · 4.43 (Ψ₃₂₁ y ⟨r⟩)', view: { name: 'tarea5' } },
    { label: 'Tema §4.3 momento angular', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 3 · Partículas idénticas
// ─────────────────────────────────────────────────────────────────────────────
const P3: OralQuestion = {
  id: 'p3',
  label: 'Pregunta 3',
  title: 'Partículas idénticas: distinguibles, bosones, fermiones',
  question: '«Partículas idénticas: el caso distinguible, los bosones y los fermiones.»',
  minutes: 25,
  lectures: 'L40 · L41 · L42 · L43 · L44',
  chain: [
    {
      title: 'Hamiltoniano a dos partículas y r/R/µ',
      text: 'Dos partículas: $\\Psi(\\vec r_1,\\vec r_2)$ con $H = -\\frac{\\hbar^2}{2m}(\\nabla_1^2+\\nabla_2^2) + V(\\vec r_1,\\vec r_2)$. Con interacción que depende solo de la distancia, centro de masa y relativa separan el problema (la maquinaria $\\vec R/\\vec r/\\mu$ de la L41).',
    },
    {
      title: 'Distinguibles: el producto directo',
      text: 'Si las partículas son distinguibles (etiqueta 1 y etiqueta 2), el estado general es superposición de productos $\\psi_a(x_1)\\psi_b(x_2)$ — la etiqueta es observable: «partícula 1 en $a$, partícula 2 en $b$».',
    },
    {
      title: 'Idénticas: la etiqueta desaparece',
      text: 'Si son idénticas, NINGÚN experimento puede distinguir «1 en $a$, 2 en $b$» de «1 en $b$, 2 en $a$»: $|\\Psi(x_1,x_2)|^2 = |\\Psi(x_2,x_1)|^2$. La condición de simetría no es un capricho — es la única compatible con la física.',
    },
    {
      title: 'El operador de intercambio P̂',
      text: 'Formaliza el swap: $\\hat P\\Psi(x_1,x_2) = \\Psi(x_2,x_1)$. Como $\\hat P^2 = 1$, sus autovalores son $\\lambda = \\pm1$. Y como $[\\hat P, H] = 0$ para idénticas, los autoestados de $H$ pueden tomarse simétricos ($+$) o antisimétricos ($-$).',
    },
    {
      title: 'Ψ± normalizadas (con δ ab)',
      text: 'Para $\\psi_a \\ne \\psi_b$:\n$$\\Psi_\\pm = \\tfrac{1}{\\sqrt{2}}\\left[\\psi_a(x_1)\\psi_b(x_2) \\pm \\psi_b(x_1)\\psi_a(x_2)\\right].$$\nSi $a = b$: solo sobrevive la $+$ (el producto mismo), y la antisimétrica se anula idénticamente — ahí vive Pauli.',
    },
    {
      title: 'Bosones y fermiones: la tabla de espines',
      text: 'Partículas de espín **entero** ($0, 1, 2,\\ldots$) = bosones → $\\Psi$ simétrica (fotones, piones). Espín **semi-entero** ($\\frac12,\\frac32,\\ldots$) = fermiones → $\\Psi$ antisimétrica (electrones, protones, neutrones). La misma tabla de la L35/L37: el conteo de la escalera decide quién es quién.',
    },
    {
      title: 'Pauli: dos por nivel, ↑ y ↓',
      text: 'Dos fermiones idénticos NO pueden ocupar el mismo estado completo: «solo ↑ y ↓ comparten nivel» (los dos espinores son estados distintos). Esta frase del profesor es la respuesta corta a por qué la materia es rígida.',
    },
    {
      title: 'El pozo infinito a dos partículas (5E₁)',
      text: 'Dos partículas no interactuantes en el mismo pozo: $E_{n_1n_2} = (n_1^2+n_2^2)E_1$; base $2E_1$; el par excitado $(1,2)$ degenerado en $5E_1$ se recombina en $\\Psi_\\pm$. Con interacción: $\\langle V\\rangle_+ \\ne \\langle V\\rangle_-$ — **fuerzas de intercambio**: los bosones se atraen, los fermiones se repelen. El argumento entero cabe en media pizarra.',
    },
    {
      title: 'Espín ⊗ espacio: singlete y triplete',
      text: 'Para dos espines-½ el antisimetrizado es del TOTAL. Dos opciones: **singlete** de espín (antisimétrico, $S=0$) con espacial simétrica, o **triplete** (simétrico, $S=1$) con espacial antisimétrica. La regla espín↔espacio del helio par/anti es esta dicotía.',
    },
    {
      title: 'Helio: el cierre',
      text: 'Ambos electrones en $1s$: $\\psi_{100}(r_1)\\psi_{100}(r_2)$ espacial simétrica ⇒ singlete de espín. Sin repulsión $e$–$e$: $E \\approx -109$ eV; la represión $\\langle e^2/4\\pi\\varepsilon_0 r_{12}\\rangle \\approx +34$ eV acerca a $-75$ eV frente al experimental $\\approx -79$ eV — el residuo es la correlación que el modelo simple no ve.',
    },
    {
      title: 'Cierre operativo',
      text: 'Frase única: «distinguibles = producto etiquetado; idénticas = $\\lambda = \\pm1$ obliga a $\\Psi_\\pm$; bosones comparten nivel, fermiones no (Pauli); el pozo de dos partículas y el helio lo hacen visible». Y el conteo 27/10/1 de la Tarea 6 es la versión numérica de esta frase.',
    },
  ],
  links: [
    { label: 'Capítulo 5 · Partículas idénticas (7 temas)', view: { name: 'ch5-topics' } },
    { label: 'Tema §5.1.1 Pauli', view: { name: 'ch5-topic', topicId: 'ch5-52' } },
    { label: 'Tema §5.2 helio', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
    { label: 'Tarea 6 · 5.29 (conteo 27/10/1)', view: { name: 'tarea6' } },
  ],
}

export const EXAM_QUESTIONS: OralQuestion[] = [P1, P2, P3]

// Protocolo de ensayo: tres pasadas por pregunta, en este orden.
export const EXAM_PROTOCOL = [
  {
    title: 'Pasada 1 · leer la cadena con lápiz',
    text: 'Recorre la cadena entera paso a paso, revelando cada uno y **re-derivándolo** en papel antes de mirar. Los pasos que puedas derivar sin leer el texto, márcalos ya como firmados.',
  },
  {
    title: 'Pasada 2 · pizarra en blanco',
    text: 'Pon la cuenta atrás ({minutes} min por pregunta) y reproduce la cadena completa en una hoja/pizarra **sin la plataforma**. Firma los pasos que salieron solos; los que fallaron, vuelve a leerlos y déjalos sin firmar.',
  },
  {
    title: 'Pasada 3 · voz alta, en temps',
    text: 'El examen es ORAL: di la cadena en voz alta como si explicaras al profesor, con las ecuaciones clave al vuelo. Meta: las tres cadenas firmadas al 100 % antes del lunes 17:00.',
  },
] as const
