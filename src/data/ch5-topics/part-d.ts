// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 5 — Parte D: §5.4 Las tres distribuciones y el cuerpo negro
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español), siguiendo la clase L47 (la última
// antes del examen): la pantalla del libro con las tres distribuciones (Ec.
// 5.102), los cuatro hechos del fotón, la densidad de estados con el octante
// y los dos espines, y el espectro de Planck construido completo en el
// pizarrón — más la review del examen (fecha, temas, tareas). Las ecuaciones
// son las estándar de la mecánica cuántica y de la estadística.

import type { Ch5Topic } from './types'

export const PART_D_TOPICS: Ch5Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §5.4 — LAS TRES DISTRIBUCIONES Y EL CUERPO NEGRO
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-57',
    sectionId: '5.4',
    order: 7,
    title: 'Las tres distribuciones y el cuerpo negro',
    tagline: 'El cierre del capítulo: Maxwell–Boltzmann, Fermi–Dirac y Bose–Einstein — una tabla para distinguibles, fermiones y bosones — y el fotón como bosón perfecto: de su densidad de estados nace el espectro de Planck y la ley de Wien.',
    difficulty: 2,
    figure: 'blackbody',
    vignette:
      'Es el **cierre del capítulo y del examen**. La clase L47 proyectó del libro (p. 228) la tabla de las **tres distribuciones** — la síntesis estadística de todo lo que este capítulo construyó: distinguibles → Maxwell–Boltzmann; fermiones → Fermi–Dirac (el mar de Fermi y su $\\mu(0)=E_F$); bosones → Bose–Einstein. Y después construyó **el espectro de Planck completo en el pizarrón** (pág. 6 de la clase): el fotón es un bosón de espín 1 cuyo número NO se conserva, y con su densidad de estados sale la campana del cuerpo negro — la primera victoria de la mecánica cuántica, ahora derivada desde el capítulo 5. La ley de desplazamiento de Wien que corona ese cálculo ($\\lambda_\\text{máx}T=2.9\\times10^{-3}\\ \\text{m·K}$) es la tarea 5.27.\n\n**La cara del examen** (la review que el profesor escribió en el pizarrón el 3-dic, pág. 7): examen **lunes 7 de diciembre, 17:00–19:00** (extendible hasta las 20:00), **capítulos 4 y 5**, **tres preguntas** — (1) MQ en 3D: modelo simple, (2) átomo de hidrógeno, (3) **partículas idénticas: distinguibles, bosones, fermiones** — y la Assignment 6 (problemas 5.27, 5.29, 5.30) se entrega **al final del examen**. Este tema es la última pieza del repaso: las tres distribuciones son el remate natural de la pregunta 3 y el puente a la 5.27.',
    setup: [
      'La pregunta de fondo de §5.4: si tienes muchas partículas en equilibrio térmico a temperatura $T$, ¿cuál es la **ocupación media** $n(\\varepsilon)$ de un estado de una partícula con energía $\\varepsilon$? La respuesta depende de QUÉ sean las partículas.',
      'La tabla proyectada en clase (Ec. 5.102 del libro) — las tres distribuciones:',
      '$$n(\\varepsilon)=\\begin{cases}e^{-(\\varepsilon-\\mu)/k_BT}&\\text{MAXWELL-BOLTZMANN (distinguibles)}\\\\[4pt]\\ \\dfrac{1}{e^{(\\varepsilon-\\mu)/k_BT}+1}&\\text{FERMI-DIRAC (fermiones)}\\\\[4pt]\\ \\dfrac{1}{e^{(\\varepsilon-\\mu)/k_BT}-1}&\\text{BOSE-EINSTEIN (bosones)}\\end{cases}$$',
      'Aquí $\\mu$ es el **potencial químico** y $k_B$ la constante de Boltzmann. Las anotaciones del profesor sobre la pantalla: «occupation» → $n(\\varepsilon)$, «Fermi Energy» → $\\mu$.',
      'Los dos extremos gráficos: Fermi–Dirac es un **escalón suavizado** (a $T\\to0$, con $\\mu(0)=E_F$); Bose–Einstein **diverge** cuando $\\varepsilon\\to\\mu$ (¡puede haber MUCHOS bosones abajo!).',
      'El cuerpo negro: una cavidad que **absorbe toda la radiación** que recibe y, en equilibrio térmico, la re-emite con un espectro universal — la pregunta clásica que Planck resolvió (¡antes de la mecánica cuántica!) y que aquí se deriva desde el capítulo 5.',
      'Los **cuatro hechos del fotón** (los que el profesor enumeró antes del cálculo):',
      '(1) su energía: $E=\\hbar\\omega=h\\nu$;  (2) su número de onda: $k=\\frac{2\\pi}{\\lambda}=\\frac{\\omega}{c}$;  (3) su espín: $s=1$ con **solo dos estados**, $m=\\pm1$ (¡no tres!);  (4) su número **NO se conserva**: al cambiar $T$, cambia cuántos fotones hay.',
      'El cuarto hecho es el que fija $\\mu=0$ para los fotones (la restricción de número total desaparece) — y por eso la distribución de Planck lleva el denominador pelado $e^{\\hbar\\omega/k_BT}-1$.',
    ],
    derivation: {
      intro:
        'Primero las tres distribuciones y su lectura (qué distribución le toca a cada tipo de partícula, y el límite $T\\to0$ de Fermi–Dirac); después el cálculo completo del cuerpo negro de la clase: ocupación de Bose para fotones → densidad de estados con el octante y los dos espines → multiplicar por la energía de cada fotón → el espectro de Planck; al final sus regímenes y la ley de Wien de la tarea 5.27, con la cara del examen.',
      steps: [
        {
          title: 'Una tabla para tres mundos',
          text: 'La estadística de una partícula depende de su identidad: **distinguibles** (clásicas) → Maxwell–Boltzmann, $n(\\varepsilon)=e^{-(\\varepsilon-\\mu)/k_BT}$ — una población que decae exponencialmente, sin límite. **Fermiones** → Fermi–Dirac, con el «+1»: la exclusión de Pauli en el denominador; $n\\le1$ SIEMPRE. **Bosones** → Bose–Einstein, con el «−1»: la tendencia contraria, a apiñarse.',
        },
        {
          title: 'El +1 y el −1: la firma de la estadística',
          text: 'Mira solo los denominadores: $e^{x}+1$, $e^{x}-1$ con $x=\\frac{\\varepsilon-\\mu}{k_BT}$. El **+1** de Fermi–Dirac hace que $n$ nunca supere 1 (aunque $\\varepsilon<\\mu$): la exclusión. El **−1** de Bose–Einstein hace que $n\\to\\infty$ cuando $\\varepsilon\\to\\mu$ desde arriba: los bosones **prefieren** el estado más poblado (el germen del láser y del condensado). Con $e^{x}\\gg1$ (altas energías o baja densidad) las tres se vuelven $\\approx e^{-x}$: el límite clásico compartido.',
        },
        {
          title: 'Fermi–Dirac a T → 0: el escalón y μ(0) = E_F',
          text: 'Cuando $T\\to0$, el exponente $\\frac{\\varepsilon-\\mu}{k_BT}$ diverge: $n\\to1$ si $\\varepsilon<\\mu$, $n\\to0$ si $\\varepsilon>\\mu$ — el escalón del mar de Fermi del tema del gas de electrones. Comparando con el llenado a mano: $\\mu(0)=E_F$ exactamente. La clase lo dejó apuntado sobre la figura: a $T$ finita el escalón «se suaviza» en una franja $\\sim k_BT$.',
        },
        {
          title: 'El cuerpo negro y los cuatro hechos del fotón',
          text: 'Para derivar el espectro hay que aceptar cuatro hechos del fotón: **(1)** $E=\\hbar\\omega$ (Planck); **(2)** $k=\\frac{2\\pi}{\\lambda}=\\frac{\\omega}{c}$; **(3)** espín $s=1$ con solo DOS estados ($m=\\pm1$ — el fotón no tiene estado $m=0$); **(4)** el número de fotones **no se conserva** (al calentar, hay más). Los tres primeros son de la teoría; el cuarto es el que hace de los fotones un gas de bosones SIN restricción de número.',
        },
        {
          title: 'μ = 0 para los fotones',
          text: 'El potencial químico nace de imponer un número total fijo de partículas. Si el número de fotones no está fijado (hecho 4), esa restricción desaparece y con ella el $\\mu$: **para fotones, $\\mu=0$**. La distribución de Bose–Einstein queda $n(\\omega)=\\frac{1}{e^{\\hbar\\omega/k_BT}-1}$ — el denominador pelado de Planck ya está a la vista.',
        },
        {
          title: 'La densidad de estados d_k: el octante y los dos espines',
          text: '¿Cuántos estados de fotón hay entre $\\omega$ y $\\omega+d\\omega$ en una cavidad de volumen $V$? La cuenta del gas de Fermi, ahora para fotones: en el espacio de k, los modos con $|\\vec k|$ en $[k,k+dk]$ ocupan el casquete $4\\pi k^2dk$; con condiciones de pared es el **octante** ($\\frac18\\cdot4\\pi k^2dk$), y por celda $\\frac{\\pi^3}{V}$ de k-espacio; y por el espín 1 con DOS estados ($m=\\pm1$, hecho 3) multiplicamos por 2:\n$$d_k=\\frac18\\,4\\pi k^2dk\\,\\frac{V}{\\pi^3}\\,2=\\frac{V}{\\pi^2}\\,k^2dk=\\frac{V}{\\pi^2}\\frac{\\omega^2}{c^3}\\,d\\omega,$$\ncon $k=\\frac{\\omega}{c}$ (hecho 2). El cuadrado $\\omega^2$ es geometría pura: los modos engordan al crecer $k$.',
        },
        {
          title: 'La ocupación de Bose: N_ω',
          text: 'Cada modo de frecuencia $\\omega$ está poblado según Bose–Einstein con $\\mu=0$:\n$$N_\\omega=\\frac{d_k}{e^{\\hbar\\omega/k_BT}-1}$$\n— el número de fotones en esa franja de frecuencias. Con la densidad de estados del paso anterior, la población crece como $\\omega^2$ por los modos disponibles y muere como $e^{-\\hbar\\omega/k_BT}$ por la energía: la campana está decidida.',
        },
        {
          title: 'El espectro de Planck',
          text: 'La densidad de energía: cada fotón aporta $\\hbar\\omega$ (hecho 1), por unidad de volumen:\n$$\\rho(\\omega)\\,d\\omega=\\frac{N_\\omega\\,\\hbar\\omega}{V}\\ \\Rightarrow\\ \\boxed{\\ \\rho(\\omega)=\\frac{\\hbar\\,\\omega^3}{\\pi^2c^3}\\,\\frac{1}{e^{\\hbar\\omega/k_BT}-1}\\ }$$\n— el espectro de cuerpo negro de Planck (la Ec. 5.112 del libro, el recuadro amarillo de la clase): energía por unidad de volumen y de frecuencia en una cavidad a temperatura $T$.',
        },
        {
          title: 'Los dos regímenes de la campana',
          text: '**Bajas frecuencias** ($\\hbar\\omega\\ll k_BT$): $\\frac{1}{e^{x}-1}\\approx\\frac{1}{x}$ con $x=\\frac{\\hbar\\omega}{k_BT}$, así que $\\rho\\approx\\frac{\\omega^2k_BT}{\\pi^2c^3}$ — el resultado **clásico** de Rayleigh–Jeans: sin $\\hbar$ sobreviviente; la catástrofe ultravioleta es precisamente esta fórmula estallando a alta $\\omega$. **Altas frecuencias** ($\\hbar\\omega\\gg k_BT$): $\\rho\\approx\\frac{\\hbar\\omega^3}{\\pi^2c^3}e^{-\\hbar\\omega/k_BT}$ — la cola de Wien, que muere exponencialmente. La campana de Planck es el empalme cuántico entre ambos: el factor $\\hbar\\omega^3$ del numerador corta lo que Rayleigh–Jeans no sabía cortar.',
        },
        {
          title: 'La ley de Wien: la tarea 5.27',
          text: 'El máximo de la campana se desplaza con $T$. En la variable $\\lambda$ (con el cambio $\\rho(\\lambda)d\\lambda=\\rho(\\omega)d\\omega$ y $\\omega=\\frac{2\\pi c}{\\lambda}$ — cuidado, con el signo), maximizar da la **ley de desplazamiento de Wien**:\n$$\\lambda_\\text{máx}\\,T=2.90\\times10^{-3}\\ \\text{m·K}$$\n— que es la tarea 5.27 del examen (con su ecuación trascendente $(5-x)=5e^{-x}$ para obtener las tres cifras). De una cavidad caliente al color de las estrellas: la longitud donde brilla más dice su temperatura.',
        },
        {
          title: 'La cara del examen (la review de la clase)',
          text: 'El pizarrón final (pág. 7 de la clase L47): examen **lunes 7 de diciembre, 17:00–19:00** (extendible hasta 20:00), temas **capítulos 4 y 5**, **tres preguntas** — MQ en 3D (modelo simple), átomo de hidrógeno, y **partículas idénticas: distinguibles, bosones, fermiones** — con la **Assignment 6 (5.27, 5.29, 5.30)** entregada al final del examen. Este capítulo ya está completo: la cadena de la pregunta 3 está en los seis primeros temas de esta sección; las herramientas de las tres tareas también.',
        },
      ],
    },
    keyResults: [
      { label: 'Las tres distribuciones', latex: 'n(\\varepsilon)=e^{-\\frac{\\varepsilon-\\mu}{k_BT}}\\ (\\text{MB}),\\quad \\frac{1}{e^{\\frac{\\varepsilon-\\mu}{k_BT}}+1}\\ (\\text{FD}),\\quad \\frac{1}{e^{\\frac{\\varepsilon-\\mu}{k_BT}}-1}\\ (\\text{BE})', note: 'Distinguibles · fermiones · bosones. El +1 excluye; el −1 apiña.' },
      { label: 'Fermi–Dirac a T = 0', latex: 'n(\\varepsilon)\\to\\text{escalón},\\qquad \\mu(0)=E_F' },
      { label: 'Los cuatro hechos del fotón', latex: 'E=\\hbar\\omega,\\quad k=\\frac{\\omega}{c},\\quad s=1\\ (m=\\pm1),\\quad N_\\gamma\\ \\text{no se conserva}\\ \\Rightarrow\\ \\mu=0' },
      { label: 'Densidad de estados', latex: 'd_k=\\frac{V}{\\pi^2}\\,\\frac{\\omega^2}{c^3}\\,d\\omega', note: 'Octante de la esfera de k, celda π³/V, factor 2 de espín.' },
      { label: 'Espectro de Planck', latex: '\\rho(\\omega)=\\frac{\\hbar\\omega^3}{\\pi^2c^3}\\,\\frac{1}{e^{\\hbar\\omega/k_BT}-1}', note: 'Ec. 5.112 del libro — construido completo en clase.' },
      { label: 'Regímenes', latex: '\\rho\\approx\\frac{\\omega^2k_BT}{\\pi^2c^3}\\ (\\text{Rayleigh-Jeans}),\\qquad \\rho\\approx\\frac{\\hbar\\omega^3}{\\pi^2c^3}e^{-\\frac{\\hbar\\omega}{k_BT}}\\ (\\text{Wien})' },
      { label: 'Ley de Wien (tarea 5.27)', latex: '\\lambda_\\text{máx}\\,T=2.90\\times10^{-3}\\ \\text{m·K}', note: 'Con la trascendente (5 − x) = 5e^{−x}.' },
    ],
    hints: [
      {
        id: 'h57-1',
        kind: 'reconocimiento',
        title: '¿Qué distribución va con cada partícula?',
        text: 'La pregunta más rápida del oral: «¿Maxwell–Boltzmann, Fermi–Dirac o Bose–Einstein para…?» **Distinguibles** → MB. **Fermiones** (electrones, protones, neutrones: espín semientero) → FD. **Bosones** (fotones, piones: espín entero) → BE. Y el caso noble: los fotones además con $\\mu=0$.',
        application: {
          steps: [
            { title: 'Mira el espín', text: 'La clasificación del tema «operador de intercambio» es la llave: semientero ⇒ fermión ⇒ Fermi–Dirac; entero ⇒ bosón ⇒ Bose–Einstein; «clásicas» o distinguibles ⇒ Maxwell–Boltzmann.' },
            { title: 'Detecta la restricción de número', text: '¿El número de partículas está fijado? Entonces hay $\\mu$ que ajustarlo (electrones de un metal). ¿Libre? (fotones) ⇒ $\\mu=0$. Ese detalle separa la BE general del Planck pelado.' },
            { title: 'Revisa el signo del denominador', text: '+1 ⇒ exclusión (nunca más de 1); −1 ⇒ apiñamiento (diverge en $\\varepsilon=\\mu$). Si te confundes el signo, la física entera se invierte.' },
          ],
        },
      },
      {
        id: 'h57-2',
        kind: 'planteamiento',
        title: 'El cálculo del cuerpo negro en cuatro movimientos',
        text: 'El programa del pizarrón de la clase (pág. 6): **(1)** ocupación de Bose con $\\mu=0$; **(2)** densidad de estados $d_k$ (octante + dos espines + $k=\\omega/c$); **(3)** multiplicar por la energía $\\hbar\\omega$ de cada fotón y dividir por $V$; **(4)** recoger: Planck. Cada movimiento es una línea.',
        application: {
          intro: 'Los cuatro movimientos, en orden:',
          steps: [
            { title: '1 · Ocupación', text: 'Los fotones son bosones sin número fijo: $n(\\omega)=\\frac{1}{e^{\\hbar\\omega/k_BT}-1}$ — el «−1» con $\\mu=0$ pelado.' },
            { title: '2 · Estados', text: '$d_k=\\frac18(4\\pi k^2dk)\\frac{V}{\\pi^3}\\times2=\\frac{V}{\\pi^2}k^2dk\\xrightarrow{k=\\omega/c}\\frac{V}{\\pi^2}\\frac{\\omega^2}{c^3}d\\omega$ — geometría de modos + espín.' },
            { title: '3 · Energía', text: '$\\rho(\\omega)d\\omega=\\frac{N_\\omega\\hbar\\omega}{V}$: población × energía por fotón ÷ volumen. El $\\hbar\\omega$ convierte número en energía.' },
            { title: '4 · Recolección', text: 'Junta 2 y 3: $\\rho(\\omega)=\\frac{\\hbar\\omega^3}{\\pi^2c^3}\\frac{1}{e^{\\hbar\\omega/k_BT}-1}$ — el recuadro amarillo. Verifica: $\\omega^2$ de modos × $\\omega$ de energía × Bose.' },
          ],
        },
      },
      {
        id: 'h57-3',
        kind: 'planteamiento',
        title: 'Por qué µ = 0 precisamente para los fotones',
        text: 'La pregunta fina que distingue al que entendió: el $\\mu$ existe para satisfacer la restricción «$N$ total fijo» al maximizar probabilidades. El fotón no cumple esa restricción (al calentar la cavidad, el número de fotones crece — el hecho 4): sin restricción, $\\mu=0$. Por eso Planck no lleva $\\mu$ y solo el $e^{\\hbar\\omega/k_BT}-1$.',
        application: {
          steps: [
            { title: 'Recuerda de dónde sale μ', text: 'Es el multiplicador de Lagrange de la restricción de número total — la misma estructura que dio $\\beta$ con la restricción de energía ($\\beta\\leftrightarrow\\frac{1}{k_BT}$).' },
            { title: 'Aplica el hecho 4', text: 'Fotones: $N$ libre ⇒ no hay multiplicador ⇒ $\\mu=0$ ⇒ el denominador BE queda $e^{\\hbar\\omega/k_BT}-1$. Dos líneas de argumento, y el espectro queda fijado.' },
            { title: 'Contrasta con los electrones', text: 'Los electrones de un metal SÍ tienen número fijo ⇒ $\\mu(T)$ se ajusta, y a $T\\to0$ converge a $E_F$. Fotones y electrones: los dos extremos de la estadística.' },
          ],
        },
      },
      {
        id: 'h57-4',
        kind: 'tecnica',
        title: 'La densidad de estados: el octante, la celda y el 2 de espín',
        text: 'La cuenta-estrella: casquete $4\\pi k^2dk$ → **octante** $\\frac18$ (condiciones de pared: $k_i>0$) → dividir por la celda $\\frac{\\pi^3}{V}$ → **multiplicar por 2** (los DOS estados de espín del fotón, $m=\\pm1$ — no 3 y no 1). Resultado: $\\frac{V}{\\pi^2}k^2dk$.',
        application: {
          steps: [
            { title: 'Haz la cuenta con los tres factores visibles', text: '$\\frac18\\cdot4\\pi k^2dk\\cdot\\frac{V}{\\pi^3}\\cdot2=\\frac{V}{\\pi^2}k^2dk$: el 4 del casquete se simplifica con el 8 y el $\\pi^3$ deja $\\pi^2$ abajo.' },
            { title: 'Cuida el 2 del espín', text: 'El fotón tiene $s=1$ pero solo DOS estados ($m=\\pm1$; el $m=0$ no existe para el fotón). Es exactamente el «dos flechas» que también apareció con $\\varepsilon_F$ en la figura XPS de la clase del helio.' },
            { title: 'Cambia a ω', text: 'Con $k=\\frac{\\omega}{c}$ (y $dk=\\frac{d\\omega}{c}$): $d_k=\\frac{V}{\\pi^2}\\frac{\\omega^2}{c^3}d\\omega$ — el $c^3$ viene del cubo del cambio de variable. Aquí se pierde más gente que en ningún otro paso: si te sale $c^2$, revisa el $dk$.' },
          ],
        },
      },
      {
        id: 'h57-5',
        kind: 'tecnica',
        title: 'De N_ω a ρ(ω): el paso que cierra Planck',
        text: 'La ocupación cuenta FOTONES; el espectro pide ENERGÍA por volumen y frecuencia: multiplica por $\\hbar\\omega$ (la energía de cada uno) y divide por $V$. El $\\omega^3$ final = $\\omega^2$ (modos) × $\\omega$ (energía): los dos orígenes juntos explican la forma de la curva.',
        application: {
          steps: [
            { title: 'Junta las piezas', text: '$N_\\omega=\\frac{V}{\\pi^2}\\frac{\\omega^2}{c^3}d\\omega\\cdot\\frac{1}{e^{\\hbar\\omega/k_BT}-1}$; entonces $\\rho(\\omega)d\\omega=\\frac{N_\\omega\\hbar\\omega}{V}=\\frac{\\hbar\\omega^3}{\\pi^2c^3}\\frac{d\\omega}{e^{\\hbar\\omega/k_BT}-1}$.' },
            { title: 'Cuenta las potencias', text: 'Físicamente: $\\omega^2$ de modos disponibles, un $\\omega$ de energía, y el factor de Bose de población. Tres contribuciones — saber decir de dónde viene cada una impresiona más que la fórmula.' },
            { title: 'Chequea dimensiones', text: '$\\frac{\\hbar\\omega^3}{c^3}$ tiene unidades de $\\frac{\\text{J}}{\\text{m}^3}$ (densidad de energía); el $d\\omega$ y el denominador adimensionan la frecuencia. $\\rho$ queda en J·s/m³... es decir energía por volumen por unidad de $\\omega$ ✓.' },
          ],
        },
      },
      {
        id: 'h57-6',
        kind: 'tecnica',
        title: 'La 5.27: de ρ(ω) a ρ(λ) y el máximo de Wien',
        text: 'La tarea del examen en tres pasos: **(1)** el cambio de variable $\\rho(\\lambda)d\\lambda=\\rho(\\omega)d\\omega$ con $\\omega=\\frac{2\\pi c}{\\lambda}$ (¡con el signo!: $d\\omega=-\\frac{2\\pi c}{\\lambda^2}d\\lambda$ — el menos se come con el orden de los límites); **(2)** escribir $\\rho(\\lambda)$; **(3)** maximizar $\\frac{d\\rho}{d\\lambda}=0$.',
        application: {
          steps: [
            { title: 'Haz el cambio con el signo a la vista', text: '$|\\rho(\\lambda)d\\lambda|=|\\rho(\\omega)d\\omega|$ con $\\frac{d\\omega}{d\\lambda}=-\\frac{2\\pi c}{\\lambda^2}$: $\\rho(\\lambda)=\\rho(\\omega)\\frac{2\\pi c}{\\lambda^2}$ — con $\\omega=\\frac{2\\pi c}{\\lambda}$ sustituido dentro. Salen los $\\lambda^{-5}$ del enunciado.' },
            { title: 'Maximiza con la variable adimensional', text: 'Con $y=\\frac{hc}{\\lambda k_BT}$: la condición de máximo se reduce a la trascendente $(5-y)=5e^{-y}$ — sin solución cerrada: iterar en calculadora (3 cifras).' },
            { title: 'Recolecta Wien', text: 'Con la raíz $y\\approx4.965$: $\\lambda_\\text{máx}T=\\frac{hc}{y\\,k_B}=2.90\\times10^{-3}\\ \\text{m·K}$ — la ley de desplazamiento. Doble uso en el examen: citarla de memoria o derivarla completa.' },
          ],
        },
      },
      {
        id: 'h57-7',
        kind: 'interpretacion',
        title: 'Los regímenes: de Rayleigh–Jeans a la cola de Wien',
        text: 'La campana de Planck empalma dos mundos: bajas frecuencias ($\\hbar\\omega\\ll k_BT$) → el clásico Rayleigh–Jeans $\\rho\\propto\\omega^2T$ (¡sin $\\hbar$! — y la catástrofe ultravioleta es exactamente su crecimiento sin corte); altas ($\\hbar\\omega\\gg k_BT$) → la cola de Wien $\\propto\\omega^3e^{-\\hbar\\omega/k_BT}$, que el clásico no sabía cortar. El «corte» cuántico es el $\\hbar\\omega$ del numerador.',
        application: {
          steps: [
            { title: 'Expande el denominador', text: 'Con $x=\\frac{\\hbar\\omega}{k_BT}\\ll1$: $\\frac{1}{e^x-1}\\approx\\frac1x$: $\\rho\\approx\\frac{\\omega^2k_BT}{\\pi^2c^3}$ — el límite clásico, recuperado DESDE la fórmula cuántica. Verificar este límite en el oral demuestra que la fórmula es sana.' },
            { title: 'Mira la cola', text: 'Con $x\\gg1$: $\\frac{1}{e^x-1}\\approx e^{-x}$: $\\rho\\approx\\frac{\\hbar\\omega^3}{\\pi^2c^3}e^{-\\hbar\\omega/k_BT}$ — la cola de Wien. La caída exponencial es la firma de $\\hbar\\omega\\gg k_BT$.' },
            { title: 'Conecta con la historia', text: '«La catástrofa ultravioleta» era el clásico estallando a $\\omega\\to\\infty$; Planck la cortó con el $\\hbar\\omega^3$ del numerador y el Boltzmann del denominador. Aquí la misma fórmula nace del fotón-bosón del capítulo 5 — la vieja victoria re-derivada con la maquinaria nueva.' },
          ],
        },
      },
      {
        id: 'h57-8',
        kind: 'interpretacion',
        title: 'Fotones vs electrones: el contraste que cierra el capítulo',
        text: 'Los dos gases del capítulo, frente a frente: **electrones** (fermiones, $N$ fijo): llenado 2 por estado, mar de Fermi hasta $E_F$, presión de degeneración, Fermi–Dirac con escalón a $T\\to0$. **Fotones** (bosones, $N$ libre): apiñamiento sin límite, $\\mu=0$, Bose–Einstein con divergencia en $\\varepsilon\\to\\mu$ — de ahí la campana de Planck. Misma maquinaria de conteo de estados, dos físicas opuestas.',
        application: {
          steps: [
            { title: 'Compara las densidades de estados', text: 'La $d_k$ con octante y factor 2 de espín es la MISMA cuenta en ambos; lo que cambia es la población: FD con «+1» (techo de 1) contra BE con «−1» (apiñamiento).' },
            { title: 'Compara las consecuencias', text: 'Electrones: presión que sostiene sólidos y estrellas. Fotones: espectro universal del cuerpo negro. Dos salidas radicalmente distintas de la misma contabilidad de estados — la estadística ES la física.' },
            { title: 'Cierra la cadena del examen', text: '«Distinguibles → producto · bosones → $\\Psi_+$ y BE · fermiones → $\\Psi_-$, Pauli y FD»: esa triada es literalmente la pregunta 3, y este tema es su codificación estadística. Repásala junto con el pozo a dos partículas y el helio, y la pregunta está completa.' },
          ],
        },
      },
      {
        id: 'h57-9',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar: el signo del denominador — $+1$ FD, $−1$ BE, nada MB ✓; a $T\\to0$ FD es escalón con $\\mu(0)=E_F$ ✓; para fotones $\\mu=0$ y solo dos estados de espín ✓; $\\rho(\\omega)$ tiene $\\omega^3$ arriba y $c^3$ abajo ✓; en el límite clásico $\\hbar$ desaparece (Rayleigh–Jeans) ✓; y Wien $\\lambda_\\text{máx}T=2.9\\times10^{-3}$ m·K ✓.',
        application: {
          steps: [
            { title: 'Test del límite clásico', text: 'Con $\\hbar\\omega\\ll k_BT$ tu $\\rho$ debe perder TODO rastro de $\\hbar$ y dar Rayleigh–Jeans. Si sobrevive un $\\hbar$, el límite está mal hecho (o la fórmula).' },
            { title: 'Test del número de espines', text: 'El fotón aporta factor 2 (no 3, no 1). Si tu Planck salió con $\\frac{1}{2\\pi^2}$ o $\\frac{3}{\\pi^2}$ por el espín, revisa el hecho (3): $s=1$, $m=\\pm1$ solamente.' },
            { title: 'Test del máximo', text: 'El máximo de $\\rho(\\omega)$ en $\\omega$ NO coincide con el de $\\rho(\\lambda)$ en $\\lambda$ (no son la misma variable: el cambio no es lineal). ¡La tarea 5.27 castiga exactamente ese descuido — incluye el cambio de variable antes de maximizar!' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e57-1', q: 'Escriba las tres distribuciones estadísticas y diga a qué tipo de partículas corresponde cada una (distinguibles, fermiones, bosones).', hintIndex: 0 },
      { id: 'e57-2', q: 'Describa el comportamiento de la distribución de Fermi–Dirac cuando $T\\to0$ y relacione $\\mu(0)$ con la energía de Fermi.', hintIndex: 0 },
      { id: 'e57-3', q: 'Enuncie los cuatro hechos del fotón y explique por qué su potencial químico es cero.', hintIndex: 2 },
      { id: 'e57-4', q: 'Derive el espectro de cuerpo negro de Planck: densidad de estados de los fotones, ocupación de Bose y energía por unidad de volumen.', hintIndex: 3 },
      { id: 'e57-5', q: 'Discuta los regímenes de bajas y altas frecuencias del espectro de Planck (Rayleigh–Jeans y cola de Wien) y el significado de la catástrofe ultravioleta.', hintIndex: 6 },
      { id: 'e57-6', q: 'Enuncie la ley de desplazamiento de Wien y esboce cómo se obtiene del espectro de Planck (la tarea 5.27 del examen).', hintIndex: 5 },
    ],
    commonMistakes: [
      'Asignar mal los denominadores: el «+1» es de FERMI–DIRAC (exclusión) y el «−1» de BOSE–EINSTEIN (apiñamiento). Maxwell–Boltzmann no lleva denominador.',
      'Ponerle potencial químico a los fotones: su número no se conserva ⇒ $\\mu=0$ — el denominador de Planck queda $e^{\\hbar\\omega/k_BT}-1$, pelado.',
      'Darle al fotón tres estados de espín ($2s+1=3$): el fotón tiene $s=1$ pero solo DOS estados, $m=\\pm1$ — el factor de la densidad de estados es 2.',
      'Perder un factor $c$ al cambiar de variable: $k=\\frac{\\omega}{c}$ lleva también $dk=\\frac{d\\omega}{c}$ — la densidad de estados queda con $\\omega^2/c^3$ (cubo), y de ahí el $c^3$ de Planck.',
      'Confundir el máximo en $\\omega$ con el máximo en $\\lambda$: como el cambio $\\omega\\leftrightarrow\\lambda$ no es lineal, no coinciden — la tarea 5.27 exige maximizar $\\rho(\\lambda)$, no $\\rho(\\omega)$.',
      'Olvidar el signo del Jacobiano al pasar a longitud de onda: $\\frac{d\\omega}{d\\lambda}<0$; se resuelve con $|\\rho(\\lambda)d\\lambda|=|\\rho(\\omega)d\\omega|$ — el descuido invierte el espectro.',
    ],
    prerequisites: ['ch5-52', 'ch5-55'],
    ch2Connections: [],
  },
]
