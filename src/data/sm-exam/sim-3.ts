// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO 3 — «Aplicaciones cuánticas: cristales, fotones y el mar de Fermi»
// ════════════════════════════════════════════════════════════════════════════
// Alcance: Notas 20–27 (cristal de Einstein, estadística cuántica, cuerpo
// negro, Ξ gran canónica, Debye, ⟨n_k⟩+DOS, gas de Fermi, metales C_V=γT+αT³).
// Formato del profesor: 4 problemas × 5 puntos, 90 minutos, «demuestre que»
// con el resultado dado — lo evaluado es la ruta (EVAL_STYLE §2).
// Preguntas nuevas, inspiradas en los patrones del profesor (midterm sem2-2025,
// HW4, HW5, notas 20–27): nunca copiadas. La componente numérica usa los
// anclajes reales del curso (diamante ν=2.75e13 Hz, Cu con n≈8.5e28 m⁻³,
// metal con n=8e28 m⁻³) y está verificada contra valores experimentales.
// ════════════════════════════════════════════════════════════════════════════

import type { SmExamProblem, SmMockExam } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 1 · Cristal de Einstein (Notas 19–20, con la lectura BE de la 23)
// ─────────────────────────────────────────────────────────────────────────────

const P1: SmExamProblem = {
  id: 'p1',
  number: 1 as const,
  points: 5,
  themeLabel: 'Sólidos · Modelo de Einstein',
  title: 'El cristal de Einstein: función de partición y capacidad calorífica',
  statement:
    'Un cristal atómico monoatómico contiene $N$ átomos idénticos vibrando alrededor de sitios fijos de la red. En el modelo de Einstein cada átomo es un oscilador armónico isotrópico de frecuencia angular $\\omega$, con espectro unidimensional $\\varepsilon_n=\\left(n+\\tfrac12\\right)\\hbar\\omega$ en cada una de las tres direcciones. El cristal está en contacto con un reservorio a temperatura $T$.',
  minutes: 20,
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba la función de partición $q(T)$ de un solo oscilador unidimensional sumando la serie geométrica y demuestre que\n$$q(T)=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}.$$\nConstruya luego la función de partición $Q(T)$ del cristal completo y explique cuidadosamente por qué en este caso no se divide entre $N!$.',
      expected:
        '$Q(T)=\\left[\\dfrac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}\\right]^{3N}$, sin $N!$: los sitios de la red son distinguibles',
      criteria: [
        'Partió del espectro $\\varepsilon_n=(n+\\tfrac12)\\hbar\\omega$ y factorizó $e^{-\\beta\\hbar\\omega/2}$ antes de sumar',
        'Reconoció la serie geométrica con $x=e^{-\\beta\\hbar\\omega}$ y exigió $x<1$ para su convergencia',
        'Elevó a la $3N$: $Q=[q]^{3N}$ (tres direcciones por $N$ átomos)',
        'Justificó la ausencia de $N!$ con la localización de los átomos en sitios distinguibles',
        'No arrastró el $N!$ «por inercia» del gas ideal: contrastó explícitamente ambos casos',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Producir dos objetos: la función de partición $q(T)$ de UN oscilador unidimensional, obtenida como suma de la serie geométrica del espectro cuantizado, y la función de partición $Q(T)$ del cristal completo; y defender por qué este $Q$ no lleva el factor $1/N!$ que sí llevaba el gas ideal.',
        },
        {
          kind: 'knowledge',
          text: 'El espectro del oscilador armónico cuántico $\\varepsilon_n=(n+\\tfrac12)\\hbar\\omega$; la serie geométrica $\\sum_{n=0}^{\\infty}x^n=1/(1-x)$, válida para $|x|<1$ (la misma herramienta de las $\\Xi^{BE}$ de las Notas 18 y 23); la receta canónica $Q=q^N$ para unidades distinguibles e independientes; y el contraste estructural gas/sólido: partículas indistinguibles intercambiables contra átomos localizados en sitios de red.',
        },
        {
          kind: 'approach',
          text: 'Primero la $q$ de un solo grado de libertad: factorizar el punto cero y sumar la geométrica. Después elevar al cubo por las tres direcciones cartesianas del oscilador isotrópico, y luego a la $N$ por los átomos. Cerrar con el argumento de distinguibilidad de los sitios, comparando con el gas ideal.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la función de partición de un grado de libertad.** Con $\\beta=1/k_BT$ y el espectro dado:\n$$q(T)=\\sum_{n=0}^{\\infty}e^{-\\beta(n+\\frac12)\\hbar\\omega}=e^{-\\beta\\hbar\\omega/2}\\sum_{n=0}^{\\infty}\\left(e^{-\\beta\\hbar\\omega}\\right)^{n}.$$\nDefiniendo $x=e^{-\\beta\\hbar\\omega}$, el exponente de cada término es $x^{n}$: la suma es la serie geométrica $\\sum_{n\\ge0}x^{n}=1+x+x^{2}+\\cdots=1/(1-x)$. Como $\\beta>0$ y $\\omega>0$, se cumple $0<x<1$ y la serie converge. Por tanto\n$$q(T)=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}.$$\n**Paso 2 — las tres direcciones.** El número cuántico es una terna $(n_x,n_y,n_z)$ y el espectro es separable: $\\varepsilon=\\hbar\\omega(n_x+n_y+n_z+\\tfrac32)$. El exponencial de una suma es el producto de exponenciales, así que la función de partición de un átomo 3D es el producto de tres funciones 1D: $q^{3D}=[q(T)]^{3}$.\n**Paso 3 — los $N$ átomos.** Los átomos no interactúan entre sí, de modo que la energía total es aditiva y la función de partición del cristal es el producto de las $N$ funciones atómicas:\n$$Q(T)=\\left[\\left(q(T)\\right)^{3}\\right]^{N}=\\left[\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}\\right]^{3N}.$$\n**Paso 4 — ¿por qué no $N!$?** El factor $1/N!$ corrige la sobreconteo de microestados cuando las $N$ partículas son indistinguibles y pueden intercambiarse: en el gas, «átomo 1 en $\\varepsilon_a$ y átomo 2 en $\\varepsilon_b$» es el mismo estado que el intercambiado. En el cristal cada átomo está anclado a un sitio de la red: el sitio $i$ se distingue del sitio $j$ por su posición en el espacio. Dos distribuciones de energías que difieran en qué sitio vibra con qué energía son microestados físicamente distintos, así que cada término contado es ya un estado diferente y no hay nada que corregir. La frase del curso: como las posiciones de los sitios son distinguibles, no hay necesidad de dividir $Q$ entre $N!$.',
        },
        {
          kind: 'justification',
          text: 'La factorización del Paso 1 es legítima porque el espectro separa el punto cero ($n+\\tfrac12$): $e^{-\\beta(n+1/2)\\hbar\\omega}=e^{-\\beta\\hbar\\omega/2}\\,e^{-\\beta n\\hbar\\omega}$, y el primer factor no depende de $n$, sale de la suma. La serie geométrica exige y cumple $e^{-\\beta\\hbar\\omega}<1$. El Paso 2 usa que el oscilador es isotrópico: la MISMA $\\omega$ en las tres direcciones, hipótesis central del modelo de Einstein. El Paso 3 usa la no interacción (modelo ideal). El Paso 4 es la decisión estructural del modelo: átomos localizados $\\Rightarrow$ distinguibles $\\Rightarrow$ sin $N!$, exactamente el inverso del gas ideal de partículas libres.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,q(T)=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}\\,}\\qquad\\qquad\\boxed{\\,Q(T)=\\left[\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}\\right]^{3N}\\,}$$\nSin factor $1/N!$: los $3N$ osciladores están localizados en sitios distinguibles de la red.',
        },
        {
          kind: 'interpretation',
          text: 'La estructura $[q]^{3N}$ sin factoriales es la firma del sólido de Einstein frente al gas ideal: la estadística no actúa porque no hay intercambio posible. El prefactor global $e^{-3N\\beta\\hbar\\omega/2}$ preanuncia la energía de punto cero $\\tfrac32N\\hbar\\omega$ que aparecerá en $U$, y el denominador $(1-e^{-\\beta\\hbar\\omega})$ es la misma serie geométrica de los fotones: en el lenguaje de la Nota 23, este $q$ es una función de partición de Bose-Einstein para el oscilador, que trata las vibraciones como fonones de Einstein.',
        },
      ],
      links: [
        { label: 'Nota 20 · El modelo de Einstein', lessonId: 'sm-20' },
        { label: 'Nota 23 · Las Ξ de Bose y Fermi (el oscilador como Bose)', lessonId: 'sm-23' },
      ],
    },
    {
      id: 'b',
      prompt:
        'A partir de la $Q(T)$ del literal (a), demuestre que la energía interna del cristal es\n$$U=\\frac{3}{2}N\\hbar\\omega+\\frac{3N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$$\ny explique por qué el primer término no contribuye a la capacidad calorífica $C_V$.',
      usesFrom: 'la $Q(T)$ del literal (a)',
      expected:
        '$U=\\frac{3}{2}N\\hbar\\omega+3N\\hbar\\omega\\,\\bar n_B$ con $\\bar n_B=1/(e^{\\beta\\hbar\\omega}-1)$; el punto cero es constante en $T$ y no aporta a $C_V$',
      criteria: [
        'Calculó $\\ln Q=3N\\left[-\\frac{\\beta\\hbar\\omega}{2}-\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)\\right]$',
        'Derivó $U=-\\left(\\partial\\ln Q/\\partial\\beta\\right)_{N,V}$ con la regla de la cadena en el logaritmo (signos correctos)',
        'Reescribió $e^{-\\beta\\hbar\\omega}/\\left(1-e^{-\\beta\\hbar\\omega}\\right)=1/\\left(e^{\\beta\\hbar\\omega}-1\\right)$',
        'Identificó la segunda pieza como $3N$ veces la ocupación de Bose $\\bar n_B$ del modo $\\omega$',
        'Argumentó la anulación térmica del punto cero con $\\partial T/\\partial\\beta$ o equivalente',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar $U(T)$ del cristal desde la función de partición del literal (a) mediante la receta canónica $U=-\\partial\\ln Q/\\partial\\beta$, identificar las dos piezas (punto cero y térmica) y explicar por qué solo la térmica responde a la temperatura.',
        },
        {
          kind: 'knowledge',
          text: 'La receta canónica $U=-\\left(\\partial\\ln Q/\\partial\\beta\\right)_{N,V}$ de las Notas 16 y 20; la derivada de $\\ln(1-e^{-\\beta\\hbar\\omega})$ respecto a $\\beta$ (regla de la cadena); y el reconocimiento de la ocupación de Bose-Einstein $\\bar n_B=1/(e^{\\beta\\hbar\\omega}-1)$ del modo de frecuencia $\\omega$.',
        },
        {
          kind: 'approach',
          text: 'Tomar logaritmos (el producto se vuelve suma), derivar término a término respecto a $\\beta$ con cuidado del signo, y reorganizar el resultado para que aparezca el factor $1/(e^{\\beta\\hbar\\omega}-1)$. Cerrar discutiendo qué pieza depende de $T$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el logaritmo.** Del literal (a):\n$$\\ln Q=3N\\left[-\\frac{\\beta\\hbar\\omega}{2}-\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)\\right].$$\n**Paso 2 — la derivada del primer término** es inmediata: $\\partial(-\\beta\\hbar\\omega/2)/\\partial\\beta=-\\hbar\\omega/2$.\n**Paso 3 — la derivada del logaritmo.** Sea $u(\\beta)=1-e^{-\\beta\\hbar\\omega}$; entonces $du/d\\beta=\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}$ y, por la regla de la cadena,\n$$\\frac{\\partial}{\\partial\\beta}\\left[-\\ln u\\right]=-\\frac{1}{u}\\frac{du}{d\\beta}=-\\frac{\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}.$$\n**Paso 4 — ensamblar $U$.** Con $U=-\\partial\\ln Q/\\partial\\beta$ y el signo global menos:\n$$U=-3N\\left[-\\frac{\\hbar\\omega}{2}-\\frac{\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}\\right]=\\frac{3}{2}N\\hbar\\omega+3N\\hbar\\omega\\,\\frac{e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}.$$\nDividiendo numerador y denominador entre $e^{-\\beta\\hbar\\omega}$:\n$$\\frac{e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}=\\frac{1}{e^{\\beta\\hbar\\omega}-1},$$\nde modo que\n$$U=\\frac{3}{2}N\\hbar\\omega+\\frac{3N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}.$$\n**Paso 5 — el punto cero y $C_V$.** La primera pieza $\\tfrac32N\\hbar\\omega$ es independiente de $T$ (y de $V$): es la energía remanente del principio de incertidumbre a temperatura nula. Como $C_V=\\left(\\partial U/\\partial T\\right)_{N,V}$ y $\\partial(\\text{constante})/\\partial T=0$, el punto cero NO contribuye a $C_V$: solo lo hace la pieza térmica, que crece con $T$ desde cero.',
        },
        {
          kind: 'justification',
          text: 'La receta $U=-\\partial\\ln Q/\\partial\\beta$ es el puente canónico estándar (Nota 16). El Paso 3 es el delicado: el signo menos de la derivada del logaritmo compensa el signo de $du/d\\beta$; escribirlo con calma evita perder el $\\hbar\\omega$ o invertir el signo. La reescritura final muestra que $U$ térmica $=3N\\hbar\\omega\\,\\bar n_B(\\omega)$ con $\\bar n_B$ la ocupación media de Bose de un modo: el cristal de Einstein es un gas de $3N$ fonones de una sola frecuencia, cada modo con su serie geométrica. La anulación del punto cero en $C_V$ es exacta, no aproximada.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,U=\\frac{3}{2}N\\hbar\\omega+\\frac{3N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}\\,}$$\nLa pieza $\\tfrac32N\\hbar\\omega$ (punto cero) no depende de $T$ y no entra en $C_V$.',
        },
        {
          kind: 'interpretation',
          text: 'El resultado tiene la forma «energía de vacío más $3N$ osciladores térmicos de Bose»: a alta temperatura $\\bar n_B\\approx k_BT/\\hbar\\omega$ y $U\\to\\tfrac32N\\hbar\\omega+3Nk_BT$, la equipartición clásica (energía cinética más potencial, $k_BT$ por dirección). A $T\\to0$, $\\bar n_B\\to0$ y queda solo el punto cero: el cristal se «congela» con $C_V\\to0$, en acuerdo con la tercera ley y en desacuerdo con la física clásica, que predeciría $3Nk_BT$ hasta $T=0$.',
        },
      ],
      links: [
        { label: 'Nota 20 · Energía interna del cristal', lessonId: 'sm-20' },
        { label: 'Nota 23 · El oscilador como Bose (retro-referencia)', lessonId: 'sm-23' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Derive la fórmula de Einstein para la capacidad calorífica a volumen constante,\n$$C_V=3Nk_B\\left(\\frac{\\theta_E}{T}\\right)^2\\frac{e^{\\theta_E/T}}{\\left(e^{\\theta_E/T}-1\\right)^2},\\qquad\\theta_E\\equiv\\frac{\\hbar\\omega}{k_B},$$\ny demuestre que $C_V\\to3R$ cuando $T\\gg\\theta_E$ (regla de Dulong y Petit, con $N=N_A$) y que $C_V\\to0$ cuando $T\\to0$.',
      usesFrom: 'la $U(T)$ del literal (b)',
      expected:
        '$C_V=3R\\,x^2e^{x}/(e^{x}-1)^2$ con $x=\\theta_E/T$; $C_V\\to3R$ si $x\\to0$ y $C_V\\approx3R\\,x^2e^{-x}\\to0$ si $x\\to\\infty$',
      criteria: [
        'Introdujo $x=\\theta_E/T=\\beta\\hbar\\omega$ y usó $dx/dT=-x/T$',
        'Derivó $1/(e^x-1)$ respecto a $T$ por regla de la cadena con ambos factores',
        'Reagrupó hasta la forma $3Nk_B\\,x^2e^x/(e^x-1)^2$ idéntica a la pedida',
        'Expandió $e^x\\approx1+x$ para $x\\to0$ y mostró que el cociente tiende a 1',
        'En el límite $x\\to\\infty$ retuvo solo el exponente dominante: $x^2e^{-x}$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar $C_V=\\partial U/\\partial T$ a partir de la $U(T)$ del literal (b), escribirla en términos de la temperatura de Einstein $\\theta_E=\\hbar\\omega/k_B$ y verificar los DOS límites: Dulong y Petit a alta temperatura y el congelamiento a temperatura nula.',
        },
        {
          kind: 'knowledge',
          text: 'La definición $C_V=(\\partial U/\\partial T)_{N,V}$ con $\\beta=1/k_BT$ (así $\\partial x/\\partial T=-x/T$ para $x\\propto1/T$); la expansión de Taylor de $e^x$ en $x\\to0$ y su comportamiento exponencial en $x\\to\\infty$; el contenido físico de la regla de Dulong y Petit como límite clásico de equipartición.',
        },
        {
          kind: 'approach',
          text: 'Solo la pieza térmica de $U$ sobrevive al derivar. Cambiar a la variable adimensional $x=\\theta_E/T$ concentra toda la dependencia térmica en un solo factor; derivar ese factor con la regla de la cadena y simplificar. Los dos límites se leen entonces del comportamiento del cociente $x^2e^x/(e^x-1)^2$ en $x\\to0$ y $x\\to\\infty$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la variable adimensional.** Defino $x\\equiv\\beta\\hbar\\omega=\\theta_E/T$, con lo cual la pieza térmica de la $U$ del literal (b) es $U_{\\text{term}}=3N\\hbar\\omega/(e^{x}-1)$. Como $x=\\theta_E/T$, su derivada respecto a $T$ es\n$$\\frac{dx}{dT}=-\\frac{\\theta_E}{T^2}=-\\frac{x}{T}.$$\n**Paso 2 — derivar.**\n$$C_V=\\frac{\\partial U_{\\text{term}}}{\\partial T}=3N\\hbar\\omega\\cdot\\left(-\\frac{1}{(e^{x}-1)^2}\\right)\\cdot e^{x}\\cdot\\left(-\\frac{x}{T}\\right)=\\frac{3N\\hbar\\omega}{T}\\,\\frac{x\\,e^{x}}{\\left(e^{x}-1\\right)^2}.$$\nComo $\\hbar\\omega/T=k_B\\,x$, el prefactor queda $3Nk_B\\,x^2$:\n$$C_V=3Nk_B\\,x^2\\,\\frac{e^{x}}{\\left(e^{x}-1\\right)^2},\\qquad x=\\frac{\\theta_E}{T}.$$\n**Paso 3 — límite de alta temperatura ($T\\gg\\theta_E$, $x\\to0$).** Con $e^{x}\\approx1+x+\\tfrac{x^2}{2}+\\cdots$ el denominador es $\\left(e^{x}-1\\right)^2\\approx x^2\\left(1+\\tfrac{x}{2}\\right)^2$ y el numerador $x^2e^{x}\\approx x^2(1+x)$. El cociente vale entonces\n$$\\frac{x^2(1+x)}{x^2\\left(1+\\frac{x}{2}\\right)^2}\\approx(1+x)\\left(1-x+\\cdots\\right)\\to1,$$\nde modo que $C_V\\to3Nk_B$ y, con $N=N_A$ y $k_BN_A=R$:\n$$C_V\\to3R\\qquad\\text{(Dulong y Petit).}$$\n**Paso 4 — límite de baja temperatura ($T\\to0$, $x\\to\\infty$).** Ahora $e^{x}$ domina: $\\left(e^{x}-1\\right)^2\\approx e^{2x}\\left(1-2e^{-x}\\right)\\approx e^{2x}$, y\n$$C_V\\approx3Nk_B\\,x^2\\,e^{-x}\\to0\\qquad\\text{(congelamiento einsteiniano).}$$\nEl decrecimiento es más rápido que cualquier potencia: exponencial en $\\theta_E/T$.',
        },
        {
          kind: 'justification',
          text: 'La regla de la cadena del Paso 2 es el único álgebra delicada: los dos signos menos (el de la derivada de $(e^x-1)^{-1}$ y el de $dx/dT$) se cancelan, y $C_V>0$ como corresponde. En el Paso 3 se retuvo el orden más bajo no trivial de la expansión: es suficiente porque lo que se prueba es que el cociente tiende a 1. En el Paso 4 se despreció $1$ frente a $e^{x}$, legítimo cuando $x\\gg1$. El límite clásico $3R$ funciona como verificación interna: la cuantización debe recuperar la equipartición cuando $k_BT\\gg\\hbar\\omega$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,C_V=3R\\left(\\frac{\\theta_E}{T}\\right)^2\\frac{e^{\\theta_E/T}}{\\left(e^{\\theta_E/T}-1\\right)^2}\\,}$$\n$$\\boxed{\\,T\\gg\\theta_E:\\;C_V\\to3R\\;\\text{(Dulong y Petit)}\\qquad\\qquad T\\to0:\\;C_V\\approx3R\\left(\\frac{\\theta_E}{T}\\right)^2e^{-\\theta_E/T}\\to0\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La fórmula de Einstein es la primera del curso donde $\\hbar$ arregla un fallo clásico: la capacidad calorífica deja de ser la constante $3R$ de Dulong y Petit y se apaga al enfriar, como exigen los datos y la tercera ley. La escala que decide es la temperatura de Einstein $\\theta_E$: la temperatura a la que $k_BT$ alcanza al cuanto $\\hbar\\omega$ del material. Materiales rígidos (enlaces fuertes, $\\omega$ grande) tienen $\\theta_E$ alta y «incumplen» Dulong y Petit ya a temperatura ambiente; materiales blandos la cumplen antes.',
        },
      ],
      links: [
        { label: 'Nota 20 · C_V y el límite de Dulong–Petit', lessonId: 'sm-20' },
        { label: 'Nota 24 · Debye, la corrección al modelo', lessonId: 'sm-24' },
      ],
    },
    {
      id: 'd',
      prompt:
        'Componente numérica. Para el diamante se usa en clase la frecuencia de Einstein $\\nu=2.75\\times10^{13}\\ \\mathrm{Hz}$, es decir $\\omega=2\\pi\\nu$. Estime $\\theta_E$ y evalue $C_V$ del diamante a $T=300\\ \\mathrm{K}$, por mol. Compare con el valor experimental $C_V\\approx6.1\\ \\mathrm{J\\,mol^{-1}K^{-1}}$ y con la predicción de Dulong y Petit, y explique físicamente la discrepancia.',
      usesFrom: 'la fórmula de $C_V$ y sus límites del literal (c)',
      expected:
        '$\\theta_E\\approx1.32\\times10^3\\ \\mathrm{K}$; $C_V(300\\ \\mathrm{K})\\approx0.24\\times3R\\approx6\\ \\mathrm{J\\,mol^{-1}K^{-1}}$',
      criteria: [
        'Convirtió correctamente la frecuencia: $\\hbar\\omega=h\\nu$, sin mezclar $h$ con $\\hbar$',
        'Evaluó $\\theta_E=h\\nu/k_B\\approx1.3\\times10^3\\ \\mathrm{K}$ antes de sustituir',
        'Formó el cociente adimensional $x=\\theta_E/T\\approx4.4$ y evaluó $x^2e^x/(e^x-1)^2$ con potencias de diez',
        'Expresó el resultado por mol ($3R=24.9\\ \\mathrm{J\\,mol^{-1}K^{-1}}$) y lo comparó con 6.1 experimental',
        'Explicó la discrepancia con Dulong–Petit en términos de $T/\\theta_E\\approx0.23$: el diamante está «frío» a 300 K',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Una estimación numérica realista: la temperatura de Einstein del diamante a partir de la frecuencia de clase, y la capacidad calorífica molar a 300 K con la fórmula del literal (c), controlando potencias de diez y comparando contra el dato experimental y contra Dulong y Petit.',
        },
        {
          kind: 'knowledge',
          text: 'La relación $\\hbar\\omega=h\\nu$ entre frecuencia angular y frecuencia ordinaria; las constantes $h=6.626\\times10^{-34}\\ \\mathrm{J\\,s}$, $\\hbar=1.055\\times10^{-34}\\ \\mathrm{J\\,s}$, $k_B=1.381\\times10^{-23}\\ \\mathrm{J/K}$, $R=8.314\\ \\mathrm{J\\,mol^{-1}K^{-1}}$; y la lectura física de $\\theta_E$ como la escala que separa el régimen cuántico del clásico.',
        },
        {
          kind: 'approach',
          text: 'Primero el cuanto de energía $\\hbar\\omega=h\\nu$ (un solo producto), después $\\theta_E$ dividiendo entre $k_B$, y solo entonces el cociente adimensional $x=\\theta_E/T$ con la fórmula del literal (c). Se trabaja con dos cifras significativas, como en la hoja de examen.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el cuanto de vibración.** Con $\\nu=2.75\\times10^{13}\\ \\mathrm{Hz}$:\n$$\\hbar\\omega=h\\nu=\\left(6.626\\times10^{-34}\\ \\mathrm{J\\,s}\\right)\\left(2.75\\times10^{13}\\ \\mathrm{s^{-1}}\\right)=1.82\\times10^{-20}\\ \\mathrm{J}.$$\n**Paso 2 — la temperatura de Einstein.**\n$$\\theta_E=\\frac{\\hbar\\omega}{k_B}=\\frac{1.82\\times10^{-20}\\ \\mathrm{J}}{1.381\\times10^{-23}\\ \\mathrm{J/K}}\\approx1.32\\times10^{3}\\ \\mathrm{K}.$$\nEs una temperatura de Einstein alta: el diamante es el material rígido del curso.\n**Paso 3 — el argumento adimensional a 300 K.**\n$$x=\\frac{\\theta_E}{T}=\\frac{1320}{300}\\approx4.4.$$\nEvaluó $e^{4.4}$: $e^{4}=54.6$ y $e^{0.4}\\approx1.49$, así que $e^{4.4}\\approx81.4$. Entonces\n$$\\frac{C_V}{3R}=x^2\\frac{e^{x}}{\\left(e^{x}-1\\right)^2}=\\frac{\\left(4.4\\right)^2\\left(81.4\\right)}{\\left(80.4\\right)^2}=\\frac{19.4\\times81.4}{6464}\\approx\\frac{1580}{6464}\\approx0.24.$$\n**Paso 4 — la capacidad calorífica molar.**\n$$C_V(300\\ \\mathrm{K})\\approx0.24\\times3R=0.24\\times24.9\\ \\mathrm{J\\,mol^{-1}K^{-1}}\\approx6.0\\ \\mathrm{J\\,mol^{-1}K^{-1}}.$$\n**Paso 5 — comparación.** El valor experimental del diamante a temperatura ambiente es $\\approx6.1\\ \\mathrm{J\\,mol^{-1}K^{-1}}$: el modelo de Einstein, con SU frecuencia ajustada, lo reproduce con precisión notable. Contra Dulong y Petit ($24.9$) el diamante mide solo una cuarta parte: a 300 K el diamante está en $T/\\theta_E\\approx0.23$, todavía «frío» respecto de su cuanto vibracional. El dato de la discrepancia era precisamente el problema histórico que Einstein vino a resolver.',
        },
        {
          kind: 'justification',
          text: 'La conversión del Paso 1 usa $\\omega=2\\pi\\nu$, de modo que $\\hbar\\omega=(h/2\\pi)(2\\pi\\nu)=h\\nu$: esta cancelación es la que evita el error clásico de evaluar $\\hbar\\nu$. El Paso 3 trabaja con el cociente adimensional exacto de la fórmula derivada (no con su aproximación exponencial, que a $x=4.4$ daría $0.238$ frente al $0.244$ exacto: aquí ambos redondean a $0.24$). La comparación final es honesta: $\\omega$ es un parámetro semiempírico ajustado al material; lo que el modelo PREDICE es la forma de la curva $C_V(T)$, no el valor de $\\omega$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\theta_E\\approx1.3\\times10^{3}\\ \\mathrm{K}\\,}\\qquad\\qquad\\boxed{\\,C_V(300\\ \\mathrm{K})\\approx0.24\\times3R\\approx6\\ \\mathrm{J\\,mol^{-1}K^{-1}}\\,}$$\nAcuerdo con el experimento ($\\approx6.1$) y discrepancia de un factor $\\sim4$ con Dulong y Petit ($24.9$).',
        },
        {
          kind: 'interpretation',
          text: 'El número cuenta la historia del modelo: con $T/\\theta_E\\approx0.23$, a temperatura ambiente el diamante solo ha excitado una fracción pequeña de sus modos vibracionales, y $C_V$ es una cuarta parte del valor clásico. Los enlaces covalentes cortos y rígidos del diamante empujan $\\nu$ hacia arriba y congelan los modos. Este es el anclaje numérico del curso para el modelo de Einstein: la gráfica de $C_V/R$ contra $T$ que se acerca a 3 solo hacia los $2000\\ \\mathrm{K}$.',
        },
      ],
      links: [
        { label: 'Nota 20 · El diamante del curso', lessonId: 'sm-20' },
        { label: 'Nota 24 · T_D: 100 K (blandos) → 2000 K (diamante)', lessonId: 'sm-24' },
      ],
    },
  ],
  commonMistakes: [
    'Dividir $Q$ entre $N!$ por inercia del gas ideal: el cristal tiene átomos localizados en sitios distinguibles (el contraste estructural de las Notas 19 y 20)',
    'Escribir $Q=[q]^N$ olvidando las tres direcciones (el exponente correcto es $3N$)',
    'Perder un signo al derivar $-\\ln(1-e^{-\\beta\\hbar\\omega})$ y obtener $U$ térmica negativa',
    'Mezclar $h$ y $\\hbar$: con $\\omega$ en rad/s el cuanto es $\\hbar\\omega$; con $\\nu$ en Hz es $h\\nu$. Confundirlas desplaza $\\theta_E$ en un factor $2\\pi$',
  ],
  links: [
    { label: 'Nota 20 · El modelo de Einstein', lessonId: 'sm-20' },
    { label: 'Nota 23 · El oscilador como Bose', lessonId: 'sm-23' },
    { label: 'Nota 27 · Recap de Einstein y síntesis de metales', lessonId: 'sm-27' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 2 · Gas de fotones (Notas 22, 23, 25; conteo de 13p)
// ─────────────────────────────────────────────────────────────────────────────

const P2: SmExamProblem = {
  id: 'p2',
  number: 2 as const,
  points: 5,
  themeLabel: 'Cuerpo negro · Gas de fotones',
  title: 'La cavidad de cuerpo negro: del gran canónico a la presión de radiación',
  statement:
    'Una cavidad de volumen $V$ dentro de un bloque de metal a temperatura $T$ contiene radiación electromagnética en equilibrio térmico con las paredes. La radiación se describe como un gas ideal de fotones: partículas de masa nula y espín 1 con dos polarizaciones transversales, energía $\\varepsilon=\\hbar ck$ y momento $\\hbar k$. Las paredes emiten y absorben fotones continuamente. Puede usar $\\zeta(4)=\\pi^4/90$.',
  minutes: 22,
  literals: [
    {
      id: 'a',
      prompt:
        'Las ondas estacionarias en una cavidad cúbica de lado $L=V^{1/3}$ cuantizan el vector de onda, $\\vec k=(\\pi/L)(n_x,n_y,n_z)$ con $n_x,n_y,n_z=1,2,\\dots$. Contando los modos en el octante positivo del espacio de números cuánticos, demuestre que la densidad de estados de fotones, incluyendo las dos polarizaciones, es\n$$g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\,\\varepsilon^{2}}{\\pi^{2}\\hbar^{3}c^{3}}\\,d\\varepsilon.$$',
      expected:
        '$g(\\varepsilon)d\\varepsilon=\\dfrac{V\\varepsilon^2}{\\pi^2\\hbar^3c^3}d\\varepsilon$ (octante: $\\Phi(k)=Vk^3/6\\pi^2$; luego $\\varepsilon=\\hbar ck$ y factor 2)',
      criteria: [
        'Escribió la esfera de radio $R=kL/\\pi$ en el espacio $(n_x,n_y,n_z)$ y tomó un octante',
        'Derivó $\\Phi(k)=Vk^3/6\\pi^2$ y de ahí $g(k)dk=Vk^2dk/2\\pi^2$',
        'Cambió de variable con $\\varepsilon=\\hbar ck$, $dk=d\\varepsilon/\\hbar c$, sin perder potencias',
        'Multiplicó por 2 (polarizaciones) al final del conteo espacial, no antes',
        'Verificó que $g$ queda en unidades de estados por joule',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir la densidad de estados $g(\\varepsilon)$ de los fotones de la cavidad: contar cuántos modos de onda estacionaria tienen energía entre $\\varepsilon$ y $\\varepsilon+d\\varepsilon$, incluyendo las dos polarizaciones.',
        },
        {
          kind: 'knowledge',
          text: 'La cuantización de ondas estacionarias ($k_n=\\pi n/L$: los nodos en las paredes fijan la longitud de onda); el conteo geométrico de estados como volumen en el espacio de números cuánticos (el octante de las Notas 13p y 22); la relación de dispersión del fotón $\\varepsilon=\\hbar ck$; y el factor de degeneración $g_s=2$ de las polarizaciones transversales.',
        },
        {
          kind: 'approach',
          text: 'Contar primero los modos ESPACIALES (sin polarización): puntos de la red cuántica dentro de un octante de esfera de radio proporcional a $k$. Derivar ese conteo para obtener $g(k)dk$, y solo al final cambiar de variable a energía y añadir el factor 2 de polarización.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la esfera de números cuánticos.** De $k^2=\\left(\\pi/L\\right)^2\\left(n_x^2+n_y^2+n_z^2\\right)$, los modos con $|\\vec k|\\le k$ corresponden a ternas de enteros positivos dentro de una esfera de radio $R=kL/\\pi$ en el espacio $(n_x,n_y,n_z)$. Como $n_x,n_y,n_z\\ge1$, solo el octante positivo cuenta. Cada terna (cada punto de la red de enteros) es un modo, y las celdas unitarias de esa red tienen volumen 1: el número de modos es, aproximadamente, el volumen del octante:\n$$\\Phi(k)=\\frac18\\cdot\\frac{4\\pi R^3}{3}=\\frac{1}{8}\\cdot\\frac{4\\pi}{3}\\left(\\frac{kL}{\\pi}\\right)^3=\\frac{Vk^3}{6\\pi^2}.$$\n**Paso 2 — la densidad en $k$.** El número de modos con $k$ entre $k$ y $k+dk$ es la derivada:\n$$g(k)\\,dk=\\frac{d\\Phi}{dk}\\,dk=\\frac{Vk^2}{2\\pi^2}\\,dk.$$\n**Paso 3 — cambio a energía.** Con $\\varepsilon=\\hbar ck$ se tiene $k=\\varepsilon/\\hbar c$ y $dk=d\\varepsilon/\\hbar c$. Sustituyendo:\n$$g_1(\\varepsilon)\\,d\\varepsilon=\\frac{V}{2\\pi^2}\\,\\frac{\\varepsilon^2}{\\hbar^2c^2}\\,\\frac{d\\varepsilon}{\\hbar c}=\\frac{V\\,\\varepsilon^2}{2\\pi^2\\hbar^3c^3}\\,d\\varepsilon,$$\nque es la densidad por polarización.\n**Paso 4 — las dos polarizaciones.** El fotón (espín 1, onda transversal) tiene dos estados de polarización independientes por cada modo espacial. Cada uno de ellos puede alojarse en el mismo $\\vec k$, así que la densidad total es el doble:\n$$g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\,\\varepsilon^{2}}{\\pi^{2}\\hbar^{3}c^{3}}\\,d\\varepsilon.$$',
        },
        {
          kind: 'justification',
          text: 'El conteo en el octante (Paso 1) es exactamente el de las Notas 13p y 22 para la partícula en caja: los nodos en $0$ y $L$ fuerzan $k_n=\\pi n/L$ con $n\\ge1$, y por eso solo un octante de la esfera es accesible. La aproximación «volumen $\\approx$ número de puntos» es válida porque $R\\gg1$ en toda cavidad macroscópica: los modos están apiñados. El factor 2 entra AL FINAL porque el conteo espacial de la Nota 13p no distingue polarizaciones: añadirlas antes habría contado dos veces la misma geometría. La verificación dimensional: $\\varepsilon^2/\\hbar^3c^3$ tiene unidades de $1/(\\mathrm{energ\\acute{i}a}\\cdot\\mathrm{volumen})$, y multiplicado por $V$ queda en estados por joule.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\,\\varepsilon^{2}}{\\pi^{2}\\hbar^{3}c^{3}}\\,d\\varepsilon\\,}$$\nEs la densidad de estados de fotones de la cavidad: crece como $\\varepsilon^2$ (masa nula).',
        },
        {
          kind: 'interpretation',
          text: 'La densidad $\\varepsilon^2$ es la firma de la relación de dispersión lineal $\\varepsilon=\\hbar ck$ de una partícula sin masa: a diferencia del gas de partículas masivas ($g\\propto\\varepsilon^{1/2}$ de la Nota 26), aquí los estados se acumulan hacia altas energías. Este contraste $\\varepsilon^2$ contra $\\varepsilon^{1/2}$ es lo que eventualmente produce la ley $T^4$ del cuerpo negro en lugar del comportamiento de sólido, y el factor $3/2$ que separará a los fonones de Debye de estos fotones en el Problema 3.',
        },
      ],
      links: [
        { label: 'Nota 22 · Conteo de modos de la cavidad', lessonId: 'sm-22' },
        { label: 'Nota 13p · El octante en el espacio de números cuánticos', lessonId: 'sm-13p' },
      ],
    },
    {
      id: 'b',
      prompt:
        'Partiendo de la función de partición gran canónica del gas ideal de Bose,\n$$\\Xi_{BE}=\\prod_k\\left(1-\\lambda e^{-\\beta\\varepsilon_k}\\right)^{-1},\\qquad\\lambda=e^{\\beta\\mu},$$\ndemuestre que la ocupación media del modo $k$ es\n$$\\bar n_k=\\frac{1}{e^{\\beta(\\varepsilon_k-\\mu)}-1}.$$\nJustifique por qué para el gas de fotones $\\mu=0$ y escriba la función de partición canónica $Q(V,T)$ del gas de fotones como producto de series geométricas.',
      expected:
        '$\\bar n_k=1/\\left(e^{\\beta(\\varepsilon_k-\\mu)}-1\\right)$; con $\\mu=0$: $Q=\\prod_k\\left(1-e^{-\\beta\\varepsilon_k}\\right)^{-1}$',
      criteria: [
        'Escribió $\\ln\\Xi=-\\sum_k\\ln\\left(1-\\lambda e^{-\\beta\\varepsilon_k}\\right)$ y derivó respecto a $\\lambda$ (con el factor $\\lambda$ de la regla de la cadena)',
        'Identificó $\\langle N\\rangle=\\sum_k\\bar n_k$ término a término del producto',
        'Reordenó $\\lambda e^{-\\beta\\varepsilon_k}/\\left(1-\\lambda e^{-\\beta\\varepsilon_k}\\right)$ hasta la forma con $\\mu$',
        'Argumentó la no conservación de $N$ (paredes que emiten y absorben) para fijar $\\mu=0$',
        'Escribió $Q$ como producto de series geométricas sin restricción sobre $\\sum_k n_k$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar la distribución de ocupación de Bose-Einstein desde la función de partición gran canónica (la derivación-firma del curso), y luego particularizarla al gas de fotones: justificar $\\mu=0$ y escribir la función de partición canónica del gas.',
        },
        {
          kind: 'knowledge',
          text: 'La $\\Xi_{BE}$ factorizada (Notas 23 y 25); la extracción de observables $\\langle N\\rangle=\\lambda\\,\\partial\\ln\\Xi/\\partial\\lambda$ (equivalente a $k_BT\\,\\partial\\ln\\Xi/\\partial\\mu$); la condición de convergencia $\\lambda e^{-\\beta\\varepsilon_k}<1$; y el papel del potencial químico como multiplicador de la restricción $N=$ constante.',
        },
        {
          kind: 'approach',
          text: 'Tomar logaritmo de $\\Xi_{BE}$, derivar respecto a la fugacidad $\\lambda$, e identificar cada sumando con la ocupación $\\bar n_k$ de un modo. Después, el argumento físico de la no conservación del número de fotones fija $\\mu=0$ y convierte $\\Xi$ en la $Q$ canónica del producto de series geométricas.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el logaritmo.**\n$$\\ln\\Xi_{BE}=-\\sum_k\\ln\\left(1-\\lambda e^{-\\beta\\varepsilon_k}\\right).$$\n**Paso 2 — derivar respecto a $\\lambda$.** Con $\\lambda=e^{\\beta\\mu}$ y la regla de la cadena encapsulada en el operador $\\lambda\\,\\partial/\\partial\\lambda$:\n$$\\langle N\\rangle=\\lambda\\,\\frac{\\partial\\ln\\Xi_{BE}}{\\partial\\lambda}=\\sum_k\\frac{\\lambda e^{-\\beta\\varepsilon_k}}{1-\\lambda e^{-\\beta\\varepsilon_k}}.$$\n**Paso 3 — identificar la ocupación por modo.** El número medio total es la suma de las ocupaciones medias de cada estado: $\\langle N\\rangle=\\sum_k\\bar n_k$. Como la igualdad vale para cualquier espectro, cada sumando es la ocupación de su modo:\n$$\\bar n_k=\\frac{\\lambda e^{-\\beta\\varepsilon_k}}{1-\\lambda e^{-\\beta\\varepsilon_k}}.$$\nDividiendo numerador y denominador entre $\\lambda e^{-\\beta\\varepsilon_k}$:\n$$\\bar n_k=\\frac{1}{\\dfrac{1}{\\lambda}e^{\\beta\\varepsilon_k}-1}=\\frac{1}{e^{\\beta\\left(\\varepsilon_k-\\mu\\right)}-1},$$\ndonde usé $1/\\lambda=e^{-\\beta\\mu}$. Es la distribución de Bose-Einstein.\n**Paso 4 — por qué $\\mu=0$ para los fotones.** El potencial químico es el multiplicador de Lagrange de la restricción «$N$ constante» al maximizar el ensemble. En la cavidad, las paredes emiten y absorben fotones sin costo alguno para $N$: el número de fotones NO está fijado por ninguna condición de conservación, sino solo por el equilibrio de energía a $T$ dada. Sin restricción no hay multiplicador: $\\mu=0$, $\\lambda=1$. (Equivale a minimizar la energía libre respecto a $N$.) Con $\\mu=0$:\n$$\\bar n_k=\\frac{1}{e^{\\beta\\varepsilon_k}-1},$$\nque es exactamente la distribución de Planck de modos.\n**Paso 5 — la función de partición canónica.** Como no hay restricción sobre $\\sum_k n_k$, las sumas sobre las ocupaciones $n_k=0,1,2,\\dots$ de cada modo se separan en un producto:\n$$Q(V,T)=\\sum_{\\{n_k\\}}e^{-\\beta\\sum_k\\varepsilon_kn_k}=\\prod_k\\sum_{n_k=0}^{\\infty}e^{-\\beta\\varepsilon_kn_k}=\\prod_k\\frac{1}{1-e^{-\\beta\\varepsilon_k}}.$$\nCada factor es la serie geométrica $\\sum x^{n_k}=1/(1-x)$ con $x=e^{-\\beta\\varepsilon_k}$: la $\\Xi_{BE}$ de arriba evaluada en $\\lambda=1$.',
        },
        {
          kind: 'justification',
          text: 'El Paso 2 usa $\\langle N\\rangle=\\lambda\\,\\partial\\ln\\Xi/\\partial\\lambda$, la forma canónica del truco de derivar de la Nota 25: derivar respecto a $\\lambda$ (no respecto a $\\mu$) evita arrastrar $\\beta$. El Paso 3 es una identificación término a término, legítima porque el producto factoriza modo por modo: cada modo contribuye independientemente. El Paso 4 es el argumento físico central del cuerpo negro (el «However» subrayado de la Nota 22): la estadística de Bose sigue vigente, pero sin la holgura de ajustar $\\mu$, pues no hay $N$ que conservar. La condición de convergencia $e^{-\\beta\\varepsilon_k}<1$ se cumple automáticamente para todo $\\varepsilon_k>0$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\bar n_k=\\frac{1}{e^{\\beta\\left(\\varepsilon_k-\\mu\\right)}-1}\\,}\\qquad\\xrightarrow{\\;\\mu=0\\;}\\qquad\\boxed{\\,Q(V,T)=\\prod_k\\frac{1}{1-e^{-\\beta\\varepsilon_k}}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El gas de fotones es el caso $\\mu=0$ de la estadística de Bose: la misma $\\Xi_{BE}$ de las Notas 23 y 25, con la fugacidad clavada en 1 por la no conservación. Físicamente, $\\bar n_k$ es el número medio de fotones en el modo $k$: a baja frecuencia ($\\beta\\hbar\\omega\\ll1$) diverge como $k_BT/\\hbar\\omega$ (el límite de Rayleigh-Jeans), y a alta frecuencia se corta exponencialmente (Wien): la divergencia suave del denominador $e^x-1$ es lo que cuantización y estadística combinadas regalan al problema del cuerpo negro.',
        },
      ],
      links: [
        { label: 'Nota 25 · Las ⟨n_k⟩ desde el gran canónico', lessonId: 'sm-25' },
        { label: 'Nota 22 · El gas de fotones (μ=0)', lessonId: 'sm-22' },
        { label: 'Nota 23 · La Ξ_BE y su caso fotónico', lessonId: 'sm-23' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Convierta la suma en integral con la $g(\\varepsilon)$ del literal (a) y demuestre que\n$$\\ln Q(V,T)=\\frac{\\pi^{2}V(k_BT)^{3}}{45\\,\\hbar^{3}c^{3}},\\qquad U=\\frac{\\pi^{2}V(k_BT)^{4}}{15\\,\\hbar^{3}c^{3}},$$\nexpandiendo $\\ln(1-e^{-\\beta\\varepsilon})$ término a término y usando $\\zeta(4)=\\pi^4/90$.',
      usesFrom: 'la $Q(V,T)$ y la $g(\\varepsilon)$ de los literales (a) y (b)',
      expected:
        '$\\ln Q=\\dfrac{\\pi^2V(k_BT)^3}{45\\hbar^3c^3}$ y $U=\\dfrac{\\pi^2V(k_BT)^4}{15\\hbar^3c^3}$',
      criteria: [
        'Escribió $\\ln Q=-\\int_0^{\\infty}g(\\varepsilon)\\ln\\left(1-e^{-\\beta\\varepsilon}\\right)d\\varepsilon$ con el signo correcto',
        'Usó $-\\ln(1-x)=\\sum_{m\\ge1}x^m/m$ con $x=e^{-\\beta\\varepsilon}$',
        'Evaluó $\\int_0^{\\infty}\\varepsilon^2e^{-m\\beta\\varepsilon}d\\varepsilon=2/(m\\beta)^3$ (sustitución $y=m\\beta\\varepsilon$)',
        'Reconoció $\\sum_{m\\ge1}1/m^4=\\zeta(4)=\\pi^4/90$ y simplificó hasta la forma pedida',
        'Derivó $U$ con $U=-\\partial\\ln Q/\\partial\\beta$, obteniendo el factor $4$ en $T$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Evaluar $\\ln Q$ del gas de fotones convirtiendo la suma sobre modos en integral con la densidad de estados, y obtener de ahí la energía interna con su ley $T^4$.',
        },
        {
          kind: 'knowledge',
          text: 'El paso suma $\\to$ integral con $g(\\varepsilon)$ (Notas 21, 22 y 25); la expansión $-\\ln(1-x)=\\sum_{m\\ge1}x^m/m$; la integral gamma $\\int_0^{\\infty}\\varepsilon^2e^{-m\\beta\\varepsilon}d\\varepsilon=2/(m\\beta)^3$; la función zeta $\\zeta(4)=\\pi^4/90$; y la receta $U=-\\partial\\ln Q/\\partial\\beta$.',
        },
        {
          kind: 'approach',
          text: 'Del logaritmo del producto sale una suma de logaritmos; la densidad de estados la convierte en integral. El logaritmo se expande en serie, la integral gamma se evalúa término a término y el residuo es la serie de $\\zeta(4)$. La energía sale de una derivada respecto a $\\beta$ que baja el exponente en uno.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — de suma a integral.** Del literal (b), $\\ln Q=-\\sum_k\\ln\\left(1-e^{-\\beta\\varepsilon_k}\\right)$. Con la $g(\\varepsilon)$ del literal (a):\n$$\\ln Q=-\\int_0^{\\infty}\\frac{V\\varepsilon^2}{\\pi^2\\hbar^3c^3}\\ln\\left(1-e^{-\\beta\\varepsilon}\\right)\\,d\\varepsilon.$$\n**Paso 2 — expandir el logaritmo.** Con $x=e^{-\\beta\\varepsilon}\\in(0,1)$:\n$$-\\ln\\left(1-e^{-\\beta\\varepsilon}\\right)=\\sum_{m=1}^{\\infty}\\frac{e^{-m\\beta\\varepsilon}}{m}.$$\nIntercambiar suma e integral es legítimo porque la serie converge absolutamente para $\\varepsilon>0$. Entonces\n$$\\ln Q=\\frac{V}{\\pi^2\\hbar^3c^3}\\sum_{m=1}^{\\infty}\\frac{1}{m}\\int_0^{\\infty}\\varepsilon^2e^{-m\\beta\\varepsilon}\\,d\\varepsilon.$$\n**Paso 3 — la integral gamma.** Con la sustitución $y=m\\beta\\varepsilon$ ($d\\varepsilon=dy/m\\beta$):\n$$\\int_0^{\\infty}\\varepsilon^2e^{-m\\beta\\varepsilon}d\\varepsilon=\\frac{1}{\\left(m\\beta\\right)^3}\\int_0^{\\infty}y^2e^{-y}dy=\\frac{2}{\\left(m\\beta\\right)^3},$$\npues $\\int_0^{\\infty}y^2e^{-y}dy=\\Gamma(3)=2$.\n**Paso 4 — el residuo zeta.**\n$$\\ln Q=\\frac{V}{\\pi^2\\hbar^3c^3}\\sum_{m=1}^{\\infty}\\frac{1}{m}\\cdot\\frac{2}{m^3\\beta^3}=\\frac{2V}{\\pi^2\\hbar^3c^3\\,\\beta^3}\\sum_{m=1}^{\\infty}\\frac{1}{m^4}=\\frac{2V}{\\pi^2\\hbar^3c^3\\,\\beta^3}\\,\\zeta(4).$$\nCon $\\zeta(4)=\\pi^4/90$:\n$$\\ln Q=\\frac{2V}{\\pi^2\\hbar^3c^3\\,\\beta^3}\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^2V}{45\\,\\hbar^3c^3\\,\\beta^3}=\\frac{\\pi^2V(k_BT)^3}{45\\,\\hbar^3c^3}.$$\n**Paso 5 — la energía interna.** Como $\\ln Q=C\\,\\beta^{-3}$ con $C=\\pi^2V/45\\hbar^3c^3$:\n$$U=-\\frac{\\partial\\ln Q}{\\partial\\beta}=-C\\left(-3\\beta^{-4}\\right)=3C\\beta^{-4}=\\frac{\\pi^2V(k_BT)^4}{15\\,\\hbar^3c^3}.$$\nLa energía es el logaritmo por $3k_BT$ (una propiedad de las leyes de potencias en $\\beta$).',
        },
        {
          kind: 'justification',
          text: 'El signo del Paso 1 se controla así: $\\ln(1-x)<0$ para $0<x<1$, y $\\ln Q$ debe ser POSITIVO (es una suma de $-\\ln(1-x)$), de modo que el menos global es correcto. La expansión del Paso 2 es la serie de Mercator, absolutamente convergente en todo el rango de integración salvo el punto $\\varepsilon=0$, que es integrable. El Paso 4 es el primer uso del curso de la función zeta como «caja de cierre» de una serie de integrales gamma; $\\zeta(4)$ se da como dato, igual que en clase. La derivada del Paso 5 es exacta: no hay aproximación en todo el cálculo.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\ln Q=\\frac{\\pi^{2}V(k_BT)^{3}}{45\\,\\hbar^{3}c^{3}}\\,}\\qquad\\qquad\\boxed{\\,U=\\frac{\\pi^{2}V(k_BT)^{4}}{15\\,\\hbar^{3}c^{3}}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La densidad de energía $u=U/V=\\pi^2(k_BT)^4/15\\hbar^3c^3\\propto T^4$ es la ley de Stefan: el exponente 4 se origina en la combinación «densidad de estados $\\varepsilon^2$ (masa nula) por ocupación de Bose», y el número $\\pi^2/15$ en la suma $\\zeta(4)=\\pi^4/90$. Este es el primer resultado del curso donde la cuantización ($\\hbar$) y la estadística (Bose) se necesitan mutuamente: sin cuantos, la integral divergería en $\\varepsilon\\to\\infty$; sin Bose, no habría habido serie que cerrar en zeta.',
        },
      ],
      links: [
        { label: 'Nota 22 · ln Q, ζ(4) y la ley T⁴', lessonId: 'sm-22' },
        { label: 'Nota 25 · El paso suma → integral', lessonId: 'sm-25' },
      ],
    },
    {
      id: 'd',
      prompt:
        'Para este gas vale $PV=k_BT\\ln Q$. Demuestre que la presión de radiación cumple\n$$P=\\frac{u}{3},\\qquad u\\equiv\\frac{U}{V},$$\nen contraste con la relación $pV=\\tfrac23E$ de un gas de partículas no relativistas. Evalue numéricamente $u$ y $P$ para una cavidad a $T=300\\ \\mathrm{K}$ y compare la presión de radiación con la presión atmosférica.',
      usesFrom: 'el $\\ln Q$ y la $U$ del literal (c)',
      expected:
        '$P=u/3=\\dfrac{\\pi^2(k_BT)^4}{45\\hbar^3c^3}$; $u(300\\ \\mathrm{K})\\approx6.1\\times10^{-6}\\ \\mathrm{J/m^3}$, $P\\approx2\\times10^{-6}\\ \\mathrm{Pa}$',
      criteria: [
        'Usó $PV=k_BT\\ln Q$ con el $\\ln Q\\propto\\beta^{-3}$ del literal (c)',
        'Obtuvo $PV=U/3$ algebraicamente (mismo exponente $T^4$ en ambos)',
        'Explicó el contraste $1/3$ contra $2/3$ por la relación de dispersión ($\\varepsilon\\propto k$ frente a $\\varepsilon\\propto k^2$)',
        'Evaluó $u$ a 300 K con potencias de diez controladas ($u\\sim10^{-6}\\ \\mathrm{J/m^3}$)',
        'Comparó $P$ con $10^5\\ \\mathrm{Pa}$ y concluyó que la radiación térmica ordinaria es despreciable mecánicamente',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Demostrar que la presión del gas de fotones es un tercio de su densidad de energía, y hacer la estimación numérica de ambas a temperatura ambiente.',
        },
        {
          kind: 'knowledge',
          text: 'La relación $PV=k_BT\\ln\\Xi$ del gran canónico (Notas 17 y 25), que aquí con $\\mu=0$ es $PV=k_BT\\ln Q$; los resultados del literal (c); y la relación general $pV=\\tfrac23E$ para partículas no relativistas (Notas 18p, 25 y 29), cuya comparación revela el papel de la relación de dispersión.',
        },
        {
          kind: 'approach',
          text: 'Multiplicar el $\\ln Q$ del literal (c) por $k_BT$ y comparar con la $U$ del mismo literal: la proporcionalidad común en $T^4$ entrega $PV=U/3$ en una línea. Después, la estimación numérica con dos cifras significativas.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la presión desde $\\ln Q$.** Con $\\mu=0$ el potencial de Helmholtz del gas es $-k_BT\\ln Q$, y la ecuación termodinámica correspondiente del ensemble es $PV=k_BT\\ln Q$. Del literal (c):\n$$PV=k_BT\\cdot\\frac{\\pi^2V(k_BT)^3}{45\\hbar^3c^3}=\\frac{\\pi^2V(k_BT)^4}{45\\,\\hbar^3c^3}.$$\n**Paso 2 — comparar con $U$.** El literal (c) dio $U=\\pi^2V(k_BT)^4/15\\hbar^3c^3$, que es exactamente TRES veces la expresión anterior:\n$$PV=\\frac{U}{3}\\qquad\\Longrightarrow\\qquad P=\\frac{u}{3}.$$\n**Paso 3 — por qué $1/3$ y no $2/3$.** Para cualquier gas ideal, la presión proviene del transporte de momento: $P=\\tfrac13n\\langle pv\\rangle$ con $v=\\partial\\varepsilon/\\partial p$ la velocidad de grupo. Para partículas no relativistas ($\\varepsilon=p^2/2m$): $pv=2\\varepsilon$, y $P=\\tfrac23\\left(E/V\\right)$. Para los fotones ($\\varepsilon=pc$, $v=c$): $pv=\\varepsilon$, y $P=\\tfrac13\\left(U/V\\right)$. El coeficiente es la firma de la relación de dispersión: lineal contra cuadrática.\n**Paso 4 — números a 300 K.** $k_BT=1.381\\times10^{-23}\\times300=4.14\\times10^{-21}\\ \\mathrm{J}$. Entonces\n$$\\left(k_BT\\right)^4=\\left(4.14\\right)^4\\times10^{-84}\\ \\mathrm{J^4}\\approx294\\times10^{-84}=2.94\\times10^{-82}\\ \\mathrm{J^4},$$\n$$\\left(\\hbar c\\right)^3=\\left(1.055\\times10^{-34}\\times3.00\\times10^{8}\\right)^3=\\left(3.16\\times10^{-26}\\right)^3\\approx3.16\\times10^{-77}\\ \\mathrm{J^3m^3}.$$\n$$u=\\frac{\\pi^2}{15}\\cdot\\frac{2.94\\times10^{-82}}{3.16\\times10^{-77}}=0.658\\times9.3\\times10^{-6}\\approx6.1\\times10^{-6}\\ \\mathrm{J/m^3},$$\n$$P=\\frac{u}{3}\\approx2.0\\times10^{-6}\\ \\mathrm{Pa}.$$\n**Paso 5 — comparación.** La presión atmosférica es $\\sim1.0\\times10^{5}\\ \\mathrm{Pa}$: la radiación de cuerpo negro a 300 K ejerce una presión ONCE órdenes de magnitud menor. Por eso la radiación térmica ordinaria es mecánicamente imperceptible (aunque a $T\\sim10^6-10^7\\ \\mathrm{K}$, en estrellas, la $T^4$ la vuelve dominante).',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 aplica la identidad $PV=k_BT\\ln\\Xi$ de las Notas 17 y 25 en su forma canónica ($\\mu=0$, sin término $\\mu N$). El Paso 3 justifica el coeficiente desde la física del transporte de momento, no como casualidad algebraica: la proporción entre $P$ y la densidad de energía mide cómo el momento escala con la energía. Los números del Paso 4 se controlan por órdenes de magnitud separados: la potencia $10^{-82}/10^{-77}=10^{-5}$ y el prefactor $\\pi^2/15$ hacen plausible el $10^{-6}$ final.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,P=\\frac{u}{3}=\\frac{\\pi^2\\left(k_BT\\right)^4}{45\\,\\hbar^3c^3}\\,}$$\n$$\\boxed{\\,u\\left(300\\ \\mathrm{K}\\right)\\approx6.1\\times10^{-6}\\ \\mathrm{J/m^3}\\,\\qquad P\\approx2\\times10^{-6}\\ \\mathrm{Pa}\\,}$$\n$P_{\\text{rad}}/P_{\\text{atm}}\\sim2\\times10^{-11}$: la radiación térmica a 300 K es mecánicamente despreciable.',
        },
        {
          kind: 'interpretation',
          text: 'El contraste $P=u/3$ (fotones) contra $pV=\\tfrac23E$ (partículas masivas) es puro análisis dimensional de la relación de dispersión: si $\\varepsilon\\propto p^s$, entonces $P=\\tfrac{s}{s+2}u$. La ley $u\\propto T^4$ con presión proporcional implica también que la radiación se enfriá adiabáticamente expandiéndose como $T\\propto V^{-1/3}$, el principio detrás del fondo cósmico de microondas. Y el número final explica por qué en el laboratorio ordinario nadie «siente» la presión de la radiación: solo a temperaturas estelares la cuarta potencia la vuelve competitiva.',
        },
      ],
      links: [
        { label: 'Nota 25 · PV del gas cuántico', lessonId: 'sm-25' },
        { label: 'Nota 29 · pV=(2/3)E del gas masivo (el contraste)', lessonId: 'sm-29' },
      ],
    },
  ],
  commonMistakes: [
    'Contar la esfera completa (o solo un octante pero con radio $2kL/\\pi$) y no saber después de dónde sale el $\\pi^2$ del resultado',
    'Multiplicar por 2 (polarizaciones) antes de derivar $\\Phi(k)$ y derivar también el 2, o contarla dos veces',
    'Olvidar el factor $\\lambda$ de la regla de la cadena al derivar $\\langle N\\rangle$, obteniendo $\\bar n_k$ sin el numerador correcto',
    'Escribir $\\ln Q=+\\int g\\ln\\left(1-e^{-\\beta\\varepsilon}\\right)d\\varepsilon$ (signo invertido) y terminar con $\\ln Q<0$',
    'Exigir un $N$ fijo de fotones y «despejar» $\\mu\\neq0$: el número de fotones no se conserva y $\\mu=0$ exactamente',
  ],
  links: [
    { label: 'Nota 22 · Blackbody Radiation', lessonId: 'sm-22' },
    { label: 'Nota 25 · Gran canónico y DOS', lessonId: 'sm-25' },
    { label: 'Nota 23 · Las estadísticas cuánticas', lessonId: 'sm-23' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 3 · Modelo de Debye (Notas 22 y 24)
// ─────────────────────────────────────────────────────────────────────────────

const P3: SmExamProblem = {
  id: 'p3',
  number: 3 as const,
  points: 5,
  themeLabel: 'Sólidos · Modelo de Debye',
  title: 'Fonones de Debye: el corte físico y la ley cúbica',
  statement:
    'El modelo de Debye describe las vibraciones de un sólido como fonones: cuantos de ondas sonoras de velocidad $c_s$, con $\\varepsilon=\\hbar\\omega=\\hbar kc_s$. El número de fonones no se conserva. A diferencia de los fotones, la existencia de una distancia interatómica mínima impone una frecuencia máxima $\\omega_D$ (el corte de Debye). Puede usar $\\int_0^{\\infty}x^3dx/\\left(e^x-1\\right)=\\pi^4/15$.',
  minutes: 24,
  literals: [
    {
      id: 'a',
      prompt:
        'La densidad de estados de fonones se obtiene de la de fotones cambiando exactamente dos ingredientes. Enúncielos y demuestre que\n$$g(\\omega)\\,d\\omega=\\frac{3}{2}\\,\\frac{V\\omega^{2}}{\\pi^{2}c_s^{3}}\\,d\\omega.$$',
      expected:
        '$g(\\omega)d\\omega=\\dfrac{3V\\omega^2}{2\\pi^2c_s^3}d\\omega$: cambiar $c\\to c_s$ y pasar de 2 a 3 polarizaciones (2 transversales + 1 longitudinal)',
      criteria: [
        'Nombró los dos cambios: velocidad $c\\to c_s$ y número de polarizaciones $2\\to3$',
        'Partió de la densidad por polarización $V\\omega^2d\\omega/2\\pi^2c_s^3$ (no de la de fotones con el 2 ya incluido)',
        'Explicó que un sólido soporta dos ondas transversales más una longitudinal',
        'El factor $3/2$ aparece como $3\\times1/2$, no como un número mágico',
        'No cambió la dependencia $\\omega^2$: la linealidad $\\omega=c_sk$ se conserva',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir la densidad de estados de fonones a partir de la de fotones, identificando exactamente qué cambia y qué no, y obtener el factor $3/2$ del resultado.',
        },
        {
          kind: 'knowledge',
          text: 'La densidad de estados de fotones de la Nota 22 (incluye sus 2 polarizaciones); la estructura del conteo de modos en el espacio de $\\vec k$ (que no depende de la velocidad); y las polarizaciones de una onda elástica en un sólido: dos transversales y una longitudinal.',
        },
        {
          kind: 'approach',
          text: 'Regresar a la densidad POR polarización (quitar el 2 de los fotones), cambiar la velocidad de la luz por la del sonido en la relación de dispersión, y multiplicar por 3 en vez de por 2.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — lo que NO cambia.** El conteo geométrico de modos en el espacio de $\\vec k$ es puramente cinemático: una celda $(2\\pi/L)^3$ o el octante de la Nota 22, según la convención de contorno. Para la densidad POR polarización, el resultado de la Nota 22 antes del factor 2 era\n$$g_1(\\omega)\\,d\\omega=\\frac{V\\omega^2}{2\\pi^2c^3}\\,d\\omega,$$\nobtenido con $\\omega=ck$.\n**Paso 2 — primer cambio: la velocidad.** La onda sonora cumple $\\omega=c_sk$ con $c_s$ la velocidad del sonido: la misma linealidad, otra constante. La sustitución es literal, $c\\to c_s$:\n$$g_1(\\omega)\\,d\\omega=\\frac{V\\omega^{2}}{2\\pi^{2}c_s^{3}}\\,d\\omega.$$\n**Paso 3 — segundo cambio: las polarizaciones.** El fotón, onda transversal del campo electromagnético, tiene 2 polarizaciones. Una onda elástica en un sólido tiene tres direcciones de vibración independientes: dos transversales (perpendiculares a $\\vec k$) y una longitudinal (paralela a $\\vec k$). Cada una es un modo con la misma $\\omega(k)$. El factor de degeneración es 3, no 2:\n$$g(\\omega)\\,d\\omega=3\\times\\frac{V\\omega^{2}}{2\\pi^{2}c_s^{3}}\\,d\\omega=\\frac{3}{2}\\,\\frac{V\\omega^{2}}{\\pi^{2}c_s^{3}}\\,d\\omega.$$',
        },
        {
          kind: 'justification',
          text: 'La estructura del conteo (Paso 1) no puede cambiar: cuenta puntos de la red de números de onda, que es la misma para cualquier onda en la caja. El Paso 2 usa que la relación de dispersión sonora es también lineal; si no lo fuera, la dependencia $\\omega^2$ del resultado sería otra (el espesor de la cáscara en $k$ se reparte distinto). El Paso 3 es física del medio: en un gas de fotones no hay onda longitudinal porque el campo es transversal por las ecuaciones de Maxwell; en un sólido el desplazamiento de la red puede ser en cualquier dirección. De ahí $3/2=3\\times\\left(1/2\\right)$: el 3 de las ramas, el $1/2$ del conteo por polarización.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,g(\\omega)\\,d\\omega=\\frac{3}{2}\\,\\frac{V\\omega^{2}}{\\pi^{2}c_s^{3}}\\,d\\omega\\,}$$\nLos dos cambios frente a los fotones: $c\\to c_s$ y $2\\to3$ polarizaciones.',
        },
        {
          kind: 'interpretation',
          text: 'El factor $3/2$ es la huella de que el fonón viaja en un medio material con tres grados de vibración por sitio, mientras el fotón viaja en el vacío con dos. Todo lo demás es la misma física: un gas de Bose de cuasipartículas con relación de dispersión lineal y número no conservado. Esta analogía estructural es exactamente la que el curso usa para reciclar la maquinaria del cuerpo negro en el sólido.',
        },
      ],
      links: [
        { label: 'Nota 24 · Debye y sus dos excepciones', lessonId: 'sm-24' },
        { label: 'Nota 22 · La densidad de fotones', lessonId: 'sm-22' },
      ],
    },
    {
      id: 'b',
      prompt:
        'Imponiendo que el número total de modos vibracionales sea $3N$, demuestre que\n$$\\omega_D=\\left(\\frac{6\\pi^{2}N}{V}\\right)^{1/3}c_s,\\qquad T_D\\equiv\\frac{\\hbar\\omega_D}{k_B},$$\ny explique el origen físico del corte: ¿por qué existe una $\\omega_D$ para los fonones y no para los fotones?',
      usesFrom: 'la $g(\\omega)$ del literal (a)',
      expected:
        '$\\omega_D=\\left(6\\pi^2N/V\\right)^{1/3}c_s$; el corte existe porque la red tiene espaciado mínimo (no hay ondas más cortas que un átomo)',
      criteria: [
        'Escribió la condición $\\int_0^{\\omega_D}g(\\omega)d\\omega=3N$',
        'Evaluó la integral: $V\\omega_D^3/2\\pi^2c_s^3=3N$',
        'Despejó $\\omega_D$ con la raíz cúbica completa (no olvidó el 6 ni $\\pi^2$)',
        'Definió $T_D=\\hbar\\omega_D/k_B$ como temperatura, no como frecuencia',
        'Justificó el corte con la distancia interatómica mínima de la red',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Fijar el corte de Debye $\\omega_D$ con la condición de que el sólido tenga exactamente $3N$ modos vibracionales, y argumentar físicamente por qué ese corte existe para fonones y no para fotones.',
        },
        {
          kind: 'knowledge',
          text: 'La normalización de la densidad de estados al número de grados de libertad: $N$ átomos con 3 direcciones de vibración cada uno dan $3N$ modos; la integral de $g(\\omega)$; y el argumento físico de la longitud de onda mínima: ninguna onda elástica puede tener $\\lambda$ menor que el espaciado interatómico.',
        },
        {
          kind: 'approach',
          text: 'La integral de la $g(\\omega)$ del literal (a) entre $0$ y $\\omega_D$ debe dar el número total de modos $3N$; esa ecuación define $\\omega_D$. Después traducir $\\omega_D$ a la temperatura de Debye y contar el argumento de la longitud de onda mínima.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la condición de normalización.** Un sólido de $N$ átomos tiene exactamente $3N$ grados de libertad vibracionales ($3$ por átomo). Como cada modo es un estado de fonón, la densidad $g(\\omega)$ debe integrar a $3N$:\n$$3N=\\int_0^{\\omega_D}\\frac{3}{2}\\frac{V\\omega^2}{\\pi^2c_s^3}\\,d\\omega=\\frac{3}{2}\\frac{V}{\\pi^2c_s^3}\\cdot\\frac{\\omega_D^3}{3}=\\frac{V\\,\\omega_D^3}{2\\pi^2c_s^3}.$$\n**Paso 2 — despejar.**\n$$\\omega_D^3=6\\pi^2\\frac{N}{V}\\,c_s^3\\qquad\\Longrightarrow\\qquad\\omega_D=\\left(\\frac{6\\pi^{2}N}{V}\\right)^{1/3}c_s.$$\n**Paso 3 — la temperatura de Debye.**\n$$T_D\\equiv\\frac{\\hbar\\omega_D}{k_B}$$\nes la temperatura a la que el modo más energético $\\hbar\\omega_D$ empieza a poblarse: la escala que separa el régimen cuántico ($T\\ll T_D$) del clásico ($T\\gg T_D$).\n**Paso 4 — el origen físico del corte.** Una onda elástica de longitud de onda $\\lambda$ mueve planos atómicos separados $a\\sim\\left(V/N\\right)^{1/3}$. Cuando $\\lambda\\sim a$ ya no hay «planos intermedios» que mover: los átomos solo pueden acercarse hasta la distancia de equilibrio y no más allá, a presión dada. No existe onda sonora con $\\lambda<a$, es decir, con $\\omega>c_s/a$: la red impone una frecuencia máxima. El fotón no sufre esta restricción porque el campo electromagnético no está hecho de átomos: sus modos siguen existiendo a longitudes de onda arbitrariamente cortas, y por eso el espectro del cuerpo negro no tiene corte.',
        },
        {
          kind: 'justification',
          text: 'La condición del Paso 1 es una contabilidad exacta de grados de libertad: imponer $3N$ (y no $N$) incorpora las tres ramas de polarización YA contadas en la $g(\\omega)$; exigir otra cosa sería doble contaje o subcontaje. El Paso 4 es el argumento del propio curso: «There is a minimum wavelength for phonons set by the distance between atoms». La definición de $T_D$ es una traducción de energía a temperatura mediante $k_B$, útil porque en el laboratorio se miden temperaturas.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\omega_D=\\left(\\frac{6\\pi^{2}N}{V}\\right)^{1/3}c_s\\,}\\qquad\\qquad\\boxed{\\,T_D=\\frac{\\hbar\\omega_D}{k_B}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Materiales blandos (fuerzas débiles, $c_s$ pequeña, átomos grandes) tienen $T_D$ baja, del orden de $100\\ \\mathrm{K}$; materiales rígidos como el diamante llegan a $\\sim2000\\ \\mathrm{K}$. La temperatura de Debye es la propiedad material que dice a qué temperatura «se enciende» todo el espectro vibracional: por eso la misma sala puede estar caliente para el plomo y fría para el diamante. El paralelo con la temperatura de Einstein es exacto: $\\theta_E$ para una frecuencia única, $T_D$ para un espectro cortado.',
        },
      ],
      links: [
        { label: 'Nota 24 · El corte de Debye y T_D', lessonId: 'sm-24' },
        { label: 'Nota 20 · El diamante del curso (contraste)', lessonId: 'sm-20' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Con $U=\\int_0^{\\omega_D}\\hbar\\omega\\,g(\\omega)\\,\\bar n(\\omega)\\,d\\omega$, donde $\\bar n(\\omega)=1/\\left(e^{\\beta\\hbar\\omega}-1\\right)$, demuestre que en el límite $T\\ll T_D$ la capacidad calorífica de red sigue la ley cúbica\n$$C_V=\\frac{12\\pi^{4}}{5}\\,Nk_B\\left(\\frac{T}{T_D}\\right)^{3},$$\ny verifique que $C_V\\to3Nk_B$ cuando $T\\gg T_D$.',
      usesFrom: 'las $g(\\omega)$ y $\\omega_D$ de los literales (a) y (b)',
      expected:
        '$C_V=\\dfrac{12\\pi^4}{5}Nk_B\\left(T/T_D\\right)^3$ si $T\\ll T_D$; $C_V\\to3Nk_B$ si $T\\gg T_D$',
      criteria: [
        'Escribió $U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}\\frac{\\omega^3d\\omega}{e^{\\beta\\hbar\\omega}-1}$',
        'Sustituyó $x=\\beta\\hbar\\omega$ y JUSTIFICÓ extender el límite superior a $\\infty$ cuando $T\\ll T_D$',
        'Evaluó con $\\pi^4/15$ y obtuvo $U=\\frac{\\pi^2V(k_BT)^4}{10\\hbar^3c_s^3}$',
        'Derivó respecto a $T$ y convirtió a la forma $N,T_D$ usando $\\omega_D^3=6\\pi^2Nc_s^3/V$',
        'Para el límite alto usó $\\bar n\\approx k_BT/\\hbar\\omega$ y $\\int g\\,d\\omega=3N$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar la ley $T^3$ de Debye para la capacidad calorífica de red a baja temperatura, y verificar que a alta temperatura se recupera Dulong y Petit.',
        },
        {
          kind: 'knowledge',
          text: 'La energía de un gas de Bose de cuantos no conservados: $U=\\int\\hbar\\omega\\,g(\\omega)\\bar n(\\omega)d\\omega$ (la misma estructura del cuerpo negro); la sustitución $x=\\beta\\hbar\\omega$; la integral $\\int_0^{\\infty}x^3dx/\\left(e^x-1\\right)=\\pi^4/15$ (dada); y el límite clásico $\\bar n\\approx1/\\beta\\hbar\\omega$ cuando $\\beta\\hbar\\omega\\ll1$.',
        },
        {
          kind: 'approach',
          text: 'Primero la $U$ integral; en el límite $T\\ll T_D$ el límite superior $T_D/T\\to\\infty$ permite usar la integral exacta en $\\pi^4/15$. Derivando $U\\propto T^4$ sale el $T^3$. Finalmente re-expresar en $N$ y $T_D$ para comparar con Dulong y Petit, y hacer el límite alto con la expansión de $\\bar n$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la energía de la red.** Con $g(\\omega)$ del literal (a) y la ocupación de Bose con $\\mu=0$ (fonones no conservados):\n$$U=\\int_0^{\\omega_D}\\hbar\\omega\\,\\frac{3}{2}\\frac{V\\omega^2}{\\pi^2c_s^3}\\frac{d\\omega}{e^{\\beta\\hbar\\omega}-1}=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}\\frac{\\omega^3\\,d\\omega}{e^{\\beta\\hbar\\omega}-1}.$$\n**Paso 2 — la sustitución.** Con $x=\\beta\\hbar\\omega$ ($\\omega=x/\\beta\\hbar$, $d\\omega=dx/\\beta\\hbar$):\n$$U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\frac{1}{\\left(\\beta\\hbar\\right)^4}\\int_0^{T_D/T}\\frac{x^3\\,dx}{e^{x}-1}.$$\n**Paso 3 — el límite bajo.** Si $T\\ll T_D$, el límite superior $T_D/T\\gg1$ y el integrando ya es despreciable allí: extender a $\\infty$ comete un error exponencialmente pequeño. Con la integral dada $\\pi^4/15$:\n$$U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\frac{\\left(k_BT\\right)^4}{\\hbar^4}\\frac{\\pi^4}{15}=\\frac{\\pi^2V\\left(k_BT\\right)^4}{10\\,\\hbar^3c_s^3}.$$\n**Paso 4 — la capacidad calorífica.**\n$$C_V=\\frac{\\partial U}{\\partial T}=4\\cdot\\frac{\\pi^2Vk_B^4}{10\\hbar^3c_s^3}T^3=\\frac{2\\pi^2Vk_B^4}{5\\hbar^3c_s^3}\\,T^3.$$\n**Paso 5 — re-expresar con $N$ y $T_D$.** Del literal (b), $\\omega_D^3=6\\pi^2Nc_s^3/V$ y $T_D=\\hbar\\omega_D/k_B$, así que\n$$\\hbar^3c_s^3=\\frac{\\left(k_BT_D\\right)^3c_s^3}{\\omega_D^3}=\\frac{\\left(k_BT_D\\right)^3V}{6\\pi^2N}.$$\nSustituyendo en el $C_V$ del Paso 4:\n$$C_V=\\frac{2\\pi^2Vk_B^4T^3}{5}\\cdot\\frac{6\\pi^2N}{\\left(k_BT_D\\right)^3V}=\\frac{12\\pi^{4}}{5}\\,Nk_B\\left(\\frac{T}{T_D}\\right)^{3}.$$\n**Paso 6 — el límite alto.** Para $T\\gg T_D$, en casi todo el espectro $\\beta\\hbar\\omega\\ll1$ y $\\bar n\\approx1/\\left(\\beta\\hbar\\omega\\right)$:\n$$U\\approx\\int_0^{\\omega_D}\\hbar\\omega\\,g(\\omega)\\frac{k_BT}{\\hbar\\omega}\\,d\\omega=k_BT\\int_0^{\\omega_D}g(\\omega)\\,d\\omega=k_BT\\cdot3N,$$\ncon la normalización del literal (b). Entonces $C_V\\to3Nk_B$: Dulong y Petit recuperado como verificación.',
        },
        {
          kind: 'justification',
          text: 'El Paso 3 contiene la aproximación del límite bajo, y hay que enunciarla: extender $T_D/T\\to\\infty$ es válido porque el integrando cae como $x^3e^{-x}$ y a $x=T_D/T\\gg1$ es ya exponencialmente pequeño; el error es del orden $e^{-T_D/T}$. El Paso 5 es un cambio de variables termodinámico: la forma con $V$ y $c_s$ y la forma con $N$ y $T_D$ son idénticas, y la conversión usa la definición de $\\omega_D$ completa (usar solo parte del $6\\pi^2$ rompe el $12\\pi^4/5$). El Paso 6 usa la expansión de baja frecuencia de la distribución de Bose, legítima salvo cerca de $\\omega_D$, una región de medida pequeña cuando $T\\gg T_D$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,C_V=\\frac{12\\pi^{4}}{5}\\,Nk_B\\left(\\frac{T}{T_D}\\right)^{3}\\quad\\left(T\\ll T_D\\right)\\,}\\qquad\\qquad\\boxed{\\,C_V\\to3Nk_B\\quad\\left(T\\gg T_D\\right)\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La ley $T^3$ es la corrección de Debye al congelamiento exponencial de Einstein: a baja temperatura solo los modos de $\\omega\\lesssim k_BT/\\hbar$ están activos, y como el espectro los cuenta como $\\omega^2$, la población térmica se apaga como una potencia y no como una exponencial. Los datos de baja temperatura de los sólidos (los mismos del diamante y el aluminio de las gráficas del curso) confirman la potencia tercera, no la exponencial: esa es la victoria experimental de Debye sobre Einstein. En los metales, esta pieza $\\alpha T^3$ convivirá con el $\\gamma T$ electrónico del Problema 4.',
        },
      ],
      links: [
        { label: 'Nota 24 · La ley T³ y Dulong–Petit', lessonId: 'sm-24' },
        { label: 'Nota 27 · La síntesis γT+αT³', lessonId: 'sm-27' },
      ],
    },
    {
      id: 'd',
      prompt:
        'Componente numérica. Para el cobre, $c_s\\approx2.5\\times10^{3}\\ \\mathrm{m/s}$ y el volumen molar es $V_m=7.1\\ \\mathrm{cm^3/mol}$. Estime $\\omega_D$ y $T_D$, y compare con el valor tabulado $T_D\\approx343\\ \\mathrm{K}$. Con su resultado, evalue $C_V$ de red del cobre a $10\\ \\mathrm{K}$ como fracción de $3R$.',
      usesFrom: 'las fórmulas de $\\omega_D$, $T_D$ y $C_V$ de los literales (b) y (c)',
      expected:
        '$\\omega_D\\approx4.3\\times10^{13}\\ \\mathrm{rad/s}$, $T_D\\approx3.3\\times10^{2}\\ \\mathrm{K}$; $C_V\\left(10\\ \\mathrm{K}\\right)\\approx2\\times10^{-3}\\times3R\\approx0.06\\ \\mathrm{J\\,mol^{-1}K^{-1}}$',
      criteria: [
        'Convirtió el volumen molar a $\\mathrm{m^3}$ y obtuvo $n=N_A/V_m\\approx8.5\\times10^{28}\\ \\mathrm{m^{-3}}$',
        'Evaluó la raíz cúbica $\\left(6\\pi^2n\\right)^{1/3}\\approx1.7\\times10^{10}\\ \\mathrm{m^{-1}}$ antes de multiplicar por $c_s$',
        'Obtuvo $T_D=\\hbar\\omega_D/k_B$ en kelvin y comparó con 343 K',
        'Evaluó $\\left(T/T_D\\right)^3$ con $T=10\\ \\mathrm{K}$ sin error de potencias de diez',
        'Expresó $C_V$ como fracción de $3R$ y como valor molar en $\\mathrm{J\\,mol^{-1}K^{-1}}$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'La estimación numérica completa del modelo de Debye para un metal real: la frecuencia y temperatura de Debye del cobre con datos macroscópicos, y la capacidad calorífica de red a baja temperatura.',
        },
        {
          kind: 'knowledge',
          text: 'Las fórmulas de los literales (b) y (c); las constantes $N_A=6.022\\times10^{23}\\ \\mathrm{mol^{-1}}$, $\\hbar=1.055\\times10^{-34}\\ \\mathrm{J\\,s}$, $k_B=1.381\\times10^{-23}\\ \\mathrm{J/K}$; y la técnica de hoja de examen para raíces cúbicas: separar orden de magnitud y mantisa.',
        },
        {
          kind: 'approach',
          text: 'Primero la densidad numérica atómica del cobre desde el volumen molar; luego $\\omega_D=\\left(6\\pi^2n\\right)^{1/3}c_s$ trabajando la raíz cúbica por separado; después $T_D$; y finalmente el cociente $\\left(T/T_D\\right)^3$ a 10 K.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la densidad de átomos.**\n$$n=\\frac{N_A}{V_m}=\\frac{6.022\\times10^{23}\\ \\mathrm{mol^{-1}}}{7.1\\times10^{-6}\\ \\mathrm{m^3/mol}}\\approx8.5\\times10^{28}\\ \\mathrm{m^{-3}}.$$\n(Es la densidad electrónica típica del curso: un electrón de conducción por átomo.)\n**Paso 2 — la raíz cúbica.**\n$$6\\pi^2n=59.2\\times8.5\\times10^{28}\\approx5.0\\times10^{30}\\ \\mathrm{m^{-2}}.$$\nSu raíz cúbica: $\\left(5.0\\times10^{30}\\right)^{1/3}=\\left(5.0\\right)^{1/3}\\times10^{10}\\approx1.71\\times10^{10}\\ \\mathrm{m^{-1}}$ (pues $1.7^3\\approx4.9$).\n**Paso 3 — la frecuencia de Debye.**\n$$\\omega_D=\\left(1.71\\times10^{10}\\ \\mathrm{m^{-1}}\\right)\\left(2.5\\times10^{3}\\ \\mathrm{m/s}\\right)\\approx4.3\\times10^{13}\\ \\mathrm{rad/s}.$$\n**Paso 4 — la temperatura de Debye.**\n$$T_D=\\frac{\\hbar\\omega_D}{k_B}=\\frac{\\left(1.055\\times10^{-34}\\right)\\left(4.3\\times10^{13}\\right)}{1.381\\times10^{-23}}\\ \\mathrm{K}=\\frac{4.5\\times10^{-21}\\ \\mathrm{J}}{1.381\\times10^{-23}\\ \\mathrm{J/K}}\\approx3.3\\times10^{2}\\ \\mathrm{K}.$$\nEl valor tabulado del cobre es $T_D\\approx343\\ \\mathrm{K}$: la estimación con una sola $c_s$ promedio acierta al $5\\%$. (Las transversales y la longitudinal tienen velocidades distintas; el modelo las funde en una.)\n**Paso 5 — la capacidad calorífica a 10 K.** Con $T\\ll T_D$ vale la ley cúbica:\n$$\\frac{C_V}{3Nk_B}=\\frac{12\\pi^4}{5}\\left(\\frac{T}{T_D}\\right)^3\\times\\frac{1}{3}=\\frac{4\\pi^4}{5}\\left(\\frac{10}{330}\\right)^3.$$\n$\\left(10/330\\right)^3=\\left(3.0\\times10^{-2}\\right)^3\\approx2.8\\times10^{-5}$, y $4\\pi^4/5\\approx77.9$:\n$$\\frac{C_V}{3R}\\approx77.9\\times2.8\\times10^{-5}\\approx2.2\\times10^{-3}.$$\nPor mol: $C_V\\approx2.2\\times10^{-3}\\times24.9\\approx0.055\\ \\mathrm{J\\,mol^{-1}K^{-1}}$: la red del cobre está congelada a 10 K.',
        },
        {
          kind: 'justification',
          text: 'La raíz cúbica del Paso 2 se controla verificando hacia atrás: $\\left(1.7\\times10^{10}\\right)^3=4.9\\times10^{30}\\approx6\\pi^2n$. El Paso 4 convierte julios a kelvin entre $k_B$: es la MISMA operación que convierte $\\varepsilon_F$ en $T_F$ en el Problema 4. La comparación con 343 K es honesta: el modelo de una sola velocidad no puede esperar más que unos puntos porcentuales. En el Paso 5, aplicar la ley cúbica a $T/T_D=0.03$ está plenamente justificado (el error exponencial $e^{-33}$ es nulo a efectos prácticos).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\omega_D\\approx4.3\\times10^{13}\\ \\mathrm{rad/s}\\,}\\qquad\\boxed{\\,T_D\\approx3.3\\times10^{2}\\ \\mathrm{K}\\quad\\left(\\text{tabulado: }343\\ \\mathrm{K}\\right)\\,}$$\n$$\\boxed{\\,C_V^{\\text{red}}\\left(10\\ \\mathrm{K}\\right)\\approx2.2\\times10^{-3}\\times3R\\approx0.06\\ \\mathrm{J\\,mol^{-1}K^{-1}}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El cobre es un material «blando» desde el punto de vista de Debye: $T_D\\approx330\\ \\mathrm{K}$ cerca de la temperatura ambiente, de modo que a 300 K la red ya casi cumple Dulong y Petit, pero a 10 K está congelada a la milésima parte de $3R$. Esta ventana de bajas temperaturas es exactamente donde el término electrónico lineal del Problema 4 domina la capacidad calorífica del metal: a 10 K los fonones contribuyen $\\sim0.06$ mientras los electrones aportan $\\gamma T$ con $\\gamma\\sim10^{-3}\\ \\mathrm{J\\,mol^{-1}K^{-2}}$, es decir $\\sim0.01\\ \\mathrm{J\\,mol^{-1}K^{-1}}$: el metal a baja temperatura mide el calor de sus electrones.',
        },
      ],
      links: [
        { label: 'Nota 24 · T_D del cobre y del diamante', lessonId: 'sm-24' },
        { label: 'Nota 27 · Metales: la ventana de baja temperatura', lessonId: 'sm-27' },
      ],
    },
  ],
  commonMistakes: [
    'Normalizar con $N$ en lugar de $3N$ modos: se pierde el factor correcto de $\\omega_D$ y el $12\\pi^4/5$ no cierra',
    'Extender la integral a $\\infty$ sin decir que $T\\ll T_D$ lo justifica (el paso exige el enunciado del régimen)',
    'Confundir $T_D$ con $\\omega_D$ o dejar la respuesta en rad/s en vez de kelvin',
    'Al convertir $C_V$ de la forma $V,c_s$ a la forma $N,T_D$, sustituir $\\omega_D$ a medias y perder un $\\pi$',
    'Usar la estadística de Fermi ($+1$) para los fonones: son bosones, con el $-1$ del denominador',
  ],
  links: [
    { label: 'Nota 24 · El modelo de Debye', lessonId: 'sm-24' },
    { label: 'Nota 22 · La maquinaria fotónica reciclada', lessonId: 'sm-22' },
    { label: 'Nota 27 · C_V=γT+αT³', lessonId: 'sm-27' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 4 · Gas de Fermi (Notas 25–27)
// ─────────────────────────────────────────────────────────────────────────────

const P4: SmExamProblem = {
  id: 'p4',
  number: 4 as const,
  points: 5,
  themeLabel: 'Gas de Fermi · Metales',
  title: 'El mar de Fermi: energía, presión y calor específico electrónico',
  statement:
    'Los electrones de conducción de un metal se modelan como un gas ideal de fermiones de espín $\\tfrac12$ (degeneración de espín $g_s=2$), no relativistas, en una caja cúbica de volumen $V=L^3$ con condiciones de contorno periódicas: $\\vec k=\\left(2\\pi/L\\right)\\vec n$ con $\\vec n\\in\\mathbb{Z}^3$, y $\\varepsilon\\left(\\vec k\\right)=\\hbar^2k^2/2m_e$. El número de electrones es $N$, con densidad $n=N/V$ fija.',
  minutes: 24,
  literals: [
    {
      id: 'a',
      prompt:
        'Cada estado de una partícula ocupa una celda de volumen $\\left(2\\pi/L\\right)^3$ en el espacio $\\vec k$. Demuestre que el número de estados con $|\\vec k|\\le k_F$ es $g_sVk_F^3/6\\pi^2$ y que, llenando los estados por el principio de Pauli a $T=0$, la energía de Fermi es\n$$\\varepsilon_F=\\frac{\\hbar^2}{2m_e}\\left(\\frac{6\\pi^2}{g_s}\\,\\frac{N}{V}\\right)^{2/3}.$$',
      expected:
        '$N=g_sVk_F^3/6\\pi^2\\;\\Rightarrow\\;\\varepsilon_F=\\dfrac{\\hbar^2}{2m_e}\\left(6\\pi^2n/g_s\\right)^{2/3}$',
      criteria: [
        'Contó la esfera completa en $\\vec k$ (las $\\vec n$ pueden ser negativas con contorno periódico) y multiplicó por la celda',
        'Incluyó la degeneración de espín $g_s$ después del conteo geométrico',
        'Reconoció que a $T=0$ el llenado de Pauli satura $n_k=1$ hasta $\\varepsilon_F$',
        'Despejó $k_F$ de $N=g_sVk_F^3/6\\pi^2$ con la raíz correcta',
        'Verificó que con $g_s=2$ se reduce a $\\varepsilon_F=\\hbar^2\\left(3\\pi^2n\\right)^{2/3}/2m_e$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar los estados de una partícula dentro de la esfera de radio $k_F$ en el espacio de ondas (con espín), usar el llenado de Pauli a temperatura nula y despejar la energía de Fermi en función de la densidad.',
        },
        {
          kind: 'knowledge',
          text: 'La cuantización con contorno periódico: una celda de $\\left(2\\pi/L\\right)^3$ por estado en $\\vec k$ (Nota 26); la degeneración de espín $g_s=2s+1$; la distribución de Fermi a $T\\to0$: el escalón $\\bar n=1$ para $\\varepsilon<\\varepsilon_F$ y $0$ encima (Pauli: «llenar hasta agotar electrones»); y la definición $\\varepsilon_F=\\mu\\left(T=0\\right)$.',
        },
        {
          kind: 'approach',
          text: 'Contar primero la esfera geométrica (volumen por densidad de celdas), multiplicar por $g_s$, igualar a $N$ y despejar $k_F$; la energía de Fermi es el espectro evaluado en $k_F$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el conteo en $\\vec k$.** Con contorno periódico, $\\vec n$ recorre TODOS los enteros (positivos y negativos): el espacio $\\vec k$ se llena con una celda por estado, de volumen $\\left(2\\pi/L\\right)^3=\\left(2\\pi\\right)^3/V$. El número de celdas en la esfera de radio $k$ es\n$$\\left(\\text{volumen de la esfera}\\right)\\times\\left(\\text{densidad de celdas}\\right)=\\frac{4\\pi k^3}{3}\\cdot\\frac{V}{\\left(2\\pi\\right)^3}=\\frac{Vk^3}{6\\pi^2}.$$\n**Paso 2 — el espín.** Cada celda admite $g_s$ estados de espín ($g_s=2$ para electrones). El número de estados de una partícula con $|\\vec k|\\le k$ es\n$$g_s\\,\\frac{Vk^3}{6\\pi^2}.$$\n**Paso 3 — el llenado a $T=0$.** A temperatura nula los fermiones ocupan los estados de menor energía, uno por estado (Pauli), hasta agotarse: la distribución de Fermi se vuelve un escalón. El último estado ocupado define la superficie de Fermi, de radio $k_F$ y energía $\\varepsilon_F$. Como TODOS los estados dentro de la esfera están ocupados y NINGUNO fuera:\n$$N=g_s\\,\\frac{Vk_F^3}{6\\pi^2}.$$\n**Paso 4 — despejar.**\n$$k_F=\\left(\\frac{6\\pi^2}{g_s}\\frac{N}{V}\\right)^{1/3},$$\ny con el espectro $\\varepsilon=\\hbar^2k^2/2m_e$:\n$$\\varepsilon_F=\\frac{\\hbar^2k_F^2}{2m_e}=\\frac{\\hbar^2}{2m_e}\\left(\\frac{6\\pi^2}{g_s}\\,\\frac{N}{V}\\right)^{2/3}.$$\nCon $g_s=2$: $\\varepsilon_F=\\hbar^2\\left(3\\pi^2n\\right)^{2/3}/2m_e$. También $\\hbar k_F=\\sqrt{2m_e\\varepsilon_F}$: el momento de Fermi.',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 es el conteo moderno de la Nota 26: la esfera COMPLETA (no el octante) porque con contorno periódico las $n_i$ negativas son estados distintos; la convención de nodos de la Nota 13p daría el mismo conteo por unidad de volumen, que es lo único que sobrevive. El Paso 3 es el argumento verbal del curso: «los fermiones llenan estados de energía creciente hasta que se acaban los fermiones»; la energía del último estado es $\\varepsilon_F=\\mu\\left(0\\right)$. El despeje final usa que $\\varepsilon\\propto k^2$: la energía escala como $n^{2/3}$ porque el radio de la esfera escala como $n^{1/3}$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,N=g_s\\,\\frac{Vk_F^3}{6\\pi^2}\\,}\\qquad\\Longrightarrow\\qquad\\boxed{\\,\\varepsilon_F=\\frac{\\hbar^2}{2m_e}\\left(\\frac{6\\pi^2}{g_s}\\frac{N}{V}\\right)^{2/3}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La esfera de radio $k_F$ llena de estados es el «mar de Fermi»: los electrones de conducción no están localizados en el espacio físico, pero sí en el espacio de momentos, donde ocupan una esfera compacta. La energía de Fermi es una propiedad de la densidad: comprimir el gas (subir $n$) sube $\\varepsilon_F$ como $n^{2/3}$. A diferencia del gas clásico, esta energía y su presión existen A TEMPERATURA CERO: son la firma de la estadística de Fermi.',
        },
      ],
      links: [
        { label: 'Nota 26 · El mar de Fermi y ε_F', lessonId: 'sm-26' },
        { label: 'Nota 25 · El conteo suma → integral', lessonId: 'sm-25' },
      ],
    },
    {
      id: 'b',
      prompt:
        'Con la densidad de estados $g(\\varepsilon)=\\dfrac{g_sV}{4\\pi^2}\\left(\\dfrac{2m_e}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$, demuestre que la energía del gas a $T=0$ es\n$$U_0=\\frac{3}{5}\\,N\\varepsilon_F$$\ny que, usando la relación $PV=\\tfrac23U$ válida para partículas no relativistas, la presión de degeneración es\n$$P=\\frac{2}{5}\\,n\\,\\varepsilon_F,\\qquad n\\equiv N/V.$$',
      usesFrom: 'el llenado a $T=0$ del literal (a)',
      expected:
        '$U_0=\\int_0^{\\varepsilon_F}\\varepsilon g\\left(\\varepsilon\\right)d\\varepsilon=\\frac35N\\varepsilon_F$; $P=\\frac23\\frac{U_0}{V}=\\frac25n\\varepsilon_F$',
      criteria: [
        'Escribió $U_0=\\int_0^{\\varepsilon_F}\\varepsilon\\,g\\left(\\varepsilon\\right)d\\varepsilon$ y $N=\\int_0^{\\varepsilon_F}g\\left(\\varepsilon\\right)d\\varepsilon$',
        'Evaluó ambas integrales con $g\\propto\\varepsilon^{1/2}$: potencias $3/2$ y $5/2$',
        'Formó el cociente $U_0/N$ cancelando las constantes',
        'Aplicó $PV=\\tfrac23U$ (relación de partículas con $\\varepsilon\\propto k^2$), no $PV=U$',
        'Verificó que la presión no se anula a $T=0$: es la presión de degeneración',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Calcular la energía total del mar de Fermi a temperatura nula integrando la densidad de estados, obtener la media $\\tfrac35\\varepsilon_F$ por partícula y convertirla en la presión de degeneración.',
        },
        {
          kind: 'knowledge',
          text: 'La densidad de estados del gas 3D con espín (Notas 25 y 26); las integrales elementales de potencias $\\varepsilon^{1/2}$ y $\\varepsilon^{3/2}$; y la relación general $PV=\\tfrac23U$ para un gas de partículas con $\\varepsilon\\propto k^2$ (Notas 18p, 25 y 29), demostrable por integración por partes sobre $\\ln\\Xi$.',
        },
        {
          kind: 'approach',
          text: 'A $T=0$ el llenado es el escalón: $U_0$ y $N$ son dos integrales de la MISMA $g(\\varepsilon)$ en el mismo intervalo $\\left[0,\\varepsilon_F\\right]$; su cociente da la energía media sin calcular constantes. La presión sale de $PV=\\tfrac23U_0$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — las dos integrales del escalón.** Con $\\bar n=1$ dentro del mar y $0$ fuera:\n$$N=\\int_0^{\\varepsilon_F}g\\left(\\varepsilon\\right)d\\varepsilon=\\frac{g_sV}{4\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2}\\int_0^{\\varepsilon_F}\\varepsilon^{1/2}d\\varepsilon=C\\,\\frac{2}{3}\\,\\varepsilon_F^{3/2},$$\n$$U_0=\\int_0^{\\varepsilon_F}\\varepsilon\\,g\\left(\\varepsilon\\right)d\\varepsilon=C\\int_0^{\\varepsilon_F}\\varepsilon^{3/2}d\\varepsilon=C\\,\\frac{2}{5}\\,\\varepsilon_F^{5/2},$$\ncon $C=\\dfrac{g_sV}{4\\pi^2}\\left(\\dfrac{2m_e}{\\hbar^2}\\right)^{3/2}$.\n**Paso 2 — el cociente.** Las constantes $C$ cancelan:\n$$\\frac{U_0}{N}=\\frac{\\frac{2}{5}\\varepsilon_F^{5/2}}{\\frac{2}{3}\\varepsilon_F^{3/2}}=\\frac{3}{5}\\,\\varepsilon_F\\qquad\\Longrightarrow\\qquad U_0=\\frac{3}{5}N\\varepsilon_F.$$\n**Paso 3 — la presión.** Para un gas de partículas no relativistas la energía cinética satisface $PV=\\tfrac23U$ (misma integración por partes que en el gas de Bose de la Nota 29; la estadística no importa, solo $\\varepsilon\\propto k^2$). Entonces\n$$P=\\frac{2}{3}\\frac{U_0}{V}=\\frac{2}{3}\\cdot\\frac{3}{5}\\frac{N}{V}\\varepsilon_F=\\frac{2}{5}\\,n\\,\\varepsilon_F.$$',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 usa el escalón de Fermi del literal (a): integrar $g$ contra $\\bar n=1$ es integrar en $\\left[0,\\varepsilon_F\\right]$. El cociente del Paso 2 es exacto: no se descarta ninguna constante, se cancelan; ese es el origen robusto del $3/5$ (y de su generalización $d/\\left(d+2\\right)$ en $d$ dimensiones). El Paso 3 aplica una identidad cinemática: para $\\varepsilon=p^2/2m$, el momento transferido a las paredes da $P=\\tfrac13n\\langle pv\\rangle$ con $pv=2\\varepsilon$; de ahí $PV=\\tfrac23U$ PARA CUALQUIER estadística. Nótese el contraste con los fotones del Problema 2: allí $pv=\\varepsilon$ y el coeficiente era $1/3$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,U_0=\\frac{3}{5}\\,N\\varepsilon_F\\,}\\qquad\\qquad\\boxed{\\,P=\\frac{2}{5}\\,n\\,\\varepsilon_F\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La media $\\tfrac35\\varepsilon_F$ (no $\\tfrac32k_BT$) es la energía por partícula del gas degenerado: el promedio sobre el mar, dominado por los estados bajos y densamente ocupados. Y la presión $\\tfrac25n\\varepsilon_F$ NO SE ANULA a $T=0$: es la presión de degeneración, pura estadística de Pauli, la que sostiene a las enanas blancas contra la gravedad. Cuanto más se comprime el gas, más sube $\\varepsilon_F\\propto n^{2/3}$ y más crece $P\\propto n^{5/3}$ sin subir un grado la temperatura.',
        },
      ],
      links: [
        { label: 'Nota 26 · Ē=3/5·Nε_F a T=0', lessonId: 'sm-26' },
        { label: 'Nota 29 · pV=(2/3)E (la identidad cinemática)', lessonId: 'sm-29' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Componente numérica. Para un metal con $n=8\\times10^{28}\\ \\mathrm{m^{-3}}$, evalue $\\varepsilon_F$ en electronvoltios, la temperatura de Fermi $T_F=\\varepsilon_F/k_B$ y la longitud de onda de Fermi $\\lambda_F=2\\pi/k_F$. Compare $\\lambda_F$ con el espaciado interatómico (estime $n^{-1/3}$) y concluya sobre el régimen del gas a $300\\ \\mathrm{K}$.',
      usesFrom: 'las fórmulas de $\\varepsilon_F$ y $k_F$ del literal (a)',
      expected:
        '$\\varepsilon_F\\approx6.8\\ \\mathrm{eV}$, $T_F\\approx7.9\\times10^{4}\\ \\mathrm{K}$, $\\lambda_F\\approx4.7$ Å; $T/T_F\\approx4\\times10^{-3}$ a 300 K: gas profundamente degenerado',
      criteria: [
        'Evaluó $k_F=\\left(3\\pi^2n\\right)^{1/3}\\approx1.3\\times10^{10}\\ \\mathrm{m^{-1}}$ con la raíz cúbica bien hecha',
        'Calculó $\\varepsilon_F=\\hbar^2k_F^2/2m_e$ en julios y convirtió a eV dividiendo entre $1.602\\times10^{-19}$',
        'Obtuvo $T_F\\sim8\\times10^{4}\\ \\mathrm{K}$ (orden de magnitud correcto)',
        'Calculó $\\lambda_F=2\\pi/k_F$ y $n^{-1/3}$ y los comparó (mismo orden: ondas que se solapan)',
        'Concluyó que a 300 K el gas es cuántico porque $T/T_F\\sim10^{-3}$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'La caracterización numérica del gas de electrones de un metal típico: energía y temperatura de Fermi, longitud de onda de Fermi contra espaciado atómico, y el diagnóstico del régimen a temperatura ambiente.',
        },
        {
          kind: 'knowledge',
          text: 'Las fórmulas de los literales (a) y (b) con $g_s=2$; las constantes $m_e=9.109\\times10^{-31}\\ \\mathrm{kg}$, $\\hbar=1.055\\times10^{-34}\\ \\mathrm{J\\,s}$, $1\\ \\mathrm{eV}=1.602\\times10^{-19}\\ \\mathrm{J}$; y el criterio de degeneración: el gas es cuántico cuando $T\\ll T_F$, o equivalentemente cuando $\\lambda_F$ es comparable al espaciado entre partículas.',
        },
        {
          kind: 'approach',
          text: 'Primero $k_F$ (la raíz cúbica de $3\\pi^2n$), de ahí $\\varepsilon_F$ por el espectro y la conversión a eV, luego $T_F$ dividiendo entre $k_B$, y $\\lambda_F$ por definición. El espaciado $n^{-1/3}$ cierra el diagnóstico.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el radio de Fermi.** Con $g_s=2$, $k_F=\\left(3\\pi^2n\\right)^{1/3}$:\n$$3\\pi^2n=29.6\\times8\\times10^{28}=2.37\\times10^{30}\\ \\mathrm{m^{-2}},$$\n$$k_F=\\left(2.37\\times10^{30}\\right)^{1/3}=\\left(2.37\\right)^{1/3}\\times10^{10}\\approx1.33\\times10^{10}\\ \\mathrm{m^{-1}}$$\n(pues $1.33^3\\approx2.35$).\n**Paso 2 — la energía de Fermi.**\n$$\\varepsilon_F=\\frac{\\hbar^2k_F^2}{2m_e}=\\frac{\\left(1.055\\times10^{-34}\\right)^2\\left(1.33\\times10^{10}\\right)^2}{2\\left(9.109\\times10^{-31}\\right)}\\ \\mathrm{J}.$$\nNumerador: $\\left(1.113\\times10^{-68}\\right)\\left(1.77\\times10^{20}\\right)=1.97\\times10^{-48}$; denominador: $1.82\\times10^{-30}$:\n$$\\varepsilon_F\\approx1.08\\times10^{-18}\\ \\mathrm{J}=\\frac{1.08\\times10^{-18}}{1.602\\times10^{-19}}\\ \\mathrm{eV}\\approx6.8\\ \\mathrm{eV}.$$\nEstá en pleno rango de los metales del curso (Cu: 7 eV; Ag, Au: 5–6 eV).\n**Paso 3 — la temperatura de Fermi.**\n$$T_F=\\frac{\\varepsilon_F}{k_B}=\\frac{1.08\\times10^{-18}\\ \\mathrm{J}}{1.381\\times10^{-23}\\ \\mathrm{J/K}}\\approx7.9\\times10^{4}\\ \\mathrm{K}.$$\n**Paso 4 — la longitud de onda de Fermi y el espaciado.**\n$$\\lambda_F=\\frac{2\\pi}{k_F}=\\frac{6.28}{1.33\\times10^{10}}\\approx4.7\\times10^{-10}\\ \\mathrm{m}=4.7\\ \\text{Å},$$\n$$n^{-1/3}=\\left(8\\times10^{28}\\right)^{-1/3}=\\frac{1}{4.3\\times10^{9}}\\approx2.3\\times10^{-10}\\ \\mathrm{m}=2.3\\ \\text{Å}.$$\nSon del mismo orden: las longitudes de onda de los electrones más energéticos SE SOLAPAN con sus vecinas. El gas no puede ser clásico.\n**Paso 5 — diagnóstico a 300 K.**\n$$\\frac{T}{T_F}=\\frac{300}{79000}\\approx3.8\\times10^{-3}.$$\nA temperatura ambiente el gas electrónico está a cuatro milésimas de su temperatura de Fermi: profundamente degenerado. La equipartición clásica ($\\tfrac32Nk_BT$) sobreestima su energía en un factor $\\sim\\varepsilon_F/\\left(\\tfrac32k_BT\\right)\\approx170$.',
        },
        {
          kind: 'justification',
          text: 'Cada paso se controla por órdenes de magnitud: $k_F\\sim10^{10}\\ \\mathrm{m^{-1}}$ es la inversa de un ångstrom, como debe ser si los electrones caben en la red; $\\varepsilon_F$ en eV cae en la banda típica de metales (5–10 eV, el ancla del curso); y $T_F\\sim10^5\\ \\mathrm{K}$ explica por qué nadie ha «visto» un gas electrónico clásico: fundiría el metal antes. La comparación $\\lambda_F$ contra $n^{-1/3}$ es el criterio físico de solapamiento: cuando las ondas de de Broglie se tocan, la simetría cuántica deja de ser un matiz y pasa a definir la termodinámica.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\varepsilon_F\\approx6.8\\ \\mathrm{eV}\\,}\\qquad\\boxed{\\,T_F\\approx7.9\\times10^{4}\\ \\mathrm{K}\\,}\\qquad\\boxed{\\,\\lambda_F\\approx4.7\\ \\text{Å}\\;\\text{vs}\\;n^{-1/3}\\approx2.3\\ \\text{Å}\\,}$$\nA 300 K: $T/T_F\\approx4\\times10^{-3}$, gas profundamente degenerado.',
        },
        {
          kind: 'interpretation',
          text: 'Los tres números cuentan la misma historia. $\\varepsilon_F\\approx7\\ \\mathrm{eV}$ es la energía cinética que Pauli OBLIGA a tener a los electrones aunque el metal esté al cero absoluto. $T_F\\approx8\\times10^{4}\\ \\mathrm{K}$ dice que para «clasificar» este gas habría que calentarlo cien veces más que su punto de fusión: en toda su vida útil el metal electrónico es un gas cuántico. Y $\\lambda_F$ comparable al espaciado confirma el mecanismo: ondas que se solapan no pueden ignorarse mutuamente; para fermiones, ignorarse es imposible incluso sin solaparse.',
        },
      ],
      links: [
        { label: 'Nota 26 · T_F y los metales del curso', lessonId: 'sm-26' },
        { label: 'Nota 27 · El régimen T≪T_F', lessonId: 'sm-27' },
      ],
    },
    {
      id: 'd',
      prompt:
        'A baja temperatura, solo los electrones en una franja de ancho $\\sim k_BT$ bajo la superficie de Fermi pueden excitarse. Con este argumento, justifique que $C_V\\propto g\\left(\\varepsilon_F\\right)k_B^2T$ y escriba el resultado exacto que produce la expansión de Sommerfeld,\n$$C_V=\\frac{\\pi^{2}}{2}\\,Nk_B\\,\\frac{T}{T_F}.$$\nEnuncie la ley experimental de los metales a baja temperatura, $C_V=\\gamma T+\\alpha T^3$, identifique el origen microscópico de cada coeficiente y evalue la contribución electrónica a $300\\ \\mathrm{K}$ como fracción del valor clásico $\\tfrac32Nk_B$.',
      usesFrom: 'el $T_F\\approx8\\times10^{4}\\ \\mathrm{K}$ del literal (c)',
      expected:
        '$\\gamma$: electrones ($C_V=\\frac{\\pi^2}{2}Nk_BT/T_F$); $\\alpha$: fonones de Debye; a 300 K, $C_V^{el}\\approx0.019\\,Nk_B\\approx1.2\\%$ de $\\tfrac32Nk_B$',
      criteria: [
        'Argumentó que Pauli bloquea las excitaciones profundas: solo la franja $\\sim k_BT$ responde',
        'Estimó $n_{\\text{activos}}\\sim g\\left(\\varepsilon_F\\right)k_BT$ y la energía $\\sim k_BT$ por partícula activa',
        'Obtuvo $C_V\\sim k_B^2g\\left(\\varepsilon_F\\right)T$ (el orden de magnitud correcto, lineal en $T$)',
        'Escribió el resultado exacto de Sommerfeld y la síntesis $\\gamma T+\\alpha T^3$ con el origen de cada término',
        'Evaluó $\\left(\\pi^2/2\\right)\\left(300/79000\\right)\\approx0.019$ y lo comparó con $3/2$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Justificar con el argumento de la franja de Fermi por qué el calor específico electrónico es lineal en $T$ y proporcional a $g\\left(\\varepsilon_F\\right)$, enunciar el resultado exacto de Sommerfeld, y armar la síntesis experimental $\\gamma T+\\alpha T^3$ con su evaluación numérica.',
        },
        {
          kind: 'knowledge',
          text: 'El bloqueo de Pauli: los estados bajo el mar están llenos y no pueden absorber energía sin violar la exclusión; la densidad de estados $g\\left(\\varepsilon_F\\right)$ de los literales anteriores; el resultado exacto $C_V=\\left(\\pi^2/2\\right)Nk_B T/T_F$ de la expansión de Sommerfeld (Nota 27); y la síntesis de metales: electrones ($\\gamma T$) más fonones de Debye ($\\alpha T^3$).',
        },
        {
          kind: 'approach',
          text: 'Contar los electrones que el campo térmico puede promover: los que viven a menos de $\\sim k_BT$ de la superficie. Cada uno lleva $\\sim k_BT$. El producto crece como $T^2$ y su derivada como $T$: esa es la linealidad. Después se escribe el resultado exacto (que fija la constante $\\pi^2/2$) y se suman los fonones del Problema 3.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el bloqueo de Pauli.** A $T\\ll T_F$ la distribución de Fermi difiere del escalón solo en una franja de ancho $\\sim k_BT$ alrededor de $\\varepsilon_F$: debajo del mar todo está lleno (promover un electrón profundo exigiría un destino vacío, y no lo hay hasta la superficie), y encima del mar todo está vacío. Solo esa franja participa en el intercambio térmico.\n**Paso 2 — la estimación de la franja.** Número de electrones activos: los estados disponibles en la franja,\n$$n_{\\text{act}}\\sim g\\left(\\varepsilon_F\\right)\\,k_BT.$$\nCada uno gana una energía del orden de $k_BT$:\n$$U_{\\text{term}}\\sim g\\left(\\varepsilon_F\\right)\\left(k_BT\\right)^2.$$\n**Paso 3 — la linealidad.**\n$$C_V^{el}\\sim\\frac{\\partial U_{\\text{term}}}{\\partial T}\\sim 2\\,k_B^{2}\\,g\\left(\\varepsilon_F\\right)\\,T.$$\nLa dependencia crucial es $C_V\\propto T$ con prefactor $g\\left(\\varepsilon_F\\right)$: la capacidad calorífica mide la densidad de estados EN LA SUPERFICIE de Fermi. La estimación da la estructura; la constante exacta la produce la expansión de Sommerfeld (el cálculo riguroso de las Notas 26–27, que desarrolla el otro simulacro):\n$$C_V^{el}=\\frac{\\pi^{2}}{2}\\,Nk_B\\,\\frac{T}{T_F},$$\nque en términos de $g\\left(\\varepsilon_F\\right)$ (con $N=\\tfrac23g\\left(\\varepsilon_F\\right)\\varepsilon_F$) es $\\tfrac{\\pi^2}{3}g\\left(\\varepsilon_F\\right)k_B^2T$: el mismo orden que la estimación, con la constante correcta.\n**Paso 4 — la síntesis del metal.** El metal lleva dos gases: electrones (este problema) y fonones (Problema 3). A baja temperatura:\n$$C_V=\\gamma T+\\alpha T^3,\\qquad\\gamma=\\frac{\\pi^2}{2}\\frac{Nk_B}{T_F}\\;\\left(\\text{electrones}\\right),\\qquad\\alpha=\\frac{12\\pi^4}{5}\\frac{Nk_B}{T_D^3}\\;\\left(\\text{fonones}\\right).$$\nLa gráfica experimental $C_V/T$ contra $T^2$ es una recta con ordenada $\\gamma$ y pendiente $\\alpha$: así se miden ambas piezas.\n**Paso 5 — números a 300 K.** Con $T_F=7.9\\times10^{4}\\ \\mathrm{K}$:\n$$\\frac{C_V^{el}}{Nk_B}=\\frac{\\pi^2}{2}\\times\\frac{300}{79000}=4.93\\times3.8\\times10^{-3}\\approx0.019.$$\nEl valor clásico sería $\\tfrac32=1.5$: la corrección cuántica reduce el calor específico electrónico a\n$$\\frac{0.019}{1.5}\\approx1.3\\times10^{-2},$$\nes decir, al $\\sim1\\%$. De cada $\\sim T_F/T\\sim260$ electrones, solo uno participa.',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 es el corazón físico: la derivada térmica de la distribución de Fermi es un kernel picado en $\\varepsilon_F$ de ancho $k_BT$ (el kernel en $\\cosh^2$ de la Nota 26); todo lo demás es contar. La estimación del Paso 2 NO pretende la constante exacta: su valor es entregar la estructura $g\\left(\\varepsilon_F\\right)k_B^2T$; el rigor lo aporta Sommerfeld, cuyo resultado se cita como dado (en este simulacro el literal pide la ruta heurística, que es la de clase). El Paso 4 conecta con el Problema 3: las dos piezas son aditivas porque los gases son independientes a este nivel.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,C_V^{el}=\\frac{\\pi^{2}}{2}\\,Nk_B\\,\\frac{T}{T_F}=\\frac{\\pi^2}{3}g\\left(\\varepsilon_F\\right)k_B^2T\\,}$$\n$$\\boxed{\\,C_V=\\gamma T+\\alpha T^3\\;\\left(\\gamma\\to\\text{electrones},\\;\\alpha\\to\\text{fonones}\\right)\\,}\\qquad\\boxed{\\,\\frac{C_V^{el}\\left(300\\ \\mathrm{K}\\right)}{\\frac32Nk_B}\\approx1\\%\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El resultado resuelve un problema histórico: el gas electrónico clásico predecía $\\tfrac32Nk_B$ de calor específico, y los metales medían mucho menos. Pauli lo explica: el mar profundo está congelado por la exclusión, y solo la fracción $\\sim T/T_F$ responde. Por eso la pieza electrónica es una corrección del uno por ciento a temperatura ambiente y una DOMINANTE por debajo de unos pocos kelvin, donde el $T^3$ fonónico se apaga más rápido que el $\\gamma T$: la medición de $\\gamma$ (y con ella de $g\\left(\\varepsilon_F\\right)$) es la prueba experimental del mar de Fermi.',
        },
      ],
      links: [
        { label: 'Nota 27 · Sommerfeld y γT+αT³', lessonId: 'sm-27' },
        { label: 'Nota 26 · El kernel de la franja de Fermi', lessonId: 'sm-26' },
      ],
    },
  ],
  commonMistakes: [
    'Olvidar $g_s=2$, o contarlo dos veces: una en el conteo de la esfera y otra en $g\\left(\\varepsilon\\right)$',
    'Aplicar equipartición ($\\tfrac32Nk_BT$) o $U_0=\\tfrac32N\\varepsilon_F$ al gas degenerado: la media a $T=0$ es $\\tfrac35\\varepsilon_F$',
    'Derivar la presión con $PV=U$ en vez de $PV=\\tfrac23U$ y obtener $P=\\tfrac35n\\varepsilon_F$',
    'Concluir que a 300 K el gas electrónico es clásico «porque 300 K es mucho»: lo relevante es $T/T_F\\sim10^{-3}$, no el valor absoluto',
    'Al convertir $\\varepsilon_F$ a eV, multiplicar en vez de dividir entre $1.602\\times10^{-19}$, o hacerlo dos veces',
  ],
  links: [
    { label: 'Nota 26 · The Ideal Fermi Gas', lessonId: 'sm-26' },
    { label: 'Nota 27 · Heat Capacity of Metals', lessonId: 'sm-27' },
    { label: 'Nota 25 · Distribuciones y DOS', lessonId: 'sm-25' },
  ],
}

export const SIM_3: SmMockExam = {
  id: 'sim-3',
  label: 'Simulacro 3',
  subtitle: 'Aplicaciones cuánticas: cristales, fotones y el mar de Fermi',
  scope: 'U4 · Notas 20–27: del cristal de Einstein a los metales',
  focus: [
    'La maquinaria canónica aplicada a sólidos: Einstein y Debye',
    'El gas de fotones como gas de Bose con potencial químico nulo',
    'Las distribuciones de ocupación y la densidad de estados',
    'El gas de Fermi degenerado y la capacidad calorífica de los metales',
  ],
  suggestedMinutes: 90,
  points: 20,
  instructions: [
    'Cuatro problemas · 5 puntos cada uno · 20 puntos en total · 90 minutos (aprox. 22 minutos por problema).',
    'Muestre todo el procedimiento: un resultado sin derivación no recibe crédito completo.',
    'Cuando el enunciado diga «demuestre que», el resultado final está dado: lo que se evalúa es la ruta completa desde la función de partición o el modelo correcto.',
    'Los literales están encadenados: si un resultado no le sale, úselo simbólicamente para continuar con los siguientes.',
    'Constantes del curso: $k_B=1.381\\times10^{-23}\\ \\mathrm{J/K}$, $\\hbar=1.055\\times10^{-34}\\ \\mathrm{J\\cdot s}$, $h=6.626\\times10^{-34}\\ \\mathrm{J\\cdot s}$, $c=3.00\\times10^{8}\\ \\mathrm{m/s}$, $m_e=9.109\\times10^{-31}\\ \\mathrm{kg}$, $1\\ \\mathrm{eV}=1.602\\times10^{-19}\\ \\mathrm{J}$, $N_A=6.022\\times10^{23}\\ \\mathrm{mol^{-1}}$, $R=8.314\\ \\mathrm{J\\,mol^{-1}K^{-1}}$.',
    'Las constantes especiales del curso son material de examen: use de memoria $\\zeta(3/2)=2.612$, $\\zeta(4)=\\pi^4/90$ y las temperaturas $\\theta_E$, $T_D$, $T_F$ según se definan en cada problema. El cálculo numérico se hace «en hoja de examen»: dos cifras significativas y órdenes de magnitud bien controlados.',
  ],
  problems: [P1, P2, P3, P4],
}
