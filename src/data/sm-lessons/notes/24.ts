// ════════════════════════════════════════════════════════════════════════════
// NOTA 24 — THE DEBYE MODEL FOR CRYSTALS (clase completa)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 24 del profesor (5 págs., sin fecha visible en las marcas —
// ventana contextual del lote: entre la 21 del 26-4-2025 y la 25 del 6-5-2025),
// analizada en statistical-knowledge/notes/NOTA_24.md y transcrita en
// transcripts/TRANS-L2-N24.md. La analogía fotón→fonón como método: TODO el
// andamiaje de la Nota 22 se importa con dos excepciones (c→c_s; 3 polariza-
// ciones), el corte físico ω_D fijado por 3N modos, T_D como propiedad
// material (100 K blandos → 2000 K diamante) y la ley C_V ∝ T³ con Dulong-
// Petit a alta T — la corrección del modelo de Einstein (Nota 20).
// Erratas del original documentadas (el c_s de la línea «photons», «hight»
// por light, el 2π→2π² de la normalización, «extention»/«Einstrin»): citadas
// sin corregir el original en falso; la física se verifica con el cierre 3Nk_B.

import type { SmLesson } from '../types'

export const LESSON_24: SmLesson = {
  id: 'sm-24',
  nota: 'Nota 24',
  originalTitle: "The Debye Model for crystals",
  lote: 2,
  order: 17,
  title: "El modelo de Debye: fonones y la ley T³",
  tagline: "La analogía fotón→fonón: g(ω) con tres polarizaciones, el corte físico en ω_D y la ley C_V ∝ T³ que corrige el congelamiento de Einstein.",
  difficulty: 2,
  pages: 5,
  figure: 'crystal',
  vignette:
    'La nota abre con el método que la gobierna entera, la **analogía como construcción**: «In the same way that quantum mechanics turns the electromagnetic waves into discrete entities with a given energy, namely, photons, and so we can describe blackbody radiation using Bose-Einstein statistics applied to these photons, we can also describe the sound waves in a solid by introducing discrete entities with a given energy: these are the **phonons**». El sonido también se cuantiza: $E=\\hbar\\omega=\\hbar kc_s$ con $c_s$ la velocidad del sonido. Y como el modelo de fotones de la Nota 22 ya está resuelto, Debye se construye importando TODA su maquinaria — $g(\\omega)$, $\\ln Q$, $U$, $\\rho(\\omega,T)$ — cambiando solo lo que el profesor enumera como «two exceptions»: $c\\to c_s$ y TRES polarizaciones en vez de dos (dos transversales más una longitudinal).\n\nLo que el fotón NO tiene y el fonón sí: un techo. La luz puede tener cualquier frecuencia; el sonido está limitado porque la red tiene espaciado atómico — «Atoms can approach each other only until the equilibrium distance is attained. They cannot get closer (at a given pressure)». De ahí la frecuencia de Debye $\\omega_D$, primero heurística ($\\lambda_D^3=V/N$) y luego exacta imponiendo que el número total de modos sea $3N$: $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$ — y la temperatura de Debye $T_D=\\hbar\\omega_D/k$, la huella material que va de $100$ K (materiales blandos) a $2000$ K (diamante), con la gráfica experimental $C_V$–$T$ de aluminio (en rojo) y diamante como validación.\n\nEl pago físico: a baja temperatura $C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ — la **ley $T^3$ de Debye**, que corrige el congelamiento einsteiniano sin romper el límite clásico ($C_V\\to3Nk_B$, Dulong-Petit, a $T\\gg T_D$). La nota cierra con su tesis en una frase: «The Debye model is an extention [sic] of the Einstrin [sic] model which takes into account all the vibrations up to $\\omega_D$» — Einstein era UNA frecuencia; Debye son TODAS las frecuencias hasta el corte. Y esta ley $T^3$ será exactamente el término $\\alpha T^3$ de la síntesis de los metales de la Nota 27.',
  setup: [
    'El fonón: el cuanto de la onda sonora en el sólido, $E=\\hbar\\omega=\\hbar kc_s$, donde $c_s$ es la velocidad del sonido — el análogo exacto del fotón, para el cual $E=\\hbar\\omega=\\hbar kc$ con $c$ la velocidad de la luz (pág. 1).',
    'La densidad de estados heredada con DOS excepciones (enumeradas por el profesor antes de cualquier cálculo): (1) «We replace $c$ for $c_s$ the speed of sound»; (2) «Phonons have three polarization states. Photons have two» — dos transversales (perpendiculares a la dirección de propagación) más una longitudinal (en la dirección del movimiento).',
    'Las dos $g(\\omega)$ escritas en paralelo (pág. 2): \n$$g(\\omega)\\,d\\omega=\\frac{V\\omega^2}{\\pi^2c_s^3}\\,d\\omega\\quad\\text{(fotones)}\\qquad\\qquad g(\\omega)\\,d\\omega=\\frac32\\,\\frac{V\\omega^2}{\\pi^2c_s^3}\\,d\\omega\\quad\\text{(fonones)}$$\n — desempaquetado: por polarización la densidad es $\\frac{V\\omega^2}{2\\pi^2c^3}$; $\\times2$ da la de fotones (que YA incluye sus dos polarizaciones), $\\times3$ la de fonones. (Errata de transcripción: la línea «photons» lleva $c_s$ — el profesor transportó la fórmula cambiando ya la velocidad; el factor que importa, 2 vs 3, es legible.)',
    'La longitud de onda $\\lambda=2\\pi c_s/\\omega$ y el contraste espectral: «while [light] can have an arbitrary high frequency, this is not the case with sound waves» — la luz no tiene techo; el sonido sí, porque hay una longitud de onda MÍNIMA fijada por la distancia entre átomos.',
    'El argumento físico del corte, en palabras del profesor: «There is a minimum wavelength for phonons set by the distance between atoms. Atoms can approach each other only until the equilibrium distance is attained. They cannot get closer (at a given pressure)».',
    'El volumen atómico y el corte heurístico: $\\lambda_D^3=\\frac VN$ (volumen por átomo) ⇒ $\\lambda_D=(V/N)^{1/3}$ ⇒ $\\omega_D\\approx(N/V)^{1/3}c_s$ — primera versión, con $\\approx$; la normalización exacta llega imponiendo $3N$ modos.',
    'La condición de conteo exacta: $N$ átomos con 3 polarizaciones cada uno ⇒ $3N$ modos en total — $\\int_0^{\\omega_D}g(\\omega)d\\omega=3N$ fija la $\\omega_D$ exacta.',
    'El tratamiento estadístico: «The number of phonons is not counted» (recuadro conceptual, pág. 3) — el número de fonones no se conserva ⇒ no hay $\\mu$ ⇒ canónico por modo: $Q=1+e^{-\\beta\\hbar\\omega}+e^{-2\\beta\\hbar\\omega}+\\cdots=\\frac1{1-e^{-\\beta\\hbar\\omega}}$ — la misma serie BE de las Notas 18/23 sin $\\mu$.',
    'El modelo que se corrige: Einstein (Nota 20) — mismos $3N$ osciladores, mismo Dulong-Petit, misma gráfica con el diamante; la diferencia es el espectro (UNA $\\omega$ vs TODAS hasta $\\omega_D$). Grafías del original conservadas: «extention», «Einstrin», «hight» (por light), «$k_b$» (por $k_B$).',
  ],
  derivation: {
    intro:
      'La cadena de la nota es la cadena de la analogía: proclamar el fonón y sus dos excepciones, importar la $g(\\omega)$ de la Nota 22 con el factor 3/2, imponer el corte físico (heurística de la longitud de onda mínima primero, normalización exacta $3N$ después), definir $T_D$, escribir la función de partición y la energía interna del sólido (con la ocupación BE $1/(e^{\\beta\\hbar\\omega}-1)$ por modo), y evaluar los DOS límites de $C_V$: la ley $T^3$ a baja temperatura y Dulong-Petit a alta — cerrando con la tesis: Debye como extensión de Einstein que cuenta todas las vibraciones hasta $\\omega_D$.',
    steps: [
      {
        title: 'La analogía como método: todo se hereda',
        text: 'La primera página entera establece el mapeo: la mecánica cuántica convirtió las ondas electromagnéticas en fotones, y la radiación de cuerpo negro se describió con la estadística Bose-Einstein aplicada a esos fotones (Nota 22); del mismo modo, las ondas sonoras del sólido se describen introduciendo los fonones, con $E=\\hbar\\omega=\\hbar kc_s$. De la Nota 22 se importan intactos el conteo de modos ($g(\\omega)$), la función de partición ($\\ln Q=-\\int g\\ln(1-e^{-\\beta\\hbar\\omega})d\\omega$), la energía ($U=\\int\\hbar\\omega g/(e^{\\beta\\hbar\\omega}-1)$) y la densidad espectral ($\\rho$). El profesor construye física nueva reutilizando un caso resuelto y cambiando SOLO las piezas que difieren — y las enumera antes de calcular.',
      },
      {
        title: 'Las dos excepciones y el factor 3/2',
        text: 'Primera: $c\\to c_s$, la velocidad de la onda que se cuantiza. Segunda: las polarizaciones — el fotón tiene DOS transversales; el fonón tiene TRES (dos transversales más una longitudinal: en un sólido hay movimiento de la red en la dirección de propagación). Con la densidad por polarización $\\frac{V\\omega^2}{2\\pi^2c^3}$ (el conteo del octante de la Nota 13p/22), multiplicar por 3 en vez de por 2 pasa la $g$ de fotones a la de fonones: \n$$g(\\omega)\\,d\\omega=\\frac32\\,\\frac{V\\omega^2}{\\pi^2c_s^3}\\,d\\omega$$\n — el $\\frac32$ que acompaña todo el resto de la nota. (La tabla paralela del apunte puede confundir: su línea «photons» ya incluye las 2 polarizaciones del fotón — y en la transcripción arrastra $c_s$; lo que importa es el factor 2→3.)',
      },
      {
        title: 'El corte físico: por qué el sonido tiene techo',
        text: 'Para la luz, $\\lambda=2\\pi c/\\omega$ puede ser tan corta como se quiera. Para el sonido en una red, no: la vibración más corta posible es la que corresponde a átomos vecinos en contrafase, y los átomos «cannot get closer (at a given pressure)» — hay una longitud de onda mínima fijada por la distancia interatómica de equilibrio. Ese es el origen FÍSICO del corte de Debye: la discreción de la red. La consecuencia matemática: el espectro fonónico no corre hasta $\\infty$ como el del fotón, sino hasta una frecuencia máxima $\\omega_D$ — la «Debye frequency».',
      },
      {
        title: 'El ω_D heurístico: el volumen atómico',
        text: 'Primera estimación (pág. 2): si la longitud de onda mínima es del orden del espaciado interatómico, el volumen por átomo $\\lambda_D^3=\\frac VN$ da $\\lambda_D=\\left(\\frac VN\\right)^{1/3}$, y con $\\lambda=2\\pi c_s/\\omega$: \n$$\\omega_D\\approx\\left(\\frac NV\\right)^{1/3}c_s$$\n — con $\\approx$, escala correcta, constante por fijar. Es el nivel heurístico del argumento; el exacto llega en el paso siguiente exigiendo que el conteo cierre en $3N$ modos.',
      },
      {
        title: 'El conteo de modos bajo el corte',
        text: 'Con la $g$ de fonones, el número de estados de un solo fonón por debajo de $\\omega_D$ es \n$$\\int_0^{\\omega_D}g(\\omega)\\,d\\omega=\\frac32\\frac{V}{\\pi^2c_s^3}\\cdot\\frac{\\omega_D^3}{3}=\\frac{V\\,\\omega_D^3}{2\\pi^2c_s^3}$$\n — la expresión que el profesor escribe al pie de la pág. 2. Cada modo es un patrón de vibración independiente de la red; contarlos es contar en cuántas formas independientes puede vibrar el cristal.',
      },
      {
        title: 'La normalización exacta: 3N modos',
        text: 'El cristal tiene $N$ átomos y cada uno aporta 3 direcciones de vibración (sus 3 «polarizaciones»): el número total de modos es $3N$, ni más ni menos. Igualando el conteo: \n$$3N=\\frac{V\\,\\omega_D^3}{2\\pi^2c_s^3}\\qquad\\Rightarrow\\qquad\\boxed{\\;\\omega_D=\\left(\\frac{6\\pi^2N}{V}\\right)^{1/3}c_s\\;}$$\n (recuadro, pág. 3; la transcripción trae «$2\\pi c_s^3$» — errata: debe ser $2\\pi^2c_s^3$, consistente con la integral y con el cierre de Dulong-Petit). El $6\\pi^2$ no es un adorno: es la constante que hace que TODO el espectro reunido pese exactamente $3N$ modos.',
      },
      {
        title: 'La temperatura de Debye',
        text: 'Definición (pág. 3): \n$$T_D\\equiv\\frac{\\hbar\\,\\omega_D}{k}$$\n «is defined as the Debye temperature. It is the temperature at which the highest phonon frequency $\\omega_D$ starts to become excited». Las anclas numéricas del profesor: $T_D$ va de $100$ K para materiales blandos a $2000$ K para materiales duros como el diamante — $T_D$ es una PROPIEDAD MATERIAL que mide cuán duras son las vibraciones de la red; con ella, el «frío» y el «caliente» de un cristal se miden contra su propia escala: $T\\ll T_D$ o $T\\gg T_D$.',
      },
      {
        title: 'La función de partición: canónico por modo, sin μ',
        text: 'Sección nueva («Heat Capacity of a solid», con línea separadora dibujada). Como «The number of phonons is not counted» (recuadro conceptual con llave a «Phonons»), no hay potencial químico: cada modo se trata con la canónica de la estadística BE — la serie geométrica de las Notas 18/23 con $\\varepsilon_k=\\hbar\\omega$ y $\\mu=0$: \n$$Q(V,T)=1+e^{-\\beta\\hbar\\omega}+e^{-2\\beta\\hbar\\omega}+e^{-3\\beta\\hbar\\omega}+\\cdots=\\frac1{1-e^{-\\beta\\hbar\\omega}}$$\n y para el continuo de modos (idéntico a fotones, pero con el corte): \n$$\\ln Q(V,T)=-\\int_0^{\\omega_D}g(\\omega)\\,\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega$$',
      },
      {
        title: 'La energía interna y la densidad espectral',
        text: 'De $\\ln Q$, la energía del sólido: \n$$U\\equiv\\langle E\\rangle=\\int_0^{\\omega_D}d\\omega\\;\\hbar\\omega\\,g(\\omega)\\,\\frac1{e^{\\beta\\hbar\\omega}-1}=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}d\\omega\\,\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$$\n — el factor $\\frac1{e^{\\beta\\hbar\\omega}-1}$ es la ocupación promedio BE del modo $\\omega$ (la $\\langle n_k\\rangle$ que la Nota 25 derivará con nombre propio; aquí aparece sin nombre). Sin energía de punto cero: en Einstein (20) el $\\frac12\\hbar\\omega$ vivía en $U$; aquí se omite porque es constante en $T$ y no aporta a $C_V$. En forma de densidad espectral: $\\frac UV=\\int_0^{\\omega_D}\\rho_D(\\omega,T)d\\omega$ con \n$$\\rho_D(\\omega,T)=\\frac{3\\hbar}{2\\pi^2c_s^3}\\,\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$$\n — el análogo fonónico de la $\\rho(\\omega,T)$ de Planck con el factor $3/2$.',
      },
      {
        title: 'Baja temperatura: la ley T³',
        text: 'Para $T\\ll T_D$, solo los modos de $\\hbar\\omega\\lesssim k_BT$ están excitados — todos por debajo del corte, así que el límite superior puede extenderse a $\\infty$ sin perder nada. Con el cambio $x=\\beta\\hbar\\omega$: $U=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\int_0^{\\infty}\\frac{x^3}{e^x-1}dx$, y la integral (que la nota PRESUPONE sin escribirla) es la de la familia $\\zeta$ de la Nota 22: $\\int_0^{\\infty}\\frac{x^3}{e^x-1}dx=\\Gamma(4)\\zeta(4)=\\frac{\\pi^4}{15}$. Resultado: \n$$C_V=\\left(\\frac{dE}{dT}\\right)_V=\\frac{2\\pi^2\\,V\\,k_B^4}{5\\,\\hbar^3\\,c_s^3}\\,T^3\\qquad(T\\ll T_D)$$\n — la **ley $T^3$ de Debye**: los modos se van encendiendo progresivamente desde abajo, y cada uno aporta su Einstein congelado a su temperatura — de la suma sale la potencia, no la exponencial.',
      },
      {
        title: 'Alta temperatura: Dulong-Petit',
        text: 'Para $T\\gg T_D$ el argumento $x=\\hbar\\omega/k_BT$ es pequeño en todo el espectro: $\\frac{x^3}{e^x-1}\\approx x^2$ (con $e^x\\approx1+x$), y \n$$\\int_0^{T_D/T}\\frac{x^3}{e^x-1}dx\\approx\\int_0^{T_D/T}x^2\\,dx=\\frac13\\left(\\frac{T_D}{T}\\right)^3$$\n — el cálculo que el profesor escribe al pie de la pág. 4 (ubicado allí tras el caso de baja $T$; pertenece a ESTE límite: $x$ pequeño es $T$ grande). Enchufando: $U\\to3Nk_BT$ y \n$$C_V=\\frac{V\\,k_B^4T_D^3}{2\\pi^2\\hbar^3c_s^3}=3Nk_B\\qquad(T\\gg T_D)$$\n «The high T behavior conforms to the **Dulong-Petit rule**» — con la errata de transcripción «$2\\pi$» corregida por consistencia: con $2\\pi^2$ y $\\omega_D^3=6\\pi^2Nc_s^3/V$ la igualdad $3Nk_B$ se cierra exactamente. El chequeo de los DOS límites es sistemático en el profesor: ningún cálculo termina sin verificar sus extremos.',
      },
      {
        title: 'El cierre: Debye como extensión de Einstein',
        text: 'La tesis de la nota en su frase final: «The Debye model is an extention [sic] of the Einstrin [sic] model which takes into account all the vibrations up to $\\omega_D$ or ($T_D$)». Einstein: TODOS los $3N$ osciladores con UNA frecuencia $\\omega$ — el sólido como $3N$ diapasones idénticos; Debye: $3N$ modos con TODAS las frecuencias de $0$ a $\\omega_D$ — el sólido como caja de resonancias. Mismo conteo total ($3N$), mismo Dulong-Petit, misma gráfica $C_V$–$T$ (aquí con aluminio en rojo y diamante); la diferencia está entera en la baja temperatura, donde Einstein congela exponencialmente ($e^{-\\hbar\\omega/k_BT}$) y Debye muere como potencia ($T^3$) — la física que la gráfica experimental de la pág. 4 muestra y que la Nota 27 convertirá en el término $\\alpha T^3$ del metal.',
      },
    ],
  },
  keyResults: [
    { label: 'El fonón', latex: 'E=\\hbar\\omega=\\hbar k\\,c_s', note: 'El cuanto de la onda sonora — el análogo del fotón con la velocidad del sonido.' },
    { label: 'Densidad de estados de fonones', latex: 'g(\\omega)\\,d\\omega=\\frac32\\,\\frac{V\\omega^2}{\\pi^2c_s^3}\\,d\\omega', note: 'La de fotones con c→c_s y 3 polarizaciones (2 transversales + 1 longitudinal) en vez de 2.' },
    { label: 'La frecuencia de Debye', latex: '\\omega_D=\\left(\\frac{6\\pi^2N}{V}\\right)^{1/3}c_s', note: 'Recuadro pág. 3 — la normalización exacta 3N=Vω_D³/2π²c_s³ (la transcripción trae 2π: errata marcada).' },
    { label: 'La temperatura de Debye', latex: 'T_D\\equiv\\frac{\\hbar\\,\\omega_D}{k}', note: 'La temperatura a la que ω_D «starts to become excited»; anclas: 100 K (blandos) → 2000 K (diamante).' },
    { label: 'Partición por modo (sin μ)', latex: 'Q(V,T)=\\frac1{1-e^{-\\beta\\hbar\\omega}}', note: '«The number of phonons is not counted» — la serie BE de 18/23 con μ=0.' },
    { label: 'ln Q del sólido de Debye', latex: '\\ln Q(V,T)=-\\int_0^{\\omega_D}g(\\omega)\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega', note: 'Idéntica a la de fotones (Nota 22) con el corte ω_D en vez de ∞.' },
    { label: 'La energía interna', latex: 'U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}\\frac{\\omega^3\\,d\\omega}{e^{\\beta\\hbar\\omega}-1}', note: 'Solo la parte térmica: el punto cero se omite (constante en T ⇒ no aporta a C_V).' },
    { label: 'La ley T³', latex: 'C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}\\,T^3\\qquad(T\\ll T_D)', note: 'Presupone ∫₀^∞ x³dx/(e^x−1)=π⁴/15 (familia ζ(4) de la Nota 22) — desarrollada en las pistas.' },
    { label: 'Dulong-Petit', latex: 'C_V\\to3Nk_B\\qquad(T\\gg T_D)', note: 'El límite clásico se recupera con x³/(e^x−1)≈x² — el chequeo de extremos del profesor.' },
  ],
  hints: [
    {
      id: 'h24-1',
      kind: 'reconocimiento',
      title: 'La tabla fotón↔fonón: la analogía completa, lado a lado',
      text: 'La nota no re-deriva la maquinaria de la 22: la IMPORTA. La forma más segura de no perderse es la tabla comparativa (la laguna de la orientación didáctica pide «la tabla fotón↔fonón lado a lado») — qué se hereda, qué cambia y qué es nuevo.',
      application: {
        steps: [
          { title: 'Lo heredado', text: 'El conteo de modos en la caja (octante de la 13p/22) ⇒ la forma $\\omega^2$ de $g$; la partición BE por modo sin $\\mu$; $\\ln Q=-\\int g\\ln(1-e^{-\\beta\\hbar\\omega})d\\omega$; $U=\\int\\hbar\\omega g/(e^{\\beta\\hbar\\omega}-1)d\\omega$; la estructura de la densidad espectral $\\rho\\propto\\omega^3/(e^{\\beta\\hbar\\omega}-1)$.' },
          { title: 'Lo cambiado', text: 'La velocidad: $c\\to c_s$ (ondas sonoras, no lumínicas). Las polarizaciones: 3 en vez de 2 — el factor $\\frac32$ delante de la $g$ de fotones.' },
          { title: 'Lo nuevo', text: 'El corte $\\omega_D$ con su normalización $3N$ — algo que el fotón no tiene porque la luz no vive en una red. Todo lo demás del cálculo de $C_V$ es la misma maquinaria de la 22 con los límites de integración cambiados.' },
        ],
      },
    },
    {
      id: 'h24-2',
      kind: 'tecnica',
      title: 'El factor 3/2 desempaquetado: de 2 a 3 polarizaciones',
      text: 'La tabla paralela de la pág. 2 puede confundir: su línea «photons» ya INCLUYE las dos polarizaciones del fotón (y en la transcripción arrastra $c_s$). El desempaquete limpio: por polarización, la densidad de modos de la caja es $\\frac{V\\omega^2}{2\\pi^2c^3}$ — multiplicar por el número de polarizaciones da el total.',
      application: {
        steps: [
          { title: 'Por polarización', text: 'El conteo de la Nota 22 (el octante de números cuánticos de la 13p, con $\\omega=ck$): cada polarización aporta $\\frac{V\\omega^2}{2\\pi^2c^3}d\\omega$ modos entre $\\omega$ y $\\omega+d\\omega$. La polarización es una etiqueta extra del modo — cada una repite el mismo conteo.' },
          { title: '×2 y ×3', text: 'Fotones: 2 polarizaciones transversales ⇒ $g_{fot}=2\\cdot\\frac{V\\omega^2}{2\\pi^2c^3}=\\frac{V\\omega^2}{\\pi^2c^3}$ (la forma de la 22). Fonones: 3 polarizaciones ⇒ $g_{fon}=3\\cdot\\frac{V\\omega^2}{2\\pi^2c_s^3}=\\frac32\\frac{V\\omega^2}{\\pi^2c_s^3}$ — el $\\frac32$ de la nota. La relación entre ambas es exactamente $\\frac32/1$ cuando se escribe contra la MISMA velocidad.' },
          { title: 'Por qué el sólido tiene la longitudinal', text: 'El fotón es transversal por ser onda de un campo sin fuentes en el vacío. En el sólido, los átomos pueden desplazarse también EN la dirección de propagación: compresión/rarefacción — el modo longitudinal. Dos transversales + una longitudinal = 3, y de ahí el conteo $3N$ que fija $\\omega_D$.' },
        ],
      },
    },
    {
      id: 'h24-3',
      kind: 'planteamiento',
      title: 'El corte: primero el argumento físico, después el exacto',
      text: 'El profesor presenta el corte en DOS niveles (el patrón «heurística primero, normalización exacta después»): la longitud de onda mínima como distancia interatómica, y luego el conteo $3N$ que fija la constante. Conviene mantenerlos separados.',
      application: {
        steps: [
          { title: 'El nivel físico', text: 'El sonido más «corto» posible: átomos vecinos vibrando en contrafase. Como «Atoms can approach each other only until the equilibrium distance is attained. They cannot get closer (at a given pressure)», la mínima longitud de onda es del orden del espaciado: $\\lambda_D\\sim(V/N)^{1/3}$ ⇒ $\\omega_D\\approx(N/V)^{1/3}c_s$ — escala correcta, $\\approx$ honesto.' },
          { title: 'El nivel exacto', text: 'El número de modos de la red es una contabilidad cerrada: $N$ átomos × 3 direcciones = $3N$. Con la $g$ de fonones integrada hasta $\\omega_D$: $\\int_0^{\\omega_D}g\\,d\\omega=\\frac{V\\omega_D^3}{2\\pi^2c_s^3}=3N$ — una ecuación para una incógnita.' },
          { title: 'El despeje', text: '$\\omega_D^3=\\frac{6\\pi^2N}{V}c_s^3$ ⇒ $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$. Compárese con la heurística: mismo escalado $(N/V)^{1/3}c_s$, constante $(6\\pi^2)^{1/3}\\approx3.9$ — la geometría de la esfera de modos. El $\\approx$ de la pág. 2 y el $=$ de la pág. 3 son el MISMO argumento con precisión creciente.' },
        ],
      },
    },
    {
      id: 'h24-4',
      kind: 'verificacion',
      title: 'Verificar que ∫g dω = 3N produce el 6π²',
      text: 'El ejercicio 1 de la orientación: hacer uno mismo la integral de normalización y despejar $\\omega_D$ — el paso donde nace el $6\\pi^2$.',
      application: {
        steps: [
          { title: 'La integral', text: '$\\int_0^{\\omega_D}\\frac32\\frac{V\\omega^2}{\\pi^2c_s^3}d\\omega=\\frac32\\frac{V}{\\pi^2c_s^3}\\cdot\\frac{\\omega_D^3}{3}=\\frac{V\\omega_D^3}{2\\pi^2c_s^3}$ — el resultado escrito al pie de la pág. 2 (los estados de UN solo fonón).' },
          { title: 'La igualdad física', text: 'Ese conteo DEBE ser $3N$ (todos los modos de la red, sin sobrar ni faltar): $\\frac{V\\omega_D^3}{2\\pi^2c_s^3}=3N$.' },
          { title: 'El despeje y el control', text: '$\\omega_D=(6\\pi^2N/V)^{1/3}c_s$. Control dimensional: $[N/V]^{1/3}$ es $m^{-1}$ y $c_s$ es $m/s$ ⇒ $\\omega_D$ en $s^{-1}$ ✓. Y control de consistencia: con $T_D=\\hbar\\omega_D/k$, la forma estándar de la ley $T^3$ (pista siguiente) se cierra — y Dulong-Petit exige exactamente este $6\\pi^2$ (errata «$2\\pi$» de la transcripción, pág. 3).' },
        ],
      },
    },
    {
      id: 'h24-5',
      kind: 'tecnica',
      title: 'La integral que la nota presupone: π⁴/15 y la ley T³ en sus dos formas',
      text: 'La fórmula $C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ usa $\\int_0^{\\infty}\\frac{x^3}{e^x-1}dx=\\frac{\\pi^4}{15}$ sin escribirla (laguna 4 del análisis). Es la MISMA técnica término a término de la Nota 22 — la familia $\\zeta$ — y conviene hacerla explícita.',
      application: {
        steps: [
          { title: 'La sustitución', text: 'En $U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}\\frac{\\omega^3d\\omega}{e^{\\beta\\hbar\\omega}-1}$ con $T\\ll T_D$ el límite sube a $\\infty$; con $x=\\beta\\hbar\\omega$: $U=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\int_0^{\\infty}\\frac{x^3}{e^x-1}dx$.' },
          { title: 'La integral, término a término', text: '$\\frac1{e^x-1}=\\sum_{m=1}^{\\infty}e^{-mx}$ ⇒ $\\int_0^{\\infty}x^3e^{-mx}dx=\\frac{3!}{m^4}$ (con $u=mx$), así que $\\int_0^{\\infty}\\frac{x^3}{e^x-1}dx=6\\sum\\frac1{m^4}=6\\,\\zeta(4)=6\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^4}{15}$ — la misma $\\zeta(4)=\\pi^4/90$ de la Nota 22 para la radiación. Fotones y fonones comparten la familia $\\zeta$.' },
          { title: 'La ley y su forma estándar', text: '$U=\\frac{3\\pi^4}{30}\\frac{Vk_B^4T^4}{\\hbar^3c_s^3}$ ⇒ $C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ ✓ el recuadro de la pág. 4. Y sustituyendo $T_D^3=\\hbar^3\\omega_D^3/k=6\\pi^2N\\hbar^3c_s^3/(Vk^3)$: $C_V=\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{T_D}\\right)^3$ — la forma estándar que el profesor deja implícita (su fórmula queda en $V$ y $c_s$; el ejercicio 2 de la orientación pide exactamente esta conversión).' },
        ],
      },
    },
    {
      id: 'h24-6',
      kind: 'verificacion',
      title: 'El límite alto: reproducir el cálculo del pie de página y cerrar 3Nk_B',
      text: 'El cálculo $\\int_0^{T_D/T}\\frac{x^3}{e^x-1}dx\\approx\\frac13(T_D/T)^3$ está escrito al pie de la pág. 4, justo después del caso $T\\ll T_D$ — pero su condición de validez ($x$ pequeño) es $T\\gg T_D$ (errata de UBICACIÓN documentada; laguna 5 del análisis).',
      application: {
        steps: [
          { title: 'La aproximación correcta', text: 'Para $x=\\hbar\\omega/k_BT$ pequeño: $e^x\\approx1+x$ ⇒ $\\frac{x^3}{e^x-1}\\approx\\frac{x^3}{x}=x^2$ — el integrando se vuelve clásico (equipartición: cada modo cuadrático aporta $k_BT$).' },
          { title: 'La integral', text: '$\\int_0^{T_D/T}x^2dx=\\frac13\\left(\\frac{T_D}{T}\\right)^3$ — el resultado del apunte. Entonces $U=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\cdot\\frac13\\left(\\frac{T_D}{T}\\right)^3=\\frac{Vk_B^4T_D^3T}{2\\pi^2\\hbar^3c_s^3}$ y $C_V=\\frac{Vk_B^4T_D^3}{2\\pi^2\\hbar^3c_s^3}$.' },
          { title: 'El cierre con la errata corregida', text: 'Con $T_D^3=\\hbar^3\\omega_D^3/k^3=6\\pi^2N\\hbar^3c_s^3/(Vk^3)$: $C_V=\\frac{Vk_B\\cdot6\\pi^2N\\hbar^3c_s^3}{2\\pi^2\\hbar^3c_s^3V}=3Nk_B$ ✓ Dulong-Petit exacto. La transcripción trae «$2\\pi$» donde va «$2\\pi^2$» (pág. 5): con $2\\pi$ el cierre daría $3\\pi Nk_B$ — la errata se detecta exactamente así, con el chequeo del límite.' },
        ],
      },
    },
    {
      id: 'h24-7',
      kind: 'interpretacion',
      title: 'Sin punto cero, con un solo c_s: las dos omisiones honestas',
      text: 'Dos ausencias de la nota que conviene entender como decisiones, no olvidos (lagunas 6 y 7 del análisis): la energía de punto cero no aparece en $U$, y las velocidades transversal y longitudinal del sonido real se funden en un solo $c_s$.',
      application: {
        steps: [
          { title: 'El punto cero', text: 'En Einstein (Nota 20) el $\\frac12\\hbar\\omega$ por oscilador vivía dentro de $U$ (el recuadro con underbraces). Aquí se omite: cada modo lo tendría, sumando $\\frac12\\sum_{\\text{modos}}\\hbar\\omega$ — una cantidad INDEPENDIENTE de $T$. Como $C_V=\\partial U/\\partial T$, esa constante es invisible: la física térmica del sólido no la necesita (y su valor total depende de los detalles de la red que el modelo continuum no controla).' },
          { title: 'El c_s único', text: 'En un cristal real las ondas transversales y longitudinales viajan a velocidades DIFERENTES ($c_T\\neq c_L$); el modelo de Debye de la nota las funde en un solo $c_s$ — el refinamiento (un promedio adecuado sobre las tres ramas) no se trata. Es una aproximación de modelo, marcada como tal: no cambia el escalado $T^3$, solo el prefactor.' },
          { title: 'La lectura conjunta', text: 'Ambas omisiones apuntan a lo mismo: el modelo de Debye es un modelo de BAJA FRECUENCIA (continuo elástico) con normalización exacta de modos — perfecto para la física térmica ($U$, $C_V$), indiferente a lo que no depende de $T$ o a los detalles de rama.' },
        ],
      },
    },
    {
      id: 'h24-8',
      kind: 'interpretacion',
      title: 'Einstein vs Debye a baja T: exponencial contra potencia (complemento)',
      text: 'Ninguna de las dos notas deriva explícitamente el congelamiento de Einstein a baja $T$ — el contraste cuantitativo queda para la web (laguna 10 del análisis, marcada como complemento). Con el $C_V$ de Einstein de la Nota 20 y la ley $T^3$ de aquí, la comparación es inmediata.',
      application: {
        steps: [
          { title: 'Las dos leyes', text: 'Einstein (Nota 20, pág. 4): $C_V=3R\\left(\\frac{\\hbar\\omega}{kT}\\right)^2\\frac{e^{-\\hbar\\omega/kT}}{(1-e^{-\\hbar\\omega/kT})^2}$ — a $T\\to0$ decae como $e^{-\\hbar\\omega/kT}$ (todas las vibraciones comparten la MISMA barrera $\\hbar\\omega$). Debye: $C_V=\\frac{12\\pi^4}{5}Nk_B(T/T_D)^3$ — potencia blanda: siempre hay modos de $\\omega$ bajísima listos para excitarse a cualquier $T$.' },
          { title: 'El número del diamante', text: 'Con el dato del curso (Nota 20/18a): $\\nu=2.75\\times10^{13}\\,s^{-1}$ ⇒ $\\Theta_E=h\\nu/k\\approx1320$ K; y el ancla de esta nota: $T_D(\\text{diamante})\\approx2000$ K. A $T=100$ K: Einstein da $C_V\\approx3R\\,(13.2)^2e^{-13.2}\\approx0.008$ J/(mol·K); Debye da $\\frac{12\\pi^4}{5}R\\,(100/2000)^3\\approx0.24$ J/(mol·K) — un factor $\\sim30$ de diferencia: la ley $T^3$ gana donde el experimento decide.' },
          { title: 'La moraleja del modelado', text: 'Los dos modelos tienen el MISMO límite clásico ($3R$) y el mismo número de modos ($3N$) — y sin embargo divergen brutalmente a baja $T$. La física de baja temperatura es sensible al ESPECTRO, no al conteo: una sola frecuencia mal puesta congela mal. Esa es la lección que Einstein abrió y Debye cerró.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e24-1', q: 'Enuncie la analogía fotón→fonón con la que abre la nota y sus DOS excepciones; escriba la densidad de estados de fonones $g(\\omega)$ a partir de la de fotones de la Nota 22.', hintIndex: 0 },
    { id: 'e24-2', q: 'Justifique el corte de Debye con el argumento de la distancia interatómica («atoms cannot get closer») y derive $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$ imponiendo la normalización exacta $3N$ modos.', hintIndex: 2 },
    { id: 'e24-3', q: 'Escriba $\\ln Q$ y $U$ del sólido de Debye y derive la ley $C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ para $T\\ll T_D$, incluyendo la evaluación $\\int_0^{\\infty}x^3dx/(e^x-1)=\\pi^4/15$ que la nota presupone.', hintIndex: 4 },
    { id: 'e24-4', q: 'Reproduzca el límite de Dulong-Petit $T\\gg T_D$: la aproximación $x^3/(e^x-1)\\approx x^2$, la integral $\\frac13(T_D/T)^3$ y el cierre $C_V=3Nk_B$ (indicando la errata $2\\pi\\to2\\pi^2$ que el cierre detecta).', hintIndex: 5 },
    { id: 'e24-5', q: 'Defina la temperatura de Debye, explique su lectura física («the highest phonon frequency starts to become excited») y convierta la ley $T^3$ a la forma estándar $\\frac{12\\pi^4}{5}Nk_B(T/T_D)^3$.', hintIndex: 4 },
  ],
  commonMistakes: [
    'Leer la tabla paralela de la pág. 2 al pie de la letra: la línea «photons» ya incluye SUS dos polarizaciones (y en la transcripción arrastra $c_s$) — el desempaquete correcto es por polarización $\\frac{V\\omega^2}{2\\pi^2c^3}$, $\\times2$ fotones, $\\times3$ fonones.',
    'Poner $\\mu$ en la función de partición de los fonones: «the number of phonons is not counted» — el número de fonones no se conserva, así que el tratamiento es canónico por modo, sin potencial químico (el $\\mu=0$ de la Nota 23).',
    'Confundir el $\\omega_D$ heurístico ($\\approx(N/V)^{1/3}c_s$, con el volumen atómico) con el exacto ($=(6\\pi^2N/V)^{1/3}c_s$, con $3N$ modos): el $6\\pi^2$ nace del conteo exacto de la esfera de modos.',
    'Arrastrar el «$2\\pi$» de la transcripción: con $2\\pi^2$ y $\\omega_D^3=6\\pi^2Nc_s^3/V$ el Dulong-Petit cierra en $3Nk_B$; con $2\\pi$ no — el chequeo del límite ES el detector de erratas.',
    'Ubicar mal el cálculo $\\int x^3/(e^x-1)\\approx\\frac13(T_D/T)^3$: está escrito tras el caso $T\\ll T_D$, pero su condición ($x$ pequeño) es $T\\gg T_D$ — errata de ubicación del original, documentada.',
    'Escribir el punto cero en $U$ de Debye: la nota lo omite deliberadamente (constante en $T$, invisible para $C_V$) — no es un olvido ni un error de normalización.',
  ],
  prerequisites: ['sm-22', 'sm-20', 'sm-23'],
}
