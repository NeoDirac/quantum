// ════════════════════════════════════════════════════════════════════════════
// NOTA 26 — THE IDEAL FERMI GAS (clase completa — NÚCLEO DEL EXAMEN FINAL)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 26 del profesor (11 págs., clase del 7-5-2025), analizada en
// statistical-knowledge/notes/NOTA_26.md y transcrita en transcripts/
// TRANS-L2-N26.md. El gas de electrones de conducción como fermiones no
// interactuantes en caja: el espectro con contorno periódico (k=2πn/L —
// convención vs la de nodos de la 13p, conteo coincidente), la g(ε)∝ε^{1/2}
// (derivación propia cotejada con TRES fuentes externas: Utermöhle 2018,
// McQuarrie 1976, Tong 2012), el régimen degenerado T=0 (escalón, μ=ε_F,
// llenado Pauli «until we run out of Fermions», mar/esfera/superficie de
// Fermi, Ē=3/5 Nε_F) y el arranque de C_V∝T (kernel cosh², paridad, Taylor).
// NOTA DE EXAMEN: la 26 y la 27 son el núcleo del examen final — el cuerpo va
// sin saltos y señala explícitamente el corte honesto (la constante de C_V
// llega en la 27). Duplicación interna págs. 6–7 documentada (se usa la copia
// limpia); erratas («deigmeracy», la línea esférica garbled, el ensayo de la
// pág. 4) reconstruidas y citadas.

import type { SmLesson } from '../types'

