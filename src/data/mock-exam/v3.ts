// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO ESCRITO · VERSIÓN 3
// ════════════════════════════════════════════════════════════════════════════
// P1 · El álgebra del momento angular: la escalera de L± (L34–L35)
// P2 · Hidrógeno: BO, espectro en unidades atómicas, masa reducida y series
// P3 · Espín⊗espacio y el átomo de helio (L40 + L44)
//
// Estilo de esta versión: NINGÚN paso «al aire». Cada ecuación viene precedida
// de la manipulación que la produce y seguida de su porqué. El bloque «result»
// es una RESPUESTA en caja (\boxed{}) que se distingue del resto.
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
          text: 'Establecer el álgebra: los conmutadores de componentes, la prueba de que $\\hat L^2$ conmuta con $\\hat L_z$ (expansión completa) y el corolario de la base común $|\\ell m\\rangle$.',
        },
        {
          kind: 'knowledge',
          text: 'Los conmutadores fundamentales del momento angular y el teorema de observables compatibles: si $[\\hat A,\\hat B]=0$, existe base de autoestados comunes.',
        },
        {
          kind: 'approach',
          text: 'Se parte de los conmutadores de componentes (señal de nacimiento del momento angular). Para $[\\hat L^2,\\hat L_z]$ se expande $\\hat L^2$ en sus tres cuadrados y se usa la antisimetría del conmutador — cada línea con su regla.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El álgebra fundamental:**\n$$\\left[\\hat L_{x},\\hat L_{y}\\right]=i\\hbar\\hat L_{z}\\quad\\text{y cíclicas}\\ \\left(\\left[\\hat L_{y},\\hat L_{z}\\right]=i\\hbar\\hat L_{x},\\ \\left[\\hat L_{z},\\hat L_{x}\\right]=i\\hbar\\hat L_{y}\\right).$$\n**Paso 2 — La expansión de $[\\hat L^{2},\\hat L_{z}]$.** Con $\\hat L^{2}=\\hat L_{x}^{2}+\\hat L_{y}^{2}+\\hat L_{z}^{2}$ y linealidad del conmutador:\n$$\\left[\\hat L^{2},\\hat L_{z}\\right]=\\left[\\hat L_{x}^{2},\\hat L_{z}\\right]+\\left[\\hat L_{y}^{2},\\hat L_{z}\\right]+\\underbrace{\\left[\\hat L_{z}^{2},\\hat L_{z}\\right]}_{=0}$$\n(el tercer bloque es cero porque cualquier operador conmuta consigo mismo). Para los cuadrados se usa la regla del producto $[\\hat A\\hat B,\\hat C]=\\hat A[\\hat B,\\hat C]+[\\hat A,\\hat C]\\hat B$:\n$$\\left[\\hat L_{x}^{2},\\hat L_{z}\\right]=\\hat L_{x}\\left[\\hat L_{x},\\hat L_{z}\\right]+\\left[\\hat L_{x},\\hat L_{z}\\right]\\hat L_{x}=\\hat L_{x}\\left(-i\\hbar\\hat L_{y}\\right)+\\left(-i\\hbar\\hat L_{y}\\right)\\hat L_{x}$$\n$$\\left[\\hat L_{y}^{2},\\hat L_{z}\\right]=\\hat L_{y}\\left[\\hat L_{y},\\hat L_{z}\\right]+\\left[\\hat L_{y},\\hat L_{z}\\right]\\hat L_{y}=\\hat L_{y}\\left(i\\hbar\\hat L_{x}\\right)+\\left(i\\hbar\\hat L_{x}\\right)\\hat L_{y}$$\nSumando las dos líneas, los términos se **cancelan en pares** ($-i\\hbar\\hat L_{x}\\hat L_{y}+i\\hbar\\hat L_{y}\\hat L_{x}$ y $-i\\hbar\\hat L_{y}\\hat L_{x}+i\\hbar\\hat L_{x}\\hat L_{y}$):\n$$\\left[\\hat L^{2},\\hat L_{z}\\right]=0.\\qquad\\checkmark$$\n**Paso 3 — La consecuencia.** $\\hat L^2$ y $\\hat L_z$ son compatibles ⇒ base común de autoestados (teorema de observables que conmutan):\n$$\\hat L^{2}\\left|\\ell m\\right\\rangle=\\lambda\\left|\\ell m\\right\\rangle,\\qquad \\hat L_{z}\\left|\\ell m\\right\\rangle=\\hbar m\\left|\\ell m\\right\\rangle,$$\ndonde $\\lambda$ y $m$ (con unidades de $\\hbar^2$ y $\\hbar$) están por determinarse — eso hará la escalera.',
        },
        {
          kind: 'justification',
          text: 'Se usó la regla del producto $[\\hat A\\hat B,\\hat C]=\\hat A[\\hat B,\\hat C]+[\\hat A,\\hat C]\\hat B$ (se deriva de la bilinealidad) y la antisimetría $[\\hat A,\\hat C]=-[\\hat C,\\hat A]$: los bloques que contienen al propio $\\hat L_z$ conmutan trivialmente, y los otros dos se cancelan en pares — por eso cualquier **cuadrado** de componente conmuta con $\\hat L^2$... y cualquier par que no sea «una componente y el cuadrado total» NO conmuta. El teorema de compatibilidad es el que autoriza etiquetar con DOS números.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\left[\\hat L_{x},\\hat L_{y}\\right]=i\\hbar\\hat L_{z}\\ \\left(\\text{y cíclicas}\\right),\\qquad \\left[\\hat L^{2},\\hat L_{z}\\right]=0\\,}$$\n$$\\boxed{\\,\\Rightarrow\\ \\ \\text{base común}\\ \\left|\\ell m\\right\\rangle:\\ \\ \\hat L^{2}|\\ell m\\rangle=\\lambda|\\ell m\\rangle,\\quad \\hat L_{z}|\\ell m\\rangle=\\hbar m|\\ell m\\rangle\\,}$$\n($\\lambda$ y $m$ todavía incógnitas — los fija la escalera).',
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
          text: 'Construir $\\hat L_\\pm$, probar su conmutador con $\\hat L_z$ (término a término) y demostrar la propiedad de «desplazamiento» de los autoestados — el argumento completo, no solo la conclusión.',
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
          text: '**Paso 1 — El conmutador (término a término).** Por linealidad:\n$$\\left[\\hat L_{z},\\hat L_{\\pm}\\right]=\\left[\\hat L_{z},\\hat L_{x}\\right]\\pm i\\left[\\hat L_{z},\\hat L_{y}\\right]=\\left(i\\hbar\\hat L_{y}\\right)\\pm i\\left(-i\\hbar\\hat L_{x}\\right)=\\pm\\hbar\\left(\\hat L_{x}\\pm i\\hat L_{y}\\right)=\\pm\\hbar\\hat L_{\\pm},$$\n(usando $[\\hat L_z,\\hat L_x]=i\\hbar\\hat L_y$ y $[\\hat L_z,\\hat L_y]=-i\\hbar\\hat L_x$ — las cíclicas del literal a, con la antisimetría). Además $[\\hat L^{2},\\hat L_{\\pm}]=0$ — porque $\\hat L_{\\pm}$ es combinación lineal de $\\hat L_x,\\hat L_y$ y **ambas** conmutan con $\\hat L^2$ (el cuadrado conmuta con cada componente).\n**Paso 2 — El desplazamiento.** Se evalúa $\\hat L_{z}\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right)$ insertando la identidad $\\hat L_{\\pm}\\hat L_{z}=\\hat L_{z}\\hat L_{\\pm}\\mp\\hbar\\hat L_{\\pm}$ (reordenando el conmutador del Paso 1):\n$$\\hat L_{z}\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right)=\\left(\\hat L_{\\pm}\\hat L_{z}\\pm\\hbar\\hat L_{\\pm}\\right)|\\ell m\\rangle=\\hat L_{\\pm}\\left(\\hbar m|\\ell m\\rangle\\right)\\pm\\hbar\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right)$$\n$$=\\hbar\\left(m\\pm1\\right)\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right).$$\nEs decir: si $\\hat L_\\pm|\\ell m\\rangle\\neq0$, es autoestado de $\\hat L_z$ con $m\\pm1$. Y de $\\hat L^2$ con el mismo $\\lambda$:\n$$\\hat L^{2}\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right)=\\hat L_{\\pm}\\hat L^{2}|\\ell m\\rangle=\\lambda\\left(\\hat L_{\\pm}|\\ell m\\rangle\\right)$$\n(por $[\\hat L^2,\\hat L_\\pm]=0$). La escalera sube y baja $m$ **sin tocar $\\ell$**.',
        },
        {
          kind: 'justification',
          text: 'Todo el poder viene de un patrón de dos líneas: si $[\\hat A,\\hat B]=c\\hat B$ con $c$ constante, $\\hat B$ convierte autoestados de $\\hat A$ en autoestados con autovalor desplazado (la demostración del Paso 2 es genérica — cambia solo el conmutador). Es la misma estructura de $[\\hat H,a^\\dagger]$ del oscilador: la razón de que ambas escaleras funcionen idéntico.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\left[\\hat L_{z},\\hat L_{\\pm}\\right]=\\pm\\hbar\\hat L_{\\pm},\\qquad \\left[\\hat L^{2},\\hat L_{\\pm}\\right]=0\\,}$$\n$$\\boxed{\\,\\hat L_{\\pm}|\\ell m\\rangle\\propto|\\ell,m\\pm1\\rangle\\ \\left(\\text{mismo }\\lambda,\\ \\text{si no se anula}\\right)\\,}$$',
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
          text: 'El corazón de la derivación: cerrar la escalera por positividad de la norma (con las factorizaciones de $\\hat L_\\pm$ **derivadas**), y extraer $\\hbar^2\\ell(\\ell+1)$ con $m\\in\\{-\\ell,\\dots,\\ell\\}$ — cada paso encadenado al anterior.',
        },
        {
          kind: 'knowledge',
          text: 'Positividad $\\langle\\hat A^\\dagger\\hat A\\rangle\\ge0$; las factorizaciones $\\hat L_-\\hat L_+=\\hat L^2-\\hat L_z^2-\\hbar\\hat L_z$ y $\\hat L_+\\hat L_-=\\hat L^2-\\hat L_z^2+\\hbar\\hat L_z$.',
        },
        {
          kind: 'approach',
          text: 'El «paso estrella» del curso: la **norma acota la escalera**. Si $m$ pudiera crecer sin límite, $\\langle\\hat L_z^2\\rangle$ superaría a $\\langle\\hat L^2\\rangle$ — imposible. Entonces hay tope y fondo; evaluando $\\lambda$ en los extremos se cierra el sistema.',
        },
        {
          kind: 'development',
          text: '**Paso 0 — Las factorizaciones (derivadas, no citadas).** Se expande el producto:\n$$\\hat L_{+}\\hat L_{-}=\\left(\\hat L_{x}+i\\hat L_{y}\\right)\\left(\\hat L_{x}-i\\hat L_{y}\\right)=\\hat L_{x}^{2}+\\hat L_{y}^{2}+i\\left(\\hat L_{y}\\hat L_{x}-\\hat L_{x}\\hat L_{y}\\right)=\\left(\\hat L^{2}-\\hat L_{z}^{2}\\right)-i\\left[\\hat L_{x},\\hat L_{y}\\right]$$\n$$=\\left(\\hat L^{2}-\\hat L_{z}^{2}\\right)+\\hbar\\hat L_{z},$$\n(usando $[\\hat L_x,\\hat L_y]=i\\hbar\\hat L_z$). Análogamente (el signo del conmutador se voltea):\n$$\\hat L_{-}\\hat L_{+}=\\left(\\hat L^{2}-\\hat L_{z}^{2}\\right)-\\hbar\\hat L_{z}.$$\n**Paso 1 — La cota.** Para cualquier estado $|\\ell m\\rangle$:\n$$\\langle\\hat L^{2}\\rangle-\\langle\\hat L_{z}^{2}\\rangle=\\langle\\hat L_{x}^{2}+\\hat L_{y}^{2}\\rangle\\ge0,$$\nporque $\\langle\\hat L_{x}^{2}\\rangle=\\|\\hat L_{x}|\\ell m\\rangle\\|^{2}\\ge0$ y lo mismo $\\hat L_y$ (¡esa es la razón!). Evaluado en un autoestado: $\\lambda-\\hbar^{2}m^{2}\\ge0$.\n**Paso 2 — Tope y fondo.** Si la escalera no tuviera tope, subir $m$ para siempre violaría la cota: debe existir un **tope** $|\\ell,m_{\\text{tope}}\\rangle$ con $\\hat L_{+}|\\ell,m_{\\text{tope}}\\rangle=0$ (si no fuera cero, sería autoestado con $m$ mayor — contradicción con tope). Igual de necesario un **fondo** con $\\hat L_{-}|\\ell,m_{\\text{fondo}}\\rangle=0$.\n**Paso 3 — Evaluar $\\lambda$ en los extremos.** En el tope, usando la factorización de $\\hat L_-\\hat L_+$ del Paso 0:\n$$0=\\langle\\ell,m_{\\text{tope}}|\\,\\hat L_{-}\\hat L_{+}\\,|\\ell,m_{\\text{tope}}\\rangle=\\left\\langle\\ell m\\left|\\left(\\hat L^{2}-\\hat L_{z}^{2}-\\hbar\\hat L_{z}\\right)\\right|\\ell m\\right\\rangle=\\lambda-\\hbar^{2}m_{\\text{tope}}\\left(m_{\\text{tope}}+1\\right)$$\n— es la norma de $\\hat L_+|\\ell m_{\\text{tope}}\\rangle$ al cuadrado, y ese vector es cero. En el fondo, con la factorización de $\\hat L_+\\hat L_-$:\n$$\\lambda=\\hbar^{2}m_{\\text{fondo}}\\left(m_{\\text{fondo}}-1\\right).$$\n**Paso 4 — Igualar.** Las dos expresiones de la MISMA $\\lambda$:\n$$m_{\\text{tope}}\\left(m_{\\text{tope}}+1\\right)=m_{\\text{fondo}}\\left(m_{\\text{fondo}}-1\\right)\\ \\Longrightarrow\\ \\left(m_{\\text{tope}}+m_{\\text{fondo}}\\right)\\left(m_{\\text{tope}}-m_{\\text{fondo}}+1\\right)=0,$$\n(ya que restando y factorizando: $m_t^2+m_t-m_f^2+m_f=(m_t+m_f)(m_t-m_f+1)$). Como $m_\\text{tope}\\ge m_\\text{fondo}$, el segundo factor es $\\ge1>0$: entonces $m_\\text{fondo}=-m_\\text{tope}$. **Definiendo $\\ell\\equiv m_\\text{tope}$:**\n$$\\lambda=\\hbar^{2}\\ell\\left(\\ell+1\\right),\\qquad m\\in\\left\\{-\\ell,-\\ell+1,\\dots,\\ell\\right\\},\\qquad \\text{(}2\\ell+1\\ \\text{peldaños de estados).}$$\n',
        },
        {
          kind: 'justification',
          text: 'Cada paso es inexorable y cada uno usó al anterior: las factorizaciones (Paso 0) se derivaron expandiendo; la positividad (Paso 1) es norma de vectores; la cota obliga a que la escalera se detenga (Paso 2); la anulación de $\\hat L_\\pm$ en los extremos permite evaluar $\\lambda$ de dos maneras (Paso 3); y la igualdad fuerza $m_\\text{fondo}=-m_\\text{tope}$ — la simetría de la escalera alrededor de 0 (Paso 4, con la factorización de la resta explícita). Nada se postuló: el espectro se **ganó**.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\hat L^{2}|\\ell m\\rangle=\\hbar^{2}\\ell\\left(\\ell+1\\right)|\\ell m\\rangle,\\qquad \\hat L_{z}|\\ell m\\rangle=\\hbar m|\\ell m\\rangle,\\qquad m=-\\ell,-\\ell+1,\\dots,\\ell\\,}$$\nTope: $\\hat L_{+}|\\ell\\ell\\rangle=0$ · fondo: $\\hat L_{-}|\\ell,{-\\ell}\\rangle=0$ · $\\lambda=\\hbar^2\\ell(\\ell+1)$.',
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
          text: 'Contar los peldaños $N=2\\ell$ (con el argumento de por qué debe ser entero), concluir $\\ell\\in\\{0,\\tfrac12,1,\\tfrac32,\\dots\\}$, y separar orbital (entero, por monodromía) de general (semi-entero permitido) conectando con la degeneración del hidrógeno.',
        },
        {
          kind: 'knowledge',
          text: 'El conteo de peldaños; la exigencia de univocidad de las funciones de onda orbitales $Y_\\ell^m$ (monodromía); y el conteo de degeneración $\\sum(2\\ell+1)$.',
        },
        {
          kind: 'approach',
          text: 'Los peldaños de $-\\ell$ a $+\\ell$ son $2\\ell$ y deben ser un número **entero** de pasos de $\\hbar$ (la escalera sube de a 1 en 1). La exigencia extra del orbital ($Y$ unívoca) fuerza $\\ell$ entero; sin ella, el semi-entero es consistente — y la naturaleza lo usa para el espín.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El conteo.** De $m=-\\ell$ a $m=+\\ell$ la escalera da $2\\ell$ pasos de $\\hbar$ (sube de a 1 en 1 — literal b). El número de pasos es un entero (no se puede dar «medio paso»):\n$$N=2\\ell\\in\\mathbb{Z}\\ \\Longrightarrow\\ \\ell=0,\\tfrac{1}{2},1,\\tfrac{3}{2},2,\\dots$$\nCada escalera fija tiene $N+1=2\\ell+1$ estados (los $m$ desde $-\\ell$ hasta $\\ell$, contando extremos).\n**Paso 2 — Orbital vs general.** Para el momento angular **orbital** la función de onda $Y_\\ell^{m}\\left(\\phi,\\theta\\right)\\propto P_\\ell^{m}\\left(\\cos\\phi\\right)e^{im\\theta}$ debe ser **unívoca** al girar el azimutal — la monodromía exige $m\\in\\mathbb Z$, y como $|m|\\le\\ell$ y los peldaños son de 1, también $\\ell$ entero. La exigencia es **topológica** (la del ángulo), no algebraica: el álgebra de escalera del literal c **no distingue** — sin la exigencia orbital, el semi-entero es perfectamente consistente: **es el espín** (electrones: $s=\\tfrac12$ con 2 peldaños $\\pm\\tfrac12$).\n**Paso 3 — Bosones y fermiones (la tabla del curso):** espín entero → bosones ($\\Psi$ simétrica); espín semi-entero → fermiones ($\\Psi$ antisimétrica).\n**Paso 4 — La conexión con el hidrógeno.** Para cada $n$ del átomo, $\\ell=0\\dots n-1$ aporta $2\\ell+1$ estados $m$:\n$$\\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=2\\cdot\\tfrac{\\left(n-1\\right)n}{2}+n=n^{2}\\ \\ \\text{— la degeneración del hidrógeno}$$\n(cada peldaño $m$ de cada escalera $\\ell$ es un estado con la MISMA energía — la fórmula de la pregunta 2 de la versión 2).',
        },
        {
          kind: 'justification',
          text: 'El conteo $N=2\\ell$ es la única aritmética pendiente tras el literal (c). La distinción orbital/general no es un capricho: el álgebra de escalera **no distingue** — la univocidad topológica de la función orbital sí. Por eso el espín semi-entero no es una excentricidad: es la misma escalera sin la exigencia de univocidad. El conteo $2\\ell+1$ por escalera es exactamente lo que el hidrógeno suma para su degeneración $n^2$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\ell=0,\\tfrac{1}{2},1,\\tfrac{3}{2},\\dots\\ \\text{(general)},\\qquad \\text{orbital}:\\ \\ell\\in\\mathbb{Z}\\ \\text{(univocidad de }Y\\text{)}\\,}$$\n$$\\boxed{\\,2\\ell+1\\ \\text{estados por escalera};\\qquad \\sum_{\\ell=0}^{n-1}\\left(2\\ell+1\\right)=n^{2}\\ \\text{(degeneración del hidrógeno)}\\,}$$',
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
    '**«From the two-body problem to the observable spectrum.»** Reduzca el sistema electrón–protón al problema efectivo de una partícula, calcule el espectro en unidades atómicas, cuantifique el efecto de la masa reducida y del espectro de emisión las series de Lyman y Balmer.',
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
          text: 'Escribir el Hamiltoniano real y ejecutar la reducción a una partícula — la regla de la cadena completa, con la cancelación de términos cruzados a la vista — y las dos justificaciones: separación exacta CM/relativa y escala de masas.',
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
          text: '**Paso 1 — El «Bohr Hamiltonian»** del sistema real:\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2m_e}\\nabla_{1}^{2}-\\frac{\\hbar^{2}}{2m_p}\\nabla_{2}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0|\\vec r_{1}-\\vec r_{2}|}.$$\n**Paso 2 — El cambio de variables.** $\\vec R=\\tfrac{m_e\\vec r_1+m_p\\vec r_2}{M}$, $\\vec r=\\vec r_1-\\vec r_2$, $M=m_e+m_p$; inversa: $\\vec r_1=\\vec R+\\tfrac{m_p}{M}\\vec r$, $\\vec r_2=\\vec R-\\tfrac{m_e}{M}\\vec r$ (se comprueba re-sustituyendo). Por la regla de la cadena, componente a componente:\n$$\\vec\\nabla_{1}=\\tfrac{m_e}{M}\\vec\\nabla_{R}+\\vec\\nabla_{r},\\qquad \\vec\\nabla_{2}=\\tfrac{m_p}{M}\\vec\\nabla_{R}-\\vec\\nabla_{r},$$\n(de $\\tfrac{\\partial R_x}{\\partial x_1}=\\tfrac{m_e}{M}$, $\\tfrac{\\partial r_x}{\\partial x_1}=1$, y análogas). Elevando al cuadrado aparecen los términos cruzados $\\pm$:\n$$\\nabla_{1}^{2}=\\tfrac{m_e^{2}}{M^{2}}\\nabla_{R}^{2}+\\tfrac{2m_e}{M}\\,\\vec\\nabla_{R}\\!\\cdot\\!\\vec\\nabla_{r}+\\nabla_{r}^{2},\\qquad \\nabla_{2}^{2}=\\tfrac{m_p^{2}}{M^{2}}\\nabla_{R}^{2}-\\tfrac{2m_p}{M}\\,\\vec\\nabla_{R}\\!\\cdot\\!\\vec\\nabla_{r}+\\nabla_{r}^{2}.$$\n**Paso 3 — La suma ponderada (con la cancelación a la vista).** Recolectando $\\tfrac{1}{m_e}\\nabla_1^2+\\tfrac{1}{m_p}\\nabla_2^2$:\n- coeficiente de $\\nabla_{R}^{2}$: $\\tfrac{m_e}{M^{2}}+\\tfrac{m_p}{M^{2}}=\\tfrac{1}{M}$ ✓\n- término cruzado: $\\tfrac{2}{M}-\\tfrac{2}{M}=0$ — **se cancela exactamente**\n- coeficiente de $\\nabla_{r}^{2}$: $\\tfrac{1}{m_e}+\\tfrac{1}{m_p}=\\tfrac{M}{m_em_p}=\\tfrac{1}{\\mu}$ — que **define** $\\mu$\n$$\\hat{\\mathcal H}=-\\frac{\\hbar^{2}}{2M}\\nabla_{R}^{2}-\\frac{\\hbar^{2}}{2\\mu}\\nabla_{r}^{2}-\\frac{e^{2}}{4\\pi\\varepsilon_0 r}.$$\nSin acoplo entre $\\vec R$ y $\\vec r$: el ansatz $\\Psi(\\vec R,\\vec r)=\\chi(\\vec R)\\varphi(\\vec r)$ parte la TISE (bloques de variables distintas — el mismo argumento de siempre) en una **partícula libre** de masa $M$ y una partícula de masa $\\mu$ en el coulombiano.\n**Paso 4 — Por qué ignorar al CM.** $M=m_e+m_p\\approx1836\\,m_e$: el CM es mil veces más pesado — su cinética es despreciable frente a la escala de energía de enlace; además está **desacoplado** (libre). En un átomo en reposo el CM está en el estado $k=0$: «un espectador». La única traza del protón en la física ligada:\n$$\\mu=\\frac{m_em_p}{M}=\\frac{m_e}{1+m_e/m_p}\\approx m_e\\left(1-\\tfrac{1}{1836}\\right)\\approx m_e.$$\n',
        },
        {
          kind: 'justification',
          text: 'La reducción es **exacta** — la cancelación del Paso 3 es aritmética, no física. El «BO» del profesor en su versión cuántica: no se fija el protón por capricho — se separa su movimiento (libre, pesado) del relativo, y como $M\\gg\\mu$, la escala de energías del CM (traslación) es despreciable frente a la de enlace. La masa reducida $\\mu<m_e$ es la única memoria del protón en el espectro (el literal c la cuantifica).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\hat{\\mathcal H}=-\\tfrac{\\hbar^{2}}{2M}\\nabla_{R}^{2}-\\tfrac{\\hbar^{2}}{2\\mu}\\nabla_{r}^{2}-\\tfrac{e^{2}}{4\\pi\\varepsilon_{0}r},\\qquad \\mu=\\tfrac{m_{e}m_{p}}{m_{e}+m_{p}}\\approx m_{e}\\,}$$\nProblema efectivo: una partícula de masa $\\mu$ en el coulombiano; el CM libre aparte (espectador: $M\\approx1836\\,m_e$).',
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
          text: 'Evaluar el espectro en las unidades atómicas del curso (mostrando por qué «todo se vuelve 1») y extraer las anclas numéricas: $E_1$ y la energía de ionización.',
        },
        {
          kind: 'knowledge',
          text: 'Las unidades atómicas ($a_0=\\hbar=e=m_e=4\\pi\\varepsilon_0=1$; $1\\ \\text{Ha}=27{.}2$ eV, $1\\ \\text{Ryd}=13{.}6$ eV) — las anclas numéricas favoritas del curso.',
        },
        {
          kind: 'approach',
          text: 'En a.u. cada constante de la fórmula vale 1 y desaparece — la fórmula colapsa a un número puro. Después se traduce a eV con la tabla de anclas: $\\text{Ha}=2\\,\\text{Ryd}$, $\\text{Ryd}=13{.}6$ eV.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Colapso a unidades atómicas.** En a.u. ($\\mu\\approx m_e\\to1$, $e=\\hbar=4\\pi\\varepsilon_0=1$), cada factor de la fórmula se vuelve 1 — **por eso** se usan: el espectro queda número puro:\n$$E_{n}=-\\frac{\\mu e^{4}}{2\\left(4\\pi\\varepsilon_{0}\\right)^{2}\\hbar^{2}}\\frac{1}{n^{2}}\\ \\ \\longrightarrow\\ \\ E_{n}=-\\frac{1}{2n^{2}}\\ \\text{Ha}=-\\frac{1}{n^{2}}\\ \\text{Ryd}$$\n(con $\\text{Ha}=2\\,\\text{Ryd}$: el $\\tfrac12$ de Ha son dos Rydberg).\n**Paso 2 — El estado fundamental.** Con $n=1$:\n$$E_{1}=-\\tfrac{1}{2}\\ \\text{Ha}=-1\\ \\text{Ryd}=-13{.}6\\ \\text{eV}.$$\n**Paso 3 — La energía de ionización.** Arrancar el electrón del base exige llevarlo de $E_1$ al continuo (que empieza en $E=0$ — el umbral $\\kappa\\to0$ de la cadena de Frobenius):\n$$E_{\\text{ion}}=\\left|E_{1}\\right|=13{.}6\\ \\text{eV}.$$\nLos niveles superiores se apilan hacia el continuo: $E_{2}=-3{.}4$ eV, $E_{3}=-1{.}51$ eV, $\\dots$ — cada vez más juntos bajo $E=0$.',
        },
        {
          kind: 'justification',
          text: 'La reducción a a.u. es consistente porque la fórmula solo contiene las cuatro constantes que la unidad fija a 1 — nada más queda. El Rydberg emerge como la unidad natural de energía de enlace coulombiano. Y «ionización = $|E_1|$» es conservación de energía pura: del base al umbral (continuo en $E=0$) sin exceso.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{n}=-\\tfrac{1}{2n^{2}}\\ \\text{Ha}=-\\tfrac{13{.}6\\ \\text{eV}}{n^{2}},\\qquad E_{1}=-13{.}6\\ \\text{eV},\\qquad E_{\\text{ion}}=13{.}6\\ \\text{eV}\\,}$$',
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
          text: 'Cuantificar el efecto de $\\mu$: primero el porqué de la escala lineal (leída de la fórmula), después la corrección fina del hidrógeno y el drástico caso del positronio — con las cuentas hechas.',
        },
        {
          kind: 'knowledge',
          text: 'La dependencia $E_n\\propto\\mu$ de la fórmula espectral; $\\mu=\\tfrac{m_1m_2}{m_1+m_2}$; las anclas $m_p/m_e\\approx1836$ y $E_1(H)=-13{.}6$ eV.',
        },
        {
          kind: 'approach',
          text: 'De la fórmula $E_n=-\\tfrac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\tfrac{1}{n^2}$: la energía es **lineal** en $\\mu$ (todo lo demás son constantes de la naturaleza). Basta calcular $\\mu/m_e$ en cada sistema y multiplicar.',
        },
        {
          kind: 'development',
          text: '**Paso 0 — La escala lineal (leída de la fórmula).** En $E_n=-\\tfrac{\\mu e^{4}}{2(4\\pi\\varepsilon_0)^{2}\\hbar^{2}}\\tfrac{1}{n^{2}}$ la única variable de masa es $\\mu$: dos sistemas con la misma carga y distinta masa efectiva tienen espectros proporcionales:\n$$E_{n}\\left(\\mu\\right)=\\frac{\\mu}{m_{e}}\\,E_{n}\\left(m_{e}\\right).$$\n**Paso 1 — Hidrógeno.**\n$$\\frac{\\mu}{m_{e}}=\\frac{m_{e}m_{p}}{M}\\cdot\\frac{1}{m_{e}}=\\frac{1}{1+m_{e}/m_{p}}=\\frac{1}{1+1/1836}=0{.}99946$$\n(dividiendo numerador y denominador entre $m_p$ — y $\\tfrac{1}{1+x}\\approx1-x$ para $x=\\tfrac{1}{1836}$ pequeño). Entonces:\n$$E_{1}^{\\left(H\\right)}=-13{.}6\\times0{.}99946\\ \\text{eV}\\approx-13{.}592\\ \\text{eV}$$\n— una corrección de $\\sim0{.}008$ eV ($5{.}4\\times10^{-4}$ relativa): chica pero **medible** en espectroscopía fina — y distinta entre H y D (el deuterio, con $m_d\\approx3672\\,m_e$, queda aún más cerca de $m_e$: $\\mu_D$ apenas difiere de $m_e$ en $1/3672$).\n**Paso 2 — Positronio** (electrón + positrón: $m_1=m_2=m_e$):\n$$\\mu=\\frac{m_{e}\\cdot m_{e}}{2m_{e}}=\\frac{m_{e}}{2}\\ \\ \\Longrightarrow\\ \\frac{\\mu}{m_{e}}=\\frac{1}{2}$$\n$$\\Longrightarrow\\ E_{1}^{\\left(Ps\\right)}=\\tfrac{1}{2}\\times\\left(-13{.}6\\right)\\ \\text{eV}=-6{.}8\\ \\text{eV}.$$\n(Análogamente el radio: $a\\propto\\tfrac{1}{\\mu}$, así que $a_{Ps}=2a_{0}$ — el positronio es el doble de grande y la mitad de profundo.)',
        },
        {
          kind: 'justification',
          text: 'Toda la dependencia de masas vive en $\\mu$: la derivación espectral no distingue **quién** orbita a quién — solo la masa efectiva del problema relativo (la fórmula del Paso 0 lo dice y por eso se escala linealmente). Dos sistemas con la misma carga y la misma $\\mu$ tendrían espectros idénticos. La expansión $\\tfrac{1}{1+x}\\approx1-x$ es el primer orden de la serie geométrica — válido porque $x=\\tfrac{1}{1836}\\ll1$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\text{H}:\\ \\ \\mu/m_{e}=\\tfrac{1}{1+1/1836}=0{.}99946,\\qquad E_{1}\\approx-13{.}592\\ \\text{eV}\\ \\left(\\text{corrección }\\sim-0{.}008\\ \\text{eV}\\right)\\,}$$\n$$\\boxed{\\,\\text{Positronio}:\\ \\ \\mu=m_{e}/2\\ \\Longrightarrow\\ E_{1}=-6{.}8\\ \\text{eV}=\\tfrac{1}{2}E_{1}^{\\left(H\\right)},\\qquad a_{Ps}=2a_{0}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La masa reducida es la memoria del protón en el espectro: pequeñísima en el hidrógeno (¡pero con firma experimental — isótopos!), dramática cuando las masas se igualan. En el positronio el «núcleo» no es fijo en absoluto: ambas partículas orbitan su CM común, y el enlace se degrada por exactamente ese baile.',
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
          text: 'Convertir el espectro en radiación: fórmula de transiciones (por conservación de energía), dos líneas concretas (con su aritmética), y el conteo de degeneración que explica por qué $E$ solo ve a $n$.',
        },
        {
          kind: 'knowledge',
          text: 'Conservación de energía en la transición ($E_\\gamma=E_i-E_f$); el conteo $\\sum_{\\ell=0}^{n-1}(2\\ell+1)$; y la estructura de $\\Psi_{n\\ell m}$.',
        },
        {
          kind: 'approach',
          text: 'La diferencia de niveles da el fotón; las series espectrales son las familias de transiciones que **acaban** en un nivel fijo ($n_f=1$: Lyman; $n_f=2$: Balmer). La degeneración se cuenta con la escalera — pero ya ni $\\ell$ ni $m$ los ve la energía.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — La fórmula del fotón.** En la transición $n_i\\to n_f$ (emisión), el átomo cae de $E_{n_i}$ (menos ligado) a $E_{n_f}$ (más ligado); el exceso se lo lleva el fotón — conservación de energía:\n$$E_{\\gamma}=E_{n_{i}}-E_{n_{f}}=13{.}6\\left(\\frac{1}{n_{f}^{2}}-\\frac{1}{n_{i}^{2}}\\right)\\ \\text{eV}>0.$$\n**Paso 2 — Lyman α ($2\\to1$):**\n$$E_{\\gamma}=13{.}6\\left(1-\\tfrac{1}{4}\\right)=13{.}6\\times\\tfrac{3}{4}=10{.}2\\ \\text{eV}\\ \\ \\left(\\lambda\\approx121\\ \\text{nm, UV}\\right).$$\n**Paso 3 — Balmer α ($3\\to2$):**\n$$E_{\\gamma}=13{.}6\\left(\\tfrac{1}{4}-\\tfrac{1}{9}\\right)=13{.}6\\times\\tfrac{5}{36}=1{.}89\\ \\text{eV}\\ \\ \\left(\\lambda\\approx656\\ \\text{nm — rojo, la H}\\alpha\\right).$$\n**Paso 4 — Degeneración de $n=2$ y $n=3$** (con $\\ell\\le n-1$ del literal a, y $2\\ell+1$ por $\\ell$):\n$$n=2:\\ \\ \\ell=0,1\\ \\Rightarrow\\ 1+3=4\\ \\text{estados}\\ \\left(2s,\\ 2p\\right)$$\n$$n=3:\\ \\ \\ell=0,1,2\\ \\Rightarrow\\ 1+3+5=9\\ \\text{estados}\\ \\left(3s,\\ 3p,\\ 3d\\right).$$\n**Paso 5 — Por qué solo $n$ manda.** $E_{n}$ no contiene ni $\\ell$ ni $m$:\n- sin $m$: la simetría rotacional (cualquier potencial central la produce),\n- sin $\\ell$: la degeneración «accidental» exclusiva del coulombiano $1/r$ — el pozo esférico de la pregunta 1 de la versión 2 NO la tiene (allí cada $\\ell$ pagaba su propio escalón).',
        },
        {
          kind: 'justification',
          text: 'La fórmula del fotón es conservación de energía pura. Las cuentas del Paso 2–3 se hicieron fracción por fracción ($1-\\tfrac14=\\tfrac34$; $\\tfrac14-\\tfrac19=\\tfrac{5}{36}$ — comunes denominadores). Y que muchas parejas $(\\ell,m)$ compartan el mismo $E_n$ significa que la transición $n_i\\to n_f$ agrupa muchas micro-transiciones con el MISMO $E_\\gamma$ — las líneas espectrales son nítidas por eso.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E_{\\gamma}=13{.}6\\left(\\tfrac{1}{n_{f}^{2}}-\\tfrac{1}{n_{i}^{2}}\\right)\\ \\text{eV}\\,}$$\n$$\\boxed{\\,\\text{Lyman }\\alpha\\left(2\\to1\\right):\\ 10{.}2\\ \\text{eV}\\ \\left(\\lambda\\approx121\\ \\text{nm, UV}\\right);\\qquad \\text{Balmer }\\alpha\\left(3\\to2\\right):\\ 1{.}89\\ \\text{eV}\\ \\left(\\lambda\\approx656\\ \\text{nm, visible}\\right)\\,}$$\n$$\\boxed{\\,g\\left(2\\right)=4\\ \\left(2s+3\\cdot2p\\right),\\qquad g\\left(3\\right)=9\\ \\left(3s+3\\cdot3p+5\\cdot3d\\right)\\,}$$\n$E$ solo depende de $n$: rotación (m) + degeneración accidental del coulombiano (ℓ).',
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
          text: 'Montar el sistema: el estado completo de cada electrón (y por qué es un producto) y el Hamiltoniano del helio con su anatomía de términos — cada uno con su nombre físico.',
        },
        {
          kind: 'knowledge',
          text: 'El producto $\\Psi(\\vec r)\\chi(s)$ como estado completo del electrón; el Hamiltoniano hidrogenoide con carga nuclear $Z$; la repulsión coulombiana $e$–$e$.',
        },
        {
          kind: 'approach',
          text: 'El helio: $Z=2$ y dos electrones. Cada electrón, visto solo, es un problema hidrogenoide — la suma de los dos «hidrogenoides $Z=2$» es el punto de partida exacto si se **ignora** la repulsión entre ellos. El Hamiltoniano se escribe con nombres para cada término (la anatomía del many-body del curso).',
        },
        {
          kind: 'development',
          text: '**Paso 1 — El estado completo del electrón.** El electrón tiene dos grados de libertad que viven en espacios distintos: posición $\\vec r$ y espín $s$. Como son independientes (nada del Hamiltoniano de una partícula acopla $\\vec r$ con $s$ — no hay término de espín-órbita en el nivel del curso), el estado general es un producto:\n$$\\Psi_{\\text{tot}}\\left(\\vec r,s\\right)=\\psi\\left(\\vec r\\right)\\chi\\left(s\\right)$$\n— parte espacial (la de §4.1–4.2) y espinor (el de §4.4, dos componentes para $s=\\tfrac12$). Para el helio, DOS electrones: $\\Psi(\\vec r_1,\\vec r_2;\\ s_1,s_2)$.\n**Paso 2 — El Hamiltoniano del helio** (anatomía, término a término):\n$$\\hat{\\mathcal H}_{He}=\\underbrace{\\left[-\\frac{\\hbar^{2}}{2m_e}\\nabla_{1}^{2}-\\frac{2e^{2}}{4\\pi\\varepsilon_0 r_{1}}\\right]}_{\\text{hidrogenoide }Z=2,\\ \\text{electrón }1}+\\underbrace{\\left[-\\frac{\\hbar^{2}}{2m_e}\\nabla_{2}^{2}-\\frac{2e^{2}}{4\\pi\\varepsilon_0 r_{2}}\\right]}_{\\text{hidrogenoide }Z=2,\\ \\text{electrón }2}+\\underbrace{\\frac{e^{2}}{4\\pi\\varepsilon_0 r_{12}}}_{V_{ee}}$$\ncon $r_{12}=|\\vec r_1-\\vec r_2|$: cada electrón siente al núcleo ($Z=2$ — por eso $-\\tfrac{2e^2}{4\\pi\\varepsilon_0r_i}$) y al otro electrón (repulsión, $+$).\n**Paso 3 — El término problema.** Sin $V_{ee}$ el Hamiltoniano es suma de dos piezas **de una variable cada una** — separable, exactamente resoluble: cada electrón es un hidrogenoide $Z\\to2$. Con $V_{ee}$, la ecuación de cada electrón depende de la posición del otro: **no separable** — hay que estimar (literal d).',
        },
        {
          kind: 'justification',
          text: 'El producto $\\psi(\\vec r)\\chi(s)$ es el estado general porque el Hamiltoniano de una partícula no acopla espacial con espín (sin espín-órbita): los espacios se factorizan. La anatomía «$V_{en}+V_{ee}$» es el patrón del many-body: cada término con su nombre físico ($V_{ee}$ es el que también domina la estructura de bandas y el XPS del curso). Y la palabra «problema» para $V_{ee}$ es precisa: es el único término que mezcla $\\vec r_1$ con $\\vec r_2$ (a través de $r_{12}$).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\Psi_{\\text{electrón}}=\\psi\\left(\\vec r\\right)\\chi\\left(s\\right)\\,}$$\n$$\\boxed{\\,\\hat{\\mathcal H}_{He}=\\left(\\text{hidrogenoide }Z=2\\right)_{1}+\\left(\\text{hidrogenoide }Z=2\\right)_{2}+V_{ee},\\qquad V_{ee}=\\tfrac{e^{2}}{4\\pi\\varepsilon_{0}r_{12}}\\ \\text{— «el problema»}\\,}$$',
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
          text: 'Construir el triplete con la escalera (cada aplicación mostrada sobre los factores) y el singlete por ortogonalidad; clasificar los cuatro por simetría de intercambio — verificando, no suponiendo.',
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
          text: '**Paso 1 — La base producto y el estirado.** Base: $|\\uparrow\\uparrow\\rangle$ ($m_{\\text{tot}}=+1$), $|\\uparrow\\downarrow\\rangle,|\\downarrow\\uparrow\\rangle$ ($m=0$), $|\\downarrow\\downarrow\\rangle$ ($m=-1$). El estirado es autoestado de $\\hat S_{z}=\\hat S_{1z}+\\hat S_{2z}$ con $m=+1$: $|1,1\\rangle=|\\uparrow\\uparrow\\rangle$ (evidente: cada $\\uparrow$ aporta $+\\tfrac12$).\n**Paso 2 — La escalera, aplicada factor a factor.** $\\hat S_{-}=\\hat S_{1-}+\\hat S_{2-}$ actúa sobre **cada** espinor con $\\hat S_{i-}|\\uparrow\\rangle=\\hbar|\\downarrow\\rangle$ y $\\hat S_{i-}|\\downarrow\\rangle=0$ (definición de la escalera de espín $\\tfrac12$):\n$$\\hat S_{-}|\\uparrow\\uparrow\\rangle=\\hbar\\left|\\downarrow\\uparrow\\right\\rangle+\\hbar\\left|\\uparrow\\downarrow\\right\\rangle=\\hbar\\sqrt{2}\\,\\frac{\\left|\\uparrow\\downarrow\\right\\rangle+\\left|\\downarrow\\uparrow\\right\\rangle}{\\sqrt{2}}$$\nPor la fórmula de escalada, $\\hat S_-|1,1\\rangle=\\hbar\\sqrt{1\\left(2\\right)-1\\left(0\\right)}\\,|1,0\\rangle=\\hbar\\sqrt{2}\\,|1,0\\rangle$ — coeficientes que **cuadran** entre sí ✓. Entonces:\n$$|1,0\\rangle=\\frac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt{2}}.$$\nBajando otra vez (mismo procedimiento, factor a factor): $\\hat S_{-}|1,0\\rangle=\\tfrac{1}{\\sqrt{2}}\\left[\\hbar\\left|\\downarrow\\downarrow\\right\\rangle+\\hbar\\left|\\downarrow\\downarrow\\right\\rangle\\right]=\\tfrac{2\\hbar}{\\sqrt{2}}\\,|\\downarrow\\downarrow\\rangle=\\hbar\\sqrt{2}\\,|1,-1\\rangle$ — y la fórmula de escalada cuadra: $\\hbar\\sqrt{s\\left(s+1\\right)-m\\left(m-1\\right)}=\\hbar\\sqrt{2-0}=\\hbar\\sqrt2$ ✓ (consistente además con el piso: $\\hat S_{-}|\\downarrow\\downarrow\\rangle=0$, la escalera se detiene).\n**Paso 3 — El cuarto, por ortogonalidad.** En el bloque $m=0$ hay dos estados base ($|\\uparrow\\downarrow\\rangle,|\\downarrow\\uparrow\\rangle$) y ya se usó uno ($|1,0\\rangle$): falta un estado ortogonal a él dentro de ese bloque (dimensión 2):\n$$\\left|0,0\\right\\rangle=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$$\n(ortogonalidad: $\\langle10|00\\rangle=\\tfrac12(1-1)=0$ ✓; norma 1 por la misma cuenta de la pregunta 3 de la versión 1).\n**Paso 4 — Simetrías (verificadas, no supuestas).** Intercambiar $1\\leftrightarrow2$ (los espinores de cada factor):\n- $|1,1\\rangle\\to|1,1\\rangle$ ✓ · $|1,-1\\rangle\\to|1,-1\\rangle$ ✓ (no cambia nada)\n- $|1,0\\rangle\\to\\tfrac{|\\downarrow\\uparrow\\rangle+|\\uparrow\\downarrow\\rangle}{\\sqrt2}=|1,0\\rangle$ ✓ (la **suma** es conmutativa)\n- $|0,0\\rangle\\to\\tfrac{|\\downarrow\\uparrow\\rangle-|\\uparrow\\downarrow\\rangle}{\\sqrt2}=-|0,0\\rangle$ (la **resta** cambia de signo)\nTriplete: **simétrico** (3 estados). Singlete: **antisimétrico** (1).',
        },
        {
          kind: 'justification',
          text: 'La escalera garantiza que lo que construye son autoestados de $\\vec S_{\\text{tot}}^2$ — y el conteo $2S+1$ confirma: 3 estados para $S=1$ (triplete) + 1 para $S=0$ (singlete) = 4 = $2\\times2$ (el tamaño de la base producto se agota, nada sobra). El paso de ortogonalidad del singlete es legítimo porque el bloque $m=0$ es de dimensión 2 y ya ocupó un vector. La simetría de cada estado se **verificó** término a término: suma → simétrica, resta → antisimétrica.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\text{Triplete (simétrico)}:\\ \\ |1,1\\rangle=|\\uparrow\\uparrow\\rangle,\\ \\ |1,0\\rangle=\\tfrac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt2},\\ \\ |1,-1\\rangle=|\\downarrow\\downarrow\\rangle\\,}$$\n$$\\boxed{\\,\\text{Singlete (antisimétrico)}:\\ \\ |0,0\\rangle=\\tfrac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}\\,}$$',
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
          text: 'Aplicar la regla espín⊗espacio a las dos primeras configuraciones del helio: qué combinaciones sobreviven (con las verificaciones de simetría) y sus nombres espectrales.',
        },
        {
          kind: 'knowledge',
          text: 'La antisimetría del estado TOTAL: $\\Psi(\\vec r_1,\\vec r_2)\\times\\chi(s_1,s_2)$ con signo global $-$; las combinaciones simétricas/antisimétricas espaciales de $\\psi_a(1)\\psi_b(2)$.',
        },
        {
          kind: 'approach',
          text: 'La tabla de signos que hay que recitar: el producto total debe llevar $-$. Cada factor puede ser $+$ o $-$ — las combinaciones legales son $(-)\\times(+)$ y $(+)\\times(-)$. Se aplica a cada configuración, verificando la simetría de cada pieza antes de combinar.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — La contabilidad de simetrías.** El estado total\n$$\\Psi_{\\text{tot}}=\\psi_{\\text{espacial}}\\left(\\vec r_{1},\\vec r_{2}\\right)\\,\\chi\\left(s_{1},s_{2}\\right)$$\ndebe ser antisimétrico: $\\hat P_{12}\\Psi_{\\text{tot}}=-\\Psi_{\\text{tot}}$. Como $\\hat P_{12}$ actúa a la vez sobre ambos factores, el signo del total es el **producto** de los signos de los factores: las combinaciones legales son (espacial $+$, espín $-$) o (espacial $-$, espín $+$).\n**Paso 2 — Configuración $1s\\,1s$.** La espacial es el producto simple\n$$\\psi_{100}\\left(\\vec r_{1}\\right)\\psi_{100}\\left(\\vec r_{2}\\right):$$\nintercambiar $1\\leftrightarrow2$ lo deja **idéntico** (los dos factores son la misma función — no hay resta posible): simétrica, sin alternativa (la antisimétrica $\\psi_{100}(1)\\psi_{100}(2)-\\psi_{100}(2)\\psi_{100}(1)$ se anula idénticamente: no existe). Entonces el espín DEBE ser el singlete:\n$$\\Psi_{\\text{base}}=\\psi_{100}\\left(\\vec r_{1}\\right)\\psi_{100}\\left(\\vec r_{2}\\right)\\otimes\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt{2}}.$$\n**Paso 3 — Configuración $1s\\,2s$.** Ahora los orbitales son distintos y hay DOS espaciales posibles (la suma y la resta — como en la pregunta 3 de la versión 1, con $a\\ne b$):\n$$\\psi_{\\pm}=\\frac{\\psi_{100}\\left(1\\right)\\psi_{200}\\left(2\\right)\\pm\\psi_{200}\\left(1\\right)\\psi_{100}\\left(2\\right)}{\\sqrt2}\\ \\ \\left(\\text{simétrica}/\\text{antisimétrica — se verifica igual que en el Paso 4 de antes}\\right).$$\nLas combinaciones permitidas por la tabla de signos:\n- $\\psi_{+}\\times\\text{singlete}$ — **parahelio** (espines apareados)\n- $\\psi_{-}\\times\\text{triplete}$ — **ortohelio** (espines «paralelos»)\nY las prohibidas: $\\psi_+\\times$ triplete y $\\psi_-\\times$ singlete (ambas darían simetría total $+$ — violan Pauli).',
        },
        {
          kind: 'justification',
          text: 'Ningún postulado nuevo: solo el requisito $\\hat P_{12}\\Psi_\\text{tot}=-\\Psi_\\text{tot}$ aplicado al producto. La simetría de cada pieza se verificó antes de combinar (la espacial $1s1s$ es simétrica **porque no existe otra opción** — la antisimétrica se anula; las $\\psi_\\pm$ de $1s2s$ por la suma/resta). Los nombres parahelio/ortohelio son la nomenclatura histórica de las dos familias que resultan.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,1s\\,1s:\\ \\ \\text{SOLO singlete}:\\ \\ \\psi_{100}\\left(1\\right)\\psi_{100}\\left(2\\right)\\otimes|0,0\\rangle\\ \\ \\left(\\text{parahelio base}\\right)\\,}$$\n$$\\boxed{\\,1s\\,2s:\\ \\ \\psi_{+}\\otimes|0,0\\rangle\\ \\left(\\text{parahelio}\\right)\\quad\\text{y}\\quad \\psi_{-}\\otimes\\left(\\text{triplete}\\right)\\ \\left(\\text{ortohelio}\\right)\\,}$$\nProhibidas: $\\psi_+\\times$ triplete y $\\psi_-\\times$ singlete (simetría total $+$).',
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
          text: 'La cadena de energías del helio base: orden cero (ignorar $V_{ee}$ — con su porqué hidrogenoide), corrección de repulsión (con el ancla de 27.2 eV explicado) y comparación con el experimento.',
        },
        {
          kind: 'knowledge',
          text: 'El espectro hidrogenoide $E_n=-\\tfrac{Z^2\\cdot13{.}6\\text{ eV}}{n^2}$; la estimación de $\\langle V_{ee}\\rangle$ con $\\langle1/r_{12}\\rangle=\\tfrac{5Z}{8a_0}$; y la unidad $\\tfrac{e^2}{4\\pi\\varepsilon_0a_0}=27{.}2$ eV (= 1 Ha).',
        },
        {
          kind: 'approach',
          text: 'Dos pasos numerados: (1) sin $V_{ee}$ el helio es dos hidrogenoides $Z=2$ independientes — la energía es exacta para esa aproximación; (2) la repulsión se estima como valor esperado sobre ese estado producto (perturbación de primer orden). Se compara con el experimento y se lee el residuo.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — Sin $V_{ee}$ (orden cero).** Cada electrón en el $1s$ hidrogenoide con $Z=2$: el espectro hidrogenoide escala como $Z^{2}$ (con $Z$ cargando el coulombiano, $E_1=-Z^{2}\\cdot13{.}6$ eV — de la misma fórmula espectral con $e^{2}\\to Ze^{2}$):\n$$E_{1}^{\\left(Z\\right)}=-2^{2}\\cdot13{.}6\\ \\text{eV}=-54{.}4\\ \\text{eV}\\ \\ \\text{por electrón}$$\n$$E^{\\left(0\\right)}=2\\times\\left(-54{.}4\\right)=-108{.}8\\ \\text{eV}\\ \\left(\\approx-109\\ \\text{eV}\\right).$$\n(Las funciones: $\\psi_{100}^{\\left(Z=2\\right)}=\\sqrt{\\tfrac{8}{\\pi a_{0}^{3}}}\\,e^{-2r/a_{0}}$ — cada una con $a_0\\to a_0/2$: el hidrogenoide encoge con $Z$.)\n**Paso 2 — La repulsión en primer orden.** Sobre el estado base (espacial $\\psi_{100}(1)\\psi_{100}(2)$ — la simétrica del literal c):\n$$\\langle V_{ee}\\rangle=\\frac{e^{2}}{4\\pi\\varepsilon_0}\\left\\langle\\frac{1}{r_{12}}\\right\\rangle=\\frac{e^{2}}{4\\pi\\varepsilon_0}\\cdot\\frac{5Z}{8a_{0}},$$\ncon $\\langle1/r_{12}\\rangle=\\tfrac{5Z}{8a_0}$ la integral clásica del producto de dos hidrogenoides (integrales de Slater — el problema 5.10 del libro; se **cita**, como el examen permitiría). El ancla que aparece sola:\n$$\\frac{e^{2}}{4\\pi\\varepsilon_{0}a_{0}}=1\\ \\text{Ha}=27{.}2\\ \\text{eV}$$\n— es la definición misma de la unidad atómica de energía. Con $Z=2$:\n$$\\langle V_{ee}\\rangle=\\frac{5\\cdot2}{8}\\times27{.}2\\ \\text{eV}=\\frac{5}{4}\\times27{.}2=34\\ \\text{eV}.$$\n**Paso 3 — El total estimado.**\n$$E_{\\text{base}}\\approx-108{.}8+34=-74{.}8\\approx-75\\ \\text{eV}.$$\n**Paso 4 — Comparación y residuo.** El experimental es $\\approx-79$ eV: el modelo queda $\\sim4$ eV **por encima** (menos ligado). El residuo es la **correlación** que el producto no ve: cada electrón debería **apartarse** cuando el otro se acerca («correlation hole»); el producto independiente lo prohíbe, y esa energía faltante es la diferencia.',
        },
        {
          kind: 'justification',
          text: 'La escala $Z^{2}$ del hidrogenoide sale de la misma fórmula espectral (coulombiano $\\tfrac{Ze^2}{4\\pi\\varepsilon_0r}$: $E\\propto\\left(Ze^{2}\\right)^{2}\\cdot\\mu$, y $\\mu$ no cambia). La estimación de $V_{ee}$ es de **primer orden**: se evalúa $V_{ee}$ sobre el estado no perturbado, sin re-relajar las funciones — método legítimo cuando la perturbación es «pequeña» (aquí: $34$ de $109$ — no tan pequeña, de ahí el residuo). El $\\langle1/r_{12}\\rangle=\\tfrac{5Z}{8a_0}$ es resultado citable (la integral de Slater), como el examen permitiría.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,E^{\\left(0\\right)}=2\\times\\left(-Z^{2}\\cdot13{.}6\\right)=-108{.}8\\ \\text{eV}\\ \\left(\\text{sin }V_{ee}\\right)\\,}$$\n$$\\boxed{\\,\\langle V_{ee}\\rangle=\\tfrac{5Z}{8}\\cdot27{.}2=34\\ \\text{eV}\\ \\left(Z=2\\right)\\ \\Longrightarrow\\ E_{\\text{base}}\\approx-75\\ \\text{eV}\\ vs\\ -79\\ \\text{eV experimental}\\,}$$\nResiduo $\\approx4$ eV: energía de correlación (el producto independiente no la ve).',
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
