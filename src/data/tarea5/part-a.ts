// ════════════════════════════════════════════════════════════════════════════
// TAREA 5 · parte A — Problemas 4.39, 4.41 y 4.43 (Griffiths 1.ª ed., 1994)
// ════════════════════════════════════════════════════════════════════════════
// Enunciados parafraseados del libro; soluciones verificadas contra el
// solucionario del usuario (numeración de la 2.ª ed.: 4.38, 4.40 y 4.43) y
// recomprobadas por cálculo directo. Texto pedagógico original.

import type { Tarea5Problem } from './types'

export const PART_A_PROBLEMS: Tarea5Problem[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 4.39 · El oscilador armónico en tres dimensiones
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't5-1',
    order: 1,
    number: '4.39',
    title: 'El oscilador armónico en tres dimensiones',
    tagline: 'La vía cartesiana convierte el potencial ½mω²r² en tres osciladores de la §2.3 y la degeneración se cuenta con combinatoria.',
    difficulty: 1,
    bookPage: 170,
    solutionManual: { problemNumber: '4.38', page: 111 },
    needsSpin: false,
    topics: ['separación de variables', 'oscilador 1D', 'degeneración', 'simetría'],

    statement: [
      'Considera el oscilador armónico **isótropo** en tres dimensiones, cuyo potencial es',
      '$$V(\\vec r) \\;=\\; \\frac{1}{2}\\,m\\,\\omega^{2}\\,r^{2} \\;=\\; \\frac{1}{2}m\\omega^{2}\\left(x^{2}+y^{2}+z^{2}\\right).$$',
      '**(a)** Muestra que la separación de variables en coordenadas *cartesianas* descompone el problema en **tres osciladores armónicos unidimensionales**, y aprovecha lo que ya sabes de ellos (§2.3) para determinar las energías permitidas. El resultado esperado es',
      '$$E_n = \\left(n + \\frac{3}{2}\\right)\\hbar\\omega.$$',
      '**(b)** Determina la degeneración $d(n)$ del nivel $E_n$.',
    ],

    vignette: 'Es el primer problema 3D «de verdad» que cae en cualquier tarea: no pide derivar nada nuevo, sino **reutilizar** el oscilador de la §2.3 con elegancia y **contar estados**. La parte (b) — la degeneración $d(n)=\\frac{1}{2}(n+1)(n+2)$ — es una pregunta clásica de examen oral: te obliga a razonar con *barras y estrellas* y a entender por qué la degeneración es un regalo de la **simetría esférica** del potencial. Este mismo oscilador reaparece en el 4.41(c) (teorema del virial) y como estructura cuantizada por campos magnéticos (el fondo del capítulo). Si puedes escribir $E$ y $d(n)$ en treinta segundos con sus justificaciones, este punto está ganado.',

    derivation: {
      intro: 'Tres movimientos: separar, reciclar y contar. Intenta cada paso con lápiz antes de revelarlo.',
      steps: [
        {
          title: 'Abre el potencial en cartesianas',
          text: 'Como $r^2 = x^2+y^2+z^2$, el potencial se escribe $V = \\frac{1}{2}m\\omega^2x^2 + \\frac{1}{2}m\\omega^2y^2 + \\frac{1}{2}m\\omega^2z^2$: **tres potencias cuadráticos independientes**, uno por eje. No hay ningún término cruzado ($xy$, $xz$, $yz$) — eso es exactamente lo que hará posible la separación total.',
        },
        {
          title: 'Propón el ansatz separado',
          text: 'Busca soluciones estacionarias de la forma\n$$\\Psi(x,y,z) = X(x)\\,Y(y)\\,Z(z).$$\nInserta esto en la ecuación de Schrödinger independiente del tiempo,\n$$-\\frac{\\hbar^2}{2m}\\nabla^2\\Psi + V\\Psi = E\\Psi,$$\ny divide todo entre $XYZ$.',
        },
        {
          title: 'Cada bloque depende de UNA variable',
          text: 'Tras dividir, la ecuación queda como suma de un bloque que solo contiene $x$, otro que solo contiene $y$ y otro que solo contiene $z$:\n$$\\left[-\\frac{\\hbar^{2}}{2m}\\,\\frac{X\'\'}{X} + \\frac{1}{2}m\\omega^{2}x^{2}\\right] + (\\text{bloque en } y) + (\\text{bloque en } z) = E.$$\nSi $x$ variara y los demás no, la igualdad se rompería: cada bloque debe ser **constante** por separado. Llámalos $E_x$, $E_y$, $E_z$ con $E_x+E_y+E_z = E$.',
        },
        {
          title: 'Reconoce el oscilador de la §2.3',
          text: 'El bloque en $x$ es exactamente\n$$-\\frac{\\hbar^2}{2m}X\'\' + \\frac{1}{2}m\\omega^2x^2X = E_xX,$$\nla ecuación del oscilador armónico 1D que ya resolviste. **No la re-derives**: cita el resultado. Cada coordenada tiene energías $\\hbar\\omega$-espaciadas a partir de $\\frac{1}{2}\\hbar\\omega$.',
        },
        {
          title: 'Suma las tres energías',
          text: 'Con $n_x, n_y, n_z = 0, 1, 2, \\dots$:\n$$E = \\left(n_x+\\tfrac{1}{2}\\right)\\hbar\\omega + \\left(n_y+\\tfrac{1}{2}\\right)\\hbar\\omega + \\left(n_z+\\tfrac{1}{2}\\right)\\hbar\\omega = \\left(n_x+n_y+n_z+\\frac{3}{2}\\right)\\hbar\\omega.$$\nDefiniendo $n \\equiv n_x+n_y+n_z$ obtienes $E_n = (n+\\frac{3}{2})\\hbar\\omega$. Los **tres medios** de $\hbar\\omega$ son la energía del punto cero de cada eje.',
        },
        {
          title: 'Parte (b): ¿cuántas ternas suman n?',
          text: 'El nivel $E_n$ contiene todos los estados con $n_x+n_y+n_z = n$. El problema de degeneración se convierte en un problema de **combinatoria**: ¿cuántas ternas de enteros no negativos suman exactamente $n$?',
        },
        {
          title: 'Cuenta con barras y estrellas',
          text: 'Imagina $n$ cuantos idénticos repartidos en 3 cajas: son $n$ barras y 2 separadores alineados, es decir $n+2$ símbolos con 2 posiciones para los separadores:\n$$d(n) = \\binom{n+2}{2} = \\frac{(n+1)(n+2)}{2}.$$\nEs el número de estados linealmente independientes con esa energía.',
        },
        {
          title: 'Verifica con casos pequeños',
          text: '$d(0)=1$ (el estado fundamental $(0,0,0)$: único, como debe ser). $d(1)=3$: $(1,0,0)$, $(0,1,0)$, $(0,0,1)$. $d(2)=6$: $(2,0,0)$, $(0,2,0)$, $(0,0,2)$, $(1,1,0)$, $(1,0,1)$, $(0,1,1)$. Si tu fórmula no reproduce estos números, revísala.',
        },
        {
          title: 'Chequeo cruzado por la vía esférica',
          text: 'Resolviendo el mismo potencial en coordenadas esféricas (como pide el 4.40) se llega a $E = (2j+l+\\frac{3}{2})\\hbar\\omega$ con $l = n, n-2, n-4,\\dots$ y $j=(n-l)/2$. Contando $\\sum(2l+1)$ sobre esos $l$ **reaparece** $\\frac{1}{2}(n+1)(n+2)$: las dos bases describen el mismo espacio de degeneración. Elegante.',
        },
      ],
    },

    keyResults: [
      { label: 'Energías (vía cartesiana)', latex: 'E_n = \\left(n+\\tfrac{3}{2}\\right)\\hbar\\omega,\\qquad n = n_x+n_y+n_z', note: 'Tres puntos cero, uno por eje: 3 × ħω/2.' },
      { label: 'Degeneración del nivel n', latex: 'd(n) = \\frac{(n+1)(n+2)}{2} = \\binom{n+2}{2}', note: 'Ternas (nₓ, n_y, n_z) no negativas con suma n.' },
      { label: 'Energías (vía esférica)', latex: 'E = \\left(2j+l+\\tfrac{3}{2}\\right)\\hbar\\omega,\\qquad l = n,\\,n-2,\\,n-4,\\dots', note: 'Mismo espectro contado con l y j = (n−l)/2.' },
      { label: 'Estado separado', latex: '\\Psi_{n_xn_yn_z} = \\psi_{n_x}(x)\\,\\psi_{n_y}(y)\\,\\psi_{n_z}(z)', note: 'Producto de los tres osciladores 1D de la §2.3.' },
    ],

    hints: [
      {
        id: 'p39-1',
        kind: 'reconocimiento',
        title: '¿Cuándo te conviene la vía cartesiana?',
        text: 'Señales de que este problema se ataca en cartesianas: el potencial se escribe como **suma de términos de una sola coordenada** (sin ángulos), no hay esfera dura ni coulombiana, y la pregunta incluye **degeneración**. El criterio general: la simetría te dice *qué* es bueno saber; la forma concreta de $V$ te dice *qué base es barata*.',
        application: {
          intro: 'Checklist de reconocimiento aplicado a este problema:',
          steps: [
            { title: 'Clasifica el potencial', text: '$\\frac{1}{2}m\\omega^2r^2$ es cuadrático e **isótropo** (misma ω en los tres ejes). ¿Se escribe como suma $x+y+z$? Sí, sin términos cruzados → cartesiana directa.' },
            { title: 'Predice la forma de la respuesta', text: 'Tres osciladores 1D acoplados por nada: la energía será una suma $(n_x+n_y+n_z+\\text{const})\\hbar\\omega$. Solo la *constante* y el conteo requieren cuidado.' },
            { title: 'Identifica la trampa del problema', text: 'La parte difícil no es $E$ sino (b): contar **sin olvidar ternas**. Reserva tiempo para el conteo combinatorio.' },
            { title: 'Ubica tus herramientas', text: 'La §2.3 (potencial del oscilador) ya está en la plataforma: si no recuerdas $E_n$ 1D, repasa esa ficha antes de empezar.' },
          ],
        },
      },
      {
        id: 'p39-2',
        kind: 'planteamiento',
        title: 'Separa sin miedo: el argumento de las constantes',
        text: 'Inserta $\\Psi = XYZ$, divide entre $XYZ$ y **observa la estructura**: una suma de tres bloques, cada uno dependiente de una sola variable, igual a la constante $E$. Si un bloque variara mientras los otros no, la igualdad no podría sostenerse: cada bloque es constante por separado. Ese es *todo* el argumento — no hace falta nada más sofisticado.',
        application: {
          intro: 'El planteamiento, paso a paso, sobre este problema:',
          steps: [
            { title: 'Escribe la EDE con V explícito', text: '$-\\frac{\\hbar^2}{2m}(\\partial_x^2+\\partial_y^2+\\partial_z^2)\\Psi + \\frac{1}{2}m\\omega^2(x^2+y^2+z^2)\\Psi = E\\Psi$.' },
            { title: 'Divide entre XYZ', text: 'Cada $X\'\'/X$, $Y\'\'/Y$, $Z\'\'/Z$ queda multiplicado por $-\\frac{\\hbar^2}{2m}$; cada $x^2$, $y^2$, $z^2$ por $\\frac{1}{2}m\\omega^2$.' },
            { title: 'Asigna constantes', text: 'Bloque-x $= E_x$, bloque-y $= E_y$, bloque-z $= E_z$, con la condición $E_x+E_y+E_z = E$. El sistema se parte en tres EDE 1D idénticas en forma.' },
            { title: 'Cita la solución de cada una', text: 'Cada bloque es la EDE del oscilador 1D: $E_i = (n_i+\\frac{1}{2})\\hbar\\omega$, $\\psi_{n_i}$ de la §2.3. Nada nuevo que derivar.' },
          ],
        },
      },
      {
        id: 'p39-3',
        kind: 'planteamiento',
        title: '¿Por qué cartesianas y no esféricas?',
        text: 'El potencial es esféricamente simétrico, así que *ambas* coordinadas funcionan (la esférica es el 4.40). La tarea pide la cartesiana porque aquí es **la más barata**: $r^2$ ya viene separado en $x^2+y^2+z^2$. Lección para el examen: la simetría te garantiza que *puedes* elegir; la estructura del potencial te dice qué elección te ahorra trabajo.',
        application: {
          intro: 'Comparación de las dos vías para este V:',
          steps: [
            { title: 'Cartesiana: costo', text: 'Cero derivación nueva (reciclas §2.3). La degeneración se cuenta con combinatoria sobre $(n_x,n_y,n_z)$.' },
            { title: 'Esférica: costo', text: 'Resolver la ecuación radial con series (largo) y la degeneración se cuenta sobre $l = n, n-2, \\dots$ con $\\sum(2l+1)$.' },
            { title: 'Contraejemplo útil', text: 'Para el **hidrógeno** ($V\\propto 1/r$) la cartesiana es inútil: $1/r$ no se separa por ejes. Ahí manda la esférica. El criterio no es «simetría → esféricas» sino «¿V se parte en sumandos de una variable?».' },
          ],
        },
      },
      {
        id: 'p39-4',
        kind: 'tecnica',
        title: 'Usa la §2.3 como caja negra',
        text: 'El problema dice literalmente «explota tu conocimiento» del oscilador 1D. En el examen eso significa: **cita** $E_{n_i} = (n_i+\\frac{1}{2})\\hbar\\omega$ y la forma de $\\psi_0 \\propto e^{-m\\omega x^2/2\\hbar}$ sin re-derivar. Re-derivar el 1D aquí es perder tiempo que la parte (b) necesita.',
        application: {
          intro: 'Lo mínimo que debes poder escribir de memoria de la §2.3:',
          steps: [
            { title: 'Energías', text: '$E_n = (n+\\frac{1}{2})\\hbar\\omega$ con $n = 0, 1, 2, \\dots$ — espaciado uniforme de $\\hbar\\omega$.' },
            { title: 'Fundamental', text: '$\\psi_0(x) = \\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{1/4}e^{-m\\omega x^2/2\\hbar}$ — una gaussiana.' },
            { title: 'Primer excitado', text: '$\\psi_1 \\propto x\\,e^{-m\\omega x^2/2\\hbar}$: el patrón «polinomio × gaussiana» que genera la escalera $a, a^\\dagger$.' },
            { title: 'Traducción 3D', text: 'Aquí el estado completo es el producto $\\psi_{n_x}(x)\\psi_{n_y}(y)\\psi_{n_z}(z)$: la degeneración vive en *qué* combinación de los tres $n_i$ produce la misma suma.' },
          ],
        },
      },
      {
        id: 'p39-5',
        kind: 'tecnica',
        title: 'Cuenta ternas con barras y estrellas',
        text: 'La degeneración es un problema de reparto: $n$ cuantos idénticos en 3 cajas. Representa $n$ barras y **2 separadores**: toda alineación de los $n+2$ símbolos es una terna, y las alineaciones se eligen por la posición de los 2 separadores: $\\binom{n+2}{2}$.',
        application: {
          intro: 'El conteo, primero a mano y luego en general:',
          steps: [
            { title: 'Caso n = 2 a mano', text: 'Las ternas: $(2,0,0)$, $(0,2,0)$, $(0,0,2)$, $(1,1,0)$, $(1,0,1)$, $(0,1,1)$ — **seis**. Con barras: $\\{\\,\\bullet\\bullet|\\;|\\,\\}$, $\\{\\,\\bullet|\\,\\bullet|\\,\\}$, $\\{\\,\\bullet|\\;|\\,\\bullet\\,\\}$… 6 alineaciones.' },
            { title: 'Fórmula general', text: 'Posiciones de los 2 separadores entre $n+2$ símbolos: $d(n) = \\binom{n+2}{2} = \\frac{(n+1)(n+2)}{2}$.' },
            { title: 'Sanidad asintótica', text: '$d(n)$ crece $\\sim n^2/2$: mucha más degeneración que el pozo cúbico equivalente — el precio de la simetría esférica compartida entre los tres ejes.' },
            { title: 'Regla anti-error', text: '«Ternas» incluye las que reparten (1,1,0)-estilo, no solo las concentradas (2,0,0)-estilo. El error típico es contar solo las últimas → dar 3 en vez de 6.' },
          ],
        },
      },
      {
        id: 'p39-6',
        kind: 'tecnica',
        title: 'El chequeo cruzado esférico',
        text: 'En la base esférica el nivel $n$ se llena con $l = n, n-2, n-4, \\dots$ (misma paridad que $n$) y $j = (n-l)/2$. Suma $\\sum_{l}(2l+1)$ y obtendrás **el mismo** $d(n)$: las dos bases son dos formas de partir el mismo espacio. Presentar este doble conteo en la tarea demuestra que entiendes *por qué* coincide.',
        application: {
          intro: 'Reproduce el conteo esférico para los primeros n:',
          steps: [
            { title: 'n = 2', text: '$l = 2$ y $l = 0$: $5 + 1 = 6$ ✓ (y las 6 ternas cartesianas de arriba).' },
            { title: 'n = 3', text: '$l = 3$ y $l = 1$: $7 + 3 = 10$ ✓ contra $\\frac{(4)(5)}{2} = 10$.' },
            { title: 'Por qué solo l con la paridad de n', text: 'La vía esférica agrupa $E = (2j+l+\\frac{3}{2})\\hbar\\omega$: para energía fija, $2j+l = n$ fija la paridad de $l$. La degeneración es la *misma física* contada en otra base.' },
          ],
        },
      },
      {
        id: 'p39-7',
        kind: 'interpretacion',
        title: 'La degeneración es simetría hecha número',
        text: '¿Por qué el nivel $n$ trae $\\sim n^2/2$ estados gratis? Porque el potencial no distingue dirección alguna: rotar un estado degenerado produce otro estado con la misma energía. Si rompieras la simetría ($\\omega_x \\ne \\omega_y \\ne \\omega_z$) la degeneración **explota** en piezas. La degeneración no es un accidente: es el libro de contabilidad de la simetría.',
        application: {
          intro: 'Qué pasaría si rompes la isotropía:',
          steps: [
            { title: 'Tres frecuencias distintas', text: '$E = (n_x+\\frac{1}{2})\\hbar\\omega_x + (n_y+\\frac{1}{2})\\hbar\\omega_y + (n_z+\\frac{1}{2})\\hbar\\omega_z$: solo coincidencias numéricas accidentales («degeneración accidental») sobreviven.' },
            { title: 'Simetría cilíndrica', text: 'Con $\\omega_x = \\omega_y \\ne \\omega_z$ sobrevive rotación alrededor de z: la degeneración parcial se organiza con el número cuántico de $L_z$.' },
            { title: 'Mensaje para el oral', text: 'Si te preguntan «¿de dónde sale la degeneración?», la respuesta de dos niveles es: (1) combinatoria de las ternas, (2) simetría rotacional del Hamiltoniano. Da las dos.' },
          ],
        },
      },
      {
        id: 'p39-8',
        kind: 'verificacion',
        title: 'Los tres chequeos de oro',
        text: 'Antes de entregar: (1) $n = 0$ debe dar **un solo** estado (el mínimo absoluto de un potencial cuadrático es único — cualquier cuenta que dé más está mal). (2) $d(1) = 3$ debe corresponder exactamente a los tres estados con un cuanto en cada eje. (3) El espaciado: $E_1 - E_0 = \\hbar\\omega$ — igual que en 1D, porque solo se mueve un cuanto.',
        application: {
          intro: 'Ejecuta los tres chequeos:',
          steps: [
            { title: 'Chequeo del mínimo único', text: '$d(0) = \\binom{2}{2} = 1$ ✓. Un potencial convexo con un solo pozo no puede tener fundamental degenerado.' },
            { title: 'Chequeo del primer nivel', text: '$d(1) = 3$: $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ — un cuanto en cualquiera de los tres ejes cuesta lo mismo por la isotropía ✓.' },
            { title: 'Chequeo del espaciado', text: '$E_n - E_{n-1} = \\hbar\\omega$ para todo $n$ ✓ — la escala de energía no cambia entre 1D y 3D; solo cambia el *número* de estados por peldaño.' },
          ],
        },
      },
      {
        id: 'p39-9',
        kind: 'interpretacion',
        title: 'Conexión con el resto de TU tarea',
        text: 'Guarda este problema en la memoria: el **4.41(c)** te pedirá aplicar el teorema del virial a *este mismo* oscilador y el resultado será $\\langle T\\rangle = \\langle V\\rangle = E/2$ — un chequeo independiente de la estructura de $E$. Y el esquema «tres osciladores» reaparece cuando un campo magnético cuantiza el movimiento en el plano perpendicular (¿recuerdas Larmor?): el espectro en niveles de Landau es un pariente directo.',
        application: {
          intro: 'Cómo se reutiliza este resultado:',
          steps: [
            { title: 'En el 4.41(c)', text: 'Con $V \\propto r^2$ (grado 2), el virial da $2\\langle T\\rangle = 2\\langle V\\rangle$: la energía se parte en mitades exactas. Podrás *predecir* el resultado antes de derivarlo.' },
            { title: 'En física de campos', text: 'La combinación «oscilador × simetría × degeneración» es el patrón de los niveles de Landau y de las trampas iónicas — mismo hueso matemático.' },
            { title: 'En el oral', text: 'La frase clave: «la degeneración del oscilador 3D es una consecuencia de la simetría rotacional, no de un accidente numérico».' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: '**(a)** $E_n = \\left(n+\\tfrac{3}{2}\\right)\\hbar\\omega$ con $n = n_x+n_y+n_z$, $n_i = 0,1,2,\\dots$\n\n**(b)** $d(n) = \\tfrac{1}{2}(n+1)(n+2) = \\binom{n+2}{2}$',
      note: 'Solucionario (2.ª ed.): problema 4.38, p. ≈ 111. Los tres «medios» de ħω en (a) son los puntos cero de los tres ejes.',
    },

    examQuestions: [
      { id: 'eq39-1', q: 'Escribe $E$ y $d(n)$ para el oscilador 3D y explica de dónde sale **cada factor** (el 3/2 y el (n+1)(n+2)/2).', hintIndex: 4 },
      { id: 'eq39-2', q: '¿Cuántos estados linealmente independientes hay en $E_2$? Enuméralos en la base cartesiana.', hintIndex: 4 },
      { id: 'eq39-3', q: '¿Por qué la separación en cartesianas funciona aquí y **no** funcionaría para el hidrógeno?', hintIndex: 2 },
      { id: 'eq39-4', q: 'Si $\\omega_x = \\omega_y \\ne \\omega_z$, ¿qué queda de la degeneración y por qué?', hintIndex: 6 },
      { id: 'eq39-5', q: 'Reproduce el conteo esférico ($l = n, n-2, \\dots$) que da la misma $d(n)$.', hintIndex: 5 },
    ],

    commonMistakes: [
      'Escribir $E = (n+\\frac{1}{2})\\hbar\\omega$ o $(n+\\frac{3}{2})$ «porque sí»: el $\\frac{3}{2}$ son **tres** puntos cero — uno por eje. Di de dónde sale.',
      'Dar $d(n) = 3n$ o $n+1$: el conteo correcto es combinatorio, $\\binom{n+2}{2}$. Con $n=2$, la respuesta 3 (solo las ternas concentradas) ignora las repartidas.',
      'Confundir el $n$ cartesiano (suma de los tres) con el $n$ «radial» esférico: en la vía cartesiana $n$ **no** es el número cuántico de un eje.',
      'Re-derivar el oscilador 1D desde cero y agotar el tiempo: el problema pide explícitamente *explotar* lo conocido.',
      'Olvidar que la degeneración es consecuencia de la simetría: si afirmas que «es casualidad», pierdes el punto conceptual del problema.',
    ],

    ch4Prerequisites: ['ch4-41'],
    ch2Connections: [
      { sectionId: '2.3', note: 'El oscilador armónico unidimensional: energías, funciones de onda y la escalera de operadores que aquí se reciclan tres veces.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4.41 · El teorema del virial en 3D
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't5-2',
    order: 2,
    number: '4.41',
    title: 'El teorema del virial en tres dimensiones',
    tagline: 'Un conmutador bien elegido, [H, r·p], convierte la energía total en un reparto exacto entre energía cinética y potencial — sin calcular ni una sola integral.',
    difficulty: 2,
    bookPage: 170,
    solutionManual: { problemNumber: '4.40', page: 113 },
    needsSpin: false,
    topics: ['valores esperados', 'conmutadores', 'estados estacionarios', 'teorema del virial'],

    statement: [
      '**(a)** Demuestra el **teorema del virial** tridimensional para estados estacionarios:',
      '$$2\\langle T\\rangle = \\left\\langle \\vec r \\cdot \\nabla V \\right\\rangle.$$',
      '(Sugerencia del libro: la demostración 1D de la que este problema es generalización usa el valor esperado de un producto posición-momento y el hecho de que en un estado estacionario los valores esperados no cambian en el tiempo.)',
      '**(b)** Aplícalo al hidrógeno y muestra que',
      '$$\\langle T\\rangle = -E_n, \\qquad \\langle V\\rangle = 2E_n.$$',
      '**(c)** Aplícalo al oscilador armónico 3D (el 4.39) y muestra que en ese caso',
      '$$\\langle T\\rangle = \\langle V\\rangle = \\frac{E_n}{2}.$$',
    ],

    vignette: 'El virial es el «cajero automático» de la mecánica cuántica: te da el reparto exacto de la energía entre cinética y potencial **sin evaluar una sola integral radial**. La demostración es un mini-clásico de conmutadores: eliges $\\vec r\\cdot\\vec p$, calculas $[H, \\vec r\\cdot\\vec p]$, y aprovechas que en un estado estacionario $\\frac{d}{dt}\\langle\\vec r\\cdot\\vec p\\rangle = 0$. Cae en examen porque examina dos cosas a la vez: dominio de conmutadores y criterio físico para *elegir* el operador correcto. Conclusión memorable: en el oscilador la energía se parte en mitades exactas; en el hidrógeno, $\\langle V\\rangle = 2E$ (¡negativa!) y $\\langle T\\rangle = -E$ — la firma de un potencial $1/r$.',

    derivation: {
      intro: 'Una sola idea — d⟨r·p⟩/dt = 0 — y tres pasos de conmutadores. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Elige el operador héroe: r·p',
          text: 'En un estado estacionario, *todo* valor esperado es constante en el tiempo: $\\frac{d}{dt}\\langle A\\rangle = 0$. Elige $A = \\vec r\\cdot\\vec p = x p_x + y p_y + z p_z$. (En mecánica clásica, $\\vec r\\cdot\\vec p$ es el generador de re-escalas del sistema — exactamente lo que conecta $T$ con $V$.)',
        },
        {
          title: 'El teorema de Ehrenfest generalizado',
          text: 'Para un operador sin dependencia temporal explícita,\n$$\\frac{d}{dt}\\langle A\\rangle = \\frac{i}{\\hbar}\\left\\langle [H, A]\\right\\rangle.$$\nCon $A = \\vec r\\cdot\\vec p$ y estado estacionario, el lado izquierdo es cero: $\\langle[H, \\vec r\\cdot\\vec p]\\rangle = 0$.',
        },
        {
          title: 'Abre el conmutador por producto',
          text: 'Con $\\vec r\\cdot\\vec p = \\sum_{i=1}^{3} r_i p_i$:\n$$[H, \\vec r\\cdot\\vec p] = \\sum_i \\left( [H, r_i]\\,p_i + r_i\\,[H, p_i]\\right).$$\nSolo necesitas $[H, r_i]$ y $[H, p_i]$.',
        },
        {
          title: 'Los dos conmutadores básicos',
          text: 'Del Hamiltoniano $H = \\frac{p^2}{2m} + V$:\n$$[p^2, r_i] = -2i\\hbar\\,p_i, \\qquad [V, p_i] = i\\hbar\\,\\frac{\\partial V}{\\partial r_i}.$$\n(El segundo sale de actuar $V p_i - p_i V$ sobre una función de prueba y aplicar la regla del producto.)',
        },
        {
          title: 'Ensámblalo',
          text: 'Sustituyendo: $[H, r_i] = \\frac{1}{2m}[p^2, r_i] = -\\frac{i\\hbar}{m}p_i$ y $[H, p_i] = [V, p_i] = i\\hbar\\,\\partial_i V$. Entonces\n$$[H, \\vec r\\cdot\\vec p] = i\\hbar\\left(-\\frac{p^2}{m} + \\vec r\\cdot\\nabla V\\right).$$',
        },
        {
          title: 'Cita la estacionariedad y concluye',
          text: 'El valor esperado de todo esto es cero:\n$$\\left\\langle -\\frac{p^2}{m} + \\vec r\\cdot\\nabla V \\right\\rangle = 0 \\;\\Longrightarrow\\; 2\\langle T\\rangle = \\langle\\vec r\\cdot\\nabla V\\rangle. \\;\\blacksquare$$\n(Usamos $\\langle p^2/m\\rangle = 2\\langle T\\rangle$.)',
        },
        {
          title: 'Parte (b): potenciales homogéneos',
          text: 'Si $V$ es homogéneo de grado $k$ (esto es, $V(\\lambda\\vec r) = \\lambda^k V(\\vec r)$), el teorema de Euler da $\\vec r\\cdot\\nabla V = kV$. **Hidrógeno**: $V \\propto 1/r$ → $k = -1$ → $2\\langle T\\rangle = -\\langle V\\rangle$.',
        },
        {
          title: 'Cierra el hidrógeno con E = ⟨T⟩ + ⟨V⟩',
          text: 'De $2\\langle T\\rangle = -\\langle V\\rangle$ y $E = \\langle T\\rangle + \\langle V\\rangle$: sustituye $\\langle V\\rangle = -2\\langle T\\rangle$ → $E = -\\langle T\\rangle$ → $\\boxed{\\langle T\\rangle = -E_n,\\; \\langle V\\rangle = 2E_n}$. Como $E_n < 0$, la cinética es positiva y la potencial el doble de negativa: coherente.',
        },
        {
          title: 'Parte (c): el oscilador',
          text: 'Para $V = \\frac{1}{2}m\\omega^2r^2$ (grado $k = 2$): $\\vec r\\cdot\\nabla V = 2V$ → $2\\langle T\\rangle = 2\\langle V\\rangle$ → $\\langle T\\rangle = \\langle V\\rangle$. Con $E = \\langle T\\rangle+\\langle V\\rangle$: $\\boxed{\\langle T\\rangle = \\langle V\\rangle = E_n/2}$ — la energía se parte en **mitades exactas**.',
        },
        {
          title: 'Chequeos independientes',
          text: 'Para el 1s del hidrógeno: $\\langle T\\rangle = -E_1 = 13{,}6\\ \\text{eV}$ ✓ (el valor de ionización). Para el oscilador 1D de la §2.3 (con $a, a^\\dagger$): $\\langle T\\rangle = \\langle V\\rangle = \\frac{1}{2}(n+\\frac{1}{2})\\hbar\\omega$ — el virial lo reproduce sin escalera alguna. Dos verificaciones que puedes citar.',
        },
      ],
    },

    keyResults: [
      { label: 'Teorema del virial 3D', latex: '2\\langle T\\rangle = \\left\\langle \\vec r\\cdot\\nabla V \\right\\rangle', note: 'Válido solo para estados estacionarios.' },
      { label: 'Potenciales homogéneos', latex: 'V \\propto r^{k} \\;\\Longrightarrow\\; \\vec r\\cdot\\nabla V = kV', note: 'Euler: la herramienta que convierte el virial en repartos exactos.' },
      { label: 'Hidrógeno (k = −1)', latex: '\\langle T\\rangle = -E_n,\\qquad \\langle V\\rangle = 2E_n', note: 'Cinética positiva, potencial el doble de negativa.' },
      { label: 'Oscilador (k = 2)', latex: '\\langle T\\rangle = \\langle V\\rangle = \\frac{E_n}{2}', note: 'Mitades exactas — mismo resultado para 1D y 3D.' },
      { label: 'Conmutadores base', latex: '[p^{2}, r_i] = -2i\\hbar p_i, \\qquad [V, p_i] = i\\hbar\\,\\frac{\\partial V}{\\partial r_i}', note: 'Los dos únicos que necesitas para la demostración.' },
    ],

    hints: [
      {
        id: 'p41-1',
        kind: 'reconocimiento',
        title: '¿Cuándo entra el virial?',
        text: 'Señales: piden $\\langle T\\rangle$ o $\\langle V\\rangle$ **por separado** y el potencial es una potencia simple de $r$ ($1/r$, $r^2$, $r^4$…). También aparece como atajo en la derivación de correcciones de energía. El virial evita todas las integrales radiales.',
        application: {
          intro: 'Reconocimiento aplicado a los tres apartados:',
          steps: [
            { title: 'Detecta la estructura', text: '(a) es la demostración general; (b) y (c) son *aplicaciones* a $k=-1$ y $k=+2$. El mismo teorema viste tres trajes.' },
            { title: 'Clasifica los potenciales', text: 'Hidrógeno: $V \\propto r^{-1}$. Oscilador: $V \\propto r^{+2}$. Ambos homogéneos → Euler aplica de inmediato.' },
            { title: 'Anticipa el resultado', text: 'Para grado $k$: $\\langle V\\rangle = \\frac{2}{k}\\langle T\\rangle$ y $E = \\frac{k+2}{k}\\langle T\\rangle$. Con $k=-1$: $\\langle T\\rangle = -E$. Con $k=2$: mitades. Puedes predecir (b) y (c) *antes* de demostrar (a).' },
          ],
        },
      },
      {
        id: 'p41-2',
        kind: 'planteamiento',
        title: '¿Por qué r·p y no otra cosa?',
        text: 'La demostración necesita un operador cuyo valor esperado sea constante (estacionariedad) y cuyo conmutador con $H$ mezcle $p^2$ y $\\vec r\\cdot\\nabla V$. $\\vec r\\cdot\\vec p$ es la elección natural: es el **generador de escalas** (dilataciones), y re-escalar el sistema es exactamente cambiar la relación entre $T$ y $V$.',
        application: {
          intro: 'La lógica de la elección:',
          steps: [
            { title: 'Requisito 1: constancia', text: 'En estacionario, $\\frac{d}{dt}\\langle A\\rangle = \\frac{i}{\\hbar}\\langle[H,A]\\rangle = 0$. Cualquier $A$ sin $t$ explícita sirve — hay que elegir uno *útil*.' },
            { title: 'Requisito 2: conmutador informativo', text: '$[H, \\vec r\\cdot\\vec p]$ mezcla $[p^2, r_i]$ (→ cinética) y $[V, p_i]$ (→ $\\nabla V$). Justo el reparto que buscas.' },
            { title: 'La visión clásica', text: 'En mecánica clásica, $\\frac{d}{dt}(\\vec r\\cdot\\vec p) = 2T - \\vec r\\cdot\\nabla V$ y su promedio temporal es cero en órbitas acotadas: el teorema original de Clausius. La versión cuántica copia la estructura con conmutadores.' },
          ],
        },
      },
      {
        id: 'p41-3',
        kind: 'tecnica',
        title: 'Deriva [V, pₓ] con una función de prueba',
        text: 'Para no equivocarte de signo: actúa sobre $f(\\vec r)$.\n$$[V, p_x]f = V\\frac{\\hbar}{i}\\partial_x f - \\frac{\\hbar}{i}\\partial_x(Vf) = -\\frac{\\hbar}{i}\\left((\\partial_x V)f\\right) = i\\hbar\\,(\\partial_x V)f.$$\nEs decir, $[V, p_x] = i\\hbar\\,\\partial_xV$ — el potencial *empuja* al momento con la fuerza.',
        application: {
          intro: 'Los dos conmutadores base, paso a paso:',
          steps: [
            { title: '[p², x] con anticonmutación', text: '$[p_x^2, x] = p_x[p_x, x] + [p_x, x]p_x = p_x(-i\\hbar) + (-i\\hbar)p_x = -2i\\hbar p_x$. Generaliza a $r_i$ trivialmente.' },
            { title: '[V, pₓ] con función de prueba', text: 'Como arriba: la regla del producto en $\\partial_x(Vf)$ deja solo $(\\partial_xV)f$ → $[V, p_x] = i\\hbar\\,\\partial_xV$ ✓.' },
            { title: 'Verifica dimensionalmente', text: '$[H, r_ip_i]$ debe tener unidades de energía × (acción): $i\\hbar(p^2/m)$ ✓ y $i\\hbar(\\vec r\\cdot\\nabla V)$ ✓ — ambos lados cuadran.' },
          ],
        },
      },
      {
        id: 'p41-4',
        kind: 'tecnica',
        title: 'Euler: potenciales homogéneos',
        text: 'Si $V(\\lambda\\vec r) = \\lambda^kV(\\vec r)$, deriva respecto a $\\lambda$ en $\\lambda = 1$:\n$$\\vec r\\cdot\\nabla V = kV.$$\nHidrógeno ($k=-1$): $\\vec r\\cdot\\nabla V = -V$. Oscilador ($k=2$): $\\vec r\\cdot\\nabla V = 2V$. Con esto, (b) y (c) son aritmética de dos líneas.',
        application: {
          intro: 'Aplica Euler a los potenciales de la tarea:',
          steps: [
            { title: 'Hidrógeno, al detalle', text: '$V = -\\frac{e^2}{4\\pi\\epsilon_0r}$: $\\nabla V = +\\frac{e^2}{4\\pi\\epsilon_0r^2}\\hat r$ → $\\vec r\\cdot\\nabla V = \\frac{e^2}{4\\pi\\epsilon_0r} = -V$ ✓ (¡el potencial coulombiano es grado −1!).' },
            { title: 'Oscilador, al detalle', text: '$V = \\frac{1}{2}m\\omega^2r^2$: $\\nabla V = m\\omega^2\\vec r$ → $\\vec r\\cdot\\nabla V = m\\omega^2r^2 = 2V$ ✓ (grado +2).' },
            { title: 'Un tercero para el examen', text: 'Si te dan $V = ar^4$ (grado 4): $2\\langle T\\rangle = 4\\langle V\\rangle$ → $\\langle T\\rangle = 2\\langle V\\rangle$ y $E = 3\\langle V\\rangle$ → $\\langle V\\rangle = E/3$, $\\langle T\\rangle = 2E/3$.' },
          ],
        },
      },
      {
        id: 'p41-5',
        kind: 'tecnica',
        title: 'El cierre algebraico de (b)',
        text: 'Tienes dos ecuaciones lineales: $2\\langle T\\rangle = -\\langle V\\rangle$ y $\\langle T\\rangle + \\langle V\\rangle = E$. Résueltas: $\\langle V\\rangle = -2\\langle T\\rangle$ → $E = -\\langle T\\rangle$ → $\\langle T\\rangle = -E$, $\\langle V\\rangle = 2E$. Presenta este pequeño sistema explícitamente — la tarea lo quiere ver.',
        application: {
          intro: 'El sistema, resuelto limpio:',
          steps: [
            { title: 'Plantea', text: 'Ecuación (1): $2T = -V$ (valores esperados implícitos). Ecuación (2): $T + V = E$.' },
            { title: 'Resuelve', text: 'De (1): $V = -2T$. En (2): $T - 2T = E$ → $T = -E$ ✓. Entonces $V = 2E$ ✓.' },
            { title: 'Interpreta los signos', text: '$E_n < 0$ → $\\langle T\\rangle = -E_n > 0$ ✓ y $\\langle V\\rangle = 2E_n < 0$ con $|\\langle V\\rangle| = 2|E_n|$: el pozo coulombiano es el doble de profundo que la energía de enlace, y la cinética «lucha» por la mitad exacta.' },
          ],
        },
      },
      {
        id: 'p41-6',
        kind: 'verificacion',
        title: 'Chequea contra lo que ya sabes',
        text: 'El virial no es una fórmula nueva: es un **consistente** de resultados conocidos. Para el 1s: $\\langle T\\rangle = 13{,}6$ eV $= -E_1$ ✓ (energía de ionización). Para el oscilador 1D (calculado con $a$, $a^\\dagger$ en §2.3): mitades exactas ✓. Si tu virial contradijera alguno de estos, hay un signo mal en algún conmutador.',
        application: {
          intro: 'Chequeos cruzados disponibles:',
          steps: [
            { title: 'Hidrógeno 1s', text: '$\\langle T\\rangle = +13{,}6$ eV, $\\langle V\\rangle = -27{,}2$ eV, suma $= -13{,}6$ eV $= E_1$ ✓.' },
            { title: 'Oscilador 1D §2.3', text: 'El cálculo algebraico con operadores de escalera da $\\langle T\\rangle = \\langle V\\rangle = \\frac{E_n}{2}$ — el virial lo regala sin escalera ✓.' },
            { title: 'La fórmula general de ⟨r⟩', text: 'Para el hidrógeno, $\\langle V\\rangle = -\\frac{e^2}{4\\pi\\epsilon_0}\\langle 1/r\\rangle$ y $\\langle 1/r\\rangle = \\frac{1}{n^2a}$: puedes verificar $\\langle V\\rangle = 2E_n$ con la tabla de valores esperados del capítulo ✓.' },
          ],
        },
      },
      {
        id: 'p41-7',
        kind: 'interpretacion',
        title: '¿Qué significa ⟨V⟩ = 2E y aún así ligado?',
        text: 'No es paradoja: $\\langle V\\rangle = 2E_n < 0$ dice que la energía potencial promedio es *más negativa* que la energía total, y la diferencia la aporta la cinética positiva. El sistema está ligado precisamente porque $|V| > |T|$ en promedio. El virial cuantifica esa «competición» para todo $n$ de una vez.',
        application: {
          intro: 'La lectura física, en tres frases:',
          steps: [
            { title: 'La competencia', text: 'La cinética empuja hacia fuera (dispersión); el potencial coulombiano tira hacia dentro. El virial fija el marcador: $\\langle T\\rangle$ exactamente $-E$, $\\langle V\\rangle$ exactamente $2E$.' },
            { title: 'Por qué no colapsa', text: 'El virial también explica la estabilidad: si $\\langle r\\rangle$ bajara, $\\langle V\\rangle$ bajaría ($\propto -1/r$) pero $\\langle T\\rangle$ subiría ($\\langle p^2\\rangle$ crece al confinar) — el equilibrio es el mínimo de $\\langle T\\rangle+\\langle V\\rangle$.' },
            { title: 'Frase para el oral', text: '«El virial convierte la homogeneidad del potencial en un reparto fijo de la energía: grado −1 da T = −E, grado +2 da mitades.»' },
          ],
        },
      },
      {
        id: 'p41-8',
        kind: 'verificacion',
        title: '¿Dónde se usó la estacionariedad?',
        text: 'Pregunta capciosa favorita de examen: si el estado **no** fuera estacionario, $\\frac{d}{dt}\\langle\\vec r\\cdot\\vec p\\rangle \\ne 0$ y el argumento colapsa. En un paquete de ondas la energía oscila entre $T$ y $V$: el virial solo existe «congelado». Sabe señalar la línea exacta donde se usó: al pasar $\\frac{i}{\\hbar}\\langle[H,\\vec r\\cdot\\vec p]\\rangle = 0$.',
        application: {
          intro: 'La auditoría de la demostración:',
          steps: [
            { title: 'Localiza el uso', text: 'Paso 2: $\\frac{d}{dt}\\langle A\\rangle = \\frac{i}{\\hbar}\\langle[H,A]\\rangle$; estacionario → $0$. Es el **único** lugar donde entra la hipótesis.' },
            { title: 'Qué pasa sin ella', text: 'Estados superpuestos: $\\langle T\\rangle(t)$ y $\\langle V\\rangle(t)$ oscilan (piensa en un paquete oscilando en el pozo). El virial es un enunciado de *promedio en equilibrio*, no una ley instantánea.' },
            { title: 'Versión con promedio temporal', text: 'Incluso en no estacionario, el promedio temporal de largo plazo recupera $2\\bar T = \\overline{\\vec r\\cdot\\nabla V}$ si el movimiento es acotado — la forma clásica original.' },
          ],
        },
      },
      {
        id: 'p41-9',
        kind: 'interpretacion',
        title: 'Puente con tu tarea: el 4.39 y el 4.43',
        text: 'El (c) usa *exactamente* el oscilador del 4.39: si ya lo resolviste, cita $E_n = (n+\\frac{3}{2})\\hbar\\omega$ y concluye $\\langle T\\rangle = \\langle V\\rangle = \\frac{1}{2}(n+\\frac{3}{2})\\hbar\\omega$ en una línea. Y el virial del hidrógeno (b) es la base de cómo se reparten las contribuciones en los valores esperados del 4.43.',
        application: {
          intro: 'Conexiones directas dentro de la tarea:',
          steps: [
            { title: 'Con 4.39(c)', text: 'Escribe la respuesta en términos del $E_n$ que ya obtuviste: $\\langle T\\rangle = \\langle V\\rangle = \\frac{1}{2}(n+\\frac{3}{2})\\hbar\\omega$ — sin calcular nada nuevo.' },
            { title: 'Con 4.43', text: 'Para el ψ₃₂₁, $\\langle V\\rangle = -\\frac{e^2}{4\\pi\\epsilon_0}\\langle1/r\\rangle$: el virial te dice *de antemano* que $\\langle1/r\\rangle$ debe dar $-2E_3/(e^2/4\\pi\\epsilon_0)\\cdot$… es decir, fija la respuesta antes de integrar.' },
            { title: 'Con capítulos futuros', text: 'En teoría de perturbaciones, el virial estima órdenes de magnitud de $\\langle H\'\\rangle$ sin integrales — lo usarás en el capítulo 6.' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: '**(a)** $2\\langle T\\rangle = \\langle\\vec r\\cdot\\nabla V\\rangle$ (estados estacionarios), vía $\\frac{d}{dt}\\langle\\vec r\\cdot\\vec p\\rangle = 0$.\n\n**(b)** Hidrógeno: $\\langle T\\rangle = -E_n$, $\\langle V\\rangle = 2E_n$.\n\n**(c)** Oscilador 3D: $\\langle T\\rangle = \\langle V\\rangle = E_n/2$.',
      note: 'Solucionario (2.ª ed.): problema 4.40, p. ≈ 113. La clave de (a): [p², rᵢ] = −2iħpᵢ y [V, pᵢ] = iħ∂ᵢV.',
    },

    examQuestions: [
      { id: 'eq41-1', q: '¿En qué línea exacta de la demostración se usa que el estado es estacionario? ¿Qué falla para un paquete de ondas?', hintIndex: 7 },
      { id: 'eq41-2', q: 'Deriva $[V, p_x] = i\\hbar\\,\\partial_xV$ con una función de prueba y di dónde se usa en el virial.', hintIndex: 2 },
      { id: 'eq41-3', q: 'Para $V = ar^4$: ¿cuánto valen $\\langle T\\rangle$ y $\\langle V\\rangle$ en función de $E$?', hintIndex: 3 },
      { id: 'eq41-4', q: 'Con $E_1 = -13{,}6$ eV del hidrógeno, da $\\langle T\\rangle$ y $\\langle V\\rangle$ numéricos y explica por qué no es contradicción que $\\langle V\\rangle < E$.', hintIndex: 6 },
      { id: 'eq41-5', q: '¿Por qué el operador elegido es $\\vec r\\cdot\\vec p$ y no, digamos, $p^2$ o $r^2$?', hintIndex: 1 },
    ],

    commonMistakes: [
      'Aplicar el virial a estados **no** estacionarios sin decirlo: el enunciado lo restringe y el examen lo pregunta. La estacionariedad entra al anular $\\frac{d}{dt}\\langle\\vec r\\cdot\\vec p\\rangle$.',
      'Signo del conmutador: $[V, p_i] = +i\\hbar\\partial_iV$ (no $-$). Si lo inviertes, obtienes $2\\langle T\\rangle = -\\langle\\vec r\\cdot\\nabla V\\rangle$ y todo el reparto sale al revés.',
      'Usar $\\langle T\\rangle = -E$ para el **oscilador**: esa fórmula es exclusiva del grado $k=-1$ (Coulomb). El oscilador da mitades.',
      'Olvidar el factor 2: la relación es $2\\langle T\\rangle = \\langle\\vec r\\cdot\\nabla V\\rangle$, no $\\langle T\\rangle = \\langle\\vec r\\cdot\\nabla V\\rangle$.',
      'Confundir el grado de homogeneidad: $r^2$ es grado **2**, $1/r$ es grado **−1**. El grado es el exponente de $\\lambda$ en $V(\\lambda\\vec r)$, no el del $r$.',
    ],

    ch4Prerequisites: ['ch4-42'],
    ch2Connections: [
      { sectionId: '2.3', note: 'El oscilador 1D: su reparto ⟨T⟩ = ⟨V⟩ = E/2 calculado con la escalera es el chequeo del apartado (c).' },
      { sectionId: '2.5', note: 'El pozo coulombiano-like: la relación |V| = 2|E| que el virial fija para el hidrógeno reaparece al discutir por qué el δ-pozo tiene un solo estado ligado.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4.43 · La ψ₃₂₁ a mano limpia
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't5-3',
    order: 3,
    number: '4.43',
    title: 'La función de onda ψ₃₂₁ a mano limpia',
    tagline: 'Multiplicar las tablas (R₃₂ · Y₂¹), normalizar integrando por separado y extraer ⟨rˢ⟩ con la función gamma — el problema que premia el orden algebraico.',
    difficulty: 3,
    bookPage: 171,
    solutionManual: { problemNumber: '4.43', page: 116 },
    needsSpin: false,
    topics: ['hidrógeno', 'armónicos esféricos', 'normalización', 'valores esperados'],

    statement: [
      '**(a)** Construye la función de onda espacial del hidrógeno en el estado $n=3$, $l=2$, $m=1$ — es decir $\\psi_{321}$ — expresándola como función de $r$, $\\theta$, $\\phi$ y $a$ (el radio de Bohr) **únicamente**: sin $Y_l^m$, sin $R_{nl}$, sin constantes sin determinar, sin $a_0$ y sin derivadas ($\\pi$ y los números están permitidos, claro).',
      '**(b)** Comprueba que esa función de onda está correctamente normalizada realizando las integrales apropiadas en $r$, $\\theta$ y $\\phi$.',
      '**(c)** Calcula el valor esperado $\\langle r^s\\rangle$ en este estado. ¿Para qué rango de $s$ es finito el resultado?',
    ],

    vignette: 'Este problema parece «de los fáciles» y es un **filtro de higiene algebraica**: multiplicas dos entradas de tabla, juntas todas las constantes **una sola vez**, y resuelves tres integrales separables. Quien hace las constantes dos veces o pierde un $e^{i\\phi}$ por el camino, pierde puntos seguro. La parte (c) es la joya: $\\langle r^s\\rangle$ sale en forma cerrada, $\\left(\\frac{3a}{2}\\right)^s\\frac{(s+6)!}{720}$, y la condición de finitud $s > -7$ enseña algo que se repite en todo el capítulo: **el comportamiento cerca del origen es asunto de $l$** ($\\psi\\sim r^l$), no de $n$. Además puedes verificar $\\langle r\\rangle = \\frac{21a}{2}$ contra la fórmula general del capítulo — chequeo de oro para la tarea.',

    derivation: {
      intro: 'Tres fases: montar la función, normalizar por separado, generalizar a rˢ. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Descompón: ψ = R · Y',
          text: 'La función de onda del hidrógeno factoriza $\\psi_{nlm}(r,\\theta,\\phi) = R_{nl}(r)\\,Y_l^m(\\theta,\\phi)$. Con $n=3$, $l=2$, $m=1$ necesitas exactamente dos entradas de tabla: $R_{32}$ y $Y_2^1$. No hay nada que *derivar* — hay que *montar*.',
        },
        {
          title: 'La parte radial R₃₂',
          text: 'De la tabla de funciones radiales: $n=3$ fija la cola $e^{-r/3a}$; $l=2$ fija el comportamiento $r^2$ en el origen. La constante de normalización da\n$$R_{32}(r) = \\left(\\frac{2}{81}\\right)\\frac{1}{\\sqrt{30\\,a^{3}}}\\cdot\\frac{r^{2}}{a^{2}}\\,e^{-r/3a} \\;\\;\\text{(hasta la fase global)}.$$',
        },
        {
          title: 'El armónico esférico Y₂¹',
          text: 'De la tabla: $m=1$ (positivo) fija el $e^{+i\\phi}$; $l=2$ da\n$$Y_2^{1}(\\theta,\\phi) = -\\sqrt{\\frac{15}{8\\pi}}\\,\\sin\\theta\\cos\\theta\\,e^{i\\phi}.$$',
        },
        {
          title: 'Multiplica y junta constantes UNA vez',
          text: 'El producto de las constantes radiales y angulares se simplifica bonito:\n$$\\psi_{321}(r,\\theta,\\phi) = -\\frac{1}{81\\sqrt{\\pi\\,a^{7}}}\\;r^{2}\\,e^{-r/3a}\\,\\sin\\theta\\cos\\theta\\,e^{i\\phi}.$$\n(Chequeo dimensional: $r^2/a^{7/2}$ tiene unidades de $\\text{(longitud)}^{-3/2}$ ✓ — lo que corresponde a una función de onda 3D.)',
        },
        {
          title: '(b) Separa |ψ|² en tres factores',
          text: 'El módulo al cuadrado mata el $e^{i\\phi}$ y el signo global:\n$$|\\psi|^2 = \\frac{1}{81^2\\pi a^7}\\;r^{4}e^{-2r/3a}\\;\\cdot\\;\\sin^{2}\\theta\\cos^{2}\\theta\\;\\cdot\\;1.$$Con el elemento de volumen $r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$, la integral de normalización se separa **totalmente** en tres integrales de una variable.',
        },
        {
          title: 'Las integrales angular y radial',
          text: 'Angular: $\\int_0^{2\\pi}d\\phi = 2\\pi$ y $\\int_0^{\\pi}\\sin^3\\theta\\cos^2\\theta\\,d\\theta = \\frac{4}{15}$ (sustituye $u=\\cos\\theta$: queda $\\int_{-1}^{1}(1-u^2)u^2\\,du = \\frac{4}{15}$).\nRadial: $\\int_0^{\\infty}r^{6}e^{-2r/3a}\\,dr = 6!\\left(\\frac{3a}{2}\\right)^{7}$.',
        },
        {
          title: 'Reúne: debe dar exactamente 1',
          text: 'Multiplica todo:\n$$\\frac{1}{81^2\\pi a^7}\\cdot 2\\pi\\cdot\\frac{4}{15}\\cdot 720\\left(\\frac{3a}{2}\\right)^{7} = 1 \\;\\checkmark$$\nSi te sale 1 «aproximadamente», hay una constante mal; debe ser exacto.',
        },
        {
          title: '(c) Generaliza la integral radial',
          text: 'Con $\\langle r^s\\rangle = \\int r^s|\\psi|^2\\,d^3r$, todo se separa igual salvo la parte radial, que ahora es $\\int_0^\\infty r^{s+6}e^{-2r/3a}dr$:\n$$\\left\\langle r^{s}\\right\\rangle = \\frac{2\\pi\\cdot\\frac{4}{15}}{81^2\\pi a^7}\\int_0^{\\infty}r^{s+6}e^{-2r/3a}\\,dr = \\frac{8}{15\\cdot 81^{2}a^{7}}\\,(s+6)!\\left(\\frac{3a}{2}\\right)^{s+7}$$',
        },
        {
          title: 'Simplifica a la forma elegante',
          text: 'El cociente $\\frac{8}{15\\cdot81^2}\\left(\\frac{3}{2}\\right)^7 = \\frac{1}{720}$ (haz la aritmética con lápiz: $8\\cdot3^7/(15\\cdot81^2\\cdot2^7)$ y cancela $3^7/81^2 = 1/3$). Resultado:\n$$\\left\\langle r^{s}\\right\\rangle = \\left(\\frac{3a}{2}\\right)^{s}\\frac{(s+6)!}{720}$$',
        },
        {
          title: 'Chequeo de oro con ⟨r⟩',
          text: 'Con $s=1$: $\\langle r\\rangle = \\frac{3a}{2}\\cdot\\frac{7!}{720} = \\frac{3a}{2}\\cdot 7 = \\frac{21a}{2}$. La fórmula general del capítulo, $\\langle r\\rangle = \\frac{a}{2}\\left[3n^2-l(l+1)\\right]$, con $n=3$, $l=2$ da $\\frac{a}{2}(27-6) = \\frac{21a}{2}$ ✓. Coincidencia perfecta: tu ψ₃₂₁ está bien montada.',
        },
        {
          title: '¿Para qué s es finito?',
          text: 'En $r\\to\\infty$ la exponencial mata cualquier potencia: sin problema. En $r\\to 0$ el integrando radial va como $r^{s+6}$: la integral $\\int_0 r^{s+6}dr$ converge si $s+6 > -1$, es decir\n$$\\boxed{s > -7}$$\nEl 6 sale de $r^s \\cdot r^4 \\cdot r^2$ (potencia, $|R_{32}|^2$, jacobiano): la estructura $\\psi \\propto r^{l}$ cerca del origen es quien manda.',
        },
      ],
    },

    keyResults: [
      { label: 'La función de onda ψ₃₂₁', latex: '\\psi_{321} = -\\frac{1}{81\\sqrt{\\pi a^{7}}}\\,r^{2}e^{-r/3a}\\,\\sin\\theta\\cos\\theta\\,e^{i\\phi}', note: 'Fase global irrelevante; n=3 en la exponencial, l=2 en la potencia, m=1 en el e^{iφ}.' },
      { label: 'Valor esperado general', latex: '\\left\\langle r^{s}\\right\\rangle = \\left(\\frac{3a}{2}\\right)^{s}\\frac{(s+6)!}{720}', note: 'Válida para s > −7; con s = 1 y s = 2 da 21a/2 y 126a².' },
      { label: 'Condición de finitud', latex: 's > -7', note: 'De r^(s+6) integrable en el origen: el 6 = s→0 exponente de r²·|R|²·r².' },
      { label: 'Chequeo con la fórmula general', latex: '\\langle r\\rangle = \\frac{a}{2}\\left[3n^{2}-l(l+1)\\right] = \\frac{21a}{2}', note: 'n = 3, l = 2 — coincide con ⟨rˢ⟩ en s = 1 ✓.' },
      { label: 'Integral gamma de uso continuo', latex: '\\int_{0}^{\\infty} r^{k}e^{-\\beta r}\\,dr = \\frac{k!}{\\beta^{k+1}}', note: 'k entero ≥ 0, β > 0 — la herramienta de toda la parte (b) y (c).' },
    ],

    hints: [
      {
        id: 'p43-1',
        kind: 'reconocimiento',
        title: 'Qué piden exactamente las tablas',
        text: 'El enunciado te dice *qué* leer: una entrada radial ($R_{32}$) y una angular ($Y_2^1$). El número de páginas que este problema ocupa en tu solución depende de **leer bien las tablas la primera vez**: $n$ controla la exponencial, $l$ la potencia y el armónico, $m$ la fase $e^{im\\phi}$.',
        application: {
          intro: 'El diccionario número-cosa:',
          steps: [
            { title: 'n = 3', text: 'Exponencial $e^{-r/(3a)}$ — y, vía $\\kappa = 1/na$, todas las constantes radiales llevan un 3 colgando ($\\frac{2}{81}$, $(3a/2)$, …).' },
            { title: 'l = 2', text: 'Comportamiento $r^{l} = r^2$ en el origen (radial) y el armónico cuadrático $\\sin\\theta\\cos\\theta$ o $3\\cos^2\\theta-1$ según $m$.' },
            { title: 'm = +1', text: 'Fase $e^{+i\\phi}$ (positiva). El signo del $m$ decide el signo del exponente — error clásico: escribir $e^{-i\\phi}$.' },
            { title: 'Traducción a constantes', text: 'Tabla radial: $\\frac{2}{81\\sqrt{30a^3}}$; tabla angular: $-\\sqrt{15/8\\pi}$. Su producto simplifica a $\\frac{1}{81\\sqrt{\\pi a^7}}$ — hazlo una sola vez, al final.' },
          ],
        },
      },
      {
        id: 'p43-2',
        kind: 'planteamiento',
        title: 'La estrategia: separar para reinar',
        text: 'La parte (b) y (c) son la misma idea: $|\\psi|^2$ se factoriza en $f(r)\\cdot g(\\theta)\\cdot h(\\phi)$ y el elemento de volumen $r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$ **respeta la separación**. Tres integrales de una variable valen más que una integral 3D heroica.',
        application: {
          intro: 'El plan de integración:',
          steps: [
            { title: 'Identifica los tres bloques', text: 'Radial: $r^4e^{-2r/3a}$ (× $r^2$ del jacobiano). Angular: $\\sin^2\\theta\\cos^2\\theta$ (× $\\sin\\theta$ del jacobiano). Azimutal: 1 (× $d\\phi$).' },
            { title: 'Resuelve cada una con su herramienta', text: 'Radial: fórmula gamma. Angular: sustitución $u = \\cos\\theta$. Azimutal: $2\\pi$. Nada más.' },
            { title: 'Junta al final', text: 'Multiplica las tres piezas junto con la constante global $\\frac{1}{81^2\\pi a^7}$ — una sola aritmética final, no parcial.' },
          ],
        },
      },
      {
        id: 'p43-3',
        kind: 'tecnica',
        title: 'La fórmula gamma (la integral que siempre sale)',
        text: 'Casi toda integral radial del hidrógeno es de la forma $\\int_0^\\infty r^ke^{-\\beta r}dr = \\frac{k!}{\\beta^{k+1}}$ (con $k$ entero). Aquí $\\beta = \\frac{2}{3a}$ (el «2» viene del módulo al cuadrado, el «3a» del $n=3$). Apóyala en cada paso radial sin re-derivarla.',
        application: {
          intro: 'Aplicaciones concretas en este problema:',
          steps: [
            { title: 'En (b)', text: '$k = 6$ ($r^4$ de $|R_{32}|^2$ × $r^2$ del jacobiano): $\\int r^6e^{-2r/3a}dr = \\frac{6!}{(2/3a)^7} = 720\\left(\\frac{3a}{2}\\right)^7$.' },
            { title: 'En (c)', text: 'El $r^s$ adicional sube el exponente: $k = s+6$ → $(s+6)!\\left(\\frac{3a}{2}\\right)^{s+7}$ — de ahí la forma cerrada.' },
            { title: 'Por qué β = 2/3a', text: 'El exponente de ψ es $-r/3a$; al cuadrado da $e^{-2r/3a}$. El «2» y el «n» siempre viajan juntos así.' },
          ],
        },
      },
      {
        id: 'p43-4',
        kind: 'tecnica',
        title: 'La integral angular con u = cos θ',
        text: 'Toda integral $\\int_0^\\pi F(\\cos\\theta)\\sin\\theta\\,d\\theta$ se vuelve $\\int_{-1}^{1}F(u)\\,du$ con $u=\\cos\\theta$. Aquí: $\\int_0^\\pi\\sin^3\\theta\\cos^2\\theta\\,d\\theta = \\int_{-1}^1(1-u^2)u^2\\,du = 2\\left(\\frac{1}{3}-\\frac{1}{5}\\right) = \\frac{4}{15}$.',
        application: {
          intro: 'El cálculo, desglosado:',
          steps: [
            { title: 'Sustituye', text: '$\\sin\\theta\\,d\\theta = -du$; los límites $\\theta: 0\\to\\pi$ se vuelven $u: 1\\to-1$. El $\\sin^2\\theta$ restante es $1-u^2$.' },
            { title: 'Integra', text: '$\\int_{-1}^{1}(u^2 - u^4)du = 2\\left(\\frac{1}{3}-\\frac{1}{5}\\right) = \\frac{4}{15}$ — memoriza este resultado: reaparece en cada $Y_l^m$ con $m$ impar.' },
            { title: 'El factor azimutal', text: '$\\int_0^{2\\pi}d\\phi = 2\\pi$; el $e^{i\\phi}$ se fue al tomar el módulo al cuadrado — la normalización nunca «ve» la fase.' },
          ],
        },
      },
      {
        id: 'p43-5',
        kind: 'tecnica',
        title: 'La aritmética de la constante global',
        text: 'El paso donde todos se equivocan: juntar $\\frac{8}{15\\cdot 81^2 a^7}\\cdot(s+6)!\\left(\\frac{3a}{2}\\right)^{s+7}$ hasta $\\frac{(3a/2)^s(s+6)!}{720}$. Hazla **al final y una sola vez**: $\\frac{8}{15\\cdot81^2}\\cdot\\frac{3^7a^7}{2^7} = \\frac{8\\cdot 2187}{15\\cdot 6561\\cdot128}a^7 = \\frac{1}{720}a^7$ — los 3 se cancelan ($2187/6561 = 1/3$) y los 2 con el 128.',
        application: {
          intro: 'La cancelación, guiada:',
          steps: [
            { title: 'Separa potencias de a', text: '$\\left(\\frac{3a}{2}\\right)^{s+7} = \\left(\\frac{3a}{2}\\right)^s\\cdot\\frac{3^7a^7}{2^7}$: solo la parte $a^7$ toca el prefactor $\\frac{1}{a^7}$.' },
            { title: 'Cancela los 3', text: '$\\frac{3^7}{81^2} = \\frac{2187}{6561} = \\frac{1}{3}$, así que el prefactor queda $\\frac{8}{15\\cdot 3\\cdot 2^7}a^0 = \\frac{8}{15\\cdot384}$.' },
            { title: 'Termina', text: '$\\frac{8}{5760} = \\frac{1}{720}$ ✓. Presenta el resultado como $\\left(\\frac{3a}{2}\\right)^s\\frac{(s+6)!}{720}$ — es la forma del solucionario.' },
          ],
        },
      },
      {
        id: 'p43-6',
        kind: 'verificacion',
        title: 'Dimensiones y límites de la ψ',
        text: 'Antes de integrar nada: $[\\psi] = L^{-3/2}$ (una función de onda 3D). La tuya: $\\frac{r^2}{a^{7/2}} \\to L^2/L^{7/2} = L^{-3/2}$ ✓. Y límites: en $r\\to0$, $\\psi \\propto r^2\\to 0$ (correcto para $l=2$: sin divergencia); en $\\theta = 0,\\pi$ se anula ($\\sin\\theta$); la fase $e^{i\\phi}$ tiene módulo 1.',
        application: {
          intro: 'Chequeos pre-integración (30 segundos que salvan la tarea):',
          steps: [
            { title: 'Dimensiones', text: '$a^{-7/2}\\cdot r^2$: $L^{-7/2+2} = L^{-3/2}$ ✓ — si te da otra cosa, la constante está mal montada.' },
            { title: 'Comportamiento r→0', text: '$r^2$ por el $l=2$: se anula suave. Si tu $\\psi$ no se anulara así, leíste mal la tabla radial.' },
            { title: 'Los nodos', text: 'El estado $n=3$ debe tener $n-1 = 2$ nodos *totales*; con $l=2$ no hay nodo radial ($n-l-1 = 0$) y los dos nodos son los de $Y_2^1$ en $\\theta$ (¡$\\sin\\theta\\cos\\theta$ tiene dos ceros!). Coherente ✓.' },
          ],
        },
      },
      {
        id: 'p43-7',
        kind: 'verificacion',
        title: 'Chequea con la fórmula general de ⟨r⟩',
        text: 'El capítulo trae $\\langle r\\rangle = \\frac{a}{2}\\left[3n^2-l(l+1)\\right]$. Con $n=3$, $l=2$: $\\frac{a}{2}(27-6) = \\frac{21a}{2}$. Tu $\\langle r^s\\rangle$ con $s=1$: $\\frac{3a}{2}\\cdot\\frac{7!}{720} = \\frac{3a}{2}\\cdot 7 = \\frac{21a}{2}$ ✓. Y con $s=2$: $126a^2$ (verificable contra $\\langle r^2\\rangle = \\frac{a^2n^2}{2}\\left[5n^2+1-3l(l+1)\\right] = \\frac{9a^2}{2}\\cdot 28$ ✓).',
        application: {
          intro: 'El doble chequeo numérico:',
          steps: [
            { title: '⟨r⟩ en s = 1', text: '$\\left(\\frac{3a}{2}\\right)\\frac{7!}{720} = \\frac{3a}{2}\\cdot 7 = \\frac{21a}{2}$ ✓ — idéntico a la fórmula general.' },
            { title: '⟨r²⟩ en s = 2', text: '$\\left(\\frac{3a}{2}\\right)^2\\frac{8!}{720} = \\frac{9a^2}{4}\\cdot 56 = 126a^2$ ✓ — contra $\\frac{a^2n^2}{2}\\left[5n^2+1-3l(l+1)\\right] = \\frac{9a^2}{2}(46-18) = 126a^2$.' },
            { title: 'Por qué este chequeo es oro', text: 'Si las constantes de tu ψ₃₂₁ estuvieran mal, ⟨r⟩ no podría coincidir con la fórmula general — es un detector gratis de errores de tabla.' },
          ],
        },
      },
      {
        id: 'p43-8',
        kind: 'interpretacion',
        title: 'Por qué s > −7: la anatomía del origen',
        text: 'La condición de finitud no es un adorno: dice *quién controla el origen*. Con $\\psi\\sim r^l$, el integrando de $\\langle r^s\\rangle$ cerca de 0 va como $r^{s+2l+2}$ ($r^s$ del momento, $r^{2l}$ de $|\\psi|^2$, $r^2$ del jacobiano): convergencia exige $s+2l+2 > -1$, aquí $s+2\\cdot2+2 = s+6 > -1$ → $s>-7$. Cuanto **mayor** $l$, más protegido el origen.',
        application: {
          intro: 'La regla general y sus consecuencias:',
          steps: [
            { title: 'La fórmula general', text: '$\\langle r^s\\rangle$ finito exige $s > -(2l+3)$. Para $l=0$ (estados s): $s > -3$ — por eso $\\langle 1/r^2\\rangle$ diverge en estados s pero no aquí ($l=2$ permite hasta $s>-7$, incluidas potencias negativas hasta $1/r^6$-casi).' },
            { title: 'Qué diverge y qué no aquí', text: 'Con $l=2$: $\\langle 1/r\\rangle$, $\\langle 1/r^2\\rangle$, …, $\\langle 1/r^6\\rangle$ finitas; $\\langle 1/r^7\\rangle$ divergente. ¡Ese «6» es exactamente $2l+2$!' },
            { title: 'En el infinito nunca hay problema', text: 'La $e^{-2r/3a}$ aplasta cualquier potencia creciente: la finitud es asunto exclusivamente del origen. Frase de examen: «la condición viene del comportamiento $r^l$, no de la cola».' },
          ],
        },
      },
      {
        id: 'p43-9',
        kind: 'interpretacion',
        title: '¿Qué cambiaría con otro m (o l)?',
        text: 'Pregunta natural de oral: para $\\psi_{320}$ (m=0) la *parte angular* cambia ($Y_2^0 \\propto 3\\cos^2\\theta-1$) pero $\\langle r^s\\rangle$ **no** — los valores esperados radiales no dependen de $m$ (la parte angular está normalizada). Para otro $l$ sí cambia todo el análisis del origen. Entender esta división de responsabilidades es el corazón conceptual del problema.',
        application: {
          intro: 'Quién controla qué:',
          steps: [
            { title: 'm controla forma angular y fase', text: 'La distribución en ($\\theta,\\phi$) y el $e^{im\\phi}$ — nada de radiales.' },
            { title: 'l controla origen y armónico', text: 'La potencia $r^l$ fija finitud de $\\langle r^s\\rangle$ **y** el número de ceros angulares.' },
            { title: 'n controla la cola y la escala', text: 'El $e^{-r/na}$ y las constantes: por eso $\\langle r^s\\rangle \\propto (na)^s$ a grandes rasgos — aquí $(3a/2)^s$.' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: '**(a)** $\\psi_{321} = -\\dfrac{1}{81\\sqrt{\\pi a^{7}}}\\;r^{2}\\,e^{-r/3a}\\,\\sin\\theta\\cos\\theta\\,e^{i\\phi}$ (la fase global menos es convencional).\n\n**(b)** La separación $2\\pi\\cdot\\frac{4}{15}\\cdot 720\\left(\\frac{3a}{2}\\right)^7$ contra $81^2\\pi a^7$ da exactamente $1$.\n\n**(c)** $\\langle r^{s}\\rangle = \\left(\\dfrac{3a}{2}\\right)^{s}\\dfrac{(s+6)!}{720}$, finito para $s > -7$.',
      note: 'Solucionario (2.ª ed.): problema 4.43, p. ≈ 116 — ¡mismo número en tu solucionario! Chequeo: ⟨r⟩ = 21a/2 coincide con la fórmula general del capítulo.',
    },

    examQuestions: [
      { id: 'eq43-1', q: 'Escribe $\\psi_{321}$ completa (con constantes) y señala qué número cuántico controla cada factor.', hintIndex: 0 },
      { id: 'eq43-2', q: 'Da $\\langle r\\rangle$ y $\\langle r^2\\rangle$ para este estado y verifica contra las fórmulas generales del capítulo.', hintIndex: 6 },
      { id: 'eq43-3', q: '¿Por qué la finitud exige exactamente $s > -7$? ¿Qué cambiaría con $l = 0$?', hintIndex: 7 },
      { id: 'eq43-4', q: '¿Qué partes de $\\psi_{321}$ cambiarían si pasaras a $\\psi_{320}$, y cuáles quedarían iguales — en particular $\\langle r^s\\rangle$?', hintIndex: 8 },
      { id: 'eq43-5', q: 'Chequea dimensionalmente que tu $\\psi$ es una función de onda 3D y describe sus nodos.', hintIndex: 5 },
    ],

    commonMistakes: [
      'Junta las constantes dos veces (radial × angular al principio y otra vez al final): la constante global se calcula **una** sola vez, al ensamblar la ψ final.',
      'Escribir $e^{-i\\phi}$: $m = +1$ fija $e^{+i\\phi}$. El signo del exponente es el signo de $m$.',
      'Usar $e^{-r/a}$ o $(2a)^k$: con $n=3$ la cola es $e^{-r/3a}$ y $\\beta = 2/3a$ en las integrales — el «3» viaja en todas las constantes.',
      'Olvidar el jacobiano $r^2\\sin\\theta$ al integrar en (b) y (c): sin él la normalización no puede dar 1 y $\\langle r^s\\rangle$ pierde la potencia correcta.',
      'Confundir «finito» con «normalizable»: la condición $s>-7$ viene del **origen** ($r^{s+2l+2}$ integrable), no de la cola exponencial, que nunca da problemas.',
      'Perder el signo global (−): físicamente irrelevante, pero si lo escribes, sé consistente en (a) y (b) — el módulo al cuadrado lo elimina de todos modos.',
    ],

    ch4Prerequisites: ['ch4-42', 'ch4-43'],
    ch2Connections: [
      { sectionId: '2.2', note: 'La normalización por separado con integrales gamma es la misma técnica del pozo infinito — aquí simplemente en tres coordenadas.' },
    ],
  },
]
