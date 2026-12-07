// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO ESCRITO · VERSIÓN 1
// ════════════════════════════════════════════════════════════════════════════
// P1 · Oscilador armónico 3D (Tarea 5, 4.39 — asignado por el profesor)
// P2 · Hidrógeno: la cadena completa de L27→L30 (BO → Frobenius → espectro)
// P3 · Partículas idénticas + espín: P̂ → Ψ± → Pauli → singlete con matrices
// Las ecuaciones son las estándar de la mecánica cuántica; el texto
// pedagógico es original y usa la notación de los apuntes del profesor.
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
          text: 'No se re-deriva: se **cita** el resultado de la §2.3 (lo asignado era reutilizarlo). Basta enunciar el espectro, la forma de la función y una línea sobre su origen (escalera o terminación de la serie).',
        },
        {
          kind: 'development',
          text: 'El Hamiltoniano y el espectro:\n$$\\hat{H}_{1D}= -\\frac{\\hbar^{2}}{2m}\\frac{d^{2}}{dx^{2}}+\\frac{1}{2}m\\omega^{2}x^{2},\\qquad E_{n_x}=\\left(n_x+\\tfrac{1}{2}\\right)\\hbar\\omega,\\quad n_x=0,1,2,\\dots$$\nLas funciones propias, con $\\xi\\equiv\\sqrt{m\\omega/\\hbar}\\,x$:\n$$\\psi_{n_x}(x)=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!1/4}\\frac{1}{\\sqrt{2^{n_x}n_x!}}\\,H_{n_x}(\\xi)\\,e^{-\\xi^{2}/2}.$$\nOrigen del espectro: con $a=\\sqrt{\\tfrac{m\\omega}{2\\hbar}}\\left(x+\\tfrac{i}{m\\omega}p\\right)$, el Hamiltoniano se escribe $\\hat{H}_{1D}=\\hbar\\omega\\left(a^{\\dagger}a+\\tfrac12\\right)$; el número $n_x$ es el valor propio de $a^\\dagger a$.',
        },
        {
          kind: 'justification',
          text: 'La escalera entrega el espectro sin resolver la EDO: $a|n\\rangle$ baja y $a^\\dagger|n\\rangle$ sube de nivel, y la normalización exige que la escalera **corte** en $n=0$ (si no, la función «blows up!»). El corte fija el escalón $\\hbar\\omega$ y el suelo $\\tfrac12\\hbar\\omega$.',
        },
        {
          kind: 'result',
          text: '$E_{n_x}=\\left(n_x+\\tfrac{1}{2}\\right)\\hbar\\omega$ con funciones Hermite·gaussiana — espectro de peldaños equiespaciados y energía de punto cero $\\tfrac12\\hbar\\omega$.',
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
        'Divide la ecuación entre $XYZ$: ¿de qué variable depende cada bloque? ¿Qué pasa si solo $x$ varía y el resto no?',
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
          text: 'Como el potencial es $V=\\tfrac12m\\omega^2x^2+\\tfrac12m\\omega^2y^2+\\tfrac12m\\omega^2z^2$ (suma de tres términos, uno por variable, **sin cruzados**), el Hamiltoniano se parte solo: $\\hat H=\\hat H_x+\\hat H_y+\\hat H_z$. Se inserta $\\Psi=XYZ$ y se divide entre $XYZ$.',
        },
        {
          kind: 'development',
          text: 'Con $\\Psi=XYZ$ la TISE $-\\tfrac{\\hbar^2}{2m}\\nabla^2\\Psi+V\\Psi=E\\Psi$ queda, tras dividir entre $XYZ$:\n$$\\left[-\\frac{\\hbar^{2}}{2m}\\frac{X\'\'}{X}+\\frac{1}{2}m\\omega^{2}x^{2}\\right]+\\left[-\\frac{\\hbar^{2}}{2m}\\frac{Y\'\'}{Y}+\\frac{1}{2}m\\omega^{2}y^{2}\\right]+\\left[-\\frac{\\hbar^{2}}{2m}\\frac{Z\'\'}{Z}+\\frac{1}{2}m\\omega^{2}z^{2}\\right]=E.$$\nEl primer bloque solo contiene $x$, el segundo solo $y$, el tercero solo $z$. Si $x$ variara manteniendo $y,z$ fijos, la igualdad se rompería: cada bloque debe valer una **constante** por separado:\n$$\\hat H_xX=E_xX,\\qquad \\hat H_yY=E_yY,\\qquad \\hat H_zZ=E_zZ,\\qquad E_x+E_y+E_z=E.$$\nCada ecuación es exactamente el oscilador 1D del literal (a).',
        },
        {
          kind: 'justification',
          text: 'La separación completa es posible porque $V$ **no tiene términos cruzados** y el laplaciano cartesiano también se reparte por eje. El argumento de «si solo $x$ varía, la igualdad se rompe» es la justificación estándar: una suma de funciones de variables independientes que es constante obliga a cada una a ser constante.',
        },
        {
          kind: 'result',
          text: '$\\Psi_{n_xn_yn_z}(x,y,z)=\\psi_{n_x}(x)\\,\\psi_{n_y}(y)\\,\\psi_{n_z}(z)$ con $E=E_x+E_y+E_z$ — tres osciladores 1D independientes.',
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
          text: 'Sumar las tres energías y agrupar: la energía solo depende de la **suma** $n\\equiv n_x+n_y+n_z$. Para las funciones, multiplicar las piezas 1D normalizadas.',
        },
        {
          kind: 'development',
          text: 'Sumando los tres bloques:\n$$E_{n_xn_yn_z}=\\left(n_x+\\tfrac12+n_y+\\tfrac12+n_z+\\tfrac12\\right)\\hbar\\omega=\\left(n_x+n_y+n_z+\\tfrac{3}{2}\\right)\\hbar\\omega\\equiv E_n.$$\n**Estado base** ($n_x=n_y=n_z=0$, $E_0=\\tfrac32\\hbar\\omega$): producto de las tres gaussianas,\n$$\\Psi_{000}=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}e^{-\\,m\\omega\\left(x^{2}+y^{2}+z^{2}\\right)/2\\hbar}=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}e^{-\\,m\\omega r^{2}/2\\hbar}.$$\n**Primer nivel excitado** ($E_1=\\tfrac52\\hbar\\omega$): un quantum en un eje, tres opciones — por ejemplo\n$$\\Psi_{100}=\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{\\!3/4}\\sqrt{\\frac{2m\\omega}{\\hbar}}\\,x\\,e^{-\\,m\\omega r^{2}/2\\hbar}$$\n(usando $\\psi_1(x)\\propto \\sqrt{2}\\,\\xi\\,e^{-\\xi^2/2}$ con $\\xi=\\sqrt{m\\omega/\\hbar}\\,x$).',
        },
        {
          kind: 'justification',
          text: 'La suma es legítima porque cada bloque fue **constante** en (b) — exactamente $E_x+E_y+E_z=E$. Los «tres medios» de $\\hbar\\omega$ son los tres puntos cero, uno por eje.',
        },
        {
          kind: 'result',
          text: '$$E_n=\\left(n+\\tfrac{3}{2}\\right)\\hbar\\omega,\\qquad n\\equiv n_x+n_y+n_z.$$\nBase: $E_0=\\tfrac32\\hbar\\omega$ (gaussiana esférica). Primer excitado: $E_1=\\tfrac52\\hbar\\omega$ en tres variantes $\\Psi_{100},\\Psi_{010},\\Psi_{001}$.',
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
          text: 'Conteo de ternas $(n_x,n_y,n_z)$ con $n_x+n_y+n_z=n$:\n$$g(n)=\\binom{n+2}{2}=\\frac{(n+1)(n+2)}{2}.$$\nVerificación explicita:\n- $n=0$: solo $(0,0,0)$ → $g(0)=1$ ✓\n- $n=1$: $(1,0,0),(0,1,0),(0,0,1)$ → $g(1)=3$ ✓\n- $n=2$: $(2,0,0)$ y permutaciones (3) más $(1,1,0)$ y permutaciones (3) → $g(2)=6$ ✓',
        },
        {
          kind: 'justification',
          text: 'Cada terna distinta es un estado linealmente independiente (productos distintos de Hermite) con la **misma** energía porque $E$ solo ve la suma $n$. El conteo $\\binom{n+2}{2}$ es el resultado estándar de repartir $n$ objetos idénticos en 3 casillas.',
        },
        {
          kind: 'result',
          text: '$$g(n)=\\frac{(n+1)(n+2)}{2}\\quad\\Longrightarrow\\quad 1,\\,3,\\,6,\\,10,\\,\\dots\\ \\text{para}\\ n=0,1,2,3,\\dots$$',
        },
        {
          kind: 'interpretation',
          text: 'La degeneración no es un accidente aritmético: el potencial es **isótropo** (invariante bajo rotaciones), y la energía no puede depender de hacia dónde «apunta» la excitación. La misma simetría que produjo el $e^{-m\\omega r^2/2\\hbar}$ esférico del base produce la degeneración. Es el mismo mecanismo que la degeneración $n^2$ del hidrógeno (literal de la pregunta 2): simetría → niveles que no ven la orientación.',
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
    'Re-derivar el oscilador 1D completo ( desperdicia tiempo): el literal pide **citar** el resultado de la §2.3.',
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
          text: 'Hamiltoniano de dos partículas con interacción $V(|\\vec r_1-\\vec r_2|)$; definiciones de centro de masa $\\vec R=\\frac{m_e\\vec r_1+m_p\\vec r_2}{M}$ y relativa $\\vec r=\\vec r_1-\\vec r_2$; masa total $M=m_e+m_p$ y masa reducida $\\mu=\\frac{m_em_p}{m_e+m_p}$.',
        },
        {
          kind: 'approach',
          text: 'Escribir el «Bohr Hamiltonian» con las dos cinéticas y el coulombiano $-\\tfrac{e^2}{4\\pi\\varepsilon_0}|\\vec r_1-\\vec r_2|$. Como $V$ solo depende de la **distancia**, el cambio de variables CM/relativa separa la ecuación en dos problemas de una partícula (la maquinaria de §5.1 que el profesor desarrolló completo en clase).',
        },
        {
          kind: 'development',
          text: 'El Hamiltoniano completo:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2m_e}\\nabla_{1}^{2}-\\frac{\\hbar^{2}}{2m_p}\\nabla_{2}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0|\\vec r_1-\\vec r_2|}.$$\nCon el cambio $\\left(\\vec r_1,\\vec r_2\\right)\\to\\left(\\vec R,\\vec r\\right)$, la regla de la cadena (los términos cruzados se cancelan) entrega\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2M}\\nabla_{R}^{2}-\\frac{\\hbar^{2}}{2\\mu}\\nabla_{r}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}.$$\nLa parte del CM es una **partícula libre** de masa $M$; la parte relativa es una partícula de masa $\\mu$ en el coulombiano. El ansatz de separación $\\Psi(\\vec R,\\vec r)=\\chi(\\vec R)\\,\\varphi(\\vec r)$ parte la TISE en las dos piezas.',
        },
        {
          kind: 'justification',
          text: 'La cancelación de los términos cruzados del laplaciano es el paso clave de la regla de la cadena ($\\vec\\nabla_{r_1}=\\tfrac{\\mu}{m_p}\\vec\\nabla_R+\\vec\\nabla_r$, y análogo). Como $M\\approx1836\\,m_e$, el CM se mueve despacio y la física ligada vive en $\\vec r$: el «Bohr–Oppenheimer» del profesor — el argumento que **valida** el tratamiento de una partícula con $\\mu\\approx m_e$.',
        },
        {
          kind: 'result',
          text: 'Problema equivalente: una partícula de masa $\\mu=\\frac{m_em_p}{m_e+m_p}\\approx m_e$ en el potencial $-\\tfrac{e^2}{4\\pi\\varepsilon_0 r}$, con el CM libre aparte.',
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
          text: 'Como $V=V(r)$ es **central**, la simetría permite (y sugiere) separar $\\Psi(r,\\phi,\\theta)=R(r)\\,Y_\\ell^m(\\phi,\\theta)$ — convención de ángulos del curso: $\\phi$ polar, $\\theta$ azimutal, al revés que Griffiths. Después, el cambio $u=rR$ elimina el término $\\tfrac{2}{r}R\'$.',
        },
        {
          kind: 'development',
          text: 'La TISE relativa con el laplaciano esférico\n$$\\nabla^{2}=\\frac{1}{r^{2}}\\frac{\\partial}{\\partial r}\\!\\left(r^{2}\\frac{\\partial}{\\partial r}\\right)+\\frac{1}{r^{2}\\sin\\phi}\\frac{\\partial}{\\partial\\phi}\\!\\left(\\sin\\phi\\frac{\\partial}{\\partial\\phi}\\right)+\\frac{1}{r^{2}\\sin^{2}\\phi}\\frac{\\partial^{2}}{\\partial\\theta^{2}}$$\nse parte en bloque radial + bloque angular. El angular es la ecuación de Legendre con $\\lambda=\\ell(\\ell+1)$: sus soluciones regulares son $Y_\\ell^m$ con $|m|\\le\\ell$; la parte azimutal $e^{im\\theta}$ debe ser unívoca al dar una vuelta,\n$$e^{im\\left(\\theta+2\\pi\\right)}=e^{im\\theta}\\ \\Rightarrow\\ m\\in\\mathbb{Z}.$$\nCon $u(r)=rR(r)$, la radial queda **unidimensional**:\n$$-\\frac{\\hbar^{2}}{2\\mu}\\frac{d^{2}u}{dr^{2}}+\\left[-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}+\\frac{\\hbar^{2}\\ell\\left(\\ell+1\\right)}{2\\mu r^{2}}\\right]u=Eu.$$\nCondiciones de frontera: $u(0)=0$ (regularidad de $R=u/r$ en el origen) y $u\\to0$ cuando $r\\to\\infty$ (normalización).',
        },
        {
          kind: 'justification',
          text: 'La separación es válida porque $V(r)$ no toca los ángulos: el bloque angular es el **mismo para cualquier potencial central** (por eso $Y_\\ell^m$ se reutiliza en el pozo esférico, en el hidrógeno y en el oscilador). El término $\\hbar^2\\ell(\\ell+1)/2\\mu r^2$ es la **barrera centrífuga**: el precio angular de que la partícula «rote» con momento $\\sqrt{\\ell(\\ell+1)}\\,\\hbar$.',
        },
        {
          kind: 'result',
          text: 'Ecuación radial efectiva: problema 1D en el semieje $r\\ge0$ con $V_\\text{ef}= -\\tfrac{e^2}{4\\pi\\varepsilon_0r}+\\tfrac{\\hbar^2\\ell(\\ell+1)}{2\\mu r^2}$, con $u(0)=0$ y $u(\\infty)=0$.',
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
          text: 'Factorizar el comportamiento asintótico de $u(\\rho)$ y convertir la ecuación de $u$ en una ecuación de polinomios $v(\\rho)$ con una serie y su recursión.',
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
          text: 'Con $\\rho=\\kappa r$ la ecuación de $u$ queda\n$$\\frac{d^{2}u}{d\\rho^{2}}=\\left[1-\\frac{\\rho_0}{\\rho}+\\frac{\\ell\\left(\\ell+1\\right)}{\\rho^{2}}\\right]u,\\qquad \\rho_0\\equiv\\frac{\\mu e^{2}}{2\\pi\\varepsilon_0\\hbar^{2}\\kappa}.$$\n**Lejos** ($\\rho\\to\\infty$): $u\'\'\\approx u$ → soluciones $e^{\\pm\\rho}$; la normalización exige la decreciente $e^{-\\rho}$.\n**Cerca** ($\\rho\\to0$): domina la barrera $\\ell(\\ell+1)/\\rho^2$ → $u\\sim\\rho^{\\ell+1}$ (la otra solución $\\rho^{-\\ell}$ no es integrable y viola $u(0)=0$).\nEl ansatz que absorbe ambos:\n$$u\\left(\\rho\\right)=\\rho^{\\ell+1}e^{-\\rho}\\,v\\left(\\rho\\right).$$\nAl sustituir, la ecuación de $v$ queda\n$$\\rho\\,v\'\'+\\left(2\\ell+2-2\\rho\\right)v\'+\\left(\\rho_0-2\\ell-2\\right)v=0.$$\nSerie $v=\\sum_{j=0}^{\\infty}c_j\\rho^{j}$: igualando potencias, la **recursión**\n$$c_{j+1}=\\frac{2\\left(j+\\ell+1\\right)-\\rho_0}{\\left(j+1\\right)\\left(j+2\\ell+2\\right)}\\;c_j.$$\n(La misma recursión que el profesor derivó en pizarra en L29 — conviene saberla escribir de memoria).',
        },
        {
          kind: 'justification',
          text: 'Factorizar $e^{-\\rho}$ es obligatorio por normalización; factorizar $\\rho^{\\ell+1}$ garantiza $u(0)=0$ desde el arranque. Con ambos comportamientos absorbidos, $v$ debe ser «suave» — y una función suave admite serie de potencias. El parámetro $\\rho_0$ es adimensional y **contiene la energía desconocida**: la cuantización no ha aparecido todavía — llegará en (d) al pedir que la serie corte.',
        },
        {
          kind: 'result',
          text: 'Ansatz $u=\\rho^{\\ell+1}e^{-\\rho}v$ con la ecuación de $v$: $\\rho v\'\'+(2\\ell+2-2\\rho)v\'+(\\rho_0-2\\ell-2)v=0$ y recursión $c_{j+1}=\\frac{2(j+\\ell+1)-\\rho_0}{(j+1)(j+2\\ell+2)}c_j$.',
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
          text: 'Cerrar la cadena: terminación → $\\rho_0=2n$ → espectro $E_n$ → funciones propias → degeneración $n^2$.',
        },
        {
          kind: 'knowledge',
          text: 'El criterio de terminación (si la serie es infinita, $v$ crece como $e^{2\\rho}$ y destruye la normalización), los polinomios de Laguerre asociados, y el conteo $\\sum_{\\ell=0}^{n-1}(2\\ell+1)$.',
        },
        {
          kind: 'approach',
          text: 'Pedir que la recursión **corte** en algún $j_\\text{máx}$: el numerador $2(j+\\ell+1)-\\rho_0$ debe anularse. Eso fija $\\rho_0$ en enteros, define $n$, y de ahí se despeja la energía — la «joya» de la cadena de L30.',
        },
        {
          kind: 'development',
          text: '**Terminación:** si la serie no termina, para $j$ grande $c_{j+1}\\approx\\tfrac{2}{j}c_j$ — el comportamiento de $e^{2\\rho}$: la serie infinita $v$ crecería como $e^{2\\rho}$, matando al factor $e^{-\\rho}$ (¡«blows up»!). La normalización exige que la recursión se detenga: existe $j_\\text{máx}$ con\n$$2\\left(j_\\text{máx}+\\ell+1\\right)=\\rho_0.$$\n**Definición de n:** $n\\equiv j_\\text{máx}+\\ell+1$ (entero $\\ge\\ell+1$, o sea $\\ell\\le n-1$) ⇒\n$$\\rho_0=2n.$$\n**Espectro:** $\\rho_0=\\tfrac{\\mu e^2}{2\\pi\\varepsilon_0\\hbar^2\\kappa}=2n$ ⇒ $\\kappa=\\tfrac{\\mu e^2}{4\\pi\\varepsilon_0\\hbar^2 n}=\\tfrac{1}{na}$ con $a\\equiv\\tfrac{4\\pi\\varepsilon_0\\hbar^2}{\\mu e^2}$, y despejando $E=-\\hbar^2\\kappa^2/2\\mu$:\n$$E_n=-\\frac{\\mu e^{4}}{2\\left(4\\pi\\varepsilon_0\\right)^{2}\\hbar^{2}}\\frac{1}{n^{2}}=-\\frac{13{.}6\\ \\text{eV}}{n^{2}}\\quad\\left(\\mu\\approx m_e;\\ \\text{unidades atómicas: } E_n=-\\tfrac{1}{2n^2}\\ \\text{Ha}\\right).$$\n**Funciones:** la $v$ que corta es el polinomio de Laguerre asociado $L_{n-\\ell-1}^{2\\ell+1}$; la función completa\n$$\\Psi_{n\\ell m}=R_{n\\ell}\\left(r\\right)\\,Y_\\ell^{m}\\!\\left(\\phi,\\theta\\right),\\qquad R_{n\\ell}\\propto\\left(\\tfrac{2r}{na}\\right)^{\\ell}e^{-r/na}\\,L_{n-\\ell-1}^{2\\ell+1}\\!\\left(\\tfrac{2r}{na}\\right),\\ \\ \\ell=0,\\dots,n-1.$$\n**Degeneración:** para cada $n$, $\\ell=0\\dots n-1$ y $m=-\\ell\\dots\\ell$:\n$$g\\left(n\\right)=\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=n^{2}.$$\n',
        },
        {
          kind: 'justification',
          text: 'La terminación es el **único** punto donde la normalización actúa — y basta para cuantizar: fija $\\rho_0$ a enteros y, como $\\rho_0$ contiene a $\\kappa$ (o sea a $E$), el espectro cae solo. El rango $\\ell\\le n-1$ viene de $j_\\text{máx}\\ge0$. El conteo $n^2$: la degeneración en $m$ (2ℓ+1 por ℓ) es regalo de la simetría rotacional; la degeneración en $\\ell$ es la «accidental» del coulombiano (no la produce ningún potencial genérico).',
        },
        {
          kind: 'result',
          text: '$$\\rho_0=2n,\\qquad E_n=-\\frac{13{.}6\\ \\text{eV}}{n^{2}},\\qquad \\Psi_{n\\ell m}=R_{n\\ell}Y_\\ell^m,\\qquad g\\left(n\\right)=n^{2}.$$\nPor ejemplo: $n=1$ un solo estado ($1s$); $n=2$: cuatro ($2s$ y los tres $2p$).',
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
    'Definir $n=j_\\text{máx}+\\ell+1$ y a la vez olvidar el rango $\\ell\\le n-1$ al contar la degeneración (el conteo $n^2$ lo necesita).',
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
          text: 'Establecer el punto de partida: dos partículas con etiquetas medibles y su estado producto.',
        },
        {
          kind: 'knowledge',
          text: 'El espacio de estados de dos partículas (producto tensorial), el Hamiltoniano de dos cuerpos, y la noción de observable que actúa sobre una sola partícula.',
        },
        {
          kind: 'approach',
          text: 'Escribir $\\hat{\\mathcal H}$ con las dos cinéticas y la interacción general $V(\\vec r_1,\\vec r_2)$; para distinguibles, el estado etiquetado es el producto $\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)$ (o superposiciones).',
        },
        {
          kind: 'development',
          text: 'El Hamiltoniano general de dos partículas:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2m}\\nabla_{1}^{2}-\\frac{\\hbar^{2}}{2m}\\nabla_{2}^{2}+V\\left(\\vec r_{1},\\vec r_{2}\\right).$$\nSi las partículas son distinguibles (p. ej. un electrón y un muón), el estado con «la partícula 1 en $\\psi_a$ y la 2 en $\\psi_b$» es\n$$\\Psi\\left(\\vec r_{1},\\vec r_{2}\\right)=\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right),$$\ny el estado «intercambiado» $\\psi_b(\\vec r_1)\\psi_a(\\vec r_2)$ es un estado **físicamente distinto**. El observable que las distingue: el proyector $\\hat{\\Pi}_{a}^{\\left(1\\right)}=\\left|a\\right\\rangle\\!\\left\\langle a\\right|\\otimes\\mathbb{1}$ (actúa solo sobre la partícula 1) — medirlo responde «¿está la partícula **1** en $a$?».',
        },
        {
          kind: 'justification',
          text: 'La etiqueta (1, 2) es un grado de libertad **observable** cuando las partículas son distinguibles: el experimento puede identificar cuál es cuál. Por eso el espacio de estados es el producto y hay estados etiquetados independientes.',
        },
        {
          kind: 'result',
          text: 'Distinguibles: $\\Psi=\\psi_a(\\vec r_1)\\psi_b(\\vec r_2)$ — y $\\psi_b(\\vec r_1)\\psi_a(\\vec r_2)$ es otro estado, medible por el proyector $|a\\rangle\\langle a|\\otimes\\mathbb 1$.',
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
          text: 'Construir el operador cuyo autovalor clasifica a las partículas idénticas: definir $\\hat P$, probar que conmuta con $\\hat{\\mathcal H}$ y acotar sus valores propios a $\\pm1$.',
        },
        {
          kind: 'knowledge',
          text: 'Definición de $\\hat P$ como swap de argumentos, hermiticidad (es un observable), y el hecho algebraico: si $\\hat A^2=\\mathbb 1$ entonces sus valores propios satisfacen $\\lambda^2=1$.',
        },
        {
          kind: 'approach',
          text: 'Dos vías (el profesor mostró ambas en L42): la **directa**, evaluando $\\hat P\\hat{\\mathcal H}\\Psi$ con el Hamiltoniano simétrico, y la de valores esperados $\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=0$ vía hermiticidad — la misma maquinaria que usó con $L_z$ y con $D$.',
        },
        {
          kind: 'development',
          text: 'El operador de intercambio:\n$$\\hat P\\,\\Psi\\left(\\vec r_{1},\\vec r_{2}\\right)=\\Psi\\left(\\vec r_{2},\\vec r_{1}\\right).$$\n**Vía directa** de $[\\hat P,\\hat{\\mathcal H}]=0$: para partículas idénticas el Hamiltoniano es simétrico, $\\hat{\\mathcal H}(\\vec r_1,\\vec r_2)=\\hat{\\mathcal H}(\\vec r_2,\\vec r_1)$ (mismas masas, interacción que no distingue etiquetas). Entonces\n$$\\left(\\hat P\\hat{\\mathcal H}\\right)\\Psi=\\hat P\\left[\\hat{\\mathcal H}\\Psi\\right]=\\left[\\hat{\\mathcal H}\\Psi\\right]\\left(\\vec r_{2},\\vec r_{1}\\right)=\\hat{\\mathcal H}\\left(\\vec r_{2},\\vec r_{1}\\right)\\Psi\\left(\\vec r_{2},\\vec r_{1}\\right)=\\hat{\\mathcal H}\\left(\\vec r_{1},\\vec r_{2}\\right)\\left(\\hat P\\Psi\\right)\\left(\\vec r_{1},\\vec r_{2}\\right).$$\n**Vía de valores esperados** (la técnica $\\langle[A,\\mathcal H]\\rangle=0$): $\\hat P$ es hermítico, y\n$$\\left\\langle\\Psi\\middle|\\hat P\\hat{\\mathcal H}\\right|\\Psi\\rangle=\\left\\langle\\hat P\\Psi\\middle|\\hat{\\mathcal H}\\right|\\Psi\\rangle=\\left\\langle\\Psi\\middle|\\hat{\\mathcal H}\\right|\\hat P\\Psi\\rangle$$\n(usando que $\\hat{\\mathcal H}$ es invariante bajo el re-etiquetado) — luego $\\langle\\Psi|[\\hat P,\\hat{\\mathcal H}]|\\Psi\\rangle=0$ para todo $\\Psi$.\n**Valores propios:** $\\hat P^{2}=\\mathbb 1$ (intercambiar dos veces es no hacer nada) ⇒ si $\\hat P\\Psi=\\lambda\\Psi$, aplicando $\\hat P$ otra vez: $\\Psi=\\lambda^{2}\\Psi$ ⇒\n$$\\lambda=\\pm 1.$$\nY como $\\hat P$ conmuta con $\\hat{\\mathcal H}$, los autoestados de la energía pueden elegirse como autoestados de $\\hat P$: **simétricos** ($\\lambda=+1$, bosones) o **antisimétricos** ($\\lambda=-1$, fermiones).',
        },
        {
          kind: 'justification',
          text: 'El paso no trivial es la simetría de $\\hat{\\mathcal H}$: para partículas idénticas, intercambiar etiquetas no cambia el Hamiltoniano. Con eso, la conmutatividad sale en dos líneas por cualquiera de las dos vías. La restricción a $\\pm1$ es puramente algebraica: $\\hat P$ es un observable (hermítico) con $\\hat P^2=\\mathbb 1$.',
        },
        {
          kind: 'result',
          text: '$[\\hat P,\\hat{\\mathcal H}]=0$ · $\\hat P^{2}=\\mathbb 1$ · $\\lambda=\\pm1$: bosones (simétricos, $+$) y fermiones (antisimétricos, $-$).',
        },
        {
          kind: 'interpretation',
          text: 'La clasificación no es un postulado arbitrario: es la única compatible con que las etiquetas no sean observables. La fase general $e^{i\\theta}$ que el profesor escribió primero se reduce a $\\theta=n\\pi$ ⇒ $\\pm1$: «la simetría fija la forma de la solución» — el mismo patrón de la monodromía y de Bloch.',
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
          text: 'Construir $\\Psi_\\pm$ normalizadas y verificar la autoestadidad de $\\hat P$; examinar el caso degenerado $a=b$.',
        },
        {
          kind: 'knowledge',
          text: 'La construcción de combinaciones simétricas/antisimétricas, la ortogonalidad $\\langle\\psi_a|\\psi_b\\rangle=0$ (para $a\\ne b$), y la delta de Kronecker $\\delta_{ab}$.',
        },
        {
          kind: 'approach',
          text: 'Sumar y restar el producto y su intercambiado; el problema es puramente el factor de normalización $A$. La fórmula unificada con $\\delta_{ab}$ (la de L42) cubre el caso $a=b$ de golpe.',
        },
        {
          kind: 'development',
          text: 'Para $\\psi_a\\ne\\psi_b$:\n$$\\Psi_{\\pm}=\\frac{1}{\\sqrt{2}}\\left[\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\pm\\psi_{b}\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)\\right].$$\n**Normalización:** $\\|\\Psi_\\pm\\|^2=\\tfrac12\\left[1+1\\pm2\\,\\mathrm{Re}\\,\\langle\\psi_a|\\psi_b\\rangle\\right]=1$ (los términos cruzados se van por ortogonalidad). Para $a=b$ la fórmula unificada de la clase:\n$$\\Psi_{\\pm}=\\frac{\\psi_{a}\\left(\\vec r_{1}\\right)\\psi_{b}\\left(\\vec r_{2}\\right)\\pm\\psi_{a}\\left(\\vec r_{2}\\right)\\psi_{b}\\left(\\vec r_{1}\\right)}{\\sqrt{2\\left(1\\pm\\delta_{ab}\\right)}}.$$\n**Autoestadidad:** $\\hat P\\Psi_\\pm$ intercambia $\\vec r_1\\leftrightarrow\\vec r_2$ en cada término — la suma se conserva y la resta cambia de signo:\n$$\\hat P\\Psi_{\\pm}=\\pm\\,\\Psi_{\\pm}\\ \\Rightarrow\\ \\lambda=\\pm1.\\ \\checkmark$$\n**Caso $a=b$:** la simétrica da $\\Psi_+=\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)$ (con $A=1/2$), perfectamente válida. La antisimétrica da\n$$\\Psi_{-}=\\frac{\\psi_a\\left(\\vec r_{1}\\right)\\psi_{a}\\left(\\vec r_{2}\\right)-\\psi_a\\left(\\vec r_{2}\\right)\\psi_{a}\\left(\\vec r_{1}\\right)}{\\sqrt{2\\left(1-1\\right)}}\\equiv 0$$\n— **el estado vacío** («empty state»): dos fermiones idénticos no pueden ocupar el mismo estado de una partícula. Eso es el **principio de Pauli**.',
        },
        {
          kind: 'justification',
          text: 'La resta de dos términos idénticos se aniquila: eso es todo Pauli — no hay fuerza, hay aritmética. El denominador $\\sqrt{2(1\\pm\\delta_{ab})}$ avisa: para fermiones con $a=b$ el estado no existe (división por cero de una resta nula).',
        },
        {
          kind: 'result',
          text: '$\\Psi_{\\pm}=\\frac{\\psi_a(1)\\psi_b(2)\\pm\\psi_b(1)\\psi_a(2)}{\\sqrt{2(1\\pm\\delta_{ab})}}$ · autoestados de $\\hat P$ con $\\lambda=\\pm1$ · con $a=b$: bosones comparten nivel ($\\Psi_+=\\psi_a\\psi_a$), fermiones → $\\Psi_-\\equiv0$ (Pauli).',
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
          text: 'Determinar el estado de espín de dos electrones en el mismo orbital, usando explícitamente matrices de Pauli y verificando con la identidad del operador total $\\vec S$.',
        },
        {
          kind: 'knowledge',
          text: 'Matrices de Pauli $\\sigma_x,\\sigma_y,\\sigma_z$ con $\\vec S=\\tfrac{\\hbar}{2}\\vec\\sigma$; producto tensorial $\\sigma_i\\otimes\\sigma_i$; la regla espín⊗espacio: el estado total del electrón es $\\Psi(\\vec r)\\chi(s)$ y la antisimetría es del TOTAL.',
        },
        {
          kind: 'approach',
          text: 'La parte espacial $\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)$ es **simétrica** (es el caso $a=b$ del literal c). Como el estado total debe ser antisimétrico, el factor de espín debe ser **antisimétrico**: el singlete. Se pide construirlo con matrices y verificar con la identidad de $\\vec S^2$ — doble verificación, el patrón del profesor.',
        },
        {
          kind: 'development',
          text: 'Con $\\vec S_1\\cdot\\vec S_2=\\tfrac{\\hbar^{2}}{4}\\left(\\sigma_x\\otimes\\sigma_x+\\sigma_y\\otimes\\sigma_y+\\sigma_z\\otimes\\sigma_z\\right)$ y las matrices\n$$\\sigma_x\\!\\otimes\\!\\sigma_x=\\!\\begin{pmatrix}0&0&0&1\\\\0&0&1&0\\\\0&1&0&0\\\\1&0&0&0\\end{pmatrix}\\!,\\quad\\sigma_y\\!\\otimes\\!\\sigma_y=\\!\\begin{pmatrix}0&0&0&-1\\\\0&0&1&0\\\\0&1&0&0\\\\-1&0&0&0\\end{pmatrix}\\!,\\quad\\sigma_z\\!\\otimes\\!\\sigma_z=\\!\\begin{pmatrix}1&0&0&0\\\\0&-1&0&0\\\\0&0&-1&0\\\\0&0&0&1\\end{pmatrix}$$\n(en la base $\\uparrow\\uparrow,\\uparrow\\downarrow,\\downarrow\\uparrow,\\downarrow\\downarrow$), la suma entrega\n$$\\vec S_1\\cdot\\vec S_2=\\frac{\\hbar^{2}}{4}\\begin{pmatrix}1&0&0&0\\\\0&-1&2&0\\\\0&2&-1&0\\\\0&0&0&1\\end{pmatrix}.$$\nDiagonalizando el bloque central $\\begin{pmatrix}-1&2\\\\2&-1\\end{pmatrix}$: autovalores $+1$ con autovector $\\tfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\1\\end{pmatrix}$ (el triplete $|10\\rangle$) y $-3$ con $\\tfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\-1\\end{pmatrix}$ (el singlete $|00\\rangle$). Entonces:\n- **Triplete** ($\\lambda_{S_1\\cdot S_2}=+\\tfrac{\\hbar^2}{4}$): tres estados, **simétricos** bajo intercambio.\n- **Singlete** ($-\\tfrac{3\\hbar^2}{4}$): UN estado, **antisimétrico**:\n$$\\left|00\\right\\rangle=\\frac{1}{\\sqrt{2}}\\left(\\left|\\uparrow\\downarrow\\right\\rangle-\\left|\\downarrow\\uparrow\\right\\rangle\\right).$$\nComo la espacial es simétrica, el estado permitido es $\\psi_a(\\vec r_1)\\psi_a(\\vec r_2)\\otimes|00\\rangle$.\n**Verificación con la identidad** $\\vec S_1\\cdot\\vec S_2=\\tfrac12(\\vec S^2-\\vec S_1^2-\\vec S_2^2)$:\n$$\\text{singlete}:\\ \\tfrac12\\left(0-\\tfrac34\\hbar^{2}-\\tfrac34\\hbar^{2}\\right)=-\\tfrac{3\\hbar^{2}}{4}\\ \\checkmark\\qquad\\text{triplete}:\\ \\tfrac12\\left(2\\hbar^{2}-\\tfrac34-\\tfrac34\\right)\\hbar^{2}=+\\tfrac{\\hbar^{2}}{4}\\ \\checkmark$$\n',
        },
        {
          kind: 'justification',
          text: 'El requisito de antisimetría es del estado **completo** $\\Psi(\\vec r_1,\\vec r_2)\\,\\chi(s_1,s_2)$ — el electrón no tiene «parte espacial» con estadística propia: la tiene el paquete completo. Con la espacial simétrica, la de espín debe compensar con signo $-$. La doble verificación (matriz + identidad de $\\vec S^2$) es la práctica del profesor: dos rutas al mismo resultado.',
        },
        {
          kind: 'result',
          text: 'Dos electrones en el mismo orbital → espín singlete $|00\\rangle=\\tfrac{1}{\\sqrt2}(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle)$ con $\\langle\\vec S_1\\cdot\\vec S_2\\rangle=-\\tfrac{3\\hbar^2}{4}$. El triplete ($+\\tfrac{\\hbar^2}{4}$, simétrico) queda excluido por Pauli en este orbital.',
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
