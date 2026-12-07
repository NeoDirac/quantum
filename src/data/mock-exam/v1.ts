// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO ESCRITO · VERSIÓN 1
// ════════════════════════════════════════════════════════════════════════════
// P1 · Oscilador armónico 3D (Tarea 5, 4.39 — asignado por el profesor)
// P2 · Hidrógeno: la cadena completa de L27→L30 (BO → Frobenius → espectro)
// P3 · Partículas idénticas + espín: P̂ → Ψ± → Pauli → singlete con matrices
//
// Estilo de esta versión: NINGÚN paso «al aire». Cada ecuación viene precedida
// de la manipulación que la produce y seguida de su porqué. El bloque «result»
// es una RESPUESTA en caja (\boxed{}) que se distingue del resto.
//
// Las ecuaciones son las estándar de la mecánica cuántica; el texto pedagógico
// es original y usa la notación de los apuntes del profesor.
// ════════════════════════════════════════════════════════════════════════════

import type { ExamProblem, MockExamVersion } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 1 · Oscilador armónico cuántico en tres dimensiones
// ─────────────────────────────────────────────────────────────────────────────
const P1: ExamProblem = {
  id: 'p1',
  number: 1,
  theme: '3d',
  themeLabel: 'Mecánica cuántica en tres dimensiones',
  title: 'El oscilador armónico isotrópico en 3D',
  statement:
    '**«Determine the energy eigenvalues of the three-dimensional quantum harmonic oscillator.»** Una partícula de masa $m$ está sometida al potencial\n$$V(\\vec r)=\\tfrac{1}{2}m\\omega^{2}\\left(x^{2}+y^{2}+z^{2}\\right).$$\nDetermine los valores propios de energía, las funciones propias y la degeneración de cada nivel.',
  minutes: 35,
  lectures: 'Tarea 5 · problema 4.39 · §2.3 del libro · repaso de L47',
  literals: [
    {
      id: 'a',
      prompt:
        'Considere primero el oscilador armónico unidimensional: escriba su Hamiltoniano, las energías permitidas y la forma general de sus funciones propias. Indique de dónde proviene el espectro (no necesita re-derivarlo completo).',
      hints: [
        '¿Qué puedes citar tal cual de la §2.3? El espectro lo entregó la escalera $a, a^\\dagger$ — el libro lo resolvió completo; en el examen se cita.',
        'Cuenta los medios: ¿cuánto vale la energía del estado base y por qué no es cero?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Escribir el Hamiltoniano del oscilador 1D, su espectro $E_{n_x}=(n_x+\\tfrac12)\\hbar\\omega$ y la forma de $\\psi_{n_x}(x)$ — el bloque que se reutilizará en los literales siguientes.',
        },
        {
          kind: 'knowledge',
          text: 'El Hamiltoniano de una partícula en un potencial parabólico $V(x)=\\tfrac12m\\omega^2x^2$, el álgebra de operadores de escalada $a, a^\\dagger$ con $[a,a^\\dagger]=1$, y los polinomios de Hermite $H_n$.',
        },
        {
          kind: 'approach',
          text: 'No se re-deriva: se **cita** el resultado de la §2.3 (lo asignado era reutilizarlo). Pero «citar» exige poder justificar de dónde sale en dos líneas: la factorización $\\hat H=\\hbar\\omega(a^\\dagger a+\\tfrac12)$ se **verifica** multiplicando, y el espectro cae de la escalera con el corte en $n=0$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El Hamiltoniano.** Para la parábola $V(x)=\\tfrac12m\\omega^2x^2$:\n$$\\hat{H}_{1D}=-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}}{dx^{2}}+\\frac{1}{2}m\\omega^{2}x^{2}.$$\n**Paso 2 — La factorización de escalera (se verifica multiplicando).** Se definen\n$$a=\\sqrt{\\tfrac{m\\omega}{2\\hbar}}\\left(x+\\tfrac{i}{m\\omega}p\\right),\\qquad a^{\\dagger}=\\sqrt{\\tfrac{m\\omega}{2\\hbar}}\\left(x-\\tfrac{i}{m\\omega}p\\right).$$\n¿Por qué justo esta combinación? Porque su producto reproduce el Hamiltoniano. Se comprueba abriendo el producto con $x$ siempre a la izquierda de $p$ (operadores: el orden importa) y usando el conmutador canónico $[x,p]=i\\hbar$:\n$$a^{\\dagger}a=\\tfrac{m\\omega}{2\\hbar}\\left(x^{2}+\\tfrac{i}{m\\omega}\\left(xp-px\\right)+\\tfrac{p^{2}}{m^{2}\\omega^{2}}\\right)=\\tfrac{m\\omega}{2\\hbar}\\left(x^{2}+\\tfrac{p^{2}}{m^{2}\\omega^{2}}\\right)-\\tfrac{1}{2},$$\n donde $\\tfrac{i}{m\\omega}(xp-px)=\\tfrac{i}{m\\omega}\\,[x,p]=\\tfrac{i}{m\\omega}\\,i\\hbar=-\\tfrac{\\hbar}{m\\omega}$ produjo el $-\\tfrac12$. Multiplicando por $\\hbar\\omega$:\n$$\\hbar\\omega\\left(a^{\\dagger}a+\\tfrac{1}{2}\\right)=\\frac{p^{2}}{2m}+\\frac{1}{2}m\\omega^{2}x^{2}=\\hat{H}_{1D}.\\qquad\\checkmark$$\n(Análogamente se verifica $[a,a^{\\dagger}]=1$: los dos términos cruzados $\\tfrac{i}{m\\omega}[x,p]$ y $-\\tfrac{i}{m\\omega}[p,x]$ suman $\\tfrac{2\\hbar}{m\\omega}$, y el prefactor lo reduce a 1.)\n**Paso 3 — El espectro cae de la escalera.** $\\hat N\\equiv a^{\\dagger}a$ es hermítico y no negativo: $\\langle\\psi|\\hat N|\\psi\\rangle=\\|a|\\psi\\rangle\\|^{2}\\ge0$. Además $[\\hat N,a]=-a$ y $[\\hat N,a^{\\dagger}]=a^{\\dagger}$ (se comprueba con $[AB,C]=A[B,C]+[A,C]B$ y $[a,a^{\\dagger}]=1$), así que $a$ baja el autovalor de $\\hat N$ en 1 y $a^{\\dagger}$ lo sube en 1. Si bajara para siempre llegaría a autovalores negativos — imposible por la no-negatividad: la escalera **corta** en un suelo $a|0\\rangle=0$. Desde el suelo, subir $n_x$ veces da todos los estados: $n_x=0,1,2,\\dots$, y con la factorización del Paso 2:\n$$E_{n_x}=\\hbar\\omega\\left(n_x+\\tfrac{1}{2}\\right).$$\n**Paso 4 — Las funciones.** El suelo se obtiene de $a\\psi_{0}=0$, que en representación de posición ($p\\to-\\tfrac{i\\hbar\\,d}{dx}$... cuidado: $x+\\tfrac{i}{m\\omega}p$ se vuelve $x+\\tfrac{\\hbar}{m\\omega}\\tfrac{d}{dx}$) da la gaussiana $\\psi_{0}\\propto e^{-m\\omega x^{2}/2\\hbar}$; los excitados salen aplicando $a^{\\dagger}$ y son Hermite·gaussiana (§2.3 lo hace completo — en el examen se cita):\n$$\\psi_{n_x}(x)=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!1/4}\\frac{1}{\\sqrt{2^{\\,n_x}n_x!}}\\,H_{n_x}(\\xi)\\,e^{-\\xi^{2}/2},\\qquad \\xi\\equiv\\sqrt{\\tfrac{m\\omega}{\\hbar}}\\,x.$$\nLa constante se fija exigiendo $\\int|\\psi|^{2}dx=1$ (la integral de gaussiana $\\int e^{-\\xi^2}d\\xi=\\sqrt\\pi$ hace el trabajo).',
        },
        {
          kind: 'justification',
          text: 'Cada paso quedó sellado: la factorización se **verificó** multiplicándola (Paso 2), no se postuló; la no-negatividad $\\langle N\\rangle=\\|a\\psi\\|^{2}\\ge0$ es la razón por la que la escalera no baja indefinidamente; y el corte en $n=0$ fija a la vez el paso $\\hbar\\omega$ y el suelo $\\tfrac12\\hbar\\omega$ (el $+\\tfrac12$ vivo en la factorización, no en la escalera). Citar la §2.3 es legítimo porque era material asignado; lo que el examen espera es saber **de dónde** sale.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{n_x}=\\left(n_x+\\tfrac{1}{2}\\right)\\hbar\\omega,\\qquad n_x=0,1,2,\\dots\\,}$$\n$$\\boxed{\\,\\psi_{n_x}(x)=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!1/4}\\frac{H_{n_x}(\\xi)}{\\sqrt{2^{\\,n_x}n_x!}}\\,e^{-\\xi^{2}/2},\\qquad \\xi=\\sqrt{\\tfrac{m\\omega}{\\hbar}}\\,x\\,}$$\nEstado base: $E_{0}=\\tfrac12\\hbar\\omega$ (energía de punto cero). Pasos: $\\hbar\\omega$.',
        },
        {
          kind: 'interpretation',
          text: 'Los niveles igualmente espaciados son la firma del oscilador (único potencial de la naturaleza con esa propiedad). El «medio» $\\hbar\\omega$ del estado base es el precio del principio de incertidumbre: una partícula no puede estar quieta en el fondo de la parábola.',
        },
      ],
      links: [
        { label: '§2.3 · Oscilador armónico (potencial del libro)', view: { name: 'book-potential', potentialId: 'pot-2-3' } },
        { label: 'Tarea 5 · 4.39 (este mismo problema)', view: { name: 'tarea5-problem', problemId: 't5-1' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Exprese el Hamiltoniano tridimensional como suma de tres Hamiltonianos unidimensionales independientes y demuestre que el ansatz de separación $\\Psi(x,y,z)=X(x)\\,Y(y)\\,Z(z)$ resuelve la ecuación de Schrödinger.',
      usesFrom: 'el Hamiltoniano 1D y su espectro del literal (a)',
      hints: [
        'Abre $r^2=x^2+y^2+z^2$: ¿aparece algún término cruzado ($xy$, $xz$, $yz$)? Eso decide si la separación total es posible.',
        'Divide la ecuación entre $XYZ$ y deriva respecto de $x$ solo: si una suma de bloques de variables distintas es constante, cada bloque es constante.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Demostrar que el problema 3D se descompone en tres problemas 1D independientes, uno por eje, mediante el «Separability Ansatz».',
        },
        {
          kind: 'knowledge',
          text: 'La TISE en 3D, el laplaciano cartesiano $\\nabla^2=\\partial_x^2+\\partial_y^2+\\partial_z^2$, y la técnica de separación de variables: si una ecuación queda como suma de bloques que dependen de variables distintas, cada bloque debe ser constante.',
        },
        {
          kind: 'approach',
          text: 'Primero se abre el paréntesis del potencial para ver si acopla variables (no lo hace: no hay términos $xy,xz,yz$). Con eso el Hamiltoniano se parte solo en $\\hat H_x+\\hat H_y+\\hat H_z$; se inserta $\\Psi=XYZ$ y se divide entre $XYZ$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Abrir el potencial.** $V=\\tfrac12m\\omega^2(x^2+y^2+z^2)=\\tfrac12m\\omega^2x^2+\\tfrac12m\\omega^2y^2+\\tfrac12m\\omega^2z^2$: una suma de tres parábolas, **una por variable, sin términos cruzados**. Como además $\\nabla^2=\\partial_x^2+\\partial_y^2+\\partial_z^2$ también se reparte por eje, el Hamiltoniano se parte sin tocar nada:\n$$\\hat H=\\hat H_{x}+\\hat H_{y}+\\hat H_{z},\\qquad \\hat H_{x}=\\left[-\\tfrac{\\hbar^{2}}{2m}\\tfrac{d^{2}}{dx^{2}}+\\tfrac12m\\omega^{2}x^{2}\\right]\\ \\text{(y cíclicas)}.$$\n**Paso 2 — Insertar el ansatz.** Con $\\Psi=XYZ$ la TISE $\\hat H\\Psi=E\\Psi$ queda\n$$\\left(\\hat H_{x}X\\right)YZ+X\\left(\\hat H_{y}Y\\right)Z+XY\\left(\\hat H_{z}Z\\right)=E\\,XYZ.$$\nSe divide entre $XYZ$ (válido donde $\\Psi\\ne0$; la identidad que resulta se extiende por continuidad a los ceros):\n$$\\left[-\\frac{\\hbar^{2}}{2m}\\frac{X\'\'}{X}+\\frac{1}{2}m\\omega^{2}x^{2}\\right]+\\left[-\\frac{\\hbar^{2}}{2m}\\frac{Y\'\'}{Y}+\\frac{1}{2}m\\omega^{2}y^{2}\\right]+\\left[-\\frac{\\hbar^{2}}{2m}\\frac{Z\'\'}{Z}+\\frac{1}{2}m\\omega^{2}z^{2}\\right]=E.$$\n**Paso 3 — Por qué cada bloque es constante.** La igualdad vale para **todo** $(x,y,z)$. Derívese ambos lados respecto de $x$ solo: el segundo bloque no contiene $x$, el tercero tampoco, y $E$ es constante — el único término que sobrevive es la derivada del primero, que entonces debe ser cero. Luego el primer bloque no depende de $x$... pero tampoco de $y$ ni $z$ (sus variables): es una **constante** $E_x$. Lo mismo para los otros dos:\n$$\\hat H_{x}X=E_{x}X,\\qquad \\hat H_{y}Y=E_{y}Y,\\qquad \\hat H_{z}Z=E_{z}Z,\\qquad E_{x}+E_{y}+E_{z}=E.$$\nCada ecuación es exactamente el oscilador 1D del literal (a). **Solución del problema 3D:** $\\Psi=\\psi_{n_x}(x)\\psi_{n_y}(y)\\psi_{n_z}(z)$ con $E=E_x+E_y+E_z$.',
        },
        {
          kind: 'justification',
          text: 'La separación total es posible por dos razones que hay que decir en el examen: (1) $V$ no tiene términos cruzados, y (2) el laplaciano cartesiano reparte las segundas derivadas por eje. El argumento del Paso 3 es la justificación rigurosa estándar: una función de $x$ sola + una de $y$ sola + una de $z$ sola que suman una constante obliga a cada una a ser constante (derivando respecto de una variable se anulan las otras). Además la normalización se hereda por producto: $\\langle\\Psi|\\Psi\\rangle=\\langle X|X\\rangle\\langle Y|Y\\rangle\\langle Z|Z\\rangle=1$ si cada factor está normalizado — la integral triple de un producto **se factoriza** en tres integrales 1D.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\Psi_{n_xn_yn_z}(x,y,z)=\\psi_{n_x}(x)\\,\\psi_{n_y}(y)\\,\\psi_{n_z}(z),\\qquad E=E_{x}+E_{y}+E_{z}\\,}$$\nCada factor resuelve el oscilador 1D del literal (a) en su propia variable.',
        },
        {
          kind: 'interpretation',
          text: 'El 3D no trae ecuación nueva: trae **tres copias** de la §2.3 etiquetadas por los ejes. La normalización se hereda: $\\langle\\Psi|\\Psi\\rangle=\\langle X|X\\rangle\\langle Y|Y\\rangle\\langle Z|Z\\rangle=1$.',
        },
      ],
      links: [
        { label: '§4.1 · separación de variables en 3D', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
        { label: 'Tarea 5 · 4.39a (separación cartesiana)', view: { name: 'tarea5-problem', problemId: 't5-1' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Use el resultado del problema unidimensional para determinar los valores propios de energía del sistema tridimensional. Escriba la función propia completa del estado base y la del primer nivel excitado.',
      usesFrom: 'los espectros $E_x,E_y,E_z$ del literal (b)',
      hints: [
        'Suma las tres contribuciones: ¿cuántos «medios $\\hbar\\omega$» aparecen? Tres ejes, tres puntos cero.',
        'Para el primer excitado: sube UN quantum en un eje cualquiera — ¿en cuántas formas distintas puedes elegir el eje?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Ensamblar el espectro 3D sumando las tres contribuciones 1D y escribir dos funciones propias explícitas.',
        },
        {
          kind: 'knowledge',
          text: 'Los resultados de (a) y (b): $E_i=(n_i+\\tfrac12)\\hbar\\omega$ por eje y $\\Psi=\\psi_{n_x}\\psi_{n_y}\\psi_{n_z}$.',
        },
        {
          kind: 'approach',
          text: 'Sumar las tres energías y agrupar: la energía solo depende de la **suma** $n\\equiv n_x+n_y+n_z$. Para las funciones, multiplicar las piezas 1D normalizadas — el primer excitado usa $H_{1}(\\xi)=2\\xi$ de la tabla de Hermite.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Suma y agrupación.** Por el literal (b), $E=E_x+E_y+E_z$ con cada $E_i=(n_i+\\tfrac12)\\hbar\\omega$:\n$$E_{n_xn_yn_z}=\\left(n_x+\\tfrac12+n_y+\\tfrac12+n_z+\\tfrac12\\right)\\hbar\\omega=\\left(n_x+n_y+n_z+\\tfrac{3}{2}\\right)\\hbar\\omega.$$\nComo $E$ solo ve la suma, se define $n\\equiv n_x+n_y+n_z$:\n$$E_{n}=\\left(n+\\tfrac{3}{2}\\right)\\hbar\\omega,\\qquad n=0,1,2,\\dots$$\n(los tres $\\tfrac12$ son los tres puntos cero — uno por eje; por eso el base arranca en $\\tfrac32\\hbar\\omega$ y no en $\\tfrac12$.)\n**Paso 2 — Estado base.** $n_x=n_y=n_z=0$: producto de las tres gaussianas $\\psi_{0}(x)=\\left(\\tfrac{m\\omega}{\\pi\\hbar}\\right)^{1/4}e^{-\\xi_x^{2}/2}$ (con $\\xi_x=\\sqrt{\\tfrac{m\\omega}{\\hbar}}\\,x$):\n$$\\Psi_{000}=\\left(\\tfrac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}e^{-\\left(\\xi_x^{2}+\\xi_y^{2}+\\xi_z^{2}\\right)/2}=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}e^{-\\,m\\omega\\left(x^{2}+y^{2}+z^{2}\\right)/2\\hbar},$$\ndonde el exponente se juntó usando $\\xi_x^{2}+\\xi_y^{2}+\\xi_z^{2}=\\tfrac{m\\omega}{\\hbar}(x^{2}+y^{2}+z^{2})$ — y la constante es el producto de las tres: $(\\cdot)^{1/4}\\times(\\cdot)^{1/4}\\times(\\cdot)^{1/4}=(\\cdot)^{3/4}$.\n**Paso 3 — Primer nivel excitado** ($n=1$: $E=\\tfrac52\\hbar\\omega$). Un quantum en un eje; p. ej. $\\psi_{1}(x)=\\left(\\tfrac{m\\omega}{\\pi\\hbar}\\right)^{1/4}\\tfrac{H_{1}(\\xi_x)}{\\sqrt{2\\cdot1!}}e^{-\\xi_x^{2}/2}$ y $H_{1}(\\xi)=2\\xi$ (primer Hermite, de la tabla), luego $\\tfrac{2\\xi}{\\sqrt2}=\\sqrt2\\,\\xi=\\sqrt{\\tfrac{2m\\omega}{\\hbar}}\\,x$:\n$$\\Psi_{100}=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}\\sqrt{\\frac{2m\\omega}{\\hbar}}\\;x\\,e^{-\\,m\\omega r^{2}/2\\hbar}.$$\nLos otros dos, $\\Psi_{010}$ y $\\Psi_{001}$, se obtienen igual con $y$ o $z$ en lugar de $x$.',
        },
        {
          kind: 'justification',
          text: 'La suma $E=E_x+E_y+E_z$ no es un postulado nuevo: es la conclusión del literal (b) (cada bloque fue constante por separado). El agrupado $n\\equiv n_x+n_y+n_z$ es legítimo porque $E$ es función solo de esa suma. Y el ensamblaje de las funciones es multiplicación exacta de las 1D ya normalizadas — sin renormalizar nada: el producto de normalizadas es normalizado (integral que se factoriza).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{n}=\\left(n+\\tfrac{3}{2}\\right)\\hbar\\omega,\\qquad n\\equiv n_x+n_y+n_z=0,1,2,\\dots\\,}$$\n$$\\boxed{\\,\\Psi_{000}=\\left(\\tfrac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}e^{-\\,m\\omega r^{2}/2\\hbar}\\ \\left(E_{0}=\\tfrac32\\hbar\\omega\\right)\\,}$$\n$$\\boxed{\\,\\Psi_{100}=\\left(\\tfrac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}\\sqrt{\\tfrac{2m\\omega}{\\hbar}}\\,x\\,e^{-\\,m\\omega r^{2}/2\\hbar}\\ \\left(E_{1}=\\tfrac52\\hbar\\omega\\right)\\,}$$\nPrimer excitado: tres variantes $\\Psi_{100},\\Psi_{010},\\Psi_{001}$.',
        },
        {
          kind: 'interpretation',
          text: 'El estado base resultó **esférico**: $e^{-m\\omega r^2/2\\hbar}$ solo depende de $r$ — la primera señal de que la degeneración del literal (d) es un regalo de la simetría rotacional del potencial. El primer excitado en cambio «señala» un eje: tres estados con la misma energía, cada uno apuntando a $x$, $y$ o $z$.',
        },
      ],
      links: [
        { label: '§2.3 · funciones Hermite·gaussiana', view: { name: 'book-potential', potentialId: 'pot-2-3' } },
        { label: 'Tarea 5 · 4.39a (espectro)', view: { name: 'tarea5-problem', problemId: 't5-1' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Exprese el resultado final en términos del número cuántico total $n$ y determine la degeneración $g(n)$ de cada nivel de energía. Verifique el conteo para $n=0,1,2$ y explique por qué la degeneración está asociada a la simetría del potencial.',
      usesFrom: 'la definición $n=n_x+n_y+n_z$ del literal (c)',
      hints: [
        'Barras y estrellas: ¿de cuántas formas se puede repartir $n$ entre tres enteros no negativos $n_x,n_y,n_z$?',
        'Comprueba contra $g(0)=1$, $g(1)=3$, $g(2)=6$ — si sale otra cosa, revisa el conteo.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar cuántas ternas $(n_x,n_y,n_z)$ distintas comparten la misma suma $n$ — es decir, cuántos estados independientes tienen la energía $E_n$.',
        },
        {
          kind: 'knowledge',
          text: 'Combinatoria elemental: el número de soluciones enteras no negativas de $n_x+n_y+n_z=n$ (combinaciones con repetición): $g(n)=\\binom{n+2}{2}$.',
        },
        {
          kind: 'approach',
          text: 'La energía depende solo de la **suma**; la degeneración es el número de ternas con esa suma fija. Se cuentan con el argumento de barras y estrellas: repartir $n$ cuantos entre 3 ejes.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El conteo (barras y estrellas).** Cada estado con energía $E_n$ es una terna de enteros no negativos con $n_x+n_y+n_z=n$. Para contarlas: se escriben $n$ estrellas en fila y se insertan **2 barras** que parten la fila en 3 casillas; lo que cae en cada casilla es $(n_x,n_y,n_z)$. Cada posición distinta de las 2 barras es una terna distinta, y viceversa. Total de símbolos: $n+2$; se eligen las posiciones de las 2 barras:\n$$g(n)=\\binom{n+2}{2}=\\frac{(n+1)(n+2)}{2}.$$\n**Paso 2 — Verificación explícita** (toda terna listada):\n- $n=0$: solo $(0,0,0)$ → $g(0)=1$ ✓\n- $n=1$: $(1,0,0),(0,1,0),(0,0,1)$ → $g(1)=3$ ✓\n- $n=2$: $(2,0,0)$ y permutaciones (3) **más** $(1,1,0)$ y permutaciones (3) → $g(2)=6$ ✓ (la fórmula: $\\tfrac{3\\cdot4}{2}=6$.)\n**Paso 3 — Por qué la degeneración es simetría.** $E$ solo contiene la suma $n$ porque el potencial es **isótropo**: rotar los ejes no cambia $V$ (de hecho el base resultó $e^{-m\\omega r^2/2\\hbar}$, función solo de $r$). Los tres estados $\\Psi_{100},\\Psi_{010},\\Psi_{001}$ se transforman uno en otro al rotar — el nivel $n=1$ es la representación $\\ell=1$ de las rotaciones: la energía no puede depender de hacia dónde «apunta» la excitación.',
        },
        {
          kind: 'justification',
          text: 'Cada terna distinta es un estado linealmente independiente: los productos de Hermite distintos son ortogonales entre sí (los $\\psi_{n}$ 1D lo son, y el producto de ortogonales es ortogonal). Que compartan $E$ no es accidente: $E$ solo ve la suma. Y el conteo $\\binom{n+2}{2}$ es combinatoria **con repetición** — las ternas $(1,1,0)$ cuentan una vez por permutación distinta, no como permutaciones de objetos distinguibles.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,g(n)=\\frac{(n+1)(n+2)}{2}=\\binom{n+2}{2}\\quad\\Longrightarrow\\quad 1,\\,3,\\,6,\\,10,\\,\\dots\\ \\ \\left(n=0,1,2,3,\\dots\\right)\\,}$$\nEspectro completo: $E_{n}=\\left(n+\\tfrac32\\right)\\hbar\\omega$ con $g(n)$ estados por nivel.',
        },
        {
          kind: 'interpretation',
          text: 'La degeneración no es un accidente aritmético: el potencial es **isótropo** (invariante bajo rotaciones), y la energía no puede depender de hacia dónde «apunta» la excitación. Es el mismo mecanismo que la degeneración $n^2$ del hidrógeno (literal de la pregunta 2): simetría → niveles que no ven la orientación.',
        },
      ],
      links: [
        { label: 'Tarea 5 · 4.39b (degeneración)', view: { name: 'tarea5-problem', problemId: 't5-1' } },
        { label: 'Tarea 5 · 4.41 (virial, mismo oscilador)', view: { name: 'tarea5-problem', problemId: 't5-2' } },
      ],
    },
  ],
  commonMistakes: [
    'Olvidar los TRES medios cuánticos: $E$ arranca en $\\tfrac32\\hbar\\omega$, no en $\\tfrac12\\hbar\\omega$ ni en $\\hbar\\omega$.',
    'Re-derivar el oscilador 1D completo (perder tiempo): el literal pide **citar** la §2.3 — pero sabiendo justificar la factorización en dos líneas.',
    'Contar la degeneración como permutaciones sin repetición: las ternas $(1,1,0)$ cuentan una sola vez por permutación distinta — es combinatoria **con** repetición.',
    'Confundir el $n$ total ($n_x+n_y+n_z$) con el $n_x$ de un solo eje al escribir $E_n$.',
  ],
  links: [
    { label: '§4.1 · MQ en 3D', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
    { label: 'Tarea 5 · 4.39 (problema hermano)', view: { name: 'tarea5-problem', problemId: 't5-1' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 2 · El átomo de hidrógeno: la cadena completa
// ─────────────────────────────────────────────────────────────────────────────
const P2: ExamProblem = {
  id: 'p2',
  number: 2,
  theme: 'hydrogen',
  themeLabel: 'Átomo de hidrógeno',
  title: 'Del Hamiltoniano de dos cuerpos al espectro del hidrógeno',
  statement:
    '**«The hydrogen atom: the simple model.»** Partiendo del Hamiltoniano completo del sistema electrón–protón, construya el espectro de energías, las funciones propias $\\Psi_{n\\ell m}$ y la degeneración de cada nivel.',
  minutes: 40,
  lectures: 'L27 · L28 · L29 (×3 grabaciones) · L30',
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba el Hamiltoniano completo del sistema electrón–protón. Separe las variables centro de masa y coordenada relativa, introduzca la masa reducida y justifique por qué el problema queda reducido a una partícula en el potencial coulombiano.',
      hints: [
        'Dos cinéticas y una interacción que solo depende de la distancia $|\\vec r_1-\\vec r_2|$: define $\\vec R$ (CM) y $\\vec r$ (relativa) y aplica la regla de la cadena.',
        'El «Bohr–Oppenheimer» del profesor: con $m_p\\approx1836\\,m_e$, el CM prácticamente no se mueve — ¿qué masa queda en la ecuación relativa?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Reducir el problema de dos cuerpos (electrón + protón) al equivalente de una partícula: coordenadas $\\vec R,\\vec r$, masa reducida $\\mu$ y el argumento que valida tratar el protón como fijo.',
        },
        {
          kind: 'knowledge',
          text: 'Hamiltoniano de dos partículas con interacción $V(|\\vec r_1-\\vec r_2|)$; definiciones de centro de masa $\\vec R=\\frac{m_e\\vec r_1+m_p\\vec r_2}{M}$ y relativa $\\vec r=\\vec r_1-\\vec r_2$; masa total $M=m_e+m_p$ y masa reducida $\\mu=\\frac{m_em_p}{m_e+m_p}$; regla de la cadena para operadores diferenciales.',
        },
        {
          kind: 'approach',
          text: 'Escribir el «Bohr Hamiltonian» con las dos cinéticas y el coulombiano. Como $V$ solo depende de la **distancia** inter-partículas, el cambio de variables CM/relativa parte la ecuación en dos problemas de una partícula. La regla de la cadena se ejecuta **completa** (componente a componente) — ese es el paso que el examen suele exigir.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El Hamiltoniano real.** Electrón ($m_e$, posición $\\vec r_1$), protón ($m_p$, $\\vec r_2$), interacción coulombiana atractiva que solo ve la distancia $|\\vec r_1-\\vec r_2|$:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2m_e}\\nabla_{1}^{2}-\\frac{\\hbar^{2}}{2m_p}\\nabla_{2}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0|\\vec r_{1}-\\vec r_{2}|}.$$\n**Paso 2 — El cambio de variables y su inversa.** Se define\n$$\\vec R=\\frac{m_e\\vec r_{1}+m_p\\vec r_{2}}{M},\\qquad \\vec r=\\vec r_{1}-\\vec r_{2},\\qquad M=m_e+m_p.$$\nLa inversa se despeja (y se comprueba re-sustituyendo): $\\vec r_{1}=\\vec R+\\tfrac{m_p}{M}\\vec r$, $\\vec r_{2}=\\vec R-\\tfrac{m_e}{M}\\vec r$. Comprobación de la primera: $m_e\\vec r_1+m_p\\vec r_2=(m_e+m_p)\\vec R+\\left(\\tfrac{m_em_p}{M}-\\tfrac{m_pm_e}{M}\\right)\\vec r=M\\vec R$ ✓; y $\\vec r_1-\\vec r_2=\\vec r$ ✓.\n**Paso 3 — La regla de la cadena, explícita.** Por la cadena (componente $x$, y cíclicas), con $R_x$ y $r_x$ funciones de $x_1,x_2$:\n$$\\frac{\\partial}{\\partial x_{1}}=\\frac{\\partial R_{x}}{\\partial x_{1}}\\frac{\\partial}{\\partial R_{x}}+\\frac{\\partial r_{x}}{\\partial x_{1}}\\frac{\\partial}{\\partial r_{x}}=\\frac{m_e}{M}\\frac{\\partial}{\\partial R_{x}}+\\frac{\\partial}{\\partial r_{x}}\\ \\ \\Longrightarrow\\ \\ \\vec\\nabla_{1}=\\tfrac{m_e}{M}\\vec\\nabla_{R}+\\vec\\nabla_{r},\\qquad \\vec\\nabla_{2}=\\tfrac{m_p}{M}\\vec\\nabla_{R}-\\vec\\nabla_{r}.$$\nAl elevar al cuadrado (el producto de dos sumas — aparecen términos cruzados $\\pm$):\n$$\\nabla_{1}^{2}=\\tfrac{m_e^{2}}{M^{2}}\\nabla_{R}^{2}+\\tfrac{2m_e}{M}\\,\\vec\\nabla_{R}\\!\\cdot\\!\\vec\\nabla_{r}+\\nabla_{r}^{2},\\qquad \\nabla_{2}^{2}=\\tfrac{m_p^{2}}{M^{2}}\\nabla_{R}^{2}-\\tfrac{2m_p}{M}\\,\\vec\\nabla_{R}\\!\\cdot\\!\\vec\\nabla_{r}+\\nabla_{r}^{2}.$$\n**Paso 4 — La suma ponderada (aquí ocurre la cancelación).** Se combinan las dos cinéticas y se recolectan:\n$$\\frac{1}{m_e}\\nabla_{1}^{2}+\\frac{1}{m_p}\\nabla_{2}^{2}=\\left(\\frac{m_e}{M^{2}}+\\frac{m_p}{M^{2}}\\right)\\nabla_{R}^{2}+\\left(\\frac{2}{M}-\\frac{2}{M}\\right)\\vec\\nabla_{R}\\!\\cdot\\!\\vec\\nabla_{r}+\\left(\\frac{1}{m_e}+\\frac{1}{m_p}\\right)\\nabla_{r}^{2}.$$\nTres milagros algebraicos, cada uno con su aritmética: el coeficiente de $\\nabla_R^2$ es $\\tfrac{m_e+m_p}{M^2}=\\tfrac1M$; el término cruzado se **cancela exactamente** ($\\tfrac{2m_e}{m_eM}-\\tfrac{2m_p}{m_pM}=\\tfrac{2}{M}-\\tfrac{2}{M}=0$); y $\\tfrac{1}{m_e}+\\tfrac{1}{m_p}=\\tfrac{M}{m_em_p}=\\tfrac{1}{\\mu}$, que **define** la masa reducida $\\mu=\\tfrac{m_em_p}{M}$. Resultado:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2M}\\nabla_{R}^{2}-\\frac{\\hbar^{2}}{2\\mu}\\nabla_{r}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}.$$\n**Paso 5 — Separación del CM.** El Hamiltoniano quedó $\\hat{\\mathcal H}=\\hat H_{CM}(\\vec R)+\\hat H_{rel}(\\vec r)$ sin acoplar $\\vec R$ con $\\vec r$: el ansatz $\\Psi(\\vec R,\\vec r)=\\chi(\\vec R)\\varphi(\\vec r)$ parte la TISE en $\\hat H_{CM}\\chi=E_{CM}\\chi$ y $\\hat H_{rel}\\varphi=E_{rel}\\varphi$ (el mismo argumento de bloques constantes del P1-literal b: cada bloque depende de variables distintas). $\\hat H_{CM}$ es la **partícula libre** de masa $M$; $\\hat H_{rel}$ es una partícula de masa $\\mu$ en el coulombiano — de donde sale todo el átomo.',
        },
        {
          kind: 'justification',
          text: 'La reducción es **exacta**: ninguna aproximación hasta aquí (la cancelación del Paso 4 es aritmética, no física). La aproximación — y es excelente — es ignorar al CM: su masa es $M\\approx1836\\,m_e$, su cinética $\\sim\\hbar^2k^2/2M$ es mil veces más barata de excitar que la relativa; en un átomo en reposo el CM es una partícula libre en su estado $k=0$: «un espectador» — el «Bohr–Oppenheimer» del profesor. La única traza del protón en la física ligada es $\\mu=\\tfrac{m_e}{1+m_e/m_p}\\approx m_e\\left(1-\\tfrac{1}{1836}\\right)$, apenas por debajo de $m_e$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\hat{\\mathcal H}=-\\tfrac{\\hbar^{2}}{2M}\\nabla_{R}^{2}-\\tfrac{\\hbar^{2}}{2\\mu}\\nabla_{r}^{2}-\\tfrac{e^{2}}{4\\pi\\varepsilon_0 r},\\qquad \\mu=\\frac{m_em_p}{m_e+m_p}\\approx m_e\\,}$$\nProblema equivalente: una partícula de masa $\\mu$ en $-\\tfrac{e^2}{4\\pi\\varepsilon_0r}$; el CM libre aparte (espectador, $M\\approx1836\\,m_e$).',
        },
        {
          kind: 'interpretation',
          text: 'El «átomo de hidrógeno de una partícula» de los libros no es una simplificación gratuita: es el sistema exacto tras el cambio de variables. La única traza del protón es $\\mu$ ligeramente menor que $m_e$ (corrección que la versión 3 del simulacro cuantifica).',
        },
      ],
      links: [
        { label: '§5.1 · dos partículas: r, R y µ (regla de la cadena completa)', view: { name: 'ch5-topic', topicId: 'ch5-51' } },
        { label: '§4.2 · el átomo de hidrógeno', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Separe la ecuación relativa en parte radial y angular. Efectúe el cambio $u(r)=rR(r)$ y escriba la ecuación radial efectiva, identificando la barrera centrífuga. Fije los valores propios de la parte angular y las condiciones de frontera de $u$.',
      usesFrom: 'el problema relativo de una partícula en $-e^2/4\\pi\\varepsilon_0r$ del literal (a)',
      hints: [
        'El potencial es central: $V=V(r)$. Escribe $\\Psi=R(r)Y(\\text{ángulos})$ — ¿qué bloque de la ecuación depende solo de los ángulos?',
        'Cuidado con la convención de ángulos del curso: $\\phi$ es el polar y $\\theta$ el azimutal. La monodromía que cuantiza $m$ se aplica al azimutal.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Convertir la ecuación 3D relativa en una EDO unidimensional para $u(r)=rR(r)$ con el potencial efectivo, y fijar $\\ell(\\ell+1)$ y $m$ del bloque angular.',
        },
        {
          kind: 'knowledge',
          text: 'Laplaciano en esféricas, armónicos esféricos $Y_\\ell^m$ como autoestados de $\\hat L^2$, monodromía del ángulo azimutal, y la regularidad de $R$ en el origen.',
        },
        {
          kind: 'approach',
          text: 'Como $V=V(r)$ es **central**, la simetría permite (y sugiere) separar $\\Psi(r,\\phi,\\theta)=R(r)\\,Y_\\ell^m(\\phi,\\theta)$ — convención de ángulos del curso: $\\phi$ polar, $\\theta$ azimutal, al revés que Griffiths. Después, el cambio $u=rR$ elimina el término $\\tfrac{2}{r}R\'$ — y se muestra la sustitución completa, no solo el resultado.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Insertar $\\Psi=RY$ en la TISE.** La ecuación relativa con el laplaciano esférico (convención del curso: $\\phi$ polar, $\\theta$ azimutal):\n$$-\\frac{\\hbar^{2}}{2\\mu}\\left[\\frac{1}{r^{2}}\\frac{\\partial}{\\partial r}\\!\\left(r^{2}\\frac{\\partial\\Psi}{\\partial r}\\right)+\\frac{1}{r^{2}\\sin\\phi}\\frac{\\partial}{\\partial\\phi}\\!\\left(\\sin\\phi\\frac{\\partial\\Psi}{\\partial\\phi}\\right)+\\frac{1}{r^{2}\\sin^{2}\\phi}\\frac{\\partial^{2}\\Psi}{\\partial\\theta^{2}}\\right]-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}\\Psi=E\\Psi.$$\nCon $\\Psi=RY$: las derivadas de $R$ no tocan a $Y$ ni viceversa (variables distintas), y $V$ no toca ángulos. Se divide entre $RY$ y se multiplica por $r^{2}$; todo lo angular queda a un lado:\n$$\\underbrace{\\frac{1}{R}\\frac{d}{dr}\\!\\left(r^{2}\\frac{dR}{dr}\\right)+\\frac{2\\mu r^{2}}{\\hbar^{2}}\\left(E+\\frac{e^{2}}{4\\pi\\varepsilon_0 r}\\right)}_{\\text{función de }r\\text{ solamente}}=\\underbrace{-\\frac{1}{Y}\\left[\\frac{1}{\\sin\\phi}\\frac{\\partial}{\\partial\\phi}\\!\\left(\\sin\\phi\\frac{\\partial Y}{\\partial\\phi}\\right)+\\frac{1}{\\sin^{2}\\phi}\\frac{\\partial^{2}Y}{\\partial\\theta^{2}}\\right]}_{\\text{función de los ángulos solamente}}.$$\nEl lado izquierdo no cambia si giras los ángulos; el derecho no cambia si mueves $r$. Si la igualdad vale para **todo** $(r,\\text{ángulos})$, mover solo $r$ cambiaría la izquierda y no la derecha: ambos lados deben valer la misma **constante** $\\lambda$.\n**Paso 2 — El bloque angular.** Para la parte azimutal $\\Theta(\\theta)\\propto e^{im\\theta}$: la función de onda debe ser **unívoca** al dar una vuelta ($\\theta$ y $\\theta+2\\pi$ son el mismo punto físico):\n$$e^{im\\left(\\theta+2\\pi\\right)}=e^{im\\theta}\\ \\\\Longrightarrow\\ e^{i2\\pi m}=1\\ \\Longrightarrow\\ m\\in\\mathbb{Z}.$$\nLa parte polar $\\Theta(\\phi)$ resuelve la ecuación de Legendre asociada con parámetro $\\lambda$; sus soluciones **regulares en los polos** $\\phi=0,\\pi$ existen solo si la serie corta, y el corte ocurre exactamente en $\\lambda=\\ell(\\ell+1)$ con $\\ell=0,1,2,\\dots$ (el mismo mecanismo de terminación del Frobenius del literal c: sin corte, $\\Theta$ diverge en un polo). El grado del polinomio exige además $|m|\\le\\ell$. El bloque angular completo son los armónicos esféricos $Y_\\ell^{m}$, ortonormales — y **idénticos para cualquier potencial central**: no se volvieron a tocar.\n**Paso 3 — El cambio $u=rR$, con la sustitución explícita.** Con $R=u/r$: $R\'=\\tfrac{u\'}{r}-\\tfrac{u}{r^{2}}$, luego $r^{2}R\'=ru\'-u$, y derivando: $\\tfrac{d}{dr}(r^{2}R\')=u\'+ru\'\'-u\'=ru\'\'$. Entonces el término radial del laplaciano se reduce:\n$$\\frac{1}{r^{2}}\\frac{d}{dr}\\!\\left(r^{2}\\frac{dR}{dr}\\right)=\\frac{1}{r^{2}}\\left(ru\'\'\\right)=\\frac{u\'\'}{r}.$$\nSustituyendo en la ecuación radial ($\\lambda=\\ell(\\ell+1)$) y multiplicando **todo** por $r$:\n$$-\\frac{\\hbar^{2}}{2\\mu}\\frac{d^{2}u}{dr^{2}}+\\left[-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}+\\frac{\\hbar^{2}\\ell\\left(\\ell+1\\right)}{2\\mu r^{2}}\\right]u=Eu.$$\nEl término $\\tfrac{\\hbar^{2}\\ell(\\ell+1)}{2\\mu r^{2}}$ es la **barrera centrífuga**: en la ecuación original estaba escondido dentro del laplaciano angular; con $u$ explícita, se lee como un potencial extra que crece cerca del centro.\n**Paso 4 — Condiciones de frontera.** (i) $u(0)=0$: $R=u/r$ debe ser finita en el origen ⇒ $u$ debe anularse al menos linealmente. (ii) $u\\to0$ cuando $r\\to\\infty$: exigiendo normalización $\\int_{0}^{\\infty}|u|^{2}dr=1$ (nótese: la norma se integra con $|u|^{2}dr$, porque $\\int|\\Psi|^{2}d^{3}r=\\int|R|^{2}r^{2}dr=\\int|u|^{2}dr$ — el $r^{2}$ del cascarón se comió el $1/r^{2}$ de $|R|^{2}$).',
        },
        {
          kind: 'justification',
          text: 'La separación $R\\cdot Y$ es válida porque $V(r)$ no acopla $r$ con los ángulos: el bloque angular es el **mismo para cualquier potencial central** (por eso $Y_\\ell^m$ se reutiliza en el pozo esférico, en el hidrógeno y en el oscilador). El valor $\\lambda=\\ell(\\ell+1)$ no se elige: lo impone la regularidad de la ecuación polar (sin corte de la serie, divergencia en los polos). Y el cambio $u=rR$ es legal porque solo reescribe la función (biyección entre $R$ finita y $u$ con $u(0)=0$); su fruto: la ecuación queda 1D de la forma estándar $-\\tfrac{\\hbar^2}{2\\mu}u\'\'+V_{ef}u=Eu$ sobre el semieje $r\\ge0$ — idéntica a las de §2.2, con potencial efectivo $V_{ef}=-\\tfrac{e^2}{4\\pi\\varepsilon_0r}+\\tfrac{\\hbar^2\\ell(\\ell+1)}{2\\mu r^2}$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,-\\frac{\\hbar^{2}}{2\\mu}\\frac{d^{2}u}{dr^{2}}+\\left[\\underbrace{-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}}_{\\text{coulombiano}}+\\underbrace{\\frac{\\hbar^{2}\\ell\\left(\\ell+1\\right)}{2\\mu r^{2}}}_{\\text{barrera centrífuga}}\\right]u=Eu,\\quad r\\ge0\\,}$$\n$$\\boxed{\\,\\lambda=\\ell(\\ell+1),\\ \\ \\ell=0,1,2,\\dots,\\qquad m\\in\\mathbb{Z},\\ |m|\\le\\ell\\ \\ \\text{(monodromía + regularidad)}\\,}$$\nCon $u(0)=0$ (regularidad de $R=u/r$) y $u(\\infty)=0$ (normalización, $\\int|u|^{2}dr=1$).',
        },
        {
          kind: 'interpretation',
          text: 'La ecuación radial es «casi» un pozo de §2.2: $\\ell=0$ elimina la barrera y la partícula cae libre (aparte del coulombiano) hacia el centro. La barrera centrífuga crece al crecer $\\ell$: los estados con momento angular alto «sienten» un núcleo más lejano.',
        },
      ],
      links: [
        { label: '§4.1 · separación ψ=R·Y y u=rR', view: { name: 'ch4-topic', topicId: 'ch4-41' } },
        { label: '§4.2 · hidrógeno (cadena completa)', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Para energías ligadas $E<0$, introduzca $\\kappa=\\sqrt{2\\mu|E|}/\\hbar$ y la variable adimensional $\\rho=\\kappa r$. Analice el comportamiento asintótico de $u$ en $\\rho\\to\\infty$ y en $\\rho\\to0$, proponga el ansatz que absorbe ambos comportamientos y plantée la serie de potencias con su relación de recurrencia.',
      usesFrom: 'la ecuación radial efectiva del literal (b)',
      hints: [
        'Los dos extremos se analizan por separado: lejos manda el coulombiano apagado (u\'\'≈u), cerca manda la barrera (u ~ ρ^{ℓ+1}).',
        'Escribe $\\rho_0=\\mu e^2/(2\\pi\\varepsilon_0\\hbar^2\\kappa)$ — la energía está escondida ahí dentro. La serie $v=\\sum c_j\\rho^j$ con recursión; el corte llegará en (d).',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Factorizar el comportamiento asintótico de $u(\\rho)$ y convertir la ecuación de $u$ en una ecuación de polinomios $v(\\rho)$ con una serie y su recursión — con cada sustitución mostrada.',
        },
        {
          kind: 'knowledge',
          text: 'Análisis asintótico en los dos extremos; el parámetro sin dimensiones $\\rho_0$ (que contiene la energía); y la técnica de Frobenius: serie de potencias para lo que queda.',
        },
        {
          kind: 'approach',
          text: 'La táctica del profesor en las **tres** grabaciones de L29: nunca atacar la ecuación completa — primero «pelar» los comportamientos conocidos ($e^{-\\rho}$ lejos, $\\rho^{\\ell+1}$ cerca) con un ansatz, y solo después plantear la serie para el resto.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Reescribir la ecuación en $\\rho$.** Con $E=-|E|$ se define $\\kappa\\equiv\\sqrt{2\\mu|E|}/\\hbar$ y $\\rho\\equiv\\kappa r$, o sea $r=\\rho/\\kappa$. De la ecuación de $u$ (literal b): $u\'\'=\\tfrac{2\\mu}{\\hbar^{2}}\\left(V_{ef}-E\\right)u$ (solo álgebra: despejar $u\'\'$). Con $E=-|E|$: el $-E$ aporta $+|E|=\\hbar^{2}\\kappa^{2}/2\\mu$; el coulombiano negativo de $V_{ef}$ conserva su signo; la barrera también:\n$$\\frac{d^{2}u}{dr^{2}}=\\left[\\kappa^{2}-\\frac{2\\mu e^{2}}{4\\pi\\varepsilon_0\\hbar^{2}}\\frac{1}{r}+\\frac{\\ell\\left(\\ell+1\\right)}{r^{2}}\\right]u.$$\nCon $\\tfrac{1}{r}=\\tfrac{\\kappa}{\\rho}$ y $\\tfrac{d^{2}}{dr^{2}}=\\kappa^{2}\\tfrac{d^{2}}{d\\rho^{2}}$ (regla de la cadena: $\\tfrac{d}{dr}=\\kappa\\tfrac{d}{d\\rho}$), dividiendo por $\\kappa^{2}$:\n$$\\frac{d^{2}u}{d\\rho^{2}}=\\left[1-\\frac{\\rho_{0}}{\\rho}+\\frac{\\ell\\left(\\ell+1\\right)}{\\rho^{2}}\\right]u,\\qquad \\rho_{0}\\equiv\\frac{\\mu e^{2}}{2\\pi\\varepsilon_0\\hbar^{2}\\kappa}.$$\n**Paso 2 — Lejos** ($\\rho\\to\\infty$): los términos $\\tfrac{1}{\\rho}$ y $\\tfrac{1}{\\rho^{2}}$ mueren y queda $u\'\'\\approx u$, con soluciones $e^{\\pm\\rho}$. La creciente $e^{+\\rho}$ no es normalizable ($\\int^{\\infty}e^{2\\rho}d\\rho$ diverge): se impone el decaimiento\n$$u\\sim e^{-\\rho}\\ \\text{cuando }\\rho\\to\\infty.$$\n**Paso 3 — Cerca** ($\\rho\\to0$): domina el término más singular, $\\tfrac{\\ell(\\ell+1)}{\\rho^{2}}$; se ensaya una potencia $u\\sim\\rho^{s}$ (método estándar para el punto singular regular). Sustituyendo: $s(s-1)\\rho^{s-2}=\\ell(\\ell+1)\\rho^{s-2}$, o sea $s(s-1)=\\ell(\\ell+1)$, ecuación cuadrática con raíces\n$$s=\\ell+1\\ \\text{o}\\ s=-\\ell.$$\nLa $s=-\\ell$ se descarta: viola la frontera $u(0)=0$ para $\\ell\\ge1$ (y para $\\ell=0$ da $u\\to$ constante, o sea $R=u/r\\to$ infinito en el origen). Así que $u\\sim\\rho^{\\ell+1}$ cerca del cero.\n**Paso 4 — El ansatz que absorbe ambos.**\n$$u\\left(\\rho\\right)=\\rho^{\\ell+1}e^{-\\rho}\\,v\\left(\\rho\\right).$$\nSustitución (la clave: regla del producto). Con $f\\equiv\\rho^{\\ell+1}e^{-\\rho}$ y $u=fv$: $u\'\'=fv\'\'+2f\'v\'+f\'\'v$. Y de $\\ln f=(\\ell+1)\\ln\\rho-\\rho$:\n$$\\frac{f\'}{f}=\\frac{\\ell+1}{\\rho}-1,\\qquad \\frac{f\'\'}{f}=\\left(\\frac{\\ell+1}{\\rho}-1\\right)^{2}-\\frac{\\ell+1}{\\rho^{2}}=\\frac{\\ell\\left(\\ell+1\\right)}{\\rho^{2}}-\\frac{2\\left(\\ell+1\\right)}{\\rho}+1.$$\nLlevando esto a $\\tfrac{d^{2}u}{d\\rho^{2}}=\\left[1-\\tfrac{\\rho_{0}}{\\rho}+\\tfrac{\\ell(\\ell+1)}{\\rho^{2}}\\right]u$ y dividiendo por $f$: los términos $1$ y $\\tfrac{\\ell(\\ell+1)}{\\rho^{2}}$ **se cancelan a la vista** — exactamente los comportamientos que $f$ absorbió (por eso se los puso uno a uno en el ansatz). Lo que queda:\n$$v\'\'+\\left[\\frac{2\\left(\\ell+1\\right)}{\\rho}-2\\right]v\'+\\frac{\\rho_{0}-2\\left(\\ell+1\\right)}{\\rho}v=0.$$\n**Paso 5 — Serie de Frobenius.** Se propone $v=\\sum_{j=0}^{\\infty}c_{j}\\rho^{j}$ (la serie de $v$ no tiene por qué cortar... todavía). Sus derivadas: $v\'=\\sum(j+1)c_{j+1}\\rho^{j}$, $v\'\'=\\sum(j+1)(j+2)c_{j+2}\\rho^{j}$ (re-indexando para alinear potencias). Sustituyendo en la ecuación de $v$ multiplicada por $\\rho$ y extrayendo el coeficiente de $\\rho^{j}$ (cada término aporta: de $\\rho v\'\'$: $j(j+1)c_{j+1}$; de $\\left(2\\ell+2\\right)v\'$: $\\left(2\\ell+2\\right)(j+1)c_{j+1}$; de $-2\\rho v\'$: $-2jc_{j}$; de $\\left(\\rho_{0}-2\\ell-2\\right)v$: $\\left(\\rho_{0}-2\\ell-2\\right)c_{j}$):\n$$\\left(j+1\\right)\\left(j+2\\ell+2\\right)c_{j+1}=\\left[2\\left(j+\\ell+1\\right)-\\rho_{0}\\right]c_{j}\\ \\ \\Longrightarrow\\ \\ \\boxed{\\,c_{j+1}=\\frac{2\\left(j+\\ell+1\\right)-\\rho_{0}}{\\left(j+1\\right)\\left(j+2\\ell+2\\right)}\\;c_{j}\\,}$$\n(La misma recursión que el profesor derivó en pizarra en L29 — conviene saberla escribir de memoria).',
        },
        {
          kind: 'justification',
          text: 'Cada «pelado» del ansatz tiene su porqué: $e^{-\\rho}$ por normalización (Paso 2), $\\rho^{\\ell+1}$ por la frontera $u(0)=0$ (Paso 3 — y la otra raíz de la cuadrática muere por física, no por gusto). Con ambos absorbidos, la cancelación del Paso 4 no es suerte: es **diseño** — cada factor del ansatz mata exactamente un término de la ecuación. Lo que queda ($v$) es regular en $\\rho=0$ y de crecimiento moderado: candidato natural a serie de potencias. El parámetro $\\rho_0$ es adimensional y **contiene la energía desconocida** (a través de $\\kappa$): la cuantización no ha aparecido todavía — llegará en (d) al pedir que la serie corte.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,u\\left(\\rho\\right)=\\rho^{\\ell+1}e^{-\\rho}v\\left(\\rho\\right)\\,}$$\n$$\\boxed{\\,\\rho\\,v\'\'+\\left(2\\ell+2-2\\rho\\right)v\'+\\left(\\rho_{0}-2\\ell-2\\right)v=0,\\qquad c_{j+1}=\\frac{2\\left(j+\\ell+1\\right)-\\rho_{0}}{\\left(j+1\\right)\\left(j+2\\ell+2\\right)}\\,c_{j}\\,}$$\nAsintóticos: $u\\sim e^{-\\rho}$ (lejos, normalización) · $u\\sim\\rho^{\\ell+1}$ (cerca, frontera $u(0)=0$).',
        },
        {
          kind: 'interpretation',
          text: 'Todo el problema de la cuantización quedó reducido a **una fracción**: mientras la recursión siga produciendo coeficientes distintos de cero, $v$ es una serie infinita. El paso final (literal d) es el único lugar donde la física (normalización) puede actuar: exigiendo que la serie termine.',
        },
      ],
      links: [
        { label: '§4.2 · asintóticos y Frobenius paso a paso', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
        { label: 'Tarea 5 · 4.43 (manejo de Ψₙℓᵐ)', view: { name: 'tarea5-problem', problemId: 't5-3' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Imponga la terminación de la serie, defina el número cuántico principal $n$ y demuestre que $\\rho_0=2n$. Despeje la energía $E_n$, escriba las funciones propias completas $\\Psi_{n\\ell m}$ y calcule la degeneración del nivel $n$.',
      usesFrom: 'la recursión del literal (c)',
      hints: [
        'Si la serie no corta, v crece como e^{2ρ} y «blows up!» — la normalización la mata. ¿En qué j se puede cortar la recursión?',
        'La degeneración: cuántos pares (ℓ,m) hay con ℓ=0…n−1 y |m|≤ℓ. Suma 2ℓ+1.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Cerrar la cadena: terminación → $\\rho_0=2n$ → espectro $E_n$ → funciones propias → degeneración $n^2$ — con el despeje de la energía mostrado.',
        },
        {
          kind: 'knowledge',
          text: 'El criterio de terminación (si la serie es infinita, $v$ crece como $e^{2\\rho}$ y destruye la normalización), los polinomios de Laguerre asociados, y el conteo $\\sum_{\\ell=0}^{n-1}(2\\ell+1)$.',
        },
        {
          kind: 'approach',
          text: 'Pedir que la recursión **corte** en algún $j_{\\text{máx}}$: el numerador $2(j+\\ell+1)-\\rho_0$ debe anularse. Eso fija $\\rho_0$ en enteros, define $n$, y de ahí se despeja la energía — la «joya» de la cadena de L30.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Por qué la serie DEBE cortar.** Si la serie no terminara, para $j$ grande la recursión se vuelve $c_{j+1}\\approx\\tfrac{2j}{j^{2}}c_{j}=\\tfrac{2}{j}c_{j}$, o sea $c_{j}\\approx\\tfrac{2^{j}}{j!}c_{0}$. Esos son exactamente los coeficientes de $e^{2\\rho}$, porque $e^{2\\rho}=\\sum_{j}\\tfrac{(2\\rho)^{j}}{j!}$ también cumple $\\tfrac{\\text{término}_{j+1}}{\\text{término}_{j}}=\\tfrac{2\\rho}{j+1}$ — misma razón asintótica. Entonces la serie infinita reproduciría $v\\sim e^{2\\rho}$, y\n$$u=\\rho^{\\ell+1}e^{-\\rho}v\\sim\\rho^{\\ell+1}e^{+\\rho}\\to\\infty\\quad\\text{«blows up!»}$$\nLa normalización ($\\int|u|^{2}d\\rho$ finito) lo prohíbe: la serie **debe** terminar en un $j_{\\text{máx}}$ finito.\n**Paso 2 — La condición de corte y la definición de $n$.** La recursión se detiene si el **numerador** se anula exactamente en $j=j_{\\text{máx}}$ (entonces $c_{j_{\\text{máx}}+1}=0$ y todos los siguientes son cero):\n$$2\\left(j_{\\text{máx}}+\\ell+1\\right)-\\rho_{0}=0\\ \\Longrightarrow\\ \\rho_{0}=2\\left(j_{\\text{máx}}+\\ell+1\\right).$$\nSe define el número cuántico principal $n\\equiv j_{\\text{máx}}+\\ell+1$. Como $j_{\\text{máx}}\\ge0$ y $\\ell\\ge0$:\n$$\\rho_{0}=2n,\\qquad n=1,2,3,\\dots,\\qquad \\ell\\le n-1.$$\n(El rango $\\ell\\le n-1$ no es una regla de decoración: es $j_{\\text{máx}}\\ge0$.)\n**Paso 3 — Despeje de la energía, paso a paso.** $\\rho_{0}=\\tfrac{\\mu e^{2}}{2\\pi\\varepsilon_{0}\\hbar^{2}\\kappa}=2n$ ⇒ $\\kappa=\\tfrac{\\mu e^{2}}{4\\pi\\varepsilon_{0}\\hbar^{2}n}=\\tfrac{1}{na}$ con $a\\equiv\\tfrac{4\\pi\\varepsilon_{0}\\hbar^{2}}{\\mu e^{2}}$ (definiendo $a$). Ahora, de $E=-\\tfrac{\\hbar^{2}\\kappa^{2}}{2\\mu}$ (que es la definición de $\\kappa$ invertida: $\\kappa^{2}=\\tfrac{2\\mu|E|}{\\hbar^{2}}$):\n$$E_{n}=-\\frac{\\hbar^{2}}{2\\mu}\\frac{1}{n^{2}a^{2}}=-\\frac{\\hbar^{2}}{2\\mu n^{2}}\\cdot\\frac{\\mu^{2}e^{4}}{\\left(4\\pi\\varepsilon_{0}\\right)^{2}\\hbar^{4}}=-\\frac{\\mu e^{4}}{2\\left(4\\pi\\varepsilon_{0}\\right)^{2}\\hbar^{2}}\\frac{1}{n^{2}},$$\n(donde se usó $\\tfrac{1}{a^{2}}=\\tfrac{\\mu^{2}e^{4}}{(4\\pi\\varepsilon_0)^{2}\\hbar^{4}}$, que sale de elevar al cuadrado la definición de $a$). Numéricamente, con $\\mu\\approx m_{e}$:\n$$E_{n}=-\\frac{13{.}6\\ \\text{eV}}{n^{2}}\\qquad\\left(\\text{unidades atómicas del curso: }E_{n}=-\\tfrac{1}{2n^{2}}\\ \\text{Ha}\\right).$$\n**Paso 4 — Las funciones propias.** El $v$ que corta en $j_{\\text{máx}}=n-\\ell-1$ es (por definición) el polinomio de Laguerre asociado $L_{n-\\ell-1}^{2\\ell+1}$. Ensamblando todo el 3D ($R=u/r=\\rho^{\\ell}e^{-\\rho}v/\\kappa^{\\ell}$ re-empaca a $R_{n\\ell}(r)$):\n$$\\Psi_{n\\ell m}=R_{n\\ell}\\left(r\\right)\\,Y_{\\ell}^{m}\\!\\left(\\phi,\\theta\\right),\\qquad R_{n\\ell}\\propto\\left(\\tfrac{2r}{na}\\right)^{\\ell}e^{-r/na}L_{n-\\ell-1}^{2\\ell+1}\\!\\left(\\tfrac{2r}{na}\\right),\\quad \\ell=0,\\dots,n-1.$$\n**Paso 5 — Degeneración del nivel $n$.** Para $n$ fijo: $\\ell=0,\\dots,n-1$ y, por cada $\\ell$, $m=-\\ell,\\dots,\\ell$ ($2\\ell+1$ valores):\n$$g\\left(n\\right)=\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=2\\sum_{\\ell=0}^{n-1}\\ell+\\sum_{\\ell=0}^{n-1}1=2\\cdot\\frac{\\left(n-1\\right)n}{2}+n=n^{2},$$\n(usando $\\sum_{\\ell=0}^{n-1}\\ell=\\tfrac{(n-1)n}{2}$, la suma aritmética de Gauss). Por ejemplo $n=1$: un estado ($1s$); $n=2$: $1+3=4$ estados ($2s$ y los tres $2p$) ✓.',
        },
        {
          kind: 'justification',
          text: 'La terminación es el **único** punto donde la normalización actúa — y basta para cuantizar: fija $\\rho_0$ a enteros y, como $\\rho_0$ contiene a $\\kappa$ (o sea a $E$), el espectro cae solo. La comparación con $e^{2\\rho}$ del Paso 1 es la prueba de que la serie infinita es fatal (no una intuición: la razón término a término coincide con la de la exponencial). El rango $\\ell\\le n-1$ viene de $j_{\\text{máx}}\\ge0$. Y el conteo $n^{2}$ separa dos regalos: la degeneración en $m$ ($2\\ell+1$) es de la simetría rotacional (cualquier potencial central la tiene); la degeneración en $\\ell$ es la «accidental» del coulombiano — ningún potencial genérico la produce.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\rho_{0}=2n,\\qquad E_{n}=-\\frac{\\mu e^{4}}{2\\left(4\\pi\\varepsilon_{0}\\right)^{2}\\hbar^{2}}\\frac{1}{n^{2}}=-\\frac{13{.}6\\ \\text{eV}}{n^{2}},\\qquad n=1,2,3,\\dots\\,}$$\n$$\\boxed{\\,\\Psi_{n\\ell m}=R_{n\\ell}\\left(r\\right)\\,Y_{\\ell}^{m}\\!\\left(\\phi,\\theta\\right),\\qquad \\ell=0,\\dots,n-1,\\quad m=-\\ell,\\dots,\\ell\\,}$$\n$$\\boxed{\\,g\\left(n\\right)=\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=n^{2}\\ \\text{estados por nivel}\\,}$$\nEjemplos: $n=1$ → 1 estado ($1s$) · $n=2$ → 4 ($2s$ + tres $2p$) · $n=3$ → 9.',
        },
        {
          kind: 'interpretation',
          text: 'La frase que cierra la cadena: «separé, pelé los asintóticos, Frobenius me dio una recursión que solo es normalizable si corta — y el corte ES el espectro». La energía de ionización ($13{.}6$ eV) es $|E_1|$; las transiciones entre niveles $E_n$ producen las series espectrales (Lyman, Balmer — la versión 3 las desarrolla).',
        },
      ],
      links: [
        { label: '§4.2 · terminación de la serie (EL paso del examen)', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
        { label: 'Tarea 5 · 4.43 (Ψ₃₂₁ y ⟨r⟩)', view: { name: 'tarea5-problem', problemId: 't5-3' } },
      ],
    },
  ],
  commonMistakes: [
    'Saltar $u(0)=0$ o $u\\to0$: sin las dos fronteras la serie no está sujeta a nada y el espectro no emerge.',
    'Olvidar que $\\rho_0$ **contiene** a $E$ (a través de $\\kappa$): decir «$\\rho_0=2n$» es una condición sobre la energía, no un dato.',
    'Escribir mal la recursión: el denominador es $(j+1)(j+2\\ell+2)$ y el numerador $2(j+\\ell+1)-\\rho_0$ — con el 2 multiplicando a TODO el paréntesis.',
    'Definir $n=j_{\\text{máx}}+\\ell+1$ y a la vez olvidar el rango $\\ell\\le n-1$ al contar la degeneración (el conteo $n^2$ lo necesita).',
    'Usar $\\theta$ como polar: en los apuntes del curso $\\phi$ es el polar y $\\theta$ el azimutal — la monodromía se aplica al azimutal $\\theta$.',
  ],
  links: [
    { label: '§4.2 · hidrógeno completo', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
    { label: '§5.1 · CM/relativa/µ (literal a)', view: { name: 'ch5-topic', topicId: 'ch5-51' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 3 · Partículas idénticas: distinguibles → P̂ → Ψ± → espín
// ─────────────────────────────────────────────────────────────────────────────
const P3: ExamProblem = {
  id: 'p3',
  number: 3,
  theme: 'identical',
  themeLabel: 'Partículas idénticas',
  title: 'Distinguibles, bosones, fermiones — y dos electrones con espín',
  statement:
    '**«Identical particles: distinguishable, bosons and fermions.»** Analice el estado de dos partículas cuando son distinguibles y cuando son idénticas, construya los estados simétricos y antisimétricos, y aplique el resultado a dos electrones de espín $\\tfrac12$ en el mismo orbital.',
  minutes: 40,
  lectures: 'L40 · L41 · L42 · L43 · L44',
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba el Hamiltoniano de dos partículas y el estado general cuando son DISTINGUIBLES, con una en el estado $\\psi_a$ y la otra en $\\psi_b$. ¿Qué observable distingue físicamente «partícula 1 en $a$» de «partícula 2 en $a$»?',
      hints: [
        'Con etiquetas medibles, el estado es un producto — la etiqueta es parte del observable.',
        'El proyector sobre a de la partícula 1 es |a⟩⟨a| ⊗ 1: actúa solo en el primer factor.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Establecer el punto de partida: dos partículas con etiquetas medibles, su Hamiltoniano, su estado producto y el observable que responde «¿cuál está dónde?».',
        },
        {
          kind: 'knowledge',
          text: 'El espacio de estados de dos partículas (producto tensorial), el Hamiltoniano de dos cuerpos, y la noción de observable que actúa sobre una sola partícula (proyector tensorizado).',
        },
        {
          kind: 'approach',
          text: 'Escribir $\\hat{\\mathcal H}$ con las dos cinéticas y la interacción general $V(\\vec r_1,\\vec r_2)$; para distinguibles, el estado etiquetado es el producto $\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)$. El observable discriminador se construye y se **prueba** actuando sobre el estado.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El Hamiltoniano general de dos partículas:**\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2m}\\nabla_{1}^{2}-\\frac{\\hbar^{2}}{2m}\\nabla_{2}^{2}+V\\left(\\vec r_{1},\\vec r_{2}\\right).$$\n**Paso 2 — El estado de dos distinguibles.** Si las partículas son distinguibles (p. ej. un electrón y un muón), «la partícula 1 en $\\psi_a$ y la 2 en $\\psi_b$» es el producto\n$$\\Psi\\left(\\vec r_{1},\\vec r_{2}\\right)=\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right),$$\ny el estado «intercambiado» $\\psi_{b}(\\vec r_{1})\\psi_{a}(\\vec r_{2})$ es **otro estado**, linealmente independiente: hay dos estados físicos distintos ahí.\n**Paso 3 — El observable que las distingue (y su verificación).** La pregunta «¿está la partícula **1** en $a$?» la responde el proyector tensorizado\n$$\\hat{\\Pi}_{a}^{\\left(1\\right)}=\\left|a\\right\\rangle\\!\\left\\langle a\\right|\\otimes\\mathbb{1},$$\nque actúa solo sobre el primer factor. Se **comprueba** con el producto del Paso 2: $\\left(\\hat\\Pi_a^{(1)}\\right)\\left[\\psi_{a}(\\vec r_{1})\\psi_{b}(\\vec r_{2})\\right]=\\left\\langle a|\\psi_{a}\\right\\rangle\\psi_{a}(\\vec r_{1})\\,\\psi_{b}(\\vec r_{2})=\\psi_{a}(\\vec r_{1})\\psi_{b}(\\vec r_{2})$ — autoestado con autovalor 1 («sí, la 1 está en $a$»). En cambio sobre el intercambiado: $\\left\\langle a|\\psi_{b}\\right\\rangle=0$ ⇒ autovalor 0. El observable existe y funciona.',
        },
        {
          kind: 'justification',
          text: 'La etiqueta (1, 2) es un grado de libertad **observable** cuando las partículas son distinguibles: el experimento puede identificar cuál es cuál (carga distinta, masa distinta...). Por eso el espacio de estados es el producto tensorial y hay estados etiquetados independientes. La verificación del Paso 3 es lo que convierte al proyector en «el» observable: sus autovalores (1/0) responden literalmente la pregunta.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\Psi=\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\ \\ \\text{(y el intercambiado es OTRO estado)}\\,}$$\n$$\\boxed{\\,\\hat{\\Pi}_{a}^{\\left(1\\right)}=\\left|a\\right\\rangle\\!\\left\\langle a\\right|\\otimes\\mathbb{1}\\ \\ \\text{responde: «¿está la partícula 1 en }a\\text{?»}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Todo el drama de «idénticas» será que ese observable **deja de existir**: ningún experimento podrá distinguir los dos órdenes — y la teoría tendrá que restringir los estados para reflejarlo (literal b).',
        },
      ],
      links: [
        { label: '§5.1 · dos partículas (Hamiltoniano y producto)', view: { name: 'ch5-topic', topicId: 'ch5-51' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Defina el operador de intercambio $\\hat P$. Demuestre que para partículas idénticas $[\\hat P,\\hat{\\mathcal H}]=0$ y que $\\hat P^{2}=\\mathbb 1$, y deduzca que sus valores propios solo pueden ser $\\lambda=\\pm1$ (bosones y fermiones).',
      hints: [
        'La vía directa: P̂HΨ = evaluar el Hamiltoniano con los argumentos intercambiados — y H es simétrico bajo 1↔2.',
        'La técnica maestra del profesor: ⟨Ψ|[P̂,H]|Ψ⟩ = 0 usando hermiticidad de P̂ («P is an observable»).',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir el operador cuyo autovalor clasifica a las partículas idénticas: definir $\\hat P$, probar que conmuta con $\\hat{\\mathcal H}$ (por dos vías, cada igualdad etiquetada) y acotar sus valores propios a $\\pm1$.',
        },
        {
          kind: 'knowledge',
          text: 'Definición de $\\hat P$ como swap de argumentos, hermiticidad (es un observable), y el hecho algebraico: si $\\hat A^2=\\mathbb 1$ entonces sus valores propios satisfacen $\\lambda^2=1$.',
        },
        {
          kind: 'approach',
          text: 'Dos vías (el profesor mostró ambas en L42): la **directa**, evaluando $\\hat P\\hat{\\mathcal H}\\Psi$ con el Hamiltoniano simétrico — cada igualdad con su etiqueta — y la de valores esperados $\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=0$ vía el re-etiquetado de variables mudas de integración.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El operador.** El intercambio se define por su acción: intercambia los argumentos,\n$$\\left(\\hat P\\Psi\\right)\\left(\\vec r_{1},\\vec r_{2}\\right)=\\Psi\\left(\\vec r_{2},\\vec r_{1}\\right).$$\nEs hermítico: $\\langle\\Phi|\\hat P\\Psi\\rangle=\\int\\Phi^{*}(r_{1},r_{2})\\Psi(r_{2},r_{1})\\,d^{3}r_{1}d^{3}r_{2}$; cambiando el nombre de las variables mudas $r_{1}\\leftrightarrow r_{2}$ (la integral no cambia: es el mismo dominio) queda $\\int\\Phi^{*}(r_{2},r_{1})\\Psi(r_{1},r_{2})=\\int(\\hat P\\Phi)^{*}\\Psi=\\langle\\hat P\\Phi|\\Psi\\rangle$ ✓ — «$\\hat P$ is an observable».\n**Paso 2 — Vía directa para $[\\hat P,\\hat{\\mathcal H}]=0$.** Para partículas idénticas el Hamiltoniano es **simétrico**: $\\hat{\\mathcal H}(r_{1},r_{2})=\\hat{\\mathcal H}(r_{2},r_{1})$ (mismas masas, interacción que no distingue etiquetas). Entonces, aplicado a cualquier $\\Psi$, cada igualdad con su porqué:\n$$\\left(\\hat P\\left[\\hat{\\mathcal H}\\Psi\\right]\\right)\\left(r_{1},r_{2}\\right)=\\left[\\hat{\\mathcal H}\\Psi\\right]\\left(r_{2},r_{1}\\right)=\\hat{\\mathcal H}\\left(r_{2},r_{1}\\right)\\Psi\\left(r_{2},r_{1}\\right)$$\n(definición de $\\hat P$; luego el operador actúa sobre el punto en que se lo evalúa) y siguiendo:\n$$=\\hat{\\mathcal H}\\left(r_{1},r_{2}\\right)\\Psi\\left(r_{2},r_{1}\\right)=\\left(\\hat{\\mathcal H}\\left[\\hat P\\Psi\\right]\\right)\\left(r_{1},r_{2}\\right),$$\n(simetría de $\\hat{\\mathcal H}$; luego la definición de $\\hat P$ otra vez). Es decir $\\hat P\\hat{\\mathcal H}=\\hat{\\mathcal H}\\hat P$ sobre cualquier estado: **conmutan**.\n**Paso 3 — Vía de valores esperados (la técnica $\\langle[A,\\mathcal H]\\rangle=0$ del profesor).** Se calcula $\\langle\\Psi|\\hat{\\mathcal H}|\\hat P\\Psi\\rangle$ y se re-etiquetan las variables mudas $r_1\\leftrightarrow r_2$ dentro de la integral (legítimo: es el mismo dominio de integración):\n$$\\langle\\Psi|\\hat{\\mathcal H}|\\hat P\\Psi\\rangle=\\int\\Psi^{*}\\left(r_{1},r_{2}\\right)\\hat{\\mathcal H}\\left(r_{1},r_{2}\\right)\\Psi\\left(r_{2},r_{1}\\right)=\\int\\Psi^{*}\\left(r_{2},r_{1}\\right)\\hat{\\mathcal H}\\left(r_{2},r_{1}\\right)\\Psi\\left(r_{1},r_{2}\\right)$$\n$$=\\int\\left(\\hat P\\Psi\\right)^{*}\\left(r_{1},r_{2}\\right)\\hat{\\mathcal H}\\left(r_{1},r_{2}\\right)\\Psi\\left(r_{1},r_{2}\\right)=\\langle\\hat P\\Psi|\\hat{\\mathcal H}|\\Psi\\rangle,$$\ndonde el paso del medio usó la **simetría** $\\hat{\\mathcal H}(r_2,r_1)=\\hat{\\mathcal H}(r_1,r_2)$. Con la hermiticidad de $\\hat P$ ($\\langle\\Psi|\\hat P=\\langle\\hat P\\Psi|$): $\\langle\\Psi|\\hat P\\hat{\\mathcal H}|\\Psi\\rangle=\\langle\\hat P\\Psi|\\hat{\\mathcal H}|\\Psi\\rangle=\\langle\\Psi|\\hat{\\mathcal H}|\\hat P\\Psi\\rangle$ ⇒ $\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=0$ para todo $\\Psi$.\n**Paso 4 — $\\hat P^{2}=\\mathbb 1$ y los valores propios.** Intercambiar dos veces es no hacer nada: $\\hat P^{2}\\Psi(r_{1},r_{2})=\\hat P\\Psi(r_{2},r_{1})=\\Psi(r_{1},r_{2})$ para todo $\\Psi$ ⇒ $\\hat P^{2}=\\mathbb 1$. Si $\\hat P\\Psi=\\lambda\\Psi$, aplicando $\\hat P$ otra vez: $\\Psi=\\hat P^{2}\\Psi=\\lambda^{2}\\Psi$ ⇒\n$$\\lambda=\\pm1.$$\nY como $\\hat P$ conmuta con $\\hat{\\mathcal H}$, los autoestados de la energía pueden elegirse como autoestados de $\\hat P$: **simétricos** ($\\lambda=+1$, bosones) o **antisimétricos** ($\\lambda=-1$, fermiones).',
        },
        {
          kind: 'justification',
          text: 'El paso no trivial es la simetría de $\\hat{\\mathcal H}$: para partículas idénticas, intercambiar etiquetas no cambia el Hamiltoniano (mismas masas, misma interacción) — de ahí salen ambas vías. La hermiticidad de $\\hat P$ (Paso 1) importa porque la demostró el re-etiquetado de variables mudas, el mismo truco del Paso 3: no es magia, es que el dominio de integración es simétrico. La restricción $\\lambda=\\pm1$ es puramente algebraica: $\\hat P$ es observable hermítico con $\\hat P^2=\\mathbb 1$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\hat P\\Psi\\left(\\vec r_{1},\\vec r_{2}\\right)=\\Psi\\left(\\vec r_{2},\\vec r_{1}\\right),\\qquad \\hat P^{2}=\\mathbb 1,\\qquad [\\hat P,\\hat{\\mathcal H}]=0\\,}$$\n$$\\boxed{\\,\\lambda=\\pm1:\\ \\ +1\\ \\text{bosones (simétricos)},\\quad -1\\ \\text{fermiones (antisimétricos)}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La clasificación no es un postulado arbitrario: es la única compatible con que las etiquetas no sean observables. La fase general $e^{i\\theta}$ que el profesor escribió primero se reduce a $\\theta=n\\pi$ ⇒ $\\pm1$ (por $\\hat P^2=\\mathbb 1$): «la simetría fija la forma de la solución» — el mismo patrón de la monodromía y de Bloch.',
        },
      ],
      links: [
        { label: '§5.1.1 · operador P̂ y Pauli (dos vías)', view: { name: 'ch5-topic', topicId: 'ch5-52' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Construya los estados simétrico y antisimétrico normalizados para dos partículas idénticas en estados distintos $\\psi_a\\ne\\psi_b$. Verifique que son autoestados de $\\hat P$ con $\\lambda=\\pm1$ y discute qué ocurre en el caso $a=b$ (principio de Pauli).',
      usesFrom: 'los valores propios $\\lambda=\\pm1$ del literal (b)',
      hints: [
        'Combina el producto y el intercambiado: Ψ± = A[ψa(1)ψb(2) ± ψb(1)ψa(2)]. ¿Con qué A queda normalizado? (usa que a y b son ortogonales).',
        'Caso a=b: la antisimétrica se anula idénticamente — ahí vive Pauli. La general con δab es la fórmula unificada de la clase.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir $\\Psi_\\pm$ normalizadas (el cálculo de la norma, completo), verificar la autoestadidad de $\\hat P$ explícitamente, y examinar el caso degenerado $a=b$.',
        },
        {
          kind: 'knowledge',
          text: 'La construcción de combinaciones simétricas/antisimétricas, la ortogonalidad $\\langle\\psi_a|\\psi_b\\rangle=0$ (para $a\\ne b$), y la delta de Kronecker $\\delta_{ab}$.',
        },
        {
          kind: 'approach',
          text: 'Sumar y restar el producto y su intercambiado; el problema técnico es el factor de normalización $A$, que se resuelve expandiendo la norma **cuatro términos**. La fórmula unificada con $\\delta_{ab}$ (la de L42) cubre el caso $a=b$ de golpe.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — La combinación.** Para $\\psi_a\\ne\\psi_b$ (ortonormales, $\\langle\\psi_a|\\psi_b\\rangle=0$):\n$$\\Psi_{\\pm}=A\\left[\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\pm\\psi_{b}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)\\right].$$\n**Paso 2 — La norma, expandida.** $\\|\\Psi_\\pm\\|^{2}=\\langle\\Psi_\\pm|\\Psi_\\pm\\rangle$ abre en **cuatro** términos:\n$$\\|\\Psi_{\\pm}\\|^{2}=|A|^{2}\\left[\\underbrace{\\langle ab|ab\\rangle}_{=1}+\\underbrace{\\langle ab|ba\\rangle}_{=\\langle a|b\\rangle\\langle b|a\\rangle=0}\\pm\\underbrace{\\langle ab|ba\\rangle}_{=0}\\pm\\underbrace{\\langle ba|ab\\rangle}_{=0}+\\underbrace{\\langle ba|ba\\rangle}_{=1}\\right]=2|A|^{2},$$\n(donde $\\langle ab|ba\\rangle$ se factoriza en las dos integrales 1D: $\\langle\\psi_a|\\psi_b\\rangle\\langle\\psi_b|\\psi_a\\rangle=0$ por ortogonalidad). Exigiendo norma 1: $A=\\tfrac{1}{\\sqrt2}$:\n$$\\Psi_{\\pm}=\\frac{1}{\\sqrt{2}}\\left[\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\pm\\psi_{b}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)\\right].$$\n**Paso 3 — Verificación de autoestadidad (explícita).** $\\hat P$ intercambia $\\vec r_{1}\\leftrightarrow\\vec r_{2}$ en los dos términos:\n$$\\hat P\\Psi_{\\pm}=\\tfrac{1}{\\sqrt2}\\left[\\psi_{a}\\left(\\vec r_{2}\\right)\\psi_{b}\\left(\\vec r_{1}\\right)\\pm\\psi_{b}\\left(\\vec r_{2}\\right)\\psi_{a}\\left(\\vec r_{1}\\right)\\right]=\\tfrac{1}{\\sqrt{2}}\\left[\\psi_{b}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)\\pm\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\right]=\\pm\\Psi_{\\pm}$$\n(la suma se reordena a sí misma; la resta cambia de signo). $\\lambda=\\pm1$ ✓.\n**Paso 4 — La fórmula unificada con $\\delta_{ab}$ (cubre $a=b$ de golpe).** Si no se asume ortogonalidad, los términos cruzados del Paso 2 valen $\\pm|\\langle\\psi_a|\\psi_b\\rangle|^{2}=\\pm\\delta_{ab}$, y la norma queda $2|A|^{2}(1\\pm\\delta_{ab})$. De ahí la fórmula de la clase:\n$$\\Psi_{\\pm}=\\frac{\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\pm\\psi_{a}\\left(\\vec r_{2}\\right)\\psi_{b}\\left(\\vec r_{1}\\right)}{\\sqrt{2\\left(1\\pm\\delta_{ab}\\right)}}.$$\n**Paso 5 — Caso $a=b$.** La simétrica da $\\Psi_{+}=\\tfrac{2\\psi_{a}(\\vec r_{1})\\psi_{a}(\\vec r_{2})}{\\sqrt{2\\cdot2}}=\\psi_{a}(\\vec r_{1})\\psi_{a}(\\vec r_{2})$: perfectamente válida (bosones comparten). La antisimétrica da\n$$\\Psi_{-}=\\frac{\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)-\\psi_{a}\\left(\\vec r_{2}\\right)\\psi_{a}\\left(\\vec r_{1}\\right)}{\\sqrt{2\\left(1-1\\right)}}\\equiv 0$$\n— **el estado vacío** («empty state»): el numerador es la resta de dos cosas idénticas. Dos fermiones idénticos no pueden ocupar el mismo estado de una partícula: **principio de Pauli**.',
        },
        {
          kind: 'justification',
          text: 'La resta de dos términos idénticos se aniquila: eso es todo Pauli — no hay fuerza, hay aritmética. El denominador $\\sqrt{2(1\\pm\\delta_{ab})}$ avisa del mismo hecho (para fermiones con $a=b$ sería una división $0/0$). La normalización $1/\\sqrt2$ quedó **calculada**, no adivinada: es la raíz del número de términos ortonormales.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\Psi_{\\pm}=\\frac{\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\pm\\psi_{b}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)}{\\sqrt{2\\left(1\\pm\\delta_{ab}\\right)}},\\qquad \\hat P\\Psi_{\\pm}=\\pm\\Psi_{\\pm}\\,}$$\n$$\\boxed{\\,a=b\\ \\text{con fermiones}:\\ \\Psi_{-}\\equiv0\\ \\ \\text{(principio de Pauli)}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Para fermiones el caso $a=b$ está prohibido **al menos que** haya otro grado de libertad que diferencie a las partículas — el espín (↑ y ↓ son estados distintos). Esa es la razón física de que «solo ↑ y ↓ compartan nivel», y lleva directo al literal (d).',
        },
      ],
      links: [
        { label: '§5.1.1 · Ψ± normalizadas y δab', view: { name: 'ch5-topic', topicId: 'ch5-52' } },
        { label: '§5.1.2 · pozo a dos partículas (5E₁)', view: { name: 'ch5-topic', topicId: 'ch5-53' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Dos electrones (espín $\\tfrac12$) ocupan el MISMO orbital espacial $\\psi_a$. Escriba $\\vec S_1\\cdot\\vec S_2$ en la base $\\{|\\uparrow\\uparrow\\rangle,|\\uparrow\\downarrow\\rangle,|\\downarrow\\uparrow\\rangle,|\\downarrow\\downarrow\\rangle\\}$ usando las matrices de Pauli, determine el estado de espín permitido y verifique su valor $\\langle\\vec S_1\\cdot\\vec S_2\\rangle$ con la identidad $\\vec S_1\\cdot\\vec S_2=\\tfrac12\\left(\\vec S^{2}-\\vec S_{1}^{2}-\\vec S_{2}^{2}\\right)$.',
      usesFrom: 'la condición de antisimetría total del literal (c)',
      hints: [
        'El estado TOTAL (espacial⊗espín) debe ser antisimétrico. La parte espacial ψa(1)ψa(2) es simétrica → ¿qué le toca al espín?',
        'S₁·S₂ = (ħ²/4)(σx⊗σx + σy⊗σy + σz⊗σz): arma la matriz 4×4 y diagonaliza. El autovalor −3ħ²/4 es el singlete.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Determinar el estado de espín de dos electrones en el mismo orbital, construyendo $\\vec S_1\\cdot\\vec S_2$ con matrices de Pauli explícitas (entrada por entrada), diagonalizando, y verificando con la identidad del operador total $\\vec S$.',
        },
        {
          kind: 'knowledge',
          text: 'Matrices de Pauli $\\sigma_x,\\sigma_y,\\sigma_z$ con $\\vec S=\\tfrac{\\hbar}{2}\\vec\\sigma$; producto tensorial $\\sigma_i\\otimes\\sigma_i$; la regla espín⊗espacio: el estado total del electrón es $\\Psi(\\vec r)\\chi(s)$ y la antisimetría es del TOTAL.',
        },
        {
          kind: 'approach',
          text: 'La parte espacial $\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)$ es **simétrica** (es el caso $a=b$ del literal c). Como el estado total debe ser antisimétrico, el factor de espín debe ser **antisimétrico**: el singlete. Se construye la matriz, se diagonaliza el bloque central con el polinomio característico y se verifica con la identidad de $\\vec S^2$ — doble verificación, el patrón del profesor.',
        },
        {
          kind: 'development',
          text: '**Paso 0 — La regla del juego (espín⊗espacio).** El estado completo de DOS electrones es $\\Psi(\\vec r_1,\\vec r_2)\\,\\chi(s_1,s_2)$, y el requisito de antisimetría es del **TOTAL**: $\\hat P_{12}$ intercambia a la vez posiciones y espinores. Con la espacial $\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)$ simétrica, el espín debe compensar con signo $-$.\n**Paso 1 — Armar $\\vec S_1\\cdot\\vec S_2$.** Con $\\vec S_1=\\tfrac{\\hbar}{2}\\vec\\sigma\\otimes\\mathbb 1$ y $\\vec S_2=\\tfrac{\\hbar}{2}\\,\\mathbb 1\\otimes\\vec\\sigma$:\n$$\\vec S_{1}\\cdot\\vec S_{2}=\\tfrac{\\hbar^{2}}{4}\\left(\\sigma_{x}\\otimes\\sigma_{x}+\\sigma_{y}\\otimes\\sigma_{y}+\\sigma_{z}\\otimes\\sigma_{z}\\right).$$\nCon las acciones elementales $\\sigma_{x}|\\uparrow\\rangle=|\\downarrow\\rangle$, $\\sigma_{y}|\\uparrow\\rangle=i|\\downarrow\\rangle$, $\\sigma_{y}|\\downarrow\\rangle=-i|\\uparrow\\rangle$, $\\sigma_{z}|\\uparrow\\rangle=+|\\uparrow\\rangle$, $\\sigma_{z}|\\downarrow\\rangle=-|\\downarrow\\rangle$ se calcula **cada bloque de la base**. Ejemplo de por qué aparece el 2 fuera de la diagonal: sobre $|\\uparrow\\downarrow\\rangle$,\n$$\\sigma_{x}\\otimes\\sigma_{x}|\\uparrow\\downarrow\\rangle=|\\downarrow\\uparrow\\rangle,\\qquad \\sigma_{y}\\otimes\\sigma_{y}|\\uparrow\\downarrow\\rangle=\\left(i|\\downarrow\\rangle\\right)\\otimes\\left(-i|\\uparrow\\rangle\\right)=+|\\downarrow\\uparrow\\rangle,$$\ny los dos suman $2|\\downarrow\\uparrow\\rangle$ — el 2 viene de $i\\times(-i)=+1$ dos veces. Sumando los tres bloques (en la base $\\uparrow\\uparrow,\\uparrow\\downarrow,\\downarrow\\uparrow,\\downarrow\\downarrow$):\n$$\\vec S_{1}\\cdot\\vec S_{2}=\\frac{\\hbar^{2}}{4}\\begin{pmatrix}1&0&0&0\\\\0&-1&2&0\\\\0&2&-1&0\\\\0&0&0&1\\end{pmatrix}.$$\n**Paso 2 — Diagonalizar el bloque central.** El bloque $\\begin{pmatrix}-1&2\\\\2&-1\\end{pmatrix}$ (actúa en $\\{\\uparrow\\downarrow,\\downarrow\\uparrow\\}$) se resuelve con el polinomio característico:\n$$\\det\\begin{pmatrix}-1-\\lambda&2\\\\2&-1-\\lambda\\end{pmatrix}=\\left(-1-\\lambda\\right)^{2}-4=0\\ \\Longrightarrow\\ \\lambda=-1\\pm2,$$\n$$\\lambda_{1}=+1:\\ \\ \\left(1,\\ 1\\right)/\\sqrt{2}\\ \\text{(triplete}\\ |1,0\\rangle\\text{)},\\qquad \\lambda_{2}=-3:\\ \\ \\left(1,\\ -1\\right)/\\sqrt{2}\\ \\text{(singlete}\\ |0,0\\rangle\\text{)}.$$\nLos estados extremos $|\\uparrow\\uparrow\\rangle$ y $|\\downarrow\\downarrow\\rangle$ ya son autoestados (diagonales, $+1$ cada uno — el resto del triplete). Entonces:\n- **Triplete** ($\\langle\\vec S_1\\cdot\\vec S_2\\rangle=+\\tfrac{\\hbar^{2}}{4}$): tres estados, **simétricos** bajo intercambio (verificación: $|10\\rangle=\\tfrac{1}{\\sqrt2}(|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle)$ se lleva a sí mismo al intercambiar $\\uparrow\\leftrightarrow\\downarrow$ en los factores — la suma es conmutativa).\n- **Singlete** ($-\\tfrac{3\\hbar^{2}}{4}$): UN estado, **antisimétrico** (la resta cambia de signo):\n$$\\left|00\\right\\rangle=\\frac{1}{\\sqrt{2}}\\left(\\left|\\uparrow\\downarrow\\right\\rangle-\\left|\\downarrow\\uparrow\\right\\rangle\\right).$$\nComo la espacial es simétrica, el estado permitido es $\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)\\otimes|00\\rangle$.\n**Paso 3 — Verificación con la identidad de $\\vec S^{2}$.** La identidad se **deriva** expandiendo el cuadrado del total: $\\vec S^{2}=(\\vec S_1+\\vec S_2)^{2}=\\vec S_1^{2}+\\vec S_2^{2}+2\\vec S_1\\cdot\\vec S_2$ ⇒ $\\vec S_1\\cdot\\vec S_2=\\tfrac12\\left(\\vec S^{2}-\\vec S_1^{2}-\\vec S_2^{2}\\right)$. Para el singlete: $\\vec S^{2}|00\\rangle=0$ y $\\vec S_i^{2}=\\tfrac34\\hbar^{2}$ ($s=\\tfrac12$):\n$$\\text{singlete}:\\ \\tfrac12\\left(0-\\tfrac34\\hbar^{2}-\\tfrac34\\hbar^{2}\\right)=-\\tfrac{3\\hbar^{2}}{4}\\ \\checkmark\\qquad\\text{triplete}:\\ \\tfrac12\\left(2\\hbar^{2}-\\tfrac34\\hbar^{2}-\\tfrac34\\hbar^{2}\\right)=+\\tfrac{\\hbar^{2}}{4}\\ \\checkmark$$\n(ambos cuadran con la diagonalización del Paso 2 — dos rutas, el mismo número).',
        },
        {
          kind: 'justification',
          text: 'El requisito de antisimetría es del estado **completo** $\\Psi(\\vec r_1,\\vec r_2)\\,\\chi(s_1,s_2)$ — el electrón no tiene «parte espacial» con estadística propia: la tiene el paquete completo (regla espín⊗espacio de §5.2). El 2 del bloque central quedó explicado entrada por entrada ($i\\cdot(-i)=+1$ dos veces), no «salió de la tabla». La doble verificación (matriz + identidad de $\\vec S^2$) es la práctica del profesor: dos rutas al mismo resultado — si difieren, hay error en alguna.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\text{Estado permitido}:\\ \\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)\\otimes\\left|00\\right\\rangle,\\qquad \\left|00\\right\\rangle=\\tfrac{1}{\\sqrt{2}}\\left(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle\\right)\\,}$$\n$$\\boxed{\\,\\langle\\vec S_{1}\\cdot\\vec S_{2}\\rangle_{\\text{singlete}}=-\\tfrac{3\\hbar^{2}}{4}\\quad\\left(\\text{matriz }\\checkmark\\ \\text{e identidad de }\\vec S^{2}\\ \\checkmark\\right)\\,}$$\nEl triplete ($+\\tfrac{\\hbar^{2}}{4}$, simétrico) queda excluido por Pauli en este orbital.',
        },
        {
          kind: 'interpretation',
          text: '«Solo ↑ y ↓ comparten nivel»: los dos electrones del mismo orbital necesariamente se aparean con espines opuestos — la raíz de la estructura del helio base (la versión 3 la desarrolla), del llenado 2-por-nivel de la tabla periódica y del mar de Fermi. El singlete además es el «Bell state» maximalmente entrelazado del vocabulario de computación cuántica del curso.',
        },
      ],
      links: [
        { label: '§4.4.1 · matrices de Pauli', view: { name: 'ch4-topic', topicId: 'ch4-44' } },
        { label: '§4.4.3 · singlete y triplete (escalera)', view: { name: 'ch4-topic', topicId: 'ch4-47' } },
        { label: 'Tarea 5 · 4.46 (matrices S para s=3/2)', view: { name: 'tarea5-problem', problemId: 't5-4' } },
      ],
    },
  ],
  commonMistakes: [
    'Normalizar $\\Psi_\\pm$ con $1/\\sqrt2$ cuando $a=b$: hay que usar la fórmula con $\\delta_{ab}$ (para fermiones el caso ni siquiera existe).',
    'Aplicar la antisimetría solo a la parte espacial: el requisito es del estado TOTAL (espacial⊗espín).',
    'Decir «dos electrones no pueden estar en el mismo nivel» sin la precisión: ↑ y ↓ son estados **distintos** — el nivel se comparte solo en singlete.',
    'Olvidar el signo: el triplete es SIMÉTRICO (3 estados) y el singlete ANTISIMÉTRICO (1) — «triplete» no significa antisimétrico.',
    'Escribir $\\vec S_1\\cdot\\vec S_2$ sin el $\\hbar^2/4$ de la definición $\\vec S=\\hbar\\vec\\sigma/2$.',
  ],
  links: [
    { label: '§5.1.1 · P̂ y Pauli', view: { name: 'ch5-topic', topicId: 'ch5-52' } },
    { label: '§5.2 · espín⊗espacio', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
  ],
}

export const VERSION_1: MockExamVersion = {
  id: 'v1',
  label: 'Versión 1',
  subtitle: 'La cadena canónica: oscilador 3D cartesiano, hidrógeno de principio a fin y P̂ con espín',
  focus: [
    'P1: el oscilador 3D por vía cartesiana (el problema 4.39 asignado) con degeneración por combinatoria.',
    'P2: la cadena completa del hidrógeno: BO → separación → asintóticos → Frobenius → terminación → espectro.',
    'P3: el operador P̂ hasta el singlete de dos electrones, con matrices de Pauli explícitas.',
  ],
  problems: [P1, P2, P3],
}
