// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 18p «McQuarrie Ch 18 — Partition Functions and
// Ideal Gases» (material de referencia del Lote 2).
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/18p.ts, sm-18p) en index.ts: añade
// objetivos, ejemplos resueltos de primera clase, ejercicios con solución
// diferida, aplicaciones, síntesis y metadatos. La base ya trae viñeta,
// montaje, derivación guiada, resultados clave, escalera de pistas y
// preguntas de examen — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es el capítulo 18
// COMPLETO de McQuarrie & Simon entregado por el profesor (33 págs., pp.
// 731–763 del libro), analizado en notes/NOTA_18P.md. Los ejemplos 1–3
// desarrollan los EXAMPLES 18-1 (flúor), 18-2/18-3 (N₂) y 18-4 (CO) del
// propio capítulo — material del profesor, con sus números; los ejercicios
// son los Problems 18-37, 18-3, 18-42 y 18-39 del banco del capítulo,
// desarrollados como solución diferida conforme a la orientación de
// DIDACTIC_ORIENTATION.md (fila 18p). Nada se inventa fuera de esa fuente.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_18P: SmLessonEnrichment = {
  objectives: [
    'Reducir el problema termodinámico del gas ideal a la evaluación factor a factor de la función de partición molecular $q=q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}}$, sabiendo qué espectro, qué técnica y qué condición de validez corresponde a cada factor.',
    'Demostrar $q_{\\text{trans}}=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{3/2}V$ desde el espectro de la caja (factorización de la triple suma, aproximación suma→integral, integral gaussiana) y controlar el error de esa aproximación con la familia Euler–Maclaurin — incluyendo el caso vibratorio donde NO vale.',
    'Manejar el lenguaje de las temperaturas características ($\\Theta_{\\text{vib}}$, $\\Theta_{\\text{rot}}$, $\\Theta_{\\text{elec}}$): leer una tabla de constantes moleculares como un mapa de qué grados de libertad están despiertos a cada temperatura.',
    'Calcular poblaciones ($f_v$, $f_J$, $f_2$) desde las $q$ y conectarlas con la espectroscopía (ramas P/R, tablas de Moore) y con los números del capítulo (N₂, CO, flúor).',
    'Ensamblar la $q$ completa del diatómico con sus tres ceros de energía y su número de simetría $\\sigma$, derivar $\\bar C_V(T)$ y validarlo contra datos experimentales (O₂, CO₂, H₂O).',
    'Reconocer el puente 13p↔18p: la densidad de estados del octante (Problems 18-42/18-43) como la otra ruta al mismo gas ideal.',
  ],

  examples: [
    {
      id: 'ex18p-1',
      title: 'Example 18-1: el flúor y los dos términos de q_elec',
      source: 'professor',
      statement:
        'El EXAMPLE 18-1 del capítulo: para el átomo de flúor, $g_{e_1}=4$ (fundamental), $g_{e_2}=2$ (primer excitado) y $\\epsilon_{e_2}=404.0$ cm⁻¹. Con $k_B=0.6950\\ \\mathrm{cm^{-1}\\,K^{-1}}$, calcule $q_{\\text{elec}}$ y la fracción de átomos en el primer excitado a 300, 1000 y 2000 K, y decida cuántos términos necesita la suma.',
      solution: [
        '**La conversión espectroscópica.** Las energías atómicas se miden en cm⁻¹; con $k_B=0.6950\\ \\mathrm{cm^{-1}\\,K^{-1}}$, el excitado del F equivale a $\\epsilon_{e_2}/k_B=\\frac{404.0}{0.6950}=581.3$ K. Así el exponente de Boltzmann es $\\beta\\epsilon_{e_2}=\\frac{581.3\\ \\mathrm K}{T}$ — pequeño solo si $T$ compite con 581 K: el flúor es la excepción halógena de la regla «βε_elec≈10⁴K/T».',
        '**La q_elec de dos términos.** Con el cero en el fundamental: $q_{\\text{elec}}\\approx g_{e_1}+g_{e_2}e^{-\\beta\\epsilon_{e_2}}=4+2e^{-581.3/T}$. A 300 K: $e^{-1.938}=0.144$, luego $q=4+0.288=4.29$. A 1000 K: $e^{-0.581}=0.559$, luego $q=4+1.118=5.12$. A 2000 K: $e^{-0.291}=0.748$, luego $q=4+1.495=5.50$.',
        '**La fracción excitada.** $f_2=\\frac{g_{e_2}e^{-\\beta\\epsilon_{e_2}}}{q_{\\text{elec}}}$: a 300 K, $\\frac{0.288}{4.29}=0.0672$; a 1000 K, $\\frac{1.118}{5.12}=0.219$; a 2000 K, $\\frac{1.495}{5.50}=0.272$ — los tres números del libro. A 2000 K más de un cuarto de los átomos está excitado: en flúor la suma NO se puede truncar en el fundamental (18.11).',
        '**La lección.** Para la mayoría de átomos (nobles: huecos de $10^5$ cm⁻¹) $f_2$ es despreciable y $q_{\\text{elec}}=g_{e_1}$; los halógenos son el contraejemplo que obliga a cargar dos términos. Antes de truncar, convierta cm⁻¹ a K y compare con la temperatura del problema.',
      ],
      result: 'f_2=\\frac{2e^{-581.3/T}}{4+2e^{-581.3/T}}=0.0672\\ (300\\ \\mathrm K),\\ 0.219\\ (1000\\ \\mathrm K),\\ 0.272\\ (2000\\ \\mathrm K)',
    },
    {
      id: 'ex18p-2',
      title: 'Examples 18-2 y 18-3: el N₂ vibra poco pero no nada',
      source: 'professor',
      statement:
        'Los EXAMPLES 18-2 y 18-3 del capítulo para el N₂ ($\\Theta_{\\text{vib}}=3374$ K): (a) calcule $\\bar C_{V,\\text{vib}}$ a 1000 K y compárela con el valor experimental 3.43 J·K⁻¹·mol⁻¹; (b) calcule las fracciones vibratorias $f_0$ y $f_1$ a 300 K y la fracción total sobre el fundamental.',
      solution: [
        '**(a) El calor a 1000 K.** Con $x=\\frac{\\Theta_{\\text{vib}}}{T}=\\frac{3374}{1000}=3.374$: $\\frac{\\bar C_{V,\\text{vib}}}{R}=x^2\\frac{e^{-x}}{(1-e^{-x})^2}$. Paso a paso: $e^{-3.374}=0.0343$; $1-e^{-x}=0.9657$, elevado al cuadrado $0.933$; $x^2=11.38$. Entonces $\\frac{\\bar C_{V,\\text{vib}}}{R}=\\frac{11.38\\times0.0343}{0.933}=0.418$, es decir $3.48$ J·K⁻¹·mol⁻¹ — contra $3.43$ medidos: un 1.5 % de desacuerdo desde una constante espectroscópica.',
        '**(b) Las poblaciones a 300 K.** $f_v=(1-e^{-\\Theta_{\\text{vib}}/T})e^{-v\\Theta_{\\text{vib}}/T}$ con $e^{-3374/300}=e^{-11.25}=1.31\\times10^{-5}$: $f_0=1-1.31\\times10^{-5}\\approx1$ y $f_1=(1.31\\times10^{-5})(1.31\\times10^{-5})\\approx1.7\\times10^{-10}$ — «esencialmente todo en el fundamental» (Figura 18.4 para el Br₂; Tabla 18.3 para la familia).',
        '**El cierre físico.** La fracción sobre el fundamental es exactamente $f_{v>0}=e^{-\\Theta_{\\text{vib}}/T}$ (18.29): a 300 K, $1.31\\times10^{-5}$. Por eso la vibración del N₂ no aporta a $\\bar C_V$ a temperatura ambiente ($0.005R$) pero ya aporta $0.418R$ a 1000 K: el modo se enciende cuando $T\\sim\\Theta_{\\text{vib}}$.',
      ],
      result: '\\bar C_{V,\\text{vib}}(\\mathrm{N_2},1000\\ \\mathrm K)=0.418R=3.48\\ \\mathrm{J\\,K^{-1}mol^{-1}};\\qquad f_{v>0}(300\\ \\mathrm K)=e^{-11.25}=1.31\\times10^{-5}',
    },
    {
      id: 'ex18p-3',
      title: 'Example 18-4: el J más poblado del CO a 300 K',
      source: 'professor',
      statement:
        'El EXAMPLE 18-4 del capítulo: para el CO ($\\Theta_{\\text{rot}}=2.77$ K) a 300 K, escriba la distribución $f_J$ sobre los niveles rotacionales, localice el máximo tratando $J$ como continua (Problem 18-18) y verifique contra la tabla del libro (máximo $0.081$ cerca de $J=7$).',
      solution: [
        '**La distribución.** De $q_{\\text{rot}}=T/\\Theta_{\\text{rot}}$ y el peso del nivel $J$: $f_J=(2J+1)\\frac{\\Theta_{\\text{rot}}}{T}e^{-\\Theta_{\\text{rot}}J(J+1)/T}$ (18.35) — el producto de una degeneración que crece linealmente y un Boltzmann que decae exponencialmente: la mayoría está en niveles EXCITADOS, al revés que la vibración.',
        '**El máximo con J continuo.** Derivar $\\ln f_J$ (la degeneración $2J+1$ también entra al logaritmo): $\\frac{d}{dJ}\\left[\\ln(2J+1)-\\frac{\\Theta_{\\text{rot}}J(J+1)}{T}\\right]=\\frac{2}{2J+1}-\\frac{\\Theta_{\\text{rot}}(2J+1)}{T}=0$. Despejando con $(2J+1)^2=2T/\\Theta_{\\text{rot}}$: $J_{\\text{mp}}\\approx\\left(\\frac{T}{2\\Theta_{\\text{rot}}}\\right)^{1/2}-\\frac12$ (18.36). Para el CO: $J_{\\text{mp}}=\\sqrt{\\frac{300}{2\\times2.77}}-\\frac12=\\sqrt{54.2}-\\frac12\\approx7$.',
        '**La verificación numérica.** $f_7=15\\times\\frac{2.77}{300}\\times e^{-2.77\\times56/300}=0.1385\\times e^{-0.517}=0.1385\\times0.596=0.0826\\approx0.081$ — el máximo de la tabla del libro y de la Figura 18.5. La envolvente de las ramas P y R del espectro reproduce esta distribución: intensidad esctructural = población del nivel de partida.',
      ],
      result: 'f_J=(2J+1)\\frac{\\Theta_{\\text{rot}}}{T}e^{-\\Theta_{\\text{rot}}J(J+1)/T},\\qquad J_{\\text{mp}}\\approx\\left(\\frac{T}{2\\Theta_{\\text{rot}}}\\right)^{1/2}-\\frac12\\approx7,\\qquad f_7\\approx0.081',
    },
  ],

  exercises: [
    {
      id: 'ej18p-1',
      title: 'El arco eléctrico: ¿temperatura vibratoria ≠ translacional?',
      source: 'professor',
      difficulty: 2,
      type: 'conceptual',
      statement:
        'Problem 18-37: un arco eléctrico calienta N₂ gaseoso y se observa que la distribución vibratoria no corresponde a la misma temperatura que la traslacional (se habla de una «temperatura vibratoria» distinta). (a) ¿Qué supone el tratamiento de este capítulo sobre el reparto de energía que esta observación rompe? (b) ¿Qué condición física exige que ambas temperaturas coincidan?',
      hint: 'El capítulo trata la vibración y la traslación con UNA sola T — ¿qué tiene que ocurrir entre modos para que eso sea legítimo?',
      solution: [
        '**(a) Lo que se rompe.** Todo el capítulo calcula $q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}}$ con UNA MISMA $\\beta=1/k_BT$: implícitamente, que traslación, rotación y vibración están en **equilibrio mutuo** — que los choques intercambian energía entre modos más rápido de lo que cambia el estado del gas. Si el arco excita la vibración sin darle tiempo a equipararse con la traslación, la población vibratoria sigue una forma de Boltzmann $e^{-v\\Theta_{\\text{vib}}/T_{\\text{vib}}}$ pero con una $T_{\\text{vib}}$ propia, distinta de la $T$ translacional que fija el resto de factores.',
        '**(b) La condición.** La unicidad de la temperatura exige que los procesos de intercambio de energía entre grados de libertad (colisiones inelásticas vibración–traslación) sean rápidos frente a los procesos que alimentan o extraen energía del modo. En un arco, la descarga bombea selectivamente estados excitados: el gas está en un **no-equilibrio interno** entre modos, aunque cada subconjunto pueda estar cuasi-equilibrado consigo mismo.',
        '**La lección de alcance.** La función de partición con una sola $T$ es una hipótesis de equilibrio, no un teorema: el capítulo la usa legítimamente para gases en calma, y el 18-37 exhibe el contraejemplo experimental — el mismo tipo de honestidad que el «need a correction factor» de la Nota 21.',
      ],
    },
    {
      id: 'ej18p-2',
      title: 'Problem 18-3: q_trans en 1D y 2D, y la equipartición por dimensión',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Problem 18-3: repita el cálculo de $q_{\\text{trans}}$ para una partícula confinada (a) en un segmento unidimensional de longitud $a$ y (b) en un cuadrado bidimensional de lado $a$, y muestre que la energía media traslacional es $\\frac12k_BT$ por cada dimensión.',
      hint: 'La misma factorización, con una y dos sumas gaussianas; luego ⟨ε⟩ = k_BT² ∂ln q/∂T.',
      solution: [
        '**(a) Una dimensión.** El espectro de la caja 1D es $\\varepsilon_n=\\frac{h^2n^2}{8ma^2}$, así que $q_{\\text{trans}}^{(1D)}=\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}$ con $\\alpha=\\frac{\\beta h^2}{8ma^2}$ — la suma que en 3D aparecía elevada al cubo. Con la misma aproximación suma→integral: $q^{(1D)}=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{1/2}a$.',
        '**(b) Dos dimensiones.** $\\varepsilon=\\frac{h^2}{8ma^2}(n_x^2+n_y^2)$ factoriza en dos sumas idénticas: $q^{(2D)}=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{2/2}\\,a^2=\\frac{2\\pi mk_BT}{h^2}A$ con $A=a^2$. El patrón: un factor $\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{d/2}$ por «longitud» elevada a $d$.',
        '**La equipartición por dimensión.** $\\ln q^{(dD)}=\\frac d2\\ln T+\\text{ct}$, así que $\\langle\\varepsilon\\rangle=k_BT^2\\frac{\\partial\\ln q}{\\partial T}=\\frac d2k_BT$: $\\frac12k_BT$ a 1D, $k_BT$ a 2D y $\\frac32k_BT$ a 3D (18.7). Cada dimensión de traslación aporta $\\frac12k_BT$ — la lectura de la Nota 19 («$U_x=U_y=U_z=\\frac12RT$») es exactamente esta cuenta, hecha desde la $q$.',
      ],
    },
    {
      id: 'ej18p-3',
      title: 'Problem 18-42: el octante de la Nota 13p, ahora como problema del libro',
      source: 'professor',
      difficulty: 3,
      type: 'calculo',
      statement:
        'Problem 18-42: muestre que el número de estados traslacionales de una partícula en caja cúbica con energía entre $\\varepsilon$ y $\\varepsilon+\\Delta\\varepsilon$ es $\\omega(\\varepsilon,\\Delta\\varepsilon)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon$ y evalúe para $\\varepsilon=\\frac32k_BT$ con $T=300$ K, $m=10^{-25}$ kg, $a=1$ dm y $\\Delta\\varepsilon=0.01\\,\\varepsilon$.',
      hint: 'Los estados con energía ≤ ε llenan el octante de una esfera de números cuánticos; la banda es la derivada del volumen acumulado por Δε.',
      solution: [
        '**El octante.** Con $M=\\frac{8ma^2}{h^2}\\varepsilon=n_x^2+n_y^2+n_z^2$, los estados con energía $\\le\\varepsilon$ son los puntos de retícula bajo la esfera de radio $R=\\sqrt{M}$, primer octante: $\\Phi(\\varepsilon)=\\frac18\\frac{4\\pi}{3}M^{3/2}=\\frac{\\pi}{6}\\left(\\frac{8ma^2}{h^2}\\varepsilon\\right)^{3/2}$ — la MISMA geometría de la Nota 13p.',
        '**La banda por derivación.** $\\omega(\\varepsilon,\\Delta\\varepsilon)\\approx\\frac{d\\Phi}{d\\varepsilon}\\Delta\\varepsilon=\\frac{\\pi}{6}\\cdot\\frac32\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon$ — el Cavalieri de la Nota 13, ahora aplicado al espectro de la caja.',
        '**El número.** Con $\\varepsilon=\\frac32(1.381\\times10^{-23})(300)=6.21\\times10^{-21}$ J: $\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}=\\left(\\frac{8\\times10^{-25}\\times10^{-2}}{(6.626\\times10^{-34})^2}\\right)^{3/2}=(1.82\\times10^{40})^{3/2}=2.46\\times10^{60}$; $\\varepsilon^{1/2}=7.88\\times10^{-11}$; $\\Delta\\varepsilon=6.21\\times10^{-23}$. Todo junto: $\\frac{\\pi}{4}\\times2.46\\times10^{60}\\times7.88\\times10^{-11}\\times6.21\\times10^{-23}=9.5\\times10^{27}\\approx10^{28}$.',
        '**El puente.** Es EXACTAMENTE el cálculo-ancla de la Nota 13p con los mismos datos — el número-firma del profesor aparece como problema del libro. (El impreso transcrito dice $O(10^{30})$; el cálculo directo con $h^2$ da $10^{28}$: discrepancia de dos órdenes registrada en el análisis, atribuible a una grafía $\\hbar^2$ o a datos distintos — sin verificar contra el original.)',
      ],
    },
    {
      id: 'ej18p-4',
      title: 'Problem 18-39: los C̄_V clásicos esperados',
      source: 'professor',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Problem 18-39: prediga los valores de $\\bar C_V$ a temperatura ambiente de Ne, O₂, H₂O, CO₂ y CHCl₃ usando la equipartición clásica (contando grados de libertad), y explique por qué la Tabla 18.5 muestra que para varias de estas moléculas el valor clásico FALLA a 300 K.',
      hint: 'Cada traslación y rotación aporta R/2; cada vibración R (cinética + potencial). ¿A cuántas T/Θ se enfrenta cada modo a 300 K?',
      solution: [
        '**La cuenta de grados de libertad.** Ne (monoatómico): 3 traslaciones → $\\frac32R$. O₂ (lineal, diatómico): 3 trans + 2 rot + 1 vib → $\\frac32R+R+R=\\frac72R$. H₂O (no lineal, n=3): 3 trans + 3 rot + 3 vib → $\\frac32+\\frac32+3=6R$. CO₂ (lineal, n=3): 3 trans + 2 rot + 4 vib → $\\frac32+1+4=\\frac{13}{2}R$. CHCl₃ (no lineal, n=5): $3+3+9$ modos... es decir $\\frac32R$ trans + $\\frac32R$ rot + $9R$ vib $=12R$.',
        '**Por qué falla a 300 K.** La equipartición clásica asigna $\\frac12k_BT$ por coordenada cuadrática SIN preguntar por el espaciamiento cuántico. Pero las vibraciones tienen $\\Theta_{\\text{vib}}\\sim10^3$ K (H₂O: 2290/5160/5360 K): a 300 K están congeladas y aportan $\\sim0.03R$ en vez de $R$. Por eso la Tabla 18.5 da H₂O $\\approx3.03R$ (clásico: $6R$) y CO₂ $\\approx3.49R$ (clásico: $6.5R$) — el experimento delata la cuantización.',
        '**Quién cumple y quién no.** La traslación y la rotación ($\\Theta_{\\text{rot}}\\sim$ pocos K) SÍ están equiparticionadas a 300 K: Ne da $\\frac32R$ ✓, el O₂ da $\\frac52R$ (su única vibración, $\\Theta=2273$ K, aporta $\\sim0.01R$) ✓. La frontera clásica/cuántica de la Tabla 18.5 pasa exactamente por la familia $\\Theta$: el mismo criterio que la tabla 17.1 de la Nota 18a aplicaba a la degeneración de partículas, aquí aplicado a los modos internos.',
      ],
    },
  ],

  applications: [
    'La **calorimetría espectroscópica**: todo el §18-9 muestra que $\\bar C_V(T)$ de un gas se puede calcular desde constantes espectroscópicas ($\\Theta_{\\text{vib}}$, $\\Theta_{\\text{rot}}$, $D_0$) con precisión comparable — y a veces mejor — que la medida calorimétrica directa («actually more accurate than calorimetric ones»).',
    'La **termometría de poblaciones**: las $f_J$ rotacionales se leen en la envolvente de las ramas P y R de un espectro roto-vibracional — la intensidad es proporcional a la población del nivel de partida, así que un espectro ES un termómetro molecular.',
    'El **criterio de degeneración cuántica** reaparece aquí como la condición de validez del capítulo entero (desigualdad 17.40): cuando $T$ baja o la densidad sube, el gas deja de ser «ideal estadístico» y entran las estadísticas BE/FD completas — el territorio de las Notas 25–31.',
    'La **temperatura característica como firma del material**: $\\Theta_{\\text{vib}}$ agrupa en un número la rigidez del enlace ($\\nu=\\frac{1}{2\\pi}\\sqrt{k/\\mu}$) — por eso va de 6215 K (H₂, enlace corto y duro) a 308 K (I₂, enlace largo y blando), y por eso el diamante de la Nota 20 mantiene congelada su $C_V$ a temperatura ambiente.',
  ],

  synthesis: [
    'El gas ideal reduce TODO su termodinámica a UNA molécula: $Q=\\frac{q^N}{N!}$ (criterio 17.40) y $q=q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}}$ — cada factor con su espectro, su técnica y su cero de energía.',
    'La técnica se elige según el espaciamiento: niveles pegados ($\\Theta_{\\text{rot}}\\ll T$, números cuánticos $\\sim10^9$ en traslación) → suma≈integral con control Euler–Maclaurin; niveles separados ($\\Theta_{\\text{vib}}\\sim10^3$ K) → serie geométrica EXACTA; excitaciones lejanas (electrónico) → truncamiento salvo halógenos.',
    'Las **temperaturas características** $\\Theta=h\\varepsilon\\text{-escala}/k_B$ son el organizador numérico: un grado de libertad aporta su valor clásico cuando $T\\gg\\Theta$ y se congela cuando $T\\ll\\Theta$ — la escalera de $\\bar C_V(T)$ del diatómico ($\\frac32R\\to\\frac52R\\to\\frac72R$) es esta idea hecha gráfica.',
    'Las poblaciones cuentan la física de cada factor: vibración en el fundamental ($f_{v>0}=e^{-\\Theta_{\\text{vib}}/T}$), rotación en niveles excitados ($J_{\\text{mp}}\\approx\\sqrt{T/2\\Theta_{\\text{rot}}}-\\frac12$), electrónica en el fundamental salvo halógenos — y las intensidades espectrales las miden.',
    'La **indistinguibilidad cobra dos peajes**: el $N!$ de las partículas (Notas 18/19) y el número de simetría $\\sigma$ de las orientaciones moleculares (18.38) — el mismo principio dividiendo conteos a escalas distintas.',
    'El círculo 13p↔18p: la densidad de estados del octante ($\\omega\\propto\\varepsilon^{1/2}$, el $10^{28}$) es la ruta microcanónica; $q=\\int\\omega e^{-\\varepsilon/k_BT}d\\varepsilon$ (18-43) es la canónica — dos puertas al mismo gas, y el pago final es $\\bar C_V(T)$ contra el experimento (H₂O: 3.028 vs 3.011).',
  ],

  syllabus: 'U4 · material de apoyo (McQuarrie ch. 18 — anexo del profesor)',
  provenance:
    'Base: capítulo 18 íntegro de McQuarrie & Simon entregado por el profesor como material del curso (33 págs., pp. 731–763), analizado en statistical-knowledge/notes/NOTA_18P.md. El cuerpo de la clase sigue el capítulo sección a sección (§18-1 a §18-9 + Problems); los ejemplos desarrollan los EXAMPLES 18-1/2/3/4 del propio libro con sus números, y los ejercicios los Problems 18-37/18-3/18-42/18-39 — todo material del profesor; sin fecha de clase (material de libro, no apunte).',
}
