// ════════════════════════════════════════════════════════════════════════════
// NOTA 21 — PROBLEMS ON QUANTUM STATISTICS (cuaderno de problemas)
// ════════════════════════════════════════════════════════════════════════════
// Clase manuscrita del 26-4-2025 (15 págs.; págs. 10, 14 y 15 en blanco) — la
// primera nota de EJERCICIOS del curso, ANTERIOR en fecha a la Nota 19
// (30-4-2025): cronología ≠ numeración, documentado en NOTES_INDEX. Contenido
// construido SOLO a partir de statistical-knowledge/notes/NOTA_21.md (C.1–C.11,
// lagunas de F y anexo de erratas). Decisiones de fidelidad: (i) los dos
// polinomios Ω^BE y las relaciones recuadradas se presentan TAL COMO el
// profesor los escribió y verificó (N=1→3, N=2→14 con el desglose 5+9); (ii)
// el conteo diagonal (bloque n₁=n₂) cuenta configuraciones ordenadas — el
// propio profesor anota «need a correction factor» sin desarrollarla: se
// aclara en UNA línea, marcado; (iii) el desliz de álgebra de la pág. 7
// (4NΣn = 2N³+N²) se cita en UNA línea: con el álgebra corregida, la versión
// /2! sin espín coincide exactamente con Ω^BE_odd — probable respuesta a la
// «Question» del propio profesor; (iv) el corte del Problema 2 en ln Ξ se
// conserva honesto: (b), (c), (d) quedan sin desarrollar.

import type { SmLesson } from '../types'

