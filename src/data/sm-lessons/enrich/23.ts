// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 23 «Bose-Einstein and Fermi-Dirac Statistics».
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/23.ts, sm-23) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 23 del
// profesor (5 págs., sin fecha visible — ventana contextual 26-4 → 6-5-2025),
// analizada en notes/NOTA_23.md y transcrita en transcripts/TRANS-L2-N23.md.
// Los ejemplos 1 y 2 desarrollan las DOS retro-referencias que el propio
// profesor trabajó en clase (el gas de fotones, pág. 4; el oscilador de
// Einstein, pág. 5 — completadas aquí paso a paso); el ejemplo 3 y los
// ejercicios siguen los «ejercicios representativos a preparar» de la
// sección F de NOTA_23.md — nada se inventa fuera de esa fuente.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_23: SmLessonEnrichment = {
  objectives: [
    'Formular por qué el ensemble gran canónico es el escenario natural de las estadísticas cuánticas: la restricción $N=\\sum_kn_k$, que en el canónico acopla todas las sumas (las sumas barradas de la Nota 19), se disuelve al sumar sobre todos los $N$.',
    'Ejecutar sin saltos la factorización completa: de $\\Xi=\\sum_Ne^{\\beta\\mu N}Q(N,V,T)$ al producto $\\prod_k\\sum_{n_k}(e^{-\\beta(\\varepsilon_k-\\mu)})^{n_k}$ — el paso algebraico del exponente, el libro mayor de ocupaciones y la separación de las sumas.',
    'Obtener las dos funciones de partición recuadradas ($\\Xi_{FD}$ por el binomio $1+x$; $\\Xi_{BE}$ por la serie geométrica y su condición $e^{-\\beta(\\varepsilon_k-\\mu)}<1$) y manejar la forma unificada $\\prod_k(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})^{\\pm1}$ sin tropezar con el exponente.',
    'Reinterpretar lo ya calculado: el gas de fotones (Nota 22) como $\\Xi^{BE}$ con $\\mu=0$ y el $q_{h_0}$ de Einstein (Nota 20) como función de partición BE de un solo oscilador — la auditoría que el profesor hace de su propio curso.',
    'Distinguir con precisión lo que esta nota entrega (las $\\Xi$) de lo que deja pendiente (las distribuciones $\\langle n_k\\rangle$, Nota 25) — la frontera exacta del contenido.',
  ],

  examples: [
    {
      id: 'ex23-1',
      title: 'Retro-referencia 1: el gas de fotones recuperado como Ξ^BE con μ=0',
      source: 'professor',
      statement:
        'La pág. 4 de la nota relee el gas de fotones de la Nota 22: «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics». Partiendo del recuadro $\\Xi_{BE}=\\prod_k(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$ de esta misma nota, (a) escriba la función de partición del gas de fotones, (b) justifique por qué el paso $\\mu=0$ es legítimo, y (c) interprete cada factor como la suma de ocupaciones de UN modo.',
      solution: [
        '**(a) El paso μ=0.** En el factor de cada nivel, $e^{-\\beta(\\varepsilon_k-\\mu)}=e^{-\\beta\\varepsilon_k}e^{\\beta\\mu}$; con $\\mu=0$ queda $e^{-\\beta\\varepsilon_k}$ y \n$$\\Xi^{BE}\\Big|_{\\mu=0}=\\prod_k\\frac1{1-e^{-\\beta\\varepsilon_k}}=Q(V,T)$$\n — exactamente la $Q$ que la Nota 22 escribió por modo, y que aquí el profesor llama $\\Phi(v,T)$ primero y $Q(v,T)$ después (cambio de símbolo documentado). El desarrollo explícito del apunte, $\\prod_k[x^0+x^1+x^2+\\cdots]$ con $x=e^{-\\beta\\varepsilon_k}$, muestra que cada factor es la suma geométrica de TODAS las ocupaciones del modo $k$.',
        '**(b) Por qué μ=0 es legítimo.** El potencial químico es el multiplicador de Lagrange asociado a la conservación del número de partículas (Nota 17: $\\gamma=-\\mu/kT$). En una cavidad, las paredes emiten y absorben fotones: el número de fotones NO se conserva y no existe la restricción que $\\mu$ multiplicaría. El tratamiento «canónico por modo» de la Nota 22 no era un atajo informal — era el gran canónico con el multiplicador nulo.',
        '**(c) La lectura por modo.** Cada factor $(1-e^{-\\beta\\varepsilon_k})^{-1}=1+e^{-\\beta\\varepsilon_k}+e^{-2\\beta\\varepsilon_k}+\\cdots$ suma los pesos de las ocupaciones $n_k=0,1,2,\\ldots$ del modo $k$ — un modo puede contener cualquier número de fotones (estadística BE). El producto sobre $k$ recorre todos los modos de la cavidad. Esta MISMA estructura, con $\\varepsilon_k=\\hbar\\omega$ y el espectro cortado en $\\omega_D$, será el sólido de Debye de la Nota 24 — y el argumento $\\mu=0$ se hereda palabra por palabra para los fonones.',
      ],
      result: 'Q_{fotones}(V,T)=\\prod_k\\frac1{1-e^{-\\beta\\varepsilon_k}}=\\left.\\Xi_{BE}\\right|_{\\mu=0}',
    },
    {
      id: 'ex23-2',
      title: 'Retro-referencia 2: el oscilador de Einstein como partición BE',
      source: 'professor',
      statement:
        'La pág. 5 relee el modelo de Einstein de la Nota 20: «we have used the Bose-Einstein partition function». El $q_{h_0}$ del oscilador cuántico se escribe $q_{h_0}(T)=\\sum_{n=0}^{\\infty}e^{-\\beta\\left(n+\\frac12\\right)\\hbar\\omega}$. (a) Sepárelo en el factor de punto cero y la serie geométrica. (b) Muestre que es la función de partición BE de UN solo nivel con $\\varepsilon=\\hbar\\omega$ y $\\mu=0$. (c) Verifique que el punto cero no aporta a $C_V$.',
      solution: [
        '**(a) La separación.** El exponente es lineal en $n$: $-\\beta(n+\\frac12)\\hbar\\omega=-\\beta\\frac{\\hbar\\omega}2-\\beta n\\hbar\\omega$. La parte independiente de $n$ sale de la suma como factor: \n$$q_{h_0}=e^{-\\beta\\frac{\\hbar\\omega}2}\\sum_{n=0}^{\\infty}\\left(e^{-\\beta\\hbar\\omega}\\right)^n=e^{-\\beta\\frac{\\hbar\\omega}2}\\;\\frac1{1-e^{-\\beta\\hbar\\omega}}$$\n — el recuadro de la nota, con la serie geométrica de razón $x=e^{-\\beta\\hbar\\omega}$.',
        '**(b) La lectura BE.** Sin el factor de punto cero, $\\sum_n(e^{-\\beta\\hbar\\omega})^n$ es EXACTAMENTE el factor $\\sum_{n_k=0}^{\\infty}(e^{-\\beta(\\varepsilon_k-\\mu)})^{n_k}$ de $\\Xi^{BE}$ con $\\varepsilon_k=\\hbar\\omega$ y $\\mu=0$: un solo nivel, ocupación sin techo — «This is a partition function of Bose-Einstein statistis [sic]». El oscilador de la Nota 20 era, en secreto, un modo de Bose: el cristal de Einstein es un gas de $3N$ modos así.',
        '**(c) El punto cero muere en $C_V$.** Con $U=-\\partial\\ln q_{h_0}/\\partial\\beta=\\frac{\\hbar\\omega}2+\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$ (el recuadro de la Nota 20 recuperado): el término $\\frac12\\hbar\\omega$ es independiente de $T$, así que $C_V=\\partial U/\\partial T$ no lo ve. Por eso la Nota 24 podrá omitir el punto cero de $U$ sin perder nada — y la última frase de esta nota, «We treat the vibrations by means of ideal phonons», queda justificada: lo que el modelo de Einstein contaba como niveles de un oscilador se re-expresa como ocupaciones BE de un modo.',
      ],
      result: 'q_{h_0}=e^{-\\beta\\hbar\\omega/2}\\,\\frac1{1-e^{-\\beta\\hbar\\omega}}\\quad\\Rightarrow\\quad U=\\frac{\\hbar\\omega}2+\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1},\\;\\ C_V=\\frac{\\partial U}{\\partial T}\\text{ sin punto cero}',
    },
    {
      id: 'ex23-3',
      title: 'Dos niveles a mano: los productos expandidos, término a término',
      source: 'complement',
      statement:
        'Complemento (ejercicio 1 de la orientación de NOTA_23.md). Un sistema tiene dos niveles de una partícula, $\\varepsilon_1$ y $\\varepsilon_2$. (a) Escriba $\\Xi_{FD}$ y $\\Xi_{BE}$ como productos explícitos. (b) Expanda cada producto hasta segundo orden e identifique cada sumando con su configuración de ocupación. (c) Cuente cuántas configuraciones admite cada estadística.',
      solution: [
        '**(a) Los productos.** Con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$: $\\Xi_{FD}=(1+x_1)(1+x_2)$ y $\\Xi_{BE}=(1-x_1)^{-1}(1-x_2)^{-1}$. Dos factores — un factor por nivel, como manda la factorización de la pág. 2.',
        '**(b) La expansión y su lectura.** FD: $\\Xi_{FD}=1+x_1+x_2+x_1x_2$ — exactamente las cuatro ocupaciones permitidas $\\{0,0\\},\\{1,0\\},\\{0,1\\},\\{1,1\\}$; los términos $x_1^2,x_2^2$ (las ocupaciones $\\{2,0\\},\\{0,2\\}$) NO existen: Pauli los corta. BE: $\\Xi_{BE}=1+(x_1+x_2)+(x_1^2+x_1x_2+x_2^2)+\\cdots$ — el 1 es $\\{0,0\\}$, $x_1$ es $\\{1,0\\}$, $x_1^2$ es $\\{2,0\\}$, $x_1x_2$ es $\\{1,1\\}$: todas las listas, sin techo.',
        '**(c) El conteo.** BE admite infinitas configuraciones (una por lista $(n_1,n_2)$ con $n_k\\ge0$); FD admite $2^2=4$. La diferencia entera de las estadísticas — el 9/6/3 de las tablas de la Nota 18 en su versión gran canónica — vive en la longitud de la suma: $\\sum_{n=0}^{\\infty}$ contra $\\sum_{n=0}^{1}$. El límite clásico ($x_k\\ll1$) las vuelve iguales a primer orden: $(1+x)\\approx(1-x)^{-1}\\approx1+x$.',
      ],
      result: '\\Xi_{FD}=(1+x_1)(1+x_2)=1+x_1+x_2+x_1x_2\\qquad\\Xi_{BE}=(1-x_1)^{-1}(1-x_2)^{-1}=1+(x_1+x_2)+(x_1^2+x_1x_2+x_2^2)+\\cdots',
    },
  ],

  exercises: [
    {
      id: 'ej23-1',
      title: 'Por qué el gran canónico disuelve la restricción',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'Explique, con el ejemplo mínimo de dos niveles, por qué la doble suma $\\sum_{N=0}^{\\infty}\\sum_{\\{n_k\\}}^{*}$ (canónicas indexadas por $N$) es una organización redundante de la suma libre sobre TODAS las listas de ocupación — y por qué al quitar el índice $N$ cada $n_k$ queda libre entre $0$ y $n_k^{\\max}$.',
      hint: 'Cada lista $(n_1,n_2,\\ldots)$ tiene un único $N=\\sum_kn_k$: cuenta a qué canónico pertenece cada lista de dos niveles.',
      solution: [
        'Enumérense las listas de dos niveles para bosones: $(0,0)$ con $N=0$; $(1,0),(0,1)$ con $N=1$; $(2,0),(1,1),(0,2)$ con $N=2$; $(3,0),(2,1),\\ldots$ con $N=3$, etc. La doble suma $\\sum_N\\sum^{*}_{\\{n_k\\}}$ recorre primero las listas de $N=0$, luego las de $N=1$, y así — es un índice por $N$ de un único archivo.',
        'El archivo completo es la colección de TODAS las listas $(n_1,n_2)$ sin restricción. Como cada lista pertenece a exactamente UN canónico (el de SU $N$), sumar el archivo entero — sin índice — no pierde ni duplica ningún término: $\\sum_N\\sum^{*}=\\sum_{n_1}\\sum_{n_2}\\cdots$ con cada $n_k$ libre en su rango completo.',
        'La consecuencia es la factorización: con las $n_k$ independientes, $\\sum_{n_1}\\sum_{n_2}x_1^{n_1}x_2^{n_2}=\\left(\\sum_{n_1}x_1^{n_1}\\right)\\left(\\sum_{n_2}x_2^{n_2}\\right)$ — el producto de sumas de un solo modo que la nota recuadra. En el canónico ($N$ fijo) esto es imposible: fijar $N=2$ deja solo $(2,0),(1,1),(0,2)$, y la elección de $n_1$ determina $n_2$ — las sumas siguen acopladas (las sumas barradas de la Nota 19).',
      ],
    },
    {
      id: 'ej23-2',
      title: 'Verificar la forma unificada ± contra los dos recuadros',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La forma unificada es $\\Xi_{FD\\atop BE}=\\prod_k(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})^{\\pm1}$. (a) Sustituya los signos superiores y recupere $\\Xi_{FD}$. (b) Sustituya los inferiores y recupere $\\Xi_{BE}$. (c) Muestre que con $x_k\\ll1$ ambas se reducen a la misma expresión a primer orden — y diga qué nombre recibe ese régimen en el curso.',
      hint: 'Superiores: $(1+x)^{+1}$. Inferiores: $(1-x)^{-1}$. Para (c), expanda $(1-x)^{-1}=1+x+x^2+\\cdots$',
      solution: [
        '**(a)** Signos superiores: el paréntesis es $1+e^{-\\beta(\\varepsilon_k-\\mu)}$ y el exponente $+1$ lo deja directo — $\\Xi_{FD}=\\prod_k(1+e^{-\\beta(\\varepsilon_k-\\mu)})$ ✓ el recuadro de la pág. 3 (la suma $x^0+x^1$ cortada por Pauli).',
        '**(b)** Signos inferiores: el paréntesis es $1-e^{-\\beta(\\varepsilon_k-\\mu)}$ y el exponente $-1$ lo invierte — $\\Xi_{BE}=\\prod_k(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$ ✓ el recuadro de la pág. 4 (la serie geométrica completa). El exponente $\\pm1$ y el signo del paréntesis van SIEMPRE en pareja: paréntesis $+$ con exponente $+1$ (FD), paréntesis $-$ con exponente $-1$ (BE).',
        '**(c)** Con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}\\ll1$: $(1+x_k)=1+x_k$ y $(1-x_k)^{-1}=1+x_k+x_k^2+\\cdots\\approx1+x_k$ — ambas funciones de partición coinciden a primer orden. Es la reducción clásica anunciada en la pág. 1 de la Nota 18 («at sufficiently high temperatures both distribution laws… reduce to a simpler one»): el régimen de Boltzmann, donde la estadística cuántica se vuelve irrelevante — el mismo contenido del criterio 17.40 del McQuarrie (Nota 18a) que fija cuándo hay sitio de sobra en los niveles.',
      ],
    },
    {
      id: 'ej23-3',
      title: 'N̄ desde Ξ para el sistema de dos niveles',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Con la receta de la Nota 17, $\\bar N=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}$, calcule $\\bar N$ para el sistema de dos niveles ($\\varepsilon_1,\\varepsilon_2$) (a) en estadística FD y (b) en estadística BE. (c) Identifique la estructura de cada resultado y explique por qué la suma se reparte «nivel a nivel».',
      hint: 'ln de un producto = suma de ln; y ∂x_k/∂μ = βx_k con x_k=e^{−β(ε_k−μ)}.',
      solution: [
        '**(a) FD.** $\\Xi_{FD}=(1+x_1)(1+x_2)$ ⇒ $\\ln\\Xi_{FD}=\\ln(1+x_1)+\\ln(1+x_2)$. Cada $x_k$ depende de $\\mu$ vía $\\partial x_k/\\partial\\mu=\\beta x_k$, así que $\\bar N=kT\\sum_k\\frac{\\beta x_k}{1+x_k}=\\sum_k\\frac{x_k}{1+x_k}=\\frac{e^{-\\beta(\\varepsilon_1-\\mu)}}{1+e^{-\\beta(\\varepsilon_1-\\mu)}}+\\frac{e^{-\\beta(\\varepsilon_2-\\mu)}}{1+e^{-\\beta(\\varepsilon_2-\\mu)}}$.',
        '**(b) BE.** $\\Xi_{BE}=(1-x_1)^{-1}(1-x_2)^{-1}$ ⇒ $\\ln\\Xi_{BE}=-\\ln(1-x_1)-\\ln(1-x_2)$ y $\\bar N=\\sum_k\\frac{x_k}{1-x_k}=\\frac{e^{-\\beta(\\varepsilon_1-\\mu)}}{1-e^{-\\beta(\\varepsilon_1-\\mu)}}+\\frac{e^{-\\beta(\\varepsilon_2-\\mu)}}{1-e^{-\\beta(\\varepsilon_2-\\mu)}}$ (válido con $\\mu<\\varepsilon_k$).',
        '**(c) La estructura.** En ambos casos $\\bar N$ es una SUMA de contribuciones una por nivel — y cada sumando $\\frac{x_k}{1\\pm x_k}$ solo involucra el nivel $k$: la factorización de $\\Xi$ se traduce en la aditividad de $\\bar N$. Ese sumando es la ocupación promedio $\\bar n_k$ del nivel — el objeto que la Nota 25 recuadrará como $\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}\\pm1}$ derivando respecto a la fugacidad $\\lambda=e^{\\beta\\mu}$. Este ejercicio es, literalmente, la víspera de las distribuciones.',
      ],
    },
    {
      id: 'ej23-4',
      title: 'Integrador: fotones, oscilador y el anuncio de los fonones',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Reúna las dos retro-referencias de la nota. (a) Muestre que el $q_{h_0}$ de Einstein sin el factor de punto cero coincide término a término con la función de partición de UN modo de fotón de frecuencia $\\omega$. (b) Explique por qué en ambos casos $\\mu=0$. (c) Escriba la frase con la que el profesor anuncia la Nota 24 y explique qué cambiará en el paso del fotón al fonón (las «two exceptions» de la 24).',
      hint: 'En (a), compare e^{−β(n+1/2)ħω} con e^{−βn ħω}; en (b), piense en qué conserva cada gas; en (c), la primera página de la 24.',
      solution: [
        '**(a)** Sin punto cero: $q_{h_0}/e^{-\\beta\\hbar\\omega/2}=\\sum_{n=0}^{\\infty}(e^{-\\beta\\hbar\\omega})^n=(1-e^{-\\beta\\hbar\\omega})^{-1}$ — y la función de partición de un modo de fotón de frecuencia $\\omega$ es, por la Nota 22, $\\sum_{n_k=0}^{\\infty}(e^{-\\beta\\varepsilon_k})^{n_k}=(1-e^{-\\beta\\varepsilon_k})^{-1}$ con $\\varepsilon_k=\\hbar\\omega$: IDÉNTICAS término a término. Ambas son la serie geométrica BE de un solo nivel con $\\mu=0$; la única diferencia física del oscilador es su punto cero $\\frac12\\hbar\\omega$, que desplaza $U$ en una constante.',
        '**(b)** Fotones: las paredes de la cavidad los emiten y absorben — $N$ no se conserva y el multiplicador $\\mu$ de la Nota 17 no existe (vale cero). Fonones: el número de fonones tampoco se conserva — la Nota 24 lo recuadrará conceptualmente («The number of phonons is not counted») y usará el canónico por modo sin $\\mu$. El punto común: $\\mu$ solo vive donde hay conservación de $N$.',
        '**(c)** La frase es «**We treat the vibrations by means of ideal phonons**» — la última línea de la pág. 5. En el paso fotón→fonón todo se hereda (la maquinaria BE sin $\\mu$, el $Q$ por modo) con DOS excepciones que la primera página de la 24 enumera: la velocidad $c\\to c_s$ (la del sonido) y TRES polarizaciones en vez de dos (dos transversales más una longitudinal) — y una novedad física que el fotón no tiene: una frecuencia MÁXIMA $\\omega_D$, porque la red tiene espaciado atómico. La estadística es la misma; el espectro es lo que cambia.',
      ],
    },
  ],

  applications: [
    'La $\\Xi^{BE}$ con $\\mu=0$ ES el aparato con el que la Nota 22 obtuvo el espectro de Planck del cuerpo negro: cada modo de la cavidad contribuye $(1-e^{-\\beta\\hbar\\omega})^{-1}$, y la integral sobre modos dio $U$ y $\\rho(\\omega,T)$.',
    'El cristal de Einstein (Nota 20) reescrito: $Q=[q_{h_0}^{\\,3}]^N$ sin $N!$ porque los sitios de red son distinguibles — y cada $q_{h_0}$ es ahora una partición BE: el sólido como gas de osciladores cuánticos, la puerta al fonón de la Nota 24.',
    'Las dos $\\Xi$ de esta nota son el punto de partida de TODO el bloque de gases cuánticos: el gas de Fermi de los metales (Notas 26–27) usará $\\Xi_{FD}$; el gas de Bose (Notas 29–31) usará $\\Xi_{BE}$; la condensación de Bose-Einstein (Nota 30) vive en la divergencia del factor del modo fundamental cuando $\\mu\\to\\varepsilon_0$.',
    'La condición de convergencia $\\mu<\\varepsilon_0$ del gas de Bose es el germen del criterio de condensación $n\\lambda_T^3\\gtrsim2.612$ que las Notas 29–31 desarrollarán — la frontera matemática de la misma física.',
  ],

  synthesis: [
    'En el canónico la restricción $N=\\sum_kn_k$ acopla todas las sumas (las sumas barradas de la 19); en el gran canónico, al sumar sobre TODOS los $N$, cada lista de ocupaciones aparece exactamente una vez con SU $N$ — la restricción se disuelve y las $n_k$ quedan libres.',
    'La factorización es la recompensa: $\\Xi=\\prod_k\\sum_{n_k=0}^{n_k^{\\max}}(e^{-\\beta(\\varepsilon_k-\\mu)})^{n_k}$ — el problema de N cuerpos reducido a N sumas de un solo modo; el $\\mu$ quedó absorbido una vez por partícula dentro de cada exponente.',
    'La estadística entera vive en el RANGO de $n_k$: Pauli corta en $n_k\\in\\{0,1\\}$ y entrega $\\Xi_{FD}=\\prod_k(1+e^{-\\beta(\\varepsilon_k-\\mu)})$; sin techo, la serie geométrica entrega $\\Xi_{BE}=\\prod_k(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$ — con la condición $\\mu<\\varepsilon_0$ que la 25 hará explícita.',
    'La forma unificada $\\prod_k(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})^{\\pm1}$ comprime las dos estadísticas en una línea — superiores FD, inferiores BE — y muestra que en el límite clásico ($x_k\\ll1$) ambas se funden.',
    'El cierre del círculo del profesor: el gas de fotones de la 22 ES $\\Xi^{BE}$ con $\\mu=0$ (el número de fotones no se conserva), y el $q_{h_0}$ de Einstein de la 20 ES una partición BE de un modo con su punto cero como factor — lo ya calculado eran aplicaciones de Bose.',
    'La frontera del contenido: aquí se construyen las funciones de partición; las distribuciones $\\langle n_k\\rangle=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}\\pm1}$ NO aparecen — llegan en la Nota 25, y con ellas el bloque final del curso.',
  ],

  syllabus: 'U4 · Tema 24',
  provenance:
    'Base: Nota 23 del profesor (5 págs., sin fecha visible en las marcas de página — situada por numeración en la ventana 26-4 → 6-5-2025 del Lote 2), análisis statistical-knowledge/notes/NOTA_23.md y transcripción TRANS-L2-N23.md. El cuerpo de la clase sigue el apunte página a página (la factorización de la pág. 2, los tres recuadros, las retro-referencias de las págs. 4–5); los ejemplos 1–2 completan paso a paso las dos retro-referencias trabajadas en clase por el profesor, y el ejemplo 3 más los ejercicios siguen los «ejercicios representativos a preparar» de la sección F de NOTA_23.md. Erratas del original (μ leída «n», Ξ leída «E⃗», el «1+x^0» duplicado, «statistis») conservadas en cita y unificadas en el cuerpo.',
}
