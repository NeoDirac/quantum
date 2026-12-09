// ════════════════════════════════════════════════════════════════════════════
// NOTA 30p — SCHWARTZ (HARVARD 2019) LECTURE 12: BOSE-EINSTEIN CONDENSATION
// (clase completa — Lote 3)
// ════════════════════════════════════════════════════════════════════════════
// Base: material de REFERENCIA entregado por el profesor junto con la Nota 30 —
// la Lecture 12 «Bose-Einstein Condensation» del curso Statistical Mechanics
// (Spring 2019) de Matthew Schwartz (Harvard), impreso (9 págs., numeración de
// ecuaciones (1)–(33), figuras 1–6, secciones 1–4). Analizada en
// statistical-knowledge/notes/NOTA_30P.md y transcrita en transcripts/
// TRANS-L3-N30P.md. Cabecera validada contra NOTES_INDEX.md. NO es manuscrito
// del profesor: se trata como fuente impresa respaldada por él (tercera fuente
// externa del curso: McQuarrie 18a/18p, Schwartz 30p).
//
// Discrepancia documentada (sin invención): la pág. 8 de la Nota 30 anuncia
// como anexo la Nobel Lecture de E. Cornell (2002) — ese documento NO fue
// entregado; el anexo recibido es esta lecture de Schwartz.
//
// Fidelidad: las ecuaciones se citan con la numeración de la lecture. Erratas
// del DOCUMENTO FUENTE (verificadas contra el impreso, documentadas sin
// propagar): la Ec. (8) con exponente (N−1) donde va (N+1) — la suma tiene
// N+1 términos y la Ec. (10) lo confirma; la grafía «Weimann» por Wieman (dos
// veces); y la agrupación intermedia de la Ec. (30) transcrita como
// (mk_BT/8ħ²π)^{3/2}V, inconsistente por un factor 8 con las Ecs. (28) y (31)
// (ambas verificadas): la forma coherente es (mk_BT/2πħ²)^{3/2}V — se muestra
// la cadena consistente y se documenta el desliz de transcripción.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLesson } from '../types'

