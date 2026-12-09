// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 22 «Blackbody Radiation» (el gas ideal de fotones;
// sin fecha visible en las marcas de página — ventana contextual finales de
// abril a principios de mayo de 2025, entre la 21 del 26-4 y la 25 del 6-5).
// ══════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/22.ts, sm-22) en index.ts. La base ya
// trae viñeta, montaje, derivación guiada, resultados clave, escalera de
// pistas y preguntas de examen — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 22 del
// profesor (10 págs., pág. 10 en blanco), analizada en notes/NOTA_22.md y
// transcrita en transcripts/TRANS-L2-N22.md. Los ejemplos 1–2 desarrollan
// los cálculos que el propio profesor dejó en el pizarrón (el ancla 10²⁸ de
// la pág. 5 con su aritmética completa; la integral patrón que aplica sin
// escribir en la pág. 8 — laguna F.4); el ejemplo 3 y las partes marcadas de
// los ejercicios completan como COMPLEMENTO de plataforma los límites
// Rayleigh-Jeens/Wien, la catástrofe ultravioleta y la ley de desplazamiento
// (lagunas F.7/F.8 del análisis — NO aparecen en la nota), siempre marcados
// como tales: no se presenta como contenido del profesor lo que el apunte
// no contiene. Los ejercicios siguen los «ejercicios representativos a
// preparar» de la sección F de NOTA_22.md.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_22: SmLessonEnrichment = {
  objectives: [
    'Entender por qué la radiación de cuerpo negro ES un gas ideal de fotones y por qué la no conservación de $N$ elimina el $\\mu$: sin la restricción $\\sum_kn_k=N$, la función de partición canónica factoriza modo a modo en un producto de series geométricas — la $\\Xi^{BE}$ de la Nota 18 con $\\mu=0$.',
    'Cuantizar los modos de la cavidad desde las ondas estacionarias: nodos en las paredes, $k_n=\\frac{n\\pi}L$, $\\vec k=\\frac{\\pi}{L}\\vec n$, la transversalidad $\\vec\\sigma\\cdot\\vec k=0$ y el factor 2 de polarización.',
    'Construir la densidad de estados del fotón con la geometría del octante heredada de la Nota 13p: $\\Phi(k)=\\frac{Vk^3}{6\\pi^2}$, $g(k)\\,dk=\\frac{Vk^2\\,dk}{2\\pi^2}$, el cambio $\\varepsilon=\\hbar ck$ y el resultado EN ROJO $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$ (y su versión $g(\\omega)\\,d\\omega=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}$).',
    'Evaluar $\\ln Q$ con la técnica serie-integral: la expansión $\\ln(1-x)=-\\sum\\frac{x^n}{n}$, la integral patrón $\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon=\\frac2{a^3}$ (derivando bajo la integral respecto al parámetro) y el cierre con el dato $\\zeta(4)=\\frac{\\pi^4}{90}$ — el estreno de la función zeta en el curso.',
    'Obtener los dos recuadros de la nota: $U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ (vía $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_V$) y la distribución de Planck $\\rho(\\omega,T)=\\frac{\\hbar}{\\pi^2c^3}\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$ (vía el tratamiento en $\\omega$), verificando $\\frac UV=\\int_0^{\\infty}\\rho\\,d\\omega$.',
    'Situar el gas de fotones en la cadena del curso: el caso $\\mu=0$ que la Nota 23 retro-referencia, la maquinaria que la Nota 24 hereda fotón→fonón ($c\\to c_s$, $\\times3$ polarizaciones, corte $\\omega_D$), y la técnica $\\zeta$ que la Nota 27 repetirá con $\\zeta(2)$.'
  ],

  examples: [
    {
      id: 'ex22-1',
      title: 'El ancla 10²⁸: la banda de estados del calentamiento',
      source: 'professor',
      statement:
        'El cálculo-número-ancla del profesor (pág. 5, reprise de la Nota 13p): con $\\varepsilon=\\frac32kT$, $T=300$ K, $m=10^{-22}$ g, $L=10$ cm y $\\Delta\\varepsilon=0.01\\,\\varepsilon$, evalúe $g(\\varepsilon,\\Delta\\varepsilon)$ y verifique el $\\approx10^{28}$ del apunte.',
      solution: [
        '**La fórmula del apunte, completa.** La banda de la pág. 4 es $g(\\varepsilon,\\Delta\\varepsilon)=\\frac{d\\Phi(\\varepsilon)}{d\\varepsilon}\\Delta\\varepsilon$ con $\\Phi(\\varepsilon)=\\frac\\pi6\\left(\\frac{8mL^2}{h^2}\\varepsilon\\right)^{3/2}$; derivando respecto a $\\varepsilon$: $g=\\frac\\pi4\\left(\\frac{8mL^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon$. (La transcripción de la pág. 4 omite el exponente $3/2$ del paréntesis — errata registrada: sin él la dimensional falla y el ancla no cuadra; con él se recupera exactamente la $w(E,\\Delta E)=\\frac\\pi4\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E$ de la Nota 13p pág. 4.)',
        '**Los datos en SI.** Con las constantes que el propio apunte escribe ($k=1.38\\times10^{-23}$ J/K, $h=6.626\\times10^{-34}$ J·s): $\\varepsilon=\\frac32kT=\\frac32(1.38\\times10^{-23})(300)=6.21\\times10^{-21}$ J; $m=10^{-22}$ g $=10^{-25}$ kg; $L=10$ cm $=0.1$ m, así que $L^2=10^{-2}$ m² y $\\frac{8mL^2}{h^2}=\\frac{8\\times10^{-27}}{4.39\\times10^{-67}}=1.82\\times10^{40}$.',
        '**La evaluación.** $\\left(1.82\\times10^{40}\\right)^{3/2}=1.82\\times10^{40}\\times1.35\\times10^{20}=2.46\\times10^{60}$; $\\varepsilon^{1/2}=7.88\\times10^{-11}$; $\\Delta\\varepsilon=0.01\\,\\varepsilon=6.21\\times10^{-23}$. Entonces $g=\\frac\\pi4\\times2.46\\times10^{60}\\times7.88\\times10^{-11}\\times6.21\\times10^{-23}=0.785\\times1.20\\times10^{28}\\approx9.5\\times10^{27}$.',
        '**El número del profesor.** $g(\\varepsilon,\\Delta\\varepsilon)\\approx10^{28}$ ✓ — el mismo ancla de la Nota 13p con los mismos datos: una banda del 1% alrededor de $\\varepsilon$ contiene $10^{28}$ estados. Control de coherencia: $\\Phi(\\varepsilon)\\approx6\\times10^{29}$, y la fracción de banda que predice la expansión del binomio de 13p es $\\frac32\\frac{\\Delta\\varepsilon}{\\varepsilon}=1.5\\%$ — y en efecto $\\frac{9.5\\times10^{27}}{6.3\\times10^{29}}\\approx1.5\\%$ ✓. Con $10^{28}$ estados por banda del 1%, el espectro es un continuo a todos los efectos: el paso $\\sum_k\\to\\int g(\\varepsilon)d\\varepsilon$ queda autorizado — que es exactamente para lo que el profesor recicla su ancla justo antes de la derivación.'
      ],
      result: 'g(\\varepsilon,\\Delta\\varepsilon)=\\frac{\\pi}{4}\\left(\\frac{8mL^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon\\approx9.5\\times10^{27}\\approx10^{28}',
    },
    {
      id: 'ex22-2',
      title: 'La integral patrón: la herramienta que el apunte aplica sin escribir',
      source: 'professor',
      statement:
        'La laguna documentada de la pág. 8 (F.4 del análisis): el profesor integra término a término usando $\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}d\\epsilon=\\frac{2}{(n\\beta)^3}$ sin escribirla. Demuéstrela con el truco de derivar respecto al parámetro (Notas 14p/21) y úsela para cerrar $\\ln Q$ hasta $\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$.',
      solution: [
        '**La integral madre.** $\\int_0^{\\infty}e^{-a\\epsilon}d\\epsilon=\\left[-\\frac{e^{-a\\epsilon}}a\\right]_0^{\\infty}=\\frac1a$ para $a>0$ — la pieza elemental de la que todo cuelga.',
        '**El truco de derivar.** Derivando dos veces respecto a $a$ bajo la integral (legítimo: el integrando y sus derivadas decaen exponencialmente): $\\frac{\\partial^2}{\\partial a^2}\\int_0^{\\infty}e^{-a\\epsilon}d\\epsilon=\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon$, y del lado derecho $\\frac{\\partial^2}{\\partial a^2}\\left(\\frac1a\\right)=\\frac{\\partial}{\\partial a}\\left(-\\frac1{a^2}\\right)=\\frac2{a^3}$. Por tanto $\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon=\\frac2{a^3}$ — con $a=n\\beta$: $\\frac{2}{(n\\beta)^3}$ ✓. (Es la escala $\\Gamma$ de la Nota 13pp: $\\int_0^{\\infty}\\epsilon^se^{-a\\epsilon}d\\epsilon=\\frac{\\Gamma(s+1)}{a^{s+1}}$ con $\\Gamma(3)=2!=2$ — el pariente integral del operador $\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n$ del cuaderno 21.)',
        '**El ensamblaje de ln Q.** Con $-\\ln\\left(1-e^{-\\beta\\epsilon}\\right)=\\sum_{n=1}^{\\infty}\\frac1ne^{-n\\beta\\epsilon}$: $\\ln Q=\\frac{V}{\\pi^2c^3\\hbar^3}\\sum_{n=1}^{\\infty}\\frac1n\\cdot\\frac2{(n\\beta)^3}=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\sum_{n=1}^{\\infty}\\frac1{n^4}=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\,\\zeta(4)$ — y con el dato del apunte, $\\zeta(4)=\\frac{\\pi^4}{90}$: $\\ln Q=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$ ✓ (usando $\\beta=\\frac1{kT}$).',
        '**La lectura.** La técnica es la firma del curso: una integral difícil se vuelve serie de integrales elementales, y la serie se come con una $\\zeta$ — el patrón serie-integral-ζ que NACE en esta nota y regresará en Debye (Nota 24, con $\\omega^3$ y $\\Gamma(4)=6$) y en los metales (Nota 27, con $\\zeta(2)=\\frac{\\pi^2}6$).'
      ],
      result: '\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon=\\frac{2}{a^3}\\quad\\Rightarrow\\quad\\ln Q=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\,\\zeta(4)=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}',
    },
    {
      id: 'ex22-3',
      title: 'Los límites de Planck: Rayleigh-Jeans, Wien y la catástrofe ultravioleta (complemento)',
      source: 'complement',
      statement:
        'Complemento marcado (lagunas F.7/F.8 del análisis: estos límites NO aparecen en la nota, que se corta tras el recuadro). (a) Extraiga el límite de baja frecuencia ($\\beta\\hbar\\omega\\ll1$) de $\\rho(\\omega,T)$ y muestre la divergencia ultravioleta del resultado clásico. (b) Extraiga el de alta frecuencia ($\\beta\\hbar\\omega\\gg1$). (c) Transforme a longitud de onda y localice el máximo — la ley de desplazamiento.',
      solution: [
        '**(a) Rayleigh-Jeans.** Con $e^{\\beta\\hbar\\omega}\\approx1+\\beta\\hbar\\omega$ (Taylor, $\\beta\\hbar\\omega\\ll1$): $\\rho\\to\\frac{\\hbar\\omega^3}{\\pi^2c^3}\\cdot\\frac1{\\beta\\hbar\\omega}=\\frac{kT\\,\\omega^2}{\\pi^2c^3}$ — cada modo porta $kT$ (equipartición clásica) y los modos crecen como $\\omega^2$: la densidad espectral crece sin freno, $\\rho_{RJ}\\to\\infty$ cuando $\\omega\\to\\infty$ — la **catástrofe ultravioleta** que motivó la hipótesis cuántica de Planck. En el recuadro de la pág. 9 el crecimiento $\\omega^3$ pierde siempre contra el $e^{-\\beta\\hbar\\omega}$: el $\\hbar$ del exponente es la cura.',
        '**(b) Wien.** Con $e^{\\beta\\hbar\\omega}\\gg1$: $\\rho\\to\\frac{\\hbar\\omega^3}{\\pi^2c^3}e^{-\\beta\\hbar\\omega}$ — la cola exponencial: a frecuencias caras el gas de fotones se vacía como cualquier sistema con niveles muy por encima de $kT$.',
        '**(c) El máximo y el desplazamiento.** Con $\\omega=\\frac{2\\pi c}{\\lambda}$ y $|\\rho(\\omega)d\\omega|=\\rho(\\lambda)d\\lambda$ (el $d\\omega=\\frac{2\\pi c}{\\lambda^2}d\\lambda$ en valor absoluto): $\\rho(\\lambda,T)=\\frac{\\hbar}{\\pi^2c^3}\\left(\\frac{2\\pi c}{\\lambda}\\right)^3\\frac{2\\pi c}{\\lambda^2}\\frac{1}{e^{hc/\\lambda kT}-1}=\\frac{8\\pi hc}{\\lambda^5}\\frac{1}{e^{hc/\\lambda kT}-1}$. El máximo, $\\frac{d}{d\\lambda}\\left[\\frac{\\lambda^{-5}}{e^{a/\\lambda}-1}\\right]=0$ con $a=\\frac{hc}{kT}$, conduce a la trascendente $x=5\\left(1-e^{-x}\\right)$ con $x=\\frac a\\lambda$, de solución $x\\approx4.965$: $\\lambda_{max}T=\\frac{hc}{4.965\\,k}=2.898\\times10^{-3}$ m·K — **la ley de desplazamiento de Wien**: el espectro se corre hacia el azul conforme calienta (el horno rojo que se azulea).',
        '**El mapa del espectro.** Rayleigh-Jeans gana a baja frecuencia, Wien a alta, Planck las cose en un máximo que se desplaza como $T$ — y el área bajo la curva crece como $T^4$ (el recuadro $U$): las tres leyes clásicas del cuerpo negro son tres lecturas del mismo recuadro de la pág. 9. (Todo este desarrollo es complemento de plataforma: el apunte del profesor termina en el recuadro, con la pág. 10 en blanco.)'
      ],
      result: '\\rho_{RJ}=\\frac{kT\\,\\omega^2}{\\pi^2c^3}\\ (\\text{divergente}),\\qquad\\rho_{Wien}=\\frac{\\hbar\\omega^3}{\\pi^2c^3}e^{-\\beta\\hbar\\omega},\\qquad\\lambda_{max}T=2.898\\times10^{-3}\\ \\text{m·K}',
    },
  ],

  exercises: [
    {
      id: 'ej22-1',
      title: 'Por qué sin μ: la anatomía de la Q del fotón',
      source: 'professor',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El apunte sentencia en la pág. 1: «In a blackbody cavity the number of photons is not conserved. So we do not have a fixed $N$ denoting the number of photons». (a) Dé el argumento físico (las paredes) y diga qué objeto termodinámico desaparece junto con $N$. (b) ¿Qué le pasaría a la función de partición si se impusiera $\\sum_kn_k=N$? (c) Relacione el resultado con la $\\Xi^{BE}$ de la Nota 18 y con la frase de la Nota 23 que lo retro-explica.',
      hint: 'Piense en una suma múltiple de un producto cuando ninguna condición acopla los índices — y en qué multiplicador exige una restricción de número.',
      solution: [
        '**(a)** Los átomos de la pared «constantly emit and absorb radiation»: en cada interacción con la pared el número de cuantos puede cambiar (un fotón absorbido puede re-emitirse como dos de menor energía, y a la inversa). El equilibrio fija la ENERGÍA intercambiada (la pared está a $T$), no el número: $N$ fluctúa libremente y no tiene sentido asignarle un multiplicador $\\mu$. Lo que desaparece es el potencial químico del gas — y con él la distinción operativa entre el canónico y el gran canónico para este sistema.',
        '**(b)** Con la restricción, la suma $\\sum_{\\{n_k\\}}$ solo recorrería las listas con $\\sum_kn_k=N$: las sumas quedarían acopladas (las sumas barradas de la Nota 19) y la factorización $\\prod_k\\sum_{n_k}$ sería ILEGÍTIMA — el producto de series geométricas de la pág. 7 no podría escribirse. La no conservación no es una molestia: es lo que hace soluble el problema.',
        '**(c)** Sin la restricción, cada modo suma su serie geométrica: $Q=\\prod_k\\frac{1}{1-e^{-\\beta\\epsilon_k}}$ — exactamente la $\\Xi^{BE}$ de la Nota 18 (pág. 8) con $\\mu\\to0$. La Nota 23 (pág. 4) lo dice de retorno: «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics» — el fotón es el caso $\\mu=0$ del formalismo general, derivado ANTES de que el formalismo general exista en el curso.'
      ],
    },
    {
      id: 'ej22-2',
      title: 'Del modo estacionario a la densidad de estados de fotones',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La derivación central de las págs. 5–6: partiendo de los modos estacionarios $\\vec k=\\frac{\\pi}{L}\\vec n$ con $\\varepsilon=\\hbar ck$, derive $\\Phi(k)=\\frac{Vk^3}{6\\pi^2}$ y $g(k)\\,dk=\\frac{Vk^2\\,dk}{2\\pi^2}$ desde la esfera de radio $R=\\frac{kL}{\\pi}$ en el octante; efectúe el cambio a energía $\\varepsilon=\\hbar ck$ e incluya las dos polarizaciones para llegar al recuadro EN ROJO $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$. Cierre con la versión $g(\\omega)\\,d\\omega=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}$ y compare con la densidad $\\propto\\varepsilon^{1/2}$ de la partícula masiva.',
      hint: 'La retícula no cambia: solo la interpretación de R en términos de k; y en el cambio de variable, dk = dε/ℏc.',
      solution: [
        '**La esfera de modos.** Cada modo es una terna $(n_x,n_y,n_z)$ de enteros positivos; a $k$ fijo, $\\frac{k^2L^2}{\\pi^2}=n_x^2+n_y^2+n_z^2=R^2$ con $R=\\frac{kL}{\\pi}$: los modos de ese $k$ son los puntos de retícula SOBRE la esfera, y los modos con $|\\vec k|\\le k$ los puntos DENTRO de ella. Como $n_i\\ge1$, solo cuenta el octante positivo: $\\Phi(k)=\\frac18\\frac43\\pi R^3=\\frac\\pi6\\left(\\frac{kL}{\\pi}\\right)^3=\\frac{L^3k^3}{6\\pi^2}=\\frac{Vk^3}{6\\pi^2}$ — el mismo volumen del octante de la Nota 13p, ahora en la variable $k$.',
        '**La densidad de modos.** $g(k)=\\frac{d\\Phi(k)}{dk}=\\frac{Vk^2}{2\\pi^2}$: la banda $[k,k+dk]$ contiene $g(k)\\,dk$ modos — crece como $k^2$ porque es la superficie de la esfera (el principio de Cavalieri de la Nota 13 hecho densidad).',
        '**El cambio a energía.** Con $\\varepsilon=\\hbar ck$: $k=\\frac{\\varepsilon}{\\hbar c}$, $k^2=\\frac{\\varepsilon^2}{\\hbar^2c^2}$, $dk=\\frac{d\\varepsilon}{\\hbar c}$; entonces $g(\\varepsilon)\\,d\\varepsilon=\\frac{V}{2\\pi^2}\\frac{\\varepsilon^2}{\\hbar^2c^2}\\frac{d\\varepsilon}{\\hbar c}=\\frac{V\\varepsilon^2d\\varepsilon}{2\\pi^2\\hbar^3c^3}$. La potencia $\\varepsilon^2$ es la firma de la dispersión LINEAL: para la partícula masiva ($\\varepsilon=\\frac{h^2}{8mL^2}\\left(n_x^2+n_y^2+n_z^2\\right)$, $\\varepsilon\\propto k^2$) la misma geometría da $g(\\varepsilon)\\propto\\varepsilon^{1/2}$ — la pág. 4 del apunte es literalmente ese cálculo.',
        '**El factor 2 y el cierre en ω.** La transversalidad $\\vec\\sigma\\cdot\\vec k=0$ da dos polarizaciones por modo («spin degeneracy with 2 values», pág. 6): $\\times2$ ⇒ $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$, el recuadro EN ROJO. Y con $\\varepsilon=\\hbar\\omega$: $\\varepsilon^2d\\varepsilon=(\\hbar\\omega)^2\\hbar\\,d\\omega$ ⇒ $g(\\omega)\\,d\\omega=\\frac{V\\hbar^3\\omega^2d\\omega}{\\pi^2\\hbar^3c^3}=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}$ ✓ — la forma que usará el tratamiento en $\\omega$ (y que la Nota 24 heredará con $c\\to c_s$ y $\\times\\frac32$: tres polarizaciones en vez de dos).'
      ],
    },
    {
      id: 'ej22-3',
      title: 'La cadena ζ(4): de la integral a U ∝ T⁴',
      source: 'professor',
      difficulty: 2,
      type: 'calculo',
      statement:
        'La cadena completa de las págs. 7–8: desde $\\ln Q=-\\frac{V}{\\pi^2c^3\\hbar^3}\\int_0^{\\infty}\\epsilon^2\\ln\\left(1-e^{-\\beta\\epsilon}\\right)d\\epsilon$, recupere $\\ln Q=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$ (expansión del logaritmo, integral patrón, $\\zeta(4)=\\frac{\\pi^4}{90}$) y el recuadro $U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ vía $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_V$. Indique el paso cuyo desarrollo el apunte deja implícito.',
      hint: 'ln(1−x) = −Σxⁿ/n con x = e^{−βε}; ∫₀^∞ ε²e^{−nβε}dε = 2/(nβ)³; y ∂_T(kT)³ = 3k(kT)².',
      solution: [
        '**La expansión.** Con $x=e^{-\\beta\\epsilon}$: $\\ln(1-x)=-\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$, de modo que $-\\ln\\left(1-e^{-\\beta\\epsilon}\\right)=\\sum_{n=1}^{\\infty}\\frac1ne^{-n\\beta\\epsilon}$ y $\\ln Q=\\frac{V}{\\pi^2c^3\\hbar^3}\\sum_{n=1}^{\\infty}\\frac1n\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}d\\epsilon$ — el intercambio suma-integral es legítimo porque la serie converge uniformemente para $\\beta\\epsilon>0$. (El paso implícito del apunte — la errata de su primera línea garbled — es justamente esta expansión con su signo.)',
        '**Término a término.** $\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}d\\epsilon=\\frac{2}{(n\\beta)^3}$ (la integral patrón: $\\Gamma(3)=2!=2$), así que $\\ln Q=\\frac{V}{\\pi^2\\hbar^3c^3}\\frac2{\\beta^3}\\sum_{n=1}^{\\infty}\\frac1{n^4}=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\,\\zeta(4)$. Con el dato del apunte, $\\zeta(4)=\\frac{\\pi^4}{90}$: $\\ln Q=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$ ✓ — con $\\beta=\\frac1{kT}$.',
        '**La energía interna.** $U=kT^2\\frac{\\partial}{\\partial T}\\left[\\frac{\\pi^2V}{45(c\\hbar)^3}(kT)^3\\right]=kT^2\\cdot\\frac{\\pi^2V}{45(c\\hbar)^3}\\cdot3k(kT)^2=\\frac{3\\pi^2V(kT)^4}{45(c\\hbar)^3}=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ ✓ — el recuadro de la pág. 8 (la línea intermedia del apunte, «$3\\left(\\frac kk T\\right)^2k^3$», está garbled: errata registrada; la derivada correcta es $3k(kT)^2$).',
        '**La lectura del resultado.** $\\frac UV\\propto T^4$ sin $N$ y sin $\\mu$: el gas de fotones no tiene ecuación de estado en $N$ — su única termodinámica es $U(V,T)$. Es la ley de Stefan-Boltzmann para la densidad de energía (el profesor la recuadra sin nombrarla; el nombre es complemento de esta plataforma), y es la primera ley de potencias pura del curso: solo $V$ y $T$.'
      ],
    },
    {
      id: 'ej22-4',
      title: 'El tratamiento en ω: Planck y la verificación de consistencia',
      source: 'professor',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El tratamiento en $\\omega$ de punta a punta (págs. 8–9): (a) reescriba la densidad de estados como $g(\\omega)\\,d\\omega=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}$ y $\\ln Q=-\\frac{V}{\\pi^2c^3}\\int_0^{\\infty}\\omega^2\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega$; (b) obtenga $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_V$ con la derivada limpia y la distribución de Planck $\\rho(\\omega,T)=\\frac{\\hbar}{\\pi^2c^3}\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$ (recuadro); (c) verifique dimensionalmente $\\rho$ y compruebe que $\\frac UV=\\int_0^{\\infty}\\rho\\,d\\omega$ reproduce el $U$ del ejercicio anterior.',
      hint: 'd/dβ[ln(1−e^{−βℏω})] = ℏω/(e^{βℏω}−1); y con x = βℏω, ∫₀^∞ x³dx/(e^x−1) = 6ζ(4) = π⁴/15.',
      solution: [
        '**(a) El cambio de variable.** De $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$ con $\\varepsilon=\\hbar\\omega$: $\\varepsilon^2d\\varepsilon=(\\hbar\\omega)^2\\cdot\\hbar\\,d\\omega$, así que $g(\\omega)\\,d\\omega=\\frac{V\\hbar^3\\omega^2d\\omega}{\\pi^2\\hbar^3c^3}=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}$ — el Jacobiano $\\hbar$ (el que el apunte marca EN ROJO) come las tres $\\hbar$ del denominador. Entonces $\\ln Q=-\\int g(\\omega)\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega=-\\frac{V}{\\pi^2c^3}\\int_0^{\\infty}\\omega^2\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega$.',
        '**(b) La derivada limpia y Planck.** $\\frac{\\partial}{\\partial\\beta}\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)=\\frac{\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}=\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$ (regla de la cadena; los signos garbled de la transcripción se resuelven así: el $-$ del $-\\ln$ y el $-$ de la derivada del interior se cancelan). Entonces $U=-\\frac{\\partial\\ln Q}{\\partial\\beta}=\\frac{V\\hbar}{\\pi^2c^3}\\int_0^{\\infty}\\frac{\\omega^3d\\omega}{e^{\\beta\\hbar\\omega}-1}=\\int_0^{\\infty}\\rho(\\omega,T)\\,d\\omega$ con $\\rho(\\omega,T)=\\frac{\\hbar}{\\pi^2c^3}\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$ — el recuadro «Planck\'s blackbody radiation distribution» de la pág. 9.',
        '**(c) La verificación dimensional.** $\\left[\\frac{\\hbar\\omega^3}{c^3}\\right]=\\frac{\\text{J·s}\\cdot\\text{s}^{-3}}{\\text{m}^3\\text{s}^{-3}}=\\frac{\\text{J·s}}{\\text{m}^3}$ ✓ — energía por unidad de volumen por unidad de $\\omega$: $\\rho\\,d\\omega$ es una densidad de energía, que es lo que $\\frac UV=\\int\\rho\\,d\\omega$ afirma.',
        '**(c) La verificación de consistencia.** Con $x=\\beta\\hbar\\omega$, $d\\omega=\\frac{kT}{\\hbar}dx$: $\\frac UV=\\frac{\\hbar}{\\pi^2c^3}\\left(\\frac{kT}{\\hbar}\\right)^4\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}$, y $\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}=\\sum_{n=1}^{\\infty}\\int_0^{\\infty}x^3e^{-nx}dx=\\sum_{n=1}^{\\infty}\\frac{3!}{n^4}=6\\zeta(4)=\\frac{\\pi^4}{15}$ — la MISMA técnica del ejercicio anterior, un peldaño más arriba en la escalera $\\Gamma$. Resultado: $\\frac UV=\\frac{\\pi^2(kT)^4}{15\\hbar^3c^3}$, exactamente el recuadro $U/V$ de la pág. 8 ✓ — dos rutas (derivar $\\ln Q$ en $T$, o integrar $\\rho$ en $\\omega$), un mismo número: la marca de un formalismo sano. Y la lección estructural de regalo: el fotón deja correr su espectro hasta $\\infty$ sin daño (no hay $N$ que normalizar y el $e^{-\\beta\\hbar\\omega}$ apaga el ultravioleta); el fonón de la Nota 24 tendrá que cortar en $\\omega_D$, porque su red solo tiene $3N$ grados de libertad que contar.'
      ],
    },
  ],

  applications: [
    'El fondo cósmico de microondas: el universo entero como cavidad de cuerpo negro a $T=2.725$ K — su espectro es la curva de Planck más precisa jamás medida, y las anisotropías de $10^{-5}$ se leen sobre esa caja de resonancia. La ley $\\rho(\\omega,T)$ de esta clase es el termómetro de la cosmología (complemento: la nota no lo menciona).',
    'Pirometría y temperatura de color: el desplazamiento del máximo de Planck ($\\lambda_{max}T=2.898\\times10^{-3}$ m·K — complemento de esta clase, vía la ley de desplazamiento) es como se mide la temperatura de estrellas, hornos y filamentos — el rojo del horno que se azulea al calentar.',
    'El arquetipo $\\mu=0$ del curso: la Nota 23 instala este gas como el caso particular de la $\\Xi^{BE}$ con $\\mu=0$; la Nota 24 (Debye) hereda TODA la maquinaria fotón→fonón ($c\\to c_s$, $\\times\\frac32$: tres polarizaciones, corte $\\omega_D$); la 25 generaliza el aparato de densidades de estados; y las tres zetas del curso ($\\zeta(4)$ aquí, $\\zeta(2)$ en 27, $\\zeta(3/2)$ en 29–31) son una sola técnica aplicada a tres gases cuánticos.',
    'La ley $T^4$ en la práctica: $\\frac UV=aT^4$ con $a=\\frac{\\pi^2k^4}{15\\hbar^3c^3}$ gobierna la radiación térmica de todo lo caliente — de las pérdidas por radiación de un cuerpo a la relación con el flujo $\\sigma T^4$ que Stefan y Boltzmann midieron antes de que la mecánica estadística existiera (nombre añadido en complemento: el profesor recuadra la fórmula sin bautizarla).'
  ],

  synthesis: [
    'La tesis de la nota, dicha en el encabezado: la radiación de cuerpo negro ES «An Ideal Gas of Photons» — y la hipótesis que decide todo es la no conservación de $N$ (el «However» de la pág. 1): sin $N$ fijo no hay $\\mu$, las sumas de ocupación quedan libres y la $Q$ factoriza modo a modo: $Q=\\prod_k\\left(1-e^{-\\beta\\epsilon_k}\\right)^{-1}$ — la serie geométrica de la Nota 18 con $\\mu=0$.',
    'El conteo es la geometría del octante de la Nota 13p en una variable nueva: ondas estacionarias con nodos en las paredes cuantizan $\\vec k=\\frac{\\pi}{L}\\vec n$; la esfera $R=\\frac{kL}{\\pi}$ y su octante dan $\\Phi(k)=\\frac{Vk^3}{6\\pi^2}$ y $g(k)\\,dk=\\frac{Vk^2\\,dk}{2\\pi^2}$; el cambio $\\varepsilon=\\hbar ck$ (dispersión lineal ⇒ potencia $\\varepsilon^2$) y el factor 2 de polarización producen la densidad de estados EN ROJO: $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$.',
    'El ancla $10^{28}$ re-reciclada: la banda de estados para la partícula masiva con los datos de 13p ($T=300$ K, $m=10^{-22}$ g, $L=10$ cm, banda del 1%) vuelve a dar $\\approx10^{28}$ — el número-firma del profesor que autoriza el paso suma→integral en TODO el curso.',
    'La técnica serie-integral-ζ nace aquí: $-\\ln\\left(1-e^{-\\beta\\epsilon}\\right)=\\sum\\frac1ne^{-n\\beta\\epsilon}$, la integral patrón $\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon=\\frac2{a^3}$ y el dato $\\zeta(4)=\\frac{\\pi^4}{90}$ cierran $\\ln Q=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$ — la primera función zeta del curso; la misma estructura volverá en Debye ($\\omega^3$, $6\\zeta(4)=\\frac{\\pi^4}{15}$) y en los metales ($\\zeta(2)=\\frac{\\pi^2}6$).',
    'Los dos recuadros: $U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ (pág. 8 — la ley $T^4$, Stefan-Boltzmann para la densidad de energía, sin nombre en el apunte) y $\\rho(\\omega,T)=\\frac{\\hbar}{\\pi^2c^3}\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}$ (pág. 9 — «Planck\'s blackbody radiation distribution»). El doble tratamiento $\\varepsilon\\to\\omega$ muestra que la física no depende de la variable de conteo, y $\\frac UV=\\int\\rho\\,d\\omega$ es la verificación de consistencia entre los dos caminos.',
    'La posición de bisagra: primera aplicación COMPLETA del formalismo a un gas cuántico real — la Nota 23 la retro-referencia como el caso canónico de la BE, la Nota 24 la hereda íntegra (fotón→fonón), la 25 generaliza su densidad de estados y la 27 repetirá su técnica ζ. Y el contraste que deja apuntado: el fotón no necesita corte espectral (no hay $N$ que normalizar — el $e^{-\\beta\\hbar\\omega}$ apaga el ultravioleta solo), mientras el fonón de Debye sí ($3N$ modos): la misma maquinaria, dos contabilidades.'
  ],

  date: 'sin fecha visible (finales de abril – principios de mayo de 2025)',
  syllabus: 'U4 · Tema 23',
  provenance:
    'Base: Nota 22 del profesor (10 págs., sin fecha visible en las marcas de página — ventana contextual finales de abril a principios de mayo de 2025), analizada en statistical-knowledge/notes/NOTA_22.md. El cuerpo de la clase sigue el apunte página a página (la cavidad y el «However», las ondas estacionarias, el calentamiento 13p con el ancla 10²⁸, la g en rojo, la ζ(4), los dos recuadros U y ρ de Planck); los ejemplos 1–2 desarrollan los cálculos del propio profesor (el ancla y la integral patrón) y el ejemplo 3, con los límites Rayleigh-Jeans/Wien, la catástrofe ultravioleta y la ley de desplazamiento, es complemento de plataforma claramente marcado — no aparecen en la nota, que se corta tras el recuadro de Planck.',
}
