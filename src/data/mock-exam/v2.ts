// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO ESCRITO · VERSIÓN 2
// ════════════════════════════════════════════════════════════════════════════
// P1 · El pozo esférico infinito (el otro modelo 3D de los apuntes, L27/L28)
// P2 · Hidrógeno: números cuánticos, ψ₁₀₀, probabilidad radial y ⟨r⟩
// P3 · Partículas idénticas: conteo y construcción (27/10/1, Slater, 5E₁)
//
// Estilo de esta versión: NINGÚN paso «al aire». Cada ecuación viene precedida
// de la manipulación que la produce y seguida de su porqué. El bloque «result»
// es una RESPUESTA en caja (\boxed{}) que se distingue del resto.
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
          text: 'Plantear la TISE del pozo esférico, justificar el ansatz de separación (con la ecuación dividida explícita) y fijar las condiciones de frontera (física y de regularidad).',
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
          text: '**Paso 1 — La TISE dentro de la esfera** ($V=0$, $r<a$):\n$$-\\frac{\\hbar^{2}}{2m}\\nabla^{2}\\psi=E\\psi,$$\ncon el laplaciano esférico\n$$\\nabla^{2}=\\frac{1}{r^{2}}\\frac{\\partial}{\\partial r}\\!\\left(r^{2}\\frac{\\partial}{\\partial r}\\right)+\\underbrace{\\frac{1}{r^{2}\\sin\\phi}\\frac{\\partial}{\\partial\\phi}\\!\\left(\\sin\\phi\\frac{\\partial}{\\partial\\phi}\\right)+\\frac{1}{r^{2}\\sin^{2}\\phi}\\frac{\\partial^{2}}{\\partial\\theta^{2}}}_{\\text{bloque angular}}.$$\n**Paso 2 — Insertar $\\psi=RY$ y dividir.** Las derivadas de $R$ no tocan a $Y$ (variables distintas: $r$ de un lado, $\\phi,\\theta$ del otro) y $V=0$ no acopla nada. Se divide entre $RY$ y se multiplica por $r^{2}$:\n$$\\underbrace{\\frac{1}{R}\\frac{d}{dr}\\!\\left(r^{2}\\frac{dR}{dr}\\right)+\\frac{2mE}{\\hbar^{2}}r^{2}}_{\\text{depende SOLO de }r}=\\underbrace{-\\frac{1}{Y}\\left[\\frac{1}{\\sin\\phi}\\frac{\\partial}{\\partial\\phi}\\!\\left(\\sin\\phi\\frac{\\partial Y}{\\partial\\phi}\\right)+\\frac{1}{\\sin^{2}\\phi}\\frac{\\partial^{2}Y}{\\partial\\theta^{2}}\\right]}_{\\text{depende SOLO de los ángulos}}.$$\n¿Por qué ambos lados deben ser constantes? La igualdad vale para todo $(r,\\text{ángulos})$. El lado izquierdo no cambia si giras los ángulos; el derecho no cambia si mueves $r$. Si movieras solo $r$, la izquierda cambiaría y la derecha no: la única forma de sostener la igualdad es que **ambos** valgan la misma constante (que llamaremos $\\ell(\\ell+1)$ — el literal b muestra por qué ese nombre).\n**Paso 3 — Las condiciones de frontera.** (i) **Pared dura:** para $r\\ge a$ el potencial es infinito y la solución allí es $\\psi\\equiv0$; como $\\psi$ debe ser continua, $R(a)=0$. (ii) **Regularidad en el origen:** $R$ (y $\\psi$) debe ser finita en $r=0$ — no hay física especial en el centro, solo coordenadas; que se traducirá en $u(0)=0$ con $u=rR$.',
        },
        {
          kind: 'justification',
          text: 'La separación es posible porque $V=V(r)$ **no acopla** $r$ con los ángulos: el laplaciano ya viene organizado en bloque radial + bloque angular. Es el mismo «Separability Ansatz» del hidrógeno y de todo potencial central: la simetría de la esfera manda. La frontera $R(a)=0$ es continuidad de la función de onda (el teorema lo exige aun cuando $V$ salta a infinito); la regularidad en 0 excluye soluciones que «explotan» donde no hay fuente física.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,-\\frac{\\hbar^{2}}{2m}\\nabla^{2}\\psi=E\\psi\\ \\left(r<a\\right),\\qquad \\psi=R\\left(r\\right)Y\\left(\\phi,\\theta\\right),\\ \\ \\text{bloques} \\to \\ \\text{constante }\\ell\\left(\\ell+1\\right)\\,}$$\n$$\\boxed{\\,R\\left(a\\right)=0\\ \\text{(pared dura)},\\qquad R\\ \\text{finita en }r=0\\ \\text{(regularidad)}\\,}$$',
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
          text: 'Fijar $m\\in\\mathbb Z$ (monodromía), reconocer $Y_\\ell^m$ (y de dónde sale $\\ell(\\ell+1)$), y reducir la radial a una EDO 1D para $u$ con la barrera centrífuga — con la sustitución $u=rR$ mostrada.',
        },
        {
          kind: 'knowledge',
          text: 'Univocidad de la función de onda; ecuación de Legendre y armónicos esféricos; el cambio $u=rR$.',
        },
        {
          kind: 'approach',
          text: 'La parte azimutal $e^{im\\theta}$ se cuantiza ANTES de saber nada del potencial — la primera cuantización del curso. El bloque angular resultará ser la ecuación de Legendre: sus soluciones regulares fijan $\\lambda=\\ell(\\ell+1)$. Con eso, la radial en $u$ (sustitución explícita).',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Monodromía del azimutal.** La parte azimutal satisface $\\tfrac{d^{2}\\Theta}{d\\theta^{2}}=-m^{2}\\Theta$ (se separa primero: el bloque angular contiene $\\theta$ y $\\phi$ por separado), con soluciones $e^{\\pm im\\theta}$. La función de onda debe ser **unívoca**: $(\\theta+2\\pi)$ y $\\theta$ describen el mismo punto físico, luego el mismo valor:\n$$e^{im\\left(\\theta+2\\pi\\right)}=e^{im\\theta}\\ \\Longrightarrow\\ e^{i2\\pi m}=1\\ \\Longrightarrow\\ m\\in\\mathbb{Z}.$$\n**Paso 2 — El bloque polar y $\\lambda=\\ell(\\ell+1)$.** Con $m$ fijo, la parte polar resuelve la ecuación de Legendre asociada con el parámetro $\\lambda$ (la constante del literal a). Sus soluciones **regulares en los polos** $\\phi=0,\\pi$ existen solo si la serie de Frobenius de esa ecuación **corta** — y el corte ocurre exactamente en\n$$\\lambda=\\ell\\left(\\ell+1\\right),\\qquad \\ell=0,1,2,\\dots,\\qquad \\left|m\\right|\\le\\ell,$$\n(sin corte, $\\Theta$ diverge en un polo — el mismo mecanismo de terminación que cuantizará el hidrógeno; y $|m|\\le\\ell$ porque el polinomio de Legendre asociado $P_\\ell^{m}$ exige $\\ell\\ge|m|$ para existir). El bloque angular completo son los armónicos $Y_\\ell^{m}$, ortonormales — **los mismos para cualquier potencial central**.\n**Paso 3 — La radial con $u=rR$ (sustitución explícita).** Con $R=u/r$: $R\'=\\tfrac{u\'}{r}-\\tfrac{u}{r^{2}}$, luego $r^{2}R\'=ru\'-u$, y derivando: $\\tfrac{d}{dr}(r^{2}R\')=u\'+ru\'\'-u\'=ru\'\'$. El término radial del laplaciano se reduce a $\\tfrac{u\'\'}{r}$. La ecuación del literal (a) con el valor angular $\\ell(\\ell+1)$, multiplicada por $r$:\n$$-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}u}{dr^{2}}+\\frac{\\hbar^{2}\\ell\\left(\\ell+1\\right)}{2mr^{2}}u=Eu\\qquad\\left(0<r<a\\right).$$\nO, multiplicando por $-\\tfrac{2m}{\\hbar^{2}}$ y definiendo $k^{2}\\equiv\\tfrac{2mE}{\\hbar^{2}}$:\n$$\\frac{d^{2}u}{dr^{2}}+\\left[k^{2}-\\frac{\\ell\\left(\\ell+1\\right)}{r^{2}}\\right]u=0.$$\nEl término $\\tfrac{\\hbar^{2}\\ell(\\ell+1)}{2mr^{2}}$ es la **barrera centrífuga**: estaba escondido en el laplaciano angular; en la ecuación de $u$ se lee como potencial extra que crece cerca del centro. Con las fronteras $u(0)=0$ (regularidad de $R=u/r$) y $u(a)=0$ (pared).',
        },
        {
          kind: 'justification',
          text: 'La univocidad no es opcional: dar una vuelta y volver al mismo punto físico debe devolver el mismo valor de la función. El paso $\\ell=0,1,\\dots$ (entero) también viene de regularidad: la serie polar corta solo para $\\lambda=\\ell(\\ell+1)$ — por eso el momento angular **orbital** es entero (el semi-entero queda reservado al espín, que no tiene función de onda en el espacio). La sustitución $u=rR$ es legal porque solo reescribe la función (biyección entre $R$ finita y $u$ con $u(0)=0$) y su fruto es que la ecuación quede 1D estándar: exactamente la forma de las de §2.2.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,m\\in\\mathbb{Z}\\ \\text{(monodromía)},\\qquad \\lambda=\\ell\\left(\\ell+1\\right),\\ \\ \\ell=0,1,2,\\dots,\\ |m|\\le\\ell\\,}$$\n$$\\boxed{\\,\\frac{d^{2}u}{dr^{2}}+\\left[k^{2}-\\frac{\\ell\\left(\\ell+1\\right)}{r^{2}}\\right]u=0,\\qquad u\\left(0\\right)=u\\left(a\\right)=0,\\qquad k^{2}=\\tfrac{2mE}{\\hbar^{2}}\\,}$$\nPotencial efectivo de $u$: $V_{ef}=\\tfrac{\\hbar^{2}\\ell(\\ell+1)}{2mr^{2}}$ (barrera centrífuga; el coulombiano no está — dentro de la esfera es $V=0$).',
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
          text: 'Resolver explícitamente el sector $\\ell=0$: EDO de la partícula libre para $u$, dos fronteras (cada una aplicada y justificada), espectro; y reconocer su gemelo 1D del capítulo 2.',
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
          text: '**Paso 1 — La ecuación con $\\ell=0$.** La barrera desaparece ($\\ell(\\ell+1)=0$):\n$$\\frac{d^{2}u}{dr^{2}}=-k^{2}u,\\qquad k^{2}\\equiv\\frac{2mE}{\\hbar^{2}},\\qquad 0<r<a.$$\n**Paso 2 — Solución general y frontera en el origen.** $u=A\\sin\\left(kr\\right)+B\\cos\\left(kr\\right)$. La condición $u(0)=0$ exige $B=0$ — porque $\\sin(0)=0$ y $\\cos(0)=1$: evaluar en $r=0$ da $B=0$ de inmediato. Queda $u=A\\sin(kr)$.\n**Paso 3 — La pared y la cuantización.** $u(a)=0$:\n$$\\sin\\left(ka\\right)=0\\ \\Longrightarrow\\ ka=n\\pi,\\qquad n=1,2,3,\\dots$$\n(el $n=0$ se descarta: daría $u\\equiv0$ — la función nula no es estado — y $n$ negativo solo cambia el signo global de $u$, el mismo estado físico).\n**Paso 4 — Las energías.** De $k=\\tfrac{n\\pi}{a}$ y $k^{2}=\\tfrac{2mE}{\\hbar^{2}}$:\n$$E_{n,\\ell=0}=\\frac{\\hbar^{2}k^{2}}{2m}=\\frac{n^{2}\\pi^{2}\\hbar^{2}}{2ma^{2}}.$$\n**Paso 5 — La función completa.** $u_n=A\\sin\\left(\\tfrac{n\\pi r}{a}\\right)$ y $R_n=\\tfrac{u}{r}=\\tfrac{\\sin\\left(n\\pi r/a\\right)}{r}$ — finita en 0 porque $\\tfrac{\\sin x}{x}\\to1$ (límite estándar: con $x=\\tfrac{n\\pi r}{a}\\to0$ cuando $r\\to0$, $R_n\\to\\tfrac{n\\pi}{a}$, un número). El estado 3D: $\\psi_{n00}=R_n\\,Y_0^{0}$ con $Y_0^{0}=\\tfrac{1}{\\sqrt{4\\pi}}$ — estados **esféricos** ($s$).\n**Paso 6 — El reconocimiento.** Ecuación $u\'\'+k^{2}u=0$ en $(0,a)$ con $u(0)=u(a)=0$: es **exactamente** el pozo infinito 1D de anchura $a$ de §2.2 (con $L\\to a$) — mismas matemáticas, mismo espectro $n^2$.',
        },
        {
          kind: 'justification',
          text: 'Cada frontera hizo su trabajo por una razón distinta: $u(0)=0$ no es una pared — es la regularidad de $R=u/r$ (literal a); $u(a)=0$ sí es la pared dura. Entre ambas, el intervalo $[0,a]$ quedó acotado a lo §2.2: de ahí el espectro $n^2$. El descarte del $n=0$ y de los negativos también tiene su porqué (estado nulo; signo global).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{n,\\ell=0}=\\frac{n^{2}\\pi^{2}\\hbar^{2}}{2ma^{2}},\\qquad n=1,2,3,\\dots\\,}$$\n$$\\boxed{\\,u_{n}\\propto\\sin\\!\\left(\\frac{n\\pi r}{a}\\right),\\qquad \\psi_{n00}=R_{n}\\left(r\\right)Y_{0}^{0}\\ \\text{— el pozo infinito 1D (§2.2) disfrazado}\\,}$$',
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
          text: 'La ecuación de $u$ con la barrera centrífuga tiene como soluciones regulares $j_\\ell(kr)$; la frontera $u(a)=0$ exige que $ka$ sea un **cero** de $j_\\ell$. El espectro se ordena comparando ceros de distintas $j_\\ell$ — y ahí vive la sorpresa.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Las soluciones.** La ecuación $u\'\'+\\left[k^{2}-\\tfrac{\\ell(\\ell+1)}{r^{2}}\\right]u=0$ es la ecuación de Bessel esférica: sus dos soluciones independientes son $j_{\\ell}\\left(kr\\right)$ (regular en el origen: $j_\\ell\\sim\\tfrac{\\left(kr\\right)^{\\ell+1}}{\\left(2\\ell+1\\right)!!}$, se anula en 0) y $n_{\\ell}\\left(kr\\right)$ (irregular: diverge en 0). La frontera $u(0)=0$ descarta a $n_\\ell$ — solo por regularidad. Entonces $u\\propto j_{\\ell}\\left(kr\\right)$ y $R=j_{\\ell}\\left(kr\\right)$.\n**Paso 2 — La cuantización.** La pared $R(a)=0$ exige\n$$j_{\\ell}\\left(ka\\right)=0\\ \\Longrightarrow\\ ka=\\beta_{\\ell,q}=\\left(q\\text{-ésimo cero de }j_{\\ell}\\right)\\ \\Longrightarrow\\ E_{\\ell q}=\\frac{\\hbar^{2}\\beta_{\\ell,q}^{2}}{2ma^{2}}.$$\n**Paso 3 — Los ceros clave** (valores que se citan, no se derivan): $j_0(x)=\\tfrac{\\sin x}{x}$ (se comprueba: es la solución $\\ell=0$ del literal c ✓ consistente) → ceros en $\\pi,2\\pi,3\\pi,\\dots$; el primer cero de $j_1$ es $\\beta_{1,1}\\approx4.493$ (raíz de $\\tan x=x$); el de $j_2$, $\\beta_{2,1}\\approx5.763$.\n**Paso 4 — El orden de niveles (comparación numérica explícita):**\n$$\\underbrace{\\pi^{2}\\approx9{.}87}_{\\text{nivel }1:\\ \\ell=0\\ \\left(1\\ \\text{estado}\\right)}\\ <\\ \\underbrace{4{.}493^{2}\\approx20{.}2}_{\\text{nivel }2:\\ \\ell=1\\ \\left(3\\right)}\\ <\\ \\underbrace{5{.}763^{2}\\approx33{.}2}_{\\text{nivel }3:\\ \\ell=2\\ \\left(5\\right)}\\ <\\ \\underbrace{\\left(2\\pi\\right)^{2}\\approx39{.}5}_{\\text{nivel }4:\\ \\ell=0,q{=}2\\ \\left(1\\right)}.$$\nEl **segundo nivel** del sistema es el primero de $\\ell=1$: $E=\\tfrac{\\hbar^{2}\\beta_{1,1}^{2}}{2ma^{2}}\\approx\\tfrac{20{.}2\\,\\hbar^{2}}{2ma^{2}}$ — NO el $n=2$ de $\\ell=0$ ($39{.}5$, que queda cuarto).\n**Paso 5 — Degeneración.** La ecuación de $u$ contiene $\\ell$ pero **nunca $m$**: la energía no puede depender de $m$ (el pozo es isótropo: girar el estado no cambia la energía). Cada nivel $\\ell$ trae $m=-\\ell,\\dots,\\ell$: $2\\ell+1$ estados. Nivel 2 ($\\ell=1$): **triplemente degenerado**.',
        },
        {
          kind: 'justification',
          text: 'La degeneración $2\\ell+1$ es la del momento angular: $m$ no aparece en la ecuación radial — por eso la energía no la ve. Y el reordenamiento ocurre porque la barrera centrífuga empuja hacia arriba los $\\ell>0$ — pero **menos** de lo que sube el segundo escalón de $\\ell=0$ (la cuenta del Paso 4 lo muestra con números): por eso $\\ell=1$ se cuela entre los dos primeros niveles $s$. La consistencia $j_0=\\sin x/x$ con el literal c es un auto-chequeo gratis: la misma matemática en dos lenguajes.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{\\ell q}=\\frac{\\hbar^{2}\\beta_{\\ell,q}^{2}}{2ma^{2}},\\qquad j_{\\ell}\\left(\\beta_{\\ell,q}\\right)=0\\,}$$\n$$\\boxed{\\,\\text{Orden}:\\ \\ell{=}0\\left(1\\right)\\ \\to\\ \\ell{=}1\\left(3\\right)\\ \\to\\ \\ell{=}2\\left(5\\right)\\ \\to\\ \\ell{=}0,q{=}2\\left(1\\right)\\,}$$\n$$\\boxed{\\,\\text{Segundo nivel}=\\text{primer }\\ell=1:\\quad E=\\tfrac{\\hbar^{2}\\left(4{.}493\\right)^{2}}{2ma^{2}},\\ \\text{degeneración }3\\,}$$',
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
          text: 'Sistematizar los números cuánticos $n,\\ell,m$: rangos, observables asociados y de dónde sale cada restricción — cada uno con su origen señalado.',
        },
        {
          kind: 'knowledge',
          text: 'La cadena de derivación del hidrógeno (terminación → $n$; regularidad angular → $\\ell$; monodromía → $m$) y el significado de $\\Psi_{n\\ell m}$ como autoestado de $\\hat H,\\hat L^2,\\hat L_z$.',
        },
        {
          kind: 'approach',
          text: 'Cada número cuántico nace de una condición física distinta de la misma derivación: se enumeran con su observable y la fuente de su rango. Además se justifica por qué los tres **conmutan** entre sí (la base común existe).',
        },
        {
          kind: 'development',
          text: '**Los tres números, cada uno con su historia:**\n- **$n=1,2,\\dots$ — principal.** Fija la energía: $E_n=-\\tfrac{13{.}6\\text{ eV}}{n^2}$. Origen: la **terminación** de la serie de Frobenius — $n=j_\\text{máx}+\\ell+1$; y como $j_\\text{máx}\\ge0$, arrastró el rango $\\ell\\le n-1$.\n- **$\\ell=0,1,\\dots,n-1$ — azimutal.** Fija el módulo: $\\hat L^{2}Y_\\ell^{m}=\\hbar^{2}\\ell\\left(\\ell+1\\right)Y_\\ell^{m}$. Origen: la **regularidad** de la ecuación polar (la serie de Legendre corta solo en $\\lambda=\\ell(\\ell+1)$).\n- **$m=-\\ell,\\dots,\\ell$ — magnético.** Fija la proyección: $\\hat L_{z}Y_\\ell^{m}=\\hbar mY_\\ell^{m}$. Origen: la **monodromía** azimutal ($m\\in\\mathbb Z$) más el techo $|m|\\le\\ell$ del grado del polinomio asociado.\n**Etiquetas espectrales:** $\\ell=0,1,2,3\\to s,p,d,f$ — así $\\psi_{100}$ es «$1s$», $\\psi_{210}$ es «$2p$» (con $m=0$).\n**Por qué una base común $\\Psi_{n\\ell m}$:** los tres operadores conmutan entre sí: $\\hat H$ contiene a $\\hat L^2$ ya resuelta y a ningún otro ángulo (es función de $r$ y del laplaciano, que $\\hat L^2$ completa); $\\left[\\hat L^{2},\\hat L_{z}\\right]=0$ es la identidad de conmutadores del momento angular (la de la pregunta 1 de la versión 3). Operadores compatibles ⇒ base de autoestados comunes: $\\Psi_{n\\ell m}=R_{n\\ell}Y_\\ell^{m}$ con los tres números fijando energía, módulo y orientación.',
        },
        {
          kind: 'justification',
          text: 'El rango $\\ell\\le n-1$ no es una regla arbitraria: es la condición $j_\\text{máx}\\ge0$ de la terminación. Y $|m|\\le\\ell$ es el tope de la escalera angular: el polinomio $P_\\ell^{m}$ exige $\\ell\\ge|m|$. Las tres restricciones salieron de tres condiciones físicas distintas: normalización (n), regularidad (ℓ), topología/monodromía (m).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,n=1,2,\\dots\\ \\left(\\text{energía}\\right),\\qquad \\ell=0,\\dots,n-1\\ \\left(|\\vec L|\\right),\\qquad m=-\\ell,\\dots,\\ell\\ \\left(L_{z}\\right)\\,}$$\nEtiquetas: $\\ell=0,1,2,3\\to s,p,d,f$. Base común: $\\Psi_{n\\ell m}=R_{n\\ell}Y_\\ell^{m}$.',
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
          text: 'Escribir $\\psi_{100}$ con su constante de normalización y demostrar $\\int|\\psi|^2d^3r=1$ — con la integral hecha paso a paso (sustitución incluida).',
        },
        {
          kind: 'knowledge',
          text: 'La forma de $R_{n\\ell}$ para $n=1,\\ell=0$ ($L_0^1=1$); el elemento de volumen esférico $d^3r=r^2\\sin\\phi\\,dr\\,d\\phi\\,d\\theta$; y la integral gamma $\\int_0^\\infty t^se^{-t}dt=s!$.',
        },
        {
          kind: 'approach',
          text: 'Con $n=1$: $\\ell=0$ (rango $\\ell\\le n-1$) y $m=0$; el Laguerre trivial $L_0^1=1$ deja $\\psi_{100}=A\\,e^{-r/a_0}$. La constante $A$ sale de la integral de normalización en esféricas — y se hace explícita.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — La forma de la función.** Con $n=1,\\ell=0,m=0$: $Y_0^{0}=\\tfrac{1}{\\sqrt{4\\pi}}$ (constante) y el Laguerre $L_{0}^{1}=1$, así que toda la estructura queda\n$$\\psi_{100}\\left(r\\right)=A\\,e^{-r/a_{0}},\\qquad a_{0}=\\frac{4\\pi\\varepsilon_{0}\\hbar^{2}}{m_{e}e^{2}}=0{.}529\\ \\text{Å}\\ \\left(\\text{el radio de Bohr}\\right).$$\n**Paso 2 — La integral de normalización.** En esféricas, $d^{3}r=r^{2}\\sin\\phi\\,dr\\,d\\phi\\,d\\theta$; como $\\psi$ es isótropa (no depende de ángulos), la integral angular es el área de la esfera:\n$$\\int\\left|\\psi\\right|^{2}d^{3}r=\\int_{0}^{2\\pi}\\!\\!\\int_{0}^{\\pi}\\sin\\phi\\,d\\phi\\,d\\theta\\int_{0}^{\\infty}\\left|\\psi\\right|^{2}r^{2}dr=4\\pi A^{2}\\int_{0}^{\\infty}e^{-2r/a_{0}}\\,r^{2}\\,dr.$$\n**Paso 3 — La integral radial, hecha.** Sustitución $t=\\tfrac{2r}{a_{0}}$ (o sea $r=\\tfrac{a_{0}t}{2}$, $dr=\\tfrac{a_{0}}{2}dt$):\n$$\\int_{0}^{\\infty}e^{-2r/a_{0}}r^{2}dr=\\frac{a_{0}}{2}\\int_{0}^{\\infty}e^{-t}\\frac{a_{0}^{2}t^{2}}{4}\\,dt=\\frac{a_{0}^{3}}{8}\\int_{0}^{\\infty}t^{2}e^{-t}dt=\\frac{a_{0}^{3}}{8}\\cdot2!=\\frac{a_{0}^{3}}{4}$$\n(donde $\\int_0^\\infty t^{2}e^{-t}dt=\\Gamma\\left(3\\right)=2!=2$ — integrando por partes dos veces, o la gamma). **Paso 4 — Fijar A.**\n$$4\\pi A^{2}\\cdot\\frac{a_{0}^{3}}{4}=\\pi a_{0}^{3}A^{2}\\overset{!}{=}1\\ \\Longrightarrow\\ A=\\frac{1}{\\sqrt{\\pi a_{0}^{3}}}}.$$\n',
        },
        {
          kind: 'justification',
          text: 'El $4\\pi$ aparece porque $\\psi_{100}$ es isótropa: la integral angular de una constante sobre la esfera es su área — el $Y_0^0=1/\\sqrt{4\\pi}$ ortonormal ya lo trae incorporado. La integral gamma $\\int t^se^{-t}dt=s!$ vale por partes repetidas (o por la definición de $\\Gamma$); la sustitución $t=2r/a_0$ es la que vuelve todo adimensional.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\psi_{100}=\\frac{1}{\\sqrt{\\pi a_{0}^{3}}}\\,e^{-r/a_{0}}\\ \\ \\left(\\text{normalizada: }\\int\\left|\\psi\\right|^{2}d^{3}r=4\\pi A^{2}\\tfrac{a_{0}^{3}}{4}=1\\ \\checkmark\\right)\\,}$$',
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
          text: 'Construir $P(r)$ (deduciéndola del cascarón, no citándola), hallar su máximo $r_{mp}$ y calcular $\\langle r\\rangle$ — y notar que **no coinciden**.',
        },
        {
          kind: 'knowledge',
          text: 'Probabilidad por cascarón: integrar $|\\psi|^2$ sobre la cáscara; maximización de $P$ (derivada); valor esperado $\\langle r\\rangle=\\int_0^\\infty rP(r)dr$.',
        },
        {
          kind: 'approach',
          text: 'La probabilidad de encontrar al electrón entre $r$ y $r+dr$ es la densidad volumétrica por el **volumen del cascarón** — de ahí sale $P(r)$ para un estado $s$. Derivando $P$ se obtiene el máximo; integrando $rP$ el valor medio.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Deducir $P(r)$.** La probabilidad de hallar al electrón en el cascarón $[r,r+dr]$ es la integral de $|\\psi|^{2}$ sobre el cascarón (volumen $d^{3}r=r^{2}dr\\,d\\Omega$):\n$$P\\left(r\\right)dr=\\int_{\\text{cascarón}}\\left|\\psi\\right|^{2}d^{3}r=\\int\\left|\\psi\\right|^{2}r^{2}dr\\,d\\Omega=r^{2}dr\\int\\left|\\psi\\right|^{2}d\\Omega.$$\nPara el estado $s$ ($\\psi$ isótropa): $\\int|\\psi|^{2}d\\Omega=4\\pi|\\psi|^{2}$, y con la $\\psi_{100}$ del literal (b):\n$$P\\left(r\\right)=4\\pi r^{2}\\left|\\psi_{100}\\right|^{2}=4\\pi r^{2}\\frac{e^{-2r/a_{0}}}{\\pi a_{0}^{3}}=\\frac{4}{a_{0}^{3}}\\,r^{2}\\,e^{-2r/a_{0}}.$$\n**Paso 2 — El radio más probable.** $\\tfrac{dP}{dr}=\\tfrac{4}{a_{0}^{3}}\\left[2r-\\tfrac{2r^{2}}{a_{0}}\\right]e^{-2r/a_{0}}=0$ — el exponencial nunca se anula, y $r=0$ es un **mínimo** ($P(0)=0$), así que\n$$2r\\left(1-\\tfrac{r}{a_{0}}\\right)=0\\ \\Longrightarrow\\ r_{mp}=a_{0}.$$\n**Paso 3 — El valor esperado.** $\\langle r\\rangle=\\int_{0}^{\\infty}rP\\left(r\\right)dr=\\frac{4}{a_{0}^{3}}\\int_{0}^{\\infty}r^{3}e^{-2r/a_{0}}dr$. Con la misma sustitución $t=\\tfrac{2r}{a_{0}}$ del literal (b): $r^{3}dr=\\tfrac{a_{0}^{4}}{16}t^{3}dt$, así que\n$$\\int_{0}^{\\infty}r^{3}e^{-2r/a_{0}}dr=\\frac{a_{0}^{4}}{16}\\int_{0}^{\\infty}t^{3}e^{-t}dt=\\frac{a_{0}^{4}}{16}\\cdot3!=\\frac{3a_{0}^{4}}{8}$$\ny por lo tanto\n$$\\langle r\\rangle=\\frac{4}{a_{0}^{3}}\\cdot\\frac{3a_{0}^{4}}{8}=\\frac{3}{2}a_{0}.$$\n(Con $\\int t^{3}e^{-t}dt=3!=6$: la misma gamma, un exponente más.)',
        },
        {
          kind: 'justification',
          text: 'P(r) integra los ángulos: la probabilidad por cascarón pesa cada radio por el **volumen** $4\\pi r^2dr$ — por eso $P(0)=0$ aunque $|\\psi|^2$ sea máxima en el origen: el cascarón de radio cero no tiene volumen. La derivada de $P$ se anuló solo en dos candidatos y el $r=0$ se descartó por mínimo (¡comprobar el tipo de extremo, no solo que exista!). La integral $r^3e^{-\\gamma r}$ es la misma técnica del literal (b) con $s=3$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,P\\left(r\\right)=\\frac{4}{a_{0}^{3}}r^{2}e^{-2r/a_{0}},\\qquad r_{mp}=a_{0},\\qquad \\langle r\\rangle=\\frac{3}{2}a_{0}\\,}$$\nEl máximo y la media NO coinciden (la distribución es asimétrica).',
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
          text: 'Contar los estados con la misma energía en el nivel $n$ (la suma, hecha) y separar la degeneración estructural (rotacional) de la accidental (coulombiana).',
        },
        {
          kind: 'knowledge',
          text: 'El conteo $\\sum_{\\ell=0}^{n-1}(2\\ell+1)=n^2$ y el hecho de que $E_n$ depende solo de $n$ — ni de $\\ell$ ni de $m$.',
        },
        {
          kind: 'approach',
          text: 'Contar los pares $(\\ell,m)$ permitidos para cada $n$ (con la suma aritmética explícita); después explicar las dos fuentes: $E$ insensible a $m$ (simetría) e insensible a $\\ell$ (regalo coulombiano).',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El conteo, con la suma hecha.** Para $n$ fijo: $\\ell=0,1,\\dots,n-1$ (rango del literal a) y, por cada $\\ell$, $m=-\\ell,\\dots,\\ell$ ($2\\ell+1$ valores):\n$$g\\left(n\\right)=\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=2\\sum_{\\ell=0}^{n-1}\\ell+\\sum_{\\ell=0}^{n-1}1=2\\cdot\\frac{\\left(n-1\\right)n}{2}+n=\\left(n-1\\right)n+n=n^{2},$$\n(usando $\\sum_{\\ell=0}^{n-1}\\ell=\\tfrac{(n-1)n}{2}$ — la suma de Gauss — y $\\sum 1 = n$).\n**Paso 2 — Verificación explícita.** $n=1$: solo $(\\ell,m)=(0,0)$ → 1 ✓. $n=2$: $(0,0)$ y $\\ell=1$ con $m=-1,0,1$ → $1+3=4$ ✓. $n=3$: $\\ell=0,1,2$ → $1+3+5=9$ ✓.\n**Paso 3 — Los dos orígenes (por qué la energía no los ve).**\n1. **Rotacional (cualquier potencial central):** la ecuación radial contiene $\\ell$ pero **nunca $m$** — $m$ vive solo en $Y_\\ell^m$, y girar el estado (cambiar $m$) no puede cambiar la energía de un potencial isótropo. Regalo de la simetría: degeneración $2\\ell+1$.\n2. **Accidental (solo coulombiano):** $E$ tampoco depende de $\\ell$ — exclusivo del $1/r$ (relacionado con la simetría oculta del problema, el vector de Runge–Lenz). El pozo esférico de la pregunta 1 NO la tiene: allá, cada $\\ell$ lleva su propio escalón de energía. En la recursión de Frobenius el milagro se ve así: el corte $\\rho_0=2n$ mezcla $j_\\text{máx}$ y $\\ell$ en una sola combinación $n=j_\\text{máx}+\\ell+1$ — y $E$ solo ve a $n$.',
        },
        {
          kind: 'justification',
          text: 'La insensibilidad a $m$ es matemática visible: la ecuación radial no contiene $m$. La insensibilidad a $\\ell$ es la parte milagrosa: la fórmula espectral $E_n=-\\tfrac{13{.}6\\text{ eV}}{n^2}$ no lleva $\\ell$ — y eso solo pasa en $1/r$ (cualquier otro $V(r)$ rompe la degeneración $\\ell$). La distinción importa: simetría genérica vs simetría especial del potencial.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,g\\left(n\\right)=\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=n^{2}\\ \\text{estados por nivel}:\\ 1,4,9,16,\\dots\\,}$$\n(sin espín; con el espín del electrón: $2n^{2}$). Origen: $m$ (simetría rotacional) + $\\ell$ (accidental coulombiana).',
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
          text: '**Paso 1 — El conteo.** La partícula 1 puede estar en $a$, $b$ o $c$ (3 opciones); la partícula 2, otras 3; la 3, otras 3. Como las elecciones son **independientes** (las etiquetas son observables: saber dónde está la 1 no restringe a la 2), el principio multiplicativo da\n$$3\\times3\\times3=3^{3}=27\\ \\text{estados}.$$\n**Paso 2 — La base explícita.** Los productos etiquetados\n$$\\Psi_{ijk}=\\psi_{i}\\left(x_{1}\\right)\\psi_{j}\\left(x_{2}\\right)\\psi_{k}\\left(x_{3}\\right),\\qquad i,j,k\\in\\left\\{a,b,c\\right\\},$$\ncon por ejemplo $\\Psi_{aba}=\\psi_a(x_1)\\psi_b(x_2)\\psi_a(x_3)$. Son ortogonales entre sí (dos productos etiquetados con alguna etiqueta distinta se factorizan y mueren por $\\langle\\psi_i|\\psi_j\\rangle=0$) y las **repeticiones son legales**: $\\Psi_{aba}$ tiene a las partículas 1 y 3 en el mismo estado $a$ — sin conflicto, porque son partículas distintas.',
        },
        {
          kind: 'justification',
          text: 'El conteo $3^3$ es exactamente el principio de conteo: elecciones independientes se multiplican — y la independencia existe porque el observable «etiqueta» es medible (versión de tres partículas del literal a de la pregunta 3 de la versión 1). La palabra clave del examen: distinguibles = repeticiones permitidas = conteo exponencial.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,27=3^{3}\\ \\text{estados}:\\ \\ \\Psi_{ijk}=\\psi_{i}\\left(x_{1}\\right)\\psi_{j}\\left(x_{2}\\right)\\psi_{k}\\left(x_{3}\\right),\\ \\ i,j,k\\in\\left\\{a,b,c\\right\\}\\,}$$\nRepeticiones legales (etiquetas medibles).',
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
          text: 'Contar los estados bosónicos (combinaciones con repetición — el porqué del conteo) y construir la combinación simétrica $(2a,1b)$ normalizada (norma calculada, no adivinada).',
        },
        {
          kind: 'knowledge',
          text: 'El requisito $\\hat P_{ij}\\Psi=+\\Psi$ para **cada** par; el conteo de multisets (barras y estrellas); y la construcción de la combinación totalmente simétrica.',
        },
        {
          kind: 'approach',
          text: 'Un estado bosónico es totalmente simétrico bajo **cualquier** intercambio: queda caracterizado por las **ocupaciones** $(n_a,n_b,n_c)$ con $n_a+n_b+n_c=3$ — el orden no existe. El conteo es repartir 3 partículas idénticas entre 3 niveles: barras y estrellas otra vez.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Por qué ocupaciones.** Si $\\hat P_{ij}\\Psi=+\\Psi$ para todo par, intercambiar partículas no produce nada nuevo: el estado no puede distinguir «quién» está en cada nivel. Lo único que caracteriza al estado son las **ocupaciones** $\\left(n_a,n_b,n_c\\right)$ con $n_a+n_b+n_c=3$.\n**Paso 2 — El conteo (barras y estrellas).** Repartir 3 idénticas entre 3 casillas = escribir 3 estrellas y 2 barras en una fila: $\\binom{3+3-1}{3}=\\binom{5}{3}=10$ estados bosónicos (combinaciones **con repetición** — el mismo argumento de la pregunta 1 de la versión 1, literal d).\n**Paso 3 — Construir el patrón $(2a,1b)$.** Las permutaciones distintas de la terna $(a,a,b)$ son 3 (solo decide **cuál partícula** lleva la $b$). El estado simétrico es el promedio de las tres:\n$$\\Psi_{aab}^{\\left(+\\right)}=\\frac{1}{\\sqrt{3}}\\Big[\\psi_{a}\\left(x_{1}\\right)\\psi_{a}\\left(x_{2}\\right)\\psi_{b}\\left(x_{3}\\right)+\\psi_{a}\\left(x_{1}\\right)\\psi_{b}\\left(x_{2}\\right)\\psi_{a}\\left(x_{3}\\right)+\\psi_{b}\\left(x_{1}\\right)\\psi_{a}\\left(x_{2}\\right)\\psi_{a}\\left(x_{3}\\right)\\Big].$$\n**Paso 4 — La norma (calculada).** $\\|\\Psi\\|^{2}=\\tfrac13\\left(1+1+1\\right)$ **solo si** los términos cruzados se anulan. Se comprueba uno (los otros son iguales):\n$$\\langle\\psi_{a}\\psi_{a}\\psi_{b}|\\psi_{a}\\psi_{b}\\psi_{a}\\rangle=\\underbrace{\\langle\\psi_{a}|\\psi_{a}\\rangle}_{1}\\ \\underbrace{\\langle\\psi_{a}|\\psi_{b}\\rangle}_{0}\\ \\underbrace{\\langle\\psi_{b}|\\psi_{a}\\rangle}_{0}=0\\ \\checkmark$$\n(la integral triple de productos se factoriza en tres 1D — y basta UNA asignación distinta para matar el término). Entonces $\\|\\Psi\\|^{2}=1$ ✓ con $1/\\sqrt{3}$.\n**Paso 5 — La simetría.** Intercambiar $x_1\\leftrightarrow x_2$: el primer término (que tenía $b$ en la partícula 3) no cambia; los otros dos se intercambian entre sí — la **suma queda idéntica**: $\\hat P_{12}\\Psi^{(+)}=+\\Psi^{(+)}$ ✓ (y análogo para cada par).',
        },
        {
          kind: 'justification',
          text: 'El estado simétrico es el **promedio de todas las permutaciones distintas** del patrón de ocupación — y solo las permutaciones **distintas** entran (los términos repetidos por la igualdad $a=a$ ya están contados una vez). El factor $1/\\sqrt{3}$ quedó **calculado** en el Paso 4 (raíz del número de términos ortonormales), no adivinado. Y la simetría se verificó término a término: la suma es invariante bajo reordenamiento (conmutatividad de la suma).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\text{Bosones}:\\ \\binom{3+3-1}{3}=\\binom{5}{3}=10\\ \\text{estados}\\,}$$\n$$\\boxed{\\,\\Psi_{aab}^{\\left(+\\right)}=\\tfrac{1}{\\sqrt{3}}\\left[aab+aba+baa\\right]\\ \\left(\\text{términos etiquetados por partícula; norma }1\\ \\checkmark,\\ \\hat P_{ij}\\Psi=+\\Psi\\ \\checkmark\\right)\\,}$$',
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
          text: 'Contar los estados fermiónicos (sin repetición — por qué) y construir el antisimétrico total como determinante de Slater, verificando antisimetría, Pauli y normalización **sobre el determinante**.',
        },
        {
          kind: 'knowledge',
          text: 'El requisito $\\hat P_{ij}\\Psi=-\\Psi$; el conteo de combinaciones sin repetición $\\binom{3}{3}$; y las propiedades del determinante (cambio de signo al permutar columnas; fila repetida → 0).',
        },
        {
          kind: 'approach',
          text: 'Tres fermiones en tres estados de una partícula: cada estado puede usarse máximo una vez (la resta de literales repetidos se anula — el Pauli del caso 2). La única asignación es $\\{a,b,c\\}$ — y el estado es la combinación antisimétrica total, que el determinante construye de una vez.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El conteo.** Para fermiones, asignaciones **sin repetición** (una repetición aniquilaría el estado: es el $\\Psi_{11}^{(-)}\\equiv0$ del caso de dos partículas). Asignaciones inyectivas de 3 partículas en 3 estados: $\\binom{3}{3}=1$ — un solo patrón de ocupación $(1,1,1)$.\n**Paso 2 — El determinante de Slater.**\n$$\\Psi^{\\left(-\\right)}=\\frac{1}{\\sqrt{6}}\\begin{vmatrix}\\psi_{a}\\left(x_{1}\\right)&\\psi_{a}\\left(x_{2}\\right)&\\psi_{a}\\left(x_{3}\\right)\\\\\\psi_{b}\\left(x_{1}\\right)&\\psi_{b}\\left(x_{2}\\right)&\\psi_{b}\\left(x_{3}\\right)\\\\\\psi_{c}\\left(x_{1}\\right)&\\psi_{c}\\left(x_{2}\\right)&\\psi_{c}\\left(x_{3}\\right)\\end{vmatrix}$$\nEl factor $1/\\sqrt{6}=1/\\sqrt{3!}$: el determinante expandido es la suma con signo de las $3!=6$ permutaciones de $abc$ — seis términos mutuamente ortogonales, cada uno de norma 1: $\\|\\Psi\\|^{2}=\\tfrac{1}{6}\\cdot6=1$ ✓.\n**Paso 3 — Antisimetría (sobre el determinante).** Intercambiar las partículas $x_1\\leftrightarrow x_2$ es intercambiar dos **columnas** del determinante; una propiedad elemental del determinante (por multilinealidad alternada) dice que eso cambia el signo:\n$$\\Psi^{\\left(-\\right)}\\left(x_{2},x_{1},x_{3}\\right)=-\\Psi^{\\left(-\\right)}\\left(x_{1},x_{2},x_{3}\\right)\\ \\ \\checkmark$$\nLa antisimetría es **gratis**: la teoría de determinantes fue diseñada para ser alternada bajo permutaciones.\n**Paso 4 — Pauli (sobre el determinante).** Si dos estados coincidieran, $\\psi_a=\\psi_b$, dos **filas** del determinante serían iguales; determinante con dos filas iguales es **cero** (misma multilinealidad alternada):\n$$\\Psi^{\\left(-\\right)}\\left(a=b\\right)=0\\ \\ \\checkmark\\ \\ \\text{— el estado no existe.}$$\nEl determinante ES la regla de Pauli en versión operatoria.',
        },
        {
          kind: 'justification',
          text: 'La correspondencia determinante↔antisimetría es exacta: la propiedad alternada del determinante es **exactamente** el requisito $\\hat P_{ij}\\Psi=-\\Psi$. El $1/\\sqrt{3!}$ generaliza el $1/\\sqrt{2}$ del caso de dos partículas ($2!=2$): siempre $N!$ permutaciones ortonormales. Y el conteo sin repetición no es un capricho: es el $\\Psi\\equiv0$ del caso degenerado.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\text{Fermiones}:\\ \\binom{3}{3}=1\\ \\text{estado}:\\ \\ \\Psi^{\\left(-\\right)}=\\tfrac{1}{\\sqrt{3!}}\\det\\left[\\psi_{i}\\left(x_{j}\\right)\\right]\\,}$$\n$$\\boxed{\\,\\text{columnas permutadas}\\Rightarrow-\\Psi\\ \\text{(antisimetría)},\\qquad \\text{filas iguales}\\Rightarrow\\Psi=0\\ \\text{(Pauli)}\\,}$$',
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
          text: 'Trasladar la maquinaria de simetrización al pozo de §2.2: espectro $E_{nn\'}$ (con su porqué aditivo), y el estado base para fermiones sin espín y para electrones con espín — con las cuentas hechas.',
        },
        {
          kind: 'knowledge',
          text: 'El pozo infinito 1D ($\\psi_n,\\ E_n=n^2E_1$); las construcciones $\\Psi_\\pm$ de los literales previos aplicadas a índices $n,n\'$; y la regla espín⊗espacio: la antisimetría es del estado TOTAL.',
        },
        {
          kind: 'approach',
          text: 'Partículas no interactuantes: la energía es aditiva. La estadística no cambia el espectro, cambia **qué estados existen**. Para el estado base se pregunta cuál es la configuración de más baja energía compatible con la simetría exigida.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Distinguibles.** En el pozo de §2.2: $\\psi_n$ con $E_n=n^{2}E_{1}$. No interactuantes: el Hamiltoniano es suma de dos piezas independientes $\\hat H=\\hat H^{\\left(1\\right)}+\\hat H^{\\left(2\\right)}$ (de nuevo bloques separables), así que la energía del producto etiquetado $\\psi_n(x_1)\\psi_{n\'}(x_2)$ es la **suma**:\n$$\\Psi_{nn\'}=\\psi_{n}\\left(x_{1}\\right)\\psi_{n\'}\\left(x_{2}\\right),\\qquad E_{nn\'}=\\left(n^{2}+n\'^{2}\\right)E_{1}.$$\n**Paso 2 — Fermiones sin espín.** El estado debe ser la antisimétrica\n$$\\Psi_{nn\'}^{\\left(-\\right)}=\\frac{\\psi_{n}\\left(x_{1}\\right)\\psi_{n\'}\\left(x_{2}\\right)-\\psi_{n\'}\\left(x_{1}\\right)\\psi_{n}\\left(x_{2}\\right)}{\\sqrt{2}}$$\n(con $1/\\sqrt2$ porque los dos términos son ortonormales para $n\\ne n\'$). Para $n=n\'$ el numerador se anula: $\\Psi_{11}^{\\left(-\\right)}\\equiv0$ — el nivel $E_{11}=2E_{1}$ está **prohibido**. El estado base es entonces $(1,2)$:\n$$E_{\\text{base}}=\\left(1+4\\right)E_{1}=5E_{1}.$$\n**La falsa degeneración:** $E_{12}=E_{21}$ — pero $\\Psi_{21}^{\\left(-\\right)}=-\\Psi_{12}^{\\left(-\\right)}$ es el MISMO estado físico (un signo global no distingue estados): hay **un** estado base.\n**Paso 3 — Electrones con espín $\\tfrac12$.** La antisimetría es del estado TOTAL $\\Psi(x_1,x_2)\\chi(s_1,s_2)$ (regla espín⊗espacio). Con ambos en $n=1$: la espacial $\\psi_1(x_1)\\psi_1(x_2)$ es **simétrica** (es el caso $a=b$ — y no se anula porque los fermiones son el estado total, no la espacial sola) → el espín debe ser el singlete antisimétrico $|00\\rangle=\\tfrac{1}{\\sqrt2}\\left(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle\\right)$. El base regresa a\n$$E_{\\text{base}}=2E_{1},\\qquad \\Psi_{\\text{tot}}=\\psi_{1}\\left(x_{1}\\right)\\psi_{1}\\left(x_{2}\\right)\\otimes\\frac{\\left|\\uparrow\\downarrow\\right\\rangle-\\left|\\downarrow\\uparrow\\right\\rangle}{\\sqrt{2}}$$\n— «solo ↑ y ↓ comparten nivel». El nivel $(1,2)$ con espacial antisimétrica (o simétrica) se combina con el espín del signo contrario: 4 combinaciones totales antisimétricas — degeneración de espín.\n',
        },
        {
          kind: 'justification',
          text: 'La aditividad $E_{nn\'}=E_n+E_{n\'}$ no es un supuesto: el Hamiltoniano de dos no interactuantes es suma de bloques de una variable (separable), y sus autovalores son las sumas — la misma estructura del oscilador 3D de la pregunta 1 de la versión 1. La prohibición $\\Psi_{11}^{(-)}=0$ es aritmética pura (resta de idénticos). El regreso a $2E_1$ para electrones no viola Pauli: $\\uparrow$ y $\\downarrow$ son estados de una partícula **distintos** — dos electrones en $1\\uparrow$ y $1\\downarrow$ difieren en el estado completo, y la antisimetría la carga el factor de espín.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{nn\'}=\\left(n^{2}+n\'^{2}\\right)E_{1}\\ \\ \\left(\\text{distinguibles, bosones y fermiones: la energía no cambia}\\right)\\,}$$\n$$\\boxed{\\,\\text{Fermiones sin espín}:\\ E_{\\text{base}}=5E_{1}\\ \\left(\\text{un solo estado, }\\Psi_{12}^{\\left(-\\right)};\\ E_{11}\\text{ prohibido}\\right)\\,}$$\n$$\\boxed{\\,\\text{Electrones}:\\ E_{\\text{base}}=2E_{1}\\ \\ \\text{con espín singlete }\\ \\psi_{1}\\psi_{1}\\otimes|00\\rangle\\,}$$',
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
