// ════════════════════════════════════════════════════════════════════════════
// NOTA 32 — LA MATRIZ DENSIDAD: EL ENSEMBLE CANÓNICO COMO OBJETO CUÁNTICO
// ════════════════════════════════════════════════════════════════════════════
// Clase completa construida SOLO a partir del análisis de la nota del
// profesor (statistical-knowledge/notes/NOTA_32.md — 10 págs., clase del
// 27-5-2025: la ÚLTIMA nota recibida del curso) y de la orientación
// didáctica registrada (DIDACTIC_ORIENTATION.md §Lote 3 y el tema
// DENSITY_MATRIX.md): nada se inventa.
//
// La nota RE-FUNDA el formalismo del curso: el ensemble canónico de la
// Nota 16 deja de ser «contar microestados» y pasa a ser un operador
// cuántico (ρ̂ = e^{−βĤ}/Tr e^{−βĤ}) — y su motivación explícita es el paso
// hacia los sistemas no ideales (las interacciones que la Nota 31 dejó
// fuera: «requires techniques … which include interactions» ↔ «both ideal
// and non-ideal systems»). Los ejercicios del enriquecimiento cierran el
// círculo 28↔32 (la ρ̂ del espín ½ recupera la ley de Curie) y re-leen el
// oscilador del curso (Notas 20/23/25) como una sola traza.

import type { SmLesson } from '../types'

