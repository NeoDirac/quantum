// ════════════════════════════════════════════════════════════════════════════
// NOTA 25 — GRAND CANONICAL PARTITION FUNCTION REMINDER (clase completa)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 25 del profesor (7 págs., clase del 6-5-2025), analizada en
// statistical-knowledge/notes/NOTA_25.md y transcrita en transcripts/
// TRANS-L2-N25.md. El género «Reminder»: las págs. 1–2 consolidan casi
// literalmente la Nota 23, y de la pág. 3 en adelante la nota AÑADE: la
// fugacidad λ=e^{βμ}, el truco λ∂lnΞ/∂λ, LAS DISTRIBUCIONES ⟨n_k⟩ (la pieza
// que el Lote 1 dejó pendiente — la Nota 18 terminó sin ellas), E y PV
// unificados, y todo el aparato DOS (V_d con Γ, g(ε) con deltas, el paso
// suma→integral, las integrales maestras n̄ y u — el punto de partida literal
// de la Nota 26). Es la bisagra de entrada del bloque de gases cuánticos.
// Erratas del original documentadas («presnts», «averge», la línea sin β,
// «u» por μ, «P(5/2)» por Γ(5/2), «Γ is the value of the circumference»):
// citadas sin corregir el original en falso; el cuerpo unifica la notación.

import type { SmLesson } from '../types'

