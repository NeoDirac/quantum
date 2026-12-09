// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 17 «The Grand Canonical Ensemble»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-c.ts, sm-17) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 17 del
// profesor (clase del 8-4-2025, 9 págs.), analizada en notes/NOTA_17.md y
// transcrita en transcripts/TRANS-L1-N17.md. Los ejemplos 1 y 2 desarrollan
// los dos núcleos que el propio profesor deja comprimidos en el apunte (la
// maximización invocada con «following the same steps» en la pág. 4, y el
// desarrollo maestro de las págs. 6–8 con TODO el álgebra del paso de
// Legendre); el ejemplo 3 y los ejercicios son complementos propios conforme
// a las lagunas 1–7 y los «ejercicios representativos a preparar» de
// DIDACTIC_ORIENTATION.md — nada se inventa fuera de esa fuente.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_17: SmLessonEnrichment = {
  objectives: [
    'Motivar el tercer ensemble con el paso físico de la pág. 2 (paredes permeables al paso de partículas ⇒ $N$ variable por sistema; el reservorio impone $T$ y $\\mu$) y distinguir SIEMPRE $N$ (partículas de un sistema) de $\\mathcal N$ (total del ensemble).',
    'Manejar la rejilla de doble índice $a_{Nj}$ (sistemas con $N$ partículas en el estado $j$, cada casilla con su energía $U_{Nj}(V)$) y sus TRES restricciones: réplicas, energía y partículas — el ensemble completo es un sistema aislado también en partículas.',
    'Reproducir la maximización «following the same steps» con TRES multiplicadores hasta $a_{Nj}^{\\,*}=e^{-\\alpha}e^{-\\beta U_{Nj}}e^{-\\gamma N}$, la distribución $P_{Nj}$ y la función de partición gran canónica $\\Xi(V,\\beta,\\gamma)$ — presentada con su letra nombrada, «Greek letter Xi (Ξ, ξ)».',
    'Calcular los promedios $\\bar U=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\beta}\\right)_{V,\\gamma}$, $\\bar N=-\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}$ y $\\bar P=\\frac1\\beta\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{\\beta,\\gamma}$, controlando qué variable se mantiene fija en cada derivada.',
    'Ejecutar el desarrollo maestro de las págs. 6–8: el diferencial de $\\ln\\Xi$, la hipótesis explícita del trabajo $-p\\,dV$, el paso de Legendre («we ADD $d(\\beta\\bar U)+d(\\gamma\\bar N)$ to both sides») y la lectura $S=k\\ln\\Xi+\\frac{\\bar U}T-\\frac\\mu T\\bar N$ hasta el recuadro $TS=kT\\ln\\Xi+U-\\mu N$ y $pV=kT\\ln\\Xi$.',
    'Leer la tabla de la pág. 9 como organizador del bloque: los tres ensembles ($\\Omega\\to S$, $Q\\to F$, $\\Xi\\to pV$) con todas sus recetas — el puente directo hacia las estadísticas de la Nota 18, que se construyen sobre esta $\\Xi$.',
  ],

  examples: [
    {
      id: 'ex17-1',
      title: 'La maximización con tres multiplicadores, desplegada («following the same steps»)',
      source: 'professor',
      statement:
        'La pág. 4 NO re-deriva: «Following the same steps as in the maximization of the … canonical ensemble» y escribe directamente $a_{Nj}^{\\,*}=e^{-\\alpha}e^{-\\beta U_{Nj}(V)}e^{-\\gamma N}$. Despliegue aquí los pasos que se invocan: la multinomial de doble índice y su Stirling, el funcional con un multiplicador por cada una de las TRES restricciones, la condición de extremo, la normalización que define $\\Xi$, y la lectura del exponente una vez identificado $\\gamma=-\\mu/kT$ (pág. 8).',
      solution: [
        '**El conteo y su Stirling.** Sobre la rejilla $N\\times j$, el número de configuraciones de una distribución $\\{a_{Nj}\\}$ es\n$$W(\\{a_{Nj}\\})=\\frac{A!}{\\prod_N\\prod_j (a_{Nj})!}$$\n— la misma multinomial de las Notas 14 y 16, ahora con doble índice: ordenar las $A$ réplicas etiquetadas y corregir por los intercambios internos de cada casilla. Con Stirling: $\\ln W\\approx A\\ln A-\\sum_N\\sum_j a_{Nj}\\ln a_{Nj}$; el término $A\\ln A$ es constante y los términos lineales se cancelan contra la restricción de réplicas, exactamente como en la Nota 16.',
        '**Tres restricciones, tres multiplicadores.** El ensemble completo conserva sus réplicas ($\\sum_N\\sum_j a_{Nj}=A$), su energía ($\\sum_N\\sum_j a_{Nj}U_{Nj}=U$) y sus partículas ($\\sum_N\\sum_j a_{Nj}N=\\mathcal N$). El funcional de Lagrange incorpora cada restricción con su multiplicador:\n$$\\frac{\\partial}{\\partial a_{Nj}}\\left\\{\\ln W-\\alpha\\sum_N\\sum_j a_{Nj}-\\beta\\sum_N\\sum_j a_{Nj}U_{Nj}-\\gamma\\sum_N\\sum_j a_{Nj}N\\right\\}=0$$\n— una ecuación por cada casilla de la rejilla.',
        '**La condición de extremo.** De $-a_{Nj}\\ln a_{Nj}$ sale $-(\\ln a_{Nj}+1)$; de los tres términos de restricción salen $-\\alpha$, $-\\beta U_{Nj}$ y $-\\gamma N$:\n$$-\\ln a_{Nj}^{\\,*}-\\alpha-1-\\beta U_{Nj}(V)-\\gamma N=0$$\nEl apunte absorbe el «+1» de Stirling en el valor de $\\alpha$ (que se determina al normalizar) y escribe el resultado: $a_{Nj}^{\\,*}=e^{-\\alpha}e^{-\\beta U_{Nj}(V)}e^{-\\gamma N}$ — la ocupación más probable decae con la energía del estado Y con el número de partículas.',
        '**La normalización define Ξ.** Sumando la distribución sobre toda la rejilla: $\\sum_N\\sum_j a_{Nj}^{\\,*}=e^{-\\alpha}\\sum_N\\sum_j e^{-\\beta U_{Nj}}e^{-\\gamma N}=A$, así que $e^{-\\alpha}=A/\\Xi$ con\n$$\\Xi(V,\\beta,\\gamma)=\\sum_N\\sum_j e^{-\\beta U_{Nj}(V)}\\,e^{-\\gamma N}$$\n— la función de partición gran canónica, cuya letra griega el profesor presenta con su nombre y subrayada (pág. 5). Dividiendo por $A$ queda la distribución de equilibrio: $P_{Nj}=e^{-\\beta U_{Nj}}e^{-\\gamma N}/\\Xi$.',
        '**La lectura con μ.** Con las identificaciones de la pág. 8, $\\beta=1/kT$ y $\\gamma=-\\mu/kT$, el factor de partículas se reescribe $e^{-\\gamma N}=e^{\\beta\\mu N}$ y el peso completo es\n$$e^{-\\beta U_{Nj}}e^{-\\gamma N}=e^{-\\beta\\left(U_{Nj}-\\mu N\\right)}$$\n— el exponente mide la energía NETA de precios: cada partícula que entra trae su energía pero recibe un crédito $\\mu$ que fija el reservorio. Por eso $\\mu$ aparece SIEMPRE emparejado con la energía, nunca solo.',
      ],
      result: 'a_{Nj}^{\\,*}=e^{-\\alpha}\\,e^{-\\beta U_{Nj}(V)}\\,e^{-\\gamma N}\\qquad\\Xi(V,\\beta,\\gamma)=\\sum_N\\sum_j e^{-\\beta U_{Nj}(V)}\\,e^{-\\gamma N}',
    },
    {
      id: 'ex17-2',
      title: 'El desarrollo maestro de las págs. 6–8: de d ln Ξ a pV = kT ln Ξ',
      source: 'professor',
      statement:
        'El corazón de la nota, hecho visible con TODO el álgebra. Considerando $\\ln\\Xi=f(\\beta,\\gamma,V)$ — con la sutileza de que $V$ está «representado» en esa función por todas las energías $U_{Nj}(V)$ —: (a) escriba el diferencial completo de $\\ln\\Xi$ y tradúzcalo con las recetas de $\\bar U$, $\\bar N$, $\\bar P$, ejecutando el reemplazo del trabajo promedio por $-p\\,dV$ que el profesor hace explícito. (b) Ejecute el paso de Legendre: «to complete the thermodynamic analogy we ADD $d(\\beta\\bar U)+d(\\gamma\\bar N)$ to both sides», mostrando término a término la cancelación de los $d\\beta$ y $d\\gamma$. (c) Identifique $\\beta=1/kT$ y $\\gamma=-\\mu/kT$, lea el objeto resultante como la entropía y escriba el recuadro de la pág. 8. (d) Cierre con la identidad de Euler hasta $pV=kT\\ln\\Xi$.',
      solution: [
        '**(a) El diferencial y la hipótesis del trabajo.** Las variables de $\\ln\\Xi$ son $\\beta$, $\\gamma$ y (a través de TODAS las $U_{Nj}(V)$) el volumen:\n$$d\\ln\\Xi=\\frac{\\partial\\ln\\Xi}{\\partial\\beta}\\,d\\beta+\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}\\,d\\gamma+\\sum_N\\sum_j\\frac{\\partial\\ln\\Xi}{\\partial U_{Nj}}\\,dU_{Nj}$$\nLas dos primeras derivadas son las recetas: $\\frac{\\partial\\ln\\Xi}{\\partial\\beta}=-\\bar U$ y $\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}=-\\bar N$. El último término es $-\\beta\\sum_N\\sum_jP_{Nj}\\,dU_{Nj}$: el promedio de TODO el trabajo reversible hecho por el sistema cuando el volumen desplaza los niveles — y aquí entra la hipótesis explícita del profesor: se reemplaza por trabajo de presión, $W=-p\\,dV$, quedando\n$$d\\ln\\Xi=-\\bar U\\,d\\beta-\\bar N\\,d\\gamma+\\beta\\,\\bar P\\,dV$$\n(hipótesis, no teorema: solo vale si el único trabajo es el de presión).',
        '**(b) El paso de Legendre, con la cancelación a la vista.** El problema de variables: este diferencial habla de $d\\beta$ y $d\\gamma$ (las del reservorio), y la termodinámica habla de $dU$ y $dN$ (las del sistema). Se agrega a AMBOS lados $d(\\beta\\bar U)+d(\\gamma\\bar N)$; por la regla del producto, $d(\\beta\\bar U)=\\beta\\,d\\bar U+\\bar U\\,d\\beta$ y $d(\\gamma\\bar N)=\\gamma\\,d\\bar N+\\bar N\\,d\\gamma$. El lado izquierdo queda $d\\left(\\ln\\Xi+\\beta\\bar U+\\gamma\\bar N\\right)$; en el derecho, los términos $\\bar U\\,d\\beta$ y $\\bar N\\,d\\gamma$ recién agregados cancelan EXACTAMENTE a los $-\\bar U\\,d\\beta$ y $-\\bar N\\,d\\gamma$ del diferencial original — ese es el propósito de agregar justo eso — y sobrevive\n$$d\\left(\\ln\\Xi+\\beta\\bar U+\\gamma\\bar N\\right)=\\beta\\,d\\bar U+\\beta\\,\\bar P\\,dV+\\gamma\\,d\\bar N$$',
        '**(c) La identificación y la entropía.** Con $\\beta=1/kT$ y $\\gamma=-\\mu/kT$: multiplicando por $k$, $T\\,d\\left[k\\left(\\ln\\Xi+\\beta\\bar U+\\gamma\\bar N\\right)\\right]=d\\bar U+\\bar P\\,dV-\\mu\\,d\\bar N$ — y ese es EXACTAMENTE el diferencial de la primera ley combinado con la definición de entropía: $T\\,dS=dU+P\\,dV-\\mu\\,dN$. «By the Thermodynamic analogy», el objeto entre corchetes es la entropía:\n$$S=k\\ln\\Xi+\\frac{\\bar U}{T}-\\frac{\\mu\\bar N}{T}$$\n— el recuadro de la pág. 8: $TS=kT\\ln\\Xi+U-\\mu N$.',
        '**(d) Euler cierra.** Para un sistema homogéneo (extensividad de $S$), la identidad de Euler es $U=TS-pV+\\mu N$ — el paso que el apunte da por sabido y que aquí se escribe. Sustituyendo en el recuadro: $TS=kT\\ln\\Xi+\\left(TS-pV+\\mu N\\right)-\\mu N=kT\\ln\\Xi+TS-pV$, de donde\n$$pV=kT\\ln\\Xi$$\n— la ecuación de estado gran canónica: conocer $\\Xi(T,V,\\mu)$ es conocer $p(T,V,\\mu)$.',
      ],
      result: 'S=k\\ln\\Xi+\\frac{\\bar U}{T}-\\frac{\\mu\\bar N}{T}\\qquad\\Rightarrow\\qquad TS=kT\\ln\\Xi+U-\\mu N\\quad\\Rightarrow\\quad pV=kT\\ln\\Xi',
    },
    {
      id: 'ex17-3',
      title: 'La Ξ mínima: un sitio con N ∈ {0,1} y dos niveles',
      source: 'complement',
      statement:
        'El sistema mínimo donde la doble suma se escribe completa (el ejercicio de bolsillo de la orientación): un «sitio» que puede estar vacío ($N=0$, $U=0$) u ocupado por una partícula en uno de dos niveles ($\\varepsilon_1=0$, $\\varepsilon_2=\\varepsilon$). Con $\\beta\\varepsilon=1$ y $\\mu=-\\varepsilon/2$: (a) escriba $\\Xi$ término a término y calcule su valor; (b) calcule las tres probabilidades $P_{Nj}$; (c) calcule $\\bar N$ por conteo directo y verifique la receta $\\bar N=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}$ de la tabla de la pág. 9; (d) interprete el papel de $\\mu$ en el exponente.',
      solution: [
        '**(a) La rejilla tiene tres casillas.** Los estados del sistema son: el vacío ($N=0$, $U=0$) y el sitio ocupado en el nivel 1 ($N=1$, $U=0$) o en el nivel 2 ($N=1$, $U=\\varepsilon$). Cada casilla aporta su peso $e^{-\\beta(U-\\mu N)}$:\n$$\\Xi=1+e^{-\\beta(0-\\mu)}+e^{-\\beta(\\varepsilon-\\mu)}$$\nCon $\\beta\\varepsilon=1$ y $\\mu=-\\varepsilon/2$: los exponentes son $-\\beta(\\varepsilon_1-\\mu)=-\\frac12$ y $-\\beta(\\varepsilon_2-\\mu)=-\\frac32$, así que $\\Xi=1+0.607+0.223=1.830$.',
        '**(b) Las probabilidades.** $P_{Nj}=e^{-\\beta(U_{Nj}-\\mu N)}/\\Xi$:\n$$P_{0}=\\frac{1}{1.830}=0.547\\qquad P_{1,1}=\\frac{0.607}{1.830}=0.332\\qquad P_{1,2}=\\frac{0.223}{1.830}=0.122$$\nEl sitio está vacío más de la mitad del tiempo: con $\\mu$ por debajo del nivel más bajo, alojar una partícula cuesta.',
        '**(c) N̄ por las dos vías.** Conteo directo: $\\bar N=0\\cdot P_0+1\\cdot P_{1,1}+1\\cdot P_{1,2}=0.332+0.122=0.454$. Receta de la tabla: $kT\\frac{\\partial\\ln\\Xi}{\\partial\\mu}=\\frac1\\beta\\cdot\\frac1\\Xi\\frac{\\partial\\Xi}{\\partial\\mu}$; derivando término a término, cada $e^{-\\beta(\\varepsilon-\\mu)}$ aporta $+\\beta\\,e^{-\\beta(\\varepsilon-\\mu)}$, así que $\\frac1\\beta\\frac{\\partial\\Xi}{\\partial\\mu}=0.607+0.223=0.830$ y\n$$\\bar N=\\frac{0.830}{1.830}=0.454\\ \\checkmark$$\n— la receta no hace más que promediar la $N$ de cada casilla con su peso.',
        '**(d) El papel de μ.** El exponente $-\\beta(U-\\mu N)$ premia a los estados con partículas cuando $\\mu$ sube (el factor $e^{\\beta\\mu N}$ crece) y los castiga cuando baja: $\\mu$ es el crédito energético que el reservorio paga por cada partícula que cede al sistema. Si $\\mu\\to-\\infty$, $\\bar N\\to0$ (sitio siempre vacío); si $\\mu$ sube por encima de los niveles, el sitio se llena. Esa es la física del sistema abierto: el reservorio de la pág. 2 no impone CUÁNTAS partículas hay — impone el PRECIO.',
      ],
      result: '\\Xi=1+e^{-\\beta(\\varepsilon_1-\\mu)}+e^{-\\beta(\\varepsilon_2-\\mu)}\\qquad\\bar N=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}',
    },
  ],

  exercises: [
    {
      id: 'ej17-1',
      title: 'Un tercer ensemble: qué fluctúa y quién manda',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        '«If we allow the walls of the containers to be permeable to particle transfer, then N is not fixed for each system» (pág. 2). (a) Para cada uno de los tres ensembles, diga qué variables controla el entorno del sistema y qué fluctúa en cada réplica. (b) Explique por qué el ensemble gran canónico completo sigue siendo «un sistema aislado»: ¿cuáles son sus tres totales conservados? (c) ¿Por qué el potencial que emerge naturalmente aquí es $pV$ y no $F$? (Piense en las variables naturales de cada potencial, como las lista la tabla de la pág. 9.)',
      hint: 'Cada ensemble tiene por variables naturales las que su reservorio controla; mire qué columnas encabeza cada función de partición en la tabla.',
      solution: [
        '**(a) Quién manda y qué fluctúa.** Microcanónico: el entorno controla $E$ (aislamiento total); la réplica no fluctúa en nada. Canónico: el entorno controla $T$; la energía de cada réplica fluctúa. Gran canónico: el entorno controla $T$ y $\\mu$; fluctúan la energía Y el número de partículas de cada réplica — solo los promedios quedan fijados. Cada fluctuación nueva es una restricción nueva en la maximización (de una a dos a tres), y cada control nuevo es un multiplicador nuevo que luego se identifica con una variable termodinámica.',
        '**(b) Los tres totales.** Las tres sumas de la pág. 2: $\\sum_N\\sum_j a_{Nj}=A$ (réplicas), $\\sum_N\\sum_j a_{Nj}U_{Nj}=U$ (energía) y $\\sum_N\\sum_j a_{Nj}N=\\mathcal N$ (partículas). El conjunto entero no intercambia nada con el exterior — es el sistema aislado cuyo conteo produce la distribución $P_{Nj}$; cada réplica, en cambio, vive en un sistema abierto.',
        '**(c) Por qué pV.** La tabla de la pág. 9 encabeza cada columna con las variables del ensemble: $\\Omega(N,V,U)$, $Q(N,V,T)$ y $\\Xi(V,T,\\mu)$. El potencial con variables naturales $(T,V,N)$ es $F$ — exactamente las del canónico; pero el gran canónico no controla $N$, controla $\\mu$, y el potencial con variables $(T,V,\\mu)$ es $pV$ (con $d(pV)=S\\,dT+N\\,d\\mu+p\\,dV$). Cada ensemble entrega «su» potencial: cambiar de ensemble es cambiar qué sostiene fijo el reservorio.',
      ],
    },
    {
      id: 'ej17-2',
      title: 'Las tres recetas de ln Ξ y la verificación de dimensiones',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Las recetas de las págs. 5–6 ($\\bar U=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\beta}\\right)_{V,\\gamma}$, $\\bar N=-\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}$, $\\bar P=\\frac1\\beta\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{\\beta,\\gamma}$) se enuncian sin derivación. (a) Demuestre las dos primeras derivando $\\Xi=\\sum_N\\sum_j e^{-\\beta U_{Nj}}e^{-\\gamma N}$ bajo la suma. (b) Verifique unidades: ¿qué dimensiones tienen $\\beta$ y $\\gamma$, y qué unidades salen en $\\bar U$ y $\\bar N$? (c) Demuestre la receta de la presión a partir de $P_{Nj}$ y de la fuerza generalizada $-\\left(\\frac{\\partial U_{Nj}}{\\partial V}\\right)$, indicando qué se mantiene fijo durante la derivada respecto a $V$.',
      hint: 'Derivar el exponente baja el factor que multiplica a cada peso: β baja U_Nj, γ baja N, y V baja ∂U_Nj/∂V a través de los niveles.',
      solution: [
        '**(a) Energía y partículas.** $\\frac{\\partial\\Xi}{\\partial\\beta}=\\sum_N\\sum_j(-U_{Nj})e^{-\\beta U_{Nj}}e^{-\\gamma N}$ (solo el primer exponente depende de $\\beta$); dividiendo por $\\Xi$ queda el promedio pesado: $\\frac{\\partial\\ln\\Xi}{\\partial\\beta}=-\\frac1\\Xi\\sum_N\\sum_jU_{Nj}e^{-\\beta U_{Nj}}e^{-\\gamma N}=-\\bar U$, es decir $\\bar U=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\beta}\\right)_{V,\\gamma}$. Idéntico mecanismo con $\\gamma$: $\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}=-\\frac1\\Xi\\sum_N\\sum_jN\\,e^{-\\beta U_{Nj}}e^{-\\gamma N}=-\\bar N$. Cada multiplicador, al derivar, saca del sumatorio justo la cantidad que promedia.',
        '**(b) Dimensiones.** $\\beta$ aparece en exponentes de la forma $\\beta U_{Nj}$, adimensionales: $\\beta$ tiene unidades de energía inversa (con $\\beta=1/kT$, $kT$ es energía ✓). $\\gamma$ aparece en $\\gamma N$ con $N$ adimensional: $\\gamma$ es adimensional (con $\\gamma=-\\mu/kT$, cociente de energías ✓). Por tanto $\\bar U$ sale en unidades de energía (el exponente adimensional pierde una energía al derivar) y $\\bar N$ adimensional — la verificación de dimensiones no puede fallar si los multiplicadores se identifican bien.',
        '**(c) La presión.** La fuerza generalizada del volumen para el estado $(N,j)$ es $-\\left(\\frac{\\partial U_{Nj}}{\\partial V}\\right)$ (cambiar $V$ desplaza TODOS los niveles), y el promedio de una propiedad mecánica sobre el ensemble es $\\sum_N\\sum_jP_{Nj}\\times$(valor en el estado):\n$$\\bar P=\\sum_N\\sum_jP_{Nj}\\left(-\\frac{\\partial U_{Nj}}{\\partial V}\\right)=\\frac1\\Xi\\sum_N\\sum_j\\left(-\\frac{\\partial U_{Nj}}{\\partial V}\\right)e^{-\\beta U_{Nj}}e^{-\\gamma N}$$\nPor otra parte, derivando $\\Xi$ respecto a $V$ a $\\beta,\\gamma$ constantes (solo las $U_{Nj}(V)$ cambian): $\\frac{\\partial\\Xi}{\\partial V}=\\sum_N\\sum_j\\left(-\\beta\\frac{\\partial U_{Nj}}{\\partial V}\\right)e^{-\\beta U_{Nj}}e^{-\\gamma N}=\\beta\\,\\Xi\\,\\bar P$, de donde $\\bar P=\\frac1\\beta\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{\\beta,\\gamma}$ — la receta reproduce el promedio de la fuerza generalizada, exactamente como $\\bar U$ reproduce el promedio de la energía.',
      ],
    },
    {
      id: 'ej17-3',
      title: 'La presión desde Ξ: niveles que se mueven con el volumen',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Retome el sitio mínimo del ejemplo resuelto (vacío más dos niveles), pero ahora con niveles que dependen del volumen como los de una caja: $\\varepsilon_i(V)=\\varepsilon_i^0\\left(V/V_0\\right)^{-2/3}$ — el escalado de la ecuación 17.3 del McQuarrie (Nota 18a), pues $\\varepsilon\\propto1/a^2$ con $a=V^{1/3}$. (a) Justifique ese escalado. (b) Aplique $\\bar P=\\frac1\\beta\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{\\beta,\\gamma}$ a la $\\Xi$ del sitio y muestre que reproduce el promedio de la fuerza generalizada. (c) Con el escalado de la caja, demuestre que $\\bar P=\\frac23\\,\\frac{\\bar U}{V}$ y comente la relación con $pV=\\frac23E$ del gas en caja (la pareja de $E=\\frac32NkT$ de las Notas 13p y 15).',
      hint: 'Con ε ∝ V^{−2/3}: ∂ε/∂V = −(2/3)ε/V; y el término N = 0 (vacío) no aporta nada a la derivada.',
      solution: [
        '**(a) El escalado de la caja.** Para una partícula en una caja cúbica, la ecuación 17.3 del McQuarrie da $\\varepsilon_{n_xn_yn_z}=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$: todas las energías escalan como $1/a^2$, y como $a=V^{1/3}$, $\\varepsilon\\propto V^{-2/3}$. Escribir $\\varepsilon_i(V)=\\varepsilon_i^0(V/V_0)^{-2/3}$ solo fija la referencia: comprimir la caja sube TODOS los niveles.',
        '**(b) La receta aplicada.** Con $\\Xi=1+\\sum_{i=1}^{2}e^{-\\beta(\\varepsilon_i(V)-\\mu)}$ (el vacío no depende de $V$), la derivada respecto a $V$ a $\\beta,\\gamma$ — es decir, a $\\mu$ — constante solo toca los dos términos de $N=1$: $\\frac{\\partial\\Xi}{\\partial V}=\\sum_i\\left(-\\beta\\frac{\\partial\\varepsilon_i}{\\partial V}\\right)e^{-\\beta(\\varepsilon_i-\\mu)}$, así que\n$$\\bar P=\\frac1\\beta\\frac{\\partial\\ln\\Xi}{\\partial V}=\\sum_{i=1}^{2}P_{1i}\\left(-\\frac{\\partial\\varepsilon_i}{\\partial V}\\right)$$\n— el promedio, con los pesos de la distribución, de la fuerza generalizada de cada nivel: la receta es eso y nada más.',
        '**(c) La relación con el gas en caja.** Con $\\varepsilon_i=\\varepsilon_i^0(V/V_0)^{-2/3}$: $\\frac{\\partial\\varepsilon_i}{\\partial V}=-\\frac23\\,\\frac{\\varepsilon_i}{V}$ (derivar $V^{-2/3}$ da $-\\frac23V^{-5/3}=-\\frac23\\varepsilon_i/V$), de modo que\n$$\\bar P=\\sum_iP_{1i}\\cdot\\frac23\\frac{\\varepsilon_i}{V}=\\frac23\\,\\frac{\\bar U}{V}$$\ndonde $\\bar U=P_{11}\\varepsilon_1+P_{12}\\varepsilon_2$ es la energía media del sitio (el vacío aporta cero). Es la relación de presión de un gas en caja evaluada sobre un solo estado: al escalar a $N$ partículas independientes en caja da $pV=\\frac23E$ — la pareja de $E=\\frac32NkT$ que el curso derivó en las Notas 13p y 15. La presión estadística no es una propiedad nueva: es el promedio de cómo responden los niveles al volumen.',
      ],
    },
    {
      id: 'ej17-4',
      title: 'La tabla de la pág. 9 se verifica a sí misma',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La página-síntesis del bloque, probada de adentro hacia afuera. (a) Complete el paso que el apunte da por sabido: del recuadro $TS=kT\\ln\\Xi+U-\\mu N$ y la identidad de Euler $U=TS-pV+\\mu N$, obtenga $pV=kT\\ln\\Xi$. (b) Derive $pV=kT\\ln\\Xi(T,\\mu,V)$ respecto a sus tres variables y muestre que recupera EXACTAMENTE el $d(pV)=S\\,dT+N\\,d\\mu+p\\,dV$ de la tabla, con las mismas recetas de $S$ y $N$ que ella lista. (c) Lea el resultado: ¿qué papel juega $pV$ en el gran canónico y cuál es su análogo en el canónico? ¿Qué le dice este ejercicio sobre la tabla completa de los tres ensembles?',
      hint: 'd(kT ln Ξ) = k ln Ξ dT + kT d(ln Ξ); deriva ln Ξ en cadena respecto a T, μ y V y compara coeficiente a coeficiente.',
      solution: [
        '**(a) El paso de Euler.** De $U=TS-pV+\\mu N$ (extensividad de $S$ para un sistema homogéneo): sustituyendo $U$ en el recuadro, $TS=kT\\ln\\Xi+TS-pV+\\mu N-\\mu N$, es decir $pV=kT\\ln\\Xi$ — recuadro y ecuación de estado son la misma frase leída por sus dos lados.',
        '**(b) El diferencial, coeficiente a coeficiente.** $d(pV)=d\\left(kT\\ln\\Xi\\right)=k\\ln\\Xi\\,dT+kT\\,d(\\ln\\Xi)$, y con $\\ln\\Xi=\\ln\\Xi(T,\\mu,V)$:\n$$d(pV)=\\left[k\\ln\\Xi+kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial T}\\right)_{V,\\mu}\\right]dT+kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}d\\mu+kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{T,\\mu}dV$$\nComparando con $d(pV)=S\\,dT+N\\,d\\mu+p\\,dV$, término a término: el coeficiente del $dT$ es $S=k\\ln\\Xi+kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial T}\\right)_{V,\\mu}$ ✓, el del $d\\mu$ es $N=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}$ ✓ y el del $dV$ es $p=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{T,\\mu}=\\frac{kT\\ln\\Xi}{V}$ ✓ (usando (a)) — las CUATRO recetas de la fila gran canónica de la tabla, reproducidas por pura diferenciación de $pV=kT\\ln\\Xi$.',
        '**(c) La lectura integradora.** $pV$ es al gran canónico lo que $F$ es al canónico: el potencial cuyas variables naturales son las que el reservorio controla — $(T,V,\\mu)$ el primero, $(T,V,N)$ el segundo, y $S(U,V,N)$ el microcanónico, cuyo $dS=\\frac1TdU+\\frac PTdV-\\frac\\mu TdN$ encabeza la tabla. Las tres columnas no son tres teorías: son tres caras de Legendre de la misma termodinámica, elegidas según quién manda en el entorno. Y el ejercicio demuestra que la tabla es COHERENTE: sus recetas no son fórmulas sueltas, son las derivadas de un solo diferencial — cada fila se verifica a sí misma como en (b).',
      ],
    },
  ],

  applications: [
    'Sistemas abiertos reales: moléculas **adsorbidas** sobre una superficie en equilibrio con el gas que las cede, o un **soluto diluido** en equilibrio con su reservorio — el gran canónico es el ensemble natural de la adsorción y de la disolución (la permeabilidad de la pág. 2 hecha experimento: el reservorio fija $T$ y el «precio» $\\mu$ de cada partícula).',
    'La **ecuación de estado desde $\\Xi$**: $pV=kT\\ln\\Xi$ convierte cualquier cálculo de $\\Xi$ en una ecuación de estado $p(T,V,\\mu)$ — la vía que el curso usará para el gas de fotones (Nota 22) y para el gas de Fermi (Notas 26–27), donde $\\Xi^{FD}$ entregará $pV=\\frac25N\\varepsilon_F$.',
    'El **puente hacia las estadísticas cuánticas**: la $\\Xi$ de la Nota 18 — $\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}$ — es EXACTAMENTE esta $\\Xi$ reordenada por ocupaciones; las tres estadísticas MB/BE/FD se construyen sobre la maquinaria de esta clase.',
  ],

  synthesis: [
    'Cambiar de ensemble es cambiar quién manda: el entorno controla $E$ (microcanónico), $T$ (canónico) o $T$ y $\\mu$ (gran canónico) — y la función de partición hereda esas variables: $\\Omega(N,V,U)\\to Q(N,V,T)\\to\\Xi(V,T,\\mu)$.',
    'Tres restricciones, tres multiplicadores: réplicas ($\\alpha$), energía ($\\beta$), partículas ($\\gamma$) — el patrón de la Nota 16 estirado un escalón; «following the same steps» es literal, y la maximización entrega $a_{Nj}^{\\,*}=e^{-\\alpha}e^{-\\beta U_{Nj}}e^{-\\gamma N}$.',
    'El exponente se lee $-\\beta(U_{Nj}-\\mu N)$: energía neta de precios — cada partícula trae su energía pero paga $\\mu$; por eso $\\mu$ entra SIEMPRE emparejado con la energía, nunca solo.',
    'Los promedios son derivadas: $\\bar U$, $\\bar N$ y $\\bar P$ salen de derivar $\\ln\\Xi$ — derivar el exponente baja del sumatorio justo el factor que se promedia (el «truco de derivar» del curso, ahora con dos parámetros y una doble suma).',
    'El paso de Legendre es una construcción deliberada: agregar $d(\\beta\\bar U)+d(\\gamma\\bar N)$ a ambos lados fabrica la función cuyo diferencial es el de $S$ — la misma operación que en Termodinámica llevó de $U$ a $F$ y $G$; y el reemplazo del trabajo por $-p\\,dV$ es una HIPÓTESIS (solo trabajo de presión), no un teorema.',
    'La tabla de la pág. 9 en una línea: $S=k\\ln\\Omega$ · $F=-kT\\ln Q$ · $pV=kT\\ln\\Xi$ — tres caras del mismo $U$, tres recetas por fila, y la equivalencia $N\\to\\infty$ (Nota 16) garantizando que las tres describen la misma física.',
  ],

  date: '8-4-2025',
  syllabus: 'U3 · Tema 19',
  provenance:
    'Base: Nota 17 del profesor (clase del 8-4-2025, 9 págs.) — análisis statistical-knowledge/notes/NOTA_17.md y transcripción TRANS-L1-N17.md. Los ejemplos 1 y 2 desarrollan los dos núcleos que el propio profesor deja comprimidos o invocados en el apunte (la maximización «following the same steps» de la pág. 4 y el desarrollo de Legendre de las págs. 6–8, aquí con toda el álgebra intermedia visible); el ejemplo 3 (la Ξ mínima con N∈{0,1} y dos niveles) y los cuatro ejercicios son complementos propios conforme a las lagunas 1–7 de DIDACTIC_ORIENTATION.md y a sus «ejercicios representativos a preparar» (la maximización con tres restricciones, las derivadas de la tabla con verificación de dimensiones, la Ξ explícita del sistema mínimo y el cierre de pV=kT ln Ξ vía Euler). La notación unifica δ/γ en γ y v/V en V, como marca el propio análisis de la nota.',
}
