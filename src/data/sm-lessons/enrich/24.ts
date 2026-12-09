// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 24 «The Debye Model for crystals».
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/24.ts, sm-24) en index.ts. REGLA de
// fidelidad: la base es la Nota 24 del profesor (5 págs., sin fecha visible —
// ventana contextual 26-4 → 6-5-2025), analizada en notes/NOTA_24.md y
// transcrita en transcripts/TRANS-L2-N24.md. El ejemplo 1 desarrolla el
// argumento del corte tal como el profesor lo trabajó en clase (heurística de
// la pág. 2 + normalización exacta de la pág. 3); el ejemplo 2 y los
// ejercicios siguen los «ejercicios representativos a preparar» de la sección
// F de NOTA_24.md (la integral π⁴/15 que la nota presupone, la conversión a
// la forma estándar, la estimación numérica de T_D y la comparación Einstein
// vs Debye — esta última marcada como complemento, igual que en el análisis).

import type { SmLessonEnrichment } from '../types'

export const ENRICH_24: SmLessonEnrichment = {
  objectives: [
    'Manejar la analogía fotón→fonón como método de construcción: identificar qué se hereda de la Nota 22 ($g(\\omega)$, $\\ln Q$, $U$, $\\rho$), qué cambia ($c\\to c_s$; 3 polarizaciones) y qué es nuevo (el corte $\\omega_D$).',
    'Justificar físicamente el corte de Debye con la distancia interatómica («They cannot get closer (at a given pressure)») y fijarlo exactamente con la normalización $3N$ de modos: $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$.',
    'Construir la termodinámica del sólido: $\\ln Q$, $U$ y la densidad espectral $\\rho_D(\\omega,T)$ — con la ocupación BE $1/(e^{\\beta\\hbar\\omega}-1)$ por modo y sin potencial químico.',
    'Derivar los DOS límites de $C_V$: la ley $T^3$ a baja temperatura (incluida la integral $\\pi^4/15$ que la nota presupone) y Dulong-Petit $3Nk_B$ a alta.',
    'Leer $T_D$ como propiedad material (100 K blandos → 2000 K diamante) y situar el modelo en la cadena del curso: la corrección de Einstein (20) y el término $\\alpha T^3$ del metal de la Nota 27.',
  ],

  examples: [
    {
      id: 'ex24-1',
      title: 'Del corte heurístico al ω_D exacto: los dos niveles del argumento',
      source: 'professor',
      statement:
        'El argumento del corte aparece dos veces en la nota, con precisión creciente. (a) Con el volumen atómico $\\lambda_D^3=V/N$, estime $\\omega_D$ («there is a minimum wavelength for phonons set by the distance between atoms»). (b) Imponga la normalización exacta $\\int_0^{\\omega_D}g(\\omega)d\\omega=3N$ y despeje $\\omega_D$. (c) Compare ambos resultados y explique el papel del factor $(6\\pi^2)^{1/3}$.',
      solution: [
        '**(a) El nivel heurístico (pág. 2).** La onda sonora más corta posible corresponde a átomos vecinos en contrafase: su longitud de onda es del orden del espaciado interatómico. Con $\\lambda_D=(V/N)^{1/3}$ y la relación onda-velocidad $\\lambda=2\\pi c_s/\\omega$: \n$$\\omega_D\\approx\\left(\\frac NV\\right)^{1/3}c_s$$\n — el escalado correcto, con $\\approx$ porque el espaciado exacto de la red y la constante numérica no se han controlado.',
        '**(b) El nivel exacto (pág. 3).** La red tiene $N$ átomos con 3 direcciones de vibración cada uno: exactamente $3N$ modos. Contando los modos de fonones bajo el corte con $g(\\omega)=\\frac32\\frac{V\\omega^2}{\\pi^2c_s^3}$: \n$$\\int_0^{\\omega_D}g\\,d\\omega=\\frac32\\frac{V}{\\pi^2c_s^3}\\cdot\\frac{\\omega_D^3}{3}=\\frac{V\\omega_D^3}{2\\pi^2c_s^3}=3N$$\n y despejando: \n$$\\omega_D=\\left(\\frac{6\\pi^2N}{V}\\right)^{1/3}c_s$$\n — el recuadro de la nota (la transcripción trae «$2\\pi c_s^3$»: errata — la integral exige $2\\pi^2c_s^3$).',
        '**(c) La comparación.** El resultado exacto es la heurística multiplicada por $(6\\pi^2)^{1/3}\\approx3.9$: la constante que faltaba es pura GEOMETRÍA de modos — el factor $4\\pi$ de la esfera y el $\\frac13$ de la integral de $\\omega^2$, empaquetados con el $3$ de las polarizaciones. El $\\approx$ de la pág. 2 y el $=$ de la pág. 3 cuentan la misma física (el espaciado atómico como techo) con precisión creciente — el patrón del profesor de presentar la heurística primero.',
      ],
      result: '\\omega_D=\\left(\\frac{6\\pi^2N}{V}\\right)^{1/3}c_s\\qquad\\text{con }\\int_0^{\\omega_D}g(\\omega)d\\omega=\\frac{V\\omega_D^3}{2\\pi^2c_s^3}=3N',
    },
    {
      id: 'ex24-2',
      title: 'La integral que la nota presupone: π⁴/15 y la ley T³ completa',
      source: 'complement',
      statement:
        'Complemento (ejercicio 3 de la orientación de NOTA_24.md): la nota escribe $C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ usando $\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}=\\frac{\\pi^4}{15}$ sin demostrarla. (a) Evalúe la integral con la técnica término a término de la Nota 22. (b) Complete la derivación de $C_V$ desde $U$. (c) Convierta el resultado a la forma estándar $\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{T_D}\\right)^3$.',
      solution: [
        '**(a) La integral, con la familia ζ.** Para $T\\ll T_D$ el límite superior de $U$ sube a $\\infty$ (los modos excitados viven todos muy por debajo del corte). Con $x=\\beta\\hbar\\omega$ y el desarrollo $\\frac1{e^x-1}=\\sum_{m=1}^{\\infty}e^{-mx}$: \n$$\\int_0^{\\infty}\\frac{x^3}{e^x-1}dx=\\sum_m\\int_0^{\\infty}x^3e^{-mx}dx=\\sum_m\\frac{3!}{m^4}=6\\,\\zeta(4)=6\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^4}{15}$$\n — con el cambio $u=mx$ en cada término. Es la MISMA $\\zeta(4)=\\pi^4/90$ de la radiación de la Nota 22: fotones y fonones comparten la familia $\\zeta$.',
        '**(b) De U a C_V.** \n$$U=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\cdot\\frac{\\pi^4}{15}=\\frac{\\pi^2Vk_B^4}{10\\hbar^3c_s^3}T^4\\qquad\\Rightarrow\\qquad C_V=\\frac{\\partial U}{\\partial T}=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$$\n — el recuadro de la pág. 4, ahora con el eslabón que faltaba. La potencia cuarta en $U$ (y cúbica en $C_V$) nace de $\\omega^3$ (del $\\hbar\\omega\\cdot\\omega^2$ del integrando) contra $T^4$ del cambio de variable: cada modo se enciende a su propia temperatura y la suma de Eisensteins parciales da la potencia.',
        '**(c) La forma estándar.** Con $T_D=\\hbar\\omega_D/k$ y la normalización $\\omega_D^3=6\\pi^2Nc_s^3/V$: $T_D^3=6\\pi^2N\\hbar^3c_s^3/(Vk_B^3)$, así que \n$$C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3\\cdot\\frac{T_D^3}{T_D^3}=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}\\cdot\\frac{6\\pi^2N\\hbar^3c_s^3}{Vk_B^3T_D^3}\\,T^3=\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{T_D}\\right)^3$$\n — la forma en que la ley se escribe en los libros: TODO el material ($V$, $c_s$, $\\hbar$) queda empaquetado en $T_D$, la propiedad material.',
      ],
      result: 'C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3=\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{T_D}\\right)^3\\qquad\\left(\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}=\\frac{\\pi^4}{15}\\right)',
    },
    {
      id: 'ex24-3',
      title: 'T_D numérico: un sólido genérico contra el ancla 100–2000 K',
      source: 'complement',
      statement:
        'Complemento (ejercicio 1 de la orientación). Estime $\\omega_D$ y $T_D$ para un sólido genérico con $N/V\\approx5\\times10^{28}\\,\\text{m}^{-3}$ (el orden de magnitud del ancla $10^{28}$ del curso, Notas 13p/22) y $c_s\\approx5000\\,\\text{m/s}$; verifique que el resultado cae dentro del rango del profesor ($100$ K materiales blandos → $2000$ K diamante).',
      solution: [
        '**El conteo de modos.** $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$: con $6\\pi^2\\approx59.2$, $6\\pi^2\\frac NV\\approx2.96\\times10^{30}\\,\\text{m}^{-3}$, y $(2.96\\times10^{30})^{1/3}\\approx1.44\\times10^{10}\\,\\text{m}^{-1}$. Entonces $\\omega_D\\approx1.44\\times10^{10}\\times5000\\approx7.2\\times10^{13}\\,\\text{s}^{-1}$ — del orden de la frecuencia del diamante de la Nota 20 ($2.75\\times10^{13}$): las frecuencias de red viven en el infrarrojo lejano.',
        '**La temperatura.** $T_D=\\hbar\\omega_D/k_B=\\frac{1.055\\times10^{-34}\\times7.2\\times10^{13}}{1.381\\times10^{-23}}\\approx550$ K — un valor central del rango del profesor: más blando (menor $c_s$, menor densidad) baja hacia los cientos de kelvin; más duro como el diamante (mayor $c_s$ y densidad) sube hacia los $2000$ K.',
        '**La lectura física.** $T_D$ mide la DUREZA de las vibraciones de la red: a $T\\ll T_D$ casi ningún modo está excitado y el sólido es «cuántico» (ley $T^3$); a $T\\gg T_D$ todos los modos están clásicos (Dulong-Petit). El ancla 100–2000 K dice que a temperatura ambiente los metales blandos ya son casi clásicos ($T\\sim T_D$) mientras que el diamante sigue siendo plenamente cuántico ($T\\ll T_D$) — exactamente lo que la gráfica de la pág. 4 muestra con aluminio (en rojo) y diamante.',
      ],
      result: 'T_D=\\frac{\\hbar}{k_B}\\left(\\frac{6\\pi^2N}{V}\\right)^{1/3}c_s\\approx550\\ \\text{K}\\quad(N/V=5\\times10^{28}\\,\\text{m}^{-3},\\ c_s=5000\\,\\text{m/s})',
    },
  ],

  exercises: [
    {
      id: 'ej24-1',
      title: 'Por qué el sonido sí y la luz no tienen frecuencia máxima',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'Explique con argumentos físicos (no matemáticos) por qué el espectro del fotón en una cavidad no tiene frecuencia máxima mientras que el del fonón en un cristal sí — y por qué el corte lo fija la distancia interatómica «at a given pressure». Indique qué le pasaría al modelo de Debye si se omitiera el corte (dos razones).',
      hint: 'Piense en cuántos modos independientes puede tener una red de N átomos, y en qué pasa con la integral de normalización si el espectro corre hasta infinito.',
      solution: [
        'La luz es una onda de un campo continuo: no hay estructura espacial que imponga una longitud de onda mínima, y los modos de la cavidad siguen apiñándose a cualquier frecuencia. El sonido de un sólido es el movimiento de una RED DISCRETA de átomos: la vibración con la longitud de onda más corta posible es la de átomos vecinos en contrafase — más corto que el espaciado no hay «más red que vibre». Como los átomos «can approach each other only until the equilibrium distance is attained» (a presión dada), el espaciado de equilibrio es el piso de $\\lambda$ y el techo de $\\omega$.',
        'Sin el corte, el número de modos $\\int_0^{\\infty}g(\\omega)d\\omega$ sería INFINITO — pero la red solo tiene $3N$ grados de libertad: la normalización es una contabilidad física, no un truco. Y la energía $U=\\int_0^{\\infty}\\hbar\\omega g/(e^{\\beta\\hbar\\omega}-1)d\\omega$ divergería en el ultravioleta exactamente como la catástrofe del cuerpo negro — el corte de Debye es el análogo fonónico del apagado cuántico de Planck.',
        'El corte convierte además a $T_D=\\hbar\\omega_D/k$ en una propiedad MEDIBLE del material (100 K → 2000 K): dos sólidos con la misma densidad de modos pero distinto espaciado (dureza distinta) se distinguen en su ley $C_V(T)$ — la firma experimental del modelo.',
      ],
    },
    {
      id: 'ej24-2',
      title: 'La derivación completa de la ley T³',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Parta de $U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}\\frac{\\omega^3d\\omega}{e^{\\beta\\hbar\\omega}-1}$ y derive la ley $C_V=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ para $T\\ll T_D$, mostrando TODOS los pasos: la extensión del límite, la sustitución $x=\\beta\\hbar\\omega$, la evaluación $\\pi^4/15$ y la derivada respecto a $T$.',
      hint: '¿Por qué puede subir el límite a ∞ cuando T ≪ T_D? Y para la integral: 1/(e^x−1) = Σ e^{−mx}.',
      solution: [
        '**La extensión del límite.** El integrando $\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$ decae como $\\omega^3e^{-\\beta\\hbar\\omega}$: para $\\hbar\\omega\\gg k_BT$ está exponencialmente apagado. Si $T\\ll T_D$, todo lo que está cerca del corte ya está apagado — extender $\\omega_D\\to\\infty$ cambia la integral en una cantidad exponencialmente pequeña.',
        '**La sustitución.** Con $x=\\beta\\hbar\\omega=\\hbar\\omega/k_BT$, $d\\omega=(k_BT/\\hbar)dx$: \n$$U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\left(\\frac{k_BT}{\\hbar}\\right)^4\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}$$',
        '**La integral.** $\\frac1{e^x-1}=\\sum_{m=1}^{\\infty}e^{-mx}$; con $u=mx$, $\\int_0^{\\infty}x^3e^{-mx}dx=\\frac1{m^4}\\int_0^{\\infty}u^3e^{-u}du=\\frac{3!}{m^4}$. Entonces $\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}=6\\sum_m\\frac1{m^4}=6\\zeta(4)=\\frac{\\pi^4}{15}$ (la $\\zeta(4)=\\pi^4/90$ de la Nota 22).',
        '**La derivada.** $U=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\cdot\\frac{\\pi^4}{15}=\\frac{\\pi^2Vk_B^4}{10\\hbar^3c_s^3}T^4$ ⇒ $C_V=\\frac{\\partial U}{\\partial T}=\\frac{\\pi^2Vk_B^4}{10\\hbar^3c_s^3}\\cdot4T^3=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}T^3$ ✓ — el recuadro de la nota, con el eslabón $\\pi^4/15$ que el profesor presupuso.',
      ],
    },
    {
      id: 'ej24-3',
      title: 'El límite de Dulong-Petit con control de erratas',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Para $T\\gg T_D$, use $x^3/(e^x-1)\\approx x^2$ (¿por qué es válida aquí y NO en el caso $T\\ll T_D$?) y la integral $\\int_0^{T_D/T}x^2dx=\\frac13(T_D/T)^3$ para obtener $U$ y $C_V$. Cierre $C_V=3Nk_B$ y muestre que con el «$2\\pi$» de la transcripción (pág. 5) el resultado NO cierra — la errata se detecta con el límite.',
      hint: 'x pequeño ⇒ e^x ≈ 1+x; después use ω_D³ = 6π²Nc_s³/V para eliminar V y c_s.',
      solution: [
        '**La validez de la aproximación.** Con $T\\gg T_D$, $x=\\hbar\\omega/k_BT\\le\\hbar\\omega_D/k_BT=T_D/T\\ll1$ en TODO el espectro: $e^x\\approx1+x$ y $\\frac{x^3}{e^x-1}\\approx\\frac{x^3}{x}=x^2$ — cada modo cuadrático en equipartición. (En $T\\ll T_D$ el rango de $x$ llega hasta $T_D/T\\gg1$: la aproximación fracasaría en el extremo alto del espectro.)',
        '**La integral.** $U=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\int_0^{T_D/T}x^2dx=\\frac{3Vk_B^4T^4}{2\\pi^2\\hbar^3c_s^3}\\cdot\\frac13\\left(\\frac{T_D}{T}\\right)^3=\\frac{Vk_B^4T_D^3}{2\\pi^2\\hbar^3c_s^3}\\,T$ ⇒ $C_V=\\frac{Vk_B^4T_D^3}{2\\pi^2\\hbar^3c_s^3}$.',
        '**El cierre.** Con $T_D^3=\\hbar^3\\omega_D^3/k_B^3$ y $\\omega_D^3=6\\pi^2Nc_s^3/V$: $C_V=\\frac{V\\,k_B^4}{2\\pi^2\\hbar^3c_s^3}\\cdot\\frac{\\hbar^3\\cdot6\\pi^2Nc_s^3}{Vk_B^3}=3Nk_B$ ✓ Dulong-Petit. Con «$2\\pi$» en lugar de $2\\pi^2$ el mismo cálculo daría $3\\pi Nk_B\\approx9.4Nk_B$ — absurdo: el chequeo del límite clásico ES el detector de la errata de transcripción. Ese es el método del profesor: ningún cálculo termina sin verificar sus extremos.',
      ],
    },
    {
      id: 'ej24-4',
      title: 'Einstein vs Debye: exponencial contra potencia (complemento)',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Compare los dos modelos del cristal a baja temperatura usando los datos del propio curso: el diamante de Einstein ($\\nu=2.75\\times10^{13}\\,s^{-1}$, Notas 20/18a ⇒ $\\Theta_E=h\\nu/k_B\\approx1320$ K) y el diamante de Debye ($T_D\\approx2000$ K, ancla de esta nota). (a) Evalúe ambos $C_V$ a $T=100$ K. (b) Explique físicamente por qué Einstein congela exponencialmente y Debye como potencia. (c) Diga cuál predicción es la que los experimentos (la gráfica de la pág. 4) confirman.',
      hint: 'Einstein: C_V ≈ 3R(Θ_E/T)²e^{−Θ_E/T} para T ≪ Θ_E. Debye: (12π⁴/5)R(T/T_D)³.',
      solution: [
        '**(a) Los números.** Einstein: $C_V\\approx3R\\left(\\frac{\\Theta_E}{T}\\right)^2e^{-\\Theta_E/T}$ con $\\Theta_E/T=13.2$: $3R\\cdot174\\cdot1.8\\times10^{-6}\\approx0.008$ J/(mol·K). Debye: $\\frac{12\\pi^4}{5}R\\left(\\frac{100}{2000}\\right)^3=233.8\\cdot8.314\\cdot1.25\\times10^{-4}\\approx0.24$ J/(mol·K). Un factor $\\sim30$: a 100 K las dos teorías ya son mundos distintos.',
        '**(b) Las dos razones del congelamiento.** En Einstein TODOS los modos comparten la MISMA barrera $\\hbar\\omega$: a $T\\ll\\Theta_E$ excitar cualquiera cuesta $e^{-\\hbar\\omega/k_BT}$ — el sólido entero se apaga con la misma exponencial. En Debye el espectro baja hasta $\\omega\\to0$: a cualquier temperatura por baja que sea, SIEMPRE hay modos de $\\hbar\\omega\\lesssim k_BT$ listos — el número de ellos crece como $T^3$ (el volumen de la esfera de modos bajo $k_BT/\\hbar$), y de ahí la potencia.',
        '**(c) El veredicto experimental.** La gráfica de la pág. 4 (aluminio en rojo, diamante, eje $3R$) muestra $C_V$ cayendo suavemente a bajas $T$ — la ley $T^3$ de Debye, no el congelamiento einsteiniano. La frase final de la nota lo resume: Debye es la «extention of the Einstrin model which takes into account all the vibrations up to $\\omega_D$» — el conteo estaba bien ($3N$), pero la baja temperatura escucha el ESPECTRO, y solo Debye lo tenía correcto. Este contraste, no derivado en ninguna de las dos notas, es el complemento didáctico que cierra el arco Einstein→Debye.',
      ],
    },
  ],

  applications: [
    'La **temperatura de Debye como huella material**: 100 K (materiales blandos) → 2000 K (diamante) — con la gráfica experimental $C_V$–$T$ de aluminio (en rojo) y diamante como validación del modelo; $T_D$ se mide ajustando la ley $T^3$ a bajas temperaturas.',
    'La contribución **fonónica de los metales** (Nota 27): el término $\\alpha T^3$ de la síntesis $C_V=\\gamma T+\\alpha T^3$ ES este modelo de Debye — la última pieza que la Nota 24 deja lista para el cierre del Lote 2.',
    'Los **tres gases cuánticos del curso** con una sola maquinaria (contar→DOS→partición→energía): el fotón (Nota 22, sin $\\mu$, espectro hasta $\\infty$), el fonón (esta nota, sin $\\mu$, espectro cortado en $\\omega_D$) y el electrón (Notas 26–27, con $\\mu$ y exclusión de Pauli) — la vista comparativa que cierra el programa de aplicaciones.',
    'El **cristal de Einstein re-interpretado** (Nota 23, pág. 5): el $q_{h_0}$ era una partición BE — Debye es el mismo sólido con TODAS las frecuencias: el paso de «un diapasón repetido $3N$ veces» a «una caja de resonancias hasta $\\omega_D$».',
  ],

  synthesis: [
    'El fonón es el cuanto de la onda sonora: $E=\\hbar\\omega=\\hbar kc_s$ — y el modelo de Debye se construye por analogía completa con el gas de fotones de la Nota 22, cambiando solo $c\\to c_s$ y pasando de 2 a 3 polarizaciones (dos transversales + una longitudinal): $g(\\omega)=\\frac32\\frac{V\\omega^2}{\\pi^2c_s^3}$.',
    'El corte $\\omega_D$ es FÍSICA de la red, no matemática del modelo: los átomos «cannot get closer (at a given pressure)» — longitud de onda mínima = espaciado interatómico; la normalización exacta $3N$ modos fija $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$.',
    'La temperatura de Debye $T_D=\\hbar\\omega_D/k$ es la escala propia del material (100 K → 2000 K): «the temperature at which the highest phonon frequency starts to become excited» — frío y caliente se miden contra $T_D$.',
    'El número de fonones no se cuenta ⇒ canónico por modo sin $\\mu$: $Q=(1-e^{-\\beta\\hbar\\omega})^{-1}$, $\\ln Q=-\\int_0^{\\omega_D}g\\ln(1-e^{-\\beta\\hbar\\omega})d\\omega$, y $U$ con la ocupación BE $1/(e^{\\beta\\hbar\\omega}-1)$ — la misma estadística de las Notas 18/23.',
    'Los dos límites de $C_V$: $T\\ll T_D$ ⇒ ley $T^3$ (con $\\int_0^{\\infty}x^3dx/(e^x-1)=\\pi^4/15$, la familia $\\zeta(4)$ de la 22); $T\\gg T_D$ ⇒ Dulong-Petit $3Nk_B$ (con $x^3/(e^x-1)\\approx x^2$) — el chequeo de extremos que detecta incluso la errata $2\\pi\\to2\\pi^2$ de la transcripción.',
    'La tesis de cierre: Debye es la extensión de Einstein que cuenta TODAS las vibraciones hasta $\\omega_D$ — mismo $3N$ y mismo Dulong-Petit, pero a baja $T$ el espectro decide: potencia contra exponencial. Este $T^3$ será el $\\alpha T^3$ de los metales (Nota 27).',
  ],

  syllabus: 'U4 · Tema 25',
  provenance:
    'Base: Nota 24 del profesor (5 págs., sin fecha visible en las marcas de página — situada por numeración en la ventana 26-4 → 6-5-2025 del Lote 2), análisis statistical-knowledge/notes/NOTA_24.md y transcripción TRANS-L2-N24.md. El cuerpo de la clase sigue el apunte página a página (la analogía de la pág. 1, el corte y la normalización de las págs. 2–3, los límites de las págs. 4–5); el ejemplo 1 desarrolla el argumento del corte tal como está en la nota, y los ejemplos 2–3 más los ejercicios siguen los «ejercicios representativos a preparar» de la sección F de NOTA_24.md (la integral π⁴/15, la forma estándar, la estimación de T_D y la comparación Einstein vs Debye — esta última marcada complemento, como en el análisis). Erratas del original (el c_s de la línea «photons», «2π» por 2π², la integral mal ubicada, «extention»/«Einstrin») citadas sin corregir el original en falso; la física se verifica con el cierre 3Nk_B.',
}
