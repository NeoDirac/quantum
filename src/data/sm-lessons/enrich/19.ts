// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 19 «Some further considerations on distributions»
// (primera nota manuscrita del Lote 2; clase del 30-4-2025).
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/19.ts, sm-19) en index.ts. La base ya
// trae viñeta, montaje, derivación guiada, resultados clave, escalera de
// pistas y preguntas de examen — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 19 del
// profesor (clase del 30-4-2025, 12 págs.), analizada en notes/NOTA_19.md.
// Los ejemplos 1–2 desarrollan conteos y cálculos que el propio profesor
// dejó en el pizarrón (el tablero 2×4 de las págs. 4–5; el van der Waals de
// las págs. 11–12); el ejemplo 3 y los ejercicios son complementos propios
// siguiendo las lagunas y «ejercicios representativos a preparar» de
// DIDACTIC_ORIENTATION.md (fila 19) — el mismo material, la misma notación.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_19: SmLessonEnrichment = {
  objectives: [
    'Decidir la forma de la función de partición canónica a partir de la (in)distinguibilidad: $Q=q_aq_bq_c$ para distinguibles, sumas restringidas para idénticas, y $Q=q^N/N!$ como forma de trabajo del gas ideal con su criterio de validez (número de niveles $\\gg N$).',
    'Contar explícitamente con el tablero 2×4: clasificar la diagonal y los pares repetidos de la tabla 4×4, obtener los 10 estados bosónicos, los 6 fermiónicos y los 16 distinguibles, y entender por qué el $/2!$ es exacto para FD pero no para BE.',
    'Calcular $q_{\\text{trans}}=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}V$ desde el espectro de la caja con la técnica suma→integral, sabiendo cuándo es legítima la aproximación.',
    'Derivar $U=\\frac32NkT$ desde $\\ln Q$ con Stirling y leer el teorema de equipartición ($\\frac12RT$ por dirección de traslación).',
    'Derivar la receta de presión $\\langle P\\rangle=kT\\,\\partial\\ln Q/\\partial V$ desde el promedio canónico de $P_i=-\\partial E_i/\\partial V$, y aplicarla hasta $PV=RT$ y la ecuación de van der Waals.',
  ],

  examples: [
    {
      id: 'ex19-1',
      title: 'El tablero 2×4 completo: 16, 10 y 6',
      source: 'professor',
      statement:
        'El conteo del pizarrón (págs. 4–5 de la nota): dos partículas idénticas no interactuantes con niveles $\\varepsilon_1,\\varepsilon_2,\\varepsilon_3,\\varepsilon_4$. Construya la tabla 4×4 de las 16 combinaciones $\\varepsilon_i+\\varepsilon_j$, marque la diagonal (circulada por el profesor) y los pares repetidos (encuadrados), y cuente los microestados bajo las tres estadísticas.',
      solution: [
        '**La tabla.** Filas $i$, columnas $j$: las 16 entradas $\\varepsilon_i+\\varepsilon_j$. Las 4 de la diagonal ($(1,1),(2,2),(3,3),(4,4)$) tienen «two identical and undistinguishable particles in the same level» — circuladas; los 12 fuera de la diagonal van en pares $(i,j)$/$(j,i)$ que son «repeated states» — encuadrados. El código visual del profesor ES la clasificación de conteo.',
        '**Bose-Einstein: 10.** Los bosones admiten doble ocupación: la diagonal cuenta (4 estados: una pareja en cada nivel) y de los 12 cruzados solo queda UNO por par (6): $4+6=10$ estados. Es la combinación con repetición $\\binom{4+2-1}{2}=\\binom52=10$ — «the summation is over the 10 different states… $(\\varepsilon_i+\\varepsilon_i)$ are included».',
        '**Fermi-Dirac: 6.** Pauli elimina la diagonal de raíz: solo los pares cruzados, uno por par: $\\binom42=6$ — los que el profesor lista: $\\varepsilon_1+\\varepsilon_2$; $\\varepsilon_1+\\varepsilon_3$, $\\varepsilon_2+\\varepsilon_3$; $\\varepsilon_1+\\varepsilon_4$, $\\varepsilon_2+\\varepsilon_4$, $\\varepsilon_3+\\varepsilon_4$. Y las dos escrituras equivalentes: $\\sum_{i<j}$ (exacta, los 6) y $\\frac{1}{2!}\\sum_{i\\neq j}$ ($12/2!=6$, también exacta — aquí el $2!$ sí reparte bien porque TODOS los términos tienen pareja).',
        '**Distinguibles: 16.** Con etiquetas a y b, $(i,j)$ y $(j,i)$ son estados distintos y la diagonal son 4 más: $4^2=16=3^2$ generalizado — el caso $Q=q^2$ de la pág. 3. El contraste 16/10/6 es la Nota 18 (9/6/3) con un nivel más: misma lección, tablero más grande.',
      ],
      result: '\\text{BE: }\\binom52=10\\qquad\\text{FD: }\\binom42=6\\qquad\\text{distinguibles: }4^2=16',
    },
    {
      id: 'ex19-2',
      title: 'Van der Waals reconocida desde la función de partición',
      source: 'professor',
      statement:
        'El cierre de la nota (págs. 11–12): dada $Q(N,V,T)=\\frac1{N!}\\left(\\frac{2\\pi mkT}{h^2}\\right)^{\\frac{3N}2}(V-Nb)^Ne^{\\frac{aN^2}{kTV}}$, obtenga la ecuación de estado con la receta $P=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}$ e interprete los papeles de $a$ y $b$ (la nota da la $Q$ sin derivarla).',
      solution: [
        '**Tome ln Q.** $\\ln Q=\\frac{3N}2\\ln\\left(\\frac{2\\pi mkT}{h^2}\\right)+N\\ln(V-Nb)+\\frac{aN^2}{kTV}-\\ln N!$ — el primer y último términos no dependen de $V$: la derivada solo verá las dos piezas centrales (Stirling $-\\ln N!\\approx-N\\ln N+N$ tampoco trae $V$; el desliz de signo del apunte es indiferente aquí).',
        '**Derive.** $\\frac{\\partial\\ln Q}{\\partial V}=N\\cdot\\frac1{V-Nb}+\\frac{aN^2}{kT}\\cdot\\left(-\\frac1{V^2}\\right)=\\frac{N}{V-Nb}-\\frac{aN^2}{kTV^2}$ — el primer término empuja (más volumen accesible), el segundo frena (la atracción reduce el impacto contra la pared).',
        '**La ecuación.** $P=kT\\left(\\frac{N}{V-Nb}-\\frac{aN^2}{kTV^2}\\right)=\\frac{NkT}{V-Nb}-\\frac{aN^2}{V^2}$ — «The Van-der Waals equation». Escrita en forma estándar: $\\left(P+\\frac{aN^2}{V^2}\\right)(V-Nb)=NkT$.',
        '**La lectura física (complemento).** El factor $(V-Nb)^N$ modela el volumen excluido por las esferas duras ($b\\sim N\\times$ volumen molecular: las partículas no se pueden traslapar); el exponente $e^{aN^2/kTV}$ modela la atracción media de largo alcance: baja la energía de los estados compactos y con ello la presión que ejercen. La $Q$ llega dada en la nota — esta interpretación es el complemento de plataforma, no contenido del apunte.',
      ],
      result: 'P=\\frac{NkT}{V-Nb}-\\frac{aN^2}{V^2}\\qquad\\Longleftrightarrow\\qquad\\left(P+\\frac{aN^2}{V^2}\\right)(V-Nb)=NkT',
    },
    {
      id: 'ex19-3',
      title: 'La Sackur–Tetrode al alcance: la S del gas ideal completa',
      source: 'complement',
      statement:
        'Complemento (la laguna documentada de la nota): con la $Q=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3N/2}\\frac{V^N}{N!}$ de la pág. 9 — que YA trae el $N!$ que le faltaba a la entropía de la Nota 15 — calcule $S=k\\ln Q+\\frac{U}{T}$ y muestre que reproduce la Sackur–Tetrode. Verifique con 1 mol de un gas monoatómico en condiciones estándar.',
      solution: [
        '**La fórmula canónica de S.** De $F=-kT\\ln Q$ y $S=-\\left(\\frac{\\partial F}{\\partial T}\\right)_{V,N}$ (la conexión de la tabla de la Nota 17): $S=k\\ln Q+kT\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{V,N}=k\\ln Q+\\frac{U}{T}$ con $U=\\frac32NkT$.',
        '**La evaluación.** $\\ln Q=\\frac{3N}2\\ln\\left(\\frac{2\\pi mkT}{h^2}\\right)+N\\ln V-N\\ln N+N$ (Stirling). Entonces $S=Nk\\left[\\ln\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}\\frac VN+1\\right]+\\frac32Nk=Nk\\left[\\frac52+\\ln\\left\\{\\frac VN\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}\\right\\}\\right]$ — la **Sackur–Tetrode**: exactamente la $S$ de la Nota 15 con la pieza que le faltaba ($-\\ln N!$) puesta por el $N!$ de esta nota.',
        '**El número.** Para un mol de gas noble en condiciones estándar ($V=22.4\\times10^{-3}\\ \\mathrm{m^3}$, $T=273$ K, $m=6.6\\times10^{-26}$ kg para Ar): $\\frac VN=3.7\\times10^{-26}\\ \\mathrm{m^3}$ y $\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}=\\left(\\frac{2\\pi\\times6.6\\times10^{-26}\\times3.8\\times10^{-21}}{4.4\\times10^{-67}}\\right)^{3/2}\\approx(7.1\\times10^{30})^{3/2}\\approx6\\times10^{31}\\ \\mathrm{m^{-3}}$. El logaritmo: $\\ln\\left(6\\times10^{31}\\times3.7\\times10^{-26}\\right)=\\ln(2.2\\times10^6)\\approx14.6$, luego $S/R=14.6+2.5=17.1$ — del orden de $140$ J·K⁻¹·mol⁻¹, el valor tabulado del argón (~155 J·K⁻¹·mol⁻¹ con las condiciones exactas). El hueco del $N!$ de la Nota 15 queda cerrado desde el lado canónico.',
      ],
      result: 'S=Nk\\left[\\frac52+\\ln\\left\\{\\frac VN\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}\\right\\}\\right]\\quad\\text{(Sackur–Tetrode)}',
    },
  ],

  exercises: [
    {
      id: 'ej19-1',
      title: '¿Cuándo coincide la forma /2! con el conteo exacto?',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'En el tablero 2×4, la forma $\\frac1{2!}\\sum_{i,j}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$ reparte los 16 términos en 8, pero el conteo exacto bosónico es 10. (a) Explique de dónde viene la discrepancia. (b) ¿Por qué la forma análoga SÍ es exacta para fermiones? (c) ¿Bajo qué condición física general la discrepancia bosónica se vuelve despreciable?',
      hint: 'La diagonal no tiene pareja con la que dividir; y piensa en la fracción de términos que viven en la diagonal.',
      solution: [
        '**(a)** Los 16 términos son 12 cruzados + 4 diagonales. Con $/2!$: los 12 cruzados van de dos en dos → 6 (correcto, son los mismos estados); pero las 4 diagonales quedan partidas a la mitad → 2, cuando cada una ES un estado completo (doble ocupación). Total $6+2=8$ contra $6+4=10$: la diagonal queda a medias.',
        '**(b)** Para fermiones la diagonal está excluida de raíz (Pauli): todos los términos son cruzados y TODOS tienen pareja — $12/2!=6$ exacto a cualquier densidad. La exclusión de Pauli hace simétrico el problema frente al $2!$; la acumulación bosónica no.',
        '**(c)** Con $N$ partículas y $M$ niveles disponibles, la fracción de términos en la diagonal es $\\sim N/M$: si $M\\gg N$ (el criterio «número de niveles ≫ N» de la Nota 18, la desigualdad 17.40 de McQuarrie), el error relativo del $/N!$ es diminuto y $Q=q^N/N!$ reproduce el conteo exacto bosónico — el límite clásico es una aproximación con su régimen de validez, no una identidad.',
      ],
    },
    {
      id: 'ej19-2',
      title: 'U = 3/2 NkT paso a paso (y equipartición por dirección)',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Desde $Q(N,V,T)=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3N/2}\\frac{V^N}{N!}$: (a) escriba $\\ln Q$ con Stirling; (b) derive $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ mostrando que solo el término con $\\beta$ sobrevive; (c) verifique la equipartición $U_x=U_y=U_z=\\frac12NkT$.',
      hint: 'Todo lo que no depende de β muere al derivar; y β = 1/kT.',
      solution: [
        '**(a)** Con $\\ln N!\\approx N\\ln N-N$: $\\ln Q=\\frac{3N}2\\ln\\left(\\frac{2\\pi m}{h^2\\beta}\\right)+N\\ln V-N\\ln N+N$ — solo el primer término contiene $\\beta$.',
        '**(b)** $-\\frac{\\partial\\ln Q}{\\partial\\beta}=-\\frac{3N}2\\cdot\\frac{\\partial}{\\partial\\beta}\\left[-\\ln\\beta+\\text{ct}\\right]=\\frac{3N}2\\cdot\\frac1\\beta=\\frac32NkT$ — Stirling y el volumen son espectadores: la energía solo vive en el exponente $3N/2$ de la traslación. Para un mol: $U=\\frac32RT$.',
        '**(c)** La traslación es 3D y la $Q$ factoriza en tres copias idénticas 1D (cada una con exponente $N/2$): cada dirección aporta $\\frac12NkT$ — «for each direction, the translational energy is $U_x=U_y=U_z=\\frac12RT$. This is the Equipartition Theorem» (pág. 9). La misma cuenta que el Problem 18-3 de McQuarrie hace con las $q$ en 1D y 2D.',
      ],
    },
    {
      id: 'ej19-3',
      title: 'Suma contra integral: cuán buena es la aproximación',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'La nota aplica $\\sum_{n=1}^{\\infty}e^{-\\alpha n^2}\\approxeq\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$ sin cuantificar el error. Cuantifíquelo: para He ($m=6.6\\times10^{-27}$ kg) y N₂ ($m=4.7\\times10^{-26}$ kg) en una caja de $a=1$ m a $T=300$ K, compare la suma parcial $\\sum_{n=1}^{20}e^{-\\alpha n^2}$ con la forma integral (el error de truncar la suma en $n=20$ es despreciable en ambos casos — verifíquelo).',
      hint: 'α = βh²/8ma²: calcula primero el α de cada gas; con n grande la suma es una integral y con n pequeño e^{-αn²}≈1.',
      solution: [
        '**La escala de α.** $\\alpha=\\frac{h^2}{8ma^2kT}$: para He, $\\alpha=\\frac{(6.626\\times10^{-34})^2}{8\\times6.6\\times10^{-27}\\times1\\times4.14\\times10^{-21}}=\\frac{4.39\\times10^{-67}}{2.19\\times10^{-46}}=2.0\\times10^{-21}$; para N₂, con masa 7 veces mayor, $\\alpha=2.9\\times10^{-22}$. En ambos casos $\\alpha\\ll1$: los primeros $\\sim1/\\sqrt\\alpha\\sim10^{10}$ enteros tienen $e^{-\\alpha n^2}\\approx1$ — la gaussiana es casi plana en la zona relevante.',
        '**La suma es una integral, literalmente.** Con $\\alpha\\sim10^{-21}$, los primeros 20 términos valen $1-\\alpha n^2$ (con $\\alpha n^2\\sim10^{-19}$): $\\sum_{n=1}^{20}e^{-\\alpha n^2}\\approx20-\\alpha\\sum n^2\\approx20$ — y el punto de corte $n=20$ es invisible porque la curva no ha empezado a caer: la suma $\\infty$ vale $(\\pi/4\\alpha)^{1/2}\\approx(3.9\\times10^{20})^{1/2}\\approx2\\times10^{10}$ para He, y el 0.00000005 % de esos términos está en $n\\le20$. El error relativo de suma→integral es $O(1/n^\\ast)\\sim10^{-10}$ (la corrección Euler–Maclaurin del Problem 18-15 de 18p).',
        '**La lectura.** A STP los números cuánticos térmicos son $\\sim10^{10}$: entre un nivel y el siguiente la población no cambia en la décima cifra significativa. Por eso la nota (y el libro) pueden reemplazar la suma por la integral sin ceremonia — y por lo mismo la técnica FALLARÍA para la vibración, donde el espaciamiento $h\\nu/k=\\Theta_{\\text{vib}}\\sim10^3$ K compite con $T$.',
      ],
    },
    {
      id: 'ej19-4',
      title: 'El tablero 2×M: la anatomía del límite clásico',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Generalice el tablero de la nota: 2 partículas idénticas en $M$ niveles. (a) Cuente los microestados BE y FD exactos (combinatorias con y sin repetición). (b) Cuente lo que da la forma $\\frac1{2!}\\sum_{i,j}$ en cada estadística y halle el error relativo. (c) Verifique con el $M=4$ de la nota (10, 6, 16) y muestre hacia dónde va el error cuando $M\\to\\infty$ — la desigualdad 17.40 hecha tablero.',
      hint: 'Diagonal: M términos. Cruzados: M² − M términos. El error vive entero en la diagonal.',
      solution: [
        '**(a)** BE: pares no ordenados CON repetición = $\\binom{M+2-1}{2}=\\frac{M(M+1)}2$ (la diagonal $M$ más los cruzados $\\frac{M(M-1)}2$). FD: pares no ordenados SIN repetición = $\\binom M2=\\frac{M(M-1)}2$ (Pauli elimina la diagonal).',
        '**(b)** La forma $\\frac1{2!}\\sum_{i\\neq j}$ en FD: $\\frac{M(M-1)}2$ — EXACTA (todos los términos cruzados van de dos en dos). En BE, la forma $\\frac1{2!}\\sum_{i,j}$ (diagonal incluida): $\\frac{M^2}2$, contra el exacto $\\frac{M(M+1)}2$ — el error absoluto es $\\frac M2$ (la diagonal partida a la mitad) y el relativo $\\frac{M/2}{M(M+1)/2}=\\frac1{M+1}$.',
        '**(c)** Con $M=4$: BE exacto $\\frac{4\\times5}2=10$ ✓, forma $\\frac{16}2=8$ (la discrepancia de la nota), error relativo $\\frac15=\\frac1{M+1}$ ✓; FD $\\frac{4\\times3}2=6$ exacto ✓; distinguibles $16$ ✓. Cuando $M\\to\\infty$ el error bosónico $\\to0$ como $1/M$: con $M\\sim10^{28}$ estados disponibles (la banda de la Nota 13p) y $N=2$, $q^N/N!$ es el conteo exacto hasta la vigésima octava cifra. EL criterio «niveles $\\gg N$» (y la desigualdad 17.40) no es un adorno: es la condición para que la forma $/N!$ sea el conteo — el tablero lo mide término a término.',
      ],
    },
  ],

  applications: [
    'La **Sackur–Tetrode al alcance**: con la $Q$ de esta nota (que trae el $N!$ que faltaba en la Nota 15), la entropía del gas ideal monoatómico queda completa: $S=Nk\\left[\\frac52+\\ln\\left\\{\\frac VN\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}\\right\\}\\right]$ — verifiable contra tablas termodinámicas (desarrollo de plataforma, complemento marcado).',
    'La **equipartición con sus límites**: $\\frac12kT$ por dirección es exacta para traslación a cualquier T razonable; la Nota 18p (§18-9) y la Nota 20 mostrarán dónde la cuantización la rompe (modos con $\\Theta\\gtrsim T$) — esta nota fija el caso base contra el que medir el fallo.',
    'El **criterio $q^N/N!$** como aduana: la desigualdad 17.40 ($\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$) decide qué gases son «ideales estadísticos» — los que la violan (He líquido, electrones en metales, tabla 17.1 de la 18a) exigen las estadísticas completas de las Notas 25–31.',
    'La **van der Waals como prototipo de modelado**: meter la física (volumen excluido, atracción media) DENTRO de la $Q$ y dejar que la receta de presión la extraiga — el patrón que la termodinámica estadística usa para cada ecuación de estado real.',
  ],

  synthesis: [
    'La forma de $Q$ la decide el conteo: distinguibles+independientes ⇒ $Q=q_aq_bq_c$ (y $Q=q^N$ para $N$ iguales distinguibles); idénticas ⇒ sumas restringidas — con la estadística como criterio (10 bosónico, 6 fermiónico en el tablero 2×4).',
    'El tablero del profesor ES la lección: diagonal circulada (doble ocupación — solo bosones) y pares encuadrados ($(i,j)$=$(j,i)$, el mismo estado físico) — el $/2!$ es exacto para FD y aproximado para BE, con error $\\sim1/M$: el límite clásico hecho aritmética.',
    'La fórmula de trabajo del gas ideal, $Q=\\frac{q^N}{N!}$, vale bajo el criterio «número de niveles $\\gg N$» — la desigualdad 17.40 de McQuarrie/18a; con $q_{\\text{trans}}=\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}V$ calculada explícitamente vía suma→integral y la gaussiana.',
    'Las recetas canónicas pagan termodinámica: $U=-\\partial_\\beta\\ln Q=\\frac32NkT$ (equipartición: $\\frac12kT$ por dirección) y $\\langle P\\rangle=kT\\,\\partial_V\\ln Q$ (derivada aquí desde $P_i=-\\partial E_i/\\partial V$) ⇒ $PV=RT$.',
    'La ecuación de van der Waals se RECONOCE desde una $Q$ con estructura $(V-Nb)^Ne^{aN^2/kTV}$: $b$ excluye volumen, $a$ baja la presión — el patrón «recuperar lo conocido» validando el formalismo (el gas ideal es el caso $a=b=0$).',
    'Lo que honestamente NO está aquí: las distribuciones de ocupación $\\langle n_k\\rangle$ siguen pendientes (todo es a nivel de $Q$) — la Nota 21 las planteará como problema sin desarrollarlas, y la 25 las derivará.',
  ],

  date: '30-4-2025',
  syllabus: 'U4 · Tema 21',
  provenance:
    'Base: Nota 19 del profesor (clase del 30-4-2025, 12 págs.), analizada en statistical-knowledge/notes/NOTA_19.md. El cuerpo sigue el apunte página a página (tablero 2×4, sumas barradas, q_trans, equipartición, presión, van der Waals); los ejemplos 1–2 desarrollan conteos y cálculos del propio pizarrón; el ejemplo 3 (Sackur–Tetrode), el ejercicio 3 y el 4 son complementos de plataforma siguiendo las lagunas de DIDACTIC_ORIENTATION.md (fila 19) — misma notación, mismo criterio.',
}