export const LESSON_32: SmLesson = {
  id: 'sm-32',
  nota: 'Nota 32',
  originalTitle: "The Density Matrix",
  lote: 3,
  order: 26,
  title: "La matriz densidad: el ensemble canónico como objeto cuántico",
  tagline: "ρ=Σω_i|Ψ_i⟩⟨Ψ_i|, Tr ρ=1, ⟨A⟩=Tr[ρA] y Q=Tr(e^{−βĤ}): la re-fundación del curso que abarca sistemas ideales y con interacciones.",
  difficulty: 3,
  pages: 10,
  figure: 'phase-space',
  vignette:
    'Es la **última nota recibida del curso** (clase del 27-5-2025) — y en lugar de añadir un sistema más, el profesor vuelve a las bases: ¿qué ES la $Q$ que venimos usando desde la Nota 16? La motivación está escrita en la primera línea del apunte: «The density matrix formalism of quantum mechanics has important implications in Statistical Mechanics and allows a more general treatment of systems … it is possible to study in the same formulation both ideal and non-ideal systems» — el empalme literal con el cierre de la Nota 31 («the treatment requires techniques of Stat. Mech. which include interactions»): la herramienta con la que la Mecánica Estadística toca lo que el gas ideal no pudo.\n\nLa construcción es una escalera que arranca en la MQ del propio estudiante (la notación de Dirac y los autoestados de $\\hat H$ — el mismo prerrequisito que la Nota 18 citó de Griffiths §5.1): el estado puro y su **operador densidad** $\\hat\\rho_i=|\\Psi_i\\rangle\\langle\\Psi_i|$, un proyector que cumple la **idempotencia** $(\\hat\\rho_i)^2=\\hat\\rho_i$; la **mezcla** $\\hat\\rho=\\sum_i\\omega_i\\hat\\rho_i$ — la capa probabilística clásica sobre los estados cuánticos; la representación matricial en una base cualquiera, con $\\mathrm{Tr}\\,\\hat\\rho=1$ y el promedio $\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]$; y la conexión térmica: la escalera operatorial $\\hat H^n\\Psi=E^n\\Psi$ convierte el factor de Boltzmann en operador, $e^{-\\beta\\hat H}\\Psi_j=e^{-\\beta E_j}\\Psi_j$.\n\nEl remate son los dos resultados-firma de la pág. 10: $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}(e^{-\\beta\\hat H})}$ y $\\bar M=\\mathrm{Tr}[\\hat M\\hat\\rho]$ — el ensemble canónico re-fundado como objeto cuántico. Con ellos, TODAS las funciones de partición del curso (la $Q$ de la 16, las $q$ de la 18/18a, la $\\Xi$ de la 17/23) adquieren una segunda lectura: contar estados ↔ trazar operadores. La nota deja la promesa no-ideal como horizonte marcado — la puerta que el curso abre y no cruza.',
  setup: [
    'El estado puro: la ecuación de Schrödinger leída como problema de autovalores, $\\hat H\\Psi=E\\Psi$, con sus conjuntos $\\{\\Psi_m\\}$ y $\\{E_m\\}$ — «each wavefunction $\\Psi_i$ characterizes a given state "i" with energy $E_i$» (las grafías «Schrodiger» y «wavefunctron» del original se conservan en las citas). Un estado $\\Psi_i$ del conjunto es un **pure state**.',
    'La notación de Dirac: $\\Psi_i\\equiv|\\Psi_i\\rangle$. Para N partículas, $\\Psi_i\\equiv\\Psi(\\vec r_1,\\vec r_2,\\dots,\\vec r_N)$ — las «particle coordinates»; con espín, $\\Psi_i(\\vec r_1s_1,\\dots,\\vec r_Ns_N)$ — las «spin coordinates»: el formalismo se construye YA listo para fermiones y para interacciones.',
    'Los operadores del escenario: $\\hat{\\vec p}_i=-i\\hbar\\vec\\nabla_{\\vec r_i}$ y $\\hat H=\\hat T+\\hat V$. El apunte escribe $\\hat T=\\sum_i\\frac{\\hbar^2}{2m}\\nabla^2_{\\vec r_i}$ SIN el signo menos — desliz registrado: el operador cinético es $\\hat T=-\\sum_i\\frac{\\hbar^2}{2m}\\nabla^2_{\\vec r_i}$.',
    'El objeto central, definido en la pág. 2: «The density operator (or density matrix) corresponding to this pure state is $\\rho_i^N=|\\Psi_i\\rangle\\langle\\Psi_i|$» — el producto exterior del ket por su bra (el apunte omite las coordenadas desde la pág. 3: «we skip in our notation the coordinates»).',
    'La mezcla (pág. 3): $\\hat\\rho^N=\\sum_i\\omega_i|\\Psi_i\\rangle\\langle\\Psi_i|$ con $\\sum_i\\omega_i=1$ — probabilidades CLÁSICAS sobre estados cuánticos: la puerta conceptual al ensemble.',
    'El espacio de Hilbert y la base auxiliar: $\\{|\\Phi_j\\rangle\\}_{j=1}^M$ con «we assume a finite set $j=1,\\cdots M$» — finito «por comodidad»; el salto $M\\to\\infty$ del espacio real no se discute.',
    'La expansión $|\\Psi_i\\rangle=\\sum_{j=1}^Ma_j^i|\\Phi_j\\rangle$ y los elementos matriciales $(\\rho_i)_{jk}=a_j^i\\,(a_k^i)^*$ — el apunte omite el conjugado (laguna registrada); con él, la matriz es hermítica: $(\\rho)_{jk}=(\\rho)_{kj}^*$.',
    'La traza, definida en la pág. 5: «The Trace Tr is the summation over diagonal terms» — la definición llega ANTES que el teorema de invarianza de la pág. 8.',
    'El ensemble canónico de las Notas 16 y 18a, que esta nota re-funda: $Q=\\sum_je^{-\\beta E_j}$ con $\\beta=\\frac1{k_BT}$, y los promedios $\\bar M=\\frac{\\sum_jM_je^{-\\beta E_j}}{\\sum_je^{-\\beta E_j}}$.',
    'Colisión notacional (una línea aclaratoria): el apunte usa la MISMA letra $\\rho$ para el proyector puro (pág. 3) y para el operador térmico canónico (pág. 10) — son dos objetos distintos unidos por la misma fórmula de promedios; aquí el puro lleva $\\hat\\rho_i$ y el térmico $\\hat\\rho$.',
  ],
  derivation: {
    intro:
      'La cadena de la nota: montar el objeto (estado puro → proyector $\\hat\\rho_i$ → idempotencia), ensancharlo a la mezcla ($\\omega_i$), representarlo en una base cualquiera (elementos $(\\rho)_{jk}$, traza, normalización) y promediar con él ($\\langle A\\rangle=\\mathrm{Tr}[\\rho A]$). Después, el puente térmico: la escalera operatorial $\\hat H^n\\Psi_j=E_j^n\\Psi_j$ que convierte $e^{-\\beta\\hat H}$ en el operador cuyo autovalor es $e^{-\\beta E_j}$; la suma de Boltzmann como traza, $Q=\\mathrm{Tr}(e^{-\\beta\\hat H})$; la invarianza de la traza ante cambio de base (demostrada con la $\\delta_{kl}$ reciclada de las Notas 18/19); y el cierre: los promedios del ensemble y la identificación de $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}(e^{-\\beta\\hat H})}$ con $\\bar M=\\mathrm{Tr}[\\hat M\\hat\\rho]$.',
    steps: [
      {
        title: 'El estado puro: la materia prima',
        text: 'La ecuación de Schrödinger como problema de autovalores, $\\hat H\\Psi=E\\Psi$, entrega el conjunto completo de autofunciones y autovalores $\\{\\Psi_m\\}$, $\\{E_m\\}$ para un mismo Hamiltoniano. Cada $\\Psi_i$ caracteriza un estado "i" con energía $E_i$ — y ese es el **estado puro**: la preparación más simple de un sistema cuántico, la que se describe con UN vector. En notación de Dirac, $\\Psi_i\\equiv|\\Psi_i\\rangle$; para N partículas $\\Psi_i(\\vec r_1,\\dots,\\vec r_N)$ y, con espín, $\\Psi_i(\\vec r_1s_1,\\dots,\\vec r_Ns_N)$. El profesor monta el marco completo de coordenadas desde el inicio: el formalismo nace listo para fermiones y para interacciones.',
      },
      {
        title: 'El operador densidad del estado puro',
        text: '«The density operator (or density matrix) corresponding to this pure state is»\n$$\\hat\\rho_i^N=|\\Psi_i\\rangle\\langle\\Psi_i|$$\n— el producto exterior del ket por su bra. Qué hace: actúa sobre cualquier estado $|\\phi\\rangle$ devolviendo $\\hat\\rho_i|\\phi\\rangle=|\\Psi_i\\rangle\\langle\\Psi_i|\\phi\\rangle$ — conserva solo la componente a lo largo del estado puro. Es un operador como los que la MQ del estudiante ya maneja; la novedad es convertirlo en EL objeto que resume el estado (y desde la pág. 3 el apunte omite las coordenadas: «we skip in our notation the coordinates»).',
      },
      {
        title: 'La idempotencia: la firma algebraica del estado puro',
        text: 'Con la normalización $\\langle\\Psi_i|\\Psi_i\\rangle=1$, aplicar el operador al propio estado no lo recorta: $\\hat\\rho_i^N|\\Psi_i\\rangle=|\\Psi_i\\rangle\\langle\\Psi_i|\\Psi_i\\rangle=|\\Psi_i\\rangle$. Y multiplicando el operador por sí mismo:\n$$\\left(\\hat\\rho_i^N\\right)^2=|\\Psi_i\\rangle\\underbrace{\\langle\\Psi_i|\\Psi_i\\rangle}_{1}\\langle\\Psi_i|=\\hat\\rho_i^N$$\n«This is called the idempotency condition. It is satisfied for pure states» — el recuadro de la pág. 3. La condición $\\hat\\rho^2=\\hat\\rho$ es el DETECTOR algebraico de pureza: si un $\\hat\\rho$ no la cumple, no describe un estado puro.',
      },
      {
        title: 'La mezcla: la capa clásica sobre la capa cuántica',
        text: '«For a non-pure or mixed state»:\n$$\\hat\\rho^N=\\sum_i\\omega_i\\,|\\Psi_i\\rangle\\langle\\Psi_i|=\\sum_i\\omega_i\\,\\hat\\rho_i^N,\\qquad\\sum_i\\omega_i=1$$\n— una mezcla CLÁSICA de estados cuánticos: con probabilidad $\\omega_i$ el sistema está en el estado puro $i$. Esta es la puerta conceptual al ensemble: la Mecánica Estadística nunca sabe en qué estado está el sistema, y aquí esa ignorancia entra como pesos $\\omega_i$ sin colapsar las superposiciones. Qué pesos concretos: eso lo decidirá el ensemble — la derivación lo identifica al final con $\\omega_i=\\frac{e^{-\\beta E_i}}{Q}$.',
      },
      {
        title: 'La representación matricial: la matriz de la matriz densidad',
        text: 'En el espacio de Hilbert siempre hay otra base $\\{|\\Phi_j\\rangle\\}_{j=1}^M$, y en ella se expande $|\\Psi_i\\rangle=\\sum_{j=1}^Ma_j^i|\\Phi_j\\rangle$. Sustituyendo en el proyector y agrupando:\n$$\\hat\\rho_i=\\sum_j\\sum_k|\\Phi_j\\rangle\\,(\\rho_i)_{jk}\\,\\langle\\Phi_k|,\\qquad(\\rho_i)_{jk}=a_j^i\\,(a_k^i)^*$$\n(el apunte omite el conjugado $^*$ — errata registrada; con él, la matriz es hermítica). La notación vectorial del apunte — $\\vec a^{\\,iT}\\vec a^{\\,i}=\\underline\\rho_i$ con sus tachones de corrección en vivo, págs. 4–5 — es esta misma pieza escrita como producto de un vector columna por su fila.',
      },
      {
        title: 'La traza: la normalización hecha suma de diagonal',
        text: 'Los elementos diagonales $(\\rho_i)_{kk}=a_k^i(a_k^i)^*=|a_k^i|^2$ son las probabilidades de encontrar el estado $k$ de la base al medir. Su suma:\n$$\\mathrm{Tr}\\,\\hat\\rho_i=\\sum_k(\\rho_i)_{kk}=\\sum_ka_k^i\\,(a_k^i)^*=\\langle\\Psi_i|\\Psi_i\\rangle=1$$\n— el recuadro de la pág. 5. «The Trace Tr is the summation over diagonal terms»: la normalización cuántica deja de ser una integral y se convierte en la suma de la diagonal de una matriz. Que esa suma no dependa de la base elegida se demostrará en el paso 11 — aquí solo se define; primero la definición, después el teorema (el orden del profesor).',
      },
      {
        title: 'El promedio: ⟨A⟩ = Tr[ρA]',
        text: 'El valor esperado cuántico de un observable en el estado puro, pasado por la expansión en la base $\\{|\\Phi_j\\rangle\\}$:\n$$\\langle A\\rangle=\\langle\\Psi_i|\\hat A|\\Psi_i\\rangle=\\sum_j\\sum_ka_j^i\\,(a_k^i)^*\\,\\langle\\Phi_k|\\hat A|\\Phi_j\\rangle=\\sum_j\\sum_k(\\rho_i)_{jk}\\,A_{kj}=\\mathrm{Tr}\\left[\\hat\\rho_i\\hat A\\right]$$\n(el apunte, pág. 5, escribe la doble suma con los conjugados omitidos — errata registrada; con ellos, $\\sum\\sum(\\rho)_{jk}A_{kj}$ es exactamente la regla del producto de matrices y su traza). La fórmula-eje del formalismo: vale igual para el puro que para la mezcla — con $\\hat\\rho=\\sum\\omega_i\\hat\\rho_i$, el mismo $\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]$ promedia la capa clásica y la cuántica de una sola vez.',
      },
      {
        title: 'El puente térmico: la escalera operatorial',
        text: '«In statistical mechanics we have partition functions and average values … for a Canonical ensemble we have $Q=\\sum_je^{-\\beta E_j}$ … However, because the system is a quantum system, $E_j$ is the eigenvalue of the Schrödinger equation». Si el peso de Boltzmann habla de autovalores, tiene que haber un OPERADOR detrás. La escalera (pág. 6): de $\\hat H\\Psi_j=E_j\\Psi_j$ sale $\\hat H\\hat H\\,\\Psi_j=E_jE_j\\,\\Psi_j$, es decir\n$$\\hat H^2\\Psi_j=E_j^2\\,\\Psi_j,\\qquad\\text{y en general}\\qquad\\hat H^n\\Psi_j=E_j^{\\,n}\\,\\Psi_j$$\n— cada potencia del operador, aplicada a su autoestado, se convierte en la misma potencia del autovalor. El paso abstracto ($e^{-\\beta\\hat H}$) se gana con estos dos peldaños concretos primero.',
      },
      {
        title: 'La exponencial del operador',
        text: 'El operador exponencial está DEFINIDO por su serie — es la única manera sensata de exponer un operador. Aplicándola al autoestado (pág. 6):\n$$e^{-\\beta\\hat H}\\,\\Psi_j=\\left(\\sum_{n=0}^\\infty\\frac{(-\\beta)^n}{n!}\\hat H^n\\right)\\Psi_j=\\sum_{n=0}^\\infty\\frac{(-\\beta)^n}{n!}\\,\\hat H^n\\Psi_j=\\sum_{n=0}^\\infty\\frac{(-\\beta)^n}{n!}\\,E_j^{\\,n}\\Psi_j=e^{-\\beta E_j}\\,\\Psi_j$$\n— el autovalor de la EXPONENCIAL es la exponencial del autovalor: la serie del operador sobre $\\Psi_j$ se convierte en la serie numérica que define $e^{-\\beta E_j}$. Este resultado es la bisagra que conecta a Boltzmann con Dirac.',
      },
      {
        title: 'Q como traza',
        text: 'Multiplicando por $\\Psi_j^*$ e integrando (con $\\int\\Psi_j^*\\Psi_j\\,d\\tau=1$): $\\int\\Psi_j^*e^{-\\beta\\hat H}\\Psi_j\\,d\\tau=e^{-\\beta E_j}$ — el elemento de matriz DIAGONAL del operador exponencial es el peso de Boltzmann del estado. Entonces (pág. 7), con los elementos de matriz $\\left(e^{-\\beta\\hat H}\\right)_{ij}=\\int\\Psi_i^*e^{-\\beta\\hat H}\\Psi_j\\,d\\tau$:\n$$Q=\\sum_je^{-\\beta E_j}=\\sum_j\\int\\Psi_j^*\\,e^{-\\beta\\hat H}\\,\\Psi_j\\,d\\tau=\\sum_j\\left(e^{-\\beta\\hat H}\\right)_{jj}=\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)$$\nLa función de partición de la Nota 16 — la suma sobre estados — es la diagonal sumada de un operador: CONTAR se volvió TRAZAR.',
      },
      {
        title: 'La invarianza de la traza (demostrada)',
        text: '¿Y si se cambia de base? La pág. 8 lo demuestra. Expandiendo la base nueva en la de autoestados, $\\Phi_i^*=\\sum_ka_k^*\\Psi_k^*$ y $\\Phi_j=\\sum_la_l^j\\Psi_l$ (el apunte alterna las grafías Φ/Ψ de los coeficientes — la estructura no depende de eso):\n$$\\int\\Phi_i^*\\,e^{-\\beta\\hat H}\\,\\Phi_j\\,d\\tau=\\sum_k\\sum_la_{ik}^*a_{jl}\\,e^{-\\beta E_l}\\underbrace{\\int\\Psi_k^*\\Psi_l\\,d\\tau}_{\\delta_{kl}}=\\sum_ka_{ik}^*a_{jk}\\,e^{-\\beta E_k}$$\n— la ortonormalidad $\\delta_{kl}$ (la misma pieza de las Notas 18/19) colapsa la doble suma. Con $i=j$ y sumando sobre $j$: el paréntesis $\\sum_ja_{jk}^*a_{jk}=1$ (columnas ortonormales de la matriz de cambio de base), y queda $\\sum_ke^{-\\beta E_k}=Q$ — IGUAL que antes. La traza no depende de la base: por eso $Q$ es un número físico y no un artefacto de coordenadas.',
      },
      {
        title: 'El cierre: ρ̂ canónica y la ley de promedios',
        text: 'El promedio del ensemble (Nota 16), $\\bar M=\\frac{\\sum_jM_je^{-\\beta E_j}}{\\sum_je^{-\\beta E_j}}$, con el valor cuántico $M_j=\\int\\Psi_j\\hat M\\Psi_j\\,d\\tau$. El paso fino de la pág. 9: el escalar $e^{-\\beta E_j}$ puede ENTRAR en la integral — porque sobre $\\Psi_j$ vale $e^{-\\beta E_j}=e^{-\\beta\\hat H}$ (el resultado clave usado al revés):\n$$\\sum_jM_je^{-\\beta E_j}=\\sum_j\\int\\Psi_j\\,\\hat M\\,e^{-\\beta\\hat H}\\,\\Psi_j\\,d\\tau=\\sum_j\\left(\\hat M\\,e^{-\\beta\\hat H}\\right)_{jj}=\\mathrm{Tr}\\left(\\hat M\\,e^{-\\beta\\hat H}\\right)$$\n«Identifying» (pág. 10, los dos recuadros finales):\n$$\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)},\\qquad\\qquad\\bar M=\\mathrm{Tr}\\left[\\hat M\\hat\\rho\\right]$$\n— la matriz densidad del ensemble canónico: la misma fórmula $\\langle A\\rangle=\\mathrm{Tr}[\\rho A]$ de la pág. 5, ahora con la $\\hat\\rho$ térmica. Y la identificación que cierra el círculo con la mezcla del paso 4 (explícita como complemento, pues el apunte la deja al lector): $\\hat\\rho=\\sum_i\\omega_i\\hat\\rho_i$ con $\\omega_i=\\frac{e^{-\\beta E_i}}{Q}$ — el «contar» de la Nota 14 y el «trazar» de esta nota son la misma física.',
      },
    ],
  },
  keyResults: [
    { label: 'El operador densidad (puro)', latex: '\\hat\\rho_i^N=|\\Psi_i\\rangle\\langle\\Psi_i|', note: 'Pág. 2: el proyector sobre el estado puro — «density operator (or density matrix)».' },
    { label: 'Idempotencia', latex: '\\left(\\hat\\rho_i^N\\right)^2=\\hat\\rho_i^N', note: 'Pág. 3 (recuadrado): «satisfied for pure states» — el detector algebraico de pureza.' },
    { label: 'La mezcla', latex: '\\hat\\rho^N=\\sum_i\\omega_i\\,|\\Psi_i\\rangle\\langle\\Psi_i|,\\qquad\\sum_i\\omega_i=1', note: 'Pág. 3: la capa probabilística clásica sobre los estados cuánticos — la puerta al ensemble.' },
    { label: 'Elementos y normalización', latex: '(\\rho_i)_{jk}=a_j^i\\,(a_k^i)^*,\\qquad\\mathrm{Tr}\\,\\hat\\rho_i=\\sum_k(\\rho_i)_{kk}=1', note: 'Pág. 5 (recuadrado): el apunte omite el conjugado; con él, ρ es hermítica.' },
    { label: 'El promedio', latex: '\\langle A\\rangle=\\mathrm{Tr}\\left[\\hat\\rho\\hat A\\right]', note: 'Pág. 5: la fórmula-eje — vale para puro y mezcla, en cualquier base.' },
    { label: 'La exponencial del operador', latex: 'e^{-\\beta\\hat H}\\,\\Psi_j=\\left(\\sum_{n=0}^\\infty\\frac{(-\\beta)^n}{n!}\\hat H^n\\right)\\Psi_j=e^{-\\beta E_j}\\,\\Psi_j', note: 'Pág. 6: el autovalor de la exponencial es la exponencial del autovalor (la escalera ĤⁿΨ=EⁿΨ).' },
    { label: 'Q como traza', latex: 'Q=\\sum_j\\left(e^{-\\beta\\hat H}\\right)_{jj}=\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)', note: 'Pág. 7; invariante ante cambio de base (demostrado, pág. 8).' },
    { label: 'Los resultados-firma', latex: '\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)},\\qquad\\bar M=\\mathrm{Tr}\\left[\\hat M\\hat\\rho\\right]', note: 'Pág. 10 (recuadrados): el ensemble canónico re-fundado como objeto cuántico.' },
  ],
  hints: [
    {
      id: 'h32-1',
      kind: 'reconocimiento',
      title: '¿Qué problema resuelve la matriz densidad?',
      text: 'El estado puro se describe con un vector |Ψ⟩ — pero la Mecánica Estadística nunca sabe en qué estado está el sistema: maneja PROBABILIDADES sobre estados. La matriz densidad es el objeto que carga ambas cosas a la vez: la mecánica cuántica de cada estado y la ignorancia clásica del ensemble.',
      application: {
        steps: [
          { title: 'El problema del vector', text: 'Con «el sistema está en $|\\Psi\\rangle$» no hay cómo escribir «con probabilidad $\\omega_1$ está en $|\\Psi_1\\rangle$ y con $\\omega_2$ en $|\\Psi_2\\rangle$» — el vector describe UNA preparación. Y una superposición no sirve: $\\frac1{\\sqrt2}\\left(|1\\rangle+|2\\rangle\\right)$ es un estado PURO con interferencias; la mezcla 50/50 no las tiene.' },
          { title: 'El objeto que sí puede', text: '$\\hat\\rho=\\sum_i\\omega_i|\\Psi_i\\rangle\\langle\\Psi_i|$ lleva los $|\\Psi_i\\rangle$ (capa cuántica) y los $\\omega_i$ con $\\sum\\omega_i=1$ (capa clásica). Y todo promedio se hace igual: $\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]$.' },
          { title: 'El cierre del curso', text: 'La $\\hat\\rho$ térmica del final, $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{Q}$, es exactamente esta mezcla con $\\omega_i=\\frac{e^{-\\beta E_i}}{Q}$ — los pesos del ensemble canónico de la Nota 16. El objeto estaba construido para ese momento.' },
        ],
      },
    },
    {
      id: 'h32-2',
      kind: 'planteamiento',
      title: 'Idempotencia: por qué ρ² = ρ SOLO para puros',
      text: 'La condición ρ̂² = ρ̂ parece un detalle algebraico, pero es la firma del estado puro. Verificarla en la mezcla enseña por qué: los pesos al cuadrado no suman 1.',
      application: {
        steps: [
          { title: 'El puro, con las manos', text: '$\\hat\\rho_i^2=|\\Psi_i\\rangle\\langle\\Psi_i|\\Psi_i\\rangle\\langle\\Psi_i|=|\\Psi_i\\rangle\\cdot1\\cdot\\langle\\Psi_i|=\\hat\\rho_i$ — el «1» es la normalización. Proyectar dos veces es proyectar una vez.' },
          { title: 'La mezcla, con las manos', text: 'Para $\\hat\\rho=\\omega_1\\hat\\rho_1+\\omega_2\\hat\\rho_2$ con $|\\Psi_1\\rangle,|\\Psi_2\\rangle$ ortonormales: $\\hat\\rho^2=\\omega_1^2\\hat\\rho_1+\\omega_2^2\\hat\\rho_2$ — los pesos van al cuadrado, y $\\omega_1^2+\\omega_2^2<1$ salvo que uno valga 1. Luego $\\hat\\rho^2\\neq\\hat\\rho$: la mezcla no es idempotente.' },
          { title: 'El detector', text: 'La cantidad $\\mathrm{Tr}[\\hat\\rho^2]$ (la «pureza») vale exactamente 1 para el puro y $\\sum\\omega_i^2<1$ para la mezcla — un observable que distingue mezcla de superposición sin ambigüedad: las diagonales de $\\hat\\rho$ pueden ser idénticas en ambos casos; la pureza, no.' },
        ],
      },
    },
    {
      id: 'h32-3',
      kind: 'planteamiento',
      title: 'Por qué la TRAZA',
      text: 'Los promedios no pueden depender de la base con la que uno elija trabajar — si no, no serían físicos. La traza es la operación que lo garantiza, y la nota la introduce dos veces: primero como definición (suma de la diagonal, pág. 5) y luego como teorema (invarianza, pág. 8).',
      application: {
        steps: [
          { title: 'La definición primero', text: '$\\mathrm{Tr}\\,\\hat\\rho=\\sum_k(\\rho)_{kk}$ — la pág. 5 solo la define. Con ella la normalización cuántica se vuelve una línea: $\\mathrm{Tr}\\,\\hat\\rho=\\sum_k|a_k|^2=1$.' },
          { title: 'El teorema después', text: 'La pág. 8 DEMUESTRA que $\\mathrm{Tr}(e^{-\\beta\\hat H})$ da lo mismo en la base $\\{\\Psi\\}$ que en la $\\{\\Phi\\}$: la $\\delta_{kl}$ colapsa la doble suma y las columnas ortonormales ponen el 1. La demostración importa: la invarianza es lo que hace de $Q$ un número físico.' },
          { title: 'La fórmula-eje hereda todo', text: '$\\langle A\\rangle=\\mathrm{Tr}[\\hat\\rho\\hat A]$ hereda la invarianza (traza de un producto): se puede calcular en la base que sea y el resultado es el mismo. Definir antes, demostrar después: el orden es el método del profesor.' },
        ],
      },
    },
    {
      id: 'h32-4',
      kind: 'tecnica',
      title: 'La escalera operatorial y la exponencial',
      text: 'El paso más abstracto de la nota (e^{−βĤ}) se gana con dos pasos previos concretos: Ĥ²Ψ = E²Ψ y ĤⁿΨ = EⁿΨ. Después, la serie hace todo el trabajo.',
      application: {
        steps: [
          { title: 'Multiplica la ecuación de Schrödinger por Ĥ', text: '$\\hat H(\\hat H\\Psi_j)=\\hat H(E_j\\Psi_j)=E_j\\,\\hat H\\Psi_j=E_j^2\\Psi_j$ — el autoestado de $\\hat H$ también lo es de $\\hat H^2$, con el autovalor al cuadrado. Por inducción: $\\hat H^n\\Psi_j=E_j^{\\,n}\\Psi_j$.' },
          { title: 'Aplica la definición de exponencial', text: '$e^{-\\beta\\hat H}\\Psi_j=\\left(\\sum_n\\frac{(-\\beta)^n}{n!}\\hat H^n\\right)\\Psi_j$ — la serie es la DEFINICIÓN del operador exponencial; no hay otra.' },
          { title: 'Usa la escalera término a término', text: '$\\sum_n\\frac{(-\\beta)^n}{n!}\\hat H^n\\Psi_j=\\sum_n\\frac{(-\\beta)^n}{n!}E_j^{\\,n}\\Psi_j=\\left(\\sum_n\\frac{(-\\beta E_j)^n}{n!}\\right)\\Psi_j=e^{-\\beta E_j}\\Psi_j$ — sobre SU autoestado, el operador actúa como un número: la bisagra Boltzmann↔Dirac.' },
        ],
      },
    },
    {
      id: 'h32-5',
      kind: 'tecnica',
      title: 'La demostración de la invarianza (pág. 8)',
      text: 'La demostración más larga de la nota. Conviene tenerla mapeada pieza por pieza: la expansión de la base nueva, la δ que colapsa, la suma que da 1, el Q que sale igual.',
      application: {
        steps: [
          { title: 'Expande la base nueva en la vieja', text: '$\\Phi_i^*=\\sum_ka_k^*\\Psi_k^*$ y $\\Phi_j=\\sum_la_l^j\\Psi_l$ — cualquier base puede expandirse en la de autoestados (el apunte alterna las grafías Φ/Ψ de los coeficientes: la estructura no depende de eso).' },
          { title: 'Deja actuar al operador', text: '$\\int\\Phi_i^*e^{-\\beta\\hat H}\\Phi_j\\,d\\tau=\\sum_{k,l}a_{ik}^*a_{jl}\\,e^{-\\beta E_l}\\int\\Psi_k^*\\Psi_l\\,d\\tau$ — el resultado clave ($e^{-\\beta\\hat H}\\Psi=e^{-\\beta E}\\Psi$) convirtió la acción del operador en el factor numérico $e^{-\\beta E_l}$.' },
          { title: 'La δ colapsa y las columnas suman 1', text: 'La ortonormalidad $\\int\\Psi_k^*\\Psi_l\\,d\\tau=\\delta_{kl}$ deja $\\sum_ka_{ik}^*a_{jk}e^{-\\beta E_k}$; con $i=j$ y sumando sobre $j$, el paréntesis $\\sum_ja_{jk}^*a_{jk}=1$ (columnas ortonormales) entrega $\\sum_ke^{-\\beta E_k}=Q$ — idéntico. Traza = invariante.' },
        ],
      },
    },
    {
      id: 'h32-6',
      kind: 'interpretacion',
      title: 'Las dos ρ (y la identificación de los ω_i)',
      text: 'La nota usa la misma letra ρ para el proyector puro (pág. 3) y para el operador térmico (pág. 10). Son objetos distintos unidos por la misma fórmula de promedios — y conectados por la identificación de pesos que el apunte deja implícita.',
      application: {
        steps: [
          { title: 'La tabla de las dos ρ', text: 'Pura: $\\hat\\rho_i=|\\Psi_i\\rangle\\langle\\Psi_i|$, idempotente, un solo estado, $\\mathrm{Tr}\\hat\\rho_i^2=1$. Canónica: $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{Q}$, mezcla de TODOS los autoestados con pesos $\\frac{e^{-\\beta E_i}}{Q}$, NO idempotente, $\\mathrm{Tr}\\hat\\rho^2<1$ (que tiende a 1 solo cuando $T\\to0$, donde la $\\hat\\rho$ térmica colapsa al proyector del estado fundamental).' },
          { title: 'La identificación', text: 'El apunte pasa de la mezcla general ($\\sum\\omega_i=1$, pág. 3) a la $\\hat\\rho$ canónica (pág. 10) sin escribir el paso: $\\omega_i=\\frac{e^{-\\beta E_i}}{Q}$ — los pesos de Boltzmann. Con eso, $\\hat\\rho=\\sum_i\\omega_i\\hat\\rho_i$ y $\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{Q}$ son la MISMA cosa: en la base de autoestados, la $\\hat\\rho$ canónica es diagonal con entradas $\\frac{e^{-\\beta E_i}}{Q}$.' },
          { title: 'Por qué importa', text: 'La $\\hat\\rho$ térmica describe un estado MEZCLA aunque el sistema cuántico tenga una evolución perfectamente pura: la mezcla es nuestro desconocimiento (el ensemble), no la mecánica. Esa separación de capas — cuántica abajo, clásica arriba — es toda la filosofía de la Mecánica Estadística condensada en un objeto.' },
        ],
      },
    },
    {
      id: 'h32-7',
      kind: 'interpretacion',
      title: 'La re-fundación: releer el curso con trazas',
      text: 'El cierre conceptual: la matriz densidad no añade un tema más — cambia el LENGUAJE de todo lo hecho desde la Nota 16. Contar microestados y trazar operadores eran la misma operación.',
      application: {
        steps: [
          { title: 'La doble lectura de Q', text: 'La $Q=\\sum_je^{-\\beta E_j}$ de la Nota 16 (y las $q$ de la 18/18a) es ahora $\\mathrm{Tr}(e^{-\\beta\\hat H})$: la suma de Boltzmann era la diagonal de un operador. La $\\Xi$ de la 17/23 tiene su lectura análoga — complemento que no está en la nota: $\\Xi=\\mathrm{Tr}\\left(e^{-\\beta(\\hat H-\\mu\\hat N)}\\right)$.' },
          { title: 'Los promedios unificados', text: '$\\bar M=\\mathrm{Tr}[\\hat M\\hat\\rho]$ reemplaza de golpe las recetas del curso: el $\\langle E\\rangle=-\\frac{\\partial\\ln Q}{\\partial\\beta}$ de la 18a y el $\\bar N=\\lambda\\frac{\\partial\\ln\\Xi}{\\partial\\lambda}$ de la 25 son trazas con la $\\hat\\rho$ que corresponda — la receta y la traza son el mismo teorema.' },
          { title: 'La promesa no-ideal', text: '«Both ideal and non-ideal systems … in the same formulation»: las interacciones entran en $\\hat H$ (el operador), no en la receta de promediar. El gas de Bose interactuante que la Nota 31 dejó como requisito del He-4 se escribe con la MISMA $\\hat\\rho$ — solo cambia el Hamiltoniano. El curso deja la puerta abierta justo ahí.' },
        ],
      },
    },
    {
      id: 'h32-8',
      kind: 'verificacion',
      title: 'El cierre circular con la Nota 28',
      text: 'La verificación que une el final del curso con su bloque aplicado: la ρ̂ del espín ½ en campo B debe reproducir la ley de Curie de la Nota 28. Si el formalismo es correcto, M = μ_B·N·tanh(βμ_B·B) sale de una traza.',
      application: {
        steps: [
          { title: 'Monta el sistema de la 28', text: 'Espín ½ en campo $B$: $\\hat H=-\\mu_BB\\hat\\sigma_z$ con autoestados $|\\uparrow\\rangle,|\\downarrow\\rangle$ y autoenergías $\\mp\\mu_BB$ (el acoplamiento espín-campo $\\varepsilon_{spin}$ de la 28: el espín paralelo al campo es el nivel bajo).' },
          { title: 'Traza la exponencial', text: 'Por el resultado clave: $e^{-\\beta\\hat H}|\\uparrow\\rangle=e^{+\\beta\\mu_BB}|\\uparrow\\rangle$ y análogo para $|\\downarrow\\rangle$. Entonces $Q=\\mathrm{Tr}(e^{-\\beta\\hat H})=e^{\\beta\\mu_BB}+e^{-\\beta\\mu_BB}=2\\cosh(\\beta\\mu_BB)$.' },
          { title: 'Promedia y recupera Curie', text: '$\\langle\\hat\\sigma_z\\rangle=\\mathrm{Tr}[\\hat\\sigma_z\\hat\\rho]=\\frac{e^{\\beta\\mu_BB}-e^{-\\beta\\mu_BB}}{2\\cosh(\\beta\\mu_BB)}=\\tanh(\\beta\\mu_BB)$, y con la lectura de la 28 — $M=\\mu_B(N_\\uparrow-N_\\downarrow)=\\mu_BN\\langle\\hat\\sigma_z\\rangle$: $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ — la ley de Curie de la Nota 28, recuperada por una traza. El circuito 28↔32 queda cerrado.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e32-1', q: 'Defina el operador densidad de un estado puro y demuestre la condición de idempotencia (ρ̂ᵢ)² = ρ̂ᵢ; muestre por qué FALLA para un estado mezcla y qué mide Tr[ρ̂²].', hintIndex: 1 },
    { id: 'e32-2', q: 'Con la expansión |Ψᵢ⟩ = Σⱼ aⱼⁱ|Φⱼ⟩, construya los elementos (ρᵢ)ⱼₖ, demuestre Tr ρ̂ᵢ = 1 y deduzca ⟨A⟩ = Tr[ρ̂A] desde ⟨A⟩ = ⟨Ψᵢ|Â|Ψᵢ⟩.', hintIndex: 2 },
    { id: 'e32-3', q: 'Demuestre la escalera operatorial ĤⁿΨⱼ = EⱼⁿΨⱼ y, con la serie de la exponencial, el resultado e^{−βĤ}Ψⱼ = e^{−βEⱼ}Ψⱼ; úselo para escribir Q = Tr(e^{−βĤ}).', hintIndex: 3 },
    { id: 'e32-4', q: 'Demuestre la invarianza de la traza ante cambio de base — la demostración completa de la pág. 8: la expansión de la base nueva, la δₖₗ y la suma de columnas.', hintIndex: 4 },
    { id: 'e32-5', q: 'Explique la identificación final: cómo la mezcla de la pág. 3 con ωᵢ = e^{−βEᵢ}/Q se convierte en la ρ̂ = e^{−βĤ}/Tr(e^{−βĤ}) de la pág. 10, y por qué la ρ̂ canónica NO es idempotente.', hintIndex: 5 },
    { id: 'e32-6', q: 'Para el espín ½ en campo B (Ĥ = −μ_B·B·σ̂_z, el sistema de la Nota 28), calcule Q = Tr(e^{−βĤ}), la ρ̂ canónica y ⟨σ_z⟩, y recupere la ley de Curie M = μ_B·N·tanh(βμ_B·B).', hintIndex: 7 },
  ],
  commonMistakes: [
    'Confundir superposición con mezcla: (|1⟩+|2⟩)/√2 es un estado PURO con elementos fuera de la diagonal en ρ (las coherencias); la mezcla 50/50 tiene las mismas diagonales (½, ½) pero CERO fuera de diagonal. Tr[ρ²] las distingue: 1 frente a ½.',
    'Exigir ρ̂² = ρ̂ a la ρ̂ canónica: la idempotencia es la firma de los estados PUROS (pág. 3); la ρ̂ térmica es una mezcla con pesos e^{−βE_i}/Q y cumple Tr[ρ̂²] < 1 — solo a T→0 colapsa al proyector del estado fundamental.',
    'Olvidar el conjugado: (ρ)_{jk} = a_j·(a_k)* — el apunte lo omite (laguna registrada); sin el asterisco ρ no es hermítica y los promedios salen mal (es la diferencia entre a_j·a_k* y su conjugado).',
    'Tratar e^{−βĤ} como «e^{−β} por Ĥ» o como un número: es un operador definido por su serie, y solo sobre SUS autoestados actúa como el número e^{−βE}; en una base arbitraria hay que trazarlo — de eso va la demostración de la pág. 8.',
    'Perder el paso fino de la pág. 9: el escalar e^{−βE_j} entra a la integral como e^{−βĤ} porque sobre Ψ_j son IGUALES (el resultado clave leído al revés) — es el único punto de la derivación de M̄ que usa la mecánica y no solo el álgebra.',
    'Escribir Ĥ = T̂ + V̂ con T̂ = +Σ(ħ²/2m)∇²: el apunte arrastra el desliz (pág. 2); el operador cinético lleva el MENOS, T̂ = −Σ(ħ²/2m)∇²_{r_i} — con el signo mal puesto los autovalores no son la energía física.',
  ],
  prerequisites: ['sm-16', 'sm-18a', 'sm-31'],
}
