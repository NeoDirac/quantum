// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 30p «Schwartz (Harvard 2019) Lecture 12 — Bose-
// Einstein Condensation» (material de referencia del profesor — Lote 3)
// ══════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/30p.ts, sm-30p) en index.ts cuando
// la ola registre su enriquecimiento: añade objetivos, ejemplos resueltos de
// primera clase, ejercicios con solución diferida, aplicaciones, síntesis y
// metadatos. La ficha base ya trae viñeta, montaje, derivación guiada,
// resultados clave, escalera de pistas, preguntas de examen y errores comunes
// — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es material de
// REFERENCIA entregado por el profesor junto con la Nota 30 — la Lecture 12
// «Bose-Einstein Condensation» del curso Statistical Mechanics (Spring 2019)
// de Matthew Schwartz (Harvard), analizada en notes/NOTA_30P.md y transcrita
// en transcripts/TRANS-L3-N30P.md. NO es manuscrito del profesor: TODO el
// contenido de este archivo es material COMPLEMENTARIO del curso (el modelo
// de dos estados de Schwartz es su desarrollo, no el del profesor) — cada
// ejemplo y ejercicio lleva la numeración de ecuaciones del documento fuente
// como procedencia. Erratas del DOCUMENTO FUENTE documentadas y no
// replicadas: la Ec. (8) con exponente (N−1) donde va (N+1), la grafía
// «Weimann» por Wieman (dos veces), y la agrupación de la Ec. (30) mal
// transcrita por un factor 8. La discrepancia del anexo (la pág. 8 de la
// Nota 30 anunciaba la Nobel Lecture de Cornell — NO entregada) queda
// registrada. Ejercicios conforme a los «ejercicios representativos a
// preparar» de DIDACTIC_ORIENTATION.md §F de la Nota 30p.
// ══════════════════════════════════════════════════════════════════════════

import type { SmLessonEnrichment } from '../types'

