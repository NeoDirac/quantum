// ════════════════════════════════════════════════════════════════════════════
// NOTA 23 — BOSE-EINSTEIN AND FERMI-DIRAC STATISTICS (clase completa)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 23 del profesor (5 págs., sin fecha visible en las marcas de
// página — ventana contextual del lote: entre la 21 del 26-4-2025 y la 25 del
// 6-5-2025), analizada en statistical-knowledge/notes/NOTA_23.md y transcrita
// en transcripts/TRANS-L2-N23.md. Nota corta de síntesis: la re-derivación
// cuidada, paso a paso, de Ξ^FD y Ξ^BE desde la definición de la Nota 17 —
// con el paso clave que la 18 dejó comprimido (la suma sobre N disuelve la
// restricción N=Σn_k) y el cierre del círculo con dos retro-referencias
// (fotones de la 22, oscilador de Einstein de la 20). Las distribuciones
// ⟨n_k⟩ NO están aquí: llegan en la Nota 25 — no se anticipan.
// Erratas del original documentadas en el análisis (la μ transcrita «n», la
// Ξ leída «E⃗», el «1+x^0» duplicado, «Dirace» tachado, «statistis»): se
// conservan citadas; el cuerpo didáctico unifica Ξ, V, μ.

import type { SmLesson } from '../types'

