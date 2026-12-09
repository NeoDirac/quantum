// ════════════════════════════════════════════════════════════════════════════
// FÍSICA ESTADÍSTICA — Parte B: Lote 1, Notas 14, 14p y 15
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español), construido EXCLUSIVAMENTE a partir
// de los análisis persistidos en statistical-knowledge/:
//   · notes/NOTA_14.md  — Some Statistical Concepts (11 págs., 25-3-2025)
//   · notes/NOTA_14P.md — Mathematical Tools for Distributions and Ensembles (14 págs.)
//   · notes/NOTA_15.md  — Statistical Calculation of the Entropy of an Ideal Gas (7 págs., 26-3-2025)
// y de la orientación didáctica registrada (DIDACTIC_ORIENTATION.md): las
// lagunas detectadas (Stirling demostrada, Lagrange formalizada, la convención
// de β, el reescalado γi = Pi/R, el hueco del N!) se implementan como pistas
// y pasos revelables; los «ejercicios representativos a preparar» aparecen
// como aplicaciones de las pistas y como preguntas de examen. Nada se
// inventa: cada ecuación y cada frase citada es rastreable a su nota.
//
// Orden dentro del Lote 1: Nota 14 (order 4) → Nota 14p (order 5) → Nota 15
// (order 6). La numeración y los títulos originales del profesor se conservan
// SIEMPRE; el cuerpo didáctico es texto original de la plataforma.

import type { SmLesson } from './types'

