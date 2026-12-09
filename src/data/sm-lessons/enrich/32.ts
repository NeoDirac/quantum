// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 32 «The Density Matrix» (la última clase del curso)
// ══════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/32.ts, sm-32) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 32 del
// profesor (clase del 27-5-2025 — la ÚLTIMA recibida, 10 págs.), analizada
// en notes/NOTA_32.md y transcrita en transcripts/TRANS-L3-N32.md. Los
// ejemplos 1 y 2 y los ejercicios 1–3 desarrollan los «ejercicios
// representativos a preparar» §F del análisis (la mezcla contra la
// superposición, el espín ½ que recupera la Nota 28, la invariancia con base
// rotada, el detector de pureza, la escalera completa); el ejemplo 3 y el
// ejercicio integrador (la ρ̂ gran canónica, el interruptor ± de las
// estadísticas) son complementos registrados en el tema DENSITY_MATRIX.md
// (conectan la 32 con el bloque 29–31) — marcados como tales, no están en
// la nota del profesor.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_32: SmLessonEnrichment = {
  objectives: [
    'Construir el operador densidad del estado puro como proyector $\\hat\\rho_i=|\\Psi_i\\rangle\\langle\\Psi_i|$ y verificar la idempotencia como su firma algebraica.',
    'Extender el objeto a estados mezcla ($\\sum\\omega_i=1$) y distinguir mezcla de superposición — con $\\mathrm{Tr}[\\hat\\rho^2]$ como detector de pureza.',
    'Manejar la representación matricial en una base arbitraria: $(\\rho)_{jk}=a_j(a_k)^*$, $\\mathrm{Tr}\\,\\hat\\rho=1$ y el promedio $\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]$.',
    'Deducir el puente térmico: la escalera $\\hat H^n\\Psi=E^n\\Psi$, la exponencial $e^{-\\beta\\hat H}\\Psi_j=e^{-\\beta E_j}\\Psi_j$ y $Q=\\mathrm{Tr}(e^{-\\beta\\hat H})$ con su invarianza demostrada.',
    'Cerrar el circuito con los resultados-firma $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}(e^{-\\beta\\hat H})}$ y $\\bar M=\\mathrm{Tr}[\\hat M\\hat\\rho]$: el ensemble canónico re-fundado y la doble lectura de TODAS las funciones de partición del curso.',
    'Formular la promesa no-ideal de la nota: ideal y no-ideal en la misma formulación — el horizonte que la Nota 31 exigió y la 32 abre.',
  ],

  examples: [
    {
      id: 'ex32-1',
      title: 'Mezcla contra superposición: el ejemplo de dos niveles',
      source: 'complement',
      statement:
        'La pág. 3 define la mezcla y las págs. 4–5 su matriz. Hágalo concreto en dos niveles.\n(a) Construya $\\hat\\rho$ del estado puro $|\\Psi\\rangle=\\frac1{\\sqrt2}\\left(|\\Phi_1\\rangle+|\\Phi_2\\rangle\\right)$ en la base $\\{|\\Phi_1\\rangle,|\\Phi_2\\rangle\\}$.\n(b) Construya $\\hat\\rho$ de la mezcla con $\\omega_1=\\omega_2=\\frac12$ sobre los mismos estados.\n(c) Compare diagonales, fuera de diagonal y $\\mathrm{Tr}[\\hat\\rho^2]$.\n(d) Calcule $\\langle\\hat A\\rangle$ en ambas para un operador con $A_{21}=A_{12}=a$ (y ceros en la diagonal) y explique la diferencia.',
      solution: [
        '**(a) La matriz del puro.** Los coeficientes: $a_1=a_2=\\frac1{\\sqrt2}$. Los elementos $(\\rho)_{jk}=a_j\\,(a_k)^*$:\n$$\\hat\\rho=\\begin{pmatrix}\\tfrac12&\\tfrac12\\\\[2pt]\\tfrac12&\\tfrac12\\end{pmatrix}$$\nLos elementos fuera de la diagonal son las COHERENCIAS: hablan de la relación de fase fija entre los dos niveles.',
        '**(b) La matriz de la mezcla.** $\\hat\\rho=\\frac12|\\Phi_1\\rangle\\langle\\Phi_1|+\\frac12|\\Phi_2\\rangle\\langle\\Phi_2|$:\n$$\\hat\\rho=\\begin{pmatrix}\\tfrac12&0\\\\[2pt]0&\\tfrac12\\end{pmatrix}$$\nMismas diagonales — al medir EN la base, ambos dan 50/50 — pero CERO fuera de diagonal: no hay fase relativa que conservar, porque no la hay.',
        '**(c) El detector.** Para el puro, $\\hat\\rho^2=\\hat\\rho$ (idempotencia, pág. 3) ⇒ $\\mathrm{Tr}[\\hat\\rho^2]=\\mathrm{Tr}\\,\\hat\\rho=1$. Para la mezcla: $\\hat\\rho^2=\\frac14\\hat I$ ⇒ $\\mathrm{Tr}[\\hat\\rho^2]=\\frac12$. La pureza distingue lo que las diagonales no pueden: $1$ = puro, $<1$ = mezcla.',
        '**(d) El promedio que las separa.** Con $A_{21}=A_{12}=a$: para el puro, $\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]=\\rho_{12}A_{21}+\\rho_{21}A_{12}=\\frac12a+\\frac12a=a$ — las coherencias contribuyen. Para la mezcla, los $\\rho_{12}=0$ matan el promedio: $\\langle A\\rangle=0$. Dos sistemas con las MISMAS poblaciones y promedios opuestos: la parte fuera de diagonal de $\\hat\\rho$ es física medible, no un formalismo.',
      ],
      result: '\\mathrm{Tr}[\\hat\\rho^2]=1\\ (\\text{puro}),\\qquad\\mathrm{Tr}[\\hat\\rho^2]=\\tfrac12\\ (\\text{mezcla 50/50}),\\qquad\\langle A\\rangle=a\\ (\\text{puro})\\ \\text{frente a}\\ 0\\ (\\text{mezcla})',
    },
    {
      id: 'ex32-2',
      title: 'El espín ½ en campo B: la traza que recupera la Nota 28',
      source: 'complement',
      statement:
        'El sistema de la Nota 28 (el paramagnetismo en su versión de un solo espín): $\\hat H=-\\mu_BB\\hat\\sigma_z$ con autoestados $|\\uparrow\\rangle,|\\downarrow\\rangle$.\n(a) Aplique la escalera operatorial a $e^{-\\beta\\hat H}$ y calcule $Q=\\mathrm{Tr}(e^{-\\beta\\hat H})$.\n(b) Construya $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{Q}$.\n(c) Calcule $\\langle\\hat\\sigma_z\\rangle=\\mathrm{Tr}[\\hat\\sigma_z\\hat\\rho]$ y recupere la ley $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ de la Nota 28.',
      solution: [
        '**(a) La exponencial sobre sus autoestados.** Por el resultado clave de la pág. 6: $e^{-\\beta\\hat H}|\\uparrow\\rangle=e^{-\\beta E_\\uparrow}|\\uparrow\\rangle=e^{+\\beta\\mu_BB}|\\uparrow\\rangle$ y $e^{-\\beta\\hat H}|\\downarrow\\rangle=e^{-\\beta\\mu_BB}|\\downarrow\\rangle$ (con $E_\\uparrow=-\\mu_BB$: el espín paralelo al campo es el nivel bajo, el acoplamiento $\\varepsilon_{spin}$ de la 28). Entonces\n$$Q=\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)=e^{\\beta\\mu_BB}+e^{-\\beta\\mu_BB}=2\\cosh(\\beta\\mu_BB)$$\n',
        '**(b) La ρ̂ canónica.** En la base $\\{|\\uparrow\\rangle,|\\downarrow\\rangle\\}$ la $\\hat\\rho$ es diagonal con los pesos de Boltzmann normalizados: $\\hat\\rho=\\frac12\\left(\\hat I+\\tanh(\\beta\\mu_BB)\\hat\\sigma_z\\right)$ — la matriz de Pauli del Hamiltoniano reaparece dentro de la $\\hat\\rho$ con el factor tanh. A alta temperatura ($\\beta\\mu_BB\\ll1$) es $\\frac12\\hat I$ (mezcla uniforme); a baja temperatura tiende al proyector $|\\uparrow\\rangle\\langle\\uparrow|$ (estado puro: la $\\hat\\rho$ térmica se vuelve idempotente en el límite $T\\to0$).',
        '**(c) El promedio y Curie.** $\\langle\\hat\\sigma_z\\rangle=\\mathrm{Tr}[\\hat\\sigma_z\\hat\\rho]$: el término con $\\hat I$ muere ($\\mathrm{Tr}\\,\\hat\\sigma_z=0$) y queda $\\frac12\\tanh(\\beta\\mu_BB)\\,\\mathrm{Tr}[\\hat\\sigma_z^2]=\\tanh(\\beta\\mu_BB)$ (con $\\mathrm{Tr}[\\hat\\sigma_z^2]=2$). Con la lectura de la Nota 28 — $M=\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right)=\\mu_BN\\langle\\hat\\sigma_z\\rangle$:\n$$M=\\mu_BN\\tanh(\\beta\\mu_BB)$$\nla ley de Curie de la pág. 4 de la Nota 28, recuperada con una traza. Y de paso su límite: a alta temperatura $\\tanh x\\approx x$ da $M\\approx\\frac{N\\mu_B^2}{k_BT}B$, la susceptibilidad $\\chi=\\frac{N\\mu_B^2}{k_BT}$ de Curie que la 28 dedujo desde los dos gases de Fermi desplazados.',
      ],
      result: 'Q=2\\cosh(\\beta\\mu_BB),\\qquad\\hat\\rho=\\tfrac12\\left(\\hat I+\\tanh(\\beta\\mu_BB)\\hat\\sigma_z\\right),\\qquad M=\\mu_BN\\tanh(\\beta\\mu_BB)',
    },
    {
      id: 'ex32-3',
      title: 'Una traza para el oscilador: q_ho, la Ξ de un modo y ⟨n⟩',
      source: 'complement',
      statement:
        'Complemento (no está en la nota; usa sus herramientas sobre material del curso): el oscilador armónico cuántico, $\\hat H|n\\rangle=\\hbar\\omega\\left(n+\\tfrac12\\right)|n\\rangle$, es la pieza del cristal de Einstein (Nota 20) y el modo único de la serie geométrica de la Nota 23.\n(a) Calcule $Q=\\mathrm{Tr}(e^{-\\beta\\hat H})$.\n(b) Identifique el resultado con las piezas del curso.\n(c) Calcule $\\langle\\hat n\\rangle=\\mathrm{Tr}[\\hat n\\hat\\rho]$ y reconozca el resultado.',
      solution: [
        '**(a) La traza.** En la base de autoestados $\\{|n\\rangle\\}$, el resultado clave de la pág. 6 hace la diagonal trivial: $\\left(e^{-\\beta\\hat H}\\right)_{nn}=e^{-\\beta\\hbar\\omega(n+1/2)}$, así que $Q=\\sum_{n=0}^\\infty e^{-\\beta\\hbar\\omega(n+1/2)}=e^{-\\beta\\hbar\\omega/2}\\,\\sum_{n=0}^\\infty\\left(e^{-\\beta\\hbar\\omega}\\right)^n$ — la serie geométrica del curso (Notas 18, 20, 23):\n$$Q=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}$$\n',
        '**(b) Las piezas del curso.** Es la $q$ del oscilador de la Nota 20 (el ladrillo de $Q=q^{3N}$ del cristal de Einstein) y la $\\Xi$ de un solo modo de Bose de la Nota 23 (la serie geométrica de $\\Xi^{BE}$): una sola traza reproduce las dos. El factor $e^{-\\beta\\hbar\\omega/2}$ es el punto cero de la $U$ de Einstein.',
        '**(c) El promedio.** Con $\\hat n|n\\rangle=n|n\\rangle$: $\\langle\\hat n\\rangle=\\frac{\\sum_n n\\,e^{-\\beta\\hbar\\omega(n+1/2)}}{Q}$. Con $x=e^{-\\beta\\hbar\\omega}$: $\\sum_n n x^n=\\frac{x}{(1-x)^2}$ y $Q=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-x}$, así que $\\langle\\hat n\\rangle=\\frac{x}{1-x}$, es decir\n$$\\langle\\hat n\\rangle=\\frac1{e^{\\beta\\hbar\\omega}-1}$$\n— la ocupación de Bose con $\\mu=0$ de la Nota 25: el fotón del cuerpo negro (22) y el fonón de Debye (24) son exactamente este promedio. La traza de la Nota 32 es la máquina que ya estaba funcionando en todo el curso aplicado.',
      ],
      result: 'Q=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}},\\qquad\\langle\\hat n\\rangle=\\frac1{e^{\\beta\\hbar\\omega}-1}',
    },
  ],

  exercises: [
    {
      id: 'ej32-1',
      title: 'La ρ̂ canónica de un sistema de dos niveles (y su pureza)',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'Considere el sistema de dos niveles con energías $\\varepsilon_1=0$ y $\\varepsilon_2=\\varepsilon$.\n(a) Escriba la $\\hat\\rho$ canónica en la base de autoestados.\n(b) Verifique $\\mathrm{Tr}\\,\\hat\\rho=1$.\n(c) Calcule $\\mathrm{Tr}[\\hat\\rho^2]$ y muestre que $\\hat\\rho^2\\neq\\hat\\rho$ — ¿en qué límites se recupera la idempotencia?\n(d) Identifique los pesos $\\omega_i$ con la mezcla de la pág. 3.',
      hint: 'En la base de autoestados la ρ̂ canónica es diagonal: sus entradas son los pesos de Boltzmann e^{−βε_i}/Q.',
      solution: [
        '**(a) La matriz diagonal.** En la base de autoestados, $e^{-\\beta\\hat H}$ es diagonal (la escalera de la pág. 6), con $Q=1+e^{-\\beta\\varepsilon}$:\n$$\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{Q}=\\begin{pmatrix}\\tfrac{1}{1+e^{-\\beta\\varepsilon}}&0\\\\[2pt]0&\\tfrac{e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}\\end{pmatrix}$$\n',
        '**(b) La traza.** $\\mathrm{Tr}\\,\\hat\\rho=\\frac{1+e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=1$ — la normalización de la pág. 5.',
        '**(c) La pureza.** $\\hat\\rho^2$ es diagonal con entradas $\\omega_i^2$: $\\hat\\rho^2\\neq\\hat\\rho$ siempre que $0<\\omega_i<1$ — la $\\hat\\rho$ canónica NO es idempotente (es mezcla, no estado puro). $\\mathrm{Tr}[\\hat\\rho^2]=\\frac{1+e^{-2\\beta\\varepsilon}}{\\left(1+e^{-\\beta\\varepsilon}\\right)^2}$, que tiende a 1 cuando $T\\to0$ ($\\omega_1\\to1$: la $\\hat\\rho$ colapsa al proyector del estado fundamental — ahí sí es idempotente) y a $\\frac12$ cuando $T\\to\\infty$ (mezcla uniforme). La pureza mide CUÁN mezcla es el estado térmico.',
        '**(d) La identificación.** Los pesos de la pág. 3 son aquí $\\omega_i=\\frac{e^{-\\beta E_i}}{Q}$ — la identificación que el apunte deja implícita: ensemble canónico = mezcla de Boltzmann. La $\\hat\\rho$ de la pág. 10 ES la $\\sum_i\\omega_i\\hat\\rho_i$ de la pág. 3 con esos pesos.',
      ],
    },
    {
      id: 'ej32-2',
      title: 'La invarianza, verificada con la base rotada 45°',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La demostración de la pág. 8 garantiza que $\\mathrm{Tr}(e^{-\\beta\\hat H})$ no depende de la base. Verifíquela explícitamente en el sistema de dos niveles del ejercicio anterior con la base rotada $|\\Phi_\\pm\\rangle=\\frac1{\\sqrt2}\\left(|\\Psi_1\\rangle\\pm|\\Psi_2\\rangle\\right)$.\n(a) Construya la matriz de $e^{-\\beta\\hat H}$ en la base nueva (los cuatro elementos, con la regla de la pág. 8).\n(b) Calcule su traza y compárela con $Q=1+e^{-\\beta\\varepsilon}$.\n(c) Señale en el cálculo dónde aparecen la $\\delta_{kl}$ y la suma de columnas de la demostración general.',
      hint: 'En la base rotada la matriz NO es diagonal: los cuatro elementos salen de (e^{−βĤ})_{ΦᵢΦⱼ} = Σₖ a*_{Φᵢ,k}·a_{Φⱼ,k}·e^{−βEₖ}.',
      solution: [
        '**(a) Los cuatro elementos.** Los coeficientes: $a_{\\Phi_\\pm,1}=\\pm\\frac1{\\sqrt2}$, $a_{\\Phi_\\pm,2}=\\frac1{\\sqrt2}$. Con la regla de la pág. 8, $\\left(e^{-\\beta\\hat H}\\right)_{\\Phi_i\\Phi_j}=\\sum_ka_{\\Phi_i,k}^*\\,a_{\\Phi_j,k}\\,e^{-\\beta E_k}$:\n$$\\left(e^{-\\beta\\hat H}\\right)_{\\Phi_+\\Phi_+}=\\left(e^{-\\beta\\hat H}\\right)_{\\Phi_-\\Phi_-}=\\tfrac12\\left(1+e^{-\\beta\\varepsilon}\\right),\\qquad\\left(e^{-\\beta\\hat H}\\right)_{\\Phi_+\\Phi_-}=\\left(e^{-\\beta\\hat H}\\right)_{\\Phi_-\\Phi_+}=\\tfrac12\\left(1-e^{-\\beta\\varepsilon}\\right)$$\n— la matriz ya NO es diagonal en la base rotada.',
        '**(b) La traza.** Sumando la diagonal: $\\mathrm{Tr}=\\frac12\\left(1+e^{-\\beta\\varepsilon}\\right)+\\frac12\\left(1+e^{-\\beta\\varepsilon}\\right)=1+e^{-\\beta\\varepsilon}=Q$ — IGUAL que en la base de autoestados, aunque fuera de diagonal la matriz ya no es cero. Ni la $\\hat\\rho$ ni los promedios $\\bar M=\\mathrm{Tr}[\\hat M\\hat\\rho]$ se inmutan: por eso la base es una elección de quien calcula, no del sistema.',
        '**(c) Dónde vivía la garantía.** La $\\delta_{kl}$ de la pág. 8 es la que colapsó la doble suma a una sola ($\\sum_ka_{ik}^*a_{jk}e^{-\\beta E_k}$); y la «suma de columnas = 1» ($\\sum_j|a_{jk}|^2=1$: aquí $\\frac12+\\frac12=1$ para cada autoestado viejo) es la que reparte exactamente los pesos. La demostración general no era un lujo: era la garantía de que $Q$ es un número físico.',
      ],
    },
    {
      id: 'ej32-3',
      title: 'Dos niveles, dos rutas para U y el pico Schottky',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El sistema de dos niveles ($\\varepsilon_1=0$, $\\varepsilon_2=\\varepsilon$) con la maquinaria de la nota.\n(a) Calcule $Q=\\mathrm{Tr}(e^{-\\beta\\hat H})$ y $U=\\mathrm{Tr}[\\hat H\\hat\\rho]$.\n(b) Verifique que $U=-\\frac{\\partial\\ln Q}{\\partial\\beta}$ (la ruta de McQuarrie, Nota 18a) da lo mismo.\n(c) Calcule $C_V=\\frac{\\partial U}{\\partial T}$, muestre que tiene un máximo y localícelo.\n(d) Compare con el pico de la Nota 31: ¿qué tienen en común y qué los distingue?',
      hint: 'Para el máximo: escribe C_V = k_B·x²/cosh²x con x = βε/2 y deriva respecto de x.',
      solution: [
        '**(a) La ruta de trazas.** $Q=1+e^{-\\beta\\varepsilon}$; $\\hat H$ es diagonal en la base de autoestados, así que $U=\\mathrm{Tr}[\\hat H\\hat\\rho]=\\frac{0\\cdot1+\\varepsilon\\,e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=\\frac{\\varepsilon}{e^{\\beta\\varepsilon}+1}$.',
        '**(b) La ruta canónica.** $-\\frac{\\partial\\ln Q}{\\partial\\beta}=-\\frac1Q\\frac{\\partial Q}{\\partial\\beta}=\\frac{\\varepsilon\\,e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=\\frac{\\varepsilon}{e^{\\beta\\varepsilon}+1}$ — la MISMA $U$: la fórmula de la Nota 18a (McQuarrie §17-3) es un teorema del formalismo de trazas, no una receta aparte.',
        '**(c) El pico Schottky.** Con $x=\\frac{\\beta\\varepsilon}{2}$: $U=\\frac\\varepsilon2\\left(1-\\tanh x\\right)$ y, derivando respecto de $T$ (con $x=\\frac{\\varepsilon}{2k_BT}$),\n$$C_V=k_B\\,\\frac{x^2}{\\cosh^2x}$$\nEl máximo: $\\frac{d}{dx}\\left(x^2\\mathrm{sech}^2x\\right)=0$ ⇒ $1=x\\tanh x$ ⇒ $x\\approx1.20$, es decir $k_BT\\approx\\frac{\\varepsilon}{2.4}\\approx0.42\\varepsilon$, con altura $C_V^{\\max}\\approx0.44\\,k_B$ por partícula. A ambos extremos ($T\\to0$ y $T\\to\\infty$) $C_V\\to0$: el sistema se satura.',
        '**(d) El contraste con la 31.** Común: ambos picos son de ORIGEN ESTADÍSTICO — estados que se van habilitando al subir $T$, no una anomalía de un modelo clásico. Distinto: el pico de dos niveles (Schottky) es la curva de un sistema CHICO — solo dos estados, altura $O(k_B)$ por partícula, y $C_V\\to0$ por arriba (saturación); el pico de la BEC es de un sistema MACROSCÓPICO con infinitos niveles, con $C_V$ que tiende a la asíntota $\\frac32R$ y una cúspide de pendiente discontinua en $T_c$ (Nota 31). Misma silueta, física muy distinta: el criterio es cuántos estados participan.',
      ],
    },
    {
      id: 'ej32-4',
      title: 'La ρ̂ gran canónica y el interruptor de las estadísticas',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Complemento integrador (la nota no la desarrolla; conecta la 32 con el bloque 29–31): el ensemble gran canónico de las Notas 17/23/25 también tiene su matriz densidad, $\\hat\\rho_{gc}=\\frac{e^{-\\beta\\left(\\hat H-\\mu\\hat N\\right)}}{\\Xi}$ con $\\Xi=\\mathrm{Tr}\\left(e^{-\\beta\\left(\\hat H-\\mu\\hat N\\right)}\\right)$. Aplíquela al problema de UN nivel de energía $\\varepsilon$ con ocupación $n=0,1,2,\\dots$ (Bose) o $n=0,1$ (Fermi).\n(a) Escriba $\\Xi$ en cada caso.\n(b) Calcule $\\langle\\hat n\\rangle=\\mathrm{Tr}[\\hat n\\hat\\rho_{gc}]$ en cada caso.\n(c) Muestre que con el interruptor de signo del denominador se recuperan las $\\langle n_k\\rangle$ de la Nota 25 — el espejo Bose/Fermi del curso como un cambio de signo en un operador.',
      hint: 'En la base de ocupaciones, Ĥ − μN̂ es diagonal: sus autovalores son (ε − μ)·n, nivel por nivel.',
      solution: [
        '**(a) Las Ξ de un nivel.** En la base de ocupaciones $|n\\rangle$ (con $n=0,1,2,\\dots$ para Bose y $n=0,1$ para Fermi), el operador $\\hat H-\\mu\\hat N$ es diagonal con autovalores $(\\varepsilon-\\mu)n$. La traza es una suma geométrica:\n$$\\Xi^{BE}=\\sum_{n=0}^\\infty e^{-\\beta(\\varepsilon-\\mu)n}=\\frac1{1-e^{-\\beta(\\varepsilon-\\mu)}},\\qquad\\Xi^{FD}=1+e^{-\\beta(\\varepsilon-\\mu)}$$\n— la serie geométrica de la Nota 23 y su prima fermiónica, ahora como trazas.',
        '**(b) Los promedios.** $\\langle\\hat n\\rangle=\\mathrm{Tr}[\\hat n\\hat\\rho_{gc}]$: con $x=e^{-\\beta(\\varepsilon-\\mu)}$, para Bose $\\frac{\\sum_n n x^n}{\\sum_n x^n}=\\frac{x}{1-x}$ y para Fermi $\\frac{0\\cdot1+1\\cdot x}{1+x}=\\frac{x}{1+x}$.',
        '**(c) El interruptor.** Re-escribiendo con $z=e^{\\beta\\mu}$: las $\\Xi$ de un nivel se escriben $\\Xi^{BE}=\\frac1{1-ze^{-\\beta\\varepsilon}}$ y $\\Xi^{FD}=1+ze^{-\\beta\\varepsilon}$ (la fugacidad de la 25 renombrada, ahora dentro de la traza), y las ocupaciones\n$$\\langle\\hat n\\rangle^{BE}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}-1},\\qquad\\langle\\hat n\\rangle^{FD}=\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}$$\n— las distribuciones $\\langle n_k\\rangle$ de la Nota 25 (pág. 4), recuperadas de UNA sola fórmula de trazas cuyo único interruptor es el signo del denominador (el tope de ocupación que entra en la suma: $\\infty$ o $1$). La $\\hat\\rho$ gran canónica es el objeto que estaba detrás de TODO el bloque 29–31: el espejo Bose/Fermi (Notas 29–31 frente a 25–27) es un cambio de signo dentro de un mismo operador — exactamente la relectura operatorial que la Nota 32 propone para el curso entero.',
      ],
    },
  ],

  applications: [
    'La **doble lectura de TODO el curso**: la $Q$ de la Nota 16, las $q$ de la 18/18a y la $\\Xi$ de la 17/23 pueden re-escribirse como trazas $\\mathrm{Tr}(e^{-\\beta\\hat H})$ — cada resultado ya analizado adquiere su lectura operatorial (contar microestados ↔ trazar operadores): el eje de re-lectura de la Fase 2.',
    'El **cierre circular 28↔32**: la $\\hat\\rho$ del espín ½ en campo $B$ recupera $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ — la ley de Curie re-derivada por una traza; el mismo esquema funciona para cualquier sistema de dos niveles (resonancia, defectos, qubits).',
    'El **oscilador re-fundado**: una sola traza entrega la $q$ de Einstein (20), la $\\Xi$ de un modo de Bose (23) y la ocupación $\\langle n\\rangle=\\frac1{e^{\\beta\\hbar\\omega}-1}$ de la 25 — el fotón del cuerpo negro (22) y el fonón de Debye (24) son promedios con la misma $\\hat\\rho$.',
    'La **promesa no-ideal** (la motivación explícita de la nota): las interacciones entran en $\\hat H$ y la receta de promedios no cambia — el gas de Bose interactuante que la Nota 31 exige para el He-4, la teoría de perturbaciones y las matrices densidad reducidas son el horizonte que el curso deja marcado sin recorrer.',
    'El **detector de pureza** $\\mathrm{Tr}[\\hat\\rho^2]$: el observable que distingue mezcla de superposición — la puerta conceptual a la física de la información cuántica y a la descripción de subsistemas entrelazados.',
  ],

  synthesis: [
    'El estado puro se resume en un operador: $\\hat\\rho_i=|\\Psi_i\\rangle\\langle\\Psi_i|$, proyector idempotente ($\\hat\\rho_i^2=\\hat\\rho_i$) — la firma algebraica de pureza.',
    'La mezcla $\\hat\\rho=\\sum\\omega_i\\hat\\rho_i$ ($\\sum\\omega_i=1$) pone la capa clásica sobre la cuántica: el ensemble sin colapsar superposiciones; $\\mathrm{Tr}[\\hat\\rho^2]<1$ la delata.',
    'La traza resume invariablemente: $\\mathrm{Tr}\\,\\hat\\rho=1$ y $\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]$ en cualquier base — la definición (pág. 5) antes que el teorema (pág. 8).',
    'La escalera $\\hat H^n\\Psi_j=E_j^n\\Psi_j$ hace del factor de Boltzmann un operador: $e^{-\\beta\\hat H}\\Psi_j=e^{-\\beta E_j}\\Psi_j$ — la bisagra Boltzmann↔Dirac.',
    '$Q=\\mathrm{Tr}(e^{-\\beta\\hat H})$: la función de partición de la Nota 16 era la diagonal sumada de un operador — contar ↔ trazar, la misma física.',
    'La $\\hat\\rho$ canónica ($\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}(e^{-\\beta\\hat H})}$, con $\\bar M=\\mathrm{Tr}[\\hat M\\hat\\rho]$) re-funda el ensemble; la identificación $\\omega_i=\\frac{e^{-\\beta E_i}}{Q}$ conecta la mezcla de la pág. 3 con la térmica de la pág. 10; y la promesa no-ideal queda abierta: las interacciones entran en $\\hat H$, no en la receta.',
  ],

  date: '27-5-2025',
  syllabus: 'U5 · Tema 33',
  provenance:
    'Base: Nota 32 del profesor (clase del 27-5-2025 — la última nota recibida del curso, 10 págs.) — análisis statistical-knowledge/notes/NOTA_32.md y transcripción TRANS-L3-N32.md. El cuerpo sigue el apunte página a página (proyector, idempotencia, mezcla, representación matricial, traza, escalera operatorial, invarianza demostrada, ρ̂ canónica). Las completaciones marcadas (el conjugado en (ρ)ⱼₖ, la identificación ωᵢ = e^{−βEᵢ}/Q, la tabla de las dos ρ, el ejemplo del espín ½ que recupera la Nota 28 y la verificación con base rotada) desarrollan las lagunas §F registradas del análisis conforme a DIDACTIC_ORIENTATION.md; la ρ̂ gran canónica y el oscilador re-fundado (ejemplo 3 y ejercicio 4) son el complemento registrado en el tema DENSITY_MATRIX.md — no están en la nota del profesor.',
}
