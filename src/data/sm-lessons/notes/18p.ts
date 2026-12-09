// ════════════════════════════════════════════════════════════════════════════
// NOTA 18p — McQUARRIE CH 18 — PARTITION FUNCTIONS AND IDEAL GASES
// ════════════════════════════════════════════════════════════════════════════
// Segunda entrega de LIBRO como material del curso (tras 18a = ch. 17): el
// capítulo 18 COMPLETO de McQuarrie & Simon (pp. 731–763 = págs. 1–33 del
// PDF), material de referencia del Lote 2. Contenido construido SOLO a partir
// del análisis statistical-knowledge/notes/NOTA_18P.md (secciones C.1–C.11,
// lagunas de la sección F y anexo de erratas). Convención del libro: β=1/k_BT
// (la web unifica con la forma estándar, como se decidió en el Lote 1).
// Erratas del original/transcripción marcadas sin corregir en falso: el título
// impreso es «Partition Functions and Ideal Gases» (no el del nombre de
// archivo); el O(10^30) transcrito del Problem 18-42 frente al ~10^28 del
// cálculo directo (misma cifra que la Nota 13p con los mismos datos).

import type { SmLesson } from '../types'

export const LESSON_18P: SmLesson = {
  id: 'sm-18p',
  nota: 'Nota 18p',
  originalTitle: "McQuarrie Ch 18 — Partition Functions and Ideal Gases",
  lote: 2,
  order: 11,
  title: "Funciones de partición y gases ideales: McQuarrie cap. 18",
  tagline: "El material de referencia del Lote 2: q_trans demostrada, q_elec con las tablas de Moore, q_vib y q_rot con sus temperaturas características, el número de simetría σ y el pago experimental de C̄_V — la caja de herramientas del gas ideal.",
  difficulty: 3,
  pages: 33,
  figure: 'partition',
  vignette:
    'Esta nota repite el gesto de la 18a: no es apunte manuscrito sino **texto de libro impreso** — el capítulo 18 completo de McQuarrie, entregado por el profesor como material del curso. Si la Nota 18a (ch. 17) entregó el formalismo canónico y dejó escrita la promesa «We will learn in Chapter 18» al usar $q=\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3/2}V$ sin demostrarla, este capítulo ES esa promesa cumplida: «apply the general results of the preceding chapter to calculate the partition functions and heat capacities of ideal gases» (pág. 1). Como un gas ideal son moléculas independientes a baja densidad (desigualdad 17.40), $Q(N,V,T)=q(V,T)^N/N!$ y TODO el problema se reduce a evaluar la $q$ MOLECULAR — factor a factor.\n\nLa ruta: monoatómico ($q_{\\text{trans}}$, $q_{\\text{elec}}$) → diatómico (aproximación rotador rígido–oscilador armónico, ceros de energía, número de simetría) → poliatómico (modos normales, peonzas) → y el pago experimental: $\\bar C_V(T)$ calculado desde constantes espectroscópicas y comparado con datos (O₂, CO₂, H₂O…). El lenguaje unificador que introduce el capítulo son las **temperaturas características** $\\Theta_{\\text{vib}}=h\\nu/k_B$, $\\Theta_{\\text{rot}}=\\hbar^2/2Ik_B$: cada grado de libertad «despierta» cuando $T\\sim\\Theta$ — la idea que ordena todo el Lote 2. Es además la evaluación EXPLÍCITA de la descomposición $q=q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}}$ que la Nota 18 (pág. 5) dejó escrita estructuralmente, y la culminación numérica de las identidades canónicas de las Notas 16/18a.\n\nLa joya del capítulo para este curso: el **Problem 18-42 es la Nota 13p** — el conteo del octante de la esfera de números cuánticos, con los MISMOS datos ($E=\\frac32kT$, $T=300$ K, $m=10^{-22}$ g, $a=10$ cm, banda del 1%) y el mismo $\\omega(\\varepsilon,\\Delta\\varepsilon)\\approx10^{28}$ que el profesor desarrolló en pizarra en marzo; el 18-43 cierra el círculo: densidad de estados + factor de Boltzmann → $q_{\\text{trans}}$ (18.6). Las rutas microcanónica (13p) y canónica (18p) al mismo gas ideal. La Nota 19 del profesor es el dictado manuscrito de §18-1 — dos vistas del mismo contenido.',
  setup: [
    'El punto de partida (recapitulación de §17-7): si el número de estados disponibles es mucho mayor que el número de partículas (desigualdad 17.40, $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$), $Q(N,V,T)=\\frac{q(V,T)^N}{N!}$ — válido para gases ideales por construcción (moléculas independientes, baja densidad). Solo queda evaluar la $q$ molecular.',
    'El átomo: $\\varepsilon_{\\text{atomic}}=\\varepsilon_{\\text{trans}}+\\varepsilon_{\\text{elec}}$ ⇒ $q=q_{\\text{trans}}(V,T)\\,q_{\\text{elec}}(T)$ (Ec. 18.1) — la parte electrónica no depende de $V$.',
    'Los espectros de entrada (de la MQ, citados sin re-derivarse): la caja cúbica $\\varepsilon_{n_xn_yn_z}=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ (18.2 — la MISMA fórmula de la Nota 13p y de la Ec. 17.3 de la 18a); el oscilador $\\varepsilon_v=(v+\\frac12)h\\nu$ (18.22); el rotador rígido $\\varepsilon_J=\\frac{\\hbar^2J(J+1)}{2I}$ con $g_J=2J+1$ (18.30); los niveles electrónicos con degeneración $g_{e_j}$ (tablas de C.E. Moore).',
    'La técnica central: **suma ≈ integral** (Figura 18.1: rectángulos de anchura unidad bajo la curva continua; justificada en el Problem 18-2 y MathChapter B), con la integral gaussiana $\\int_0^\\infty e^{-\\alpha n^2}dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$ — la herramienta de las Notas 13pp/14p.',
    'El control riguroso de esa aproximación: la familia **Euler–Maclaurin** de problemas (18-14, 18-15, 18-16, 18-27) — con la lección contraria del 18-16: para $q_{\\text{vib}}$ la corrección NO es pequeña y se necesita la suma exacta.',
    'El lenguaje unificador: las **temperaturas características** $\\Theta_{\\text{vib}}=\\frac{h\\nu}{k_B}$ (18.24), $\\Theta_{\\text{rot}}=\\frac{\\hbar^2}{2Ik_B}$ (18.32) y $\\Theta_{\\text{elec},j}=\\frac{\\varepsilon_{e_j}}{k_B}$ (Problem 18-22).',
    'La elección de ceros de energía (§18-3, pieza clave): rotacional en el estado $J=0$; vibracional en el FONDO del pozo (el fundamental queda en $h\\nu/2$); electrónica en los átomos separados en reposo ⇒ $\\varepsilon_{e1}=-D_e$, con $D_0=D_e-\\frac12h\\nu$ (Figura 18.2).',
    'El **número de simetría** $\\sigma$: «the number of indistinguishable orientations of the molecule» — $\\sigma=1$ (heteronuclear), $\\sigma=2$ (homonuclear); en poliatómicos puede ser mayor (NH₃: $\\sigma=3$).',
    'Las recetas (Notas 16/18a): $\\langle\\varepsilon\\rangle=k_BT^2\\left(\\frac{\\partial\\ln q}{\\partial T}\\right)_V$; $U=k_BT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_V$; $P=k_BT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_T$ — el motor de TODO el capítulo.',
    'Notación del libro: $q$ = función de partición de UNA molécula, $Q$ la del sistema de $N$; $\\beta=1/k_BT$; $k_B=0.6950\\ \\mathrm{cm^{-1}\\,K^{-1}}$ para convertir energías espectroscópicas (cm⁻¹) en temperatura.',
  ],
  derivation: {
    intro:
      'La cadena del capítulo en cuatro movimientos: primero el monoatómico — la $q_{\\text{trans}}$ demostrada (triple suma que factoriza, suma→integral, gaussiana) y la $q_{\\text{elec}}$ con degeneraciones y órdenes de magnitud, rematado con el resumen completo ($\\bar C_V=\\frac32R$, $PV=Nk_BT$); después el diatómico — separabilidad, los tres ceros de energía, la $q_{\\text{vib}}$ exacta por serie geométrica, la $q_{\\text{rot}}$ por suma→integral con sus poblaciones, y el número de simetría que cierra el $q$ completo; luego los poliatómicos — modos normales y peonzas según la forma; y el pago final: $\\bar C_V(T)$ comparado con el experimento, más el banco de problemas donde vive el puente con la Nota 13p (18-42/18-43).',
    steps: [
      {
        title: 'El programa: de Q a la q molecular',
        text: 'El capítulo abre reduciendo el problema: en un gas ideal las moléculas son independientes y la densidad es baja, así que vale la desigualdad 17.40 y $Q(N,V,T)=q(V,T)^N/N!$ — todo el cálculo termodinámico queda colgado de la $q$ de UNA molécula. Para un átomo, $\\varepsilon_{\\text{atomic}}=\\varepsilon_{\\text{trans}}+\\varepsilon_{\\text{elec}}$ (18.1): la exponencial de una suma factoriza y $q=q_{\\text{trans}}(V,T)\\,q_{\\text{elec}}(T)$. El plan del libro: monoatómico primero, diatómico y poliatómico después.',
      },
      {
        title: 'q_trans: la triple suma que factoriza',
        text: 'El espectro de la caja cúbica (18.2) entra en $q=\\sum e^{-\\beta\\varepsilon}$ (la Ec. 17.47 de la 18a). Como el exponente es aditivo, $e^{a+b+c}=e^ae^be^c$, la triple suma se separa en el producto de tres sumas idénticas:\n$$q_{\\text{trans}}=\\left[\\sum_{n=1}^{\\infty}\\exp\\left(-\\frac{\\beta h^2n^2}{8ma^2}\\right)\\right]^3\\tag{18.4}$$\nQUÉ se hizo: factorizar por aditividad del exponente. POR QUÉ es válido: los tres números cuánticos corren independientes. QUÉ produce: una suma 1D sin forma cerrada — el punto donde entra la aproximación.',
      },
      {
        title: 'La suma que no cierra: suma ≈ integral',
        text: 'La suma $\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}$ no tiene expresión cerrada. La salida (Figura 18.1): los rectángulos de anchura unidad bajo la curva $e^{-\\alpha n^2}$ casi la reproducen cuando la curva varía poco de $n$ a $n$ — es la aproximación **suma≈integral**, con $\\alpha=\\frac{\\beta h^2}{8ma^2}$:\n$$\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}\\approxeq\\int_0^{\\infty}e^{-\\alpha n^2}dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$$\n(la gaussiana de las Notas 13pp/14p; el cambio del límite inferior $1\\to0$ es despreciable — Problem 18-41). Sustituyendo y con $a^3=V$:\n$$q_{\\text{trans}}(V,T)=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{3/2}V\\tag{18.6}$$\n— **la fórmula que el ch. 17 usó sin demostrar** (Ecs. 17.22/17.23 de la 18a): aquí queda demostrada. Y de inmediato $\\langle\\varepsilon_{\\text{trans}}\\rangle=k_BT^2\\left(\\frac{\\partial\\ln q_{\\text{trans}}}{\\partial T}\\right)_V=\\frac32k_BT$ (18.7) — solo $\\frac32\\ln T$ depende de $T$.',
      },
      {
        title: 'q_elec: niveles con peso g y el flúor',
        text: 'La suma electrónica va sobre NIVELES, no estados (§17-8): $q_{\\text{elec}}=\\sum_ig_{e_i}e^{-\\beta\\epsilon_{e_i}}$ (18.8); con el cero en el fundamental, $q_{\\text{elec}}=g_{e_1}+g_{e_2}e^{-\\beta\\epsilon_{e_2}}+\\cdots$ (18.9) — depende de $T$, no de $V$. Órdenes de magnitud: las separaciones electrónicas son decenas de miles de cm⁻¹ y $k_B=0.6950\\ \\mathrm{cm^{-1}K^{-1}}$ ⇒ $\\beta\\epsilon_{\\text{elec}}\\approx\\frac{10^4\\ \\mathrm K}{T}\\approx10$ incluso a 1000 K ⇒ $e^{-\\beta\\epsilon_{e2}}\\sim10^{-4}$: solo el primer término importa — los gases nobles y la mayoría de átomos están en el fundamental electrónico. **La excepción son los halógenos** (primer excitado a unos cientos de cm⁻¹): el **EXAMPLE 18-1** lo cuantifica para el F con $g_{e_1}=4$, $g_{e_2}=2$, $\\epsilon_{e_2}=404.0$ cm⁻¹ ⇒ $\\beta\\epsilon_{e_2}=\\frac{581.3\\ \\mathrm K}{T}$ y la fracción excitada $f_2=\\frac{g_{e_2}e^{-\\beta\\epsilon_{e_2}}}{q_{\\text{elec}}}$ da $0.0672$ (300 K), $0.219$ (1000 K), $0.272$ (2000 K) — en halógenos hacen falta DOS términos: $q_{\\text{elec}}\\approx g_{e_1}+g_{e_2}e^{-\\beta\\epsilon_{e_2}}$ (18.11).',
      },
      {
        title: 'El resumen monoatómico: solo la traslación empuja',
        text: 'El monoatómico completo: $Q=\\frac{(q_{\\text{trans}}q_{\\text{elec}})^N}{N!}$ (18.12–18.13), la energía $U=\\frac32Nk_BT+\\frac{Ng_{e_2}\\epsilon_{e_2}e^{-\\beta\\epsilon_{e_2}}}{q_{\\text{elec}}}+\\cdots$ (18.14) y, despreciando lo electrónico, $\\bar C_V=\\frac32R$. La ecuación de estado sale de la receta de presión:\n$$P=Nk_BT\\left(\\frac{\\partial\\ln q}{\\partial V}\\right)_T=\\frac{Nk_BT}{V}\\tag{18.15}$$\n— y el porqué es la lección estructural: $q_{\\text{trans}}=f(T)\\cdot V$ y $q_{\\text{elec}}$ NO depende de $V$, así que «the pressure is due to bombardment of the walls» — SOLO la parte translacional contribuye a la presión.',
      },
      {
        title: 'El diatómico: separabilidad y ceros de energía',
        text: 'Con la aproximación rotador rígido–oscilador armónico (Born–Oppenheimer de fondo), $\\varepsilon=\\varepsilon_{\\text{trans}}+\\varepsilon_{\\text{rot}}+\\varepsilon_{\\text{vib}}+\\varepsilon_{\\text{elec}}$ (18.16) ⇒ $Q(N,V,T)=\\frac{(q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}})^N}{N!}$ (18.19) — exactamente la descomposición estructural de la Nota 18 pág. 5, ahora evaluada factor a factor. La $q_{\\text{trans}}$ diatómica es la 18.6 con $m\\to m_1+m_2$ (18.20). Y la pieza fina: los TRES ceros de energía — rotación en $J=0$; vibración en el FONDO del pozo (el fundamental queda en $h\\nu/2$); electrónica en los átomos separados ⇒ $\\varepsilon_{e_1}=-D_e$ y $q_{\\text{elec}}=g_{e_1}e^{D_e/k_BT}+g_{e_2}e^{-\\epsilon_{e_2}/k_BT}$ (18.21), con $D_0=D_e-\\frac12h\\nu$ (Figura 18.2; Tabla 18.2 con $\\Theta_{\\text{vib}}$, $\\Theta_{\\text{rot}}$, $D_0$, $D_e$ de 14 moléculas).',
      },
      {
        title: 'q_vib: la serie geométrica exacta',
        text: 'Niveles del oscilador $\\varepsilon_v=(v+\\frac12)h\\nu$ (18.22), con $\\nu=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{\\mu}}$. La suma factoriza el punto cero y deja una serie geométrica pura — el MISMO truco de la $\\Xi^{BE}$ de la Nota 18 pág. 8:\n$$q_{\\text{vib}}(T)=e^{-\\beta h\\nu/2}\\sum_{v=0}^{\\infty}e^{-\\beta h\\nu v}=\\frac{e^{-\\beta h\\nu/2}}{1-e^{-\\beta h\\nu}}=\\frac{e^{-\\Theta_{\\text{vib}}/2T}}{1-e^{-\\Theta_{\\text{vib}}/T}}\\tag{18.23}$$\n«One of the rare cases» en que la suma es EXACTA — y tiene que serlo: el Problem 18-16 muestra que aquí la corrección suma→integral es ENORME (los niveles están muy separados). De ella salen la energía y el calor vibracionales:\n$$\\langle E_{\\text{vib}}\\rangle=Nk_B\\left(\\frac{\\Theta_{\\text{vib}}}{2}+\\frac{\\Theta_{\\text{vib}}}{e^{\\Theta_{\\text{vib}}/T}-1}\\right)\\tag{18.25}$$\n$$\\bar C_{V,\\text{vib}}=R\\left(\\frac{\\Theta_{\\text{vib}}}{T}\\right)^2\\frac{e^{-\\Theta_{\\text{vib}}/T}}{\\left(1-e^{-\\Theta_{\\text{vib}}/T}\\right)^2}\\tag{18.26}$$\n— con $\\bar C_{V,\\text{vib}}\\to R$ a $T$ alta y $\\bar C_{V,\\text{vib}}=R/2$ cuando $T/\\Theta_{\\text{vib}}=0.34$ (Figura 18.3). El **EXAMPLE 18-2** lo paga con datos: N₂ a 1000 K con $\\Theta_{\\text{vib}}=3374$ K ⇒ $\\bar C_{V,\\text{vib}}=(3.374)^2\\frac{e^{-3.374}}{(1-e^{-3.374})^2}R=0.418R=3.48$ J·K⁻¹·mol⁻¹, contra 3.43 experimental. Y las poblaciones confirman el título de la sección: $f_v=(1-e^{-\\Theta_{\\text{vib}}/T})e^{-v\\Theta_{\\text{vib}}/T}$ (18.27–28); para N₂ a 300 K, $e^{-3374/300}=1.31\\times10^{-5}$ ⇒ $f_0\\approx1$ — **«Most Molecules Are in the Ground Vibrational State at Room Temperature»** (EXAMPLE 18-3; Tabla 18.3: de $1.01\\times10^{-9}$ para H₂ a $0.358$ para I₂).',
      },
      {
        title: 'q_rot: la suma que sí se integra, y las poblaciones',
        text: 'El rotador rígido: $\\varepsilon_J=\\frac{\\hbar^2J(J+1)}{2I}$ con $g_J=2J+1$ (18.30) ⇒\n$$q_{\\text{rot}}=\\sum_{J=0}^{\\infty}(2J+1)e^{-\\Theta_{\\text{rot}}J(J+1)/T}\\tag{18.33}$$\ncon $\\Theta_{\\text{rot}}=\\frac{\\hbar^2}{2Ik_B}=\\frac{hB}{k_B}$ (18.32; $B=h/8\\pi^2I$). No hay forma cerrada, pero ahora $\\Theta_{\\text{rot}}/T\\ll1$ (CO: $\\Theta_{\\text{rot}}=2.77$ K ⇒ $\\sim10^{-2}$ a temperatura ambiente): los niveles están PEGADOS y la suma→integral es excelente. El cambio de variable elegante: $x=J(J+1)$ ⇒ $dx=(2J+1)\\,dJ$, y la degeneración se absorbe:\n$$q_{\\text{rot}}=\\int_0^{\\infty}e^{-\\Theta_{\\text{rot}}x/T}dx=\\frac{T}{\\Theta_{\\text{rot}}}=\\frac{8\\pi^2Ik_BT}{h^2}\\tag{18.34}$$\n(límite de alta temperatura; para $T<3\\Theta_{\\text{rot}}$ bastan los 4 primeros términos — caso H₂, $\\Theta_{\\text{rot}}=85.3$ K). De ahí $\\langle E_{\\text{rot}}\\rangle=Nk_BT$ y $\\bar C_{V,\\text{rot}}=R$: $R/2$ por cada uno de los DOS grados de libertad rotacionales. Y el contraste con la vibración ES la lección de los títulos: las poblaciones $f_J=(2J+1)\\frac{\\Theta_{\\text{rot}}}{T}e^{-\\Theta_{\\text{rot}}J(J+1)/T}$ (18.35) se concentran en niveles EXCITADOS — **«Most Molecules Are in Excited Rotational States»**; el EXAMPLE 18-4 (CO a 300 K) da la tabla con máximo $f_7\\approx0.081$, y el máximo se predice tratando $J$ continuo (Problem 18-18): $J_{\\text{mp}}\\approx\\left(\\frac{T}{2\\Theta_{\\text{rot}}}\\right)^{1/2}-\\frac12\\to7$ (18.36). El puente espectroscópico: las intensidades de las ramas P y R son proporcionales a estas $f_J$ — la envolvente del espectro ES la distribución.',
      },
      {
        title: 'El número de simetría y el q diatómico completo',
        text: 'Las fórmulas rotacionales valen para heteronucleares. En las homonucleares la función de onda molecular debe ser simétrica (núcleos bosones) o antisimétrica (fermiones) ante el intercambio — «this analysis is somewhat involved and will not be done here»: el libro la pospone y entrega el resultado a $\\Theta_{\\text{rot}}\\ll T$: $q_{\\text{rot}}=\\frac{T}{2\\Theta_{\\text{rot}}}$ (18.37) — el factor 2 son las DOS orientaciones indistinguibles del eje molecular. Todo unificado en el **número de simetría**:\n$$q_{\\text{rot}}=\\frac{T}{\\sigma\\Theta_{\\text{rot}}},\\qquad\\sigma=1\\ (\\text{heteronuclear}),\\quad\\sigma=2\\ (\\text{homonuclear})\\tag{18.38}$$\n— el pariente molecular del $N!$ de la Nota 18: indistinguibilidad que divide el conteo. Con todo ensamblado, el **q diatómico completo** (18.39):\n$$q(V,T)=\\left(\\frac{2\\pi Mk_BT}{h^2}\\right)^{3/2}V\\cdot\\frac{T}{\\sigma\\Theta_{\\text{rot}}}\\cdot\\frac{e^{-\\Theta_{\\text{vib}}/2T}}{1-e^{-\\Theta_{\\text{vib}}/T}}\\cdot g_{e_1}e^{D_e/k_BT}$$\ny el EXAMPLE 18-5 lo lee energía a energía: $\\bar U=\\frac32RT+RT+R\\frac{\\Theta_{\\text{vib}}}{2}+R\\frac{\\Theta_{\\text{vib}}e^{-\\Theta_{\\text{vib}}/T}}{1-e^{-\\Theta_{\\text{vib}}/T}}-N_AD_e$ (18.40) — traslación, rotación, punto cero, vibración térmica y enlace — cuya derivada respecto a $T$ es\n$$\\bar C_V=\\frac52R+\\left(\\frac{\\Theta_{\\text{vib}}}{T}\\right)^2\\frac{e^{-\\Theta_{\\text{vib}}/T}}{\\left(1-e^{-\\Theta_{\\text{vib}}/T}\\right)^2}\\tag{18.41}$$\ncomparada con los datos del O₂ (Figura 17.3 del ch. 17). Las mejoras posibles — distorsión centrífuga, anarmonicidad — usan constantes espectroscópicas «actually more accurate than calorimetric ones».',
      },
      {
        title: 'Poliatómicos: modos normales y peonzas',
        text: 'La estructura se hereda entera: $Q=\\frac{(q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}})^N}{N!}$ (18.42), con $q_{\\text{trans}}$ evaluada en la masa TOTAL $M$ (18.43) y el cero electrónico en los $n$ átomos separados (18.44). La vibración poliatómica, en coordenadas normales (Section 13-9), es un conjunto de osciladores armónicos INDEPENDIENTES:\n$$\\varepsilon_{\\text{vib}}=\\sum_{j=1}^{\\alpha}\\left(v_j+\\frac12\\right)h\\nu_j,\\qquad\\alpha=3n-5\\ (\\text{lineal}),\\quad 3n-6\\ (\\text{no lineal})\\tag{18.45}$$\n$$q_{\\text{vib}}=\\prod_{j=1}^{\\alpha}\\frac{e^{-\\Theta_{\\text{vib},j}/2T}}{1-e^{-\\Theta_{\\text{vib},j}/T}}\\tag{18.46}$$\n— cada modo contribuye SU fórmula diatómica (18.47–48; Tabla 18.4 con las $\\Theta_{\\text{vib},j}$ y sus degeneraciones). El **EXAMPLE 18-6** (CO₂ a 400 K) lo suma modo a modo: flexión 954 K (doblemente degenerada) → $2\\times0.635R$; estiramiento asimétrico 1890 K → $0.202R$; simétrico 3360 K → $0.016R$; total $1.488R$ — cada modo contribuye menos cuanto mayor es su $\\Theta$ (Figura 18.6). La rotación se clasifica por los momentos principales: lineales igual que el diatómico ($q_{\\text{rot}}=\\frac{T}{\\sigma\\Theta_{\\text{rot}}}$, 18.50), y peonzas esférica/simétrica/asimétrica con $\\Theta_{\\text{rot},j}=\\frac{\\hbar^2}{2I_jk_B}$ (18.51) y degeneración $(2J+1)^2$ para la esférica (18.52), cuyas sumas→integrales entregan\n$$q_{\\text{rot}}=\\frac{\\pi^{1/2}}{\\sigma}\\left(\\frac{T}{\\Theta_{\\text{rot}}}\\right)^{3/2}\\ \\text{(esf.)},\\qquad\\frac{\\pi^{1/2}}{\\sigma}\\frac{T}{\\Theta_{\\text{rot},A}}\\left(\\frac{T}{\\Theta_{\\text{rot},C}}\\right)^{1/2}\\ \\text{(sim.)},\\qquad\\frac{\\pi^{1/2}}{\\sigma}\\left(\\frac{T^3}{\\Theta_{\\text{rot},A}\\Theta_{\\text{rot},B}\\Theta_{\\text{rot},C}}\\right)^{1/2}\\ \\text{(asim.)}\\tag{18.54–56}$$\n(el EXAMPLE 18-7 cuenta $\\sigma(\\mathrm{NH_3})=3$: tres orientaciones indistinguibles mirando por el eje ternario). No lineal: $\\bar U_{\\text{rot}}=\\frac32RT$, $\\bar C_{V,\\text{rot}}=\\frac32R$.',
      },
      {
        title: 'El pago experimental: C̄_V contra los datos',
        text: 'El cierre del capítulo (§18-9) es el contrato cumplido del título: lineal $\\frac{C_V}{Nk_B}=\\frac32+\\frac22+\\sum_{j}^{3n-5}(\\cdots)$ (18.58–59, el sumando de 18.26 por modo), no lineal con rotación $\\frac32$ y $3n-6$ modos (18.60–62). El **EXAMPLE 18-8** (H₂O a 300 K): modos 2290/5160/5360 K → $0.0282R+1.0\\times10^{-5}R+5.6\\times10^{-6}R$ ⇒ $\\bar C_V/R=3.028$ contra 3.011 experimental (a 1000 K: 3.948 contra 3.952) — Figura 18.7. La Tabla 18.5 barre más moléculas (CO₂ 3.49 vs 3.46; CH₄ 3.30 vs 3.29): a 300 K las contribuciones vibratorias están LEJOS de su límite de alta $T$ y el acuerdo es bueno — el formalismo canónico paga con constantes espectroscópicas. Y el banco de problemas (18-1 a 18-43) es la mitad del capítulo: la familia **Euler–Maclaurin** que controla el suma→integral (18-14: corrección de $q_{\\text{rot}}$ en potencias de $\\Theta_{\\text{rot}}/T$; 18-15: corrección $\\sim10^{-8}\\%$ para $q_{\\text{trans}}$; 18-27: 1 % para CH₄), las poblaciones y curvas (18-19 a 18-21), la estructura y $\\sigma$ (18-23 a 18-25), las $\\bar C_V(T)$ teóricas vs ajustes (18-19/20/30/31/32) y las joyas conceptuales: 18-37 (N₂ en un arco eléctrico: ¿temperatura vibratoria ≠ translacional?), 18-39 (los $\\bar C_V$ clásicos esperados y por qué a 300 K «fallan») y el par **18-42/18-43**: la densidad de estados de la caja $\\omega(\\varepsilon,\\Delta\\varepsilon)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon$ (el octante de la Nota 13p, con sus mismos datos → $\\approx10^{28}$) y $q_{\\text{trans}}=\\int\\omega(\\varepsilon)e^{-\\varepsilon/k_BT}d\\varepsilon$ que recupera la 18.6 — las dos rutas al mismo gas.',
      },
    ],
  },
  keyResults: [
    { label: 'q_trans demostrada', latex: 'q_{\\text{trans}}(V,T)=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{3/2}V', note: 'Ec. 18.6 — la fórmula que el ch. 17 (18a) usó sin demostrar; del espectro de la caja vía suma→integral.' },
    { label: 'q_elec con degeneraciones', latex: 'q_{\\text{elec}}=g_{e_1}+g_{e_2}e^{-\\beta\\epsilon_{e_2}}+\\cdots', note: 'Ecs. 18.8–18.9: suma sobre NIVELES con peso g; solo el primer término importa salvo halógenos (Ex. 18-1).' },
    { label: 'q_vib exacta', latex: 'q_{\\text{vib}}=\\frac{e^{-\\Theta_{\\text{vib}}/2T}}{1-e^{-\\Theta_{\\text{vib}}/T}},\\qquad\\Theta_{\\text{vib}}=\\frac{h\\nu}{k_B}', note: 'Ec. 18.23/18.24: serie geométrica exacta (la de Ξ^BE); la suma→integral aquí NO vale (Problem 18-16).' },
    { label: 'Energía y calor vibratorios', latex: '\\langle E_{\\text{vib}}\\rangle=Nk_B\\left(\\frac{\\Theta_{\\text{vib}}}{2}+\\frac{\\Theta_{\\text{vib}}}{e^{\\Theta_{\\text{vib}}/T}-1}\\right),\\qquad\\bar C_{V,\\text{vib}}=R\\left(\\frac{\\Theta_{\\text{vib}}}{T}\\right)^2\\frac{e^{-\\Theta_{\\text{vib}}/T}}{(1-e^{-\\Theta_{\\text{vib}}/T})^2}', note: 'Ecs. 18.25–18.26; Ex. 18-2: N₂ a 1000 K → 0.418R = 3.48 J·K⁻¹·mol⁻¹ vs 3.43 experimental.' },
    { label: 'q_rot con número de simetría', latex: 'q_{\\text{rot}}=\\frac{T}{\\sigma\\Theta_{\\text{rot}}}=\\frac{8\\pi^2Ik_BT}{\\sigma h^2},\\qquad\\Theta_{\\text{rot}}=\\frac{\\hbar^2}{2Ik_B}', note: 'Ecs. 18.32/18.38: σ = número de orientaciones indistinguibles (1 hetero, 2 homo, NH₃: 3).' },
    { label: 'Poblaciones rotacionales', latex: 'f_J=(2J+1)\\frac{\\Theta_{\\text{rot}}}{T}e^{-\\Theta_{\\text{rot}}J(J+1)/T},\\qquad J_{\\text{mp}}\\approx\\left(\\frac{T}{2\\Theta_{\\text{rot}}}\\right)^{1/2}-\\frac12', note: 'Ecs. 18.35–18.36; la mayoría en niveles EXCITADOS (contraste con la vibración); Ex. 18-4: CO → J=7.' },
    { label: 'El q diatómico completo', latex: 'q(V,T)=\\left(\\frac{2\\pi Mk_BT}{h^2}\\right)^{3/2}V\\cdot\\frac{T}{\\sigma\\Theta_{\\text{rot}}}\\cdot\\frac{e^{-\\Theta_{\\text{vib}}/2T}}{1-e^{-\\Theta_{\\text{vib}}/T}}\\cdot g_{e_1}e^{D_e/k_BT}', note: 'Ec. 18.39: traslación · rotación · vibración · electrónica, con los ceros de energía de §18-3.' },
    { label: 'C̄_V del diatómico', latex: '\\bar C_V=\\frac52R+\\left(\\frac{\\Theta_{\\text{vib}}}{T}\\right)^2\\frac{e^{-\\Theta_{\\text{vib}}/T}}{\\left(1-e^{-\\Theta_{\\text{vib}}/T}\\right)^2}', note: 'Ec. 18.41: 3/2 (trans) + 1 (rot) + el modo vibrator; validada contra el O₂ de la Figura 17.3.' },
    { label: 'Poliatómico: cuántos modos', latex: '\\alpha=3n-5\\ (\\text{lineal}),\\qquad\\alpha=3n-6\\ (\\text{no lineal}),\\qquad q_{\\text{vib}}=\\prod_{j=1}^{\\alpha}\\frac{e^{-\\Theta_{\\text{vib},j}/2T}}{1-e^{-\\Theta_{\\text{vib},j}/T}}', note: 'Ecs. 18.45–18.46; Ex. 18-6 (CO₂ a 400 K): 2(0.635)+0.202+0.016 = 1.488R.' },
  ],
  hints: [
    {
      id: 'h18p-1',
      kind: 'reconocimiento',
      title: 'Qué significa «evaluar la q molecular»',
      text: 'El capítulo reduce TODO el gas ideal a una sola tarea: calcular $q(V,T)$ de una molécula. Conviene ver la estructura completa antes de entrar en los factores: el criterio 17.40 garantiza $Q=q^N/N!$, y la separabilidad de la energía molecular ($\\varepsilon=\\varepsilon_{\\text{trans}}+\\varepsilon_{\\text{rot}}+\\varepsilon_{\\text{vib}}+\\varepsilon_{\\text{elec}}$) garantiza que $q$ es PRODUCTO de factores independientes — cada uno con su espectro, su técnica y su temperatura característica.',
      application: {
        steps: [
          { title: 'El criterio primero', text: '¿Por qué $Q=q^N/N!$? Porque hay muchos más estados disponibles que partículas (desigualdad 17.40) — la misma condición que la Nota 18 pág. 6 escribía como «número de niveles ≫ N». Primero el régimen, después la fórmula.' },
          { title: 'La factorización después', text: 'Si la energía molecular es suma de piezas independientes, la exponencial de la suma es producto de exponenciales y $q=q_{\\text{trans}}q_{\\text{rot}}q_{\\text{vib}}q_{\\text{elec}}$ — la descomposición que la Nota 18 dejó estructural y este capítulo evalúa una a una.' },
          { title: 'El mapa de técnicas', text: 'Cada factor pide su herramienta: $q_{\\text{trans}}$ y $q_{\\text{rot}}$ por suma→integral (niveles pegados); $q_{\\text{vib}}$ por serie geométrica EXACTA (niveles separados); $q_{\\text{elec}}$ por truncamiento (solo el fundamental salvo halógenos). Saber qué herramienta va con qué factor es la mitad del capítulo.' },
        ],
      },
    },
    {
      id: 'h18p-2',
      kind: 'tecnica',
      title: 'Suma→integral: cuándo sí, cuándo no',
      text: 'La aproximación del capítulo (Figura 18.1) es el paso más delicado y el banco de problemas la controla con Euler–Maclaurin. La regla física: la suma ≈ integral cuando la curva varía poco entre $n$ y $n+1$ — es decir, cuando el espaciamiento es pequeño frente a la escala térmica.',
      application: {
        steps: [
          { title: 'El caso que funciona: q_trans', text: 'Los números cuánticos típicos son $n\\sim10^9$ a 300 K (Problem 18-1) y la gaussiana decae en una escala enorme: la corrección de Euler–Maclaurin es $\\sim10^{-8}\\%$ (Problem 18-15). Para $q_{\\text{rot}}$ también: la corrección va en potencias de $\\Theta_{\\text{rot}}/T\\sim10^{-2}$ (Problem 18-14).' },
          { title: 'El caso que FALLA: q_vib', text: 'El Problem 18-16 muestra que para la vibración las correcciones son ENORMES: los niveles están separados por $h\\nu\\sim k_B\\Theta_{\\text{vib}}$ con $\\Theta_{\\text{vib}}\\sim10^3$ K — a temperatura ambiente NO hay escala térmica que suavice la suma. Por eso 18.23 es exacta: no era una elección, era una necesidad.' },
          { title: 'La regla de bolsillo', text: 'Antes de reemplazar una suma por una integral, compara el espaciamiento con $k_BT$: pegado (trans, rot a $T$ ambiente) → integral; separado (vib, elec) → suma exacta o truncamiento. La familia $\\Theta/T$ decide.' },
        ],
      },
    },
    {
      id: 'h18p-3',
      kind: 'tecnica',
      title: 'q_trans paso a paso: factorizar y gaussiana',
      text: 'La demostración completa de la 18.6 en tres movimientos — es LA derivación del capítulo y el examen la puede pedir tal cual.',
      application: {
        steps: [
          { title: 'Factoriza la triple suma', text: 'El espectro $\\varepsilon=\\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ entra en $q=\\sum e^{-\\beta\\varepsilon}$; como $e^{-(a+b+c)}=e^{-a}e^{-b}e^{-c}$ y los tres números cuánticos son independientes: $q=\\left[\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}\\right]^3$ con $\\alpha=\\frac{\\beta h^2}{8ma^2}$ (18.4).' },
          { title: 'Integra la gaussiana', text: '$\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}\\approxeq\\int_0^{\\infty}e^{-\\alpha n^2}dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$ — la integral de las Notas 13pp/14p; el límite inferior 0↔1 es despreciable (Problem 18-41) porque la curva ya es plana ahí.' },
          { title: 'Cierra con a³ = V', text: '$q=\\left(\\frac{\\pi}{4\\alpha}\\right)^{3/2}=\\left(\\frac{\\pi\\,8ma^2}{4\\beta h^2}\\right)^{3/2}=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{3/2}a^3$ y $a^3=V$: la Ec. 18.6. La estructura $q=f(T)\\cdot V$ es la que dará $PV=Nk_BT$ — solo la traslación trae volumen.' },
        ],
      },
    },
    {
      id: 'h18p-4',
      kind: 'interpretacion',
      title: 'Las temperaturas características: un modo despierta cuando T ~ Θ',
      text: 'El lenguaje numérico que unifica el capítulo: $\\Theta_{\\text{vib}}=h\\nu/k_B$, $\\Theta_{\\text{rot}}=\\hbar^2/2Ik_B$, $\\Theta_{\\text{elec},j}=\\varepsilon_{e_j}/k_B$. Cada grado de libertad tiene SU temperatura de encendido — comparar $T$ con $\\Theta$ dice si el modo está congelado, despertando o saturado.',
      application: {
        steps: [
          { title: 'Lee la tabla 18.2 como un termómetro', text: 'N₂: $\\Theta_{\\text{rot}}=2.88$ K, $\\Theta_{\\text{vib}}=3374$ K. A 300 K la rotación está SATURADA ($T/\\Theta\\sim100$: equipartición, $\\bar C_{V,\\text{rot}}=R$) mientras la vibración sigue DORMIDA ($T/\\Theta\\sim0.09$: $\\bar C_{V,\\text{vib}}\\approx0.005R$) — el porqué del salto escalonado de $\\bar C_V(T)$.' },
          { title: 'Predice antes de calcular', text: 'La pregunta «¿cuánto vale $\\bar C_V$ de X a la temperatura T?» se responde primero con la familia $\\Theta$: cuenta los modos con $\\Theta\\lesssim T$ como clásicos ($R$ o $R/2$ según el tipo) y los demás como congelados. Solo después viene la fórmula exacta.' },
          { title: 'La familia crece en el curso', text: 'La misma idea reaparecerá como $T_D$ (Debye, Nota 24), $T_F$ (gas de Fermi, Notas 26–27) y $T_c$ (BEC, Notas 30–31): el curso entero se puede leer como una colección de temperaturas que encienden grados de libertad.' },
        ],
      },
    },
    {
      id: 'h18p-5',
      kind: 'tecnica',
      title: 'Example 18-1: el flúor y la q_elec de dos términos',
      text: 'El ejemplo que justifica el único caso multitérmino: los halógenos tienen el primer excitado a unos cientos de cm⁻¹, y a 2000 K ya hay más de un cuarto de la población arriba.',
      application: {
        steps: [
          { title: 'Convierte cm⁻¹ a K', text: 'Con $k_B=0.6950\\ \\mathrm{cm^{-1}K^{-1}}$: $\\epsilon_{e_2}=404.0$ cm⁻¹ ⇒ $\\beta\\epsilon_{e_2}=\\frac{581.3\\ \\mathrm K}{T}$. A 300 K: $\\beta\\epsilon=1.94$; a 2000 K: $0.29$ — ya no es despreciable.' },
          { title: 'Los dos términos de q_elec', text: 'Con $g_{e_1}=4$, $g_{e_2}=2$: $q_{\\text{elec}}\\approx4+2e^{-581.3/T}$. A 300 K: $q\\approx4+2(0.144)=4.29$; a 2000 K: $q\\approx4+2(0.748)=5.50$.' },
          { title: 'La fracción excitada', text: '$f_2=\\frac{g_{e_2}e^{-\\beta\\epsilon_{e_2}}}{q_{\\text{elec}}}$: 300 K → $\\frac{0.288}{4.29}=0.067$; 1000 K → $\\frac{1.12}{5.12}=0.219$; 2000 K → $\\frac{1.50}{5.50}=0.272$. Los tres números del libro — y la conclusión: en flúor NO se puede truncar en el fundamental.' },
        ],
      },
    },
    {
      id: 'h18p-6',
      kind: 'interpretacion',
      title: 'Vibración contra rotación: los títulos-declaración',
      text: 'El estilo del capítulo pone la física en los títulos: «Most Molecules Are in the Ground Vibrational State at Room Temperature» contra «Most Molecules Are in Excited Rotational States». El contraste no es anecdótico — es $\\Theta_{\\text{vib}}$ contra $\\Theta_{\\text{rot}}$ en acción.',
      application: {
        steps: [
          { title: 'Vibración: decae exponencial', text: '$f_v=(1-e^{-\\Theta_{\\text{vib}}/T})e^{-v\\Theta_{\\text{vib}}/T}$ y la fracción sobre el fundamental es $f_{v>0}=e^{-\\Theta_{\\text{vib}}/T}$ (18.29): N₂ a 300 K → $1.31\\times10^{-5}$; H₂ → $1.01\\times10^{-9}$; I₂ → $0.358$ (Tabla 18.3 — el peso molecular baja la frecuencia).' },
          { title: 'Rotación: pico en J > 0', text: 'Dos efectos compiten en $f_J$: la degeneración $2J+1$ CRECE con $J$ y el Boltzmann decae — el producto tiene máximo en $J_{\\text{mp}}\\approx\\sqrt{T/2\\Theta_{\\text{rot}}}-\\frac12$: para CO a 300 K, $J=7$ con $f_7\\approx0.081$ (Figura 18.5).' },
          { title: 'El espectro lo firma', text: 'Las intensidades de las ramas P y R son proporcionales a la $f_J$ del nivel de partida: la envolvente del espectro roto-vibracional ES la distribución de Maxwell-Boltzmann rotacional hecha visible — el puente del capítulo con la espectroscopía (Figura 13.2).' },
        ],
      },
    },
    {
      id: 'h18p-7',
      kind: 'tecnica',
      title: 'Example 18-2: el C̄_V vibratorio del N₂ a 1000 K',
      text: 'El pago numérico del factor vibrator: una sustitución en 18.26 y la comparación con el experimento — el patrón de cálculo que el examen copia.',
      application: {
        steps: [
          { title: 'Identifica el dato', text: 'De la Tabla 18.2: $\\Theta_{\\text{vib}}(\\mathrm{N_2})=3374$ K; a $T=1000$ K el argumento es $x=\\frac{\\Theta_{\\text{vib}}}{T}=3.374$.' },
          { title: 'Sustituye en 18.26', text: '$\\frac{\\bar C_{V,\\text{vib}}}{R}=x^2\\frac{e^{-x}}{(1-e^{-x})^2}$: $e^{-3.374}=0.0343$, luego $\\frac{11.38\\times0.0343}{(0.9657)^2}=\\frac{0.390}{0.933}=0.418$.' },
          { title: 'Pasa a unidades y compara', text: '$0.418R=3.48$ J·K⁻¹·mol⁻¹ contra $3.43$ experimental: 1.5 % de error. Sumando trans+rot ($\\frac52R=20.79$): $\\bar C_V\\approx24.3$ J·K⁻¹·mol⁻¹ — el número que mide el calorímetro sale de una constante espectroscópica.' },
        ],
      },
    },
    {
      id: 'h18p-8',
      kind: 'interpretacion',
      title: 'El número de simetría: el N! molecular',
      text: '¿Por qué $q_{\\text{rot}}$ lleva un $\\sigma$ en el denominador? Por la misma razón que $Q$ lleva $N!$: la indistinguibilidad divide el conteo. En la molécula homonuclear, las dos orientaciones del eje (A–B y B–A) son el MISMO estado físico.',
      application: {
        steps: [
          { title: 'El argumento del libro', text: 'La función de onda nuclear completa debe ser simétrica o antisimétrica ante el intercambio — «this analysis is somewhat involved and will not be done here». El RESULTADO a $\\Theta_{\\text{rot}}\\ll T$: el conteo queda partido a la mitad, $q_{\\text{rot}}=\\frac{T}{2\\Theta_{\\text{rot}}}$ (18.37).' },
          { title: 'El paralelo con la Nota 18', text: 'Allí: $N!$ reordenamientos de partículas idénticas = un estado ⇒ dividir por $N!$. Aquí: $\\sigma$ orientaciones indistinguibles de la molécula = un estado ⇒ dividir por $\\sigma$. Mismo principio, distinta escala.' },
          { title: 'Practica con geometrías', text: 'HCl: $\\sigma=1$ (no hay intercambio). H₂, N₂, O₂: $\\sigma=2$. NH₃ (Ex. 18-7): el eje ternario permite 3 posiciones indistinguibles ⇒ $\\sigma=3$. CH₄: $\\sigma=12$; C₆H₆: $\\sigma=12$ (Problem 18-23). Contar simetrías es leer la geometría molecular.' },
        ],
      },
    },
    {
      id: 'h18p-9',
      kind: 'verificacion',
      title: 'El puente con la Nota 13p: los problems 18-42/18-43',
      text: 'El cierre circular del curso: el conteo del octante que el profesor desarrolló en pizarra (Nota 13p, $w\\approx10^{28}$) es literalmente un problema de este capítulo — con los mismos datos. Dos rutas al mismo gas ideal, y la verificación numérica como control.',
      application: {
        steps: [
          { title: 'La densidad de estados del 18-42', text: 'Del octante: $\\Phi(\\varepsilon)=\\frac{\\pi}{6}\\left(\\frac{8ma^2}{h^2}\\varepsilon\\right)^{3/2}$ y la banda $\\omega(\\varepsilon,\\Delta\\varepsilon)=\\frac{d\\Phi}{d\\varepsilon}\\Delta\\varepsilon=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon$ — con $E=\\frac32kT$, $T=300$ K, $m=10^{-25}$ kg, $a=1$ dm y banda del 1 %: $\\omega\\approx10^{28}$, el número-ancla de la 13p. (El original transcrito dice $O(10^{30})$; el cálculo directo con $h^2$ da $10^{28}$ — discrepancia registrada en el análisis, sin verificar contra el impreso.)' },
          { title: 'El cierre del 18-43', text: 'Con la densidad de estados, la suma canónica es una integral: $q_{\\text{trans}}=\\int_0^{\\infty}\\omega(\\varepsilon)e^{-\\varepsilon/k_BT}d\\varepsilon$ — y al evaluarla con la $\\omega\\propto\\varepsilon^{1/2}$ sale exactamente la 18.6. La ruta microcanónica (contar la banda) y la canónica (pesar con Boltzmann) convergen.' },
          { title: 'Verifica de bolsillo', text: 'CO₂ a 400 K: $2(0.635)+0.202+0.016=1.488R$ ✓. H₂O a 300 K: $3+0.028=3.028$ vs 3.011 ✓. Si tu modo favorito da más de $R$, algo está mal: cada oscilador aporta a lo sumo $R$ (equipartición) y solo cuando $T\\gg\\Theta_j$.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e18p-1', q: 'Demuestre que $q_{\\text{trans}}=\\left(\\frac{2\\pi mk_BT}{h^2}\\right)^{3/2}V$ a partir del espectro de la caja cúbica, justificando la aproximación suma→integral e indicando qué problema del capítulo controla su error.', hintIndex: 2 },
    { id: 'e18p-2', q: 'Para el flúor atómico ($g_{e_1}=4$, $g_{e_2}=2$, $\\epsilon_{e_2}=404.0$ cm⁻¹, $k_B=0.6950$ cm⁻¹·K⁻¹), calcule $q_{\\text{elec}}$ y la fracción excitada a 300, 1000 y 2000 K, y explique por qué los halógenos exigen dos términos.', hintIndex: 4 },
    { id: 'e18p-3', q: 'Con $\\Theta_{\\text{vib}}(\\mathrm{N_2})=3374$ K, calcule $\\bar C_{V,\\text{vib}}$ a 1000 K y compárelo con el valor experimental (3.43 J·K⁻¹·mol⁻¹); escriba también $\\bar C_V$ total del diatómico.', hintIndex: 6 },
    { id: 'e18p-4', q: 'Escriba $q_{\\text{rot}}$ como suma sobre $J$ con degeneración, justifique la aproximación por integral con el cambio $x=J(J+1)$, y halle el nivel rotacional más poblado del CO a 300 K ($\\Theta_{\\text{rot}}=2.77$ K).', hintIndex: 3 },
    { id: 'e18p-5', q: 'Explique el número de simetría $\\sigma$ («the number of indistinguishable orientations»), su parentesco con el $1/N!$ de la Nota 18, y evalúe $\\sigma$ para HCl, N₂, NH₃ y CH₄.', hintIndex: 7 },
    { id: 'e18p-6', q: 'Para el CO₂ a 400 K (modos 954 K doblemente degenerado, 1890 K y 3360 K), calcule la contribución de cada modo normal a $\\bar C_V$ y el total; explique por qué el modo más blando domina.', hintIndex: 8 },
  ],
  commonMistakes: [
    'Usar la aproximación suma→integral para $q_{\\text{vib}}$: los niveles vibratorios están separados por $\\Theta_{\\text{vib}}\\sim10^3$ K y la corrección es ENORME (Problem 18-16) — ahí la serie geométrica exacta no es opcional, es necesaria.',
    'Olvidar las degeneraciones: $q_{\\text{rot}}$ lleva $(2J+1)$ (o $(2J+1)^2$ en la peonza esférica) y $q_{\\text{elec}}$ lleva $g_{e_j}$ — sin ellas el conteo queda corto y las poblaciones salen mal.',
    'Aplicar $q_{\\text{rot}}=T/\\Theta_{\\text{rot}}$ a una molécula homonuclear: falta el número de simetría, $q_{\\text{rot}}=T/\\sigma\\Theta_{\\text{rot}}$ con $\\sigma=2$ — la orientación A–B y la B–A son el mismo estado.',
    'Pedirle presión a los grados internos: solo $q_{\\text{trans}}$ trae el factor $V$ (estructura $q=f(T)\\cdot V$), así que $\\partial\\ln q/\\partial V$ solo ve la traslación — «the pressure is due to bombardment of the walls».',
    'Mezclar los ceros de energía sin avisar: la $q$ completa (18.39) usa fondo del pozo (vib) y átomos separados (elec, con $e^{D_e/k_BT}$); cambiar el cero desplaza $U$ en una constante y NO cambia $P$ ni $\\bar C_V$ (Problem 18-36) — pero conviene declarar cuál se usa.',
    'Confundir estados con niveles en $q_{\\text{elec}}$: la suma va sobre NIVELES con peso $g$, no sobre estados uno a uno — la misma distinción que la Nota 20 hará con las tablas de Moore.',
  ],
  prerequisites: ['sm-18a', 'sm-18'],
}
