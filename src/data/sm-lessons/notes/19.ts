// ════════════════════════════════════════════════════════════════════════════
// NOTA 19 — SOME FURTHER CONSIDERATIONS ON DISTRIBUTIONS
// ════════════════════════════════════════════════════════════════════════════
// Clase manuscrita del 30-4-2025 (12 págs.), primera nota del Lote 2. Contenido
// construido SOLO a partir de statistical-knowledge/notes/NOTA_19.md (secciones
// C.1–C.10, lagunas de la sección F y anexo de erratas). Grafías del profesor
// conservadas en citas («undistinguishable», «It follors», las sumas barradas
// ∑̄); la notación del cuerpo didáctico usa grafía estándar. Erratas marcadas
// sin corregir en falso: la forma BE con /2! de la pág. 4 (16/2!=8≠10 — es la
// forma del límite clásico), los deslices de Stirling de las págs. 11–12 y el
// exponente 3N/2 omitido en la pág. 9 (Anexo de NOTA_19.md).

import type { SmLesson } from '../types'

export const LESSON_19: SmLesson = {
  id: 'sm-19',
  nota: 'Nota 19',
  originalTitle: "Some further considerations on distributions",
  lote: 2,
  order: 12,
  title: "Distribuciones: distinguibles, sumas barradas y el criterio q^N/N!",
  tagline: "El despliegue 2 partículas×4 niveles: Q=q_a·q_b·q_c para distinguibles frente a las sumas barradas de idénticos, y el nacimiento del criterio niveles≫N.",
  difficulty: 2,
  pages: 12,
  figure: 'statistics',
  vignette:
    'Es la **primera nota manuscrita del Lote 2** (clase del 30-4-2025), y su misión es convertir el formalismo de las Notas 16/18/18a en termodinámica verificable: el gas ideal, «a low-density gas where there is no interaction between the particles», como el sistema modelo donde TODO se calcula de principio a fin — $E_i(N,V)=\\varepsilon_1+\\varepsilon_2+\\cdots+\\varepsilon_N$ y cada $\\varepsilon$ es el espectro de la caja de la Nota 13p. La pregunta que abre la nota es la que decide la forma de TODO: ¿cuándo se puede **factorizar** la suma canónica $Q=\\sum_Ie^{-\\beta E_I}$ en producto de sumas de una partícula? La respuesta tiene dos caras — «independent and distinguishable» (el matiz doble que la Nota 18 comprimía en una frase, aquí explícito) — y el profesor la despliega con el mismo gesto didáctico de siempre: contar antes de formular.\n\nEl conteo es el **tablero 2×4** de las págs. 4–5: dos partículas idénticas en cuatro niveles, las 16 combinaciones $\\varepsilon_i+\\varepsilon_j$ dibujadas en tabla 4×4 y clasificadas con círculos (la diagonal: dos partículas en el mismo nivel) y cajas (los repetidos: $(i,j)$ y $(j,i)$ son el mismo estado físico). «To go further we need to know the statistics of the particles» — la bifurcación conceptual del bloque: bosones (10 estados, diagonal incluida), fermiones (6 estados, la diagonal excluida de raíz por Pauli), distinguibles (16). De ahí nace la fórmula de trabajo del curso, $Q(N,V,T)=q(V,T)^N/N!$ — con su criterio de validez («número de niveles ≫ N») y con una tensión que el propio apunte deja a la vista: la forma con $2!$ reparte los 16 términos en 8, no en los 10 del conteo exacto bosónico — la pista del límite clásico que esta clase convierte en lección.\n\nY el cierre es el patrón «recuperar lo conocido»: $q_{\\text{trans}}$ calculada explícitamente con la gaussiana, $U=\\frac32NkT=\\frac32RT$ con el teorema de equipartición, la derivación completa de $\\langle P\\rangle=kT\\,\\partial\\ln Q/\\partial V$ desde el promedio canónico de $P_i=-\\partial E_i/\\partial V$, y el pago final: $PV=RT$ y la ecuación de van der Waals reconocida desde una $Q$ dada. El aparato estadístico REPRODUCE la termodinámica — cada fórmula general validada contra un resultado clásico. (Lo que la nota NO hace, honestamente: las distribuciones de ocupación $\\langle n_k\\rangle$ siguen pendientes — aquí todo es a nivel de $Q$.)',
  setup: [
    'El sistema modelo: «A low-density gas where there is no interaction between the particles: an ideal gas» — muchas energías $\\{E_i(N,V)\\}$, y SIN interacción $E_i(N,V)=\\varepsilon_1+\\varepsilon_2+\\cdots+\\varepsilon_N$, con las $\\{\\varepsilon_i\\}$ los niveles disponibles PARA UNA PARTÍCULA.',
    'El espectro de entrada (reprise de la Nota 13p): partícula en contenedor cúbico $V=a^3$, ignorando lo electrónico, $\\varepsilon_{(n_x,n_y,n_z)}=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ con $n_x,n_y,n_z=1,2,3,\\ldots$',
    'El etiquetado por partícula: «we should label the individual particle energy levels by $\\varepsilon_i^a$ where a denotes the particle and i the energy level» — $E_I(N,V)=\\varepsilon_i^a+\\varepsilon_j^b+\\varepsilon_k^c+\\cdots$ ($N$ términos), y el desarrollo $Q(N,V,T)=\\sum_i\\sum_j\\sum_k\\cdots e^{-\\beta(\\varepsilon_i^a+\\varepsilon_j^b+\\varepsilon_k^c+\\cdots)}$.',
    'La condición DOBLE de la factorización (aclaración al margen, pág. 2): las sumas se separan solo si las partículas son independientes Y distinguibles — «being independent» escrito junto a «distinguishable».',
    'La notación propia para el caso indistinguible: **sumas con barra superior** $\\overline{\\sum_i}\\,\\overline{\\sum_j}\\,\\overline{\\sum_k}$ — la restricción de indistinguibilidad sobre las sumas; los índices ya NO se recorren por separado.',
    'Los datos del tablero contador: 2 partículas idénticas no interactuantes, 4 niveles $\\varepsilon_1,\\ldots,\\varepsilon_4$; la tabla 4×4 de las 16 combinaciones $\\varepsilon_i+\\varepsilon_j$ con la diagonal circulada y los repetidos encuadrados.',
    'Las recetas canónicas (de las Notas 16/18a, aquí motor de todo): $U=\\langle E\\rangle=\\frac{\\sum_jE_je^{-\\beta E_j}}{Q}=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ y la presión microscópica $P_i(N,V)=-\\left(\\frac{\\partial E_i}{\\partial V}\\right)_N$.',
    'La herramienta de aproximación: «Approximation of a summation by an integral» (subtítulo explícito, pág. 8) — la técnica de la Figura 18.1 del McQuarrie (18p §18-1), con la integral gaussiana $\\int_0^{\\infty}e^{-\\alpha n^2}dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$ de las Notas 13pp/14p.',
    'La aproximación de Stirling $\\ln N!\\approx N\\ln N-N$ — usada, no demostrada (la demostración vive en la Nota 14).',
    'El dato final: la función de partición de van der Waals, DADA sin derivar (pág. 11) — $Q(N,V,T)=\\frac1{N!}\\left(\\frac{2\\pi mkT}{h^2}\\right)^{\\frac{3N}2}(V-Nb)^N e^{\\frac{aN^2}{kTV}}$, «where $a$ and $b$ are constants».',
  ],
  derivation: {
    intro:
      'La cadena de la nota: primero el etiquetado por partícula y la factorización para distinguibles (la condición doble); después el caso indistinguible con las sumas barradas y el tablero 2×4 — la estadística como criterio de conteo (10 bosónico, 6 fermiónico, 16 distinguible) —, de donde nacen las $Q$ generales y la fórmula de trabajo $q^N/N!$ del gas ideal; luego el cálculo explícito de $q_{\\text{trans}}$ con la técnica suma→integral; y el cierre termodinámico: $U=\\frac32NkT$ con equipartición, la derivación de $\\langle P\\rangle=kT\\,\\partial\\ln Q/\\partial V$ y sus dos pagos — $PV=RT$ y la van der Waals.',
    steps: [
      {
        title: 'El sistema modelo y su espectro',
        text: 'Un gas de baja densidad sin interacción: las energías del sistema de $N$ partículas son todas las sumas $E_i(N,V)=\\varepsilon_1+\\cdots+\\varepsilon_N$, con los $\\varepsilon$ tomados del espectro de la caja cúbica (Nota 13p) — «we take the quantum description of an atom moving in a box» (pág. 7). QUÉ se hace: fijar el modelo y su espectro. POR QUÉ: sin interacción las sumas factorizan y todo lo demás es conteo y derivación. QUÉ produce: la materia prima de $Q$.',
      },
      {
        title: 'Etiquetar por partícula: el desarrollo de Q',
        text: 'El profesor introduce la etiqueta: $\\varepsilon_i^a$ = el nivel $i$ de la partícula $a$ — el sistema tiene estados etiquetados $E_I=\\varepsilon_i^a+\\varepsilon_j^b+\\varepsilon_k^c+\\cdots$ ($N$ términos). La función de partición se despliega como suma múltiple: $Q(N,V,T)=\\sum_Ie^{-\\beta E_I}=\\sum_i\\sum_j\\sum_k\\cdots e^{-\\beta(\\varepsilon_i^a+\\varepsilon_j^b+\\varepsilon_k^c+\\cdots)}$. QUÉ se hace: escribir $Q$ con todas las sumas a la vista. POR QUÉ importa: la pregunta de si esas sumas se pueden separar ES la pregunta de la nota.',
      },
      {
        title: 'Distinguibles: la factorización',
        text: 'Caso 1 — «independent and distinguishable» (margen: «being independent»): cada etiqueta $i,j,k$ se recorre INDEPENDIENTEMENTE, así que la suma múltiple se separa:\n$$Q(N,V,T)=\\sum_ie^{-\\beta\\varepsilon_i^a}\\ \\sum_je^{-\\beta\\varepsilon_j^b}\\ \\sum_ke^{-\\beta\\varepsilon_k^c}\\cdots$$\n«But each sum is a partition function of particle a» — y cada una recibe nombre: $q_a(V,T)=\\sum_ie^{-\\beta\\varepsilon_i^a}$, etc. El resultado: $Q(N,V,T)=q_a(V,T)\\,q_b(V,T)\\,q_c(V,T)\\cdots$ — «This happens if the particles are independent AND distinguishable». QUÉ produce: la factorización total, el problema de $N$ cuerpos reducido al de uno. POR QUÉ es válido: independencia (el exponente es suma) + distinguibilidad (no se pierden ni sobran estados al separar).',
      },
      {
        title: 'Indistinguibles: las sumas barradas',
        text: 'Caso 2 — partículas idénticas: «We cannot use a label to identify a given particle because although they are independent, they are indistinguishable» (pág. 3). Ahora $E_I=\\varepsilon_i+\\varepsilon_j+\\varepsilon_k+\\cdots$ SIN etiqueta, y la suma YA NO se separa; el profesor inventa la notación que lo marca:\n$$Q(N,V,T)=\\overline{\\sum_i}\\ \\overline{\\sum_j}\\ \\overline{\\sum_k}\\ e^{-\\beta(\\varepsilon_i+\\varepsilon_j+\\varepsilon_k+\\cdots)}$$\n«Because the particles are indistinguishable we cannot sum over $i,j,k$ separately» — la barra es un recordatorio permanente: hay una restricción de conteo que vive ENTRE las sumas, no dentro de cada una. QUÉ produce: la pregunta de qué cuenta cada barra — que el tablero de las págs. 4–5 responde con las manos.',
      },
      {
        title: 'El tablero 2×4: Bose-Einstein y los 10 estados',
        text: 'El ejemplo tocable: 2 partículas idénticas no interactuantes, 4 niveles — $Q(2,V,T)=\\sum_{i=1}^{4}\\sum_{j=1}^{4}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$, las 16 combinaciones dibujadas en la tabla 4×4. «To go further we need to know the statistics of the particles» — la bifurcación. **Bose-Einstein**: «each particle can be simultaneously in the same energy level»; en la tabla, la DIAGONAL $(\\varepsilon_i+\\varepsilon_i)$ queda circulada (dos partículas indistinguibles en el mismo nivel) y los pares repetidos $(i,j)$, $(j,i)$ quedan encuadrados (el mismo estado físico). «For Bosons, the summation is over the 10 different states with different energies. $(\\varepsilon_i+\\varepsilon_i)$ are included» — 10 estados exactos. Y la escritura del profesor: $Q(2,V,T)=\\sum_i\\sum_j\\frac{e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}}{2!}$ — OJO: esta forma reparte los 16 términos en 8, no en 10 (la diagonal queda a medias): es la forma del LÍMITE CLÁSICO, no el conteo exacto — la tensión que el análisis registra y esta clase explota como lección (ver pistas).',
      },
      {
        title: 'Fermi-Dirac: los 6 estados y dos escrituras',
        text: 'Fermiones: «no two particles can occupy the same energy level» — la diagonal queda excluida DE RAÍZ. Contribuyen los 6 pares distintos: $\\varepsilon_1+\\varepsilon_2$; $\\varepsilon_1+\\varepsilon_3$, $\\varepsilon_2+\\varepsilon_3$; $\\varepsilon_1+\\varepsilon_4$, $\\varepsilon_2+\\varepsilon_4$, $\\varepsilon_3+\\varepsilon_4$. Dos escrituras equivalentes:\n$$Q(2,V,T)=\\sum_{i=1}^{3}\\sum_{j>i}^{4}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}\\qquad\\text{(exacta: los 6)}$$\n$$Q(2,V,T)=\\sum_{i=1}^{4}\\sum_{j\\neq i}^{4}\\frac{e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}}{2!}\\qquad\\text{(equivalente: }12/2!=6\\text{)}$$\nEL contraste didáctico: para FD la forma con $2!$ SÍ es exacta — la diagonal está excluida desde el principio, y los 12 términos ordenados van de dos en dos. Para BE no: la diagonal no tiene pareja con la que dividir. La exactitud del $/N!$ depende de la estadística.',
      },
      {
        title: 'Las Q generales y la fórmula del gas ideal',
        text: 'La generalización (págs. 5–6). **Distinguibles e independientes**: $Q(N,V,T)=q(V,T)^N$. **Bose-Einstein**: las sumas con la restricción de la estadística y el paso al límite clásico:\n$$Q(N,V,T)=\\frac{\\sum_i\\sum_j\\cdots\\sum_ke^{-\\beta(\\varepsilon_i+\\varepsilon_j+\\varepsilon_k+\\cdots)}}{N!}\\quad\\Longrightarrow\\quad Q(N,V,T)=\\frac{\\left[q(V,T)\\right]^N}{N!}$$\n**Fermi-Dirac**: la misma estructura con la restricción de índices $i\\neq j\\neq k\\cdots$ — la restricción de Pauli sobre las sumas (mismo contenido que la Nota 18 pág. 6). Y el bautismo: «Ideal gases are independent and undistinguishable atoms (particles) or molecules. Hence the partition function is» — $Q(N,V,T)=\\frac{[q(V,T)]^N}{N!}$, la **Partition Function for Ideal Gases**, con el criterio de validez heredado de la Nota 18: número de niveles $\\gg N$ (la desigualdad 17.40 de McQuarrie/18a). Para el átomo queda anunciada la descomposición $q(V,T)=q_{\\text{trans}}(V,T)\\,q_{\\text{elec}}(V,T)$ — la parte electrónica la desarrollará la Nota 20.',
      },
      {
        title: 'q_trans: la triple suma que factoriza',
        text: 'El cálculo explícito (págs. 7–8). El espectro de la caja entra en $q=\\sum e^{-\\beta\\varepsilon}$:\n$$q_{\\text{trans}}(V,T)=\\sum_{n_x}\\sum_{n_y}\\sum_{n_z}e^{-\\frac{\\beta h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)}=\\left[\\sum_{n=1}^{\\infty}e^{-\\frac{\\beta h^2n^2}{8ma^2}}\\right]^3$$\nQUÉ se hace: usar la aditividad del exponente ($e^{a+b+c}=e^ae^be^c$) con los tres números cuánticos independientes. POR QUÉ es válido: la caja factoriza el Hamiltoniano. QUÉ produce: una suma 1D que no tiene forma cerrada — el terreno de la aproximación.',
      },
      {
        title: 'Suma ≈ integral: la gaussiana de 13pp/14p',
        text: 'La técnica, anunciada con nombre propio: «Approximation of a summation by an integral» (pág. 8). Con $\\alpha=\\frac{\\beta h^2}{8ma^2}$:\n$$\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}\\approxeq\\int_0^{\\infty}e^{-\\alpha n^2}dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$$\n(la integral gaussiana — el material ya existe en el curso: 13pp con $\\Gamma(1/2)=\\sqrt\\pi$; 14p). Y el cierre con $\\beta=1/kT$ y $a^3=V$, paso a paso como el apunte:\n$$q_{\\text{trans}}\\approxeq\\left(\\frac{\\pi}{4\\beta h^2/8ma^2}\\right)^{3/2}=\\left(\\frac{2\\pi ma^2}{\\beta h^2}\\right)^{3/2}=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}a^3=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}V$$\n«since $a^3=V$» — la misma fórmula que el McQuarrie demuestra como Ec. 18.6 (Nota 18p): el profesor dicta su propia versión de §18-1. Y la del gas: $Q_{\\text{trans}}=\\frac{[q_{\\text{trans}}]^N}{N!}$.',
      },
      {
        title: 'U y el teorema de equipartición',
        text: 'Con $Q=\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{\\frac{3N}2}\\frac{V^N}{N!}$ (la grafía del apunte omite el exponente $N$ — errata marcada): $\\ln Q=\\frac{3N}2\\ln\\left(\\frac{2\\pi mkT}{h^2}\\right)+N\\ln V-\\ln N!$, con Stirling $\\ln N!\\approx N\\ln N-N$. El paso clave: SOLO $\\beta$ depende de la temperatura, así que al derivar contra $\\beta$ solo el primer término sobrevive:\n$$U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}=\\frac{3N}2\\cdot\\frac1\\beta=\\frac32NkT=\\frac32RT\\quad\\text{(1 mol)}$$\nY la lectura estructural del profesor: «There were three directions of motion: $x,y,z$. So for each direction, the translational energy is $U_x=U_y=U_z=\\frac12RT$. **This is the Equipartition Theorem**» — $\\frac12RT$ por dimensión, la misma cuenta que el Problem 18-3 de McQuarrie hace desde la $q$ 1D/2D.',
      },
      {
        title: 'La presión: del promedio canónico a PV = RT',
        text: 'La derivación que la Nota 16/18a citaba, aquí hecha (pág. 10). La presión como promedio canónico de la presión microscópica $P_i(N,V)=-\\left(\\frac{\\partial E_i}{\\partial V}\\right)_N$: $\\langle P\\rangle=\\frac{\\sum_iP_ie^{-\\beta E_i}}{Q}$. El paso intermedio que el apunte despliega: $\\left(\\frac{\\partial Q}{\\partial V}\\right)_{N,\\beta}=-\\beta\\sum_j\\left(\\frac{\\partial E_j}{\\partial V}\\right)_Ne^{-\\beta E_j}$, es decir $\\frac1\\beta\\left(\\frac{\\partial Q}{\\partial V}\\right)_{N,\\beta}=\\sum_jP_je^{-\\beta E_j}$ — «It follows that»:\n$$\\langle P\\rangle=\\frac{kT}{Q}\\left(\\frac{\\partial Q}{\\partial V}\\right)_{N,T}=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}$$\nAplicación inmediata al gas ideal: $\\ln Q=\\frac32N\\ln\\left(\\frac{2\\pi mkT}{h^2}\\right)+N\\ln V-N\\ln N-N$ ⇒ $\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}=\\frac NV$ ⇒ $P=kT\\frac NV=\\frac{RT}{V}$ — **«equation of state for an ideal gas»**: $PV=RT$, recuperado desde la función de partición (la parte de $\\ln Q$ que no depende de $V$ — Stirling incluido — jamás contribuye: solo el $N\\ln V$ de la traslación).',
      },
      {
        title: 'Van der Waals: la ecuación reconocida desde Q',
        text: 'El cierre (págs. 11–12): «Consider the partition function» — dada, no derivada — $Q(N,V,T)=\\frac1{N!}\\left(\\frac{2\\pi mkT}{h^2}\\right)^{\\frac{3N}2}(V-Nb)^Ne^{\\frac{aN^2}{kTV}}$. Con $\\ln Q=\\cdots+N\\ln(V-Nb)+\\frac{aN^2}{kTV}$, la receta de presión actúa solo sobre las piezas con $V$:\n$$\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}=\\frac{N}{V-Nb}-\\frac{aN^2}{kT}\\frac1{V^2}\\quad\\Longrightarrow\\quad P=\\frac{NkT}{V-Nb}-\\frac{aN^2}{V^2}$$\n**«The Van-der Waals equation»** — el mismo cálculo del Example 17-4 de la 18a: $b$ recorta el volumen accesible (el factor $(V-Nb)^N$) y $a$ baja la presión desde dentro (el exponente de atracción). El resto de la pág. 12 queda en blanco: la nota cierra con el resultado.',
      },
    ],
  },
  keyResults: [
    { label: 'Distinguibles e independientes', latex: 'Q(N,V,T)=q_a(V,T)\\,q_b(V,T)\\,q_c(V,T)\\cdots\\ \\Rightarrow\\ Q=q^N', note: 'Págs. 2–3: la condición DOBLE — «independent and distinguishable» (el matiz doble de la pág. 2).' },
    { label: 'Indistinguibles: sumas barradas', latex: 'Q(N,V,T)=\\overline{\\sum_i}\\ \\overline{\\sum_j}\\ \\overline{\\sum_k}\\ e^{-\\beta(\\varepsilon_i+\\varepsilon_j+\\varepsilon_k+\\cdots)}', note: 'Notación ad hoc del profesor (pág. 3): la barra marca que los índices NO se recorren por separado.' },
    { label: 'El tablero 2×4', latex: '\\text{BE: }10\\ \\text{estados}\\qquad\\text{FD: }6\\qquad\\text{distinguibles: }16', note: 'La tabla 4×4 con la diagonal circulada y los repetidos encuadrados (págs. 4–5); en FD la forma /2! SÍ es exacta (12/2!=6), en BE no (16/2!=8≠10) — el límite clásico asoma.' },
    { label: 'La función de partición del gas ideal', latex: 'Q(N,V,T)=\\frac{\\left[q(V,T)\\right]^N}{N!}', note: 'Pág. 6: «Hence the partition function is» — la fórmula de trabajo del curso, con el criterio niveles≫N (= desigualdad 17.40 de 18a).' },
    { label: 'q_trans explícita', latex: 'q_{\\text{trans}}=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}V', note: 'Pág. 8, vía suma→integral y la gaussiana; el mismo resultado que la Ec. 18.6 de McQuarrie (18p).' },
    { label: 'Energía interna y equipartición', latex: 'U=\\frac32NkT=\\frac32RT,\\qquad U_x=U_y=U_z=\\frac12RT', note: 'Pág. 9: solo β depende de T en ln Q; «This is the Equipartition Theorem» — RT/2 por dirección.' },
    { label: 'La receta de presión (derivada aquí)', latex: '\\langle P\\rangle=\\frac{kT}{Q}\\left(\\frac{\\partial Q}{\\partial V}\\right)_{N,T}=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}', note: 'Pág. 10: del promedio canónico de P_i=−∂E_i/∂V — la derivación que 16/18a citaban. Produce PV=RT.' },
    { label: 'Van der Waals', latex: 'P=\\frac{NkT}{V-Nb}-\\frac{aN^2}{V^2}', note: 'Págs. 11–12, desde la Q dada (Example 17-4 de 18a): b = volumen excluido, a = atracción.' },
  ],
  hints: [
    {
      id: 'h19-1',
      kind: 'reconocimiento',
      title: 'La condición doble: independientes Y distinguibles',
      text: 'La factorización $Q=q_aq_bq_c$ exige DOS propiedades a la vez, y el profesor lo subraya con la aclaración al margen «being independent» (pág. 2). Conviene separarlas porque fallan por razones distintas: la independencia es física (sin interacción, el exponente es suma); la distinguibilidad es de conteo (separar las sumas no pierde estados).',
      application: {
        steps: [
          { title: 'Independencia', text: 'Si $\\hat H$ no acopla partículas, $E_I=\\varepsilon_i^a+\\varepsilon_j^b+\\cdots$ y $e^{-\\beta E_I}$ es producto de exponenciales — el requisito algebraico de la factorización.' },
          { title: 'Distinguibilidad', text: 'Si las partículas son idénticas, el estado $(i,j)$ y el $(j,i)$ son EL MISMO: recorrer las sumas por separado los cuenta dos veces. La factorización limpia SOLO es válida con etiquetas reales (partículas distinguibles).' },
          { title: 'El mapa completo', text: 'Distinguibles: $Q=q^N$. Idénticas: sumas barradas (exacto) → en el límite de niveles disponibles ≫ N, $Q=q^N/N!$ (la forma clásica). El cristal de la Nota 20 añadirá el cuarto casillero: idénticas PERO en sitios distinguibles ⇒ otra vez sin $N!$ — la distinguibilidad de SITIOS sustituye a la de partículas.' },
        ],
      },
    },
    {
      id: 'h19-2',
      kind: 'planteamiento',
      title: 'Qué restringen exactamente las sumas barradas',
      text: 'La barra sobre la suma es la notación ad hoc del profesor para «aquí hay una restricción de indistinguibilidad». La pregunta natural: ¿qué cuentan esas sumas para cada estadística? El tablero 2×4 lo responde — y revela que la barra esconde una condición distinta para bosones y fermiones.',
      application: {
        steps: [
          { title: 'En BE: i ≤ j', text: 'Para bosones, contar estados es contar pares NO ordenados (con repetición): la diagonal $(i,i)$ cuenta UNA vez y cada par $(i,j)$ con $i\\neq j$ cuenta UNA vez — 10 estados en el tablero 2×4. La barra BE es $i\\le j$.' },
          { title: 'En FD: i < j', text: 'Para fermiones, pares no ordenados SIN repetición (Pauli elimina la diagonal): los 6 estados. La barra FD es $i<j$ — y por eso la forma $\\frac1{2!}\\sum_{i\\neq j}$ es exacta aquí: los 12 términos ordenados van de dos en dos y la diagonal no existe.' },
          { title: 'Por qué importa', text: 'La barra convierte una restricción de SIMETRÍA CUÁNTICA (¡la función de onda!) en una regla de conteo de índices: es el puente entre la Nota 18 (simetría de Ψ) y las fórmulas de trabajo de las notas aplicadas.' },
        ],
      },
    },
    {
      id: 'h19-3',
      kind: 'interpretacion',
      title: 'La tensión 10 vs 8: el /2! y el límite clásico',
      text: 'La joya conceptual de la nota: el conteo exacto BE del tablero da 10, pero la fórmula escrita con $2!$ da 8 — y no es un desliz del profesor, es la forma del LÍMITE CLÁSICO escribiéndose antes de tiempo. Esta tensión es la puerta al criterio «niveles ≫ N».',
      application: {
        steps: [
          { title: 'Ve la discrepancia en el tablero', text: 'Los 16 términos = 12 pares cruzados + 4 diagonales. Con $/2!$: los 12 cruzados → 6 (correcto), pero las 4 diagonales → 2 (¡y deben valer 4!): total 8 en vez de 10. La diagonal no tiene pareja con la que dividir.' },
          { title: 'Cuándo la discrepancia es invisible', text: 'Si el número de niveles disponibles $M$ es mucho mayor que $N$, la fracción de términos en la diagonal es $\\sim N/M$ — diminuta. Entonces $q^N/N!$ reproduce el conteo exacto BE con error relativo $N/M$: ESA es la desigualdad 17.40 de McQuarrie (18a) dicho en tablero.' },
          { title: 'Y en FD siempre funciona', text: 'Para fermiones la diagonal está excluida de raíz: TODOS los términos tienen pareja, y $/2!$ es exacto a cualquier densidad. La asimetría BE/FD frente al $N!$ es una firma de la exclusión de Pauli — y explica por qué el criterio clásico se pide para bosones.' },
        ],
      },
    },
    {
      id: 'h19-4',
      kind: 'tecnica',
      title: 'Cuándo vale suma→integral (y cómo saberlo con números)',
      text: 'El apunte aplica la aproximación sin cuantificarla (pág. 8). El control: comparar el espaciamiento del espectro con la escala térmica $kT$ — los niveles bajos de la caja están separados por $\\Delta\\varepsilon\\sim\\frac{h^2}{8ma^2}$, mientras que la gaussiana decae en una escala $n_\\alpha\\gg1$ de números cuánticos.',
      application: {
        steps: [
          { title: 'La escala del espaciamiento', text: 'Entre el nivel $n$ y el $n+1$: $\\Delta\\varepsilon_n=\\frac{h^2}{8ma^2}(2n+1)$. Para un gas a STP, los números cuánticos típicos son $n\\sim10^9$ (Problem 18-1 de 18p) — la curva $e^{-\\alpha n^2}$ cambia imperceptiblemente de $n$ a $n+1$ en su zona de peso.' },
          { title: 'La comparación decisiva', text: 'El criterio práctico: $\\frac{h^2}{8ma^2}n^\\ast\\sim kT$ define el $n^\\ast$ térmico, y si $n^\\ast\\gg1$ la suma es una integral con error relativo $\\sim1/n^\\ast$. La Nota 13p ya lo decía a su manera: $w(E,\\Delta E)\\approx10^{28}$ estados en una banda del 1 % — con esa densidad, discreto y continuo son indistinguibles.' },
          { title: 'El contraste con la vibración', text: 'La misma técnica FALLA para la vibración (18p, Problem 18-16): espaciamiento $h\\nu\\sim k_B\\Theta_{\\text{vib}}$ con $\\Theta\\sim10^3$ K — a temperatura ambiente no hay $n^\\ast\\gg1$ posible. Suma→integral es una técnica CON condición de validez, no un reflejo.' },
        ],
      },
    },
    {
      id: 'h19-5',
      kind: 'tecnica',
      title: 'La gaussiana: el enlace con 13pp y 14p',
      text: 'La integral $\\int_0^\\infty e^{-\\alpha n^2}dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$ entra sin derivarse (pág. 8) — pero el curso ya la construyó dos veces, y conviene saber de dónde sale para no memorizarla en falso.',
      application: {
        steps: [
          { title: 'La ruta 13pp', text: 'La Nota 13pp demostró $\\Gamma(1/2)=\\sqrt\\pi$ con el truco polar de la integral gaussiana completa $\\int_{-\\infty}^{\\infty}e^{-x^2}dx=\\sqrt\\pi$; la media integral sobre $[0,\\infty)$ es la mitad, y el reescalado $x=\\sqrt\\alpha\\,n$ entrega $\\frac12\\sqrt{\\frac\\pi\\alpha}=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$.' },
          { title: 'La ruta 14p', text: 'La Nota 14p derivó la gaussiana como límite del binomial — la misma función que allí modelaba fluctuaciones aquí pesa números cuánticos: una herramienta, dos físicas.' },
          { title: 'Úsala con sustitución limpia', text: 'Con $\\alpha=\\frac{\\beta h^2}{8ma^2}$: $\\frac{\\pi}{4\\alpha}=\\frac{\\pi\\,8ma^2}{4\\beta h^2}=\\frac{2\\pi ma^2}{\\beta h^2}$ — y de ahí directo a $\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}a^3$. El error típico de examen es perder el factor $a^3=V$ al reescalar.' },
        ],
      },
    },
    {
      id: 'h19-6',
      kind: 'tecnica',
      title: 'El cambio de variable β ↔ T (con su signo)',
      text: 'La pág. 9 deriva $U$ contra $\\beta$ y la pág. 10 contra $T$ sin escribir el cambio de variable — el paso didáctico que conviene hacer explícito una vez y para siempre (el mismo que la Nota 20 necesitará al calcular $C_V$).',
      application: {
        steps: [
          { title: 'La regla de la cadena', text: 'Con $\\beta=\\frac1{kT}$: $\\frac{d\\beta}{dT}=-\\frac1{kT^2}=-\\frac{\\beta}{T}$. Así $\\left(\\frac{\\partial}{\\partial T}\\right)_{N,V}=\\frac{d\\beta}{dT}\\left(\\frac{\\partial}{\\partial\\beta}\\right)_{N,V}=-\\frac1{kT^2}\\left(\\frac{\\partial}{\\partial\\beta}\\right)_{N,V}$.' },
          { title: 'Las dos caras de U', text: 'Por eso $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ y $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$ son la MISMA fórmula (la 17.20/17.21 de la 18a) — y por eso el signo menos de la primera compensa el signo menos de la cadena.' },
          { title: 'Y para C_V', text: 'De ahí saldrá también $C_V=\\left(\\frac{\\partial U}{\\partial T}\\right)_{N,V}=-\\frac1{kT^2}\\left(\\frac{\\partial U}{\\partial\\beta}\\right)_{N,V}$ — la cadena con signo que la Nota 20 usará de inmediato en el cristal de Einstein (donde el apunte del profesor deja el signo a medias, errata marcada).' },
        ],
      },
    },
    {
      id: 'h19-7',
      kind: 'tecnica',
      title: 'La derivación de ⟨P⟩ = kT ∂ln Q/∂V, paso a paso',
      text: 'La pág. 10 comprime en dos líneas un argumento que merece desplegarse: la presión media como promedio canónico, y el puente entre $\\partial Q/\\partial V$ y la suma ponderada de presiones microscópicas.',
      application: {
        steps: [
          { title: 'Empieza por el promedio', text: '$\\langle P\\rangle=\\frac{\\sum_iP_i(N,V)e^{-\\beta E_i}}{Q}$ con $P_i=-\\left(\\frac{\\partial E_i}{\\partial V}\\right)_N$ — la fuerza generalizada del volumen, estado a estado (la Ec. 17.30 de la 18a).' },
          { title: 'Deriva Q respecto a V', text: '$\\left(\\frac{\\partial Q}{\\partial V}\\right)_{N,\\beta}=\\sum_ie^{-\\beta E_i}\\left(-\\beta\\frac{\\partial E_i}{\\partial V}\\right)_N=\\beta\\sum_iP_ie^{-\\beta E_i}$ — la derivada de $Q$ fabrica exactamente el numerador del promedio. Ese es el paso que el apunte escribe comprimido.' },
          { title: 'Cierra', text: '$\\sum_iP_ie^{-\\beta E_i}=\\frac1\\beta\\left(\\frac{\\partial Q}{\\partial V}\\right)_{N,\\beta}$ ⇒ $\\langle P\\rangle=\\frac{\\frac1\\beta\\left(\\frac{\\partial Q}{\\partial V}\\right)}{Q}=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}$. Para el gas: solo el $N\\ln V$ de la traslación responde ⇒ $PV=RT$, «as you might have expected».' },
        ],
      },
    },
    {
      id: 'h19-8',
      kind: 'interpretacion',
      title: 'Por qué solo la traslación empuja las paredes',
      text: 'La estructura $q_{\\text{trans}}=f(T)\\cdot V$ es la razón profunda de que el gas ideal sea ideal: la presión canónica solo ve los factores de $q$ que dependen del volumen — y los grados internos (electrónico ahora; rotacional y vibracional en el diatómico de 18p) no traen $V$.',
      application: {
        steps: [
          { title: 'La cuenta', text: '$P=kT\\,\\partial\\ln Q/\\partial V=kTN\\,\\partial\\ln q/\\partial V$; si $q=q_{\\text{trans}}\\cdot q_{\\text{interno}}$ con $q_{\\text{interno}}=q_{\\text{interno}}(T)$, el segundo logaritmo muere al derivar contra $V$: $P=kTN\\,\\partial\\ln q_{\\text{trans}}/\\partial V=NkT/V$ — SIEMPRE, mono o poliatómico.' },
          { title: 'La física', text: '«The pressure is due to bombardment of the walls» (18p): los grados internos guardan energía pero no la intercambian con las paredes — solo el vuelo libre a través del volumen la convierte en fuerza por unidad de área.' },
          { title: 'Y en van der Waals', text: 'Las dos correcciones entran por el VOLUMEN efectivo $(V-Nb)^N$ (las paredes duras restan espacio) y por un exponente de atracción $e^{aN^2/kTV}$ — el $a$ NO es un grado interno: es una energía de interacción media que modifica el peso de cada configuración. Complemento: el origen físico de ambos factores no se discute en la nota — la $Q$ llega dada.' },
        ],
      },
    },
    {
      id: 'h19-9',
      kind: 'verificacion',
      title: 'Comprobaciones de bolsillo',
      text: 'La nota entera es una cadena de validaciones contra lo conocido — esa es su metodología. Las verificaciones rápidas que no fallan, para usar en examen.',
      application: {
        steps: [
          { title: 'Dimensional y de límites', text: '$q_{\\text{trans}}$ adimensional: $\\left(\\frac{\\mathrm{kg\\cdot J}}{\\mathrm{J\\cdot s}\\cdot \\mathrm{J\\cdot s}}\\right)^{3/2}\\mathrm{m^3}=\\left(\\frac1{\\mathrm m^2}\\right)^{3/2}\\mathrm{m^3}$ ✓. Y $U\\to0$ cuando $T\\to0$ ✓ (solo sobrevive el punto cero si hubiera vibración — aquí no).' },
          { title: 'La equipartición como testigo', text: '$\\frac32RT$ con $R=N_Ak$: cada una de las tres direcciones aporta $\\frac12RT$ — si tu $U$ sale $\\frac12RT$ o $3RT$, revisa el exponente $3N/2$ de $Q$ (la errata de la pág. 9 del apunte es exactamente ese desliz).' },
          { title: 'Los dos pagos termodinámicos', text: 'Gas ideal: $\\partial\\ln Q/\\partial V=N/V$ ⇒ $PV=RT$ ✓. Van der Waals: $\\partial\\ln Q/\\partial V=\\frac{N}{V-Nb}-\\frac{aN^2}{kTV^2}$ ⇒ $P=\\frac{NkT}{V-Nb}-\\frac{aN^2}{V^2}$ ✓ — y con $a=b=0$ vuelve el gas ideal ✓. Si tu $P$ no reduce al gas ideal con $a=b=0$, el álgebra tiene un fantasma.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e19-1', q: 'Enuncie la condición doble de la factorización $Q=q_aq_bq_c$ (independencia Y distinguibilidad) y explique por qué cada una falla por separado: qué rompe la interacción y qué rompe la indistinguibilidad.', hintIndex: 0 },
    { id: 'e19-2', q: 'Construya el tablero 2×4 (dos partículas idénticas, cuatro niveles): clasifique diagonal y repetidos, cuente los estados bajo Bose-Einstein (10), Fermi-Dirac (6) y partículas distinguibles (16), y explique por qué la forma $/2!$ es exacta para FD pero no para BE.', hintIndex: 2 },
    { id: 'e19-3', q: 'Demuestre que $q_{\\text{trans}}=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}V$ a partir del espectro de la caja, justificando la aproximación suma→integral e indicando cuándo fallaría.', hintIndex: 3 },
    { id: 'e19-4', q: 'Desde $Q=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3N/2}\\frac{V^N}{N!}$ con Stirling, derive $U=\\frac32NkT$ y enuncie el teorema de equipartición por dirección que el profesor extrae del resultado.', hintIndex: 5 },
    { id: 'e19-5', q: 'Derive $\\langle P\\rangle=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}$ desde el promedio canónico de $P_i=-\\left(\\frac{\\partial E_i}{\\partial V}\\right)_N$, explicitando el paso intermedio con $\\partial Q/\\partial V$, y aplique al gas ideal ($PV=RT$).', hintIndex: 6 },
    { id: 'e19-6', q: 'Desde la $Q$ dada de van der Waals, $Q=\\frac1{N!}\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3N/2}(V-Nb)^Ne^{aN^2/kTV}$, obtenga la ecuación de estado e interprete el papel de $a$ y $b$ (marcado: la nota no deriva la $Q$).', hintIndex: 7 },
  ],
  commonMistakes: [
    'Escribir $Q=q^N$ para partículas idénticas olvidando el $N!$ — o dividir por $N!$ donde los estados están etiquetados por partícula. La regla con matices del curso: distinguibles $q^N$ · idénticas en el límite clásico $q^N/N!$ · idénticas en sitios distinguibles (el cristal de la Nota 20), otra vez SIN $N!$.',
    'Tomar la forma $\\frac1{2!}\\sum_{i,j}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$ como el conteo exacto bosónico: da 8, no 10 — la diagonal no tiene pareja. Es la forma del LÍMITE CLÁSICO (niveles ≫ N); exacta solo para fermiones, donde Pauli elimina la diagonal de raíz.',
    'Derivar $\\ln Q$ respecto a $T$ olvidando la regla de la cadena $\\beta\\leftrightarrow T$ (y su signo $d\\beta/dT=-1/kT^2$): las dos formas de $U$ son la misma fórmula, y el signo menos compensa el de la cadena.',
    'Atribuir presión a los grados internos: solo los factores de $q$ que traen $V$ contribuyen a $\\partial\\ln Q/\\partial V$ — «the pressure is due to bombardment of the walls», no a la energía electrónica (ni rotacional ni vibracional en el diatómico).',
    'Aplicar suma→integral como reflejo: exige espaciamiento $\\ll kT$ (números cuánticos térmicos $\\gg1$). A temperatura ambiente vale para traslación y rotación, FALLA para vibración (18p, Problem 18-16).',
    'Confundir $\\varepsilon_i$ (niveles de UNA partícula) con $E_I$ (estados del sistema de $N$): la $q$ suma sobre los primeros, la $Q$ sobre los segundos — y la relación entre ambas es exactamente el negocio de esta nota.',
  ],
  prerequisites: ['sm-16', 'sm-18', 'sm-18a', 'sm-13p'],
}