export const LESSON_L1_B: SmLesson[] = [
  // ════════════════════════════════════════════════════════════════════════
  // NOTA 14 — SOME STATISTICAL CONCEPTS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-14',
    nota: 'Nota 14',
    originalTitle: 'Some Statistical Concepts',
    lote: 1,
    order: 4,
    title: 'Contar microestados y maximizar la entropía',
    tagline: 'La tabla de 4 partículas y 2 niveles, el conteo Ω = N!/∏nᵢ!, la entropía de Gibbs y la maximización con restricciones que hace aparecer la función de partición y la distribución de Boltzmann.',
    difficulty: 2,
    pages: 11,
    figure: 'counting',
    vignette:
      'Es la **nota teórica central del bloque** (clase del 25-3-2025, entre las Notas 13 y 15): la que pasa de «contar microestados» a **predecir la distribución de equilibrio**. El profesor construye primero la tabla ancla — 4 partículas $a,b,c,d$ en dos niveles, los **16 microestados** (A–P) agrupados en **5 macroestados** (págs. 1–2) — y la generaliza: el conteo $\\Omega=\\frac{N!}{\\prod n_i!}$ (ec. (1), recuadrada, pág. 3). Después el puente completo: la **hipótesis de Boltzmann** $S=k\\ln\\Omega$ (recuadrada, pág. 5), **Stirling** con su control numérico ($\\ln100!\\approx364$ frente a $361$), la **entropía de Gibbs** $S=-k\\sum n_i\\ln\\frac{n_i}{N}$ (recuadrada, pág. 7), su diferencial $dS$ (ec. (3), pág. 8) y la maximización con DOS restricciones que hace aparecer la **función de partición** (pág. 9).\n\nEl clímax es el **recuadro ROJO de la pág. 11**: $P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$ — la distribución de Maxwell–Boltzmann. La lección que estructura el curso entero: **toda la estadística de equilibrio nace de maximizar $S$ con restricciones** — el patrón que repetirán las Notas 16 (ensembles), 17 (gran canónica) y 18 (las tres estadísticas). Y la frase conceptual que el profesor deja recuadrada en la pág. 5: «The maximum macrostate corresponds to the equilibrium state» — el puente micro→macro que justifica todo lo demás.',
    setup: [
      'El sistema ancla de la nota: cuatro partículas $a,b,c,d$ que pueden ocupar dos niveles $\\varepsilon_1$ y $\\varepsilon_2$ — la tabla completa (págs. 1–2) enumera los **16 microestados** (A…P) y los agrupa en **5 macroestados** (I–V), con $2^4=16$ como conteo de control. «The particles are assumed to be physically identical».',
      'La definición clave: para especificar un MACROESTADO basta indicar **cuántas partículas hay en cada estado disponible** — la **distribución** $\\{n_1,n_2,\\ldots,n_r\\}$ («a distribution function that specifies how the particles are distributed over the available states», pág. 2).',
      'El conteo central (ec. (1), recuadrada, pág. 3) — cuántas formas hay de repartir $N$ bolas en $r$ cajas con $n_1$ en la primera…: \n$$\\Omega=\\frac{N!}{n_1!\\,n_2!\\cdots n_r!}$$',
      'La probabilidad del macroestado $J$ (ec. (2), pág. 4), bajo la hipótesis de equiprobabilidad de los microestados (el postulado heredado de la Nota 13): \n$$P_J=\\frac{\\Omega_J}{r^N}=\\frac{N!}{\\prod_{i=1}^r n_i!}\\cdot\\frac1{r^N}$$',
      'La hipótesis de Boltzmann (recuadrada, pág. 5): \n$$S=k\\ln\\Omega$$\n con la aproximación de Stirling para los factoriales grandes: $\\ln x!\\approx x\\ln x-x$ (control del profesor: $\\ln100!\\approx364$ frente a $100\\ln100-100=361$).',
      'Sistema aislado: $N=\\text{ct}$, $U=\\text{ct}$, con $U=\\sum_{i=1}^r n_i\\varepsilon_i$; toda redistribución debe cumplir \n$$dN=\\sum_i dn_i=0\\qquad dU=\\sum_i\\varepsilon_i\\,dn_i=0$$\n — las DOS restricciones de la maximización.',
    ],
    derivation: {
      intro:
        'Primero la tabla ancla (16 microestados, 5 macroestados) y su lectura; después el conteo general $\\Omega$ y la probabilidad $P_J$ con su pico; el puente $S=k\\ln\\Omega$ + Stirling hasta la entropía de Gibbs y su diferencial; y el clímax: la maximización con dos restricciones que hace aparecer la función de partición y, en el recuadro rojo de la pág. 11, la distribución de Maxwell–Boltzmann.',
      steps: [
        {
          title: 'La tabla 4×2 completa',
          text: 'Cuatro partículas $a,b,c,d$ pueden estar en dos niveles $\\varepsilon_1,\\varepsilon_2$: el profesor escribe la tabla COMPLETA de los **16 microestados** (A…P, págs. 1–2) antes de abstraer — conteo tocable antes de fórmula. Agrupados por ocupaciones quedan **5 macroestados**: I(4,0) con $\\Omega=1$, II(3,1) con $\\Omega=4$, III(2,2) con $\\Omega=6$, IV(1,3) con $\\Omega=4$ y V(0,4) con $\\Omega=1$ — probabilidades $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$. Control: $2^4=16$. Y la frase clave: «The particles are assumed to be physically identical».',
        },
        {
          title: 'El macroestado es una distribución {nᵢ}',
          text: 'Para especificar un macroestado basta indicar cuántas partículas hay en cada nivel: la **distribución** $\\{n_1,\\ldots,n_r\\}$ (pág. 2). La pregunta motora: «in how many different ways N balls can be arranged in r boxes such that there are $n_1$ in the first box…». Respuesta (ec. (1), recuadrada, pág. 3): $\\Omega=\\frac{N!}{n_1!\\,n_2!\\cdots n_r!}$. La escala real: «Real Thermodynamics deals with $10^{23}$ particles and $10^{15}$ energy levels».',
        },
        {
          title: 'La probabilidad del macroestado y el pico',
          text: 'Con todos los microestados equiprobables, la ec. (2) da la probabilidad del macroestado $J$: $P_J=\\frac{\\Omega_J}{r^N}$. La gráfica del apunte — $\\ln\\Omega_J$ contra $J$ — muestra un pico estrecho en $\\tilde n$ (el «most probable macrostate»): para sistemas con muchas partículas, $P_J$ y $\\Omega_J$ tienen un pico EXTREMADAMENTE agudo y los macroestados vecinos son despreciables. El recuadro de la pág. 5 lo condensa: «The maximum macrostate corresponds to the equilibrium state».',
        },
        {
          title: 'La entropía de Boltzmann del macroestado',
          text: 'La hipótesis de Boltzmann (recuadrada, pág. 5): $S=k\\ln\\Omega$, con $\\Omega$ definida en términos de las variables que cuentan los microestados del macroestado. Para la distribución: $S=k\\ln\\left(\\frac{N!}{n_1!\\cdots n_r!}\\right)$. Como $N$ y los $n_i$ son enormes, entra **Stirling** (subrayada): $\\ln x!\\approx x\\ln x-x$, con el control numérico del profesor — para $x=100$, $\\ln100!\\approx364$ frente a $100\\ln100-100=361$.',
        },
        {
          title: 'La cadena hasta la entropía de Gibbs',
          text: 'Se aplica Stirling a todos los factoriales: $S=k\\left[(N\\ln N-N)-\\sum_i(n_i\\ln n_i-n_i)\\right]$. Como $\\sum_i n_i=N$, los términos lineales ($-N$ y $+N$) se cancelan: $S=k\\left[N\\ln N-\\sum_i n_i\\ln n_i\\right]=k\\sum_i n_i\\ln\\frac{N}{n_i}$. Reorganizando (recuadrada, pág. 7): $S=-k\\sum_{i=1}^r n_i\\ln\\frac{n_i}{N}=-Nk\\sum_i\\frac{n_i}{N}\\ln\\frac{n_i}{N}$ — la **entropía de Gibbs** de la distribución.',
        },
        {
          title: 'La forma diferencial dS',
          text: 'Se deriva expandiendo el logaritmo: $dS=-k\\sum_i\\left[\\ln n_i\\,dn_i+n_i\\frac{dn_i}{n_i}-\\ln N\\,dn_i-n_i\\frac{dN}{N}\\right]$. Usando $dN=\\sum dn_i$ y $\\sum\\frac{n_i}{N}=1$, los términos extra se cancelan y queda (ec. (3), recuadrada, pág. 8): $dS=-k\\sum_{i=1}^r\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i$. Vale para cualquier proceso «when no restriction is imposed on the nature of the redistribution of the particles».',
        },
        {
          title: 'Sistema aislado: las DOS restricciones',
          text: 'La energía interna es $U=\\sum_{i=1}^r n_i\\varepsilon_i$. Para un sistema aislado, $N$ y $U$ son constantes, así que toda redistribución cumple $dN=\\sum dn_i=0$ y $dU=\\sum\\varepsilon_i\\,dn_i=0$. En el equilibrio $S$ es máxima ($dS=0$); pero como hay DOS restricciones, se suman los términos $\\alpha\\,dN=\\alpha\\sum dn_i$ y $\\beta\\,dU=\\beta\\sum\\varepsilon_i\\,dn_i$: $dS+\\alpha\\,dN+\\beta\\,dU=0$.',
        },
        {
          title: '«Each term must be zero»',
          text: 'Sustituyendo el $dS$ de la ec. (3): $\\sum_i\\left[-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i\\right]dn_i=0$. «Collecting terms» y exigiendo que cada coeficiente se anule (los multiplicadores han absorbido las restricciones): $-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i=0$. Despejando: $\\frac{n_i}{N}=e^{\\alpha/k}e^{\\beta\\varepsilon_i/k}$ — «These are the conditions for equilibrium» (pág. 9). El apunte lo hace informalmente; es la técnica de los multiplicadores de Lagrange — LA técnica del curso.',
        },
        {
          title: 'La función de partición y el recuadro rojo',
          text: 'Normalizando: $\\sum_i\\frac{n_i}{N}=1=e^{\\alpha/k}\\sum_i e^{\\beta\\varepsilon_i/k}$, así que $e^{\\alpha/k}=\\frac1{\\mathcal Z}$ con $\\mathcal Z=\\sum_{i=1}^r e^{\\beta\\varepsilon_i/k}$ — «This quantity plays a very important role… it is called the partition function» (pág. 9). Evaluando $dS$ en el equilibrio: $dS=-\\beta\\,dU+k\\ln\\mathcal Z\\,dN$, y comparando con la primera ley, la nota identifica $\\beta=-\\frac1T$ y $\\mu=kT\\ln\\mathcal Z$. Resultado final (recuadro en ROJO, pág. 11): $P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$ — la distribución de Maxwell–Boltzmann.',
        },
      ],
    },
    keyResults: [
      { label: 'Microestados de un macroestado', latex: '\\Omega=\\frac{N!}{n_1!\\,n_2!\\cdots n_r!}', note: 'Ec. (1), recuadrada (pág. 3): el peso del macroestado {nᵢ}.' },
      { label: 'Probabilidad del macroestado', latex: 'P_J=\\frac{\\Omega_J}{r^N}=\\frac{N!}{\\prod_i n_i!}\\cdot\\frac1{r^N}', note: 'Ec. (2): presupone equiprobabilidad de los microestados.' },
      { label: 'Hipótesis de Boltzmann', latex: 'S=k\\ln\\Omega', note: 'Recuadrada en la pág. 5; con Stirling a renglón seguido.' },
      { label: 'Entropía de Gibbs', latex: 'S=-k\\sum_{i=1}^r n_i\\ln\\frac{n_i}{N}=-Nk\\sum_i\\frac{n_i}{N}\\ln\\frac{n_i}{N}', note: 'Recuadrada en la pág. 7: la entropía de una distribución.' },
      { label: 'Forma diferencial', latex: 'dS=-k\\sum_{i=1}^r\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i', note: 'Ec. (3) (pág. 8): válida para cualquier redistribución.' },
      { label: 'Función de partición', latex: '\\mathcal Z=\\sum_{i=1}^r e^{\\beta\\varepsilon_i/k},\\qquad e^{\\alpha/k}=\\frac1{\\mathcal Z}', note: '«It is called the partition function» (pág. 9).' },
      { label: 'Distribución de Maxwell–Boltzmann', latex: 'P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z},\\qquad \\beta=-\\frac1T,\\quad \\mu=kT\\ln\\mathcal Z', note: 'El recuadro rojo de la pág. 11 — el final de la nota.' },
    ],
    hints: [
      {
        id: 'h14-1',
        kind: 'reconocimiento',
        title: '¿Microestado o macroestado?',
        text: 'La distinción más rentable del bloque: un **microestado** dice QUIÉN está dónde (las columnas $\\varepsilon_1/\\varepsilon_2$ de la tabla); un **macroestado** dice solo CUÁNTOS hay en cada nivel (la distribución $\\{n_i\\}$). En el sistema 4×2: 16 microestados (A–P) y 5 macroestados (I–V). Y el matiz fino: las partículas son «physically identical» pero el conteo las ETIQUETA ($a,b,c,d$) — ése es exactamente el espíritu de Maxwell–Boltzmann.',
        application: {
          steps: [
            { title: 'Enumera los 16', text: 'Cada microestado es una columna de la tabla (págs. 1–2): A: $\\{abcd\\,|\\,-\\}$, B: $\\{abc\\,|\\,d\\}$, …, P: $\\{-\\,|\\,abcd\\}$ — control: $2^4=16$, dos opciones por partícula.' },
            { title: 'Agrupa por ocupaciones', text: 'Contando solo CUÁNTOS: I(4,0), II(3,1), III(2,2), IV(1,3), V(0,4) — cinco macroestados con $\\Omega=1,4,6,4,1$ microestados y probabilidades $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$.' },
            { title: 'Cuida el matiz «idénticas»', text: '«The particles are assumed to be physically identical» (pág. 2) y sin embargo el conteo las distingue por etiqueta: la aparente contradicción ES Maxwell–Boltzmann. El factor $N!$ que la resolverá (paradoja de Gibbs) es una pieza que este bloque deja pendiente (Notas 15/18).' },
          ],
        },
      },
      {
        id: 'h14-2',
        kind: 'planteamiento',
        title: '¿Cuántos microestados tiene un macroestado?',
        text: 'La pregunta motora de la pág. 3: «in how many different ways N balls can be arranged in r boxes such that there are $n_1$ in the first box…». La respuesta (ec. (1), recuadrada) es el coeficiente multinomial $\\Omega=\\frac{N!}{n_1!\\cdots n_r!}$ — la misma combinatoria que el binomio-multinomio de la Nota 14p.',
        application: {
          steps: [
            { title: 'Verifica con la tabla', text: '$\\Omega_{III}=\\frac{4!}{2!\\,2!}=6$ (los microestados F–K), $\\Omega_{II}=\\frac{4!}{3!\\,1!}=4$, $\\Omega_I=1$: la fórmula reproduce el conteo hecho a mano, con las factoriales expandidas numéricamente como hace el profesor (pág. 4).' },
            { title: 'Escala el conteo', text: 'El ejemplo del apunte: 10 partículas en 3 niveles dan $3^{10}=59.049$ microestados frente a solo ~60 macroestados distinguibles. La escala real: $10^{23}$ partículas y $10^{15}$ niveles.' },
            { title: 'Variante de práctica', text: 'Cuatro partículas y TRES niveles: $3^4=81$ microestados; macroestados = las soluciones de $n_1+n_2+n_3=4$, que son 15 (combinaciones con repetición). La misma tabla, un nivel más — ejercicio propuesto en la orientación.' },
          ],
        },
      },
      {
        id: 'h14-3',
        kind: 'planteamiento',
        title: 'P_J, el pico y el equilibrio',
        text: 'La ec. (2) asigna a cada macroestado su probabilidad: $P_J=\\frac{\\Omega_J}{r^N}$. Ojo: PRESUPONE que todos los microestados son equiprobables — la hipótesis de la Nota 13, conviene citarla como tal. Consecuencia: el macroestado más probable es el de más microestados, y su pico es EXTREMADAMENTE agudo cuando $N$ crece.',
        application: {
          steps: [
            { title: 'Reconoce la hipótesis', text: 'En la tabla: $P_{III}=\\frac6{16}$ solo si los 16 microestados pesan lo mismo: equiprobabilidad como postulado (heredado de la Nota 13), no como teorema.' },
            { title: 'Lee la gráfica del apunte', text: '$\\ln\\Omega_J$ contra $J$: pico estrecho en $\\tilde n$, el «most probable macrostate»; los macroestados vecinos tienen probabilidad despreciable para $N$ grande.' },
            { title: 'Conecta con el 1/√N', text: 'La nitidez del pico no es un acto de fe: es la anchura relativa $1/\\sqrt N$ de la Nota 14p. Con $10^{23}$ partículas, la banda de probabilidad es una aguja — y el recuadro de la pág. 5 se cumple: «The maximum macrostate corresponds to the equilibrium state».' },
          ],
        },
      },
      {
        id: 'h14-4',
        kind: 'tecnica',
        title: 'Stirling con control numérico',
        text: 'La herramienta que hace tractable $\\Omega$: $\\ln x!\\approx x\\ln x-x$ (subrayada en el apunte). El profesor la controla numéricamente: para $x=100$, $\\ln100!\\approx364$ frente a $100\\ln100-100=361$. La web añade la idea de la demostración (laguna registrada: el apunte solo verifica numéricamente).',
        application: {
          steps: [
            { title: 'Haz el control del profesor', text: '$\\ln100!\\approx364$ y $100\\ln100-100\\approx361$: error relativo de ~1% con $x=100$ — y cada vez mejor: la aproximación es asintótica.' },
            { title: 'La idea de la demostración (complemento)', text: '$\\ln x!=\\ln1+\\ln2+\\cdots+\\ln x$ es una suma de barras bajo la curva $\\ln t$: $\\sum\\ln n\\approx\\int_1^x\\ln t\\,dt=x\\ln x-x+1$ — el área bajo la curva explica la fórmula.' },
            { title: 'Cuándo NO usarla', text: 'Con los números de la tabla ($x=4$): $\\ln4!\\approx3.18$ frente a $4\\ln4-4\\approx1.55$ — pésima. Stirling es herramienta del límite termodinámico, no de las tablas de juguete.' },
            { title: 'Aplícala a S', text: '$S=k[\\ln N!-\\sum_i\\ln n_i!]\\;\\to\\;k[(N\\ln N-N)-\\sum_i(n_i\\ln n_i-n_i)]$: los términos lineales se cancelan porque $\\sum_i n_i=N$ — el paso clave hacia Gibbs.' },
          ],
        },
      },
      {
        id: 'h14-5',
        kind: 'tecnica',
        title: 'La maximización, bien hecha: Lagrange',
        text: 'El corazón de la nota (págs. 8–10). En el equilibrio $S$ es máxima, pero los $dn_i$ NO son independientes: arrastran $dN=0$ y $dU=0$. El apunte suma $\\alpha\\,dN+\\beta\\,dU$ y exige que «each term must be zero»; formalmente, son **multiplicadores de Lagrange** — LA técnica del curso (laguna registrada: formalizar lo que el apunte deja informal).',
        application: {
          steps: [
            { title: 'Monta la ecuación', text: '$dS+\\alpha\\,dN+\\beta\\,dU=0$ con $dS=-k\\sum\\ln\\frac{n_i}{N}dn_i$, $dN=\\sum dn_i$ y $dU=\\sum\\varepsilon_i\\,dn_i$.' },
            { title: 'Colecciona términos', text: '$\\sum_i\\left[-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i\\right]dn_i=0$: con las restricciones absorbidas por los multiplicadores, cada corchete debe anularse por separado.' },
            { title: 'Despeja la condición de equilibrio', text: '$-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i=0\\;\\Rightarrow\\;\\frac{n_i}{N}=e^{\\alpha/k}e^{\\beta\\varepsilon_i/k}$ — «These are the conditions for equilibrium».' },
            { title: 'Normaliza', text: '$1=\\sum\\frac{n_i}{N}=e^{\\alpha/k}\\sum e^{\\beta\\varepsilon_i/k}$ define $e^{\\alpha/k}=1/\\mathcal Z$ — y la función de partición entra en escena.' },
          ],
        },
      },
      {
        id: 'h14-6',
        kind: 'tecnica',
        title: 'La identificación de β y μ',
        text: 'Los multiplicadores no son abstractos: evaluando $dS$ con la distribución de equilibrio sale $dS=-\\beta\\,dU+k\\ln\\mathcal Z\\,dN$; comparando con la primera ley, la nota fija $\\beta=-\\frac1T$ y $\\mu=kT\\ln\\mathcal Z$. Cuidado con la convención: el exponente del profesor lleva $\\beta<0$; McQuarrie escribe $e^{-\\beta E}$ con $\\beta>0$ — la web unifica como $e^{-\\varepsilon/kT}$ (decisión registrada).',
        application: {
          steps: [
            { title: 'Evalúa dS en el equilibrio', text: 'Con $\\frac{n_i}{N}=\\frac{e^{\\beta\\varepsilon_i/k}}{\\mathcal Z}$: $\\ln\\frac{n_i}{N}=\\frac{\\beta\\varepsilon_i}{k}-\\ln\\mathcal Z$, así que $dS=-\\beta\\sum\\varepsilon_i\\,dn_i+k\\ln\\mathcal Z\\sum dn_i=-\\beta\\,dU+k\\ln\\mathcal Z\\,dN$.' },
            { title: 'Compara con la primera ley', text: 'De $dU=T\\,dS-p\\,dV+\\mu\\,dN$ sale $dS=\\frac{dU}T+\\frac pT dV-\\frac\\mu T dN$: el término en $dU$ fija $\\beta=-\\frac1T$; del término en $dN$ la nota lee $\\mu=kT\\ln\\mathcal Z$.' },
            { title: 'Unifica la convención', text: 'Con $\\beta=-\\frac1T$, $e^{\\beta\\varepsilon_i/k}=e^{-\\varepsilon_i/kT}$ — idéntico a McQuarrie con $\\beta=\\frac1{k_BT}$. Una sola física, dos grafías: en la web, $e^{-\\varepsilon/kT}$.' },
          ],
        },
      },
      {
        id: 'h14-7',
        kind: 'interpretacion',
        title: 'Qué dice el recuadro rojo',
        text: '$P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$ (pág. 11, en rojo): las poblaciones decaen exponencialmente con la energía, y $Z$ normaliza — pero no es un mero factor de escala: $\\mu=kT\\ln\\mathcal Z$ lo conecta con la Termodinámica. La lección de fondo del bloque: TODA la estadística de equilibrio sale de maximizar $S$ con restricciones.',
        application: {
          steps: [
            { title: 'Lee la fórmula', text: 'Estados altos, poblaciones exponencialmente menores; $T$ es el mando (a $T$ alta la distribución se aplana, a $T$ baja todo cae al mínimo). $Z=\\sum e^{-\\varepsilon_i/kT}$ garantiza $\\sum P_i=1$.' },
            { title: 'Sigue el hilo del curso', text: 'La Nota 16 repite la MISMA maximización a nivel de ensembles ($W(a)$); la 17 añade la restricción de número (gran canónica); la 18 la generaliza a las tres estadísticas — la maquinaria de esta nota es la llave maestra.' },
            { title: 'Reconoce el patrón', text: 'Contar ($\\Omega$) → entropizar ($S=k\\ln\\Omega$) → maximizar con restricciones → distribución de equilibrio: ese esqueleto es el patrón que el curso repetirá de aquí en adelante.' },
          ],
        },
      },
      {
        id: 'h14-8',
        kind: 'verificacion',
        title: 'El sistema 4×2 en números',
        text: 'El cierre numérico propuesto en la orientación: verificar el recuadro rojo sobre la tabla. Con las energías que el profesor asigna en la Nota 14p ($\\varepsilon_1=1$, $\\varepsilon_2=2$) y $kT=\\frac1{\\ln3}$, la distribución de Boltzmann debe devolver un macroestado ENTERO de la tabla.',
        application: {
          steps: [
            { title: 'Calcula los factores de Boltzmann', text: '$e^{-\\varepsilon_1/kT}=e^{-\\ln3}=\\frac13$ y $e^{-\\varepsilon_2/kT}=e^{-2\\ln3}=\\frac19$; entonces $Z=\\frac13+\\frac19=\\frac49$.' },
            { title: 'Aplica la fórmula', text: '$P_1=\\frac{1/3}{4/9}=\\frac34$ y $P_2=\\frac{1/9}{4/9}=\\frac14$.' },
            { title: 'Multiplica por N = 4', text: '$\\bar n_1=4\\cdot\\frac34=3$ y $\\bar n_2=1$: las ocupaciones medias son exactamente el macroestado II (3,1) de la tabla.' },
            { title: 'Interpreta', text: 'A esa temperatura el equilibrio cae en II; con otra $T$ se desplaza — el mando térmico que la tabla sola no tenía. Fórmula y tabla se dan la mano: ése es el estilo de comprobación del profesor.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e14-1', q: 'Defina microestado y macroestado y, con la tabla de 4 partículas en 2 niveles, cuente los microestados del macroestado (2,2) y su probabilidad.', hintIndex: 0 },
      { id: 'e14-2', q: 'Enuncie la fórmula $\\Omega=N!/\\prod n_i!$ y verifíquela con los cinco macroestados de la tabla 4×2.', hintIndex: 1 },
      { id: 'e14-3', q: 'Partiendo de $S=k\\ln\\Omega$, obtenga la entropía de Gibbs $S=-k\\sum n_i\\ln(n_i/N)$ mediante la aproximación de Stirling.', hintIndex: 3 },
      { id: 'e14-4', q: 'Realice la maximización de $S$ para un sistema aislado con las restricciones $dN=0$ y $dU=0$ (multiplicadores de Lagrange) y obtenga la distribución de equilibrio y la función de partición.', hintIndex: 4 },
      { id: 'e14-5', q: 'Identifique los multiplicadores comparando $dS$ con la primera ley y escriba la distribución de Maxwell–Boltzmann del recuadro final.', hintIndex: 5 },
    ],
    commonMistakes: [
      'Confundir microestado con macroestado: en el sistema 4×2 hay 16 microestados (A–P) pero solo 5 macroestados (I–V); el macroestado se especifica SOLO con las ocupaciones $\\{n_1,\\ldots,n_r\\}$.',
      'Leer «physically identical» como «indistinguibles para el conteo»: las partículas son idénticas físicamente pero el conteo las ETIQUETA ($a,b,c,d$) — ése es el matiz de Maxwell–Boltzmann que anticipa la paradoja de Gibbs (pendiente en las Notas 15/18).',
      'Perder las restricciones al maximizar: si no se suman $\\alpha\\,dN+\\beta\\,dU$, los $dn_i$ NO son independientes y no vale «cada término debe ser cero»; primero las restricciones, después la colección de términos.',
      'El signo de β: la nota del profesor obtiene $\\beta=-\\frac1T$ porque su exponente es $e^{\\beta\\varepsilon_i/k}$ (β negativo); la convención de McQuarrie es $e^{-\\beta E}$ con $\\beta=+\\frac1{k_BT}$ — la web unifica como $e^{-\\varepsilon_i/kT}$: la física es la misma.',
      'Usar Stirling fuera de su terreno: con $x=4$ (¡la tabla!) el error es enorme ($\\ln4!\\approx3.18$ frente a $4\\ln4-4\\approx1.55$); es una herramienta del límite termodinámico (el control del profesor: $x=100$ ya da 364 frente a 361).',
    ],
    prerequisites: ['sm-13'],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 14p — MATHEMATICAL TOOLS FOR DISTRIBUTIONS AND ENSEMBLES
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-14p',
    nota: 'Nota 14p',
    originalTitle: 'Mathematical Tools for Distributions and Ensembles',
    lote: 1,
    order: 5,
    title: 'Herramientas de probabilidad: medias, fluctuaciones y el paseo aleatorio',
    tagline: 'Promedios, varianza, Poisson, Gaussiana y binomio — con el paseo aleatorio como modelo físico: su anchura relativa 1/√N explica por qué el pico del equilibrio es agudo.',
    difficulty: 2,
    pages: 14,
    figure: 'gaussian',
    vignette:
      'Es la **nota-herramienta** del bloque 14 (paralela a la 13pp para la 13): el aparato de probabilidad que los ensembles y las fluctuaciones van a necesitar, con referencias explícitas del profesor — **McQuarrie, cap. 1** y **Reif, cap. 1** para el paseo aleatorio. Abre reutilizando la tabla 4×2 de la Nota 14 con $\\varepsilon_1=1$, $\\varepsilon_2=2$, y calcula la energía media $\\overline{\\mathcal E}_T=6.0$ con aritmética decimal visible (pág. 2). Después desarrolla el arsenal: momentos y varianza ($\\sigma^2=\\overline{u^2}-\\bar u^2$), la **Poisson** (con sus fotones de láser), la **Gaussiana** con la campana dibujada y sus bandas 68.3–95.4–99.7 (pág. 5), y el binomio-multinomio con la suma restringida $\\sum^*$.\n\nEl corazón físico es el **paseo aleatorio** (págs. 7–14): su distribución $W_N(n_1)$ y $P_N(m)$ (recuadradas), sus promedios con el **truco de derivar** respecto a $p$ ($\\bar n_1=pN$, recuadrado) y su varianza $\\sigma^2=Npq$ — de donde sale el resultado conceptual de la nota: **la anchura relativa cae como $1/\\sqrt N$**. Ese $1/\\sqrt N$ es la matemática que faltaba tras el «pico agudo» de la Nota 14 (pág. 5): con $10^{23}$ pasos la anchura relativa es $\\sim10^{-11}$ — por eso el macroestado máximo domina. Y cuando $N$ crece, el paseo se vuelve **Gaussiano** (pág. 14): la campana universal que reaparecerá en la distribución de Maxwell.',
    setup: [
      'El promedio (pág. 1): variables discretas $u_1\\ldots u_M$ con probabilidades $p(u_j)$: \n$$\\bar u=\\frac{\\sum_j u_j\\,p(u_j)}{\\sum_j p(u_j)}\\;\\;\\text{(si }\\sum_j p(u_j)=1:\\ \\bar u=\\sum_j u_jp(u_j)\\text{)}$$\n y para cualquier función: $\\overline{f(u)}=\\sum_j f(u_j)\\,p(u_j)$ — con $f(u_j)=u_j^m$, los **momentos**.',
      'El ejemplo continuado de la Nota 14: la tabla 4×2 con $\\varepsilon_1=1$, $\\varepsilon_2=2$ — energías totales $E_T=4,5,6,7,8$ con probabilidades $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$.',
      'La varianza (pág. 3): \n$$\\overline{(u-\\bar u)^2}=\\sum_j(u_j-\\bar u)^2P(u_j)=\\overline{u^2}-\\bar u^2\\qquad\\sigma=\\sqrt{\\overline{u^2}-\\bar u^2}$$',
      'La distribución de Poisson (págs. 3–4): \n$$p(m)=\\frac{a^me^{-a}}{m!}$$\n — discreta ($m=0,1,2,\\ldots$); el uso físico del profesor: los fotones de un láser que impactan un detector en un intervalo de tiempo dado.',
      'La distribución Gaussiana (págs. 4–5): \n$$p(x)=\\frac1{(2\\pi\\sigma^2)^{1/2}}e^{-\\frac{(x-\\bar x)^2}{2\\sigma^2}}\\qquad-\\infty\\le x\\le\\infty$$\n con las bandas empíricas dibujadas: 68.3% en $\\pm\\sigma$, 95.4% en $\\pm2\\sigma$, 99.7% en $\\pm3\\sigma$.',
      'El binomio y el multinomio (págs. 6–7): \n$$(x+y)^N=\\sum_{N_1=0}^N\\frac{N!}{N_1!(N-N_1)!}\\,x^{N_1}y^{N_2}\\qquad(N_2=N-N_1)$$\n el asterisco $\\sum^*$ marca la suma RESTRINGIDA; el coeficiente multinomial ES el $\\Omega$ de la Nota 14.',
      'El paseo aleatorio (págs. 7–10, «Reif ch. 1»): desplazamientos sucesivos de longitud $\\ell$, derecha con probabilidad $p$ e izquierda con $q$, **$p+q=1$ (recuadrado)**; la posición es $x=m\\ell$ con $m=n_1-n_2=2n_1-N$ y $-N\\le m\\le N$.',
    ],
    derivation: {
      intro:
        'Primero el formalismo de promedios y momentos con el ejemplo continuado de la tabla 4×2; la varianza y $\\sigma$; después las tres distribuciones de trabajo (Poisson, Gaussiana, binomio-multinomio); y el modelo físico que lo encarna todo: el paseo aleatorio — su distribución, sus promedios con el truco de derivar, su varianza $Npq$ y el límite gaussiano que corona la nota con la anchura relativa $1/\\sqrt N$.',
      steps: [
        {
          title: 'Promedios: la media de la tabla es 6.0',
          text: 'Para variables discretas: $\\bar u=\\sum_j u_jp(u_j)$, y para cualquier función $\\overline{f(u)}=\\sum_j f(u_j)p(u_j)$. El ejemplo continuado: con $\\varepsilon_1=1$, $\\varepsilon_2=2$, las energías totales valen $E_T=4,5,6,7,8$ con probabilidades $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$, y el cálculo explícito (pág. 2) da $\\overline{\\mathcal E}_T=4\\cdot\\frac1{16}+5\\cdot\\frac4{16}+6\\cdot\\frac6{16}+7\\cdot\\frac4{16}+8\\cdot\\frac1{16}=6.0$. La media coincide con el macroestado más probable (III).',
        },
        {
          title: 'Momentos y varianza',
          text: 'Con $f(u_j)=u_j^m$ se definen los **momentos**: primero ($m=1$), segundo ($m=2$), … enésimo (subrayado en el apunte). La **varianza** («the variance (or dispersion) of a distribution») se deriva expandiendo el cuadrado: $\\overline{(u-\\bar u)^2}=\\overline{u^2}-2\\bar u^2+\\bar u^2=\\overline{u^2}-\\bar u^2$, y $\\sigma$ es su raíz. El detalle tipográfico crítico: $\\overline{n_1^2}$ (media del cuadrado) no es $\\bar n_1^2$ (cuadrado de la media) — la posición de la barra decide.',
        },
        {
          title: 'La Poisson y sus fotones',
          text: '$p(m)=\\frac{a^me^{-a}}{m!}$ — una distribución **discreta** ($m=0,1,2,\\ldots$); que el apunte la llame «continuous» es una errata reconocida. El uso físico: contar los fotones de un láser que impactan un detector en un intervalo dado. Dos verificaciones completas: la normalización $\\sum_m p(m)=e^{-a}e^a=1$ y la media $\\bar m=a$ — con el desplazamiento de índice $j=m-1$ y la serie de $e^a$.',
        },
        {
          title: 'La Gaussiana y la regla de las áreas',
          text: '$p(x)=\\frac1{(2\\pi\\sigma^2)^{1/2}}e^{-\\frac{(x-\\bar x)^2}{2\\sigma^2}}$ en $-\\infty\\le x\\le\\infty$: «the value of the variance controls the width of the Gaussian distribution». La campana dibujada (pág. 5) trae las bandas empíricas: **68.3%** central en $\\pm\\sigma$ (34.1+34.1), **95.4%** en $\\pm2\\sigma$, **99.7%** en $\\pm3\\sigma$ — «the areas contain the probability accumulated between each standard deviation». Y el uso físico: la Gaussiana es «fundamental for linking microscopic phenomena to macroscopic ones» — de la estadística de Boltzmann–Gibbs a la distribución de velocidades de Maxwell.',
        },
        {
          title: 'Binomio, multinomio y la ∑*',
          text: 'El binomio $(x+y)^N=\\sum_{N_1=0}^N\\frac{N!}{N_1!(N-N_1)!}x^{N_1}y^{N_2}$ (con $N_2=N-N_1$): el coeficiente «is the division of N distinguishable particles into two groups». El asterisco marca que la segunda suma está RESTRINGIDA ($N_2$ depende de $N_1$). El multinomio (subrayado) generaliza a $r$ grupos — y su coeficiente ES el $\\Omega=\\frac{N!}{\\prod n_i!}$ de la Nota 14: herramienta y aplicación, la misma combinatoria.',
        },
        {
          title: 'El paseo aleatorio: W_N(n₁) y P_N(m)',
          text: 'Una partícula da $N$ pasos de longitud $\\ell$: derecha con probabilidad $p$, izquierda con $q$, **$p+q=1$** (recuadrado) y sin memoria. La posición es $x=m\\ell$ con $m=n_1-n_2=2n_1-N$ y $-N\\le m\\le N$. Una secuencia concreta vale $p^{n_1}q^{n_2}$ y hay $\\frac{N!}{n_1!n_2!}$ secuencias: $W_N(n_1)=\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}$, normalizada porque $\\sum W_N=(p+q)^N=1$. El cambio a $m$ (recuadrado): $P_N(m)=\\frac{N!}{\\left[\\frac{N+m}2\\right]!\\left[\\frac{N-m}2\\right]!}p^{\\frac{N+m}2}q^{\\frac{N-m}2}$ — la probabilidad de $n_1$ pasos a la derecha determina la posición $m$.',
        },
        {
          title: 'El truco de derivar: n̄₁ = pN',
          text: 'La técnica estrella (pág. 11): $n_1p^{n_1}=p\\frac{\\partial(p^{n_1})}{\\partial p}$ — derivar respecto a $p$ hace bajar el exponente. Entonces $\\bar n_1=\\sum n_1W_N(n_1)=p\\frac\\partial{\\partial p}\\sum\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}=p\\frac\\partial{\\partial p}(p+q)^N=pN(p+q)^{N-1}=pN$ (recuadrado). Ídem $\\bar n_2=qN$, con $\\bar n_1+\\bar n_2=N$; y para la posición: $\\bar m=N(p-q)$ — «if $p=q$, $\\bar m=0$»: el caminante simétrico no va a ninguna parte **en promedio**.',
        },
        {
          title: 'La varianza: σ² = Npq',
          text: 'Segunda pasada del truco: $\\overline{n_1^2}=p\\frac d{dp}\\left[pN(p+q)^{N-1}\\right]=p\\left[N(p+q)^{N-1}+pN(N-1)(p+q)^{N-2}\\right]$. Con $p+q=1$: $\\overline{n_1^2}=Np[1+p(N-1)]=(Np)^2+Npq$ (usando $p=1-q$). Restando el cuadrado de la media, $\\overline{(\\Delta n_1)^2}=Npq$ y $\\sigma=(Npq)^{1/2}$: la fluctuación absoluta crece como $\\sqrt N$.',
        },
        {
          title: 'El 1/√N y el límite gaussiano',
          text: 'El resultado conceptual de la nota: la **anchura relativa** $\\frac{\\Delta^*n_1}{\\bar n_1}=\\frac{\\sqrt{Npq}}{Np}=\\frac1{\\sqrt N}\\sqrt{\\frac qp}$ y, con $p=q=\\tfrac12$, exactamente $\\frac1{\\sqrt N}$. Con $N=10^{23}$ la anchura relativa es $\\sim10^{-11}$: ésa es la matemática del «pico agudo» de la Nota 14 (pág. 5). Y para $N$ muy grande, $n_1$ pasa a ser continua y $W(n_1)=(2\\pi Npq)^{-1/2}e^{-\\frac{(n_1-\\bar n_1)^2}{2Npq}}$ — la Gaussiana con $\\sigma^2=Npq$ (pág. 14), el destino universal del paseo.',
        },
      ],
    },
    keyResults: [
      { label: 'Identidad de la varianza', latex: '\\sigma^2=\\overline{u^2}-\\bar u^2,\\qquad \\sigma=\\sqrt{\\overline{u^2}-\\bar u^2}' },
      { label: 'Distribución de Poisson', latex: 'p(m)=\\frac{a^me^{-a}}{m!},\\qquad \\bar m=a', note: 'Discreta (m = 0, 1, 2, …): los fotones del láser en el detector.' },
      { label: 'Distribución Gaussiana', latex: 'p(x)=\\frac1{(2\\pi\\sigma^2)^{1/2}}\\,e^{-\\frac{(x-\\bar x)^2}{2\\sigma^2}}', note: '68.3% en ±σ · 95.4% en ±2σ · 99.7% en ±3σ.' },
      { label: 'Paseo aleatorio: probabilidad', latex: 'W_N(n_1)=\\frac{N!}{n_1!(N-n_1)!}\\,p^{n_1}q^{N-n_1}', note: 'Normalizada por el binomio: ∑W_N = (p+q)^N = 1.' },
      { label: 'Paseo aleatorio: posición', latex: 'P_N(m)=\\frac{N!}{\\left[\\frac{N+m}2\\right]!\\left[\\frac{N-m}2\\right]!}\\,p^{\\frac{N+m}2}q^{\\frac{N-m}2}' },
      { label: 'Promedios y fluctuación', latex: '\\bar n_1=pN,\\qquad \\bar m=N(p-q),\\qquad \\sigma^2=Npq', note: 'Todos con el truco de derivar respecto a p.' },
      { label: 'Anchura relativa', latex: '\\frac{\\Delta^*n_1}{\\bar n_1}=\\sqrt{\\frac qp}\\,\\frac1{\\sqrt N};\\qquad p=q=\\tfrac12\\ \\Rightarrow\\ \\frac{\\Delta^*n_1}{\\bar n_1}=\\frac1{\\sqrt N}', note: 'La matemática del pico agudo de la Nota 14; límite gaussiano con σ² = Npq.' },
    ],
    hints: [
      {
        id: 'h14p-1',
        kind: 'reconocimiento',
        title: 'Medias y momentos: la tabla heredada',
        text: 'La nota abre reutilizando la tabla 4×2 de la Nota 14, ahora con $\\varepsilon_1=1$ y $\\varepsilon_2=2$. El formalismo: $\\bar u=\\sum_j u_jp(u_j)$ para lo discreto (pág. 1) — y su versión con integrales para lo continuo (pág. 5): el paso discreto→continuo hay que hacerlo explícito (laguna registrada).',
        application: {
          steps: [
            { title: 'Calcula la media como el profesor', text: '$\\overline{\\mathcal E}_T=4\\cdot\\frac1{16}+5\\cdot\\frac4{16}+6\\cdot\\frac6{16}+7\\cdot\\frac4{16}+8\\cdot\\frac1{16}=0.25+1.25+2.25+1.75+0.50=6.0$ — la aritmética decimal visible del apunte (pág. 2).' },
            { title: 'Observa la coincidencia', text: 'La media (6.0) coincide con el macroestado más probable (III, $E_T=6$): en distribuciones simétricas, media y moda se encuentran.' },
            { title: 'Completa con la σ (ejercicio de la orientación)', text: '$\\overline{E_T^2}=16\\cdot\\frac1{16}+25\\cdot\\frac4{16}+36\\cdot\\frac6{16}+49\\cdot\\frac4{16}+64\\cdot\\frac1{16}=1+6.25+13.5+12.25+4=37$; con $\\bar u^2=36$: $\\sigma^2=1$, $\\sigma=1$ — las energías viven en la banda $6\\pm1$.' },
          ],
        },
      },
      {
        id: 'h14p-2',
        kind: 'tecnica',
        title: 'σ²: media del cuadrado menos cuadrado de la media',
        text: 'La identidad de la varianza, derivada expandiendo el cuadrado — y el aviso tipográfico: $\\overline{n_1^2}$ (media del cuadrado) NO es $\\bar n_1^2$ (cuadrado de la media). El apunte mismo resbala ahí (errata registrada de la pág. 13): la posición de la barra lo decide todo.',
        application: {
          steps: [
            { title: 'Expande el cuadrado', text: '$\\overline{(u-\\bar u)^2}=\\overline{u^2}-2\\bar u\\,\\overline u+\\bar u^2$: el término cruzado es $2\\bar u\\cdot\\bar u=2\\bar u^2$ porque $\\bar u$ ya es un número.' },
            { title: 'Junta y saca la raíz', text: '$\\sigma^2=\\overline{u^2}-\\bar u^2$ y $\\sigma=\\sqrt{\\overline{u^2}-\\bar u^2}$ — la identidad de la pág. 3, lista para usar.' },
            { title: 'Aplícala a la tabla', text: 'Con $u=E_T$: $\\overline{u^2}=37$ y $\\bar u^2=36$ dan $\\sigma^2=1$ — el mismo 1 del cálculo directo: la identidad funciona.' },
          ],
        },
      },
      {
        id: 'h14p-3',
        kind: 'planteamiento',
        title: 'La Poisson y sus fotones',
        text: '$p(m)=\\frac{a^me^{-a}}{m!}$ — DISCRETA ($m=0,1,2,\\ldots$); que el apunte la llame «continuous» es una errata reconocida del original. El uso físico: los fotones de un láser que impactan un detector en un intervalo dado. Sus dos verificaciones (normalización y media $=a$) son el modelo de derivación corta.',
        application: {
          steps: [
            { title: 'Normaliza', text: '$\\sum_{m=0}^\\infty\\frac{a^me^{-a}}{m!}=e^{-a}\\sum\\frac{a^m}{m!}=e^{-a}e^a=1$: la serie de $e^a$ hace el trabajo.' },
            { title: 'Deriva la media', text: '$\\bar m=e^{-a}\\sum_{m=1}^\\infty\\frac{m\\,a^m}{m!}=a\\,e^{-a}\\sum_{j=0}^\\infty\\frac{a^j}{j!}=a$ (con el desplazamiento $j=m-1$): la media es el parámetro.' },
            { title: 'El problema de los fotones', text: 'Con media $a$ fotones por intervalo: $P(0)=e^{-a}$ (detector en silencio) y $P(a)=\\frac{a^ae^{-a}}{a!}$ — el máximo vive en la media. (La Poisson como límite del binomio: complemento registrado, no contenido del apunte.)' },
          ],
        },
      },
      {
        id: 'h14p-4',
        kind: 'interpretacion',
        title: 'La Gaussiana y la regla 68-95-99.7',
        text: 'La campana dibujada (pág. 5) con sus bandas: 68.3% de la probabilidad en $\\pm\\sigma$, 95.4% en $\\pm2\\sigma$, 99.7% en $\\pm3\\sigma$ — «the areas contain the probability accumulated between each standard deviation». La física del profesor: «when σ is very small, the curve is very peaked», y la Gaussiana es «fundamental for linking microscopic phenomena to macroscopic ones» — de la Boltzmann–Gibbs a la distribución de Maxwell.',
        application: {
          steps: [
            { title: 'Usa la regla como sensor', text: 'Un resultado a $2\\sigma$ de la media tiene ~4.6% de probabilidad; a $3\\sigma$, ~0.3%: los tres sigmas son la frontera de lo sospechoso.' },
            { title: 'Conecta σ con el pico', text: 'Poca $\\sigma$ ⇒ campana picuda: el mismo lenguaje del «pico agudo» de la Nota 14 — la Gaussiana es su forma universal.' },
            { title: 'Anticipa el destino del paseo', text: 'El paseo aleatorio de esta nota termina en Gaussiana (pág. 14): la campana no es una distribución más — es adonde va el binomio cuando $N$ crece.' },
          ],
        },
      },
      {
        id: 'h14p-5',
        kind: 'planteamiento',
        title: 'El binomio, el multinomio y la ∑*',
        text: 'El coeficiente del binomio «is the division of N distinguishable particles into two groups» — exactamente el $\\Omega$ de la Nota 14. El asterisco $\\sum^*$ es notación propia del profesor: marca la suma RESTRINGIDA (el segundo índice no es libre: $N_2=N-N_1$). El multinomio (subrayado) generaliza a $r$ grupos.',
        application: {
          steps: [
            { title: 'Reconoce el coeficiente', text: '$\\frac{N!}{N_1!(N-N_1)!}$ es el $\\Omega$ del macroestado $(N_1,N-N_1)$: la misma combinatoria de la Nota 14, ahora como función generatriz.' },
            { title: 'Lee el asterisco', text: 'En la doble suma $\\sum_{N_1}\\sum_{N_2}^{*}$ la estrella avisa: solo entran los términos con $N_1+N_2=N$; sin ella, la suma contaría de más.' },
            { title: 'Genera la normalización', text: 'Con $x=p$, $y=q$: $(p+q)^N=\\sum W_N(n_1)=1$ — la normalización del paseo aleatorio es este mismo teorema del binomio.' },
          ],
        },
      },
      {
        id: 'h14p-6',
        kind: 'tecnica',
        title: 'El truco de derivar respecto a p',
        text: 'La técnica de examen de la nota (pág. 11, mostrada dos veces): $n_1p^{n_1}=p\\frac\\partial{\\partial p}(p^{n_1})$ — derivar respecto a $p$ hace bajar el exponente, y las sumas con $n_1$ se calculan derivando el binomio $(p+q)^N$ en vez de sumar término a término. Merece demostración paso a paso (laguna registrada).',
        application: {
          steps: [
            { title: 'Ve la identidad', text: 'Derivar $p^{n_1}$ respecto a $p$ baja el exponente: $p\\frac\\partial{\\partial p}p^{n_1}=n_1p^{n_1}$ — así el factor $n_1$ aparece gratis.' },
            { title: 'Intercambia suma y derivada', text: '$\\bar n_1=\\sum n_1W_N(n_1)=p\\frac\\partial{\\partial p}\\sum\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}=p\\frac\\partial{\\partial p}(p+q)^N=pN(p+q)^{N-1}=pN$ (recuadrado), con $p+q=1$.' },
            { title: 'Repítelo para m', text: '$\\bar n_2=qN$ por simetría; $\\bar m=\\bar n_1-\\bar n_2=N(p-q)$ — «if $p=q$, $\\bar m=0$»: el caminante simétrico no avanza en promedio.' },
          ],
        },
      },
      {
        id: 'h14p-7',
        kind: 'tecnica',
        title: 'La varianza del paseo: σ² = Npq',
        text: 'La segunda pasada del truco — derivar DOS veces: con $(p\\frac d{dp})^2$ se calcula $\\overline{n_1^2}$ sin tocar las sumas. El resultado intermedio se reorganiza con $p+q=1$ y, al restar el cuadrado de la media, solo sobrevive $Npq$.',
        application: {
          steps: [
            { title: 'Deriva la media ya calculada', text: '$\\overline{n_1^2}=p\\frac d{dp}\\left[pN(p+q)^{N-1}\\right]=p\\left[N(p+q)^{N-1}+pN(N-1)(p+q)^{N-2}\\right]$.' },
            { title: 'Pon p+q=1 y reorganiza', text: '$\\overline{n_1^2}=Np+p^2N(N-1)=Np[1+p(N-1)]=Npq+(Np)^2$, usando $1-p=q$.' },
            { title: 'Resta el cuadrado de la media', text: '$\\overline{(\\Delta n_1)^2}=Npq+(Np)^2-(Np)^2=Npq$, así que $\\sigma=(Npq)^{1/2}$: la fluctuación ABSOLUTA crece como $\\sqrt N$ — apunta el dato para la siguiente pista.' },
          ],
        },
      },
      {
        id: 'h14p-8',
        kind: 'interpretacion',
        title: 'El 1/√N: por qué el equilibrio es nítido',
        text: 'El resultado conceptual de la nota: la anchura RELATIVA $\\frac{\\Delta^*n_1}{\\bar n_1}=\\frac{\\sqrt{Npq}}{Np}=\\frac1{\\sqrt N}\\sqrt{\\frac qp}$ — con $p=q=\\tfrac12$, exactamente $\\frac1{\\sqrt N}$. Con $N=10^{23}$ la anchura relativa es $\\sim10^{-11}$: ésa es la matemática del pico agudo de la Nota 14 (pág. 5) y el mismo patrón $N^{-1/2}$ que el libro traerá para la energía (McQuarrie 17-38).',
        application: {
          steps: [
            { title: 'Haz la cuenta simbólica', text: 'Con $p=q=\\tfrac12$: $\\sigma=\\sqrt{N/4}=\\frac{\\sqrt N}2$ y $\\bar n_1=\\frac N2$, así que $\\frac{\\sigma}{\\bar n_1}=\\frac1{\\sqrt N}$.' },
            { title: 'Pon el número grande', text: '$N=10^{23}$ ⇒ anchura relativa $\\approx10^{-11}$: una banda de una cienmilmillonésima — en la práctica, una aguja. Los macroestados vecinos NO compiten.' },
            { title: 'Cierra el círculo', text: 'Ahora el recuadro de la Nota 14 («The maximum macrostate corresponds to the equilibrium state») tiene demostración cuantitativa: las fluctuaciones relativas se evaporan como $1/\\sqrt N$.' },
          ],
        },
      },
      {
        id: 'h14p-9',
        kind: 'verificacion',
        title: 'Comprobaciones: del binomio a la Gaussiana',
        text: 'Los cierres rápidos: la normalización por el binomio ($\\sum W_N=(p+q)^N=1$), el rango de $m$ ($-N\\le m\\le N$ — el apunte escribe el signo con errata), y el límite gaussiano $W(n_1)=(2\\pi Npq)^{-1/2}e^{-\\frac{(n_1-\\bar n_1)^2}{2Npq}}$ (pág. 14). La orientación propone verlo: binomio vs Gaussiana en $N=10,50,100$, y una simulación del paseo.',
        application: {
          steps: [
            { title: 'Normaliza gratis', text: '$\\sum_{n_1}W_N(n_1)=(p+q)^N=1$: la distribución nació normalizada — ninguna suma extra que hacer.' },
            { title: 'Verifica el cambio a m', text: 'Con $m=2n_1-N$ y $0\\le n_1\\le N$: $-N\\le m\\le N$ (con la paridad de $N$); $P_N(m)=W_N\\left(\\frac{N+m}2\\right)$ — cuidado con los medios enteros.' },
            { title: 'Compara numéricamente', text: 'Con $p=q=\\tfrac12$, evalúa binomio y Gaussiana en $N=10$, $50$, $100$: la campana se traga las barras a medida que $N$ crece; el error huye hacia las colas.' },
            { title: 'Simula', text: 'Un paseo de $N=100$ y luego $N=1000$, repetido muchas veces: el histograma de $n_1$ se estrecha como $1/\\sqrt N$ — la verificación empírica de la fórmula (ejercicio interactivo propuesto).' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e14p-1', q: 'Con la tabla de energías totales del sistema de 4 partículas y 2 niveles (probabilidades 1/16, 4/16, 6/16, 4/16, 1/16), calcule la energía media y su desviación estándar.', hintIndex: 0 },
      { id: 'e14p-2', q: 'Escriba la distribución de Poisson, verifique su normalización y demuestre que su valor medio es $a$.', hintIndex: 2 },
      { id: 'e14p-3', q: 'Dibuje la distribución Gaussiana con las bandas $\\pm\\sigma$, $\\pm2\\sigma$ y $\\pm3\\sigma$, indicando las probabilidades acumuladas, y explique el papel de $\\sigma$ en la anchura de la campana.', hintIndex: 3 },
      { id: 'e14p-4', q: 'Mediante el truco de derivar respecto a $p$, obtenga $\\bar n_1=pN$ y la varianza $\\sigma^2=Npq$ del paseo aleatorio de $N$ pasos.', hintIndex: 5 },
      { id: 'e14p-5', q: 'Demuestre que la anchura relativa de la distribución del paseo aleatorio cae como $1/\\sqrt N$ (para $p=q=\\tfrac12$) y explique por qué eso justifica que el macroestado máximo domine en un sistema con $10^{23}$ partículas.', hintIndex: 7 },
    ],
    commonMistakes: [
      'Tratar la Poisson como continua: es DISCRETA ($m=0,1,2,\\ldots$); la palabra «continuous» que aparece en el apunte es una errata reconocida del original.',
      'Confundir el cuadrado de la media con la media del cuadrado: $\\sigma^2=\\overline{n_1^2}-\\bar n_1^2$ — dónde está la barra lo decide todo (el apunte mismo lo avisa en su pág. 13).',
      'Escribir el rango de $m$ sin signo: es $-N\\le m\\le N$ (la errata del apunte lo escribe «N ≤ m ≤ N»); y $m=2n_1-N$ tiene la paridad de $N$.',
      'Olvidar la restricción de la $\\sum^*$: en el binomio la segunda suma no es libre ($N_2=N-N_1$); el asterisco del profesor marca justamente eso.',
      'Decir que la fluctuación decrece con $N$: $\\sigma=\\sqrt{Npq}$ CRECE con $N$ — lo que cae es la anchura RELATIVA $\\sigma/\\bar n_1=1/\\sqrt N$ (con $p=q$). Confundir absoluta con relativa invierte la conclusión.',
    ],
    prerequisites: ['sm-14'],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 15 — STATISTICAL CALCULATION OF THE ENTROPY OF AN IDEAL GAS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-15',
    nota: 'Nota 15',
    originalTitle: 'Statistical Calculation of the Entropy of an Ideal Gas',
    lote: 1,
    order: 6,
    title: 'La entropía del gas ideal, calculada desde los microestados',
    tagline: 'El cálculo completo: posiciones → V^N, momentos → esfera 3N de radio √(2mE), Ω = (1/σ₀)∂W/∂E y S = k ln Ω con Stirling, hasta la fórmula final (estructura de Sackur–Tetrode sin el N!).',
    difficulty: 3,
    pages: 7,
    figure: 'entropy',
    vignette:
      'Es la **culminación del bloque 13–15** (clase del 26-3-2025) y la «prueba de fuego» de toda la cadena: la primera **entropía calculada desde los microestados**. El profesor re-deriva comprimida la maquinaria entera (Cavalieri y la capa delgada, la N-esfera, la función $\\Gamma$ — págs. 1–5, su patrón de «recap antes del clímax») y la aplica al gas ideal: las posiciones se integran a $V^N$, los momentos llenan la **esfera de $3N$ dimensiones** de radio $\\sqrt{2mE}$, y de $\\Omega=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}$ (recuadrado, págs. 5–6) sale — con $S=k\\ln\\Omega$ y Stirling — la **fórmula final recuadrada** de la pág. 6.\n\nEl resultado tiene la estructura de **Sackur–Tetrode** — pero **sin el factor $N!$ de indistinguibilidad**: el profesor NO lo introduce en esta nota (hueco consciente que la orientación manda marcar como «paradoja pendiente», sin rellenar en falso). La continuidad es literal: la última línea de la Nota 13 — «Statistical calculation of the entropy of an ideal gas» — es exactamente el **título** de esta nota. Referencia del original: «Groiner ch. 5», casi con certeza **Greiner**, *Thermodynamics and Statistical Mechanics*, cap. 5.',
    setup: [
      'El objeto: $\\Omega(E,V,N)$ — el número de microestados compatibles con el macroestado $(E,V,N)$, medido con la celda de fase $\\sigma_0$; la superficie de energía $\\Sigma(E,V,N)=\\int_{H=E}d\\Sigma$ con $\\Omega=\\Sigma/\\Sigma_0$, o por Cavalieri el volumen: \n$$\\omega(E,V,N)=\\int_{H\\le E}d^{3N}q\\,d^{3N}p$$',
      'La capa delgada: $\\Delta W=W(E+\\Delta E)-W(E)=\\sigma(E)\\,\\Delta E$, es decir $\\sigma(E)=\\frac{\\partial W}{\\partial E}$ — con la analogía del profesor (pág. 2): $W(R)=\\frac43\\pi R^3$, $\\sigma(R)=4\\pi R^2$ («and depends on R»).',
      'El resultado operativo del repaso: \n$$\\Omega(E,V,N)=\\frac{\\sigma(E,V,N)}{\\sigma_0}=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}$$',
      'El gas ideal: \n$$H(q,p)=\\sum_{i=1}^N\\frac{p_i^2}{2m}=\\sum_{\\nu=1}^{3N}\\frac{p_\\nu^2}{2m}$$\n — solo momentos; las posiciones se integran y dan $V^N$.',
      'La esfera de momentos: la condición $H\\le E$ es $\\sum_\\nu p_\\nu^2\\le2mE$ — una esfera de $3N$ dimensiones y radio $R=\\sqrt{2mE}$.',
      'El volumen de la N-esfera por reescalado: \n$$V_N(R)=R^NC_N,\\qquad C_N=\\int_{\\sum\\gamma_i^2\\le1}d\\gamma_1\\cdots d\\gamma_N$$\n con el truco gaussiano y la función $\\Gamma$: $C_N=\\frac{\\pi^{N/2}}{\\frac N2\\Gamma(\\frac N2)}$.',
      'Stirling, usada aquí sin demostrarla (pág. 6): $\\ln n!\\approx n\\ln n-n$ — la herramienta del logaritmo de $\\Gamma(\\frac{3N}2+1)$.',
    ],
    derivation: {
      intro:
        'Primero el repaso comprimido de la maquinaria (Cavalieri, la capa delgada, la analogía de la esfera); después el cálculo nuevo: las posiciones se integran a $V^N$ y los momentos llenan la esfera $3N$-dimensional de radio $\\sqrt{2mE}$; el volumen de la N-esfera con el truco gaussiano y $\\Gamma$; la derivada $\\partial\\omega/\\partial E$ que da $\\Omega$ (recuadrado); y $S=k\\ln\\Omega$ con Stirling hasta la fórmula final — la estructura de Sackur–Tetrode SIN el factor $N!$ (que esta nota no trae).',
      steps: [
        {
          title: 'El repaso: superficie → volumen',
          text: 'El punto de partida (Nota 13): $\\Omega$ mide los microestados compatibles con la superficie de energía $H=E$, en celdas de tamaño $\\sigma_0$. Pero por el teorema de Cavalieri basta calcular el **volumen** $\\omega(E,V,N)=\\int_{H\\le E}d^{3N}q\\,d^{3N}p$: la capa delgada entre $E$ y $E+\\Delta E$ tiene $\\Delta W=\\sigma(E)\\,\\Delta E$, es decir $\\sigma(E)=\\frac{\\partial W}{\\partial E}$. La analogía del profesor reaparece íntegra (pág. 2): $W(R)=\\frac43\\pi R^3$, $\\sigma(R)=4\\pi R^2$ — «and depends on R». Resultado operativo: $\\Omega=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}$.',
        },
        {
          title: 'Las posiciones se integran: V^N',
          text: 'El gas ideal no interactúa: $H=\\sum_{\\nu=1}^{3N}\\frac{p_\\nu^2}{2m}$ contiene solo momentos, así que la condición $H\\le E$ no toca las posiciones. La integral factoriza y cada partícula aporta su volumen: $\\int dV_1\\cdots dV_N=V^N$. Queda $W(E,V,N)=V^N\\int_{H(p)\\le E}d^{3N}p$ — el profesor se autocorrige a la vista: tacha «surface» y escribe «volume» (pág. 2).',
        },
        {
          title: 'La esfera de radio √(2mE)',
          text: 'La condición restante es $\\sum_{\\nu=1}^{3N}p_\\nu^2\\le2mE=(\\sqrt{2mE})^2$: los momentos llenan una **esfera de $3N$ dimensiones** y radio $R=\\sqrt{2mE}$. Todo el cálculo de $\\Omega$ se ha reducido a un problema de geometría: el volumen de esa esfera (multiplicado por $V^N$).',
        },
        {
          title: 'El reescalado: V_N(R) = R^N C_N',
          text: 'Se mide cada momento en unidades del radio: $\\gamma_i=P_i/R$ (sin dimensiones), de modo que $dP_i=R\\,d\\gamma_i$ y los $3N$ diferenciales aportan $R^{3N}$. La condición pasa a ser $\\sum\\gamma_i^2\\le1$ — la esfera **unidad** — y el volumen queda $V_N(R)=R^NC_N$ con $C_N=\\int_{\\sum\\gamma_i^2\\le1}d\\gamma_1\\cdots d\\gamma_N$ un número puro. Toda la dependencia en $E$ queda aislada en el único factor $R^N$.',
        },
        {
          title: 'El truco gaussiano y la Γ',
          text: 'Para calcular $C_N$ se multiplica la gaussiana $N$ veces: $\\int\\cdots\\int e^{-(\\gamma_1^2+\\cdots+\\gamma_N^2)}=\\pi^{N/2}$. La misma integral, leída en cascarones, trae la cáscara $d(R^NC_N)=NR^{N-1}C_N\\,dR$: $NC_N\\int_0^\\infty R^{N-1}e^{-R^2}dR=\\pi^{N/2}$. Con la sustitución $R^2=x$ la integral es $\\frac12\\Gamma(\\frac N2)$, y despejando: $C_N=\\frac{\\pi^{N/2}}{\\frac N2\\Gamma(\\frac N2)}$ — la MISMA fórmula de la Nota 13p (aquí, comprimida).',
        },
        {
          title: 'Ω del gas ideal (recuadrado)',
          text: 'En $3N$ dimensiones y con $R=\\sqrt{2mE}$: $\\omega=\\frac{\\pi^{3N/2}}{\\frac{3N}{2}\\Gamma(\\frac{3N}{2})}R^{3N}V^N$. Al derivar respecto a $E$, el $\\frac{3N}{2}$ de $\\frac d{dE}E^{3N/2}=\\frac{3N}{2}E^{\\frac{3N}{2}-1}$ cancela exactamente el $\\frac1{3N/2}$ del $C_{3N}$. Resultado recuadrado (págs. 5–6): $\\Omega(E,V,N)=\\frac1{\\sigma_0}E^{\\frac{3N}2-1}V^N\\frac{\\pi^{3N/2}}{\\Gamma(\\frac{3N}2)}(2m)^{\\frac{3N}2}$.',
        },
        {
          title: 'S = k ln Ω con Stirling',
          text: '$S=k\\ln[\\cdots]$, y aquí aparece — usada y NO demostrada — la aproximación de Stirling: $\\ln n!\\approx n\\ln n-n$ (el manuscrito la escribe manipulando $(n-1)\\ln(n-1)-(n-1)$, consistente con $\\Gamma(n)=(n-1)!$). El $-1$ del exponente se desprecia frente a $\\frac{3N}2$: $E^{\\frac{3N}2-1}\\approx E^{\\frac{3N}2}$. Con $\\Gamma(\\frac{3N}2+1)=\\frac{3N}2\\Gamma(\\frac{3N}2)$, los logaritmos se reorganizan y $\\frac{2mE\\pi}{3N/2}$ se recombina como $\\frac{4\\pi mE}{3N}$.',
        },
        {
          title: 'La fórmula final y su lectura',
          text: 'Resultado recuadrado (pág. 6): $S(E,V,N)=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]$ — con la celda $\\sigma_0$ en el denominador (la grafía σ/S del manuscrito es ambigua). Es la estructura de **Sackur–Tetrode**: el $\\frac32$ es la dimensionalidad de la esfera ($\\frac32$ por partícula) y el logaritmo lleva volumen y energía **por partícula**. El factor $N!$ de indistinguibilidad NO aparece en esta nota: la fórmula no es exactamente extensiva — el hueco queda marcado como paradoja pendiente.',
        },
      ],
    },
    keyResults: [
      { label: 'Ω como volumen medido en celdas', latex: '\\Omega(E,V,N)=\\frac{\\sigma(E,V,N)}{\\sigma_0}=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}', note: 'Cavalieri: volumen en vez de superficie; capa delgada ΔW = σΔE.' },
      { label: 'Volumen de la N-esfera', latex: 'V_N(R)=\\frac{R^N\\pi^{N/2}}{\\frac N2\\,\\Gamma\\!\\left(\\frac N2\\right)}=R^NC_N', note: 'El truco gaussiano + Γ; la misma fórmula de la Nota 13p, aquí comprimida.' },
      { label: 'Ω del gas ideal', latex: '\\Omega(E,V,N)=\\frac1{\\sigma_0}\\,E^{\\frac{3N}2-1}V^N\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\frac{3N}2\\right)}(2m)^{\\frac{3N}2}', note: 'Recuadrado (págs. 5–6): esfera 3N de radio √(2mE), derivada ∂ω/∂E.' },
      { label: 'Entropía del gas ideal', latex: 'S(E,V,N)=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]', note: 'Recuadrada (pág. 6): estructura de Sackur–Tetrode SIN el factor N!.' },
      { label: 'Stirling (usada aquí sin prueba)', latex: '\\ln n!\\approx n\\ln n-n', note: 'Aparece en la pág. 6 dada por supuesta; su demostración queda como complemento.' },
    ],
    hints: [
      {
        id: 'h15-1',
        kind: 'reconocimiento',
        title: 'El plan: recap antes del clímax',
        text: 'La Nota 15 es la culminación de la cadena 13 → 13p → 13pp → 15: el profesor RE-DERIVA comprimida toda la maquinaria (págs. 1–5) antes del cálculo nuevo. La continuidad es literal: la última línea de la Nota 13 — «Statistical calculation of the entropy of an ideal gas» — es el TÍTULO de esta nota. Saber qué aporta cada pieza es el mapa del tema.',
        application: {
          steps: [
            { title: 'Inventaría las piezas', text: 'Nota 13: $\\Omega=\\sigma/\\sigma_0$, Cavalieri, $S=k\\ln\\Omega$. Nota 13p: el volumen de la N-esfera (truco gaussiano). Nota 13pp: la función $\\Gamma$. Nota 15: aplicar todo al gas ideal.' },
            { title: 'Reconoce la estrategia', text: 'Superficie → volumen (Cavalieri) → derivar ($\\partial W/\\partial E$) → dividir por la celda $\\sigma_0$: el $\\Omega$ sale medido en celdas de fase.' },
            { title: 'Cita bien la referencia', text: 'El original dice «Groiner ch. 5»: casi con certeza **Greiner**, *Thermodynamics and Statistical Mechanics*, cap. 5 (errata registrada — no citar como «Groiner»).' },
          ],
        },
      },
      {
        id: 'h15-2',
        kind: 'planteamiento',
        title: 'De la superficie al volumen: Cavalieri',
        text: 'Contar microestados pide integrar sobre la superficie de energía — difícil; el teorema de Cavalieri permite usar el VOLUMEN $\\omega(E)=\\int_{H\\le E}$ y derivar: la capa delgada $\\Delta W=\\sigma(E)\\,\\Delta E$ define $\\sigma(E)=\\frac{\\partial W}{\\partial E}$. La analogía ancla del profesor (pág. 2): la esfera $W(R)=\\frac43\\pi R^3$ y su $\\sigma(R)=4\\pi R^2$, «and depends on R».',
        application: {
          steps: [
            { title: 'Entiende la capa', text: 'Entre $E$ y $E+\\Delta E$ el volumen crece en $\\Delta W=\\frac{\\partial W}{\\partial E}\\Delta E$: la cáscara; medida en celdas de $\\sigma_0$, $\\Omega=\\frac1{\\sigma_0}\\sigma(E)\\Delta E$.' },
            { title: 'Verifica la analogía', text: 'Esfera: $\\frac d{dR}\\left(\\frac43\\pi R^3\\right)=4\\pi R^2$ — la superficie es la derivada del volumen: la misma relación entre $\\sigma(E)$ y $W(E)$.' },
            { title: 'Escribe el resultado operativo', text: '$\\Omega(E,V,N)=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}$: a partir de aquí, un solo volumen y una derivada.' },
          ],
        },
      },
      {
        id: 'h15-3',
        kind: 'tecnica',
        title: 'Las posiciones se integran: V^N',
        text: 'El Hamiltoniano del gas ideal solo trae momentos: $H=\\sum_{\\nu=1}^{3N}\\frac{p_\\nu^2}{2m}$ — la condición $H\\le E$ no restringe las posiciones. La integral se factoriza y cada partícula aporta su volumen: $\\int dV_1\\cdots dV_N=V^N$. El tachón visible del profesor (pág. 2): «surface» corregido a «volume».',
        application: {
          steps: [
            { title: 'Separa la integral', text: '$\\omega=\\int d^{3N}q\\int_{H(p)\\le E}d^{3N}p$: los $q$ no aparecen en la condición — la parte espacial se hace sola.' },
            { title: 'Integra las posiciones', text: '$V\\cdot V\\cdots V$ ($N$ veces) $=V^N$: son $N$ partículas, no $3N$ — el resbalón clásico es escribir $V^{3N}$.' },
            { title: 'Mira qué queda', text: '$W(E,V,N)=V^N\\int_{\\sum p_\\nu^2\\le2mE}d^{3N}p$: un problema puramente de momentos — la esfera $3N$-dimensional.' },
          ],
        },
      },
      {
        id: 'h15-4',
        kind: 'tecnica',
        title: 'El reescalado γᵢ = Pᵢ/R, limpio y lento',
        text: 'El paso más oscuro del manuscrito (págs. 3–4, con grafías ilegibles — laguna registrada). La idea: medir los momentos en unidades del radio $R=\\sqrt{2mE}$: $\\gamma_i=P_i/R$, sin dimensiones. Cada diferencial aporta un factor $R$ y los $3N$ juntos dan $R^{3N}$; la condición pasa a $\\sum\\gamma_i^2\\le1$ — la esfera unidad.',
        application: {
          steps: [
            { title: 'Cambia la variable', text: '$P_i=R\\gamma_i\\Rightarrow dP_1\\cdots dP_{3N}=R^{3N}\\,d\\gamma_1\\cdots d\\gamma_{3N}$: un $R$ por dimensión.' },
            { title: 'Aísla toda la R', text: '$V_{3N}(R)=R^{3N}C_{3N}$, con $C_{3N}=\\int_{\\sum\\gamma^2\\le1}d\\gamma_1\\cdots d\\gamma_{3N}$ un número PURO (volumen de la esfera unidad), igual para todo $R$.' },
            { title: 'Gana la estructura', text: '$V_N(R)=R^NC_N$: toda la dependencia energética está en $R=\\sqrt{2mE}$ — elevar $R$ a la $N$ es todo el trabajo. (El apunte deriva en $N$ y aplica en $3N$: mantén las dos lecturas.)' },
          ],
        },
      },
      {
        id: 'h15-5',
        kind: 'tecnica',
        title: 'El truco gaussiano y la Γ',
        text: 'Cómo se calcula $C_N$: multiplicar $N$ gaussianas — $\\int\\cdots\\int e^{-(\\gamma_1^2+\\cdots+\\gamma_N^2)}=\\pi^{N/2}$ — y releer la misma integral en cascarones: la cáscara aporta $d(R^NC_N)=NR^{N-1}C_N\\,dR$. La integral superviviente, con $R^2=x$, es $\\frac12\\Gamma(\\frac N2)$.',
        application: {
          steps: [
            { title: 'Factoriza la gaussiana', text: 'La integral $N$-dimensional es el producto de $N$ integrales: $\\left(\\int e^{-t^2}dt\\right)^N=\\pi^{N/2}$ — cada una aporta su $\\sqrt\\pi$.' },
            { title: 'Pasa a cascarones', text: 'En esféricas: $NC_N\\int_0^\\infty R^{N-1}e^{-R^2}dR=\\pi^{N/2}$ — el volumen se recoge cáscara a cáscara.' },
            { title: 'Reconoce la Γ', text: 'Con $x=R^2$ ($dR=\\frac12x^{-1/2}dx$): $\\int_0^\\infty R^{N-1}e^{-R^2}dR=\\frac12\\Gamma\\!\\left(\\frac N2\\right)$; despejando: $C_N=\\frac{\\pi^{N/2}}{\\frac N2\\Gamma(\\frac N2)}$ — la fórmula de la Nota 13p pág. 8.' },
          ],
        },
      },
      {
        id: 'h15-6',
        kind: 'tecnica',
        title: 'La derivada ∂ω/∂E, paso a paso',
        text: 'El paso que el apunte deja implícito (laguna registrada): convertir el volumen en $\\Omega$ derivando respecto a $E$. La clave: $\\frac d{dE}E^{3N/2}=\\frac{3N}2E^{\\frac{3N}2-1}$, y ese $\\frac{3N}2$ cancela EXACTAMENTE el $\\frac1{3N/2}$ del $C_{3N}$ — el resultado queda con $\\Gamma(\\frac{3N}2)$ sin prefactor.',
        application: {
          steps: [
            { title: 'Escribe W con R = √(2mE)', text: '$\\omega=V^N\\,\\frac{\\pi^{3N/2}}{\\frac{3N}2\\,\\Gamma(\\frac{3N}2)}\\,(2mE)^{\\frac{3N}2}$ — con $R^{3N}=(2mE)^{3N/2}$.' },
            { title: 'Deriva', text: '$\\frac{\\partial\\omega}{\\partial E}=V^N\\frac{\\pi^{3N/2}}{\\Gamma(\\frac{3N}2)}(2m)^{\\frac{3N}2}E^{\\frac{3N}2-1}$: el $\\frac{3N}2$ de la derivada se come al $\\frac1{3N/2}$ del $C_{3N}$.' },
            { title: 'Recoge el recuadro', text: '$\\Omega=\\frac1{\\sigma_0}E^{\\frac{3N}2-1}V^N\\frac{\\pi^{3N/2}}{\\Gamma(\\frac{3N}2)}(2m)^{\\frac{3N}2}$ — el número de celdas de la cáscara (recuadrado en el apunte).' },
          ],
        },
      },
      {
        id: 'h15-7',
        kind: 'tecnica',
        title: 'Stirling y el ensamblaje final',
        text: '$S=k\\ln\\Omega$ con $\\Omega$ gigantesco: entra **Stirling** — usada aquí SIN demostración (el manuscrito la escribe manipulando $(n-1)\\ln(n-1)-(n-1)$, consistente con $\\Gamma(n)=(n-1)!$). Con $\\Gamma(\\frac{3N}2+1)=\\frac{3N}2\\Gamma(\\frac{3N}2)$, los logaritmos se reorganizan hasta la fórmula final. La demostración de Stirling (y la gráfica de su error) es el complemento registrado.',
        application: {
          steps: [
            { title: 'Toma el logaritmo', text: '$\\frac Sk=-\\ln\\sigma_0+\\left(\\frac{3N}2-1\\right)\\ln E+N\\ln V+\\frac{3N}2\\ln\\pi+\\frac{3N}2\\ln(2m)-\\ln\\Gamma\\!\\left(\\frac{3N}2\\right)$ — y el $-1$ del exponente se desprecia frente a $\\frac{3N}2$.' },
            { title: 'Aplica Stirling a la Γ', text: '$\\ln\\Gamma\\!\\left(\\frac{3N}2+1\\right)\\approx\\frac{3N}2\\ln\\frac{3N}2-\\frac{3N}2$, y $\\ln\\Gamma(\\frac{3N}2)=\\ln\\Gamma(\\frac{3N}2+1)-\\ln\\frac{3N}2$: ese último término es de orden $\\ln N$ — despreciable frente a los de orden $N$.' },
            { title: 'Recombina y recolecta', text: '$\\frac{3N}2\\ln\\frac{2mE\\pi}{3N/2}=\\frac{3N}2\\ln\\frac{4\\pi mE}{3N}$, y todo cae en $S=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]$ (recuadrada, pág. 6).' },
          ],
        },
      },
      {
        id: 'h15-8',
        kind: 'interpretacion',
        title: 'El hueco del N!: la paradoja pendiente',
        text: 'La fórmula final NO es exactamente extensiva: le falta el factor $N!$ de Gibbs (la corrección de indistinguibilidad) — que el profesor NO introduce en esta nota. La regla didáctica registrada: marcar el hueco como «paradoja pendiente», sin resolverlo en falso; el material futuro del curso lo cerrará. Y la notación avisa: la «σ» del resultado es la celda $\\sigma_0$ (grafía σ/S ambigua del manuscrito).',
        application: {
          steps: [
            { title: 'Aplica el test de extensividad', text: 'Duplicar el sistema $(E,V,N)\\to(2E,2V,2N)$ debería dar $2S$; la fórmula da $2S+2Nk\\ln2$ — un exceso $2Nk\\ln2$: exactamente la firma de la pieza que falta.' },
            { title: 'No lo rellenes en falso', text: 'Dividir $\\Omega$ por $N!$ NO está en esta nota: la web lo muestra como «pendiente de material del profesor» — anticiparlo sí, inventarlo no.' },
            { title: 'Cierra la notación de la celda', text: 'La $\\sigma$ del denominador es la $\\sigma_0$ de $\\Omega=\\sigma/\\sigma_0$ — la misma celda que la cadena del curso conecta con $h^{3N}$ (Nota 13 pág. 9; aquí usada sin cerrar).' },
          ],
        },
      },
      {
        id: 'h15-9',
        kind: 'verificacion',
        title: 'Cerrar el ciclo con la Termodinámica (complemento)',
        text: 'La nota termina en el recuadro; la comprobación de que «la estadística funciona» — extraer $T$ y $P$ del $S$ calculado — es el complemento natural (orientación registrada; la Nota 16 lo insinúa con «Connection with Thermodynamic variables»). Dos derivadas bastan para recuperar la ecuación de estado del gas ideal.',
        application: {
          steps: [
            { title: 'Saca la temperatura', text: '$\\frac{\\partial S}{\\partial E}=Nk\\cdot\\frac32\\cdot\\frac1E=\\frac{3Nk}{2E}=\\frac1T\\;\\Rightarrow\\;E=\\frac32NkT$ — la equipartición, nacida de la dimensionalidad $\\frac32$ de la esfera.' },
            { title: 'Saca la presión', text: '$\\frac{\\partial S}{\\partial V}=\\frac{Nk}V=\\frac PT\\;\\Rightarrow\\;PV=NkT$ — la ecuación de estado, recuperada de puro conteo.' },
            { title: 'El orden de magnitud', text: 'Evaluar $S$ para 1 mol en condiciones estándar y comparar con tablas termodinámicas: el ejercicio de número-ancla de la orientación (con el $N!$ pendiente para el valor absoluto).' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e15-1', q: 'Explique por qué, para el gas ideal, el cálculo de $\\Omega(E,V,N)$ se reduce a hallar el volumen de una esfera de $3N$ dimensiones de radio $\\sqrt{2mE}$, y qué papel juegan las posiciones ($V^N$).', hintIndex: 2 },
      { id: 'e15-2', q: 'Derive el volumen de la N-esfera $V_N(R)=R^NC_N$ mediante el truco gaussiano y la función $\\Gamma$, y obtenga $C_N=\\frac{\\pi^{N/2}}{(N/2)\\,\\Gamma(N/2)}$.', hintIndex: 4 },
      { id: 'e15-3', q: 'Obtenga $\\Omega(E,V,N)$ del gas ideal a partir de $\\partial W/\\partial E$, mostrando la cancelación del factor $\\frac{3N}2$.', hintIndex: 5 },
      { id: 'e15-4', q: 'Aplique la aproximación de Stirling y obtenga la expresión final de $S(E,V,N)$ del gas ideal (la forma de la nota, sin el factor $N!$).', hintIndex: 6 },
      { id: 'e15-5', q: 'Discuta la extensividad de la fórmula obtenida (¿qué le falta y por qué se considera una paradoja pendiente?) y cómo se verificaría el resultado contra la Termodinámica ($\\partial S/\\partial E=1/T$, $\\partial S/\\partial V=P/T$).', hintIndex: 7 },
    ],
    commonMistakes: [
      'Añadir el $N!$ por propia cuenta: ESTA nota no trae el factor de indistinguibilidad — la fórmula final es la del profesor SIN él; el hueco se marca como paradoja pendiente, no se rellena.',
      'Confundir $\\sigma(E)$ (superficie de energía) con $\\sigma_0$ (celda de fase): el resultado final lleva $V/\\sigma_0$ — la celda —; la grafía manuscrita σ/S del original es ambigua (errata registrada).',
      'Escribir $V^{3N}$ o perder un $V$: la integral de las posiciones da $V^N$ — hay $N$ partículas (no $3N$); el $3N$ es la dimensión del espacio de MOMENTOS.',
      'Olvidar la cancelación del $\\frac{3N}2$: al derivar $E^{3N/2}$ aparece $\\frac{3N}2E^{\\frac{3N}2-1}$, que se come exactamente el $\\frac1{3N/2}$ del $C_{3N}$; el $\\Omega$ final lleva $\\Gamma(\\frac{3N}2)$ sin prefactor.',
      'Citar «Groiner»: la referencia del original es **Greiner** (*Thermodynamics and Statistical Mechanics*, cap. 5) — la grafía del manuscrito es errata; y la pág. 7 está en blanco: la nota termina en el recuadro.',
    ],
    prerequisites: ['sm-13', 'sm-13p', 'sm-13pp'],
  },
]
