// ════════════════════════════════════════════════════════════════════════════
// FÍSICA ESTADÍSTICA (Prof. Eduardo Ludeña) — Parte A · Lote 1: el bloque «13»
// ════════════════════════════════════════════════════════════════════════════
// Las tres notas de la serie inaugural «Statistical Mechanics» tal como llegó
// en el Lote 1 de recepción:
//   · Nota 13   — «Number of Microstates and Entropy» (11 págs., 20-3-2025)
//   · Nota 13p  — «Number of States with Less than a given E» (8 págs., sept. 2025)
//   · Nota 13pp — «The Gamma Function» (3 págs., sept. 2025)
//
// Contenido pedagógico ORIGINAL (español), construido SOLO a partir de los
// análisis persistidos del repositorio statistical-knowledge/ (notes/NOTA_13.md,
// NOTA_13P.md, NOTA_13PP.md y DIDACTIC_ORIENTATION.md — regla de oro: nada se
// inventa, todo es verificable en el análisis de la nota). Las lagunas
// didácticas de la sección F de cada análisis (por qué R^{6N}, el corchete de
// Poisson sin nombre, la elección superficie/volumen con Cavalieri, la
// deducción S ∝ ln Ω en pasos, la celda σ₀ = h^{3N}, el octante, el binomio de
// Newton, el truco gaussiano, el dominio de Γ, la tríada Γ↔factorial↔permuta-
// ciones, Stirling como pendiente…) se desarrollan en las pistas graduadas;
// los ejercicios representativos de cada sección F aparecen como pistas con
// application.steps o como preguntas de examen. Las ecuaciones son las del
// apunte del profesor; las erratas de transcripción que el análisis registra
// (h vs ħ del espectro, el n! de la forma compacta de Γ) se citan marcadas,
// sin corregir el original en falso.

import type { SmLesson } from './types'

