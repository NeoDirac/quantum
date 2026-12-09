// ════════════════════════════════════════════════════════════════════════════
// FÍSICA ESTADÍSTICA — Parte C (Lote 1): Notas 16, 17, 18 y 18a
// ════════════════════════════════════════════════════════════════════════════
// El bloque de ensembles y estadísticas del prof. Eduardo Ludeña: el concepto
// de ensemble con la distribución de Boltzmann y la función de partición Q
// (Nota 16), el ensemble gran canónico con su desarrollo de Legendre hasta
// pV = kT ln Ξ y la tabla-síntesis de los tres ensembles (Nota 17), las tres
// estadísticas MB/BE/FD — tablas 9/6/3, pesos g{n_k} y funciones de partición
// gran canónicas (Nota 18) — y el cap. 17 del McQuarrie entregado por el
// profesor como material de referencia: el factor de Boltzmann y las funciones
// de partición (Nota 18a). El texto pedagógico es ORIGINAL de la plataforma;
// las ecuaciones son las de los apuntes del profesor y del material del curso,
// y cada tarjeta es trazable a su análisis en statistical-knowledge/notes/
// (NOTA_16.md, NOTA_17.md, NOTA_18.md, NOTA_18A.md) — nada se inventa.

import type { SmLesson } from './types'