export const LESSON_23: SmLesson = {
  id: 'sm-23',
  nota: 'Nota 23',
  originalTitle: "Bose-Einstein and Fermi-Dirac Statistics — «The Ideal Bose Gas and the Ideal Fermi Gas»",
  lote: 2,
  order: 16,
  title: "Los gases ideales cuánticos: Ξ^BE y Ξ^FD paso a paso",
  tagline: "La re-derivación gran canónica de la 18: la restricción N=Σn_k se disuelve paso a paso y las dos funciones de partición cuánticas quedan recuadradas.",
  difficulty: 2,
  pages: 5,
  figure: 'statistics',
  vignette:
    'Es una **nota corta de síntesis** (5 páginas) con una sola misión: cerrar con cuidado el paso que la Nota 18 dejó comprimido — cómo la función de partición gran canónica se convierte en un producto de sumas de un solo modo. El problema viene heredado de las Notas 18 y 19: en el canónico la restricción $N=\\sum_kn_k$ acopla todas las sumas sobre números de ocupación (las sumas barradas $\\overline{\\sum_i}\\,\\overline{\\sum_j}$ de la 19 para partículas indistinguibles), y nada factoriza. La salida es de ensemble, no de álgebra: al sumar sobre TODOS los $N$ — eso es exactamente la $\\Xi$ gran canónica de la Nota 17 — cada $n_k$ queda libre entre $0$ y su máximo, las sumas se separan y la función de partición se vuelve un PRODUCTO. El profesor dedica a ese único paso la contabilidad completa de la pág. 2: es el corazón matemático que hace del gran canónico EL ensemble de las estadísticas cuánticas.\n\nLos resultados llegan en tres recuadros: $\\Xi_{FD}=\\prod_k[1+e^{-\\beta(\\varepsilon_k-\\mu)}]$ (la suma que Pauli corta en el segundo término), $\\Xi_{BE}=\\prod_k(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$ (la serie geométrica) y la forma unificada $\\prod_k(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})^{\\pm1}$ — las dos estadísticas en una sola línea. Y después, el cierre del círculo: el gas de fotones de la Nota 22 reaparece como el caso $\\mu=0$ de la $\\Xi^{BE}$, y el $q_{h_0}$ del modelo de Einstein de la Nota 20 se revela como función de partición BE de un solo oscilador — el profesor audita su propio curso y muestra que lo ya hecho ERAN aplicaciones de la estadística de Bose. La última frase abre la nota siguiente: «We treat the vibrations by means of ideal phonons» — el anuncio literal del modelo de Debye.\n\nAdvertencia de contenido, decisiva para el estudio: las distribuciones de ocupación $\\langle n_k\\rangle=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}\\pm1}$ NO se derivan aquí — llegan en la Nota 25 (págs. 3–4 de su transcripción), que repetirá casi literalmente esta derivación antes de extraerlas. Esta clase construye las funciones de partición; la 25 les sacará los observables. Es además la segunda pasada deliberada del profesor sobre el mismo terreno (la 18 lo dejó al vuelo, la 23 lo deriva despacio, la 25 lo repetirá como «Reminder») — el patrón de consolidación que recorre todo el curso.',
  setup: [
    'La definición de partida, tomada de la Nota 17: \n$$\\Xi(V,T,\\mu)=\\sum_{N=0}^{\\infty}e^{\\beta\\mu N}\\,Q(N,V,T)\\qquad Q(N,V,T)=\\sum_je^{-\\beta E_j}$$\n — la gran canónica como suma sobre TODOS los $N$ de canónicas evaluadas a $N$ fijo.',
    'La canónica reescrita por números de ocupación: $Q(N,V,T)=\\sum_{\\{n_k\\}}e^{-\\beta\\sum_i\\epsilon_in_i}$ sujeta a la condición $N=\\sum_kn_k$ — la restricción que acopla todas las sumas (el problema de las sumas barradas que la Nota 19 mostró para indistinguibles).',
    'El contraste de ensembles, en la frase literal del profesor: «In the canonical ensemble $N$ is conserved. But in the grand canonical ensemble, $N$ is not conserved and ranges over the values $N=0,\\ldots\\infty$» — desplegado término a término: \n$$\\Xi(V,T,\\mu)=e^{\\beta\\mu(0)}Q(0,V,T)+e^{\\beta\\mu\\cdot1}Q(1,V,T)+e^{\\beta\\mu\\cdot2}Q(2,V,T)+\\cdots$$',
    'Los rangos de ocupación — el único ingrediente estadístico de la nota: Fermi-Dirac $n_k=0,1$ («Any state can be not occupied or occupied by only one particle» — la exclusión de Pauli); Bose-Einstein $n_k=0,1,2,\\ldots$ («there is no restriction on the occupation»).',
    'La herramienta: la serie geométrica $\\sum_{i=0}^{\\infty}x^i=\\frac1{1-x}$ con $x=e^{-\\beta(\\varepsilon_k-\\mu)}$ — la misma suma de las Notas 18 (la caja lateral «expand: 1/(1−x)=Σx^j»), 20 y 22.',
    'Las dos retro-referencias que la nota cierra: el gas de fotones de la Nota 22 (su $Q$ por modo se escribe SIN $\\mu$, porque el número de fotones no se conserva) y el oscilador de Einstein de la Nota 20 ($q_{h_0}$ con su punto cero $\\frac12\\hbar\\omega$).',
    'Aviso de contenido: las distribuciones $\\langle n_k\\rangle$ NO aparecen en esta nota — llegan en la Nota 25, donde el profesor sí las obtiene derivando $\\ln\\Xi$. Aquí solo se construyen las funciones de partición.',
    'Notación del original (erratas de transcripción documentadas en el análisis, no corregidas en falso): la $\\mu$ se transcribe como «n» en varias páginas y la $\\Xi$ se lee «E⃗» (pág. 1) o $\\Sigma$; en la pág. 4 el profesor escribe $\\Phi$ y luego $Q$ para la misma función (como en la Nota 22); «Dirace» tachado en el subtítulo y «statistis» (pág. 5) — grafías del original conservadas en cita. El cuerpo de la clase unifica $\\Xi$, $V$ y $\\mu$.',
  ],
  derivation: {
    intro:
      'La cadena de la nota: definir el problema heredado (la restricción que acopla las sumas), insertar la canónica por ocupaciones, ensamblar el exponente $(\\varepsilon_k-\\mu)$, factorizar el exponencial, disolver la restricción sumando sobre todos los $N$, separar el producto de sumas, evaluar cada factor según la estadística (binomio para FD, serie geométrica para BE), escribir la forma unificada ±, y cerrar el círculo con las dos retro-referencias — el gas de fotones y el oscilador de Einstein — hasta el anuncio literal de los fonones.',
    steps: [
      {
        title: 'El problema heredado: la restricción que acopla',
        text: 'En el canónico, $N$ está fijo y la suma sobre configuraciones de ocupación $\\sum_{\\{n_k\\}}$ corre solo por las listas que cumplen $\\sum_kn_k=N$: los números de ocupación NO son independientes. Eso es lo que la Nota 19 mostró con las sumas barradas para indistinguibles — la factorización limpia $Q=q_aq_bq_c$ se rompe. Para las estadísticas cuánticas hace falta un escenario donde las $n_k$ se sumen con libertad: ese escenario es el gran canónico.',
      },
      {
        title: 'La definición gran canónica desplegada',
        text: 'Punto de partida (Nota 17): $\\Xi(V,T,\\mu)=\\sum_{N=0}^{\\infty}e^{\\beta\\mu N}Q(N,V,T)$ con $Q(N,V,T)=\\sum_{\\{n_k\\}}e^{-\\beta\\sum_i\\epsilon_in_i}$ sujeta a $N=\\sum_kn_k$. El profesor la despliega (pág. 1) término a término — $e^{\\beta\\mu(0)}Q(0)+e^{\\beta\\mu\\cdot1}Q(1)+\\cdots$ — con el contraste explícito: en el canónico $N$ se conserva; en el gran canónico $N$ NO se conserva y recorre $0,1,2,\\ldots,\\infty$. Cada canónica $Q(N)$ trae SU restricción; la suma total tendrá que digerirlas todas.',
      },
      {
        title: 'Insertar la canónica y ensamblar el exponente',
        text: 'Sustituyendo $Q$ dentro de $\\Xi$: el peso de cada lista $\\{n_k\\}$ es $e^{\\beta\\mu N}e^{-\\beta\\sum_k\\varepsilon_kn_k}$ con $N=\\sum_kn_k$. Como $e^{\\beta\\mu N}=e^{\\beta\\mu\\sum_kn_k}$, el exponente total se reorganiza como $-\\beta\\sum_k(\\varepsilon_k-\\mu)n_k$ — el $\\mu$ entra una vez por partícula, absorbido en cada nivel. Resultado (pág. 2): \n$$\\Xi(V,T,\\mu)=\\sum_{N=0}^{\\infty}\\sum_{\\{n_k\\}}e^{-\\beta\\sum_k(\\varepsilon_k-\\mu)n_k}$$\n — todavía la doble suma con la restricción colgando.',
      },
      {
        title: 'Factorizar el exponencial',
        text: 'El paso algebraico central, escrito completo en la pág. 2: \n$$e^{-\\beta\\sum_k(\\varepsilon_k-\\mu)n_k}=e^{-\\beta[(\\varepsilon_1-\\mu)n_1+(\\varepsilon_2-\\mu)n_2+\\cdots]}=\\prod_k\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}$$\n La exponencial convierte la suma de exponentes en producto de potencias — una potencia por nivel, con el número de ocupación como exponente. La estructura de producto ya está dentro del sumando; falta que las sumas la respeten.',
      },
      {
        title: 'El paso clave: disolver la restricción',
        text: 'La frase literal que gobierna la nota: «Now, since for each $N$ value, we have that $N=\\sum_kn_k$, it follows that the $\\{n_k\\}$ can take any value from $n_k=0$ up to a maximum value $n_k^{\\max}$ so that \n$$\\Xi(V,T,\\mu)=\\sum_{n_1=0}^{n_1^{\\max}}\\sum_{n_2=0}^{n_2^{\\max}}\\cdots\\prod_k\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}$$\n » El argumento: cada lista $(n_1,n_2,\\ldots)$ tiene UN valor de $N=\\sum_kn_k$; al sumar el canónico de ESE $N$, la lista aparece exactamente una vez. Recorriendo todos los $N$ se recorren todas las listas — la restricción no se elimina despejando: se disuelve porque el ensemble ya sumó sobre todos los $N$. (Es la contabilidad a la que el profesor dedica la página entera.)',
      },
      {
        title: 'Separar las sumas: un producto de sumas de un solo modo',
        text: 'Con las $n_k$ libres, la doble suma factoriza: \n$$\\Xi(V,T,\\mu)=\\prod_k\\;\\sum_{n_k=0}^{n_k^{\\max}}\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}$$\n — cada factor es la suma de UN solo modo, con su propio rango $0\\le n_k\\le n_k^{\\max}$. El problema de N cuerpos se redujo a N problemas de un cuerpo: exactamente la promesa del formalismo, ahora cumplida para partículas indistinguibles cuánticas. Lo único que queda por decidir es el rango — y ahí entra la estadística.',
      },
      {
        title: 'Ξ^FD: la suma que Pauli corta',
        text: 'Para Fermi-Dirac, «the $n_k$ can have values of 0 and 1. Any state can be not occupied or occupied by only one particle» — $n_k^{\\max}=1$. La suma interna tiene DOS términos, $x^0+x^1$ con $x=e^{-\\beta(\\varepsilon_k-\\mu)}$: \n$$\\Xi_{FD}=\\prod_k\\left[\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^0+\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^1\\right]$$\n y el profesor la recuadra (pág. 3): \n$$\\boxed{\\Xi_{FD}(V,T,\\mu)=\\prod_k\\left[\\,1+e^{-\\beta(\\varepsilon_k-\\mu)}\\,\\right]}$$\n — Pauli corta la serie geométrica en su segundo término; de ahí el signo MÁS y la ausencia de inverso.',
      },
      {
        title: 'Ξ^BE: la serie geométrica completa',
        text: 'Para Bose-Einstein, «the $n_k$ can take values 0, 1, 2, ……. This is because there is no restriction on the occupation»: \n$$\\Xi_{BE}=\\prod_k\\sum_{n_k=0}^{\\infty}\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}$$\n Llamando $x=e^{-\\beta(\\varepsilon_k-\\mu)}$ (pág. 4), la suma es la geométrica $\\sum_{n_k=0}^{\\infty}x^{n_k}$ — con la errata del original ya marcada: la transcripción escribe $1+x^0+x^1+\\cdots$ duplicando el término $x^0$; lo correcto es $x^0+x^1+x^2+\\cdots$ — y «But $\\sum_{i=0}^{\\infty}x^i=\\frac1{1-x}$» da el recuadro: \n$$\\boxed{\\Xi_{BE}(V,T,\\mu)=\\prod_k\\frac1{1-e^{-\\beta(\\varepsilon_k-\\mu)}}}$$\n La serie solo converge si $e^{-\\beta(\\varepsilon_k-\\mu)}<1$, es decir $\\mu<\\varepsilon_k$ para todo $k$ — condición que la Nota 25 escribirá explícitamente.',
      },
      {
        title: 'La forma unificada ±: las dos estadísticas en una línea',
        text: 'Síntesis comprimida de la pág. 4: \n$$\\Xi_{FD\\atop BE}(V,T,\\mu)=\\prod_k\\left(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{\\pm1}$$\n La convención de lectura: signos SUPERIORES = Fermi-Dirac ($1+x$, exponente $+1$); signos INFERIORES = Bose-Einstein ($(1-x)^{-1}$, exponente $-1$). Es la máxima compresión simbólica del bloque — y una fuente clásica de errores si se mezclan los pisos del $\\pm$ (la 25 la reutilizará tal cual).',
      },
      {
        title: 'Retro-referencia 1: el gas de fotones como BE con μ=0',
        text: 'La auditoría del propio curso (pág. 4): «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics». Y en efecto — la $Q$ de la Nota 22 se recupera poniendo $\\mu=0$ en la $\\Xi^{BE}$: \n$$\\Phi(V,T)=\\prod_k\\left(\\sum_{n_k=0}^{\\infty}e^{-\\beta\\varepsilon_kn_k}\\right)=\\prod_k\\left[x^0+x^1+x^2+\\cdots\\right]\\quad\\Rightarrow\\quad Q(V,T)=\\prod_k\\frac1{1-e^{-\\beta\\varepsilon_k}}$$\n (con la anotación al margen «Bose-Einstein partition function»). Por qué es legítimo prescindir de $\\mu$: el número de fotones no se conserva — el multiplicador asociado a $N$ vale cero, la misma razón física que la Nota 22 usó de facto sin escribir $\\mu$.',
      },
      {
        title: 'Retro-referencia 2: Einstein como BE; el anuncio de los fonones',
        text: 'Segunda auditoría (pág. 5): «in the calculation of the heat capacity of metal crystals (Einstein\u2019s model) we have used the Bose-Einstein partition function». El $q_{h_0}$ de la Nota 20, ahora leído como suma BE: \n$$q_{h_0}(T)=\\sum_{n=0}^{\\infty}e^{-\\beta\\left(n+\\frac12\\right)\\hbar\\omega}=e^{-\\beta\\frac{\\hbar\\omega}2}\\sum_{n=0}^{\\infty}\\left(e^{-\\beta\\hbar\\omega}\\right)^n$$\n y el recuadro: \n$$\\boxed{q_{h_0}=e^{-\\frac{\\beta\\hbar\\omega}2}\\,\\frac1{1-e^{-\\beta\\hbar\\omega}}}$$\n — la serie geométrica de un solo modo, con el punto cero $e^{-\\beta\\hbar\\omega/2}$ separado como factor (en la 20 vivía dentro de $U$; aquí aparece en la función de partición — constante en $T$ a efectos de $C_V$). El cierre es literal: «This is a partition function of Bose-Einstein statistis [sic]. **We treat the vibrations by means of ideal phonons**» — la última frase es el título anunciado de la Nota 24.',
      },
    ],
  },
  keyResults: [
    { label: 'La disolución de la restricción (el paso clave)', latex: '\\Xi(V,T,\\mu)=\\sum_{n_1=0}^{n_1^{\\max}}\\sum_{n_2=0}^{n_2^{\\max}}\\cdots\\prod_k\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}', note: 'Pág. 2: sumar sobre todos los N libera cada n_k de 0 a n_k^max — el corazón que hace del gran canónico el ensemble de las estadísticas cuánticas.' },
    { label: 'La factorización', latex: '\\Xi(V,T,\\mu)=\\prod_k\\;\\sum_{n_k=0}^{n_k^{\\max}}\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}', note: 'Las sumas ya son independientes: un factor por nivel; el rango decide la estadística.' },
    { label: 'Ξ de Fermi-Dirac', latex: '\\Xi_{FD}(V,T,\\mu)=\\prod_k\\left[\\,1+e^{-\\beta(\\varepsilon_k-\\mu)}\\,\\right]', note: 'Recuadro pág. 3 — Pauli corta la suma en el segundo término (binomio 1+x).' },
    { label: 'Ξ de Bose-Einstein', latex: '\\Xi_{BE}(V,T,\\mu)=\\prod_k\\frac1{1-e^{-\\beta(\\varepsilon_k-\\mu)}}', note: 'Recuadro pág. 4 — serie geométrica; converge si ε_k>μ (condición explícita en la Nota 25).' },
    { label: 'La forma unificada', latex: '\\Xi_{FD\\atop BE}(V,T,\\mu)=\\prod_k\\left(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{\\pm1}', note: 'Superiores = FD, inferiores = BE — la misma línea de la pág. 7 de la 18 y de la pág. 2 de la 25.' },
    { label: 'El gas de fotones recuperado', latex: 'Q(V,T)=\\prod_k\\frac1{1-e^{-\\beta\\varepsilon_k}}\\quad(\\mu=0)', note: 'Pág. 4: la Q de la Nota 22 es el caso μ=0 de la Ξ^BE — el número de fotones no se conserva.' },
    { label: 'El oscilador de Einstein como BE', latex: 'q_{h_0}=e^{-\\beta\\hbar\\omega/2}\\,\\frac1{1-e^{-\\beta\\hbar\\omega}}', note: 'Recuadro pág. 5 — serie geométrica de un modo con el punto cero como factor.' },
  ],
  hints: [
    {
      id: 'h23-1',
      kind: 'reconocimiento',
      title: 'Por qué el canónico no alcanza: el problema en miniatura',
      text: 'La nota presupone el problema que la Nota 19 dejó planteado con las sumas barradas. Conviene tocarlo de nuevo en el caso mínimo: dos partículas indistinguibles, dos niveles — y ver la restricción $N=\\sum_kn_k$ acoplando las sumas a mano.',
      application: {
        steps: [
          { title: 'La suma restringida', text: 'A $N=2$ fijo, $Q(2)=\\sum_{n_1,n_2}^{*}e^{-\\beta(\\varepsilon_1n_1+\\varepsilon_2n_2)}$ solo recorre las listas con $n_1+n_2=2$: $(2,0),(1,1),(0,2)$ (bosones) o solo $(1,1)$ (fermiones). El asterisco o la barra sobre la suma ES la restricción — $n_1$ y $n_2$ no se mueven con independencia.' },
          { title: 'El acoplamiento estropea el producto', text: 'Si las sumas fueran independientes, $\\sum_{n_1}\\sum_{n_2}e^{-\\beta\\varepsilon_1n_1}e^{-\\beta\\varepsilon_2n_2}$ se separaría en dos sumas de un nivel. La restricción $n_1+n_2=2$ lo impide: cada elección de $n_1$ FIJA el rango de $n_2$. Sin factorización no hay series geométricas — y sin ellas no hay Ξ^BE.' },
          { title: 'La salida de ensemble', text: 'El gran canónico suma $Q(0)+Q(1)+Q(2)+\\cdots$: TODAS las listas de TODOS los $N$. En ese libro mayor cada $n_k$ corre libre — el precio pagado es trabajar a $\\mu$ fijo, con $N$ fluctuante. Esa es la transacción que la Nota 23 formaliza.' },
        ],
      },
    },
    {
      id: 'h23-2',
      kind: 'planteamiento',
      title: 'El libro mayor de ocupaciones: cada lista aparece UNA vez, con SU N',
      text: 'El paso «la suma sobre $N$ disuelve la restricción» es el más resbaladizo de la nota — la laguna 2 del análisis lo señala. La contabilidad exacta: la doble suma $\\sum_N\\sum_{\\{n_k\\}:\\sum n_k=N}$ es una organización REDUNDANTE de la suma sobre todas las listas; al sumar sobre todos los $N$, la restricción se vuelve una tautología.',
      application: {
        steps: [
          { title: 'Cuenta las listas', text: 'Con dos niveles: las listas posibles de bosones son $(0,0),(1,0),(0,1),(1,1),(2,0),(0,2),(2,1),\\ldots$ — cada una con SU valor $N=n_1+n_2$. La lista $(2,1)$ pertenece al canónico $N=3$; la $(0,1)$, al $N=1$. Ninguna lista queda fuera; ninguna aparece dos veces.' },
          { title: 'La doble suma como índice', text: '$\\sum_{N=0}^{\\infty}\\sum_{\\{n_k\\}}^{*}$ es un índice por $N$ de un mismo archivo: primero todas las listas con $N=0$, luego las de $N=1$, etc. Quitar el índice ($N$ ya no se fija) NO pierde ni duplica términos: simplemente suma el archivo completo, lista por lista.' },
          { title: 'El corolario', text: 'Por eso el profesor puede escribir $\\Xi=\\sum_{n_1=0}^{n_1^{\\max}}\\sum_{n_2=0}^{n_2^{\\max}}\\cdots\\prod_k(\\cdots)^{n_k}$: cada $n_k$ recorre su rango completo con independencia de los demás — y las sumas se separan en un producto. La restricción no se resolvió: se volvió irrelevante.' },
        ],
      },
    },
    {
      id: 'h23-3',
      kind: 'tecnica',
      title: 'Dos niveles a mano: leer los productos término a término',
      text: 'El ejercicio 1 de la orientación didáctica: escribir $\\Xi^{BE}$ y $\\Xi^{FD}$ explícitos para un sistema de dos niveles $(\\varepsilon_1,\\varepsilon_2)$ y expandir los primeros términos — cada sumando ES una configuración de ocupación.',
      application: {
        steps: [
          { title: 'FD: el producto finito', text: 'Con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$: $\\Xi_{FD}=(1+x_1)(1+x_2)=1+x_1+x_2+x_1x_2$ — exactamente las CUATRO ocupaciones permitidas: $\\{0,0\\},\\{1,0\\},\\{0,1\\},\\{1,1\\}$. Nótese lo que NO aparece: $x_1^2$ o $x_2^2$ (Pauli prohíbe $\\{2,0\\}$ y $\\{0,2\\}$).' },
          { title: 'BE: la geométrica por nivel', text: '$\\Xi_{BE}=(1-x_1)^{-1}(1-x_2)^{-1}=1+(x_1+x_2)+(x_1^2+x_1x_2+x_2^2)+\\cdots$ — el término 1 es $\\{0,0\\}$; $x_1$ es $\\{1,0\\}$; $x_1^2$ es $\\{2,0\\}$; $x_1x_2$ es $\\{1,1\\}$ — todas las listas, sin techo.' },
          { title: 'La comparación estructural', text: 'FD es el TRUNCAMIENTO de BE al orden lineal: $\\sum_{n=0}^{1}x^n$ contra $\\sum_{n=0}^{\\infty}x^n$. El $+$ de $\\Xi_{FD}$ y el $-$ con inverso de $\\Xi_{BE}$ nacen del mismo sitio — la longitud permitida de la suma. Y con $x_k\\ll1$ (nivel muy por encima de $\\mu$) ambos factores tienden a 1: los niveles inaccesibles no molestan.' },
        ],
      },
    },
    {
      id: 'h23-4',
      kind: 'tecnica',
      title: 'La serie geométrica y su condición de convergencia',
      text: 'La caja lateral de la 18 («expand: $1/(1-x)=\\sum x^j$») vuelve aquí como el corazón de $\\Xi^{BE}$. La suma $\\sum_{n=0}^{\\infty}x^n=\\frac1{1-x}$ exige $|x|<1$ — una condición FÍSICA disfrazada de matemática.',
      application: {
        steps: [
          { title: 'Traduce la condición', text: '$x=e^{-\\beta(\\varepsilon_k-\\mu)}<1$ equivale a $\\beta(\\varepsilon_k-\\mu)>0$, es decir $\\varepsilon_k>\\mu$. Como vale para TODO $k$, el potencial químico de un gas de Bose ideal debe quedar por debajo del nivel más bajo: $\\mu<\\varepsilon_0$.' },
          { title: 'Qué pasa si se viola', text: 'Si $\\mu\\to\\varepsilon_0$, el factor del modo fundamental $k=0$ diverge: $(1-e^{-\\beta(\\varepsilon_0-\\mu)})^{-1}\\to\\infty$. La divergencia NO es un error de cálculo — es la señal física que la Nota 30 convertirá en condensación de Bose-Einstein (la ocupación macroscópica del estado fundamental).' },
          { title: 'FD no la necesita', text: 'La suma fermiónica es finita ($1+x$): converge siempre, sin condición sobre $\\mu$. La asimetría entre las dos estadísticas ya está aquí — los bosones pagan convergencia, los fermiones pagan techo.' },
        ],
      },
    },
    {
      id: 'h23-5',
      kind: 'interpretacion',
      title: 'Leer la forma ± sin tropezar con el exponente',
      text: 'La forma unificada $\\prod_k(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})^{\\pm1}$ es máxima compresión y máxima trampa: el exponente $\\pm1$ y el signo del paréntesis van PAREJA por PAREJA (laguna 3 del análisis).',
      application: {
        steps: [
          { title: 'El piso de arriba: FD', text: 'Signos superiores: paréntesis $(1+x)$ y exponente $+1$ — $\\prod_k(1+e^{-\\beta(\\varepsilon_k-\\mu)})$. El exponente $+1$ es invisible porque es la identidad, pero está «ocupado»: indica que el factor va directo.' },
          { title: 'El piso de abajo: BE', text: 'Signos inferiores: paréntesis $(1-x)$ y exponente $-1$ — $\\prod_k(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$. El $-1$ del exponente ES el inverso: quitarlo cambia la estadística.' },
          { title: 'El límite clásico las funde (complemento)', text: 'Con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}\\ll1$: $(1+x)=1+x$ y $(1-x)^{-1}=1+x+x^2+\\cdots\\approx1+x$ — ambos factores coinciden a primer orden. Es la reducción clásica que la pág. 1 de la Nota 18 anunció («both distribution laws reduce to a simpler one») — aquí legible directamente en los factores, antes de tener las distribuciones (que la 25 derivará).' },
        ],
      },
    },
    {
      id: 'h23-6',
      kind: 'interpretacion',
      title: 'Por qué los fotones (y los fonones) van sin μ',
      text: 'La pág. 4 reescribe el gas de fotones sin escribir $\\mu$ ni una sola vez — y funciona. La razón física (laguna 5 del análisis): $\\mu$ es el multiplicador de Lagrange de la restricción «$N$ fijo» de la Nota 17; si el número de partículas NO se conserva, esa restricción no existe y su multiplicador vale cero.',
      application: {
        steps: [
          { title: 'La conexión 17→22', text: 'En la maximización gran canónica de la 17, cada restricción de conservación trae su multiplicador ($\\beta$ para la energía, $\\gamma$ para las partículas, con $\\gamma=-\\mu/kT$). Un gas de fotones en una cavidad crea y destruye fotones libremente (emisión/absorción por las paredes): no hay «$N$ fijo» que multiplicar — $\\mu_{fotones}=0$.' },
          { title: 'El caso μ=0 de la Ξ^BE', text: 'Poniendo $\\mu=0$ en el recuadro de la 23: $\\Xi^{BE}\\to\\prod_k(1-e^{-\\beta\\varepsilon_k})^{-1}$ — exactamente la $Q(V,T)$ de la Nota 22, pág. 4 de esta nota. El tratamiento «canónico por modo» de los fotones no era un atajo: era el gran canónico con $\\mu=0$.' },
          { title: 'Los fonones heredan el argumento', text: 'La Nota 24 escribirá el recuadro conceptual «The number of phonons is not counted»: las vibraciones de red crean y aniquilan fonones sin conservar $N$ — mismo argumento, mismo $\\mu=0$, mismo $Q=\\prod_k(1-e^{-\\beta\\hbar\\omega})^{-1}$ por modo. La estadística BE de esta nota es la maquinaria lista para Debye.' },
        ],
      },
    },
    {
      id: 'h23-7',
      kind: 'verificacion',
      title: 'El punto cero en q_h0: dónde estaba y qué aporta',
      text: 'En la Nota 20 el $\\frac12\\hbar\\omega$ vivía dentro de $U$; aquí reaparece como factor $e^{-\\beta\\hbar\\omega/2}$ de la función de partición (laguna 6 del análisis). Conviene seguirlo de lado a lado para ver que no aporta nada a $C_V$.',
      application: {
        steps: [
          { title: 'El factor se separa', text: '$q_{h_0}=\\sum_ne^{-\\beta(n+\\frac12)\\hbar\\omega}=e^{-\\beta\\hbar\\omega/2}\\sum_n(e^{-\\beta\\hbar\\omega})^n=e^{-\\beta\\hbar\\omega/2}\\frac1{1-e^{-\\beta\\hbar\\omega}}$ — el punto cero es un factor multiplicativo constante respecto de las $n$.' },
          { title: 'Su contribución a U', text: 'Con $U=-\\partial\\ln q/\\partial\\beta$ (la receta canónica de la 16/18a): $\\ln q_{h_0}=-\\beta\\frac{\\hbar\\omega}2-\\ln(1-e^{-\\beta\\hbar\\omega})$, así que $U=\\frac{\\hbar\\omega}2+\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$ — el $\\frac12\\hbar\\omega$ del recuadro de la Nota 20 recuperado línea a línea.' },
          { title: 'Su muerte en C_V', text: '$C_V=\\partial U/\\partial T$: el término $\\frac12\\hbar\\omega$ NO depende de $T$ — su derivada es cero. Por eso Debye (Nota 24) puede omitir el punto cero de $U$ sin perder nada: constante en $T$ es invisible para la capacidad calorífica. Sin el factor, $q_{h_0}$ es exactamente la función de partición de UN modo de fotón — la observación que abre la analogía fonón↔fotón.' },
        ],
      },
    },
    {
      id: 'h23-8',
      kind: 'tecnica',
      title: 'N̄ desde Ξ: el puente hacia la Nota 25',
      text: 'El ejercicio 5 de la orientación: con la maquinaria de la Nota 17, $\\bar N=kT(\\partial\\ln\\Xi/\\partial\\mu)_{V,T}$, calcular $\\bar N$ para el sistema de dos niveles — y ver asomar los $\\bar n_k$ que la Nota 25 convertirá en las distribuciones.',
      application: {
        steps: [
          { title: 'FD, dos niveles', text: '$\\ln\\Xi_{FD}=\\ln(1+x_1)+\\ln(1+x_2)$ con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$. Derivando respecto a $\\mu$ (regla de la cadena: $\\partial x_k/\\partial\\mu=\\beta x_k$): $\\bar N_{FD}=\\frac{x_1}{1+x_1}+\\frac{x_2}{1+x_2}$ — la suma se reparte nivel a nivel.' },
          { title: 'BE, dos niveles', text: '$\\ln\\Xi_{BE}=-\\ln(1-x_1)-\\ln(1-x_2)$ da $\\bar N_{BE}=\\frac{x_1}{1-x_1}+\\frac{x_2}{1-x_2}$ — misma estructura con el signo cambiado.' },
          { title: 'El eslabón que falta', text: 'Cada sumando $\\frac{x_k}{1\\pm x_k}$ es la ocupación promedio DEL nivel $k$: $\\bar N=\\sum_k\\bar n_k$. Aquí termina esta nota — y exactamente ahí arranca la Nota 25 (pág. 3): el profesor reescribirá la derivada como $\\lambda\\,\\partial\\ln\\Xi/\\partial\\lambda$ y recuadrará $\\bar n_k=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}\\pm1}$.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e23-1', q: 'Explique por qué al sumar sobre todos los $N$ la restricción $N=\\sum_kn_k$ se disuelve y la $\\Xi$ gran canónica se factoriza en un producto de sumas de un solo modo. Use el ejemplo mínimo de dos niveles.', hintIndex: 1 },
    { id: 'e23-2', q: 'Derive $\\Xi_{FD}$ y $\\Xi_{BE}$ a partir de la forma factorizada, indicando el papel de la exclusión de Pauli y de la serie geométrica, y expanda ambos productos para un sistema de dos niveles interpretando cada sumando.', hintIndex: 3 },
    { id: 'e23-3', q: 'Escriba la forma unificada $\\prod_k(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})^{\\pm1}$, explique cómo recuperar de ella cada estadística, y enuncie la condición de convergencia de la serie de Bose en términos de $\\mu$ y de los $\\varepsilon_k$.', hintIndex: 4 },
    { id: 'e23-4', q: 'Muestre que la $Q$ del gas de fotones de la Nota 22 es el caso $\\mu=0$ de la $\\Xi^{BE}$ y justifique físicamente por qué el gas de fotones no trae potencial químico.', hintIndex: 5 },
    { id: 'e23-5', q: 'Recupere el $q_{h_0}$ del modelo de Einstein como función de partición Bose-Einstein, y siga el factor de punto cero $e^{-\\beta\\hbar\\omega/2}$ hasta $U$ y $C_V$ para mostrar que no aporta a la capacidad calorífica.', hintIndex: 6 },
  ],
  commonMistakes: [
    'Leer mal la forma ±: Fermi-Dirac toma los signos SUPERIORES ($1+e^{-\\beta(\\varepsilon_k-\\mu)}$, exponente $+1$) y Bose-Einstein los INFERIORES ($(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$, exponente $-1$) — intercambiar el exponente convierte bosones en fermiones.',
    'Anticipar las distribuciones: las $\\langle n_k\\rangle=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}\\pm1}$ NO se derivan en esta nota — llegan en la Nota 25 (págs. 3–4); aquí solo se construyen las funciones de partición.',
    'Perder el $-\\mu$ del exponente: cada factor lleva $e^{-\\beta(\\varepsilon_k-\\mu)}$ — sin $\\mu$ la condición de convergencia no existiría y el límite clásico no cerraría.',
    'Aplicar la serie geométrica sin la condición $|x|<1$: para BE se exige $e^{-\\beta(\\varepsilon_k-\\mu)}<1$, es decir $\\mu$ por debajo de todos los niveles; para FD la suma es finita y no hay condición.',
    'Confundir los símbolos del original: la $\\mu$ transcrita como «n», la $\\Xi$ leída como «E⃗» o $\\Sigma$, el cambio $\\Phi\\to Q$ de la pág. 4, el «$1+x^0+x^1$» duplicado — unificar notación antes de calcular (las erratas están documentadas en el análisis).',
    'Creer que la restricción «se resuelve» despejando: no se elimina algebraicamente — se disuelve porque el ensemble gran canónico ya sumó sobre todos los $N$; en el canónico sigue acoplada (las sumas barradas de la Nota 19).',
  ],
  prerequisites: ['sm-17', 'sm-18', 'sm-19', 'sm-22'],
}