export const LESSON_L1_A: SmLesson[] = [
  // ════════════════════════════════════════════════════════════════════════
  // NOTA 13 — MICROESTADOS Y ENTROPÍA
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-13',
    nota: 'Nota 13',
    originalTitle: 'Number of Microstates and Entropy',
    lote: 1,
    order: 1,
    title: 'Microestados y entropía: el puente micro→macro',
    tagline: 'La nota inaugural del curso: el espacio de fases de 6N dimensiones, el número de microestados Ω(E,V,N) y la ecuación fundamental S = k ln Ω.',
    difficulty: 2,
    pages: 11,
    figure: 'phase-space',
    vignette:
      'Es la **nota inaugural** del curso de Física Estadística (clase del 20-3-2025, serie «Statistical Mechanics»), y de ella cuelga todo lo demás. Abre con el contraste que mueve la asignatura: la Termodinámica maneja cantidades macroscópicas — presión, energía — que en realidad son **promedios** de propiedades microscópicas, y sus ecuaciones de estado suelen construirse empíricamente; el trabajo de la Mecánica Estadística es deducir esos promedios desde las N partículas. Para eso monta el espacio de fases de $6N$ dimensiones, define el **microestado**, y convierte la pregunta «¿cuántos hay?» en un cálculo: el número de microestados $\\Omega(E,V,N)$. El resultado central, **recuadrado y subrayado en la pág. 8** — $S=k\\ln\\Omega$, «fundamental eqn. for statistical mechanics» —, es la ecuación que el resto del curso explota.\n\nLa nota además fija las dos piezas que hacen del conteo un número: la conexión superficie–volumen $\\sigma=\\frac{\\partial\\omega}{\\partial E}$ (el «principio de Cavalieri», pág. 6) y la **celda cuántica** $h^{3N}$ (recuadrada en la pág. 9), que el principio de incertidumbre impone al espacio de fases y que convierte el continuo en un número FINITO de microestados. Con ellas, la tercera ley se lee como $\\Omega=1$ (pág. 10). Y la nota termina arrancando el cálculo de la entropía del gas ideal — la esfera de radio $\\sqrt{2mE}$ en el espacio de momentos (págs. 10–11) — que las Notas 13p y 13pp dotan de herramientas y la Nota 15 completa.',
    setup: [
      'El contraste que abre el curso: la Termodinámica trabaja con cantidades macroscópicas que son **promedios** de propiedades microscópicas — la presión de un gas es el promedio de lo que todas las moléculas ejercen sobre la pared al colisionar; la energía es el promedio de la distribución de energías — y sus ecuaciones de estado se construyen empíricamente. La definición operativa de la asignatura: describir desde las entidades microscópicas los promedios que determinan las macroscópicas, y montar los procedimientos matemáticos para tomar valores medios.',
      'Para tomar valores medios hay que declarar la suposición que lo hace posible: la **hipótesis ergódica** (nombrada explícitamente en la pág. 2; el apunte la deja sin desarrollar). Y la lista de conceptos que el profesor escribe como índice del curso: **Microstate · Number of microstates · Ensemble · Probability densities · Phase space**.',
      'El espacio de fases: posiciones $\\vec q_i=(x_i,y_i,z_i)\\in\\mathbb R^3$ y momentos $\\vec P_i=m\\vec v_i$. Cada partícula aporta el par $(\\vec q_i,\\vec P_i)\\in\\mathbb R^6$; el sistema de N partículas vive en el producto $\\mathbb R^{3N}\\otimes\\mathbb R^{3N}=\\mathbb R^{6N}$.',
      'El Hamiltoniano $H=H(q_1P_1,\\ldots,q_NP_N)$ gobierna la evolución con las ecuaciones que el apunte escribe sin nombre propio:\n$$\\dot q_i=\\frac{\\partial H}{\\partial P_i},\\qquad \\dot P_i=-\\frac{\\partial H}{\\partial q_i}$$',
      'El ejemplo-ancla: el oscilador armónico de una partícula, $H=\\frac{P^2}{2m}+\\frac12(m\\omega^2)q^2$ — el profesor anota $K$ sobre $m\\omega^2$, la constante del resorte. A energía fija $H=E_0$ la órbita es la **elipse** del plano $(q,p)$, con $p=\\sqrt{2m\\left(E-\\frac12m\\omega^2q^2\\right)}$.',
      'Un observable genérico $A=A(q_1,p_1,\\ldots,q_{3N},p_{3N},t)$ evoluciona como $\\frac{dA}{dt}=\\frac{\\partial A}{\\partial t}+[A,H]$ — el corchete que el apunte escribe sin el apellido «Poisson». Caso $A=H$: $[H,H]=0\\Rightarrow\\frac{dH}{dt}=0$, la energía se conserva.',
      'La **celda de fase** que el profesor dibuja como un cubito: $d\\omega\\equiv d^3q\\,d^3p$ con $d^3q=dx\\,dy\\,dz$ — el elemento de volumen de fase. Y la **capa de energía** $E\\le H(p,q)\\le E+\\Delta E$, de volumen $\\Delta\\omega=\\int_{E\\le H\\le E+\\Delta E}d\\omega$.',
      'Los dos objetos del conteo: la superficie de energía constante $\\sigma(E,V,N)=\\int_{E=H(p,q)}d\\sigma$ y el volumen acumulado $\\omega(E,V,N)=\\int_{H(q,p)\\le E}d^{3N}p\\,d^{3N}q$ — unidos por el principio de Cavalieri $\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}$.',
    ],
    derivation: {
      intro:
        'La cadena deductiva de la nota en cuatro movimientos: el escenario (macro = promedios de micro; espacio de fases de $6N$ dimensiones; Hamiltoniano y conservación), el conteo (superficie $\\sigma$, volumen $\\omega$, Cavalieri y el número adimensional $\\Omega=\\sigma/\\sigma_0$), la entropía (producto de subsistemas → máximo en el equilibrio → $S=k\\ln\\Omega$) y el cierre (celdas cuánticas $h^{3N}$, tercera ley y el arranque del gas ideal que continúa en las Notas 13p, 13pp y 15).',
      steps: [
        {
          title: 'De lo macro a lo micro: el problema motor',
          text: 'La Termodinámica dice QUE existen la presión o la energía de un gas, pero no DESDE DÓNDE: son promedios de propiedades microscópicas, y sus ecuaciones de estado se construyen empíricamente (los gases reales, por ejemplo). El problema motor de la asignatura: calcular esos promedios desde las entidades microscópicas. La nota inaugural lo convierte en programa: primero el escenario geométrico, después el conteo.',
        },
        {
          title: 'El espacio de fases: 6N números para el sistema',
          text: 'Cada partícula queda especificada por 6 números: tres de posición $(x_i,y_i,z_i)$ y tres de momento $(P_{x_i},P_{y_i},P_{z_i})$, con $\\vec P=m\\vec v$. Para N partículas, el estado instantáneo completo del sistema es UN punto de $\\mathbb R^{6N}$: eso ES un microestado. La magnitud da vértigo: un mol trae $N\\approx10^{23}$ partículas, así que el espacio de fases tiene unas $6\\times10^{23}$ dimensiones — por eso todo el aparato se construye geométricamente (volúmenes, superficies) y no enumerando puntos.',
        },
        {
          title: 'Hamiltoniano y la elipse E₀ del oscilador',
          text: 'La dinámica la lleva el Hamiltoniano con $\\dot q_i=\\frac{\\partial H}{\\partial P_i}$, $\\dot P_i=-\\frac{\\partial H}{\\partial q_i}$ (físicamente: el sistema fluye en el espacio de fases). El ejemplo que fija la intuición es el oscilador armónico, $H=\\frac{P^2}{2m}+\\frac12m\\omega^2q^2$: a energía dada $E_0$, los puntos $(q,p)$ que la satisfacen dibujan una **elipse cerrada**. Energía constante = curva cerrada: el germen de la idea de que contar estados es medir regiones del espacio de fases.',
        },
        {
          title: 'El corchete [A,H] y la conservación de la energía',
          text: 'Para un observable cualquiera, la evolución se escribe $\\frac{dA}{dt}=\\frac{\\partial A}{\\partial t}+[A,H]$, donde el corchete $[A,H]=\\sum_i\\left(\\frac{\\partial A}{\\partial q_i}\\frac{\\partial H}{\\partial p_i}-\\frac{\\partial A}{\\partial p_i}\\frac{\\partial H}{\\partial q_i}\\right)$ es el pariente clásico del commutator cuántico. Caso decisivo $A=H$: $[H,H]=0$, luego $\\frac{dH}{dt}=0$ — la energía se conserva y el sistema vive **sobre la superficie** $H=E$. Ese es el motivo por el que el conteo se hace a energía fija.',
        },
        {
          title: 'La celda, la capa y la superficie σ(E)',
          text: 'El volumen de fase se mide con celdas $d\\omega=d^3q\\,d^3p$ (el cubito dibujado en el apunte). Los microestados de un sistema aislado no llenan todo el espacio: ocupan la **capa** $E\\le H(p,q)\\le E+\\Delta E$, de volumen $\\Delta\\omega$. La superficie de energía constante es $\\sigma(E,V,N)=\\int_{E=H}d\\sigma$, y el número de microestados se define $\\Omega(E,V,N)\\equiv\\frac{\\sigma}{\\sigma_0}$: dividir entre un área elemental $\\sigma_0$ hace el conteo **adimensional**. ¿Hace falta fijar $\\sigma_0$? No: a la entropía le bastan valores relativos ($\\Omega_1/\\Omega_2=\\sigma_1/\\sigma_2$) — la celda se fijará sola al final de la nota, y será $h^{3N}$.',
        },
        {
          title: 'El principio de Cavalieri: del volumen a la superficie',
          text: 'Calcular la superficie sujeta a $E=\\text{ct}$ es muy difícil; mejor el **volumen** $\\omega(E,V,N)=\\int_{H\\le E}d^{3N}p\\,d^{3N}q$, al que todas las energías menores contribuyen (principio de Cavalieri, citado por el profesor, pág. 6). Para una capa delgada, $\\Delta\\omega=\\omega(E+\\Delta E)-\\omega(E)=\\frac{\\partial\\omega}{\\partial E}\\Delta E$, y como el volumen entre dos superficies separadas $\\Delta E$ es $\\Delta\\omega=\\sigma\\,\\Delta E$:\n$$\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}$$\nLa analogía que lo hace visible (pág. 6): la esfera ordinaria, $\\omega(R)=\\frac{4\\pi}{3}R^3\\Rightarrow\\sigma(R)=4\\pi R^2$ — el área es la derivada del volumen. El mismo patrón reaparece con la N-esfera de la Nota 13p.',
        },
        {
          title: 'Dos subsistemas: el producto y el máximo',
          text: 'Un sistema cerrado se parte en dos: $E=E_1+E_2=\\text{ct}$ (y lo mismo $V$, $N$), así que $dE_1=-dE_2$. El ejemplo tocable del profesor (pág. 7): repartir $E=5$ entre dos partes — $(0+5,\\ 0.1+4.9,\\ 1+4,\\ 0.2+4.8,\\ 2+3,\\ 3+2,\\ 4+1,\\ 5+0)$: contar microestados es contar maneras de repartir. La clave combinatoria: cada microestado del compuesto es un PAR (uno de cada lado), así que $\\Omega=\\Omega_1\\,\\Omega_2$ — el número de microestados **multiplica**. En el equilibrio $\\Omega$ es máximo: $d\\Omega=0$, y dividiendo por $\\Omega$ queda $d\\ln\\Omega=d\\ln\\Omega_1+d\\ln\\Omega_2=0$, es decir $d\\ln\\Omega_1=-d\\ln\\Omega_2$ — el embrión de la temperatura común que las Notas 16–17 desarrollarán.',
        },
        {
          title: 'S = k ln Ω: la ecuación fundamental',
          text: 'En paralelo, la Termodinámica dice que $S$ es extensiva ($S=S_1+S_2$) y máxima en el equilibrio ($dS=0$). Resulta que $\\ln\\Omega$ tiene EXACTAMENTE las mismas dos propiedades: es aditivo (porque $\\Omega$ multiplica) y se maximiza en el equilibrio. Dos funciones que se maximizan juntas y son ambas aditivas deben ser **proporcionales**:\n$$\\boxed{S=k\\ln\\Omega}$$\nrecuadrado y subrayado en la pág. 8 — «fundamental eqn. for statistical mechanics», con $k$ la constante de Boltzmann. Y el edificio termodinámico se recupera completo: $\\left.\\frac{\\partial S}{\\partial E}\\right)_{V,N}=\\frac1T$, $\\left.\\frac{\\partial S}{\\partial V}\\right)_{E,N}=\\frac PT$, $\\left.\\frac{\\partial S}{\\partial N}\\right)_{E,V}=-\\frac\\mu T$. La entropía dejó de ser un misterio: se puede CONTAR.',
        },
        {
          title: 'Celdas h^(3N), tercera ley y el arranque del gas ideal',
          text: '¿De qué tamaño es la celda? El principio de incertidumbre lo decide: $\\Delta x\\,\\Delta p\\ge h$ (grafía del apunte; la forma usual lleva $\\hbar/2$ — lo que importa es el orden de magnitud), luego $\\Delta^3q\\,\\Delta^3p\\ge h^3$ y para N partículas la celda mínima es $h^{3N}$ — **recuadrado en la pág. 9**: el espacio de fases cuántico consiste en celdas de $h^{3N}$, y el volumen total se descompone en un número FINITO de ellas: un microestado por celda. Si a $T=0$ toda la energía es nula solo queda UNA: $\\Omega=1\\Rightarrow S=0$ — la tercera ley (pág. 10). Y la nota cierra arrancando el gas ideal: $H=\\sum_i\\frac{p_i^2}{2m}$, la integral espacial da $V^N$, y los momentos llenan el interior de la esfera de radio $R=\\sqrt{2mE}$ en $3N$ dimensiones: $V_N(R)=R^NC_N$ con $C_N$ calculable por el truco gaussiano — el hilo que sigue en las Notas 13p y 13pp y desemboca en la Nota 15.',
        },
      ],
    },
    keyResults: [
      { label: 'El espacio de fases', latex: '(\\vec q_1,\\vec P_1,\\ldots,\\vec q_N,\\vec P_N)\\in\\mathbb R^{6N}', note: 'Un punto = un microestado: la especificación instantánea completa del sistema.' },
      { label: 'Ecuaciones de Hamilton', latex: '\\dot q_i=\\frac{\\partial H}{\\partial P_i},\\qquad \\dot P_i=-\\frac{\\partial H}{\\partial q_i}', note: 'El apunte las escribe sin nombre propio; [H,H]=0 ⇒ dH/dt=0: energía conservada.' },
      { label: 'Superficie = derivada del volumen', latex: '\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}', note: 'Principio de Cavalieri (pág. 6); analogía: ω(R)=4πR³/3 ⇒ σ(R)=4πR².' },
      { label: 'Número de microestados', latex: '\\Omega(E,V,N)=\\frac{\\sigma(E,V,N)}{\\sigma_0}', note: 'Adimensional; bastan valores relativos (Ω₁/Ω₂=σ₁/σ₂) — la celda resultará ser h^{3N}.' },
      { label: 'La ecuación fundamental', latex: 'S=k\\ln\\Omega', note: 'Recuadrado y subrayado, pág. 8 — «fundamental eqn. for statistical mechanics».' },
      { label: 'El edificio termodinámico recuperado', latex: '\\left.\\frac{\\partial S}{\\partial E}\\right)_{V,N}=\\frac1T,\\quad \\left.\\frac{\\partial S}{\\partial V}\\right)_{E,N}=\\frac PT,\\quad \\left.\\frac{\\partial S}{\\partial N}\\right)_{E,V}=-\\frac\\mu T' },
      { label: 'La celda cuántica', latex: '\\Delta^3q\\,\\Delta^3p\\ge h^3\\ \\Rightarrow\\ \\text{celdas de } h^{3N}', note: 'Recuadrado, pág. 9: un número FINITO de microestados (uno por celda).' },
    ],
    hints: [
      {
        id: 'h13-1',
        kind: 'reconocimiento',
        title: '¿Qué es un microestado y por qué 6N dimensiones?',
        text: 'La primera pregunta del tema, y el apunte la resuelve en dos líneas que conviene desplegar: un microestado es la especificación completa e instantánea de posiciones Y momentos de TODAS las partículas. La cuenta de dimensiones es puramente contable: cada partícula aporta 6 números.',
        application: {
          steps: [
            { title: 'Cuenta los números de una partícula', text: 'Posición $(x,y,z)$: 3 números. Momento $(P_x,P_y,P_z)$: 3 más. Total $3+3=6$: cada partícula vive en $\\mathbb R^6$.' },
            { title: 'Multiplica por N', text: 'N partículas: $(\\vec q_1,\\vec P_1,\\ldots,\\vec q_N,\\vec P_N)\\in\\mathbb R^{6N}$ — el producto tensorial $\\mathbb R^3\\otimes\\cdots\\otimes\\mathbb R^3$. Un punto de ese espacio ES un microestado.' },
            { title: 'Siente la magnitud', text: 'Un mol: $N\\approx10^{23}$ ⇒ unas $6\\times10^{23}$ dimensiones. Ninguna computadora enumera eso — de ahí que el curso cuente con GEOMETRÍA (volúmenes y superficies de ese espacio), no listando puntos. Es la razón de ser de toda la nota.' },
          ],
        },
      },
      {
        id: 'h13-2',
        kind: 'planteamiento',
        title: 'Superficie o volumen: el principio de Cavalieri',
        text: 'El paso que más cuesta del conteo: por qué la nota abandona la superficie σ(E) y se pasa al volumen ω(E). La respuesta es práctica (la superficie a E constante es intratable) y la conexión exacta la da una capa delgada: σ = ∂ω/∂E. La analogía de la esfera ordinaria lo hace visible.',
        application: {
          steps: [
            { title: 'El problema de la superficie', text: 'Los microestados viven sobre $H=E$ — una superficie de dimensión $6N-1$ en $\\mathbb R^{6N}$. Integrar sobre ella con la condición $E=\\text{ct}$ es muy difícil (pág. 6 del apunte).' },
            { title: 'La capa delgada', text: 'Mejor el volumen $\\omega(E)=\\int_{H\\le E}d^{3N}p\\,d^{3N}q$: todas las energías menores contribuyen. La banda entre $E$ y $E+\\Delta E$ tiene $\\Delta\\omega=\\omega(E+\\Delta E)-\\omega(E)=\\frac{\\partial\\omega}{\\partial E}\\Delta E$, y como también $\\Delta\\omega=\\sigma\\,\\Delta E$ (volumen = área × separación), queda $\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}$.' },
            { title: 'Verifícalo con la esfera de toda la vida', text: '$\\omega(R)=\\frac{4\\pi}{3}R^3\\Rightarrow\\sigma(R)=\\frac{d\\omega}{dR}=4\\pi R^2$ ✓. El mismo patrón con la N-esfera de la Nota 13p: derivada del volumen = «área» de la hipersuperficie. El profesor reutiliza esta analogía literal (pág. 6).' },
          ],
        },
      },
      {
        id: 'h13-3',
        kind: 'planteamiento',
        title: 'El producto Ω₁Ω₂ y el máximo: por qué el logaritmo',
        text: 'El corazón lógico de S = k ln Ω: cuando un sistema se parte en dos, los microestados COMBINAN — cada uno del lado izquierdo con cada uno del derecho. Por eso Ω multiplica y ln Ω suma. Y en el equilibrio ese producto es máximo.',
        application: {
          intro: 'El argumento comprimido en la pág. 8, desplegado:',
          steps: [
            { title: 'Sistema cerrado, energía repartida', text: '$E=E_1+E_2=\\text{ct}$, luego $dE_1=-dE_2$ (ídem $V$ y $N$). Repartir la energía entre dos partes: el ejemplo $E=5$ del profesor (pág. 7) enumera las maneras — $(0+5,\\ 1+4,\\ 2+3,\\ 3+2,\\ 4+1,\\ 5+0,\\ \\ldots)$.' },
            { title: 'Cuenta el compuesto', text: 'Un microestado del compuesto = (uno del subsistema 1) Y (uno del 2): $\\Omega=\\Omega_1\\,\\Omega_2$ — PRODUCTO, no suma. Derivando: $d\\Omega=\\Omega_1d\\Omega_2+\\Omega_2d\\Omega_1$, y dividiendo por $\\Omega$: $d\\ln\\Omega=d\\ln\\Omega_1+d\\ln\\Omega_2$. El logaritmo convierte la multiplicación en adición — exactamente lo que una entropía extensiva necesita.' },
            { title: 'El máximo', text: 'El equilibrio es el reparto más probable = el de MÁS microestados: $\\Omega=\\Omega_\\text{máx}$, $d\\ln\\Omega=0$. Entonces $d\\ln\\Omega_1=-d\\ln\\Omega_2$: si un lado gana estados, el otro pierde exactamente los mismos. Ese «igualarse» es el embrión de la temperatura común (Notas 16–17).' },
          ],
        },
      },
      {
        id: 'h13-4',
        kind: 'tecnica',
        title: 'Cerrar la proporcionalidad: S = k ln Ω y qué mide k',
        text: '¿Por qué PROPORCIONAL y no otra relación? Porque S y ln Ω comparten las dos propiedades estructurales: ambas son aditivas (S = S₁+S₂; ln Ω = ln Ω₁+ln Ω₂) y ambas se maximizan en el equilibrio. La constante de proporcionalidad la fija el acuerdo con la Termodinámica.',
        application: {
          steps: [
            { title: 'Compara las dos columnas', text: 'Termodinámica: $S$ extensiva, $dS=0$ en el equilibrio. Mecánica estadística: $\\ln\\Omega$ aditivo (por el producto), $d\\ln\\Omega=0$ en el equilibrio. Dos funciones con la misma estructura ⇒ $S\\propto\\ln\\Omega$.' },
            { title: 'Fija la constante con ∂S/∂E = 1/T', text: 'La Termodinámica exige $\\left.\\frac{\\partial S}{\\partial E}\\right)_{V,N}=\\frac1T$: la pendiente de $k\\ln\\Omega$ contra $E$ debe reproducir temperaturas medidas. El ajuste fija la constante de proporcionalidad: $k=1.38\\times10^{-23}$ J/K, la constante de Boltzmann — el precio de cambio entre «conteo de estados» (adimensional) y «julios por kelvin».' },
            { title: 'El premio', text: 'Con $S=k\\ln\\Omega$ las tres derivadas termodinámicas se vuelven conteos: $\\frac{\\partial S}{\\partial V}=\\frac PT$, $\\frac{\\partial S}{\\partial N}=-\\frac\\mu T$. La ecuación de estado ya no se construye empíricamente: se DERIVA del número de microestados — el programa completo de la asignatura en una línea (recuadro de la pág. 8).' },
          ],
        },
      },
      {
        id: 'h13-5',
        kind: 'tecnica',
        title: 'El corchete [A,H]: el commutator clásico',
        text: 'El apunte introduce [A,H] sin el apellido «Poisson». Conviene saber qué es: la manera compacta de escribir cómo el Hamiltoniano arrastra a cualquier observable — el pariente clásico del commutator cuántico, y la fuente inmediata de la conservación de la energía.',
        application: {
          steps: [
            { title: 'Escribe la evolución de un observable', text: '$\\frac{dA}{dt}=\\frac{\\partial A}{\\partial t}+\\sum_{i=1}^{3N}\\left(\\frac{\\partial A}{\\partial q_i}\\frac{\\partial H}{\\partial p_i}-\\frac{\\partial A}{\\partial p_i}\\frac{\\partial H}{\\partial q_i}\\right)=\\frac{\\partial A}{\\partial t}+[A,H]$ — el corchete empaqueta toda la dinámica.' },
            { title: 'Ponle A = H', text: '$[H,H]=\\sum_i\\left(\\frac{\\partial H}{\\partial q_i}\\frac{\\partial H}{\\partial p_i}-\\frac{\\partial H}{\\partial p_i}\\frac{\\partial H}{\\partial q_i}\\right)=0$ — cada término se cancela con su pareja. Luego $\\frac{dH}{dt}=0$: la energía se conserva.' },
            { title: 'Úsalo en el conteo', text: 'Como $H$ no cambia, el punto del sistema nunca sale de la superficie $H=E$: los microestados accesibles son los de esa superficie (o de la capa $E\\to E+\\Delta E$). La conservación es la RAZÓN por la que el conteo se hace a energía fija — sin ella, no habría nada que contar.' },
          ],
        },
      },
      {
        id: 'h13-6',
        kind: 'tecnica',
        title: 'El oscilador armónico: la elipse E₀ y el área ∮p dq',
        text: 'El único sistema que la nota resuelve en el pizarrón: el oscilador de una partícula. Su elipse de energía es la figura-ancla del curso, y su área encierra la primera conexión entre «región del espacio de fases» y «número de estados».',
        application: {
          steps: [
            { title: 'Escribe la curva de energía', text: '$H=\\frac{p^2}{2m}+\\frac12m\\omega^2q^2=E_0$ — la ecuación de una elipse en el plano $(q,p)$, con semiejes $\\sqrt{\\frac{2E_0}{m\\omega^2}}$ (en $q$) y $\\sqrt{2mE_0}$ (en $p$). Despejada: $p=\\sqrt{2m\\left(E_0-\\frac12m\\omega^2q^2\\right)}$, tal como el apunte la deja (pág. 3).' },
            { title: 'Calcula el área encerrada', text: 'El área de la elipse: $\\pi\\times(\\text{semieje } q)\\times(\\text{semieje } p)=\\pi\\sqrt{\\frac{2E_0}{m\\omega^2}}\\sqrt{2mE_0}=\\frac{2\\pi E_0}{\\omega}=\\frac{E_0}{\\nu}$ con $\\omega=2\\pi\\nu$ — el clásico $\\oint p\\,dq=\\frac{E}{\\nu}$.' },
            { title: 'Conecta con las celdas', text: 'Si el espacio de fases se corta en celdas de tamaño $\\sim h$, el número de estados bajo energía $E$ es $\\approx\\frac{E/\\nu}{h}$: el área ES el conteo (antes del detalle $h^{3N}$ de la pág. 9). La elipse del oscilador es el prototipo en miniatura de todo el programa de la nota.' },
          ],
        },
      },
      {
        id: 'h13-7',
        kind: 'tecnica',
        title: 'Contar con las manos: E = 5 entre dos subsistemas',
        text: 'Antes de la fórmula, el profesor hace el conteo tocable (pág. 7): repartir E = 5 entre dos subsistemas. Es el ejercicio para no perder de vista qué se está contando — y su versión mínima discreta lo lleva a lo esencial.',
        application: {
          steps: [
            { title: 'Reproduce la enumeración del apunte', text: '$E=\\varepsilon_1^0+\\varepsilon_2^0$ con $E=5$: $(0+5,\\ 0.1+4.9,\\ 1+4,\\ 0.2+4.8,\\ 2+3,\\ 3+2,\\ 4+1,\\ 5+0)$ — cada par es un reparto posible de la energía entre las dos partes. «Contar microestados» = contar repartos (más los que correspondan dentro de cada parte).' },
            { title: 'Haz la versión mínima discreta', text: 'Dos partículas, dos niveles (0 y ε), energía total fija $E=\\varepsilon$: los estados son (partícula a arriba, b abajo) y (a abajo, b arriba) — $\\Omega=2$ repartos. Si $E=2\\varepsilon$: solo (a arriba, b arriba) — $\\Omega=1$. Con energía fija NO todos los repartos son posibles: el conteo depende de E, y eso es exactamente $\\Omega(E)$.' },
            { title: 'Multiplica al partir en dos', text: 'Si el lado 1 tiene $\\Omega_1$ maneras y el lado 2 tiene $\\Omega_2$, el compuesto tiene $\\Omega_1\\times\\Omega_2$ — cada combinación es un microestado distinto. Con números pequeños se VE por qué Ω multiplica y ln Ω suma: la propiedad que fabrica la entropía extensiva.' },
          ],
        },
      },
      {
        id: 'h13-8',
        kind: 'interpretacion',
        title: 'σ₀ = h^(3N): la historia completa de la celda',
        text: 'El apunte dice «no hace falta fijar σ₀» (pág. 5) y al final resuelve con celdas h^{3N} (pág. 9). Parece doblez, pero es una historia en dos actos: clásicamente solo se comparan entropías (relativas); la mecánica cuántica fija la celda y convierte el conteo en absoluto.',
        application: {
          steps: [
            { title: 'Acto clásico: valores relativos', text: 'Para el equilibrio bastan cocientes: $\\frac{\\Omega_1}{\\Omega_2}=\\frac{\\sigma_1}{\\sigma_2}$ — la $\\sigma_0$ se cancela. Por eso la nota puede avanzar sin fijarla (pág. 5): el máximo de $\\ln\\Omega$ no depende de la unidad de conteo.' },
            { title: 'Acto cuántico: Heisenberg fija la celda', text: 'El principio de incertidumbre ($\\Delta x\\,\\Delta p\\ge h$ en la grafía del apunte) dice que una región del plano $(q,p)$ menor que $h$ no es distinguible: $\\Delta^3q\\,\\Delta^3p\\ge h^3$ por partícula, $h^{3N}$ para N. La celda que clásicamente era arbitraria resulta tener un tamaño mínimo físico.' },
            { title: 'El conteo se vuelve finito', text: 'Con celdas de $h^{3N}$, el volumen total se descompone en un número FINITO de ellas — un microestado por celda (recuadro, pág. 9). El «conjunto no numerable de puntos» de la pág. 5 se vuelve numerable gracias a la cuántica: sin ella, Ω no sería siquiera definible como entero.' },
          ],
        },
      },
      {
        id: 'h13-9',
        kind: 'verificacion',
        title: 'La tercera ley como Ω = 1 (con el matiz de la degeneración)',
        text: 'El cierre de la nota interpreta S(T=0) = 0. El argumento: si a energía cero solo queda UN microestado, Ω = 1 y S = k ln 1 = 0. Pero conviene ver el supuesto escondido — que el estado fundamental sea único — porque los sistemas con degeneración residual no cumplen S=0 exactamente.',
        application: {
          steps: [
            { title: 'Sigue el argumento del apunte', text: 'Si todas las celdas tienen energía cero, solo se forma 1 microestado: $\\Omega=1\\Rightarrow\\ln\\Omega=0\\Rightarrow S=0$ (pág. 10). ¿Cuándo puede ser cero la energía? En $T=0$ — esa es la lectura estadística de la tercera ley («Third law of thermodynamics», doble subrayado del profesor).' },
            { title: 'Detecta el supuesto', text: '«Solo UN microestado» = estado fundamental NO degenerado. Si el estado fundamental tuviera $g$ configuraciones distintas con la misma energía, $S_0=k\\ln g>0$: entropía residual. El apunte lo da por obvio — es el matiz didáctico a recordar (sistemas con degeneración residual).' },
            { title: 'Comprueba la coherencia total', text: 'Repaso de bolsillo: Ω compuesto = producto ✓; ln Ω aditivo ✓; equilibrio = máximo ✓; S = k ln Ω con k de Boltzmann ✓; celda = h^{3N} ✓; tercera ley = Ω=1 ✓. Si en un problema de conteo algo no cuadra, vuelve a esta cadena — casi siempre el error está en multiplicar donde había que sumar (o al revés).' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e13-1', q: 'Defina microestado y espacio de fases, y justifique por qué el espacio de fases de un sistema de N partículas tiene 6N dimensiones.', hintIndex: 0 },
      { id: 'e13-2', q: 'Explique por qué el conteo se hace con el volumen ω(E) en lugar de la superficie σ(E) (principio de Cavalieri) y demuestre que σ(E) = ∂ω/∂E, verificándolo con la esfera ordinaria.', hintIndex: 1 },
      { id: 'e13-3', q: 'A partir de Ω = Ω₁Ω₂ para un sistema cerrado partido en dos subsistemas, demuestre que el equilibrio corresponde a d ln Ω = 0 con d ln Ω₁ = −d ln Ω₂, y deduzca S = k ln Ω.', hintIndex: 2 },
      { id: 'e13-4', q: 'Para el oscilador armónico de una partícula, dibuje la elipse de energía E₀ en el plano (q,p) y calcule el área encerrada ∮p dq.', hintIndex: 5 },
      { id: 'e13-5', q: 'Explique el papel del principio de incertidumbre en la discretización del espacio de fases (celdas h^{3N}) e interprete la tercera ley como Ω = 1, discutiendo el matiz de la degeneración del estado fundamental.', hintIndex: 8 },
    ],
    commonMistakes: [
      'Escribir Ω = Ω₁ + Ω₂ para un sistema compuesto: el número de microestados es el PRODUCTO Ω₁Ω₂ (cada microestado del compuesto es un par) — es ln Ω lo que suma, y por eso la entropía resulta extensiva.',
      'Proponer S ∝ Ω en lugar de S ∝ ln Ω: la proporcionalidad directa rompería la extensividad — Ω multiplica al componer y S debe sumar. El logaritmo no es un adorno: es la única función que convierte producto en suma.',
      'Olvidar dividir entre la celda: sin σ₀ (al final h^{3N}), σ no es un número de estados sino un área con unidades — Ω debe ser adimensional para que ln Ω tenga sentido físico.',
      'Confundir dω (la celda de fase d³q d³p, un elemento diferencial) con ω(E) (el volumen acumulado hasta la energía E) — el apunte usa la misma letra para los dos; en el texto de examen, llámalos «celda» y «volumen acumulado».',
      'Presentar la tercera ley sin el supuesto de unicidad: S(T=0)=0 exige que el estado fundamental tenga UN solo microestado (Ω=1); si hay degeneración g, queda una entropía residual S₀ = k ln g.',
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 13p — CONTEO EXPLÍCITO DE ESTADOS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-13p',
    nota: 'Nota 13p',
    originalTitle: 'Number of States with Less than a given E',
    lote: 1,
    order: 2,
    title: 'Conteo explícito de estados: del octante a la N-esfera',
    tagline: 'La materialización del programa de la Nota 13: el retículo de números cuánticos, el octante de una partícula, la banda w(E,ΔE) ≈ 10²⁸ y el volumen de la N-esfera con el truco gaussiano.',
    difficulty: 3,
    pages: 8,
    figure: 'sphere',
    vignette:
      'Es la **materialización del programa** que la Nota 13 dejó abierto en sus págs. 10–11 (clase de sept. 2025): contar, explícitamente y con números, los estados con energía menor que E. La ruta convierte el espectro de la partícula en caja 3D en pura geometría: cada estado es un punto $(n_x,n_y,n_z)$ de un retículo, los estados con energía $\\le E$ llenan el **octante** de una esfera de radio $R=\\sqrt{8ma^2E/h^2}$, y la banda $[E,E+\\Delta E]$ se obtiene por diferencia — con el **binomio de Newton desplegado completo** en el pizarrón. El número ancla: $w(E,\\Delta E)\\approx10^{28}$ estados en una banda del 1% para UNA sola partícula (pág. 4) — la firma didáctica del profesor.\n\nPara N partículas el conteo exige el **volumen de la N-esfera**, y la nota lo construye con el «trick» gaussiano (págs. 5–8): la misma integral evaluada dos veces entrega $S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}$ — con la cita explícita «Problem 1-24 McQuarrie Stat. Phys» (pág. 4), la primera referencia al libro de la asignatura. La fórmula con $\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}{2}+1\\right)$ es exactamente la que la Nota 15 necesita para la entropía del gas ideal; la función Γ se desarrolla en la Nota 13pp (orden pedagógico recomendado: primero la herramienta, luego la aplicación).',
    setup: [
      'El dato de entrada, invocado de la Mecánica Cuántica sin re-derivación: la partícula en la caja 1D, $\\Psi_n=\\sqrt{\\frac2a}\\,\\text{sen}\\left(\\frac{n\\pi}{a}x\\right)$ — el profesor escribe «sen» — con $E_n=\\frac{h^2n^2}{8ma^2}$ (el original convive grafías h/ħ; la forma estándar con denominador $8ma^2$ lleva $h^2$, como confirma McQuarrie 17.3).',
      'La caja cúbica 3D: $E_{n_xn_yn_z}=\\frac{h^2}{8ma^2}\\left(n_x^2+n_y^2+n_z^2\\right)$ con $n_x,n_y,n_z=1,2,3,\\dots$ — el entero $M\\equiv n_x^2+n_y^2+n_z^2$ fija la energía.',
      'La tabla de degeneración del profesor (pág. 1): $(1,1,1)\\to M=3$, deg 1; permutaciones de $(2,1,1)\\to M=6$, deg 3; permutaciones de $(2,2,1)\\to M=9$, deg 3; y $M=4,5,7,8$ marcados «0» — no toda M admite representación como suma de tres cuadrados positivos.',
      'La geometrización: en el espacio de números cuánticos $(n_x,n_y,n_z)$, la condición energética es una **esfera** $n_x^2+n_y^2+n_z^2=R^2$ con $R=\\sqrt{\\frac{8ma^2E}{h^2}}$ — los estados con energía $\\le E$ son los puntos de retícula interiores.',
      'La restricción al **octante**: como $n_x,n_y,n_z\\ge1$, solo cuenta la octava parte de la esfera — el doble diagrama de la pág. 2 (esfera 3D con retícula + cuadrante 2D con puntos sombreados).',
      'La aproximación continua, en palabras del profesor: «tratamos R y E como variables continuas» — válida para E grande, cuando los puntos del retículo son tan densos que parecen un continuo.',
      'Las definiciones del conteo: $\\Phi(E)\\equiv$ número de estados con energía $\\le E$ (marcado ① en el apunte) y la banda $w(E,\\Delta E)=\\Phi(E+\\Delta E)-\\Phi(E)$ con $\\frac{\\Delta E}{E}<1$.',
      'Los datos del ejemplo numérico (pág. 3): $E=\\frac32kT$ con $T=300$ K, $m=10^{-22}$ g, $a=10$ cm, $\\Delta E=0.01E$ — y las constantes escritas al margen: $k=1.38\\times10^{-23}$, $h=6.626\\times10^{-34}$, $\\hbar=1.054\\times10^{-34}$.',
    ],
    derivation: {
      intro:
        'La cadena completa del conteo: del espectro de la caja al retículo de números cuánticos (esfera → octante → volumen); la banda w(E,ΔE) por diferencia, con el binomio de Newton; la verificación numérica del 10²⁸; y la generalización a N partículas, que exige el volumen de la N-esfera — construido con el truco gaussiano y la función Γ de la Nota 13pp.',
      steps: [
        {
          title: 'El espectro como retículo',
          text: 'La caja cúbica entrega $E=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ con $n_i=1,2,3,\\dots$: cada estado es un triplete de enteros positivos. La tabla del profesor (pág. 1) cuenta cuántos tripletes comparten M: $M=3$ tiene 1 (el $(1,1,1)$), $M=6$ tiene 3 (las permutaciones de $(2,1,1)$), $M=9$ tiene 3 (las de $(2,2,1)$) — y $M=4,5,7,8$ no tienen ninguno. Contar estados ES contar puntos de un retículo en tres dimensiones.',
        },
        {
          title: 'La esfera de radio R en el espacio de los n',
          text: 'La condición «energía menor o igual que E» se escribe $n_x^2+n_y^2+n_z^2\\le\\frac{8ma^2E}{h^2}=R^2$: una esfera de radio $R=\\sqrt{\\frac{8ma^2E}{h^2}}$ en el espacio $(n_x,n_y,n_z)$. Los estados con energía $\\le E$ son los puntos de retícula interiores. Para E grande los puntos son tan densos que el conteo se aproxima por el volumen — «tratamos R y E como variables continuas», dice el apunte.',
        },
        {
          title: 'Por qué solo el octante',
          text: 'Los números cuánticos son positivos: $n_x,n_y,n_z\\ge1$ (en la caja de paredes duras no existe el estado $n=0$). De la esfera completa solo sobrevive la parte con los tres ejes positivos: **un octavo**. El diagrama de la pág. 2 lo muestra dos veces — la esfera 3D con retícula y, al lado, el cuadrante 2D con los puntos sombreados — porque este recorte ⅛ es el que luego multiplica toda la fórmula.',
        },
        {
          title: 'Φ(E): el volumen del octante',
          text: 'Para una partícula, el número de estados con energía $\\le E$ es el volumen del octante de esfera de radio R:\n$$\\Phi(E)=\\frac18\\left(\\frac{4\\pi}{3}R^3\\right)=\\frac{\\pi}{6}\\left(\\frac{8ma^2E}{h^2}\\right)^{3/2}$$\nEsa potencia $3/2$ es la firma del problema: el cubo de R (geometría 3D) contra la energía, que entra a la raíz — cada dimensión espacial aporta un medio.',
        },
        {
          title: 'La banda y el binomio de Newton',
          text: 'Los estados de la banda $[E,E+\\Delta E]$ son los que están dentro de la esfera de radio $R+\\delta R$ pero fuera de la de radio $R$: $w(E,\\Delta E)=\\Phi(E+\\Delta E)-\\Phi(E)$. Para evaluarla, el profesor despliega el binomio completo $(a+b)^n=a^n+na^{n-1}b+\\frac{n(n-1)}2a^{n-2}b^2+\\cdots$ con $a=1$, $b=\\frac{\\Delta E}{E}$, $n=\\frac32$:\n$$(E+\\Delta E)^{3/2}=E^{3/2}\\left(1+\\frac32\\frac{\\Delta E}{E}+\\cdots\\right)=E^{3/2}+\\frac32E^{1/2}\\Delta E+\\cdots$$\nLa serie es infinita (n no es entero): truncar al primer orden exige $\\frac{\\Delta E}{E}\\ll1$ — la banda del 1% del ejemplo cumple de sobra.',
        },
        {
          title: 'El número que impresiona: w ≈ 10²⁸',
          text: 'Al restar, el término $E^{3/2}$ se cancela y sobrevive la derivada:\n$$w(E,\\Delta E)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\,\\Delta E$$\nCon los datos del profesor — $E=\\frac32kT$ a $T=300$ K, $m=10^{-22}$ g, $a=10$ cm, $\\Delta E=0.01E$ — sale $w(E,\\Delta E)\\approx10^{28}$: **10²⁸ estados en una banda del 1%, para UNA partícula**. El orden de magnitud es el ancla didáctica de la nota (pág. 4): la estadística no trabaja con números pequeños — y por eso el límite continuo funciona: a esas alturas el retículo es casi un continuo.',
        },
        {
          title: 'N partículas: la esfera de 3N dimensiones',
          text: 'Para N partículas la energía es $E=\\frac{\\pi^2}{8ma^2}\\sum_{j=1}^{3N}s_j^2$ — la misma estructura, pero ahora en un espacio de $3N$ números cuánticos: el conteo es el volumen de una **hiperesfera**. La referencia está escrita en el apunte: «Problem 1-24 McQuarrie Stat. Phys» (pág. 4). El resultado que se necesita (y cuya maquinaria justifican las págs. 5–8):\n$$\\Phi(E)=\\frac{1}{\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}{2}+1\\right)}\\left(\\frac{2\\pi ma^2}{\\pi^2}\\,E\\right)^{\\frac{3N}{2}}$$\n— tal como se transcribió del original (la grafía convive con las erratas h/ħ; pendiente de verificación contra McQuarrie). La estructura es la lección: mismas potencias $\\frac{3N}{2}$ que en una partícula, ahora con las Γ amortiguando la dimensionalidad.',
        },
        {
          title: 'El truco gaussiano: una integral, dos maneras',
          text: 'Para el volumen de la N-esfera, el «trick» del profesor (pág. 5): evaluar la MISMA integral de dos maneras. Directa, por factorización: $I=\\int\\cdots\\int e^{-(x_1^2+\\cdots+x_N^2)}dx_1\\cdots dx_N=\\pi^{N/2}$ (el caso N=2 se verifica en polares en la pág. 6: $\\int_0^\\infty e^{-r^2}r\\,dr\\int_0^{2\\pi}d\\theta=\\pi$; el N=3 da $\\pi^{3/2}$). En coordenadas hiperesféricas: $dx_1\\cdots dx_N\\to r^{N-1}S_N\\,dr$, donde $S_N$ «is the factor that arises upon integration over the angles»:\n$$I=S_N\\int_0^\\infty e^{-r^2}r^{N-1}dr=S_N\\cdot\\frac12\\,\\Gamma\\!\\left(\\frac N2\\right)$$\nIgualando las dos evaluaciones queda la ecuación que determina $S_N$.',
        },
        {
          title: 'S_N y el volumen de la N-esfera',
          text: 'De $S_N\\,\\frac12\\,\\Gamma\\!\\left(\\frac N2\\right)=\\pi^{N/2}$ sale el resultado central (pág. 8):\n$$S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)},\\qquad V_N=S_N\\int_0^a r^{N-1}dr=S_N\\,\\frac{a^N}{N}=\\frac{\\pi^{N/2}a^N}{\\Gamma\\!\\left(\\frac N2+1\\right)}$$\nVerificación inmediata: $N=2\\Rightarrow S_2=2\\pi$ ✓, $N=3\\Rightarrow S_3=4\\pi$ ✓ (los casos que el apunte calcula en la pág. 7). Este $V_N$ es la constante $C_N$ que la Nota 13 dejó escrita (pág. 11): con él, la $\\Phi(E)$ de N partículas y la $\\omega(E)$ del gas ideal quedan montadas — el hilo que desemboca en la Nota 15.',
        },
      ],
    },
    keyResults: [
      { label: 'Espectro de la caja 3D', latex: 'E_{n_xn_yn_z}=\\frac{h^2}{8ma^2}\\left(n_x^2+n_y^2+n_z^2\\right),\\qquad n_i=1,2,3,\\dots', note: 'El original convive grafías h/ħ — errata de transcripción marcada.' },
      { label: 'Φ(E) de una partícula (octante)', latex: '\\Phi(E)=\\frac18\\left(\\frac{4\\pi}{3}R^3\\right)=\\frac{\\pi}{6}\\left(\\frac{8ma^2E}{h^2}\\right)^{3/2}', note: 'R = √(8ma²E/h²); aproximación continua válida para E grande.' },
      { label: 'La banda de energías', latex: 'w(E,\\Delta E)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\,\\Delta E', note: '≈10²⁸ con los datos del profesor (pág. 4): T=300 K, m=10⁻²² g, a=10 cm, banda del 1%.' },
      { label: 'Φ(E) de N partículas (McQuarrie 1-24)', latex: '\\Phi(E)=\\frac{1}{\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}{2}+1\\right)}\\left(\\frac{2\\pi ma^2}{\\pi^2}\\,E\\right)^{\\frac{3N}{2}}', note: 'Grafía transcrita en la pág. 4 — pendiente de verificación contra McQuarrie (falta ħ² y V^N en la transcripción).' },
      { label: 'El truco gaussiano', latex: 'I=\\int_{-\\infty}^{+\\infty}\\cdots\\int e^{-(x_1^2+\\cdots+x_N^2)}dx_1\\cdots dx_N=\\pi^{N/2}=S_N\\cdot\\frac12\\,\\Gamma\\!\\left(\\frac N2\\right)' },
      { label: 'El «área» de la N-esfera', latex: 'S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}', note: 'S₂=2π, S₃=4π — verificados en la pág. 7.' },
      { label: 'El volumen de la N-esfera', latex: 'V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\!\\left(\\frac N2+1\\right)}', note: 'La constante C_N de la Nota 13, pág. 11 — ahora explícita.' },
    ],
    hints: [
      {
        id: 'h13p-1',
        kind: 'reconocimiento',
        title: 'Los tripletes son puntos: del espectro al retículo',
        text: 'El salto conceptual de la nota: el espectro de la caja, que en MQ es una lista de números, aquí se vuelve una NUBE DE PUNTOS. Cada estado $(n_x,n_y,n_z)$ es un punto del retículo de enteros positivos, y la energía solo depende de la distancia al origen. Mirado así, «contar estados» es un problema de geometría.',
        application: {
          steps: [
            { title: 'Traduce la energía a distancia', text: '$E=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ ⇒ la energía solo mira a $n_x^2+n_y^2+n_z^2$: la distancia al cuadrado del punto $(n_x,n_y,n_z)$ al origen. Estados de igual energía = puntos a igual distancia = sobre una esfera.' },
            { title: 'Dibuja la condición ≤ E', text: 'Los estados con energía $\\le E$ son los puntos DENTRO de la esfera $n_x^2+n_y^2+n_z^2\\le R^2$ con $R=\\sqrt{8ma^2E/h^2}$. El doble diagrama de la pág. 2 (esfera 3D con retícula + cuadrante 2D sombreado) es exactamente esta traducción.' },
            { title: 'Siente cuándo el continuo vale', text: 'Para E grande, $R$ recorre muchísimos enteros y los puntos están pegados: el conteo discreto y el volumen difieren en fracciones despreciables («tratamos R y E como variables continuas»). Para E pequeña (los primeros niveles de la tabla M=3..9) la diferencia ES la física: ahí el volumen no sirve y hay que contar a mano.' },
          ],
        },
      },
      {
        id: 'h13p-2',
        kind: 'reconocimiento',
        title: 'Por qué exactamente 1/8: el octante',
        text: 'La pregunta menos obvia de la fórmula: ¿por qué Φ(E) lleva un ⅛? Porque los números cuánticos de la caja son positivos — no hay estado n=0 con paredes duras — y una esfera recortada a los tres ejes positivos deja solo su octavo.',
        application: {
          steps: [
            { title: 'Mira el dominio de los n', text: '$n_x,n_y,n_z=1,2,3,\\dots$: estrictamente positivos. En la caja de paredes infinitas el estado $n=0$ no existe (la función de onda sería idénticamente nula).' },
            { title: 'Recorta la esfera', text: 'De las 8 combinaciones de signos de $(\\pm n_x,\\pm n_y,\\pm n_z)$ solo una es accesible: el octante positivo. De ahí el $\\frac18\\cdot\\frac{4\\pi}{3}R^3$ de Φ(E).' },
            { title: 'Contrasta con la esfera de momentos', text: 'En la Nota 13 (pág. 11) el conteo de momentos llenaba la esfera COMPLETA ($\\sum p_\\nu^2\\le 2mE$, con momentos de ambos signos); aquí los n son solo positivos. La diferencia de recortes (esfera completa vs octante) depende de qué variable se contea: momentos reales o números cuánticos.' },
          ],
        },
      },
      {
        id: 'h13p-3',
        kind: 'tecnica',
        title: 'Φ(E): el volumen del octante, paso a paso',
        text: 'La primera fórmula de la nota se arma en tres movimientos: esfera completa → recorte del octante → sustitución de R en términos de E. Conviene poder reconstruirla sin memorizarla.',
        application: {
          steps: [
            { title: 'Volumen de la esfera completa', text: 'Radio $R=\\sqrt{\\frac{8ma^2E}{h^2}}$: el volumen es $\\frac{4\\pi}{3}R^3$ — la geometría de toda la vida.' },
            { title: 'Recorta al octante', text: '$\\Phi(E)=\\frac18\\cdot\\frac{4\\pi}{3}R^3=\\frac{\\pi}{6}R^3=\\frac{\\pi}{6}\\left(\\frac{8ma^2E}{h^2}\\right)^{3/2}$. El 4 de la esfera se simplifica con el 8: queda $\\frac{\\pi}{6}$.' },
            { title: 'Lee la estructura', text: 'La potencia $\\frac32$ = una potencia por la energía y $\\frac12$ por cada dimensión espacial. La misma estructura reaparece en N partículas como $\\frac{3N}{2}$ — el patrón que las Γ amortiguan luego.' },
          ],
        },
      },
      {
        id: 'h13p-4',
        kind: 'tecnica',
        title: 'El binomio de Newton: la herramienta del físico',
        text: 'El apunte despliega el binomio completo antes de usarlo con n = 3/2 — un recordatorio de que las herramientas algebraicas se muestran, no se citan. Para la banda w(E,ΔE) es el instrumento central: convierte una diferencia de potencias en un término lineal en ΔE.',
        application: {
          steps: [
            { title: 'Escribe el binomio general', text: '$(a+b)^n=a^n+n\\,a^{n-1}b+\\frac{n(n-1)}{2}a^{n-2}b^2+\\cdots$ — con $n$ NO entero la serie no termina: es infinita.' },
            { title: 'Adáptalo a la banda', text: 'Con $a=1$, $b=\\frac{\\Delta E}{E}$ y $n=\\frac32$: $(E+\\Delta E)^{3/2}=E^{3/2}\\left(1+\\frac32\\frac{\\Delta E}{E}+\\frac38\\frac{\\Delta E^2}{E^2}+\\cdots\\right)$ — el segundo coeficiente es $\\frac{n(n-1)}{2}=\\frac{\\frac32\\cdot\\frac12}{2}=\\frac38$.' },
            { title: 'Trunca con criterio', text: 'Si $\\frac{\\Delta E}{E}\\ll1$ (la banda del 1% del ejemplo), los cuadrados se mueren solos y queda $w(E,\\Delta E)=\\Phi(E+\\Delta E)-\\Phi(E)\\approx\\frac{\\pi}{6}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\cdot\\frac32E^{1/2}\\Delta E$. Si NO fuera pequeña, habría que sumar más términos — el criterio de corte es $\\Delta E/E$, no el valor de ΔE.' },
          ],
        },
      },
      {
        id: 'h13p-5',
        kind: 'tecnica',
        title: 'La verificación numérica del 10²⁸',
        text: 'El ejercicio-número del profesor: evaluar w(E,ΔE) con sus propios datos y comprobar el orden de magnitud 10²⁸. Es literalmente sustituir y multiplicar — pero hecho con cuidado de unidades, y el resultado es el mejor argumento del curso para usar el límite continuo.',
        application: {
          steps: [
            { title: 'Reúne los datos', text: '$T=300$ K ⇒ $E=\\frac32kT\\approx\\frac32(1.38\\times10^{-23})(300)\\approx6.2\\times10^{-21}$ J. Además $m=10^{-22}$ g $=10^{-25}$ kg, $a=10$ cm $=0.1$ m, y $\\Delta E=0.01E$.' },
            { title: 'Sustituye en la fórmula', text: '$w(E,\\Delta E)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E$: el factor $\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}$ lleva $h^3\\approx(6.6\\times10^{-34})^3\\approx2.9\\times10^{-100}$ abajo — de ahí el exponente gigante.' },
            { title: 'Interpreta el resultado', text: 'Sale $w(E,\\Delta E)\\approx10^{28}$: en UNA partícula, una banda del 1% de la energía ya contiene $\\sim10^{28}$ estados cuánticos. Con $N\\approx10^{22}$ partículas las cifras se vuelven inmanejables — exactamente por eso el límite continuo (y luego el logaritmo de la entropía) es la única estrategia viable.' },
          ],
        },
      },
      {
        id: 'h13p-6',
        kind: 'tecnica',
        title: 'El truco gaussiano: una integral, dos maneras',
        text: '«The trick» (palabra del profesor): para obtener S_N, evalúa la MISMA integral I de dos formas — directa por factorización (π^{N/2}) y en coordenadas hiperesféricas (con S_N adentro). Igualarlas despeja S_N. Es EL patrón de demostración del volumen de la N-esfera.',
        application: {
          intro: 'Las dos evaluaciones, lado a lado:',
          steps: [
            { title: 'Evaluación directa (factoriza)', text: '$I=\\int_{-\\infty}^{+\\infty}\\cdots\\int e^{-(x_1^2+\\cdots+x_N^2)}dx_1\\cdots dx_N=\\left(\\int_{-\\infty}^{+\\infty}e^{-x^2}dx\\right)^N=\\pi^{N/2}$ — la integral N-dimensional se parte en un producto de N gaussianas idénticas.' },
            { title: 'Verifica los casos pequeños', text: 'N=2 en polares (pág. 6): $\\int_0^\\infty e^{-r^2}r\\,dr\\int_0^{2\\pi}d\\theta=\\frac12\\cdot2\\pi=\\pi$ ✓. N=3: $\\frac{\\sqrt\\pi}{4}\\cdot2\\cdot2\\pi=\\pi^{3/2}$ ✓ — antes del caso general, los controlables.' },
            { title: 'Evaluación hiperesférica (con S_N adentro)', text: 'En coordenadas hiperesféricas $dx_1\\cdots dx_N\\to r^{N-1}S_N\\,dr$: $I=S_N\\int_0^\\infty e^{-r^2}r^{N-1}dr$. Con la sustitución $u=r^2$ esa integral es $\\frac12\\Gamma\\!\\left(\\frac N2\\right)$ — la Γ entra por aquí. Iguala con $\\pi^{N/2}$ y $S_N$ queda determinada.' },
          ],
        },
      },
      {
        id: 'h13p-7',
        kind: 'tecnica',
        title: 'S_N, el volumen de la N-esfera y las verificaciones',
        text: 'El cierre del truco: despejar S_N, integrar la radial hasta el radio a, y verificar con los casos que el apunte calcula a mano (S₂ = 2π, S₃ = 4π). El resultado V_N es la constante C_N que la Nota 13 dejó como pendiente (pág. 11).',
        application: {
          steps: [
            { title: 'Despeja S_N', text: 'De $S_N\\cdot\\frac12\\Gamma\\!\\left(\\frac N2\\right)=\\pi^{N/2}$: $S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}$ (resultado central de la pág. 8). Chequeo N=3: $\\Gamma\\!\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}{2}$ ⇒ $S_3=\\frac{2\\pi^{3/2}}{\\sqrt\\pi/2}=4\\pi$ ✓ (con la Γ de la Nota 13pp).' },
            { title: 'Integra la radial', text: '$V_N=S_N\\int_0^a r^{N-1}dr=S_N\\frac{a^N}{N}=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}\\cdot\\frac{a^N}{N}=\\frac{\\pi^{N/2}a^N}{\\Gamma\\!\\left(\\frac N2+1\\right)}$ — el último paso usa la recursión $\\frac N2\\,\\Gamma\\!\\left(\\frac N2\\right)=\\Gamma\\!\\left(\\frac N2+1\\right)$.' },
            { title: 'Verifica con lo conocido', text: 'N=3: $V_3=\\frac{\\pi^{3/2}a^3}{\\Gamma(5/2)}=\\frac{\\pi^{3/2}a^3}{\\frac34\\sqrt\\pi}=\\frac43\\pi a^3$ ✓ — la fórmula de toda la vida. N=2: $V_2=\\frac{\\pi a^2}{\\Gamma(2)}=\\pi a^2$ ✓. Si la N-esfera no reproduce la 2-esfera y la 3-esfera, algo está roto.' },
          ],
        },
      },
      {
        id: 'h13p-8',
        kind: 'interpretacion',
        title: 'w(E,ΔE) tiene nombre: densidad de estados',
        text: 'El apunte no usa la expresión «density of states» — pero el objeto w(E,ΔE) ES la densidad de estados por el ancho de la banda: w ≈ g(E)·ΔE. Nombrarlo conecta esta nota con el resto del curso (el mismo objeto reaparece con McQuarrie en la Nota 18a).',
        application: {
          steps: [
            { title: 'Identifica el objeto', text: 'De $w(E,\\Delta E)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E$ se lee $g(E)=\\frac{dw}{dE}\\propto E^{1/2}$: cuántos estados hay por unidad de energía a la altura E. Para bandas delgadas, $w\\approx g(E)\\,\\Delta E$.' },
            { title: 'Distingue Φ de g', text: '$\\Phi(E)$ = estados ACUMULADOS hasta E (creciente, «integral»); $g(E)$ = estados POR unidad de energía (la pendiente: $g=\\frac{d\\Phi}{dE}$). La relación es la misma que ω–σ de la Nota 13: acumulado ↔ derivada.' },
            { title: 'Sigue su rastro en el curso', text: 'La densidad de estados con $E^{1/2}$ en 3D reaparece en el conteo del gas ideal (Nota 15) y en el de McQuarrie de la Nota 18a: al crecer la energía crece el número de modos disponibles — la geometría de la esfera de n ya no es un adorno sino LA física del conteo.' },
          ],
        },
      },
      {
        id: 'h13p-9',
        kind: 'verificacion',
        title: 'La tabla del profesor: degeneraciones de M = 3..12',
        text: 'El ejercicio-ancla de la pág. 1, convertido en tarea: completar la tabla de degeneraciones de la caja cúbica contando tripletes $(n_x,n_y,n_z)$ con $n_i\\ge1$ cuya suma de cuadrados dé M. Es el conteo a mano que justifica confiar en el límite continuo.',
        application: {
          steps: [
            { title: 'Reproduce las filas del apunte', text: 'M=3: solo $(1,1,1)$ → deg 1. M=6: permutaciones de $(2,1,1)$ → deg 3. M=9: permutaciones de $(2,2,1)$ → deg 3. Las filas M=4,5,7,8 quedaron marcadas «0» en clase — y la verificación confirma al profesor: no existe triplete de enteros positivos cuya suma de cuadrados dé esos valores.' },
            { title: 'Completa hacia arriba', text: 'M=11: $(3,1,1)$ → deg 3. M=12: $(2,2,2)$ → deg 1. M=14: permutaciones de $(3,2,1)$ → deg 6. M=17: permutaciones de $(3,2,2)$ → deg 3. M=18: $(4,1,1)$ → deg 3. (Ojo: $n_i\\ge1$ veta tripletas con ceros.)' },
            { title: 'Contrasta con el continuo', text: 'El volumen del octante da un $\\Phi(E)$ LISO — sin huecos ni degeneraciones. La tabla muestra que el espectro real es irregular: filas con 0, filas con 6. La aproximación continua promedia esas fluctuaciones; solo para E grande (R ≫ 1) el error relativo se vuelve despreciable — esa es la validez exacta del «tratamos R y E como continuas».' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e13p-1', q: 'Explique cómo el espectro de la partícula en la caja 3D se convierte en un problema de conteo de puntos de retícula y por qué solo el octante de la esfera contribuye.', hintIndex: 0 },
      { id: 'e13p-2', q: 'Obtenga Φ(E) para una partícula en la caja cúbica como el volumen del octante de la esfera de radio R = √(8ma²E/h²).', hintIndex: 2 },
      { id: 'e13p-3', q: 'Usando el binomio de Newton, derive la banda w(E,ΔE) y verifique el orden de magnitud w ≈ 10²⁸ con los datos del profesor (T = 300 K, m = 10⁻²² g, a = 10 cm, banda del 1%).', hintIndex: 4 },
      { id: 'e13p-4', q: 'Demuestre que S_N = 2π^{N/2}/Γ(N/2) evaluando la integral gaussiana de dos maneras, y verifique con N = 2 y N = 3.', hintIndex: 5 },
      { id: 'e13p-5', q: 'Escriba la estructura de Φ(E) para N partículas (Problem 1-24 de McQuarrie) y explique el papel de las funciones Γ(N+1) y Γ(3N/2+1) en el conteo.', hintIndex: 6 },
    ],
    commonMistakes: [
      'Contar la esfera completa olvidando el octante: los números cuánticos son positivos ($n_i\\ge1$; no hay estado $n=0$ en la caja de paredes duras) — sin el ⅛, Φ(E) sale inflado por un factor 8.',
      'Confundir Φ(E) (estados acumulados con energía $\\le E$) con $w(E,\\Delta E)$ (los de la banda $[E,E+\\Delta E]$): la banda es la DIFERENCIA $\\Phi(E+\\Delta E)-\\Phi(E)$ — y para bandas delgadas, $w\\approx g(E)\\,\\Delta E$.',
      'Mezclar las grafías h/ħ del espectro: el original escribe $\\frac{\\hbar^2n^2}{8ma^2}$ y $\\frac{\\pi^2}{8ma^2}\\sum s_j^2$ — la forma estándar con denominador $8ma^2$ lleva $h^2$ (McQuarrie 17.3). Al sustituir números, cuidar cuál se usa: cambia el resultado por factores de $2\\pi$.',
      'Truncar el binomio sin justificar: con $n=\\frac32$ la serie es infinita; el corte al primer orden exige $\\frac{\\Delta E}{E}\\ll1$ — es la pequeñez relativa de la banda (no la de ΔE) lo que autoriza el truncamiento.',
      'Perder el factor $r^{N-1}$ del elemento hiperesférico ($dx_1\\cdots dx_N\\to r^{N-1}S_N\\,dr$): una primera línea del original dudó entre $r^{N-2}$ y $r^{N-1}$ — el correcto es $r^{N-1}$; sin él, la integral radial no es $\\frac12\\Gamma(N/2)$ y todo el truco gaussiano se cae.',
    ],
    prerequisites: ['sm-13', 'sm-13pp'],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 13pp — LA FUNCIÓN GAMMA
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-13pp',
    nota: 'Nota 13pp',
    originalTitle: 'The Gamma Function',
    lote: 1,
    order: 3,
    title: 'La función Gamma: el factorial continuo del conteo',
    tagline: 'La nota-herramienta: Γ(z), la recursión Γ(z+1) = zΓ(z) por partes, Γ(n+1) = n!, Γ(1/2) = √π y la escalera de medios enteros que la N-esfera necesita.',
    difficulty: 2,
    pages: 3,
    figure: 'gamma',
    vignette:
      'Es la **nota-herramienta** del bloque 13 (3 págs., sept. 2025): cuando el aparato matemático se vuelve denso, el profesor lo aísla en una nota propia — numeración ligada (13") y desarrollo limpio. Aquí la función $\\Gamma$: la definición integral, la recursión $\\Gamma(z+1)=z\\,\\Gamma(z)$ **demostrada por partes con el límite explícito**, el valor base $\\Gamma(1)=1$ (recuadrado, pág. 1), y la escalera que sube hasta $\\Gamma(n+1)=n!$ y baja hasta $\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$ — la gaussiana que ya era «the trick» de la Nota 13.\n\nTodo está al servicio de las Γ de dimensión enorme: el volumen de la N-esfera de la Nota 13p lleva $\\Gamma\\!\\left(\\frac N2\\right)$, la $\\Phi(E)$ de N partículas lleva $\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}{2}+1\\right)$, y la entropía del gas ideal (Nota 15) los usará todos. La nota cierra con el encargo escrito a mano — «**Prove**: $\\Gamma(n+\\frac12)=\\ldots$» (pág. 2) — desarrollado en la pág. 3 como escalera de medios enteros. Lo único que falta para $N\\sim10^{23}$, la aproximación de Stirling, NO aparece en este lote: se marca como pendiente (el profesor la usará en la Nota 15).',
    setup: [
      'La definición (pág. 1):\n$$\\Gamma(z)=\\int_0^\\infty e^{-t}\\,t^{z-1}\\,dt$$\n— converge para $z>0$ (el dominio que el curso usa; el apunte no lo discute).',
      'La recursión, derivada por partes con el paso del límite explícito:\n$$\\Gamma(z+1)=\\int_0^\\infty e^{-t}t^zdt=\\Big[-t^ze^{-t}\\Big]_0^\\infty+z\\int_0^\\infty t^{z-1}e^{-t}dt=z\\,\\Gamma(z)$$\ncon $\\lim_{t\\to\\infty}t^ze^{-t}=0$.',
      'El valor base (recuadrado, pág. 1): $\\Gamma(1)=\\int_0^\\infty e^{-t}dt=\\left[-e^{-t}\\right]_0^\\infty=1$ — y su consecuencia inmediata: $\\Gamma(n)=(n-1)!$.',
      'La escalera de enteros que el profesor sube en el pizarrón: $\\Gamma(2)=1\\cdot\\Gamma(1)$, $\\Gamma(3)=2\\Gamma(2)$, $\\Gamma(4)=3\\Gamma(3)$… ⇒ $\\Gamma(n+1)=n!$.',
      'El semientero base (pág. 2): $\\Gamma\\!\\left(\\frac12\\right)=\\int_0^\\infty\\frac{e^{-t}}{\\sqrt t}dt$, con la sustitución $t=x^2$ ($dt=2x\\,dx$): $=2\\int_0^\\infty e^{-x^2}dx=\\int_{-\\infty}^{+\\infty}e^{-x^2}dx=\\sqrt\\pi$.',
      'El encargo del profesor (escrito en la pág. 2): «Prove»\n$$\\Gamma\\!\\left(n+\\tfrac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\,\\Gamma\\!\\left(\\tfrac12\\right)$$\n— desarrollado en la pág. 3 como escalera que termina en Γ(1/2).',
      'La motivación física (la razón de ser de la nota): los volúmenes de N-esferas traen $\\Gamma\\!\\left(\\frac N2\\right)$ — $S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}$, $V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\left(\\frac N2+1\\right)}$ (Nota 13p) — y la $\\Phi(E)$ de N partículas trae $\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}{2}+1\\right)$.',
    ],
    derivation: {
      intro:
        'Una nota corta y limpia, con todo demostrado: primero qué es Γ y por qué la quiere un físico estadístico; la recursión por partes (con el límite manejado a la vista) y el valor base Γ(1)=1 que fabrica el factorial; después el semientero Γ(1/2)=√π con la gaussiana; y el encargo «Prove» de la pág. 2, resuelto en la pág. 3 como una escalera de medios enteros que termina en Γ(1/2). El cierre: los valores concretos que el curso usará y lo que falta (Stirling, pendiente).',
      steps: [
        {
          title: 'Qué es Γ y para qué la quiere un físico',
          text: 'La función $\\Gamma(z)=\\int_0^\\infty e^{-t}t^{z-1}dt$ es el **factorial continuo**: extiende la idea de $n!$ a argumentos no enteros. La necesita la Física Estadística por una razón concreta: el volumen de la N-esfera de la Nota 13p es $V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\left(\\frac N2+1\\right)}$ — y con N impar el argumento NO es entero. Sin Γ no hay forma cerrada del conteo. (Dominio de la integral: $z>0$ — cerca de $t=0$ hace falta que $t^{z-1}$ sea integrable.)',
        },
        {
          title: 'La recursión por partes, completa',
          text: 'El profesor no cita la recursión: la demuestra entera, incluyendo el paso del límite que casi siempre se esconde. Con $u=t^z$, $dv=e^{-t}dt$:\n$$\\Gamma(z+1)=\\int_0^\\infty e^{-t}t^zdt=\\Big[-t^ze^{-t}\\Big]_0^\\infty+z\\int_0^\\infty t^{z-1}e^{-t}dt$$\nEl término de frontera muere porque $\\lim_{t\\to\\infty}t^ze^{-t}=0$ — la exponencial le gana a cualquier potencia — y en $t=0$ también se anula. Queda $\\Gamma(z+1)=z\\,\\Gamma(z)$: el corazón de toda la nota.',
        },
        {
          title: 'Γ(1) = 1 y la escalera de enteros',
          text: 'El valor base (recuadrado, pág. 1): $\\Gamma(1)=\\int_0^\\infty e^{-t}dt=\\left[-e^{-t}\\right]_0^\\infty=1$. Con la recursión se sube la escalera: $\\Gamma(2)=1\\cdot\\Gamma(1)=1$, $\\Gamma(3)=2\\Gamma(2)=2\\times1$, $\\Gamma(4)=3\\Gamma(3)=3\\times2\\times1$ — cada paso multiplica por uno más. El patrón es el factorial:\n$$\\Gamma(n+1)=n!$$\n(y con el índice corrido: $\\Gamma(n)=(n-1)!$ — el desplazamiento que hay que vigilar en examen).',
        },
        {
          title: 'Γ(1/2) = √π: la gaussiana entra en escena',
          text: 'El semientero base se calcula completo (pág. 2). De la definición con $z=\\frac12$: $\\Gamma\\!\\left(\\frac12\\right)=\\int_0^\\infty\\frac{e^{-t}}{\\sqrt t}dt$. Sustitución $t=x^2$, $dt=2x\\,dx$ (el $t^{-1/2}$ se cancela con el $x$ del Jacobiano):\n$$=2\\int_0^\\infty e^{-x^2}dx=\\int_{-\\infty}^{+\\infty}e^{-x^2}dx=\\sqrt\\pi$$\n— el paso $2\\int_0^\\infty=\\int_{-\\infty}^{+\\infty}$ es paridad de la gaussiana, y el valor $\\sqrt\\pi$ es la misma integral del «trick» de la Nota 13 (pág. 11): aquí se integra formalmente al aparato Γ.',
        },
        {
          title: 'El encargo «Prove»: la escalera de medios enteros',
          text: 'La pág. 2 deja escrito el encargo y la pág. 3 lo desarrolla: aplicar la recursión con $z$ semientero, una y otra vez:\n$$\\Gamma\\!\\left(\\tfrac{2n+1}{2}\\right)=\\frac{2n-1}{2}\\,\\Gamma\\!\\left(\\tfrac{2n-1}{2}\\right)=\\frac{2n-1}{2}\\cdot\\frac{2n-3}{2}\\,\\Gamma\\!\\left(\\tfrac{2n-3}{2}\\right)\\cdots$$\n— «the last term will have $\\frac{2n-(2n-1)}{2}=\\frac12$»: la escalera termina en $\\Gamma\\!\\left(\\frac12\\right)$:\n$$\\Gamma\\!\\left(n+\\tfrac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\,\\sqrt\\pi=\\frac{(2n)!}{2^{2n}\\,n!}\\,\\sqrt\\pi$$\nLa última igualdad es la forma compacta estándar; la última línea del original, $\\frac{(2n)!}{2^{2n}}\\sqrt\\pi$, omite el $n!$ — errata de transcripción marcada para re-verificación.',
        },
        {
          title: 'Los valores que el curso usará',
          text: 'Bajando la escalera desde $\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$ con la recursión: $\\Gamma\\!\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}{2}$, $\\Gamma\\!\\left(\\frac52\\right)=\\frac32\\cdot\\frac{\\sqrt\\pi}{2}=\\frac{3\\sqrt\\pi}{4}$, $\\Gamma\\!\\left(\\frac72\\right)=\\frac52\\cdot\\frac{3\\sqrt\\pi}{4}=\\frac{15\\sqrt\\pi}{8}$. Son exactamente las Γ que aparecen en $S_N$ y $V_N$ con N impar (Nota 13p) y en la $\\Phi(E)$ de N partículas — la razón de ser de la nota.',
        },
        {
          title: 'Lo que falta: Stirling (pendiente)',
          text: 'Con $N\\sim10^{23}$, evaluar $\\Gamma(N+1)=N!$ directamente es imposible — hace falta la aproximación de Stirling ($\\ln N!\\approx N\\ln N-N$), que NO aparece en este lote: el profesor la usará al evaluar la entropía del gas ideal en la Nota 15. Se marca como pendiente de material del profesor — no se rellena en falso. El ancla del curso para el sabor de las magnitudes: $\\ln 100!\\approx364$ (un logaritmo manejable frente al propio $100!\\sim10^{157}$).',
        },
      ],
    },
    keyResults: [
      { label: 'Definición', latex: '\\Gamma(z)=\\int_0^\\infty e^{-t}\\,t^{z-1}\\,dt\\qquad (z>0)' },
      { label: 'Recursión', latex: '\\Gamma(z+1)=z\\,\\Gamma(z)', note: 'Demostrada por partes en la pág. 1, con el límite explícito.' },
      { label: 'Valor base', latex: '\\Gamma(1)=1', note: 'Recuadrado en la pág. 1 — de aquí todo lo demás.' },
      { label: 'Factorial', latex: '\\Gamma(n+1)=n!\\qquad\\left(\\Gamma(n)=(n-1)!\\right)' },
      { label: 'Semientero base', latex: '\\Gamma\\!\\left(\\tfrac12\\right)=\\sqrt\\pi', note: 'Con t = x² y la paridad de la gaussiana (pág. 2).' },
      { label: 'La escalera de medios enteros', latex: '\\Gamma\\!\\left(n+\\tfrac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi=\\frac{(2n)!}{2^{2n}\\,n!}\\sqrt\\pi', note: 'El «Prove» de la pág. 2; la última línea del original omite el n! (errata marcada).' },
      { label: 'Los tres primeros peldaños', latex: '\\Gamma\\!\\left(\\tfrac32\\right)=\\frac{\\sqrt\\pi}{2},\\quad \\Gamma\\!\\left(\\tfrac52\\right)=\\frac{3\\sqrt\\pi}{4},\\quad \\Gamma\\!\\left(\\tfrac72\\right)=\\frac{15\\sqrt\\pi}{8}' },
    ],
    hints: [
      {
        id: 'h13pp-1',
        kind: 'reconocimiento',
        title: '¿Por qué un físico estadístico necesita Γ?',
        text: 'La nota es matemática pura, pero su razón de ser es física: los volúmenes de N-esferas — el corazón del conteo de la Nota 13p — traen Γ con argumentos que no son enteros. Abrir la nota por la motivación (y no por la definición) es la forma de no perderla.',
        application: {
          steps: [
            { title: 'Mira el volumen de la N-esfera', text: '$V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\left(\\frac N2+1\\right)}$ (Nota 13p): el argumento es $\\frac N2+1$ — y si N es impar, es un MEDIO entero. El factorial clásico solo come enteros: hace falta su extensión continua.' },
            { title: 'Mira el conteo de N partículas', text: '$\\Phi(E)=\\frac{1}{\\Gamma(N+1)\\,\\Gamma\\left(\\frac{3N}{2}+1\\right)}(\\cdots)^{3N/2}$ (McQuarrie 1-24): las DOS Γ a la vez — una viene del número de partículas ($\\Gamma(N+1)=N!$) y otra de la esfera de $3N$ momentos ($\\Gamma\\left(\\frac{3N}{2}+1\\right)$).' },
            { title: 'Resume el papel de la nota', text: 'Γ es la calculadora de factoriales generalizados: recursión para moverse por la escalera, valores base para anclarla. Toda la nota son tres herramientas: definición, recursión, y los valores base $\\Gamma(1)=1$ y $\\Gamma(1/2)=\\sqrt\\pi$.' },
          ],
        },
      },
      {
        id: 'h13pp-2',
        kind: 'planteamiento',
        title: 'El dominio y la convergencia: qué es z',
        text: 'El apunte define Γ y arranca; nunca discute para qué z existe la integral — la laguna que hay que rellenar. La respuesta corta: la integral converge para z > 0, y ese es el dominio que el curso usa (N/2, 3N/2+1 con N ~ 10²³: siempre positivos).',
        application: {
          steps: [
            { title: 'Mira el extremo t → 0', text: 'Cerca de cero, $e^{-t}\\approx1$ y el integrando se comporta como $t^{z-1}$: integrable en $(0,1)$ solo si $z-1>-1$, es decir $z>0$. Para $z\\le0$ la integral diverge (el integrando estalla en el origen).' },
            { title: 'Mira el extremo t → ∞', text: 'La exponencial $e^{-t}$ mata a cualquier potencia $t^{z-1}$: $\\lim_{t\\to\\infty}t^{z-1}e^{-t}=0$ — el mismo argumento que anula el término de frontera en la integración por partes. La convergencia en el infinito es gratis.' },
            { title: 'Concluye para el curso', text: 'Dominio de trabajo: $z>0$. Los argumentos del curso ($\\frac N2+1$, $N+1$, $\\frac{3N}{2}+1$ con $N\\sim10^{23}$) viven cómodamente ahí — la cuestión nunca será la EXISTENCIA de Γ sino su EVALUACIÓN (de ahí Stirling, pendiente).' },
          ],
        },
      },
      {
        id: 'h13pp-3',
        kind: 'tecnica',
        title: 'La recursión por partes, con el límite como pregunta intermedia',
        text: 'El ejercicio tipo-examen de la nota: demostrar Γ(z+1) = zΓ(z) por partes. El paso que separa al que entendió del que memorizó es el término de frontera: hay que mostrar explícitamente por qué se anula.',
        application: {
          steps: [
            { title: 'Monta las partes', text: 'Con $u=t^z$ (luego $du=z\\,t^{z-1}dt$) y $dv=e^{-t}dt$ (luego $v=-e^{-t}$): $\\int_0^\\infty e^{-t}t^zdt=\\Big[-t^ze^{-t}\\Big]_0^\\infty+z\\int_0^\\infty t^{z-1}e^{-t}dt$.' },
            { title: 'La pregunta intermedia: el límite', text: '¿Por qué $\\Big[-t^ze^{-t}\\Big]_0^\\infty=0$? En $t\\to\\infty$ porque la exponencial domina a cualquier potencia ($t^ze^{-t}\\to0$); en $t\\to0$ porque $t^z\\to0$ para $z>0$. Escribir ESTO es lo que el profesor exige — el apunte lo trae completo (pág. 1).' },
            { title: 'Recoge', text: 'El término de frontera muere y queda $\\Gamma(z+1)=z\\,\\Gamma(z)$: cada paso por la escalera multiplica por el argumento actual y baja en uno. Verifica: $\\Gamma(2)=1\\cdot\\Gamma(1)=1$ ✓ con el valor base.' },
          ],
        },
      },
      {
        id: 'h13pp-4',
        kind: 'tecnica',
        title: 'Γ(1/2) = √π y el repaso de la gaussiana',
        text: 'El cálculo de Γ(1/2) usa dos movimientos: la sustitución t = x² y la paridad de la gaussiana. Pero el valor ∫e^{−x²}dx = √π se usa sin prueba en el apunte — era «the trick» de la Nota 13. El repaso en polares cierra el círculo.',
        application: {
          steps: [
            { title: 'Haz la sustitución', text: '$t=x^2$, $dt=2x\\,dx$: $\\Gamma\\!\\left(\\frac12\\right)=\\int_0^\\infty\\frac{e^{-t}}{\\sqrt t}dt=\\int_0^\\infty\\frac{e^{-x^2}}{x}\\,2x\\,dx=2\\int_0^\\infty e^{-x^2}dx$ — el $t^{-1/2}=x^{-1}$ se cancela con el $2x$ del Jacobiano.' },
            { title: 'Usa la paridad', text: 'La gaussiana es par: $2\\int_0^\\infty e^{-x^2}dx=\\int_{-\\infty}^{+\\infty}e^{-x^2}dx$ — y ese valor es $\\sqrt\\pi$.' },
            { title: 'El repaso polar (el truco de la Nota 13)', text: '¿Por qué $\\sqrt\\pi$? Eleva al cuadrado: $I^2=\\int\\int e^{-(x^2+y^2)}dxdy=\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\cdot\\frac12=\\pi$, luego $I=\\sqrt\\pi$. Es el mismo «trick» que la Nota 13 (pág. 11) y la 13p usan para la N-esfera — aquí en su versión mínima.' },
          ],
        },
      },
      {
        id: 'h13pp-5',
        kind: 'tecnica',
        title: 'La escalera de medios enteros verificada',
        text: 'El ejercicio numérico de la nota: desde Γ(1/2) = √π, bajar la escalera con la recursión y verificar los primeros peldaños. Son los valores exactos que aparecen en las N-esferas de la Nota 13p.',
        application: {
          steps: [
            { title: 'Primer peldaño', text: '$\\Gamma\\!\\left(\\frac32\\right)=\\frac12\\,\\Gamma\\!\\left(\\frac12\\right)=\\frac{\\sqrt\\pi}{2}$ — y comprueba con la fórmula general: $\\frac{1\\cdot3\\cdots(2n-1)}{2^n}$ con $n=1$ da $\\frac{1}{2}\\sqrt\\pi$ ✓.' },
            { title: 'Segundo y tercero', text: '$\\Gamma\\!\\left(\\frac52\\right)=\\frac32\\,\\Gamma\\!\\left(\\frac32\\right)=\\frac{3\\sqrt\\pi}{4}$; $\\Gamma\\!\\left(\\frac72\\right)=\\frac52\\,\\Gamma\\!\\left(\\frac52\\right)=\\frac{15\\sqrt\\pi}{8}$. Los productos de impares crecen: $1$, $1\\cdot3$, $1\\cdot3\\cdot5$ — el doble factorial.' },
            { title: 'Verifica con la esfera 3D', text: 'La N-esfera con $N=3$: $V_3=\\frac{\\pi^{3/2}a^3}{\\Gamma(5/2)}=\\frac{\\pi^{3/2}a^3}{\\frac{3\\sqrt\\pi}{4}}=\\frac43\\pi a^3$ ✓ — la esfera de toda la vida sale de un semientero. La mejor comprobación de que la escalera está bien armada.' },
          ],
        },
      },
      {
        id: 'h13pp-6',
        kind: 'tecnica',
        title: 'El «Prove» del profesor: inducción de la escalera',
        text: 'El encargo escrito en la pág. 2 — «Prove Γ(n+1/2) = …» — es el ejercicio tipo-examen de la nota, y la pág. 3 lo desarrolla por iteración de la recursión. La versión por inducción es la más limpia de escribir.',
        application: {
          steps: [
            { title: 'Caso base', text: '$n=1$: $\\Gamma\\!\\left(\\frac32\\right)=\\frac12\\,\\Gamma\\!\\left(\\frac12\\right)=\\frac{\\sqrt\\pi}{2}$ — exactamente $\\frac{1}{2^1}\\sqrt\\pi$, la fórmula $\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi$ con su primer factor ✓.' },
            { title: 'Paso inductivo', text: 'Supón la fórmula para $n$; entonces $\\Gamma\\!\\left(n+1+\\frac12\\right)=\\left(n+\\frac12\\right)\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{2n+1}{2}\\cdot\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi=\\frac{1\\cdot3\\cdots(2n-1)(2n+1)}{2^{n+1}}\\sqrt\\pi$ — la fórmula con $n\\to n+1$ ✓.' },
            { title: 'La forma compacta (con la errata a la vista)', text: 'El producto de impares es $1\\cdot3\\cdots(2n-1)=\\frac{(2n)!}{2^nn!}$, así que $\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{(2n)!}{2^{2n}\\,n!}\\sqrt\\pi$. La última línea del original escribe $\\frac{(2n)!}{2^{2n}}\\sqrt\\pi$ — le falta el $n!$ (errata de transcripción marcada para re-verificación; la escalera de la pág. 3 es la correcta).' },
          ],
        },
      },
      {
        id: 'h13pp-7',
        kind: 'interpretacion',
        title: 'La tríada: Γ ↔ factorial ↔ permutaciones',
        text: 'Γ(n+1) = n! no es solo una fórmula curiosa: n! es el número de ORDENACIONES de n objetos — el objeto combinatorio que la asignatura usará una y otra vez al contar microestados. Ver la tríada junta prepara el terreno.',
        application: {
          steps: [
            { title: 'El lado combinatorio', text: '$n!$ cuenta las maneras de ordenar $n$ objetos distinguibles. Cuando la asignatura reparta partículas entre niveles (las tablas de las Notas 16–18), los factoriales aparecerán contando permutaciones y repartos — Γ es su continuación analítica.' },
            { title: 'El lado analítico', text: 'La recursión $\\Gamma(z+1)=z\\Gamma(z)$ es la versión continua de «agregar un objeto multiplica»: la misma estructura combinatoria, ahora para $z$ real.' },
            { title: 'El puente hacia delante', text: 'En la $\\Phi(E)$/Ω del gas ideal (Notas 13p–15) aparecen juntas $\\Gamma(N+1)$ y $\\Gamma\\!\\left(\\frac{3N}{2}+1\\right)$ — y con $N\\sim10^{23}$ su evaluación directa es imposible: se necesitará $\\ln\\Gamma$ aproximada (Stirling, pendiente de material del profesor). La tríada es el mapa de lo que viene.' },
          ],
        },
      },
      {
        id: 'h13pp-8',
        kind: 'interpretacion',
        title: 'Stirling: lo que falta para N ~ 10²³',
        text: 'La nota termina donde empieza el problema REAL del curso: Γ(N+1) con N ~ 10²³. La aproximación de Stirling no aparece en este lote — se marca como pendiente (el profesor la usará en la Nota 15) — pero conviene saber por qué es inevitable.',
        application: {
          steps: [
            { title: 'Siente la imposibilidad', text: '$\\Gamma(N+1)=N!$ con $N\\sim10^{23}$: un número con más de $10^{22}$ cifras. Ni enumerar el producto ni evaluar la integral es opción — y sin embargo $\\ln N!$ es de tamaño humano: $\\ln 100!\\approx364$ (el ancla del curso). El logaritmo de la entropía es lo único manejable, y para él se necesita la aproximación.' },
            { title: 'La forma esperable', text: 'La aproximación esperable (pendiente de material del profesor, NO contenido de esta nota): $\\ln N!\\approx N\\ln N-N$ — se usará al evaluar $S=k\\ln\\Omega$ del gas ideal en la Nota 15, donde $\\Omega$ trae las Γ por todas partes.' },
            { title: 'No la inventes', text: 'Regla del curso: los huecos conscientes se muestran como pendientes, no se rellenan. Si un ejercicio de Γ con N gigante aparece antes de la Nota 15, la respuesta honesta es la ESTRUCTURA (qué Γ entran) — la evaluación numérica esperará a Stirling.' },
          ],
        },
      },
      {
        id: 'h13pp-9',
        kind: 'verificacion',
        title: 'La N-esfera con N = 100: órdenes de magnitud',
        text: 'El ejercicio-puente hacia la Nota 13p: usar Γ para escribir el volumen de la N-esfera con N = 100 y estimar su orden de magnitud. El resultado sorprende — y es la mejor razón para confiar en las comprobaciones con casos pequeños.',
        application: {
          steps: [
            { title: 'Escribe el volumen con Γ', text: 'Con $N=100$: $V_{100}=\\frac{\\pi^{50}a^{100}}{\\Gamma(51)}=\\frac{\\pi^{50}a^{100}}{50!}$ — con argumento entero, la Γ es factorial puro: $\\Gamma(51)=50!$.' },
            { title: 'Estima en logaritmos', text: 'Con $a=1$: $\\ln V_{100}=50\\ln\\pi-\\ln(50!)\\approx50(1.145)-148.5\\approx57.2-148.5\\approx-91.3$, así que $V_{100}\\approx e^{-91}\\approx10^{-40}$.' },
            { title: 'Interpreta', text: 'La esfera unitaria de 100 dimensiones tiene volumen $\\sim10^{-40}$: minúscula. La dimensión se come el volumen — y por eso en el conteo de microestados el número de estados depende de potencias ENORMES ($E^{3N/2}$): hay que llegar a energías altísimas para que el hipervolumen engorde. La Γ no es un adorno: es lo que hace computable esta aritmética.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e13pp-1', q: 'Escriba la definición integral de la función Γ(z), indique su dominio de convergencia y demuestre la recursión Γ(z+1) = zΓ(z) por integración por partes, justificando el término de frontera.', hintIndex: 2 },
      { id: 'e13pp-2', q: 'Demuestre que Γ(1) = 1 y deduzca de la recursión que Γ(n+1) = n! para todo entero positivo.', hintIndex: 2 },
      { id: 'e13pp-3', q: 'Calcule Γ(1/2) = √π a partir de la definición (sustitución t = x² y paridad de la gaussiana), indicando de dónde sale el valor de la integral gaussiana.', hintIndex: 3 },
      { id: 'e13pp-4', q: 'Demuestre por inducción que Γ(n+1/2) = (1·3···(2n−1))/2^n · √π (el «Prove» de la pág. 2) y verifique con n = 1, 2, 3.', hintIndex: 5 },
      { id: 'e13pp-5', q: 'Use la función Γ para escribir el volumen de la N-esfera y estime su orden de magnitud para N = 100 y radio unitario.', hintIndex: 8 },
    ],
    commonMistakes: [
      'El corrimiento del factorial: Γ(n) = (n−1)!, NO n! — la fórmula con el factorial limpio es Γ(n+1) = n!. Un peldaño corrido y el volumen de la N-esfera sale mal por un factor N/2.',
      'Escribir la recursión al revés: Γ(z+1) = zΓ(z) — el factor es z (el argumento de ABAJO), no z+1. Forma equivalente útil: Γ(z) = (z−1)Γ(z−1).',
      'Perder el factor 2 en Γ(1/2): la sustitución t = x² trae dt = 2x dx, y ese 2 es el que convierte ∫₀^∞ en ∫_{−∞}^{+∞} vía paridad. Sin él sale √π/2… que es Γ(3/2).',
      'Anular el término de frontera sin decir por qué: en el examen hay que escribir que t^z e^{−t} → 0 porque la exponencial domina a cualquier potencia — el apunte lo trae explícito y el profesor lo exige.',
      'En la forma compacta de Γ(n+1/2), olvidar el n! del denominador: la identidad estándar es (2n)!/(2^{2n} n!) · √π — la última línea del original lo omite (errata de transcripción marcada).',
    ],
    prerequisites: ['sm-13'],
  },
]
