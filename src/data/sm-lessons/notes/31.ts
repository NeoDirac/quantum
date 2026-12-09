// ════════════════════════════════════════════════════════════════════════════
// NOTA 31 — CAPACIDAD CALORÍFICA Y TRANSICIÓN DE FASE DEL GAS DE BOSE
// ════════════════════════════════════════════════════════════════════════════
// Clase completa construida SOLO a partir del análisis de la nota del
// profesor (statistical-knowledge/notes/NOTA_31.md — 8 págs., sin fecha
// visible: entre la 30 y la 32, mayo de 2025) y de la orientación didáctica
// registrada (DIDACTIC_ORIENTATION.md, sección Lote 3): nada se inventa.
//
// La nota CUMPLE la gráfica-anuncio de la pág. 6 de la Nota 30 (el pico de
// C_V en T_c, «We will show that») y completa el cálculo de g_{1/2}(z) que
// la pág. 9 de la 30 dejó arrancado — cuarta derivación continuada del
// curso (13→15, 26→27, 29→30, 30→31). Cierra el bloque Bose con el
// veredicto del profesor: «BEC is not a superfluid» — el límite del modelo
// ideal ante el He-4 y el conector explícito hacia la Nota 32.
//
// Las completaciones que el análisis registra como lagunas del apunte (las
// constantes A y B, la reconstrucción del término de arrastre, el valor del
// pico y el salto de pendiente en T_c) van marcadas en el texto como
// «complemento del apunte»: desarrollo didáctico de esas lagunas, físicamente
// correcto y con la notación del profesor.

import type { SmLesson } from '../types'