export const LESSON_25: SmLesson = {
  id: 'sm-25',
  nota: 'Nota 25',
  originalTitle: "Grand Canonical Partition Function Reminder",
  lote: 2,
  order: 18,
  title: "El recordatorio gran canónico: llegan las distribuciones ⟨n_k⟩",
  tagline: "La fugacidad λ=e^{βμ}, la re-derivación por ocupaciones y las distribuciones pendientes del Lote 1: ⟨n_k⟩=1/(e^{β(ε_k−μ)}±1), con el aparato DOS completo.",
  difficulty: 3,
  pages: 7,
  figure: 'statistics',
  vignette:
    'Es la clase del **6-5-2025** — un día antes del gas de Fermi — y es una nota de género propio: el «Reminder». Las dos primeras páginas re-derivan, casi palabra por palabra, la factorización de la Nota 23 (la $\\Xi$ por ocupaciones, el $\\pm$ unificado, la condición de convergencia). Y entonces empieza lo nuevo: con la notación $\\lambda=e^{\\beta\\mu}$ (la **fugacidad** — sin nombre propio en la nota) la receta $\\bar N=kT\\,\\partial\\ln\\Xi/\\partial\\mu$ se reescribe como $\\bar N=\\lambda\\,\\partial\\ln\\Xi/\\partial\\lambda$, y al derivar $\\ln\\Xi_{FD}$ y $\\ln\\Xi_{BE}$ los sumandos se revelan uno a uno como las ocupaciones promedio de cada nivel: \n$$\\bar n_{k_{FD}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}+1}\\qquad\\bar n_{k_{BE}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}$$\n — recuadradas en la pág. 4. Son LAS DISTRIBUCIONES que todo el Lote 1 dejó pendientes: la Nota 18 construyó las $\\Xi$ y se cortó sin las $\\langle n_k\\rangle$; aquí llegan completas por la ruta $\\lambda\\partial_\\lambda\\ln\\Xi$ — el truco de derivar del profesor elevado a operador central.\n\nLa segunda mitad monta el aparato que las vuelve OPERATIVAS: la sección «Density of States». El paso de sumas a integrales ($\\frac1{V_d}\\sum_k a(\\varepsilon_k)=\\int a(\\varepsilon)g(\\varepsilon)d\\varepsilon$), la definición formal $g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$ verificada en el renglón siguiente, el volumen de la d-esfera $V_d=\\frac{\\pi^{d/2}}{\\Gamma(1+d/2)}R^d$ — la MISMA fórmula de la N-esfera de la Nota 13p, convocada ahora como herramienta de conteo y comprobada en los casos pequeños $d=1,2,3$ con los $\\Gamma$ de la Nota 13pp.\n\nEl cierre de la nota es literalmente el arranque de la Nota 26: las integrales maestras \n$$\\bar n=\\int_{-\\infty}^{+\\infty}n_{FD}(\\varepsilon)\\,g(\\varepsilon)\\,d\\varepsilon\\qquad u=\\frac{U}{V_d}=\\int_{-\\infty}^{+\\infty}\\varepsilon\\,n_{FD}(\\varepsilon)\\,g(\\varepsilon)\\,d\\varepsilon$$\n — el número y la energía por unidad de volumen de un gas de fermiones. Con las distribuciones y el DOS en la mano, el bloque final del curso (gas de Fermi, metales, paramagnetismo, gas de Bose, condensación) queda abierto. Advertencia notacional: la $\\lambda$ de esta nota se renombrará $z$ en la Nota 27 (donde $\\lambda$ pasará a ser la longitud de onda térmica) — colisión documentada que conviene tener mapeada desde ya.',
  setup: [
    'La definición de partida (Notas 17/18/23): \n$$\\Xi(V,T,\\mu)=\\sum_{N=0}^{\\infty}e^{\\beta\\mu N}Q(N,V,T)\\qquad Q(N,V,T)=\\sum_je^{-\\beta E_j}=\\sum_{\\{n_k\\}}^{*}e^{-\\beta\\sum_i\\varepsilon_in_i}$$\n donde el asterisco de la sumatoria significa $\\sum_in_i=N$ — la MISMA convención $\\sum^*$ de las Notas 14p y 23.',
    'La restricción disuelta (págs. 1–2, re-derivación de la 23): al sumar sobre todos los $N$, cada $n_k$ corre libre entre $0$ y $n_k^{\\max}$; la $\\Xi$ se factoriza en un producto de sumas de un solo modo.',
    'Los rangos que deciden la estadística: fermiones $n_k=0,1$ ($n_k^{\\max}=1$); bosones $n_k=0,1,2,\\ldots$ («there is no restriction in the occupancy») — con la condición de convergencia explícita: «provided that $e^{-\\beta(\\epsilon_k-\\mu)}<1$», es decir $\\mu<\\varepsilon_0$ para el gas de Bose.',
    'La receta de la Nota 17 que aquí se explota: $\\bar N=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}$ — y la observación estructural $\\bar N=\\sum_k\\bar n_k$: el número medio total es la suma de las ocupaciones medias de los niveles.',
    'La notación nueva: «Calling $\\lambda=e^{\\beta\\mu}$» — la fugacidad (nombre que la nota NO usa; llega con la literatura). Con ella $\\Xi_{FD\\atop BE}=\\prod_k(1\\pm\\lambda e^{-\\beta\\epsilon_k})^{\\pm1}$ y la receta se convierte en $\\bar N=\\lambda\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\lambda}\\right)_{V,T}$ — regla de la cadena sobre $\\mu$.',
    'La convención de signos que gobierna la nota: en la forma unificada $\\pm$, los signos SUPERIORES son Fermi-Dirac y los INFERIORES Bose-Einstein — pareja por pareja (paréntesis y exponente).',
    'El volumen de la d-esfera, enunciado como dato general: \n$$V_d=\\frac{\\pi^{d/2}}{\\Gamma\\left(1+\\frac d2\\right)}R^d$$\n — la MISMA fórmula de la N-esfera de la Nota 13p (pág. 8) con $d$ en lugar de $N$; misma herramienta, ahora convocada para el conteo de estados.',
    'La definición formal de la densidad de estados: \n$$g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$$\n con la regla de paso $\\frac1{V_d}\\sum_ka(\\varepsilon_k)=\\int_{-\\infty}^{+\\infty}a(\\varepsilon)\\,g(\\varepsilon)\\,d\\varepsilon$ — «Here the function $g(\\varepsilon)$ is called the **density of states DOS**» (el nombre venía de la Nota 21, pág. 13).',
    'Tres símbolos emparentados que NO son lo mismo: $\\bar n\\equiv\\bar N/V_d$ (densidad media de partículas), $n_{FD}(\\varepsilon)$ (la función CONTINUA de ocupación) y $\\bar n_k$ (la ocupación del nivel discreto $k$) — colisión notacional que el desarrollo debe mantener separada. Y el doble uso de $V_d$ en la nota: el volumen de la d-bola (fórmula) y el volumen del sistema (convención $1/V_d$); en la Nota 26 será simplemente el $V$ de la caja.',
    'Erratas del original documentadas: «presnts» y «averge» (grafías), la línea $e^{\\mu\\sum_in_i}$ sin el $\\beta$ (corregida en el renglón siguiente por el propio profesor), la $\\mu$ transcrita como «u» en todas las fórmulas de las distribuciones, «$P(5/2)$» por $\\Gamma(5/2)$, la frase garbled «Γ is the value of the circumference of a circle» (el contexto es $V_2=\\pi R^2$ con $\\Gamma(2)=1$) — conservadas en cita, unificadas en el cuerpo.',
  ],
  derivation: {
    intro:
      'La cadena de la nota tiene dos tramos: el «Reminder» (de la definición con $\\sum^*$ a la $\\Xi$ factorizada con la condición de convergencia — la Nota 23 re-derivada comprimida) y la extensión nueva (la fugacidad $\\lambda$, el truco $\\lambda\\partial_\\lambda\\ln\\Xi$, las distribuciones $\\bar n_k$ de FD y BE, las fórmulas unificadas de $E$ y $PV$, y el aparato DOS completo: $V_d$ con $\\Gamma$, la $g(\\varepsilon)$ delta y su verificación, y las dos integrales maestras $\\bar n$ y $u$ que abren la Nota 26).',
    steps: [
      {
        title: 'El Reminder: de la definición a la suma por ocupaciones',
        text: 'Punto de partida: $\\Xi=\\sum_{N=0}^{\\infty}e^{\\beta\\mu N}Q$ con $Q=\\sum_{\\{n_k\\}}^{*}e^{-\\beta\\sum_i\\varepsilon_in_i}$ — el asterisco recuerda $\\sum_in_i=N$. Al insertar $Q$, el peso $e^{\\beta\\mu N}$ se convierte en $e^{\\beta\\mu\\sum_in_i}$ (la línea de la transcripción omite el $\\beta$: desliz corregido en el renglón siguiente) y el exponente total se reorganiza: $e^{-\\beta\\sum_j(\\varepsilon_j-\\mu)n_j}$, que se factoriza en producto de potencias $\\prod_k(e^{-\\beta(\\varepsilon_k-\\mu)})^{n_k}$. Resultado recuadrado (pág. 1): \n$$\\Xi(V,T,\\mu)=\\sum_{n_1=0}\\sum_{n_2=0}\\cdots\\sum_{n_k=0}\\prod_k\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}$$\n «This last equation presnts [sic] the grand canonical partition function in terms of the occupation numbers» — la restricción ya no aparece: sumar sobre todos los $N$ la disolvió (el libro mayor de la Nota 23).',
      },
      {
        title: 'La factorización con la condición de convergencia explícita',
        text: 'Las sumas ya son independientes (pág. 2): \n$$\\Xi(V,T,\\mu)=\\prod_k\\;\\sum_{n_k=0}^{n_k^{\\max}}\\left(e^{-\\beta(\\epsilon_k-\\mu)}\\right)^{n_k}$$\n Para fermiones ($n_k=0,1$): el factor es $x^0+x^1$ y queda $\\Xi_{FD}=\\prod_k(1+e^{-\\beta(\\epsilon_k-\\mu)})$ (recuadro). Para bosones ($n_k=0,1,2,\\ldots$): la serie geométrica da $\\Xi_{BE}=\\prod_k\\frac1{1-e^{-\\beta(\\epsilon_k-\\mu)}}$ — y aquí la nota escribe lo que la 23 dejó implícito: «provided that $e^{-\\beta(\\epsilon_k-\\mu)}<1$» — la condición $\\mu<\\varepsilon_0$ del gas de Bose. La forma unificada (recuadro): $\\Xi_{FD\\atop BE}=\\prod_k(1\\pm e^{-\\beta(\\epsilon_k-\\mu)})^{\\pm1}$.',
      },
      {
        title: 'La fugacidad y el truco de derivar respecto a λ',
        text: '«Calling $\\lambda=e^{\\beta\\mu}$» (pág. 3): la $\\Xi$ unificada se reescribe $\\Xi_{FD\\atop BE}=\\prod_k(1\\pm\\lambda e^{-\\beta\\epsilon_k})^{\\pm1}$. La receta de la Nota 17, $\\bar N=kT\\,\\partial\\ln\\Xi/\\partial\\mu$, se transforma con la regla de la cadena: $\\frac{\\partial}{\\partial\\mu}=\\frac{\\partial\\lambda}{\\partial\\mu}\\frac{\\partial}{\\partial\\lambda}=\\beta\\lambda\\frac{\\partial}{\\partial\\lambda}$, y como $kT\\beta=1$: \n$$\\bar N=\\lambda\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\lambda}\\right)_{V,T}$$\n — el truco de derivar del profesor (Notas 14p, 21) convertido en la herramienta estándar del bloque: derivar respecto a $\\lambda$ hace que cada factor del producto contribuya limpio.',
      },
      {
        title: 'FD aplicado: la derivada revela los sumandos',
        text: 'Con $\\ln\\Xi_{FD}=\\sum_k\\ln(1+\\lambda e^{-\\beta\\epsilon_k})$: \n$$\\frac{\\partial\\ln\\Xi_{FD}}{\\partial\\lambda}=\\sum_k\\frac{e^{-\\beta\\epsilon_k}}{1+\\lambda e^{-\\beta\\epsilon_k}}$$\n y multiplicando por $\\lambda$: \n$$\\bar N_{FD}=\\sum_k\\frac{\\lambda e^{-\\beta\\epsilon_k}}{1+\\lambda e^{-\\beta\\epsilon_k}}=\\sum_k\\frac{e^{-\\beta(\\epsilon_k-\\mu)}}{1+e^{-\\beta(\\epsilon_k-\\mu)}}$$\n (con un bloque tachado al margen: el profesor se corrige en vivo — piensa escribiendo). La estructura es la clave: $\\bar N$ es una SUMA de términos, uno por nivel.',
      },
      {
        title: 'La identificación: la distribución de Fermi-Dirac',
        text: 'Como $\\bar N=\\sum_k\\bar n_k$ (la observación de la pág. 3), cada sumando ES la ocupación media de SU nivel. El recuadro de la pág. 4, con su enunciado verbal: «The quantity \n$$\\boxed{\\bar n_{k_{FD}}=\\frac{e^{-\\beta(\\varepsilon_k-\\mu)}}{1+e^{-\\beta(\\varepsilon_k-\\mu)}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}+1}}$$\n indicates the average occupation number for a Fermi-Dirac distribution for state $\\varepsilon_k$» — LA DISTRIBUCIÓN DE FERMI-DIRAC: lo que la Nota 18 dejó pendiente y la orientación del Lote 1 marcaba como «pendiente del profesor». En el límite clásico ($e^{\\beta(\\varepsilon_k-\\mu)}\\gg1$) decae como $e^{-\\beta(\\varepsilon_k-\\mu)}$ — el peso de Boltzmann.',
      },
      {
        title: 'BE análogo: la distribución de Bose-Einstein',
        text: 'Con $\\ln\\Xi_{BE}=-\\sum_k\\ln(1-\\lambda e^{-\\beta\\varepsilon_k})$: \n$$\\lambda\\frac{\\partial\\ln\\Xi_{BE}}{\\partial\\lambda}=\\sum_k\\frac{\\lambda e^{-\\beta\\varepsilon_k}}{1-\\lambda e^{-\\beta\\varepsilon_k}}=\\sum_k\\frac{e^{-\\beta(\\varepsilon_k-\\mu)}}{1-e^{-\\beta(\\varepsilon_k-\\mu)}}\\qquad\\Rightarrow\\qquad\\bar n_{k_{BE}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}$$\n — la distribución de Bose-Einstein: la MISMA función que gobierna los fotones de la Nota 22 y los fonones de la Nota 24 (allí aparecía sin nombre, como $1/(e^{\\beta\\hbar\\omega}-1)$; ahora tiene pedigree). Con la condición $\\mu<\\varepsilon_0$, el denominador nunca se anula — y cuando $\\mu\\to\\varepsilon_0$ diverge: la señal que la Nota 30 convertirá en condensación.',
      },
      {
        title: 'E y PV unificados: los observables por estadística',
        text: 'Pág. 5, «Similarly»: la energía media y el producto $PV$ para ambas estadísticas: \n$$E_{FD\\atop BE}=\\sum_k\\;\\varepsilon_k\\;\\frac{e^{-\\beta(\\varepsilon_k-\\mu)}}{1\\pm e^{-\\beta(\\varepsilon_k-\\mu)}}\\qquad(PV)_{FD\\atop BE}=\\pm kT\\sum_k\\ln\\left(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)}\\right)$$\n — coherentes con el $pV=kT\\ln\\Xi$ de la Nota 17: en FD $\\ln\\Xi=\\sum\\ln(1+\\cdot)$ lleva el signo $+$ directo; en BE $\\ln\\Xi=-\\sum\\ln(1-\\cdot)$, de donde el $\\pm$ general. Cada $\\bar n_k$ se obtiene igual de $\\Xi$; $E$ y $PV$ son las mismas derivadas con $\\varepsilon_k$ o sin él — nada queda como acto de fe.',
      },
      {
        title: 'Density of States: por qué cambiar sumas por integrales',
        text: 'Sección nueva (pág. 5): «It is very convenient to change the summation for integrals. For example, consider $\\bar N_{FD}=\\sum_kn_{FD}(\\varepsilon_k)$». Con $10^{23}$ partículas y niveles apiñados (el ancla $10^{15}$ niveles de la Nota 14, la densidad $10^{28}$ de la 13p), enumerar niveles es imposible y PONDERARLOS es lo natural: la receta general para cualquier cantidad \n$$A=\\frac1{V_d}\\sum_ka(\\varepsilon_k)\\qquad\\longrightarrow\\qquad\\frac1{V_d}\\sum_ka(\\varepsilon_k)=\\int_{-\\infty}^{+\\infty}a(\\varepsilon)\\,g(\\varepsilon)\\,d\\varepsilon$$\n donde el «peine» $g(\\varepsilon)$ dice cuántos niveles hay por unidad de energía.',
      },
      {
        title: 'V_d con Γ: la N-esfera convidada a contar',
        text: 'El volumen de la d-bola, enunciado como dato: $V_d=\\frac{\\pi^{d/2}}{\\Gamma(1+d/2)}R^d$. La verificación con los casos pequeños (el patrón del profesor — y los $\\Gamma$ de la Nota 13pp): $d=1$: $V_1=\\frac{\\pi^{1/2}R}{\\Gamma(3/2)}=\\frac{\\pi^{1/2}R}{\\sqrt\\pi/2}=2R$ (la longitud del segmento; la nota la llama «the diameter of a circle» — desliz verbal conservado); $d=2$: $V_2=\\frac{\\pi R^2}{\\Gamma(2)}=\\pi R^2$ (el área del círculo, con $\\Gamma(2)=1$); $d=3$: con $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ («$P(5/2)$» en la transcripción), $V_3=\\frac{\\pi^{3/2}R^3}{\\frac34\\pi^{1/2}}=\\frac43\\pi R^3$ — «The volume of a sphere». Es EXACTAMENTE la fórmula de la N-esfera de la Nota 13p con $d\\leftrightarrow N$ — el estudiante ya la demostró con el truco gaussiano; aquí se convoca como herramienta de conteo.',
      },
      {
        title: 'La definición delta y su verificación inmediata',
        text: 'La definición formal (págs. 6–7): \n$$g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$$\n Y la verificación en el renglón siguiente — nada queda como acto de fe: insertando en la integral, \n$$\\int_{-\\infty}^{+\\infty}a(\\varepsilon)\\,g(\\varepsilon)d\\varepsilon=\\frac1{V_d}\\sum_k\\int a(\\varepsilon)\\,\\delta(\\varepsilon-\\varepsilon_k)d\\varepsilon=\\frac1{V_d}\\sum_ka(\\varepsilon_k)$$\n «Hence the definition satisfies the equality» — el peine de deltas pesa cada nivel exactamente una vez. Cuando los niveles se apiñan (el límite continuo de la 13p), el peine se vuelve una función suave: esa es la $g(\\varepsilon)$ con la que se integran los gases reales.',
      },
      {
        title: 'Las integrales maestras: el arranque literal de la Nota 26',
        text: '«Density of States for Fermions» (pág. 7): la ocupación discreta $\\bar n_{k_{FD}}=\\frac1{e^{\\beta(\\epsilon_k-\\mu)}+1}$ se convierte en la función continua $n_{FD}(\\epsilon)=\\frac1{e^{\\beta(\\epsilon-\\mu)}+1}$; definiendo la densidad media $\\bar n\\equiv\\bar N/V_d$: \n$$\\bar n=\\frac1{V_d}\\sum_kn_{k_{FD}}(\\epsilon_k)=\\int_{-\\infty}^{+\\infty}n_{FD}(\\epsilon)\\,g(\\epsilon)\\,d\\epsilon\\qquad u=\\frac{U}{V_d}=\\int_{-\\infty}^{+\\infty}\\epsilon\\,n_{FD}(\\epsilon)\\,g(\\epsilon)\\,d\\epsilon$$\n — «This is the average of the total number of particle in a volume $V_d$» y la energía media por unidad de volumen. El par maestro está completo: DOS $\\times$ distribución = observables. La Nota 26 (un día después) empezará exactamente aquí: la caja, el $g(\\varepsilon)\\propto\\varepsilon^{1/2}$ del gas de Fermi y el límite $T\\to0$ de $n_{FD}$.',
      },
    ],
  },
  keyResults: [
    { label: 'La Ξ por ocupaciones', latex: '\\Xi(V,T,\\mu)=\\sum_{n_1=0}\\sum_{n_2=0}\\cdots\\prod_k\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}', note: 'Recuadro pág. 1 — la restricción ∑n_i=N disuelta por la suma sobre N (el Reminder de la Nota 23).' },
    { label: 'La factorización ± con su condición', latex: '\\Xi_{FD\\atop BE}(V,T,\\mu)=\\prod_k\\left(1\\pm e^{-\\beta(\\epsilon_k-\\mu)}\\right)^{\\pm1}', note: 'Recuadro pág. 2 — BE válido «provided that e^{−β(ε_k−μ)}<1», es decir μ<ε_0.' },
    { label: 'La fugacidad y la receta', latex: '\\lambda=e^{\\beta\\mu}\\qquad\\bar N=\\lambda\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\lambda}\\right)_{V,T}', note: '«Calling λ=e^{βμ}» — sin nombre en la nota (fugacidad); la regla de la cadena sobre μ=kT ln λ.' },
    { label: 'La distribución de Fermi-Dirac', latex: '\\bar n_{k_{FD}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}+1}', note: 'Recuadro pág. 4 — la pieza que el Lote 1 dejó pendiente (Nota 18): LLEGÓ.' },
    { label: 'La distribución de Bose-Einstein', latex: '\\bar n_{k_{BE}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}', note: 'La misma función de los fotones (22) y fonones (24) — ahora con nombre y pedigree.' },
    { label: 'Los observables unificados', latex: 'E_{FD\\atop BE}=\\sum_k\\varepsilon_k\\frac{e^{-\\beta(\\varepsilon_k-\\mu)}}{1\\pm e^{-\\beta(\\varepsilon_k-\\mu)}}\\qquad(PV)_{FD\\atop BE}=\\pm kT\\sum_k\\ln\\left(1\\pm e^{-\\beta(\\varepsilon_k-\\mu)}\\right)', note: 'Pág. 5 — coherentes con pV=kT ln Ξ de la Nota 17.' },
    { label: 'El volumen de la d-esfera', latex: 'V_d=\\frac{\\pi^{d/2}}{\\Gamma\\left(1+\\frac d2\\right)}R^d\\qquad(d=1,2,3\\ \\text{verificados})', note: 'La N-esfera de la Nota 13p con d↔N; los Γ de la 13pp: Γ(3/2)=√π/2, Γ(2)=1, Γ(5/2)=3√π/4.' },
    { label: 'La densidad de estados', latex: 'g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)\\qquad\\frac1{V_d}\\sum_ka(\\varepsilon_k)=\\int a(\\varepsilon)g(\\varepsilon)d\\varepsilon', note: 'Definición formal (págs. 6–7) verificada en el renglón siguiente: «Hence the definition satisfies the equality».' },
    { label: 'Las integrales maestras', latex: '\\bar n=\\int n_{FD}(\\epsilon)\\,g(\\epsilon)\\,d\\epsilon\\qquad u=\\int\\epsilon\\,n_{FD}(\\epsilon)\\,g(\\epsilon)\\,d\\epsilon', note: 'Pág. 7 — el punto de partida literal de la Nota 26.' },
  ],
  hints: [
    {
      id: 'h25-1',
      kind: 'reconocimiento',
      title: 'El género «Reminder»: qué repite y qué añade',
      text: 'Como toda nota-recordatorio del profesor (el patrón ya registrado en 23 y que volverá en 27), esta nota CONSOLIDA antes de extender. Saber qué es repaso y qué es nuevo evita estudiar dos veces lo mismo — y no saltarse lo que sí es nuevo.',
      application: {
        steps: [
          { title: 'El repaso (págs. 1–2)', text: 'La definición con $\\sum^*$, la disolución de la restricción, la factorización, $\\Xi_{FD}$, $\\Xi_{BE}$ y la forma $\\pm$ — casi literalmente las págs. 1–4 de la Nota 23 (y las págs. 8–9 de la 18). Si eso está claro, el tramo nuevo arranca en la pág. 3.' },
          { title: 'Lo nuevo (págs. 3–7)', text: 'La notación $\\lambda=e^{\\beta\\mu}$; la receta $\\bar N=\\lambda\\partial_\\lambda\\ln\\Xi$; LAS DISTRIBUCIONES $\\bar n_k$ (pág. 4 — lo que ninguna nota anterior tenía); $E$ y $PV$ unificados; y la sección «Density of States» completa: $V_d$, $g(\\varepsilon)$, el paso suma→integral y las integrales maestras.' },
          { title: 'Por qué el profesor repite', text: 'La re-derivación comprimida no es redundancia: es el patrón «consolidar antes de extender» (15 con 13/13p/13pp; 17 con 16; 23 con 18). El bloque de gases cuánticos (26–31) usa ESTA maquinaria sin volver a derivarla — el Reminder es la puerta de entrada del bloque final del curso.' },
        ],
      },
    },
    {
      id: 'h25-2',
      kind: 'tecnica',
      title: 'Por qué N̄ = λ ∂lnΞ/∂λ: la regla de la cadena, paso a paso',
      text: 'El truco de la pág. 3 merece hacerse explícito (la laguna 1 del análisis pide «por qué λ»): la receta de la Nota 17 está en $\\mu$; la notación cómoda está en $\\lambda$. El puente es la regla de la cadena — y conviene verificarla sobre un caso concreto (ejercicio 3 de la orientación).',
      application: {
        steps: [
          { title: 'La cadena', text: '$\\lambda=e^{\\beta\\mu}$ ⇒ $\\partial\\lambda/\\partial\\mu=\\beta\\lambda$. Para cualquier función: $\\frac{\\partial f}{\\partial\\mu}=\\beta\\lambda\\frac{\\partial f}{\\partial\\lambda}$. Con $\\beta=1/kT$: $kT\\frac{\\partial f}{\\partial\\mu}=\\lambda\\frac{\\partial f}{\\partial\\lambda}$ — la receta $\\bar N=kT\\partial_\\mu\\ln\\Xi$ se convierte en $\\bar N=\\lambda\\partial_\\lambda\\ln\\Xi$ sin perder nada.' },
          { title: 'Por qué conviene', text: 'En $\\Xi_{FD}=\\prod(1+\\lambda e^{-\\beta\\epsilon_k})$, el $\\lambda$ aparece LINEAL en cada factor: $\\lambda\\partial_\\lambda\\ln(1+\\lambda e^{-\\beta\\epsilon_k})=\\frac{\\lambda e^{-\\beta\\epsilon_k}}{1+\\lambda e^{-\\beta\\epsilon_k}}$ — la ocupación del nivel en una línea. Derivar respecto a $\\mu$ habría exigido la cadena en cada factor; respecto a $\\lambda$ es directo.' },
          { title: 'La verificación en dos niveles', text: '$\\Xi_{FD}=(1+\\lambda e^{-\\beta\\epsilon_1})(1+\\lambda e^{-\\beta\\epsilon_2})$. Por un lado $\\lambda\\partial_\\lambda\\ln\\Xi_{FD}=\\frac{\\lambda e^{-\\beta\\epsilon_1}}{1+\\lambda e^{-\\beta\\epsilon_1}}+\\frac{\\lambda e^{-\\beta\\epsilon_2}}{1+\\lambda e^{-\\beta\\epsilon_2}}$. Por otro, $kT\\partial_\\mu\\ln\\Xi_{FD}$ con $\\partial_\\mu=\\beta\\lambda\\partial_\\lambda$: idéntico ✓ — las dos recetas son la misma, y la física ($\\mu\\uparrow\\Rightarrow\\lambda\\uparrow\\Rightarrow\\bar N\\uparrow$) no cambia.' },
        ],
      },
    },
    {
      id: 'h25-3',
      kind: 'tecnica',
      title: 'Un solo nivel: la distribución en su caso mínimo',
      text: 'El ejercicio 2 de la orientación: derivar $\\bar n_k$ (FD y BE) para UN solo nivel — el caso mínimo del método de la pág. 3, donde el producto tiene un factor y la suma $\\bar N=\\sum_k\\bar n_k$ tiene un sumando.',
      application: {
        steps: [
          { title: 'FD, un nivel', text: '$\\Xi_{FD}=1+\\lambda e^{-\\beta\\varepsilon}$ ⇒ $\\ln\\Xi=\\ln(1+\\lambda e^{-\\beta\\varepsilon})$ ⇒ $\\lambda\\partial_\\lambda\\ln\\Xi=\\frac{\\lambda e^{-\\beta\\varepsilon}}{1+\\lambda e^{-\\beta\\varepsilon}}=\\frac{e^{-\\beta(\\varepsilon-\\mu)}}{1+e^{-\\beta(\\varepsilon-\\mu)}}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}$ — la distribución de FD como derivada de un binomio.' },
          { title: 'BE, un nivel', text: '$\\Xi_{BE}=(1-\\lambda e^{-\\beta\\varepsilon})^{-1}$ ⇒ $\\ln\\Xi=-\\ln(1-\\lambda e^{-\\beta\\varepsilon})$ ⇒ $\\lambda\\partial_\\lambda\\ln\\Xi=\\frac{\\lambda e^{-\\beta\\varepsilon}}{1-\\lambda e^{-\\beta\\varepsilon}}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}-1}$ — la de BE, con la condición $\\lambda e^{-\\beta\\varepsilon}<1$.' },
          { title: 'La lectura de los dos resultados', text: 'FD: la ocupación está acotada ($\\bar n_k\\le1$ — Pauli) y decae como Boltzmann a alta energía. BE: sin cota, y DIVERGE cuando $\\mu\\to\\varepsilon$ — el nivel se llena macroscópicamente (la puerta de la condensación de la Nota 30). Las dos conductas extremas del curso, visibles ya en un solo factor.' },
        ],
      },
    },
    {
      id: 'h25-4',
      kind: 'interpretacion',
      title: 'El significado físico de μ y los dos límites de las distribuciones',
      text: 'La laguna 3 del análisis pide conectar el $\\mu$ con la Nota 17 y la laguna 4 los límites $T\\to0$ y clásico. Las dos distribuciones $\\frac1{e^{\\beta(\\varepsilon-\\mu)}\\pm1}$ condensan toda la física del bloque final — conviene leerlas en sus extremos.',
      application: {
        steps: [
          { title: 'Qué es μ', text: 'De la Nota 17: $\\mu$ es el precio energético de agregar una partícula — el multiplicador de la conservación de $N$ ($\\gamma=-\\mu/kT$). Fotones y fonones no lo tienen porque su $N$ no se conserva (Notas 22/24); el gas de electrones de la 26 lo tendrá en el centro de toda la física.' },
          { title: 'El límite T→0 de FD', text: 'Con $\\beta\\to\\infty$: para $\\varepsilon<\\mu$, $e^{\\beta(\\varepsilon-\\mu)}\\to0$ y $\\bar n\\to1$; para $\\varepsilon>\\mu$, $e^{\\beta(\\varepsilon-\\mu)}\\to\\infty$ y $\\bar n\\to0$ — la distribución se vuelve un ESCALÓN. Ese escalón es el mar de Fermi de la Nota 26: aquí está su germen.' },
          { title: 'El límite clásico', text: 'Con $e^{\\beta(\\varepsilon-\\mu)}\\gg1$: $\\frac1{e^{\\beta(\\varepsilon-\\mu)}\\pm1}\\approx e^{-\\beta(\\varepsilon-\\mu)}$ — ambas distribuciones se funden en el peso de Boltzmann. Es el criterio del libro (17.40 de la Nota 18a): con sitio de sobra en los niveles, bosones y fermiones se comportan igual — la «Boltzmann statistics».' },
        ],
      },
    },
    {
      id: 'h25-5',
      kind: 'tecnica',
      title: 'V_d con los Γ de la 13pp: la cadena limpia de los casos pequeños',
      text: 'La laguna 5 del análisis señala los casos intermedios resbalosos de la pág. 6: el $\\Gamma(3/2)$ implícito, la frase de «la circunferencia», el «$P(5/2)$». La cadena limpia, con los valores de la escalera de medios enteros de la Nota 13pp:',
      application: {
        steps: [
          { title: 'd=1', text: '$V_1=\\frac{\\pi^{1/2}R}{\\Gamma(3/2)}$ con $\\Gamma(3/2)=\\frac{\\sqrt\\pi}{2}$: $V_1=\\frac{\\sqrt\\pi R}{\\sqrt\\pi/2}=2R$ — la 1-bola es un segmento de longitud $2R$ (la nota lo llama «the diameter of a circle»: desliz verbal; el resultado 2R es correcto y la transcripción omite el 2 del $\\Gamma$).' },
          { title: 'd=2', text: '$V_2=\\frac{\\pi R^2}{\\Gamma(2)}=\\frac{\\pi R^2}{1}=\\pi R^2$ — el área del círculo. (La frase garbled «Γ is the value of the circumference» vive aquí: lo que se usó fue $\\Gamma(2)=1!=1$.)' },
          { title: 'd=3 y la identidad con la 13p', text: 'Con $\\Gamma(5/2)=\\frac32\\cdot\\frac12\\sqrt\\pi=\\frac34\\sqrt\\pi$ («$P(5/2)$» en la transcripción): $V_3=\\frac{\\pi^{3/2}R^3}{\\frac34\\sqrt\\pi}=\\frac43\\pi R^3$ ✓. Y la identidad estructural: esta $V_d$ ES la fórmula $V_N=C_NR^N$ de la N-esfera de la Nota 13p con $C_N=\\pi^{N/2}/\\Gamma(1+N/2)$ — misma matemática, distinto oficio: allá medía el espacio de fases del gas ideal; aquí contará los niveles de los gases cuánticos (26).' },
        ],
      },
    },
    {
      id: 'h25-6',
      kind: 'interpretacion',
      title: 'El delta como peine de estados: de la suma a la integral',
      text: 'La $g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$ es la definición más abstracta del curso (laguna 6 del análisis). La imagen que la vuelve manejable: un PEINE — una delta por nivel, un diente por estado.',
      application: {
        steps: [
          { title: 'El peine', text: 'Si los niveles son $\\varepsilon_1,\\varepsilon_2,\\ldots$, entonces $g(\\varepsilon)$ es una fila de deltas: picos infinitesimales, uno en cada $\\varepsilon_k$, de peso $1/V_d$. Barra con cualquier $a(\\varepsilon)$: $\\int a(\\varepsilon)g(\\varepsilon)d\\varepsilon$ recoge $a(\\varepsilon_k)$ una vez por diente — exactamente la suma $\\frac1{V_d}\\sum_ka(\\varepsilon_k)$.' },
          { title: 'El continuo', text: 'Cuando los niveles se apiñan (la caja macroscópica: espaciados $\\propto1/L^2$ que se van a cero), el peine se vuelve una función suave — se puede «barrer» sin perder dientes. Ese es el límite continuo de la Nota 13p: la misma idea que convertía el conteo del octante en $\\Phi(\\varepsilon)$.' },
          { title: 'La verificación numérica mínima (complemento)', text: 'Con tres niveles igualmente espaciados $\\varepsilon_k=k\\Delta$ y $a(\\varepsilon)=\\varepsilon^2$: $\\frac1V\\sum_k\\varepsilon_k^2=\\Delta^2(1^2+2^2+3^2)/V=14\\Delta^2/V$; y $\\frac1V\\int\\varepsilon^2\\sum_k\\delta(\\varepsilon-k\\Delta)d\\varepsilon$ da lo mismo término a término ✓ — «Hence the definition satisfies the equality», comprobado a mano (el ejercicio 5 de la orientación).' },
        ],
      },
    },
    {
      id: 'h25-7',
      kind: 'verificacion',
      title: 'El mapa de símbolos n̄ / n_FD(ε) / n̄_k — y las λ que vienen',
      text: 'La laguna 7 del análisis: tres símbolos emparentados conviven en la pág. 7, y la laguna 1 de la 27 ya anuncia la colisión $\\lambda\\to z$. Un mapa explícito evita el cruce de cables en el bloque 26–31.',
      application: {
        steps: [
          { title: 'Las tres n', text: '$\\bar n_k$ — ocupación media del nivel DISCRETO $k$ (número entre 0 y 1 para FD); $n_{FD}(\\varepsilon)$ — la MISMA función leída como continua, lista para integrar; $\\bar n\\equiv\\bar N/V_d$ — la DENSIDAD media de partículas (número por unidad de volumen, no acotado). La cadena: $\\bar n=\\int n_{FD}(\\varepsilon)g(\\varepsilon)d\\varepsilon$ las conecta a todas.' },
          { title: 'Las dos λ del curso', text: 'Aquí $\\lambda=e^{\\beta\\mu}$ (fugacidad). En la Nota 27 el mismo objeto se llamará $z=e^{\\beta\\mu}$ y $\\lambda$ pasará a ser la LONGITUD DE ONDA TÉRMICA $\\lambda=\\sqrt{2\\pi\\hbar^2/mkT}$ — símbolo reciclado con papel distinto. Estudiando la 27: leer $z$ donde aquí se leía $\\lambda$.' },
          { title: 'El doble V_d', text: 'En esta nota $V_d$ hace doble duty: el volumen de la d-bola ($\\frac{\\pi^{d/2}R^d}{\\Gamma(1+d/2)}$) y el volumen del sistema en la convención $1/V_d$. En la Nota 26 el segundo será simplemente $V$ (la caja); el primero se usa solo como herramienta. Con el mapa en la mano, ninguna fórmula de la 26 sorprende.' },
        ],
      },
    },
    {
      id: 'h25-8',
      kind: 'verificacion',
      title: 'El par maestro con g(ε)∝ε^{1/2}: ensayo general de la Nota 26',
      text: 'Las integrales $\\bar n=\\int n_{FD}g\\,d\\varepsilon$ y $u=\\int\\varepsilon n_{FD}g\\,d\\varepsilon$ son el punto de partida literal de la Nota 26. Un ensayo con la $g\\propto\\varepsilon^{1/2}$ que allí se derivará — y el límite $T\\to0$ — muestra por qué esta nota es la bisagra del bloque.',
      application: {
        steps: [
          { title: 'El T→0 del par', text: 'Con $n_{FD}$ convertida en escalón (pista h25-4): $\\bar n=\\int_0^{\\mu}g(\\varepsilon)d\\varepsilon$ y $u=\\int_0^{\\mu}\\varepsilon g(\\varepsilon)d\\varepsilon$ — el conteo del mar de Fermi: todas las integrales se vuelven geométricas (el volumen bajo la $g$ hasta $\\mu$).' },
          { title: 'Con g(ε)=Aε^{1/2}', text: '$\\bar n=A\\int_0^{\\mu}\\varepsilon^{1/2}d\\varepsilon=\\frac{2A}{3}\\mu^{3/2}$ y $u=A\\int_0^{\\mu}\\varepsilon^{3/2}d\\varepsilon=\\frac{2A}{5}\\mu^{5/2}$ — de donde $u/\\bar n=\\frac35\\mu$: la razón $\\frac35$ que la Nota 26 recuadrará como $\\bar E=\\frac35N\\varepsilon_F$.' },
          { title: 'La antena de la 26', text: 'En la Nota 26, $\\mu(T=0)=\\varepsilon_F$, la $A$ será $\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}$ con $g_s=2$, y estas integrales entregarán $\\varepsilon_F$, $T_F$ y $\\bar E$. Quien domine el par maestro de esta página ya tiene la mitad del gas de Fermi resuelto — el Reminder no era un repaso: era la preparación.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e25-1', q: 'Escriba la $\\Xi$ gran canónica en términos de números de ocupación (el recuadro de la pág. 1), explique el papel del asterisco en $\\sum^*$ y por qué al sumar sobre todos los $N$ la restricción $\\sum_in_i=N$ desaparece.', hintIndex: 0 },
    { id: 'e25-2', q: 'Derive las distribuciones $\\bar n_{k_{FD}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}+1}$ y $\\bar n_{k_{BE}}=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}$ desde $\\bar N=\\lambda\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\lambda}\\right)_{V,T}$, indicando la condición de convergencia del caso bosónico.', hintIndex: 2 },
    { id: 'e25-3', q: 'Verifique la equivalencia $\\bar N=kT\\frac{\\partial\\ln\\Xi}{\\partial\\mu}=\\lambda\\frac{\\partial\\ln\\Xi}{\\partial\\lambda}$ sobre la $\\Xi_{FD}$ de un sistema de dos niveles, mostrando la regla de la cadena completa.', hintIndex: 1 },
    { id: 'e25-4', q: 'Enuncie la definición formal $g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$, verifique que reproduce la suma $\\frac1{V_d}\\sum_ka(\\varepsilon_k)$ al integrar, y escriba las dos integrales maestras $\\bar n$ y $u$ para fermiones.', hintIndex: 5 },
    { id: 'e25-5', q: 'Escriba el volumen de la d-esfera $V_d=\\frac{\\pi^{d/2}}{\\Gamma(1+d/2)}R^d$ y verifique los casos $d=1,2,3$ con los valores $\\Gamma(3/2)=\\frac{\\sqrt\\pi}{2}$, $\\Gamma(2)=1$ y $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ de la Nota 13pp.', hintIndex: 4 },
  ],
  commonMistakes: [
    'La colisión de las λ: en esta nota $\\lambda=e^{\\beta\\mu}$ (la fugacidad); en la Nota 27 el mismo objeto se llama $z$ y $\\lambda$ pasa a ser la longitud de onda térmica — al cruzar notas hay que renombrar o el cálculo se cruza.',
    'Invertir la convención ±: los signos superiores son FD ($1+e^{-\\beta(\\epsilon_k-\\mu)}$) y los inferiores BE ($(1-e^{-\\beta(\\epsilon_k-\\mu)})^{-1}$) — pareja por pareja, paréntesis y exponente.',
    'Confundir los tres símbolos emparentados: $\\bar n$ (densidad, $\\bar N/V_d$), $n_{FD}(\\varepsilon)$ (función continua de ocupación) y $\\bar n_k$ (ocupación del nivel discreto) — tres objetos distintos con una sola letra.',
    'Aplicar la distribución BE sin la condición $e^{-\\beta(\\epsilon_k-\\mu)}<1$: exige $\\mu$ por debajo de todos los niveles; ignorarla hace diverger silenciosamente el nivel fundamental.',
    'Atribuir las distribuciones a la Nota 18 o a la 23: el Lote 1 las dejó PENDIENTES — la 18 construyó las $\\Xi$ sin las $\\langle n_k\\rangle$; AQUÍ (pág. 4) llegan por la ruta $\\lambda\\partial_\\lambda\\ln\\Xi$.',
    'Perder el $1/V_d$ al pasar de sumas a integrales (o usar el $V_d$-bola donde va el $V_d$-sistema): la convención de la definición $g(\\varepsilon)=\\frac1{V_d}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$ es la que la Nota 26 heredará como $1/V$.',
  ],
  prerequisites: ['sm-17', 'sm-18', 'sm-23', 'sm-13p'],
}