export const LESSON_30P: SmLesson = {
  id: 'sm-30p',
  nota: 'Nota 30p',
  originalTitle: "Schwartz (Harvard 2019) Lecture 12 — Bose-Einstein Condensation",
  lote: 3,
  order: 24,
  title: "Material de referencia: la BEC según Schwartz (Harvard)",
  tagline: "El modelo de dos estados, el contraste MB binomial vs BE canónico exacto, T_c desde el octante y el experimento JILA del rubidio — la tercera fuente impresa del curso.",
  difficulty: 2,
  pages: 9,
  figure: 'statistics',
  vignette:
    'Esta clase es de naturaleza distinta al resto del lote: no es apunte manuscrito del profesor sino TEXTO DE CURSO impreso que él entregó junto con la Nota 30 — la Lecture 12 «Bose-Einstein Condensation» del curso de Statistical Mechanics de Matthew Schwartz (Harvard, Spring 2019). Es la tercera fuente externa del curso (tras los capítulos 17 y 18 de McQuarrie), y una discrepancia queda documentada: la pág. 8 de la Nota 30 anunciaba como anexo la Nobel Lecture de Cornell (2002) — ese documento no llegó; el recibido es este. El valor pedagógico es el contraste de rutas: donde el profesor va por los polilogaritmos $g_n(z)$, Schwartz va por un modelo mínimo resoluble EXACTO — y ambas rutas llegan al MISMO $T_c$ y a la MISMA fracción $1-\\left(\\frac T{T_c}\\right)^{3/2}$.\n\nLa lecture abre con la pregunta que la hace única: ¿por qué la condensación es SORPRENDENTE? Con estadística Maxwell-Boltzmann, $n_i\\sim e^{-\\varepsilon_i/k_BT}$ es plano para $\\varepsilon_i\\ll k_BT$: para poner la mitad de las partículas en el estado fundamental haría falta $k_BT<\\varepsilon_1$. «The amazing thing is that with Bose-Einstein statistics this isn\u2019t true». La demostración: el modelo de DOS estados ($\\varepsilon_0=0$, $\\varepsilon_1=\\varepsilon$) resuelto exacto en el canónico — MB con probabilidades binomiales (Ec. 7), BE con solo $N+1$ microestados (Ecs. 8–10) — y el asombro cuantificado: a $k_BT=\\frac N{10}\\varepsilon\\gg\\varepsilon$, BE mantiene ~90% de las partículas en el fundamental donde MB solo da 52%. Después, el mismo puente metodológico del curso: el canónico es intratable con infinitos estados — «much easier … with $\\mu$ instead of $N$» — y el gran canónico entrega la ecuación puente $e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$ (Ec. 15), que ES el $z=1-\\frac1N$ de la Nota 30.\n\nLa ruta analítica recicla el octante de las Notas 13p/22/24: $g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$ (Ec. 26, con la convención $\\frac\\pi Ln$ — distinta de la $\\frac{2\\pi}Ln$ del profesor, misma física), y la advertencia clave — «This is a little too quick, however»: el fundamental va fuera de la integral, exactamente la lección de la pág. 6 de la Nota 30. El resultado: $\\langle N_{excited}\\rangle=\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}\\zeta_{3/2}$ (Ec. 28) con el MISMO $\\zeta(3/2)\\approx2{.}61$, y de ahí $T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}=3{.}31\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}$ (Ec. 31) — numéricamente idéntica a la fórmula del profesor. El cierre es experimental: JILA 1995, átomos de ⁸⁷Rb enfriados con MOTs hasta $T_c\\approx170$ nK, la detección por tiempo de vuelo (100 ms, la Fig. 6 con las tres distribuciones de velocidades), los laboratorios de Harvard (Greiner y sus retículos ópticos, Hau y su luz frenada a 17 m/s) y los puentes hacia superfluidos y superconductores — con el matiz que la Nota 31 pondrá: «BEC is not a superfluid».',
  setup: [
    'La naturaleza del documento: notas de curso impresas (ecuaciones numeradas (1)–(33), figuras 1–6, secciones 1–4) — la Lecture 12 del Schwartz de Harvard, material de APOYO del profesor. Se estudia como referencia que respalda el bloque BEC: la misma física de las Notas 29–31 por otra ruta.',
    'La definición operativa (§1): «Bose-Einstein condensation is a quantum phenomenon in Bose gases in which a large number of bosons simultaneously occupy the ground state» — predicha en 1924–25 (Bose) y descubierta experimentalmente 70 años después (Cornell, Wieman y Ketterle, 1995; Nobel 2001 — el documento escribe «Weimann», grafía del fuente verificada).',
    'El argumento del «first thought» (§1): con MB, $n_i\\sim e^{-\\varepsilon_i/k_BT}$ es plano para $\\varepsilon_i\\ll k_BT$ — con 100 estados bajo $k_BT$, todos igualmente poblados; para poner la MITAD de las partículas en el fundamental haría falta $k_BT<\\varepsilon_1$. «This argument is correct, and we\u2019ll flesh it out more in a moment. The amazing thing is that with Bose-Einstein statistics this isn\u2019t true».',
    'El modelo de dos estados (§2): $N$ partículas con solo DOS niveles, $\\varepsilon_0=0$ y $\\varepsilon_1=\\varepsilon$ — «Because there are only two states, we can study this system in the canonical ensemble for both Maxwell-Boltzmann statistics and Bose-Einstein statistics». Las energías se listan RELATIVAS al fundamental («setting the ground state energy to zero… no effect on the physics»).',
    'El caso de una partícula (para cualquier estadística): $Z_1=1+e^{-\\beta\\varepsilon}$ (Ec. 1) y $P_{ground}=\\frac1{Z_1}$ (Ec. 2).',
    'MB con N partículas (§2): $Z_N^{MB}=\\frac1{N!}(Z_1)^N$ (Ec. 3) — probabilidades binomiales $\\binom Nk e^{-k\\beta\\varepsilon}$, la suma de control $\\sum_kP_k=1$ (Ec. 5) y el promedio ponderado (Ec. 6).',
    'BE con N partículas: SOLO hay $N+1$ microestados (m partículas en el fundamental, $N-m$ en el excitado) — la función de partición es una serie geométrica (Ec. 8) y el promedio (Ecs. 9–10).',
    'El gran canónico (§3): $\\langle n_i\\rangle=\\frac1{e^{\\beta(\\varepsilon_i-\\mu)}-1}$ (Ec. 13), con $\\mu<0$ SIEMPRE — «μ will always be lower then [than] all the energies» (grafía del fuente); para el fundamental ($\\varepsilon_0=0$): $\\langle N_{ground}\\rangle=\\frac1{e^{-\\beta\\mu}-1}$ (Ec. 14) y su inversa $e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$ (Ec. 15).',
    'La caja de §3.1 (con la convención de paredes): $\\vec k_n=\\frac\\pi L\\vec n$ «just like for photons or phonons» — una línea de higiene: el profesor usa $k=\\frac{2\\pi}Ln$ en las Notas 26/29; ambas convenciones cuentan los mismos estados (caja de lado $L$ con paredes contra caja periódica de lado $2L$). El gap: $\\varepsilon_1=\\frac{\\hbar^2\\pi^2}{2mL^2}$ (Ec. 18) y $\\varepsilon_n=\\varepsilon_1n^2$ (Ec. 19).',
    'El ancla numérica compartida: $\\zeta_{3/2}=\\zeta\\left(\\frac32\\right)\\approx2{.}61$ — el mismo número que el $2{.}612$ de la Nota 30 (aquí redondeado; unificar al citar). Y la marca de honestidad metodológica de Schwartz que el profesor también practica: «This is a little too quick, however» (el paso suma$\\to$integral), «To do the sum, I used Mathematica» (la Ec. 7), y el $T_c$ del modelo de 2 estados «is not at a precise temperature».',
  ],
  derivation: {
    intro:
      'La lecture construye la condensación en cuatro movimientos: (1) el modelo mínimo de dos estados resuelto EXACTO en el canónico — MB binomial contra BE geométrico, con el asombro cuantificado (90% contra 52%); (2) el puente al gran canónico — la Ec. (15), idéntica al $z=1-\\frac1N$ de la Nota 30, y la frontera $\\mu\\le\\varepsilon_0$ que hace único al fundamental; (3) la ruta analítica — octante, DOS, la advertencia del fundamental aparte y la saturación de los excitados que define $T_c$ (Ecs. 28–31, la misma fórmula del profesor); y (4) la evidencia experimental — JILA, la detección por tiempo de vuelo, los laboratorios de Harvard y los puentes hacia superfluidos y superconductores.',
    steps: [
      {
        title: 'La pregunta sorpresa: ¿por qué la condensación es asombrosa?',
        text: 'El primer pensamiento de cualquiera (Schwartz lo dramatiza: «Your first thought might be, of course a lot of bosons are in the ground state! … This is a good thought, and I\u2019m glad you had it»): sin exclusión de Pauli, los bosones caen al fundamental. Pero con MB la ocupación $n_i\\sim e^{-\\varepsilon_i/k_BT}$ es PLANA en $\\varepsilon_i\\ll k_BT$: si hay 100 estados bajo $k_BT$, todos quedan igualmente poblados y el fundamental no es especial — para poner la mitad del gas ahí haría falta enfriar hasta $k_BT<\\varepsilon_1$. El programa de la lecture: mostrar que la estadística Bose rompe ese argumento — primero en un modelo resoluble, después en general.',
      },
      {
        title: 'Una partícula, dos estados',
        text: 'El caso base (Ecs. 1–2): con una sola partícula no hay estadística que valga — $Z_1=\\sum_ke^{-\\beta\\mathcal E_k}=1+e^{-\\beta\\varepsilon}$ y\n$$P_{ground}=\\frac{e^{-\\beta\\varepsilon_0}}{Z_1}=\\frac1{Z_1}=\\frac1{1+e^{-\\beta\\varepsilon}}$$\nLa fracción esperada en el fundamental es $\\frac{\\langle N_{ground}\\rangle}N=\\frac1{1+e^{-\\beta\\varepsilon}}$ — a alta temperatura, $\\frac12$: un estado u otro, sin preferencia.',
      },
      {
        title: 'N partículas MB: la binomial',
        text: 'Con MB las probabilidades son independientes: $Z_N^{MB}=\\frac1{N!}(Z_1)^N$ (Ec. 3; el $N!$ por partículas idénticas). Los $2^N$ microestados se agrupan por número de excitadas $k$: $\\binom Nk$ estados con $e^{-k\\beta\\varepsilon}$ — la suma de control de la Ec. (5) verifica $\\sum_kP_k=1$. El promedio del fundamental (Ec. 6) pesa cada término por su ocupación, y la suma (que Schwartz hizo con Mathematica) da el resultado cerrado\n$$\\langle N_{ground}^{MB}\\rangle=\\frac N{1+e^{-\\beta\\varepsilon}}\\tag{7}$$\nA alta temperatura ($\\beta\\to0$): $\\frac N2$ — el MB nunca hace nada especial con el fundamental.',
      },
      {
        title: 'N partículas BE: solo N+1 microestados',
        text: 'Con estadística Bose el conteo cambia radicalmente: un microestado queda especificado por CUÁNTAS partículas están en cada nivel (m en el fundamental, N−m en el excitado) — solo $N+1$ configuraciones. La función de partición es una serie geométrica:\n$$Z_N^{BE}=1+e^{-\\beta\\varepsilon}+e^{-2\\beta\\varepsilon}+\\cdots+e^{-N\\beta\\varepsilon}=\\frac{1-e^{-(N+1)\\beta\\varepsilon}}{1-e^{-\\beta\\varepsilon}}\\tag{8}$$\n— CON el exponente $(N+1)$ del numerador: la Ec. (8) del impreso dice $(N-1)$, errata del documento fuente verificada contra el PDF (la suma tiene $N+1$ términos y la Ec. (10) usa el $(N+1)$). El promedio (Ec. 9: cada término pesado por su ocupación del fundamental) da\n$$\\langle N_{ground}^{BE}\\rangle=\\frac1{e^{-\\beta\\varepsilon}-1}+\\frac{N+1}{1-e^{-(N+1)\\beta\\varepsilon}}\\tag{10}$$\n— un resultado cerrado EXACTO para cualquier $N$ y $T$.',
      },
      {
        title: 'El asombro cuantificado: 90% contra 52%',
        text: 'Las Figs. 1–2 grafican las Ecs. (7) y (10) para $N=100$: con MB hay que enfriar mucho para llenar el fundamental; con BE, «a significant fraction of the particles are in the ground state even well above the temperature $k_BT=\\varepsilon$». El número que hay que recordar: a $k_BT=\\frac N{10}\\varepsilon\\gg\\varepsilon$, BE mantiene ~90% de las partículas en el fundamental donde MB solo da 52% — «This demonstrates Bose-Einstein condensation». La moraleja de extrañeza del texto: «for $N=10$ million, with a temperature 1 million times the excited state energy, 90% of the atoms are in the ground state».',
      },
      {
        title: 'Los dos límites y el T_c del modelo',
        text: 'Las expansiones de la Ec. (10) en sus dos regímenes (solo hay dos números adimensionales: $\\frac{k_BT}\\varepsilon$ y $N$):\n$$\\frac{\\langle N_{ground}^{BE}\\rangle}N=\\frac12+\\frac{N\\varepsilon}{12k_BT}+\\cdots\\qquad\\left(\\frac{k_BT}\\varepsilon\\gg N\\right)\\tag{11}$$\n$$\\frac{\\langle N_{ground}^{BE}\\rangle}N=1-\\frac{k_BT}{N\\varepsilon}+\\cdots\\qquad\\left(N\\gg\\frac{k_BT}\\varepsilon\\gg1\\right)\\tag{12}$$\nEl cruce de ambos regímenes ocurre entre $k_BT=\\frac{N\\varepsilon}6$ y $k_BT=N\\varepsilon$: un $T_c\\sim\\frac{N\\varepsilon}{6k_B}\\sim\\frac{N\\varepsilon}{k_B}$ — «indicating the onset of Bose-Einstein condensation», con la advertencia honesta: en el modelo de 2 estados el crossover no es una temperatura precisa («$T_c$ will become precise when we consider a realistic system with a large number of states in the next section»).',
      },
      {
        title: 'El puente metodológico: al gran canónico',
        text: 'El modelo de 2 estados «is not a realistic approximation to any physical system», y con infinitos estados el canónico exige contar las asignaciones de N partículas — intratable. La decisión estratégica de la lecture: «It turns out to be much easier to compute the general case using the grand-canonical ensemble with $\\mu$ instead of $N$» — exactamente la misma decisión del curso del profesor (Notas 17, 23 y 25). El cambio de caballo: fijar $T$ y $\\mu$, y que $N$ salga del conteo $N=\\sum_i\\langle n_i\\rangle$.',
      },
      {
        title: 'El fundamental es especial: μ ≤ ε₀ y la Ec. (15)',
        text: 'En el gran canónico (Ec. 13) el fundamental ($\\varepsilon_0=0$) tiene $\\langle N_{ground}\\rangle=\\frac1{e^{-\\beta\\mu}-1}$ (Ec. 14) — que diverge cuando $\\mu\\to0^-$. La inversa (Ec. 15):\n$$e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$$\n— EXACTAMENTE el $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ de la Nota 30 pág. 7 (con $z=e^{\\beta\\mu}$): las dos rutas escriben la misma física. Y la frontera: para que un estado EXCITADO se llenara haría falta $\\mu\\approx\\varepsilon_i$, pero $\\mu\\le\\varepsilon_0=0$ siempre — «condensation cannot happen in any excited state. The ground state is special»: solo el fundamental puede condensarse.',
      },
      {
        title: 'El numérico exacto y el colapso N^{2/3}',
        text: 'La Ec. (20) resuelve $N$ dado $\\langle N_{ground}\\rangle$ y $T$, con el espectro $\\varepsilon_n=\\varepsilon_1n^2$: el ejemplo del texto — $\\langle N_{ground}\\rangle=80$ y $T=10\\frac{\\varepsilon_1}{k_B}$ dan $N=167{.}5$: con 167.5 partículas a esa temperatura, 80 están en el fundamental. Para MB, la versión de integral da $\\frac{\\langle N_{ground}^{MB}\\rangle}N\\approx\\left(\\frac{4\\varepsilon_1}{\\pi k_BT}\\right)^{3/2}$ (Ec. 21). El hallazgo numérico de la Fig. 4: al graficar contra la variable re-escalada $\\frac{k_BT}{N^{2/3}\\varepsilon_1}$, las curvas de distintos $N$ COLAPSAN — la huella numérica del escalamiento $T_c\\propto n^{2/3}$ que la ruta analítica confirmará.',
      },
      {
        title: 'La ruta analítica: octante, DOS y la advertencia',
        text: 'El paso suma$\\to$integral recicla el octante del curso: $\\sum_{\\vec n}\\to\\frac18\\int_0^\\infty4\\pi n^2dn$ (Ec. 22 — «the $\\frac18$ comes from $\\vec n$ being a vector of whole numbers, as in the phonon or photon case»: las Notas 13p, 22 y 24), con $\\varepsilon=\\varepsilon_1n^2$ (Ec. 23) y $d\\varepsilon=2\\varepsilon_1n\\,dn$: el conteo se vuelve $\\frac\\pi{4\\varepsilon_1^{3/2}}\\int\\sqrt\\varepsilon\\,d\\varepsilon$, es decir el DOS\n$$g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon\\tag{26}$$\nY aquí la advertencia clave — «This is a little too quick, however… converting a sum to an integral can only be justified if we do not care at all about the discreteness. For Bose-Einstein condensation we DO care about the discreteness: the ground state is qualitatively different» —: integral para TODOS menos el fundamental, que va aparte. La misma lección técnica de la pág. 6 de la Nota 30.',
      },
      {
        title: 'La saturación de los excitados y T_c (Ecs. 28–31)',
        text: 'Como $e^{-\\beta\\mu}\\approx1$ cuando $\\langle N_{ground}\\rangle\\gtrsim1$, para los estados excitados se puede poner $\\mu=0$: la Ec. (27) se evalúa con la integral de Bose a $\\mu=0$ (la misma estructura de $g_{3/2}(1)$ de la Nota 30):\n$$\\langle N_{excited}\\rangle=\\frac\\pi{4\\varepsilon_1^{3/2}}\\int_0^\\infty d\\varepsilon\\,\\frac{\\sqrt\\varepsilon}{e^{\\beta\\varepsilon}-1}=\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}\\zeta_{3/2}\\tag{28}$$\ncon $\\zeta_{3/2}\\approx2{.}61$ — el MISMO $\\zeta(3/2)=2{.}612$ de la Nota 30. La aproximación se rompe cuando la integral satura: $\\langle N_{excited}\\rangle>N$ no puede cumplirse (Ec. 29), y el borde define la temperatura crítica (Ec. 30):\n$$N=\\zeta_{3/2}\\left(\\frac{\\pi k_BT_c}{4\\varepsilon_1}\\right)^{3/2}=\\zeta_{3/2}\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}V\\qquad\\Rightarrow\\qquad T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}=3{.}31\\,\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}\\tag{31}$$\n— donde el paso intermedio usa $\\varepsilon_1=\\frac{\\hbar^2\\pi^2}{2mL^2}$ con $V=L^3$; la agrupación $\\left(\\frac{mk_BT_c}{8\\hbar^2\\pi}\\right)^{3/2}V$ que aparece en la transcripción de la Ec. (30) es un desliz de lectura — por un factor 8 es inconsistente con las Ecs. (28) y (31), ambas verificadas; la forma coherente es $\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}V$, numéricamente idéntica a la fórmula del profesor: $\\frac{4\\varepsilon_1}{\\pi k_B}=\\frac{2\\pi\\hbar^2}{mk_BL^2}$ y $(N/V)^{2/3}$ recoge el $L^2$.',
      },
      {
        title: 'La fracción, la evidencia y los puentes (§4)',
        text: 'De la Ec. (28) con la definición (30): $\\frac{N_{excited}}N=\\left(\\frac T{T_c}\\right)^{3/2}$ (Ec. 32), y por lo tanto\n$$\\frac{\\langle N_{ground}\\rangle}N=\\frac{N-\\langle N_{excited}\\rangle}N=1-\\left(\\frac T{T_c}\\right)^{3/2}\\tag{33}$$\n— la MISMA fracción de la Nota 30 pág. 7, y la Fig. 5 la compara con el numérico exacto para $N=10^2,10^3,10^4$: «good agreement». Después, la evidencia: JILA 1995 — hidrógeno era el candidato natural pero «lasers weren\u2019t available… for cooling hydrogen», así que Cornell, Wieman y Ketterle usaron ⁸⁷Rb («a convenient set of energy levels»), MOTs + enfriamiento láser + evaporativo, ~2000 átomos, $T_c\\approx170$ nK — «in excellent agreement with the general formula». La detección: los átomos del fundamental son más lentos; tras quitar la trampa se dispersan menos, y la fotografía a $t=100$ ms muestra el pico (Fig. 6: ~200 nK suave, ~100 nK pico emergente, ~0 nK pico dominante; escala 0.2 mm). Los puentes de Harvard: Greiner (retículo óptico de Rb — «essentially choosing whatever Hamiltonian he wants», hacia computación cuántica) y Hau (1999, BEC de sodio: luz frenada a 17 m/s y luego detenida). Y el cierre de la lecture: superfluidos (⁴He «forms a Bose-Einstein condensate called a superfluid», viscosidad cero; ³He fermiónico que se aparea en bosones) y superconductores (pares de Cooper que se condensan — «much like superfluids with charged bosons instead of neutral ones») — la equiparación heurística que la Nota 31 matizará: «BEC is not a superfluid» (la superfluidez exige interacciones, por débiles que sean).',
      },
    ],
  },
  keyResults: [
    { label: 'MB en el modelo de 2 estados', latex: '\\langle N_{ground}^{MB}\\rangle=\\frac N{1+e^{-\\beta\\varepsilon}}', note: 'Ec. (7) — la suma binomial (con Mathematica, confiesa Schwartz); a alta T → N/2.' },
    { label: 'BE en el modelo de 2 estados', latex: 'Z_N^{BE}=\\sum_{m=0}^{N}e^{-m\\beta\\varepsilon}=\\frac{1-e^{-(N+1)\\beta\\varepsilon}}{1-e^{-\\beta\\varepsilon}}', note: 'Ec. (8) — con el (N+1) CORREGIDO: el impreso dice (N−1), errata del fuente verificada; solo N+1 microestados.' },
    { label: 'El promedio exacto BE', latex: '\\langle N_{ground}^{BE}\\rangle=\\frac1{e^{-\\beta\\varepsilon}-1}+\\frac{N+1}{1-e^{-(N+1)\\beta\\varepsilon}}', note: 'Ec. (10) — exacto para cualquier N y T; sus límites son las Ecs. (11)–(12).' },
    { label: 'La ecuación puente', latex: 'e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1\\;\\Longleftrightarrow\\;z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N', note: 'Ec. (15) de Schwartz ≡ Nota 30 pág. 7: las dos rutas, la misma física.' },
    { label: 'Los excitados saturados', latex: '\\langle N_{excited}\\rangle=\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}\\zeta_{3/2}', note: 'Ec. (28), con μ=0 — el MISMO ζ(3/2)≈2.61 de la Nota 30: el techo de los estados excitados.' },
    { label: 'La temperatura crítica', latex: 'T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}=3{.}31\\,\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}', note: 'Ec. (31) — numéricamente idéntica a la fórmula del profesor (Nota 30 pág. 5): dos rutas, un resultado.' },
    { label: 'La fracción de condensado', latex: '\\frac{\\langle N_{ground}\\rangle}N=1-\\left(\\frac T{T_c}\\right)^{3/2}', note: 'Ec. (33) ≡ Nota 30 pág. 7; la Fig. 5 la verifica contra el numérico exacto (N=10², 10³, 10⁴).' },
    { label: 'El T_c del modelo de 2 estados', latex: 'T_c\\sim\\frac{N\\varepsilon}{6k_B}\\sim\\frac{N\\varepsilon}{k_B}', note: 'El crossover de las Ecs. (11)–(12) — impreciso en 2 estados; exacto en el sistema real de §3.' },
  ],
  hints: [
    {
      id: 'h30p-1',
      kind: 'reconocimiento',
      title: 'Qué clase de documento es este — y qué aporta al curso',
      text: 'La primera pregunta es de procedencia: esto NO es manuscrito del profesor. Es la Lecture 12 de Schwartz (Harvard 2019) que él entregó impresa junto con la Nota 30 — la tercera fuente externa del curso. Saber qué papel cumple evita estudiarlo como si sustituyera a las notas.',
      application: {
        steps: [
          { title: 'Su papel', text: 'Respaldo impreso del bloque BEC: el MISMO $T_c$, la MISMA fracción $1-\\left(\\frac T{T_c}\\right)^{3/2}$ y la MISMA relación $z=1-\\frac1N$ que las Notas 29–31 construyen con polilogaritmos — aquí por el modelo de 2 estados y el numérico.' },
          { title: 'La discrepancia documentada', text: 'La pág. 8 de la Nota 30 anuncia como anexo la Nobel Lecture de Cornell (2002) — ese documento NO fue entregado; el anexo recibido es este Schwartz. La discrepancia queda registrada (¿cambio de anexo? ¿falta de escaneo?) sin inventar resolución.' },
          { title: 'Las convenciones que difieren', text: 'La caja: Schwartz usa $k=\\frac\\pi Ln$ (paredes, octante) y el profesor $k=\\frac{2\\pi}Ln$ (periódica, esfera completa) — misma física, cajas de lado $L$ contra $2L$. La zeta: «ζ_{3/2}≈2.61» aquí contra el «2.612» de la Nota 30: el mismo número con precisión distinta.' },
        ],
      },
    },
    {
      id: 'h30p-2',
      kind: 'planteamiento',
      title: 'El modelo de dos estados: por qué el canónico SÍ alcanza aquí',
      text: 'El curso entero usa el gran canónico «porque el canónico es intratable» — pero este modelo se resuelve EXACTO en el canónico. Entender por qué es la llave: el número de microestados es finito y pequeño.',
      application: {
        steps: [
          { title: 'Cuenta los microestados', text: 'MB: cada partícula elige nivel independientemente — $2^N$ microestados (agrupados en $\\binom Nk$ por energía). BE: un microestado queda fijado por CUÁNTAS están arriba (m en el fundamental) — solo $N+1$.' },
          { title: 'Por qué BE es más fácil', text: 'Con $N+1$ microestados, la función de partición es una serie geométrica de $N+1$ términos con forma cerrada (Ec. 8) — el canónico es trivial. El precio: el modelo no representa ningún sistema real (2 niveles no es un gas).' },
          { title: 'La lección de alcance', text: 'El modelo de 2 estados demuestra el MECANISMO (la acumulación bosónica en el fundamental) pero su $T_c$ es un crossover difuso; la transición precisa exige el sistema real con muchos estados — §3. El profesor enseña lo mismo con el nivel 0 fuera de la integral (Nota 30).' },
        ],
      },
    },
    {
      id: 'h30p-3',
      kind: 'tecnica',
      title: 'La suma binomial de la Ec. (7) — sin Mathematica',
        text: 'Schwartz confiesa: «To do the sum, I used Mathematica, but you can do it by hand without too much work». La versión a mano usa el truco de derivar del propio curso (Nota 14p: $p\\frac\\partial{\\partial p}$ para promedios binomiales) — la herramienta reaparece.',
      application: {
        steps: [
          { title: 'Escribe el promedio', text: 'De la Ec. (6): $\\langle N_{ground}\\rangle\\propto\\sum_{k=0}^N(N-k)\\binom Nk q^k$ con $q=e^{-\\beta\\varepsilon}$ — cada término es (número en el fundamental) × (peso del microestado).' },
          { title: 'Separa las dos sumas', text: '$\\sum(N-k)\\binom Nk q^k=N(1+q)^N-\\sum k\\binom Nk q^k$. La segunda es $q\\frac{d}{dq}(1+q)^N=Nq(1+q)^{N-1}$ (el truco de derivar: $k$ pesa a cada término como el exponente de $q$).' },
          { title: 'Cierra', text: '$N(1+q)^N-Nq(1+q)^{N-1}=N(1+q)^{N-1}$ — y al dividir entre $Z$ (que cancela exactamente el $\\frac1{N!}$ y el $(1+q)^N$): $\\langle N_{ground}^{MB}\\rangle=\\frac N{1+q}=\\frac N{1+e^{-\\beta\\varepsilon}}$ ✓ (Ec. 7).' },
        ],
      },
    },
    {
      id: 'h30p-4',
      kind: 'tecnica',
      title: 'La Ec. (8) y su errata: verificar la suma geométrica',
      text: 'La Ec. (8) del impreso trae una errata verificada: el exponente del numerador dice $(N-1)$ donde va $(N+1)$. Verificar la suma contra la Ec. (10) es el mejor ejercicio de control de fuente que este material ofrece.',
      application: {
        steps: [
          { title: 'Cuenta los términos', text: 'La suma $1+e^{-\\beta\\varepsilon}+e^{-2\\beta\\varepsilon}+\\cdots+e^{-N\\beta\\varepsilon}$ va de $m=0$ a $m=N$: son $N+1$ términos. La serie geométrica $\\sum_{m=0}^Nx^m=\\frac{1-x^{N+1}}{1-x}$ — el exponente correcto es $(N+1)$.' },
          { title: 'Contrasta con la Ec. (10)', text: 'El resultado (10) usa $e^{-(N+1)\\beta\\varepsilon}$ en el segundo término: coherente SOLO con el $(N+1)$ de la suma. Con $(N-1)$ el promedio no cerraría — la errata es detectable por el estudiante atento (y así se detectó: contra el impreso).' },
          { title: 'Deriva el promedio', text: 'La Ec. (9) pesa cada término por m (número en el fundamental): $\\langle N_{ground}\\rangle=\\frac{\\sum_{m=0}^Nm\\,x^{N-m}}{\\sum_{m=0}^Nx^{N-m}}$ con $x=e^{-\\beta\\varepsilon}$ — la misma estructura de la binomial pero SIN los $\\binom Nk$ (los bosones no distinguen): el resultado cerrado es la Ec. (10).' },
        ],
      },
    },
    {
      id: 'h30p-5',
      kind: 'interpretacion',
      title: 'El fundamental es especial: la frontera μ ≤ ε₀',
      text: 'La pregunta «¿pueden condensarse también los estados excitados?» tiene la respuesta más limpia del bloque: no — porque el potencial químico tiene techo. Es la misma física de la condición $z\\le1$ de la Nota 30, dicha con otras palabras.',
      application: {
        steps: [
          { title: 'Mira la condición de divergencia', text: 'Un estado $i$ se llena cuando $\\mu\\to\\varepsilon_i$ (el denominador $e^{\\beta(\\varepsilon_i-\\mu)}-1\\to0$). Para el fundamental eso es posible: $\\varepsilon_0=0$ y $\\mu\\to0^-$.' },
          { title: 'Aplica el techo', text: '«μ will always be lower than all the energies»: $\\mu\\le\\varepsilon_0=0$ SIEMPRE en un gas de Bose. Un estado excitado necesita $\\mu\\approx\\varepsilon_i>0$ — imposible. «So condensation cannot happen in any excited state. The ground state is special».' },
          { title: 'Conecta con la Nota 30', text: '$\\mu\\le0\\iff z=e^{\\beta\\mu}\\le1$: la condición de fugacidad del profesor y esta descripción de Schwartz son la misma frontera — y de ahí que el término aparte de la Ec. (15)/z=1−1/N corresponda exactamente al nivel 0 fuera de la integral de la Nota 30.' },
        ],
      },
    },
    {
      id: 'h30p-6',
      kind: 'tecnica',
      title: 'El octante de siempre y el DOS con ε₁',
      text: 'La ruta analítica de §3.2 recicla la geometría que el curso ya montó tres veces (13p, 22, 24) — con la salvedad de que aquí el DOS se escribe en función del gap $\\varepsilon_1$ de la caja de paredes. Saber traducir entre las dos escrituras es el ejercicio.',
      application: {
        steps: [
          { title: 'El paso suma→integral', text: '$\\sum_{\\vec n}\\to\\frac18\\int_0^\\infty4\\pi n^2dn$ (Ec. 22) — el octante: los números cuánticos son no negativos. Con $\\varepsilon=\\varepsilon_1n^2$: $d\\varepsilon=2\\varepsilon_1n\\,dn$, así que $n\\,dn=\\frac{d\\varepsilon}{2\\varepsilon_1}$ y $n=\\sqrt{\\frac\\varepsilon{\\varepsilon_1}}$.' },
          { title: 'Ensambla el DOS', text: '$\\frac18 4\\pi\\int n^2dn=\\frac\\pi2\\int n\\,(n\\,dn)=\\frac\\pi2\\int\\sqrt{\\frac\\varepsilon{\\varepsilon_1}}\\frac{d\\varepsilon}{2\\varepsilon_1}=\\frac\\pi{4\\varepsilon_1^{3/2}}\\int\\sqrt\\varepsilon\\,d\\varepsilon$ — es decir $g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$ (Ec. 26).' },
          { title: 'Verifica contra el del profesor', text: 'Con $\\varepsilon_1=\\frac{\\hbar^2\\pi^2}{2mL^2}$: $\\frac\\pi{4\\varepsilon_1^{3/2}}=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ (con $V=L^3$) — el DOS de la Nota 29 pág. 2, expresado en el gap en lugar de en $m$, $L$. Misma física, dos lenguajes.' },
        ],
      },
    },
    {
      id: 'h30p-7',
      kind: 'verificacion',
      title: 'Las dos rutas de T_c: Schwartz contra el profesor',
      text: 'El ejercicio integrador natural del material: verificar que la Ec. (31) de Schwartz y la fórmula de la Nota 30 pág. 5 son LA MISMA — dos derivaciones independientes que convergen es la mejor verificación posible.',
      application: {
        steps: [
          { title: 'Escribe las dos', text: 'Profesor: $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$. Schwartz: $T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}$ con $\\varepsilon_1=\\frac{\\hbar^2\\pi^2}{2mL^2}$.' },
          { title: 'Traduce la de Schwartz', text: '$\\frac{4\\varepsilon_1}{\\pi k_B}=\\frac{4\\hbar^2\\pi^2}{2mL^2\\pi k_B}=\\frac{2\\pi\\hbar^2}{mk_BL^2}$, y $\\left(\\frac NV\\right)^{2/3}$ absorbe el $L$: $\\frac1{L^2}=\\left(\\frac NV\\right)^{2/3}$ con $V=L^3$. Queda $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}\\zeta_{3/2}^{-2/3}$ — idéntica, término a término, a la del profesor ✓ (el prefactor $\\frac{2\\pi}{2{.}612^{2/3}}=3{.}31$).' },
          { title: 'Compara las condiciones de borde', text: 'Profesor: el techo de $g_{3/2}(z)$ en $z=1$. Schwartz: la saturación de $\\langle N_{excited}\\rangle(\\mu=0)$. Son el MISMO cálculo con otro nombre: $z=1\\iff\\mu=0$, y en ambos casos se cuenta el máximo de partículas que los estados EXCITADOS pueden alojar a esa temperatura — el excedente condensa.' },
        ],
      },
    },
    {
      id: 'h30p-8',
      kind: 'interpretacion',
      title: 'BEC contra superfluido: el matiz de la Nota 31',
      text: 'El cierre de la lecture equipara ⁴He con «a Bose-Einstein condensate called a superfluid». La Nota 31 pág. 8 pondrá el matiz de rigor: «BEC is not a superfluid». Las dos afirmaciones juntas son el mejor material de discusión del bloque.',
      application: {
        steps: [
          { title: 'Lo que dice Schwartz', text: 'El ⁴He (bosón: 2p+2n+2e) a baja T y presión «forms a Bose-Einstein condensate called a superfluid» con viscosidad cero — relacionado con todos los bosones en el mismo estado; el ³He fermiónico se aparea en bosones (el mecanismo conceptual de BCS), y los superconductores condensan pares de Cooper cargados: «much like superfluids with charged bosons instead of neutral ones».' },
          { title: 'Lo que matiza la Nota 31', text: '«BEC is not a superfluid — superfluidity is a consequence of the arbitrarily weak interactions»: el gas IDEAL condensa pero no fluye sin viscosidad — la superfluidez requiere interacciones (repulsivas, arbitrariamente débiles). El He-4 pide Mecánica Estadística CON interacciones.' },
          { title: 'Sintetiza sin contradicción', text: 'Schwartz da la imagen heurística (condensación → coherencia → flujo sin disipación) y el profesor marca el límite del modelo ideal: la condensación es NECESARIA pero no SUFICIENTE. Para el examen: saber sostener ambas posiciones con sus fuentes es exactamente el músculo conceptual que el profesor evalúa (el patrón de los «show that» sobre los LÍMITES del modelo ideal).' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e30p-1', q: 'Reproduzca la Ec. (7) del modelo de dos estados — $\\langle N_{ground}^{MB}\\rangle=\\frac N{1+e^{-\\beta\\varepsilon}}$ — a partir de la función de partición $Z_N^{MB}=\\frac1{N!}(Z_1)^N$ y las probabilidades binomiales, sin usar herramientas de cómputo (el truco de derivar respecto a $q$ funciona).', hintIndex: 2 },
    { id: 'e30p-2', q: 'Demuestre que la función de partición BE del modelo de dos estados es $Z_N^{BE}=\\frac{1-e^{-(N+1)\\beta\\varepsilon}}{1-e^{-\\beta\\varepsilon}}$ (verificando la errata $(N-1)$ del impreso en la Ec. (8)) y derive de ella la Ec. (10): $\\langle N_{ground}^{BE}\\rangle=\\frac1{e^{-\\beta\\varepsilon}-1}+\\frac{N+1}{1-e^{-(N+1)\\beta\\varepsilon}}$.', hintIndex: 3 },
    { id: 'e30p-3', q: 'Muestre que la Ec. (15) de Schwartz, $e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$, es exactamente la relación $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ de la Nota 30 pág. 7 (con $z=e^{\\beta\\mu}$), y explique por qué $\\mu$ nunca puede acercarse a la energía de un estado excitado.', hintIndex: 4 },
    { id: 'e30p-4', q: 'Desde el DOS $g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$ con $\\mu=0$ para los excitados, derive $\\langle N_{excited}\\rangle=\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}\\zeta_{3/2}$ (Ec. 28) y la temperatura crítica $T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}$ (Ec. 31), mostrando su identidad con la fórmula de la Nota 30.', hintIndex: 6 },
    { id: 'e30p-5', q: 'Interprete el colapso de las curvas de la Fig. 4 al re-escalar $k_BT\\to\\frac{k_BT}{N^{2/3}\\varepsilon_1}$: ¿qué escalamiento de $T_c$ con la densidad revela, y cómo se relaciona con la fórmula $T_c\\propto\\left(\\frac NV\\right)^{2/3}$?', hintIndex: 0 },
    { id: 'e30p-6', q: 'Contraste la equiparación de Schwartz (⁴He «forms a Bose-Einstein condensate called a superfluid») con el matiz de la Nota 31 («BEC is not a superfluid»): ¿qué aporta cada posición y qué papel juegan las interacciones?', hintIndex: 7 },
  ],
  commonMistakes: [
    'Tomar la Ec. (8) al pie de la letra con su $(N-1)$: la suma $1+e^{-\\beta\\varepsilon}+\\cdots+e^{-N\\beta\\varepsilon}$ tiene $N+1$ términos y su forma cerrada lleva $(N+1)$ — la errata del impreso (verificada contra el PDF) se detecta contando términos o cotejando con la Ec. (10).',
    'Mezclar las convenciones de caja: el $g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$ de Schwartz viene de $k=\\frac\\pi Ln$ (paredes, octante); el del profesor, de $k=\\frac{2\\pi}Ln$ (periódica, esfera completa). Ambos cuentan lo mismo — pero solo si se usa UNA convención de punta a punta (el factor 8 acecha).',
    'Esperar condensación en un estado excitado: haría falta $\\mu\\approx\\varepsilon_i$, pero $\\mu\\le\\varepsilon_0=0$ siempre — «The ground state is special»; confundir el llenado grande de un nivel bajo con la condensación del fundamental.',
    'Leer el $T_c\\sim\\frac{N\\varepsilon}{k_B}$ del modelo de 2 estados como una transición nítida: el propio texto advierte que el crossover «is not at a precise temperature» — la transición exacta vive en el sistema con muchos estados (y en el límite termodinámico).',
    'Usar el resultado canónico de 2 estados para un gas real: con infinitos niveles el canónico es intratable — el gran canónico con $\\mu$ es la única ruta práctica (la misma decisión estratégica de las Notas 17/23/25 del curso).',
    'Equiparar sin más BEC con superfluido: la condensación del gas ideal no produce viscosidad cero — la superfluidez requiere interacciones (el matiz «BEC is not a superfluid» de la Nota 31 contra la frase heurística de Schwartz; también: «Weimann» es grafía del fuente, el nombre es Wieman).',
  ],
  prerequisites: ['sm-30'],
}
