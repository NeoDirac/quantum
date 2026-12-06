// ════════════════════════════════════════════════════════════════════════════
// TAREA 6 · parte B — Problema 5.30 (Griffiths 1.ª ed., 1994)
// ════════════════════════════════════════════════════════════════════════════
// Enunciado parafraseado del libro; solución verificada contra el
// solucionario del usuario (numeración de la 2.ª ed.: 5.34) y recomprobada
// por cálculo directo. Texto pedagógico original.

import type { Tarea6Problem } from './types'

export const PART_B_PROBLEMS: Tarea6Problem[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 5.30 · La energía de Fermi en dos dimensiones
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't6-3',
    order: 3,
    number: '5.30',
    title: 'La energía de Fermi en un pozo infinito bidimensional',
    tagline: 'Rejilla de k en el primer cuadrante, dos electrones por celda por espín y E_F = πħ²σ/m — la firma de la 2D.',
    difficulty: 2,
    bookPage: 218,
    solutionManual: { problemNumber: '5.34', page: 151 },
    topics: ['gas de electrones libres', 'energía de Fermi', 'rejilla de k', 'espín'],

    statement: [
      'Un gas de electrones libres vive en un **pozo cuadrado infinito bidimensional**, de lados $l_x$ (dirección $x$) y $l_y$ (dirección $y$).',
      'Con $\\sigma$ el **número de electrones libres por unidad de área**, calcula la **energía de Fermi** $E_{F}$ del gas. La respuesta esperada es',
      '$$E_{F} \\;=\\; \\frac{\\pi\\,\\hbar^{2}\\,\\sigma}{m}.$$',
    ],

    vignette: 'Cierra la cadena del gas de electrones que el curso armó en las últimas clases: L43 puso **dos electrones por nivel** ($\\uparrow\\downarrow$: Pauli con los dos estados de espín), L46 cuantizó $k$ por el tamaño del sistema (la misma contabilidad del profesor: «$k$ solo toma valores que hacen caber anchos de onda enteros») y L47 definió $\\varepsilon_{F}$ con la Fermi-Dirac a $T \\to 0$. Este problema es la cadena completa en 2D — y la firma de la dimensión queda a la vista: $E_{F} \\propto \\sigma$ en 2D contra $\\sigma^{2/3}$ en 3D. Cae en examen porque cada pieza ya la viste (espectro, rejilla, conteo, espín) pero el ensamblado exige no perder **ni el cuarto de disco ni el factor 2**: los dos errores clásicos, ambos con número concreto (un cuarto y el doble del resultado correcto).',

    derivation: {
      intro: 'Cinco movimientos: espectro del pozo 2D, rejilla de k, conteo de celdas en el cuarto de disco, factor de espín y despeje final. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Recicla el pozo 1D eje por eje',
          text: 'El pozo $l_x \\times l_y$ se separa igual que el oscilador 3D del 4.39 — pero reciclando la §2.2: la energía es la suma de los dos ejes,\n$$E_{n_x n_y} = \\frac{\\pi^{2}\\hbar^{2}}{2m}\\left(\\frac{n_x^{2}}{l_x^{2}} + \\frac{n_y^{2}}{l_y^{2}}\\right), \\qquad n_x, n_y = 1, 2, 3, \\dots$$\nNada nuevo: dos pozos infinitos unidimensionales, uno por dirección.',
        },
        {
          title: 'Vístelo de electrón libre: define k',
          text: 'Define $k_x = \\pi n_x/l_x$ y $k_y = \\pi n_y/l_y$, de modo que\n$$E = \\frac{\\hbar^{2}}{2m}\\left(k_x^{2} + k_y^{2}\\right) = \\frac{\\hbar^{2}k^{2}}{2m}$$\n— la relación de dispersión del electrón libre. El pozo infinito **es** un electrón libre con $k$ cuantizado por el tamaño: exactamente la lectura de L46.',
        },
        {
          title: 'Cada estado es un punto de una rejilla',
          text: 'Los pares $(n_x, n_y)$ dibujan una rejilla rectangular en el plano $(k_x, k_y)$, con espaciamientos $\\Delta k_x = \\pi/l_x$ y $\\Delta k_y = \\pi/l_y$. **Un estado de una partícula por celda**: ese es el libro de contabilidad del gas de electrones.',
        },
        {
          title: 'El área por celda',
          text: '$$\\Delta k_x\\,\\Delta k_y = \\frac{\\pi}{l_x}\\cdot\\frac{\\pi}{l_y} = \\frac{\\pi^{2}}{A}, \\qquad A = l_x\\,l_y.$$Contar estados en una región del plano $k$ es medir su área en unidades de $\\pi^{2}/A$.',
        },
        {
          title: 'Solo el primer cuadrante',
          text: 'Los números cuánticos son enteros **positivos** ($n_x, n_y \\ge 1$): la rejilla vive en $k_x > 0$, $k_y > 0$. El conteo bajo un radio $k_{F}$ es un **cuarto de disco**, no el círculo completo. (Este es el error que cuadruplica el conteo — y divide la respuesta entre cuatro.)',
        },
        {
          title: 'El paso legítimo de «suma» a «área»',
          text: 'El conteo exacto suma celdas una a una; con $l_x, l_y$ macroscópicos la celda $\\pi^{2}/A$ es minúscula frente a la escala del gas, y la frontera del disco aporta del orden de 1 estado contra miles en el interior: aproximar por área es legítimo. Es la misma contabilidad de L46/L47 — «$k$ cuantizado por el tamaño, denso a la escala del gas».',
        },
        {
          title: 'Cuenta los estados bajo k_F',
          text: 'Con $N$ estados de una partícula dentro del radio $k_{F}$ (cuarto de disco de área $\\pi k_{F}^{2}/4$):\n$$N = \\frac{\\tfrac{1}{4}\\pi k_{F}^{2}}{\\pi^{2}/A} = \\frac{A\\,k_{F}^{2}}{4\\pi}.$$',
        },
        {
          title: 'El factor de espín: dos electrones por celda',
          text: 'Cada estado-$k$ aloja **dos** electrones, $\\uparrow$ y $\\downarrow$ — Pauli con los dos estados de espín, la lección de L43 (y del tema del capítulo 4 sobre espín 1/2):\n$$N_{e} = 2N = \\frac{A\\,k_{F}^{2}}{2\\pi}.$$Perder este 2 es el error que duplica la respuesta final.',
        },
        {
          title: 'Densidad y despeje de k_F',
          text: 'Por unidad de área:\n$$\\sigma = \\frac{N_{e}}{A} = \\frac{k_{F}^{2}}{2\\pi} \\quad\\Longrightarrow\\quad k_{F} = \\left(2\\pi\\sigma\\right)^{1/2}$$\n— el vector de onda de Fermi en 2D. (Es el mismo despeje que el solucionario escribe: $k_{F} = (2\\pi\\sigma)^{1/2}$.)',
        },
        {
          title: 'Sube a la energía de Fermi',
          text: 'El borde del mar de Fermi, con la dispersión $E = \\hbar^{2}k^{2}/2m$:\n$$E_{F} = \\frac{\\hbar^{2}k_{F}^{2}}{2m} = \\frac{\\hbar^{2}\\left(2\\pi\\sigma\\right)}{2m} = \\boxed{\\;\\frac{\\pi\\hbar^{2}\\sigma}{m}\\;}$$',
        },
        {
          title: 'Chequeos y el contraste 3D',
          text: 'Unidades: $[\\hbar^{2}\\sigma/m] = \\mathrm{J\\cdot m^{2}\\cdot m^{-2}} = \\mathrm{J}$ ✓. En 3D la misma máquina (octava esfera de radio $k_{F} = (3\\pi^{2}\\sigma_{\\mathrm{vol}})^{1/3}$) da $E_{F} = \\frac{\\hbar^{2}}{2m}(3\\pi^{2}\\sigma_{\\mathrm{vol}})^{2/3}$: exponente $2/3$ contra el $1$ de 2D — la dimensión deja su huella. Y $E_{F} > 0$ incluso en el estado fundamental: es la **presión de degeneración** del gas, la que sostiene a las enanas blancas (en su versión 3D).',
        },
      ],
    },

    keyResults: [
      { label: 'Espectro del pozo 2D', latex: 'E = \\frac{\\hbar^{2}k^{2}}{2m}, \\qquad k^{2} = \\left(\\frac{\\pi n_x}{l_x}\\right)^{2} + \\left(\\frac{\\pi n_y}{l_y}\\right)^{2}', note: 'La vestimenta de electrón libre del pozo 2D (nₓ, n_y ≥ 1).' },
      { label: 'Celda de la rejilla de k', latex: '\\Delta A_{k} = \\frac{\\pi}{l_x}\\cdot\\frac{\\pi}{l_y} = \\frac{\\pi^{2}}{A}', note: 'Un estado-k por celda — y solo en el primer cuadrante.' },
      { label: 'Estados bajo k_F', latex: 'N = \\frac{\\pi k_{F}^{2}/4}{\\pi^{2}/A} = \\frac{A\\,k_{F}^{2}}{4\\pi}, \\qquad N_{e} = 2N = \\frac{A\\,k_{F}^{2}}{2\\pi}', note: 'Cuarto de disco entre celda, ×2 por el espín ↑↓.' },
      { label: 'Vector de onda de Fermi 2D', latex: 'k_{F} = \\left(2\\pi\\sigma\\right)^{1/2}', note: 'De σ = k_F²/2π; coincide con el solucionario.' },
      { label: 'Energía de Fermi 2D', latex: 'E_{F} = \\frac{\\pi\\hbar^{2}\\sigma}{m}', note: 'Lineal en σ — contra E_F = ħ²(3π²σ_vol)^{2/3}/2m en 3D (exponente 2/3).' },
    ],

    hints: [
      {
        id: 'p30-1',
        kind: 'reconocimiento',
        title: '¿Qué es exactamente la energía de Fermi?',
        text: 'Es el nivel más alto ocupado cuando el gas está lo más frío posible ($T \\to 0$): el borde del «mar de Fermi». No se resuelve nada para hallarla: se **cuenta** — llena los estados desde abajo con todos los electrones y mira dónde quedó el borde. L47 la definió con la Fermi-Dirac; aquí la construyes tú.',
        application: {
          intro: 'Reconocimiento aplicado a este problema:',
          steps: [
            { title: 'Las piezas que ya tienes', text: 'Espectro del pozo 2D (§2.2 × 2), cuantización de $k$ por el tamaño (L46), dos electrones por nivel (L43), $\\varepsilon_{F}$ (L47).' },
            { title: 'La estructura de la solución', text: 'Contar estados-$k$ desde $0$ hasta un $k_{F}$ tal que **quepan** todos los electrones; luego convertir ese $k_{F}$ en energía.' },
            { title: 'Anticipa los peligros', text: 'Dos: el disco completo en vez del cuarto (los $n$ son positivos) y el olvido del factor de espín 2.' },
            { title: 'Predice la forma del resultado', text: '$E_{F}$ será $\\hbar^{2}\\sigma/m$ por una constante sin dimensión: el conteo la fija.' },
          ],
        },
      },
      {
        id: 'p30-2',
        kind: 'planteamiento',
        title: 'La receta universal del gas de electrones',
        text: 'Cuatro sub-pasos que funcionan en cualquier dimensión: (1) escribe los estados como puntos de una rejilla en el espacio $k$; (2) calcula el **área (o volumen) por estado**; (3) llena la región de $k \\le k_{F}$ con la densidad de partículas (×2 por espín) y despeja $k_{F}$; (4) sube a $E_{F}$ con la dispersión $E = \\hbar^{2}k^{2}/2m$.',
        application: {
          intro: 'La receta sobre este problema:',
          steps: [
            { title: 'Paso 1: la rejilla', text: '$k_x = \\pi n_x/l_x$, $k_y = \\pi n_y/l_y$ con $n_x, n_y \\ge 1$ — rejilla rectangular, primer cuadrante.' },
            { title: 'Paso 2: el área por estado', text: '$\\frac{\\pi}{l_x}\\cdot\\frac{\\pi}{l_y} = \\frac{\\pi^{2}}{A}$ — una celda, un estado de una partícula.' },
            { title: 'Paso 3: llenar y despejar', text: '$N_{e} = 2\\cdot\\frac{\\pi k_{F}^{2}/4}{\\pi^{2}/A} = \\frac{A k_{F}^{2}}{2\\pi}$ → $\\sigma = \\frac{k_{F}^{2}}{2\\pi}$ → $k_{F} = (2\\pi\\sigma)^{1/2}$.' },
            { title: 'Paso 4: subir a energía', text: '$E_{F} = \\hbar^{2}k_{F}^{2}/2m = \\pi\\hbar^{2}\\sigma/m$ — el resultado esperado del enunciado.' },
          ],
        },
      },
      {
        id: 'p30-3',
        kind: 'tecnica',
        title: 'La rejilla de k del pozo 2D',
        text: 'Los espaciamientos de la rejilla salen de las condiciones de frontera: solo «caben» anchos de onda enteros en cada eje, $k_x = \\pi n_x/l_x$. El área por punto es $\\pi^{2}/A$ — el mismo tipo de contabilidad que el profesor usó para cuantizar $k$ por el tamaño del sistema (L46).',
        application: {
          intro: 'La rejilla, paso a paso:',
          steps: [
            { title: 'Espaciamientos', text: '$\\Delta k_x = \\pi/l_x$ y $\\Delta k_y = \\pi/l_y$ — de las condiciones de frontera del pozo en cada eje.' },
            { title: 'Área por celda', text: '$\\Delta k_x\\,\\Delta k_y = \\pi^{2}/(l_xl_y) = \\pi^{2}/A$: cada celda de la rejilla es **un** estado de una partícula.' },
            { title: 'Contar = medir área', text: 'Estados en una región = área de la región dividida entre $\\pi^{2}/A$ (con correcciones de frontera despreciables).' },
            { title: 'La dependencia correcta', text: 'Más área $A$ → celdas más pequeñas ($\\pi^{2}/A$) → más estados por región de $k$: el conteo escala como $A$, como debe.' },
          ],
        },
      },
      {
        id: 'p30-4',
        kind: 'tecnica',
        title: 'Solo el primer cuadrante (n ≥ 1)',
        text: 'Los números cuánticos del pozo infinito son enteros **positivos**: $n_x, n_y = 1, 2, \\dots$ — la rejilla vive solo en $k_x, k_y > 0$. Contar el círculo completo $\\pi k_{F}^{2}$ cuadruplica el conteo y el $E_{F}$ sale a la cuarta parte. Es el error más común de este problema en 2D (en 3D el análogo es la octava esfera).',
        application: {
          intro: 'Qué cambia con el cuadrante:',
          steps: [
            { title: 'El conteo correcto', text: 'Región de $k \\le k_{F}$ con $k_{x,y} > 0$: **cuarto** de disco, área $\\pi k_{F}^{2}/4$.' },
            { title: 'El conteo erróneo', text: 'Disco completo: área $\\pi k_{F}^{2}$ → $N$ cuatro veces mayor → $\\sigma = 2k_{F}^{2}/\\pi$ → $E_{F} = \\pi\\hbar^{2}\\sigma/4m$ — la cuarta parte del correcto.' },
            { title: 'Por qué n ≥ 1', text: 'En el pozo infinito $n = 0$ no existe (la función de onda se anularía en todas partes): la cuenta empieza en 1.' },
            { title: 'El análogo 3D', text: 'En 3D la región es la **octava** parte de la esfera — mismo cuidado, otra fracción.' },
          ],
        },
      },
      {
        id: 'p30-5',
        kind: 'tecnica',
        title: 'Cuenta el cuarto de disco',
        text: 'Los estados de una partícula con $k \\le k_{F}$ ocupan el cuarto de disco de radio $k_{F}$: área $\\pi k_{F}^{2}/4$. Dividido entre la celda $\\pi^{2}/A$:\n$$N = \\frac{A\\,k_{F}^{2}}{4\\pi}.$$Después multiplica por 2 el resultado — nunca antes de escribir $N$.',
        application: {
          intro: 'El conteo en dos operaciones:',
          steps: [
            { title: 'Área de la región', text: 'Cuarto de disco de radio $k_{F}$: $\\frac{1}{4}\\pi k_{F}^{2}$.' },
            { title: 'Entre el área por celda', text: '$N = \\frac{\\pi k_{F}^{2}/4}{\\pi^{2}/A} = \\frac{A k_{F}^{2}}{4\\pi}$ — estados de una partícula bajo $k_{F}$.' },
            { title: 'La palabra clave', text: '«Cuarto»: la fracción $1/4$ es la firma de que contaste solo el primer cuadrante. Si no aparece, revisa.' },
          ],
        },
      },
      {
        id: 'p30-6',
        kind: 'tecnica',
        title: 'No olvides el espín: ×2',
        text: 'Un estado-$k$ con espín determinado aloja un electrón; pero cada punto de la rejilla representa **dos** estados (↑ y ↓) — el tema de espín del capítulo 4 (ch4-44) y la lección de L43: «dos electrones por nivel, uno por espín». Así $N_{e} = 2N = A k_{F}^{2}/2\\pi$. Sin el 2, el resultado final sale **duplicado**.',
        application: {
          intro: 'El factor y su efecto:',
          steps: [
            { title: 'Aplica el 2', text: '$N_{e} = 2\\cdot\\frac{A k_{F}^{2}}{4\\pi} = \\frac{A k_{F}^{2}}{2\\pi}$ — dos electrones por celda de la rejilla.' },
            { title: 'Si lo olvidas', text: '$\\sigma = k_{F}^{2}/4\\pi$ → $k_{F} = (4\\pi\\sigma)^{1/2}$ → $E_{F} = 2\\pi\\hbar^{2}\\sigma/m$ — el doble del correcto.' },
            { title: 'De dónde sale el 2', text: 'Pauli con los dos valores de $m_{s}$: el estado espacial $\\times$ los 2 de espín — «2 por nivel», como en clase.' },
          ],
        },
      },
      {
        id: 'p30-7',
        kind: 'tecnica',
        title: 'Despeja k_F y sube a E_F',
        text: 'Todo queda en dos líneas: $\\sigma = k_{F}^{2}/2\\pi$ → $k_{F} = (2\\pi\\sigma)^{1/2}$; y con la dispersión $E = \\hbar^{2}k^{2}/2m$ (¡con su ½!):\n$$E_{F} = \\frac{\\hbar^{2}(2\\pi\\sigma)}{2m} = \\frac{\\pi\\hbar^{2}\\sigma}{m}.$$\nEs el resultado del enunciado — y el mismo que el solucionario.',
        application: {
          intro: 'El despeje, con cuidado en el ½:',
          steps: [
            { title: 'Densidad', text: '$\\sigma = N_{e}/A = k_{F}^{2}/2\\pi$ — electrones por unidad de área.' },
            { title: 'Despeja', text: '$k_{F} = (2\\pi\\sigma)^{1/2}$ — el radio del mar de Fermi en el plano $k$.' },
            { title: 'Sube a energía', text: '$E_{F} = \\frac{\\hbar^{2}k_{F}^{2}}{2m} = \\frac{\\hbar^{2}\\cdot 2\\pi\\sigma}{2m} = \\frac{\\pi\\hbar^{2}\\sigma}{m}$ ✓ — el ½ de la dispersión no se pierde por el camino.' },
          ],
        },
      },
      {
        id: 'p30-8',
        kind: 'verificacion',
        title: 'Chequeo dimensional y el contraste 3D',
        text: 'Unidades: $\\hbar^{2}/m$ tiene unidades de $\\mathrm{J\\cdot m^{2}}$ (recuerda $E = \\hbar^{2}k^{2}/2m$), y multiplicar por $\\sigma$ ($\\mathrm{m^{-2}}$) da energía ✓. Y el contraste con el 3D: la misma máquina con la octava esfera da $k_{F} = (3\\pi^{2}\\sigma_{\\mathrm{vol}})^{1/3}$ y $E_{F} = \\frac{\\hbar^{2}}{2m}(3\\pi^{2}\\sigma_{\\mathrm{vol}})^{2/3}$ — exponente $2/3$ contra el $1$ de 2D.',
        application: {
          intro: 'Dos verificaciones:',
          steps: [
            { title: 'Dimensional', text: '$[\\hbar^{2}\\sigma/m] = (\\mathrm{J\\cdot m^{2}})(\\mathrm{m^{-2}}) = \\mathrm{J}$ ✓ — es una energía.' },
            { title: 'Los dos exponentes', text: '2D: $E_{F} \\propto \\sigma^{1}$ · 3D: $E_{F} \\propto \\sigma^{2/3}$ — la dependencia con la densidad cambia con la dimensión: cuántos estados crecen por «capa» de $k$.' },
            { title: 'Por qué cambia el exponente', text: 'En 2D el número de estados bajo $k_{F}$ crece $\\propto k_{F}^{2}$ (área) pero el «volumen» de electrones es $\\sigma A$ (área también): $k_{F}^{2} \\propto \\sigma$. En 3D el conteo crece $\\propto k_{F}^{3}$ contra $\\sigma_{\\mathrm{vol}}$: $k_{F}^{3} \\propto \\sigma_{\\mathrm{vol}}$.' },
          ],
        },
      },
      {
        id: 'p30-9',
        kind: 'interpretacion',
        title: 'Lo que significa E_F > 0: presión de degeneración',
        text: 'Aunque el gas esté en su estado fundamental ($T = 0$), el borde del mar queda a $E_{F} > 0$: llenar desde abajo obliga a los electrones a ocupar niveles cada vez más altos — energía que no se puede extraer como calor. En la versión 3D esa presión de degeneración sostiene a las enanas blancas contra el colapso. El examen conecta aquí con L47: $\\varepsilon_{F}$, la Fermi-Dirac y el límite $T \\to 0$.',
        application: {
          intro: 'Qué responde cada pieza:',
          steps: [
            { title: 'Por qué E_F > 0', text: 'Pauli obliga a apilar: con $N$ electrones no todos caben abajo — el último sube hasta $E_{F} = \\pi\\hbar^{2}\\sigma/m$.' },
            { title: 'El fenómeno macroscópico', text: 'Presión de degeneración: en 3D sostiene enanas blancas (y con neutrones, estrellas de neutrones) — la misma física, otra escala.' },
            { title: 'La conexión del examen', text: 'L47 definió $\\varepsilon_{F}$ con la Fermi-Dirac a $T \\to 0$; aquí la construiste desde el conteo — las dos caras de la misma moneda.' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: 'La respuesta: $E_{F} = \\dfrac{\\pi\\hbar^{2}\\sigma}{m}$, con $k_{F} = (2\\pi\\sigma)^{1/2}$ y el conteo por unidad de área $\\sigma = k_{F}^{2}/2\\pi$ (dos electrones por celda de $k$, cuarto de disco).',
      note: 'Solucionario (2.ª ed.), problema 5.34, p. 151 — numeración por contenido, verificada.',
    },

    examQuestions: [
      { id: 'eq30-1', q: 'Deriva $E_{F} = \\pi\\hbar^{2}\\sigma/m$ con la cadena completa: espectro, rejilla, conteo, espín y despeje.', hintIndex: 1 },
      { id: 'eq30-2', q: '¿Por qué solo cuenta el primer cuadrante de la rejilla de $k$? ¿Qué número daría el disco completo?', hintIndex: 3 },
      { id: 'eq30-3', q: '¿Dónde entra el espín y qué resultado exacto obtendrías si lo olvidaras?', hintIndex: 5 },
      { id: 'eq30-4', q: 'Escribe la cadena equivalente en 3D y explica por qué el exponente de $\\sigma$ cambia de $1$ a $2/3$.', hintIndex: 7 },
      { id: 'eq30-5', q: '¿Por qué $E_{F} > 0$ en el estado fundamental? ¿Qué fenómeno macroscópico sostiene esa energía?', hintIndex: 8 },
    ],

    commonMistakes: [
      'Olvidar el factor 2 del espín: el conteo da $N_{e} = A k_{F}^{2}/4\\pi$ y el resultado final sale $E_{F} = 2\\pi\\hbar^{2}\\sigma/m$ — el doble.',
      'Contar el disco completo en vez del cuarto: los números cuánticos son positivos ($n \\ge 1$) y el conteo se cuadruplica; $E_{F}$ sale a la cuarta parte.',
      'Usar las fórmulas 3D con la $\\sigma$ de 2D (o al revés): $k_{F} = (3\\pi^{2}\\sigma)^{1/3}$ es volumétrica — aquí la densidad es **por área**.',
      'Perder el $\\frac{1}{2}$ al subir de $k$ a $E$: escribir $E_{F} = \\hbar^{2}k_{F}^{2}/m$ sin el medio.',
      'Declarar $E_{F} = 0$ «porque es el estado fundamental»: el mar de Fermi se llena desde abajo y el borde queda en $\\pi\\hbar^{2}\\sigma/m > 0$ — presión de degeneración.',
      'Confundir el número de celdas con el número de electrones: primero cuenta estados (una partícula por celda) y después multiplica por 2 — en ese orden.',
    ],

    ch5Prerequisites: ['ch5-52', 'ch5-55'],
    ch2Connections: [
      { sectionId: '2.2', note: 'El pozo cuadrado infinito 1D: energías E_n = n²π²ħ²/2ml² y autofunciones que aquí se reciclan eje por eje (dos veces).' },
    ],
  },
]
