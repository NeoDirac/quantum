// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 25 «Grand Canonical Partition Function Reminder».
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/25.ts, sm-25) en index.ts. REGLA de
// fidelidad: la base es la Nota 25 del profesor (7 págs., clase del 6-5-2025),
// analizada en notes/NOTA_25.md y transcrita en transcripts/TRANS-L2-N25.md.
// Los ejemplos 1–2 desarrollan contenido propio de la nota (la derivación de
// las distribuciones de sus págs. 3–4, reducida a UN nivel; y las tres
// verificaciones de V_d de su pág. 6); el ejemplo 3 y los ejercicios siguen
// los «ejercicios representativos a preparar» de la sección F de NOTA_25.md
// (el peine de deltas, la equivalencia kT∂μ = λ∂λ, los dos niveles a mano y
// el par maestro como ensayo de la Nota 26).

import type { SmLessonEnrichment } from '../types'

export const ENRICH_25: SmLessonEnrichment = {
  objectives: [
    'Operar el «Reminder»: re-derivar comprimido la factorización de la $\\Xi$ gran canónica por números de ocupación (con la convención $\\sum^*$) hasta las formas $\\Xi_{FD}$, $\\Xi_{BE}$ y la unificada $\\pm$ con su condición de convergencia.',
    'Dominar la fugacidad $\\lambda=e^{\\beta\\mu}$ y su receta $\\bar N=\\lambda\\partial\\ln\\Xi/\\partial\\lambda$ — por qué es equivalente a $kT\\partial\\ln\\Xi/\\partial\\mu$ y por qué hace que las ocupaciones $\\bar n_k$ salgan en una línea por nivel.',
    'Derivar y manejar las distribuciones $\\bar n_{k_{FD}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}+1}$ y $\\bar n_{k_{BE}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}$ — la pieza pendiente del Lote 1 — con sus límites $T\\to0$ y clásico.',
    'Construir el aparato de densidad de estados: el volumen $V_d$ con la función $\\Gamma$, la definición formal $g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$ con su verificación, y el paso de sumas a integrales.',
    'Ensamblar el par maestro $\\bar n=\\int n_{FD}g\\,d\\varepsilon$ y $u=\\int\\varepsilon n_{FD}g\\,d\\varepsilon$ — el punto de partida literal del gas de Fermi de la Nota 26 y de todo el bloque cuántico final.',
  ],

  examples: [
    {
      id: 'ex25-1',
      title: 'La distribución de Fermi-Dirac, nivel a nivel (las págs. 3–4 de la nota)',
      source: 'professor',
      statement:
        'La pág. 3 de la nota deriva $\\bar N_{FD}$ desde $\\ln\\Xi_{FD}$ y la pág. 4 recuadra la distribución. Redúzcalo al caso mínimo: UN solo nivel de energía $\\varepsilon$. (a) Escriba $\\Xi_{FD}$ del nivel y su logaritmo. (b) Aplique $\\bar n=\\lambda\\partial\\ln\\Xi/\\partial\\lambda$. (c) Reescriba el resultado en la forma recuadrada y verifique el límite clásico.',
      solution: [
        '**(a) El nivel único.** Con un solo estado de energía $\\varepsilon$, la función de partición gran canónica fermiónica es un binomio: $\\Xi_{FD}=1+\\lambda e^{-\\beta\\varepsilon}$ — las dos ocupaciones permitidas ($n=0$ y $n=1$) con sus pesos $1$ y $\\lambda e^{-\\beta\\varepsilon}=e^{-\\beta(\\varepsilon-\\mu)}$. Su logaritmo: $\\ln\\Xi_{FD}=\\ln(1+\\lambda e^{-\\beta\\varepsilon})$.',
        '**(b) La derivada.** $\\bar n=\\lambda\\frac{\\partial}{\\partial\\lambda}\\ln(1+\\lambda e^{-\\beta\\varepsilon})=\\lambda\\cdot\\frac{e^{-\\beta\\varepsilon}}{1+\\lambda e^{-\\beta\\varepsilon}}=\\frac{\\lambda e^{-\\beta\\varepsilon}}{1+\\lambda e^{-\\beta\\varepsilon}}$ — idéntico al sumando que la nota obtiene dentro de $\\bar N_{FD}=\\sum_k(\\cdots)$: con UN nivel, la suma entera ES la ocupación del nivel.',
        '**(c) La forma recuadrada.** Multiplicando numerador y denominador por $e^{\\beta(\\varepsilon-\\mu)}$: \n$$\\bar n_{FD}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}$$\n — el recuadro de la pág. 4. Límite clásico ($e^{\\beta(\\varepsilon-\\mu)}\\gg1$): $\\bar n\\to e^{-\\beta(\\varepsilon-\\mu)}$, el peso de Boltzmann; a $T\\to0$: el escalón $\\bar n\\to1$ ($\\varepsilon<\\mu$) o $0$ ($\\varepsilon>\\mu$) — el germen del mar de Fermi de la Nota 26.',
      ],
      result: '\\bar n_{FD}=\\frac{\\lambda e^{-\\beta\\varepsilon}}{1+\\lambda e^{-\\beta\\varepsilon}}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}',
    },
    {
      id: 'ex25-2',
      title: 'Las tres V_d verificadas con los Γ de la Nota 13pp (la pág. 6 de la nota)',
      source: 'professor',
      statement:
        'La nota verifica el dato general $V_d=\\frac{\\pi^{d/2}}{\\Gamma(1+d/2)}R^d$ con los casos pequeños $d=1,2,3$ — el patrón del profesor. Complete la cadena limpia usando $\\Gamma(3/2)=\\frac{\\sqrt\\pi}{2}$, $\\Gamma(2)=1$ y $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ (la escalera de medios enteros de la Nota 13pp), e indique los deslices de la transcripción que la nota arrastra.',
      solution: [
        '**d=1: el segmento.** $V_1=\\frac{\\pi^{1/2}R}{\\Gamma(3/2)}=\\frac{\\sqrt\\pi\\,R}{\\sqrt\\pi/2}=2R$ — la 1-bola es el segmento $[-R,R]$, de longitud $2R$. La transcripción escribe «$\\frac{\\pi^{1/2}R}{\\pi^{1/2}}=2R$» (omite el factor 2 del $\\Gamma(3/2)$) y llama al resultado «the diameter of a circle» — desliz verbal: se trata del segmento unidimensional; el resultado $2R$ es el correcto.',
        '**d=2: el círculo.** $V_2=\\frac{\\pi R^2}{\\Gamma(2)}=\\pi R^2$ — el área del círculo, con $\\Gamma(2)=1!=1$. (La frase garbled de la transcripción, «Γ is the value of the circumference of a circle», vive en este paso: lo único que se usó fue $\\Gamma(2)=1$.).',
        '**d=3: la esfera.** $V_3=\\frac{\\pi^{3/2}R^3}{\\Gamma(5/2)}=\\frac{\\pi^{3/2}R^3}{\\frac34\\sqrt\\pi}=\\frac43\\pi R^3$ — «The volume of a sphere» (la transcripción escribe «$P(5/2)$»: la $\\Gamma$ manuscrita leída como P). Con los tres casos verificados, la fórmula general queda ganada — y se reconoce como la MISMA $V_N$ de la N-esfera de la Nota 13p con $d\\leftrightarrow N$: la herramienta que allí midió el espacio de fases aquí contará niveles.',
      ],
      result: 'V_1=2R,\\qquad V_2=\\pi R^2,\\qquad V_3=\\tfrac43\\pi R^3\\qquad\\text{de }V_d=\\frac{\\pi^{d/2}}{\\Gamma\\left(1+\\tfrac d2\\right)}R^d',
    },
    {
      id: 'ex25-3',
      title: 'El peine de deltas: la suma como integral, comprobado a mano',
      source: 'complement',
      statement:
        'Complemento (ejercicio 5 de la orientación de NOTA_25.md). Considere tres niveles igualmente espaciados $\\varepsilon_k=k\\Delta$ ($k=1,2,3$) y la cantidad $A=\\frac1V\\sum_ka(\\varepsilon_k)$ con $a(\\varepsilon)=\\varepsilon^2$. (a) Evalúe la suma directamente. (b) Escriba la $g(\\varepsilon)$ delta de estos niveles y evalúe $\\int a(\\varepsilon)g(\\varepsilon)d\\varepsilon$. (c) Verifique la igualdad y explique qué pasa con el peine cuando los niveles se apiñan.',
      solution: [
        '**(a) La suma.** $\\frac1V\\sum_{k=1}^3\\varepsilon_k^2=\\frac{\\Delta^2}{V}(1^2+2^2+3^2)=\\frac{14\\,\\Delta^2}{V}$ — tres términos, uno por nivel: así corre la suma original.',
        '**(b) La integral con el peine.** $g(\\varepsilon)=\\frac1V\\sum_{k=1}^3\\delta(\\varepsilon-k\\Delta)$ — tres dientes en $\\Delta,2\\Delta,3\\Delta$, de peso $1/V$. Entonces $\\int_{-\\infty}^{+\\infty}\\varepsilon^2g(\\varepsilon)d\\varepsilon=\\frac1V\\sum_{k=1}^3\\int\\varepsilon^2\\delta(\\varepsilon-k\\Delta)d\\varepsilon=\\frac1V\\sum_{k=1}^3(k\\Delta)^2=\\frac{14\\Delta^2}{V}$ — cada delta recoge el valor de $a$ en SU nivel, término a término.',
        '**(c) La igualdad y el continuo.** Ambos resultados coinciden exactamente — «Hence the definition satisfies the equality» de la pág. 7, comprobado en el caso más chico posible. Cuando los niveles se apiñan ($\\Delta\\to0$ con densidad fija, la caja macroscópica de la 13p), la fila de dientes se vuelve una función suave: la $g(\\varepsilon)$ con la que la Nota 26 integrará el gas de Fermi. La delta no es un adorno formal: es el eslabón exacto entre la suma discreta y la integral continua.',
      ],
      result: '\\frac1V\\sum_{k=1}^3\\varepsilon_k^2=\\int\\varepsilon^2\\,g(\\varepsilon)d\\varepsilon=\\frac{14\\,\\Delta^2}{V}\\qquad\\text{con }g(\\varepsilon)=\\frac1V\\sum_k\\delta(\\varepsilon-\\varepsilon_k)',
    },
  ],

  exercises: [
    {
      id: 'ej25-1',
      title: 'La fugacidad: qué es y qué mide',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La nota introduce $\\lambda=e^{\\beta\\mu}$ sin nombre ni motivación (la laguna 1 del análisis). (a) Explique la lectura física de $\\lambda$: ¿qué le pasa cuando $\\mu$ sube, y por qué eso aumenta $\\bar N$? (b) Conéctela con el multiplicador $\\gamma$ de la maximización de la Nota 17. (c) Explique por qué fotones y fonones corresponden a $\\lambda$ degenerado y qué nombre recibirá este objeto en la Nota 27.',
      hint: 'En la 17, γ = −μ/kT es el multiplicador de la restricción de partículas; y en la 27 la fugacidad reaparece con otro nombre.',
      solution: [
        '**(a)** $\\lambda=e^{\\beta\\mu}$ es creciente en $\\mu$: subir el potencial químico (abrir la llave de partículas) sube la fugacidad y llena los niveles — $\\bar n_k\\propto\\lambda e^{-\\beta\\varepsilon_k}$ a baja densidad. La fugacidad mide «cuántas partículas quiere meter» el reservorio: $\\lambda\\to0$ es el vacío; $\\lambda$ grande es un gas denso.',
        '**(b)** En la maximización gran canónica de la Nota 17, la restricción $\\sum_{Nj}a_{Nj}N=\\bar N$ trae el multiplicador $\\gamma$, con $\\gamma=-\\mu/kT$: el peso de cada estado es $e^{-\\beta[U_{Nj}-\\mu N]}$. Agrupando: $e^{\\beta\\mu N}=\\lambda^N$ — la fugacidad es el multiplicador de partículas re-empaquetado. Por eso $\\bar N$ sale de derivar $\\ln\\Xi$ respecto a $\\lambda$: es la receta de Lagrange en notación exponencial.',
        '**(c)** Fotones y fonones no conservan $N$ (Notas 22/24): no hay multiplicador, $\\mu=0$ y $\\lambda=1$ — la fugacidad degenerada. En la Nota 27 el mismo $\\lambda=e^{\\beta\\mu}$ reaparecerá renombrado $z$ (y $\\lambda$ pasará a ser la longitud de onda térmica): las integrales de Fermi $f_n(z)$ de la 27 son las sumas de esta nota convertidas en funciones estándar.',
      ],
    },
    {
      id: 'ej25-2',
      title: 'La distribución de Bose-Einstein con su condición de convergencia',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Siguiendo la pág. 4 de la nota: (a) parta de $\\Xi_{BE}=(1-\\lambda e^{-\\beta\\varepsilon})^{-1}$ para UN nivel y derive $\\bar n_{BE}$ vía $\\lambda\\partial\\ln\\Xi/\\partial\\lambda$. (b) Reescriba en la forma $\\frac1{e^{\\beta(\\varepsilon-\\mu)}-1}$ y establezca la condición de convergencia en términos de $\\mu$ y $\\varepsilon$. (c) Discuta qué anuncia la divergencia cuando $\\mu\\to\\varepsilon$.',
      hint: 'ln Ξ_BE = −ln(1−λe^{−βε}); y el denominador 1−λe^{−βε} nunca debe anularse.',
      solution: [
        '**(a)** $\\ln\\Xi_{BE}=-\\ln(1-\\lambda e^{-\\beta\\varepsilon})$, así que $\\bar n_{BE}=\\lambda\\frac{\\partial}{\\partial\\lambda}\\left[-\\ln(1-\\lambda e^{-\\beta\\varepsilon})\\right]=\\frac{\\lambda e^{-\\beta\\varepsilon}}{1-\\lambda e^{-\\beta\\varepsilon}}$ — la suma sobre el nivel con las ocupaciones $0,1,2,\\ldots$ ya hecha por la serie geométrica.',
        '**(b)** Con $\\lambda e^{-\\beta\\varepsilon}=e^{-\\beta(\\varepsilon-\\mu)}$: multiplicando por $e^{\\beta(\\varepsilon-\\mu)}$ arriba y abajo, $\\bar n_{BE}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}-1}$. La condición «provided that $e^{-\\beta(\\epsilon_k-\\mu)}<1$» (pág. 2) es $\\varepsilon>\\mu$ — válida para TODOS los niveles solo si $\\mu<\\varepsilon_0$: el potencial químico del gas de Bose ideal vive por debajo del nivel más bajo.',
        '**(c)** Cuando $\\mu\\to\\varepsilon_0$ (por debajo del estado fundamental), el denominador del modo $k=0$ tiende a cero y $\\bar n_0\\to\\infty$: el estado fundamental se llena macroscópicamente. La nota no desarrolla este límite — es la señal que la Nota 30 convertirá en la condensación de Bose-Einstein, con $z=\\lambda\\to1$ y la fracción de condensado $1-(T/T_c)^{3/2}$. La condición de convergencia no es un tecnicismo: es la frontera de una transición de fase.',
      ],
    },
    {
      id: 'ej25-3',
      title: 'Un sistema de dos niveles: Ξ, N̄, E y PV completos',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Complemento (ejercicios 1 y 3 de la orientación). Un sistema tiene dos niveles $\\varepsilon_1$ y $\\varepsilon_2$. Para la estadística FD: (a) escriba $\\Xi$, (b) calcule $\\bar N$ con $\\lambda\\partial\\ln\\Xi/\\partial\\lambda$, (c) calcule $E$ con la fórmula unificada de la pág. 5 y (d) escriba $PV=kT\\ln\\Xi$. Verifique que en el límite $\\lambda e^{-\\beta\\varepsilon_k}\\ll1$ todo se reduce al comportamiento clásico.',
      hint: 'E = Σ ε_k · (λe^{−βε_k})/(1±λe^{−βε_k}); y PV = kT ln Ξ (Nota 17).',
      solution: [
        '**(a)** $\\Xi_{FD}=(1+\\lambda e^{-\\beta\\varepsilon_1})(1+\\lambda e^{-\\beta\\varepsilon_2})$ — el producto de dos binomios, uno por nivel (las cuatro ocupaciones permitidas: $\\{0,0\\},\\{1,0\\},\\{0,1\\},\\{1,1\\}$).',
        '**(b)** $\\ln\\Xi=\\ln(1+\\lambda e^{-\\beta\\varepsilon_1})+\\ln(1+\\lambda e^{-\\beta\\varepsilon_2})$ ⇒ $\\bar N=\\frac{\\lambda e^{-\\beta\\varepsilon_1}}{1+\\lambda e^{-\\beta\\varepsilon_1}}+\\frac{\\lambda e^{-\\beta\\varepsilon_2}}{1+\\lambda e^{-\\beta\\varepsilon_2}}=\\bar n_1+\\bar n_2$ — la suma se reparte nivel a nivel, cada sumando con su distribución FD.',
        '**(c)** Con la fórmula unificada: $E=\\varepsilon_1\\frac{\\lambda e^{-\\beta\\varepsilon_1}}{1+\\lambda e^{-\\beta\\varepsilon_1}}+\\varepsilon_2\\frac{\\lambda e^{-\\beta\\varepsilon_2}}{1+\\lambda e^{-\\beta\\varepsilon_2}}=\\varepsilon_1\\bar n_1+\\varepsilon_2\\bar n_2$ — la energía media es la suma de «energía del nivel × ocupación media»: la lectura directa del formalismo.',
        '**(d)** $PV=kT\\ln\\Xi=kT\\left[\\ln(1+\\lambda e^{-\\beta\\varepsilon_1})+\\ln(1+\\lambda e^{-\\beta\\varepsilon_2})\\right]$ — el $+$ del $\\pm$ unificado (FD). **Límite clásico** ($\\lambda e^{-\\beta\\varepsilon_k}\\ll1$): $\\bar n_k\\to\\lambda e^{-\\beta\\varepsilon_k}$, $E\\to\\lambda(\\varepsilon_1e^{-\\beta\\varepsilon_1}+\\varepsilon_2e^{-\\beta\\varepsilon_2})$ y $PV\\to kT\\lambda(e^{-\\beta\\varepsilon_1}+e^{-\\beta\\varepsilon_2})$ — todo boltzmanniano: la estadística desaparece cuando hay sitio de sobra (el criterio 17.40 de la Nota 18a).',
      ],
    },
    {
      id: 'ej25-4',
      title: 'El par maestro como ensayo del gas de Fermi (T=0)',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Las integrales maestras de la pág. 7 son el arranque de la Nota 26. Ensáyelas con la forma que allí se derivará: $g(\\varepsilon)=A\\varepsilon^{1/2}$ y $n_{FD}$ convertida en escalón a $T\\to0$ (con $\\mu(T=0)\\equiv\\varepsilon_F$). (a) Calcule $\\bar n$ y $u$. (b) Obtenga la razón $u/\\bar n$ e interprete el $\\frac35$. (c) Despeje $\\varepsilon_F$ en función de $\\bar n$ y $A$.',
      hint: 'Con el escalón, las integrales van de 0 a ε_F: ∫ε^{1/2}dε = (2/3)ε_F^{3/2} y ∫ε^{3/2}dε = (2/5)ε_F^{5/2}.',
      solution: [
        '**(a)** A $T=0$, $n_{FD}(\\varepsilon)=1$ para $\\varepsilon<\\varepsilon_F$ y $0$ después: \n$$\\bar n=\\int_0^{\\varepsilon_F}A\\varepsilon^{1/2}d\\varepsilon=\\frac{2A}{3}\\varepsilon_F^{3/2}\\qquad u=\\int_0^{\\varepsilon_F}A\\varepsilon^{3/2}d\\varepsilon=\\frac{2A}{5}\\varepsilon_F^{5/2}$$\n — el número y la energía por unidad de volumen del mar de Fermi.',
        '**(b)** $\\frac{u}{\\bar n}=\\frac{2A\\varepsilon_F^{5/2}/5}{2A\\varepsilon_F^{3/2}/3}=\\frac35\\varepsilon_F$ — la energía media POR PARTÍCULA del gas degenerado es $\\frac35$ de la energía de corte. El $\\frac35$ es geométrico: pesa la $g(\\varepsilon)\\propto\\varepsilon^{1/2}$ creciente, así que el promedio queda por debajo del tope. (La Nota 26 lo recuadrará como $\\bar E=\\frac35N\\varepsilon_F$.).',
        '**(c)** De $\\bar n=\\frac{2A}{3}\\varepsilon_F^{3/2}$: $\\varepsilon_F=\\left(\\frac{3\\bar n}{2A}\\right)^{2/3}$ — la energía de corte fijada por la densidad. Con el $A=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}$ (con $g_s=2$ incluido) de la Nota 26: $\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(3\\pi^2\\frac NV\\right)^{2/3}$ — exactamente el recuadro de la 26. Este ejercicio ES el gas de Fermi a $T=0$ en miniatura: la nota-recordatorio deja el bloque listo.',
      ],
    },
  ],

  applications: [
    'Las distribuciones $\\bar n_{FD}$ y $\\bar n_{BE}$ son la puerta del bloque final: el escalón $T\\to0$ de la FD abre el mar de Fermi (Nota 26) y la linealidad $C_V\\propto T$ de los metales (Nota 27); la BE con $\\mu\\to\\varepsilon_0$ abre la condensación (Notas 30–31).',
    'La $\\bar n_{BE}=\\frac1{e^{\\beta\\hbar\\omega}-1}$ es la MISMA función que aparecía sin nombre en los fotones de la Nota 22 y los fonones de la Nota 24 — ahora identificada: el espectro de Planck y la ley $T^3$ de Debye eran distribuciones BE aplicadas a sendos gases de cuasipartículas.',
    'El aparato DOS ($V_d$, $g(\\varepsilon)$ delta, paso suma→integral) es la herramienta con la que la Nota 26 construye $g(\\varepsilon)\\propto\\varepsilon^{1/2}$ del gas de electrones y la Nota 29 su espejo bosónico — y con la que se cuentan niveles en cualquier sistema cuántico confinado.',
    'La fugacidad $\\lambda=e^{\\beta\\mu}$ reaparecerá renombrada $z$ en la Nota 27 (integrales de Fermi $f_n(z)$) y en las $g_n(z)$ de las Notas 30–31: un solo parámetro recorre todo el bloque de gases cuánticos — diluido ($\\lambda\\ll1$, régimen de Boltzmann) hasta degenerado ($\\lambda\\to1$, condensación).',
  ],

  synthesis: [
    'El «Reminder» consolida y extiende: las págs. 1–2 re-derivan la $\\Xi$ factorizada de la Nota 23 (con $\\sum^*$ y la condición $e^{-\\beta(\\epsilon_k-\\mu)}<1$ explícita); de la pág. 3 en adelante todo es nuevo y operativo.',
    'El truco de la fugacidad: $\\lambda=e^{\\beta\\mu}$ convierte $\\bar N=kT\\partial_\\mu\\ln\\Xi$ en $\\bar N=\\lambda\\partial_\\lambda\\ln\\Xi$ — y al derivar los logaritmos de los productos, cada nivel entrega su ocupación media en una línea.',
    'LAS DISTRIBUCIONES llegaron: $\\bar n_{k_{FD}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}+1}$ y $\\bar n_{k_{BE}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}$ (recuadros, pág. 4) — la pieza que la Nota 18 dejó pendiente; con ellas, $E=\\sum_k\\varepsilon_k\\bar n_k$ y $(PV)=\\pm kT\\sum_k\\ln(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)})$.',
    'Los límites ordenan la física: $T\\to0$ convierte la FD en escalón (el mar de Fermi de la 26); $e^{\\beta(\\varepsilon-\\mu)}\\gg1$ funde FD y BE en el peso de Boltzmann (el criterio clásico 17.40); $\\mu\\to\\varepsilon_0$ diverge la BE (la condensación de la 30).',
    'El DOS formal: $g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$ — el peine de niveles que, integrado, reproduce la suma exactamente; con $V_d=\\frac{\\pi^{d/2}}{\\Gamma(1+d/2)}R^d$ (la N-esfera de la 13p con $d\\leftrightarrow N$, verificada en $d=1,2,3$ con los $\\Gamma$ de la 13pp).',
    'El par maestro $\\bar n=\\int n_{FD}g\\,d\\varepsilon$, $u=\\int\\varepsilon n_{FD}g\\,d\\varepsilon$ es el punto de partida literal de la Nota 26 — quien lo domine ya tiene medio gas de Fermi resuelto.',
  ],

  date: '6-5-2025',
  syllabus: 'U4 · Tema 26',
  provenance:
    'Base: Nota 25 del profesor (7 págs., clase del 6-5-2025 — un día antes de la Nota 26), análisis statistical-knowledge/notes/NOTA_25.md y transcripción TRANS-L2-N25.md. El cuerpo de la clase sigue el apunte página a página (el Reminder de las págs. 1–2, el truco λ de la pág. 3, los recuadros de las distribuciones en la pág. 4, la sección «Density of States» de las págs. 5–7); los ejemplos 1–2 desarrollan en su caso mínimo contenido propio de la nota (la derivación de las págs. 3–4 reducida a un nivel, y las verificaciones de V_d de la pág. 6), y el ejemplo 3 más los ejercicios siguen los «ejercicios representativos a preparar» de la sección F de NOTA_25.md. Erratas del original («presnts», «averge», la línea sin β, «u» por μ, «P(5/2)», la frase de la circunferencia) conservadas en cita, unificadas en el cuerpo.',
}