export const ENRICH_30P: SmLessonEnrichment = {
  objectives: [
    'Situar el documento en el curso: la Lecture 12 de Schwartz (Harvard 2019) como tercera fuente impresa (tras McQuarrie 18a/18p), entregada junto a la Nota 30 — con la discrepancia documentada del anexo (la pág. 8 de la 30 anunciaba la Nobel Lecture de Cornell) y su papel: la MISMA física de las Notas 29–31 por otra ruta.',
    'Reconstruir el argumento del «first thought»: por qué con Maxwell-Boltzmann haría falta $k_BT<\\varepsilon_1$ para concentrar la mitad del gas en el fundamental — y por qué la estadística Bose lo rompe («The amazing thing is that with Bose-Einstein statistics this isn\u2019t true»).',
    'Resolver el modelo de dos estados en el canónico para ambas estadísticas: la binomial de MB ($\\langle N_{ground}^{MB}\\rangle=\\frac N{1+e^{-\\beta\\varepsilon}}$, Ec. 7) y la geométrica de BE (Ecs. 8 y 10) — detectando la errata $(N-1)\\to(N+1)$ de la Ec. (8) por conteo de términos.',
    'Cuantificar el asombro (90% contra 52% a $k_BT=\\frac N{10}\\varepsilon$) y expandir la Ec. (10) en sus dos regímenes (Ecs. 11–12), entendiendo por qué el $T_c\\sim\\frac{N\\varepsilon}{k_B}$ del modelo es solo un crossover.',
    'Tender el puente al gran canónico: la Ec. (15) $e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$ como el $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ de la Nota 30 pág. 7, y la frontera $\\mu\\le\\varepsilon_0$ que hace del fundamental el ÚNICO estado que puede condensarse.',
    'Verificar la identidad de las dos rutas de $T_c$ — la Ec. (31) de Schwartz y la fórmula del profesor (Nota 30 pág. 5) — y leer la evidencia experimental (JILA 1995, ⁸⁷Rb, ~170 nK, tiempo de vuelo) con sus puentes hacia superfluidos y superconductores.',
  ],

  examples: [
    {
      id: 'ex30p-1',
      title: 'El modelo de dos estados: la función de partición BE exacta',
      source: 'complement',
      statement:
        'El corazón de §2 de la lecture (material de referencia del profesor — se cita con la numeración de ecuaciones del documento): $N$ bosones en DOS niveles, $\\varepsilon_0=0$ y $\\varepsilon_1=\\varepsilon$ (energías relativas al fundamental), resueltos EXACTO en el canónico.\n(a) Enumere los microestados y construya $Z_N^{BE}$ (Ec. 8) — verificando de paso la errata del impreso: el exponente del numerador debe ser $(N+1)$, no el $(N-1)$ que el documento imprime.\n(b) Calcule $\\langle N_{ground}^{BE}\\rangle$ (Ec. 10).\n(c) Verifique el caso $N=1$ contra la Ec. (2): con una sola partícula no hay estadística que valga.',
      solution: [
        '**(a) N+1 microestados, una geométrica.** Un microestado BE queda especificado por CUÁNTAS partículas hay en cada nivel (m en el fundamental, N−m en el excitado) — los bosones no distinguen: no hay $\\binom Nk$, solo $N+1$ configuraciones. La energía del microestado m es $E_m=\\left(N-m\\right)\\varepsilon$, así que\n$$Z_N^{BE}=\\sum_{m=0}^N e^{-\\beta(N-m)\\varepsilon}=1+e^{-\\beta\\varepsilon}+e^{-2\\beta\\varepsilon}+\\cdots+e^{-N\\beta\\varepsilon}$$\n— una geométrica de N+1 términos, de forma cerrada $Z_N^{BE}=\\frac{1-e^{-(N+1)\\beta\\varepsilon}}{1-e^{-\\beta\\varepsilon}}$ (Ec. 8). La errata del impreso: el exponente $(N-1)$ que el documento imprime es imposible — la suma escrita tiene N+1 términos y la fórmula $\\sum_{m=0}^Nx^m=\\frac{1-x^{N+1}}{1-x}$ exige $(N+1)$; la propia Ec. (10) del documento lo usa. (Errata del DOCUMENTO FUENTE, verificada contra el impreso — ni del profesor ni del transcriptor.)',
        '**(b) El promedio con el truco de derivar.** $\\langle N_{ground}\\rangle=\\frac{\\sum_m m\\,e^{-\\beta(N-m)\\varepsilon}}{Z}$. Con $r\\equiv e^{\\beta\\varepsilon}>1$ los pesos son $r^m$ y $Z=\\sum_{m=0}^Nr^m=\\frac{r^{N+1}-1}{r-1}$; el promedio de una geométrica se obtiene derivando su logaritmo (el truco de derivar del curso, Nota 14p):\n$$\\langle m\\rangle=r\\frac{\\partial}{\\partial r}\\ln Z=\\frac{\\left(N+1\\right)r^{N+1}}{r^{N+1}-1}-\\frac r{r-1}=\\frac{N+1}{1-e^{-(N+1)\\beta\\varepsilon}}-\\frac1{1-e^{-\\beta\\varepsilon}}$$\nque re-ordenada es exactamente la Ec. (10):\n$$\\langle N_{ground}^{BE}\\rangle=\\frac1{e^{-\\beta\\varepsilon}-1}+\\frac{N+1}{1-e^{-(N+1)\\beta\\varepsilon}}$$\n— un resultado cerrado EXACTO para cualquier N y T (el segundo término es negativo: $\\frac1{e^{-\\beta\\varepsilon}-1}=-\\frac1{1-e^{-\\beta\\varepsilon}}$).',
        '**(c) La verificación N=1.** Con N=1: $\\langle m\\rangle=\\frac2{1-q^2}-\\frac1{1-q}$ con $q\\equiv e^{-\\beta\\varepsilon}$, y $\\frac2{1-q^2}=\\frac2{\\left(1-q\\right)\\left(1+q\\right)}$, así que $\\langle m\\rangle=\\frac{2-\\left(1+q\\right)}{\\left(1-q\\right)\\left(1+q\\right)}=\\frac1{1+q}=\\frac1{1+e^{-\\beta\\varepsilon}}$ — exactamente la Ec. (2) del caso de una partícula ($P_{ground}=\\frac1{Z_1}$): reducido a la caja sin estadística. La estadística solo existe con dos o más partículas.',
        '**El contraste de conteo.** MB: $2^N$ microestados agrupados en binomiales $\\binom Nk$; BE: solo $N+1$ — la diferencia de conteo ES la estadística. Y sin embargo, con N=1 ambas dan lo mismo: el $-1$ del denominador no ha entrado en acción todavía.',
      ],
      result: '\\langle N_{ground}^{BE}\\rangle=\\frac1{e^{-\\beta\\varepsilon}-1}+\\frac{N+1}{1-e^{-(N+1)\\beta\\varepsilon}}\\qquad\\text{(Ec. 10)}',
    },
    {
      id: 'ex30p-2',
      title: 'La binomial de la Ec. (7) sin Mathematica',
      source: 'complement',
      statement:
        'Schwartz confiesa la herramienta: «To do the sum, I used Mathematica, but you can do it by hand without too much work». Hágalo a mano: desde $Z_N^{MB}=\\frac1{N!}\\left(Z_1\\right)^N$ con $Z_1=1+e^{-\\beta\\varepsilon}$ (Ec. 3) y las probabilidades binomiales de la Ec. (6) ($\\binom Nk$ estados con k excitadas), deduzca la forma cerrada\n$$\\langle N_{ground}^{MB}\\rangle=\\frac N{1+e^{-\\beta\\varepsilon}}\\qquad\\text{(Ec. 7)}$$\ncon el truco de derivar del curso (Nota 14p), y verifique el límite de alta temperatura.',
      solution: [
        '**El promedio binomial.** Cada partícula MB elige nivel independientemente: con k excitadas hay $\\binom Nk$ microestados de peso $e^{-k\\beta\\varepsilon}$, y el fundamental lleva N−k de las N partículas. El promedio (Ec. 6) es $\\langle N_{ground}\\rangle\\propto\\sum_{k=0}^N\\left(N-k\\right)\\binom Nk q^k$ con $q\\equiv e^{-\\beta\\varepsilon}$ — y el $\\frac1{N!}$ de partículas idénticas se cancela entre numerador y denominador (la suma de control de la Ec. 5 verifica $\\sum_kP_k=1$).',
        '**La suma a mano.** Se separa en dos binomios: $\\sum_{k=0}^N\\left(N-k\\right)\\binom Nk q^k=N\\sum_k\\binom Nkq^k-\\sum_kk\\binom Nkq^k$. La primera es el binomio de Newton: $\\left(1+q\\right)^N$. La segunda es el truco de derivar ($k$ pesa cada término como el exponente de q): $\\sum_kk\\binom Nkq^k=q\\frac d{dq}\\left(1+q\\right)^N=Nq\\left(1+q\\right)^{N-1}$. Cerrando:\n$$N\\left(1+q\\right)^N-Nq\\left(1+q\\right)^{N-1}=N\\left(1+q\\right)^{N-1}\\left[\\left(1+q\\right)-q\\right]=N\\left(1+q\\right)^{N-1}$$',
        '**La división.** La normalización trae la misma suma $\\sum_k\\binom Nkq^k=\\left(1+q\\right)^N$ (el $Z_1^N=\\left(1+q\\right)^N$ de la Ec. 3), así que\n$$\\langle N_{ground}^{MB}\\rangle=\\frac{N\\left(1+q\\right)^{N-1}}{\\left(1+q\\right)^N}=\\frac N{1+q}=\\frac N{1+e^{-\\beta\\varepsilon}}$$\n— la Ec. (7), sin Mathematica: el promedio de N sorteos independientes de una binomial de probabilidad $\\frac1{1+q}$.',
        '**El límite y el contraste.** A alta temperatura ($q\\to1$): $\\langle N_{ground}^{MB}\\rangle\\to\\frac N2$ — el MB reparte sin preferencia entre los dos niveles. El contraste con BE a la misma temperatura es el asombro de la lecture: a $k_BT=\\frac N{10}\\varepsilon$ MB da 52% y BE conserva ~90% (el ejercicio de cálculo lo verifica) — «This demonstrates Bose-Einstein condensation».',
      ],
      result: '\\langle N_{ground}^{MB}\\rangle=\\frac{N\\left(1+q\\right)^{N-1}}{\\left(1+q\\right)^N}=\\frac N{1+e^{-\\beta\\varepsilon}}\\qquad\\left(q\\equiv e^{-\\beta\\varepsilon}\\right)',
    },
    {
      id: 'ex30p-3',
      title: 'La ruta analítica de Schwartz: del octante al T_c idéntico',
      source: 'complement',
      statement:
        'La cadena de §3.2 del documento: desde la caja de paredes ($\\vec k_n=\\frac\\pi L\\vec n$ «just like for photons or phonons» — el octante de las Notas 13p/22/24) hasta la temperatura crítica.\n(a) Derive el DOS $g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$ (Ec. 26) con $\\varepsilon=\\varepsilon_1n^2$, y verifique que ES el DOS de la Nota 29 pág. 2 (con $\\varepsilon_1=\\frac{\\hbar^2\\pi^2}{2mL^2}$, $V=L^3$).\n(b) Con la advertencia del documento («This is a little too quick, however» — el fundamental va aparte) y $\\mu=0$ para los excitados, derive $\\langle N_{excited}\\rangle=\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}\\zeta_{3/2}$ (Ec. 28).\n(c) Sature y despeje $T_c$ (Ecs. 30–31) y muéstrela idéntica a la fórmula del profesor (Nota 30 pág. 5) — con el prefactor 3.31.',
      solution: [
        '**(a) El octante y el DOS.** Con paredes duras los $n_i$ son enteros NO negativos: $\\sum_{\\vec n}\\to\\frac18\\int_0^\\infty4\\pi n^2dn$ (Ec. 22; el $\\frac18$ del octante — el conteo de fotones/fonones del curso). De $\\varepsilon=\\varepsilon_1n^2$: $d\\varepsilon=2\\varepsilon_1n\\,dn$, así que $n\\,dn=\\frac{d\\varepsilon}{2\\varepsilon_1}$ y $n=\\sqrt{\\frac\\varepsilon{\\varepsilon_1}}$:\n$$\\frac18 4\\pi\\int n\\left(n\\,dn\\right)=\\frac\\pi2\\int\\sqrt{\\frac\\varepsilon{\\varepsilon_1}}\\,\\frac{d\\varepsilon}{2\\varepsilon_1}=\\frac\\pi{4\\varepsilon_1^{3/2}}\\int\\sqrt\\varepsilon\\;d\\varepsilon\\qquad\\Rightarrow\\qquad g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$$\nLa verificación cruzada contra el profesor: $\\frac\\pi{4\\varepsilon_1^{3/2}}=\\frac\\pi4\\left(\\frac{2mL^2}{\\hbar^2\\pi^2}\\right)^{3/2}=\\frac{2^{3/2}mL^3}{4\\pi^2\\hbar^3}=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ con $V=L^3$ — exactamente el DOS de la Nota 29 pág. 2. Misma física, dos lenguajes ($\\varepsilon_1$ contra $m$, $L$).',
        '**(b) La integral de excitados con μ=0.** La advertencia primero: convertir una suma en integral «can only be justified if we do not care at all about the discreteness. For Bose-Einstein condensation we DO care about the discreteness: the ground state is qualitatively different» — integral para TODOS menos el fundamental (la misma lección de la Nota 30 pág. 6). Cuando $\\langle N_{ground}\\rangle\\gtrsim1$ se tiene $e^{-\\beta\\mu}\\approx1$ (la Ec. 15 al revés), así que para los excitados basta $\\mu=0$:\n$$\\langle N_{excited}\\rangle=\\frac\\pi{4\\varepsilon_1^{3/2}}\\int_0^\\infty\\frac{\\sqrt\\varepsilon\\;d\\varepsilon}{e^{\\beta\\varepsilon}-1}=\\frac\\pi{4\\varepsilon_1^{3/2}}\\left(k_BT\\right)^{3/2}\\int_0^\\infty\\frac{x^{1/2}dx}{e^x-1}$$\ncon $x=\\beta\\varepsilon$. La integral es la del polilogaritmo del profesor evaluada en $z=1$ (Nota 30 pág. 3): $\\int_0^\\infty\\frac{x^{1/2}}{e^x-1}dx=\\Gamma\\left(\\frac32\\right)g_{3/2}\\left(1\\right)=\\frac{\\sqrt\\pi}2\\zeta\\left(\\frac32\\right)$. Ensamblando (la única cuenta: $\\frac\\pi4\\cdot\\frac{\\sqrt\\pi}2=\\frac{\\pi^{3/2}}8=\\left(\\frac\\pi4\\right)^{3/2}$):\n$$\\langle N_{excited}\\rangle=\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}\\zeta\\left(\\frac32\\right)$$\n— la Ec. (28), con el MISMO $\\zeta(3/2)\\approx2{.}61$ del documento (el 2.612 de la Nota 30 redondeado).',
        '**(c) La saturación y el despeje.** La aproximación se rompe cuando la integral satura: $\\langle N_{excited}\\rangle$ no puede superar N (Ec. 29), y el borde define $T_c$ (Ec. 30): $N=\\zeta\\left(\\frac32\\right)\\left(\\frac{\\pi k_BT_c}{4\\varepsilon_1}\\right)^{3/2}$. Con $\\varepsilon_1=\\frac{\\hbar^2\\pi^2}{2mL^2}$ y $V=L^3$: $\\frac{\\pi k_BT_c}{4\\varepsilon_1}=\\frac{mk_BT_cL^2}{2\\pi\\hbar^2}$, así que $N=\\zeta\\left(\\frac32\\right)\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}V$ — la forma coherente (la agrupación $\\left(\\frac{mk_BT}{8\\hbar^2\\pi}\\right)^{3/2}V$ de la transcripción de la Ec. 30 es un desliz de lectura: por un factor 8 es inconsistente con las Ecs. 28 y 31, ambas verificadas contra el impreso). Despejando:\n$$T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}\\zeta\\left(\\frac32\\right)^{-2/3}=3{.}31\\,\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}$$\n— la Ec. (31), término a término la fórmula del profesor (Nota 30 pág. 5): dos rutas independientes, un resultado.',
        '**El prefactor.** $3{.}31=\\frac{2\\pi}{\\zeta(3/2)^{2/3}}=\\frac{6{.}283}{2{.}612^{2/3}}=\\frac{6{.}283}{1{.}897}$ — el número que permite escribir $T_c$ de memoria. Y las condiciones de borde también coinciden: el techo de $g_{3/2}(z)$ en $z=1$ (profesor) ES la saturación de $\\langle N_{excited}\\rangle\\left(\\mu=0\\right)$ (Schwartz) — $z=1\\iff\\mu=0$: el MISMO cálculo con otro nombre.',
      ],
      result: 'T_c=\\frac{4\\varepsilon_1}{\\pi k_B}\\left(\\frac N{\\zeta_{3/2}}\\right)^{2/3}=3{.}31\\,\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}\\equiv\\ \\text{Nota 30, pag. 5}',
    },
  ],

  exercises: [
    {
      id: 'ej30p-1',
      title: '¿Por qué la condensación es sorprendente?',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La lecture abre con el argumento del «first thought» (§1): «Your first thought might be, of course a lot of bosons are in the ground state! … This is a good thought, and I\u2019m glad you had it».\n(a) Reconstruya el argumento: con MB, ¿qué haría falta para poner la MITAD de las partículas en el estado fundamental?\n(b) ¿Por qué la estadística BE lo rompe?\n(c) Verifique la moraleja del documento con la Ec. (12): «for $N=10$ million, with a temperature 1 million times the excited state energy, 90% of the atoms are in the ground state».',
      hint: 'Con MB, los niveles bajo $k_BT$ quedan casi igualmente poblados: ¿cuánto vale $e^{-\\varepsilon/k_BT}$ cuando $\\varepsilon\\ll k_BT$?',
      solution: [
        '**(a) El argumento del «first thought».** Con MB la ocupación $n_i\\sim e^{-\\varepsilon_i/k_BT}$ es PLANA para $\\varepsilon_i\\ll k_BT$: si hay 100 estados bajo $k_BT$, todos quedan igualmente poblados (cada uno con $\\sim1\\%$) — el fundamental no es especial. Para que el fundamental reuniera la MITAD del gas, haría falta que solo él estuviera bajo $k_BT$: enfriar hasta $k_BT<\\varepsilon_1$, el gap encima del fundamental.',
        '**(b) El rompimiento.** En BE la ocupación NO es un producto de probabilidades independientes: el $-1$ del denominador acopla las partículas — poner una más en un estado ya ocupado es MÁS probable (la geométrica de la función de partición del modelo de dos estados lo dice exacto). El amontonamiento en el fundamental no exige enfriar hasta el gap: a $k_BT=\\frac N{10}\\varepsilon\\gg\\varepsilon$, BE conserva $\\sim90\\%$ en el fundamental donde MB solo da 52%. «The amazing thing is that with Bose-Einstein statistics this isn\u2019t true».',
        '**(c) La moraleja en números.** Con $N=10^7$ y $k_BT=10^6\\varepsilon$: $\\frac{k_BT}{N\\varepsilon}=\\frac{10^6}{10^7}=0{.}1$, y la Ec. (12) da $\\frac{\\langle N_{ground}\\rangle}N=1-0{.}1=0{.}9$ — el 90% de la moraleja, verificado: a un MILLÓN de veces la energía del excitado, el noventa por ciento del gas sigue abajo. La escala que gobierna no es el gap $\\varepsilon$ sino $N\\varepsilon$ — una escala de muchos cuerpos.',
      ],
    },
    {
      id: 'ej30p-2',
      title: 'Los dos límites de la Ec. (10) y el T_c del modelo',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El documento expande la Ec. (10) en sus dos regímenes (solo hay dos números adimensionales: $\\frac{k_BT}\\varepsilon$ y $N$):\n$$\\frac{\\langle N_{ground}^{BE}\\rangle}N=\\frac12+\\frac{N\\varepsilon}{12k_BT}+\\cdots\\quad\\left(\\frac{k_BT}\\varepsilon\\gg N\\right)\\qquad\\qquad\\frac{\\langle N_{ground}^{BE}\\rangle}N=1-\\frac{k_BT}{N\\varepsilon}+\\cdots\\quad\\left(N\\gg\\frac{k_BT}\\varepsilon\\gg1\\right)$$\n(Ecs. 11–12). Derive ambos límites desde la forma cerrada (con $q=e^{-\\beta\\varepsilon}$: $\\langle N_{ground}^{BE}\\rangle=\\frac{N+1}{1-q^{N+1}}-\\frac1{1-q}$) y localice el crossover que el documento estima como $T_c\\sim\\frac{N\\varepsilon}{6k_B}\\sim\\frac{N\\varepsilon}{k_B}$ — con su advertencia: «is not at a precise temperature».',
      hint: 'Desarrolla $q=e^{-\\beta\\varepsilon}\\approx1-\\beta\\varepsilon$ y las sumas $\\frac1{1-q}$, $\\frac{N+1}{1-q^{N+1}}$ en potencias de $x\\equiv\\beta\\varepsilon$.',
      solution: [
        '**El régimen caliente ($k_BT\\gg N\\varepsilon$, o sea $x\\ll\\frac1N$).** Con $q=1-x+\\frac{x^2}2-\\cdots$: $\\frac1{1-q}=\\frac1x+\\frac12+\\frac x{12}+\\cdots$ y, con $1-q^{N+1}\\approx\\left(N+1\\right)x\\left(1-\\frac{\\left(N+1\\right)x}2+\\cdots\\right)$, $\\frac{N+1}{1-q^{N+1}}=\\frac1x+\\frac{N+1}2+\\frac{\\left(N+1\\right)^2x}{12}+\\cdots$. Restando:\n$$\\langle N_{ground}^{BE}\\rangle=\\frac N2+\\frac{N^2x}{12}+\\cdots\\qquad\\Rightarrow\\qquad\\frac{\\langle N_{ground}^{BE}\\rangle}N=\\frac12+\\frac{N\\varepsilon}{12k_BT}+\\cdots$$\n— la Ec. (11): MB da exactamente $\\frac12$ (la Ec. 7) y BE lo corrige POR ARRIBA en $\\frac{N\\varepsilon}{12k_BT}$.',
        '**El régimen frío ($N\\gg\\frac{k_BT}\\varepsilon\\gg1$, o sea $\\frac1N\\ll x\\ll1$).** Ahora $q^{N+1}=e^{-\\left(N+1\\right)x}\\to0$ y $\\frac1{1-q}\\approx\\frac1x+\\frac12$:\n$$\\langle N_{ground}^{BE}\\rangle\\approx\\left(N+1\\right)-\\frac12-\\frac1x\\approx N-\\frac1{\\beta\\varepsilon}=N-\\frac{k_BT}{\\varepsilon}\\qquad\\Rightarrow\\qquad\\frac{\\langle N_{ground}^{BE}\\rangle}N=1-\\frac{k_BT}{N\\varepsilon}+\\cdots$$\n— la Ec. (12): el nivel excitado aloja $\\frac{k_BT}\\varepsilon$ partículas — toda su capacidad — y el fundamental conserva el resto.',
        '**El crossover.** Las Ecs. (11) y (12) viven en regímenes opuestos y se cruzan en la ventana $\\frac{N\\varepsilon}6\\lesssim k_BT\\lesssim N\\varepsilon$: en $k_BT=N\\varepsilon$ la (12) da fracción $1-1=0$, y en $k_BT=\\frac{N\\varepsilon}6$ ya da $1-\\frac16=\\frac56$. El documento lee esa ventana como $T_c\\sim\\frac{N\\varepsilon}{6k_B}\\sim\\frac{N\\varepsilon}{k_B}$ — «indicating the onset of Bose-Einstein condensation» — con la advertencia honesta: en el modelo de 2 estados el crossover NO es una temperatura precisa («$T_c$ will become precise when we consider a realistic system with a large number of states»). La transición nítida vive en el sistema real de §3 — y en el límite termodinámico.',
      ],
    },
    {
      id: 'ej30p-3',
      title: '90% contra 52%: el asombro en números',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'La verificación numérica de las Figs. 1–2 del documento (N=100): a $k_BT=\\frac N{10}\\varepsilon$ — muy POR ENCIMA del gap —, compare la población del fundamental en ambas estadísticas.\n(a) MB: evalúe la Ec. (7).\n(b) BE: evalúe la Ec. (10) con los mismos datos.\n(c) Lea el resultado con la frase del documento: «This demonstrates Bose-Einstein condensation».',
      hint: 'Aquí $\\beta\\varepsilon=\\frac{\\varepsilon}{10\\varepsilon}=0{.}1$: las dos fórmulas cerradas con un solo número cada una.',
      solution: [
        '**(a) MB.** $\\frac{\\langle N_{ground}^{MB}\\rangle}N=\\frac1{1+e^{-0{.}1}}=\\frac1{1{.}905}\\approx0{.}525$ — el 52% del documento: MB apenas se aparta de la mitad aunque la temperatura sea DIEZ veces el gap.',
        '**(b) BE.** Con $\\beta\\varepsilon=0{.}1$: $\\frac1{e^{-0{.}1}-1}=\\frac1{-0{.}0952}\\approx-10{.}51$ y $\\frac{N+1}{1-e^{-\\left(N+1\\right)\\beta\\varepsilon}}=\\frac{101}{1-e^{-10{.}1}}\\approx\\frac{101}{0{.}99996}\\approx101{.}0$. Sumando: $\\langle N_{ground}^{BE}\\rangle\\approx101{.}0-10{.}51=90{.}5$, es decir el 90% — el número memorable de la lecture: BE conserva NOVENTA por ciento del gas en el fundamental a esa temperatura.',
        '**(c) La lectura.** La mitad de MB contra el 90% de BE a la MISMA temperatura: la diferencia no es el frío sino la estadística. La escala relevante no es el gap $\\varepsilon$ sino $N\\varepsilon$: el excitado solo puede alojar $\\frac{k_BT}\\varepsilon$ partículas (la Ec. 12), así que el fundamental solo se vacía cuando $k_BT\\sim N\\varepsilon$ — una escala de muchos cuerpos construida sobre el gap. Por eso el $T_c$ real escala con la DENSIDAD (la Ec. 31): lo que cuenta es cuántos vecinos compiten por los estados, no cuán frío está cada uno. «This demonstrates Bose-Einstein condensation».',
      ],
    },
    {
      id: 'ej30p-4',
      title: 'El puente 30p↔30: μ, z y el estado especial',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El integrador del material de referencia con la nota del profesor:\n(a) Desde la Ec. (14) ($\\langle N_{ground}\\rangle=\\frac1{e^{-\\beta\\mu}-1}$), derive la Ec. (15) y muéstrela idéntica al $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ de la Nota 30 pág. 7.\n(b) ¿Por qué NINGÚN estado excitado puede condensarse? («So condensation cannot happen in any excited state. The ground state is special.»)\n(c) ¿Qué le falta al $T_c\\sim\\frac{N\\varepsilon}{k_B}$ del modelo de 2 estados para ser una temperatura de transición — y qué aporta el sistema real de §3 que lo vuelve preciso?',
      hint: 'Para (a) despeja $\\mu$ de la Ec. (14); para (b) pregúntate qué le pasaría al denominador de $\\langle n_i\\rangle$ si $\\mu\\to\\varepsilon_i$ con $\\varepsilon_i>\\varepsilon_0$.',
      solution: [
        '**(a) La Ec. (15) es el z=1−1/N del profesor.** De $\\langle N_{ground}\\rangle=\\frac1{e^{-\\beta\\mu}-1}$ se despeja: $e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$ — la Ec. (15). Con la fugacidad del curso $z\\equiv e^{\\beta\\mu}$ (la de las Notas 25–30), el inverso es $z=\\frac{\\langle N_{ground}\\rangle}{\\langle N_{ground}\\rangle+1}=1-\\frac1{\\langle N_{ground}\\rangle+1}\\approx1-\\frac1N$ — exactamente el despeje de $N_0=\\frac z{1-z}$ de la Nota 30 pág. 7. La frontera que ambas escriben: $e^{-\\beta\\mu}>1\\iff\\mu<0$ — el documento: «μ will always be lower then [than] all the energies» (grafía del fuente).',
        '**(b) Solo el fundamental condensa.** Un estado i se llenaría macroscópicamente cuando su denominador $e^{\\beta\\left(\\varepsilon_i-\\mu\\right)}-1\\to0$, es decir $\\mu\\to\\varepsilon_i$. Pero $\\mu\\le\\varepsilon_0=0$ SIEMPRE (la misma condición $z\\le1$ de la Nota 30): para un estado excitado haría falta $\\mu\\approx\\varepsilon_i>0$ — imposible. Solo el fundamental ($\\varepsilon_0=0$) puede recibir $\\mu\\to0^-$ y ver divergir su ocupación (hasta $N_0\\sim N$: por eso $z$ se clava en $1-\\frac1N$): «The ground state is special». El término aparte $\\frac z{1-z}$ de la Nota 30 pág. 6 ES esta divergencia contada a mano.',
        '**(c) Del crossover difuso a la transición precisa.** Al modelo de 2 estados le falta singularidad: con $N+1$ microestados su función de partición es analítica en $T$ — todo es un crossover suave, y el propio documento lo advierte («not at a precise temperature»). El sistema real de §3 aporta la saturación de la capacidad de los excitados: $\\langle N_{excited}\\rangle=\\zeta\\left(\\frac32\\right)\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}$ — un techo que crece como $T^{3/2}$: cuando el gas necesita más partículas que el techo, el excedente cae al fundamental de golpe (la fracción $1-\\left(\\frac T{T_c}\\right)^{3/2}$ de la Ec. 33), y en el límite termodinámico ese golpe se vuelve una transición nítida con $T_c=3{.}31\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}$ — idéntica a la del profesor. El modelo de 2 estados enseña el MECANISMO (el amontonamiento bosónico); el sistema real pone la frontera exacta.',
      ],
    },
  ],

  applications: [
    'La **detección por tiempo de vuelo** (Fig. 6): los átomos del fundamental son más lentos — al quitar la trampa se dispersan menos, y la fotografía a $t=100$ ms muestra el pico central sobre la nube térmica: ~200 nK (nube suave), ~100 nK (pico emergente), ~0 nK (pico dominante; escala 0.2 mm) — «consistent with expectations from a BEC». Ketterle (MIT) confirmó además las propiedades termodinámicas (densidad de energía, calor específico).',
    'Los **laboratorios de Harvard** que la lecture cita como puentes: Greiner (retículo óptico de Rb: «essentially choosing whatever Hamiltonian he wants», hacia computación cuántica) y Hau (1999, BEC de sodio: luz frenada a 17 m/s y luego DETENIDA — el control de la relación de dispersión del condensado).',
    'Los **puentes hacia la materia condensada**: el ⁴He (bosón: 2p+2n+2e) forma «a Bose-Einstein condensate called a superfluid» con viscosidad cero; el ³He fermiónico se APAREA en bosones (el mecanismo conceptual de BCS) y los superconductores condensan pares de Cooper cargados: «much like superfluids with charged bosons instead of neutral ones» — con el matiz de rigor de la Nota 31: «BEC is not a superfluid» (la superfluidez exige interacciones).',
    'El **contraste de rutas como método de estudio**: el profesor (polilogaritmos $g_n\\to T_c\\to$ fracción) y Schwartz (2 estados → gran canónico → saturación) llegan al MISMO $T_c$ y a la MISMA fracción — dos derivaciones independientes que convergen son la mejor verificación posible, y el hábito de estudio que el bloque BEC regala para el examen final.',
  ],

  synthesis: [
    'La pregunta de la lecture: ¿por qué la condensación sorprende? Con MB haría falta $k_BT<\\varepsilon_1$ para concentrar el gas en el fundamental; con BE basta la estadística — el amontonamiento bosónico no es frío extremo, es el $-1$ del denominador.',
    'El modelo de dos estados resuelto EXACTO en el canónico: MB binomial ($\\langle N_{ground}^{MB}\\rangle=\\frac N{1+e^{-\\beta\\varepsilon}}$, siempre $\\to\\frac N2$ a alta T) contra BE geométrica (solo N+1 microestados; $\\langle N_{ground}^{BE}\\rangle$ con la errata $(N-1)\\to(N+1)$ de la Ec. 8 documentada) — el contraste 90% contra 52% a $k_BT=\\frac N{10}\\varepsilon$.',
    'El puente metodológico: el canónico es intratable con infinitos estados — «much easier … with $\\mu$ instead of $N$» (la MISMA decisión estratégica de las Notas 17/23/25 del curso); su fruto, la Ec. (15): $e^{-\\beta\\mu}=\\frac1{\\langle N_{ground}\\rangle}+1$ — exactamente el $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ de la Nota 30 pág. 7.',
    '$\\mu\\le\\varepsilon_0$: solo el fundamental puede condensarse — «The ground state is special» — la misma frontera $z\\le1$ de la Nota 30 dicha con otras palabras; el término aparte del nivel 0 (integral para excitados + $\\frac z{1-z}$) es la lección técnica compartida.',
    'La ruta analítica recicla el octante del curso ($g(\\varepsilon)=\\frac\\pi{4\\varepsilon_1^{3/2}}\\sqrt\\varepsilon$ = el DOS de la Nota 29) y satura los excitados: $\\langle N_{excited}\\rangle=\\zeta(3/2)\\left(\\frac{\\pi k_BT}{4\\varepsilon_1}\\right)^{3/2}$ define $T_c=3{.}31\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}$ — numéricamente idéntica a la fórmula del profesor: dos rutas, un resultado.',
    'La evidencia y los puentes: JILA 1995 (⁸⁷Rb, ~170 nK, ~2000 átomos, detección por tiempo de vuelo; Nobel 2001 — el documento escribe «Weimann», grafía documentada), los laboratorios de Greiner y Hau (luz a 17 m/s), y los superfluidos/superconductores (⁴He, ³He por pares, BCS) — con el matiz de la Nota 31: la condensación es necesaria pero no suficiente para la superfluidez.',
  ],

  date: 'sin fecha de clase (material de referencia entregado junto a la Nota 30)',
  syllabus: 'U4 · Tema 30–31 (material de apoyo)',
  provenance:
    'Base: material de REFERENCIA del profesor — la Lecture 12 «Bose-Einstein Condensation» del curso Statistical Mechanics (Spring 2019) de Matthew Schwartz (Harvard), entregado junto con la Nota 30, analizado en statistical-knowledge/notes/NOTA_30P.md y transcrito en TRANS-L3-N30P.md. TODO el contenido de este archivo es COMPLEMENTO del curso (el modelo de dos estados es desarrollo de Schwartz, no del profesor): los tres ejemplos y los cuatro ejercicios siguen el documento con su numeración de ecuaciones (Ecs. 1–33, Figs. 1–6) y los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md §F de la Nota 30p; las identidades con la Nota 30 (Ec. 15 ≡ z=1−1/N; Ec. 31 ≡ T_c; Ec. 33 ≡ fracción) son las verificadas por el análisis. Erratas del documento fuente documentadas y no replicadas: Ec. (8) con (N−1) donde va (N+1), «Weimann» por Wieman (×2), agrupación de la Ec. (30) mal transcrita por un factor 8. Discrepancia del anexo registrada: la pág. 8 de la Nota 30 anunciaba la Nobel Lecture de Cornell (2002) — NO entregada. Etiqueta de sílabo conforme a assessments/EVAL_SYLLABUS.md (anexo del bloque gas de Bose/BEC = U4 · Tema 30–31, material de apoyo).',
}
