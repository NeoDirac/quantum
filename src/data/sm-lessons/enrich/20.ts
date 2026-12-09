// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 20 «Einstein's Model Heat Capacity Crystal»
// (clase manuscrita sin fecha visible; 6 págs., dos temas).
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/20.ts, sm-20) en index.ts. La base
// ya trae viñeta, montaje, derivación guiada, resultados clave, escalera de
// pistas y preguntas de examen — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 20 del
// profesor (6 págs.), analizada en notes/NOTA_20.md. Los ejemplos 1–3
// desarrollan el conteo numérico de la q_ho, la lectura-cálculo de la
// gráfica del diamante y la q_elec(H) del propio apunte (ejercicios
// representativos 1, 3 y 4 de la sección F); el ejercicio 4 es el análogo
// electrónico de dos niveles pedido por la orientación (F.5) — marcado como
// complemento. Nada se inventa fuera de esa fuente.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_20: SmLessonEnrichment = {
  objectives: [
    'Construir la función de partición del oscilador armónico cuántico con la serie geométrica y ensamblar la $Q=q^{3N}$ del cristal, justificando por qué NO se divide por $N!$ (sitios distinguibles frente a partículas intercambiables).',
    'Derivar $U$ con sus dos piezas (punto cero + térmica) y la fórmula de Einstein para $C_V$ con toda el álgebra: cadena $\\beta\\leftrightarrow T$, regla del cociente y simplificación.',
    'Analizar los dos límites — Dulong–Petit a $T$ alta (equipartición clásica) y congelamiento exponencial a $T$ baja (tercera ley) — y ubicar a un material concreto en esa escalera mediante su temperatura de Einstein $\\theta_E=h\\nu/k$.',
    'Manejar la distinción estado/nivel y la degeneración $g=2J+1$ para construir $q_{\\text{elec}}$ desde tablas espectroscópicas (Moore), decidiendo cuándo truncar la suma.',
    'Valorar el carácter semiempírico del modelo: qué predice (la forma de $C_V(T)$) y qué ajusta (la $\\omega$ de cada material) — el patrón de la primera validación experimental del curso.',
  ],

  examples: [
    {
      id: 'ex20-1',
      title: 'La q del oscilador contra la suma parcial: cuánto congela',
      source: 'professor',
      statement:
        'Verifique numéricamente (ejercicio representativo de la nota) que $q_{h.o.}=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}$ reproduce la suma directa $\\sum_{n=0}^{\\infty}e^{-\\beta(n+1/2)\\hbar\\omega}$ para el diamante ($\\theta_E=h\\nu/k=1320$ K) a 300 K, 1000 K y 2000 K, y cuente cuántos términos hacen falta en cada caso.',
      solution: [
        '**La escala.** Con $x=\\frac{\\theta_E}{T}$, la serie es $e^{-x/2}\\left(1+e^{-x}+e^{-2x}+\\cdots\\right)$ — la razón es $e^{-x}$: a 300 K, $x=4.40$ y $e^{-x}=0.0123$; a 1000 K, $x=1.32$, $e^{-x}=0.267$; a 2000 K, $x=0.66$, $e^{-x}=0.517$.',
        '**300 K (congelado).** Suma parcial: $1+0.0123+0.00015+\\cdots=1.01246$; forma cerrada: $\\frac1{1-0.0123}=1.01246$ ✓ — con DOS términos coincide hasta la quinta cifra: el oscilador vive en su fundamental con un 1.2 % en el primero excitado.',
        '**1000 K (despertando).** $1+0.267+0.0713+0.0191+0.0051+\\cdots$ — las sumas parciales: 1, 1.267, 1.338, 1.358, 1.363…; la forma cerrada: $\\frac1{0.733}=1.364$ ✓ — ya hacen falta 5–6 términos: el modo se está encendiendo ($C_V$ sube por $\\frac{\\Theta_E}{T}\\sim1$).',
        '**2000 K (semi-clásico).** $1+0.517+0.267+0.138+0.071+0.037+\\cdots$ converge lento: la forma cerrada $\\frac1{0.483}=2.07$ — a 10+ términos. La lección de la convergencia: el número de términos significativos de la serie ES el número de niveles poblados — el congelamiento visto desde la $q$.',
      ],
      result: 'q_{h.o.}=e^{-x/2}\\sum_{n=0}^{\\infty}e^{-nx}=\\frac{e^{-x/2}}{1-e^{-x}},\\qquad x=\\frac{\\theta_E}{T};\\ \\text{diamante a 300 K: }e^{-x}=0.0123\\ (\\text{congelado})',
    },
    {
      id: 'ex20-2',
      title: 'El diamante en números: θ_E, el 90 % de 3R y el calor a 300 K',
      source: 'professor',
      statement:
        'La lectura-cálculo de la gráfica de la pág. 4 (ejercicio representativo de la nota): con $\\nu=2.75\\times10^{13}$ s⁻¹, calcule (a) la temperatura de Einstein del diamante y la longitud de onda del apunte; (b) la temperatura a la que $C_V$ alcanza el 90 % de $3R$; (c) $C_V$ a 300 K y 1000 K.',
      solution: [
        '**(a) La escala del material.** $\\theta_E=\\frac{h\\nu}{k}=\\frac{6.626\\times10^{-34}\\times2.75\\times10^{13}}{1.381\\times10^{-23}}=1320$ K — el mismo número del Example 17-3 de la Nota 18a; y $\\lambda=\\frac c\\nu=\\frac{3\\times10^{10}}{2.75\\times10^{13}}=1.09\\times10^{-3}$ cm, la longitud tangible del apunte. La escala horizontal de la gráfica (500–2000 K) es $\\theta_E/2.6$ a $1.5\\theta_E$: la ventana donde el diamante asciende hacia Dulong–Petit.',
        '**(b) El 90 %.** $\\frac{C_V}{3R}=x^2\\frac{e^{-x}}{(1-e^{-x})^2}=0.9$ se resuelve probando: $x=1.0$ da 0.92; $x=1.2$ da 0.887; $x=1.15$ da 0.90 ⇒ $T=\\frac{\\theta_E}{1.15}\\approx1150$ K. La gráfica del apunte muestra los puntos acercándose a la asíntota exactamente en ese rango — la lectura hecha cálculo.',
        '**(c) El calor a dos temperaturas.** A 300 K ($x=4.40$): $\\frac{C_V}{3R}=\\frac{19.4\\times0.0123}{(0.9877)^2}=0.244$ ⇒ $C_V=6.1$ J·K⁻¹·mol⁻¹ — el diamante «frío» de los libros. A 1000 K ($x=1.32$): $\\frac{C_V}{3R}=\\frac{1.74\\times0.267}{(0.733)^2}=0.867$ ⇒ $C_V=21.6$ J·K⁻¹·mol⁻¹, ya rozando el 87 % del límite. La fórmula de Einstein con UN parámetro cubre todo el rango de la gráfica experimental.',
      ],
      result: '\\theta_E=1320\\ \\mathrm K,\\qquad C_V(300\\ \\mathrm K)=6.1\\ \\mathrm{J\\,K^{-1}mol^{-1}},\\qquad C_V(1000\\ \\mathrm K)=21.6\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\ (\\to3R=24.9)',
    },
    {
      id: 'ex20-3',
      title: 'q_elec(H) desde la tabla de Moore: cuándo truncar',
      source: 'professor',
      statement:
        'El ejemplo del apunte (pág. 6), completado: construya $q_{\\text{elec}}(H)$ con la tabla de niveles del hidrógeno ($g=2,2,2,4$ a 82258.907, 82258.942, 82259.272 cm⁻¹ — el apunte escribe el tercer exponente 85129.242, errata registrada) y decida a qué temperaturas los términos excitados son despreciables.',
      solution: [
        '**La construcción.** Con el cero en el fundamental: $q_{\\text{elec}}(H)=2+2e^{-\\beta\\epsilon_1}+2e^{-\\beta\\epsilon_2}+4e^{-\\beta\\epsilon_3}+\\cdots$, con las energías en cm⁻¹ — para usar $\\beta=1/kT$ hay que convertir: $1\\ \\mathrm{cm^{-1}}=1.986\\times10^{-23}$ J, o equivalentemente $\\beta\\epsilon=\\frac{\\epsilon/(0.695\\ \\mathrm{cm^{-1}K^{-1}})}{T}$.',
        '**La escala electrónica.** $\\epsilon/0.695=82258.9/0.695=118\\,400$ K: $\\beta\\epsilon=\\frac{118\\,400\\ \\mathrm K}{T}$. A 300 K: $e^{-395}$ — un cero con 171 dígitos; incluso a 10 000 K: $e^{-11.8}=7.5\\times10^{-6}$, fracción excitada $\\sim1.5\\times10^{-5}$. **El H electrónico está congelado hasta temperaturas de arco.**',
        '**La conclusión práctica.** $q_{\\text{elec}}(H)\\approx g_{e_1}=2$ para todo propósito terrestre: truncar en el fundamental es legítimo cuando $\\frac{\\epsilon_{e_2}}{k}\\gg T$ — exactamente la cuenta del Example 18-1 de la 18p, donde el flúor (581 K de escala) es la excepción que exige dos términos. La misma maquinaria, dos materiales, dos veredictos.',
      ],
      result: 'q_{\\text{elec}}(H)=2+2e^{-118400/T\\ \\mathrm K}+\\cdots\\approx2\\quad(T\\ll10^4\\ \\mathrm K)',
    },
  ],

  exercises: [
    {
      id: 'ej20-1',
      title: '¿Quién divide por N! y quién no?',
      source: 'professor',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El gas ideal de la Nota 19 usa $Q=q^N/N!$; el cristal de esta nota usa $Q=q^{3N}$ sin $N!$. (a) Explique la diferencia física con la frase del profesor («Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!»). (b) ¿Qué le pasaría a la entropía del cristal si se dividiera por $N!$? (c) Dé el criterio general para decidir.',
      hint: 'Pregúntate: ¿intercambiar dos «individuos» del sistema produce un estado nuevo o el mismo estado?',
      solution: [
        '**(a)** En el gas, los átomos son intercambiables Y idénticos: permutar dos átomos no crea un microestado nuevo — hay que dividir el conteo etiquetado por $N!$ (con el criterio niveles ≫ N). En el cristal, cada átomo está CLAVADO en su sitio: «el átomo del sitio k» es una etiqueta física permanente — el intercambio ni siquiera es una operación disponible. Con etiquetas reales, $Q=q^{3N}$ limpio.',
        '**(b)** Dividir por $N!$ restaría $k\\ln N!\\approx kN(\\ln N-1)$ a la entropía — un daño no extensivo (restaría más que proporcionalmente al crecer $N$) y absurdo: la corrección corrige estados que el cristal no tiene. La $S$ de un sólido de red fija no lleva el pariente de Gibbs.',
        '**(c)** El criterio: identificar a los individuos distinguibles del sistema y contar sobre ellos. Partículas idénticas intercambiables (gas, líquido) ⇒ $1/N!$; individuos localizados en sitios (cristal, impurezas, moléculas adsorbidas en sitios distintos) ⇒ nada; orientaciones moleculares indistinguibles (18p) ⇒ $1/\\sigma$. El $N!$ es una pregunta de conteo, no un adorno formal.',
      ],
    },
    {
      id: 'ej20-2',
      title: 'La curva genérica: C_V/R contra kT/ħω',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Reproduzca el cálculo completo de la nota en versión genérica (ejercicio representativo 2): desde $Q=\\left(\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}\\right)^{3N}$ derive $U(T)$ y $C_V(T)$, escriba $\\frac{C_V}{3R}$ como función de $u=\\frac{kT}{\\hbar\\omega}$ y verifique los valores de la función en $u=0.5$, $1$ y $\\infty$.',
      hint: 'C_V = 3R·x²e^x/(e^x−1)² con x = 1/u; los límites son el banco de control.',
      solution: [
        '**U.** $\\ln Q=-\\frac{3N\\beta\\hbar\\omega}{2}-3N\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)$; derivando contra $\\beta$ con el signo: $U=\\frac{3N\\hbar\\omega}2+\\frac{3N\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}=\\frac{3N\\hbar\\omega}2+\\frac{3N\\hbar\\omega}{e^{\\hbar\\omega/kT}-1}$ — pedestal + térmica (la forma del apunte es la primera; la segunda muestra el límite $T\\to\\infty$: $U_{\\text{t}}\\to3NkT$, equipartición).',
        '**C_V.** Con $x=\\frac{\\hbar\\omega}{kT}=\\frac1u$: $C_V=\\frac{\\partial U}{\\partial T}=3Nk\\,x^2\\frac{e^x}{(e^x-1)^2}$ — para un mol, $C_V=3R\\,x^2\\frac{e^{-x}}{(1-e^{-x})^2}$, la fórmula de Einstein. La curva completa contra $u$: crece desde 0, pasa por $3R\\cdot0.31$ en $u=0.5$... comprobando abajo.',
        '**Los tres valores.** $u=0.5$ ($x=2$): $\\frac{C_V}{3R}=\\frac{4\\times e^{-2}}{(1-e^{-2})^2}=\\frac{4\\times0.1353}{(0.8647)^2}=\\frac{0.541}{0.748}=0.72$. $u=1$ ($x=1$): $\\frac{1\\times0.3679}{(0.6321)^2}=\\frac{0.3679}{0.3996}=0.92$. $u\\to\\infty$ ($x\\to0$): $\\to1$ (Dulong–Petit) ✓. La curva genérica ES la gráfica del diamante con el eje reescalado por $\\theta_E$ — cualquier material Einstein colapsa sobre ella.',
      ],
    },
    {
      id: 'ej20-3',
      title: 'El punto cero en kilojulios: el pedestal del diamante',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Complemento cuantitativo: para el diamante ($\\theta_E=1320$ K), calcule por mol (a) la energía de punto cero $\\frac32R\\theta_E$; (b) la energía térmica a 300 K y a 1000 K; (c) la fracción de la energía total que es térmica en cada caso — y comente por qué los calorímetros no ven el pedestal.',
      hint: 'U_térmica = 3Rθ_E/(e^{θ_E/T} − 1); el punto cero es 3Rθ_E/2.',
      solution: [
        '**(a)** $U_0=\\frac32R\\theta_E=\\frac32(8.314)(1320)=16.4$ kJ/mol — una energía enorme, la mitad de un enlace químico por átomo, presente a TODAS las temperaturas.',
        '**(b)** A 300 K: $U_{\\text{t}}=\\frac{3R\\theta_E}{e^{\\theta_E/T}-1}=\\frac{32\\,880\\ \\mathrm{J}}{e^{4.4}-1}=\\frac{32\\,880}{80.4}=409$ J/mol. A 1000 K: $\\frac{32\\,880}{e^{1.32}-1}=\\frac{32\\,880}{2.74}=12\\,000$ J/mol — la térmica crece 30× al pasar de 300 a 1000 K.',
        '**(c)** Fracciones: a 300 K, $\\frac{409}{16\\,800}=2.4\\,\\%$; a 1000 K, $\\frac{12\\,000}{28\\,400}=42\\,\\%$. El pedestal domina a temperatura ambiente — y sin embargo es INVISIBLE para un calorímetro: $C_V$ mide $\\partial U/\\partial T$, y el punto cero no deriva. Este ejercicio cuantifica la pista h20-4: la mayor parte de la energía del sólido es cuántica pura, y el experimento solo mide el margen que respira.',
      ],
    },
    {
      id: 'ej20-4',
      title: 'El análogo electrónico: dos niveles y un C_V con máximo',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El análogo electrónico del modelo de Einstein (ejercicio representativo 5 de la nota, pariente del Problem 17-19 de McQuarrie/18a): un átomo con un nivel fundamental no degenerado y uno excitado con $g=3$ a $\\Delta E$ por encima. (a) Escriba $q_{\\text{elec}}$, $U(T)$ y $C_V(T)$ por mol. (b) Muestre que $C_V$ tiene un máximo y localícelo. (c) Compare la estructura con la del cristal de Einstein: ¿qué tienen en común y en qué se diferencian?',
      hint: 'Con y = ΔE/kT: C_V = 3R·y²e^y/(e^y+3)² — deriva ln f(y) para el máximo.',
      solution: [
        '**(a)** $q=1+3e^{-\\beta\\Delta E}$; $U=\\frac{3\\Delta E\\,e^{-\\beta\\Delta E}}{1+3e^{-\\beta\\Delta E}}=\\frac{3\\Delta E}{e^{\\beta\\Delta E}+3}$ por mol de átomos: $\\bar U=\\frac{3N_A\\Delta E}{e^y+3}$ con $y=\\frac{\\Delta E}{kT}$. Derivando con la cadena (la misma de la Nota 20): $\\bar C_V=3R\\,y^2\\frac{e^y}{(e^y+3)^2}$.',
        '**(b)** Maximizar $f(y)=y^2\\frac{e^y}{(e^y+3)^2}$: $\\frac{d\\ln f}{dy}=\\frac2y+1-\\frac{2e^y}{e^y+3}=0$. Probando: $y=2.5$ da $+0.20$; $y=2.9$ da $-0.03$; $y=2.85$ da $\\approx0$ ⇒ máximo en $kT\\approx\\frac{\\Delta E}{2.85}$ con $\\bar C_V^{\\max}=3R\\times0.341\\approx1.0R$ — un pico tipo **Schottky**: crece desde 0, alcanza ~$R$ cuando $kT$ barre elgap, y vuelve a 0 al saturarse (a $T$ alta, mitad y mitad en cada nivel, $\\bar U\\to\\frac34N_A\\Delta E$ constante ⇒ $C_V\\to0$).',
        '**(c)** En común: la estructura cuantizada (un gap que congela a $T$ baja) y la maquinaria $q\\to U\\to C_V$. La diferencia es el destino a $T$ alta: el oscilador tiene una ESCALERA infinita de niveles — cada $kT$ despierta uno nuevo y $C_V\\to3R$ (equipartición); los dos niveles SATURAN — no hay tercero que poblar y $C_V$ muere de nuevo. El número de niveles disponibles decide la forma del calor: escalera → meseta, escalón → pico.',
      ],
    },
  ],

  applications: [
    'El **congelamiento del diamante** es el caso emblemático: $\\theta_E\\approx1320$ K mantiene su $C_V$ en $\\sim6$ J·K⁻¹·mol⁻¹ a 300 K (contra 24.9 de Dulong–Petit) — el sólido clásico de los libros de termodinámica del siglo XIX, explicado por la cuantización de Einstein (1907).',
    'La **temperatura de Einstein como firma del enlace**: $\\theta_E=h\\nu/k$ con $\\nu\\propto\\sqrt{k/\\mu}$ — sólidos duros y ligeros (diamante) tienen $\\theta_E$ alta y se congelan pronto; blandos y pesados (plomo, $\\theta_E\\sim100$ K) cumplen Dulong–Petit casi siempre.',
    'La **tercera ley operativa**: $C_V\\to0$ cuando $T\\to0$ es lo que hace que las entropías absolutas obtenidas por integración $S=\\int C_V\\,d\\ln T$ converjan a un valor finito — la conexión con $\\Omega\\to1$ de la Nota 13.',
    'La **espectroscopía como fuente de datos termodinámicos**: la $q_{\\text{elec}}$ con las tablas de Moore (y las $q_{\\text{vib}},q_{\\text{rot}}$ de la Nota 18p) convierten longitudes de onda medidas en capacidades caloríficas y equilibrios químicos — la termodinámica estadística aplicada de los químicos físicos.',
  ],

  synthesis: [
    'El cristal de Einstein: $N$ átomos localizados = $3N$ osciladores idénticos de frecuencia $\\omega$ — y la $Q=q_{h.o.}^{3N}$ SIN $N!$ porque los SITIOS son distinguibles aunque los átomos no: la distinción más fina del curso sobre el $1/N!$ (gas frente a cristal, partículas frente a sitios).',
    'La $q$ del oscilador es la serie geométrica exacta $\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}$ — el mismo ladrillo de la $\\Xi^{BE}$ (Nota 18), del factor vibratorio molecular (18p) y de los fonones (Nota 23): una herramienta, tres físicas.',
    '$U$ se parte en dos: punto cero $\\frac32N\\hbar\\omega$ (constante, cuántica pura, invisible al calor) + térmica $\\frac{3N\\hbar\\omega}{e^{\\hbar\\omega/kT}-1}$ (crece con $T$, equiparte a $T$ alta) — las anotaciones del profesor DENTRO de la fórmula.',
    'La $C_V$ de Einstein, $3R\\left(\\frac{\\theta_E}{T}\\right)^2\\frac{e^{-\\theta_E/T}}{(1-e^{-\\theta_E/T})^2}$, contiene los dos límites: Dulong–Petit $3R$ a $T\\gg\\theta_E$ (equipartición clásica) y congelamiento $\\to0$ a $T\\ll\\theta_E$ (tercera ley) — el dato del diamante ($\\nu=2.75\\times10^{13}$ s⁻¹, $\\theta_E=1320$ K, $\\lambda=1.09\\times10^{-3}$ cm) valida la curva completa contra puntos experimentales.',
    'El modelo es semiempírico: PREDICE la forma de $C_V(T)$ y AJUSTA $\\omega$ por material — y su punto débil quedará expuesto por el experimento: el congelamiento exponencial $e^{-\\theta_E/T}$ será corregido por la ley $T^3$ del modelo de Debye (Nota 24).',
    'Estados vs niveles: un estado es una función de onda, un nivel es una energía; la degeneración $g=2J+1$ (tablas de Moore, notación ${}^{2S+1}L_J$) pesa cada nivel dentro de $q_{\\text{elec}}=g_{e_1}+g_{e_2}e^{-\\beta\\varepsilon_{e_2}}+\\cdots$ — la pieza electrónica de la $q$ molecular que la Nota 19 dejó anunciada.',
  ],

  syllabus: 'U4 · Tema 22',
  provenance:
    'Base: Nota 20 del profesor (6 págs., dos temas: el cristal de Einstein y estados vs niveles con q_elec), analizada en statistical-knowledge/notes/NOTA_20.md. El cuerpo sigue el apunte página a página (incluidas la tentativa tachada de Q, el recuadro de U con sus underbraces, la gráfica del diamante y las tablas de Moore); los ejemplos 1–3 desarrollan los ejercicios representativos 1, 3 y 4 de la sección F del análisis (mismos números del apunte); los ejercicios 3–4 son complementos de plataforma marcados como tales (el análogo de dos niveles, F.5). Sin fecha de clase visible en las marcas de página.',
}
