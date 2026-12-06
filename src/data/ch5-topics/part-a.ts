// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 5 — Parte A: §5.1 Sistemas de dos partículas + §5.1.1 El operador
// de intercambio y el principio de Pauli
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español), siguiendo el desarrollo de las
// clases L41 y L42 (regla de la cadena completa, hipótesis V(r) etiquetada,
// fase general e^{iθ}, normalización con δ_ab, Pauli «solo ↑ y ↓ comparten
// nivel»). Las ecuaciones son las estándar de la mecánica cuántica. Formato
// de texto: markdown ligero + LaTeX (mismo convenio que las pistas de los
// problemas: $...$ inline, $$...$$ en línea propia para ecuaciones destacadas).

import type { Ch5Topic } from './types'

export const PART_A_TOPICS: Ch5Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §5.1 — DOS PARTÍCULAS: CENTRO DE MASA Y PARTÍCULAS IDÉNTICAS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-51',
    sectionId: '5.1',
    order: 1,
    title: 'Dos partículas: centro de masa y partículas idénticas',
    tagline: 'La aduana del capítulo 5: la función de onda a dos cuerpos, la reducción centro de masa / relativa con masa reducida µ, y la pregunta que lo cambia todo — ¿y si las dos partículas son indistinguibles?',
    difficulty: 2,
    figure: 'two-particles',
    vignette:
      'Es **la puerta de la pregunta 3 del examen** («partículas idénticas: distinguibles, bosones, fermiones»). El oral arranca exactamente aquí: escribe el Hamiltoniano de $N$ partículas, la función de onda $\\Psi(\\vec r_1,\\vec r_2)$ y su densidad de probabilidad $|\\Psi|^2$ — y de ahí en adelante todo es una cadena que este tema inaugura: $V(\\vec r_1-\\vec r_2)$ → coordenadas $\\vec r,\\vec R,\\mu$ → TISE separada → distinguibles ($\\psi_a\\psi_b$) vs idénticas ($\\Psi_\\pm$).\n\nLa reducción centro de masa / relativa es además el argumento formal de por qué el átomo de hidrógeno del capítulo 4 pudo tratarse como un problema de **una** partícula efectiva: es esta partícula de masa $\\mu$ la que vive en el potencial coulombiano. Y la construcción $\\Psi_\\pm$ de la última página de la clase (L41) es el molde exacto de la tarea 5.29 (tres partículas, tres estados) y del pozo a dos partículas del tema siguiente.',
    setup: [
      'La ecuación de Schrödinger dependiente del tiempo para **dos partículas**:',
      '$$i\\hbar\\frac{\\partial\\Psi}{\\partial t}=\\hat{\\mathcal H}(\\vec r_1,\\vec r_2,t)\\,\\Psi,$$',
      'con el Hamiltoniano de dos cuerpos (dos cinéticas + un potencial para ambas):',
      '$$\\hat{\\mathcal H}=-\\frac{\\hbar^2}{2m_1}\\nabla_{\\vec r_1}^2-\\frac{\\hbar^2}{2m_2}\\nabla_{\\vec r_2}^2+V(\\vec r_1,\\vec r_2,t),$$',
      'y su generalización inmediata a $N$ partículas: $-\\frac{\\hbar^2}{2m}\\sum_{n=1}^{N}\\nabla_{\\vec r_n}^2+V(\\vec r_1,\\dots,\\vec r_N,t)$ — el profesor la escribe desde la primera página.',
      'La **densidad de probabilidad a dos cuerpos**: $\\rho(\\vec r_1,\\vec r_2,t)\\,d^3\\vec r_1\\,d^3\\vec r_2=|\\Psi|^2\\,d^3\\vec r_1\\,d^3\\vec r_2$ — la probabilidad de encontrar **simultáneamente** a la partícula 1 cerca de $\\vec r_1$ y a la 2 cerca de $\\vec r_2$. La normalización es un doble integral sobre $\\mathbb R^3\\times\\mathbb R^3$.',
      'Estados estacionarios: $\\Psi(\\vec r_1,\\vec r_2,t)=\\psi(\\vec r_1,\\vec r_2)\\,e^{-iEt/\\hbar}$, con la TISE a dos cuerpos $\\hat{\\mathcal H}\\psi=E\\psi$.',
      '**La hipótesis del potencial** (el profesor la etiqueta «hypothesis» antes de usarla): «típicamente» $V(\\vec r_1,\\vec r_2,t)=V(\\vec r_1-\\vec r_2)=V(\\vec r)$ — depende solo de la **separación** entre las partículas.',
      'Las nuevas variables: $\\vec r\\equiv\\vec r_1-\\vec r_2$ (separación relativa), $\\vec R\\equiv\\frac{m_1\\vec r_1+m_2\\vec r_2}{m_1+m_2}$ (centro de masa) y $\\mu\\equiv\\frac{m_1m_2}{m_1+m_2}$ (masa reducida).',
      'La transformación inversa (con el truco $\\frac{m_1+m_2}{m_1+m_2}$):',
      '$$\\vec r_1=\\vec R+\\frac{\\mu}{m_1}\\,\\vec r,\\qquad \\vec r_2=\\vec R-\\frac{\\mu}{m_2}\\,\\vec r.$$',
    ],
    derivation: {
      intro:
        'El recorrido completo de la clase (L41): primero la maquinaria de dos cuerpos y la reducción centro de masa / relativa hecha con la regla de la cadena componente a componente (nada de «con un cambio estándar de variables»), y al final la pregunta distinguibles vs idénticas que abre la pregunta 3 del examen. Intenta anticipar cada paso.',
      steps: [
        {
          title: 'El Hamiltoniano de dos (y N) cuerpos',
          text: 'Cada partícula aporta su cinética $-\\frac{\\hbar^2}{2m_i}\\nabla_{\\vec r_i}^2$ y el potencial es uno solo para ambas, $V(\\vec r_1,\\vec r_2)$. Para $N$ partículas el patrón es el mismo: una suma de cinéticas más un potencial que ve a todas. Todo lo que sigue vale para dos; el salto conceptual del capítulo 5 no está en la ecuación sino en **qué función de onda estás dispuesto a aceptar**.',
        },
        {
          title: 'La densidad de probabilidad y la normalización',
          text: 'Con dos coordenadas, $|\\Psi(\\vec r_1,\\vec r_2)|^2$ es una densidad en el espacio **producto** $\\mathbb R^3\\times\\mathbb R^3$: la normalización $\\iint|\\Psi|^2\\,d^3\\vec r_1\\,d^3\\vec r_2=1$ integra seis dimensiones. Físicamente: $|\\Psi|^2$ responde a «¿dónde está la 1 **y** dónde está la 2?» — y de ahí saldrá el criterio de indistinguibilidad del final del tema.',
        },
        {
          title: 'La hipótesis V(r): potencial de separación',
          text: 'Etiqueta el supuesto **antes** de usarlo: $V(\\vec r_1,\\vec r_2)=V(\\vec r_1-\\vec r_2)\\equiv V(\\vec r)$. Interacciones de pares que no dependen del origen ni del tiempo de esa forma — el coulombiano entre dos cargas es el ejemplo canónico. Con esta hipótesis, el problema de dos cuerpos se vuelve **separable** en las coordenadas correctas, que es lo que construimos ahora.',
        },
        {
          title: 'Las nuevas variables: r, R y µ',
          text: 'Define $\\vec r=\\vec r_1-\\vec r_2$ y $\\vec R=\\frac{m_1\\vec r_1+m_2\\vec r_2}{m_1+m_2}$, y con ellas la **masa reducida** $\\mu=\\frac{m_1m_2}{m_1+m_2}$. La transformación inversa se despeja con calma (truco: multiplicar y dividir por $m_1+m_2$):\n$$\\vec r_1=\\vec R+\\frac{\\mu}{m_1}\\vec r,\\qquad \\vec r_2=\\vec R-\\frac{\\mu}{m_2}\\vec r.$$\nVerifícala: restando obtienes $\\vec r_1-\\vec r_2=\\left(\\frac{\\mu}{m_1}+\\frac{\\mu}{m_2}\\right)\\vec r=\\vec r$ ✓ — el profesor verifica la identidad en el pizarrón, no la da por obvia.',
        },
        {
          title: 'La regla de la cadena, componente a componente',
          text: 'Para transformar las derivadas, cada componente se hace por regla de la cadena. Con $\\vec r_{1,2}=\\vec r_{1,2}(\\vec R,\\vec r)$:\n$$\\frac{\\partial}{\\partial x_1}=\\frac{\\partial X}{\\partial x_1}\\frac{\\partial}{\\partial X}+\\frac{\\partial x}{\\partial x_1}\\frac{\\partial}{\\partial x},$$\ncon $\\frac{\\partial X}{\\partial x_1}=\\frac{m_1}{m_1+m_2}=\\frac{\\mu}{m_2}$ y $\\frac{\\partial x}{\\partial x_1}=1$. Repitiendo para las tres componentes, en forma vectorial:\n$$\\boxed{\\ \\vec\\nabla_{\\vec r_1}=\\frac{\\mu}{m_2}\\vec\\nabla_{\\vec R}+\\vec\\nabla_{\\vec r}\\ },\\qquad \\vec\\nabla_{\\vec r_2}=\\frac{\\mu}{m_1}\\vec\\nabla_{\\vec R}-\\vec\\nabla_{\\vec r}.$$\nEs la parte que el libro despacha en una línea y el profesor hace en dos páginas del pizarrón: en un oral, reproducirla vale puntos.',
        },
        {
          title: 'Los laplacianos: los términos cruzados se cancelan',
          text: 'Eleva al cuadrado cada gradiente (¡cuidado: son sumas de operadores!) y **forma la combinación del Hamiltoniano**. En $\\nabla_{\\vec r_1}^2$ y $\\nabla_{\\vec r_2}^2$ aparecen cuatro términos cruzados del tipo $\\vec\\nabla_{\\vec R}\\cdot\\vec\\nabla_{\\vec r}$ — que al sumar las dos cinéticas con sus masas **se cancelan en parejas** (tachaduras rojas en el pizarrón). Lo que sobrevive:\n$$-\\frac{\\hbar^2}{2(m_1+m_2)}\\nabla_{\\vec R}^2-\\frac{\\hbar^2}{2\\mu}\\nabla_{\\vec r}^2.$$',
        },
        {
          title: 'La TISE separada',
          text: 'Con la hipótesis $V(\\vec r)$ y los laplacianos nuevos, la ecuación independiente del tiempo queda (el resultado central, recuadro amarillo de la clase):\n$$-\\frac{\\hbar^2}{2(m_1+m_2)}\\nabla_{\\vec R}^2\\Psi-\\frac{\\hbar^2}{2\\mu}\\nabla_{\\vec r}^2\\Psi+V(\\vec r)\\,\\Psi=E\\,\\Psi.$$',
        },
        {
          title: 'El Separability Ansatz: dos problemas de una partícula',
          text: 'Como el primer término solo involucra $\\vec R$ y el resto solo $\\vec r$, aplica el ansatz $\\Psi(\\vec R,\\vec r)=\\chi(\\vec R)\\,\\phi(\\vec r)$ (el mismo «Separability Ansatz» de las clases de separación del capítulo 4). Dividiendo entre $\\chi\\phi$, cada bloque vale una constante $\\lambda$:\n$$\\chi:\\ -\\frac{\\hbar^2}{2(m_1+m_2)}\\nabla_{\\vec R}^2\\chi=(E_R)\\,\\chi,\\qquad \\phi:\\ \\left[-\\frac{\\hbar^2}{2\\mu}\\nabla_{\\vec r}^2+V(\\vec r)\\right]\\phi=(E_r)\\,\\phi,$$\ncon $E=E_R+E_r$: **dos problemas de una partícula**, uno por bloque.',
        },
        {
          title: 'El centro de masa: partícula libre',
          text: 'La ecuación de $\\chi$ es la de una **partícula libre de masa $m_1+m_2$**: $\\chi(\\vec R)=e^{i\\vec k\\cdot\\vec R}$ con $E_R=\\frac{\\hbar^2k^2}{2(m_1+m_2)}$ (y si la energía fuera «negativa» en ese bloque, el decaimiento $e^{-\\vec\\kappa\\cdot\\vec R}$ — el caso extra que el profesor menciona). El CM no siente el potencial: se mueve como un punto.',
        },
        {
          title: 'La relativa: una partícula de masa µ en V(r)',
          text: 'La ecuación de $\\phi$ es una TISE de **una sola partícula** con masa $\\mu$ y potencial $V(\\vec r)$: «$\\phi(\\vec r)$ es la solución de la TISE de una partícula con masa $\\mu$». Este es exactamente el estatus del átomo de hidrógeno del capítulo 4: el problema electrón-protón reducido a una partícula de masa $\\mu\\approx m_e$ en el coulombiano. Dos cuerpos clásicos → un problema cuántico de un cuerpo.',
        },
        {
          title: 'Partículas distinguibles: el producto',
          text: 'Si la partícula 1 está en el estado $\\psi_a$ y la 2 en $\\psi_b$ — y **puedes afirmar cuál es cuál** — el estado estacionario es el producto:\n$$\\Psi(\\vec r_1,\\vec r_2)=\\psi_a(\\vec r_1)\\,\\psi_b(\\vec r_2),\\qquad E=\\varepsilon_a+\\varepsilon_b.$$\nAQUÍ las partículas deben ser **distinguibles**: «la partícula 1 está en el estado a (no la 2)». Si el Hamiltoniano actúa, cada factor responde con su energía y las energías se suman.',
        },
        {
          title: 'Partículas idénticas: nace la simetrización',
          text: 'Pero los electrones son **completamente idénticos e indistinguibles**: no hay etiqueta física en el fondo. Si una de ellas está en $a$ y la otra en $b$, no puedes saber (ni preguntar) cuál. La construcción de la clase:\n$$\\Psi_\\pm(\\vec r_1,\\vec r_2)=A\\left[\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)\\pm\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)\\right],$$\ncon $+$ (**bosones**, simétrica bajo intercambio) o $-$ (**fermiones**, antisimétrica). Y el caso $a=b$ ya delata la física: $\\Psi_\\pm=2A\\psi_a\\psi_a$ para el signo $+$, pero $\\Psi_-=0$ para el signo $-$ — **el primer Pauli en pizarrón**: dos fermiones idénticos no pueden ocupar el mismo estado. Ese cero es el germen de todo el tema siguiente.',
        },
      ],
    },
    keyResults: [
      { label: 'Hamiltoniano de N partículas', latex: '\\hat{\\mathcal H}=-\\frac{\\hbar^2}{2m}\\sum_{n=1}^{N}\\nabla_{\\vec r_n}^2+V(\\vec r_1,\\dots,\\vec r_N)', note: 'El punto de partida del oral: escribirlo para N desde el primer momento.' },
      { label: 'Densidad y normalización', latex: '\\iint|\\Psi(\\vec r_1,\\vec r_2)|^2\\,d^3\\vec r_1\\,d^3\\vec r_2=1' },
      { label: 'Coordenadas nuevas', latex: '\\vec r=\\vec r_1-\\vec r_2,\\quad \\vec R=\\frac{m_1\\vec r_1+m_2\\vec r_2}{m_1+m_2},\\quad \\mu=\\frac{m_1m_2}{m_1+m_2}' },
      { label: 'Transformación inversa', latex: '\\vec r_1=\\vec R+\\frac{\\mu}{m_1}\\vec r,\\qquad \\vec r_2=\\vec R-\\frac{\\mu}{m_2}\\vec r' },
      { label: 'Gradientes transformados', latex: '\\vec\\nabla_{\\vec r_1}=\\frac{\\mu}{m_2}\\vec\\nabla_{\\vec R}+\\vec\\nabla_{\\vec r},\\qquad \\vec\\nabla_{\\vec r_2}=\\frac{\\mu}{m_1}\\vec\\nabla_{\\vec R}-\\vec\\nabla_{\\vec r}', note: 'Los términos cruzados se cancelan al combinar las dos cinéticas.' },
      { label: 'TISE separada', latex: '\\left[-\\frac{\\hbar^2}{2(m_1+m_2)}\\nabla_{\\vec R}^2-\\frac{\\hbar^2}{2\\mu}\\nabla_{\\vec r}^2+V(\\vec r)\\right]\\Psi=E\\,\\Psi' },
      { label: 'Dos problemas de 1 partícula', latex: '\\Psi=\\chi(\\vec R)\\phi(\\vec r),\\qquad E=E_R+E_r', note: 'CM: partícula libre de masa m₁+m₂. Relativa: masa µ en V(r) — el hidrógeno del cap. 4.' },
      { label: 'Distinguibles vs idénticas', latex: '\\Psi_\\text{dist}=\\psi_a(\\vec r_1)\\psi_b(\\vec r_2),\\qquad \\Psi_\\pm=A[\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)\\pm\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)]' },
    ],
    hints: [
      {
        id: 'h51-1',
        kind: 'reconocimiento',
        title: '¿Cuándo cae este tema en el oral?',
        text: 'Es el arranque canónico de la pregunta 3: «escriba la ecuación de Schrödinger para dos (o N) partículas», «reduzca el problema de dos cuerpos con el potencial $V(\\vec r_1-\\vec r_2)$», o cualquier enunciado con función de onda $\\Psi(\\vec r_1,\\vec r_2)$ y normalización doble. También es la maquinaria interna del helio (§5.2) y de la tarea 5.29.',
        application: {
          intro: 'Checklist de reconocimiento:',
          steps: [
            { title: 'Cuenta los grados de libertad', text: '¿Dos coordenadas de posición ($\\vec r_1,\\vec r_2$)? Entonces la densidad de probabilidad y la normalización son dobles, y la pregunta «¿son distinguibles?» está implícita en cualquier enunciado.' },
            { title: 'Mira el potencial', text: '¿$V(\\vec r_1-\\vec r_2)$ o «interacción de par»? Coordenadas CM/relativa con $\\mu$. ¿$V$ separable por partícula? Productos directos con energías que suman.' },
            { title: 'Detecta la palabra clave', text: '«Idénticas», «indistinguibles», «electrones», «bosones», «fermiones» → la simetrización $\\Psi_\\pm$ es obligatoria; el producto simple ya NO es un estado físico aceptable.' },
            { title: 'Anticipa el final de la cadena', text: 'Si el enunciado sigue hasta estados ocupados o conteos (tarea 5.29, 5.30), este tema es el primer eslabón; el segundo (operador de intercambio y Pauli) y el tercero (pozo a dos partículas) están en los temas siguientes.' },
          ],
        },
      },
      {
        id: 'h51-2',
        kind: 'planteamiento',
        title: 'El montaje en cuatro líneas (para decirlo en voz alta)',
        text: 'La estructura que el profesor mantiene fija en el pizarrón: **(1)** Hamiltoniano de dos cuerpos con dos cinéticas y un $V(\\vec r_1,\\vec r_2)$; **(2)** hipótesis $V(\\vec r_1-\\vec r_2)=V(\\vec r)$; **(3)** cambio $\\vec r,\\vec R,\\mu$ y regla de la cadena; **(4)** TISE separada $\\to$ $\\chi(\\vec R)$ libre + $\\phi(\\vec r)$ con masa $\\mu$. Después, y solo después, la pregunta distinguibles vs idénticas.',
        application: {
          steps: [
            { title: 'Escribe primero lo que no depende de nada', text: '$i\\hbar\\partial_t\\Psi=\\hat{\\mathcal H}\\Psi$ y $\\hat{\\mathcal H}=\\hat T_1+\\hat T_2+V$. No hay que pensar nada para escribirlas: gana tiempo y muestra control del formalismo.' },
            { title: 'Etiqueta la hipótesis', text: 'Di «hipótesis: $V$ depende solo de la separación» antes de usarla. Marcar los supuestos es exactamente el hábito de pizarrón que el oral premia (y lo que el libro despacha).'},
            { title: 'Anuncia el plan de la reducción', text: '«Con $\\vec r$, $\\vec R$ y $\\mu$ el problema se parte en una partícula libre de masa $m_1+m_2$ y una partícula de masa $\\mu$ en $V(\\vec r)$». Esa frase resume el 80 % del tema.' },
            { title: 'Cierra con la distinción', text: '«Si son distinguibles, el estado es $\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)$; si son idénticas, debo construir $\\Psi_\\pm$» — y ahí enganchas con el tema siguiente.' },
          ],
        },
      },
      {
        id: 'h51-3',
        kind: 'planteamiento',
        title: 'Por qué nacen r, R y µ (y no al revés)',
        text: 'El cambio de variables no es un truco de calculadora: es la **reducción clásica de dos cuerpos** hecha con maquinaria cuántica. $\\vec R$ es la coordenada que el potencial no ve (el CM se mueve libre); $\\vec r$ es la coordenada que el potencial sí ve. Y la masa que corresponde al movimiento relativo no es $m_1$ ni $m_2$: es $\\mu$, con $\\mu<m_1,m_2$ siempre.',
        application: {
          steps: [
            { title: 'Comprueba que µ es menor', text: '$\\mu=\\frac{m_1m_2}{m_1+m_2}$: p. ej. $m_e$ y $m_p$: $\\mu\\approx 0.9995\\,m_e$ (¡casi la del electrón!). En general $\\mu<\\min(m_1,m_2)$ — si te sale mayor, invertiste la fracción.' },
            { title: 'Reconoce el límite del núcleo pesado', text: 'Con $m_2\\gg m_1$: $\\mu\\to m_1$ y $\\vec R\\to\\vec r_2$ — el origen pegado al núcleo, la partícula ligera moviéndose alrededor: la imagen de Born–Oppenheimer del átomo (la conexión con la pregunta 2).' },
            { title: 'Prueba la cancelación de los cruzados', text: 'Escribe $\\nabla_{\\vec r_1}^2=\\left(\\frac{\\mu}{m_2}\\right)^2\\nabla_{\\vec R}^2+2\\frac{\\mu}{m_2}\\vec\\nabla_{\\vec R}\\cdot\\vec\\nabla_{\\vec r}+\\nabla_{\\vec r}^2$ y su primo para $\\nabla_{\\vec r_2}^2$; al meterlas en $-\\frac{\\hbar^2}{2m_1}(\\dots)-\\frac{\\hbar^2}{2m_2}(\\dots)$ los cruzados se cancelan exactamente.' },
            { title: 'Verifica los coeficientes finales', text: 'El de $\\nabla_{\\vec R}^2$ debe ser $\\frac{\\hbar^2}{2(m_1+m_2)}$ y el de $\\nabla_{\\vec r}^2$ debe ser $\\frac{\\hbar^2}{2\\mu}$. Si obtienes otra combinación, revisa los factores $\\frac{\\mu}{m_i}$ de la regla de la cadena.' },
          ],
        },
      },
      {
        id: 'h51-4',
        kind: 'tecnica',
        title: 'La regla de la cadena, sin perder los factores',
        text: 'El paso donde todos se caen: transformar $\\nabla_{\\vec r_1}$. Receta fija: **(1)** escribe $\\vec r_1=\\vec R+\\frac{\\mu}{m_1}\\vec r$; **(2)** deriva: $\\frac{\\partial X}{\\partial x_1}=\\frac{m_1}{m_1+m_2}=\\frac{\\mu}{m_2}$ y $\\frac{\\partial x}{\\partial x_1}=1$; **(3)** monta $\\frac{\\partial}{\\partial x_1}=\\frac{\\mu}{m_2}\\frac{\\partial}{\\partial X}+\\frac{\\partial}{\\partial x}$ y replica en $y,z$.',
        application: {
          steps: [
            { title: 'Verifica la identidad de control', text: 'Con $\\vec r_1=\\vec R+\\frac{\\mu}{m_1}\\vec r$ y $\\vec r_2=\\vec R-\\frac{\\mu}{m_2}\\vec r$: $\\frac{\\mu}{m_1}+\\frac{\\mu}{m_2}=\\frac{m_2}{m_1+m_2}+\\frac{m_1}{m_1+m_2}=1$, así que $\\vec r_1-\\vec r_2=\\vec r$ ✓. Si la identidad falla, el despeje está mal.' },
            { title: 'Ojo con ∂X/∂x₁ = µ/m₂ (no µ/m₁)', text: 'El índice se cruza a propósito: $\\frac{\\partial X}{\\partial x_1}=\\frac{m_1}{M}=\\frac{\\mu}{m_2}$. La masa del OTRO partícula aparece en el factor. Es la errata más común del examen.' },
            { title: 'Repite la cuenta para ∇r₂ y contrasta', text: '$\\vec\\nabla_{\\vec r_2}=\\frac{\\mu}{m_1}\\vec\\nabla_{\\vec R}-\\vec\\nabla_{\\vec r}$: el signo del $\\vec\\nabla_{\\vec r}$ se invierte porque $\\frac{\\partial x}{\\partial x_2}=-1$.' },
            { title: 'Eleva al cuadrado con paréntesis', text: '$\\nabla_{\\vec r_1}^2=\\left(\\frac{\\mu}{m_2}\\vec\\nabla_{\\vec R}+\\vec\\nabla_{\\vec r}\\right)^2$ con el producto cruzado $2\\frac{\\mu}{m_2}\\vec\\nabla_{\\vec R}\\cdot\\vec\\nabla_{\\vec r}$ — no lo pierdas: es el que se cancelará con el de la otra partícula.' },
          ],
        },
      },
      {
        id: 'h51-5',
        kind: 'tecnica',
        title: 'La separación en χ(R)·φ(r): el mismo truco de siempre',
        text: 'El «Separability Ansatz» que ya usaste en el pozo 2D y en el átomo de hidrógeno, ahora en su forma más pura: como el Hamiltoniano es **suma de una pieza que solo ve $\\vec R$ y otra que solo ve $\\vec r$**, el producto $\\chi(\\phi)$ separa y las energías **suman**: $E=E_R+E_r$.',
        application: {
          steps: [
            { title: 'Inserta y divide', text: 'Con $\\Psi=\\chi\\phi$, divide la TISE entre $\\chi\\phi$: a la izquierda queda todo función de $\\vec R$, a la derecha todo función de $\\vec r$. Variables independientes ⇒ cada bloque es una constante.' },
            { title: 'Nombra las constantes', text: 'Bautízalas $E_R$ y $E_r$ con $E=E_R+E_r$ (la convención del pizarrón). Podrías llamarlas $\\lambda$ y $E-\\lambda$; el efecto es el mismo.' },
            { title: 'Resuelve el bloque R de memoria', text: 'Partícula libre: $\\chi=e^{i\\vec k\\cdot\\vec R}$, $E_R=\\frac{\\hbar^2k^2}{2M}$ con $M=m_1+m_2$. Si el problema no pregunta por el CM, di «tomo $\\vec k=0$, el CM en reposo» y sigue.' },
            { title: 'Reconoce el bloque r', text: 'Es EXACTAMENTE la TISE de una partícula con masa $\\mu$ y potencial $V(\\vec r)$: hidrógeno si $V\\propto-1/r$ (con $\\mu$ en las fórmulas del cap. 4), oscilador si $V\\propto r^2$… el catálogo entero del capítulo 2 reaparece con la masa cambiada.' },
          ],
        },
      },
      {
        id: 'h51-6',
        kind: 'tecnica',
        title: 'El caso a = b: el producto y el cero',
        text: 'Con $a=b$ el ansatz $\\Psi_\\pm$ colapsa: $\\Psi_\\pm=A[\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)\\pm\\psi_a(\\vec r_2)\\psi_a(\\vec r_1)]$. El signo $+$ da $2A\\psi_a\\psi_a$ (una sola función, no degenerada); el signo $-$ da **cero**: el estado no existe. Ese cero — el «empty state» — es el principio de Pauli antes de llamarlo por su nombre.',
        application: {
          steps: [
            { title: 'Sustituye con calma', text: 'Con $a=b$ los dos sumandos son la misma función con los argumentos intercambiados: sumar los da el doble; restarlos los aniquila. No hay magia: es álgebra de términos idénticos.' },
            { title: 'Normaliza el caso +', text: 'Si $\\Psi_+=2A\\psi_a\\psi_a$, la norma es $4|A|^2=1$ ⇒ $A=\\tfrac12$. Fíjate: ¡distinto del $A=\\tfrac{1}{\\sqrt2}$ del caso $a\\ne b$! El factor de normalización depende de si los estados coinciden.' },
            { title: 'Interpreta el cero del caso −', text: '«No existe función de onda antisimétrica con ambas partículas en el mismo estado». En el oral dilo así: no es que la función sea pequeña — es que **no hay estado físico** que cumplir la antisimetría.' },
            { title: 'Conecta con la tarea', text: 'La tarea 5.29 (tres partículas en tres estados $\\psi_a,\\psi_b,\\psi_c$) es exactamente esta estructura contando configuraciones: para fermiones, ninguna repetición es posible; para bosones, todas.' },
          ],
        },
      },
      {
        id: 'h51-7',
        kind: 'interpretacion',
        title: 'Por qué el hidrógeno «de una partícula» está justificado',
        text: 'En el capítulo 4 resolviste el átomo de hidrógeno como UNA partícula en el coulombiano. Este tema es la justificación formal: el problema de dos cuerpos (electrón + protón) con $V\\propto1/|\\vec r_1-\\vec r_2|$ se reduce a una partícula de masa $\\mu$ en $V(\\vec r)$, más un CM libre. Todas las fórmulas del cap. 4 con $\\mu$ en lugar de $m_e$ son la versión rigurosa.',
        application: {
          steps: [
            { title: 'Traduce el coulombiano', text: 'Para el H: $V(\\vec r_1-\\vec r_2)=-\\frac{e^2}{4\\pi\\varepsilon_0|\\vec r_1-\\vec r_2|}$ — depende solo de la separación ⇒ entra la reducción y $|\\vec r|=|\\vec r_1-\\vec r_2|$ es la «distancia al origen» de la partícula efectiva.' },
            { title: 'Cambia la masa en las fórmulas', text: 'En $E_n=-\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2n^2}$ y en $a=\\frac{4\\pi\\varepsilon_0\\hbar^2}{\\mu e^2}$ la masa que va es $\\mu$ — la corrección $\\mu<m_e$ es del 0.05 % (el protón es 1836 veces más pesado).' },
            { title: 'El CM como «origen del laboratorio»', text: 'En la práctica tomas $\\vec k=0$ (CM en reposo) y toda la física interesante vive en $\\phi(\\vec r)$. El CM es un espectador libre que solo importa si el átomo entero se mueve.' },
            { title: 'Para el helio NO funciona', text: 'Con TRES cuerpos (2 electrones + núcleo) la reducción no existe: por eso §5.2.1 es aproximaciones. El truco CM/relativa es exclusivo del problema de dos cuerpos.' },
          ],
        },
      },
      {
        id: 'h51-8',
        kind: 'interpretacion',
        title: 'Distinguibles vs idénticas: qué cambia físicamente',
        text: 'Para partículas distinguibles, «la 1 en $a$ y la 2 en $b$» es un estado físicamente distinto de «la 1 en $b$ y la 2 en $a$» — hay dos estados. Para idénticas, esas dos descripciones son **la misma situación física** mirada con etiquetas arbitrarias: la función de onda debe responder al intercambio solo con un signo, $\\Psi(\\vec r_2,\\vec r_1)=\\pm\\Psi(\\vec r_1,\\vec r_2)$.',
        application: {
          steps: [
            { title: 'Haz el experimento mental de la etiqueta', text: '«Electrón 1» y «electrón 2» son etiquetas de libro, no propiedades físicas: intercambiarlas no puede cambiar ninguna medición ⇒ $|\\Psi(\\vec r_2,\\vec r_1)|^2=|\\Psi(\\vec r_1,\\vec r_2)|^2$ ⇒ $\\Psi$ cambia a lo sumo de signo.' },
            { title: 'Conecta con la medición', text: 'La densidad del producto $\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)$ NO cumple eso en general: $|\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)|^2\\ne|\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)|^2$ si $a\\ne b$. Por eso el producto solo sirve para distinguibles.' },
            { title: 'Anticipa la pregunta del oral', text: '«¿Por qué no puedo usar el producto para electrones?» — respuesta de una frase: «porque la densidad de probabilidad cambiaría al intercambiar las etiquetas, y las etiquetas no son físicas».' },
            { title: 'Deja el signo abierto', text: '¿$+$ o $−$? ESO no lo decide la indistinguibilidad: lo decide la naturaleza de la partícula (bosón o fermión) — el tema siguiente lo deriva con el operador de intercambio.' },
          ],
        },
      },
      {
        id: 'h51-9',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar el pizarrón: $\\mu<\\min(m_1,m_2)$ ✓; con $m_1=m_2=m$: $\\mu=m/2$ y $\\vec R$ al punto medio ✓; el término $\\nabla_{\\vec R}^2$ lleva $\\frac{\\hbar^2}{2(m_1+m_2)}$ (la masa TOTAL, no la reducida) ✓; y el producto distinguible $\\psi_a\\psi_b$ reproduce $E=\\varepsilon_a+\\varepsilon_b$ cuando el Hamiltoniano actúa ✓.',
        application: {
          steps: [
            { title: 'Test de masas iguales', text: 'Con $m_1=m_2=m$: $\\mu=m/2$, $\\vec R=(\\vec r_1+\\vec r_2)/2$ (punto medio) y $\\nabla_{\\vec r_1}=\\tfrac12\\vec\\nabla_{\\vec R}+\\vec\\nabla_{\\vec r}$, $\\nabla_{\\vec r_2}=\\tfrac12\\vec\\nabla_{\\vec R}-\\vec\\nabla_{\\vec r}$. Si te salen otros números, revisa la regla de la cadena.' },
            { title: 'Test de unidades del TISE', text: 'Cada término debe dar energía: $\\frac{\\hbar^2}{2M}(1/L^2)$ ✓, $\\frac{\\hbar^2}{2\\mu}(1/L^2)$ ✓, $V(\\vec r)$ ✓. Un $\\mu$ en el lugar de $M$ (o al revés) es la errata clásica.' },
            { title: 'Test del CM libre', text: 'Pon $V=0$: la ecuación de $\\chi$ es la partícula libre del cap. 2 con masa $M$: $E_R=\\hbar^2k^2/2M$. ¿Te sale $\\mu$ ahí? Error de factor.' },
            { title: 'Test de degeneración del producto', text: 'Para distinguibles con $a\\ne b$ hay DOS estados: $\\psi_a(1)\\psi_b(2)$ y $\\psi_b(1)\\psi_a(2)$, ambos con $E=\\varepsilon_a+\\varepsilon_b$. Para idénticas, esas dos descripciones colapsan en UNA combinación $\\pm$. Contar bien esa degeneración es la médula de la tarea 5.29.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e51-1', q: 'Escribe el Hamiltoniano de $N$ partículas y la densidad de probabilidad a dos cuerpos, con su normalización.', hintIndex: 0 },
      { id: 'e51-2', q: 'Reduzca el problema de dos partículas con $V(\\vec r_1-\\vec r_2)$: defina $\\vec r$, $\\vec R$, $\\mu$ y derive la transformación de los gradientes por regla de la cadena.', hintIndex: 2 },
      { id: 'e51-3', q: 'Demuestre que la TISE se separa en una partícula libre de masa $m_1+m_2$ y una partícula de masa $\\mu$ en $V(\\vec r)$, con $E=E_R+E_r$.', hintIndex: 4 },
      { id: 'e51-4', q: '¿Por qué el átomo de hidrógeno del capítulo 4 pudo resolverse como un problema de una partícula? ¿Qué masa fue la que usaste realmente?', hintIndex: 6 },
      { id: 'e51-5', q: '¿Qué función de onda describe a dos partículas distinguibles en los estados $a$ y $b$? ¿Y por qué esa construcción no sirve para partículas idénticas?', hintIndex: 7 },
      { id: 'e51-6', q: 'Construya $\\Psi_\\pm$ para dos partículas idénticas y discuta el caso $a=b$ (incluida la normalización del signo $+$).', hintIndex: 5 },
    ],
    commonMistakes: [
      'Poner $\\mu$ en el término del centro de masa: el CM es una partícula de masa TOTAL $m_1+m_2$; la masa $\\mu$ solo vive en la ecuación relativa.',
      'Perder el índice cruzado en la regla de la cadena: es $\\frac{\\partial X}{\\partial x_1}=\\frac{\\mu}{m_2}$ (¡la masa del otro!) — el error más frecuente al reproducir la transformación.',
      'Elevar al cuadrado el gradiente sin paréntesis: $\\nabla_{\\vec r_1}^2$ NO es $\\left(\\frac{\\mu}{m_2}\\right)^2\\nabla_{\\vec R}^2+\\nabla_{\\vec r}^2$; falta el término cruzado $2\\frac{\\mu}{m_2}\\vec\\nabla_{\\vec R}\\cdot\\vec\\nabla_{\\vec r}$ (que luego se cancela, pero hay que escribirlo).',
      'Tratar la normalización a dos cuerpos como una integral simple: $\\iint|\\Psi|^2\\,d^3\\vec r_1\\,d^3\\vec r_2$ — seis dimensiones, no tres.',
      'Usar el producto $\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)$ para partículas idénticas: su densidad SÍ cambia al intercambiar etiquetas, y las etiquetas no son físicas.',
      'Olvidar que el ansatz $\\Psi_\\pm$ con $a=b$ y signo $-$ es idénticamente cero: no es «difícil de normalizar», es que no existe estado físico (el «empty state» de la clase).',
    ],
    prerequisites: [],
    ch2Connections: [],
  },

  // ════════════════════════════════════════════════════════════════════════
  // §5.1.1 — EL OPERADOR DE INTERCAMBIO Y EL PRINCIPIO DE PAULI
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-52',
    sectionId: '5.1.1',
    order: 2,
    title: 'El operador de intercambio y el principio de Pauli',
    tagline: 'El corazón teórico de la pregunta 3: el operador de intercambio P̂, su conmutador con H, λ = ±1, las Ψ± normalizadas con δ_ab — y Pauli: solo ↑ y ↓ comparten nivel.',
    difficulty: 2,
    figure: 'exchange',
    vignette:
      'Este tema es **el corazón teórico de la pregunta 3 del examen** (lunes 7-dic, 17:00–19:00): «partículas idénticas: distinguibles, bosones, fermiones». La cadena que el profesor construyó en clase (L42) es exactamente la que hay que reproducir en el oral: fase general $e^{i\\theta}$ → $[\\hat P,\\hat{\\mathcal H}]=0$ (¡con la MISMA técnica de conmutadores del capítulo 4!) → $\\hat P^2=\\mathbb 1$ → $\\lambda=\\pm1$ → $\\theta=n\\pi$ → $\\Psi_\\pm$ normalizadas → Pauli.\n\nLos dos resultados que hay que saber **con número**: las fórmulas normalizadas con $\\delta_{ab}$ ($A=1/\\sqrt2$ si $a\\ne b$, $A=\\tfrac12$ si $a=b$) y el principio de exclusión en su formulación de clase: «solo dos electrones, ↑ y ↓, pueden compartir el mismo estado de energía». De aquí salen directamente el pozo a dos partículas (5E₁), el conteo de la tarea 5.29 (27/10/1) y el llenado del mar de Fermi.',
    setup: [
      'Retomando el tema anterior: para dos partículas idénticas en los estados $\\psi_a,\\psi_b$ (con $\\hat{\\mathcal H}\\psi_a=\\varepsilon_a\\psi_a$), la construcción simétrica/antisimétrica — de momento con una **fase general**:',
      '$$\\Psi(\\vec r_1,\\vec r_2)=A\\left[\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)+e^{i\\theta}\\,\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)\\right].$$',
      '¿Por qué ±1 y no cualquier fase? Esa es la pregunta que este tema resuelve.',
      'El **operador de intercambio** (el profesor lo llama «operador de paridad», de intercambio):',
      '$$\\hat P\\,f(\\vec r_1,\\vec r_2)=f(\\vec r_2,\\vec r_1),$$',
      'que intercambia las posiciones de las dos partículas. Es hermítico y $\\hat P^2=\\mathbb 1$ (intercambiar dos veces es no hacer nada).',
      'La técnica maestra del curso, que reaparece por tercera vez (fue la de $[L_z,\\hat H]$ en el capítulo 4): la expectativa del conmutador con hermicidad, $\\langle\\Psi|[\\hat A,\\hat{\\mathcal H}]|\\Psi\\rangle=0$.',
      'Objetivo: demostrar que $[\\hat P,\\hat{\\mathcal H}]=0$, que por tanto comparten autoestados, que los autovalores de $\\hat P$ valen $\\lambda=\\pm1$, y que solo $\\lambda=+1$ (bosones, simétricas) y $\\lambda=-1$ (fermiones, antisimétricas) existen.',
    ],
    derivation: {
      intro:
        'La derivación estrella de la clase (L42): primero el conmutador por dos rutas (directa y con bras/kets), después la cadena $\\hat P^2=\\mathbb 1\\Rightarrow\\lambda=\\pm1$, la reducción de la fase general con el círculo unitario, las normalizaciones con $\\delta_{ab}$ y el cierre con Pauli. Aprende a recitarla con lápiz — es la parte teórica completa de la pregunta 3.',
      steps: [
        {
          title: 'El operador de intercambio P̂',
          text: 'Define $\\hat P$ por su acción: $\\hat P\\Psi(\\vec r_1,\\vec r_2)=\\Psi(\\vec r_2,\\vec r_1)$ — lo que hace es **intercambiar las etiquetas de las partículas**. Si $\\Psi$ es autoestado de $\\hat P$, entonces $\\hat P\\Psi=\\lambda\\Psi$ y el signo de $\\lambda$ dirá si la función es simétrica ($\\lambda=+1$) o antisimétrica ($\\lambda=-1$). Pero antes de eso hay que probar que preguntarle a $\\hat P$ tiene sentido: que **conmuta con el Hamiltoniano**.',
        },
        {
          title: 'Primera vía: [P̂,H] actuando sobre Ψ (directa)',
          text: 'Calcula $[\\hat P,\\hat{\\mathcal H}]\\Psi=\\hat P(\\hat{\\mathcal H}\\Psi)-\\hat{\\mathcal H}(\\hat P\\Psi)$. Para partículas idénticas el Hamiltoniano es **invariante bajo intercambio** ($\\hat{\\mathcal H}(\\vec r_1,\\vec r_2)=\\hat{\\mathcal H}(\\vec r_2,\\vec r_1)$), así que: $\\hat P(\\hat{\\mathcal H}\\Psi)=E\\,\\Psi(\\vec r_2,\\vec r_1)$ y $\\hat{\\mathcal H}(\\hat P\\Psi)=\\hat{\\mathcal H}\\,\\Psi(\\vec r_2,\\vec r_1)=E\\,\\Psi(\\vec r_2,\\vec r_1)$. Resta: **cero**. (En clase: la misma energía para la función intercambiada — por eso el conmutador se anula.)',
        },
        {
          title: 'Segunda vía: la expectativa del conmutador (bras/kets)',
          text: 'La técnica del curso: $\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=\\langle\\Psi|\\hat P\\hat{\\mathcal H}|\\Psi\\rangle-\\langle\\Psi|\\hat{\\mathcal H}^\\dagger\\hat P|\\Psi\\rangle$. Como $\\hat P$ y $\\hat{\\mathcal H}$ son **observables** ($\\hat P=\\hat P^\\dagger$, $\\hat{\\mathcal H}=\\hat{\\mathcal H}^\\dagger$), el primer término es $E\\langle\\hat P\\rangle$ y el segundo también $E\\langle\\hat P\\rangle$:\n$$\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=E\\left(\\langle\\hat P\\rangle-\\langle\\hat P\\rangle\\right)=0.$$\nEs la MISMA maquinaria que usaste con $[L_z,\\hat H]$ — el profesor la reutiliza a propósito: una sola técnica, muchos conmutadores.',
        },
        {
          title: 'Autoestados comunes de P̂ y H',
          text: 'Si $[\\hat P,\\hat{\\mathcal H}]=0$, los dos operadores **comparten autoestados** (teorema de conmutación): puedes pedir simultáneamente $\\hat{\\mathcal H}\\Psi=E\\Psi$ y $\\hat P\\Psi=\\lambda\\Psi$. Los estados estacionarios de partículas idénticas pueden tomarse con **simetría de intercambio definida** — esa es la ganancia del conmutador.',
        },
        {
          title: 'P̂² = 1: los únicos autovalores son ±1',
          text: 'Intercambiar dos veces devuelve el original: $\\hat P^2=\\mathbb 1$. Sobre un autoestado: $\\hat P^2\\Psi=\\hat P(\\lambda\\Psi)=\\lambda^2\\Psi$, pero también $=\\Psi$. Por tanto\n$$\\lambda^2=1\\quad\\Longrightarrow\\quad \\boxed{\\ \\lambda=\\pm1\\ }$$\n— no hay más opciones: la fase $e^{i\\theta}$ solo puede colapsar a $+1$ o $-1$.',
        },
        {
          title: 'La fase general se reduce: θ = nπ',
          text: 'Aplica $\\hat P$ al ansatz con fase: $\\hat P\\Psi=e^{i\\theta}A[\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)+e^{-i\\theta}\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)]$... y exige que sea un múltiplo $\\lambda$ del original. Sale $\\lambda=e^{i\\theta}$... y también $\\lambda=e^{-i\\theta}$: ambas solo conviven si $e^{i\\theta}=e^{-i\\theta}$, es decir, en el **círculo unitario** solo valen $\\theta=n\\pi$. Los ángulos $\\theta=2n\\pi$ dan $\\lambda=+1$ (**bosones**); los $\\theta=(2n-1)\\pi$ dan $\\lambda=-1$ (**fermiones**). En 3D no hay fases intermedias: la dicotomía es total.',
        },
        {
          title: 'La clasificación: bosones y fermiones',
          text: 'Resumen de la caja: los autovalores de $\\hat P$ valen $\\lambda=\\pm1$ y $[\\hat P,\\hat{\\mathcal H}]=0$:\n$$\\hat P\\Psi(\\vec r_1,\\vec r_2)=\\pm\\Psi(\\vec r_2,\\vec r_1)$$\n**Bosones**: simétricos bajo intercambio ($\\lambda=+1$). **Fermiones**: antisimétricos ($\\lambda=-1$). Y la regla de la naturaleza que este curso constata: los bosones son las partículas de **espín entero** (0, 1, 2…) y los fermiones las de **espín semientero** (½, 3/2…) — el porqué profundo está en el conteo $2s+1$ del capítulo 4 (tema «momento angular»).',
        },
        {
          title: 'Normalización de bosones: nace δ_ab',
          text: 'Exige $1=\\langle\\Psi_+|\\Psi_+\\rangle$ expandiendo los cuatro términos (cada producto de estados da su $\\delta$):\n$$1=|A|^2\\left[\\delta_{aa}\\delta_{bb}+\\delta_{bb}\\delta_{aa}+2\\delta_{ab}^2\\right]=2|A|^2\\left(1+\\delta_{ab}\\right).$$\nPara $a\\ne b$: $2|A|^2=1$ ⇒ $A=\\tfrac{1}{\\sqrt2}$. Para $a=b$: $\\Psi_+=2A\\psi_a\\psi_a$, norma $4|A|^2=1$ ⇒ $A=\\tfrac12$ — y de hecho el $\\delta_{ab}$ de la fórmula unificada del paso siguiente ya codifica ambos casos de una sola vez.',
        },
        {
          title: 'Las fórmulas unificadas (recuadro de la clase)',
          text: '$$\\Psi_+(\\vec r_1,\\vec r_2)=\\frac{\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)+\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)}{\\sqrt{2\\left(1+\\delta_{ab}\\right)}}\\quad(\\text{bosones})$$\n$$\\Psi_-(\\vec r_1,\\vec r_2)=\\frac{\\left[\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)-\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)\\right]\\left(1-\\delta_{ab}\\right)}{\\sqrt2}\\quad(\\text{fermiones})$$\nEl factor $(1-\\delta_{ab})$ del fermión es la puerta de Pauli: si $a=b$, $\\Psi_-=0$ — el «empty state».',
        },
        {
          title: 'Fermiones: el cero y la exclusión',
          text: 'Para $a\\ne b$: misma expansión, $|A|^2[1+1-2\\delta_{ab}^2]=2|A|^2$ ⇒ $A=\\tfrac{1}{\\sqrt2}$. Para $a=b$: los dos sumandos se restan y dan **cero** — el estado «vacío»: dos fermiones idénticos no pueden ocupar el mismo estado de una partícula. Ese cero, derivado, es el contenido del principio de exclusión.',
        },
        {
          title: 'Pauli: solo ↑ y ↓ comparten nivel',
          text: 'La síntesis final de la clase (subrayada): **bosones** — «podemos tener todos los que queramos en el mismo estado»; **fermiones** — «solo uno por estado». Y para electrones, con espín ½, la formulación operativa: **solo dos electrones, ↑ y ↓, pueden compartir el mismo estado de energía** — dos por nivel únicamente gracias a los dos estados de espín. Esa frase es la llave del llenado del mar de Fermi y del conteo de la tarea 5.29.',
        },
      ],
    },
    keyResults: [
      { label: 'Operador de intercambio', latex: '\\hat P\\,\\Psi(\\vec r_1,\\vec r_2)=\\Psi(\\vec r_2,\\vec r_1),\\qquad \\hat P^2=\\mathbb 1' },
      { label: 'Conmutador (dos vías)', latex: '[\\hat P,\\hat{\\mathcal H}]=0', note: 'Vía directa y vía ⟨Ψ|[P,H]|Ψ⟩ = 0 con hermicidad — la técnica maestra del curso.' },
      { label: 'Autovalores', latex: '\\lambda^2=1\\ \\Rightarrow\\ \\lambda=\\pm1', note: 'Y la fase general se reduce a θ = nπ: no hay fases intermedias en 3D.' },
      { label: 'Bosones / fermiones', latex: '\\hat P\\Psi=+\\Psi\\ (\\text{bosones, espín entero}),\\qquad \\hat P\\Psi=-\\Psi\\ (\\text{fermiones, espín semientero})' },
      { label: 'Bosones normalizados', latex: '\\Psi_+=\\frac{\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)+\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)}{\\sqrt{2(1+\\delta_{ab})}}', note: 'A = 1/√2 si a ≠ b; A = 1/2 si a = b.' },
      { label: 'Fermiones normalizados', latex: '\\Psi_-=\\frac{[\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)-\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)](1-\\delta_{ab})}{\\sqrt2}', note: 'a = b ⇒ Ψ− = 0: el «empty state».' },
      { label: 'Pauli', latex: '\\text{solo dos electrones, }\\uparrow\\text{ y }\\downarrow,\\text{ comparten nivel}', note: 'Dos por nivel únicamente por los dos estados de espín.' },
    ],
    hints: [
      {
        id: 'h52-1',
        kind: 'reconocimiento',
        title: '¿Qué preguntas de examen caen aquí?',
        text: 'La pregunta 3 ES este tema ampliado: «explique el principio de Pauli», «¿por qué λ = ±1 y no cualquier fase?», «normalice $\\Psi_\\pm$», «¿cuántos electrones caben en un nivel?». También es la herramienta de conteo de la tarea 5.29 y del llenado del mar de Fermi (§5.3).',
        application: {
          steps: [
            { title: 'Clasifica la pregunta', text: '¿(i) derivar $\\lambda=\\pm1$? ¿(ii) normalizar $\\Psi_\\pm$? ¿(iii) enunciar Pauli con sus dos números (2 por nivel)? ¿(iv) contar configuraciones (5.29)? Cada una tiene su peldaño dedicado en esta escalera.' },
            { title: 'Detecta el vocabulario', text: '«Simetrización», «operador de intercambio/paridad», «partículas idénticas», «exclusión»: todo apunta aquí. En las notas de clase el profesor escribe «asymmetric» queriendo decir **antisimétrica** — no confundas con «asimétrica» (sin simetría): el término físico correcto es antisimétrica.' },
            { title: 'Conecta hacia adelante', text: 'Pozo a dos partículas (base 5E₁), espín⊗espacio (singlete/triplete), gas de Fermi (llenado 2 por nivel) — todos consumen estas fórmulas. Si el oral sigue hacia allá, este tema ya lo dejó listo.' },
          ],
        },
      },
      {
        id: 'h52-2',
        kind: 'planteamiento',
        title: 'El esqueleto de la derivación (para el oral)',
        text: 'Cinco movimientos fijos: **(1)** fase general $e^{i\\theta}$; **(2)** $[\\hat P,\\hat{\\mathcal H}]=0$ por DOS rutas (directa y expectativa); **(3)** autoestados comunes; **(4)** $\\hat P^2=\\mathbb1\\Rightarrow\\lambda=\\pm1$; **(5)** normalización con $\\delta_{ab}$ y Pauli. Recítalo así y no se te cae nada.',
        application: {
          intro: 'Los cinco movimientos, en el orden del pizarrón:',
          steps: [
            { title: '1 · La pregunta de la fase', text: '«¿Por qué ±1? Escribo el ansatz más general con fase $e^{i\\theta}$ y veré qué fases sobreviven». Esa pregunta organiza toda la derivación.' },
            { title: '2 · El conmutador, dos vías', text: '«$\\hat{\\mathcal H}$ es invariante bajo intercambio ⇒ $[\\hat P,\\hat{\\mathcal H}]=0$ — vía directa actuando sobre $\\Psi$, y vía $\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=E(\\langle\\hat P\\rangle-\\langle\\hat P\\rangle)=0$». Da una de las dos y menciona la otra: doble verificación, estilo del curso.' },
            { title: '3 · Autoestados comunes', text: '«Commutan ⇒ puedo tomar estados estacionarios que también sean autoestados de $\\hat P$: $\\hat P\\Psi=\\lambda\\Psi$».' },
            { title: '4 · La cadena λ = ±1', text: '«$\\hat P^2=\\mathbb 1$ ⇒ $\\lambda^2=1$ ⇒ $\\lambda=\\pm1$; en el círculo unitario eso es $\\theta=n\\pi$: $2n\\pi$ bosones, $(2n-1)\\pi$ fermiones».' },
            { title: '5 · Normalización y Pauli', text: '«Con $\\delta_{ab}$: $A=\\tfrac{1}{\\sqrt{2(1+\\delta_{ab})}}$ para bosones; para fermiones $(1-\\delta_{ab})$ y si $a=b$ el estado es cero: Pauli, dos por nivel con ↑↓».' },
          ],
        },
      },
      {
        id: 'h52-3',
        kind: 'planteamiento',
        title: 'La técnica ⟨Ψ|[A,H]|Ψ⟩ = 0 con hermicidad',
        text: 'La herramienta que ya usaste con $[L_z,\\hat H]$ en el capítulo 4 y que el profesor reutiliza aquí con $\\hat P$ (y reutilizará otra vez con el operador de desplazamiento $\\hat D$ en Bloch): cualquier observável hermítico $\\hat A$ que **no cambie el Hamiltoniano** cumple $\\langle\\Psi|[\\hat A,\\hat{\\mathcal H}]|\\Psi\\rangle=E(\\langle\\hat A\\rangle-\\langle\\hat A\\rangle)=0$.',
        application: {
          steps: [
            { title: 'Escribe la expectativa con bras', text: '$\\langle\\Psi|\\hat P\\hat{\\mathcal H}|\\Psi\\rangle-\\langle\\Psi|\\hat{\\mathcal H}^\\dagger\\hat P|\\Psi\\rangle$. El truco: $\\hat{\\mathcal H}|\\Psi\\rangle=E|\\Psi\\rangle$ en el primero, y $\\langle\\Psi|\\hat{\\mathcal H}^\\dagger=E\\langle\\Psi|$ en el segundo (usa $\\hat{\\mathcal H}=\\hat{\\mathcal H}^\\dagger$).' },
            { title: 'Contrae los dos términos', text: 'Primero: $E\\langle\\Psi|\\hat P|\\Psi\\rangle$. Segundo: $E\\langle\\Psi|\\hat P|\\Psi\\rangle$. La diferencia es cero — sin calcular ni un solo elemento de matriz.' },
            { title: 'Di la moraleja', text: '«La expectativa del conmutador se anula por hermicidad: entonces $\\hat P$ y $\\hat{\\mathcal H}$ comparten autoestados y puedo etiquetar los estados por $\\lambda$». Ese es exactamente el uso que se le da.' },
            { title: 'Reconoce el patrón en Bloch', text: 'Cuando llegues al teorema de Bloch (§5.3.2), el operador de desplazamiento $\\hat D$ ocupa el lugar de $\\hat P$: tercera aparición de la misma técnica. Saberla UNA vez te sirve TRES veces en el examen.' },
          ],
        },
      },
      {
        id: 'h52-4',
        kind: 'tecnica',
        title: 'P̂² = 1 ⇒ λ = ±1 (con la fase reducida)',
        text: 'El paso estrella por su economía: intercambiar dos veces es la identidad, así que $\\lambda^2=1$ y solo $\\lambda=\\pm1$. La fase general $e^{i\\theta}$ no sobrevive: al exigir autoestado, $\\lambda=e^{i\\theta}=e^{-i\\theta}$, y en el círculo unitario eso solo ocurre en $\\theta=n\\pi$.',
        application: {
          steps: [
            { title: 'Ejecuta P̂ dos veces', text: '$\\hat P^2\\Psi(\\vec r_1,\\vec r_2)=\\hat P\\Psi(\\vec r_2,\\vec r_1)=\\Psi(\\vec r_1,\\vec r_2)$ — siempre, para cualquier función. Es la identidad, no una suposición.' },
            { title: 'Conviértelo en ecuación de autovalores', text: 'Si $\\hat P\\Psi=\\lambda\\Psi$, entonces $\\hat P^2\\Psi=\\lambda^2\\Psi$; pero $\\hat P^2\\Psi=\\Psi$ ⇒ $\\lambda^2=1$ ⇒ $\\lambda=\\pm1$. Dos puntos, nada más.' },
            { title: 'Reduce la fase con el círculo', text: 'Con el ansatz de fase: $\\hat P\\Psi\\propto\\Psi$ exige $e^{i\\theta}=\\pm1$; si $e^{i\\theta}=e^{-i\\theta}$, entonces $\\theta=0$ o $\\pi$ módulo $2\\pi$: $\\theta=n\\pi$. Dibújalo: los únicos puntos del círculo unitario que son iguales a su conjugado son $\\pm1$.' },
            { title: 'Descarta las «fases intermedias»', text: 'En un mundo con $\\theta$ arbitrario habría estadísticas exóticas («anyones») — pero no en 3D ordinario: la ecuación $\\lambda^2=1$ las elimina. Mencionarlo suma (sin exagerar: es un comentario de una línea).' },
          ],
        },
      },
      {
        id: 'h52-5',
        kind: 'tecnica',
        title: 'La normalización con δ_ab, término a término',
        text: 'La cuenta que hay que saber reproducir: expande $\\langle\\Psi_\\pm|\\Psi_\\pm\\rangle$ en cuatro términos y usa la ortonormalidad de los estados de una partícula, $\\langle\\psi_a|\\psi_b\\rangle=\\delta_{ab}$. Con cuidado de qué $\\delta$ corresponde a cada producto.',
        application: {
          steps: [
            { title: 'Escribe los cuatro productos', text: 'Para $\\Psi_+=A[\\psi_a(1)\\psi_b(2)+\\psi_a(2)\\psi_b(1)]$: los cuadráticos dan $\\delta_{aa}\\delta_{bb}=1$ y $\\delta_{bb}\\delta_{aa}=1$; los cruzados dan $\\delta_{ab}\\cdot\\delta_{ab}=\\delta_{ab}^2$ cada uno (dos iguales).' },
            { title: 'Suma con los signos', text: 'Bosones: $1=|A|^2(1+1+2\\delta_{ab})$. Fermiones: $1=|A|^2(1+1-2\\delta_{ab})$ — ¡el signo del cruce se invierte!' },
            { title: 'Resuelve los dos casos', text: 'Bosones con $a\\ne b$: $A=\\tfrac{1}{\\sqrt2}$; con $a=b$: la función es $2A\\psi_a\\psi_a$ y $A=\\tfrac12$ — ambas casos se empaquetan en $\\tfrac{1}{\\sqrt{2(1+\\delta_{ab})}}$. Fermiones con $a\\ne b$: $A=\\tfrac{1}{\\sqrt2}$; con $a=b$: el resultado es cero y no hay nada que normalizar.' },
            { title: 'Cuidado con el denominador unificado', text: 'La fórmula correcta lleva $\\sqrt{2(1+\\delta_{ab})}$ — TODO bajo la raíz. Escribir $\\sqrt2\\,(1+\\delta_{ab})$ (el $\\delta$ fuera de la raíz) es una errata de pizarrón clásica: dimensionalmente cambia el caso $a=b$.' },
          ],
        },
      },
      {
        id: 'h52-6',
        kind: 'tecnica',
        title: 'El determinante: Ψ₋ como «regla de Pauli»',
        text: 'La función antisimétrica de dos fermiones se escribe como un **determinante** ( Slater, en el vocabulario del libro): $\\Psi_-=\\tfrac{1}{\\sqrt{2!}}\\det\\begin{pmatrix}\\psi_a(\\vec r_1)&\\psi_b(\\vec r_1)\\\\ \\psi_a(\\vec r_2)&\\psi_b(\\vec r_2)\\end{pmatrix}$. Que el determinante se anule cuando dos filas coinciden ($a=b$) ES la exclusión de Pauli en una línea.',
        application: {
          steps: [
            { title: 'Reconoce el patrón', text: '$\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)-\\psi_a(\\vec r_2)\\psi_b(\\vec r_1)$ es literalmente el determinante 2×2 de la matriz cuyas filas son las partículas y cuyas columnas son los estados.' },
            { title: 'Usa la propiedad del determinante', text: 'Dos columnas iguales ($a=b$) ⇒ determinante cero ⇒ estado prohibido. La exclusión de Pauli, vista así, es un teorema de álgebra lineal.' },
            { title: 'Generaliza a N fermiones', text: 'Para la tarea 5.29: $N$ fermiones en $N$ estados ⇒ determinante $N\\times N$ con $1/\\sqrt{N!}$ — y solo sobreviven combinaciones **sin repetición**: $\\binom{M}{N}$ estados posibles si hay $M$ estados de una partícula.' },
          ],
        },
      },
      {
        id: 'h52-7',
        kind: 'interpretacion',
        title: 'Bosones = espín entero, fermiones = espín semientero',
        text: 'La tabla de partículas de la clase de espín (piones $s=0$, fotones $s=1$ — bosones; electrones, protones, neutrones $s=\\tfrac12$ — fermiones) es la frontera empírica. El porqué profundo (teorema de espín-estadística, relativista) no es parte del curso, pero el **conteo $2s+1$ del capítulo 4** ya te da la intuición: los semienteros son los que solo existen sin función de onda espacial clásica, y son exactamente los que exigen antisimetría.',
        application: {
          steps: [
            { title: 'Recita la tabla', text: 'Bosones: $s=0$ (piones, partículas alfa), $s=1$ (fotones). Fermiones: $s=\\tfrac12$ (electrón, protón, neutrón, quarks), $s=\\tfrac32$ (bariones excitados). Esa tabla ES la respuesta de examen.' },
            { title: 'Cuenta con 2s+1', text: 'El conteo de la escalera del cap. 4: $2l+1$ valores de $m$ exige $2l\\in\\mathbb Z$ — enteros y semienteros. Los enteros admiten armónicos esféricos $Y_l^m$; los semienteros solo existen como espín puro. La dicotomía de la simetrización replica esa frontera.' },
            { title: 'No digas «por qué» más lejos', text: 'Si preguntan por qué espín entero ⇔ bosón: «es un teorema de teoría cuántica de campos relativista; en este curso lo constatamos con la tabla de partículas». Honestidad de alcance = puntos en oral.' },
          ],
        },
      },
      {
        id: 'h52-8',
        kind: 'interpretacion',
        title: 'Pauli en su versión de conteo: dos por nivel',
        text: 'La formulación de la clase — «solo dos electrones, ↑ y ↓, pueden tener el mismo estado de energía» — es la versión **operativa** del principio: un nivel de energía admite como máximo dos electrones y solo si sus espines son opuestos. De esa frase salen el estado base del pozo a dos partículas (5E₁), el llenado del mar de Fermi y los conteos de la tarea 5.29.',
        application: {
          steps: [
            { title: 'Distingue estado espacial vs estado completo', text: 'El «estado» que Pauli prohíbe repetir es el estado COMPLETO de una partícula (espacial ⊗ espín). Dos electrones pueden compartir la parte espacial si difieren en espín: ahí están los dos por nivel.' },
            { title: 'Conecta con el pozo (tema siguiente)', text: 'Dos electrones en el mismo nivel $n=1$ del pozo: espacial idéntica ⇒ espines opuestos (↑↓) y solo DOS caben. El tercero tiene que subir al nivel $n=2$: la escalera de llenado del mar de Fermi en miniatura.' },
            { title: 'Ensaya el conteo 5.29', text: 'Tres partículas, tres estados $\\psi_a,\\psi_b,\\psi_c$: distinguibles $3^3=27$ (cada una elige libre); bosones: combinaciones CON repetición ($\\binom{5}{3}=10$); fermiones: SIN repetición ($\\binom{3}{3}=1$). Esa triada es la síntesis de L42+L43.' },
          ],
        },
      },
      {
        id: 'h52-9',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar: $\\hat P^2=\\mathbb 1$ ✓ (intercambiar dos veces no hace nada); con $a=b$, $\\Psi_+=2A\\psi_a\\psi_a$ y $A=\\tfrac12$ ✓; con $a\\ne b$, ambos $A=\\tfrac{1}{\\sqrt2}$ ✓; el fermión con $a=b$ es **cero**, no «pequeño» ✓; y el denominador del bosón es $\\sqrt{2(1+\\delta_{ab})}$ — todo bajo la raíz ✓.',
        application: {
          steps: [
            { title: 'Test del caso a = b', text: 'Sustituye $\\delta_{ab}=1$: el bosón queda $\\frac{2\\psi_a\\psi_a}{\\sqrt4}=\\psi_a\\psi_a$ — ¡el producto simple, ya normalizado! Ese es el chequeo definitivo de que la fórmula unificada está bien escrita.' },
            { title: 'Test del caso a ≠ b', text: 'Con $\\delta_{ab}=0$: $\\Psi_\\pm=\\tfrac{1}{\\sqrt2}[\\psi_a(1)\\psi_b(2)\\pm\\psi_a(2)\\psi_b(1)]$ — cada término con norma 1 y los cruzados con $\\delta_{ab}=0$: norma total $\\tfrac12+\\tfrac12=1$ ✓.' },
            { title: 'Test de simetría', text: 'Intercambia $\\vec r_1\\leftrightarrow\\vec r_2$ en tu resultado: $\\Psi_+$ debe quedar idéntica y $\\Psi_-$ cambiar exactamente de signo. Si no, armaste mal los términos.' },
            { title: 'Test de conteo Pauli', text: 'Un nivel espacial + 2 espines = 2 electrones máximo. Si en un llenado pusiste 3 con el mismo espacial, violaste Pauli — revisa antes de seguir.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e52-1', q: 'Defina el operador de intercambio $\\hat P$ y demuestre que $[\\hat P,\\hat{\\mathcal H}]=0$ (por dos vías: directa y con la expectativa del conmutador).', hintIndex: 2 },
      { id: 'e52-2', q: 'Demuestre que los autovalores de $\\hat P$ solo pueden valer $\\lambda=\\pm1$, y reduzca la fase general $e^{i\\theta}$ a $\\theta=n\\pi$.', hintIndex: 3 },
      { id: 'e52-3', q: 'Escriba y normalice las funciones de onda $\\Psi_\\pm$ de dos partículas idénticas (bosones y fermiones), discutiendo los casos $a\\ne b$ y $a=b$.', hintIndex: 4 },
      { id: 'e52-4', q: 'Enuncie el principio de exclusión de Pauli en su forma de conteo: ¿cuántos electrones comparten un nivel de energía y por qué exactamente dos?', hintIndex: 7 },
      { id: 'e52-5', q: '¿Qué son bosones y fermiones? Relacione la simetría de la función de onda con el espín de la partícula y cite ejemplos de cada clase.', hintIndex: 6 },
      { id: 'e52-6', q: '¿Por qué el estado de dos fermiones en el mismo estado de una partícula «no existe»? Muéstrelo desde la fórmula de $\\Psi_-$ (y desde el determinante).', hintIndex: 5 },
    ],
    commonMistakes: [
      'Tratar $\\lambda=\\pm1$ como un postulado extra: NO lo es — es consecuencia de $[\\hat P,\\hat{\\mathcal H}]=0$ (autoestados comunes) y $\\hat P^2=\\mathbb 1$. El oral pide la cadena completa.',
      'Escribir el denominador del bosón como $\\sqrt2\\,(1+\\delta_{ab})$ (el $\\delta$ fuera de la raíz): la fórmula correcta es $\\sqrt{2(1+\\delta_{ab})}$ — TODO bajo la raíz; con $a=b$ debe dar $A=\\tfrac12$.',
      'Usar $A=\\tfrac{1}{\\sqrt2}$ cuando $a=b$ para bosones: el estado es $2A\\psi_a\\psi_a$ y la norma pide $A=\\tfrac12$.',
      'Decir «dos electrones por estado» sin más: Pauli prohíbe repetir el estado COMPLETO; lo que comparten es la parte espacial, y solo con espines opuestos (↑ y ↓).',
      'Confundir el operador de intercambio $\\hat P$ (posiciones $\\vec r_1\\leftrightarrow\\vec r_2$ de DOS partículas) con el operador de paridad espacial ($\\vec r\\to-\\vec r$ de UNA): comparten nombre en el pizarrón del profesor («paridad»), pero son operadores distintos.',
      'Creer que los fermiones «se repelen» porque sí: la antisimetría no es una fuerza — sus efectos medibles (las «fuerzas de intercambio») se derivan en el tema siguiente.',
    ],
    prerequisites: ['ch5-51', 'ch4-43'],
    ch2Connections: [],
  },
]
