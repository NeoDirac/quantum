// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO ESCRITO · VERSIÓN 2
// ════════════════════════════════════════════════════════════════════════════
// P1 · El pozo esférico infinito (el otro modelo 3D de los apuntes, L27/L28)
// P2 · Hidrógeno: números cuánticos, ψ₁₀₀, probabilidad radial y ⟨r⟩
// P3 · Partículas idénticas: conteo y construcción (27/10/1, Slater, 5E₁)
// ════════════════════════════════════════════════════════════════════════════

import type { ExamProblem, MockExamVersion } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 1 · El pozo esférico infinito
// ─────────────────────────────────────────────────────────────────────────────
const P1: ExamProblem = {
  id: 'p1',
  number: 1,
  theme: '3d',
  themeLabel: 'Mecánica cuántica en tres dimensiones',
  title: 'Una partícula en una esfera de paredes duras',
  statement:
    '**«A particle in a spherical infinite well.»** Una partícula de masa $m$ está confinada en una esfera de radio $a$: $V(r)=0$ para $r<a$ y $V(r)=\\infty$ para $r\\ge a$. Determine el espectro de energías y discuta la degeneración y el orden de los niveles.',
  minutes: 35,
  lectures: 'L27 · L28 (§4.1: separación, u=rR, Bessel esféricas)',
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba la ecuación de Schrödinger independiente del tiempo en coordenadas esféricas para este potencial central y justifique por qué es posible la separación $\\psi(r,\\phi,\\theta)=R(r)\\,Y(\\phi,\\theta)$. Indique las condiciones de frontera del problema.',
      hints: [
        'El potencial depende solo de r: el laplaciano se parte en bloque radial + bloque angular — y ninguno mezcla r con los ángulos.',
        'Convención del curso: φ = polar, θ = azimutal. Dos fronteras: la pared dura en r=a y la regularidad en el origen.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Plantear la TISE del pozo esférico, justificar el ansatz de separación y fijar las condiciones de frontera (física y de regularidad).',
        },
        {
          kind: 'knowledge',
          text: 'El laplaciano en esféricas (con la convención del curso: $\\phi$ polar, $\\theta$ azimutal) y la estructura de la separación cuando $V=V(r)$.',
        },
        {
          kind: 'approach',
          text: 'La frontera $r=a$ es una esfera: el potencial es **central** — coordenadas esféricas. Como $V$ no toca los ángulos, el ansatz $\\psi=R\\cdot Y$ parte la ecuación; la pared dura impone $R(a)=0$ (o $u(a)=0$).',
        },
        {
          kind: 'development',
          text: 'La TISE dentro de la esfera ($V=0$):\n$$-\\frac{\\hbar^{2}}{2m}\\nabla^{2}\\psi=E\\psi,\\qquad r<a,$$\ncon el laplaciano esférico\n$$\\nabla^{2}=\\frac{1}{r^{2}}\\frac{\\partial}{\\partial r}\\left(r^{2}\\frac{\\partial}{\\partial r}\\right)+\\underbrace{\\frac{1}{r^{2}\\sin\\phi}\\frac{\\partial}{\\partial\\phi}\\left(\\sin\\phi\\frac{\\partial}{\\partial\\phi}\\right)+\\frac{1}{r^{2}\\sin^{2}\\phi}\\frac{\\partial^{2}}{\\partial\\theta^{2}}}_{\\text{bloque angular}}.$$\nCon $\\psi=R(r)Y(\\phi,\\theta)$ y dividiendo entre $RY$: el bloque angular depende solo de $\\phi,\\theta$ y el radial solo de $r$ — una suma de dos piezas de variables independientes igual a la constante $-2mE/\\hbar^2$: cada pieza debe ser constante por separado.\n**Condiciones de frontera:** $\\psi$ debe anularse en la pared: $R(a)=0$; y $R$ debe ser **finita** en el origen (regularidad) — que se traducirá en $u(0)=0$.',
        },
        {
          kind: 'justification',
          text: 'La separación es posible porque $V=V(r)$ **no acopla** $r$ con los ángulos: el laplaciano ya viene organizado en bloque radial + angular. Es el mismo «Separability Ansatz» del hidrógeno y de todo potencial central: la simetría de la esfera manda.',
        },
        {
          kind: 'result',
          text: 'TISE en esféricas con $\\psi=RY$; fronteras: $R(a)=0$ (pared) y regularidad en $r=0$.',
        },
        {
          kind: 'interpretation',
          text: 'Este es el «examen de entrada» del capítulo 4: el único potencial central que se resuelve sin Frobenius (dentro de la esfera es potencial nulo) y que hereda del capítulo 2 la maquinaria de fronteras.',
        },
      ],
      links: [
        { label: '§4.1 · Schrödinger en 3D y el pozo esférico', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Cuantice el número $m$ exigiendo univocidad de la función al dar una vuelta completa en el ángulo azimutal, y escriba las soluciones de la parte angular. Obtenga la ecuación radial en la variable $u(r)=rR(r)$ e identifique el potencial efectivo que siente $u$.',
      usesFrom: 'la separación del literal (a)',
      hints: [
        'La parte azimutal es e^{imθ}: la monodromía e^{im(θ+2π)}=e^{imθ} fuerza m entero.',
        'El bloque angular es la ecuación de Legendre con λ=ℓ(ℓ+1) → Yℓᵐ. En la radial, u=rR elimina el término 2R\'/r — ¿qué término nuevo aparece?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Fijar $m\\in\\mathbb Z$ (monodromía), reconocer $Y_\\ell^m$, y reducir la radial a una EDO 1D para $u$ con la barrera centrífuga.',
        },
        {
          kind: 'knowledge',
          text: 'Univocidad de la función de onda; ecuación de Legendre y armónicos esféricos; el cambio $u=rR$.',
        },
        {
          kind: 'approach',
          text: 'La parte azimutal $e^{im\\theta}$ se cuantiza ANTES de saber nada del potencial — la primera cuantización del curso. El bloque angular resultará ser la ecuación de Legendre: sus soluciones regulares fijan $\\lambda=\\ell(\\ell+1)$ con $|m|\\le\\ell$. Con eso, la radial en $u$.',
        },
        {
          kind: 'development',
          text: '**Monodromía:** la solución azimutal es $\\Theta(\\theta)\\propto e^{im\\theta}$ (con la convención del curso, $\\theta$ es el azimutal). La función de onda debe ser **unívoca** en $\\theta$:\n$$e^{im\\left(\\theta+2\\pi\\right)}=e^{im\\theta}\\ \\Rightarrow\\ m\\in\\mathbb{Z}.$$\n**Parte angular:** el bloque angular es la ecuación de Legendre con parámetro $\\lambda=\\ell(\\ell+1)$; sus soluciones regulares y normalizadas son los armónicos esféricos\n$$Y_\\ell^{m}\\left(\\phi,\\theta\\right),\\qquad \\ell=0,1,2,\\dots\\quad \\left|m\\right|\\le\\ell.$$\n**Ecuación radial:** con $u(r)=rR(r)$ la ecuación radial queda\n$$-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}u}{dr^{2}}+\\frac{\\hbar^{2}\\ell\\left(\\ell+1\\right)}{2mr^{2}}u=Eu\\quad\\left(0<r<a\\right),$$\nes decir, un problema **1D** con el potencial efectivo\n$$V_\\text{ef}\\left(r\\right)=\\frac{\\hbar^{2}\\ell\\left(\\ell+1\\right)}{2mr^{2}}\\quad\\left(\\text{barrera centrífuga}\\right),$$\ncon las fronteras $u(0)=0$ (regularidad de $R=u/r$) y $u(a)=0$ (pared).',
        },
        {
          kind: 'justification',
          text: 'La univocidad no es opcional: dar una vuelta y volver al mismo punto físico debe devolver el mismo valor de la función. El paso $\\ell=0,1,\\dots$ (entero) también viene de la regularidad angular: $\\ell$ semi-entero produciría $Y$\'s no unívocas — por eso el momento angular **orbital** es entero (el semi-entero reservado al espín).',
        },
        {
          kind: 'result',
          text: '$m\\in\\mathbb Z$ por monodromía; $Y_\\ell^m$ con $\\lambda=\\ell(\\ell+1)$; radial en $u$: $-\\tfrac{\\hbar^2}{2m}u\'\'+\\tfrac{\\hbar^2\\ell(\\ell+1)}{2mr^2}u=Eu$ con $u(0)=u(a)=0$.',
        },
        {
          kind: 'interpretation',
          text: 'La estructura «$R$ resuelve el 1D con la barrera, $Y$ lo da la simetría» vale para **cualquier** potencial central: lo que cambia entre el pozo esférico, el oscilador 3D y el hidrógeno es solo $V(r)$ en la ecuación de $u$.',
        },
      ],
      links: [
        { label: '§4.1 · separación y u=rR paso a paso', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
        { label: '§4.3 · momento angular (dónde vive ℓ)', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Resuelva el caso $\\ell=0$ de principio a fin: escriba la ecuación de $u$ dentro de la esfera, aplique ambas condiciones de frontera y obtenga las energías permitidas. Reconozca qué problema del capítulo 2 acaba de resolver.',
      usesFrom: 'la ecuación de $u$ del literal (b)',
      hints: [
        'Con ℓ=0 la barrera centrífuga desaparece: u\'\'+k²u=0 con u=A sen(kr) por u(0)=0.',
        'La frontera u(a)=0 fija ka=nπ — ¿te recuerda al pozo infinito 1D de anchura a?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Resolver explícitamente el sector $\\ell=0$: EDO de la partícula libre para $u$, dos fronteras, espectro; y reconocer su gemelo 1D del capítulo 2.',
        },
        {
          kind: 'knowledge',
          text: 'La ecuación $u\'\'+k^2u=0$ con soluciones seno/coseno; la cuantización por frontera dura; y el pozo infinito 1D de §2.2.',
        },
        {
          kind: 'approach',
          text: 'Con $\\ell=0$ no hay barrera: $u$ es partícula libre dentro de la esfera. La frontera $u(0)=0$ elige el seno; la pared $u(a)=0$ cuantiza $k$ — exactamente el guion del pozo de §2.2.',
        },
        {
          kind: 'development',
          text: 'Con $\\ell=0$ la ecuación de $u$ es\n$$\\frac{d^{2}u}{dr^{2}}=-k^{2}u,\\qquad k^{2}\\equiv\\frac{2mE}{\\hbar^{2}},\\qquad 0<r<a.$$\nSolución general $u=A\\sin\\left(kr\\right)+B\\cos\\left(kr\\right)$. La condición $u(0)=0$ elimina el coseno ($B=0$). La pared dura exige $u(a)=0$:\n$$\\sin\\left(ka\\right)=0\\ \\Rightarrow\\ ka=n\\pi,\\qquad n=1,2,3,\\dots$$\nLas energías\n$$E_{n,\\ell=0}=\\frac{\\hbar^{2}k^{2}}{2m}=\\frac{n^{2}\\pi^{2}\\hbar^{2}}{2ma^{2}}.$$\nLa función: $u_n\\propto\\sin(n\\pi r/a)$, o sea $R_n=\\tfrac{u}{r}=\\tfrac{\\sin\\left(n\\pi r/a\\right)}{r}$ (finita en 0: $\\text{sen}(x)/x\\to1$), y $\\psi_{n,0,0}=R_nY_0^0$ con $Y_0^0=1/\\sqrt{4\\pi}$: estados **esféricos** ($s$).',
        },
        {
          kind: 'justification',
          text: 'Es literalmente el pozo infinito 1D de anchura $a$ disfrazado: la única diferencia es que $u$ vive en $[0,a]$ con DOS fronteras duras (0 por regularidad, $a$ por pared) — las mismas matemáticas de §2.2 con $L\\to a$.',
        },
        {
          kind: 'result',
          text: '$$E_{n,\\ell=0}=\\frac{n^{2}\\pi^{2}\\hbar^{2}}{2ma^{2}},\\qquad u_n\\propto\\sin\\!\\left(\\frac{n\\pi r}{a}\\right),\\qquad \\psi=R\\,Y_0^0.$$',
        },
        {
          kind: 'interpretation',
          text: 'Para $\\ell=0$ la partícula «cae al centro» sin barrera: la física es 1D radial pura. Es el puente afectivo con el capítulo 2 — el profesor lo explotó en clase: nada nuevo que aprender, todo que reutilizar.',
        },
      ],
      links: [
        { label: '§4.1 · el caso ℓ=0 y el puente con §2.2', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
        { label: '§2.2 · pozo cuadrado infinito (potencial del libro)', view: { name: 'book-potential', potentialId: 'pot-2-2' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Para $\\ell>0$ escriba la solución general de $u$ en términos de las funciones de Bessel esféricas y la condición de cuantización en la frontera. Determine cuál es el segundo nivel de energía del sistema (con su degeneración) y compare con el segundo nivel del sector $\\ell=0$, explicando la diferencia con la intuición 1D.',
      usesFrom: 'el espectro $\\ell=0$ del literal (c)',
      hints: [
        'Dentro de la esfera u es combinación de j_ℓ(kr) (regular) y n_ℓ(kr) (irregular en 0): la regularidad elige j_ℓ.',
        'Los ceros de j₀ son nπ; el primero de j₁ es ≈4.493 (tan x = x). Compara 4.493 con 2π antes de decidir quién es el segundo nivel.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Generalizar a $\\ell>0$ con Bessel esféricas, cuantizar por $j_\\ell(ka)=0$ y resolver la «sorpresa 3D»: el segundo nivel no es el $n=2$ de $\\ell=0$.',
        },
        {
          kind: 'knowledge',
          text: 'Las funciones de Bessel esféricas $j_\\ell(kr)$ (soluciones regulares de la ecuación radial libre) y sus ceros $\\beta_{\\ell,q}$; el conteo de degeneración $2\\ell+1$.',
        },
        {
          kind: 'approach',
          text: 'La ecuación de $u$ con la barrera centrífuga tiene como soluciones regulares $j_\\ell(kr)$; la frontera $u(a)=0$ exige que $ka$ sea un **cero** de $j_\\ell$. El espectro se ordena comparando ceros de distintas $j_\\ell$.',
        },
        {
          kind: 'development',
          text: 'Para $\\ell$ general, la solución regular en el origen es $j_\\ell\\left(kr\\right)$ (la irregular $n_\\ell$ diverge y viola $u(0)=0$). Con $R=j_\\ell(kr)$, la frontera $R(a)=0$ exige\n$$j_\\ell\\left(ka\\right)=0\\ \\Rightarrow\\ ka=\\beta_{\\ell,q}\\ \\left(\\text{cero}\\ q\\text{-ésimo de } j_\\ell\\right)\\ \\Rightarrow\\ E_{\\ell q}=\\frac{\\hbar^{2}\\beta_{\\ell,q}^{2}}{2ma^{2}}.$$\n**Ceros clave:** $j_0(x)=\\sin x/x$ → ceros en $\\pi,2\\pi,3\\pi,\\dots$; $j_1$ → primer cero $\\beta_{1,1}\\approx4.493$; $j_2$ → $\\beta_{2,1}\\approx5.763$.\n**El orden de niveles:** comparando,\n$$\\pi^{2}\\approx9{.}87\\ \\left(\\ell=0\\right)\\ <\\ 4{.}493^{2}\\approx20{.}2\\ \\left(\\ell=1\\right)\\ <\\ 5{.}763^{2}\\approx33{.}2\\ \\left(\\ell=2\\right)\\ <\\ 2\\pi^{2}\\approx39{.}5\\ \\left(\\ell=0,q=2\\right).$$\nEl **segundo nivel** del sistema es el primero de $\\ell=1$ con $E=\\tfrac{\\hbar^2\\beta_{1,1}^2}{2ma^2}\\approx\\tfrac{20{.}2\\,\\hbar^2}{2ma^2}$ — NO el $n=2$ de $\\ell=0$ ($39{.}5$), que queda cuarto.\n**Degeneración:** $E$ no depende de $m$ (el pozo es central: la energía no ve la orientación) → cada nivel $\\ell$ trae $2\\ell+1$ estados. Segundo nivel: $\\ell=1$ → **triplemente degenerado**.',
        },
        {
          kind: 'justification',
          text: 'La degeneración $2\\ell+1$ es exactamente la de la pregunta del momento angular: $m=-\\ell,\\dots,\\ell$ sin aparecer en $E$. Y el reordenamiento de niveles ocurre porque la barrera centrífuga empuja hacia arriba los $\\ell>0$ — pero **menos** de lo que sube el siguiente escalón de $\\ell=0$: por eso $\\ell=1$ se cuela entre los dos primeros niveles $s$.',
        },
        {
          kind: 'result',
          text: '$E_{\\ell q}=\\tfrac{\\hbar^2\\beta_{\\ell,q}^2}{2ma^2}$ con $j_\\ell(\\beta)=0$. Orden: $\\ell{=}0$($1$ estado) → $\\ell{=}1$($3$) → $\\ell{=}2$($5$) → $\\ell{=}0,q{=}2$($1$). El segundo nivel: primer $\\ell=1$, degeneración 3.',
        },
        {
          kind: 'interpretation',
          text: 'En 1D el segundo nivel siempre es «$n=2$»; en 3D el orden se mezcla por la barrera centrífuga: la sorpresa que el profesor destacó en los apuntes. Físicamente: excitación «radial» (subir $q$) cuesta más que excitación «angular» (subir $\\ell$) — y cada nivel angular llega con su cortejo de $2\\ell+1$ orientaciones.',
        },
      ],
      links: [
        { label: '§4.1 · Bessel esféricas y la sorpresa del orden', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
        { label: 'TISE Lab · Assignment 4 (numérico 3D)', view: { name: 'tise' } },
      ],
    },
  ],
  commonMistakes: [
    'Usar la convención de Griffiths para los ángulos en un examen del curso: el profesor usa $\\phi$ polar y $\\theta$ azimutal.',
    'Escribir $u(0)=0$ «porque la función se anula en 0»: es **regularidad de R=u/r**, no una pared.',
    'Olvidar que $E$ no depende de $m$ (degeneración $2\\ell+1$) al contar estados.',
    'Esperar que el segundo nivel sea el $n=2$ de $\\ell=0$: la sorpresa 3D es que el $\\ell=1$ se cuela antes.',
    'Perder el factor de normalización de $R=u/r$ al verificar la norma (integrar $|u|^2dr$, no $|R|^2dr$ sin el $r^2$).',
  ],
  links: [
    { label: '§4.1 · pozo esférico completo', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
    { label: 'TISE Lab (solver numérico)', view: { name: 'tise' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 2 · Hidrógeno: números cuánticos y estructura radial
// ─────────────────────────────────────────────────────────────────────────────
const P2: ExamProblem = {
  id: 'p2',
  number: 2,
  theme: 'hydrogen',
  themeLabel: 'Átomo de hidrógeno',
  title: 'Los números cuánticos y la estructura radial del hidrógeno',
  statement:
    '**«Quantum numbers and the structure of the hydrogen wave functions.»** A partir de las funciones propias $\\Psi_{n\\ell m}=R_{n\\ell}(r)\\,Y_\\ell^{m}$ del átomo de hidrógeno, analice el estado fundamental: normalización, distribución radial de probabilidad y valores esperados, y discuta la degeneración de los niveles.',
  minutes: 40,
  lectures: 'L30 · Tarea 5 · 4.43 (ψ₃₂₁ y ⟨r⟩)',
  literals: [
    {
      id: 'a',
      prompt:
        'Enumere los tres números cuánticos del hidrógeno con sus rangos de valores permitidos, su significado físico (qué observable miden) y el origen de cada restricción. Incluya la nomenclatura de etiquetas ($s,p,d,\\dots$).',
      hints: [
        'n viene de la terminación de la serie (n = j_máx+ℓ+1); ℓ de la regularidad angular; m de la monodromía.',
        '¿Qué miden? E fija n; |L|² = ħ²ℓ(ℓ+1); L_z = ħm. Las etiquetas s,p,d corresponden a ℓ=0,1,2.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Sistematizar los números cuánticos $n,\\ell,m$: rangos, observables asociados y de dónde sale cada restricción.',
        },
        {
          kind: 'knowledge',
          text: 'La cadena de derivación del hidrógeno (terminación → $n$; regularidad angular → $\\ell$; monodromía → $m$) y el significado de $\\Psi_{n\\ell m}$ como autoestado de $\\hat H,\\hat L^2,\\hat L_z$.',
        },
        {
          kind: 'approach',
          text: 'Cada número cuántico nace de una condición física distinta de la misma derivación: se enumeran con su observable y la fuente de su rango.',
        },
        {
          kind: 'development',
          text: '- **$n=1,2,\\dots$ — principal:** fija la **energía** $E_n=-\\tfrac{13{.}6\\text{ eV}}{n^2}$. Origen: la terminación de la serie de Frobenius, $n=j_\\text{máx}+\\ell+1$ ⇒ $\\ell\\le n-1$.\n- **$\\ell=0,1,\\dots,n-1$ — azimutal:** fija $|\\vec L|$ vía $\\hat L^2Y_\\ell^m=\\hbar^2\\ell(\\ell+1)Y_\\ell^m$. Origen: la regularidad de la ecuación de Legendre.\n- **$m=-\\ell,\\dots,\\ell$ — magnético:** fija $\\hat L_zY_\\ell^m=\\hbar mY_\\ell^m$. Origen: la **monodromía** del ángulo azimutal ($m\\in\\mathbb Z$) más el techo $|m|\\le\\ell$ de la escalera angular.\n**Etiquetas:** $\\ell=0,1,2,3\\to s,p,d,f$ — así $\\psi_{100}$ es «$1s$», $\\psi_{210}$ es «$2p$» (con $m=0$).\nPara $\\hat H$ central: $[\\hat H,\\hat L^2]=[\\hat H,\\hat L_z]=0$ ⇒ $\\Psi_{n\\ell m}$ es **base común** de $\\hat H,\\hat L^2,\\hat L_z$ — tres observables compatibles que etiquetan completamente el estado.',
        },
        {
          kind: 'justification',
          text: 'El rango $\\ell\\le n-1$ no es una regla arbitraria: es la condición $j_\\text{máx}\\ge0$ de la terminación. Y $|m|\\le\\ell$ es el tope de la escalera angular: subir $m$ más allá de $\\ell$ aniquila el estado.',
        },
        {
          kind: 'result',
          text: '$n\\ge1$ (energía) · $0\\le\\ell\\le n-1$ (momento angular total) · $-\\ell\\le m\\le\\ell$ (proyección $L_z$) — con etiquetas $s,p,d,f$ para $\\ell=0,1,2,3$.',
        },
        {
          kind: 'interpretation',
          text: 'Tres números, tres historias: una cuantización por normalización ($n$), una por regularidad ($\\ell$) y una por topología ($m$ — la monodromía). Fijar $n,\\ell,m$ es fijar energía, módulo del momento angular y su orientación: la base natural para cualquier cálculo del átomo.',
        },
      ],
      links: [
        { label: '§4.2 · números cuánticos y etiquetas', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
        { label: '§4.3 · L² y L_z (por qué |m|≤ℓ)', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Escriba la función de onda del estado fundamental $\\psi_{100}$ y verifique explícitamente su normalización.',
      hints: [
        'Para 1s: n=1 fuerza ℓ=0 (y m=0) — solo queda la exponencial e^{−r/a₀} por un factor de amplitud.',
        'La integral: ∫0∞ r²e^{−2r/a₀}dr = 2!/(2/a₀)³ — y el 4π del elemento de volumen angular.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Escribir $\\psi_{100}$ con su constante de normalización y demostrar $\\int|\\psi|^2d^3r=1$ con la integral explícita.',
        },
        {
          kind: 'knowledge',
          text: 'La forma de $R_{n\\ell}$ para $n=1,\\ell=0$ ($L_0^1=1$); el elemento de volumen esférico $d^3r=r^2\\sin\\phi\\,dr\\,d\\phi\\,d\\theta$; y la integral gamma $\\int_0^\\infty r^se^{-\\alpha r}dr=s!/\\alpha^{s+1}$.',
        },
        {
          kind: 'approach',
          text: 'Con $n=1$: $\\ell=0$ (rango) y $m=0$; el Laguerre trivial $L_0^1=1$ deja $\\psi_{100}=A\\,e^{-r/a_0}$. La constante $A$ sale de la integral de normalización en esféricas.',
        },
        {
          kind: 'development',
          text: 'La función:\n$$\\psi_{100}\\left(r\\right)=A\\,e^{-r/a_0},\\qquad a_0=\\frac{4\\pi\\varepsilon_0\\hbar^{2}}{m_e e^{2}}=0{.}529\\ \\text{Å}\\ \\left(\\text{el radio de Bohr}\\right).$$\n**Normalización** (el $Y_0^0=1/\\sqrt{4\\pi}$ integra a 1 en los ángulos):\n$$\\int\\left|\\psi\\right|^{2}d^{3}r=4\\pi A^{2}\\int_{0}^{\\infty}e^{-2r/a_0}\\,r^{2}\\,dr=4\\pi A^{2}\\cdot\\frac{2!}{\\left(2/a_0\\right)^{3}}=4\\pi A^{2}\\frac{a_0^{3}}{4}=\\pi a_0^{3}A^{2}\\overset{!}{=}1$$\n$$\\Rightarrow\\ A=\\frac{1}{\\sqrt{\\pi a_0^{3}}},\\qquad \\boxed{\\,\\psi_{100}=\\frac{1}{\\sqrt{\\pi a_0^{3}}}\\,e^{-r/a_0}\\,}$$',
        },
        {
          kind: 'justification',
          text: 'El paso clave es la integral $\\int_0^\\infty r^2e^{-\\gamma r}dr=2/\\gamma^3$ (integración por partes dos veces o integral gamma). El $4\\pi$ aparece porque $\\psi_{100}$ es isótropa: la integral angular de una constante sobre la esfera.',
        },
        {
          kind: 'result',
          text: '$\\psi_{100}=\\tfrac{1}{\\sqrt{\\pi a_0^3}}e^{-r/a_0}$ — normalizada, isótropa, sin nodos.',
        },
        {
          kind: 'interpretation',
          text: 'El estado fundamental es una nube exponencial esférica con escala $a_0$: el «tamaño» del hidrógeno. En unidades atómicas del curso, $\\psi_{100}=\\tfrac{1}{\\sqrt\\pi}e^{-r}$ — el 0.529 Å queda absorbido en la unidad de longitud.',
        },
      ],
      links: [
        { label: '§4.2 · ψₙℓᵐ y normalización', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Defina la densidad de probabilidad radial $P(r)$ y calcúlela para el estado fundamental. Determine el radio más probable $r_{mp}$ donde $P(r)$ alcanza su máximo, y calcule el valor esperado $\\langle r\\rangle$ del estado fundamental.',
      usesFrom: 'la ψ₁₀₀ normalizada del literal (b)',
      hints: [
        'P(r)dr es la probabilidad de hallar la partícula en el cascarón [r, r+dr]: integra los ángulos — P(r)=4πr²|ψ|² para un estado s.',
        'Para ⟨r⟩: ∫rP(r)dr — la integral con r³e^{−2r/a₀} da 3!/(2/a₀)⁴ = 3a₀⁴/8.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir $P(r)$ del estado fundamental, hallar su máximo $r_{mp}$ y calcular $\\langle r\\rangle$ — y notar que **no coinciden**.',
        },
        {
          kind: 'knowledge',
          text: 'Probabilidad por cascarón: $P(r)\\,dr=|\\psi|^2\\,4\\pi r^2dr$; maximización de $P$; valor esperado $\\langle r\\rangle=\\int_0^\\infty rP(r)dr$.',
        },
        {
          kind: 'approach',
          text: 'La probabilidad de encontrar al electrón entre $r$ y $r+dr$ es la densidad volumétrica por el volumen del cascarón. Derivando $P$ se obtiene el máximo; integrando $rP$ el valor medio.',
        },
        {
          kind: 'development',
          text: 'La densidad radial (para el estado $s$, isótroo):\n$$P\\left(r\\right)=4\\pi r^{2}\\left|\\psi_{100}\\right|^{2}=\\frac{4}{a_0^{3}}\\,r^{2}\\,e^{-2r/a_0}.$$\n**Radio más probable:** $\\frac{dP}{dr}=\\frac{4}{a_0^3}e^{-2r/a_0}\\left[2r-\\frac{2r^{2}}{a_0}\\right]=0\\ \\Rightarrow\\ r\\left(1-\\frac{r}{a_0}\\right)=0$ ⇒\n$$r_{mp}=a_0.$$\n**Valor esperado:**\n$$\\langle r\\rangle=\\int_{0}^{\\infty}r\\,P\\left(r\\right)dr=\\frac{4}{a_0^{3}}\\int_{0}^{\\infty}r^{3}e^{-2r/a_0}dr=\\frac{4}{a_0^{3}}\\cdot\\frac{3!}{\\left(2/a_0\\right)^{4}}=\\frac{4\\cdot6\\,a_0^{4}}{16\\,a_0^{3}}=\\frac{3}{2}a_0.$$\n',
        },
        {
          kind: 'justification',
          text: 'P(r) integra los ángulos: la probabilidad por cascarón pesa cada radio por el **volumen** $4\\pi r^2dr$ — por eso $P(0)=0$ aunque $|\\psi|^2$ sea máxima en el origen: el cascarón de radio cero no tiene volumen. La integral de $r^3e^{-\\gamma r}$ es $3!/\\gamma^4$ (gamma), idéntica técnica de (b).',
        },
        {
          kind: 'result',
          text: '$$P\\left(r\\right)=\\tfrac{4}{a_0^3}r^{2}e^{-2r/a_0},\\qquad r_{mp}=a_0,\\qquad \\langle r\\rangle=\\tfrac{3}{2}a_0.$$\n',
        },
        {
          kind: 'interpretation',
          text: 'Tres radios distintos para el mismo estado: $a_0$ (más probable), $1.5a_0$ (media) y $a_0$ «de Bohr». La distribución es asimétrica — la media cae a la derecha del máximo. Para estados excitados $\\langle r\\rangle_{n\\ell}=\\tfrac12[3n^2-\\ell(\\ell+1)]a_0$ (la fórmula que usó la tarea 4.43 con $\\psi_{321}$: $\\langle r\\rangle=12{.}5\\,a_0$).',
        },
      ],
      links: [
        { label: '§4.2 · P(r)=r²|R|² y los dos «radios»', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
        { label: 'Tarea 5 · 4.43 (⟨r⟩ de ψ₃₂₁)', view: { name: 'tarea5-problem', problemId: 't5-3' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Calcule la degeneración del nivel $n$ del hidrógeno, identifique sus dos orígenes distintos y verifique el conteo para $n=1,2,3$. Comente además qué observable NO determina la energía y por qué eso produce degeneración.',
      hints: [
        'Para cada n: ℓ=0…n−1, y cada ℓ trae 2ℓ+1 valores de m. Suma: Σℓ=0^{n−1}(2ℓ+1).',
        'Dos regalos: la simetría rotacional (m) y la «accidental» del coulombiano (ℓ). El segundo no lo da cualquier V(r).',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar los estados con la misma energía en el nivel $n$ y separar la degeneración estructural (rotacional) de la accidental (coulombiana).',
        },
        {
          kind: 'knowledge',
          text: 'El conteo $\\sum_{\\ell=0}^{n-1}(2\\ell+1)=n^2$ y el hecho de que $E_n$ depende solo de $n$ — ni de $\\ell$ ni de $m$.',
        },
        {
          kind: 'approach',
          text: 'Contar los pares $(\\ell,m)$ permitidos para cada $n$; después explicar las dos fuentes: $E$ insensible a $m$ (simetría) e insensible a $\\ell$ (regalo coulombiano).',
        },
        {
          kind: 'development',
          text: 'Para $n$ fijo: $\\ell=0,1,\\dots,n-1$ y $m=-\\ell,\\dots,\\ell$:\n$$g\\left(n\\right)=\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=2\\frac{\\left(n-1\\right)n}{2}+n=n^{2}.$$\n**Verificación:** $n=1$: solo $(0,0)$ → 1 ✓ · $n=2$: $(0,0),(1,-1),(1,0),(1,1)$ → 4 ✓ · $n=3$: $\\ell=0,1,2$ → $1+3+5=9$ ✓.\n**Los dos orígenes:**\n1. **Rotacional:** $E$ no depende de $m$ — el coulombiano es invariante bajo rotaciones: ninguna orientación de $\\vec L$ puede cambiar la energía. Esto lo produce cualquier potencial central (degeneración $2\\ell+1$).\n2. **Accidental:** $E$ tampoco depende de $\\ell$ — exclusivo del coulombiano $1/r$ (relacionado con la simetría oculta del problema de Runge–Lenz). El pozo esférico NO la tiene: sus niveles $\\ell$ distintos van a energías distintas (literal de la pregunta 1).',
        },
        {
          kind: 'justification',
          text: 'La insensibilidad a $m$ es matemática: la ecuación radial contiene $\\ell$ pero nunca $m$. La insensibilidad a $\\ell$ es la parte milagrosa: en la recursión, el corte $\\rho_0=2n$ mezcla $j_\\text{máx}$ y $\\ell$ de forma que $n$ absorbe a ambos — y $E$ solo ve a $n$.',
        },
        {
          kind: 'result',
          text: '$g(n)=n^2$ estados por nivel: 1, 4, 9, 16… (sin espín; con espín del electrón: $2n^2$).',
        },
        {
          kind: 'interpretation',
          text: 'La degeneración $n^2$ es la firma de que el hidrógeno es más simétrico que «un potencial central cualquiera». Comparado con el pozo esférico (donde la escalera $\\ell$ abre huecos de energía), el coulombiano apila todos los $\\ell\\le n-1$ en el mismo nivel: por eso el espectro es tan simple — solo $n$ manda.',
        },
      ],
      links: [
        { label: '§4.2 · la degeneración accidental n²', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
        { label: 'Tarea 5 · 4.43 (estructura de estados)', view: { name: 'tarea5-problem', problemId: 't5-3' } },
      ],
    },
  ],
  commonMistakes: [
    'Confundir $r_{mp}$ (máximo de $P$) con $\\langle r\\rangle$: para el 1s valen $a_0$ y $\\tfrac32a_0$ — y **ninguno** es «el radio de la órbita».',
    'Olvidar el $r^2$ del cascarón: usar $|\\psi|^2$ como «densidad radial» directamente (la densidad es máxima en 0, pero el **cascarón** de radio 0 no existe).',
    'Olvidar el $4\\pi$ (o el $\\int|Y|^2=1$ equivalente) al normalizar estados $s$.',
    'Contar la degeneración como $2\\ell+1$ olvidando sumar sobre $\\ell$: el conteo completo es $\\sum(2\\ell+1)=n^2$.',
    'Decir que $\\ell\\le n-1$ «es una regla»: es la condición $j_\\text{máx}\\ge0$ de la terminación de la serie.',
  ],
  links: [
    { label: '§4.2 · hidrógeno (números cuánticos y radios)', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
    { label: 'Tarea 5 · 4.43 (hermano de esta pregunta)', view: { name: 'tarea5-problem', problemId: 't5-3' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 3 · Partículas idénticas: conteo y construcción explícita
// ─────────────────────────────────────────────────────────────────────────────
const P3: ExamProblem = {
  id: 'p3',
  number: 3,
  theme: 'identical',
  themeLabel: 'Partículas idénticas',
  title: 'Tres partículas, tres estados: contar y construir',
  statement:
    '**«Three identical particles in three states.»** Tres partículas pueden ocupar tres estados de una partícula $\\psi_a,\\psi_b,\\psi_c$ (ortonormales). Cuente y construya los estados totales permitidos para partículas distinguibles, bosones y fermiones.',
  minutes: 40,
  lectures: 'L40 · L42 · L43 · Assignment 6 (5.29)',
  literals: [
    {
      id: 'a',
      prompt:
        'Para partículas DISTINGUIBLES, determine cuántos estados totales de tres partículas existen y describa la base. Argumente el conteo con el principio de conteo elemental.',
      hints: [
        'Cada partícula elige independientemente uno de 3 estados: 3×3×3.',
        'Cada elección es un producto etiquetado ψ_{i}(x₁)ψ_{j}(x₂)ψ_{k}(x₃) — 27 productos ortogonales.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar los estados de tres partículas distinguibles en tres estados de una partícula y describir la base de productos etiquetados.',
        },
        {
          kind: 'knowledge',
          text: 'El principio multiplicativo del conteo y el espacio de estados como producto tensorial de tres factores etiquetados.',
        },
        {
          kind: 'approach',
          text: 'Cada partícula (1, 2, 3 — etiquetas medibles) elige con total independencia uno de los tres estados: el conteo es el producto de las opciones.',
        },
        {
          kind: 'development',
          text: 'La partícula 1 puede estar en $a$, $b$ o $c$ (3 opciones); la partícula 2, otras 3; la 3, otras 3. Total:\n$$3\\times3\\times3=3^{3}=27\\ \\text{estados}.$$\nLa base explícita son los productos etiquetados\n$$\\Psi_{ijk}=\\psi_{i}\\left(x_{1}\\right)\\psi_{j}\\left(x_{2}\\right)\\psi_{k}\\left(x_{3}\\right),\\qquad i,j,k\\in\\left\\{a,b,c\\right\\},$$\ncon por ejemplo $\\Psi_{aba}=\\psi_a(x_1)\\psi_b(x_2)\\psi_a(x_3)$ — y las repeticiones son legales: las etiquetas 1 y 3 pueden «coincidir» en el mismo estado porque son partículas **distintas**.',
        },
        {
          kind: 'justification',
          text: 'El conteo $3^3$ es exactamente el principio de conteo: elecciones independientes se multiplican. La independencia existe porque el observable «etiqueta» es medible — con repeticiones permitidas.',
        },
        {
          kind: 'result',
          text: '$27$ estados distinguibles: $\\Psi_{ijk}=\\psi_i(x_1)\\psi_j(x_2)\\psi_k(x_3)$, con $i,j,k$ libres.',
        },
        {
          kind: 'interpretation',
          text: 'Es el punto de control: sin simetrización el conteo es puro álgebra. La comparación llegará con los otros dos casos: cuánto **encoge** el espacio cuando las etiquetas dejan de ser observables.',
        },
      ],
      links: [
        { label: 'Assignment 6 · 5.29 (conteo 27/10/1)', view: { name: 'tarea6-problem', problemId: 't6-2' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Para BOSONES idénticos, determine cuántos estados totales existen y construya explícitamente el estado simétrico normalizado en el que dos partículas ocupan $\\psi_a$ y una ocupa $\\psi_b$.',
      hints: [
        'Bosones: todos en el mismo multiestado — el conteo es «combinaciones con repetición»: repartir 3 partículas en 3 casillas, C(3+3−1,3).',
        'Para (2a, 1b): las permutaciones distintas de la terna (a,a,b) son 3 — promedia con 1/√3.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar los estados bosónicos (combinaciones con repetición) y construir la combinación simétrica $(2a,1b)$ normalizada.',
        },
        {
          kind: 'knowledge',
          text: 'El requisito $\\hat P_{ij}\\Psi=+\\Psi$ para **cada** par; el conteo de multisets (barras y estrellas); y la construcción de la combinación totalmente simétrica.',
        },
        {
          kind: 'approach',
          text: 'Un estado bosónico es totalmente simétrico bajo **cualquier** intercambio: queda caracterizado por las **ocupaciones** $(n_a,n_b,n_c)$ con $n_a+n_b+n_c=3$ — el orden no existe. El conteo es repartir 3 partículas idénticas entre 3 niveles.',
        },
        {
          kind: 'development',
          text: '**Conteo:** el número de ternas no negativas $\\left(n_a,n_b,n_c\\right)$ con suma 3:\n$$\\binom{3+3-1}{3}=\\binom{5}{3}=10\\ \\text{estados bosónicos}.$$\n**Construcción $(2a,1b)$:** las permutaciones distintas de la terna $(a,a,b)$ son 3 (la partícula $b$ puede ser cualquiera de las tres). El estado simétrico es el promedio normalizado:\n$$\\Psi_{aab}^{\\left(+\\right)}=\\frac{1}{\\sqrt{3}}\\Big[\\psi_{a}\\left(x_{1}\\right)\\psi_{a}\\left(x_{2}\\right)\\psi_{b}\\left(x_{3}\\right)+\\psi_{a}\\left(x_{1}\\right)\\psi_{b}\\left(x_{2}\\right)\\psi_{a}\\left(x_{3}\\right)+\\psi_{b}\\left(x_{1}\\right)\\psi_{a}\\left(x_{2}\\right)\\psi_{a}\\left(x_{3}\\right)\\Big].$$\n**Normalización:** cada término es un producto ortonormal a los demás (difieren en qué partícula lleva $b$): $\\|\\Psi\\|^2=\\tfrac13(1+1+1)=1$ ✓.\n**Simetría:** intercambiar $x_1\\leftrightarrow x_2$ reordena los términos — la suma queda igual: $\\hat P_{12}\\Psi^{(+)}=+\\Psi^{(+)}$ ✓ (y análogo para cada par).',
        },
        {
          kind: 'justification',
          text: 'El estado simétrico es el **promedio de todas las permutaciones** del patrón de ocupación — y solo las permutaciones **distintas** entran a la suma (los términos repetidos por la igualdad $a=a$ ya están contados una vez). El factor $1/\\sqrt{3}$ es la raíz del número de términos ortonormales.',
        },
        {
          kind: 'result',
          text: 'Bosones: $10$ estados. El patrón $(2a,1b)$: $\\Psi^{(+)}=\\tfrac{1}{\\sqrt3}\\left[aab+aba+baa\\right]$ (términos etiquetados por partícula).',
        },
        {
          kind: 'interpretation',
          text: 'El espacio bosónico «cae» de 27 a 10: la simetría colapsa las permutaciones al mismo estado físico. Los bosones son **sociables**: tres en el MISMO estado ($aaa$) es perfectamente legal — el láser vive de eso.',
        },
      ],
      links: [
        { label: '§5.1.1 · bosones y fermiones (conteo)', view: { name: 'ch5-topic', topicId: 'ch5-52' } },
        { label: 'Assignment 6 · 5.29b (el mismo conteo)', view: { name: 'tarea6-problem', problemId: 't6-2' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Para FERMIONES idénticos, determine cuántos estados existen y construya el estado permitido en términos de un determinante (determinante de Slater). Verifique la antisimetría y el principio de Pauli directamente sobre el determinante.',
      hints: [
        'Fermiones: sin repeticiones — 3 partículas distintas en 3 estados: C(3,3) = 1.',
        'El determinante 3×3 con filas ψa,ψb,ψc y columnas x₁,x₂,x₃: el factor es 1/√6. Intercambiar dos columnas cambia el signo — eso ES la antisimetría.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar los estados fermiónicos (sin repetición) y construir el antisimétrico total como determinante de Slater, verificando antisimetría y Pauli sobre él.',
        },
        {
          kind: 'knowledge',
          text: 'El requisito $\\hat P_{ij}\\Psi=-\\Psi$; el conteo de combinaciones sin repetición $\\binom{3}{3}$; y las propiedades del determinante (cambio de signo al permutar columnas; fila repetida → 0).',
        },
        {
          kind: 'approach',
          text: 'Tres fermiones en tres estados de una partícula: cada estado puede usarse máximo una vez. La única asignación es $\\{a,b,c\\}$ — y el estado es la combinación antisimétrica total, que el determinante construye de una vez.',
        },
        {
          kind: 'development',
          text: '**Conteo:** asignaciones inyectivas de 3 partículas en 3 estados: $\\binom{3}{3}=1$ — un solo patrón de ocupación $(1,1,1)$.\n**El determinante de Slater:**\n$$\\Psi^{\\left(-\\right)}=\\frac{1}{\\sqrt{6}}\\begin{vmatrix}\\psi_{a}\\left(x_{1}\\right)&\\psi_{a}\\left(x_{2}\\right)&\\psi_{a}\\left(x_{3}\\right)\\\\\\psi_{b}\\left(x_{1}\\right)&\\psi_{b}\\left(x_{2}\\right)&\\psi_{b}\\left(x_{3}\\right)\\\\\\psi_{c}\\left(x_{1}\\right)&\\psi_{c}\\left(x_{2}\\right)&\\psi_{c}\\left(x_{3}\\right)\\end{vmatrix}$$\n= $\\tfrac{1}{\\sqrt{6}}$ por la suma con signo de las $3!=6$ permutaciones de $abc$.\n**Antisimetría:** intercambiar dos **columnas** ($x_1\\leftrightarrow x_2$) es una permutación de columnas → el determinante cambia de signo: $\\Psi(x_2,x_1,x_3)=-\\Psi(x_1,x_2,x_3)$ ✓ — la antisimetría es una propiedad algebraica del determinante, gratis.\n**Pauli:** si dos estados coincidieran ($\\psi_a=\\psi_b$), dos **filas** serían iguales → determinante nulo: el estado no existe. El determinante ES la regla de Pauli en versión operatoria.\n**Normalización:** las 6 permutaciones de estados ortonormales son mutuamente ortogonales: $\\|\\Psi\\|^2=\\tfrac{1}{6}\\cdot6=1$ ✓.',
        },
        {
          kind: 'justification',
          text: 'La correspondencia determinante↔antisimetría es exacta: la teoría de determinantes fue **diseñada** para ser alternada bajo permutaciones. El $1/\\sqrt{6}=1/\\sqrt{3!}$ generaliza el $1/\\sqrt2$ del caso de dos partículas — siempre $N!$ permutaciones.',
        },
        {
          kind: 'result',
          text: 'Fermiones: $1$ estado — el Slater $\\tfrac{1}{\\sqrt{3!}}\\det[\\psi_{i}(x_{j})]$, antisimétrico por construcción, con repetición de filas prohibida (Pauli).',
        },
        {
          kind: 'interpretation',
          text: 'El contraste completo: $27$ (etiquetas medibles) → $10$ (simetría) → $1$ (antisimetría total). La antisimetría es la restricción más violenta: con 3 fermiones y 3 estados de una partícula, el estado del sistema queda **únicamente determinado** — sin ninguna libertad estadística. Es la rigidez de la materia de Fermi.',
        },
      ],
      links: [
        { label: '§5.1.1 · el determinante como regla de Pauli', view: { name: 'ch5-topic', topicId: 'ch5-52' } },
        { label: 'Assignment 6 · 5.29c (el mismo conteo)', view: { name: 'tarea6-problem', problemId: 't6-2' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Aplique lo anterior a dos partículas en el pozo infinito unidimensional: escriba las energías $E_{nn\'}$ para partículas distinguibles, y determine el estado base y su energía para (i) dos fermiones sin espín y (ii) dos electrones de espín $\\tfrac12$. Comente la degeneración que aparece.',
      hints: [
        'E_n = n²E₁ del pozo de §2.2, no interactuantes: E_{nn\'} = (n²+n\'²)E₁.',
        'Fermiones sin espín: el nivel n=n\']=1 está prohibido (¡la resta se anula!) → hay que subir al (1,2). Electrones con espín: ↑ y ↓ son estados distintos → ambos caben en n=1... si el espín compensa la simetría.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Trasladar la maquinaria de simetrización al pozo de §2.2: espectro $E_{nn\'}$, y el estado base para fermiones sin espín y para electrones con espín — con la degeneración de cada caso.',
        },
        {
          kind: 'knowledge',
          text: 'El pozo infinito 1D ($\\psi_n,\\ E_n=n^2E_1$); las construcciones $\\Psi_\\pm$ de los literales previos aplicadas a índices $n,n\'$; y la regla espín⊗espacio: la antisimetría es del estado TOTAL.',
        },
        {
          kind: 'approach',
          text: 'Partículas no interactuantes: la energía es aditiva, $E_{nn\'}=(n^2+n\'^2)E_1$ — la estadística no cambia el espectro, cambia **qué estados existen**. Para el estado base se pregunta cuál es la configuración de más baja energía compatible con la simetría exigida.',
        },
        {
          kind: 'development',
          text: '**Distinguibles:** $\\Psi_{nn\'}=\\psi_n(x_1)\\psi_{n\'}(x_2)$ con\n$$E_{nn\'}=\\left(n^{2}+n\'^{2}\\right)E_{1}.$$\n**Fermiones sin espín:** la antisimétrica\n$$\\Psi_{nn\'}^{\\left(-\\right)}=\\frac{\\psi_{n}\\left(x_{1}\\right)\\psi_{n\'}\\left(x_{2}\\right)-\\psi_{n\'}\\left(x_{1}\\right)\\psi_{n}\\left(x_{2}\\right)}{\\sqrt2}$$\nse anula para $n=n\'$: el nivel $E_{11}=2E_1$ está **prohibido** ($\\Psi_{11}\\equiv0$). El estado base es entonces $(1,2)$:\n$$E_{12}=\\left(1+4\\right)E_1=5E_1,\\qquad \\Psi_{12}^{(-)}=-\\Psi_{21}^{(-)}$$\n— «degenerado» en la etiqueta, pero $\\Psi_{21}=-\\Psi_{12}$ es el mismo estado físico (signo global): hay **un** estado base con $5E_1$.\n**Electrones con espín $\\tfrac12$:** el requisito de antisimetría alcanza al estado total $\\Psi(x_1,x_2)\\chi(s_1,s_2)$. Con ambos en $n=1$ la parte espacial $\\psi_1(x_1)\\psi_1(x_2)$ es **simétrica** → el espín debe ser el singlete antisimétrico $|00\\rangle$. El estado base regresa a\n$$E_{\\text{base}}=2E_1,\\qquad \\Psi_{\\text{tot}}=\\psi_{1}\\left(x_{1}\\right)\\psi_{1}\\left(x_{2}\\right)\\otimes\\frac{\\left|\\uparrow\\downarrow\\right\\rangle-\\left|\\downarrow\\uparrow\\right\\rangle}{\\sqrt{2}}$$\n— «solo ↑ y ↓ comparten nivel». El trío de estados excitado $(1,2)$ del pozo, en cambio, combina con las cuatro opciones de espín: espacial antisimétrica (triplete) o simétrica (singlete).',
        },
        {
          kind: 'justification',
          text: 'La prohibición $\\Psi_{11}=0$ es aritmética: la resta de términos idénticos. El regreso a $2E_1$ para electrones no viola Pauli: $\\uparrow$ y $\\downarrow$ son estados de una partícula **distintos** — dos electrones en $n=1$↑ y $n=1$↓ difieren en el estado completo. La antisimetría la carga el factor de espín.',
        },
        {
          kind: 'result',
          text: '$E_{nn\'}=(n^2+n\'^2)E_1$ para todos. Fermiones sin espín: base $5E_1$ (estado único, $\\Psi_{12}$). Electrones: base $2E_1$ con espín singlete; el nivel $(1,2)$ se combina con espacial±×espín∓.',
        },
        {
          kind: 'interpretation',
          text: 'La «misma» configuración de partículas da bases distintos según la estadística: $2E_1$ (etiquetas), $2E_1$ (bosones), $5E_1$ (fermiones sin espín), $2E_1$ (electrones con espín apareados). El ejemplo del pozo es el laboratorio donde las tres estadísticas se ven con números de §2.2 — y es el esqueleto del conteo 27/10/1 de los literales anteriores.',
        },
      ],
      links: [
        { label: '§5.1.2 · pozo a dos partículas y 5E₁', view: { name: 'ch5-topic', topicId: 'ch5-53' } },
        { label: '§5.2 · espín⊗espacio (por qué 2E₁)', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
      ],
    },
  ],
  commonMistakes: [
    'Confundir los conteos: distinguibles $3^3=27$, bosones combinaciones **con** repetición $\\binom{5}{3}=10$, fermiones **sin** repetición $\\binom{3}{3}=1$.',
    'En el Slater: olvidar el $1/\\sqrt{N!}$ (para 3 partículas, $1/\\sqrt6$) — o poner $1/\\sqrt{3}$.',
    'Pensar que «degenerado $E_{12}=E_{21}$» son dos estados: $\\Psi_{21}=-\\Psi_{12}$ es un signo global — un solo estado físico.',
    'Aplicar Pauli a la parte espacial sola: para electrones, la antisimetría es del total (por eso $2E_1$ con singlete es legal).',
    'Construir el simétrico de $(a,a,b)$ con 6 términos: solo hay **3 permutaciones distintas** — las repeticiones no generan términos nuevos.',
  ],
  links: [
    { label: 'Assignment 6 · 5.29 (conteo 27/10/1)', view: { name: 'tarea6-problem', problemId: 't6-2' } },
    { label: '§5.1.2 · pozo a dos partículas', view: { name: 'ch5-topic', topicId: 'ch5-53' } },
  ],
}

export const VERSION_2: MockExamVersion = {
  id: 'v2',
  label: 'Versión 2',
  subtitle: 'El otro modelo 3D de los apuntes, la estructura radial del hidrógeno y el arte de contar estados',
  focus: [
    'P1: el pozo esférico infinito: separación, caso ℓ=0 y la sorpresa del orden de niveles con Bessel.',
    'P2: hidrógeno sin re-derivar: números cuánticos, ψ₁₀₀, P(r), r_mp vs ⟨r⟩ y la degeneración n².',
    'P3: conteo y construcción: 27/10/1, el determinante de Slater y el pozo a dos partículas (5E₁).',
  ],
  problems: [P1, P2, P3],
}