export const LESSON_L1_C: SmLesson[] = [
  // ════════════════════════════════════════════════════════════════════════
  // NOTA 16 — THE CONCEPT OF AN ENSEMBLE
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-16',
    nota: 'Nota 16',
    originalTitle: 'The Concept of an Ensemble',
    lote: 1,
    order: 7,
    title: 'El concepto de ensemble y la distribución de Boltzmann',
    tagline: 'La colección mental de réplicas que convierte promedios en termodinámica: del sistema aislado (microcanónico) al sistema a T fija (canónico), con la maximización de W(a) que produce P_j = e^{−βU_j}/Q.',
    difficulty: 2,
    pages: 7,
    figure: 'ensemble',
    vignette:
      'Esta nota cumple la promesa hecha en la Nota 13 (pág. 2: «Important concepts: Ensemble») y entrega la herramienta central del curso: el **ensemble**, una colección «mental o virtual» de un número muy grande $A$ de sistemas-réplica, cada uno en un estado cuántico. Sobre ese andamio el profesor monta los dos primeros ensembles: el **microcanónico** (sistema aislado: $N,V,E$ fijos, los $\\Omega(E)$ estados igualmente probables) y el arranque del **canónico** (sistemas a $T$ fija, organizados como tabla de ocupaciones $\\{a_j\\}$). La misma maquinaria de la Nota 14 — multinomial $W(\\vec a)=A!/\\prod_i a_i!$, multiplicadores de Lagrange, Stirling —, ahora aplicada a nivel de réplicas, produce el resultado recuadrado de la pág. 7: la función de partición canónica $Q(N,V,T)=\\sum_j e^{-U_j/kT}$ con sus conexiones $U=kT^2(\\partial\\ln Q/\\partial T)$, $P=kT(\\partial\\ln Q/\\partial V)$, $S=k\\ln Q+kT(\\partial\\ln Q/\\partial T)$ y la identidad $U=TS+PV$. El profesor cita además dos resultados grandes sin derivarlos — la entropía de Gibbs $S=-k\\sum_i p_i\\log p_i$ (pág. 2) y la equivalencia de ensembles («When N→∞ all properties of these two distributions coincide») — que aquí se registran como enunciados, con su cierre didáctico en las pistas.\n\n¿Por qué importa? Porque aquí aparece por primera vez **Q**, el objeto sobre el que gira la segunda mitad del curso: la Nota 17 le añadirá una restricción (partículas intercambiables) para construir $\\Xi$, la Nota 18 la factorizará ($Q=q^N$, $q^N/N!$) y la Nota 18a — el capítulo 17 del McQuarrie — es precisamente este formalismo en versión de libro. Queda también a la vista el patrón del curso: **maximizar $W$ con Lagrange es LA técnica para obtener distribuciones** (segunda aparición: Nota 14 → Nota 16; reaparecerá en la 17 y en la 18). Y el detalle de método que conviene heredar: el contraste de máximos de la pág. 5 — sin restricción de energía, todas las $a_i$ iguales; con ella, la exponencial de Boltzmann.',
    setup: [
      'Ensemble: colección «mental o virtual» de un número MUY grande $A$ de sistemas, cada uno una réplica (a nivel macroscópico) del sistema de interés. El ejemplo del profesor, en tinta roja (pág. 1): un sistema aislado con $V,N,E$ fijos → el ensemble tiene volumen $AV$, $AN$ moléculas y energía total $AE$.',
      'La estructura espectral: $N$ y $V$, junto con el potencial entre moléculas, determinan los niveles $\\{E_j\\}$ y sus degeneraciones $\\{\\Omega(E_j)\\}$; para $E$ fija hay $\\Omega(E)$ estados cuánticos consistentes con $(V,N,E)$ — «which are the variables we know about the macroscopic system».',
      'El postulado de equiprobabilidad del ensemble: cada uno de los $\\Omega(E)$ estados cuánticos se representa un número IGUAL de veces en el ensemble (la versión ensemble del «Postulate» de la Nota 13, pág. 7).',
      'Microcanónico: $V,N,E$ constantes (sistema aislado), igualmente probable en cualquiera de los $\\Omega(E)$ estados. El puente ergódico del curso: «We calculate the ensemble average of any mechanical property and set it equal to the Thermodynamic property».',
      'La preparación termodinámica (pág. 3): $dU=T\\,dS-p\\,dV+\\mu\\,dN$ (1.ª ley) ⇒ $\\left(\\frac{\\partial S}{\\partial U}\\right)_{V,N}=\\frac1T$ — «The temperature is the derivative of S with respect to U»: cómo cambia la distribución cuando cambia la energía.',
      'Canónico: «the systems are not isolated but are at a fixed temperature». La tabla de la pág. 4: estado $j$ / energía $U_j(N,V)$ / ocupación $a_j$ (cuántas réplicas están en $j$), con las DOS restricciones \n$$\\sum_i a_i=A\\qquad\\sum_i a_iU_i=U$$\n — «The entire canonical ensemble is an isolated system with fixed energy U».',
      'Las configuraciones de una distribución $\\vec a$ y la probabilidad como promedio sobre el ensemble: \n$$W(\\vec a)=\\frac{A!}{a_1!\\,a_2!\\cdots a_l!}=\\frac{A!}{\\prod_i a_i!}\\qquad P_i=\\frac1A\\,\\frac{\\sum_{\\tilde a}W(\\tilde a)\\,a_i(\\tilde a)}{\\sum_{\\tilde a}W(\\tilde a)}=\\frac{\\bar a_i}{A}$$\n (misma multinomial de la Nota 14, ahora sobre réplicas).',
    ],
    derivation: {
      intro:
        'Primero el concepto — qué es un ensemble y por qué el microcanónico hace equiprobables los $\\Omega(E)$ estados; después el canónico como tabla de ocupaciones con dos restricciones; el pico de $W$ y su maximización con Lagrange y Stirling (pág. 6); la normalización que produce la distribución de Boltzmann; y el cierre de la pág. 7: $Q$ y sus conexiones con la termodinámica.',
      steps: [
        {
          title: 'Un conjunto mental de A réplicas',
          text: 'El ensemble es una colección «mental or virtual» de $A$ sistemas idénticos a nivel macroscópico — el ejemplo en tinta roja: el aislado con $V,N,E$ se convierte en el ensemble con $AV$, $AN$, $AE$. Cada réplica vive en el mismo espectro $\\{E_j\\}$ con degeneraciones $\\Omega(E_j)$; lo que distingue a las réplicas es el estado ocupado. No es un objeto físico: es la contabilidad que convierte promedios en predicciones.',
        },
        {
          title: 'El microcanónico: equiprobabilidad',
          text: 'El sistema aislado ($N,V,E$ fijos) es igualmente probable en cualquiera de los $\\Omega(E)$ estados cuánticos — cada estado aparece el mismo número de veces en el ensemble. Sobre eso se apoya el puente ergódico: la media de ensemble de una propiedad mecánica ES la propiedad termodinámica. La nota deja aquí dos citas sin derivación: la entropía de Gibbs $S=-k\\sum_i p_i\\log p_i$ (pág. 2) y la observación de que microcanónico y canónico «have different entropies» pero «when N→∞ all properties coincide» — la equivalencia de ensembles, enunciada sin prueba.',
        },
        {
          title: 'La preparación termodinámica',
          text: 'Antes del canónico, el profesor repasa el lenguaje que hará falta: $U=U(S,V,N)$ con diferencial completo $dU=T\\,dS-p\\,dV+\\mu\\,dN$, y el despeje $\\left(\\partial S/\\partial U\\right)_{V,N}=1/T$ — con su comentario de que la temperatura mide «cómo cambia la distribución de probabilidad cuando cambia la energía» (el gancho para identificar $\\beta$ después). Para el canónico, cada sistema tiene niveles disponibles $U_1(N,V),U_2(N,V),\\ldots$ con $U_{j+1}\\ge U_j$, cada uno con su degeneración $\\Omega(U_i)$.',
        },
        {
          title: 'El canónico como tabla de ocupaciones',
          text: 'La pág. 4 organiza el ensemble canónico como una tabla — estado $j$, energía $U_j$, número de ocupación $a_j$ — más el diagrama de la caja con cuadritos («There are A copies of the system», «in equilibrium with each other», «Same T for all»). Las dos restricciones: $\\sum_i a_i=A$ (toda réplica está en algún estado) y $\\sum_i a_iU_i=U$ (la energía del ensemble COMPLETO es fija: el conjunto entero es un sistema aislado — un microcanónico mayor).',
        },
        {
          title: 'Las configuraciones de una distribución',
          text: 'Cada distribución $\\vec a=(a_1,\\ldots,a_l)$ puede realizarse de $W(\\vec a)=A!/\\prod_i a_i!$ maneras — la multinomial de la Nota 14, ahora contando réplicas en cajas. La fracción $a_i/A$ es la fracción de sistemas con energía $U_i$, y la probabilidad exacta es el promedio de esa fracción sobre todas las distribuciones ponderadas por $W$: $P_i=\\bar a_i/A$. Para cualquier propiedad mecánica, $\\bar M=\\sum_i M_iP_i$ — y «we can let $A\\to\\infty$».',
        },
        {
          title: 'El contraste de máximos (pág. 5)',
          text: '¿Cómo es la $\\vec a$ que maximiza $W$? En el microcanónico (sin restricción de energía) el máximo tiene todas las ocupaciones iguales: $a_1=a_2=\\cdots$ — el ejemplo de la Nota 14 (cuatro partículas en dos niveles, «ε₁ε₂/22» con $P=6$) lo ilustraba. En el canónico hay DOS restricciones, «and hence the aᵢ need not be all equal in the most probable distribution»: la energía total fija es lo que rompe la simetría y fabrica la exponencial.',
        },
        {
          title: 'Maximizar con Lagrange y Stirling',
          text: '$W$ tiene un pico muy agudo en $\\vec a^{\\,*}$, así que $P_j=\\frac1A\\frac{W(\\vec a^{\\,*})\\,a_j^{\\,*}}{W(\\vec a^{\\,*})}=a_j^{\\,*}/A$: el máximo ES la distribución. La condición de extremo, con un multiplicador por restricción: \n$$\\frac{\\partial}{\\partial a_j}\\left\\{\\ln W(\\vec a)-\\alpha\\sum_j a_j-\\beta\\sum_k a_kU_k\\right\\}=0$$\n y con Stirling ($\\ln W\\approx A\\ln A-\\sum_i a_i\\ln a_i$): $-\\ln a_j^{\\,*}-\\alpha-1-\\beta U_j=0$, es decir \n$$a_j^{\\,*}=e^{-(\\alpha+1)}\\,e^{-\\beta U_j}$$\n — el recuadro de la pág. 6, con el «+1» que aporta Stirling absorbido en α′ = α+1.',
        },
        {
          title: 'La distribución de Boltzmann',
          text: 'La normalización fija la constante: $\\sum_j a_j^{\\,*}=e^{-(\\alpha+1)}\\sum_j e^{-\\beta U_j}$ da $e^{\\alpha+1}=\\frac1A\\sum_j e^{-\\beta U_j}$, y con $P_j=a_j^{\\,*}/A$ queda \n$$P_j=\\frac{e^{-\\beta U_j}}{\\sum_j e^{-\\beta U_j}}$$\n — la distribución canónica de Boltzmann: la probabilidad decae exponencialmente con la energía del estado, y el denominador (la suma de todos los factores) es la norma que faltaba.',
        },
        {
          title: 'Q y las conexiones termodinámicas (pág. 7)',
          text: 'Recordando que $U_j=U_j(N,V)$: $\\bar U=\\sum_j U_je^{-\\beta U_j}/\\sum_j e^{-\\beta U_j}$ «se obtiene estadísticamente y corresponde a la energía $U$ de un sistema termodinámico». Con la identificación $\\beta=1/kT$ se define (subrayado) la **canonical partition function** \n$$Q(N,V,T)=\\sum_j e^{-U_j(N,V)/kT}$$\n y las conexiones recuadradas: $U=kT^2(\\partial\\ln Q/\\partial T)_{N,V}$, $P=kT(\\partial\\ln Q/\\partial V)_{N,T}$, $S=k\\ln Q+kT(\\partial\\ln Q/\\partial T)_{N,V}$ y $U=TS+PV$. (La grafía de $S$ de la pág. 7 queda aclarada por la tabla de la Nota 17, pág. 9: la forma estándar es $k\\ln Q+kT\\,\\partial\\ln Q/\\partial T$.)',
        },
      ],
    },
    keyResults: [
      { label: 'El pico de la multinomial', latex: 'a_j^{\\,*}=e^{-(\\alpha+1)}\\,e^{-\\beta U_j}', note: 'El recuadro de la pág. 6, con α′ = α+1 absorbido por Stirling.' },
      { label: 'Distribución canónica de Boltzmann', latex: 'P_j=\\frac{e^{-\\beta U_j}}{\\sum_j e^{-\\beta U_j}}' },
      { label: 'Función de partición canónica', latex: 'Q(N,V,T)=\\sum_j e^{-U_j(N,V)/kT}', note: 'Con la identificación β = 1/kT (pág. 7).' },
      { label: 'Energía', latex: 'U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}' },
      { label: 'Presión', latex: 'P=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}' },
      { label: 'Entropía', latex: 'S=k\\ln Q+kT\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}', note: 'Forma estándar; la Nota 17 (pág. 9) confirma la grafía de la pág. 7.' },
      { label: 'Identidad de Euler', latex: 'U=TS+PV', note: 'El cierre de la pág. 7: la estadística respeta la termodinámica.' },
    ],
    hints: [
      {
        id: 'h16-1',
        kind: 'reconocimiento',
        title: '¿Qué es un ensemble, en concreto?',
        text: 'La definición del apunte («a mental or virtual collection») es abstracta a propósito: el ensemble no es un objeto físico, es una contabilidad. La imagen de trabajo: $A$ réplicas idénticas del sistema, cada una caída en un estado cuántico; el ensemble registra CUÁNTAS están en cada estado — un histograma de energías.',
        application: {
          steps: [
            { title: 'Réplicas macroscópicas', text: 'Cada réplica comparte $N$, $V$ y el espectro $\\{E_j\\}$ con sus degeneraciones $\\Omega(E_j)$; lo que varía de una a otra es el estado ocupado.' },
            { title: 'El ejemplo en tinta roja', text: 'Sistema aislado $(V,N,E)$ → ensemble con $AV$, $AN$, $AE$: el conjunto entero es un sistema aislado MÁS GRANDE — por eso sus totales están restringidos y los de cada réplica no.' },
            { title: 'El histograma', text: 'Con $A$ muy grande la fracción $a_j/A$ deja de fluctuar: el histograma de ocupaciones SE CONVIERTE en la distribución $P_j$. Esa es toda la función del ensemble — convertir promedios en predicciones.' },
          ],
        },
      },
      {
        id: 'h16-2',
        kind: 'reconocimiento',
        title: 'Microcanónico vs canónico: qué está fijo',
        text: 'Una sola pregunta separa los dos ensembles: ¿qué sostiene fijo el entorno? Energía (aislado) → microcanónico. Temperatura (contacto térmico) → canónico. La pág. 5 añade el síntoma visible: la forma del máximo de $W$.',
        application: {
          steps: [
            { title: 'Microcanónico', text: '$N,V,E$ constantes; los $\\Omega(E)$ estados igualmente probables; el máximo de $W$ tiene TODAS las ocupaciones iguales ($a_1=a_2=\\cdots$).' },
            { title: 'Canónico', text: '$N,V,T$ constantes; dos restricciones ($\\sum a_i=A$ y $\\sum a_iU_i=U$) ⇒ «the aᵢ need not be all equal»: la energía reparte a las réplicas según Boltzmann.' },
            { title: 'El giro elegante', text: 'El ensemble canónico COMPLETO es microcanónico (pág. 4): cada réplica intercambia energía con las demás, pero el total $U$ está cerrado. La tabla de ocupaciones hereda de ahí sus dos restricciones.' },
          ],
        },
      },
      {
        id: 'h16-3',
        kind: 'planteamiento',
        title: 'La entropía de Gibbs y el puente con S = k ln Ω',
        text: 'La pág. 2 cita (sin derivar) $S=-k\\sum_i p_i\\log p_i$ — la entropía de CUALQUIER distribución. Su conexión con la $S=k\\ln\\Omega$ de la Nota 13 son dos líneas: evaluarla en la distribución uniforme.',
        application: {
          steps: [
            { title: 'Evalúala en el uniforme', text: 'Si todos los estados son igualmente probables, $p_i=1/\\Omega$: $S=-k\\sum_{i=1}^{\\Omega}\\frac1\\Omega\\ln\\frac1\\Omega=k\\ln\\Omega$ — la entropía del microcanónico recuperada ✓.' },
            { title: 'Distribuciones distintas, entropías distintas', text: 'Es la observación de la nota: microcanónico y canónico son distribuciones diferentes («they have different entropies»); la de Gibbs las mide a ambas — y a cualquiera.' },
            { title: 'El límite que las iguala', text: '«When N→∞ all properties of these two distributions coincide»: la equivalencia de ensembles, enunciada sin prueba (su intuición física está en la pista de fluctuaciones).' },
          ],
        },
      },
      {
        id: 'h16-4',
        kind: 'planteamiento',
        title: 'Por qué W(a) = A!/∏a_i!',
        text: 'La multinomial de la Nota 14 ($\\Omega=N!/\\prod n_i!$, sobre partículas en niveles) reaparece idéntica sobre réplicas en estados. La cuenta de siempre: ¿de cuántas maneras las $A$ réplicas etiquetadas producen la tabla $\\vec a$?',
        application: {
          steps: [
            { title: 'Ordena las A réplicas', text: 'Hay $A!$ ordenamientos posibles de las réplicas etiquetadas.' },
            { title: 'Corrige por caja', text: 'Las $a_i$ réplicas de una misma caja son intercambiables sin efecto: divide por $a_i!$ en cada caja ⇒ $W(\\vec a)=A!/\\prod_i a_i!$.' },
            { title: 'Reconoce el patrón', text: 'Es EXACTAMENTE la combinatoria de la Nota 14, cambiado el objeto: partículas en niveles → réplicas en estados. Una sola técnica para todo el curso — y volverá en la Nota 17 con doble índice.' },
          ],
        },
      },
      {
        id: 'h16-5',
        kind: 'tecnica',
        title: 'La maximización guiada (Lagrange + Stirling)',
        text: 'La pág. 6 comprime el cálculo en dos líneas; este es el despliegue que pide reproducir el ejercicio de la orientación. Objetivo: el máximo de $\\ln W$ sujeto a las dos restricciones canónicas.',
        application: {
          steps: [
            { title: 'Stirling primero', text: '$\\ln W=\\ln A!-\\sum_i\\ln a_i!\\approx A\\ln A-\\sum_i a_i\\ln a_i$; el término $A\\ln A$ es constante y no entra en la derivada.' },
            { title: 'El funcional de Lagrange', text: 'Un multiplicador por restricción: $\\frac{\\partial}{\\partial a_j}\\left\\{\\ln W-\\alpha\\sum_i a_i-\\beta\\sum_i a_iU_i\\right\\}=0$.' },
            { title: 'Deriva y recoge', text: '$-\\ln a_j^{\\,*}-\\alpha-1-\\beta U_j=0$ ⇒ $a_j^{\\,*}=e^{-(\\alpha+1)}e^{-\\beta U_j}$: el «+1» lo produce Stirling (el apunte lo absorbe definiendo α′ = α+1).' },
            { title: 'Normaliza', text: '$\\sum_j a_j^{\\,*}=A$ fija la constante y entrega $P_j=a_j^{\\,*}/A=\\dfrac{e^{-\\beta U_j}}{\\sum_j e^{-\\beta U_j}}$ — la distribución de Boltzmann.' },
          ],
        },
      },
      {
        id: 'h16-6',
        kind: 'tecnica',
        title: 'Sin restricción de energía el máximo es el uniforme',
        text: 'La verificación del contraste de la pág. 5: si SOLO existe $\\sum_i a_i=A$ (el caso microcanónico), la misma maquinaria produce la distribución uniforme — equiprobabilidad demostrada, no supuesta.',
        application: {
          steps: [
            { title: 'Lagrange con un multiplicador', text: '$\\frac{\\partial}{\\partial a_j}\\{\\ln W-\\alpha\\sum_i a_i\\}=0$ ⇒ $a_j^{\\,*}=e^{-(\\alpha+1)}$, independiente de $j$.' },
            { title: 'Normaliza sobre l estados', text: '$\\sum_j a_j^{\\,*}=A$ ⇒ $a_j^{\\,*}=A/l$ para todo $j$ — la distribución uniforme.' },
            { title: 'Léelo físico', text: 'Sin restricción de energía no hay razón para preferir un estado: equiprobabilidad. Añade $\\sum a_iU_i=U$ y nace la exponencial — LA restricción de energía es la que crea el factor de Boltzmann.' },
          ],
        },
      },
      {
        id: 'h16-7',
        kind: 'interpretacion',
        title: 'β = 1/kT: el círculo que el apunte deja abierto',
        text: 'La nota escribe $(\\partial S/\\partial U)_{V,N}=1/T$ en la pág. 3 y usa $\\beta=1/kT$ en la pág. 7 — sin conectarlas. El cierre sigue la ruta de la Nota 14 (la 1.ª ley), la misma que el McQuarrie posterga: comparar la entropía estadística con el diferencial termodinámico.',
        application: {
          steps: [
            { title: 'La entropía del ensemble completo', text: 'El ensemble entero es un sistema aislado: $S=k\\ln W(\\vec a^{\\,*})$. Al variar la energía total $U$ repartida entre las réplicas, el cambio de $\\ln W$ arrastra al multiplicador: $dS=k\\beta\\,dU$ a $V,N$ constantes — los demás términos mueren contra las restricciones.' },
            { title: 'Compara con la 1.ª ley', text: 'La pág. 3 ya la escribió: $dS=\\frac{dU}T-\\frac pT dV+\\frac\\mu T dN$ ⇒ a $V,N$ constantes, $\\left(\\frac{\\partial S}{\\partial U}\\right)_{V,N}=\\frac1T$.' },
            { title: 'Cierra el círculo', text: '$k\\beta=\\frac1T$ ⇒ $\\beta=\\frac1{kT}$: la identificación de la pág. 7 no es un salto — es la 1.ª ley leída desde el ensemble. La temperatura ES la pendiente de la entropía.' },
          ],
        },
      },
      {
        id: 'h16-8',
        kind: 'interpretacion',
        title: 'La equivalencia de ensembles y las fluctuaciones 1/√N',
        text: '«When N→∞ all properties of these two distributions coincide» — enunciado sin prueba en la pág. 2. La intuición sí está en el curso: la ley $N^{-1/2}$ de la Nota 14p (el random walk). El canónico y el microcanónico difieren solo en que el primero DEJA fluctuar la energía de cada sistema.',
        application: {
          steps: [
            { title: 'La escala de la fluctuación', text: 'Para $N$ partículas, la desviación relativa de la energía es $\\sigma_E/\\bar U\\sim N^{-1/2}$ (la misma ley del random walk): con $N\\sim10^{23}$, del orden de $10^{-11}$ — invisible.' },
            { title: 'Qué significa', text: 'La energía de una réplica canónica está prácticamente clavada a su promedio: «fijar E» y «fijar T» dan lo mismo para casi todo propósito cuando $N$ es macroscópico — por eso las dos distribuciones coinciden.' },
            { title: 'El enunciado honesto', text: 'La equivalencia es un teorema (límite termodinámico) que la nota enuncia sin demostrar; el mismo argumento de escala reaparece en el problema 17-38 del McQuarrie (Nota 18a) — el curso lo cierra por los dos lados.' },
          ],
        },
      },
      {
        id: 'h16-9',
        kind: 'verificacion',
        title: 'Comprobaciones: el pico de W y un Q de dos niveles',
        text: 'Dos pruebas de que todo cierra: (1) el pico de $W$ domina la suma — por eso $P_j=a_j^{\\,*}/A$ basta; (2) las recetas de la pág. 7 aplicadas a un sistema mínimo verifican $U=TS+PV$.',
        application: {
          steps: [
            { title: 'El ensemble numérico (A=100, 3 niveles)', text: 'Con tres niveles y $A=100$ réplicas, la $W$ de la distribución de Boltzmann aplasta a sus vecinas: contar configuraciones (o simular el sorteo) reproduce $P_j=e^{-\\beta U_j}/Q$ — el máximo ES la distribución.' },
            { title: 'Q de dos niveles', text: 'Niveles $0$ y $\\varepsilon$: $Q=1+e^{-\\beta\\varepsilon}$; $U=-\\left(\\partial\\ln Q/\\partial\\beta\\right)=\\frac{\\varepsilon\\,e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}$; $S=k\\ln Q+U/T$. Límites: $T\\to0$ ⇒ $U\\to0$ (todo abajo); $T\\to\\infty$ ⇒ $U\\to\\varepsilon/2$ (mitad y mitad) ✓.' },
            { title: 'La consistencia U=TS+PV', text: 'Con energías independientes de $V$: $P=kT(\\partial\\ln Q/\\partial V)=0$, así que la identidad de la pág. 7 queda $U=TS$ — compruébalo numéricamente con tu $U$ y tu $S$: el cierre termodinámico funciona.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e16-1', q: 'Defina ensemble y contraste el ensemble microcanónico con el canónico: qué variables están fijas en cada caso y cómo es la distribución más probable de ocupaciones.', hintIndex: 1 },
      { id: 'e16-2', q: 'Escriba el número de configuraciones $W(\\vec a)$ de una distribución de ocupaciones del ensemble canónico y justifique la fórmula multinomial.', hintIndex: 3 },
      { id: 'e16-3', q: 'Derive la distribución canónica de Boltzmann $P_j=e^{-\\beta U_j}/\\sum_j e^{-\\beta U_j}$ maximizando $W(\\vec a)$ con multiplicadores de Lagrange, indicando dónde entra la aproximación de Stirling.', hintIndex: 4 },
      { id: 'e16-4', q: 'Enuncie la entropía de Gibbs $S=-k\\sum_i p_i\\log p_i$ y muestre que evaluada en la distribución uniforme del microcanónico reduce a $S=k\\ln\\Omega$.', hintIndex: 2 },
      { id: 'e16-5', q: 'Para un sistema de dos niveles no degenerados, escriba $Q$, calcule $U$ y $S$ con las fórmulas de la pág. 7 y verifique la consistencia con $U=TS+PV$.', hintIndex: 8 },
    ],
    commonMistakes: [
      'Confundir los dos ensembles por sus variables: microcanónico = $N,V,E$ fijos (aislado); canónico = $N,V,T$ fijos (contacto térmico). El canónico NO fija la energía de cada sistema — fija la del ensemble completo.',
      'Suponer que en el canónico el máximo de $W$ tiene todas las $a_i$ iguales: solo sin la restricción de energía el máximo es el uniforme — con las DOS restricciones nace la exponencial.',
      'Perder el «+1» de Stirling: el recuadro de la pág. 6 es $a_j^{\\,*}=e^{-(\\alpha+1)}e^{-\\beta U_j}$ (con α′ = α+1), no $e^{-\\alpha}e^{-\\beta U_j}$.',
      'Mezclar $P_j$ (probabilidad, normalizada) con $a_j$ (número de réplicas): $P_j=a_j^{\\,*}/A$, y solo vale en el máximo porque el pico de $W$ domina la suma sobre distribuciones.',
      'Escribir la S final con $kT$ multiplicando también al $k\\ln Q$: la forma estándar (confirmada por la tabla de la Nota 17, pág. 9) es $S=k\\ln Q+kT(\\partial\\ln Q/\\partial T)_{N,V}$.',
    ],
    prerequisites: ['sm-13', 'sm-14', 'sm-14p'],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 17 — THE GRAND CANONICAL ENSEMBLE
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-17',
    nota: 'Nota 17',
    originalTitle: 'The Grand Canonical Ensemble',
    lote: 1,
    order: 8,
    title: 'El ensemble gran canónico y la función de partición Ξ',
    tagline: 'Sistemas que intercambian partículas: paredes permeables, tres restricciones, la gran función de partición Ξ, el movimiento de Legendre que produce pV = kT ln Ξ y la tabla que unifica los tres ensembles.',
    difficulty: 3,
    pages: 9,
    figure: 'bath',
    vignette:
      'Cierra el arco de los ensembles (16 → 17 → 18) con el tercer miembro: sistemas que, además de energía, intercambian PARTÍCULAS con su entorno. El paso físico cabe en una frase de la pág. 2: «If we allow the walls of the containers to be permeable to particle transfer, then N is not fixed». A partir de ahí la maquinaria conocida se estira un escalón: doble índice $a_{Nj}$ (sistemas con $N$ partículas en el estado $j$), TRES restricciones, TRES multiplicadores, y la función de partición gran canónica presentada con su letra nombrada — «Greek letter Xi (Ξ, ξ)»: $\\Xi(V,\\beta,\\gamma)=\\sum_N\\sum_j e^{-\\beta U_{Nj}}e^{-\\gamma N}$. El corazón de la nota es el desarrollo maestro de las págs. 6–8, hecho visible con TODO el álgebra: el diferencial de $\\ln\\Xi$, el reemplazo del trabajo promedio por $-p\\,dV$ y el movimiento de Legendre («to complete the thermodynamic analogy we ADD $d(\\beta\\bar U)+d(\\gamma\\bar N)$ to both sides») que desemboca en el recuadro de la pág. 8: $TS=kT\\ln\\Xi+U-\\mu N$ — es decir, $pV=kT\\ln\\Xi$.\n\nLa recompensa es la pág. 9: la TABLA COMPARATIVA de los tres ensembles — microcanónico ($\\Omega$: $S=k\\ln\\Omega$), canónico ($Q$: $F=-kT\\ln Q$) y gran canónico ($\\Xi$: $pV=kT\\ln\\Xi$) con todas sus recetas ($U$, $S$, $p$, $\\mu$, $N$). Es la página-síntesis del bloque y el mejor organizador de estudio. Y no es decorativa: la Nota 18 construirá las estadísticas BE/FD/MB exactamente sobre esta $\\Xi$ — la suma por ocupaciones $g\\{n_k\\}e^{-\\beta\\sum n_k(\\varepsilon_k-\\mu)}$ es esta misma $\\Xi$ reordenada. Dos cuidados de método del profesor que conviene heredar: distinguir SIEMPRE $N$ (partículas de un sistema) de $\\mathcal N$ (total del ensemble), y no re-derivar lo ya demostrado — la maximización se invoca («following the same steps»), lo nuevo se desarrolla.',
    setup: [
      'El paso físico (pág. 2): paredes permeables al intercambio de partículas ⇒ $N$ deja de estar fijo por sistema. Sea $\\mathcal N$ el número TOTAL de partículas del ensemble — cuidadosamente distinto de $N$, las de UN sistema.',
      'El doble índice: $a_{Nj}\\equiv$ número de sistemas del ensemble que contienen $N$ partículas y están en el estado $j$, con energía $U_{Nj}(V)$ (el espectro cambia con $N$: más partículas, más niveles). Todos los sistemas comparten $V$, $T$ y $\\mu$.',
      'Las TRES restricciones: \n$$\\sum_N\\sum_j a_{Nj}=A\\qquad\\sum_N\\sum_j a_{Nj}\\,U_{Nj}=U\\qquad\\sum_N\\sum_j a_{Nj}\\,N=\\mathcal N$$\n (réplicas, energía, partículas).',
      'Las configuraciones — la multinomial de las Notas 14/16 con doble índice: \n$$W(\\{a_{Nj}\\})=\\frac{A!}{\\prod_N\\prod_j (a_{Nj})!}$$',
      'La maximización «siguiendo los mismos pasos» (pág. 4, con tres multiplicadores): \n$$a_{Nj}^{\\,*}=e^{-\\alpha}\\,e^{-\\beta U_{Nj}(V)}\\,e^{-\\gamma N}$$\n (la transcripción mezcla δ y γ en un lugar — se unifica en γ).',
      'La gran función de partición (pág. 5, con su letra subrayada) y la distribución: \n$$\\Xi(V,\\beta,\\gamma)=\\sum_N\\sum_j e^{-\\beta U_{Nj}(V)}\\,e^{-\\gamma N}\\qquad P_{Nj}=\\frac{e^{-\\beta U_{Nj}}e^{-\\gamma N}}{\\Xi}$$',
      'Las identificaciones termodinámicas (pág. 8): $\\beta=\\dfrac1{kT}$ y $\\gamma=-\\dfrac{\\mu}{kT}$ ⇒ el exponente se lee $-\\beta(U_{Nj}-\\mu N)$ y la función es $\\Xi(V,T,\\mu)$: el ensemble de $T,V,\\mu$ fijos — el sistema abierto.',
    ],
    derivation: {
      intro:
        'Primero el repaso del canónico y el paso físico (paredes permeables); después la rejilla de doble índice con sus tres restricciones; la maximización invocada con tres multiplicadores; la $\\Xi$ y los promedios como derivadas suyas; y el desarrollo maestro de las págs. 6–8 — el diferencial de $\\ln\\Xi$, el reemplazo del trabajo, el paso de Legendre — hasta el recuadro $TS=kT\\ln\\Xi+U-\\mu N$, la ecuación $pV=kT\\ln\\Xi$ y la tabla final de los tres ensembles.',
      steps: [
        {
          title: 'El repaso: el canónico en una página',
          text: 'La pág. 1 comprime la Nota 16: la tabla estado/energía/ocupación, $\\sum_i a_i=A$, $\\sum_i a_iU_i=U$ y $Q(N,V,T)=\\sum_j e^{-U_j/kT}$ — «In the Canonical Ensemble N, V, T are fixed». La frase apunta al cambio: ahora $N$ dejará de estar fijo.',
        },
        {
          title: 'Paredes permeables: N variable',
          text: '«If we allow the walls of the containers to be permeable to particle transfer, then N is not fixed for each system»: cada sistema puede ganar y perder partículas; lo fijo pasa a ser el total $\\mathcal N$ del ensemble (y, en el equilibrio, la $T$ y el $\\mu$ que comparten todos). El sistema se vuelve un sistema ABIERTO.',
        },
        {
          title: 'La rejilla N×j y las tres restricciones',
          text: 'El objeto nuevo es el índice doble $a_{Nj}$: una rejilla con filas por número de partículas y columnas por estado cuántico, cada casilla con su energía $U_{Nj}(V)$. Sobre la rejilla entera se leen las tres restricciones (réplicas, energía, partículas): el ensemble completo sigue siendo un sistema aislado — ahora también en partículas.',
        },
        {
          title: 'W y la maximización con tres multiplicadores',
          text: '$W=A!/\\prod_N\\prod_j(a_{Nj})!$ — misma multinomial, doble índice. El profesor NO re-deriva: «following the same steps as in the maximization of the … canonical ensembles», y escribe el resultado \n$$a_{Nj}^{\\,*}=e^{-\\alpha}e^{-\\beta U_{Nj}(V)}e^{-\\gamma N}$$\n — un multiplicador por restricción ($\\alpha$ réplicas, $\\beta$ energía, $\\gamma$ partículas). La normalización da $e^{-\\alpha}=A/\\sum_N\\sum_j e^{-\\beta U_{Nj}}e^{-\\gamma N}$.',
        },
        {
          title: 'P_{Nj} y la Ξ',
          text: 'Dividiendo por $A$ sale la distribución de equilibrio: \n$$P_{Nj}(V,\\beta,\\gamma)=\\frac{a_{Nj}^{\\,*}}{A}=\\frac{e^{-\\beta U_{Nj}(V)}e^{-\\gamma N}}{\\sum_N\\sum_j e^{-\\beta U_{Nj}(V)}e^{-\\gamma N}}$$\n El denominador recibe nombre propio (y su letra, subrayada): la función de partición del gran canónico, $\\Xi(V,\\beta,\\gamma)$.',
        },
        {
          title: 'Los promedios como derivadas de ln Ξ',
          text: 'Las tres recetas de las págs. 5–6: \n$$\\bar U=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\beta}\\right)_{V,\\gamma}\\qquad \\bar N=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}\\right)\\qquad \\bar P=\\frac1\\beta\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{\\beta,\\gamma}$$\n — derivar el exponente saca del sumatorio justo el factor que se promedia ($U_{Nj}$, $N$, o $-\\partial U_{Nj}/\\partial V$ para la presión).',
        },
        {
          title: 'El diferencial de ln Ξ',
          text: 'El desarrollo maestro arranca considerando $\\ln\\Xi=f(\\beta,\\gamma,V)$ — con la sutileza de que $V$ está «representado» por todas las energías $\\{U_{Nj}(V)\\}$. El diferencial completo: \n$$d\\ln\\Xi=-\\bar U\\,d\\beta-\\bar N\\,d\\gamma-\\beta\\sum_N\\sum_j P_{Nj}\\,dU_{Nj}$$\n El último término es «el promedio de todo el trabajo reversible hecho por el sistema», y el profesor lo reemplaza por trabajo de presión, $W=-p\\,dV$ ⇒ $d\\ln\\Xi=-\\bar U\\,d\\beta-\\bar N\\,d\\gamma+\\beta\\bar P\\,dV$.',
        },
        {
          title: 'El movimiento de Legendre',
          text: '«To complete the thermodynamic analogy we ADD $d(\\beta\\bar U)+d(\\gamma\\bar N)$ to both sides»: \n$$d\\left(\\ln\\Xi+\\beta\\bar U+\\gamma\\bar N\\right)=\\beta\\,d\\bar U+\\beta\\bar P\\,dV+\\gamma\\,d\\bar N$$\n Con $\\beta=1/kT$ y $\\gamma=-\\mu/kT$ se lee $T\\,d[k(\\,)]=dU+P\\,dV-\\mu\\,dN$, y «by the Thermodynamic analogy» el objeto ES la entropía: \n$$S=k\\ln\\Xi+\\frac{\\bar U}T-\\frac\\mu T\\bar N$$\n — el recuadro de la pág. 8: $TS=kT\\ln\\Xi+U-\\mu N$.',
        },
        {
          title: 'pV = kT ln Ξ y la tabla de los tres ensembles',
          text: 'Con la identidad de Euler $U=TS-pV+\\mu N$ (el paso que el apunte da por sabido): $pV=kT\\ln\\Xi$. Y la pág. 9 reúne TODO el bloque en una tabla: microcanónico $\\Omega(N,V,U)$ con $S=k\\ln\\Omega$ y $dS=\\frac1TdU+\\frac PTdV-\\frac\\mu TdN$; canónico $Q(N,V,T)$ con $F=-kT\\ln Q$, $S=k\\ln Q+kT(\\partial\\ln Q/\\partial T)_{N,V}$, $p=kT(\\partial\\ln Q/\\partial V)_{N,T}$, $\\mu=-kT(\\partial\\ln Q/\\partial N)_{V,T}$, $U=kT^2(\\partial\\ln Q/\\partial T)_{N,V}$; y gran canónico $\\Xi(V,T,\\mu)$ con $pV=kT\\ln\\Xi$, $d(pV)=S\\,dT+N\\,d\\mu+p\\,dV$, $S=k\\ln\\Xi+kT(\\partial\\ln\\Xi/\\partial T)_{V,\\mu}$, $N=kT(\\partial\\ln\\Xi/\\partial\\mu)_{V,T}$ y $P=kT(\\partial\\ln\\Xi/\\partial V)_{\\mu,T}=kT\\ln\\Xi/V$.',
        },
      ],
    },
    keyResults: [
      { label: 'Distribución gran canónica', latex: 'P_{Nj}=\\frac{e^{-\\beta U_{Nj}}\\,e^{-\\gamma N}}{\\Xi}=\\frac{e^{-[U_{Nj}-\\mu N]/kT}}{\\Xi}', note: 'Con β=1/kT y γ=−μ/kT (pág. 8).' },
      { label: 'Función de partición gran canónica', latex: '\\Xi(V,T,\\mu)=\\sum_N\\sum_j e^{-[U_{Nj}(V)-\\mu N]/kT}', note: 'La letra Xi, presentada con su nombre (pág. 5).' },
      { label: 'Promedios como derivadas', latex: '\\bar U=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\beta}\\right)_{V,\\gamma}\\qquad\\bar N=-\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}\\right)\\qquad\\bar P=\\frac1\\beta\\left(\\frac{\\partial\\ln\\Xi}{\\partial V}\\right)_{\\beta,\\gamma}' },
      { label: 'Entropía gran canónica', latex: 'S=k\\ln\\Xi+\\frac{\\bar U}{T}-\\frac{\\mu\\bar N}{T}' },
      { label: 'La ecuación gran canónica', latex: 'pV=kT\\ln\\Xi', note: 'El recuadro de la pág. 8 vía TS=kT ln Ξ+U−μN; también P=kT ln Ξ/V (tabla pág. 9).' },
      { label: 'Los tres ensembles en una línea', latex: 'S=k\\ln\\Omega\\qquad\\big|\\qquad F=-kT\\ln Q\\qquad\\big|\\qquad pV=kT\\ln\\Xi', note: 'Microcanónico · canónico · gran canónico: la tabla de la pág. 9.' },
    ],
    hints: [
      {
        id: 'h17-1',
        kind: 'reconocimiento',
        title: '¿Por qué un tercer ensemble? La pared permeable',
        text: 'El canónico cubre sistemas que intercambian energía; el gran canónico, los que además intercambian partículas. El apunte lo dice en una línea («walls permeable to particle transfer»); los ejemplos físicos lo hacen tangible.',
        application: {
          steps: [
            { title: 'Canónico: paredes diatérmicas', text: 'El sistema comparte energía con el entorno, pero sus moléculas no lo abandonan: $N$ fijo, $T$ impuesta por el reservorio.' },
            { title: 'Gran canónico: paredes permeables', text: 'Ahora también hay puerta para las partículas: $N$ fluctúa y el reservorio impone $T$ y $\\mu$ — el «precio energético» de cada partícula. Escenarios reales: moléculas adsorbidas sobre una superficie en equilibrio con el gas, o un soluto en solución diluida en equilibrio con su reservorio.' },
            { title: 'La variable correcta', text: 'Por eso la función de partición final es $\\Xi(V,T,\\mu)$: la del sistema ABIERTO. Cambiar de ensemble es cambiar qué controla el entorno: $E$, o $T$, o $T$ y $\\mu$.' },
          ],
        },
      },
      {
        id: 'h17-2',
        kind: 'reconocimiento',
        title: 'La rejilla N×j del doble índice',
        text: 'El objeto nuevo es el índice doble $a_{Nj}$: sistemas con $N$ partículas en el estado $j$. Visualízalo como una rejilla — filas por número de partículas, columnas por estado cuántico — y todo lo demás se lee encima.',
        application: {
          steps: [
            { title: 'Cada casilla', text: 'La casilla $(N,j)$ contiene $a_{Nj}$ réplicas y tiene su energía $U_{Nj}(V)$; cambiar $N$ cambia el espectro completo (más partículas, más niveles).' },
            { title: 'Las tres sumas', text: 'Las restricciones se leen sobre TODA la rejilla: total de réplicas $A$, energía total $U$, partículas totales $\\mathcal N$ — el ensemble completo es el sistema aislado.' },
            { title: 'Cuidado con las dos enes', text: '$N$ cuenta partículas de UN sistema; $\\mathcal N$ las del ensemble entero. El profesor las distingue sistemáticamente (pág. 2) — confundirlas cuela partículas donde no hay.' },
          ],
        },
      },
      {
        id: 'h17-3',
        kind: 'tecnica',
        title: 'La maximización con tres multiplicadores, desplegada',
        text: 'La nota la invoca («following the same steps») y solo escribe el resultado. El despliegue guiado es el primer ejercicio de la orientación: misma maquinaria que la Nota 16, un multiplicador más.',
        application: {
          steps: [
            { title: 'Stirling sobre la doble multinomial', text: '$\\ln W\\approx A\\ln A-\\sum_N\\sum_j a_{Nj}\\ln a_{Nj}$ — el resto son constantes que no entran en la derivada.' },
            { title: 'Tres restricciones, tres multiplicadores', text: '$\\frac{\\partial}{\\partial a_{Nj}}\\left\\{\\ln W-\\alpha\\left(\\sum a_{Nj}-A\\right)-\\beta\\left(\\sum a_{Nj}U_{Nj}-U\\right)-\\gamma\\left(\\sum a_{Nj}N-\\mathcal N\\right)\\right\\}=0$.' },
            { title: 'Deriva y recoge', text: '$-\\ln a_{Nj}^{\\,*}-\\alpha-1-\\beta U_{Nj}-\\gamma N=0$ ⇒ $a_{Nj}^{\\,*}=e^{-(\\alpha+1)}e^{-\\beta U_{Nj}}e^{-\\gamma N}$ — el apunte escribe directamente $e^{-\\alpha}$: el «+1» de Stirling queda absorbido en el valor de $\\alpha$, que se determina al normalizar.' },
            { title: 'Normaliza', text: '$\\sum_N\\sum_j a_{Nj}^{\\,*}=A$ fija $\\alpha$: $e^{-\\alpha}=A/\\Xi$ ⇒ $P_{Nj}=a_{Nj}^{\\,*}/A$ — la distribución de la pág. 5.' },
          ],
        },
      },
      {
        id: 'h17-4',
        kind: 'tecnica',
        title: 'Las derivadas de Ξ: Ū, N̄ y P̄',
        text: 'Las tres recetas de las págs. 5–6 salen de derivar $\\ln\\Xi$ bajo la sumatoria — la misma mecánica que $U=-\\partial\\ln Q/\\partial\\beta$ en la Nota 16, ahora con dos exponentes y una doble suma.',
        application: {
          steps: [
            { title: 'Energía', text: '$-\\frac{\\partial\\ln\\Xi}{\\partial\\beta}=\\frac1\\Xi\\sum_N\\sum_j U_{Nj}\\,e^{-\\beta U_{Nj}}e^{-\\gamma N}=\\bar U$ ✓ — cada $U_{Nj}$ pesado por su probabilidad.' },
            { title: 'Partículas', text: '$-\\frac{\\partial\\ln\\Xi}{\\partial\\gamma}=\\frac1\\Xi\\sum_N\\sum_j N\\,e^{-\\beta U_{Nj}}e^{-\\gamma N}=\\bar N$ — derivar respecto a $\\gamma$ saca la $N$ del exponente.' },
            { title: 'Presión', text: '$\\bar P=\\frac1\\Xi\\sum\\sum\\left(-\\frac{\\partial U_{Nj}}{\\partial V}\\right)e^{-\\beta U_{Nj}}e^{-\\gamma N}=\\frac1\\beta\\frac{\\partial\\ln\\Xi}{\\partial V}$ — el promedio de la fuerza generalizada del volumen.' },
            { title: 'Verifica dimensiones', text: '$\\beta$ tiene unidades de energía inversa y $\\gamma$ es adimensional ($\\mu/kT$) ⇒ $\\bar U$ sale en energía y $\\bar N$ adimensional ✓ — la verificación de dimensiones del ejercicio de la orientación.' },
          ],
        },
      },
      {
        id: 'h17-5',
        kind: 'interpretacion',
        title: 'El paso de Legendre: construir el diferencial que se quiere',
        text: 'El truco central de la nota (pág. 7), anunciado con toda honestidad: «to complete the thermodynamic analogy we ADD $d(\\beta\\bar U)+d(\\gamma\\bar N)$ to both sides». El diferencial de $\\ln\\Xi$ trae $d\\beta$ y $d\\gamma$; la termodinámica habla de $dU$ y $dN$. Hay que cambiar de variables — y eso es una transformada de Legendre.',
        application: {
          steps: [
            { title: 'El problema de variables', text: '$d\\ln\\Xi=-\\bar U\\,d\\beta-\\bar N\\,d\\gamma+\\beta\\bar P\\,dV$: sus variables naturales son $\\beta,\\gamma,V$ — las del reservorio, no las del sistema.' },
            { title: 'El truco', text: 'Sumar $d(\\beta\\bar U)+d(\\gamma\\bar N)$ a ambos lados intercambia los papeles: $d(\\ln\\Xi+\\beta\\bar U+\\gamma\\bar N)=\\beta\\,d\\bar U+\\beta\\bar P\\,dV+\\gamma\\,d\\bar N$ — ahora sí aparecen $d\\bar U$, $dV$, $d\\bar N$.' },
            { title: 'La lectura', text: 'El objeto $k(\\ln\\Xi+\\beta\\bar U+\\gamma\\bar N)$ tiene EXACTAMENTE el diferencial de $S$ — es la entropía. Construir la función con el diferencial deseado: eso es Legendre (la misma operación que en Termodinámica llevó de $U(S,V,N)$ a $F$, $G$…).' },
          ],
        },
      },
      {
        id: 'h17-6',
        kind: 'interpretacion',
        title: 'El trabajo promedio → −pdV: una hipótesis explícita',
        text: 'En el diferencial de $\\ln\\Xi$ queda el término $-\\beta\\sum\\sum P_{Nj}\\,dU_{Nj}$ — «el promedio de todo el trabajo reversible hecho por el sistema». El profesor lo reemplaza por trabajo de presión ($W=-p\\,dV$). Conviene saber que es una HIPÓTESIS, no un teorema.',
        application: {
          steps: [
            { title: 'Qué es el término', text: 'Cambiar $V$ desplaza TODOS los niveles $U_{Nj}(V)$; el promedio pesado de ese desplazamiento es el trabajo reversible medio del sistema.' },
            { title: 'La hipótesis', text: 'Reemplazarlo por $-p\\,dV$ asume que el único trabajo es el de presión — «we replace it just by pressure-volume work» (pág. 7). Sin campos eléctricos, magnéticos ni superficiales.' },
            { title: 'Si hubiera más trabajo', text: 'Aparecerían términos extra en la tabla de la pág. 9, pero la estructura (elegir variables, derivar $\\ln\\Xi$) no cambia — el formalismo se estira, la receta no.' },
          ],
        },
      },
      {
        id: 'h17-7',
        kind: 'tecnica',
        title: 'Ξ explícita: N ∈ {0,1} y dos niveles',
        text: 'El ejercicio de bolsillo: un sistema mínimo donde la doble suma se escribe completa y las recetas se verifican a mano — el mejor test de que se entendió la estructura de $\\Xi$.',
        application: {
          steps: [
            { title: 'Enumera la rejilla', text: 'Estados: $N=0$ (vacío, $U=0$) y $N=1$ en uno de dos niveles ($\\varepsilon_1$, $\\varepsilon_2$): la rejilla tiene tres casillas.' },
            { title: 'Escribe Ξ', text: '$\\Xi=1+e^{-\\beta(\\varepsilon_1-\\mu)}+e^{-\\beta(\\varepsilon_2-\\mu)}$ — observa cómo $\\mu$ entra emparejado con la energía: $-\\beta U-\\gamma N=-\\beta(U-\\mu N)$.' },
            { title: 'Verifica la receta de N̄', text: '$kT\\,\\frac{\\partial\\ln\\Xi}{\\partial\\mu}=\\frac{e^{-\\beta(\\varepsilon_1-\\mu)}+e^{-\\beta(\\varepsilon_2-\\mu)}}{\\Xi}$ — exactamente el promedio de $N$ contado a mano: $\\bar N=P(N=1)$ ✓.' },
          ],
        },
      },
      {
        id: 'h17-8',
        kind: 'verificacion',
        title: 'Del recuadro TS a pV = kT ln Ξ, y la tabla completa',
        text: 'El cierre de la nota: del recuadro $TS=kT\\ln\\Xi+U-\\mu N$ a $pV=kT\\ln\\Xi$ falta UN paso — la identidad de Euler, que el apunte da por sabido. Y después, la tabla de la pág. 9 como test integral del bloque.',
        application: {
          steps: [
            { title: 'La identidad de Euler', text: 'Para un sistema homogéneo (extensividad de $S$): $U=TS-pV+\\mu N$ — la produce la termodinámica; el apunte la usa sin escribirla.' },
            { title: 'Sustituye', text: '$TS=kT\\ln\\Xi+U-\\mu N=kT\\ln\\Xi+TS-pV$ ⇒ $pV=kT\\ln\\Xi$ ✓ — recuadro y ecuación de estado gran canónica son la misma frase.' },
            { title: 'La tabla pág. 9 como test', text: 'Micro: $S=k\\ln\\Omega$, $\\frac1{kT}=\\frac{\\partial\\ln\\Omega}{\\partial U}$, $\\frac P{kT}=\\frac{\\partial\\ln\\Omega}{\\partial V}$, $\\frac\\mu{kT}=-\\frac{\\partial\\ln\\Omega}{\\partial N}$ · Canónico: $F=-kT\\ln Q$ con $S$, $p$, $\\mu$, $U$ como derivadas de $\\ln Q$ · Gran: $pV=kT\\ln\\Xi$ con $S$, $N$, $P$ como derivadas de $\\ln\\Xi$. Tres columnas que cuentan un solo curso.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e17-1', q: 'Enuncie las tres restricciones del ensemble gran canónico y escriba el número de configuraciones $W(\\{a_{Nj}\\})$.', hintIndex: 1 },
      { id: 'e17-2', q: 'Escriba la función de partición gran canónica $\\Xi(V,T,\\mu)$ y las fórmulas de $\\bar U$, $\\bar N$ y $\\bar P$ como derivadas de $\\ln\\Xi$.', hintIndex: 3 },
      { id: 'e17-3', q: 'Explique el paso de Legendre de la pág. 7 — sumar $d(\\beta\\bar U)+d(\\gamma\\bar N)$ a ambos lados — y muestre cómo conduce a $S=k\\ln\\Xi+\\bar U/T-\\mu\\bar N/T$.', hintIndex: 4 },
      { id: 'e17-4', q: 'Demuestre que $pV=kT\\ln\\Xi$ a partir del recuadro $TS=kT\\ln\\Xi+U-\\mu N$ y la identidad de Euler $U=TS-pV+\\mu N$.', hintIndex: 7 },
      { id: 'e17-5', q: 'Para un sistema con $N\\in\\{0,1\\}$ y dos niveles de energía, escriba $\\Xi$ explícitamente y verifique que $\\bar N=kT(\\partial\\ln\\Xi/\\partial\\mu)_{V,T}$.', hintIndex: 6 },
    ],
    commonMistakes: [
      'Confundir $N$ (partículas de UN sistema) con $\\mathcal N$ (total del ensemble): la tercera restricción fija $\\mathcal N$; $N$ fluctúa sistema a sistema.',
      'Perder el signo de γ: γ = −μ/kT, de modo que $e^{-\\gamma N}=e^{+\\mu N/kT}$ y el peso completo es $e^{-[U_{Nj}-\\mu N]/kT}$ — invertirlo invierte el papel del potencial químico (y el original mezcla δ y γ: se unifica en γ).',
      'Maximizar con solo DOS multiplicadores, o derivar las recetas sin controlar qué se mantiene fijo: hay TRES restricciones (réplicas, energía, partículas), y tras identificar $\\beta$ y $\\gamma$ las derivadas termodinámicas van a $T$ y $\\mu$ constantes.',
      'Confundir $\\Xi$ con $Q$: $Q$ es la suma a $N$ FIJO (una fila de la rejilla); $\\Xi$ suma sobre todas las filas — por eso $\\Xi$ depende de $\\mu$ y $Q$ no.',
      'Tomar el reemplazo del trabajo por $-p\\,dV$ como un teorema: es una hipótesis (solo trabajo de presión) — si hay otro trabajo, hay términos extra.',
    ],
    prerequisites: ['sm-16'],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 18 — MB, BE AND FD STATISTICS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-18',
    nota: 'Nota 18',
    originalTitle: 'Boltzmann, Fermi-Dirac and Bose-Einstein Statistics',
    lote: 1,
    order: 9,
    title: 'Las tres estadísticas: Maxwell–Boltzmann, Bose–Einstein y Fermi–Dirac',
    tagline: 'El conteo decide la física: tablas de 2 partículas en 3 niveles (9/6/3), la factorización de Q, el 1/N!, los pesos g{n_k} y las funciones de partición gran canónicas Ξ^BE y Ξ^FD.',
    difficulty: 2,
    pages: 9,
    figure: 'statistics',
    vignette:
      'Es el cierre conceptual del bloque — la nota donde las tres estadísticas dejan de ser nombres y se vuelven CONTEOS. El punto de partida es honesto: para aplicar el canónico hacen falta los niveles $\\{E_j(N,V)\\}$, y «in general, except for very simple systems it is impossible to solve the Schrödinger equation. The Hamiltonian for many-body systems are not separable» (pág. 1). La salida es la simetría de $\\Psi$ — fermiones antisimétricos, bosones simétricos, el territorio de Griffiths §5.1 que aquí se cita sin re-derivarse — traducida a reglas de conteo. Las tablas de las págs. 2–3, dos partículas en tres niveles, SON la lección: **9** microestados Maxwell–Boltzmann ($3^2$), **6** Bose–Einstein ($\\binom{4}{2}$), **3** Fermi–Dirac ($\\binom{3}{2}$). Después la maquinaria: la factorización $Q=q_aq_bq_c$ con la descomposición molecular $q_\\text{mol}=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$; la restricción fermiónica sobre las sumas; el $Q(N,V,T)=q^N/N!$ con su condición («the number of levels is much greater than N»); y la síntesis de la pág. 7: los pesos $g\\{n_k\\}$ que empaquetan las tres estadísticas en una sola $\\Xi$.\n\nEl final evalúa las funciones de partición: la serie geométrica entrega la de bosones, $\\Xi^{BE}=\\prod_k(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$ (pág. 8, con la caja lateral «expand: 1/(1−x)=Σx^j»); Pauli corta la suma en el segundo término y entrega la de fermiones, $\\Xi^{FD}=\\prod_k(1+e^{-\\beta(\\varepsilon_k-\\mu)})$ (pág. 9); y la de Maxwell–Boltzmann queda A MEDIAS — la nota termina en la línea del producto, donde terminó la clase (no se inventa el cierre). ¿Por qué importa? Unifica la distinción bosón/fermión (mecánica cuántica) con el aparato de ensembles (física estadística): el puente inter-asignaturas por excelencia, análogo estadístico de la tabla de las tres distribuciones de Griffiths §5.4 (ec. 5.102). El profesor dicta esta nota casi en paralelo al capítulo 17 del McQuarrie (Nota 18a), que entrega como material. Advertencia de contenido: las distribuciones de ocupación promedio $\\langle n_k\\rangle$ NO llegan en esta nota — se construyen las $\\Xi$, no las $n(\\varepsilon)$.',
    setup: [
      'El punto de partida cuántico: $\\hat H\\Psi_n=E_n\\Psi_n$ es insoluble para muchos cuerpos («the Hamiltonian for many-body systems are not separable»); lo que sobrevive es la simetría de $\\Psi(\\vec r_1s_1,\\ldots,\\vec r_Ns_N)$: fermiones $\\Psi(\\ldots\\vec r_1s_1,\\vec r_2s_2\\ldots)=-\\Psi(\\ldots\\vec r_2s_2,\\vec r_1s_1\\ldots)$; bosones, simétrica.',
      'Las reglas de conteo (2 partículas, 3 niveles): MB — partículas distinguibles, más de una por nivel; BE — indistinguibles, más de una por nivel; FD — indistinguibles, SOLO una por nivel.',
      'La factorización: si $\\hat H=\\sum_i\\hat h(\\vec r_i)$ (suma de un cuerpo), los productos de autofunciones diagonalizan y las energías se suman ⇒ $Q=q_aq_bq_c$; por grados de libertad, $\\hat H=H^a_\\text{trans}+H^b_\\text{rot}+H^c_\\text{vib}+H^d_\\text{elec}$ ⇒ $q_\\text{molecule}=q_\\text{translation}\\,q_\\text{rotation}\\,q_\\text{vibration}\\,q_\\text{electron}$.',
      'Distinguibles (subrayado en la nota): \n$$Q(N,V,T)=\\left[q(V,T)\\right]^N$$\n — «The N-body problem reduces to the solution of a 1-body problem».',
      'La restricción fermiónica: la antisimetría prohíbe dos fermiones idénticos en el mismo estado ⇒ en las sumas factorizadas los índices NO son independientes («if two or more indices are the same, they cannot be included in the summation»).',
      'Indistinguibles (pág. 6): reordenar no da nada nuevo — «there are N! ways in which undistinguishable particles can occupy the N energy levels» ⇒ \n$$Q(N,v,T)=\\frac{q^N}{N!}$$\n válido si el número de niveles es mucho mayor que $N$ (el criterio clásico).',
      'Los pesos estadísticos de una configuración de ocupaciones $\\{n_k\\}$ (pág. 7): \n$$g^{MB}\\{n_k\\}=\\frac{1}{n_1!\\,n_2!\\cdots}\\qquad g^B\\{n_k\\}=1\\qquad g^{FD}\\{n_k\\}=\\begin{cases}1 & \\text{si cada } n_k\\in\\{0,1\\}\\\\ 0 & \\text{en otro caso}\\end{cases}$$',
    ],
    derivation: {
      intro:
        'La cadena de la nota: primero las tablas — la física hecha conteo —, después la factorización de $Q$ y el $1/N!$ para partículas independientes, luego el cambio de base (de microestados etiquetados a configuraciones de ocupación $\\{n_k\\}$ con sus pesos $g$) y por último las funciones de partición gran canónicas: la serie geométrica para los bosones, la suma cortada para los fermiones, y la de Maxwell–Boltzmann que la clase dejó a medio escribir.',
      steps: [
        {
          title: 'Por qué hay que contar distinto',
          text: 'Aplicar el canónico exige conocer $\\{E_j(N,V)\\}$ — y la ecuación de Schrödinger de muchos cuerpos no se puede resolver: el Hamiltoniano no es separable (pág. 1). Lo único robusto es la simetría de $\\Psi$: fermiones (antisimétrica) y bosones (simétrica). Y un anuncio que mira al final: «at sufficiently high temperatures both distribution laws for Fermi-Dirac and Bose-Einstein reduce to a simpler one» — la reducción clásica, proclamada en la primera página.',
        },
        {
          title: 'La tabla MB: 9 = 3²',
          text: 'Dos partículas distinguibles (A y B) en tres niveles: {AB|0|0}, {0|AB|0}, {0|0|AB} (ambas en un nivel) más {A|B|0}, {B|A|0}, {A|0|B}, {B|0|A}, {0|A|B}, {0|B|A} (una en cada uno) — **9 microestados $=3^2$**: cada partícula elige su nivel con independencia.',
        },
        {
          title: 'Las tablas BE y FD: 6 y 3',
          text: 'Bose–Einstein (indistinguibles, acumulación libre): {AA|0|0}, {0|AA|0}, {0|0|AA}, {A|A|0}, {A|0|A}, {0|A|A} — $6=\\binom{2+3-1}{2}$ microestados. Fermi–Dirac (indistinguibles + una por nivel): solo {A|A|0}, {A|0|A}, {0|A|A} — $3=\\binom{3}{2}$. El contraste 9/6/3 ES la lección: la indistinguibilidad y la exclusión de Pauli son reglas de conteo.',
        },
        {
          title: 'La factorización de Q',
          text: 'Si el Hamiltoniano de muchos cuerpos es suma de un cuerpo, $\\hat H=\\sum_i\\hat h(\\vec r_i)$, los productos de autofunciones de una partícula diagonalizan el problema y las energías se suman: $E_j=E^a_j+E^b_j+\\cdots$, y la exponencial de una suma es el producto de exponenciales ⇒ $Q=q_aq_bq_c$. Aplicado a los grados de libertad moleculares: $q_\\text{mol}=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$ (la ec. (4) de la pág. 5, cortada por el final de página y continuada en la 6). Y para $N$ partículas distinguibles: $Q(N,V,T)=[q(V,T)]^N$ — «the N-body problem reduces to the solution of a 1-body problem».',
        },
        {
          title: 'La restricción fermiónica',
          text: 'La antisimetría tiene precio en las sumas: «no two identical Fermions can occupy the same state. Hence if in Eq.(4) two or more indices are the same, they cannot be included in the summation. This means that the indices are NOT independent of one another» — la factorización limpia ($Q=q_aq_bq_c$) se rompe de raíz para fermiones: hay que contar de otra manera.',
        },
        {
          title: 'Indistinguibles: el 1/N!',
          text: 'Para partículas idénticas, reordenar no produce nada nuevo: $\\varepsilon_i+\\varepsilon_j+\\varepsilon_j+\\varepsilon_j$ es LO MISMO que $\\varepsilon_j+\\varepsilon_i+\\varepsilon_j+\\varepsilon_j$ — «there are N! ways in which undistinguishable particles can occupy the N energy levels». Resultado: $Q(N,v,T)=q^N/N!$, válido «cuando el número de niveles es mucho mayor que N» — el criterio del límite clásico (mismo contenido que la desigualdad 17.40 del McQuarrie, Nota 18a).',
        },
        {
          title: 'El cambio de base: los pesos g{n_k}',
          text: 'En vez de microestados etiquetados, se cuentan LISTAS de ocupación $\\{n_1,n_2,\\ldots\\}$. Cada lista lleva su peso estadístico (pág. 7): MB $g=1/(n_1!n_2!\\cdots)$; bosones $g=1$ («all states can be occupied»); fermiones $g=1$ si cada $n_k$ es 0 ó 1, y $0$ si no («a state can be occupied or not occupied»). Con eso, el formalismo unificado (ambas subrayadas): $\\varphi(N,v,T)=\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum_kn_k\\varepsilon_k}$ y $\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}$ — la $\\Xi$ de la Nota 17 reordenada por ocupaciones. Las probabilidades (pág. 8): $P\\{n_k\\}=\\frac1\\Xi\\,g\\{n_k\\}e^{-\\beta\\sum n_k(\\varepsilon_k-\\mu)}$.',
        },
        {
          title: 'Ξ^BE: la serie geométrica',
          text: 'Para bosones $n_k=0,1,2,\\ldots$: la suma sobre listas se factoriza nivel a nivel, \n$$\\Xi^{BE}=\\prod_{k=1}^{\\infty}\\sum_{n_k=0}^{\\infty}\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}=\\prod_{k=1}^{\\infty}\\left(1-e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{-1}$$\n con la herramienta anotada en la caja lateral de la pág. 8: «expand: $1/(1-x)=\\sum x^j$». El $-\\mu$ vive SIEMPRE dentro del exponente — lo fija la primera línea de la página (la transcripción del producto final lo omite: errata marcada, y sin $\\mu$ el límite clásico no cerraría).',
        },
        {
          title: 'Ξ^FD y la Ξ^MB que quedó a medias',
          text: 'Para fermiones $n_k\\in\\{0,1\\}$: la misma suma, cortada por Pauli en el segundo término — $\\Xi^{FD}=\\prod_k\\sum_{n_k=0}^{1}\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}=\\prod_k\\left[1+e^{-\\beta(\\varepsilon_k-\\mu)}\\right]$ (pág. 9). Para MB, con el peso $1/n_k!$: \n$$\\Xi^{MB}=\\prod_{k=1}^{\\infty}\\sum_{n_k=0}^{\\infty}\\frac1{n_k!}\\left[e^{-\\beta(\\varepsilon_k-\\mu)}\\right]^{n_k}$$\n — y ahí TERMINA la nota: la suma pendiente es la serie de la exponencial ($\\sum x^n/n!=e^x$), pero la clase no alcanzó a escribirla. El corte honesto se conserva: no se le añade cierre.',
        },
      ],
    },
    keyResults: [
      { label: 'El contraste 9/6/3', latex: '3^2=9\\ (\\text{MB})\\qquad\\binom{2+3-1}{2}=6\\ (\\text{BE})\\qquad\\binom{3}{2}=3\\ (\\text{FD})', note: '2 partículas en 3 niveles (págs. 2–3): distinguibles · bosones · fermiones.' },
      { label: 'Factorización canónica', latex: 'Q=q_a\\,q_b\\,q_c\\qquad Q(N,V,T)=\\left[q(V,T)\\right]^N\\ (\\text{distinguibles})' },
      { label: 'Límite clásico de indistinguibles', latex: 'Q(N,V,T)=\\frac{q^N}{N!}', note: 'Válido si el número de niveles es mucho mayor que N (pág. 6; = criterio 17.40 de McQuarrie).' },
      { label: 'Los pesos estadísticos', latex: 'g^{MB}\\{n_k\\}=\\frac{1}{\\prod_k n_k!}\\qquad g^B\\{n_k\\}=1\\qquad g^{FD}\\{n_k\\}\\in\\{0,1\\}', note: 'g^FD = 1 solo si cada n_k es 0 ó 1; 0 en otro caso.' },
      { label: 'El formalismo unificado', latex: '\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}\\,e^{-\\beta\\sum_k n_k(\\varepsilon_k-\\mu)}', note: 'Una sola fórmula; las tres estadísticas son tres pesos g (pág. 7).' },
      { label: 'Ξ de Bose–Einstein', latex: '\\Xi^{BE}=\\prod_{k=1}^{\\infty}\\left(1-e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{-1}', note: 'Serie geométrica; con el −μ del exponente (pág. 8).' },
      { label: 'Ξ de Fermi–Dirac', latex: '\\Xi^{FD}=\\prod_{k=1}^{\\infty}\\left(1+e^{-\\beta(\\varepsilon_k-\\mu)}\\right)', note: 'Pauli corta la serie en el segundo término (pág. 9).' },
    ],
    hints: [
      {
        id: 'h18-1',
        kind: 'reconocimiento',
        title: 'Las tres tablas: 9, 6 y 3',
        text: 'El corazón de la nota son tres tablas de 2 partículas en 3 niveles (págs. 2–3): mismas partículas, mismas energías — lo único que cambia es QUIÉN puede estar con quién. El contraste de totales es la lección entera.',
        application: {
          steps: [
            { title: 'MB — distinguibles', text: 'A y B con etiqueta: {AB|0|0}, {0|AB|0}, {0|0|AB} y las seis de 1+1 ({A|B|0}, {B|A|0}, …): $9=3^2$ — cada partícula elige nivel con independencia.' },
            { title: 'BE — indistinguibles sin techo', text: 'A y A sin etiqueta: {AA|0|0}, {0|AA|0}, {0|0|AA} y las de 1+1 ({A|A|0} ya no cuenta dos órdenes): $6=\\binom{2+3-1}{2}$ — combinación CON repetición.' },
            { title: 'FD — Pauli', text: 'Solo una por nivel: {A|A|0}, {A|0|A}, {0|A|A}: $3=\\binom{3}{2}$ — combinación SIN repetición.' },
            { title: 'La generalización («estilo 5.29»)', text: 'Con 3 partículas en 3 niveles: MB $3^3=27$, BE $\\binom{3+3-1}{3}=10$, FD $\\binom{3}{3}=1$ — el patrón del problema 5.29 de Griffiths: el conteo minimal de las tres estadísticas.' },
          ],
        },
      },
      {
        id: 'h18-2',
        kind: 'planteamiento',
        title: 'Por qué g^MB = 1/∏n_k! (el cambio de base de conteo)',
        text: 'El peso MB parece «extraño» hasta ver que la nota escribe dos cosas hermanas en páginas consecutivas: $Q=q^N/N!$ (pág. 6) y $g^{MB}=1/\\prod_k n_k!$ (pág. 7). Es el mismo $1/N!$, mirado desde las ocupaciones.',
        application: {
          steps: [
            { title: 'Cuenta etiquetado', text: 'Los microestados ETIQUETADOS compatibles con una ocupación $\\{n_k\\}$ son la multinomial $N!/\\prod_k n_k!$ — la combinatoria de la Nota 14.' },
            { title: 'Reorganiza la suma por ocupaciones', text: 'La expansión multinomial: $q^N=\\left(\\sum_ke^{-\\beta\\varepsilon_k}\\right)^N=\\sum_{\\{n_k\\}}\\frac{N!}{\\prod_kn_k!}\\,e^{-\\beta\\sum_kn_k\\varepsilon_k}$ (sumando sobre listas con $\\sum_kn_k=N$).' },
            { title: 'Divide por N!', text: 'Con el $1/N!$ de los indistinguibles, el $N!$ se cancela y por configuración sobrevive $1/\\prod_kn_k!$ — el peso MB. No es una convención: es el $1/N!$ repartido nivel a nivel.' },
            { title: 'Verifica con la tabla', text: '2 partículas, 3 niveles: la ocupación {2,0,0} tiene $2!/2!=1$ etiquetado; {1,1,0} tiene $2!/(1!1!)=2$ — total $3\\cdot1+3\\cdot2=9$ ✓ la tabla MB completa.' },
          ],
        },
      },
      {
        id: 'h18-3',
        kind: 'tecnica',
        title: 'La factorización con el caso mínimo 2×2',
        text: 'El paso «la suma de exponenciales de sumas es el producto de sumas» se demuestra a mano en el caso más chico — el segundo ejercicio de la orientación: dos partículas independientes, dos niveles cada una.',
        application: {
          steps: [
            { title: 'Escribe Q término a término', text: '$Q=\\sum_{i=1}^{2}\\sum_{j=1}^{2}e^{-\\beta(\\varepsilon_i^a+\\varepsilon_j^b)}$ — cuatro términos: $e^{-\\beta(\\varepsilon_1^a+\\varepsilon_1^b)}+e^{-\\beta(\\varepsilon_1^a+\\varepsilon_2^b)}+e^{-\\beta(\\varepsilon_2^a+\\varepsilon_1^b)}+e^{-\\beta(\\varepsilon_2^a+\\varepsilon_2^b)}$.' },
            { title: 'Factoriza cada término', text: '$e^{-\\beta(\\varepsilon_i^a+\\varepsilon_j^b)}=e^{-\\beta\\varepsilon_i^a}\\,e^{-\\beta\\varepsilon_j^b}$ — la exponencial convierte sumas en productos.' },
            { title: 'Recoge', text: '$Q=\\left(e^{-\\beta\\varepsilon_1^a}+e^{-\\beta\\varepsilon_2^a}\\right)\\left(e^{-\\beta\\varepsilon_1^b}+e^{-\\beta\\varepsilon_2^b}\\right)=q_aq_b$ ✓ — el mismo mecanismo que separa trans/rot/vib/elec en $q_\\text{mol}$.' },
            { title: 'La advertencia de la nota', text: 'Para fermiones las sumas están RESTRINGIDAS (los índices no son independientes, pág. 6): la factorización limpia exige el límite clásico — por eso las estadísticas cuánticas no son un simple producto.' },
          ],
        },
      },
      {
        id: 'h18-4',
        kind: 'interpretacion',
        title: 'El criterio «número de niveles ≫ N»',
        text: 'La pág. 6 condiciona $Q=q^N/N!$ a que «the number of levels is much greater than N». Es el criterio del límite clásico — el mismo que el McQuarrie escribe como la desigualdad 17.40 y respalda con la tabla 17.1 de números reales (Nota 18a).',
        application: {
          steps: [
            { title: 'La forma del libro (17.40)', text: '$\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$ — «favored by large mass, high temperature, low density».' },
            { title: 'Los números de la tabla 17.1', text: 'N₂ a 20 °C: $1.23\\times10^{-7}$ y N₂ líquido: $6.37\\times10^{-4}$ (clásicos de sobra); He líquido: $1.5$ y electrones en Na: $1400$ — profundamente cuánticos.' },
            { title: 'La lectura física', text: 'Con sitio de sobra (muchos niveles por partícula) casi nunca hay dos partículas en el mismo estado: fermiones y bosones se comportan igual y vale la «Boltzmann statistics» — cuando el sitio escasea, la estadística cuántica se impone.' },
          ],
        },
      },
      {
        id: 'h18-5',
        kind: 'tecnica',
        title: 'La serie geométrica: el corazón de Ξ^BE',
        text: 'Para bosones $n_k=0,1,2,\\ldots$: cada nivel aporta $\\sum_{n=0}^{\\infty}x^n$ con $x=e^{-\\beta(\\varepsilon_k-\\mu)}$. La caja lateral de la nota lo recuerda: «expand: $1/(1-x)=\\sum x^j$».',
        application: {
          steps: [
            { title: 'Separa el producto', text: 'La suma sobre listas se factoriza nivel a nivel: $\\Xi^{BE}=\\sum_{n_1,n_2,\\ldots}x_1^{n_1}x_2^{n_2}\\cdots=\\prod_k\\sum_{n_k}x_k^{n_k}$.' },
            { title: 'Suma la geométrica', text: '$\\sum_{n=0}^{\\infty}x^n=\\frac1{1-x}$ ⇒ $\\Xi^{BE}=\\prod_k(1-x_k)^{-1}$ con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$ — y la convergencia pide $x_k<1$, es decir $\\mu<\\varepsilon_k$ para todo $k$.' },
            { title: 'Dos niveles, a mano', text: '$\\Xi^{BE}=(1-x_1)^{-1}(1-x_2)^{-1}=1+(x_1+x_2)+(x_1^2+x_1x_2+x_2^2)+\\cdots$ — cada término ES una ocupación permitida: el 1 es {0,0}; $x_1$ es {1,0}; $x_1^2$ es {2,0}; $x_1x_2$ es {1,1} ✓.' },
          ],
        },
      },
      {
        id: 'h18-6',
        kind: 'tecnica',
        title: 'Ξ^FD: la suma que Pauli corta',
        text: 'Para fermiones $n_k\\in\\{0,1\\}$: la misma suma geométrica, TRUNCADA en el segundo término. El $+1$ de $\\Xi^{FD}$ y el $-1$ de $\\Xi^{BE}$ nacen del mismo sitio — la longitud permitida de la suma.',
        application: {
          steps: [
            { title: 'Trunca', text: '$\\sum_{n=0}^{1}x^n=1+x$ ⇒ $\\Xi^{FD}=\\prod_k\\left(1+e^{-\\beta(\\varepsilon_k-\\mu)}\\right)$ (pág. 9).' },
            { title: 'Dos niveles, a mano', text: '$\\Xi^{FD}=(1+x_1)(1+x_2)=1+x_1+x_2+x_1x_2$ — exactamente las CUATRO ocupaciones permitidas: {0,0}, {1,0}, {0,1}, {1,1}. Nótese lo que NO aparece: {2,0} y {0,2} (Pauli).' },
            { title: 'Compara con BE', text: 'La misma estructura de producto, distinto factor: $(1-x_k)^{-1}$ contra $(1+x_k)$. La diferencia estadística entera vive en ese signo — y el límite clásico ($x_k\\ll1$) los vuelve iguales.' },
          ],
        },
      },
      {
        id: 'h18-7',
        kind: 'interpretacion',
        title: 'El anuncio de la pág. 1: por qué las tres coinciden a alta T',
        text: 'La nota ABRE anunciando que a temperatura suficientemente alta FD y BE «reduce to a simpler one». Con los pesos $g$ el anuncio se entiende — sin necesidad de las distribuciones de ocupación, que NO están en esta nota.',
        application: {
          steps: [
            { title: 'Diluye el sistema', text: 'Con el criterio de la pág. 6 (número de niveles $\\gg N$), la mayoría de los $n_k$ son 0 ó 1: casi no hay niveles doblemente ocupados.' },
            { title: 'Los pesos convergen', text: 'Si $n_k\\in\\{0,1\\}$ casi siempre: $g^B=1$, $g^{FD}=1$ (nada se rechaza) y en $g^{MB}$ los factoriales son $1!=1$ ⇒ los TRES pesos coinciden y las tres $\\Xi$ se vuelven la misma.' },
            { title: 'Lo que NO hay aquí', text: 'Las distribuciones de ocupación promedio $\\langle n_k\\rangle$ no aparecen en esta nota: se construyen las funciones de partición, no las $n(\\varepsilon)$ — quedan para el material que el profesor desarrolle después (no se adelantan).' },
          ],
        },
      },
      {
        id: 'h18-8',
        kind: 'verificacion',
        title: 'La notación Σ_{n_k} y las firmas de las tres Ξ',
        text: 'El objeto más abstracto de la nota es la suma $\\sum_{\\{n_k\\}}$: iterar sobre TODAS las listas de ocupación $(n_1,n_2,\\ldots)$ — sin restricción de $N$ (el gran canónico ya no lo fija). Las tres estadísticas se reconocen en un vistazo por su factor.',
        application: {
          steps: [
            { title: 'Itera listas', text: 'Para 2 niveles: $(0,0),(1,0),(0,1),(1,1),(2,0),\\ldots$ — cada lista, un término de la suma; en la canónica ($\\varphi$) solo entran las listas con $\\sum_kn_k=N$.' },
            { title: 'Las tres firmas', text: 'BE: producto con $(1-x_k)^{-1}$ (menos, inverso) · FD: producto con $(1+x_k)$ (más, directo) · MB: producto con la serie $\\sum x^n/n!$ — la exponencial $e^{x_k}$ que la clase dejó plantada (pág. 9).' },
            { title: 'Chequeos de bolsillo', text: 'El $-\\mu$ vive en TODOS los exponentes: $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$ ✓; con $\\varepsilon_k\\to\\infty$, $x_k\\to0$ y todo factor tiende a 1 (los niveles inaccesibles no molestan) ✓; y la convergencia de BE pide $\\mu$ por debajo del nivel más bajo ✓.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e18-1', q: 'Construya las tablas de microestados para 2 partículas en 3 niveles bajo las estadísticas de Maxwell–Boltzmann, Bose–Einstein y Fermi–Dirac, y justifique los totales 9, 6 y 3.', hintIndex: 0 },
      { id: 'e18-2', q: 'Demuestre la factorización $Q=q_aq_b$ para dos partículas independientes distinguibles (caso mínimo 2×2) y enuncie la descomposición $q_\\text{mol}=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$.', hintIndex: 2 },
      { id: 'e18-3', q: 'Explique por qué para partículas idénticas $Q(N,V,T)=q^N/N!$ y en qué condición de validez se sostiene (relación con el criterio 17.40 de McQuarrie).', hintIndex: 3 },
      { id: 'e18-4', q: 'Escriba los pesos estadísticos $g\\{n_k\\}$ de las tres estadísticas y el formalismo unificado $\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}$.', hintIndex: 1 },
      { id: 'e18-5', q: 'Evalúe $\\Xi^{BE}$ y $\\Xi^{FD}$ para un sistema de dos niveles usando la serie geométrica y compare los términos resultantes con las ocupaciones permitidas en cada estadística.', hintIndex: 4 },
    ],
    commonMistakes: [
      'Los signos gemelos: $\\Xi^{BE}$ lleva $(1-e^{-\\beta(\\varepsilon_k-\\mu)})^{-1}$ (MENOS, con inverso) y $\\Xi^{FD}$ lleva $(1+e^{-\\beta(\\varepsilon_k-\\mu)})$ (MÁS, sin inverso) — intercambiarlos convierte bosones en fermiones.',
      'Perder el $-\\mu$ del exponente: es $e^{-\\beta(\\varepsilon_k-\\mu)}$, como fija la primera línea de la pág. 8 (la transcripción del producto final lo omite — errata marcada); sin $\\mu$ el límite clásico no cerraría.',
      'Confundir las tres funciones: $Q$ (canónica, $N$ fijo), $\\Xi$ (gran canónica, $N$ variable — la suma doble o la suma por ocupaciones) y $q$ (una sola molécula). El producto $q^N$ es $Q$, no $\\Xi$.',
      'Leer $g^B=1$ como «un microestado»: cuenta una CONFIGURACIÓN $\\{n_k\\}$ — el conteo etiquetado (9) y el conteo por ocupaciones (con peso $1/\\prod n_k!$) son bases distintas; el puente es la multinomial.',
      'Anticipar las distribuciones $\\langle n_k\\rangle=1/(e^{\\beta(\\varepsilon-\\mu)}\\mp1)$: NO están en esta nota — aquí se construyen las $\\Xi$; las distribuciones de ocupación quedan pendientes del material del profesor.',
    ],
    prerequisites: ['sm-14', 'sm-16', 'sm-17'],
  },

  // ════════════════════════════════════════════════════════════════════════
  // NOTA 18a — McQUARRIE CH 17 — BOLTZMANN FACTOR AND PARTITION FUNCTIONS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'sm-18a',
    nota: 'Nota 18a',
    originalTitle: 'McQuarrie Ch 17 — Boltzmann Factor and Partition Functions',
    lote: 1,
    order: 10,
    title: 'El factor de Boltzmann y las funciones de partición (McQuarrie, cap. 17)',
    tagline: 'El texto de referencia entregado por el profesor: la deducción funcional del factor e^{−E_j/k_BT}, la función de partición Q con sus recetas (U, C_V, P), la factorización q^N/N! y el criterio del límite clásico — con ejemplos y problemas.',
    difficulty: 2,
    pages: 30,
    figure: 'boltzmann',
    vignette:
      'Esta nota es de otra naturaleza: no es apunte manuscrito del profesor sino el **capítulo 17 completo del McQuarrie** (pp. 693–722, de *Physical Chemistry: A Molecular Approach*), impreso y entregado junto con la Nota 18 — la fuente impresa de lo que las Notas 16 y 18 desarrollan a mano. Su pilar: si un sistema tiene estados $E_j$, la probabilidad $p_j\\propto e^{-E_j/k_BT}$ — «one of the most fundamental and useful quantities of physical chemistry» — y la normalización $Q=\\sum_je^{-E_j/k_BT}$, de la que «we can calculate the energy, heat capacity, and pressure of a system». Las identidades recuadradas en la pág. 7 de la Nota 16 son exactamente las ecs. 17.21 y 17.32 de este capítulo. Y aporta lo que los apuntes no tienen: la **deducción funcional** del factor (§17-1: la razón $a_2/a_1$ y la ecuación $f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)$ que fuerza la exponencial), los **ejemplos con física real** — el protón en un campo $B_z$ (17-1), el $C_V$ del O₂ con $h\\nu/k=2240$ K, el diamante de Einstein, la van der Waals reconocida desde $Q$ — y los **43 problemas** del capítulo.\n\n¿Por qué importa? Es el corazón matemático del curso entero — el formalismo canónico completo con aplicaciones — y a la vez el espejo del método del profesor: manuscritos para la estructura, capítulos de libro para el desarrollo y los ejercicios. Dos puentes con la plataforma: la ec. 17.3 (la energía de la caja, $\\varepsilon=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$) confirma la fórmula de la Nota 13p, y el Example 17-1 (espín ½ en campo magnético) es el Larmor de la sección de mecánica cuántica — cruce natural entre asignaturas. Una marca de honestidad: el libro posterga la identificación $\\beta=1/k_BT$ («later we will present several different arguments»); la ruta del curso la cierra la Nota 14 con la 1.ª ley — ambas se registran juntas en las pistas.',
    setup: [
      'Los objetos: estados $E_j(N,V)$ de $\\hat H_N\\Psi_j=E_j\\Psi_j$ (ec. 17.1); gas ideal: $E_j=\\varepsilon_1+\\cdots+\\varepsilon_N$ (17.2); translación en la caja: $\\varepsilon_{n_xn_yn_z}=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ (17.3 — la misma fórmula de la Nota 13p).',
      'El ensemble del libro: $\\mathcal A$ copias del sistema en contacto térmico con un reservorio a $T$ (Figura 17.1: el sistema dentro del reservorio, y ambos dentro del aislamiento); $a_j$ sistemas en el estado $j$.',
      'La deducción funcional (§17-1): $\\frac{a_2}{a_1}=f(E_1,E_2)$ y, por arbitrariedad del cero de energía, $f(E_1-E_2)$ (17.5); de $\\frac{a_3}{a_1}=\\frac{a_2}{a_1}\\cdot\\frac{a_3}{a_2}$ sale $f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)$ (17.8).',
      'El factor y su norma: $a_j=Ce^{-\\beta E_j}$ (17.11) ⇒ \n$$p_j=\\frac{e^{-\\beta E_j}}{Q}\\ (\\text{17.15})\\qquad Q(N,V,\\beta)=\\sum_je^{-\\beta E_j(N,V)}\\ (\\text{17.14})\\qquad\\beta=\\frac1{k_BT}\\ (\\text{17.16})$$',
      'Las recetas: $\\langle E\\rangle=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ (17.20) $=k_BT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$ (17.21); $C_V=\\left(\\frac{\\partial\\langle E\\rangle}{\\partial T}\\right)_{N,V}$ (17.25); $\\langle P\\rangle=k_BT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,\\beta}$ (17.32).',
      'Factorización y criterio: $Q=q_aq_bq_c$ (17.33), $Q=q^N$ (17.35), $Q=\\frac{q^N}{N!}$ (17.38) con \n$$\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1\\ (\\text{17.40})$$\n y $q=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$ (17.46).',
    ],
    derivation: {
      intro:
        'La cadena del capítulo: primero la deducción funcional del factor de Boltzmann (la joya de §17-1, que los apuntes del profesor no tienen); después $p_j$ y $Q$; las recetas de energía, calor y presión con sus ejemplos de física real (protón, O₂, diamante, van der Waals); la factorización y el criterio del límite clásico; y el cierre con las fluctuaciones — la justificación profunda de que el promedio de ensemble funcione.',
      steps: [
        {
          title: 'La pregunta motora',
          text: 'Los estados son cuantizados: ¿cómo se reparten las moléculas sobre ellos a temperatura dada? (¿qué fracción vibra en el fundamental?, ¿cuántas se excitan?). La respuesta tendrá la forma $p_j\\propto e^{-E_j/k_BT}$, y todo lo demás — energía, calor específico, presión — se calcula de la función de partición $Q$. El postulado que lo sostiene: el promedio de ensemble es el valor observado.',
        },
        {
          title: 'La deducción funcional del factor',
          text: 'La ruta elegante de §17-1: la razón de ocupaciones $\\frac{a_2}{a_1}=f(E_1,E_2)$ no puede depender del cero de energía ⇒ $f(E_1-E_2)$ (17.5). Y las razones se componen: $\\frac{a_3}{a_1}=\\frac{a_2}{a_1}\\cdot\\frac{a_3}{a_2}$ ⇒ $f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)$ (17.8). La única solución continua es $f(E)=e^{\\beta E}$ (el problema 17-2 lo formaliza) ⇒ $a_j=Ce^{-\\beta E_j}$ (17.11) — el factor de Boltzmann sin haber contado configuración alguna.',
        },
        {
          title: 'De a_j a p_j: aparece Q',
          text: 'La constante se fija con el total: $C=\\mathcal A/\\sum_je^{-\\beta E_j}$, así que $\\frac{a_j}{\\mathcal A}=\\frac{e^{-\\beta E_j}}{\\sum_je^{-\\beta E_j}}$ (17.12) y, dejando $\\mathcal A\\to\\infty$, $p_j$ (17.13). El denominador recibe nombre: $Q(N,V,\\beta)=\\sum_je^{-\\beta E_j(N,V)}$ (17.14), y con $\\beta=1/k_BT$ (17.16) queda $p_j=e^{-E_j/k_BT}/Q$. El libro posterga la identificación de $\\beta$ («later we will present several different arguments»); el curso la cierra en la Nota 14 con la 1.ª ley.',
        },
        {
          title: 'La energía media y el protón (Example 17-1)',
          text: 'De $\\langle E\\rangle=\\sum_jp_jE_j$ salen las dos formas: $\\langle E\\rangle=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ (17.20) y $\\langle E\\rangle=k_BT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$ (17.21). El ejemplo insignia: un protón en campo $B_z$, con $E_{\\pm\\frac12}=\\pm\\frac{\\hbar\\gamma B_z}{2}$: $Q=2\\cosh\\left(\\frac{\\beta\\hbar\\gamma B_z}{2}\\right)$ y $\\langle E\\rangle=-\\frac{\\hbar\\gamma B_z}{2}\\tanh\\left(\\frac{\\beta\\hbar\\gamma B_z}{2}\\right)$ — a $T\\to0$, todos paralelos al campo; a $T\\to\\infty$, equiprobable (Figura 17.2).',
        },
        {
          title: 'El gas ideal monoatómico',
          text: 'Para $N$ átomos: $Q=[q(V,\\beta)]^N/N!$ (17.22) con $q=\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3/2}V$ (17.23) ⇒ $\\langle E\\rangle=\\frac32Nk_BT$, es decir $\\bar U=\\frac32RT$ — y de $\\ln Q$ sale $PV=Nk_BT$ («as you might have expected»). El capítulo lo remata con el postulado: «the ensemble average = observed value». (El diatómico de 17.24 suma rotación y vibración: $\\frac32RT+RT+\\frac{N_Ah\\nu}{2}+\\frac{N_Ah\\nu\\,e^{-\\beta h\\nu}}{1-e^{-\\beta h\\nu}}$ — trans, rot, punto cero y promedio vibracional.)',
        },
        {
          title: 'C_V: del O₂ al diamante de Einstein',
          text: '$C_V=(\\partial\\langle E\\rangle/\\partial T)_{N,V}$ (17.25): monoatómico $\\bar C_V=\\frac32R$ (17.26); diatómico (17.27) — y la comparación con el O₂ experimental resulta excelente ($h\\nu/k=2240$ K, Figura 17.3). El Example 17-3 es el modelo de Einstein del cristal: $Q=e^{-\\beta U_0}\\left(\\frac{e^{-\\beta h\\nu/2}}{1-e^{-\\beta h\\nu}}\\right)^{3N}$ (17.28) ⇒ \n$$\\bar C_V=3R\\left(\\frac{h\\nu}{k_BT}\\right)^2\\frac{e^{-h\\nu/k_BT}}{\\left(1-e^{-h\\nu/k_BT}\\right)^2}$$\n (17.29) — para el diamante ($\\nu=2.75\\times10^{13}\\ \\text{s}^{-1}$, Figura 17.4), y con $e^x\\approx1+x$ a alta temperatura: la ley de Dulong–Petit $\\bar C_V\\to3R=24.9$ J·K⁻¹·mol⁻¹.',
        },
        {
          title: 'Presión y ecuaciones de estado',
          text: 'La presión es la fuerza generalizada del volumen: $P_j=-\\left(\\frac{\\partial E_j}{\\partial V}\\right)_N$ (17.30) ⇒ $\\langle P\\rangle=k_BT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,\\beta}$ (17.32). Para el monoatómico, $\\ln Q=N\\ln V+\\cdots$ ⇒ $PV=Nk_BT$ — y vale igual para di y poliatómicos porque $q\\propto V$ siempre. El Example 17-4 juega al revés: dada \n$$Q=\\frac1{N!}\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3N/2}(V-Nb)^Ne^{\\beta aN^2/V}$$\n la receta devuelve $\\left(P+\\frac{aN^2}{V^2}\\right)(V-Nb)=Nk_BT$ — van der Waals reconocida entre las líneas.',
        },
        {
          title: 'Factorización, Pauli y el criterio clásico',
          text: 'Si $\\hat H$ es suma de partes: $Q=q_aq_bq_c$ (17.33) e iguales: $Q=q^N$ (17.35). Los Examples 17-5/17-6 muestran el obstáculo con 2 partículas y 4 niveles ($\\varepsilon_1,\\ldots,\\varepsilon_4$): dos fermiones dan 6 términos y dos bosones 10 — las sumas de fermiones están restringidas por Pauli y NO se factorizan. La salida práctica: el criterio del límite clásico $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$ (17.40) — «large mass, high temperature, low density» — con la tabla 17.1 de números (N₂ a 20 °C: $1.23\\times10^{-7}$; He líquido: 1.5; electrones en Na: 1400) ⇒ $Q=q^N/N!$ (17.38): «Boltzmann statistics».',
        },
        {
          title: 'q por grados de libertad y el banco de problemas',
          text: 'La energía molecular se descompone (17.45) ⇒ $q=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$ (17.46); las probabilidades factorizan ($\\pi_{ijkl}=\\pi_i\\pi_j\\pi_k\\pi_\\ell$, 17.48) y las demás se obtienen marginalizando (17.49); $\\langle\\varepsilon^\\text{vib}\\rangle=-\\partial\\ln q_\\text{vib}/\\partial\\beta$ (17.50). Y estados vs niveles: $q=\\sum_jg_je^{-\\varepsilon_j/k_BT}$ (17.53) — el rotador rígido con $g_J=2J+1$ (17.55). El capítulo cierra con los problemas 17-1 a 17-43 — el banco de ejercicios del curso: la funcional (17-2), el protón (17-5 a 17-8), el oscilador (17-20), el sistema de dos niveles con $C_V$ máximo en $\\beta\\varepsilon=2.40$ (17-19), los conteos fermión/bosón (17-24 a 17-27), el criterio (17-28 a 17-31), las fluctuaciones $\\sigma_E^2=k_BT^2C_V$ (17-38) y las poblaciones del Na (17-41).',
        },
      ],
    },
    keyResults: [
      { label: 'Factor de Boltzmann', latex: 'p_j=\\frac{e^{-\\beta E_j}}{Q}\\qquad Q=\\sum_je^{-\\beta E_j(N,V)}\\qquad \\beta=\\frac1{k_BT}' },
      { label: 'Energía media', latex: '\\langle E\\rangle=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}=k_BT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}' },
      { label: 'Presión media', latex: '\\langle P\\rangle=k_BT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,\\beta}', note: 'Con P_j=−(∂E_j/∂V)_N (17.30): la fuerza generalizada del volumen.' },
      { label: 'Gas ideal', latex: 'q=\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3/2}V\\quad\\Rightarrow\\quad \\langle E\\rangle=\\frac32Nk_BT,\\quad PV=Nk_BT' },
      { label: 'Einstein (Example 17-3)', latex: '\\bar C_V=3R\\left(\\frac{h\\nu}{k_BT}\\right)^2\\frac{e^{-h\\nu/k_BT}}{\\left(1-e^{-h\\nu/k_BT}\\right)^2}\\ \\xrightarrow[{T\\to\\infty}]{}\\ 3R', note: 'Dulong–Petit: 3R = 24.9 J·K⁻¹·mol⁻¹; diamante ν = 2.75×10¹³ s⁻¹.' },
      { label: 'Factorización y límite clásico', latex: 'Q=q_aq_bq_c\\cdots\\qquad Q=\\frac{q^N}{N!}\\ \\ \\text{si}\\ \\ \\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1', note: 'Criterio (17.40) + tabla 17.1: He líquido 1.5, electrones en Na 1400.' },
      { label: 'Fluctuaciones (problema 17-38)', latex: '\\sigma_E^2=\\langle E^2\\rangle-\\langle E\\rangle^2=k_BT^2C_V\\qquad \\frac{\\sigma_E}{\\langle E\\rangle}\\sim N^{-1/2}', note: '«What does this trend say about the likely observed deviations?»' },
    ],
    hints: [
      {
        id: 'h18a-1',
        kind: 'reconocimiento',
        title: 'Dos rutas al mismo factor',
        text: 'El curso tiene dos caminos a $e^{-\\beta E_j}$ y conviene tenerlos juntos: el del profesor (Notas 14 y 16: maximizar $W(\\vec a)$ con Lagrange y Stirling) y el del libro (§17-1: pura física de razones). Llegan al mismo lugar con herramientas distintas.',
        application: {
          steps: [
            { title: 'La ruta del profesor', text: 'Multinomial + Stirling + Lagrange ⇒ $a_j^{\\,*}\\propto e^{-\\beta U_j}$ — el máximo de las configuraciones (la técnica que ya apareció dos veces en el curso).' },
            { title: 'La ruta del libro', text: 'Solo exige que las razones de poblaciones dependan de diferencias de energía y se compongan bien: $f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)$ ⇒ la exponencial es inevitable.' },
            { title: 'Por qué tener ambas', text: 'La del libro muestra que el factor NO depende de cómo se cuente; la del profesor lo conecta con la entropía y cierra $\\beta=1/k_BT$ con la 1.ª ley (Nota 14). El mismo objeto por dos puertas.' },
          ],
        },
      },
      {
        id: 'h18a-2',
        kind: 'tecnica',
        title: '17-2: la ecuación funcional f(x+y) = f(x)f(y)',
        text: 'El corazón de §17-1 en un problema: la única solución continua de $f(x+y)=f(x)f(y)$ es la exponencial. Es el formalismo del paso donde el capítulo dice «the only solution».',
        application: {
          steps: [
            { title: 'Plantea', text: 'De $\\frac{a_3}{a_1}=\\frac{a_2}{a_1}\\cdot\\frac{a_3}{a_2}$: $f(x+y)=f(x)f(y)$ con $x=E_1-E_2$ e $y=E_2-E_3$.' },
            { title: 'Deriva y evalúa', text: 'Derivando respecto a $y$: $f^{\\prime}(x+y)=f(x)f^{\\prime}(y)$; con $y=0$ queda $f^{\\prime}(x)=f(x)f^{\\prime}(0)$ ⇒ $f(x)=e^{f^{\\prime}(0)\\,x}$ — exponencial pura.' },
            { title: 'El signo', text: 'Las poblaciones decaen al subir la energía ⇒ $a_j=Ce^{-\\beta E_j}$ con $\\beta>0$ (17.11). Toda la física del factor cabe en un signo.' },
          ],
        },
      },
      {
        id: 'h18a-3',
        kind: 'reconocimiento',
        title: 'El banco de recetas, organizado',
        text: 'El capítulo reparte las conexiones termodinámicas por secciones ($\\langle E\\rangle$ en 17.21, $C_V$ en 17.25, $\\langle P\\rangle$ en 17.32, F y S más tarde). El organizador natural ya lo tiene el curso: la tabla de los tres ensembles de la Nota 17 (pág. 9).',
        application: {
          steps: [
            { title: 'Receta única', text: 'Todo pasa por $\\ln Q$: derívalo respecto a $T$, $V$ o $N$ y multiplica por el prefactor que toca — $k_BT^2$, $k_BT$, $-kT$.' },
            { title: 'La columna canónica de la tabla', text: '$F=-kT\\ln Q$; $S=k\\ln Q+kT\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$; $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$; $p=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}$; $\\mu=-kT\\left(\\frac{\\partial\\ln Q}{\\partial N}\\right)_{V,T}$.' },
            { title: 'De F sale todo', text: 'Con $F=U-TS$: $dF=-S\\,dT-p\\,dV+\\mu\\,dN$ — las tres recetas de la tabla son las derivadas de este diferencial. El libro llega tarde a F y S; la tabla los pone en orden desde el principio.' },
          ],
        },
      },
      {
        id: 'h18a-4',
        kind: 'tecnica',
        title: 'Example 17-1: el protón en el campo B_z',
        text: 'El ejemplo insignia del capítulo — y el puente con la parte de mecánica cuántica de la plataforma (espín ½, Larmor). Dos niveles, una $Q$ y unos límites que cuentan la historia completa.',
        application: {
          steps: [
            { title: 'Los niveles', text: '$E_{\\pm\\frac12}=\\pm\\frac{\\hbar\\gamma B_z}{2}$ — el espín paralelo al campo (menor energía) y el antiparalelo.' },
            { title: 'Q y ⟨E⟩', text: '$Q=e^{x}+e^{-x}=2\\cosh x$ con $x=\\frac{\\beta\\hbar\\gamma B_z}{2}$; $\\langle E\\rangle=-\\frac{\\partial\\ln Q}{\\partial\\beta}=-\\frac{\\hbar\\gamma B_z}{2}\\tanh x$ (los problemas 17-5/17-6 piden exactamente esta forma).' },
            { title: 'Los límites', text: '$T\\to0$ ($x\\to\\infty$): $\\tanh x\\to1$, todos paralelos — el estado fundamental ✓. $T\\to\\infty$ ($x\\to0$): $\\langle E\\rangle\\to0$, poblaciones iguales ✓. La Figura 17.2 ES esta curva.' },
            { title: 'El puente inter-asignatura', text: 'Es el mismo espín ½ del capítulo 4 de Griffiths (precesión de Larmor): la plataforma cruza de la estadística a la MQ por este ejemplo — y el problema 17-8 lo lleva al NMR.' },
          ],
        },
      },
      {
        id: 'h18a-5',
        kind: 'tecnica',
        title: 'Example 17-4: reconocer la ecuación de estado',
        text: 'El clásico «lee $P$ desde $Q$»: dada una función de partición con estructura $(V-Nb)^Ne^{\\beta aN^2/V}$, la receta (17.32) devuelve la van der Waals. Entrenamiento directo de derivación con significado físico.',
        application: {
          steps: [
            { title: 'Toma ln Q', text: '$\\ln Q=\\cdots+N\\ln(V-Nb)+\\frac{\\beta aN^2}{V}$ — el resto no depende de $V$ (es la parte traslacional en $\\frac1{N!}\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3N/2}$).' },
            { title: 'Deriva', text: '$\\langle P\\rangle=k_BT\\,\\frac{\\partial\\ln Q}{\\partial V}=k_BT\\left(\\frac{N}{V-Nb}-\\frac{\\beta aN^2}{V^2}\\right)=\\frac{Nk_BT}{V-Nb}-\\frac{aN^2}{V^2}$.' },
            { title: 'Reconoce', text: '$\\left(P+\\frac{aN^2}{V^2}\\right)(V-Nb)=Nk_BT$ — van der Waals: $b$ recorta el volumen accesible (repulsión de esferas duras), $a$ baja la presión (atracción).' },
          ],
        },
      },
      {
        id: 'h18a-6',
        kind: 'tecnica',
        title: '17-19: dos niveles y un C_V con máximo',
        text: 'El sistema mínimo con física interesante: dos niveles no degenerados producen un calor específico que CRECE, tiene un MÁXIMO (en $\\beta\\varepsilon\\approx2.40$) y muere — la firma «tipo Schottky» que reaparece en todas partes.',
        application: {
          steps: [
            { title: 'Q y ⟨E⟩', text: '$Q=1+e^{-\\beta\\varepsilon}$; $\\langle E\\rangle=\\frac{\\varepsilon\\,e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=\\frac{\\varepsilon}{e^{\\beta\\varepsilon}+1}$ — a $T$ baja casi nadie arriba; a $T$ alta, mitad y mitad: $\\langle E\\rangle\\to\\varepsilon/2$.' },
            { title: 'El C_V', text: '$C_V=\\frac{d\\langle E\\rangle}{dT}$ arranca en 0 (todo congelado), sube cuando $k_BT$ alcanza a $\\varepsilon$ y vuelve a 0 al saturarse las poblaciones — máximo en $\\beta\\varepsilon\\approx2.40$.' },
            { title: 'Léelo físico', text: 'Solo hay UNA escala de energía ($\\varepsilon$): con $k_BT\\ll\\varepsilon$ no hay nada que absorber, y con $k_BT\\gg\\varepsilon$ no queda nada por poblar — el calor específico vive en la franja intermedia.' },
          ],
        },
      },
      {
        id: 'h18a-7',
        kind: 'interpretacion',
        title: '17-38: fluctuaciones — por qué el promedio funciona',
        text: 'La joya conceptual del banco de problemas: $\\sigma_E^2=k_BT^2C_V$ y $\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$. Es la JUSTIFICACIÓN del postulado «ensemble average = observed value» — y la misma física que la equivalencia de ensembles (Nota 16) y la ley $1/\\sqrt N$ (Nota 14p).',
        application: {
          steps: [
            { title: 'La fórmula', text: '$\\sigma_E^2=\\langle E^2\\rangle-\\langle E\\rangle^2=k_BT^2C_V$ — identidad exacta del canónico (de $\\langle E^2\\rangle=\\frac1Q\\frac{\\partial^2Q}{\\partial\\beta^2}$).' },
            { title: 'La escala', text: 'Con $N\\sim10^{23}$: $\\sigma_E/\\langle E\\rangle\\sim10^{-11}$ — la «energía fluctuante» del canónico es invisible a escala macroscópica.' },
            { title: 'El cierre', text: '«What does this trend say about the likely observed deviations?» — prácticamente ninguno: por eso el promedio del ensemble ES lo que se mide. El postulado del capítulo queda justificado desde dentro del formalismo.' },
          ],
        },
      },
      {
        id: 'h18a-8',
        kind: 'interpretacion',
        title: 'La tabla 17.1: cuándo la estadística es clásica',
        text: 'El criterio (17.40) con números: $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$ — «favored by large mass, high temperature, low density». La tabla 17.1 pone las cifras que hay que recordar — y el enlace directo con la Nota 18.',
        application: {
          steps: [
            { title: 'Los números', text: 'N₂ a 20 °C: $1.23\\times10^{-7}$ ✓; N₂ líquido: $6.37\\times10^{-4}$ ✓; He líquido: $1.5$ ✗; electrones en Na: $1400$ ✗ — los dos últimos, en plena degeneración cuántica.' },
            { title: 'La lectura', text: 'Masa grande y $T$ alta agrandan el volumen térmico frente al volumen por partícula: si cada partícula tiene sitio de sobra, no nota a las demás — estadística de Boltzmann ($q^N/N!$).' },
            { title: 'El enlace con la Nota 18', text: 'Es la MISMA condición que «el número de niveles es mucho mayor que N» (pág. 6 de la Nota 18): dos lenguajes, una sola frontera — la degeneración cuántica.' },
          ],
        },
      },
      {
        id: 'h18a-9',
        kind: 'verificacion',
        title: 'Poblaciones (17-41) y comprobaciones de bolsillo',
        text: 'El banco cierra con el factor de Boltzmann aplicado a datos espectrales reales — los estados electrónicos del Na a 1000 y 2500 K (17-41), el yodo con su 2 % excitado (17-43) — y unas verificaciones que no fallan.',
        application: {
          steps: [
            { title: 'La herramienta de poblaciones', text: 'La razón entre dos estados es $\\frac{N_1}{N_0}=e^{-\\Delta\\varepsilon/k_BT}$ (con degeneraciones: $\\times\\,g_1/g_0$) — el factor de Boltzmann en su uso más directo: espectroscopia.' },
            { title: 'Chequea límites', text: '$T\\to0$: $Q\\to g_0$ (solo el fundamental) ✓; $T\\to\\infty$: $Q\\to\\sum_jg_j$ (todos equiprobables) ✓; $Q$ adimensional y $\\langle E\\rangle=-\\partial\\ln Q/\\partial\\beta$ en unidades de energía ✓.' },
            { title: 'Chequea la receta de presión', text: 'Gas monoatómico: $\\ln Q=N\\ln V+\\cdots$ ⇒ $\\langle P\\rangle=Nk_BT/V$ ✓. Si tu derivada no da $PV=Nk_BT$ con $q\\propto V$, algo se perdió por el camino (normalmente un factor de $N$).' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e18a-1', q: 'Enuncie la deducción funcional del factor de Boltzmann: la razón $a_2/a_1$ como función de $E_1-E_2$, la propiedad multiplicativa $f(x+y)=f(x)f(y)$ y por qué la exponencial es la única solución continua.', hintIndex: 1 },
      { id: 'e18a-2', q: 'Para un protón (espín ½) en un campo magnético $B_z$, escriba $Q$ y $\\langle E\\rangle$ en función de la temperatura y discuta los límites $T\\to0$ y $T\\to\\infty$.', hintIndex: 3 },
      { id: 'e18a-3', q: 'A partir de $Q=\\frac1{N!}\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3N/2}(V-Nb)^Ne^{\\beta aN^2/V}$ obtenga la ecuación de estado e identifíquela.', hintIndex: 4 },
      { id: 'e18a-4', q: 'Enuncie el criterio del límite clásico (17.40) y, con los datos de la tabla 17.1 (N₂ a 20 °C, He líquido, electrones en Na), decida en qué casos vale la estadística de Boltzmann.', hintIndex: 7 },
      { id: 'e18a-5', q: 'Escriba la relación $\\sigma_E^2=k_BT^2C_V$ entre las fluctuaciones de energía y la capacidad calorífica, y explique por qué $\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$ justifica el postulado del promedio de ensemble.', hintIndex: 6 },
    ],
    commonMistakes: [
      'Confundir $q$ con $Q$: $q$ es la función de partición de UNA molécula (o de un grado de libertad) y $Q$ la del sistema de $N$ — conectadas por $Q=q^N$ (distinguibles) o $Q=q^N/N!$ (idénticas en el límite clásico).',
      'Usar $Q=q^N$ para partículas idénticas (olvidando el $1/N!$) — o usar $q^N/N!$ donde el criterio (17.40) no se cumple (He líquido, electrones en metales).',
      'Derivar $\\ln Q$ respecto a $T$ olvidando el $k_BT^2$, o respecto a $V$ sin controlar qué se mantiene fijo: las recetas son $k_BT^2(\\partial\\ln Q/\\partial T)_{N,V}$ y $k_BT(\\partial\\ln Q/\\partial V)_{N,\\beta}$.',
      'Sumar niveles donde hay estados: $q=\\sum_jg_je^{-\\varepsilon_j/k_BT}$ lleva las degeneraciones $g_j$ (el rotador: $g_J=2J+1$) — sin ellas el conteo queda corto.',
      'Presentar $\\beta=1/k_BT$ como un postulado del capítulo: el libro la posterga («later we will present several different arguments»); la identificación del curso viene de la 1.ª ley (Nota 14, pág. 10).',
    ],
    prerequisites: ['sm-13p', 'sm-16'],
  },
]