export const LESSON_26: SmLesson = {
  id: 'sm-26',
  nota: 'Nota 26',
  originalTitle: "The Ideal Fermi Gas",
  lote: 2,
  order: 19,
  title: "El gas ideal de Fermi: el mar de Fermi y ε_F",
  tagline: "La caja periódica, g(ε)=√2 m^{3/2}/π²ħ³ · ε^{1/2}, el escalón a T=0: ε_F, T_F, Ē=(3/5)Nε_F y las integrales que la 27 cierra.",
  difficulty: 3,
  pages: 11,
  figure: 'fermi',
  vignette:
    'Es la clase del **7-5-2025** — al día siguiente del «Reminder» — y es el momento en que toda la maquinaria abstracta de las Notas 17–25 aterriza en un sistema físico concreto: los electrones de conducción de un metal, modelados como «a quantum ideal gas made up of non-interacting and non-relativistic Fermions trapped in a three-dimensional box with volume $V=L^3$». La nota abre con la caja dibujada con ejes — la física antes que el formalismo — y re-deriva su espectro con la convención de contorno periódico $k=\\frac{2\\pi}{L}n$ (no la de nodos de la Nota 13p: convención distinta, MISMO conteo por unidad de volumen — la aclaración que el curso debe tener explícita). Sobre ese espectro monta la densidad de estados del gas de Fermi, $g(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$ — y por primera vez el profesor COTEA su resultado contra tres fuentes externas (Utermöhle 2018 con la fórmula d-dimensional, McQuarrie 1976, David Tong 2012): las tres escrituras coinciden.\n\nDespués viene el corazón de la nota, el **régimen degenerado $T\\to0$**: la distribución $n_{FD}$ se convierte en un escalón — $1$ por debajo de $\\mu$, $0$ por encima — y el potencial químico a temperatura nula define la **energía de Fermi**: $\\mu(T=0)=\\varepsilon_F$ (doble subrayado). La explicación física es verbal y memorable: «each Fermion occupies the lowest available energy state. By "available" it is meant that no two Fermions can occupy the same state. Thus Fermions fill the states with successively higher energies **until we run out of Fermions**». En el espacio de momentos el llenado dibuja el **mar de Fermi** — la esfera de radio $k_F$ con $\\hbar k_F=\\sqrt{2m\\varepsilon_F}$; los electrones «are not localized in physical space… they are localized in momentum space». Los números ancla: $\\varepsilon_F$ entre 5 y 10 eV en los metales (Cu: 7 eV; Ag, Au: ~5 eV) y la temperatura de Fermi $T_F=\\varepsilon_F/k_B$ — ¡del orden de $10^5$ K!: a temperatura ambiente el gas electrónico está profundamente degenerado, $T\\ll T_F$.\n\nEl cierre cuantitativo a $T=0$: el conteo $N=\\int_0^{\\varepsilon_F}g(\\varepsilon)d\\varepsilon$ despeja $\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}$ (recuadro) y la energía total es $\\bar E=\\frac35N\\varepsilon_F$ — el mar tiene energía CINÉTICA neta aunque $T=0$ (la presión de degeneración). Y el arranque de baja temperatura: como solo la vecindad de $\\varepsilon_F$ cambia con $T$, $g(\\varepsilon)\\approx g(\\varepsilon_F)$, la derivada térmica del escalón es el kernel $\\frac1{4\\cosh^2}$ (el profesor declara Mathematica y aquí se reproduce a mano), la paridad impar$\\times$par anula $dN/dT$, y el Taylor de $Eg(E)$ entrega $C_V\\propto T\\,g(E_F)$ — **la nota termina ahí, sin la constante**: el corte honesto que la Nota 27 cierra con la maquinaria exacta. Esta nota y la siguiente son núcleo del examen final: conviene recorrerlas como UNA unidad didáctica (aquí la estimación; allí el cierre riguroso).',
  setup: [
    'El modelo (pág. 1, con la caja dibujada): «a quantum ideal gas made up of non-interacting and non-relativistic Fermions trapped in a three-dimensional box with volume $V=L^3$» — los electrones de conducción de un metal como gas ideal de fermiones.',
    'La ecuación de Schrödinger por partícula: $-\\frac{\\hbar^2}{2m}\\nabla^2\\Psi+V(x,y,z)\\Psi=E\\Psi$ con $V=0$ dentro de la caja y $V=\\infty$ fuera — separable: $\\Psi=\\varphi(x)\\varphi(y)\\varphi(z)$ (los signos de la transcripción son un desliz del VLM; el espectro no cambia).',
    'La cuantización con contorno PERIÓDICO: $k_x=\\frac{2\\pi}{L}n_x$ con $n_x\\in\\mathbb Z$ ⇒ \n$$E_n=\\frac{4\\pi^2\\hbar^2}{2m}\\left(n_x^2+n_y^2+n_z^2\\right)$$\n y en variables continuas $\\varepsilon(k)=\\frac{\\hbar^2k^2}{2m}$ — ⚠ convención DISTINTA de la de nodos de la Nota 13p ($k=\\pi n/L$, $n\\ge1$, octante): el CONTEO por unidad de volumen coincide, $(L/\\pi)^3\\cdot\\frac18=(L/2\\pi)^3$ — no hay contradicción física, solo etiquetas.',
    'La degeneración de espín: «The Fermions of a FD gas hav [sic] a spin deigmeracy $g_s=2S+1$. For $s=\\frac12$: $g_s=2$» — el paso de sumas $\\sum_i\\to g_s\\sum_{k_i}=2\\sum_{k_i}$: el espín duplica cada estado de momento.',
    'El paso al k-espacio: $\\sum_{k_i}\\to V_3\\int\\frac{d^3k_i}{(2\\pi)^3}=\\frac{V}{(2\\pi)^3}\\int d^3k_i$ — cada estado ocupa una celda de k-espacio de volumen $(2\\pi/L)^3$ (la versión moderna del octante de la 13p).',
    'La definición DOS heredada de la Nota 25 (con la convención $1/V_d$): \n$$g(\\varepsilon)=\\frac1{V_3}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$$\n — y la distribución continua $n_{FD}(\\varepsilon)=\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}$ de su pág. 7.',
    'Las fuentes externas coteadas (las primeras citas externas con fecha del curso): F. Utermöhle, «Density of States» (class notes, Feb 13, 2018) — la fórmula d-dimensional; McQuarrie 1976; David Tong 2012 — y el álgebra rutinaria declarada a «Mathematica» (pág. 10).',
    'Las anclas numéricas del bloque de metales: $\\varepsilon_F$ entre $5$ y $10$ eV (para metales); Cu $\\varepsilon_F=7$ eV; Ag, Au $\\approx5$ eV (el 5 tachado en el original — corregido por el profesor; el dígito final no es legible, sin verificar).',
    'Los objetos del régimen degenerado: el escalón $n_{FD}$ a $T\\to0$; $\\mu(T=0)=\\varepsilon_F$; el momento de Fermi $\\hbar k_F=\\sqrt{2m\\varepsilon_F}$; el «Fermi sea» o «Fermi sphere» ($|\\vec k|\\le k_F$) y la «Fermi surface» ($|\\vec k|=k_F$); $T_F=\\varepsilon_F/k_B$.',
    'Avisos del original: las págs. 6–7 están DUPLICADAS (el mismo pasaje del escalón re-escrito — se usa la copia limpia); la pág. 4 es un ensayo con tachones (la cadena limpia se reconstruye aquí); $\\eta_{FD}$ y $n_{FD}$ se unifican como $n_{FD}$; el «$dN/dt$» del original es $dN/dT$ (temperatura).',
  ],
  derivation: {
    intro:
      'La cadena de la nota: el modelo físico (caja, Schrödinger, espectro con contorno periódico), el paso de sumas a la integral de k-espacio (con el espín $g_s=2$), la derivación de $g(\\varepsilon)$ — la parte angular y el delta con cambio de variable — con el cotejo contra las tres fuentes, el conteo $\\bar N$ en forma $h$, el límite $T\\to0$ de $n_{FD}$ (el escalón y $\\mu=\\varepsilon_F$), la explicación Pauli del llenado, el conteo que despeja $\\varepsilon_F$ y el mar de Fermi en k-espacio, los números del metal ($T_F$), la energía $\\frac35N\\varepsilon_F$ del gas degenerado, y el régimen de baja temperatura: la derivada en cosh², el argumento de paridad que congela $\\bar N$, y el arranque $C_V\\propto T\\,g(\\varepsilon_F)$ — con el corte honesto que la Nota 27 cierra.',
    steps: [
      {
        title: 'El modelo y el espectro de la caja',
        text: 'Cada fermión satisface la ecuación de Schrödinger en la caja ($V=0$ dentro, $\\infty$ fuera), que es separable: $\\Psi=\\varphi(x)\\varphi(y)\\varphi(z)$. La condición de contorno PERIÓDICA cuantiza $k_x=\\frac{2\\pi}{L}n_x$ (con $n_x\\in\\mathbb Z$), de donde $\\varepsilon_x=\\frac{(k_x\\hbar)^2}{2m}=\\frac{4\\pi^2\\hbar^2}{2m}n_x^2$ y \n$$E_n=\\frac{4\\pi^2\\hbar^2}{2m}\\left(n_x^2+n_y^2+n_z^2\\right)\\qquad\\longrightarrow\\qquad\\varepsilon(k)=\\frac{\\hbar^2k^2}{2m}$$\n El contraste de convenciones con la Nota 13p (allí $k=\\pi n/L$ con $n\\ge1$, solo el octante de $n$ positivos) no es contradicción: la red de puntos con espaciado $\\pi/L$ en el octante y la de espaciado $2\\pi/L$ en todo el espacio entregan la MISMA densidad efectiva $\\frac{(L/\\pi)^3}{8}=\\left(\\frac{L}{2\\pi}\\right)^3=\\frac{V}{8\\pi^3}$ por unidad de volumen k — y $g(\\varepsilon)$ solo usa esa densidad.',
      },
      {
        title: 'De estados a momentos: el espín y la celda (2π/L)³',
        text: 'La suma sobre estados de una partícula se convierte en suma sobre momentos con el peso de espín (pág. 2): \n$$\\sum_i\\;\\rightarrow\\;g_s\\sum_{k_i}=2\\sum_{k_i}$$\n — cada vector $\\vec k$ admite DOS electrones (espín arriba y abajo). Y la suma sobre momentos se vuelve integral con la celda de k-espacio: \n$$\\sum_{k_i}\\;\\rightarrow\\;V_3\\int\\frac{d^3k_i}{(2\\pi)^3}=\\frac{V}{(2\\pi)^3}\\int d^3k_i$$\n — un estado por celda $(2\\pi/L)^3$ (la misma contabilidad que el octante de la 13p, ahora en el continuo). Insertando en la definición de la 25: \n$$g(\\varepsilon)=2\\int\\delta(\\varepsilon-\\varepsilon_k)\\frac{d^3k}{(2\\pi)^3}$$',
      },
      {
        title: 'La parte angular y el delta con cambio de variable',
        text: 'El integrando solo depende de $|\\vec k|$: en esféricas $d^3k=k^2dk\\,\\text{sen}\\theta\\,d\\theta\\,d\\varphi$ y la integral angular da $4\\pi$ (la línea «garbled» de la transcripción — $d(k\\,k^2\\cos\\varphi)d\\varphi$ — es este paso): \n$$g(\\varepsilon)=\\frac{2(4\\pi)}{(2\\pi)^3}\\int\\delta(\\varepsilon-\\varepsilon_k)\\;k\\,k^2\\,dk$$\n (el recuadro intermedio de la pág. 2). Ahora el delta compuesto con la relación $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$: con $d\\varepsilon=\\frac{\\hbar^2}{2m}2k\\,dk$, el cambio $k=\\frac{\\sqrt{2m\\varepsilon}}{\\hbar}$, $dk=\\frac{2m}{\\hbar^2\\,2k}d\\varepsilon$ — el profesor marca con llaves (underbraces) los factores $\\frac{\\hbar}{\\sqrt{2m\\varepsilon}}=\\frac1k$ y $\\frac{2m\\varepsilon}{\\hbar^2}=k^2$ de la sustitución.',
      },
      {
        title: 'El recuadro: g(ε) del gas de Fermi',
        text: 'El delta colapsa la integral sobre $k$ en el valor $k(\\varepsilon)$, con el jacobiano $\\frac{dk}{d\\varepsilon}=\\frac{m}{\\hbar^2k}$: $\\int\\delta(\\varepsilon-\\varepsilon_k)k^2dk=k(\\varepsilon)\\cdot\\frac{m}{\\hbar^2}\\cdot k(\\varepsilon)=\\frac{m}{\\hbar^2}\\frac{\\sqrt{2m\\varepsilon}}{\\hbar}$. La pág. 2 termina en un «$=$» colgante que la 3 recoge: \n$$\\boxed{\\;g(\\varepsilon)=\\frac{(m)^{3/2}\\,2^{1/2}}{\\pi^2\\,\\hbar^3}\\,(\\varepsilon)^{1/2}\\;}$$\n — el resultado central de la nota: la densidad de estados del gas de Fermi 3D crece como $\\varepsilon^{1/2}$ (con el espín $g_s=2$ ya incluido). Verificación de constantes: $\\frac{2\\cdot4\\pi}{(2\\pi)^3}\\cdot\\frac{m}{\\hbar^2}\\cdot\\frac{\\sqrt{2m}}{\\hbar}=\\frac{8\\pi}{8\\pi^3}\\cdot\\frac{\\sqrt2\\,m^{3/2}}{\\hbar^3}=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}$ ✓.',
      },
      {
        title: 'Cotejo 1: la fórmula d-dimensional de Utermöhle',
        text: '«In the article (class notes) "Density of States" prepared by F. Utermöhle (Feb 13, 2018) a general formula is given for $d$-dimensional space»: \n$$g(\\varepsilon)=\\frac{m^{d/2}}{2^{d/2-1}\\,\\pi^{d/2}\\,\\hbar^d\\,\\Gamma\\!\\left(\\frac d2\\right)}\\,\\varepsilon^{(d-2)/2}\\,\\Theta(\\varepsilon)$$\n Para $d=3$ con la identidad de medios enteros de la 13pp, $\\Gamma\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}{2}$: \n$$g(\\varepsilon)=\\frac{m^{3/2}}{2^{1/2}\\,\\pi^{3/2}\\,\\hbar^3\\,\\frac{\\sqrt\\pi}{2}}\\,\\varepsilon^{1/2}\\,\\Theta(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\,\\varepsilon^{1/2}\\,\\Theta(\\varepsilon)$$\n «coincide con la derivación propia» — la fuente la GENERALIZA (en $d$ dimensiones $g\\propto\\varepsilon^{(d-2)/2}$) y la confirma. $\\Theta(\\varepsilon)$ es la función escalón «to demote [sic — denote] that the energy values start from $\\varepsilon=0$».',
      },
      {
        title: 'Cotejos 2 y 3: McQuarrie y Tong; el conteo en forma h',
        text: '«Another way to write the DOS function for a Fermi gas is» (pág. 5): \n$$g(\\epsilon)=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}\\epsilon^{1/2}\\qquad(\\text{McQuarrie 1976})\\qquad g(\\epsilon)=\\frac{g_s}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\epsilon^{1/2}\\qquad(\\text{David Tong 2012})$$\n — con $g_s=2$ las tres escrituras son la misma función ($4\\pi(2m/h^2)^{3/2}=\\frac{4\\pi}{8\\pi^3}(2m/\\hbar^2)^{3/2}=\\frac1{2\\pi^2}(2m/\\hbar^2)^{3/2}$ ✓). La pág. 4 (ensayo con tachones) re-agrupa en constantes con $h=2\\pi\\hbar$ y reescribe el conteo de la 25 (recuadro): \n$$\\bar N=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}V\\int_0^{\\infty}\\varepsilon^{1/2}\\left(\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}\\right)d\\varepsilon$$\n — el par maestro $\\bar n=\\int n_{FD}g\\,d\\varepsilon$ hecho explícito para el gas de Fermi (los intermedios sucios de la página no se reproducen; el resultado final SÍ es consistente con el $g$ correcto).',
      },
      {
        title: 'El límite T→0: el escalón y μ(T=0)=ε_F',
        text: 'Sección «Degenerate Fermi gas and the Fermi Surface». La distribución $n_{FD}(\\epsilon)=\\frac1{e^{(\\epsilon-\\mu)/kT}+1}$ se analiza por regiones: para $\\epsilon<\\mu$ el exponente es negativo y al bajar $T$ ($T\\to0$) $e^{-x/kT}\\to0$, así que $n_{FD}\\to1$; para $\\epsilon>\\mu$ el exponente crece sin cota y $n_{FD}\\to0$. Resultado (con el dibujo del escalón): \n$$n_{FD}(\\epsilon)=\\begin{cases}1&\\epsilon<\\mu\\\\0&\\epsilon>\\mu\\end{cases}$$\n y el doble subrayado: «When $T=0$, $\\mu(T=0)=\\epsilon_F$» — el potencial químico a temperatura nula ES la energía de Fermi. (Las págs. 6–7 del PDF repiten este pasaje casi palabra por palabra — re-escritura del profesor; aquí se usa la copia limpia.)',
      },
      {
        title: 'La explicación física: el llenado de Pauli',
        text: 'El párrafo verbal que traduce el escalón (pág. 7): «In a system made up of Fermions, when $T=0$, each Fermion occupies the lowest available energy state. By "available" it is meant that no two Fermions can occupy the same state. Thus Fermions fill the states with successively higher energies **until we run out of Fermions**. The energy of the last filled state is called the **Fermi energy** and is denoted by $\\epsilon_F$. It is the value of the chemical potential at $T=0$» — la exclusión de Pauli como albañil del llenado: un electrón por estado, empezando por abajo, hasta agotar los N electrones. La energía del ÚLTIMO llenado separa el mar lleno del vacío: esa frontera es $\\varepsilon_F$.',
      },
      {
        title: 'El conteo a T=0 y el recuadro ε_F',
        text: 'Con $n_F=1$ bajo el corte, el número de partículas cuenta el mar (pág. 8): \n$$N=\\int_0^{\\epsilon_F}g(\\epsilon)d\\epsilon=\\frac{g_sV}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int_0^{\\epsilon_F}\\epsilon^{1/2}d\\epsilon=g_s\\frac{V}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\epsilon_F^{3/2}$$\n y despejando: \n$$\\boxed{\\;\\epsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2}{g_s}\\,\\frac NV\\right)^{2/3}\\;}$$\n — con $g_s=2$: $\\epsilon_F=\\frac{\\hbar^2}{2m}\\left(3\\pi^2\\frac NV\\right)^{2/3}$. La MISMA geometría de esfera que el $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$ de Debye (Nota 24): contar partículas en una esfera de k-espacio es una sola técnica, para fonones y para electrones.',
      },
      {
        title: 'El mar de Fermi y los números del metal',
        text: 'El momento del último electrón: $\\hbar k_F=\\sqrt{2m\\,\\epsilon_F}$ — «All states with wavevector $|\\vec k|\\le k_F$ form the "Fermi sea" or the "Fermi sphere". The states that have $|\\vec k_F|=k_F$ lie on the **Fermi surface**». Y la precisión espacial: «the Fermions which occupy the levels are not localized in physical space. But because they occupy a state with a given momentum, they are localized in momentum space» — el mar vive en k-espacio. Las anclas (pág. 8): «The characteristic values range from $5\\,eV$ to $10\\,eV$ (for metals). Cu $\\epsilon_F=7\\,eV$, Ag, Au $\\epsilon_F\\approx5$ [tachado] eV». La **temperatura de Fermi** (pág. 9): $T_F=\\frac{\\varepsilon_F}{k_B}$ — «the energy of the Fermi level divided by $k_B$»: con $\\varepsilon_F\\sim5$–$10$ eV, $T_F\\sim10^5$ K — a temperatura ambiente $T\\ll T_F$: el gas electrónico de un metal está PROFUNDAMENTE degenerado aunque el metal esté caliente al tacto.',
      },
      {
        title: 'La energía del gas degenerado: (3/5)Nε_F',
        text: 'La energía media total a $T=0$ (pág. 9): \n$$\\bar E=\\int_0^{\\varepsilon_F}d\\varepsilon\\,\\varepsilon\\,g(\\varepsilon)=c\\int_0^{\\varepsilon_F}d\\varepsilon\\,\\varepsilon^{3/2}=\\frac35N\\varepsilon_F$$\n — con $c$ la constante de $g$: $\\int_0^{\\varepsilon_F}\\varepsilon^{3/2}d\\varepsilon=\\frac25\\varepsilon_F^{5/2}$ y $N=\\frac23c\\,\\varepsilon_F^{3/2}$ dan $\\bar E=c\\cdot\\frac25\\varepsilon_F^{5/2}=\\frac35N\\varepsilon_F$. Lectura física: el mar de Fermi tiene energía cinética NETA aunque $T=0$ — Pauli fuerza el llenado hacia arriba y el resultado es la presión de degeneración (cero térmico NO es cero de energía). El promedio por partícula $\\frac35\\varepsilon_F$ pesa la $g(\\varepsilon)\\propto\\sqrt\\varepsilon$ creciente.',
      },
      {
        title: 'Baja T: la vecindad de ε_F, el kernel cosh² y la paridad',
        text: 'Sección «The Fermi Gas at low temperatures» (con la gráfica de $n_F$ redondeada cerca de $\\varepsilon_F$, anotado $T\\ll T_F$): «The distribution $n_F(\\varepsilon)$ differs from $n_F(\\varepsilon=\\varepsilon_F)$ at $T=0$ K only in a small range around $\\varepsilon_F$». De ahí la aproximación clave: $g(\\varepsilon)\\simeq g(\\varepsilon_F)$. El profesor afirma «The chemical potential $\\mu$ is independent of $T$. It follows that $\\left.\\frac{d\\mu}{dT}\\right|_{T=0}=0$» (afirmación a primer orden — la 27 la refinará con $\\mu(T)\\approx\\varepsilon_F[1-\\frac{\\pi^2}{12}(kT/\\varepsilon_F)^2]$). Para $\\bar N$ fijo se calcula $\\frac{dN}{dT}$: con $e^{\\beta(\\varepsilon-\\varepsilon_F)}=e^{a/T}$, $a=\\frac{(\\varepsilon-\\varepsilon_F)}{k}$ — «The differentiation can be carried out using **Mathematica**»: \n$$\\frac{d}{dT}\\left[\\frac1{e^{a/T}+1}\\right]=\\left(\\frac a{T^2}\\right)\\frac{e^{a/T}}{\\left(1+e^{a/T}\\right)^2}=\\left(\\frac a{T^2}\\right)\\frac1{2\\left(\\cosh(a/T)+1\\right)}=\\left(\\frac a{T^2}\\right)\\frac1{4\\cosh^2\\left(\\frac{a}{2T}\\right)}$$\n (con la identidad $2\\cosh^2(x)=\\cosh(2x)+1$). Entonces \n$$\\frac{dN}{dT}\\propto g(E_F)\\int_0^{\\infty}dE\\;\\frac{(E-E_F)}{k_BT^2}\\;\\frac1{4\\cosh^2\\left(\\frac{\\beta(E-E_F)}2\\right)}$$\n «This integral vanishes because $(E-E_F)$ is odd around $E_F$ while the cosh() function is even. So, this means that to a very good approximation, the total average of particles $\\bar N$ does not change with the temperature» — el ARGUMENTO DE PARIDAD: lo que el mar pierde debajo de $\\varepsilon_F$ lo gana exactamente encima.',
      },
      {
        title: 'El arranque de C_V y el corte honesto',
        text: '«The change of the average energy with temperature is the heat capacity»: \n$$C_V=\\left(\\frac{\\partial\\mathcal E}{\\partial T}\\right)_{N,V}=\\int_0^{\\infty}dE\\;[E\\,g(E)]\\;\\frac{\\partial}{\\partial T}\\left(\\frac1{e^{\\beta(E-E_F)}+1}\\right)$$\n La aproximación: Taylor de $Eg(E)$ alrededor de $E_F$ — «Since $g(E)\\propto E^{1/2}$, then $E\\,g(E)\\propto E^{3/2}$», así que $\\frac{d}{dE}\\left(AE^{3/2}\\right)=\\frac32AE^{1/2}$: \n$$E\\,g(E)=E_Fg(E_F)+\\tfrac32\\,g(E_F)(E-E_F)$$\n («This is the reason why the second term of the Taylor expansion is $\\frac32g(E_F)$»). Con el cambio $X=\\frac{(E-E_F)}{kT}$: \n$$C_V\\cong\\tfrac32\\,g(E_F)\\,T\\int dx\\;\\frac{x^2}{4\\cosh^2\\left(\\frac x2\\right)}\\qquad\\Rightarrow\\qquad C_V\\cong T\\,g(E_F)$$\n — y AQUÍ TERMINA LA NOTA: la linealidad en $T$ queda establecida, pero la integral NO se evalúa y las constantes ($k_B^2$) no se escriben. Es el corte honesto del profesor: la forma exacta, $C_V=Nk\\frac{\\pi^2}{2}\\frac{T}{T_F}$, llega en las págs. 1–3 y 7–12 de la Nota 27 — las dos notas se estudian como UNA unidad didáctica.',
      },
    ],
  },
  keyResults: [
    { label: 'El espectro de la caja (contorno periódico)', latex: 'k_x=\\frac{2\\pi}{L}n_x\\qquad E_n=\\frac{4\\pi^2\\hbar^2}{2m}\\left(n_x^2+n_y^2+n_z^2\\right)', note: 'Convención k=2πn/L — el conteo por unidad de volumen coincide con la de nodos de la 13p: (L/π)³/8=(L/2π)³.' },
    { label: 'La densidad de estados del gas de Fermi', latex: 'g(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\,\\varepsilon^{1/2}', note: 'Recuadro págs. 2–3 (con g_s=2 incluido) — cotejada con Utermöhle 2018, McQuarrie 1976 y Tong 2012.' },
    { label: 'El conteo de N̄', latex: '\\bar N=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}V\\int_0^{\\infty}\\frac{\\varepsilon^{1/2}d\\varepsilon}{e^{\\beta(\\varepsilon-\\mu)}+1}', note: 'Recuadro pág. 4 — el par maestro de la 25 hecho explícito (con h=2πħ).' },
    { label: 'El escalón a T=0', latex: 'n_{FD}(\\varepsilon)=\\begin{cases}1&\\varepsilon<\\mu\\\\0&\\varepsilon>\\mu\\end{cases}\\qquad\\mu(T=0)=\\varepsilon_F', note: 'El límite de la distribución (págs. 5–7); μ(T=0)=ε_F doble subrayado.' },
    { label: 'La energía de Fermi', latex: '\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}', note: 'Recuadro pág. 8 — con g_s=2: ε_F=ħ²/2m·(3π²N/V)^{2/3}; la misma esfera que ω_D de Debye.' },
    { label: 'El momento y el mar de Fermi', latex: '\\hbar k_F=\\sqrt{2m\\,\\varepsilon_F}\\qquad|\\vec k|\\le k_F:\\ \\text{mar/esfera};\\quad|\\vec k|=k_F:\\ \\text{superficie}', note: 'Los fermiones «localized in momentum space» — el mar vive en k-espacio.' },
    { label: 'La temperatura de Fermi', latex: 'T_F=\\frac{\\varepsilon_F}{k_B}', note: 'Anclas: ε_F 5–10 eV (Cu 7; Ag, Au ≈5) ⇒ T_F~10⁴–10⁵ K — a 300 K el gas ya está degenerado.' },
    { label: 'La energía del gas degenerado', latex: '\\bar E=\\int_0^{\\varepsilon_F}\\varepsilon g(\\varepsilon)d\\varepsilon=\\frac35N\\varepsilon_F', note: 'Energía cinética neta a T=0 — la presión de degeneración; no confundir cero térmico con cero de energía.' },
    { label: 'El arranque de C_V (corte honesto)', latex: '\\frac{dN}{dT}=0\\ (\\text{paridad})\\qquad C_V\\cong\\tfrac32\\,g(E_F)\\,T\\int\\frac{x^2\\,dx}{4\\cosh^2(x/2)}\\;\\Rightarrow\\;C_V\\propto T\\,g(E_F)', note: 'La nota termina en la proporcionalidad: la integral no se evalúa y falta k_B² — la constante exacta (Nk π²/2 · T/T_F) es de la Nota 27.' },
  ],
  hints: [
    {
      id: 'h26-1',
      kind: 'reconocimiento',
      title: 'Las dos convenciones de la caja: nodos contra periódico',
      text: 'La laguna 1 del análisis: la pág. 1 declara la caja con $V=\\infty$ fuera (nodos) pero cuantiza con $k=2\\pi n/L$ (periódicas) — y la Nota 13p usó $k=\\pi n/L$ con el octante. No hay contradicción, pero la coexistencia debe resolverse explícitamente.',
      application: {
        steps: [
          { title: 'Las dos recetas', text: 'Nodos (13p): $k_i=\\pi n_i/L$ con $n_i\\ge1$ — solo el OCTANTE de $n$ positivos (la función de onda se anula en las paredes). Periódica (26): $k_i=2\\pi n_i/L$ con $n_i\\in\\mathbb Z$ — TODO el espacio k (la función se repite de pared a pared).' },
          { title: 'El conteo coincide', text: 'Nodos: densidad de puntos $(L/\\pi)^3$ en el octante — efectivamente $\\frac{(L/\\pi)^3}{8}$ sobre la esfera completa. Periódica: $(L/2\\pi)^3$ en toda la esfera. Y $\\frac{(L/\\pi)^3}{8}=\\frac{L^3}{8\\pi^3}=\\left(\\frac{L}{2\\pi}\\right)^3$ ✓ — la MISMA densidad $V/(8\\pi^3)$ por unidad de volumen k: $g(k)dk=\\frac{V}{2\\pi^2}k^2dk$ en ambas.' },
          { title: 'Por qué es legítimo', text: '$g(\\varepsilon)$ solo usa la densidad de puntos por unidad de volumen — de ahí que ambas convenciones entreguen el MISMO $g(\\varepsilon)\\propto\\varepsilon^{1/2}$ (la 13p cerró $\\Phi(\\varepsilon)$ con nodos; la 26 cierra $g(\\varepsilon)$ con periódicas — mismo resultado, dos etiquetas). El McQuarrie 17.3 (Nota 18a) usa nodos; Tong y Utermöhle, periódicas: la literatura también convive con las dos.' },
        ],
      },
    },
    {
      id: 'h26-2',
      kind: 'tecnica',
      title: 'El paso esférico y el delta reconstruidos (la laguna 2)',
      text: 'La línea esférica de la pág. 2 llega garbled en la transcripción — y es EL paso conceptualmente nuevo: el delta compuesto con el cambio de variable. La reconstrucción limpia:',
      application: {
        steps: [
          { title: 'La parte angular', text: 'El integrando $\\delta(\\varepsilon-\\varepsilon_k)$ solo depende de $|\\vec k|$: $d^3k=k^2\\,dk\\,\\text{sen}\\theta\\,d\\theta\\,d\\varphi$ y $\\int d\\Omega=4\\pi$ — de donde el recuadro intermedio $g(\\varepsilon)=\\frac{2(4\\pi)}{(2\\pi)^3}\\int\\delta(\\varepsilon-\\varepsilon_k)\\,k\\,k^2\\,dk$ (la transcripción funde los factores en su línea garbled).' },
          { title: 'El delta con cambio de variable', text: '$\\varepsilon(k)=\\frac{\\hbar^2k^2}{2m}$ es monótona en $k>0$, con $\\frac{d\\varepsilon}{dk}=\\frac{\\hbar^2}{m}k$: la delta «elige» la raíz $k(\\varepsilon)=\\frac{\\sqrt{2m\\varepsilon}}{\\hbar}$ y aporta su jacobiano — $\\int\\delta(\\varepsilon-\\varepsilon(k))f(k)dk=\\frac{f(k(\\varepsilon))}{d\\varepsilon/dk|_{k(\\varepsilon)}}=f(k(\\varepsilon))\\cdot\\frac{m}{\\hbar^2k(\\varepsilon)}$.' },
          { title: 'El ensamblaje', text: 'Con $f(k)=k^2$: $k^2\\cdot\\frac{m}{\\hbar^2k}=\\frac{m}{\\hbar^2}k=\\frac{m}{\\hbar^2}\\frac{\\sqrt{2m\\varepsilon}}{\\hbar}$ — y $g(\\varepsilon)=\\frac{8\\pi}{8\\pi^3}\\cdot\\frac{\\sqrt2\\,m^{3/2}}{\\hbar^3}\\varepsilon^{1/2}=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$ ✓ el recuadro. Los underbraces del apunte ($\\frac{\\hbar}{\\sqrt{2m\\varepsilon}}=\\frac1k$ y $\\frac{2m\\varepsilon}{\\hbar^2}=k^2$) marcan exactamente estos factores.' },
        ],
      },
    },
    {
      id: 'h26-3',
      kind: 'verificacion',
      title: 'Las tres escrituras de g(ε) y la d-dimensional de Utermöhle',
      text: 'La nota coteja su derivación contra tres fuentes — el patrón nuevo de abrir el curso a referencias. Verificar la equivalencia es un ejercicio de constantes que además entrega la generalización $d$-dimensional (el ejercicio 2 de la orientación).',
      application: {
        steps: [
          { title: 'McQuarrie 1976', text: '$g(\\epsilon)=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}\\epsilon^{1/2}$ con $h=2\\pi\\hbar$: $4\\pi\\frac{(2m)^{3/2}}{(2\\pi\\hbar)^3}=\\frac{4\\pi}{8\\pi^3}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}=\\frac1{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ — y $\\frac1{2\\pi^2}\\cdot2^{3/2}=\\frac{2\\sqrt2}{2\\pi^2}=\\frac{\\sqrt2}{\\pi^2}$ ✓ la escritura del recuadro.' },
          { title: 'Tong 2012', text: '$g(\\epsilon)=\\frac{g_s}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\epsilon^{1/2}$: con $g_s=2$ es $\\frac1{2\\pi^2}(2m/\\hbar^2)^{3/2}$ — idéntica a la de McQuarrie ✓. Las tres fuentes difieren solo en DÓNDE llevan el factor de espín (McQuarrie lo integra en sus constantes; Tong lo escribe explícito).'},
          { title: 'Utermöhle en d dimensiones (complemento)', text: 'Con $g(\\varepsilon)=\\frac{m^{d/2}}{2^{d/2-1}\\pi^{d/2}\\hbar^d\\Gamma(d/2)}\\varepsilon^{(d-2)/2}$: $d=1$ da $g\\propto\\varepsilon^{-1/2}$ (divergente en el fondo) y $d=2$ da $g=\\text{const}$ (la meseta del gas 2D) — con los $\\Gamma(\\frac12)=\\sqrt\\pi$ y $\\Gamma(1)=1$ de la 13pp. El gas 3D con $\\sqrt\\varepsilon$ es solo un miembro de la familia — la firma dimensional del confinamiento.' },
        ],
      },
    },
    {
      id: 'h26-4',
      kind: 'tecnica',
      title: 'El conteo N=∫g dε paso a paso: el despeje de ε_F',
      text: 'El ejercicio 3 de la orientación: completar el conteo del mar y despejar $\\varepsilon_F$ — con la verificación $g_s=2$ y el control dimensional.',
      application: {
        steps: [
          { title: 'La integral', text: 'Con $g(\\epsilon)=\\frac{g_sV}{4\\pi^2}(2m/\\hbar^2)^{3/2}\\epsilon^{1/2}$ (la forma de Tong, que arrastra $g_s$): $\\int_0^{\\epsilon_F}\\epsilon^{1/2}d\\epsilon=\\frac23\\epsilon_F^{3/2}$, así que $N=\\frac{g_sV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\epsilon_F^{3/2}$ — el conteo del mar: todos los estados bajo el corte, llenos.' },
          { title: 'El despeje', text: '$\\epsilon_F^{3/2}=\\frac{6\\pi^2N}{g_sV}\\left(\\frac{\\hbar^2}{2m}\\right)^{3/2}$ ⇒ $\\epsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}$ ✓ el recuadro. Con $g_s=2$: $\\epsilon_F=\\frac{\\hbar^2}{2m}\\left(3\\pi^2\\frac NV\\right)^{2/3}$.' },
          { title: 'Los controles', text: 'Dimensional: $[\\hbar^2/2m]=\\text{J}\\cdot\\text{m}^2$ y $[N/V]^{2/3}=\\text{m}^{-2}$ ⇒ julios ✓. Y estructural: es el MISMO conteo de esfera de $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$ (Nota 24) — con el espín cambiando $6\\pi^2\\to6\\pi^2/g_s$ y la relación $\\varepsilon\\leftrightarrow\\omega$ cambiando la potencia $2/3$.' },
        ],
      },
    },
    {
      id: 'h26-5',
      kind: 'verificacion',
      title: 'Los números del Cu: 7 eV y 8×10⁴ K',
      text: 'El ejercicio 1 de la orientación — el ancla del profesor hecho cálculo. Datos: $\\rho=8.96$ g/cm³, $M=63.5$ g/mol, un electrón de conducción por átomo. La laguna 5 del análisis pide los órdenes de magnitud de $T_F$ que dan contenido físico a «degenerate».',
      application: {
        steps: [
          { title: 'La densidad electrónica', text: '$n=\\frac NV=\\frac{\\rho N_A}{M}=\\frac{8.96}{63.5}\\times6.022\\times10^{23}\\,\\text{cm}^{-3}=8.5\\times10^{22}\\,\\text{cm}^{-3}=8.5\\times10^{28}\\,\\text{m}^{-3}$ — el orden de magnitud del ancla $10^{28}$ del curso (Notas 13p/22).' },
          { title: 'La energía de Fermi', text: '$\\varepsilon_F=\\frac{\\hbar^2}{2m}(3\\pi^2n)^{2/3}$: $3\\pi^2n=2.52\\times10^{30}\\,\\text{m}^{-3}$, $(\\cdot)^{2/3}=1.85\\times10^{20}\\,\\text{m}^{-2}$; con $\\frac{\\hbar^2}{2m}=6.10\\times10^{-39}\\,\\text{J}\\cdot\\text{m}^2$: $\\varepsilon_F=1.13\\times10^{-18}\\,\\text{J}=7.0$ eV ✓ — el «Cu $\\epsilon_F=7$ eV» del profesor, verificado.' },
          { title: 'La temperatura de Fermi', text: '$T_F=\\frac{\\varepsilon_F}{k_B}=\\frac{7.0\\times1.602\\times10^{-19}}{1.381\\times10^{-23}}\\approx8.2\\times10^4$ K — unas 270 veces la temperatura ambiente: a 300 K, $T/T_F\\approx0.004$: el gas electrónico del Cu está degenerado incluso al rojo. Por eso los electrones de conducción no aportan los $\\frac32k_BT$ clásicos: el curso entero de metales vive en el régimen $T\\ll T_F$.' },
        ],
      },
    },
    {
      id: 'h26-6',
      kind: 'interpretacion',
      title: 'El llenado, el mar y la localización en k-espacio',
      text: 'Las tres imágenes de la pág. 8 que traducen el escalón a física — conviene tenerlas precisas porque el examen las pregunta con sus nombres.',
      application: {
        steps: [
          { title: 'El llenado Pauli', text: '«Until we run out of Fermions»: a $T=0$ los electrones ocupan los estados más bajos DISPONIBLES — y «available» significa que ningún estado puede repetirse (Pauli). El resultado es un apilamiento inevitable hacia arriba: la energía del último es $\\varepsilon_F$. SIN Pauli todos caerían al fondo y $\\varepsilon_F=0$ — todo el bloque de metales es la física de esa prohibición.' },
          { title: 'El mar y la superficie', text: 'En k-espacio, los estados llenos forman la esfera $|\\vec k|\\le k_F$ — el «Fermi sea» o «Fermi sphere» — y su borde $|\\vec k|=k_F$ es la «Fermi surface», donde vive el último electrón ($\\hbar k_F=\\sqrt{2m\\varepsilon_F}$). Toda la física de baja temperatura pasa en esa superficie: solo ella está a un paso del vacío.' },
          { title: 'La localización correcta', text: '«The Fermions which occupy the levels are not localized in physical space. But because they occupy a state with a given momentum, they are localized in momentum space» — el electrón de conducción es delocalizado en el cristal (función de onda extendida) pero SU MOMENTO está fijo. Por eso la imagen fructífera del mar es en k-espacio, no en el espacio real — y por eso $g(\\varepsilon_F)$ (estados por unidad de energía en la superficie) es el número que gobierna los metales (Notas 27–28).' },
        ],
      },
    },
    {
      id: 'h26-7',
      kind: 'tecnica',
      title: 'La derivada «de Mathematica», hecha a mano',
      text: 'El ejercicio 5 de la orientación: reproducir la derivada que el profesor delegó al CAS — regla de la cadena y álgebra de cosh, todos los pasos. Es un entrenamiento perfecto de la técnica del curso.',
      application: {
        steps: [
          { title: 'La regla de la cadena', text: 'Con $\\frac1{e^{a/T}+1}$ y $u=a/T$: $\\frac{d}{dT}=-\\frac1{(e^u+1)^2}\\cdot e^u\\cdot\\frac{du}{dT}$ y $\\frac{du}{dT}=-\\frac a{T^2}$, así que $\\frac{d}{dT}=\\left(\\frac a{T^2}\\right)\\frac{e^{a/T}}{(1+e^{a/T})^2}$ ✓ la primera línea del apunte.' },
          { title: 'El álgebra de cosh', text: '$(1+e^u)^2=1+2e^u+e^{2u}=e^u(e^{-u}+2+e^u)=e^u\\left(2\\cosh u+2\\right)=2e^u(\\cosh u+1)$ — de donde $\\frac{e^u}{(1+e^u)^2}=\\frac1{2(\\cosh u+1)}$ ✓ la segunda línea.' },
          { title: 'El cuadrado del cosh', text: 'Con la identidad $2\\cosh^2(x)=\\cosh(2x)+1$ y $x=\\frac u2=\\frac{a}{2T}$: $\\cosh u+1=2\\cosh^2\\left(\\frac{a}{2T}\\right)$, así que \n$$\\frac{d}{dT}\\left[\\frac1{e^{a/T}+1}\\right]=\\left(\\frac a{T^2}\\right)\\frac1{4\\cosh^2\\left(\\frac{a}{2T}\\right)}$$\n ✓ — el kernel cosh²: la «derivada térmica» del escalón de Fermi, un pulso centrado en $E_F$ de ancho $\\sim k_BT$ (con $a=(E-E_F)/k_B$).' },
        ],
      },
    },
    {
      id: 'h26-8',
      kind: 'interpretacion',
      title: 'La paridad: impar × par = integral nula',
      text: 'El argumento que congela $\\bar N$ es una simetría de integrando — el mismo que la Nota 27 reutilizará para matar el primer término del Taylor. Conviene verlo despacio porque es la técnica más «elegante» del bloque.',
      application: {
        steps: [
          { title: 'El integrando', text: 'En $\\frac{dN}{dT}\\propto\\int dE\\,(E-E_F)\\frac1{k_BT^2}\\frac1{4\\cosh^2(\\beta(E-E_F)/2)}$: el factor $(E-E_F)$ es IMPAR alrededor de $E_F$ (cambia de signo al cruzar) y el factor cosh² es PAR (solo depende de $|E-E_F|$).' },
          { title: 'La cancelación pareada', text: 'Cada par de puntos simétricos $E_F\\pm\\delta$ aporta $+\\delta\\cdot w(\\delta)$ y $-\\delta\\cdot w(\\delta)$ — se cancelan PAREADOS. La integral entera vale cero sin calcular nada: «This integral vanishes because $(E-E_F)$ is odd around $E_F$ while the cosh() function is even».' },
          { title: 'La lectura física', text: 'Al calentar, los estados justo DEBAJO de $\\varepsilon_F$ se vacían y los justo ENCIMA se llenan — en cantidades exactamente iguales (el kernel es simétrico): el número total no cambia, solo se redistribuye la frontera. Por eso $\\bar N$ es constante a esta aproximación — y por eso el único sobreviviente del Taylor de $C_V$ es el término de primer orden ($\\frac32g(E_F)(E-E_F)$): impar contra impar ya no se cancela.' },
        ],
      },
    },
    {
      id: 'h26-9',
      kind: 'verificacion',
      title: 'El corte honesto: qué le falta a C_V ∝ T·g(E_F)',
      text: 'La nota TERMINA en la proporcionalidad — y la laguna 7 del análisis pide presentar 26 y 27 como una unidad: aproximación aquí, constantes exactas allá. Tener claro qué falta es tan importante como lo que está.',
      application: {
        steps: [
          { title: 'Lo que falta', text: 'Dos cosas: el factor $k_B^2$ (el apunte trabaja con $a=(E-E_F)/k$ y pierde las constantes al pasar a $X$) y la evaluación de $\\int\\frac{x^2dx}{4\\cosh^2(x/2)}$ — una integral de la misma familia $\\zeta(2)=\\pi^2/6$ que la 27 demostrará en su «Proof» en rojo.' },
          { title: 'Lo que la 27 hará', text: 'La ruta exacta de la 27 («A more accurate evaluation of the integrals»): escribir $N/V$ y $U/V$ como integrales de Fermi $f_n(z)$, expandirlas en el límite $\\beta\\mu\\gg1$ (la expansión de Sommerfeld — sin nombre en la nota), eliminar $\\mu$ con $N$ fijo, y derivar: el resultado es $C_V=Nk\\frac{\\pi^2}{2}\\frac{T}{T_F}$.' },
          { title: 'El control de escala', text: 'Antes del cierre exacto, el orden de magnitud ya está asegurado: $C_V\\sim g(\\varepsilon_F)k_B^2T$ con $g(\\varepsilon_F)=\\frac32\\frac NV\\frac1{\\varepsilon_F}$ da $C_V\\sim Nk_B\\frac{k_BT}{\\varepsilon_F}=Nk_B\\frac{T}{T_F}$ — SOLO la fracción $\\sim T/T_F$ de los electrones contribuye, cada uno con $\\sim k_BT$: por eso el electrón libre aporta tan poco a 300 K (el puzzle histórico que los metales planteaban a la física clásica).' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e26-1', q: 'Derive la densidad de estados $g(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$ del gas de Fermi 3D desde la definición $g(\\varepsilon)=\\frac1{V_3}\\sum_k\\delta(\\varepsilon-\\varepsilon_k)$, incluyendo la parte angular y el cambio de variable del delta.', hintIndex: 1 },
    { id: 'e26-2', q: 'Explique la diferencia entre la convención de contorno de la Nota 13p ($k=\\pi n/L$, octante) y la de esta nota ($k=2\\pi n/L$, red completa), y muestre que ambas entregan la misma densidad de estados por unidad de volumen.', hintIndex: 0 },
    { id: 'e26-3', q: 'A $T=0$, complete el conteo $N=\\int_0^{\\varepsilon_F}g(\\varepsilon)d\\varepsilon$ paso a paso y despeje $\\varepsilon_F$; verifique que con $g_s=2$ se recupera $\\varepsilon_F=\\frac{\\hbar^2}{2m}(3\\pi^2N/V)^{2/3}$.', hintIndex: 3 },
    { id: 'e26-4', q: 'Calcule $\\varepsilon_F$ y $T_F$ para el cobre ($\\rho=8.96$ g/cm³, $M=63.5$ g/mol, un electrón por átomo) y verifique el ancla $\\varepsilon_F\\approx7$ eV del profesor; concluya sobre el grado de degeneración a temperatura ambiente.', hintIndex: 4 },
    { id: 'e26-5', q: 'Reproduzca a mano la derivada $\\frac{d}{dT}\\left[\\frac1{e^{a/T}+1}\\right]=\\left(\\frac a{T^2}\\right)\\frac1{4\\cosh^2(a/2T)}$ y use el argumento de paridad para mostrar que $\\bar N$ no cambia con $T$ a esta aproximación.', hintIndex: 6 },
    { id: 'e26-6', q: 'Establezca la linealidad $C_V\\propto T\\,g(\\varepsilon_F)$ con el Taylor de $Eg(E)$ alrededor de $E_F$ (indicando por qué el segundo coeficiente es $\\frac32g(\\varepsilon_F)$) y enuncie qué queda pendiente para la forma exacta (→ Nota 27).', hintIndex: 8 },
  ],
  commonMistakes: [
    'Mezclar las convenciones de contorno: $k=\\pi n/L$ (nodos, octante, la 13p) contra $k=2\\pi n/L$ (periódica, red completa, esta nota) — no se eligen a la carta dentro de un mismo conteo; por unidad de volumen ambas dan lo mismo, pero cruzarlas dentro de un cálculo rompe los factores.',
    'Perder o duplicar el $g_s=2$: las tres escrituras de $g(\\varepsilon)$ (recuadro propio, McQuarrie, Tong) difieren en dónde llevan el espín — el recuadro de la nota ya lo incluye.',
    'Absolutizar $\\mu=\\varepsilon_F$: la igualdad es a $T=0$; a $T$ finita $\\mu$ cae como $\\varepsilon_F[1-\\frac{\\pi^2}{12}(kT/\\varepsilon_F)^2]$ (la corrección que la Nota 27 trae) — y «$\\mu$ independiente de $T$» (pág. 9) es una aproximación a primer orden, no un teorema.',
    'Creer que a $T=0$ los electrones no tienen energía: el mar de Fermi tiene $\\bar E=\\frac35N\\varepsilon_F$ — energía cinética forzada por Pauli (la presión de degeneración). Cero térmico no es cero de energía.',
    'Usar $g(\\varepsilon)$ donde va $g(\\varepsilon_F)$: la aproximación $g\\simeq g(\\varepsilon_F)$ está justificada porque a $T\\ll T_F$ solo cambia la VECINDAD de $\\varepsilon_F$ — no es una sustitución general.',
    'Completar el $C_V\\cong T\\,g(E_F)$ con constantes «de memoria»: la nota deja la integral sin evaluar y sin $k_B^2$ — la constante exacta $Nk\\frac{\\pi^2}{2}\\frac{T}{T_F}$ pertenece a la Nota 27 (las dos notas son una unidad: estimación aquí, cierre riguroso allí).',
  ],
  prerequisites: ['sm-25', 'sm-18', 'sm-13p', 'sm-13pp'],
}