export const LESSON_31: SmLesson = {
  id: 'sm-31',
  nota: 'Nota 31',
  originalTitle: "Heat Capacity and Phase Transtion BEC",
  lote: 3,
  order: 25,
  title: 'Capacidad calorífica y transición de fase del gas de Bose',
  tagline: "La ley T^{3/2} bajo T_c, la escalera dg_n/dz=(1/z)g_{n−1}, la divergencia de g_{1/2}(z), la asíntota (3/2)R y la curva λ del He-4 — «BEC is not a superfluid».",
  difficulty: 3,
  pages: 8,
  figure: 'photon',
  vignette:
    'El bloque Bose (Notas 29–31) ya entregó la plataforma del gas ideal — el conteo $g(\\varepsilon)$, la ecuación de estado $pV=\\frac23E$, el virial — y su final térmico: los polilogaritmos $g_n(z)$, la temperatura crítica $T_c$ con $\\zeta(3/2)$ y la fracción de condensado $1-(T/T_c)^{3/2}$ (Nota 30). Falta la última observable termodinámica: la **capacidad calorífica** $C_V(T)$ — y con ella la pregunta de fondo: ¿la condensación de Bose–Einstein ES una transición de fase? La Nota 30 pág. 6 dibujó la respuesta como promesa (la curva con pico en $T_c$, «We will show that»); esta nota la deriva. El punto de partida es la energía del gas excitado escrita en polilogaritmos, $\\frac EV=\\frac32\\frac{k_BT}{\\lambda^3}g_{5/2}(z)$, lista para derivar respecto de $T$.\n\nLa derivación gira sobre un solo hecho técnico: como $z$ depende de $T$, la regla de la cadena fabrica DOS términos, y cada uno vive en un régimen distinto. Bajo $T_c$ la fugacidad está clavada en $z=1-\\frac1N$ (resultado clave de la Nota 30: el condensado absorbe las partículas que sobran), el término de arrastre se apaga y queda la **ley $T^{3/2}$** con $\\zeta(5/2)$. Sobre $T_c$ la fugacidad se mueve, y seguirla obliga a bajar por la escalera de polilogaritmos $\\frac d{dz}g_n=\\frac1zg_{n-1}$ — hasta chocar contra la divergencia de $g_{1/2}(z)\\sim z(1-z)^{-1/2}$: el cálculo que la pág. 9 de la Nota 30 dejó a medias y que aquí se completa línea a línea (la cuarta derivación continuada del curso: 13→15, 26→27, 29→30, 30→31).\n\nEl resultado es el perfil completo de $C_V$: sube como $T^{3/2}$ desde el cero, hace el **pico en $T_c$** y relaja hacia la asíntota clásica $\\frac32Nk_B=\\frac32R$ — «½R for each degree of freedom», la firma del químico-físico del curso. Y el cierre epistemológico: el He-4 (bosón: $2e^+\\ 2p^+\\ 2n$) muestra a baja temperatura una curva parecida — la famosa curva λ — pero el profesor marca el límite con todas sus letras: «**BEC is not a superfluid**»: la superfluidez exige interacciones repulsivas, y el He-4 pide una Mecánica Estadística con interacciones — exactamente la puerta que la Nota 32 abre.',
  setup: [
    'La energía de arranque (resultado de las Notas 29–30): la energía del gas de Bose en estados excitados, $\\frac EV=\\frac32\\frac{k_BT}{\\lambda^3}g_{5/2}(z)$, con $g_{5/2}(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^{5/2}}$ el polilogaritmo de índice 5/2 (Nota 30). El condensado no aporta energía: sus partículas están en $\\varepsilon=0$.',
    'La longitud de onda térmica de las Notas 27/29, re-escrita para que la dependencia en $T$ quede a la vista (pág. 1): $\\lambda=\\left(\\frac{2\\pi\\hbar^2}{mk_BT}\\right)^{1/2}$, o sea $\\frac1{\\lambda^3}=\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}$. Con ella, $\\frac EV=\\frac32\\frac{k_B(mk_B)^{3/2}}{(2\\pi\\hbar^2)^{3/2}}T^{5/2}g_{5/2}(z)$.',
    'La definición de trabajo: $\\frac{C_V}V=\\frac1V\\left(\\frac{dE}{dT}\\right)_{N,V}$ — la derivada de la energía a $N$ y $V$ constantes. Todo el problema está en que $E$ depende de $T$ dos veces.',
    'La fugacidad $z=e^{\\beta\\mu}$ (la $\\lambda$ de la Nota 25, renombrada $z$ desde la 27) y sus regímenes (pág. 3): $z\\in(0,1)$; a alta temperatura $z\\to0$, a baja temperatura $z\\to1$. Bajo $T_c$: $z=1-\\frac1N$ (Nota 30, pág. 7), que NO depende de $T$. Colisión notacional: el apunte escribe la potencial químico como $u$ ($z=e^{u/k_BT}$, con $u<0$) — es la $\\mu$ de siempre en la grafía manuscrita del profesor.',
    'La temperatura crítica de la Nota 30, con la que el apunte «equated»: $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$; y la ecuación de número válida sobre $T_c$: $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$.',
    'La familia ζ del curso (el apunte escribe la grafía ξ por ζ — se conserva en citas, aquí va la estándar): $\\zeta(3/2)=2.612$ (Nota 30) y ahora $\\zeta(5/2)=1.341$ — el valor no está escrito en el apunte; se suma a las fichas de números del curso ($\\zeta(2)=\\frac{\\pi^2}6$ de la 27, $\\zeta(4)=\\frac{\\pi^4}{90}$ de la 22).',
    'La advertencia notacional del propio profesor (Nota 30, pág. 3, válida también aquí): los polilogaritmos $g_n(z)$ NO tienen nada que ver con la densidad de estados $g(\\varepsilon)$ — misma letra, dos lenguajes; en esta clase conviven los dos.',
    'El patrón del curso que esta clase corona: la gráfica de $C_V$ con transición y asíntota clásica — el mismo molde del cristal de Einstein (Nota 20: congelamiento exponencial → 3R de Dulong-Petit) y del Debye de la Nota 24 ($T^3$ → 3R). Aquí el molde se llena con $T^{3/2}$ → $\\frac32R$ por átomo libre: solo energía cinética, tres grados de libertad traslacionales a $\\frac12R$ cada uno.',
    'El cierre físico de la nota (pág. 8): el He-4 es un bosón — $2e^+\\ 2p^+\\ 2n$: seis fermiones cuyos espines suman entero — y «a similar behavior is observed in He-4 at low temperatures»: la curva λ de su transición súper-fluida, el escenario real contra el que se mide el modelo ideal.',
  ],
  derivation: {
    intro:
      'La cadena de la nota en un vistazo: partir de $\\frac EV=\\frac32\\frac{k_BT}{\\lambda^3}g_{5/2}(z)$ y derivar respecto de $T$ con la regla de la cadena — dos términos (el explícito de $T^{5/2}$ y el implícito del arrastre $z(T)$); clasificar los términos por régimen: bajo $T_c$ el segundo muere porque $z$ está clavado en $1-\\frac1N$ y queda la ley $T^{3/2}$; sobre $T_c$ hay que calcular $\\frac{dz}{dT}$ y $\\frac d{dz}g_{5/2}$, lo que abre la escalera $\\frac d{dz}g_n=\\frac1zg_{n-1}$ que baja hasta chocar con la divergencia de $g_{1/2}$; integrar esa divergencia para reconstruir $z(T)\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$ cerca de $T_c$; ensamblar el perfil de $C_V$ (pico, corrección negativa, asíntota $\\frac32R$) y cerrar con el veredicto del He-4.',
    steps: [
      {
        title: 'La energía, lista para derivar',
        text: 'El profesor arranca con la energía del gas excitado en polilogaritmos y despliega $\\lambda$ para que la dependencia térmica quede a la vista: con $\\frac1{\\lambda^3}=\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}$,\n$$\\frac EV=\\frac32\\,\\frac{k_B(mk_B)^{3/2}}{(2\\pi\\hbar^2)^{3/2}}\\,T^{5/2}\\,g_{5/2}(z)$$\nEl condensado no aporta: sus partículas están en $\\varepsilon=0$. Toda la información térmica vive en el producto $T^{5/2}\\,g_{5/2}(z)$ — y $z$ es una función escondida de $T$.',
      },
      {
        title: 'La regla de la cadena: los dos términos de C_V',
        text: 'Derivando $E$ respecto de $T$ a $N,V$ fijos, el factor explícito $T^{5/2}$ da $\\frac52T^{3/2}$ y el $g_{5/2}$ arrastra $\\frac{dz}{dT}$:\n$$\\frac{C_V}V=\\frac{15}4\\,\\frac{k_B}{\\lambda^3}\\,g_{5/2}(z)+\\frac32\\,\\frac{k_BT}{\\lambda^3}\\,\\frac{d\\,g_{5/2}(z)}{dz}\\,\\frac{dz}{dT}$$\n(el producto $\\frac32\\cdot\\frac52=\\frac{15}4$). El primer término es el explícito: cuánto crecería $E$ si $z$ no se moviera. El segundo es el de arrastre: lo que se gana porque la fugacidad responde al calentamiento. Leer la estructura ANTES de calcular — qué término vive en qué régimen — es el método del profesor (pág. 1).',
      },
      {
        title: 'El análisis por regímenes: quién contribuye y dónde',
        text: 'La pág. 1 clasifica antes de evaluar: «The first term contributes both for $T<T_c$ and $T>T_c$. The second term remains fairly constant because $z=1-\\frac1N$ and does not depend on $T$; hence it does not contribute». Bajo $T_c$ el condensado absorbe las partículas que sobran (fracción $1-(T/T_c)^{3/2}$, Nota 30) y la fugacidad queda clavada en $z=1-\\frac1N$, así que $\\frac{dz}{dT}\\approx0$ y el término de arrastre se apaga. Sobre $T_c$ ya no hay condensado: la ecuación de número $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ fuerza a $z$ a moverse, y el segundo término despierta. La pág. 2 lo resume: el segundo término «only contributes when $T>T_c$» — y ambos tienen comportamiento interesante cuando $T\\to T_c$, «either from the right or from the left».',
      },
      {
        title: 'Bajo T_c: la ley T^{3/2}',
        text: 'Con solo el primer término, «let us write $C_V/V$ explicitly» (las grafías «w mite…expliat*ly» tachadas en vivo del original, pág. 2):\n$$\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}g_{5/2}(z)\\qquad\\xrightarrow{\\;z\\to1\\;}\\qquad\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}\\,\\zeta(5/2)$$\n(escribir $z=1$ es $z=1-\\frac1N$: en el límite termodinámico es lo mismo). La gráfica del profesor: $C_V/V$ arranca en $0$ — «when $T=0$, $T^{3/2}=0$» — y sube como $\\alpha T^{3/2}$ hasta el pico $\\alpha T_c^{3/2}$, con la anotación «Behavior for $T<T_c$». Es exactamente la gráfica que la pág. 6 de la Nota 30 había dibujado como promesa: cumplida.',
      },
      {
        title: 'Sobre T_c: la fugacidad se mueve, dz/dT < 0',
        text: 'Para $T>T_c$ vale $z<1$, y por lo tanto $g_{5/2}(z)<g_{5/2}(1)$. ¿Hacia dónde se mueve $z$ al calentar? Con la grafía del apunte, $z=e^{u/k_BT}$:\n$$\\frac{dz}{dT}=\\frac u{k_B}\\,e^{u/k_BT}\\left(-\\frac1{T^2}\\right)=-\\frac u{k_B}\\,\\frac1{T^2}\\,e^{u/k_BT}<0$$\n— $z$ decrece al calentar (con $u=\\mu<0$, como corresponde al gas ideal). La pág. 3 recuerda el mapa completo: «at high temperatures $z\\to0$; at low temperatures $z\\to1$» (con la grafía «Remamber» del original).',
      },
      {
        title: 'La escalera de polilogaritmos',
        text: 'Para el segundo término falta $\\frac{d\\,g_{5/2}}{dz}$. La escalera sale de la serie misma (Nota 30): con $g_n(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$, derivar término a término es legal para $|z|<1$ y baja el índice en uno:\n$$\\frac{d\\,g_n(z)}{dz}=\\sum_{m=1}^\\infty\\frac{m\\,z^{m-1}}{m^n}=\\frac1z\\sum_{m=1}^\\infty\\frac{z^m}{m^{n-1}}=\\frac1z\\,g_{n-1}(z)\\qquad\\Rightarrow\\qquad\\frac{d\\,g_{5/2}}{dz}=\\frac1z\\,g_{3/2}$$\n(en el apunte, pág. 3, un desliz de escritura lee el $\\frac1z$ como $\\frac12$ — la pág. 4 lo escribe bien). La escalera baja: $g_{5/2}\\to g_{3/2}\\to g_{1/2}$, y el comportamiento en $z\\to1$ empeora en cada peldaño: finito, finito, divergente.',
      },
      {
        title: 'El empalme con la ecuación de número',
        text: 'As $T\\to T_c$: $z\\to1$ y $\\frac{d\\,g_{5/2}}{dz}=\\frac1zg_{3/2}(z)\\to\\zeta(3/2)$ — una constante: la pendiente de $g_{5/2}$ no es el problema. Para estudiar el comportamiento de $g_{3/2}$ cerca de $T_c$ hay que mirar un peldaño más abajo, $\\frac{d\\,g_{3/2}}{dz}=\\frac1zg_{1/2}$ — y allí vive la divergencia. La pista del movimiento la da la ecuación de número de la Nota 30, válida sobre $T_c$: $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$, es decir $g_{3/2}(z)=\\frac NV\\lambda^3$ — al calentar, $\\lambda^3$ crece y $g_{3/2}$ debe alejarse de $\\zeta(3/2)$ hacia abajo. ¿Con qué ley exactamente? Eso lo decide $g_{1/2}$.',
      },
      {
        title: 'La divergencia de g_{1/2}: el cálculo que completa la Nota 30',
        text: 'El profesor re-deriva completo (págs. 5–6; la pág. 9 de la Nota 30 lo dejó a medias) el comportamiento de\n$$g_{1/2}(z)=\\frac1{\\Gamma(1/2)}\\int_0^\\infty dx\\,\\frac{x^{-1/2}}{z^{-1}e^x-1},\\qquad x=\\beta\\varepsilon$$\nCuando $x\\to0$ y $z\\to1$ el denominador $z^{-1}e^x-1$ se anula y el integrando se dispara: «the integral diverges» SOLO en la región $x\\approx0$ — el resto es finito. Con $e^x=1+x+\\cdots$ ahí y solo ahí, y manipulando el denominador $z^{-1}e^x-1=\\frac{e^x-z}{z}\\approx\\frac{(1-z)+x}{z}$:\n$$g_{1/2}(z)=\\frac z{\\Gamma(1/2)}\\int_0^\\epsilon dx\\,\\frac{x^{-1/2}}{(1-z)+x}\\;+\\;\\text{finito}$$\n— todo el peligro quedó encerrado en esta integral corta.',
      },
      {
        title: 'La sustitución U = √(x/(1−z)) y la divergencia explícita',
        text: 'El cambio de variable que aisla la divergencia: $U=\\sqrt{\\frac x{1-z}}$, es decir $U^2=\\frac x{1-z}$, $x=(1-z)U^2$, $x^{-1/2}=(1-z)^{-1/2}U^{-1}$ y — el álgebra que el profesor escribe línea a línea, con una línea tachada y corregida en vivo — $dx=2(1-z)U\\,dU$:\n$$g_{1/2}(z)=\\frac{2z}{(1-z)^{1/2}}\\,\\frac1{\\Gamma(1/2)}\\int_0^{\\sqrt{\\epsilon/(1-z)}}\\frac{dU}{1+U^2}\\;+\\;\\cdots\\qquad\\Rightarrow\\qquad g_{1/2}(z)\\to z\\,(1-z)^{-1/2}$$\n— la divergencia $\\propto(1-z)^{-1/2}$ que gobierna TODO el análisis cerca de $T_c$. La integral es un arctan y sus constantes no se necesitan: el apunte las absorbe en la constante $A$ del paso siguiente. (Complemento del apunte: llevando $\\int\\frac{dU}{1+U^2}\\to\\frac\\pi2$ y usando $\\Gamma(1/2)=\\sqrt\\pi$ — Nota 13pp — la forma completa es $g_{1/2}(z)\\approx z\\sqrt{\\frac{\\pi}{1-z}}$.)',
      },
      {
        title: 'z(T) cerca de T_c: la reconstrucción cuadrática',
        text: 'Integrando la divergencia hacia abajo en la escalera: si $\\frac{d\\,g_{3/2}}{dz}=\\frac1zg_{1/2}\\sim(1-z)^{-1/2}$, al integrar el exponente sube medio punto:\n$$g_{3/2}(z)\\cong\\zeta(3/2)+A(1-z)^{1/2}+\\cdots$$\ncon $A$ constante no determinada en el apunte (absorbe prefactor y signo — y el signo está fijado: para $z<1$, $g_{3/2}$ DEBE estar por debajo de $\\zeta(3/2)$, luego el «+» del apunte exige $A<0$; completando el cálculo anterior resulta $A=-2\\sqrt\\pi$). Ahora el sistema se cierra con la ecuación de número $g_{3/2}(z)=\\frac NV\\lambda^3$ y la definición de $T_c$ («we equated», pág. 6). Despejando $1-z$ de $\\zeta(3/2)+A(1-z)^{1/2}=\\frac NV\\lambda^3$:\n$$z\\cong1-\\frac1{A^2}\\left(\\zeta(3/2)-\\frac NV\\lambda^3\\right)^2=1-\\frac{\\zeta(3/2)^2}{A^2}\\left(1-\\frac NV\\frac{\\lambda^3}{\\zeta(3/2)}\\right)^2$$\n«Replacing the values for the definition of $T/T_c$» — con $\\frac NV\\lambda^3=\\zeta(3/2)\\left(\\frac{T_c}T\\right)^{3/2}$ y $\\left(\\frac T{T_c}\\right)^{3/2}-1\\approx\\frac32\\frac{T-T_c}{T_c}$:\n$$z\\cong1-\\frac{\\zeta(3/2)^2}{A^2}\\left(\\left(\\frac T{T_c}\\right)^{3/2}-1\\right)^2\\qquad\\approx\\qquad1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$$\ncon $B$ constante agrupada, también sin definir en el apunte (complemento del apunte: $B=\\frac94\\frac{\\zeta(3/2)^2}{A^2}=\\frac{9\\,\\zeta(3/2)^2}{16\\pi}\\approx1.22$).',
      },
      {
        title: 'El perfil de C_V y la asíntota clásica',
        text: 'El balance final de la pág. 6, en la forma del apunte:\n$$C_V=V\\,\\frac{15}4k_B\\,g_{5/2}(z)-b\\left(\\frac{T-T_c}{T_c}\\right)^2$$\n— el primer término es la pieza $T^{3/2}$ del paso 4 (con su $g_{5/2}(z)$ moviéndose) y la corrección cuadrática NEGATIVA crece al alejarse de $T_c$ hacia arriba. «Note that the correction … is negative. This gives a term that tends to a constant value when $T\\gg T_c$»: la curva completa sube como $T^{3/2}$, hace el pico en $T_c$ y decae hacia la horizontal de la gráfica de la pág. 7:\n$$C_V\\longrightarrow\\frac32Nk_B=\\frac32R$$\n«$\\tfrac12R$ for each degree of freedom» — equipartición para un gas de átomos libres: solo energía cinética, tres grados de libertad traslacionales a $\\frac12R$ cada uno (no es el $3R$ de Dulong-Petit: aquello eran $3N$ osciladores distinguibles con energía cinética Y potencial, Nota 20). Complemento del apunte: la reconstrucción completa del término de arrastre — sustituyendo $\\frac{d\\,g_{5/2}}{dz}=\\frac1zg_{3/2}$ y el $\\frac{dz}{dT}$ del paso 5 en el segundo término de la pág. 1 — añade además una pieza lineal negativa: el pico resulta una CÚSPIDE, con $C_V$ continua pero de pendiente discontinua en $T_c$ (desarrollada como ejercicio integrador del enriquecimiento).',
      },
      {
        title: 'El otro registro de z y el cierre del He-4',
        text: 'La pág. 7 re-escribe la fugacidad desde el condensado — «another way of looking at this problem»:\n$$z=\\left(1+\\frac1{n^{(0)}_{BE}}\\right)^{-1}=\\left(1+\\frac1N\\frac1{1-(T/T_c)^{3/2}}\\right)^{-1}$$\n(el registro de la Nota 30: $n^{(0)}_{BE}=\\frac z{1-z}$, de donde $z=\\frac{n^{(0)}}{1+n^{(0)}}$ con $n^{(0)}=N\\left(1-(T/T_c)^{3/2}\\right)$; válido en la fase condensada — su dominio exacto es materia de las pistas). Y la pág. 8 cierra el bloque Bose con el mundo real: «Superfluid Helium 4. Helium-4 is a Boson: $2e^+\\ 2p^+\\ 2n$», y el dibujo de la curva con pico agudo — la curva λ del He-4. «There is a close connection between Bose-Einstein Condensation and superfluids. **BEC is not a superfluid.** Superfluidity is a consequence of the arbitrarily weak interactions (repulsive). In He-4 there are interactions and the treatment requires techniques of Stat. Mech. which include interactions.» — el veredicto que marca el límite del modelo ideal y deja la puerta abierta: la Nota 32 la cruza.',
      },
    ],
  },
  keyResults: [
    { label: 'Los dos términos de C_V', latex: '\\frac{C_V}V=\\frac{15}4\\,\\frac{k_B}{\\lambda^3}\\,g_{5/2}(z)+\\frac32\\,\\frac{k_BT}{\\lambda^3}\\,\\frac{d\\,g_{5/2}}{dz}\\,\\frac{dz}{dT}', note: 'Pág. 1: el explícito (T) y el de arrastre (z(T)) — el segundo muere bajo T_c porque z=1−1/N no depende de T.' },
    { label: 'La ley T^{3/2} (T < T_c)', latex: '\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}\\,\\zeta(5/2)', note: 'Pág. 2, con la gráfica αT^{3/2} que cumple la promesa de la Nota 30; ζ(5/2)=1.341.' },
    { label: 'La pendiente de la fugacidad', latex: '\\frac{dz}{dT}=-\\frac u{k_B}\\,\\frac1{T^2}\\,e^{u/k_BT}<0', note: 'Pág. 3 (u=μ): al calentar, z baja — y g_{5/2}(z)<g_{5/2}(1).' },
    { label: 'La escalera de polilogaritmos', latex: '\\frac{d\\,g_n(z)}{dz}=\\frac1z\\,g_{n-1}(z)', note: 'Págs. 3–4: deriva la serie término a término y baja el índice en uno (desliz 1/2→1/z de la pág. 3, corregido en la 4).' },
    { label: 'La divergencia de g_{1/2}', latex: 'g_{1/2}(z)\\to z\\,(1-z)^{-1/2}', note: 'Pág. 6 — completa el cálculo de la Nota 30 pág. 9 con U=√(x/(1−z)); la divergencia que gobierna la estructura fina cerca de T_c.' },
    { label: 'z cerca de T_c', latex: 'z\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2', note: 'Pág. 6: integrando la divergencia y «equating» con T_c; B sin definir en el apunte (complemento: B=9ζ(3/2)²/16π≈1.22).' },
    { label: 'La asíntota clásica', latex: 'C_V\\xrightarrow[T\\gg T_c]{}\\frac32Nk_B=\\frac32R', note: 'Pág. 7: «½R for each degree of freedom» — el cierre clásico del bloque cuántico (no 3R: átomos libres, no osciladores).' },
    { label: 'La fugacidad vía el condensado', latex: 'z=\\left(1+\\frac1{n^{(0)}_{BE}}\\right)^{-1}=\\left(1+\\frac1N\\frac1{1-(T/T_c)^{3/2}}\\right)^{-1}', note: 'Pág. 7: el registro del condensado de la Nota 30; en T→0 reproduce z→1−1/N.' },
  ],
  hints: [
    {
      id: 'h31-1',
      kind: 'reconocimiento',
      title: '¿De dónde salen los DOS términos de C_V?',
      text: 'La nota abre derivando E respecto de T, y el resultado tiene dos piezas. La razón está en la doble dependencia: E depende de T a través de λ (explícita) y a través de z (implícita). Reconocer eso antes de derivar es lo que evita perder el término de arrastre.',
      application: {
        steps: [
          { title: 'Mira la energía como función de dos variables', text: 'Escribe $\\frac EV=\\frac32\\,k_BT\\,\\lambda^{-3}(T)\\,g_{5/2}(z)$: el factor $T\\lambda^{-3}(T)\\propto T^{5/2}$ es temperatura explícita pura; $g_{5/2}(z)$ es fugacidad pura. La energía es $E(T,z(T))$ — una función de dos variables con $z$ escondida dentro.' },
          { title: 'Aplica la regla de la cadena', text: '$\\frac{dE}{dT}=\\left(\\frac{\\partial E}{\\partial T}\\right)_{z}+\\left(\\frac{\\partial E}{\\partial z}\\right)_{T}\\frac{dz}{dT}$ — exactamente los dos términos de la pág. 1: $\\frac{15}4\\frac{k_B}{\\lambda^3}g_{5/2}$ y $\\frac32\\frac{k_BT}{\\lambda^3}\\frac{d\\,g_{5/2}}{dz}\\frac{dz}{dT}$.' },
          { title: 'Etiqueta cada término', text: 'Explícito (cuánto crece $E$ al calentar si $z$ no se moviera) y de arrastre (cuánto se gana porque $z$ responde). Esta etiqueta es la que decide después quién vive en cada régimen.' },
        ],
      },
    },
    {
      id: 'h31-2',
      kind: 'planteamiento',
      title: '¿Por qué el segundo término muere bajo T_c?',
      text: 'Bajo T_c la fugacidad está clavada. La razón física vino en la Nota 30: el condensado es el sumidero de partículas. Plantear bien esto es todo el régimen T<T_c.',
      application: {
        steps: [
          { title: 'Recupera el resultado clave de la Nota 30 (pág. 7)', text: 'Bajo $T_c$ las partículas sobrantes caen al nivel 0: $N^{(0)}=N\\left(1-(T/T_c)^{3/2}\\right)$, y la ecuación de número de los excitados se satura con $z=1-\\frac1N$ — un valor que NO depende de $T$.' },
          { title: 'Concluye para la derivada', text: 'Si $z$ está clavado, $\\frac{dz}{dT}\\approx0$ y el término de arrastre de $C_V$ se apaga: «hence it does not contribute». Solo despierta cuando $T>T_c$, cuando ya no hay condensado que absorba partículas y la ecuación de número $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ obliga a $z$ a moverse.' },
          { title: 'Verifica la coherencia con el primer término', text: 'El primer término contribuye en AMBOS regímenes (la pág. 1 lo dice explícitamente): bajo $T_c$ evaluado en $z\\to1$ (la ley $T^{3/2}$), sobre $T_c$ con $z(T)$ moviéndose. Ningún término desaparece gratis: cada uno tiene su zona.' },
        ],
      },
    },
    {
      id: 'h31-3',
      kind: 'tecnica',
      title: 'La escalera dg_n/dz = (1/z)g_{n−1}',
      text: 'El único cálculo simbólico nuevo de la nota, y es de tres líneas. Vale hacerlo despacio porque es la herramienta que baja del índice 5/2 al 1/2 — y el comportamiento en z→1 empeora en cada peldaño.',
      application: {
        steps: [
          { title: 'Deriva la serie término a término', text: 'Con $g_n(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$: $\\frac{d\\,g_n}{dz}=\\sum_{m=1}^\\infty\\frac{m\\,z^{m-1}}{m^n}$ — legal para $|z|<1$.' },
          { title: 'Simplifica y reconoce', text: '$\\sum_m\\frac{m\\,z^{m-1}}{m^n}=\\sum_m\\frac{z^{m-1}}{m^{n-1}}=\\frac1z\\sum_m\\frac{z^m}{m^{n-1}}=\\frac1z\\,g_{n-1}(z)$. (Desliz del apunte, pág. 3: el $\\frac1z$ leído como $\\frac12$ — la pág. 4 lo escribe bien.)' },
          { title: 'Sube la escalera y mira z→1', text: '$g_{7/2}$, $g_{5/2}$, $g_{3/2}$ — todos finitos en $z=1$ (son ζ: $\\zeta(3/2)=2.612$, $\\zeta(5/2)=1.341$). En $g_{1/2}$ la escalera se rompe: diverge. El índice 1/2 es la cota donde el modelo ideal se tensa.' },
        ],
      },
    },
    {
      id: 'h31-4',
      kind: 'tecnica',
      title: 'La sustitución U = √(x/(1−z)) y el arctan',
      text: 'El cálculo estrella de la nota (págs. 5–6): aislar la divergencia de g_{1/2}. La estrategia es localizarla — solo la región x→0 diverge — y re-escalar exactamente esa región.',
      application: {
        steps: [
          { title: 'Localiza la divergencia', text: 'En $g_{1/2}(z)=\\frac1{\\Gamma(1/2)}\\int_0^\\infty\\frac{x^{-1/2}\\,dx}{z^{-1}e^x-1}$ el problema es $x\\to0$ con $z\\to1$: el denominador se anula. El resto de la integral es finito — por eso el apunte escribe «+ finite».' },
          { title: 'Linealiza ahí y solo ahí', text: 'Con $e^x=1+x+\\cdots$: $z^{-1}e^x-1\\approx\\frac{(1-z)+x}{z}$, así que la pieza divergente es $\\frac z{\\Gamma(1/2)}\\int_0^\\epsilon\\frac{x^{-1/2}\\,dx}{(1-z)+x}$.' },
          { title: 'Re-escala con U', text: '$U=\\sqrt{\\frac x{1-z}}$ da $x=(1-z)U^2$, $x^{-1/2}=(1-z)^{-1/2}U^{-1}$, $dx=2(1-z)U\\,dU$ (la línea que el profesor tacha y corrige en vivo): queda $g_{1/2}(z)=\\frac{2z}{\\sqrt{1-z}}\\frac1{\\Gamma(1/2)}\\int_0^{\\sqrt{\\epsilon/(1-z)}}\\frac{dU}{1+U^2}$. El integrando quedó REGULAR: toda la divergencia vive en el prefactor $(1-z)^{-1/2}$.' },
          { title: 'Toma el límite', text: 'La integral es un $\\arctan$ y converge (tiende a $\\frac\\pi2$ cuando el límite superior crece): el prefactor manda. Así $g_{1/2}(z)\\sim z(1-z)^{-1/2}$ — divergencia suave (exponente $-\\frac12$), la que luego se integrará a $(1-z)^{1/2}$ en $g_{3/2}$.' },
        ],
      },
    },
    {
      id: 'h31-5',
      kind: 'tecnica',
      title: 'De la divergencia a z(T): la reconstrucción cuadrática',
      text: 'La secuencia de la pág. 6 integrada: la divergencia de g_{1/2} fija cómo g_{3/2} se despega de ζ(3/2); la ecuación de número traduce eso a z(T); la definición de T_c fija la escala. El resultado: z cae desde 1 como un cuadrado.',
      application: {
        steps: [
          { title: 'Integra la divergencia', text: '$\\frac{d\\,g_{3/2}}{dz}=\\frac1zg_{1/2}\\sim(1-z)^{-1/2}$ ⇒ integrando: $g_{3/2}(z)\\cong\\zeta(3/2)+A(1-z)^{1/2}$, con $A$ absorbiendo prefactor y signo (y $A<0$: para $z<1$, $g_{3/2}$ está por debajo de $\\zeta(3/2)$).' },
          { title: 'Ensarta la ecuación de número', text: '$g_{3/2}(z)=\\frac NV\\lambda^3$ sobre $T_c$, con $\\frac NV\\lambda^3=\\zeta(3/2)\\left(\\frac{T_c}T\\right)^{3/2}$ (la definición de $T_c$, «we equated»): despejando, $1-z=\\frac1{A^2}\\left(\\zeta(3/2)-\\frac NV\\lambda^3\\right)^2$.' },
          { title: 'Expande cerca de T_c', text: '$\\left(\\frac T{T_c}\\right)^{3/2}-1\\approx\\frac32\\frac{T-T_c}{T_c}$ ⇒ $z\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$ — la forma cuadrática con la que se ensambla $C_V$. La fugacidad se despega de 1 muy despacio, cuadráticamente: esa lentitud es la firma de la transición.' },
        ],
      },
    },
    {
      id: 'h31-6',
      kind: 'interpretacion',
      title: 'El perfil de C_V como firma de la transición (y el veredicto He-4)',
      text: 'La gráfica final de la nota (pág. 7) es el resumen físico: sube como T^{3/2}, pico en T_c, relaja a (3/2)R. Qué significa cada tramo — y qué dice (y qué NO dice) la comparación con el He-4.',
      application: {
        steps: [
          { title: 'Los tres tramos', text: 'Debajo de $T_c$: $C_V\\propto T^{3/2}$ — el condensado no almacena energía; solo los excitados, y su número crece como $(T/T_c)^{3/2}$ (Nota 30). En $T_c$: el pico. Encima: decae a $\\frac32R$, la equipartición clásica de un gas de átomos libres («½R for each degree of freedom»).' },
          { title: '¿Qué tipo de transición?', text: 'La curva es CONTINUA en $T_c$ — el pico es finito, del orden de $1.93Nk_B$ — pero su pendiente salta (cúspide): el análisis fino de qué orden de transición es la BEC del gas ideal queda como discusión (el apunte dibuja la forma y no lo dice).' },
          { title: 'El He-4 y el límite del modelo', text: 'La curva λ del He-4 se parece — pero su pico es más alto y más agudo (el dibujo de la pág. 8 lo registra sin comentario verbal). La conexión con la superfluidez es real («close connection») pero NO es identidad: «BEC is not a superfluid» — la superfluidez exige interacciones repulsivas aunque sean arbitrariamente débiles, y el He-4 pide una ME con interacciones. El modelo ideal tiene un límite, y el profesor lo marca.' },
        ],
      },
    },
    {
      id: 'h31-7',
      kind: 'verificacion',
      title: 'El empalme en T_c y los números del curso',
      text: 'Las verificaciones que hacen confiable al resultado: la continuidad del pico y los números-firma. El valor del pico y el salto de pendiente son tarjetas de repaso del módulo de examen del curso.',
      application: {
        steps: [
          { title: 'Evalúa el pico desde abajo', text: 'En $T=T_c$: $\\frac{C_V(T_c)}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T_c^{3/2}\\zeta(5/2)$; con la definición $\\frac NV=\\zeta(3/2)\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T_c^{3/2}$ queda $C_V(T_c)=\\frac{15}4\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\approx1.93Nk_B$.' },
          { title: 'Chequea el empalme desde arriba', text: 'El término de arrastre sobre $T_c$ lleva $\\frac{dz}{dT}$, que puede escribirse $-\\frac{3zg_{3/2}}{2Tg_{1/2}}$ (derivando la ecuación de número); al llegar a $T_c^+$, $g_{1/2}\\to\\infty$ lo apaga: $C_V$ llega al MISMO valor desde arriba — continua.' },
          { title: 'Los números del curso', text: '$\\zeta(3/2)=2.612$, $\\zeta(5/2)=1.341$, pico $\\approx1.93Nk_B$ (un $28\\%$ sobre la asíntota $\\frac32Nk_B$) y — complemento del apunte — el salto de pendiente en $T_c$ resulta $\\approx3.66\\,Nk_B/T_c$: los cuatro números con los que el curso examina esta transición.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e31-1', q: 'Partiendo de E/V = (3/2)(k_BT/λ³)g_{5/2}(z), derive la expresión de C_V con sus dos términos, explique por qué el segundo no contribuye bajo T_c (z = 1 − 1/N, Nota 30) y obtenga la ley T^{3/2} con ζ(5/2) en ese régimen.', hintIndex: 1 },
    { id: 'e31-2', q: 'Demuestre la escalera dg_n(z)/dz = (1/z)g_{n−1}(z) desde la serie de polilogaritmos y úsela para explicar por qué el análisis de C_V cerca de T_c tropieza necesariamente con g_{1/2}(z).', hintIndex: 2 },
    { id: 'e31-3', q: 'Complete el cálculo de la divergencia de g_{1/2}(z) ~ z(1−z)^{−1/2} cuando z → 1: la localización en x → 0, la linealización del denominador y la sustitución U = √(x/(1−z)) — el cálculo que la Nota 30 dejó arrancado en su pág. 9.', hintIndex: 3 },
    { id: 'e31-4', q: 'Reconstruya el comportamiento de z(T) cerca de T_c a partir de g_{3/2}(z) ≅ ζ(3/2) + A(1−z)^{1/2} y la ecuación de número, hasta z ≅ 1 − B((T−T_c)/T_c)², indicando el papel de la constante A (y de su signo).', hintIndex: 4 },
    { id: 'e31-5', q: 'Dibuje el perfil completo de C_V(T) del gas de Bose ideal (los tres tramos) y verifique la continuidad en T_c con el valor del pico (15/4)(ζ(5/2)/ζ(3/2))·Nk_B ≈ 1.93·Nk_B frente a la asíntota (3/2)R.', hintIndex: 6 },
    { id: 'e31-6', q: 'Explique el veredicto «BEC is not a superfluid»: qué conecta a la condensación de Bose–Einstein con la superfluidez del He-4 y por qué la conexión no es identidad.', hintIndex: 5 },
  ],
  commonMistakes: [
    'Derivar E respecto de T olvidando que z depende de T — quedarse solo con el primer término. Bajo T_c el olvido es inofensivo (z clavado); sobre T_c es FATAL: el término de arrastre es el que fabrica el pico y el regreso a la asíntota.',
    'Confundir los DOS lenguajes g: los polilogaritmos g_n(z) = Σ z^m/m^n no tienen nada que ver con la densidad de estados g(ε) — la advertencia es del propio profesor (Nota 30, pág. 3). En esta clase conviven los dos.',
    'Poner ζ(3/2) donde va ζ(5/2) (o al revés): la ecuación de número carga el índice 3/2, la energía el 5/2, y la C_V bajo T_c lleva ζ(5/2) — con su valor 1.341, no 2.612.',
    'Escribir la asíntota como 3R (Dulong-Petit): el gas de Bose ideal tiende a (3/2)Nk_B — átomos LIBRES con solo energía cinética (3 grados × ½R); el 3R era de 3N osciladores distinguibles con energía cinética Y potencial (Nota 20).',
    'Tratar z como exactamente 1 bajo T_c dentro de la ocupación del nivel 0: n^{(0)} = z/(1−z) con z = 1 daría infinito — el condensado está FUERA de la integral (Nota 30); es z = 1 − 1/N lo que mantiene todo finito.',
    'Decir «BEC = superfluidez»: el veredicto de la nota es lo contrario — la superfluidez es consecuencia de interacciones repulsivas (arbitrariamente débiles); el gas ideal condensa pero no superfluye. El matiz corrige también la equiparación del Schwartz (Nota 30p: el He-4 «forms a BEC called a superfluid»).',
  ],
  prerequisites: ['sm-30', 'sm-27', 'sm-24', 'sm-13pp'],
}
