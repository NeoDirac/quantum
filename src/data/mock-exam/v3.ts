// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO ESCRITO · VERSIÓN 3
// ════════════════════════════════════════════════════════════════════════════
// P1 · El álgebra del momento angular: la escalera de L± (L34–L35)
// P2 · Hidrógeno: BO, espectro en unidades atómicas, masa reducida y series
// P3 · Espín⊗espacio y el átomo de helio (L40 + L44)
// ════════════════════════════════════════════════════════════════════════════

import type { ExamProblem, MockExamVersion } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 1 · Momento angular: la máquina algebraica
// ─────────────────────────────────────────────────────────────────────────────
const P1: ExamProblem = {
  id: 'p1',
  number: 1,
  theme: '3d',
  themeLabel: 'Mecánica cuántica en tres dimensiones',
  title: 'Los valores propios de L² y L_z por álgebra de escalera',
  statement:
    '**«What are the eigenvalues of L² and L_z?»** A partir únicamente de la estructura de conmutadores del momento angular, determine los valores propios de $\\hat L^{2}$ y $\\hat L_{z}$, el número de estados por nivel y qué valores de $\\ell$ son posibles.',
  minutes: 35,
  lectures: 'L34 · L35 (la derivación canónica del curso) · L36',
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba los conmutadores fundamentales de los componentes de $\\vec L$ y demuestre que $\\left[\\hat L^{2},\\hat L_{z}\\right]=0$. Explique la consecuencia: existen autoestados comunes $|\\ell m\\rangle$ de ambos operadores.',
      hints: [
        '[Lx,Ly]=iħLz y cíclicas — con esas tres se calcula todo lo demás.',
        'L² = Lx²+Ly²+Lz²: al conmutar con Lz, los dos bloques que no contienen a Lz cancelan por antisimetría del conmutador.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Establecer el álgebra: los conmutadores de componentes, la prueba de que $\\hat L^2$ conmuta con $\\hat L_z$ y el corolario de la base común $|\\ell m\\rangle$.',
        },
        {
          kind: 'knowledge',
          text: 'Los conmutadores fundamentales del momento angular y el teorema de observables compatibles: si $[\\hat A,\\hat B]=0$, existe base de autoestados comunes.',
        },
        {
          kind: 'approach',
          text: 'Se parte de los conmutadores de componentes (señal de nacimiento del momento angular). Para $[\\hat L^2,\\hat L_z]$ se expande $\\hat L^2$ en sus tres cuadrados y se usa la antisimetría del conmutador.',
        },
        {
          kind: 'development',
          text: 'El álgebra fundamental:\n$$\\left[\\hat L_{x},\\hat L_{y}\\right]=i\\hbar\\hat L_{z}\\quad\\text{y cíclicas}\\ \\left(\\left[\\hat L_{y},\\hat L_{z}\\right]=i\\hbar\\hat L_{x},\\ \\left[\\hat L_{z},\\hat L_{x}\\right]=i\\hbar\\hat L_{y}\\right).$$\nAhora, con $\\hat L^{2}=\\hat L_{x}^{2}+\\hat L_{y}^{2}+\\hat L_{z}^{2}$:\n$$\\left[\\hat L^{2},\\hat L_{z}\\right]=\\left[\\hat L_{x}^{2},\\hat L_{z}\\right]+\\left[\\hat L_{y}^{2},\\hat L_{z}\\right]+\\underbrace{\\left[\\hat L_{z}^{2},\\hat L_{z}\\right]}_{=0}$$\n$$=\\hat L_{x}\\left[\\hat L_{x},\\hat L_{z}\\right]+\\left[\\hat L_{x},\\hat L_{z}\\right]\\hat L_{x}+\\hat L_{y}\\left[\\hat L_{y},\\hat L_{z}\\right]+\\left[\\hat L_{y},\\hat L_{z}\\right]\\hat L_{y}$$\n$$=\\hat L_{x}\\left(-i\\hbar\\hat L_{y}\\right)+\\left(-i\\hbar\\hat L_{y}\\right)\\hat L_{x}+\\hat L_{y}\\left(i\\hbar\\hat L_{x}\\right)+\\left(i\\hbar\\hat L_{x}\\right)\\hat L_{y}=0$$\n(los términos se cancelan en pares). **Consecuencia:** $\\hat L^2$ y $\\hat L_z$ son compatibles → base común de autoestados\n$$\\hat L^{2}\\left|\\ell m\\right\\rangle=\\lambda\\left|\\ell m\\right\\rangle,\\qquad \\hat L_{z}\\left|\\ell m\\right\\rangle=\\hbar m\\left|\\ell m\\right\\rangle,$$\ndonde $\\lambda$ y $m$ (con unidades de $\\hbar^2$ y $\\hbar$) están por determinarse — eso hará la escalera.',
        },
        {
          kind: 'justification',
          text: 'Se usó la regla del producto $[\\hat A\\hat B,\\hat C]=\\hat A[\\hat B,\\hat C]+[\\hat A,\\hat C]\\hat B$ y la antisimetría $[\\hat A,\\hat C]=-[\\hat C,\\hat A]$: los bloques que contienen al propio $\\hat L_z$ conmutan trivialmente, y los otros dos se cancelan en pares. El teorema de compatibilidad es el que autoriza etiquetar con DOS números.',
        },
        {
          kind: 'result',
          text: '$[\\hat L_x,\\hat L_y]=i\\hbar\\hat L_z$ (cíclicas) y $[\\hat L^2,\\hat L_z]=0$ → base común $|\\ell m\\rangle$.',
        },
        {
          kind: 'interpretation',
          text: 'El cuadrado $\\hat L^2$ conmuta con **cada** componente, pero las componentes **no conmutan entre sí** (el producto de incertidumbres lo paga quien mida $L_x$ y $L_y$ a la vez). La medición simultánea posible es «módulo + una proyección»: exactamente lo que etiqueta $|\\ell m\\rangle$.',
        },
      ],
      links: [
        { label: '§4.3 · la máquina algebraica del momento angular', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Defina los operadores de escalada $\\hat L_{\\pm}=\\hat L_{x}\\pm i\\hat L_{y}$ y demuestre que $\\left[\\hat L_{z},\\hat L_{\\pm}\\right]=\\pm\\hbar\\hat L_{\\pm}$. Concluya que $\\hat L_{\\pm}|\\ell m\\rangle$ es (si no se anula) un autoestado de $\\hat L_{z}$ con valor $\\hbar\\left(m\\pm1\\right)$ y de $\\hat L^{2}$ con el mismo $\\lambda$.',
      usesFrom: 'los autoestados comunes |ℓm⟩ del literal (a)',
      hints: [
        'Calcula [Lz, Lx±iLy] término a término con los conmutadores del literal (a).',
        'Si [A,B]=cB, entonces A(B|ψ⟩) = (AB)|ψ⟩ = (BA+cB)|ψ⟩ = (a+c)(B|ψ⟩) — B desplaza el autovalor.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir $\\hat L_\\pm$, probar su conmutador con $\\hat L_z$ y demostrar la propiedad de «desplazamiento» de los autoestados.',
        },
        {
          kind: 'knowledge',
          text: 'La regla $[\\hat A,\\hat B\\hat C]$ del literal (a) y el argumento: si $[\\hat A,\\hat B]=c\\hat B$, entonces $\\hat B$ lleva autoestados de $\\hat A$ a autoestados con el autovalor desplazado en $c$.',
        },
        {
          kind: 'approach',
          text: 'Se calcula el conmutador directamente; después se deja actuar $\\hat L_z\\hat L_\\pm$ sobre $|\\ell m\\rangle$ reordenando con el conmutador — el «truco estándar» que reaparece con $a_\\pm$ del oscilador.',
        },
        {
          kind: 'development',
          text: 'El conmutador:\n$$\\left[\\hat L_{z},\\hat L_{\\pm}\\right]=\\left[\\hat L_{z},\\hat L_{x}\\right]\\pm i\\left[\\hat L_{z},\\hat L_{y}\\right]=i\\hbar\\hat L_{y}\\pm i\\left(-i\\hbar\\hat L_{x}\\right)=\\pm\\hbar\\left(\\hat L_{x}\\pm i\\hat L_{y}\\right)=\\pm\\hbar\\hat L_{\\pm}.$$\n(Y además $\\left[\\hat L^{2},\\hat L_{\\pm}\\right]=0$ — cada $\\hat L_i$ conmuta con $\\hat L^2$.)\n**El desplazamiento:** sobre $|\\ell m\\rangle$ con $\\hat L_z|\\ell m\\rangle=\\hbar m|\\ell m\\rangle$:\n$$\\hat L_{z}\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right)=\\left(\\hat L_{\\pm}\\hat L_{z}+\\left[\\hat L_{z},\\hat L_{\\pm}\\right]\\right)|\\ell m\\rangle=\\hat L_{\\pm}\\hbar m|\\ell m\\rangle\\pm\\hbar\\hat L_{\\pm}|\\ell m\\rangle$$\n$$=\\hbar\\left(m\\pm1\\right)\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right).$$\nEs decir: si $\\hat L_\\pm|\\ell m\\rangle\\neq0$, es autoestado de $\\hat L_z$ con $m\\pm1$ — **y** de $\\hat L^2$ con el mismo $\\lambda$ (porque $[\\hat L^2,\\hat L_\\pm]=0$): la escalera sube y baja $m$ sin tocar $\\ell$.',
        },
        {
          kind: 'justification',
          text: 'Todo el poder viene de un patrón de dos líneas: si $[\\hat A,\\hat B]=c\\hat B$ con $c$ constante, $\\hat B$ convierte autoestados de $\\hat A$ en autoestados con autovalor desplazado. Es la misma estructura de $[\\hat H,a^\\dagger]\\ldots$ del oscilador — la razón de que ambas escaleras funcionen idéntico.',
        },
        {
          kind: 'result',
          text: '$[\\hat L_z,\\hat L_\\pm]=\\pm\\hbar\\hat L_\\pm$ ⇒ $\\hat L_\\pm|\\ell m\\rangle\\propto|\\ell,m\\pm1\\rangle$ (mismo $\\lambda$).',
        },
        {
          kind: 'interpretation',
          text: 'El momento angular tiene «botones» que suben y bajan la proyección $m$ sin cambiar el módulo: $\\hat L_\\pm$ rota el momento sin estirarlo. La escalera aún no sabe cuántos peldaños tiene — eso lo fija la norma (literal c).',
        },
      ],
      links: [
        { label: '§4.3 · L± cambia m sin tocar L²', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
        { label: '§2.3 · la escalera a± del oscilador (paralelo)', view: { name: 'book-potential', potentialId: 'pot-2-3' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Demuestre que la escalera necesariamente tiene un tope y un fondo (usando que $\\langle\\hat L_z^{2}\\rangle\\le\\langle\\hat L^{2}\\rangle$), que en los extremos $\\hat L_{+}|\\ell,\\ell\\rangle=0$ y $\\hat L_{-}|\\ell,{-\\ell}\\rangle=0$, y deduzca de ahí los valores propios $\\hbar^{2}\\ell\\left(\\ell+1\\right)$ y el rango de $m$.',
      usesFrom: 'la escalera que sube y baja m del literal (b)',
      hints: [
        'Positividad: ⟨L²−Lz²⟩ = ⟨Lx²+Ly²⟩ ≥ 0 para todo estado — acota |m| por arriba... pero la escalera seguiría infinita si no hubiera tope.',
        'En el tope: 0 = ⟨ℓℓ|L−L+|ℓℓ⟩ = λ − ħ²m(m+1). En el fondo: 0 = ⟨ℓ,−ℓ|L+L−|ℓ,−ℓ⟩ = λ − ħ²m(m−1). Iguala las dos expresiones de λ.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'El corazón de la derivación: cerrar la escalera por positividad de la norma, y extraer $\\hbar^2\\ell(\\ell+1)$ con $m\\in\\{-\\ell,\\dots,\\ell\\}$.',
        },
        {
          kind: 'knowledge',
          text: 'Positividad $\\langle\\hat A^\\dagger\\hat A\\rangle\\ge0$; las factorizaciones $\\hat L_-\\hat L_+=\\hat L^2-\\hat L_z^2-\\hbar\\hat L_z$ y $\\hat L_+\\hat L_-=\\hat L^2-\\hat L_z^2+\\hbar\\hat L_z$.',
        },
        {
          kind: 'approach',
          text: 'El «paso estrella» del curso: la **norma acota la escalera**. Si $m$ pudiera crecer sin límite, $\\langle\\hat L_z^2\\rangle$ superaría a $\\langle\\hat L^2\\rangle$ — imposible porque $\\hat L^2-\\hat L_z^2=\\hat L_x^2+\\hat L_y^2$ tiene esperanza no negativa. Entonces hay tope y fondo; evaluando $\\lambda$ en los extremos se cierra el sistema.',
        },
        {
          kind: 'development',
          text: '**Cota:** para cualquier $|\\ell m\\rangle$,\n$$\\langle\\hat L^{2}\\rangle-\\langle\\hat L_{z}^{2}\\rangle=\\langle\\hat L_{x}^{2}+\\hat L_{y}^{2}\\rangle\\ge0\\ \\Rightarrow\\ \\hbar^{2}m^{2}\\le\\lambda.$$\nSi la escalera no tuviera tope, $m$ crecería sin límite y violaría la cota: debe existir un **tope** $|\\ell,m_\\text{tope}\\rangle$ con $\\hat L_+|\\ell,m_\\text{tope}\\rangle=0$ y un **fondo** $|\\ell,m_\\text{fondo}\\rangle$ con $\\hat L_-|\\ell,m_\\text{fondo}\\rangle=0$ (si no fueran cero, serían autoestados con $m$ mayor/menor — contradicción con tope/fondo).\n**Evaluando en el tope** (con $\\hat L_-\\hat L_+=\\hat L^2-\\hat L_z^2-\\hbar\\hat L_z$):\n$$0=\\langle\\ell,m_\\text{tope}|\\hat L_-\\hat L_+|\\ell,m_\\text{tope}\\rangle=\\lambda-\\hbar^{2}m_\\text{tope}\\left(m_\\text{tope}+1\\right)\\ \\Rightarrow\\ \\lambda=\\hbar^{2}m_\\text{tope}\\left(m_\\text{tope}+1\\right).$$\n**En el fondo** (con $\\hat L_+\\hat L_-=\\hat L^2-\\hat L_z^2+\\hbar\\hat L_z$):\n$$\\lambda=\\hbar^{2}m_\\text{fondo}\\left(m_\\text{fondo}-1\\right).$$\n**Igualando** las dos formas de $\\lambda$:\n$$m_\\text{tope}\\left(m_\\text{tope}+1\\right)=m_\\text{fondo}\\left(m_\\text{fondo}-1\\right)\\ \\Rightarrow\\ \\left(m_\\text{tope}+m_\\text{fondo}\\right)\\left(m_\\text{tope}-m_\\text{fondo}+1\\right)=0.$$\nComo $m_\\text{tope}\\ge m_\\text{fondo}$, el segundo factor es positivo: $m_\\text{fondo}=-m_\\text{tope}$. Definiendo $\\ell\\equiv m_\\text{tope}$:\n$$\\lambda=\\hbar^{2}\\ell\\left(\\ell+1\\right),\\qquad m\\in\\left\\{-\\ell,-\\ell+1,\\dots,\\ell\\right\\}.$$\n',
        },
        {
          kind: 'justification',
          text: 'Cada paso es inexorable: la positividad da la cota; la cota obliga a que la escalera se detenga; la anulación de $\\hat L_\\pm$ en los extremos permite evaluar $\\lambda$ de dos maneras; y la igualdad fuerza $m_\\text{fondo}=-m_\\text{tope}$ — la simetría de la escalera alrededor de 0. Nada se postuló: el espectro se **ganó**.',
        },
        {
          kind: 'result',
          text: '$$\\hat L^{2}|\\ell m\\rangle=\\hbar^{2}\\ell\\left(\\ell+1\\right)|\\ell m\\rangle,\\qquad \\hat L_{z}|\\ell m\\rangle=\\hbar m|\\ell m\\rangle,\\qquad m=-\\ell,\\dots,\\ell.$$',
        },
        {
          kind: 'interpretation',
          text: 'El módulo del momento angular es $\\sqrt{\\ell(\\ell+1)}\\,\\hbar$ — levemente **mayor** que el máximo $\\ell\\hbar$ de la proyección: $\\vec L$ nunca apunta exactamente en $z$ (habría que conocer $L_x,L_y$ con precisión imposible). La geometría del «cono de precesión» del espín ya está aquí.',
        },
      ],
      links: [
        { label: '§4.3 · la norma que acota la escalera (paso estrella)', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Cuente el número de estados de la escalera y concluya qué valores puede tomar $\\ell$. Distinga el caso del momento angular **orbital** del caso general, y conecte el conteo con la degeneración del hidrógeno.',
      usesFrom: 'el rango m ∈ {−ℓ…ℓ} del literal (c)',
      hints: [
        'De −ℓ a +ℓ en pasos de 1: ¿cuántos peldaños? Ese número debe ser entero...',
        'El orbital además exige Y unívoca (monodromía): ahí ℓ entero. Sin esa exigencia topológica, ℓ semi-entero existe — es el espín.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Contar los peldaños $N=2\\ell$, concluir $\\ell\\in\\{0,\\tfrac12,1,\\tfrac32,\\dots\\}$, y separar orbital (entero) de general (semi-entero permitido) conectando con la degeneración del hidrógeno.',
        },
        {
          kind: 'knowledge',
          text: 'El conteo de peldaños; la exigencia de univocidad de las funciones de onda orbitales $Y_\\ell^m$ (monodromía); y el conteo de degeneración $\\sum(2\\ell+1)$.',
        },
        {
          kind: 'approach',
          text: 'Los peldaños de $-\\ell$ a $+\\ell$ son $2\\ell$ y deben ser un número **entero** de pasos de $\\hbar$. La exigencia extra del orbital ($Y$ unívoca) fuerza $\\ell$ entero; sin ella, el semi-entero es consistente — y la naturaleza lo usa para el espín.',
        },
        {
          kind: 'development',
          text: '**Conteo:** de $m=-\\ell$ a $m=+\\ell$ hay $2\\ell$ pasos de $\\hbar$; el número de peldaños debe ser entero:\n$$N=2\\ell\\in\\mathbb{Z}\\ \\Rightarrow\\ \\ell=0,\\tfrac{1}{2},1,\\tfrac{3}{2},2,\\dots$$\nCada escalera fija tiene $2\\ell+1$ estados (los $m$ desde $-\\ell$ hasta $\\ell$).\n**Orbital vs general:** para el momento angular **orbital** la función de onda $Y_\\ell^m(\\phi,\\theta)\\propto P_\\ell^{m}\\left(\\cos\\phi\\right)e^{im\\theta}$ debe ser unívoca — la monodromía exige $m$ entero y (por el rango $|m|\\le\\ell$) también $\\ell$ entero. Sin la exigencia orbital, el semi-entero es perfectamente consistente con el álgebra: **es el espín** (electrones: $\\ell=s=\\tfrac12$ con 2 peldaños $\\pm\\tfrac12$).\n**Bosones y fermiones:** la tabla del curso: espín entero → bosones ($\\Psi$ simétrica); espín semi-entero → fermiones ($\\Psi$ antisimétrica).\n**Conexión con el hidrógeno:** para cada $n$ del átomo, $\\ell=0\\dots n-1$ aporta $2\\ell+1$ estados $m$:\n$$\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=n^{2}\\ \\text{— la degeneración del hidrógeno}$$\n(cada peldaño $m$ de cada escalera $\\ell$ es un estado con la MISMA energía).',
        },
        {
          kind: 'justification',
          text: 'El conteo $N=2\\ell$ es la única aritmética pendiente tras el literal (c). La distinción orbital/general no es un capricho: el álgebra de escalera **no distingue** — la univocidad topológica de la función orbital sí. Por eso el espín semi-entero no es una excentricidad: es la misma escalera sin la exigencia de univocidad.',
        },
        {
          kind: 'result',
          text: '$\\ell=0,\\tfrac12,1,\\tfrac32,\\dots$ (general); orbital: $\\ell$ entero. $2\\ell+1$ estados por escalera; $n^2$ estados por nivel del hidrógeno.',
        },
        {
          kind: 'interpretation',
          text: 'La escalera de $\\tfrac12$ tiene **dos** peldaños ($m=\\pm\\tfrac12$): el mundo de los espinores. La de $\\ell$ entero tiene $2\\ell+1$: los armónicos esféricos. Y la conservación de $\\langle\\vec L\\rangle$ en un potencial central es el regalo final: $\\tfrac{d}{dt}\\langle\\vec L\\rangle=0$ — con $\\hat L^2,\\hat L_z$ en autoestados, $\\langle L_x\\rangle=\\langle L_y\\rangle=0$ por ortogonalidad de los peldaños.',
        },
      ],
      links: [
        { label: '§4.3 · conteo 2ℓ+1 y la tabla bosones/fermiones', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
        { label: '§4.4.1 · espín ½: la escalera semi-entera', view: { name: 'ch4-topic', topicId: 'ch4-44' } },
      ],
    },
  ],
  commonMistakes: [
    'Presuponer los valores propios al arrancar («sea $\\lambda=\\hbar^2\\ell(\\ell+1)$…»): el punto del problema es que el álgebra **los produce**.',
    'Signos en $[\\hat L_z,\\hat L_\\pm]=\\pm\\hbar\\hat L_\\pm$ — el ± del conmutador es el que carga el «sube/baja».',
    'Confundir $\\lambda=\\hbar^2\\ell(\\ell+1)$ con $\\hbar^2m(m+1)$: la primera es $\\hat L^2$; la segunda solo aparece en el tope ($m=\\ell$).',
    'Olvidar el caso $\\ell$ semi-entero (¡es el espín!) o creer que el álgebra lo prohibe — lo prohibe solo la univocidad ORBITAL.',
    'Contar los peldaños de $-\\ell$ a $\\ell$ como $2\\ell+1$ pasos (son $2\\ell$ pasos, $2\\ell+1$ estados).',
  ],
  links: [
    { label: '§4.3 · momento angular completo', view: { name: 'ch4-topic', topicId: 'ch4-43' } },
    { label: '§4.4.1 · espín ½ y matrices de Pauli', view: { name: 'ch4-topic', topicId: 'ch4-44' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 2 · Hidrógeno: BO, unidades atómicas, masa reducida y series
// ─────────────────────────────────────────────────────────────────────────────
const P2: ExamProblem = {
  id: 'p2',
  number: 2,
  theme: 'hydrogen',
  themeLabel: 'Átomo de hidrógeno',
  title: 'Del sistema de dos cuerpos al espectro observable',
  statement:
    '**«From the two-body problem to the observable spectrum.»** Reduzca el sistema electrón–protón al problema efectivo de una partícula, calcule el espectro en unidades atómicas, cuantifique el efecto de la masa reducida y del espectro de emisín las series de Lyman y Balmer.',
  minutes: 40,
  lectures: 'L27 (Bohr Hamiltonian, BO) · L30 (espectro) · anclas numéricas del curso',
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba el «Bohr Hamiltonian» del sistema electrón–protón y explique los dos pasos que reducen el problema de dos cuerpos a uno efectivo de una partícula: el argumento de Born–Oppenheimer (o de la masa del protón) y la masa reducida. Justifique por qué el CM se puede ignorar.',
      hints: [
        'Dos cinéticas + coulombiano que solo ve |r₁−r₂|. El cambio R (CM) y r (relativa) parte la TISE en dos.',
        'La masa del CM es M ≈ 1836 mₑ: su cinética es despreciable frente a la relativa — el CM es «un espectador libre».',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Escribir el Hamiltoniano real y ejecutar la reducción a una partícula, con las dos justificaciones: escala de masas y separación exacta CM/relativa.',
        },
        {
          kind: 'knowledge',
          text: 'El «Bohr Hamiltonian» $\\hat{\\mathcal H}=\\hat T_1+\\hat T_2-\\tfrac{e^2}{4\\pi\\varepsilon_0r_{12}}$; el cambio $\\vec R,\\vec r$ con $\\mu=\\tfrac{m_em_p}{m_e+m_p}$; y el argumento BO de la masa pesada.',
        },
        {
          kind: 'approach',
          text: 'La reducción es **exacta** (ninguna aproximación en el álgebra): la regla de la cadena parte $\\hat{\\mathcal H}$ en cinética del CM (masa $M$) + relativa (masa $\\mu$). La aproximación — excelente — es ignorar al CM: su masa es $\\approx1836\\,m_e$.',
        },
        {
          kind: 'development',
          text: 'El «Bohr Hamiltonian» del sistema real:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2m_e}\\nabla_{1}^{2}-\\frac{\\hbar^{2}}{2m_p}\\nabla_{2}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0|\\vec r_{1}-\\vec r_{2}|}.$$\nCon $\\vec R=\\tfrac{m_e\\vec r_1+m_p\\vec r_2}{M}$ y $\\vec r=\\vec r_1-\\vec r_2$, la regla de la cadena (los términos cruzados se cancelan — la maquinaria de §5.1) da **exactamente**:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2M}\\nabla_{R}^{2}-\\frac{\\hbar^{2}}{2\\mu}\\nabla_{r}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}.$$\n**El CM es un espectador:** $M=m_e+m_p\\approx1836\\,m_e$ — la cinética del CM es mil veces más «dura» de excitar; en el estado ligado el CM se mueve como partícula libre (sin interacción con $\\vec r$), y la física del átomo vive entera en la pieza relativa.\n**Masa reducida:**\n$$\\mu=\\frac{m_em_p}{m_e+m_p}=\\frac{m_e}{1+m_e/m_p}=m_e\\left(1-\\tfrac{1}{1836}+\\dots\\right)\\approx m_e.$$\n',
        },
        {
          kind: 'justification',
          text: 'La cancelación de los términos cruzados de los laplacianos es el paso algebraico clave (regla de la cadena componente a componente). El «BO» del profesor en su versión cuántica exacta: no se fija el protón por capricho — se separa su movimiento (libre) del relativo, y como $M\\gg\\mu$, la escala de energías del CM (traslación) es despreciable frente a la de enlace.',
        },
        {
          kind: 'result',
          text: 'Problema efectivo: una partícula de masa $\\mu\\approx m_e$ en $-\\tfrac{e^2}{4\\pi\\varepsilon_0r}$; el CM libre aparte. Toda la energía de enlace la determina $\\mu$.',
        },
        {
          kind: 'interpretation',
          text: 'El «átomo de una partícula» de los libros es el sistema real tras un cambio de variables exacto: la única traza del protón es $\\mu<m_e$. La corrección es pequeña en el hidrógeno — pero medible (literal c) — y enorme en sistemas con masas iguales.',
        },
      ],
      links: [
        { label: '§5.1 · r, R y µ (regla de la cadena completa)', view: { name: 'ch5-topic', topicId: 'ch5-51' } },
        { label: '§4.2 · hidrógeno (el montaje)', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Aceptando el resultado espectral $E_{n}=-\\tfrac{\\mu e^{4}}{2\\left(4\\pi\\varepsilon_{0}\\right)^{2}\\hbar^{2}}\\tfrac{1}{n^{2}}$, calcule $E_1$ en unidades atómicas y en eV, y escriba la energía de ionización del átomo en su estado fundamental.',
      hints: [
        'Unidades atómicas del curso: a₀=ħ=e=mₑ=4πε₀=1. Con esas, la fórmula colapsa a E_n = −1/(2n²).',
        '1 Ha = 2 Ryd = 27.2 eV. E₁ = −Ryd = −13.6 eV. ¿Y la ionización?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Evaluar el espectro en las unidades atómicas del curso y extraer las anclas numéricas: $E_1$ y la energía de ionización.',
        },
        {
          kind: 'knowledge',
          text: 'Las unidades atómicas ($a_0=\\hbar=e=m_e=4\\pi\\varepsilon_0=1$; $1\\ \\text{Ha}=27{.}2$ eV, $1\\ \\text{Ryd}=13{.}6$ eV) — las anclas numéricas favoritas del curso.',
        },
        {
          kind: 'approach',
          text: 'En a.u. la fórmula se simplifica sola (todo se vuelve 1 salvo $n$); después se traduce a eV con la tabla de anclas: $\\text{Ha}=2\\,\\text{Ryd}$, $\\text{Ryd}=13{.}6$ eV.',
        },
        {
          kind: 'development',
          text: 'En unidades atómicas ($\\mu\\approx m_e\\to1$):\n$$E_{n}=-\\frac{1}{2n^{2}}\\ \\text{Ha}=-\\frac{1}{n^{2}}\\ \\text{Ryd}.$$\nEl estado fundamental:\n$$E_{1}=-\\tfrac{1}{2}\\ \\text{Ha}=-1\\ \\text{Ryd}=-13{.}6\\ \\text{eV}.$$\n**Energía de ionización:** la energía mínima para arrancar el electrón del base es $|E_1|$:\n$$E_\\text{ion}=13{.}6\\ \\text{eV}.$$\nNiveles superiores: $E_n$ se acerca a 0 por debajo ($E_2=-3{.}4$ eV, $E_3=-1{.}51$ eV, …) — el continuo de ionización empieza en $E=0$.',
        },
        {
          kind: 'justification',
          text: 'La reducción a a.u. es consistente: cada constante de la fórmula ($e,\\hbar,m_e,4\\pi\\varepsilon_0$) vale 1 y desaparece; solo quedan los números puros. El Ryd emerges como la unidad natural de energía de enlace coulombiano.',
        },
        {
          kind: 'result',
          text: '$E_n=-\\tfrac{1}{2n^2}$ Ha $=-\\tfrac{13{.}6\\text{ eV}}{n^2}$; $E_1=-13{.}6$ eV; ionización: $13{.}6$ eV.',
        },
        {
          kind: 'interpretation',
          text: 'Las anclas del curso: $13{.}6$ eV (ionización del H), $27{.}2$ eV (el Ha), $0{.}529$ Å ($a_0$). El espectro en negrita: energías negativas (ligadas) que se apilan cada vez más juntas hacia el continuo en $E=0$ — de ahí las series espectrales del literal (d).',
        },
      ],
      links: [
        { label: '§4.2 · de λ=n a E_n paso a paso', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Calcule la corrección relativa a $E_1$ por usar la masa reducida en lugar de $m_e$ para el hidrógeno, y estime la energía del estado fundamental del positronio (sistema electrón–positrón) comparándola con la del hidrógeno.',
      hints: [
        'μ/mₑ = 1/(1+mₑ/mₚ): el factor de escala del espectro completo. Para el positronio, mₑ = mₚ... es decir, masas iguales.',
        'E escala linealmente con μ: E_n(μ) = (μ/mₑ)·E_n(mₑ). Positronio: μ = mₑ/2 → ¿cuánto vale E₁?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Cuantificar el efecto de $\\mu$: la corrección fina del hidrógeno y el drástico caso del positronio.',
        },
        {
          kind: 'knowledge',
          text: 'La dependencia $E_n\\propto\\mu$ de la fórmula espectral; $\\mu=\\tfrac{m_1m_2}{m_1+m_2}$; las anclas $m_p/m_e\\approx1836$ y $E_1(H)=-13{.}6$ eV.',
        },
        {
          kind: 'approach',
          text: 'La energía escala **linealmente** con $\\mu$: basta calcular $\\mu/m_e$ en cada sistema y multiplicar. Hidrógeno: corrección del orden de $1/1836$; positronio: $\\mu=m_e/2$ exactamente — el espectro se parte a la mitad.',
        },
        {
          kind: 'development',
          text: 'La escala: $E_{n}\\left(\\mu\\right)=\\frac{\\mu}{m_e}E_{n}\\left(m_e\\right)$.\n**Hidrógeno:**\n$$\\frac{\\mu}{m_e}=\\frac{1}{1+m_e/m_p}=\\frac{1}{1+1/1836}\\approx1-\\frac{1}{1836}=0{.}99946$$\n$$\\Rightarrow\\ E_1^{\\left(H\\right)}=-13{.}6\\times0{.}99946\\ \\text{eV}\\approx-13{.}598\\ \\text{eV}$$\n— una corrección de $\\sim0{.}007$ eV ($5\\times10^{-4}$ relativa): chica pero **medible** en espectroscopía fina (y distinta entre H y D — el deuterio con $m_d\\approx3672\\,m_e$ queda aún más cerca de $m_e$).\n**Positronio** (electrón + positrón, $m_1=m_2=m_e$):\n$$\\mu=\\frac{m_e\\cdot m_e}{2m_e}=\\frac{m_e}{2}\\ \\Rightarrow\\ \\frac{\\mu}{m_e}=\\frac{1}{2}$$\n$$\\Rightarrow\\ E_{1}^{\\left(Ps\\right)}=-\\frac{13{.}6}{2}\\ \\text{eV}=-6{.}8\\ \\text{eV}.$$\n(Y análogamente $a_{Ps}=2a_0$ — el positronio es el doble de grande y la mitad de profundo.)',
        },
        {
          kind: 'justification',
          text: 'Toda la dependencia de masas vive en $\\mu$: la derivación espectral no distingue **quién** orbita a quién — solo la masa efectiva del problema relativo. Dos sistemas con la misma carga y la misma $\\mu$ tendrían espectros idénticos.',
        },
        {
          kind: 'result',
          text: 'H: corrección $\\approx-0{.}007$ eV (factor $1-\\tfrac{1}{1836}$). Positronio: $E_1=-6{.}8$ eV — exactamente la mitad del hidrógeno.',
        },
        {
          kind: 'interpretation',
          text: 'La masa reducida es la memoria del protón en el espectro: pequeñísima en el hidrógeno (¡pero con firma experimental — isótopos!), dramática cuando las masas se igualan. En el positronio el «núcleo» no es fijo en absoluto: ambas partículas orbitan su CM común, y el enlace se degrada por exactly ese baile.',
        },
      ],
      links: [
        { label: '§5.1 · µ y por qué el H «de una partícula» está justificado', view: { name: 'ch5-topic', topicId: 'ch5-51' } },
        { label: '§4.2 · espectro y Rydberg', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Escriba la energía del fotón emitido en una transición $n_i\\to n_f$ y calcule la energía (en eV) de la primera línea de Lyman ($2\\to1$) y de la primera de Balmer ($3\\to2$). Calcule la degeneración de los niveles $n=2$ y $n=3$ y explique por qué el espectro de energías solo depende de $n$.',
      hints: [
        'E_γ = E_{n_i} − E_{n_f} = 13.6(1/n_f² − 1/n_i²) eV — positiva (emisión).',
        'Lyman acaba en n=1 (UV); Balmer en n=2 (visible). La primera de Balmer es 3→2 — la línea roja del H (Hα).',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Convertir el espectro en radiación: fórmula de transiciones, dos líneas concretas, y el conteo de degeneración que explica por qué $E$ solo ve a $n$.',
        },
        {
          kind: 'knowledge',
          text: 'Conservación de energía en la transición ($E_\\gamma=E_i-E_f$); el conteo $\\sum_{\\ell=0}^{n-1}(2\\ell+1)$; y la estructura de $\\Psi_{n\\ell m}$.',
        },
        {
          kind: 'approach',
          text: 'La diferencia de niveles da el fotón; las series espectrales son las familias de transiciones que **acaban** en un nivel fijo ($n_f=1$: Lyman; $n_f=2$: Balmer). La degeneración se cuenta con la escalera del literal anterior — pero ya de $\\ell$ y $m$ no ve la energía.',
        },
        {
          kind: 'development',
          text: '**Fórmula de transición** (emisión):\n$$E_{\\gamma}=E_{n_i}-E_{n_f}=13{.}6\\left(\\frac{1}{n_{f}^{2}}-\\frac{1}{n_{i}^{2}}\\right)\\ \\text{eV}.$$\n**Lyman α** ($2\\to1$):\n$$E_{\\gamma}=13{.}6\\left(1-\\tfrac{1}{4}\\right)=10{.}2\\ \\text{eV}\\ \\left(\\lambda\\approx121\\ \\text{nm, UV}\\right).$$\n**Balmer α** ($3\\to2$):\n$$E_{\\gamma}=13{.}6\\left(\\tfrac{1}{4}-\\tfrac{1}{9}\\right)=1{.}89\\ \\text{eV}\\ \\left(\\lambda\\approx656\\ \\text{nm, rojo — la H}\\alpha\\right).$$\n**Degeneración:**\n$$n=2:\\ \\ell=0,1\\Rightarrow\\left(2\\cdot0+1\\right)+\\left(2\\cdot1+1\\right)=1+3=4\\ \\text{estados}\\left(2s,2p\\right)$$\n$$n=3:\\ \\ell=0,1,2\\Rightarrow1+3+5=9\\ \\text{estados}\\left(3s,3p,3d\\right).$$\n**Por qué solo $n$ manda:** la energía es\n$$E_{n}=-\\frac{\\mu e^{4}}{2\\left(4\\pi\\varepsilon_0\\right)^{2}\\hbar^{2}}\\frac{1}{n^{2}}$$\nsin $\\ell$ ni $m$: la simetría rotacional hace invisible la orientación ($m$) y la simetría coulombiana adicional hace invisible $\\ell$ (la degeneración «accidental» — la que el pozo esférico NO tiene).',
        },
        {
          kind: 'justification',
          text: 'La fórmula del fotón es conservación de energía pura: el átomo cae a un nivel más ligado y el exceso se lo lleva el fotón. Que muchas parejas $(\\ell,m)$ compartan el mismo $E_n$ significa que la transición $n_i\\to n_f$ agrupa muchas micro-transiciones con el MISMO $E_\\gamma$ — las líneas espectrales son nítidas por eso.',
        },
        {
          kind: 'result',
          text: '$E_\\gamma=13{.}6(\\tfrac{1}{n_f^2}-\\tfrac{1}{n_i^2})$ eV · Lyman α: $10{.}2$ eV · Balmer α: $1{.}89$ eV · $g(2)=4$, $g(3)=9$ — $E$ solo depende de $n$ (rotación + accidental).',
        },
        {
          kind: 'interpretation',
          text: 'Las series llevan nombres porque fueron el primer mapa del átomo: el hidrógeno emite en UV hacia el base (Lyman) y en visible hacia el $n=2$ (Balmer) — la Hα roja del 656 nm es la firma del hidrógeno en el universo. La degeneración $n^2$ apila $2s$ con $2p$ (y $3s,3p,3d$ juntos): el espectro **simple** del hidrógeno es exactamente esa simplicidad.',
        },
      ],
      links: [
        { label: '§4.2 · series de Lyman y Balmer', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
        { label: 'Tarea 5 · 4.43 (estructura de estados)', view: { name: 'tarea5-problem', problemId: 't5-3' } },
      ],
    },
  ],
  commonMistakes: [
    'Olvidar que la energía escala con $\\mu/m_e$ al comparar espectros de sistemas distintos (H, D, positronio).',
    'En el positronio: $\\mu=m_e$ (mal) o $\\mu=m_e/4$ (peor): con masas iguales es exactamente $m_e/2$.',
    'Confundir Lyman (acaban en $n=1$) con Balmer (acaban en $n=2$) — y la primera línea de Balmer es $3\\to2$, no $2\\to1$.',
    'Perder el signo: en emisión el fotón se lleva $E_\\gamma>0$ — el estado inicial está más arriba (menos ligado) que el final.',
    'Contar la degeneración sin la restricción $\\ell\\le n-1$ (contar $\\ell$ de más da conteos falsos).',
  ],
  links: [
    { label: '§4.2 · hidrógeno completo', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
    { label: '§5.1 · µ y el argumento BO', view: { name: 'ch5-topic', topicId: 'ch5-51' } },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTA 3 · Espín⊗espacio y el átomo de helio
// ─────────────────────────────────────────────────────────────────────────────
const P3: ExamProblem = {
  id: 'p3',
  number: 3,
  theme: 'identical',
  themeLabel: 'Partículas idénticas',
  title: 'Espín⊗espacio: del estado completo del electrón al helio',
  statement:
    '**«Spin and space: the complete electron and the helium atom.»** Construya los estados de espín de dos electrones, imponga la antisimetría total al estado completo y estime la energía del estado fundamental del helio.',
  minutes: 40,
  lectures: 'L40 (singlete/triplete) · L44 (espín⊗espacio y helio)',
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba el estado completo de un electrón en el helio (parte espacial y de espín) y el Hamiltoniano del átomo, identificando cada término. Indique cuál término es el «problema» del sistema.',
      hints: [
        'El electrón completo: Ψ(r)·χ(s) — la parte espacial de §4.2 y el espinor de §4.4.',
        'Dos hidrogenoides Z=2 (el uno no ve al otro) + la repulsión e–e: ese último término es el que rompe la solubilidad exacta.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Montar el sistema: el estado completo de cada electrón y el Hamiltoniano del helio con su anatomía de términos.',
        },
        {
          kind: 'knowledge',
          text: 'El producto $\\Psi(\\vec r)\\chi(s)$ como estado completo del electrón; el Hamiltoniano hidrogenoide con carga nuclear $Z$; la repulsión culombiana $e$–$e$.',
        },
        {
          kind: 'approach',
          text: 'El helio: $Z=2$ y dos electrones. Cada electrón, visto solo, es un problema hidrogenoide — la suma de los dos «hidrogenoides $Z=2$» es el punto de partida exacto si se **ignora** la repulsión entre ellos. El Hamiltoniano se escribe con nombres para cada término (la anatomía del many-body del curso).',
        },
        {
          kind: 'development',
          text: '**El estado completo del electrón:**\n$$\\Psi_{\\text{tot}}\\left(\\vec r,s\\right)=\\psi\\left(\\vec r\\right)\\chi\\left(s\\right)$$\n— parte espacial (la de §4.1–4.2) y espinor (el de §4.4). Para el helio, DOS electrones: $\\Psi(\\vec r_1,\\vec r_2;\\ s_1,s_2)$.\n**El Hamiltoniano del helio** (con su anatomía — la nomenclatura del curso):\n$$\\hat{\\mathcal H}_{He}=\\underbrace{\\left[-\\frac{\\hbar^{2}}{2m_e}\\nabla_{1}^{2}-\\frac{2e^{2}}{4\\pi\\varepsilon_0 r_{1}}\\right]}_{\\text{hidrogenoide }Z=2,\\ \\text{electrón }1}+\\underbrace{\\left[-\\frac{\\hbar^{2}}{2m_e}\\nabla_{2}^{2}-\\frac{2e^{2}}{4\\pi\\varepsilon_0 r_{2}}\\right]}_{\\text{hidrogenoide }Z=2,\\ \\text{electrón }2}+\\underbrace{\\frac{e^{2}}{4\\pi\\varepsilon_0 r_{12}}}_{V_{ee}}$$\ncon $r_{12}=|\\vec r_1-\\vec r_2|$. **El término problema es $V_{ee}$:** sin él el sistema es **exactamente** dos hidrogenoides independientes; con él, la ecuación no es separable (cada electrón ve al otro) — y hay que estimar.',
        },
        {
          kind: 'justification',
          text: 'La anatomía «$V_{en}+V_{ee}$» es el patrón del many-body: cada término con su nombre físico ($V_{ee}$ es el que también domina la estructura de bandas y el XPS del curso). Sin $V_{ee}$, el Hamiltoniano es suma de dos piezas **de una variable cada una** — separable, y cada pieza es un hidrógeno con $Z\\to2$.',
        },
        {
          kind: 'result',
          text: '$\\Psi_{\\text{electrón}}=\\psi(\\vec r)\\chi(s)$; $\\hat{\\mathcal H}_{He}=2$ hidrogenoides $Z=2$ $+V_{ee}$ — el término $V_{ee}=\\tfrac{e^2}{4\\pi\\varepsilon_0r_{12}}$ es «el problema».',
        },
        {
          kind: 'interpretation',
          text: 'Ignorar $V_{ee}$ es la «teoría del helio de orden cero»: cada electrón vive en la carga nuclear completa sin saber del otro. Toda la física de correlación del helio real cabrá en la diferencia entre esa cuenta y el experimento (literal d).',
        },
      ],
      links: [
        { label: '§5.2 · el helio y la regla espín⊗espacio', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
        { label: '§4.4.1 · el espinor χ(s)', view: { name: 'ch4-topic', topicId: 'ch4-44' } },
      ],
    },
    {
      id: 'b',
      prompt:
        'Construya los cuatro estados de espín de dos electrones $\\tfrac12$: los tres del triplete usando el operador $\\hat S_-=\\hat S_{1-}+\\hat S_{2-}$ desde el estado estirado $|\\uparrow\\uparrow\\rangle$, y el singlete por ortogonalidad. Clasifíquelos por su simetría bajo intercambio.',
      hints: [
        'Del estirado |↑↑⟩ (m=+1): S₋ lo baja UN paso → |10⟩ ∝ (|↑↓⟩+|↓↑⟩). El doble aplicado... ¿a dónde llega?',
        'El cuarto estado debe ser ortogonal a |10⟩ dentro del bloque m=0: (|↑↓⟩−|↓↑⟩)/√2 — ¿cómo se transforma bajo el intercambio 1↔2?',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Construir el triplete con la escalera y el singlete por ortogonalidad; clasificar los cuatro por simetría de intercambio.',
        },
        {
          kind: 'knowledge',
          text: 'La fórmula de escalada $\\hat S_\\pm|s,m\\rangle=\\hbar\\sqrt{s(s+1)-m(m\\pm1)}\\,|s,m\\pm1\\rangle$; la base producto $\\{|\\uparrow\\uparrow\\rangle,|\\uparrow\\downarrow\\rangle,|\\downarrow\\uparrow\\rangle,|\\downarrow\\downarrow\\rangle\\}$.',
        },
        {
          kind: 'approach',
          text: 'La estrategia «estirado → escalera → ortogonal» (la cuenta del examen): el estado con $m$ máximo es un producto evidente; $\\hat S_-$ construye el siguiente; el que falta se obtiene ortogonalizando el bloque $m=0$.',
        },
        {
          kind: 'development',
          text: 'La base producto: $|\\uparrow\\uparrow\\rangle$ ($m=+1$), $|\\uparrow\\downarrow\\rangle,|\\downarrow\\uparrow\\rangle$ ($m=0$), $|\\downarrow\\downarrow\\rangle$ ($m=-1$).\n**El estirado:** $|1,1\\rangle=|\\uparrow\\uparrow\\rangle$ (evidentemente autoestado de $\\hat S_z^{\\text{tot}}$ con $m=+1$).\n**La escalera:** con $\\hat S_-=\\hat S_{1-}+\\hat S_{2-}$ y $\\hat S_{i-}|\\downarrow\\rangle=0$:\n$$\\hat S_{-}|\\uparrow\\uparrow\\rangle=\\hbar|\\downarrow\\uparrow\\rangle+\\hbar|\\uparrow\\downarrow\\rangle=\\hbar\\sqrt2\\,\\frac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt2}$$\n$$\\Rightarrow\\ |1,0\\rangle=\\frac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt{2}}\\quad\\text{(el coeficiente }\\hbar\\sqrt2\\text{ cuadra: }\\sqrt{2\\cdot1-0}=\\sqrt2).$$\nY bajando otra vez: $|1,-1\\rangle=|\\downarrow\\downarrow\\rangle$ ✓.\n**El cuarto, por ortogonalidad:** en el bloque $m=0$ falta un estado ortogonal a $|1,0\\rangle$:\n$$|0,0\\rangle=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt{2}}.$$\n**Simetría bajo intercambio** ($1\\leftrightarrow2$ intercambia los espinores):\n- Triplete: $|1,1\\rangle\\to|1,1\\rangle$ ✓, $|1,0\\rangle\\to|1,0\\rangle$ (la suma es conmutativa) ✓, $|1,-1\\rangle\\to|1,-1\\rangle$ ✓ — **simétrico**.\n- Singlete: $|0,0\\rangle\\to-|0,0\\rangle$ (la resta cambia de signo) — **antisimétrico**.',
        },
        {
          kind: 'justification',
          text: 'La escalera garantiza que lo que construye son autoestados de $\\vec S_{\\text{tot}}^2$ — y el conteo $2S+1$ confirma: 3 estados para $S=1$ (triplete) + 1 para $S=0$ (singlete) = 4 = $2\\times2$ (el tamaño de la base producto). La simetría de intercambio de cada uno es inspección directa: suma → simétrica, resta → antisimétrica.',
        },
        {
          kind: 'result',
          text: 'Triplete (simétrico): $|↑↑⟩$, $\\tfrac{|↑↓⟩+|↓↑⟩}{\\sqrt2}$, $|↓↓⟩$ · Singlete (antisimétrico): $\\tfrac{|↑↓⟩-|↓↑⟩}{\\sqrt2}$.',
        },
        {
          kind: 'interpretation',
          text: 'La regla de acoplamiento ½⊕½ → 1+0 reparte exactamente: el sector simétrico 3D (triplete) y el antisimétrico 1D (singlete) agotan los 4 estados. En el vocabulario del curso: el singlete es el «Bell state» maximalmente entrelazado; el $|1,0\\rangle$ también lo es.',
        },
      ],
      links: [
        { label: '§4.4.3 · singlete y triplete con la escalera', view: { name: 'ch4-topic', topicId: 'ch4-47' } },
        { label: 'Tarea 5 · 4.46 (matrices S para s=3/2)', view: { name: 'tarea5-problem', problemId: 't5-4' } },
      ],
    },
    {
      id: 'c',
      prompt:
        'Imponga la antisimetría total al estado de dos electrones. Para la configuración $1s\\,1s$ y para la $1s\\,2s$ del helio, determine qué combinaciones espacial×espín están permitidas, e identifique los términos parahelio y ortohelio.',
      usesFrom: 'las simetrías de triplete (simétrico) y singlete (antisimétrico) del literal (b)',
      hints: [
        'El TOTAL debe ser antisimétrico: simétrica×antisimétrica o antisimétrica×simétrica — nunca simétrica×simétrica.',
        '1s1s: la espacial ψ₁₀₀(r₁)ψ₁₀₀(r₂) es simétrica → ¿qué espín queda? Para 1s2s hay DOS espaciales posibles: la suma (simétrica) y la resta (antisimétrica).',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Aplicar la regla espín⊗espacio a las dos primeras configuraciones del helio: qué combinaciones sobreviven y sus nombres espectrales.',
        },
        {
          kind: 'knowledge',
          text: 'La antisimetría del estado TOTAL: $\\Psi(\\vec r_1,\\vec r_2)\\times\\chi(s_1,s_2)$ con signo global $-$; las combinaciones simétricas/antisimétricas espaciales de $\\psi_a(1)\\psi_b(2)$.',
        },
        {
          kind: 'approach',
          text: 'La tabla de signos que hay que recitar: el producto total debe llevar $-$. Cada factor puede ser $+$ o $-$ — las combinaciones legales son $(-)\\times(+)$ y $(+)\\times(-)$. Se aplica a cada configuración.',
        },
        {
          kind: 'development',
          text: '**La contabilidad de simetrías:** el estado total\n$$\\Psi_{\\text{tot}}=\\psi_{\\text{espacial}}\\left(\\vec r_{1},\\vec r_{2}\\right)\\,\\chi\\left(s_{1},s_{2}\\right)$$\ndebe ser antisimétrico: los signos de los factores deben multiplicar $-1$. Opciones: (espacial $+$, espín $-$) o (espacial $-$, espín $+$).\n**Configuración $1s\\,1s$:** la espacial es el producto simple\n$$\\psi_{100}\\left(\\vec r_{1}\\right)\\psi_{100}\\left(\\vec r_{2}\\right)\\quad\\text{— simétrica}$$\n(interCambiar $1\\leftrightarrow2$ no cambia nada). Entonces el espín DEBE ser el singlete:\n$$\\Psi_{\\text{base}}=\\psi_{100}\\left(\\vec r_{1}\\right)\\psi_{100}\\left(\\vec r_{2}\\right)\\otimes\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt{2}}.$$\n**Configuración $1s\\,2s$:** ahora hay DOS espaciales posibles:\n$$\\psi_{\\pm}=\\frac{\\psi_{100}\\left(1\\right)\\psi_{200}\\left(2\\right)\\pm\\psi_{200}\\left(1\\right)\\psi_{100}\\left(2\\right)}{\\sqrt2}\\quad\\text{(simétrica / antisimétrica)}$$\nLas combinaciones permitidas:\n- $\\psi_{+}\\times\\text{singlete}$ — **parahelio** (espines apareados)\n- $\\psi_{-}\\times\\text{triplete}$ — **ortohelio** (espines «paralelos»)\nY las combinaciones prohibidas: $\\psi_+\\times$ triplete y $\\psi_-\\times$ singlete (ambas darían simetría total $+$).',
        },
        {
          kind: 'justification',
          text: 'Ningún postulado nuevo: solo el requisito $\\hat P_{12}\\Psi_\\text{tot}=-\\Psi_\\text{tot}$ aplicado al producto. Para $1s\\,1s$ no existe la espacial antisimétrica (se anula — Pauli), así que el singlete es la única salida; para $1s\\,2s$ ambas espaciales existen y cada una arrastra su espín obligado.',
        },
        {
          kind: 'result',
          text: '$1s\\,1s$: solo singlete (parahelio base). $1s\\,2s$: $\\psi_+\\times$ singlete (**parahelio**) y $\\psi_-\\times$ triplete (**ortohelio**) — las combinaciones de signo igual están prohibidas.',
        },
        {
          kind: 'interpretation',
          text: 'El helio tiene DOS especies de estados excitados que **no se mezclan** (transiciones inter-«iso» prohibidas): parahelio (singlete) y ortohelio (triplete) — históricamente se tomaron por dos átomos distintos. La regla espín⊗espacio separa el universo del helio en dos familias, y todo por la antisimetría total.',
        },
      ],
      links: [
        { label: '§5.2 · la tabla de signos espín⊗espacio', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
        { label: '§4.4.3 · singlete/triplete (simetrías)', view: { name: 'ch4-topic', topicId: 'ch4-47' } },
      ],
    },
    {
      id: 'd',
      prompt:
        'Estime la energía del estado fundamental del helio: calcule la energía de la configuración $1s\\,1s$ ignorando $V_{ee}$, y después estime la corrección $\\langle V_{ee}\\rangle$ usando el resultado $\\langle 1/r_{12}\\rangle=\\tfrac{5}{8a_0}$ para $Z=2$ (con $Z=2$: $\\langle V_{ee}\\rangle=\\tfrac{5}{4}\\cdot13{.}6$ eV). Compare con el valor experimental ($\\approx-79$ eV) y comente el residuo.',
      usesFrom: 'el estado base 1s1s singlete del literal (c) y el Hamiltoniano del literal (a)',
      hints: [
        'Hidrogenoide Z=2: E₁ = −Z²·13.6 eV = −54.4 eV por electrón. Dos electrones: −108.8 eV.',
        'La repulsión: ⟨V_ee⟩ = (e²/4πε₀)·⟨1/r₁₂⟩ con ⟨1/r₁₂⟩ = 5Z/8a₀ y Z=2 → el 27.2 eV de la unidad atómica aparece solo.',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'La cadena de energías del helio base: orden cero (ignorar $V_{ee}$), corrección de repulsión y comparación con el experimento.',
        },
        {
          kind: 'knowledge',
          text: 'El espectro hidrogenoide $E_n=-\\tfrac{Z^2\\cdot13{.}6\\text{ eV}}{n^2}$; la estimación de $\\langle V_{ee}\\rangle$ con $\\langle1/r_{12}\\rangle=\\tfrac{5Z}{8a_0}$; y la unidad $\\tfrac{e^2}{4\\pi\\varepsilon_0a_0}=27{.}2$ eV.',
        },
        {
          kind: 'approach',
          text: 'Dos pasos numerados: (1) sin $V_{ee}$ el helio es dos hidrogenoides $Z=2$ independientes — la energía es exacta para esa aproximación; (2) la repulsión se estima como valor esperado sobre ese estado producto (perturbación de primer orden). Se compara con el experimento y se lee el residuo.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — sin $V_{ee}$:** cada electrón en el $1s$ hidrogenoide con $Z=2$:\n$$E_{1}^{\\left(Z\\right)}=-Z^{2}\\cdot13{.}6\\ \\text{eV}=-4\\times13{.}6=-54{.}4\\ \\text{eV}$$\n$$E^\\left(0\\right)=2\\times\\left(-54{.}4\\right)=-108{.}8\\ \\text{eV}\\ \\left(\\approx-109\\ \\text{eV}\\right)$$\n(las funciones: $\\psi_{100}^{\\left(Z=2\\right)}=\\sqrt{\\tfrac{8}{\\pi a_0^{3}}}\\,e^{-2r/a_0}$ — cada una con $a_0\\to a_0/2$).\n**Paso 2 — la repulsión:** sobre el estado base singlete (espacial $=\\psi_{100}(1)\\psi_{100}(2)$, simétrica):\n$$\\langle V_{ee}\\rangle=\\frac{e^{2}}{4\\pi\\varepsilon_0}\\left\\langle\\frac{1}{r_{12}}\\right\\rangle=\\frac{e^{2}}{4\\pi\\varepsilon_0}\\cdot\\frac{5Z}{8a_0}=\\frac{5\\cdot2}{8}\\times27{.}2\\ \\text{eV}=\\frac{5}{4}\\times27{.}2=34\\ \\text{eV}$$\n(usando $\\tfrac{e^2}{4\\pi\\varepsilon_0a_0}=27{.}2$ eV — el Ha del curso).\n**Total estimado:**\n$$E_{\\text{base}}\\approx-108{.}8+34=-74{.}8\\approx-75\\ \\text{eV}$$\n**Comparación:** el experimental es $\\approx-79$ eV — el modelo simple queda $\\sim4$ eV por encima. **El residuo:** la correlación que el producto no ve: cada electrón debería **apartarse** cuando el otro se acerca («correlation hole»); el producto independiente lo prohíbe, y esa energía de correlación faltante es el 4 eV de diferencia.',
        },
        {
          kind: 'justification',
          text: 'El $\\langle1/r_{12}\\rangle=\\tfrac{5Z}{8a_0}$ es la integral clásica del producto de dos hidrogenoides (integrales de Slater) — el mismo número del problema 5.10 del libro. La estimación es de **primer orden**: se evalúa $V_{ee}$ sobre el estado no perturbado, sin re-relajar las funciones.',
        },
        {
          kind: 'result',
          text: '$-109\\ \\text{eV}\\ \\left(\\text{sin }V_{ee}\\right)\\ +\\ 34\\ \\text{eV}\\ \\left(\\text{repulsión}\\right)\\ =\\ -75\\ \\text{eV}$ frente a $-79$ eV experimental — residuo $\\approx4$ eV (correlación).',
        },
        {
          kind: 'interpretation',
          text: 'La cadena $-109\\to+34\\to-75$ vs $-79$ es el retrato del método: la contabilidad exacta de lo que sabemos (hidrogenoides) + una corrección estimable ($V_{ee}$ en primer orden) + un residuo **interpretable** (correlación). El helio base ES singlete porque la espacial $1s\\,1s$ es simétrica — la pregunta-modelo del curso: «¿por qué el base del helio es singlete?»',
        },
      ],
      links: [
        { label: '§5.2 · la cadena −109 → +34 → −75 vs −79', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
        { label: '§4.2 · hidrogenoides (E₁ = −Z²·13.6)', view: { name: 'ch4-topic', topicId: 'ch4-42' } },
      ],
    },
  ],
  commonMistakes: [
    'Aplicar la antisimetría solo a la parte espacial o solo a la de espín: el requisito es del producto TOTAL.',
    'Confundir los papeles: triplete = espín SIMÉTRICO (3 estados), singlete = ANTISIMÉTRICO (1) — no al revés.',
    'Olvidar que 1s1s solo permite singlete (no existe espacial antisimétrica: se anula) — y que en 1s2s AMBAS combinaciones legales existen (parahelio y ortohelio).',
    'Usar $Z=1$ o $a_0$ sin el $Z$: los hidrogenoides del helio tienen $E_1=-54{.}4$ eV y $a_0\\to a_0/2$.',
    'Sumar mal la cadena: $-108{.}8+34=-74{.}8$ eV (con el $V_{ee}$ restando, es $+34$ sobre un número negativo).',
  ],
  links: [
    { label: '§5.2 · espín⊗espacio y helio', view: { name: 'ch5-topic', topicId: 'ch5-54' } },
    { label: '§4.4.3 · suma de momentos angulares', view: { name: 'ch4-topic', topicId: 'ch4-47' } },
  ],
}

export const VERSION_3: MockExamVersion = {
  id: 'v3',
  label: 'Versión 3',
  subtitle: 'El álgebra de la escalera, el espectro observable del hidrógeno y el helio completo',
  focus: [
    'P1: la derivación canónica de L35: conmutadores → escalera → positividad → ħ²ℓ(ℓ+1) y el conteo 2ℓ+1.',
    'P2: hidrógeno sin EDO: BO y masa reducida, unidades atómicas, series de Lyman/Balmer y degeneración n².',
    'P3: espín⊗espacio completo: escalera del triplete, regla de signos, parahelio/ortohelio y la cadena −109 → +34 → −75.',
  ],
  problems: [P1, P2, P3],
}
