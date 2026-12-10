// ════════════════════════════════════════════════════════════════════════════
// SET «Homework 4» — el repaso de ensambles: microcanónico, canónico y gran
// ════════════════════════════════════════════════════════════════════════════
// Documento fuente: «SP HW 4 Q.pdf» (2 págs., Prof. Eduardo V. Ludena, hand-out
// 12-10-2026 · hand-in 28-10-2026), transcripción TRANS-LF-HW4.md. El documento
// trae SOLO enunciados: las resoluciones completas que siguen son desarrollo
// didáctico de la plataforma sobre el material de las notas del curso (13–17,
// 20, 21, 25, 26, 28).
//
// Los 10 problemas son «show/derive/find» puros: el profesor evalúa la MÁQUINA
// (maximización / función de partición), no la fórmula final. La estructura en
// escalera (Q → U → C_V) reaparece en los problemas 2, 3 y 9 con tres
// sistemas distintos; y los tres que sorprenden a quien solo memoriza son el 4
// (microcanónico del oscilador), el 5 (fluctuaciones 1/√N) y el 6 (la Poisson
// del gran canónico).

import type { SmProblemSet, SmSolvedProblem } from './types'

export const HW4_PROBLEMS: SmSolvedProblem[] = [
  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 1 — Microcanónico del gas ideal: Sackur–Tetrode, T y P
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-1',
    number: 1,
    title: 'La entropía microcanónica del gas ideal — Sackur–Tetrode y compañía',
    tagline: 'De la bola de 3N dimensiones al PV = Nk_BT: la derivación madre del curso, con Gibbs y Stirling como únicos ingredientes.',
    difficulty: 2,
    topics: ['Microcanónico', 'Gas ideal', 'Sackur–Tetrode', 'Entropía', 'Volumen de la N-esfera'],
    statement:
      '**Problem 1**. Consider a classical ideal gas of $N$ identical particles of mass $m$ in volume $V$, with total energy $E$. Using the microcanonical ensemble, derive the entropy $S(E,V,N)$ and obtain the equation of state and temperature.',
    parts: [
      {
        id: 'hw4-1-i',
        label: '(i)',
        prompt:
          'Consider a classical ideal gas of $N$ identical particles of mass $m$ in volume $V$, with total energy $E$. Using the microcanonical ensemble, derive the entropy $S(E,V,N)$ and obtain the equation of state and temperature.',
        asks:
          'La entropía completa S(E,V,N) — la Sackur–Tetrode — y de ella, derivando, la temperatura E = (3/2)Nk_BT y la ecuación de estado PV = Nk_BT, todo por la ruta microcanónica.',
        approach:
          'Contar los microestados con H ≤ E: la condición sobre los momentos define una bola de 3N dimensiones (Nota 13p), las posiciones dan V^N, y el 1/N! de Gibbs y el h^{3N} completan el conteo. Luego k_B ln, Stirling sobre Γ(3N/2+1) (Nota 13pp), y derivar S en E y en V.',
        steps: [
          {
            title: 'Paso 1 · Qué cuenta el microcanónico: la bola de energía en el espacio de fases',
            text:
              'En el microcanónico el sistema está aislado con energía fija $E$ y la entropía es $S = k_B\\ln\\Omega$, con $\\Omega$ el número de microestados accesibles. Para el gas ideal $H = \\sum_{i=1}^{3N} p_i^2/2m$ no tiene interacciones: las posiciones están desacopladas (cada partícula puede estar en cualquier punto de $V$) y la condición de energía $\\sum_i p_i^2 \\le 2mE$ solo toca los momentos. Contar microestados es pesar una región geométrica: las posiciones dan $V^N$ y los momentos viven en la bola de $3N$ dimensiones con radio $\\sqrt{2mE}$.\n\n**Decisión de conteo del curso (Nota 13):** se cuentan los estados con energía *menor o igual* que $E$ — el «volumen», no la «superficie». Ambas convenciones dan la misma termodinámica (la diferencia es subextensiva), pero esta es la que produce la Sackur–Tetrode con el $+5/2$.',
          },
          {
            title: 'Paso 2 · El volumen de la 3N-esfera (Nota 13p)',
            text:
              'El volumen de una bola de dimensión $d$ y radio $R$ es $\\pi^{d/2}R^d/\\Gamma(d/2+1)$ — la fórmula de la Nota 13p. Aquí $d = 3N$ y $R = \\sqrt{2mE}$ (por eso el radio lleva raíz: la condición es $\\sum p_i^2 \\le R^2$ con $R^2 = 2mE$). Dividiendo por el tamaño de celda $h^{3N}$ (una celda de Planck por grado de libertad) y por $N!$ (partículas idénticas — el arreglo de Gibbs que evita la paradoja del mismo nombre):\n\n$$\\Omega(E,V,N) = \\frac{V^N}{N!\\,h^{3N}}\\;\\frac{\\pi^{3N/2}(2mE)^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}+1\\right)}.$$\n\nFíjate en el reparto de papeles: $V^N$ viene de las posiciones, la esfera de los momentos, $N!$ de la identidad de las partículas y $h^{3N}$ de la mecánica cuántica, que hace adimensional el conteo.',
          },
          {
            title: 'Paso 3 · Stirling sobre los dos factoriales (Nota 13pp)',
            text:
              'Ahora hay que tomar el logaritmo y simplificar con Stirling. Los dos objetos que lo necesitan son $\\ln N!$ y $\\ln\\Gamma(3N/2+1)$:\n\n$$\\ln N! \\approx N\\ln N - N, \\qquad \\ln\\Gamma\\!\\left(\\tfrac{3N}{2}+1\\right) \\approx \\tfrac{3N}{2}\\ln\\tfrac{3N}{2} - \\tfrac{3N}{2}.$$\n\nSon la MISMA fórmula ($\\ln\\Gamma(x+1) \\approx x\\ln x - x$) aplicada a $x = N$ y $x = 3N/2$. Los dos «+1» de Stirling —el $+N$ y el $+3N/2$— serán exactamente el $+5/2$ de la Sackur–Tetrode: si al final te sale otro número, revisa estos dos términos primero.',
          },
          {
            title: 'Paso 4 · El logaritmo de Ω y la Sackur–Tetrode',
            text:
              'Tomando logaritmo de $\\Omega$ y agrupando — los términos con $N$ por un lado, los de $3N/2$ por otro — el polvo se asienta. El truco de agrupación: $\\pi^{3N/2}(2mE)^{3N/2}/(3N/2)^{3N/2} = (4\\pi mE/3N)^{3N/2}$ (el 4 nace de multiplicar el $\\pi$ por el 2 del $2mE$ y dividir por el 3/2):\n\n$$S(E,V,N) = Nk_B\\left[\\ln\\!\\left(\\frac{V}{N}\\left(\\frac{4\\pi m E}{3Nh^2}\\right)^{3/2}\\right) + \\frac{5}{2}\\right].$$\n\nEs la **entropía de Sackur–Tetrode**: absoluta (sin constantes arbitrarias de integración) y extensiva — si $E, V, N \\to \\lambda E, \\lambda V, \\lambda N$, entonces $S \\to \\lambda S$. Ese cheque de extensividad es gratis y detecta al instante un $1/N!$ mal puesto.',
          },
          {
            title: 'Paso 5 · La temperatura: 1/T = ∂S/∂E',
            text:
              'La definición microcanónica de temperatura sale de $dE = T\\,dS - P\\,dV + \\mu\\,dN$: $1/T = (\\partial S/\\partial E)_{V,N}$. En la Sackur–Tetrode la única dependencia en $E$ está dentro del logaritmo, así que\n\n$$\\frac{1}{T} = \\frac{\\partial S}{\\partial E} = Nk_B\\cdot\\frac{3}{2}\\cdot\\frac{1}{E} = \\frac{3Nk_B}{2E} \\quad\\Longrightarrow\\quad E = \\frac{3}{2}Nk_BT.$$\n\nEl $3/2$ de la teoría cinética NO se puso a mano: es el recuento de cuántos términos cuadráticos hay en $H$ (tres por partícula), que entró a la entropía a través de la dimensionalidad de la esfera. Esa es la magia del microcanónico: la temperatura emerge del conteo.',
          },
          {
            title: 'Paso 6 · La presión: P = T ∂S/∂V',
            text:
              'Del mismo $dE = T\\,dS - P\\,dV + \\mu\\,dN$ sale la manija de presión del microcanónico: $P = T(\\partial S/\\partial V)_{E,N}$. La dependencia en $V$ de $S$ es el $Nk_B\\ln V$ — y nada más:\n\n$$P = T\\cdot\\frac{Nk_B}{V} \\quad\\Longrightarrow\\quad PV = Nk_BT.$$\n\nLa ecuación de estado cayó sin haber hablado jamás de colisiones con la pared. La presión emerge como estadística pura: cuánto crece el número de estados cuando el recipiente se agranda.',
          },
          {
            title: 'Paso 7 · El cierre: la cadena completa y el cheque con la forma de Tong',
            text:
              'Cadena final: esfera $\\to \\Gamma \\to$ Stirling $\\to S \\to$ derivar en $E$ y en $V$. Dos verificaciones de regalo. Primera: sustituyendo $E = \\tfrac{3}{2}Nk_BT$, el grupo $(4\\pi mE/3Nh^2)^{3/2}$ se convierte EXACTAMENTE en $\\lambda^{-3}$ con $\\lambda = \\sqrt{2\\pi\\hbar^2/mk_BT}$, de modo que $S = Nk_B[\\ln(V/N\\lambda^3)+5/2]$ — la forma de Tong. Segunda: el canónico del gas (Problemas 2–3 y 8 de este set) reproduce $E$, $P$ y $S$ idénticas hasta correcciones $1/N$ — la equivalencia de ensambles que el Problema 8 formaliza.\n\nSi el examen pide «the full microcanonical treatment of the ideal gas», esta cadena es la respuesta — y cada eslabón es una de las notas 13–15.',
          },
        ],
        result:
          'S(E,V,N) = Nk_B\\left[\\ln\\!\\left(\\frac{V}{N}\\left(\\frac{4\\pi mE}{3Nh^2}\\right)^{3/2}\\right)+\\frac{5}{2}\\right], \\qquad \\frac{1}{T} = \\frac{\\partial S}{\\partial E} \\Rightarrow E = \\frac{3}{2}Nk_BT, \\qquad P = T\\,\\frac{\\partial S}{\\partial V} \\Rightarrow PV = Nk_BT',
      },
    ],
    keyFormulas: [
      { label: 'El conteo madre', latex: '\\Omega = \\frac{V^N}{N!\\,h^{3N}}\\frac{\\pi^{3N/2}(2mE)^{3N/2}}{\\Gamma\\left(\\frac{3N}{2}+1\\right)}', note: 'Posiciones × bola de momentos × Gibbs × Planck.' },
      { label: 'Sackur–Tetrode', latex: 'S = Nk_B\\left[\\ln\\!\\left(\\frac{V}{N}\\left(\\frac{4\\pi mE}{3Nh^2}\\right)^{3/2}\\right)+\\frac{5}{2}\\right]', note: 'Entropía absoluta; extensiva gracias al 1/N!.' },
      { label: 'Volumen de la d-esfera', latex: 'V_d(R) = \\frac{\\pi^{d/2}R^d}{\\Gamma(d/2+1)}', note: 'Con d = 3N y R = √(2mE) — la Nota 13p.' },
      { label: 'Las dos manijas microcanónicas', latex: '\\frac{1}{T} = \\frac{\\partial S}{\\partial E}, \\qquad P = T\\,\\frac{\\partial S}{\\partial V}', note: 'T y P salen de S derivando.' },
      { label: 'Forma de Tong', latex: 'S = Nk_B\\left[\\ln\\frac{V}{N\\lambda^3}+\\frac{5}{2}\\right]', note: 'Sustituyendo E = (3/2)Nk_BT aparece λ — la misma fórmula.' },
    ],
    tongNote:
      'La Sackur–Tetrode en el idioma del curso: al sustituir $E = \\tfrac{3}{2}Nk_BT$, el grupo $(4\\pi mE/3Nh^2)^{3/2}$ se reorganiza exactamente en $\\lambda^{-3}$ con $\\lambda = \\sqrt{2\\pi\\hbar^2/mk_BT}$ (haz la cuenta: $2\\pi mk_BT/h^2 = mk_BT/2\\pi\\hbar^2$). Toda la dependencia térmica queda concentrada en $\\lambda$ — la razón por la que $n\\lambda^3$ será EL parámetro de los gases cuánticos del HW5.',
    examTips: [
      'Esta derivación ES las Notas 13→15 condensadas en una pregunta larga: bola → Γ → Stirling → S → T y P. Cada eslabón puede preguntarse por separado.',
      'Escribir Ω ANTES de intentar derivar S: media página de conteo bien hecha evita una página de álgebra a ciegas.',
      'El cheque de extensividad (S dobla cuando E, V, N doblan) es gratis y detecta al instante un 1/N! olvidado.',
    ],
    commonMistakes: [
      'Olvidar el $1/N!$: la entropía deja de ser extensiva (paradoja de Gibbs) y el $+5/2$ no cierra.',
      'Usar $\\Gamma(3N/2)$ en lugar de $\\Gamma(3N/2+1)$ — o mezclar el radio $\\sqrt{2mE}$ con $2mE$ dentro de la potencia.',
      'Arrastrar más dependencias en $E$ de las que hay: solo el logaritmo depende de $E$, y su derivada es $3Nk_B/2E$ — nada más.',
      'Confundirse entre convenciones: si se cuenta la superficie (densidad de estados) en vez del volumen, $S$ cambia en $k_B\\ln N$ — subextensivo, misma $T$ y misma $P$. No es error, pero hay que saber cuál se usa.',
    ],
    selfTest: [
      {
        q: '¿Por qué el radio de la bola de momentos es √(2mE) y no 2mE?',
        a: 'Porque la condición es $\\sum_i p_i^2 \\le 2mE$, y eso es una bola de radio $R$ con $R^2 = 2mE$. El radio lleva raíz; si olvidas tomarla, el $(2mE)^{3N/2}$ sale mal de raíz a raíz.',
      },
      {
        q: '¿De dónde sale exactamente el +5/2 de la Sackur–Tetrode?',
        a: 'De los dos «+1» de Stirling: $+N$ del $\\ln N!$ y $+3N/2$ del $\\ln\\Gamma(3N/2+1)$. En total $5N/2$, es decir $+5/2$ por partícula.',
      },
      {
        q: '¿Y si el gas viviera en 2 dimensiones?',
        a: 'La bola sería de $2N$ dimensiones y saldría $S = Nk_B\\left[\\ln\\!\\left(\\frac{V}{N}\\cdot\\frac{2\\pi mE}{Nh^2}\\right)+2\\right]$ con $E = Nk_BT$ — el mecanismo no cambia: la dimensionalidad es lo que cuenta.',
      },
    ],
    links: [
      { label: 'Nota 13 · conteo y entropía microcanónica', lessonId: 'sm-13' },
      { label: 'Nota 13p · la N-esfera', lessonId: 'sm-13p' },
      { label: 'Nota 13pp · la función Γ', lessonId: 'sm-13pp' },
      { label: 'Nota 15 · Sackur–Tetrode', lessonId: 'sm-15' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 2 — N distinguibles de dos niveles: Z_N, ⟨U⟩ y C_V (Schottky)
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-2',
    number: 2,
    title: 'N partículas de dos niveles — la máquina canónica en tres movimientos',
    tagline: 'Q₁ = 1 + e^{−βε}, Q_N = Q₁^N y la anomalía de Schottky de C_V — la estructura que reaparece en el P3 y en el P9.',
    difficulty: 1,
    topics: ['Canónico', 'Sistema de dos niveles', 'Función de partición', 'Anomalía de Schottky', 'Calor específico'],
    statement:
      '**Problem 2**. A system consists of $N$ non-interacting, distinguishable particles, each with two energy levels: $0$ and $\\varepsilon$. Using the canonical ensemble at temperature $T$, find:\n\n1. The partition function $Z_N$.\n2. The average energy $\\langle U \\rangle$.\n3. The heat capacity $C_V$.',
    parts: [
      {
        id: 'hw4-2-a',
        label: '(a)',
        prompt:
          'A system consists of $N$ non-interacting, distinguishable particles, each with two energy levels: $0$ and $\\varepsilon$. Using the canonical ensemble at temperature $T$, find the partition function $Z_N$.',
        asks: 'La función de partición del sistema completo: Z_N = (1 + e^{−βε})^N, construida desde la de una sola partícula.',
        approach:
          'Una partícula: dos niveles, dos pesos de Boltzmann → Q₁ = 1 + e^{−βε}. N partículas distinguibles no interactuantes: los pesos se multiplican y la suma total se factoriza como Q₁^N. Cero factoriales: el 1/N! es solo para idénticas.',
        steps: [
          {
            title: 'Paso 1 · La función de partición de UNA partícula: dos pesos de Boltzmann',
            text:
              'La máquina canónica pesa cada nivel con $e^{-\\beta\\varepsilon_s}$ y suma. Con niveles $0$ y $\\varepsilon$:\n\n$$Q_1 = e^{-\\beta\\cdot 0} + e^{-\\beta\\varepsilon} = 1 + e^{-\\beta\\varepsilon}.$$\n\nEl nivel en $0$ contribuye $e^0 = 1$: poner el cero de energías en el nivel bajo es una elección libre — las funciones de partición solo ven diferencias de energía. Guarda esa libertad: en el Problema 9 los niveles están en $\\pm\\mu B$ (simétricos) y aparecerá un cosh en lugar de este $1 + e^{-\\beta\\varepsilon}$ — el mismo sistema con otro cero.',
          },
          {
            title: 'Paso 2 · Por qué se factoriza: distinguibles + no interactuantes',
            text:
              'Un microestado del sistema es una especificación $(s_1, s_2, \\dots, s_N)$ — una elección de nivel por partícula, que tiene sentido porque son DISTINGUIBLES. Como no interactúan, el peso de Boltzmann se factoriza, $e^{-\\beta(\\varepsilon_{s_1}+\\cdots+\\varepsilon_{s_N})} = e^{-\\beta\\varepsilon_{s_1}}\\cdots e^{-\\beta\\varepsilon_{s_N}}$, y la suma sobre todas las especificaciones es el producto de las sumas:\n\n$$Z_N = \\sum_{s_1,\\dots,s_N}\\prod_{i=1}^{N}e^{-\\beta\\varepsilon_{s_i}} = \\prod_{i=1}^{N}\\left(\\sum_{s_i}e^{-\\beta\\varepsilon_{s_i}}\\right) = Q_1^N = \\left(1+e^{-\\beta\\varepsilon}\\right)^N.$$\n\n**Sin 1/N!**: ese factor corrige el sobreconteo de partículas idénticas (Problemas 1 y 6); aquí el enunciado dice distinguibles — el contraste entre ambos conteos es justo lo que este set quiere que quede claro.',
          },
          {
            title: 'Paso 3 · La forma simétrica: factorizar el punto medio',
            text:
              'Un truco de álgebra que pagará en los literales siguientes: escribir la suma respecto del punto medio $\\varepsilon/2$,\n\n$$1 + e^{-\\beta\\varepsilon} = e^{-\\beta\\varepsilon/2}\\left(e^{\\beta\\varepsilon/2}+e^{-\\beta\\varepsilon/2}\\right) = 2\\,e^{-\\beta\\varepsilon/2}\\cosh\\frac{\\beta\\varepsilon}{2},$$\n\nde modo que $Z_N = 2^N e^{-N\\beta\\varepsilon/2}\\cosh^N(\\beta\\varepsilon/2)$. No es decoración: el logaritmo de esta forma deriva muchísimo más fácil (literal b), y el cosh es exactamente lo que aparecerá en el Problema 9 con $\\varepsilon \\to 2\\mu B$.',
          },
          {
            title: 'Paso 4 · Cheque de sanidad en los dos extremos de temperatura',
            text:
              'Control de daños gratis antes de seguir. Si $T\\to\\infty$ ($\\beta\\varepsilon\\to 0$): $Z_N \\to (1+1)^N = 2^N$ — los $2^N$ microestados pesan igual, exactamente lo que debe pasar cuando la energía térmica aplasta al gap. Si $T\\to 0$ ($\\beta\\varepsilon\\to\\infty$): $Z_N\\to 1$ — solo sobrevive el estado fundamental, todas las partículas abajo. Ambos límites cuadran: la máquina está montada y los literales (b) y (c) son pura derivada.',
          },
        ],
        result: 'Z_N = \\left(1+e^{-\\beta\\varepsilon}\\right)^N = 2^N e^{-N\\beta\\varepsilon/2}\\cosh^N\\!\\left(\\frac{\\beta\\varepsilon}{2}\\right)',
      },
      {
        id: 'hw4-2-b',
        label: '(b)',
        prompt: 'For the same system in the canonical ensemble at temperature $T$, find the average energy $\\langle U \\rangle$.',
        asks: 'La energía media ⟨U⟩ = Nε/(e^{βε}+1) — por la derivada de ln Z_N respecto a β, con lectura física como fracción de partículas excitadas.',
        approach:
          'La fórmula operativa ⟨U⟩ = −∂ln Z_N/∂β convierte el problema en una derivada de logaritmo. Con ln Z_N = N ln(1+e^{−βε}) sale en dos líneas; después, leer el resultado como población y chequear los dos límites.',
        steps: [
          {
            title: 'Paso 1 · La fórmula operativa del canónico y POR QUÉ funciona',
            text:
              'En el canónico $\\langle U\\rangle = -\\partial\\ln Z_N/\\partial\\beta$. La razón es mecánica pura: al derivar $Z_N = \\sum_E g(E)e^{-\\beta E}$, cada término trae su propia $-E$, y derivar el logaritmo divide por $Z_N$ — la normalización correcta de la media:\n\n$$-\\frac{\\partial\\ln Z_N}{\\partial\\beta} = \\frac{1}{Z_N}\\sum_E E\\,g(E)\\,e^{-\\beta E} = \\langle E\\rangle.$$\n\nEsta fórmula y su hermana mayor — la segunda derivada, que da la varianza del Problema 5 — son TODO el aparato de cálculo del canónico.',
          },
          {
            title: 'Paso 2 · Derivar el logaritmo',
            text:
              'Con $\\ln Z_N = N\\ln(1+e^{-\\beta\\varepsilon})$, la derivada en $\\beta$ solo toca la exponencial:\n\n$$\\langle U\\rangle = -N\\,\\frac{-\\varepsilon e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}} = \\frac{N\\varepsilon\\, e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}} = \\frac{N\\varepsilon}{e^{\\beta\\varepsilon}+1},$$\n\n donde el último paso es multiplicar arriba y abajo por $e^{\\beta\\varepsilon}$ — la forma más limpia de dejarlo escrito.',
          },
          {
            title: 'Paso 3 · Leerlo como fracción excitada',
            text:
              'Divide entre $N\\varepsilon$: queda $e^{-\\beta\\varepsilon}/(1+e^{-\\beta\\varepsilon})$ — exactamente la PROBABILIDAD $p$ de que una partícula dada esté en el nivel excitado (el peso del nivel alto normalizado por la suma de pesos):\n\n$$\\langle U\\rangle = N\\varepsilon\\cdot p, \\qquad p = \\frac{e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}.$$\n\nLa energía media es «cuántas partículas hay arriba × cuánto cuesta cada una». Esta lectura de poblaciones es la que el Problema 9 usará para la magnetización (arriba/abajo = anti-alineado/alineado).',
          },
          {
            title: 'Paso 4 · Los dos límites y la forma con tanh',
            text:
              'Si $T\\to 0$: $\\langle U\\rangle\\to 0$ — todo abajo, el estado fundamental. Si $T\\to\\infty$: $\\langle U\\rangle\\to N\\varepsilon/2$ — mitad abajo y mitad arriba: con solo DOS niveles, el sistema no puede absorber más allá de $N\\varepsilon/2$. Entre medio, una sigmoide suave. La forma simétrica del literal (a) la escribe con tanh:\n\n$$\\langle U\\rangle = \\frac{N\\varepsilon}{2}\\left[1-\\tanh\\!\\left(\\frac{\\beta\\varepsilon}{2}\\right)\\right],$$\n\nque hará la derivada del literal (c) prácticamente de memoria, porque la derivada de tanh es $1-\\tanh^2$.',
          },
        ],
        result: '\\langle U\\rangle = \\frac{N\\varepsilon}{e^{\\beta\\varepsilon}+1} = N\\varepsilon\\,p \\;\\;\\xrightarrow[T\\to 0]{}\\; 0, \\qquad \\xrightarrow[T\\to\\infty]{}\\; \\frac{N\\varepsilon}{2}',
      },
      {
        id: 'hw4-2-c',
        label: '(c)',
        prompt: 'For the same system, find the heat capacity $C_V$.',
        asks: 'La capacidad calorífica C_V = Nk_B(βε)² e^{βε}/(e^{βε}+1)² — la anomalía de Schottky: cero en AMBOS extremos, pico en k_BT ≈ 0.42ε.',
        approach:
          'C_V = ∂⟨U⟩/∂T. Con la variable única x = βε, la regla de la cadena ∂x/∂T = −x/T convierte todo en derivadas de x. El resultado hay que saber discutirlo: los dos límites y el pico son la parte que el examen lee.',
        steps: [
          {
            title: 'Paso 1 · Montar la derivada con la variable adimensional',
            text:
              'Todo el problema vive en una sola variable, $x \\equiv \\beta\\varepsilon = \\varepsilon/k_BT$: $\\langle U\\rangle = N\\varepsilon\\, f(x)$ con $f(x) = 1/(e^x+1)$. Como $x \\propto 1/T$,\n\n$$\\frac{\\partial x}{\\partial T} = -\\frac{x}{T} \\quad\\Longrightarrow\\quad C_V = \\frac{\\partial\\langle U\\rangle}{\\partial T} = N\\varepsilon\\, \\frac{df}{dx}\\left(-\\frac{x}{T}\\right).$$\n\nEscribir esto explícito evita el error clásico de signo: $f$ DECRECE con $x$, así que $df/dx < 0$ y el menos de $-x/T$ lo compensa — $C_V > 0$ siempre, como debe ser.',
          },
          {
            title: 'Paso 2 · La derivada de la logística y el resultado',
            text:
              'Con $\\frac{df}{dx} = -e^x/(e^x+1)^2$ (derívala como la compuesta $-(e^x+1)^{-1}$):\n\n$$C_V = N\\varepsilon\\,\\frac{x}{T}\\,\\frac{e^x}{(e^x+1)^2} = N k_B\\, x^2\\,\\frac{e^{\\beta\\varepsilon}}{\\left(e^{\\beta\\varepsilon}+1\\right)^2},$$\n\ndonde el último paso usa $\\varepsilon x/T = \\varepsilon^2/k_BT^2 = k_B x^2$. El número solo no vale nada en este problema: lo que sigue (los dos ceros y el pico) es la respuesta de verdad.',
          },
          {
            title: 'Paso 3 · T → 0: congelamiento exponencial',
            text:
              'Cuando $\\beta\\varepsilon\\to\\infty$, el denominador $(e^x+1)^2 \\approx e^{2x}$ se come al numerador $e^x$:\n\n$$C_V \\approx Nk_B\\, x^2\\, e^{-\\beta\\varepsilon} \\to 0.$$\n\nFísica: hay un GAP $\\varepsilon$, y a temperatura menor que el gap casi no hay población excitada que reorganizar — la respuesta térmica muere exponencialmente. Es la tercera ley ($C_V\\to 0$ cuando $T\\to 0$) por la vía cuántica más simple posible: niveles discretos con hueco.',
          },
          {
            title: 'Paso 4 · T → ∞: la saturación también mata la respuesta',
            text:
              'Cuando $\\beta\\varepsilon\\to 0$: $e^x \\approx 1 + x$ con $x$ chico, así que $e^x/(e^x+1)^2 \\approx 1/(1+e^x)\\cdot 1/(1+e^{-x}) \\to 1/4$. Entonces\n\n$$C_V \\approx \\frac{Nk_B}{4}(\\beta\\varepsilon)^2 \\to 0.$$\n\n¡También cero! No es error: a temperatura enorme el sistema está medio lleno y, como solo tiene DOS niveles, ya no puede almacenar más energía reorganizándose — está saturado. El factor $(\\beta\\varepsilon)^2$ mide cuánto cambia esa saturación con $T$: casi nada. Este es el punto donde quien solo memoriza falla: el sentido común dice «más temperatura, más capacidad» y aquí es al revés.',
          },
          {
            title: 'Paso 5 · El pico de Schottky: la firma del sistema de dos niveles',
            text:
              'Entre los dos ceros tiene que haber un pico — la anomalía de Schottky. Maximizar $x^2e^x/(e^x+1)^2$ con $\\frac{d}{dx}\\ln(\\cdots) = 0$ da la condición exacta\n\n$$\\tanh\\frac{x}{2} = \\frac{2}{x} \\quad\\Longrightarrow\\quad x^* \\approx 2.4, \\qquad k_BT_{\\text{pico}} \\approx 0.42\\,\\varepsilon, \\qquad C_V^{\\max} \\approx 0.44\\,Nk_B.$$\n\nLectura preciosa: el pico está cuando $k_BT$ es comparable al gap — justo ahí un pequeño cambio de $T$ reorganiza una fracción grande de partículas. Y compáralo con el Problema 3: MISMA estructura de fórmula pero con $(e^x-1)^2$ en el denominador — esa diferencia de signo cambia el destino del límite caliente ($0$ aquí, $k_B$ allá).',
          },
        ],
        result:
          'C_V = Nk_B\\left(\\frac{\\varepsilon}{k_BT}\\right)^2\\frac{e^{\\beta\\varepsilon}}{\\left(e^{\\beta\\varepsilon}+1\\right)^2}: \\quad C_V \\to 0 \\;(T\\to 0), \\quad C_V^{\\max} \\approx 0.44\\,Nk_B \\text{ en } k_BT \\approx 0.42\\,\\varepsilon, \\quad C_V \\to 0 \\;(T\\to\\infty)',
      },
    ],
    keyFormulas: [
      { label: 'Factorización canónica', latex: 'Z_N = Q_1^N = \\left(1+e^{-\\beta\\varepsilon}\\right)^N', note: 'Distinguibles y no interactuantes: sin 1/N! (eso es de idénticas).' },
      { label: 'La media como derivada', latex: '\\langle U\\rangle = -\\frac{\\partial\\ln Z_N}{\\partial\\beta} = \\frac{N\\varepsilon}{e^{\\beta\\varepsilon}+1}', note: 'La derivada del logaritmo normaliza sola.' },
      { label: 'La Schottky', latex: 'C_V = Nk_B(\\beta\\varepsilon)^2\\frac{e^{\\beta\\varepsilon}}{\\left(e^{\\beta\\varepsilon}+1\\right)^2}', note: 'Cero en ambos extremos: gap abajo, saturación arriba.' },
      { label: 'Condición del pico', latex: '\\tanh\\frac{\\beta\\varepsilon}{2} = \\frac{2}{\\beta\\varepsilon} \\;\\Rightarrow\\; k_BT \\approx 0.42\\,\\varepsilon', note: 'El pico vive donde k_BT ~ gap.' },
    ],
    commonMistakes: [
      'Meter un $1/N!$: es el reflejo del Problema 1, pero aquí las partículas son DISTINGUIBLES — el enunciado lo dice explícitamente.',
      'Perder el signo en $C_V$ (derivada respecto a $T$ de una función de $\\beta$): si sale $C_V < 0$, se comió un $-x/T$ de la regla de la cadena.',
      'Afirmar que $C_V \\to Nk_B$ a alta temperatura «por equipartición»: FALSO aquí — el sistema de dos niveles se satura y muere como $(\\beta\\varepsilon)^2/4$. El $k_B$ por grado de libertad exige escalera infinita (Problema 3).',
      'Discutir solo el límite $T\\to 0$ y saltarse el $T\\to\\infty$: la sorpresa del problema (y la del examen) está en el segundo.',
    ],
    selfTest: [
      {
        q: '¿Por qué C_V → 0 cuando T → ∞ si hay «más energía térmica disponible»?',
        a: 'Porque el sistema tiene solo DOS niveles: a $T$ enorme, la mitad de las partículas están arriba y no queda nada que reorganizar. $C_V$ mide $\\partial\\langle U\\rangle/\\partial T$, y $\\langle U\\rangle$ está clavada en $N\\varepsilon/2$ — plana, derivada cero.',
      },
      {
        q: '¿Qué cambia estructuralmente en el Problema 3 para que C_V → k_B a alta T?',
        a: 'La escalera infinita de niveles: siempre hay un peldaño más que ocupar, así que nunca hay saturación. En la fórmula, el denominador $(e^x+1)^2$ se vuelve $(e^x-1)^2$ — y el límite caliente da $k_B$.',
      },
      {
        q: '¿Dónde exactamente entra el «mitad y mitad» de ⟨U⟩ → Nε/2?',
        a: 'En $e^{-\\beta\\varepsilon}\\to 1$: cuando los dos pesos de Boltzmann pesan igual, la probabilidad del nivel alto es $1/(1+1) = 1/2$, y $\\langle U\\rangle = N\\varepsilon\\times(1/2)$.',
      },
    ],
    examTips: [
      'La escalera «find Q → find ⟨U⟩ → find C_V» es LA estructura canónica del examen: aparece en este problema, en el 3 y en el 9 con tres sistemas distintos. Practicarla como una sola coreografía.',
      'Discutir SIEMPRE los dos límites de C_V con su física (gap ↔ congelamiento; saturación ↔ muerte): es lo que distingue una solución completa de un cálculo.',
      'Llevar la forma con tanh de ⟨U⟩: en el literal (c) ahorra media derivada, y en el Problema 9 es exactamente la que aparece.',
    ],
    links: [
      { label: 'Nota 14 · la tabla de dos niveles', lessonId: 'sm-14' },
      { label: 'Nota 16 · el ensamble canónico', lessonId: 'sm-16' },
      { label: 'Nota 20 · el sólido de Einstein', lessonId: 'sm-20' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 3 — Oscilador cuántico 1D: Q, ⟨U⟩ y C_V (curva de Einstein)
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-3',
    number: 3,
    title: 'El oscilador armónico cuántico 1D — la serie geométrica y la curva de Einstein',
    tagline: 'Q = e^{−βħω/2}/(1−e^{−βħω}), ⟨U⟩ con punto cero y la C_V de Einstein: el sólido de la Nota 20 comprimido en un grado de libertad.',
    difficulty: 1,
    topics: ['Canónico', 'Oscilador cuántico', 'Serie geométrica', 'Modelo de Einstein', 'Calor específico'],
    statement:
      '**Problem 3.** Consider a single quantum harmonic oscillator with frequency $\\omega$. Using the canonical ensemble, compute:\n\n1. The partition function $Q$.\n2. The average energy $\\langle U \\rangle$.\n3. The heat capacity $C_V$.',
    parts: [
      {
        id: 'hw4-3-a',
        label: '(a)',
        prompt:
          'Consider a single quantum harmonic oscillator with frequency $\\omega$. Using the canonical ensemble, compute the partition function $Q$.',
        asks:
          'La función de partición Q = e^{−βħω/2}/(1−e^{−βħω}): la suma de Boltzmann sobre la escalera infinita de niveles E_n = ħω(n+½), resuelta por serie geométrica.',
        approach:
          'Escribir la escalera de niveles (con el punto cero), factorizar el e^{−βħω/2} común a todos, y reconocer la serie geométrica Σxⁿ = 1/(1−x) con x = e^{−βħω} < 1. Cerrar con el cheque del límite clásico.',
        steps: [
          {
            title: 'Paso 1 · La escalera de niveles (y el punto cero)',
            text:
              'El oscilador cuántico tiene niveles equiespaciados\n\n$$E_n = \\hbar\\omega\\left(n+\\tfrac{1}{2}\\right), \\qquad n = 0, 1, 2, \\dots$$\n\ny la función de partición es la suma de Boltzmann sobre TODA la escalera: $Q = \\sum_{n=0}^{\\infty}e^{-\\beta E_n}$. El $\\tfrac12$ del punto cero NO es decorativo: no afectará a $C_V$ (literal c), pero sí desplaza $\\langle U\\rangle$ en $\\hbar\\omega/2$ y aparece en la entropía. En el examen: escribirlo desde la primera línea.',
          },
          {
            title: 'Paso 2 · Factorizar lo común: el punto cero sale de la suma',
            text:
              'Todos los niveles comparten el mismo $\\hbar\\omega/2$, así que se factoriza limpio:\n\n$$Q = \\sum_{n=0}^{\\infty}e^{-\\beta\\hbar\\omega(n+1/2)} = e^{-\\beta\\hbar\\omega/2}\\sum_{n=0}^{\\infty}e^{-\\beta\\hbar\\omega n}.$$\n\nLo que queda es la serie geométrica pura con razón $x = e^{-\\beta\\hbar\\omega}$ — la herramienta estrella del curso. La condición $x < 1$ está garantizada ($\\beta > 0$, $\\omega > 0$): la serie converge a cualquier temperatura finita. La misma geométrica reaparecerá para bosones en un nivel (HW5) — aquí es la razón del oscilador.',
          },
          {
            title: 'Paso 3 · Sumar la geométrica',
            text:
              'Con $\\sum_{n=0}^{\\infty}x^n = 1/(1-x)$:\n\n$$Q = \\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}.$$\n\nLa forma simétrica es equivalente y a veces más cómoda: multiplicando arriba y abajo por $e^{\\beta\\hbar\\omega/2}$ queda $Q = 1/(e^{\\beta\\hbar\\omega/2}-e^{-\\beta\\hbar\\omega/2}) = 1/2\\sinh(\\beta\\hbar\\omega/2)$. Son la misma función — elige la forma que haga más fácil la derivada que venga.',
          },
          {
            title: 'Paso 4 · Cheque del límite clásico',
            text:
              'Cuando $T\\to\\infty$ ($\\beta\\hbar\\omega\\to 0$): $Q \\approx 1/(\\beta\\hbar\\omega) = k_BT/\\hbar\\omega$ — diverge linealmente con $T$, como debe: la escalera tiene infinitos peldaños y a alta temperatura se ocupan proporcionalmente $k_BT/\\hbar\\omega$ de ellos. Y ese valor coincide EXACTAMENTE con el canónico clásico del oscilador, $\\oint e^{-\\beta H}dx\\,dp/h = k_BT/\\hbar\\omega$ (el área de la elipse del Problema 4): la mejor señal de que el conteo cuántico es el correcto.',
          },
        ],
        result: 'Q = \\sum_{n=0}^{\\infty}e^{-\\beta\\hbar\\omega(n+1/2)} = \\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}} = \\frac{1}{2\\sinh\\!\\left(\\frac{\\beta\\hbar\\omega}{2}\\right)}',
      },
      {
        id: 'hw4-3-b',
        label: '(b)',
        prompt: 'For the same oscillator, compute the average energy $\\langle U \\rangle$.',
        asks: 'La energía media ⟨U⟩ = ħω/2 + ħω/(e^{βħω}−1): punto cero + ocupación térmica tipo Bose (el término de Planck).',
        approach:
          'Tomar ln Q, derivar en β y cambiar de signo. El punto cero deriva a constante; la geométrica da el término de Planck. Cerrar con los dos límites y la lectura como «número medio de quanta».',
        steps: [
          {
            title: 'Paso 1 · El logaritmo, listo para derivar',
            text:
              'De la forma exponencial: $\\ln Q = -\\frac{\\beta\\hbar\\omega}{2} - \\ln(1-e^{-\\beta\\hbar\\omega})$. Aplicamos la fórmula operativa $\\langle U\\rangle = -\\partial\\ln Q/\\partial\\beta$ — la misma del Problema 2: la maquinaria canónica no cambia de sistema, solo cambia la función que se deriva.',
          },
          {
            title: 'Paso 2 · Derivar término a término (con cuidado de los signos)',
            text:
              'El primer término, $-\\beta\\hbar\\omega/2$, deriva a $-\\hbar\\omega/2$ y con el menos de la fórmula devuelve $+\\hbar\\omega/2$: el punto cero, intacto. El segundo, $-\\ln(1-e^{-\\beta\\hbar\\omega})$, requiere regla de la cadena: su derivada es $-\\hbar\\omega e^{-\\beta\\hbar\\omega}/(1-e^{-\\beta\\hbar\\omega}) = -\\hbar\\omega/(e^{\\beta\\hbar\\omega}-1)$, y con el menos de la fórmula queda $+\\hbar\\omega/(e^{\\beta\\hbar\\omega}-1)$. Junto:\n\n$$\\langle U\\rangle = \\frac{\\hbar\\omega}{2} + \\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}.$$\n\nTres signos en juego y todos se cancelan bien: si tu resultado sale con el punto cero negativo, revisa esta coreografía.',
          },
          {
            title: 'Paso 3 · Leerlo: punto cero + número medio de quanta',
            text:
              'El segundo término se lee como $\\hbar\\omega\\times\\langle n\\rangle$ con\n\n$$\\langle n\\rangle = \\frac{1}{e^{\\beta\\hbar\\omega}-1},$$\n\nque es la distribución de Bose–Einstein con $\\mu = 0$: el número medio de «quanta» $\\hbar\\omega$ apilados sobre el oscilador. No es coincidencia — un modo vibracional ES un nivel bosónico que admite cualquier ocupación (la misma geométrica del literal (a)). Por esta puerta entran los fonones y los fotones de las Notas 20–22.',
          },
          {
            title: 'Paso 4 · Los dos límites (anuncio de equipartición)',
            text:
              'Si $T\\to 0$: $\\langle U\\rangle \\to \\hbar\\omega/2$ — el oscilador nunca baja del punto cero: fluctuación cuántica irreducible. Si $T\\to\\infty$: desarrollando $e^x - 1 \\approx x(1+x/2)$ con $x = \\beta\\hbar\\omega$,\n\n$$\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1} \\approx \\frac{\\hbar\\omega}{\\beta\\hbar\\omega(1+\\beta\\hbar\\omega/2)} \\approx k_BT - \\frac{\\hbar\\omega}{2}+\\cdots$$\n\nde modo que $\\langle U\\rangle \\to k_BT$: DOS términos cuadráticos del hamiltoniano clásico ($p^2/2m$ y $m\\omega^2x^2/2$) × $k_BT/2$ cada uno. El límite caliente recupera la equipartición — y el Problema 4 la derivará por la otra ruta, la microcanónica.',
          },
          {
            title: 'Paso 5 · La forma alternativa con coth',
            text:
              'Para el literal (c) conviene tener a mano la forma simétrica: de $Q = 1/2\\sinh(\\beta\\hbar\\omega/2)$ sale\n\n$$\\langle U\\rangle = \\frac{\\hbar\\omega}{2}\\,\\coth\\!\\left(\\frac{\\beta\\hbar\\omega}{2}\\right),$$\n\nidéntica a la anterior (divídelas entre sí y verifica). La pareja $\\sinh/\\coth$ hace la derivada de $C_V$ más corta que la pareja exponencial/logaritmo: misma matemática, menos tinta.',
          },
        ],
        result: '\\langle U\\rangle = \\frac{\\hbar\\omega}{2}+\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1} = \\frac{\\hbar\\omega}{2}\\,\\coth\\!\\left(\\frac{\\beta\\hbar\\omega}{2}\\right)',
      },
      {
        id: 'hw4-3-c',
        label: '(c)',
        prompt: 'For the same oscillator, compute the heat capacity $C_V$.',
        asks: 'La capacidad calorífica C_V = k_B(βħω)² e^{βħω}/(e^{βħω}−1)² — la curva de Einstein: cero exponencial a baja T, k_B (Dulong–Petit) a alta T.',
        approach:
          'Igual que el P2(c) pero con escalera infinita: x = βħω, regla de la cadena ∂x/∂T = −x/T, y derivar solo el término de Planck (el punto cero no contribuye). Después, los dos límites y el salto al sólido de Einstein.',
        steps: [
          {
            title: 'Paso 1 · Solo el término térmico depende de T',
            text:
              'El punto cero $\\hbar\\omega/2$ es una constante: su derivada respecto a $T$ es CERO. Toda la capacidad calorífica viene del término de Planck $\\hbar\\omega/(e^{\\beta\\hbar\\omega}-1)$. Es una conclusión física, no un truco: el calor específico mide la respuesta de la ocupación térmica, y el fondo cuántico no se reorganiza. Con $x \\equiv \\beta\\hbar\\omega$ y $\\partial x/\\partial T = -x/T$:\n\n$$C_V = \\frac{\\partial\\langle U\\rangle}{\\partial T} = \\hbar\\omega\\,\\frac{x}{T}\\,\\frac{e^x}{(e^x-1)^2}.$$\n\n(El menos de $-x/T$ se compensa con el menos de la derivada de $(e^x-1)^{-1}$ — misma estructura de signos que el Problema 2.)',
          },
          {
            title: 'Paso 2 · El resultado en su forma canónica',
            text:
              'Reescribiendo $\\hbar\\omega x/T = \\hbar^2\\omega^2/k_BT^2 = k_B x^2$:\n\n$$C_V = k_B\\,(\\beta\\hbar\\omega)^2\\,\\frac{e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}.$$\n\nEsta es la **curva de Einstein**. Compara con la Schottky del Problema 2: MISMA estructura $k_B x^2e^x/(\\cdots)^2$, pero el denominador tiene $e^x-1$ en vez de $e^x+1$ — el signo de «escalera infinita» (bosónica, sin techo) contra «dos niveles» (suma saturada). Ese único signo decide todo lo que sigue.',
          },
          {
            title: 'Paso 3 · T → 0: la corrección de Einstein a Dulong–Petit',
            text:
              'Con $\\beta\\hbar\\omega\\to\\infty$, el denominador $\\approx e^{2x}$ se come al numerador $e^x$:\n\n$$C_V \\approx k_B(\\beta\\hbar\\omega)^2 e^{-\\beta\\hbar\\omega} \\to 0 \\quad\\text{(exponencialmente).}$$\n\nEsta es LA razón de ser del modelo de Einstein (Nota 20): el Dulong–Petit clásico ($3Nk_B$ constante) fallaba estrepitosamente a baja $T$ para los sólidos, y el gap $\\hbar\\omega$ del oscilador cuántico lo arregla de raíz. Los sólidos reales mueren como $T^3$ (Debye) y no exponencialmente, pero el mecanismo — gap cuántico — es exactamente este.',
          },
          {
            title: 'Paso 4 · T → ∞: Dulong–Petit recuperado',
            text:
              'Con $x = \\beta\\hbar\\omega \\to 0$: $e^x - 1 \\approx x$, así que $e^x/(e^x-1)^2 \\approx 1/x^2$ y\n\n$$C_V \\approx k_B\\, x^2\\cdot\\frac{1}{x^2} = k_B.$$\n\nUn oscilador clásico 1D tiene DOS términos cuadráticos → equipartición → $C_V = k_B$. La escalera infinita nunca se satura: siempre hay un peldaño más, y por eso aquí el límite caliente es $k_B$ mientras que el de dos niveles (Problema 2) era $0$. Contrastar explícitamente ambos es el punto didáctico del par de problemas.',
          },
          {
            title: 'Paso 5 · El salto al sólido de Einstein (Nota 20)',
            text:
              'Un átomo en un sólido vibra en 3D ≈ 3 osciladores; $N$ átomos no interactuantes → $3N$ osciladores idénticos e independientes. La maquinaria de este problema se eleva al cubo sin tocarla: $Q_{3N} = Q^{3N}$, $U = 3N\\langle U\\rangle$, $C_V = 3Nk_B$ a alta temperatura (Dulong–Petit) y la curva de Einstein a baja. El examen puede pedir exactamente ese salto en una línea — tenerlo ensayado.',
          },
        ],
        result:
          'C_V = k_B(\\beta\\hbar\\omega)^2\\frac{e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}: \\quad C_V \\to 0 \\text{ exp.} \\;(T\\to 0), \\qquad C_V \\to k_B \\;(T\\to\\infty)',
      },
    ],
    keyFormulas: [
      { label: 'La geométrica del oscilador', latex: 'Q = \\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}} = \\frac{1}{2\\sinh\\left(\\frac{\\beta\\hbar\\omega}{2}\\right)}', note: 'Punto cero factorizado + serie geométrica.' },
      { label: 'Energía: punto cero + Planck', latex: '\\langle U\\rangle = \\frac{\\hbar\\omega}{2}+\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}', note: 'El segundo término es ħω × ⟨n⟩: Bose con μ = 0.' },
      { label: 'La curva de Einstein', latex: 'C_V = k_B(\\beta\\hbar\\omega)^2\\frac{e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}', note: '→ k_B en el límite clásico; → 0 exponencial en el cuántico.' },
      { label: 'Ocupación media', latex: '\\langle n\\rangle = \\frac{1}{e^{\\beta\\hbar\\omega}-1}', note: 'El puente a fonones y fotones (Notas 20–22).' },
    ],
    commonMistakes: [
      'Olvidar el punto cero ($Q = 1/(1-e^{-\\beta\\hbar\\omega})$ sin más): $C_V$ no se entera, pero $\\langle U\\rangle$ queda baja en $\\hbar\\omega/2$ y la entropía sale corrida. El enunciado dice QUANTUM oscillator: la escalera empieza en 1/2.',
      'Perder el signo al factorizar: arriba va $e^{-\\beta\\hbar\\omega/2}$ — si te sale $e^{+\\beta\\hbar\\omega/2}$ en el numerador, revisa el álgebra.',
      'Afirmar $C_V \\to 0$ a alta $T$ por analogía con la Schottky: aquí la escalera es infinita y el límite es $k_B$ (equipartición). El contraste $+1/-1$ del denominador es el corazón del par P2/P3.',
      'Derivar $\\langle U\\rangle$ arrastrando el punto cero por la regla de la cadena: es constante — su derivada es cero, no «desaparece»: es que nunca estuvo en la derivada.',
    ],
    selfTest: [
      {
        q: '¿Por qué el punto cero NO aparece en C_V?',
        a: 'Porque $C_V = \\partial\\langle U\\rangle/\\partial T$ y el punto cero no depende de $T$: deriva a cero. Físicamente: el fondo cuántico no se puede «desocupar» calentando.',
      },
      {
        q: '¿Qué diferencia estructural entre P2 y P3 decide que el límite caliente sea 0 en uno y k_B en el otro?',
        a: 'El número de niveles: dos (saturación → la capacidad muere) contra escalera infinita (siempre hay peldaño libre → equipartición). En la fórmula: $(e^x+1)^2$ contra $(e^x-1)^2$.',
      },
      {
        q: '¿De dónde sale la forma 1/2sinh(βħω/2)?',
        a: 'De multiplicar numerador y denominador por $e^{\\beta\\hbar\\omega/2}$: $e^{-\\beta\\hbar\\omega/2}/(1-e^{-\\beta\\hbar\\omega}) = 1/(e^{\\beta\\hbar\\omega/2}-e^{-\\beta\\hbar\\omega/2})$. Es la misma $Q$ escrita simétrica.',
      },
    ],
    examTips: [
      'El oscilador es la unidad mínima del modelo de Einstein (Nota 20): saber producir Q, ⟨U⟩ y C_V de memoria operativa es requisito de entrada al bloque de aplicaciones.',
      'Si piden N osciladores, la maquinaria no cambia: $Q^N$, $N\\langle U\\rangle$, $NC_V$ — la misma factorización del Problema 2. Ensayar el salto 1 → N → 3N.',
      'Chequear ⟨U⟩ → k_BT a alta T ANTES de derivar C_V: si el límite clásico no cuadra, la C_V tampoco — mejor detectarlo temprano.',
    ],
    links: [
      { label: 'Nota 16 · el ensamble canónico', lessonId: 'sm-16' },
      { label: 'Nota 20 · el sólido de Einstein', lessonId: 'sm-20' },
      { label: 'Nota 18 · MB, BE y FD', lessonId: 'sm-18' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 4 — Oscilador clásico microcanónico: la elipse y equipartición
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-4',
    number: 4,
    title: 'El oscilador clásico en microcanónico — la elipse, el área y la equipartición',
    tagline: 'S = k_B ln(2πU/hω) desde el área de la elipse de energía, y 1/T = k_B/U que recupera U = k_BT: equipartición como teorema de conteo.',
    difficulty: 2,
    topics: ['Microcanónico', 'Espacio de fases', 'Oscilador clásico', 'Equipartición', 'Entropía'],
    statement:
      '**Problem 4.** A classical 1D harmonic oscillator has Hamiltonian\n\n$$H = \\frac{p^2}{2m} + \\frac{1}{2}m\\omega^2x^2.$$\n\nUsing the microcanonical ensemble at fixed energy $U$, compute the entropy $S(U)$ and show that the temperature defined via $\\frac{1}{T}$ coincides with the equipartition result.',
    parts: [
      {
        id: 'hw4-4-i',
        label: '(i)',
        prompt:
          'A classical 1D harmonic oscillator has Hamiltonian $H = \\frac{p^2}{2m} + \\frac{1}{2}m\\omega^2x^2$. Using the microcanonical ensemble at fixed energy $U$, compute the entropy $S(U)$ and show that the temperature defined via $\\frac{1}{T}$ coincides with the equipartition result.',
        asks: 'La entropía S(U) = k_B ln(2πU/hω) = k_B ln(U/ħω) desde el área de fase encerrada por la elipse de energía U, y la verificación 1/T = ∂S/∂U = k_B/U ⇒ U = k_BT.',
        approach:
          'Con un grado de libertad la región H ≤ U es el interior de una ELIPSE en el plano (x,p) — el «volumen de la esfera» del Problema 1 se reduce a πab de geometría plana. Área dividida h = número de estados; logaritmo; derivar en U.',
        steps: [
          {
            title: 'Paso 1 · Un grado de libertad: la región de energía es una elipse',
            text:
              'Un estado del oscilador es un punto $(x,p)$ del plano de fase. En el microcanónico hay que contar la región $H \\le U$ — y aquí está la gran simplificación frente al Problema 1: con UN solo grado de libertad esa región es el interior de una elipse (curva de nivel de una suma de cuadrados), no una esfera de $3N$ dimensiones. Todo el problema es geometría de bachillerato: semiejes, área, dividir por $h$.',
          },
          {
            title: 'Paso 2 · Los semiejes de la elipse',
            text:
              'Llevando la condición de energía a forma canónica dividiendo entre $U$:\n\n$$\\frac{p^2}{2mU} + \\frac{x^2}{2U/m\\omega^2} = 1 \\quad\\Longrightarrow\\quad p_{\\max} = \\sqrt{2mU}, \\qquad x_{\\max} = \\sqrt{\\frac{2U}{m\\omega^2}}.$$\n\nLos semiejes se leen poniendo $x = 0$ (toda la energía es cinética: momento máximo) y $p = 0$ (toda potencial: elongación máxima). Son exactamente las amplitudes de la oscilación clásica — la elipse ES la órbita que recorre el oscilador.',
          },
          {
            title: 'Paso 3 · El área encerrada: ∮p dx = 2πU/ω',
            text:
              'El área de una elipse es $\\pi a b$ con $a, b$ los semiejes:\n\n$$\\oint p\\,dx = \\pi\\,p_{\\max}\\,x_{\\max} = \\pi\\sqrt{2mU}\\,\\sqrt{\\frac{2U}{m\\omega^2}} = \\frac{2\\pi U}{\\omega}.$$\n\nMíralo con calma: las $m$ se cancelan dentro de la raíz y el área queda $\\propto U/\\omega$, SIN masa. Esa cancelación es la razón profunda de que la equipartición no se entere de $m$ (Paso 6). El mismo número es la variable de acción $J = \\oint p\\,dx$ de la mecánica clásica, que la cuantización de Bohr–Sommerfeld pone en $J = nh$ — la pista de que el área ES el contador de estados.',
          },
          {
            title: 'Paso 4 · Ω = área/h y la entropía',
            text:
              'El número de celdas de tamaño $h$ (una celda de Planck por grado de libertad — la misma regla del Problema 1) dentro de la elipse:\n\n$$\\Omega(U) = \\frac{1}{h}\\oint p\\,dx = \\frac{2\\pi U}{h\\omega} = \\frac{U}{\\hbar\\omega}, \\qquad S(U) = k_B\\ln\\frac{2\\pi U}{h\\omega}.$$\n\nLa segunda forma usa $h = 2\\pi\\hbar$ y se lee precioso: $\\Omega = U/\\hbar\\omega$ es «cuántos pasos de energía $\\hbar\\omega$ caben debajo de $U$» — y efectivamente el oscilador CUÁNTICO del Problema 3 tiene niveles equiespaciados en $\\hbar\\omega$: el conteo clásico y la escalera cuántica cuentan lo mismo a grandes rasgos.',
          },
          {
            title: 'Paso 5 · La temperatura: 1/T = ∂S/∂U',
            text:
              'La manija microcanónica del Problema 1, ahora con $V$ fuera de juego:\n\n$$\\frac{1}{T} = \\frac{\\partial S}{\\partial U} = k_B\\,\\frac{\\partial\\ln U}{\\partial U} = \\frac{k_B}{U} \\quad\\Longrightarrow\\quad U = k_BT.$$\n\nDos líneas. Toda la magia estuvo en que $S \\propto \\ln U$ — y eso ocurrió porque el área crece LINEALMENTE con $U$. Esa cadena es el corazón del último paso.',
          },
          {
            title: 'Paso 6 · El cierre: equipartición como teorema de conteo',
            text:
              'El teorema clásico dice: cada término CUADRÁTICO del hamiltoniano aporta $k_BT/2$ a la energía media. El oscilador tiene dos ($p^2/2m$ y $m\\omega^2x^2/2$), así que equipartición predice $U = k_BT$ — exactamente lo que acaba de salir del conteo. Y la razón de fondo, en una línea: hamiltoniano cuadrático $\\Rightarrow$ región de energía con área $\\propto U$ $\\Rightarrow$ $S = k_B\\ln(\\text{const}\\cdot U)$ $\\Rightarrow$ $U = k_BT$ por cada término cuadrático. **La equipartición es un teorema sobre cómo escalan los volúmenes de fase** — eso, y no la fórmula, es lo que hay que escribir si el examen pide «show that it coincides».\n\nDe regalo, el cheque cruzado: el canónico clásico da $Q_{\\text{cl}} = k_BT/\\hbar\\omega$ (Paso 4 del Problema 3), luego $F = -k_BT\\ln(k_BT/\\hbar\\omega)$ y $S_{\\text{can}} = -\\partial F/\\partial T = k_B[\\ln(k_BT/\\hbar\\omega)+1]$ — idéntica a la de aquí salvo el $+k_B$: una diferencia $O(1)$ de una sola partícula, la misma equivalencia de ensambles que el Problema 8 formaliza.',
          },
        ],
        result:
          'S(U) = k_B\\ln\\frac{2\\pi U}{h\\omega} = k_B\\ln\\frac{U}{\\hbar\\omega}, \\qquad \\frac{1}{T} = \\frac{\\partial S}{\\partial U} = \\frac{k_B}{U} \\;\\Rightarrow\\; U = k_BT \\;\\;\\checkmark\\;\\text{equipartición}',
      },
    ],
    keyFormulas: [
      { label: 'La elipse de energía', latex: '\\frac{p^2}{2mU}+\\frac{m\\omega^2x^2}{2U} = 1 \\;\\Rightarrow\\; p_{\\max} = \\sqrt{2mU},\\;\\; x_{\\max} = \\sqrt{2U/m\\omega^2}', note: 'Semiejes: toda cinética en x = 0, toda potencial en p = 0.' },
      { label: 'El área que cuenta', latex: '\\oint p\\,dx = \\frac{2\\pi U}{\\omega}', note: 'Independiente de m — la razón de que la equipartición ignore la masa.' },
      { label: 'Entropía del oscilador', latex: 'S = k_B\\ln\\frac{2\\pi U}{h\\omega} = k_B\\ln\\frac{U}{\\hbar\\omega}', note: 'Ω = U/ħω: «cuántos quanta caben debajo de U».' },
      { label: 'Equipartición por conteo', latex: '\\text{área} \\propto U \\;\\Rightarrow\\; S \\propto \\ln U \\;\\Rightarrow\\; U = k_BT \\text{ por término cuadrático}', note: 'El mecanismo, no la fórmula.' },
    ],
    commonMistakes: [
      'Usar la bola de $3N$ dimensiones por reflejo del Problema 1: aquí es UN grado de libertad — elipse plana, $\\pi ab$, sin funciones $\\Gamma$.',
      'Olvidar dividir el área por $h$: $\\Omega$ debe ser adimensional o el logaritmo no significa nada (y $S$ queda con unidades fantasma).',
      'Arrastrar la masa al resultado final: el área $2\\pi U/\\omega$ la cancela — si tu $S$ depende de $m$, revisa el semieje.',
      'Contar la elipse (la curva de energía exacta) en lugar de su interior: la convención del curso (Nota 13) es $H \\le U$ — el interior, igual que la bola del Problema 1.',
    ],
    selfTest: [
      {
        q: '¿Por qué el resultado no depende de la masa? Da la razón algebraica y la física.',
        a: 'Algebraica: en $\\pi\\sqrt{2mU}\\sqrt{2U/m\\omega^2}$ las $m$ se multiplican y cancelan. Física: al agrandar $m$ el semieje de momentos estira y el de posiciones se encoge — la elipse se deforma pero su área (el conteo) no cambia.',
      },
      {
        q: '¿Qué le pasa a S cuando U → 0? ¿Contradice eso algo?',
        a: '$S \\to -\\infty$: la elipse colapsa a un punto y «no hay estados». La tercera ley falla porque el oscilador clásico no tiene gap — el arreglo es cuántico (el punto cero del Problema 3), y con él la entropía se corta.',
      },
      {
        q: '¿Cómo se conecta este conteo con la escalera E_n = ħω(n+½) del Problema 3?',
        a: '$\\Omega = U/\\hbar\\omega$ cuenta cuántos pasos de $\\hbar\\omega$ caben bajo $U$ — y el número de niveles cuánticos bajo $U$ es $\\approx U/\\hbar\\omega$. Clásico y cuántico cuentan lo mismo a gran $U$; solo difieren en el punto de partida (el punto cero).',
      },
    ],
    examTips: [
      'Es el microcanónico «de bolsillo»: si el enunciado dice una partícula, un grado de libertad y energía fija, piensa ELIPSE y área — no esferas ni funciones Γ.',
      'La frase «show that it coincides with the equipartition result» pide el cierre conceptual del Paso 6 (área ∝ U ⇒ S ∝ ln U ⇒ U ∝ T): escribirlo explícito vale más que repetir U = k_BT.',
      'El cheque cruzado con Q canónico clásico (k_BT/ħω, dos líneas) demuestra dominio de los dos ensambles — y es gratis.',
    ],
    links: [
      { label: 'Nota 13 · conteo y entropía microcanónica', lessonId: 'sm-13' },
      { label: 'Nota 13p · la N-esfera', lessonId: 'sm-13p' },
      { label: 'Nota 15 · Sackur–Tetrode', lessonId: 'sm-15' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 5 — Fluctuaciones canónicas: el 1/√N
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-5',
    number: 5,
    title: 'Las fluctuaciones canónicas de la energía — el 1/√N que une los ensambles',
    tagline: 'σ_E² = k_BT²C_V = (3/2)N(k_BT)² ⇒ σ_E/⟨E⟩ = √(2/3N): por qué el canónico es microcanónico en la práctica.',
    difficulty: 2,
    topics: ['Canónico', 'Fluctuaciones', 'Gas ideal', 'Equivalencia de ensambles', '1/√N'],
    statement:
      '**Problem 5.** For a classical ideal gas of $N$ particles in the canonical ensemble at temperature $T$, show that the relative energy fluctuations scale as $1/\\sqrt{N}$.',
    parts: [
      {
        id: 'hw4-5-i',
        label: '(i)',
        prompt:
          'For a classical ideal gas of $N$ particles in the canonical ensemble at temperature $T$, show that the relative energy fluctuations scale as $1/\\sqrt{N}$.',
        asks:
          'La cadena completa: σ_E² = −∂⟨E⟩/∂β = k_BT²C_V = (3/2)N(k_BT)², y de ahí el cociente σ_E/⟨E⟩ = √(2/3N) ∼ 1/√N.',
        approach:
          'Primero la identidad general (la varianza es la segunda derivada de ln Z — dos líneas que hay que saber producir), luego especializar al gas ideal con ⟨E⟩ = (3/2)Nk_BT, y al final el cociente: el √N del numerador se pierde contra el N del denominador.',
        steps: [
          {
            title: 'Paso 1 · El origen de todo: las dos derivadas de Z',
            text:
              'En el canónico, $\\langle E\\rangle = -\\partial\\ln Z/\\partial\\beta$ y, un piso más arriba, $\\langle E^2\\rangle = \\frac{1}{Z}\\partial^2 Z/\\partial\\beta^2$ (cada derivada trae un factor $-E$; con dos, el signo se recupera). La varianza es entonces la combinación\n\n$$\\sigma_E^2 = \\langle E^2\\rangle - \\langle E\\rangle^2 = \\frac{1}{Z}\\frac{\\partial^2 Z}{\\partial\\beta^2} - \\left(\\frac{1}{Z}\\frac{\\partial Z}{\\partial\\beta}\\right)^2 = \\frac{\\partial^2\\ln Z}{\\partial\\beta^2},$$\n\ndonde el último paso es la definición de la segunda derivada del logaritmo. Como $\\partial\\ln Z/\\partial\\beta = -\\langle E\\rangle$:\n\n$$\\sigma_E^2 = -\\frac{\\partial\\langle E\\rangle}{\\partial\\beta}.$$\n\nEsta identidad es GENERAL para cualquier sistema canónico — memorízala como «la varianza es la derivada de la media».',
          },
          {
            title: 'Paso 2 · Cambiar la derivada de β a T: aparece C_V',
            text:
              'Como $\\beta = 1/k_BT$, la regla de la cadena da $\\partial/\\partial\\beta = -k_BT^2\\,\\partial/\\partial T$ (deriva $\\beta(T)$: sale $-1/k_BT^2$). Entonces\n\n$$\\sigma_E^2 = -\\frac{\\partial\\langle E\\rangle}{\\partial\\beta} = k_BT^2\\,\\frac{\\partial\\langle E\\rangle}{\\partial T} = k_BT^2\\,C_V.$$\n\nBono físico enorme: las fluctuaciones miden la respuesta. Un sistema con gran $C_V$ (mucho que reorganizar) fluctúa mucho — esta es la forma más simple del teorema de fluctuación–disipación, y reaparece con la susceptibilidad magnética del Problema 9.',
          },
          {
            title: 'Paso 3 · El gas ideal: media y capacidad',
            text:
              'Para el gas clásico ideal, $\\langle E\\rangle = \\tfrac{3}{2}Nk_BT$ (del microcanónico del Problema 1, del canónico con $Q_N = (V/\\lambda^3)^N/N!$, o de equipartición: $3N$ términos cuadráticos) y por tanto $C_V = \\tfrac{3}{2}Nk_B$. Sustituyendo:\n\n$$\\sigma_E^2 = k_BT^2\\cdot\\frac{3}{2}Nk_B = \\frac{3}{2}N(k_BT)^2.$$\n\nNota la estructura: $N$ veces la varianza de UNA partícula. No es casualidad — las energías de partículas independientes se suman, y las varianzas de sumandos independientes se suman (Nota 14p): la misma aritmética de la binomial.',
          },
          {
            title: 'Paso 4 · El cociente: el N que se queda afuera',
            text:
              'La pregunta es por las fluctuaciones RELATIVAS, así que hay que dividir por la media:\n\n$$\\frac{\\sigma_E}{\\langle E\\rangle} = \\frac{\\sqrt{\\tfrac{3}{2}N}\\,(k_BT)}{\\tfrac{3}{2}N(k_BT)} = \\frac{1}{\\sqrt{\\tfrac{3}{2}N}} = \\sqrt{\\frac{2}{3N}}.$$\n\nEl numerador crece como $\\sqrt{N}$ (suma de $N$ fluctuaciones independientes), pero el denominador crece como $N$ (la energía misma): en el cociente gana el $N$ y el resultado decae como $1/\\sqrt{N}$. Con $N \\sim 10^{23}$: $\\sigma_E/\\langle E\\rangle \\sim 10^{-11}$ — una montaña de energía en valor absoluto, un punto en relativo.',
          },
          {
            title: 'Paso 5 · La moraleja: por qué los ensambles coinciden (Problema 8)',
            text:
              'El microcanónico fija $E$; el canónico fija $T$ y deja a $E$ flotar. ¿Por qué ambos dan la misma termodinámica? Porque para $N$ macroscópico el pico de la distribución de energía es deciemilmillonésimas de veces más angosto que la escala de la energía: el canónico ES un microcanónico en $E = \\langle E\\rangle$ para todos los efectos medibles. Este problema es la mitad del argumento de equivalencia que el Problema 8 formaliza — la otra mitad es el $\\sigma_N/\\langle N\\rangle = 1/\\sqrt{\\langle N\\rangle}$ del gran canónico (Problema 6). Y es la misma física de la Nota 14p: $N$ tiradas independientes → gaussiana con ancho relativo $1/\\sqrt{N}$.',
          },
        ],
        result:
          '\\sigma_E^2 = -\\frac{\\partial\\langle E\\rangle}{\\partial\\beta} = k_BT^2C_V = \\frac{3}{2}N(k_BT)^2, \\qquad \\frac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\frac{2}{3N}} \\sim \\frac{1}{\\sqrt{N}}',
      },
    ],
    keyFormulas: [
      { label: 'La identidad general', latex: '\\sigma_E^2 = -\\frac{\\partial\\langle E\\rangle}{\\partial\\beta} = k_BT^2C_V', note: 'Válida para CUALQUIER sistema canónico: fluctuación = respuesta.' },
      { label: 'El gas ideal', latex: '\\sigma_E^2 = \\frac{3}{2}N(k_BT)^2, \\qquad \\langle E\\rangle = \\frac{3}{2}Nk_BT', note: 'N varianzas independientes que se suman.' },
      { label: 'El veredicto de escala', latex: '\\frac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\frac{2}{3N}} \\sim N^{-1/2}', note: 'Con N ~ 10²³: 10⁻¹¹ — el canónico es un microcanónico afilado.' },
    ],
    commonMistakes: [
      'Decir «σ_E ∼ 1/√N»: la desviación ABSOLUTA crece como √N; lo que decae como 1/√N es el COCIENTE σ_E/⟨E⟩. El enunciado dice relative fluctuations.',
      'Citar la identidad σ_E² = −∂⟨E⟩/∂β sin derivarla: el examen pide «show» — y la demostración son las dos líneas del Paso 1 con la cancelación del cuadrado.',
      'Usar C_V por partícula dentro de k_BT²C_V: se pierde el N y la escala sale mal.',
      'Concluir «el canónico es mejor que el microcanónico»: no es cuestión de mérito — son equivalentes para N grande, y este problema es precisamente la demostración.',
    ],
    selfTest: [
      {
        q: '¿Qué crece y qué decrece con N: σ_E o σ_E/⟨E⟩?',
        a: 'σ_E ∝ √N crece (más partículas, más fluctuación total); σ_E/⟨E⟩ ∝ 1/√N decae. La energía promedio crece más rápido (N) que su ruido (√N).',
      },
      {
        q: '¿De dónde sale exactamente el 2/3 de dentro de la raíz?',
        a: 'De $\\tfrac{3}{2}N/\\left(\\tfrac{3}{2}N\\right)^2 = 2/3N$. En $d$ dimensiones sería $\\sqrt{2/dN}$ — el coeficiente es la firma del número de grados de libertad.',
      },
      {
        q: '¿Qué otra cantidad de este set fluctúa con ancho relativo 1/√N y por qué?',
        a: 'El número de partículas del gran canónico (Problema 6): la Poisson tiene σ_N = √⟨N⟩, así que σ_N/⟨N⟩ = 1/√⟨N⟩. Misma aritmética, distinta variable — y juntas dan la equivalencia de los tres ensambles (Problema 8).',
      },
    ],
    examTips: [
      '«Show that … scale as 1/√N» se responde con la identidad GENERAL + la especialización — nunca citando «las fluctuaciones son pequeñas» sin la cuenta.',
      'La pareja σ² = k_BT²C_V es transversal: reusada con la magnetización da el teorema de fluctuación–disipación del paramagneto. Escribirla bien una vez, cobrarla varias.',
      'Un número vende la idea más que la fórmula: con N = 10²³, σ_E/⟨E⟩ ≈ 10⁻¹¹ — ni el experimento más fino lo ve.',
    ],
    links: [
      { label: 'Nota 14p · binomial, gaussiana y fluctuaciones', lessonId: 'sm-14p' },
      { label: 'Nota 16 · el ensamble canónico', lessonId: 'sm-16' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 6 — Gran canónico: la Poisson del gas ideal
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-6',
    number: 6,
    title: 'La Poisson del gran canónico — la lotería de partículas del gas ideal',
    tagline: 'P(N) = e^{−⟨N⟩}⟨N⟩^N/N! con ⟨N⟩ = zV/λ³: la serie de la exponencial escondida en la función de partición gran canónica.',
    difficulty: 2,
    topics: ['Gran canónico', 'Distribución de Poisson', 'Gas ideal', 'Fluctuaciones', 'Fugacidad'],
    statement:
      '**Problem 6.** Consider a classical ideal gas in the grand canonical ensemble at temperature $T$, volume $V$, and chemical potential $\\mu$. Show that the probability $P(N)$ of finding $N$ particles in the system is Poissonian and find its mean.',
    parts: [
      {
        id: 'hw4-6-i',
        label: '(i)',
        prompt:
          'Consider a classical ideal gas in the grand canonical ensemble at temperature $T$, volume $V$, and chemical potential $\\mu$. Show that the probability $P(N)$ of finding $N$ particles in the system is Poissonian and find its mean.',
        asks: 'La distribución exacta P(N) = e^{−⟨N⟩}⟨N⟩^N/N! con media ⟨N⟩ = zQ₁ = zV/λ³ — Poisson pura, sin ninguna aproximación.',
        approach:
          'El peso de tener N partículas es z^N·Q_N; con Q_N = Q₁^N/N! (el Gibbs del Problema 1) eso es (zQ₁)^N/N!, y la normalización Σ_N es EXACTAMENTE la serie de Taylor de la exponencial. Reconocer la serie es el 90% del problema.',
        steps: [
          {
            title: 'Paso 1 · El peso de un sector de N partículas',
            text:
              'En el gran canónico el sistema intercambia partículas y energía con un reservorio a $(T,\\mu)$. El peso de Boltzmann de un microestado con $N$ partículas y energía $E$ es $e^{-\\beta(E-\\mu N)} = z^N e^{-\\beta E}$ — la fugacidad de Tong, $z = e^{\\beta\\mu}$, lleva el conteo de partículas. Sumando sobre los microestados de cada $N$ (eso es $Q_N$, la canónica de $N$ partículas), la probabilidad de que haya exactamente $N$ partículas es\n\n$$P(N) = \\frac{z^N\\,Q_N}{\\mathcal{Z}}, \\qquad \\mathcal{Z} = \\sum_{N=0}^{\\infty} z^NQ_N.$$\n\nOjo al rango: $N = 0, 1, 2, \\dots$ — el sistema puede estar VACÍO, y ese estado (con peso $z^0Q_0 = 1$) existe y hay que contarlo.',
          },
          {
            title: 'Paso 2 · El ingrediente clásico: Q_N = Q₁^N/N!',
            text:
              'Aquí entra todo lo anterior del set: gas ideal de partículas idénticas ⟹ factor de Gibbs $1/N!$ (Problema 1) y factorización $Q_N = Q_1^N/N!$, con $Q_1 = V/\\lambda^3$ la canónica de una partícula y $\\lambda = \\sqrt{2\\pi\\hbar^2/mk_BT}$. El peso del sector se convierte en\n\n$$z^NQ_N = \\frac{(zQ_1)^N}{N!},$$\n\ny de golpe la suma sobre $N$ tiene una forma reconocible…',
          },
          {
            title: 'Paso 3 · La normalización ES la serie de la exponencial',
            text:
              '…porque es la serie de Taylor de $e^x$ con $x = zQ_1$:\n\n$$\\mathcal{Z} = \\sum_{N=0}^{\\infty}\\frac{(zQ_1)^N}{N!} = e^{zQ_1}.$$\n\nEs un caso rarísimo en el que el gran canónico cierra en forma cerrada y exacta — regalo de la estructura $(\\text{algo})^N/N!$. Este es EL paso que el examen quiere ver escrito explícito: sin él, «es Poisson» es una afirmación sin demostración.',
          },
          {
            title: 'Paso 4 · La distribución y su media',
            text:
              'Dividiendo el peso del sector por la normalización:\n\n$$P(N) = \\frac{(zQ_1)^N}{N!}\\,e^{-zQ_1} = e^{-\\langle N\\rangle}\\,\\frac{\\langle N\\rangle^N}{N!}, \\qquad \\langle N\\rangle \\equiv zQ_1 = \\frac{zV}{\\lambda^3}.$$\n\nEs la **distribución de Poisson** con parámetro $\\langle N\\rangle$ — exacta, para cualquier $N$ chico o grande, sin aproximación de gran $N$ en ninguna parte. La media se confirma por la vía general: $\\langle N\\rangle = z\\,\\partial\\ln\\mathcal{Z}/\\partial z = zQ_1$ (aplica la regla de la cadena a $\\ln e^{zQ_1}$ — una línea).',
          },
          {
            title: 'Paso 5 · La varianza: el mismo 1/√N del Problema 5',
            text:
              'La Poisson tiene la propiedad firma $\\sigma_N^2 = \\langle N\\rangle$ (varianza = media: el ruido de disparo). Entonces\n\n$$\\frac{\\sigma_N}{\\langle N\\rangle} = \\frac{1}{\\sqrt{\\langle N\\rangle}} \\sim \\frac{1}{\\sqrt{N}}.$$\n\nMisma escala $1/\\sqrt{N}$ que las fluctuaciones de energía del Problema 5 — no es coincidencia: en ambos casos $N$ tiradas independientes se promedian. Juntos, P5 y P6 son el argumento cuantitativo de la equivalencia de ensambles que el Problema 8 enuncia.',
          },
          {
            title: 'Paso 6 · Cuándo NO es Poisson (la pregunta conceptual)',
            text:
              'La Poisson es la firma del gas IDEAL CLÁSICO: partículas no interactuantes y no correlacionadas, cada una entra o sale independientemente. Con estadística cuántica la historia cambia: los FERMIONES se excluyen y las fluctuaciones quedan POR DEBAJO de Poisson (sub-Poisson — Problema 10); los bosones casi degenerados se amontonan y quedan POR ENCIMA. La pregunta conceptual típica es «¿para qué gas esperaría fluctuaciones mayores que Poisson?» — un condensado de Bose. Este problema establece la línea base contra la cual se mide todo lo demás.',
          },
        ],
        result:
          'P(N) = \\frac{z^NQ_N}{\\mathcal{Z}} = e^{-\\langle N\\rangle}\\,\\frac{\\langle N\\rangle^N}{N!}, \\qquad \\mathcal{Z} = e^{zQ_1}, \\qquad \\langle N\\rangle = zQ_1 = \\frac{zV}{\\lambda^3}, \\qquad \\sigma_N^2 = \\langle N\\rangle',
      },
    ],
    keyFormulas: [
      { label: 'El peso de un sector', latex: 'P(N) = \\frac{z^NQ_N}{\\mathcal{Z}}', note: 'La fugacidad z = e^{βμ} cuenta partículas.' },
      { label: 'El cierre exacto', latex: '\\mathcal{Z} = \\sum_{N=0}^{\\infty}\\frac{(zQ_1)^N}{N!} = e^{zQ_1}', note: 'La serie de Taylor de la exponencial — el paso que hay que mostrar.' },
      { label: 'La Poisson y su media', latex: 'P(N) = e^{-\\langle N\\rangle}\\frac{\\langle N\\rangle^N}{N!}, \\qquad \\langle N\\rangle = \\frac{zV}{\\lambda^3}', note: 'Exacta para el gas ideal clásico, toda N.' },
      { label: 'Ruido de disparo', latex: '\\sigma_N^2 = \\langle N\\rangle \\;\\Rightarrow\\; \\frac{\\sigma_N}{\\langle N\\rangle} = \\frac{1}{\\sqrt{\\langle N\\rangle}}', note: 'El mismo 1/√N del Problema 5.' },
    ],
    tongNote:
      'La media se lee al revés en el idioma de Tong: $\\langle N\\rangle = zV/\\lambda^3$ equivale a $n\\lambda^3 = z$ — en el gas ideal clásico la ACTIVIDAD es exactamente el parámetro de degeneración. Esa lectura conecta este problema con el régimen $n\\lambda^3 \\ll 1$ que define «clásico» en los gases cuánticos del HW5: allí, $z$ pequeño es la puerta de entrada.',
    commonMistakes: [
      'Olvidar el 1/N! en Q_N: sin él la suma no es la serie de la exponencial y la «distribución» ni siquiera se normaliza para zQ₁ grande. El Gibbs del Problema 1 vuelve a pagar.',
      'Presentar la Poisson como «aproximación de N grande»: aquí es EXACTA — la aproximación gaussiana alrededor del pico es otra cosa y no hace falta.',
      'Escribir ⟨N⟩ = zQ₁ «más correcciones»: no hay correcciones — para el gas ideal clásico es exactamente zV/λ³.',
      'Olvidar el término N = 0 (el sistema vacío, peso e^{−⟨N⟩}) al chequear la normalización: Σ_N P(N) = 1 solo cierra con él.',
    ],
    selfTest: [
      {
        q: '¿Qué propiedad del gas ideal clásico hace que la suma se cierre en una exponencial?',
        a: 'La factorización $Q_N = Q_1^N/N!$: convierte $z^NQ_N$ en $(zQ_1)^N/N!$, que es término a término la serie de Taylor de $e^{zQ_1}$. Sin idealidad (interacciones) o sin el Gibbs, no hay cierre.',
      },
      {
        q: '¿Cuál es la probabilidad de encontrar el sistema completamente VACÍO? ¿Y cómo se comprueba la normalización?',
        a: '$P(0) = e^{-\\langle N\\rangle}$ (el término N = 0 de la serie). La suma es $e^{-\\langle N\\rangle}\\sum_N \\langle N\\rangle^N/N! = e^{-\\langle N\\rangle}e^{\\langle N\\rangle} = 1$ ✓.',
      },
      {
        q: '¿Cómo cambia la historia para los fermiones del Problema 10?',
        a: 'Cada nivel admite solo 0 o 1: la exclusión ANTI-correlaciona las ocupaciones y las fluctuaciones de N quedan por debajo de la Poisson. El gas clásico es el punto medio exacto.',
      },
    ],
    examTips: [
      'El paso que puntúa es el reconocimiento Σx^N/N! = e^x: escribirlo explícito y con nombre propio (serie de Taylor de la exponencial). «Es Poisson» a secas no demuestra nada.',
      'Llevar la media en sus dos formas (zV/λ³ y z ∂ln𝓩/∂z): el examen puede pedir la derivación formal o el resultado operativo.',
      'El cierre conceptual (cuándo se rompe la Poisson: fermiones debajo, bosones degenerados encima) es exactamente el tipo de pregunta corta que la evaluación de este HW predice.',
    ],
    links: [
      { label: 'Nota 14p · binomial, gaussiana y fluctuaciones', lessonId: 'sm-14p' },
      { label: 'Nota 17 · el ensamble gran canónico', lessonId: 'sm-17' },
      { label: 'Nota 25 · gran canónico (repaso)', lessonId: 'sm-25' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 7 — Gran canónico del gas ideal: ⟨N⟩, ⟨E⟩ y P
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-7',
    number: 7,
    title: 'El gran canónico del gas ideal — ⟨N⟩, ⟨E⟩ y P desde una sola línea',
    tagline: 'Todo sale de ln𝓩 = zQ₁ = zV/λ³: ⟨N⟩ = zV/λ³, ⟨E⟩ = (3/2)⟨N⟩k_BT y PV = ⟨N⟩k_BT — la tercera máquina del set en acción.',
    difficulty: 1,
    topics: ['Gran canónico', 'Gas ideal', 'Fugacidad', 'Longitud de onda térmica', 'Ecuación de estado'],
    statement:
      '**Problem 7.** Using the grand canonical ensemble for a classical ideal gas, derive expressions for the average particle number $\\langle N \\rangle$, average energy $\\langle E \\rangle$, and pressure $P$.',
    parts: [
      {
        id: 'hw4-7-i',
        label: '(i)',
        prompt:
          'Using the grand canonical ensemble for a classical ideal gas, derive expressions for the average particle number $\\langle N \\rangle$, average energy $\\langle E \\rangle$, and pressure $P$.',
        asks:
          'Las tres cantidades — ⟨N⟩ = zV/λ³, ⟨E⟩ = (3/2)⟨N⟩k_BT y P = ⟨N⟩k_BT/V — derivadas todas del mismo objeto: ln𝓩 = zQ₁.',
        approach:
          'Reaprovechar el cierre del Problema 6: 𝓩 = e^{zQ₁} con Q₁ = V/λ³. ⟨N⟩ y P salen derivando en z (y usando PV = k_BT·ln𝓩); ⟨E⟩ sale derivando en β CON Z FIJA — la trampa clásica del gran canónico.',
        steps: [
          {
            title: 'Paso 1 · El objeto único: ln𝓩 = zQ₁',
            text:
              'Del Problema 6: $\\mathcal{Z} = e^{zQ_1}$, es decir $\\ln\\mathcal{Z} = zQ_1$, con $Q_1 = V/\\lambda^3$. Conviene tener presente la dependencia térmica explícita: $\\lambda = \\sqrt{2\\pi\\hbar^2\\beta/m}$ da\n\n$$\\ln\\mathcal{Z} = zV\\left(\\frac{m}{2\\pi\\hbar^2}\\right)^{3/2}\\beta^{-3/2},$$\n\ndonde $z$ y $\\beta$ son variables INDEPENDIENTES del formalismo (la fugacidad se sostiene fija al derivar en $\\beta$ — el Paso 4 explica por qué). Todo el problema son tres derivadas de esta única línea.',
          },
          {
            title: 'Paso 2 · ⟨N⟩: derivar en z',
            text:
              'La fórmula general del gran canónico para el número: $\\langle N\\rangle = z\\,\\partial\\ln\\mathcal{Z}/\\partial z$ (equivalente a $k_BT\\,\\partial/\\partial\\mu$ — la regla de la cadena los conecta: $\\partial/\\partial\\mu = \\beta z\\,\\partial/\\partial z$). Con $\\ln\\mathcal{Z} = zQ_1$ lineal en $z$:\n\n$$\\langle N\\rangle = zQ_1 = \\frac{zV}{\\lambda^3}.$$\n\nLeída al revés: $n\\lambda^3 = z$ — la actividad es el parámetro de degeneración, exactamente como en el Problema 6. En el gas clásico, $z \\ll 1$ es equivalente a $n\\lambda^3 \\ll 1$: pocas ondas de materia por volumen $\\lambda^3$.',
          },
          {
            title: 'Paso 3 · P: el potencial de Landau regala la presión',
            text:
              'La termodinámica del gran canónico es la del potencial $\\Phi = -k_BT\\ln\\mathcal{Z}$, y para un sistema homogéneo $\\Phi = -PV$. Juntando:\n\n$$PV = k_BT\\ln\\mathcal{Z} = k_BT\\,zQ_1 = \\langle N\\rangle k_BT \\quad\\Longrightarrow\\quad P = \\frac{\\langle N\\rangle k_BT}{V}.$$\n\nLa ecuación de estado cayó en una línea — con $\\langle N\\rangle$ en lugar de $N$ porque aquí el número fluctúa (Problema 6). Para $N$ macroscópico la distinción es inmaterial (escala $1/\\sqrt{N}$).',
          },
          {
            title: 'Paso 4 · ⟨E⟩: derivar en β CON Z FIJA (la trampa)',
            text:
              'La energía gran canónica es $\\langle E\\rangle = -\\partial\\ln\\mathcal{Z}/\\partial\\beta\\big|_{z}$. El subíndice no es decorativo: si derivaras a $\\mu$ fija, $z = e^{\\beta\\mu}$ se movería con $\\beta$ y arrastrarías un término espurio $\\propto\\mu\\langle N\\rangle$. Con $z$ fija, solo actúa el $\\beta^{-3/2}$ escondido en $\\lambda^{-3}$:\n\n$$\\langle E\\rangle = -\\frac{\\partial}{\\partial\\beta}\\left[zV\\left(\\frac{m}{2\\pi\\hbar^2}\\right)^{3/2}\\beta^{-3/2}\\right] = \\frac{3}{2}\\,zV\\left(\\frac{m}{2\\pi\\hbar^2}\\right)^{3/2}\\beta^{-5/2} = \\frac{3}{2}\\,\\frac{1}{\\beta}\\,\\langle N\\rangle.$$\n\nEs decir, $\\langle E\\rangle = \\tfrac{3}{2}\\langle N\\rangle k_BT$: cada partícula del gas clásico lleva en promedio $\\tfrac{3}{2}k_BT$, exactamente como en canónico y microcanónico.',
          },
          {
            title: 'Paso 5 · La lectura física y el cuadro de las tres máquinas',
            text:
              'La imagen completa del gas ideal gran canónico: una lotería de Poisson (Problema 6) sobre cuántas partículas hay, donde cada boleto cuesta lo mismo en energía, $\\tfrac{3}{2}k_BT$. Por eso $\\langle E\\rangle$ es simplemente $\\tfrac{3}{2}k_BT$ por partícula promedio. Y el cuadro de las tres máquinas del set queda completo:\n\n**Microcanónico** (P1): contar la esfera → $S$ → derivar en $E$ y $V$. **Canónico** (P2, P3, P9): $Q_N$ → derivar en $\\beta$ y $V$. **Gran canónico** (P6, P7, P10): $\\ln\\mathcal{Z}$ → derivar en $z$ y $\\beta$. Tres puertas, la misma sala — el Problema 8 lo formaliza.',
          },
        ],
        result:
          '\\ln\\mathcal{Z} = \\frac{zV}{\\lambda^3}: \\quad \\langle N\\rangle = \\frac{zV}{\\lambda^3}, \\qquad \\langle E\\rangle = \\frac{3}{2}\\langle N\\rangle k_BT, \\qquad P = \\frac{\\langle N\\rangle k_BT}{V}',
      },
    ],
    keyFormulas: [
      { label: 'La línea madre', latex: '\\ln\\mathcal{Z} = zQ_1 = \\frac{zV}{\\lambda^3}', note: 'De aquí salen las tres cantidades derivando.' },
      { label: 'Número y presión', latex: '\\langle N\\rangle = z\\frac{\\partial\\ln\\mathcal{Z}}{\\partial z}, \\qquad PV = k_BT\\ln\\mathcal{Z}', note: 'Las dos manijas en z.' },
      { label: 'Energía', latex: '\\langle E\\rangle = -\\frac{\\partial\\ln\\mathcal{Z}}{\\partial\\beta}\\bigg|_{z} = \\frac{3}{2}\\langle N\\rangle k_BT', note: 'El subíndice z fija ES el paso que puntúa.' },
      { label: 'El idioma de las actividades', latex: 'n\\lambda^3 = z \\quad \\text{(gas ideal clásico)}', note: 'Actividad = parámetro de degeneración.' },
    ],
    tongNote:
      'Fugacidad y longitud de onda térmica hacen TODO el trabajo: $z = e^{\\beta\\mu}$ como variable de conteo (¿cuánto cuesta una partícula?) y $\\lambda = \\sqrt{2\\pi\\hbar^2/mk_BT}$ como variable térmica (¿cuánto vale el volumen efectivo de cada partícula?). El gran canónico clásico entero cabe en la línea $\\ln\\mathcal{Z} = zV/\\lambda^3$ — y cuando el HW5 trate el gas de Bose, la misma línea se volverá $\\ln\\mathcal{Z} = (V/\\lambda^3)\\,g_{5/2}(z)$: mismo esqueleto, otra estadística.',
    commonMistakes: [
      'Derivar en β con μ fija en lugar de z fija: aparece un término extra ∝ μ⟨N⟩ y ⟨E⟩ sale torcida. Es LA trampa estándar del gran canónico.',
      'Olvidar que Q₁ depende de β a través de λ (es ∝ β^{−3/2}): si no ves de dónde sale el 3/2, ese es el sitio.',
      'Escribir PV = k_BT·𝓩 (sin logaritmo) o con signo menos: es Φ = −k_BT ln𝓩 = −PV, así que PV = +k_BT ln𝓩.',
      'Dejar el resultado como (3/2)zV/βλ³ sin reconocerlo como (3/2)⟨N⟩k_BT: el examen quiere la forma física.',
    ],
    selfTest: [
      {
        q: '¿Por qué ⟨E⟩ = (3/2)⟨N⟩k_BT y no (3/2)Nk_BT?',
        a: 'Porque en el gran canónico N fluctúa (la Poisson del Problema 6): no hay un N fijo que escribir. La energía promedia sobre la lotería de partículas, y cada partícula promedia (3/2)k_BT.',
      },
      {
        q: '¿En qué paso exacto se usó que el gas es IDEAL?',
        a: 'En 𝓩 = e^{zQ₁}: solo un gas no interactuante factoriza Q_N = Q₁^N/N! y cierra la suma en una exponencial (Problema 6). Con interacciones, ln𝓩 no es lineal en z.',
      },
      {
        q: '¿Qué se mantiene fijo en cada una de las tres derivadas de este problema?',
        a: 'En ⟨N⟩ = z ∂_z ln𝓩: T y V. En P: viene del potencial Φ(T, V, μ), sin derivar. En ⟨E⟩: z fija explícitamente — NO μ. Cada manija respeta lo que su ensamble sostiene.',
      },
    ],
    examTips: [
      'Con 𝓩 = e^{zQ₁} en la manga, este problema son cuatro líneas — practicar el «una línea por cantidad» hasta que sea reflejo.',
      'La trampa z fija vs μ fija es el punto que el profesor siembra en exámenes de gran canónico: escribirla con subíndice explícito desde la primera derivada.',
      'Este problema es la mitad del Problema 8: dominarlo deja dos de las tres rutas de la equivalencia ya escritas.',
    ],
    links: [
      { label: 'Nota 17 · el ensamble gran canónico', lessonId: 'sm-17' },
      { label: 'Nota 25 · gran canónico (repaso)', lessonId: 'sm-25' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 8 — Equivalencia de ensambles: PV = Nk_BT por las tres rutas
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-8',
    number: 8,
    title: 'Tres puertas, la misma sala — PV = Nk_BT por los tres ensambles',
    tagline: 'La ecuación de estado por microcanónico (P = T∂S/∂V), canónico (P = β⁻¹∂lnQ_N/∂V) y gran canónico (PV = k_BT ln𝓩) — y POR QUÉ tienen que coincidir.',
    difficulty: 2,
    topics: ['Equivalencia de ensambles', 'Microcanónico', 'Canónico', 'Gran canónico', 'Gas ideal'],
    statement:
      '**Problem 8.** Show that for a classical ideal gas, the equation of state $PV = Nk_B T$ is obtained in the microcanonical, canonical, and grand canonical ensembles. Briefly outline the derivation in each case.',
    parts: [
      {
        id: 'hw4-8-i',
        label: '(i)',
        prompt:
          'Show that for a classical ideal gas, the equation of state $PV = Nk_B T$ is obtained in the microcanonical, canonical, and grand canonical ensembles. Briefly outline the derivation in each case.',
        asks: 'La misma ecuación PV = Nk_BT por las tres rutas — esbozos de 3–4 líneas cada uno — más el argumento de fondo (fluctuaciones 1/√N) que explica por qué coinciden.',
        approach:
          'Cada ensamble tiene su manija de presión: P = T(∂S/∂V)_{E,N} en el microcanónico, P = β⁻¹(∂lnQ_N/∂V)_T en el canónico y PV = k_BT ln𝓩 en el gran canónico. Aplicar cada una al gas ideal ya contado en P1, P5 y P6–P7, y cerrar con el porqué.',
        steps: [
          {
            title: 'Paso 1 · El mapa: cada ensamble tiene su manija de presión',
            text:
              'Los tres ensambles fijan cosas distintas (micro: $E, V, N$ · canónico: $T, V, N$ · gran: $T, V, \\mu$), así que «presión» se define con una derivada distinta en cada uno — pero la termodinámica promete la MISMA respuesta. Las tres manijas, del mismo saco $dE = TdS - PdV + \\mu dN$ y sus transformadas de Legendre:\n\n$$\\text{micro: } P = T\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N}, \\qquad \\text{canónico: } P = \\frac{1}{\\beta}\\left(\\frac{\\partial\\ln Q_N}{\\partial V}\\right)_T, \\qquad \\text{gran: } PV = k_BT\\ln\\mathcal{Z}.$$\n\nLa canónica sale de $F = -k_BT\\ln Q_N$ con $dF = -SdT - PdV$; la gran, de $\\Phi = -PV = -k_BT\\ln\\mathcal{Z}$. Con el mapa claro, cada ruta son 3–4 líneas.',
          },
          {
            title: 'Paso 2 · Ruta microcanónica: derivar la Sackur–Tetrode',
            text:
              'Del Problema 1, la entropía del gas ideal es la Sackur–Tetrode. Su dependencia en $V$ es limpia: $S = Nk_B\\ln V + (\\text{términos sin } V)$. La manija microcanónica da entonces\n\n$$P = T\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N} = T\\cdot\\frac{Nk_B}{V} \\quad\\Longrightarrow\\quad PV = Nk_BT.$$\n\nFísica: agrandar el recipiente multiplica los estados ($\\Omega \\propto V^N$), y esa ganancia de entropía por volumen ES la presión. Aquí la presión es pura estadística de conteo — sin paredes ni colisiones.',
          },
          {
            title: 'Paso 3 · Ruta canónica: el V^N dentro del logaritmo',
            text:
              'La canónica del gas ideal (misma factorización del Problema 2, pero con idénticas): $Q_N = Q_1^N/N!$ con $Q_1 = V/\\lambda^3$, así que\n\n$$\\ln Q_N = N\\ln V - 3N\\ln\\lambda - \\ln N!,$$\n\ny SOLO el primer término depende de $V$ ($\\lambda$ es térmica: no sabe de $V$). La manija canónica:\n\n$$P = \\frac{1}{\\beta}\\frac{\\partial\\ln Q_N}{\\partial V} = \\frac{1}{\\beta}\\frac{N}{V} \\quad\\Longrightarrow\\quad PV = Nk_BT.$$\n\nDe regalo, la energía libre $F = -Nk_BT[\\ln(V/N\\lambda^3)+1]$ — y derivando $F$ en $T$ y $V$ se recupera TODA la termodinámica del gas: una línea madre, dos derivadas.',
          },
          {
            title: 'Paso 4 · Ruta gran canónica: la presión del potencial de Landau',
            text:
              'Del Problema 6, $\\mathcal{Z} = e^{zQ_1}$; del Problema 7, $\\Phi = -k_BT\\ln\\mathcal{Z} = -PV$. Entonces\n\n$$PV = k_BT\\ln\\mathcal{Z} = k_BT\\,zQ_1 = k_BT\\,\\frac{zV}{\\lambda^3} = \\langle N\\rangle k_BT,$$\n\ndonde el último $=$ es la media del Problema 7. La ecuación de estado con $\\langle N\\rangle$ — y como $\\sigma_N/\\langle N\\rangle = 1/\\sqrt{\\langle N\\rangle}$ (la Poisson del Problema 6), para cualquier sistema macroscópico es indistinguible de $Nk_BT$.',
          },
          {
            title: 'Paso 5 · El porqué: fluctuaciones 1/√N (P5 + P6)',
            text:
              'Que tres recetas den lo mismo no es milagro: es consecuencia de que los ensambles difieren solo en qué dejan fluctuar. El canónico deja fluctuar $E$ con $\\sigma_E/\\langle E\\rangle = \\sqrt{2/3N}$ (Problema 5); el gran canónico deja fluctuar también $N$ con $\\sigma_N/\\langle N\\rangle = 1/\\sqrt{\\langle N\\rangle}$ (Problema 6). Para $N \\sim 10^{23}$ ambos anchos relativos son $\\sim 10^{-11}$: el canónico ES un microcanónico con $E = \\langle E\\rangle$, y el gran un canónico con $N = \\langle N\\rangle$, con error relativo inobservable. **Equivalencia de ensambles = ley de los grandes números.**',
          },
          {
            title: 'Paso 6 · Cuándo se rompe (el cierre conceptual)',
            text:
              'La equivalencia es asintótica ($N\\to\\infty$) y tiene grietas que el examen conceptual explora: sistemas chicos (un solo oscilador: el Problema 4 y el canónico del Problema 3 dan entropías que difieren en $O(1)$ — perceptible cuando $N$ no es enorme), transiciones de fase (la convexidad de $S$ entra en juego y los ensambles divergen en el punto crítico), e interacciones de largo alcance (gravitación: la no-concavidad es física real). Para el gas ideal — $S$ convexa, fluctuaciones diminutas — las tres rutas son la misma física. Saber enunciar ESTE límite es lo que convierte tres cuentas en una respuesta completa.',
          },
        ],
        result:
          'PV = Nk_BT \\;\\text{por las tres rutas:} \\quad P = T\\,\\frac{\\partial S}{\\partial V}\\bigg|_{E}, \\qquad P = \\frac{1}{\\beta}\\,\\frac{\\partial\\ln Q_N}{\\partial V}\\bigg|_T, \\qquad PV = k_BT\\ln\\mathcal{Z} = \\langle N\\rangle k_BT',
      },
    ],
    keyFormulas: [
      { label: 'Las tres manijas de presión', latex: 'P = T\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N}, \\quad P = \\frac{1}{\\beta}\\left(\\frac{\\partial\\ln Q_N}{\\partial V}\\right)_T, \\quad PV = k_BT\\ln\\mathcal{Z}', note: 'Una por ensamble — el corazón del problema.' },
      { label: 'Canónica del gas ideal', latex: 'Q_N = \\frac{1}{N!}\\left(\\frac{V}{\\lambda^3}\\right)^N \\;\\Rightarrow\\; \\ln Q_N = N\\ln V + (T\\text{-términos})', note: 'Solo el NlnV siente a V.' },
      { label: 'La razón de fondo', latex: '\\frac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\frac{2}{3N}}, \\qquad \\frac{\\sigma_N}{\\langle N\\rangle} = \\frac{1}{\\sqrt{\\langle N\\rangle}} \\to 0', note: 'Equivalencia de ensambles = ley de los grandes números.' },
    ],
    commonMistakes: [
      'Derivar S respecto a V en la ruta microcanónica sin mantener E fijo — o derivar ln Q_N en V arrastrando λ (λ es térmica: no depende de V).',
      'Presentar las tres cuentas sin el PORQUÉ: «briefly outline» incluye el argumento de fluctuaciones — sin él falta exactamente la parte conceptual que el título anuncia.',
      'Signos de Φ: es Φ = −k_BT ln𝓩 = −PV, de modo que PV = +k_BT ln𝓩 — un menos perdido hunde la ruta gran canónica.',
      'Escribir PV = Nk_BT en la ruta gran canónica sin más: allí el número es ⟨N⟩ (fluctúa) — hay que decirlo y justificar por qué da igual.',
    ],
    selfTest: [
      {
        q: '¿Qué se mantiene fijo en cada una de las tres derivadas de presión?',
        a: 'Microcanónico: E y N (se deriva S(E,V,N)). Canónico: T y N (se deriva ln Q_N(T,V,N)). Gran canónico: la presión no es derivada — es el propio potencial (PV = k_BT ln𝓩). Cada manija respeta lo que su ensamble fija.',
      },
      {
        q: '¿Por qué la ruta canónica es la más corta para el gas ideal?',
        a: 'Porque V entra solo en el V^N: ln Q_N = N ln V + función de T. La derivada en V es inmediata y no toca la estructura térmica del problema.',
      },
      {
        q: 'Dame un sistema donde la equivalencia falle y por qué.',
        a: 'Cualquier sistema CHICO (un solo oscilador: canónico y microcanónico difieren en O(1) en S — Problemas 3 y 4), o una transición de fase (la convexidad de S está en juego). La equivalencia es un teorema de N grande.',
      },
    ],
    examTips: [
      'Este problema ES la tabla-síntesis de la Nota 17: reproducirla de memoria (qué fija cada ensamble, qué fluctúa, cuál es su potencial y su manija de presión) es la mejor preparación posible.',
      '«Briefly outline» = 3–4 líneas por ruta: manija + sustitución + resultado. No re-derivar la Sackur–Tetrode completa — citarla del Problema 1 con su dependencia Nk_B ln V.',
      'Cerrar SIEMPRE con el porqué (1/√N): es la diferencia entre una respuesta completa y tres cálculos sueltos.',
    ],
    links: [
      { label: 'Nota 13 · conteo y entropía microcanónica', lessonId: 'sm-13' },
      { label: 'Nota 15 · Sackur–Tetrode', lessonId: 'sm-15' },
      { label: 'Nota 16 · el ensamble canónico', lessonId: 'sm-16' },
      { label: 'Nota 17 · el ensamble gran canónico', lessonId: 'sm-17' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 9 — Espines 1/2 en campo B: Q_N, M y χ (ley de Curie)
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-9',
    number: 9,
    title: 'Espines 1/2 en campo B — tanh, Curie y saturación',
    tagline: 'Q_N = (2cosh βμB)^N, M = Nμtanh(βμB) y χ = Nμ²/k_BT: el sistema de dos niveles del P2 con disfraz magnético — la estructura de la Nota 28.',
    difficulty: 1,
    topics: ['Canónico', 'Paramagnetismo', 'Espines 1/2', 'Ley de Curie', 'Susceptibilidad'],
    statement:
      '**Problem 9.** Consider $N$ non-interacting spin $\\frac{1}{2}$ particles in a uniform magnetic field $B$. Each spin has magnetic moment $\\mu$, with energies $\\pm\\mu B$. Using the canonical ensemble, find:\n\n1. The partition function $Q_N$.\n2. The magnetization $M$.\n3. The susceptibility $\\chi$ in the high-temperature limit.',
    parts: [
      {
        id: 'hw4-9-a',
        label: '(a)',
        prompt:
          'Consider $N$ non-interacting spin $\\frac{1}{2}$ particles in a uniform magnetic field $B$. Each spin has magnetic moment $\\mu$, with energies $\\pm\\mu B$. Using the canonical ensemble, find the partition function $Q_N$.',
        asks: 'La función de partición Q_N = (2cosh(βμB))^N — el sistema de dos niveles del Problema 2 con el cero de energías en el punto medio.',
        approach:
          'Dos niveles ±μB (simétricos, gap 2μB): Q₁ = e^{βμB} + e^{−βμB} = 2cosh(βμB). Los espines están en sitios distintos (distinguibles) y no interactúan: potencia N, sin Gibbs.',
        steps: [
          {
            title: 'Paso 1 · Reconocer el sistema: es el de dos niveles, simetrizado',
            text:
              'Dos energías $\\pm\\mu B$ con gap $2\\mu B$: es EXACTAMENTE el Problema 2 con $\\varepsilon \\to 2\\mu B$ y el cero de energías en el punto medio. El espín ALINEADO con el campo tiene la energía baja $-\\mu B$ (su momento «baja la colina» del campo); el anti-alineado paga $+\\mu B$. La elección del cero es libre, y esta elección simétrica hará aparecer cosh — función par — en lugar de $1+e^{-\\beta\\varepsilon}$: mismo problema, vestido más elegante.',
          },
          {
            title: 'Paso 2 · Q₁: dos pesos de Boltzmann y un cosh',
            text:
              'La máquina canónica suma los pesos de ambos niveles:\n\n$$Q_1 = e^{-\\beta\\mu B} + e^{+\\beta\\mu B} = 2\\cosh(\\beta\\mu B).$$\n\nCompara con el $1 + e^{-\\beta\\varepsilon}$ del Problema 2: son la MISMA función corrida en $\\varepsilon/2$ — la forma simétrica que allí era un truco opcional aquí es el resultado natural.',
          },
          {
            title: 'Paso 3 · N espines: potencia N, sin factoriales',
            text:
              'Los $N$ espines están localizados en sitios distintos de la red: son DISTINGUIBLES, y sin interacción los pesos se factorizan igual que en el Problema 2:\n\n$$Q_N = Q_1^N = \\left(2\\cosh(\\beta\\mu B)\\right)^N.$$\n\nSin $1/N!$: el Gibbs es para partículas idénticas intercambiables (Problemas 1 y 6), no para momentos magnéticos anclados a sitios. Es el estándar del paramagneto de la Nota 28.',
          },
          {
            title: 'Paso 4 · Cheques de sanidad',
            text:
              'Si $B = 0$: $Q_N = 2^N$ — los $2^N$ estados de espín pesan igual, sin campo que rompa la simetría (el límite caliente del Problema 2, aquí disponible a cualquier temperatura). Si $\\beta\\mu B \\gg 1$: $Q_N \\approx e^{N\\beta\\mu B}$ — todos alineados. Y $Q_N$ es función PAR de $B$: la partición no distingue $+B$ de $-B$ — solo la magnetización (literal b) lo hará. Esa paridad de $Q$ con la imparidad futura de $M$ es el cheque estructural de que todo va bien.',
          },
        ],
        result: 'Q_N = \\left(2\\cosh(\\beta\\mu B)\\right)^N',
      },
      {
        id: 'hw4-9-b',
        label: '(b)',
        prompt: 'For the same system, find the magnetization $M$.',
        asks: 'La magnetización M = Nμ·tanh(βμB) — por derivada de la energía libre respecto al campo, o leyendo la diferencia de poblaciones alineadas.',
        approach:
          'El campo B es el parámetro externo que acopla: M = −∂F/∂B con F = −k_BT ln Q_N — la manija canónica «generalizada» (el trabajo magnético entra como −M dB). La derivada del logaritmo del cosh entrega la tanh, y la lectura física es diferencia de poblaciones.',
        steps: [
          {
            title: 'Paso 1 · El acople: la energía depende del campo, así que M es una derivada',
            text:
              'Como los niveles $\\pm\\mu B$ dependen de $B$, el campo es aquí lo que el volumen era para la presión: la perilla externa. La termodinámica magnética se escribe $dF = -S\\,dT - M\\,dB$ (a $N$ fijo), de modo que la magnetización es la respuesta conjugada al campo:\n\n$$M = -\\left(\\frac{\\partial F}{\\partial B}\\right)_T, \\qquad F = -Nk_BT\\,\\ln\\left(2\\cosh(\\beta\\mu B)\\right).$$\n\nLa estructura es idéntica a $P = -\\partial F/\\partial V$ del Problema 8 — solo cambia qué perilla se gira.',
          },
          {
            title: 'Paso 2 · Derivar: el cosh entrega la tanh',
            text:
              'Con $\\frac{d}{dx}\\ln\\cosh x = \\tanh x$ y la regla de la cadena ($x = \\beta\\mu B$, $\\partial x/\\partial B = \\beta\\mu$):\n\n$$M = Nk_BT\\cdot\\beta\\mu\\tanh(\\beta\\mu B) = N\\mu\\tanh(\\beta\\mu B).$$\n\nLimpio: $N$ momentos $\\mu$, cada uno con su alineación fraccionaria $\\tanh(\\beta\\mu B) \\in [-1,1]$. El $k_BT$ del prefijo cancela exactamente con el $\\beta$ del acople — esa cancelación deja a $N\\mu$ como escala natural de $M$.',
          },
          {
            title: 'Paso 3 · Leerlo como diferencia de poblaciones',
            text:
              'La tanh ES la diferencia de poblaciones. La probabilidad de estar alineado (energía $-\\mu B$) es $p_+ = e^{\\beta\\mu B}/2\\cosh(\\beta\\mu B)$ y la anti-alineado $p_- = e^{-\\beta\\mu B}/2\\cosh(\\beta\\mu B)$, así que\n\n$$p_+ - p_- = \\tanh(\\beta\\mu B), \\qquad M = N\\mu\\,(p_+ - p_-).$$\n\nCada espín aporta $+\\mu$ o $-\\mu$ según su orientación: la magnetización total es $N\\mu$ por el exceso de alineados. Es la misma lectura de poblaciones que la energía del Problema 2 — con orientaciones en vez de niveles.',
          },
          {
            title: 'Paso 4 · Los dos regímenes: saturación y respuesta lineal',
            text:
              'Si $\\beta\\mu B \\gg 1$ (frío o campo fuerte): $M \\to N\\mu$ — SATURACIÓN: todos alineados, y no se puede alinear más. Si $\\beta\\mu B \\ll 1$ (caliente o campo débil): $\\tanh x \\approx x$ y\n\n$$M \\approx \\frac{N\\mu^2 B}{k_BT}$$\n\n— respuesta LINEAL en $B$ con pendiente $\\propto 1/T$. Todo el juego del paramagneto es esta competición: el campo alinea (energía $\\sim\\mu B$), la temperatura desordena ($\\sim k_BT$), y el árbitro es el cociente $\\mu B/k_BT$.',
          },
          {
            title: 'Paso 5 · Cheques estructurales',
            text:
              'Dos gratis antes de pasar a $\\chi$: $M(-B) = -M(B)$ — impar, como exige la simetría (invertir el campo invierte la magnetización); y $M(T\\to\\infty) = 0$ — sin energía que ganar, ni un espín se alinea. Si tu derivada no cumple estas dos, hay un signo caído en alguna parte.',
          },
        ],
        result: 'M = N\\mu\\tanh(\\beta\\mu B) \\;\\xrightarrow[\\beta\\mu B\\,\\gg 1]{}\\; N\\mu \\;\\text{(saturación)}, \\qquad M \\approx \\frac{N\\mu^2 B}{k_BT} \\;(\\beta\\mu B \\ll 1)',
      },
      {
        id: 'hw4-9-c',
        label: '(c)',
        prompt: 'For the same system, find the susceptibility $\\chi$ in the high-temperature limit.',
        asks: 'La susceptibilidad χ = Nμ²/(k_BT) — la ley de Curie, con su régimen de validez explícito.',
        approach:
          'χ es la pendiente de la respuesta a campo débil: derivar M respecto a B y evaluar en B → 0 (donde la tanh es lineal). Después, enunciar la ley de Curie y su límite de validez — la parte conceptual del literal.',
        steps: [
          {
            title: 'Paso 1 · Qué es exactamente χ (y qué NO es)',
            text:
              'La susceptibilidad es la pendiente de la magnetización EN CAMPO DÉBIL:\n\n$$\\chi = \\left(\\frac{\\partial M}{\\partial B}\\right)_{B\\to 0,\\;T}.$$\n\nNo es la derivada a campo arbitrario (eso daría una función de $B$, no una propiedad del material). Por eso el enunciado dice high-temperature limit: alta temperatura $\\Leftrightarrow$ $\\mu B \\ll k_BT$ a los campos de laboratorio $\\Leftrightarrow$ régimen lineal.',
          },
          {
            title: 'Paso 2 · Derivar la tanh y evaluar',
            text:
              'De $M = N\\mu\\tanh(\\beta\\mu B)$:\n\n$$\\chi = \\frac{\\partial M}{\\partial B} = N\\mu\\cdot\\beta\\mu\\,\\mathrm{sech}^2(\\beta\\mu B) = \\frac{N\\mu^2}{k_BT}\\,\\mathrm{sech}^2(\\beta\\mu B) \\;\\xrightarrow[B\\to 0]{}\\; \\frac{N\\mu^2}{k_BT}.$$\n\nLa $\\mathrm{sech}^2$ es la derivada de la tanh: vale $1$ en el origen (campo débil: no estorba) y muere a campo fuerte (saturación: nada que responder). Dos físicas en una función.',
          },
          {
            title: 'Paso 3 · La ley de Curie',
            text:
              'El resultado\n\n$$\\chi = \\frac{N\\mu^2}{k_BT}$$\n\nes la **ley de Curie**: la susceptibilidad de espines locales cae como $1/T$. Lectura física: a más temperatura, más ruido que desalinea, y el mismo campo consigue MENOS magnetización. Y fíjate en la estructura $\\chi \\sim (\\text{momento})^2/(\\text{energía térmica})$: el cuadrado es la firma de una respuesta de SEGUNDO orden en el acople — primero el campo rompe la simetría $\\pm$, después el sistema responde.',
          },
          {
            title: 'Paso 4 · El límite de validez (lo que «high-temperature» paga)',
            text:
              'La divergencia $\\chi\\to\\infty$ cuando $T\\to 0$ NO es física: antes de llegar ahí el régimen lineal muere ($\\beta\\mu B \\ll 1$ se rompe para cualquier $B$ medible) y el sistema se satura ($M\\to N\\mu$, respuesta nula). La ley de Curie es una ley de ALTA temperatura — exactamente lo que el enunciado pide declarar. En el examen, enunciar el régimen de validez vale tanto como la fórmula.',
          },
          {
            title: 'Paso 5 · El contraste del curso: Curie vs Pauli (Nota 28)',
            text:
              'La Nota 28 cierra con la otra mitad del paramagnetismo: los electrones DE CONDUCCIÓN en un metal no son espines locales — son un gas de Fermi, y solo la fracción $\\sim k_BT/\\varepsilon_F$ cercana a la superficie de Fermi puede responder. Esa fracción mengua exactamente como crece $1/T$: el resultado es la $\\chi$ de Pauli, $\\approx 3n\\mu^2/2k_BT_F$, INDEPENDIENTE de la temperatura. Curie ($1/T$, localizados) contra Pauli (constante, itinerantes): el contraste es pregunta conceptual segura, y este problema es la mitad localizada de la historia.',
          },
        ],
        result: '\\chi = \\frac{N\\mu^2}{k_BT} \\;\\;\\text{(ley de Curie, válida para } \\mu B \\ll k_BT\\text{)}',
      },
    ],
    keyFormulas: [
      { label: 'La partición de N espines', latex: 'Q_N = \\left(2\\cosh(\\beta\\mu B)\\right)^N', note: 'Dos niveles simétricos; distinguibles; sin Gibbs.' },
      { label: 'La magnetización', latex: 'M = N\\mu\\tanh(\\beta\\mu B)', note: 'N momentos × diferencia de poblaciones.' },
      { label: 'La ley de Curie', latex: '\\chi = \\frac{N\\mu^2}{k_BT}', note: 'Alta T / campo débil; se corta por saturación a baja T.' },
      { label: 'El contraste de la Nota 28', latex: '\\chi_{\\text{Curie}} \\propto \\frac{1}{T} \\quad\\text{vs}\\quad \\chi_{\\text{Pauli}} \\approx \\text{const.}', note: 'Espines localizados vs gas de Fermi itinerante.' },
    ],
    commonMistakes: [
      'Evaluar χ a campo finito (dejando la sech²): la susceptibilidad es la pendiente en B = 0 — el enunciado «high-temperature» pide exactamente eso.',
      'Perder un μ por el camino: M lleva μ (un momento por espín) y χ lleva μ² (uno del momento, otro de la derivada respecto a B).',
      'Tomar la divergencia 1/T al pie de la letra: a baja T el sistema se satura y χ vuelve a cero — Curie es ley de alta temperatura y hay que decirlo.',
      'Meter 1/N!: los espines están en sitios distintos — distinguibles, como el Problema 2. El Gibbs es de partículas libres idénticas.',
    ],
    selfTest: [
      {
        q: '¿Por qué la χ de Curie no diverge realmente cuando T → 0?',
        a: 'Porque antes de llegar ahí el régimen lineal se rompe: con βμB ≳ 1 la tanh se satura (M → Nμ) y la respuesta a aumentar B es nula. La 1/T solo vale mientras μB ≪ k_BT.',
      },
      {
        q: '¿Cuál es el «gap» de este sistema comparado con el Problema 2 y dónde se nota?',
        a: '2μB (entre −μB y +μB). Se nota en que ambas particiones son la misma función con ε = 2μB y el cero corrido: $1 + e^{-\\beta 2\\mu B} = 2e^{-\\beta\\mu B}\\cosh(\\beta\\mu B)$.',
      },
      {
        q: '¿Qué cambiaría con espín 1 (tres niveles −μB, 0, +μB)?',
        a: 'La partición de una partícula: $Q_1 = 1 + 2\\cosh(\\beta\\mu B)$ — el nivel intermedio añade su peso 1. La máquina canónica no cambia en absoluto: misma coreografía, otro reparto de niveles.',
      },
    ],
    examTips: [
      'La escalera Q_N → M → χ es la misma estructura del Problema 2 y del 3: el profesor evalúa la MÁQUINA canónica con tres disfraces (dos niveles, oscilador, espines). Ensayarla como coreografía única.',
      'Enunciar SIEMPRE el régimen de validez de Curie («para μB ≪ k_BT»): es la mitad conceptual del literal (c) y lo que la evaluación de este HW destaca.',
      'El contraste Curie/Pauli (Nota 28) es material de pregunta corta: «¿por qué el metal no obedece Curie?» — porque sus electrones son un gas de Fermi y solo responde la franja de la superficie de Fermi.',
    ],
    links: [
      { label: 'Nota 28 · paramagnetismo', lessonId: 'sm-28' },
      { label: 'Nota 21 · problemas de espines', lessonId: 'sm-21' },
      { label: 'Nota 14 · la tabla de dos niveles', lessonId: 'sm-14' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // PROBLEMA 10 — Fermiones sin espín en caja 1D: Ξ, ⟨nₙ⟩ y ⟨N⟩
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'hw4-10',
    number: 10,
    title: 'Fermiones sin espín en una caja 1D — escribir la Fermi–Dirac desde la Ξ',
    tagline: 'Ξ = ∏ₙ(1+ze^{−βεₙ}) y ⟨nₙ⟩ = 1/(e^{β(εₙ−μ)}+1): cada nivel es un interruptor de dos posiciones que el gran canónico enciende solo.',
    difficulty: 1,
    topics: ['Gran canónico', 'Gas de Fermi', 'Fermi–Dirac', 'Caja 1D', 'Principio de Pauli'],
    statement:
      '**Problem 10.** Consider spinless non-interacting fermions in a 1D infinite potential well of length $L$. Single-particle energy levels are\n\n$$\\varepsilon_n = \\frac{\\pi^2\\hbar^2 n^2}{2mL^2}, \\; n = 1,2, \\dots$$\n\nUsing the grand canonical ensemble at temperature $T$ and chemical potential $\\mu$, write down:\n\n1. The grand canonical partition function $\\Xi$.\n2. The average occupation number $\\langle n_n \\rangle$ of level $n$.\n3. The expression for the average total particle number $\\langle N \\rangle$.',
    parts: [
      {
        id: 'hw4-10-a',
        label: '(a)',
        prompt:
          'Consider spinless non-interacting fermions in a 1D infinite potential well of length $L$, with single-particle energy levels $\\varepsilon_n = \\pi^2\\hbar^2 n^2/2mL^2$, $n = 1, 2, \\dots$. Using the grand canonical ensemble at temperature $T$ and chemical potential $\\mu$, write down the grand canonical partition function $\\Xi$.',
        asks: 'La gran partición Ξ = ∏ₙ(1 + ze^{−βεₙ}): el producto sobre niveles de la partición de un «interruptor» fermiónico de dos estados.',
        approach:
          'Fermiones sin espín: cada nivel admite nₙ = 0 o 1 (Pauli). El gran canónico de un nivel es 1 + ze^{−βεₙ} (dos estados: vacío u ocupado), y niveles independientes se multiplican: producto.',
        steps: [
          {
            title: 'Paso 1 · Un nivel fermiónico es un interruptor de dos posiciones',
            text:
              'El principio de Pauli dice que un estado cuántico de una partícula puede estar vacío u ocupado por UN fermión — nada más. Como los fermiones son SIN espín, cada nivel $n$ de la caja es UN estado (con espín 1/2 serían dos, uno por orientación — el enunciado lo excluye a propósito). El número de ocupación vive en $n_n \\in \\{0, 1\\}$. Esa coacción es toda la física del problema — compararla con los bosones (Paso 2) y con el gas clásico (Problema 6) da el mapa completo de las tres estadísticas.',
          },
          {
            title: 'Paso 2 · La suma de DOS términos (contra la geométrica de bosones)',
            text:
              'El peso gran canónico del estado «nivel $n$ con $n_n$ fermiones» es $(ze^{-\\beta\\varepsilon_n})^{n_n}$ — la fugacidad $z = e^{\\beta\\mu}$ cuenta partículas, como en el Problema 6. La partición del nivel es la suma sobre sus dos opciones:\n\n$$\\text{fermiones: } 1 + ze^{-\\beta\\varepsilon_n} \\qquad\\text{contra}\\qquad \\text{bosones: } \\frac{1}{1-ze^{-\\beta\\varepsilon_n}}.$$\n\nEl contraste lo es TODO: para bosones el nivel admite $0, 1, 2, \\dots$ y la suma es la geométrica infinita (la herramienta del Problema 3); para fermiones son dos términos y listo. El $+1$ contra el $1/(1-\\cdots)$: ahí viven el amontonamiento bosónico y la exclusión fermiónica.',
          },
          {
            title: 'Paso 3 · Niveles independientes: el producto',
            text:
              'Los niveles no interactúan, así que el estado de gran canónico total se distribuye como una lista de decisiones independientes por nivel — y estados independientes se multiplican:\n\n$$\\Xi = \\prod_{n=1}^{\\infty}\\left(1 + ze^{-\\beta\\varepsilon_n}\\right), \\qquad \\ln\\Xi = \\sum_{n=1}^{\\infty}\\ln\\left(1 + ze^{-\\beta\\varepsilon_n}\\right).$$\n\nLa forma con logaritmo es la operativa (todas las medias son derivadas de $\\ln\\Xi$) y es la que la teoría reutiliza: en 3D la suma se vuelve $\\int d\\varepsilon\\,g(\\varepsilon)\\ln(1+ze^{-\\beta\\varepsilon})$ (Nota 26). Aquí se queda como suma discreta — eso es exactamente lo que el problema quiere ver escrito.',
          },
          {
            title: 'Paso 4 · La etiqueta cualitativa del espectro 1D',
            text:
              'Los niveles $\\varepsilon_n \\propto n^2$ se ESPACIAN cada vez más ($\\Delta\\varepsilon \\propto n$): al contrario del espectro 3D (donde la degeneración crece y los niveles se apiñan por energía), en 1D la densidad de estados DECRECE con la energía ($\\rho(\\varepsilon)\\propto 1/\\sqrt{\\varepsilon}$). Es la etiqueta cualitativa que el título del problema anuncia. Y un bonus estructural: $z$ puede ser CUALQUIER positivo, porque $1 + ze^{-\\beta\\varepsilon} > 0$ siempre — no hay catástrofe tipo BEC para fermiones (los bosones exigen $z \\le 1$). Esa libertad de $\\mu > 0$ es la que permite el gas de Fermi degenerado.',
          },
        ],
        result: '\\Xi = \\prod_{n=1}^{\\infty}\\left(1 + z\\,e^{-\\beta\\varepsilon_n}\\right), \\qquad \\ln\\Xi = \\sum_{n=1}^{\\infty}\\ln\\left(1 + ze^{-\\beta\\varepsilon_n}\\right), \\qquad \\varepsilon_n = \\frac{\\pi^2\\hbar^2 n^2}{2mL^2}',
      },
      {
        id: 'hw4-10-b',
        label: '(b)',
        prompt: 'Write down the average occupation number $\\langle n_n \\rangle$ of level $n$.',
        asks: 'La ocupación media ⟨nₙ⟩ = 1/(e^{β(εₙ−μ)}+1) — la distribución de Fermi–Dirac del nivel n, acotada entre 0 y 1.',
        approach:
          'La cuenta directa: peso del estado ocupado dividido por el total del interruptor, ze^{−βεₙ}/(1+ze^{−βεₙ}); y luego el relevo z = e^{βμ} para escribirla en su forma canónica con μ explícito.',
        steps: [
          {
            title: 'Paso 1 · La cuenta directa del interruptor',
            text:
              'Para UN nivel con dos estados, la media de $n_n \\in \\{0,1\\}$ es simplemente la probabilidad del estado ocupado:\n\n$$\\langle n_n\\rangle = \\frac{ze^{-\\beta\\varepsilon_n}}{1 + ze^{-\\beta\\varepsilon_n}}.$$\n\n(El camino formal — derivar $\\ln\\Xi$ respecto a $\\varepsilon_n$ con $\\langle n_n\\rangle = -\\frac{1}{\\beta}\\frac{\\partial\\ln\\Xi}{\\partial\\varepsilon_n}$ — da lo mismo; la cuenta directa es más transparente y el examen la acepta encantado.)',
          },
          {
            title: 'Paso 2 · El relevo a la forma con μ (la firma de Tong)',
            text:
              'Con $z = e^{\\beta\\mu}$, divide numerador y denominador entre $ze^{-\\beta\\varepsilon_n}$ y usa $z^{-1} = e^{-\\beta\\mu}$:\n\n$$\\langle n_n\\rangle = \\frac{1}{e^{-\\beta\\mu}e^{\\beta\\varepsilon_n}+1} = \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}+1}.$$\n\nEsta es la **distribución de Fermi–Dirac**. El denominador se lee: «la distancia de $\\varepsilon_n$ a $\\mu$, medida en $k_BT$, exponenciada». El nivel en la energía química ($\\varepsilon_n = \\mu$) está medio lleno: $\\langle n_n\\rangle = 1/2$ — el punto medio de la ventana térmica.',
          },
          {
            title: 'Paso 3 · Los tres regímenes (el mapa de la Nota 18)',
            text:
              'Un solo objeto, tres comportamientos:\n\n**Degenerado** ($T\\to 0$): $\\langle n_n\\rangle \\to \\theta(\\mu - \\varepsilon_n)$ — un escalón perfecto: lleno debajo de $\\mu$, vacío encima. Es la «bola de Fermi» del gas degenerado. **Térmico** ($\\varepsilon_n - \\mu \\sim k_BT$): el escalón se suaviza en una ventana de ancho $\\sim k_BT$ centrada en $\\mu$ — los ÚNICOS fermiones que participan de la física a baja temperatura. **Clásico** ($ze^{-\\beta\\varepsilon_n} \\ll 1$, diluido): $\\langle n_n\\rangle \\approx ze^{-\\beta\\varepsilon_n}$ — Boltzmann puro, y con $\\langle n_n\\rangle \\ll 1$ el Pauli deja de importar: el gas clásico del Problema 6 recuperado.',
          },
          {
            title: 'Paso 4 · El techo de Pauli',
            text:
              'En todos los regímenes $0 \\le \\langle n_n\\rangle \\le 1$: el promedio JAMÁS excede 1, porque ningún estado individual puede. La saturación a 1 es la firma exclusiva de la estadística (bosones: sin techo; clásicos: Poisson sin límite). Si en algún cálculo te sale $\\langle n_n\\rangle > 1$, pusiste una geométrica donde iba un interruptor — el error más común de este tema.',
          },
        ],
        result: '\\langle n_n\\rangle = \\frac{ze^{-\\beta\\varepsilon_n}}{1+ze^{-\\beta\\varepsilon_n}} = \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}+1} \\in [0,1]',
      },
      {
        id: 'hw4-10-c',
        label: '(c)',
        prompt: 'Write down the expression for the average total particle number $\\langle N \\rangle$.',
        asks: 'La suma formal ⟨N⟩ = Σₙ⟨nₙ⟩ = Σₙ 1/(e^{β(εₙ−μ)}+1) — y su chequeo a T = 0: los primeros N niveles llenos.',
        approach:
          '⟨N⟩ = z ∂lnΞ/∂z reparte la derivada nivel por nivel: cada uno aporta exactamente su ⟨nₙ⟩. El resultado es una suma infinita que SE DEJA ESCRITA — el problema es formal — y se comprueba en el límite T = 0, que sí es un cálculo simple.',
        steps: [
          {
            title: 'Paso 1 · La derivada que cuenta partículas',
            text:
              'La manija gran canónica del Problema 7, ahora para fermiones:\n\n$$\\langle N\\rangle = z\\,\\frac{\\partial\\ln\\Xi}{\\partial z}.$$\n\nCon $\\ln\\Xi = \\sum_n\\ln(1+ze^{-\\beta\\varepsilon_n})$, la derivada entra en cada término como $ze^{-\\beta\\varepsilon_n}/(1+ze^{-\\beta\\varepsilon_n})$ — que es exactamente el $\\langle n_n\\rangle$ del literal (b). La manija NO podía dar otra cosa: derivar en $z$ es preguntar «¿cuántas partículas hay?» nivel por nivel.',
          },
          {
            title: 'Paso 2 · La suma formal (lo que el problema pide)',
            text:
              'Juntando:\n\n$$\\langle N\\rangle = \\sum_{n=1}^{\\infty}\\langle n_n\\rangle = \\sum_{n=1}^{\\infty}\\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}+1}.$$\n\nEsta suma ES la respuesta — no hay que «resolverla». Con $\\varepsilon_n \\propto n^2$ no cierra en funciones elementales a $T$ finita (en 3D se convierte en integral con $g(\\varepsilon)\\propto\\sqrt{\\varepsilon}$ y ahí nacen las fórmulas de la Nota 26; en 1D, $\\rho(\\varepsilon)\\propto\\varepsilon^{-1/2}$). El problema está etiquetado «qualitative + simple calculation»: escribir el objeto formal correcto ES el cálculo.',
          },
          {
            title: 'Paso 3 · El chequeo a T = 0 (el cálculo simple)',
            text:
              'Cuando $T\\to 0$, cada $\\langle n_n\\rangle$ se vuelve un escalón (literal b): lleno si $\\varepsilon_n < \\mu$, vacío si $\\varepsilon_n > \\mu$. Para acomodar exactamente $N$ fermiones sin espín hay que llenar los niveles $n = 1, 2, \\dots, N$ — el Pauli arroja a cada uno al siguiente peldaño libre. Eso fija la energía de Fermi:\n\n$$\\varepsilon_F = \\varepsilon_N = \\frac{\\pi^2\\hbar^2N^2}{2mL^2},$$\n\ny el estado fundamental suma los primeros $N$ niveles: $E_0 = \\sum_{n=1}^{N}\\varepsilon_n = \\frac{\\pi^2\\hbar^2}{2mL^2}\\,\\frac{N(N+1)(2N+1)}{6} \\approx \\frac{\\pi^2\\hbar^2N^3}{6mL^2}$ (con $\\sum_{n=1}^{N}n^2 = N(N+1)(2N+1)/6$). El crecimiento $\\propto N^3$ — y no $\\propto N$ — es la presión de degeneración asomando: los fermiones obligados a niveles altos pagan energía extra por EXISTIR. (Estrictamente $\\mu(T=0)$ puede estar en cualquier punto de $(\\varepsilon_N, \\varepsilon_{N+1})$; a efectos de los escalones, cualquier valor sirve y por convención se reporta $\\varepsilon_F$.)',
          },
          {
            title: 'Paso 4 · El cierre conceptual del set',
            text:
              'Este problema cierra el arco del gran canónico del HW4: gas clásico (Problemas 6–7: la Poisson y sus medias) contra gas fermiónico (aquí: interruptores con techo). Las fluctuaciones de $N$ quedan POR DEBAJO de la Poisson — la exclusión anti-correlaciona los niveles (si el nivel $n$ está ocupado, ese sitio ya no está disponible: tiradas NO independientes). Y la suma $\\sum_n\\langle n_n\\rangle$ es exactamente la receta con la que la Nota 26 construirá el gas de Fermi 3D: cambiar la caja 1D por el espacio de momentos y la suma por la integral. Este problema es el trampolín directo al HW5.',
          },
        ],
        result:
          '\\langle N\\rangle = \\sum_{n=1}^{\\infty}\\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}+1} \\;\\xrightarrow[T\\to 0]{}\\; N \\;\\text{(niveles } 1,\\dots,N\\text{ llenos)}, \\qquad \\varepsilon_F = \\frac{\\pi^2\\hbar^2N^2}{2mL^2}',
      },
    ],
    keyFormulas: [
      { label: 'El interruptor fermiónico', latex: '\\Xi_n = 1 + ze^{-\\beta\\varepsilon_n} \\;\\Rightarrow\\; \\Xi = \\prod_{n}\\Xi_n', note: 'Dos estados por nivel: el Pauli como serie truncada.' },
      { label: 'Fermi–Dirac', latex: '\\langle n_n\\rangle = \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}+1} \\le 1', note: 'El techo de Pauli: el promedio nunca pasa de 1.' },
      { label: 'El conteo total', latex: '\\langle N\\rangle = \\sum_{n}\\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}+1} = z\\,\\frac{\\partial\\ln\\Xi}{\\partial z}', note: 'La suma formal — y la manija que la produce.' },
      { label: 'El chequeo T = 0', latex: '\\varepsilon_F = \\frac{\\pi^2\\hbar^2N^2}{2mL^2}, \\qquad E_0 \\approx \\frac{\\pi^2\\hbar^2N^3}{6mL^2}', note: 'Crecimiento N³: la presión de degeneración asomando.' },
    ],
    tongNote:
      'La fugacidad hace de relevo elegante: $ze^{-\\beta\\varepsilon_n} = e^{-\\beta(\\varepsilon_n-\\mu)}$, de modo que la Fermi–Dirac se lee «$1$ dividido por $e^{\\text{distancia a }\\mu/k_BT}+1$» — toda la distribución es función de UNA variable: la distancia a la energía química medida en $k_BT$. Esa lectura es la que la Nota 26 reutiliza tal cual al pasar a 3D.',
    commonMistakes: [
      'Escribir la geométrica de bosones 1/(1−ze^{−βεₙ}): el Pauli corta la serie en el segundo término — el + y el producto son la respuesta.',
      'Añadir degeneración de espín g = 2: el enunciado dice SIN espín — un estado por nivel. (Con espín 1/2, cada nivel duplicaría su factor.)',
      'Sumar los Ξₙ en lugar de multiplicarlos: niveles independientes se MULTIPLICAN (la Ξ es un producto; el logaritmo es la suma).',
      'Intentar «cerrar» la suma de ⟨N⟩ a temperatura finita: no cierra en elementales — el problema pide la escritura formal, y forzarla hace perder tiempo.',
    ],
    selfTest: [
      {
        q: '¿Por qué para fermiones z puede ser mayor que 1 y para bosones no?',
        a: 'Porque $1 + ze^{-\\beta\\varepsilon} > 0$ para cualquier $z > 0$: el interruptor nunca diverge. Para bosones, $1 - ze^{-\\beta\\varepsilon}$ se anula si $z \\ge e^{\\beta\\varepsilon_{\\min}}$ — la geométrica explota, y esa cota es la frontera de la BEC.',
      },
      {
        q: '¿Cuánto vale ⟨nₙ⟩ si εₙ = μ exactamente? ¿Y si εₙ = μ + 3k_BT?',
        a: 'En εₙ = μ: exactamente 1/2 (el centro de la ventana). A 3k_BT por encima: $1/(e^3+1) \\approx 0.047$ — prácticamente vacío. La ventana térmica efectiva es de unos pocos k_BT.',
      },
      {
        q: '¿Cómo se recupera de aquí el gas clásico del Problema 6?',
        a: 'En el régimen diluido ze^{−βεₙ} ≪ 1: ⟨nₙ⟩ ≈ ze^{−βεₙ} (Boltzmann), el techo de Pauli deja de notarse, y las ocupaciones de niveles distintos se vuelven independientes — la lotería de Poisson.',
      },
    ],
    examTips: [
      'Este es el problema «formal writing» del set: lo que se evalúa es si sabes PRODUCIR los objetos gran canónicos (Ξ como producto, la Fermi–Dirac, la suma de ⟨N⟩) — no números.',
      'El contraste de las tres estadísticas en una línea (clásica: Poisson sin techo · bosones: geométrica · fermiones: interruptor) es la pregunta conceptual más probable de este bloque — tenerla lista de memoria.',
      'El chequeo a T = 0 (escalón, ε_F, E₀ ∝ N³) demuestra que entiendes lo que escribiste: dos líneas que valen un punto entero.',
    ],
    links: [
      { label: 'Nota 25 · gran canónico (repaso)', lessonId: 'sm-25' },
      { label: 'Nota 26 · el gas de Fermi', lessonId: 'sm-26' },
      { label: 'Nota 18 · MB, BE y FD', lessonId: 'sm-18' },
    ],
  },
]

export const HW4_SET: SmProblemSet = {
  id: 'hw4',
  kind: 'homework',
  label: 'Homework 4',
  title: 'El repaso de ensambles — microcanónico, canónico y gran canónico',
  subtitle: '10 problemas que barren la U2–U3 completa: la entropía microcanónica del gas ideal, los sistemas de dos niveles, el oscilador clásico y cuántico, las fluctuaciones 1/√N, la Poisson del gran canónico y la equivalencia de los tres ensambles.',
  date: 'Hand-out 12-10-2026 · Hand-in 28-10-2026',
  source: 'Enunciados de tarea del curso actual (Prof. Eduardo V. Ludena). El documento trae solo enunciados — las resoluciones completas son desarrollo didáctico de la plataforma sobre el material de las notas del curso.',
  coverage: 'Notas 13–17, 20, 21, 25, 26, 28',
  examWeight: 2,
  note: 'Los 10 son «show/derive/find» de resultados canónicos: el profesor evalúa la MÁQUINA (maximización/partición), no la fórmula final. Los problemas 4, 5 y 6 son los más sorprendentes para quien solo memoriza.',
  problems: HW4_PROBLEMS,
}