export const LESSON_21: SmLesson = {
  id: 'sm-21',
  nota: 'Nota 21',
  originalTitle: "Problems on Quantum Statistics",
  lote: 2,
  order: 14,
  title: "Cuaderno de estadísticas cuánticas: conteos con degeneración",
  tagline: "El primer cuaderno de problemas del curso: Ω^BE impar y par, triplete/singlete con espines α/β y la «density of states» nombrada y definida.",
  difficulty: 3,
  pages: 15,
  figure: 'counting',
  vignette:
    'Es la primera nota de EJERCICIOS del curso — un género propio (clase del 26-4-2025, ANTERIOR a la Nota 19 del 30-4: la numeración del profesor no sigue las fechas, se documenta sin interpretarla más). La nota ES la resolución en vivo de dos problemas, con tachones, dudas anotadas y una autocorrección visible — la clase como cuaderno de trabajo. El **Problema 1** es la generalización con degeneración de las tablas 9/6/3 de la Nota 18: dos partículas idénticas no interactuantes con espectro $\\varepsilon_n=n\\varepsilon$ y degeneración $(2n+1)$ por nivel, contadas a energía fija $E=N\\varepsilon$. El conteo exige una técnica nueva — **partir N en par/impar** para no contar dos veces cada par $\\{n,\\,N-n\\}$ — y desemboca en dos polinomios cerrados que el profesor verifica contra el caso mínimo antes de creérselos: $\\Omega^{BE}_{odd}(1)=3$ y $\\Omega^{BE}_{even}(2)=14$, este último con el desglose explícito $5+9$ y la enumeración de las funciones de onda UNA A UNA — el conteo abstracto hecho lista.\n\nDespués llega el espín: para fermiones, la función total antisimétrica se construye como producto espacio×espín — espacio antisimétrico × espín simétrico da el **triplete** (con los espines $\\alpha$, $\\beta$ de la mecánica cuántica, el cruce inter-asignaturas más directo del curso); espacio simétrico × espín antisimétrico da el **singlete**. Tres tripletes más un singlete explican el $\\Omega^{FD}=4\\,\\Omega^{BE}$ que el profesor escribe (con su anotación al margen: la degeneración de espín total es $(2s+1)^2=4$) — y su propia anotación «need a correction factor» sobre la diagonal registra el matiz de conteo que el cuaderno deja pendiente. Y el puente de ensambles: de la $\\Omega(N)$ microcanónica a la $Q$ canónica con el truco de derivar de la Nota 14p elevado a operador — $\\sum_NN^ne^{-\\lambda N}=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}$ — aplicado al polinomio y cortado honestamente al llegar las derivadas (la pág. 10 queda en blanco: posible continuación de clase no recibida).\n\nEl **Problema 2** («Another illustration») abre el formalismo general: partículas indistinguibles descritas por **números de ocupación** $\\{n_i\\}$ con tope $M$ por estado, en el ensemble gran canónico — la $\\Xi$ de la Nota 18 con el corte $M$ añadido, demostrada la suma truncada **por división larga** dibujada en el pizarrón. Y aquí aparece, NOMBRADA y definida por primera vez en el curso, la **«density of states»** $g(\\varepsilon)$ — «how many states are between $\\varepsilon$ and $\\varepsilon+d\\varepsilon$» — la pieza que faltaba desde la Nota 13p. La respuesta se corta en $\\ln\\Xi$: las partes (b), (c) y (d) — fluctuaciones, $\\langle n(\\varepsilon)\\rangle$ a $T=0$, y la recuperación de BE/FD/MB — quedan planteadas sin desarrollar (las distribuciones $\\langle n_k\\rangle$, el gran pendiente del Lote 1, están AHÍ puestas por primera vez… y siguen sin resolverse en el cuaderno).',
  setup: [
    'El sistema del Problema 1: dos partículas idénticas no interactuantes, $\\hat H\\Psi_m(1,2)=E_m\\Psi_m(1,2)$, con niveles $\\{E_n\\}$; la energía de cada partícula es $E_{n_1}=n_1\\varepsilon$ y «for every energy level $E_n$ there are $(2n+1)$ degenerate states» — el índice degenerado es $m_1=1,\\ldots,2n_1+1$.',
    'Las funciones de dos partículas simetrizadas: $\\Psi^{sym}_{n_1,n_2}(1,2)=\\frac1{\\sqrt2}\\left(\\psi^{(1)}_{n_1m_1}\\psi^{(2)}_{n_2m_2}+\\psi^{(1)}_{n_2m_2}\\psi^{(2)}_{n_1m_1}\\right)$, y la antisimétrica con el signo menos en el segundo término.',
    'La restricción de energía: sin interacción $E_n=n_1\\varepsilon+n_2\\varepsilon$ y la energía TOTAL es $E=N\\varepsilon$ ⇒ los pares de números cuánticos son $(n_1,n_2)=(n,\\,N-n)$ con $n=0,1,2,\\ldots$',
    'La técnica de paridad (pág. 2): N IMPAR ⇒ $n=0,1,\\ldots,\\frac{N-1}2$ ($n_1\\neq n_2$ siempre); N PAR ⇒ $n=0,1,\\ldots,\\frac N2$ (incluye la diagonal $n_1=n_2=N/2$) — el corte evita contar dos veces cada par $\\{n,N-n\\}$.',
    'El peso de cada par de niveles: si $m_1\\neq m_2$ hay $(2n_1+1)(2n_2+1)$ funciones $\\Psi_{m_1m_2}$ distintas — el producto de degeneraciones.',
    'El espín del fermión (espín ½): las funciones $\\alpha(1)\\alpha(2)$, $\\frac1{\\sqrt2}\\left[\\alpha(1)\\beta(2)+\\beta(1)\\alpha(2)\\right]$, $\\beta(1)\\beta(2)$ (simétricas — el TRIPLETE) y $\\frac1{\\sqrt2}\\left[\\alpha(1)\\beta(2)-\\beta(1)\\alpha(2)\\right]$ (antisimétrica — el SINGLETE); la anotación al margen: $g_s=(2s+1)=2$ por partícula, degeneración de espín total $(2s+1)(2\\bar s+1)=(2s+1)^2=4$.',
    'Las fórmulas de sumas de potencias que el cuaderno despliega completas: para N impar $\\sum_{n=0}^{(N-1)/2}n=\\frac18(N-1)(N+1)$, $\\sum n^2=\\frac1{24}N(N-1)(N+1)$; para N par $\\sum_{n=0}^{N/2}n=\\frac{N^2}8+\\frac N4$, $\\sum n^2=\\frac{N^3}{24}+\\frac{N^2}8+\\frac N{12}$; para la suma completa $\\sum_0^Nn=\\frac{N^2}2+\\frac N2$, $\\sum_0^Nn^2=\\frac13N^3+\\frac12N^2+\\frac16N$.',
    'El truco de derivar (de la Nota 14p, elevado a operador): con $\\lambda=\\beta\\varepsilon$ y $x=e^{-\\lambda}$, $\\sum_{N=0}^{\\infty}e^{-\\lambda N}=\\frac1{1-x}$ y \n$$\\sum_{N=0}^{\\infty}N^n e^{-\\lambda N}=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}$$',
    'El sistema del Problema 2: estados de UNA partícula etiquetados por $i$ con energía $\\varepsilon_i$ (degenerados si el espín no es nulo); cada estado multipartícula ↔ un conjunto de números de ocupación $\\{n_i\\}$ con $n_i=0,\\ldots,M$; $E=\\sum_in_i\\varepsilon_i$ y $N=\\sum_in_i$; con $\\varepsilon_i=\\frac{|\\vec p_i|^2}{2m}$ y espacio de dimensión $d\\ge3$. Definiciones al margen: $g_s=(2s+1)$ y la **density of states** $g(\\varepsilon)$ — «how many states are between $\\varepsilon$ and $\\varepsilon+d\\varepsilon$».',
  ],
  derivation: {
    intro:
      'La cadena del cuaderno en dos problemas: primero el conteo explícito — la paridad para no repetir pares, la suma con degeneraciones $(2n+1)(2(N-n)+1)$, las fórmulas de $\\sum n$ y $\\sum n^2$, los dos polinomios $\\Omega^{BE}$ con sus verificaciones mínimas (3 y 14) y la enumeración de las funciones una a una; después el espín — triplete y singlete como producto espacio×espín, el $\\Omega^{FD}=4\\Omega^{BE}$, la $\\Omega^{MB}$ con su «Question» y las relaciones recuadradas entre las tres; luego el paso de $\\Omega(N)$ a $Q$ con el truco de derivar (cortado en la pág. 10); y el Problema 2 — la $\\Xi$ por ocupaciones con tope $M$, la suma truncada por división larga, y $\\ln\\Xi$ como integral sobre la densidad de estados (cortado en la parte (a)).',
    steps: [
      {
        title: 'El Problema 1: montaje del conteo',
        text: 'Dos partículas idénticas, niveles $\\varepsilon_n=n\\varepsilon$ con degeneración $(2n+1)$: para el nivel $n$ hay $m=1,\\ldots,2n+1$ estados de una partícula (n=0 → 1 estado; n=1 → 3; n=2 → 5…). A energía TOTAL fija $E=N\\varepsilon$, los pares de números cuánticos compatibles son $(n_1,n_2)=(n,\\,N-n)$: el problema es contar, para cada par de niveles, cuántas funciones de dos partículas simetrizadas existen. QUÉ se hace: fijar el marco del conteo. POR QUÉ así: la energía fija es la situación microcanónica — aquí se cuenta $\\Omega(E)$, no se promedia.',
      },
      {
        title: 'La paridad: partir N sin contar dos veces',
        text: 'El par $(n,N-n)$ y el $(N-n,n)$ son la MISMA pareja de niveles — recorrer $n$ de 0 a N contaría cada uno dos veces. La técnica del cuaderno (pág. 2): **N impar** ⇒ $n=0,1,\\ldots,\\frac{N-1}2$ (el corte excluye el reflejo: $n_1\\neq n_2$ siempre); **N par** ⇒ $n=0,1,\\ldots,\\frac N2$ (el corte llega justo hasta el punto fijo $n=N/2$, la diagonal $n_1=n_2$ — que se cuenta UNA vez). «There are $(N-1)/2$ terms counting from $n=1$. We add another one for $n=0$» — el cuidado con el término $n=0$ que las fórmulas de sumas necesitan.',
      },
      {
        title: 'Ω^BE para N impar: la suma y los polinomios',
        text: 'Para bosones, cada par de niveles $\\{n,N-n\\}$ aporta $(2n+1)(2(N-n)+1)$ funciones simétricas:\n$$\\Omega^{BE}_{odd}(E)=\\sum_{n=0}^{(N-1)/2}(2n+1)(2(N-n)+1)=\\sum_{n=0}^{(N-1)/2}\\left[4n(N-n)+2n+2(N-n)+1\\right]$$\nLa reagrupación del cuaderno — $4n(N-n)=4Nn-4n^2$ y $2n+2(N-n)=2N$ constante:\n$$\\Omega^{BE}_{odd}=4N\\sum n-4\\sum n^2+(2N+1)\\sum1$$\ncon las fórmulas de la pág. 2: $\\sum n=\\frac18(N-1)(N+1)$, $\\sum n^2=\\frac1{24}N(N-1)(N+1)$, $\\sum1=\\frac{N+1}2$. Sustituyendo y simplificando (el álgebra completa, paso a paso en el cuaderno):\n$$\\boxed{\\Omega^{BE}_{odd}(E)=\\frac13N^3+N^2+\\frac76N+\\frac12}$$\nQUÉ produce: el primer polinomio cerrado del curso para un conteo con degeneración.',
      },
      {
        title: 'Verificación N = 1: el 3',
        text: 'El patrón del profesor — «probar la fórmula en el caso más pequeño antes de creérsela»: $\\Omega^{BE}_{odd}(1)=\\frac13+1+\\frac76+\\frac12=\\frac{2+6+7+3}{6}=\\frac{18}6=3$. Y el conteo directo: con $E=\\varepsilon$, el único par es $(n_1,n_2)=(0,1)$ — nivel 0 con 1 estado, nivel 1 con 3 — y el cuaderno dibuja la tabla de 3 columnas ($\\epsilon,0,0$ / $0,\\epsilon,0$ / $0,0,\\epsilon$): «three degenerate states for $n_2=1$ when $n_1=0$» — $1\\times3=3$ ✓. La fórmula y el tablero coinciden.',
      },
      {
        title: 'Ω^BE para N par y la verificación N = 2: el 14',
        text: 'La misma suma con el corte en $N/2$ (diagonal incluida): $\\Omega^{BE}_{even}=4N\\sum_{0}^{N/2}n-4\\sum_{0}^{N/2}n^2+(2N+1)\\sum_{0}^{N/2}1$, con $\\sum n=\\frac{N^2}8+\\frac N4$, $\\sum n^2=\\frac{N^3}{24}+\\frac{N^2}8+\\frac N{12}$, $\\sum1=\\frac N2+1$. El resultado:\n$$\\boxed{\\Omega^{BE}_{even}(E)=\\frac13N^3+\\frac32N^2+\\frac{13}6N+1}$$\nVerificación N=2: $\\frac83+6+\\frac{13}3+1=\\frac{8+18+13+3}{3}=\\frac{42}3=14$ — con el desglose: el par $(0,2)$ aporta $g_0g_2=1\\times5=5$; el par diagonal $(1,1)$ aporta $3\\times3=9$ (configuraciones ordenadas $(m_1,m_2)$); total $5+9=14$ ✓. (El conteo diagonal usa pares ordenados — el matiz que la anotación «need a correction factor» de la pág. 8 deja registrado: ver pistas.)',
      },
      {
        title: 'Las funciones de onda, una a una',
        text: 'El cuaderno no se queda en el número: para N=2 enumera las funciones bosónicas disponibles. El bloque $(n_1=0,m_1=1)\\times(n_2=2,m_2=1..5)$: 5 funciones $\\Psi^{sym}$ (una por cada $m_2$). El bloque $(1,1)$: las 9 combinaciones $\\psi^{(1)}_{1,m_1}\\psi^{(2)}_{1,m_2}$ con $m_1,m_2\\in\\{1,2,3\\}$, listadas por bloques de $m_1$. La lección metodológica: el conteo abstracto hecho LISTA explícita — si el polinomio y la lista no coinciden, algo está mal (y aquí coinciden: $5+9=14$).',
      },
      {
        title: 'Triplete y singlete: la función total antisimétrica',
        text: 'Para FERMIONES la función TOTAL (espacio×espín) debe ser antisimétrica. El cuaderno la construye con los espines $\\alpha$, $\\beta$: espacio antisimétrico × espín simétrico,\n$$\\Psi^{ant}_m(1,2)=\\frac1{\\sqrt2}\\left(\\psi^{(1)}_{n_1m_1}\\psi^{(2)}_{n_2m_2}-\\psi^{(1)}_{n_2m_2}\\psi^{(2)}_{n_1m_1}\\right)\\times\\begin{cases}\\alpha(1)\\alpha(2)\\\\[2pt]\\frac1{\\sqrt2}\\left[\\alpha(1)\\beta(2)+\\beta(1)\\alpha(2)\\right]\\\\[2pt]\\beta(1)\\beta(2)\\end{cases}$$\n«These wf are antisymmetric because they are the product of an antisymmetric space function times a symmetric spin function. These wf form a **Triplet**». Y el singlete: espacio simétrico × espín antisimétrico, $\\frac1{\\sqrt2}\\left(\\psi\\psi+\\psi\\psi\\right)\\times\\frac1{\\sqrt2}\\left[\\alpha(1)\\beta(2)-\\beta(1)\\alpha(2)\\right]$. El cruce directo con la mecánica cuántica (Griffiths §5.1: la misma estructura del helio).',
      },
      {
        title: 'Ω^FD = 4 Ω^BE: la degeneración de espín',
        text: '«For Fermions we also differentiate between N even and N odd. But in each case, there are 4 possibilities due to spin. So»\n$$\\Omega^{FD}_{odd}=4\\,\\Omega^{BE}_{odd}\\qquad\\Omega^{FD}_{even}=4\\,\\Omega^{BE}_{even}$$\nEl porqué, en la anotación al margen: «The degeneracy for $s=1/2$ is $g_s=(2s+1)=2$. The total spin degeneracy is $(2s+1)(2\\bar s+1)=(2s+1)^2=4$» — los 4 estados de espín total (3 del triplete + 1 del singlete) multiplican cada configuración espacial antisimetrizable. (El factor 4 es exacto cuando $m_1\\neq m_2$; sobre la diagonal $n_1=n_2$, $m_1=m_2$ solo el singlete sobrevive — el «need a correction factor» de la pág. 8: aclarado en pistas, sin atribuirlo al profesor más allá de su propia anotación.)',
      },
      {
        title: 'Ω^MB, la «Question» y las relaciones recuadradas',
        text: 'Para partículas DISTINGUIIBLES (distribución MB) el cuaderno escribe la suma completa con el espín y el $2!$:\n$$\\Omega^{MB}=\\frac{(2s+1)^2}{2!}\\sum_{n=0}^{N}(2n+1)(2(N-n)+1)=(2S+1)^2\\left\\{\\frac13N^3+\\frac{N^2}2+\\frac76N+\\frac12\\right\\}$$\n«already divided by 2» — con un desliz de álgebra en el paso intermedio ($4N\\sum n=2N^3+N^2$; el álgebra directa da $2N^3+2N^2$ — con la corrección, la versión $/2!$ sin espín coincide EXACTAMENTE con $\\Omega^{BE}_{odd}$: probablemente la respuesta a la Question, oculta por el desliz; errata registrada). Y la autocorrección visible del profesor: «Question: does the $\\Omega^{MB}$ for even and odd satisfy the BE distribution?» — con la tabla $\\binom{0\\ 2}{1\\ 1}$ de los pares de N=2 y la anotación «**need a correction factor**» (el caso diagonal (1,1) es el que la exige). Las relaciones, RECUADRADAS en la pág. 8:\n$$\\Omega^{BE}_{even}=\\Omega^{BE}_{odd}+\\frac12(N+1)(N+1)\\qquad\\Omega^{MB}=\\Omega^{BE}_{even}-\\frac12(N+1)^2-\\frac{N^2}2$$\n— las tres estadísticas medidas unas contra otras: el conteo como correcciones sucesivas.',
      },
      {
        title: 'De Ω(N) a Q: el truco de derivar',
        text: '«How to go from a microcanonical distribution $\\Omega(E)\\equiv\\Omega(N)$ to the Canonical partition function»: $Q(V,T)=\\sum_{N=0}^{\\infty}\\Omega(N)\\,e^{-N\\beta\\varepsilon}$. Con $\\lambda=\\beta\\varepsilon$: la suma de potencias se genera derivando la serie geométrica (el truco de la Nota 14p, elevado a potencia $n$-ésima):\n$$\\sum_{N=0}^{\\infty}N^ne^{-\\lambda N}=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}$$\nAplicado al polinomio par (el cuaderno usa el «even» para todo N — simplificación registrada):\n$$Q^{BE}(V,T)=\\frac13\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^3\\frac1{1-e^{-\\lambda}}+\\frac32\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^2\\frac1{1-e^{-\\lambda}}+\\frac{13}6\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)\\frac1{1-e^{-\\lambda}}+\\frac1{1-e^{-\\lambda}}$$\n**Y la nota corta aquí**: las derivadas no se evalúan; la pág. 10 está en blanco — el hueco documentado del cuaderno (posible continuación de clase no recibida), que las pistas completan como trabajo guiado.',
      },
      {
        title: 'El Problema 2: ocupaciones con tope M',
        text: '«Another illustration»: sistema de partículas indistinguibles especificado por números de ocupación $\\{n_i\\}$ con $n_i=0,\\ldots,M$ («in general M is infinite»). El enunciado, por partes: (a) con el ensemble GRAN canónico, hallar $P$, $\\langle N\\rangle$ y $U=\\langle E\\rangle$; (b) la probabilidad $P_i(n_i)$ de hallar $n_i$ partículas en el estado $i$ y su fluctuación $(\\Delta n_i)^2$; (c) la ocupación media $\\langle n(\\varepsilon)\\rangle$ y su valor a $T=0$; (d) «How, if at all, can we recover from this model the thermodynamics of particles obeying the Bose-Einstein, Fermi-Dirac and Maxwell-Boltzmann statistics?». Las representaciones inmediatas: $E=\\sum_in_i\\varepsilon_i\\equiv E_{\\{n_i\\}}$ y $N=\\sum_in_i$ — energía y número como sumas sobre ocupaciones.',
      },
      {
        title: 'Ξ, la división larga y la densidad de estados',
        text: 'La gran canónica se factoriza estado a estado (la restricción $\\sum n_i=N$ se disuelve en el exponente con $\\mu$):\n$$\\Xi(V,T,\\mu)=\\sum_{\\{n_i\\}}e^{-\\beta\\sum_in_i(\\varepsilon_i-\\mu)}=\\prod_{i=1}^{\\infty}\\ \\sum_{n_i=0}^{M}e^{-\\beta n_i(\\varepsilon_i-\\mu)}$$\nCon $q_i=e^{-\\beta(\\varepsilon_i-\\mu)}$, la suma truncada — demostrada por el profesor **por división larga** (el algoritmo dibujado, pág. 13): $\\frac{q_i^{M+1}}{1-q_i}=\\sum_{m_i=M+1}^{\\infty}q^{m_i}$, luego\n$$\\sum_{n_i=0}^{M}q_i^{\\,n_i}=\\frac{1-q_i^{M+1}}{1-q_i}\\qquad\\Rightarrow\\qquad\\ln\\Xi=\\sum_i\\ln\\frac{1-q_i^{M+1}}{1-q_i}$$\nY el paso al continuo «when the energy levels are closely distributed» — con las definiciones al margen ($g_s=2s+1$; $g(\\varepsilon)$ la **density of states**):\n$$\\ln\\Xi(V,T,\\mu)\\cong g_s\\int_0^{\\infty}d\\varepsilon\\ g(\\varepsilon)\\ \\ln\\left(\\frac{1-q(\\varepsilon)^{M+1}}{1-q(\\varepsilon)}\\right)$$\n**La respuesta se corta aquí**: (b), (c) y (d) quedan sin desarrollar (págs. 14–15 en blanco) — el cuaderno entrega la maquinaria y deja el resto como contrato abierto.',
      },
    ],
  },
  keyResults: [
    { label: 'Ω^BE impar (recuadrado)', latex: '\\Omega^{BE}_{odd}(E)=\\frac13N^3+N^2+\\frac76N+\\frac12', note: 'Págs. 2–3; verificado N=1 → 3 contra la tabla de 3 columnas (el par (0,1) con degeneraciones 1×3).' },
    { label: 'Ω^BE par (recuadrado)', latex: '\\Omega^{BE}_{even}(E)=\\frac13N^3+\\frac32N^2+\\frac{13}6N+1', note: 'Pág. 4; verificado N=2 → 14 con el desglose (0,2): 1×5=5 más el bloque diagonal (1,1): 3×3=9.' },
    { label: 'La degeneración de espín', latex: '\\Omega^{FD}_{odd}=4\\,\\Omega^{BE}_{odd},\\qquad\\Omega^{FD}_{even}=4\\,\\Omega^{BE}_{even}', note: 'Pág. 6: 3 tripletes + 1 singlete por configuración — $g_s^{\\text{total}}=(2s+1)^2=4$; exacto para m₁≠m₂ (la diagonal pide el «correction factor»).' },
    { label: 'Ω^MB con espín y 2!', latex: '\\Omega^{MB}=(2S+1)^2\\left\\{\\frac13N^3+\\frac{N^2}2+\\frac76N+\\frac12\\right\\}', note: 'Pág. 7, «already divided by 2» — con el desliz de álgebra registrado: corregido, coincide con Ω^BE_odd (la probable respuesta a la «Question»).' },
    { label: 'Las relaciones recuadradas', latex: '\\Omega^{BE}_{even}=\\Omega^{BE}_{odd}+\\frac12(N+1)^2,\\qquad\\Omega^{MB}=\\Omega^{BE}_{even}-\\frac12(N+1)^2-\\frac{N^2}2', note: 'Pág. 8: las tres estadísticas medidas unas contra otras — el conteo como correcciones sucesivas.' },
    { label: 'El truco de derivar', latex: '\\sum_{N=0}^{\\infty}N^ne^{-\\lambda N}=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}', note: 'Pág. 9: la serie geométrica como función GENERADORA de las sumas de potencias (el truco de 14p, operador).' },
    { label: 'La suma truncada', latex: '\\sum_{n=0}^{M}q^n=\\frac{1-q^{M+1}}{1-q}\\quad\\text{(por división larga)}', note: 'Pág. 13: M=1 → 1+q (FD); M→∞ → 1/(1−q) (BE) — el tope M interpola las estadísticas.' },
    { label: 'ln Ξ con densidad de estados', latex: '\\ln\\Xi\\cong g_s\\int_0^{\\infty}d\\varepsilon\\ g(\\varepsilon)\\ln\\frac{1-q(\\varepsilon)^{M+1}}{1-q(\\varepsilon)},\\qquad q(\\varepsilon)=e^{-\\beta(\\varepsilon-\\mu)}', note: 'Pág. 13: g(ε) NOMBRADA y definida por primera vez («density of states») — la respuesta se corta aquí; (b), (c), (d) sin desarrollar.' },
  ],
  hints: [
    {
      id: 'h21-1',
      kind: 'reconocimiento',
      title: 'Por qué partir N en par e impar',
      text: 'La técnica nueva del cuaderno, antes de cualquier fórmula: la energía total fija $E=N\\varepsilon$ obliga a contar pares $(n_1,n_2)$ con $n_1+n_2=N$ — y el par $\\{n,N-n\\}$ es el mismo contado desde cualquiera de sus dos lados. La paridad organiza el corte.',
      application: {
        steps: [
          { title: 'El reflejo del conteo', text: 'Recorrer $n$ de 0 a N genera cada pareja dos veces: $(n,N-n)$ y $(N-n,n)$. Hay que recorrer solo «media tabla» — el problema es dónde cortar exactamente.' },
          { title: 'N impar: corte limpio', text: 'Con $n=0,\\ldots,\\frac{N-1}2$ ningún par coincide con su reflejo ($n=N-n$ exigiría $N=2n$ par): todas las parejas son «cruzadas» y el corte es exacto.' },
          { title: 'N par: la diagonal', text: 'El reflejo tiene un punto fijo: $n=N/2$ (la pareja diagonal $n_1=n_2$). El corte $n=0,\\ldots,\\frac N2$ la incluye UNA vez — y la diagonal es justamente donde el conteo fino (bosones en el mismo nivel, Pauli, el «correction factor») vive. La paridad no es un truco algebraico: es la estructura del problema.' },
        ],
      },
    },
    {
      id: 'h21-2',
      kind: 'tecnica',
      title: 'Desplegar las fórmulas de sumas sin perder un término',
      text: 'El cuaderno despliega el álgebra completa: cada $\\sum n$ y $\\sum n^2$ con sus límites y la nota de conteo de términos («There are $N/2$ terms from 1 to $N/2$. We add one more for $n=0$»). El error típico es de contabilidad, no de física.',
      application: {
        steps: [
          { title: 'Las fórmulas estándar', text: 'De $\\sum_{1}^{p}n=\\frac{p(p+1)}2$ y $\\sum_1^pn^2=\\frac{p(p+1)(2p+1)}6$ con $p=\\frac{N-1}2$ o $p=\\frac N2$ — y $\\sum_{n=0}^{p}1=p+1$ (¡el $+1$ del $n=0$!): impar $\\to\\frac{N+1}2$; par $\\to\\frac N2+1$.' },
          { title: 'La reagrupación clave', text: '$(2n+1)(2(N-n)+1)=4Nn-4n^2+(2N+1)$ — el término $2n+2(N-n)=2N$ NO depende de $n$: la suma se parte en tres sumas estándar, exactamente como el cuaderno lo hace.' },
          { title: 'Verifica con N=1 y N=2', text: 'El control del profesor: impar en N=1 → $\\frac13+1+\\frac76+\\frac12=\\frac{18}6=3$ ✓; par en N=2 → $\\frac83+6+\\frac{13}3+1=\\frac{42}3=14$ ✓. Si tu polinomio no pasa estos dos tests, el error está en un límite de suma — casi siempre el $n=0$ contado de más o de menos.' },
        ],
      },
    },
    {
      id: 'h21-3',
      kind: 'verificacion',
      title: 'Los casos de control: 3, 14 — y luego 22 y 55',
      text: 'El método del cuaderno (verificar en el caso más pequeño) se extiende naturalmente: N=3 (impar) y N=4 (par) son el siguiente peldaño — el examen de la técnica antes de confiar en la fórmula general.',
      application: {
        steps: [
          { title: 'N=3 por enumeración', text: 'Pares $(0,3)$, $(1,2)$ (y sus reflejos): $(0,3)$ aporta $1\\times7=7$; $(1,2)$ aporta $3\\times5=15$; total $\\Omega^{BE}_{odd}(3)=22$ por conteo directo.' },
          { title: 'N=3 por el polinomio', text: '$\\frac{27}3+9+\\frac76\\cdot3+\\frac12=9+9+\\frac72+\\frac12=9+9+4=22$ ✓ — polinomio y enumeración coinciden: la fórmula impar es exacta (no hay diagonal).' },
          { title: 'N=4 y la lección de la diagonal', text: 'Pares $(0,4)$: $1\\times9=9$; $(1,3)$: $3\\times7=21$; $(2,2)$: $5\\times5=25$ (ordenadas); total $55$. El polinomio par: $\\frac{64}3+24+\\frac{52}6+1=21.3+24+8.67+1=55$ ✓ — el conteo del cuaderno (con la diagonal ordenada) y el polinomio van de la mano: el matiz multiset (la diagonal) es lo que la anotación «need a correction factor» deja registrado.' },
        ],
      },
    },
    {
      id: 'h21-4',
      kind: 'tecnica',
      title: 'Triplete y singlete: el producto espacio × espín',
      text: 'La construcción de la pág. 5 es el cruce más directo del curso con la mecánica cuántica (Griffiths §5.1 — el helio): la antisimetría TOTAL se puede repartir entre espacio y espín de dos maneras.',
      application: {
        steps: [
          { title: 'Las dos maneras', text: 'Espacio ANTISIMÉTRICO × espín SIMÉTRICO = antisimétrica total ✓ (el triplete: $\\alpha\\alpha$, $\\frac{\\alpha\\beta+\\beta\\alpha}{\\sqrt2}$, $\\beta\\beta$); espacio SIMÉTRICO × espín ANTISIMÉTRICO = antisimétrica total ✓ (el singlete: $\\frac{\\alpha\\beta-\\beta\\alpha}{\\sqrt2}$).' },
          { title: 'La cuenta 3+1=4', text: 'Tres funciones de espín simétricas y una antisimétrica: por cada configuración espacial conveniente hay 4 funciones totales antisimétricas — el $\\times4$ de $\\Omega^{FD}=4\\Omega^{BE}$. La anotación del margen lo dice en fórmula: $(2s+1)(2\\bar s+1)=(2s+1)^2=4$ para $s=1/2$.' },
          { title: 'El matiz de la diagonal', text: 'La cuenta 3+1 exige que el producto espacial sea antisimetrizable con DOS estados distintos ($m_1\\neq m_2$): en la diagonal $m_1=m_2$ el espacio antisimétrico se anula ($\\psi_m\\psi_m-\\psi_m\\psi_m=0$) y solo el SINGLETE sobrevive (espacio simétrico $\\psi_m\\psi_m$). Ahí el $\\times4$ sobreconta — la anotación «need a correction factor» del propio profesor, desarrollada aquí como aclaración y no como contenido suyo.' },
        ],
      },
    },
    {
      id: 'h21-5',
      kind: 'interpretacion',
      title: 'Las relaciones entre las Ω como correcciones de conteo',
        text: 'Las dos relaciones recuadradas de la pág. 8 se leen mejor al revés: dicen CUÁNTO corrige cada estadística a la anterior — el mismo conteo visto desde tres reglas.',
      application: {
        steps: [
          { title: 'even = odd + ½(N+1)²', text: 'Pasar de N impar a N par AGREGA el bloque diagonal $(N/2,N/2)$ con degeneración $(N+1)^2$... y la fórmula lo registra por la mitad: $\\frac12(N+1)^2$ — el rastro del conteo ordenado de la diagonal (la mitad de $g^2$), coherente con cómo el cuaderno construyó el polinomio par.' },
          { title: 'MB = even − ½(N+1)² − N²/2', text: 'La MB con espín y $2!$ queda por DEBAJO de la BE par: se restan la diagonal (que MB no acumula igual) y el exceso de parejas cruzadas — dos correcciones con nombres físicos: la exclusión de acumulación y la indistinguibilidad.' },
          { title: 'El mensaje', text: 'Las tres estadísticas no son tres mundos: son UN conteo con dos interruptores (¿se pueden repetir niveles? ¿se distinguen las partículas?). Las diferencias de polinomios SON los interruptores hechos aritmética — y el criterio «niveles ≫ N» de las Notas 18/19 es lo que las vuelve despreciables a baja densidad.' },
        ],
      },
    },
    {
      id: 'h21-6',
      kind: 'tecnica',
      title: 'El truco de derivar, evaluado: el hueco de la pág. 10',
      text: 'El cuaderno deja el operador $\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n$ sin evaluar — el hueco documentado. Su evaluación es trabajo guiado de plataforma (así marcado), y es un entrenamiento limpio de derivación bajo la suma.',
      application: {
        steps: [
          { title: 'n = 0 y n = 1', text: 'Con $x=e^{-\\lambda}$: $D_0=\\frac1{1-x}$. Para $D_1=-\\frac{\\partial}{\\partial\\lambda}\\frac1{1-x}$, la cadena ($\\frac{dx}{d\\lambda}=-x$) entrega $-\\frac{d}{dx}\\left(\\frac1{1-x}\\right)\\cdot\\frac{dx}{d\\lambda}=\\frac{1}{(1-x)^2}\\cdot(-x)\\cdot(-1)=\\frac{x}{(1-x)^2}$ — y verificación por serie: $\\sum Nx^N=x+2x^2+3x^3+\\cdots=\\frac{x}{(1-x)^2}$ ✓.' },
          { title: 'n = 2 y n = 3', text: 'Iterando con la cadena: $D_2=\\frac{x(1+x)}{(1-x)^3}$ (verificar: $\\sum N^2x^N=x+4x^2+9x^3+\\cdots$ ✓) y $D_3=\\frac{x(1+4x+x^2)}{(1-x)^4}$ (verificar: $x+8x^2+27x^3+\\cdots$ ✓) — la escalera completa del generador.' },
          { title: 'La Q^BE completa', text: 'Con el polinomio par: $Q^{BE}=\\frac13D_3+\\frac32D_2+\\frac{13}6D_1+D_0$ — todo en potencias de $x=e^{-\\beta\\varepsilon}$, la «temperatura» adimensional del problema. La pág. 10 en blanco queda así convertida en el mejor ejercicio del cuaderno (ver ejercicios).' },
        ],
      },
    },
    {
      id: 'h21-7',
      kind: 'tecnica',
      title: 'La división larga de la suma truncada',
      text: 'La demostración dibujada de la pág. 13 — aritmética de primaria al servicio del álgebra: $\\sum_{n=0}^{M}q^n=\\frac{1-q^{M+1}}{1-q}$. Vale reconstruirla porque es la pieza que interpola FD y BE.',
      application: {
        steps: [
          { title: 'La cola de la geométrica', text: 'La serie completa es $\\frac1{1-q}$; la COLA desde $M+1$ es $q^{M+1}+q^{M+2}+\\cdots=q^{M+1}\\left(1+q+q^2+\\cdots\\right)=\\frac{q^{M+1}}{1-q}$ — la identidad que la división larga dibuja.' },
          { title: 'La truncada = completa − cola', text: '$\\sum_{n=0}^{M}q^n=\\frac1{1-q}-\\frac{q^{M+1}}{1-q}=\\frac{1-q^{M+1}}{1-q}$ — idéntica a la fórmula de la suma finita, pero OBTENIDA por sustracción de colas: la técnica que reaparecerá en todas las Ξ con corte.' },
          { title: 'Los dos extremos', text: '$M=1$: $\\frac{1-q^2}{1-q}=1+q$ — exactamente la suma de Pauli (FD, la de la Nota 18 pág. 9). $M\\to\\infty$: $q^{M+1}\\to0$ y queda $\\frac1{1-q}$ — la serie geométrica de bosones (BE). El parámetro $M$ interpola las dos estadísticas: el Problema 2(d) preguntado con aritmética.' },
        ],
      },
    },
    {
      id: 'h21-8',
      kind: 'interpretacion',
      title: 'La density of states: la pieza que faltaba desde 13p',
        text: 'La Nota 13p calculó bandas $w(E,\\Delta E)$ y el McQuarrie (18p) trajo $\\omega(\\varepsilon,\\Delta\\varepsilon)$ — pero el NOMBRE y la definición formal de $g(\\varepsilon)$ llegan aquí, en el margen del Problema 2: «energy density… known as the density of states… calculated by determining how many states are between $\\varepsilon$ and $\\varepsilon+d\\varepsilon$».',
      application: {
        steps: [
          { title: 'La definición operativa', text: '$g(\\varepsilon)\\,d\\varepsilon$ = número de estados de UNA partícula en $[\\varepsilon,\\varepsilon+d\\varepsilon]$ — la derivada del conteo acumulado $\\Phi(\\varepsilon)$: $g=\\frac{d\\Phi}{d\\varepsilon}$, exactamente la banda de la Nota 13p dividida por $\\Delta\\varepsilon$.' },
          { title: 'Su papel en ln Ξ', text: 'La suma $\\sum_i\\ln(\\cdots)$ sobre estados se vuelve integral cuando «the energy levels are closely distributed»: $\\sum_i\\to g_s\\int d\\varepsilon\\,g(\\varepsilon)$ — el prefactor de espín $g_s$ cuenta las orientaciones de espín degeneradas de cada estado.' },
          { title: 'El par maestro que viene', text: 'Con $g(\\varepsilon)$ nombrada, el formalismo completo queda listo: $\\bar N=\\int g\\,\\bar n\\,d\\varepsilon$, $U=\\int\\varepsilon\\,g\\,\\bar n\\,d\\varepsilon$ con las $\\bar n$ que la Nota 25 derivará — y las Notas 22/24/26 son tres $g(\\varepsilon)$ distintas (fotones, fonones, electrones) con la MISMA maquinaria. Aquí nace la etiqueta.' },
        ],
      },
    },
    {
      id: 'h21-9',
      kind: 'verificacion',
      title: 'El contrato abierto: (b), (c), (d) y las ⟨n_k⟩',
      text: 'La honestidad del cuaderno es información: la respuesta del Problema 2 se corta en $\\ln\\Xi$, y las partes (b), (c), (d) — las fluctuaciones, la $\\langle n(\\varepsilon)\\rangle$ a $T=0$, la recuperación de las tres termodinámicas — quedan planteadas sin desarrollar. Saber qué falta es parte del contenido.',
      application: {
        steps: [
          { title: 'Lo que la parte (c) pide', text: 'La ocupación media de un nivel a $T=0$ — el escalón de Fermi para $M=1$, la acumulación para $M=\\infty$: EXACTAMENTE las distribuciones $\\langle n_k\\rangle$ que la Nota 18 dejó pendientes. El cuaderno las PIDE por primera vez… y no las desarrolla.' },
          { title: 'El registro del curso', text: 'El pendiente se mantiene: ni la 19 ni la 20 ni esta 21 derivan las $\\langle n_k\\rangle$ — llegan recién con la Nota 25 (vía $\\lambda\\,\\partial_\\lambda\\ln\\Xi$). No anticiparlas aquí como contenido del profesor: el contrato abierto ES el estado documentado.' },
          { title: 'La verificación de consistencia disponible', text: 'Lo que SÍ se puede verificar con lo desarrollado: $M=1$ reproduce la $\\Xi^{FD}=\\prod(1+q_i)$ de la Nota 18 y $M\\to\\infty$ la $\\Xi^{BE}=\\prod(1-q_i)^{-1}$ ✓ — la maquinaria del tope es compatible con todo lo anterior: dos caminos al mismo resultado, la marca de un formalismo sano.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e21-1', q: 'Explique la partición N par/impar del conteo del Problema 1 (por qué el corte $(N-1)/2$ vs $N/2$) y derive $\\Omega^{BE}_{odd}=\\frac13N^3+N^2+\\frac76N+\\frac12$ con las fórmulas de sumas, verificando N=1 → 3.', hintIndex: 0 },
    { id: 'e21-2', q: 'Derive $\\Omega^{BE}_{even}=\\frac13N^3+\\frac32N^2+\\frac{13}6N+1$ y verifique N=2 → 14 con el desglose de bloques $(0,2)$ y $(1,1)$; explique el papel de la diagonal.', hintIndex: 1 },
    { id: 'e21-3', q: 'Construya las funciones totales antisimétricas del sistema de dos fermiones (triplete y singlete con los espines $\\alpha$, $\\beta$) y justifique $\\Omega^{FD}=4\\,\\Omega^{BE}$ con la degeneración $(2s+1)^2=4$ — indicando el matiz de la diagonal.', hintIndex: 3 },
    { id: 'e21-4', q: 'Demuestre las relaciones recuadradas $\\Omega^{BE}_{even}=\\Omega^{BE}_{odd}+\\frac12(N+1)^2$ y $\\Omega^{MB}=\\Omega^{BE}_{even}-\\frac12(N+1)^2-\\frac{N^2}2$ desde los polinomios, e interprete las correcciones como reglas de conteo.', hintIndex: 4 },
    { id: 'e21-5', q: 'Enuncie el truco $\\sum_NN^ne^{-\\lambda N}=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}$ y evalúelo para $n=1$ y $n=2$, indicando cómo entra en la $Q^{BE}$ del cuaderno.', hintIndex: 5 },
    { id: 'e21-6', q: 'Demuestre la suma truncada $\\sum_{n=0}^{M}q^n=\\frac{1-q^{M+1}}{1-q}$ (la división larga) y muestre que $M=1$ recupera la $\\Xi^{FD}$ y $M\\to\\infty$ la $\\Xi^{BE}$ de la Nota 18; escriba el $\\ln\\Xi$ con la density of states.', hintIndex: 6 },
  ],
  commonMistakes: [
    'Contar cada par $\\{n,N-n\\}$ dos veces: sin la partición par/impar, la suma de 0 a N duplica todas las parejas cruzadas — el corte en $\\frac{N-1}2$ (impar) o $\\frac N2$ (par, diagonal incluida UNA vez) es la técnica que lo evita.',
    'Perder el término $n=0$ en las fórmulas de sumas: «There are $(N-1)/2$ terms counting from $n=1$. We add another one for $n=0$» — el $\\sum1$ vale $\\frac{N+1}2$ (impar) y $\\frac N2+1$ (par), con el $+1$ del cero.',
    'Aplicar el $\\times4$ de $\\Omega^{FD}=4\\Omega^{BE}$ sobre la diagonal $n_1=n_2$, $m_1=m_2$: ahí el espacio antisimétrico se anula y solo el singlete sobrevive ($\\times1$) — el propio profesor anota «need a correction factor»; la fórmula es exacta para $m_1\\neq m_2$.',
    'Tomar el $\\Omega^{MB}$ del cuaderno como verificado al margen del contexto: conviven dos objetos bajo el mismo símbolo (la versión con espín y $/2!$ y la suma completa sin ellos), y el paso $4N\\sum n=2N^3+N^2$ tiene un desliz de álgebra (lo correcto: $2N^3+2N^2$; con la corrección la versión $/2!$ sin espín coincide con $\\Omega^{BE}_{odd}$) — errata registrada, no corregida en falso.',
    'Olvidar el signo $(-1)^n$ del operador $\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n$ (o derivar respecto a la variable equivocada — es $\\lambda$, no $x=e^{-\\lambda}$): el truco genera $\\sum N^ne^{-\\lambda N}$, no $\\sum N^n x$ con signos perdidos por la cadena $\\frac{dx}{d\\lambda}=-x$.',
    'Escribir $\\ln\\Xi=\\sum_i\\frac{1-q_i^{M+1}}{1-q_i}$ (sin el logaritmo interior — desliz del manuscrito transcrito) u olvidar el prefactor $g_s$ en el paso a la integral: la densidad de estados cuenta estados de UNA partícula; el espín lo multiplica aparte.',
  ],
  prerequisites: ['sm-18', 'sm-17', 'sm-19', 'sm-13p', 'sm-14p'],
}
