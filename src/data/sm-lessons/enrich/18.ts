// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 18 «Boltzmann, Fermi-Dirac and Bose-Einstein Statistics»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-c.ts, sm-18) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 18 del
// profesor (clase del 9-4-2025, 9 págs.), analizada en notes/NOTA_18.md y
// transcrita en transcripts/TRANS-L1-N18.md, dictada casi en paralelo al
// capítulo 17 del McQuarrie (18a) que el profesor entregó como material. Los
// tres ejemplos desarrollan el contenido propio de la nota (las tablas
// 9/6/3 de las págs. 2–3, el argumento del 1/N! y los pesos g de las págs.
// 6–7, y la evaluación de Ξ^BE/Ξ^FD con la serie geométrica de las págs.
// 8–9); los ejercicios siguen los «ejercicios representativos a preparar»
// de DIDACTIC_ORIENTATION.md, con el ejercicio derivado tomado de los
// Examples 17-5/17-6 del McQuarrie entregado. ADVERTENCIA conservada: las
// distribuciones de ocupación ⟨n_k⟩ NO se derivan en esta nota — no se
// adelantan como contenido del profesor.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_18: SmLessonEnrichment = {
  objectives: [
    'Justificar el cambio de base del conteo: la ecuación de Schrödinger de muchos cuerpos es insoluble («the Hamiltonian for many-body systems are not separable») y lo que sobrevive es la simetría de $\\Psi$ — fermiones antisimétricos (Pauli), bosones simétricos — traducida a reglas de conteo.',
    'Construir y verificar las tres tablas de 2 partículas en 3 niveles: $9=3^2$ microestados Maxwell–Boltzmann, $6=\\binom{2+3-1}{2}$ Bose–Einstein, $3=\\binom{3}{2}$ Fermi–Dirac — y generalizar el patrón a $N$ partículas en $l$ niveles.',
    'Factorizar la función de partición de partículas independientes ($Q=q_aq_bq_c$; $Q=q^N$ distinguibles; $q_\\text{mol}=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$) y conocer sus límites: la restricción fermiónica sobre las sumas y el $Q=q^N/N!$ con su condición de validez «número de niveles $\\gg N$».',
    'Cambiar del conteo de microestados etiquetados al de configuraciones de ocupación $\\{n_k\\}$ con los pesos $g^{MB}\\{n_k\\}=1/\\prod_kn_k!$, $g^B\\{n_k\\}=1$ y $g^{FD}\\{n_k\\}\\in\\{0,1\\}$, y escribir el formalismo unificado $\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}$.',
    'Evaluar $\\Xi^{BE}$ con la serie geométrica (la caja lateral «$1/(1-x)=\\sum x^j$») y $\\Xi^{FD}$ con la suma cortada por Pauli, reconociendo sus firmas — y saber qué NO está en esta nota: las distribuciones de ocupación $\\langle n_k\\rangle$ no llegan.',
  ],

  examples: [
    {
      id: 'ex18-1',
      title: 'Las tres tablas 2×3 y su generalización (9/6/3 → 27/10/1)',
      source: 'professor',
      statement:
        'El corazón de la nota (págs. 2–3): dos partículas en tres niveles no degenerados. (a) Enumere los microestados Maxwell–Boltzmann (partículas distinguibles A y B, más de una por nivel) y verifique el total $9=3^2$. (b) Enumere los Bose–Einstein (indistinguibles, acumulación libre) y verifique $6=\\binom{2+3-1}{2}$. (c) Enumere los Fermi–Dirac (indistinguibles, solo una por nivel) y verifique $3=\\binom{3}{2}$. (d) Generalice a 3 partículas en 3 niveles — el patrón del problema 5.29 de Griffiths — y verifique la escalera $27/10/1$.',
      solution: [
        '**(a) MB — distinguibles.** Con etiquetas, cada partícula elige su nivel con independencia: las ocupaciones dobles son {AB|0|0}, {0|AB|0}, {0|0|AB} (ambas en un nivel) y las mixtas son {A|B|0}, {B|A|0}, {A|0|B}, {B|0|A}, {0|A|B}, {0|B|A} (una en cada uno de dos niveles). Total: $3+6=9=3^2$ — la cuenta de palabras: cada partícula tiene 3 opciones y las elecciones se multiplican.',
        '**(b) BE — indistinguibles sin techo.** Quitar las etiquetas fusiona los pares ordenados: las dobles {AA|0|0}, {0|AA|0}, {0|0|AA} y las mixtas {A|A|0}, {A|0|A}, {0|A|A} — ya {A|B|0} y {B|A|0} son LO MISMO. Total: $6=\\binom{2+3-1}{2}$ — combinación CON repetición de 2 objetos en 3 cajas.',
        '**(c) FD — indistinguibles + Pauli.** La antisimetría prohíbe la doble ocupación: solo sobreviven {A|A|0}, {A|0|A}, {0|A|A}. Total: $3=\\binom{3}{2}$ — combinación SIN repetición: elegir los 2 niveles que se ocupan entre los 3 disponibles.',
        '**(d) La generalización.** Con 3 partículas en 3 niveles: MB $3^3=27$ (cada una elige); BE $\\binom{3+3-1}{3}=\\binom53=10$; FD $\\binom33=1$ — con 3 fermiones y 3 niveles hay UN solo microestado, el de todos ocupados. La escalera $9/6/3\\to27/10/1$ muestra la brecha entre estadísticas CRECIENDO con el número de partículas: mientras MB cuenta arreglos, BE cuenta repartos y FD cuenta elecciones — y a N grande las tres cuentas son órdenes de magnitud distintas (por eso el límite clásico de la pág. 1, donde las tres coinciden, es una hipótesis física, no una obviedad).',
      ],
      result: '3^2=9\\ \\text{MB}\\qquad\\binom{2+3-1}{2}=6\\ \\text{BE}\\qquad\\binom{3}{2}=3\\ \\text{FD}\\qquad\\to\\qquad 3^3=27,\\ \\ \\binom53=10,\\ \\ \\binom33=1',
    },
    {
      id: 'ex18-2',
      title: 'El 1/N! verificado sobre la tabla: el cambio de base a ocupaciones',
      source: 'professor',
      statement:
        'El argumento de la pág. 6: para partículas idénticas, reordenar no produce un estado nuevo — «there are N! ways in which undistinguishable particles can occupy the N energy levels» — y por eso $Q(N,V,T)=q^N/N!$, válido si el número de niveles es mucho mayor que $N$. Verifíquelo sobre la tabla MB de dos partículas en tres niveles. (a) Cuente los microestados ETIQUETADOS compatibles con cada configuración de ocupación $\\{n_1,n_2,n_3\\}$ y muestre que el total es 9. (b) Muestre que al pasar a la base de ocupaciones, cada configuración queda con peso $g^{MB}\\{n_k\\}=1/(n_1!n_2!n_3!)$ — el peso de la pág. 7 — y que la suma de pesos reproduce $q^2/2!$. (c) Escriba la identidad general: la expansión multinomial de $q^N$ reordenada por ocupaciones, dividida por $N!$.',
      solution: [
        '**(a) Etiquetas por configuración.** Las ocupaciones de 2 partículas en 3 niveles son de dos tipos. Tipo $(2,0,0)$: {2,0,0}, {0,2,0}, {0,0,2} — tres configuraciones, cada una con $\\frac{2!}{2!}=1$ microestado etiquetado (ambas partículas en el mismo nivel: {AB|0|0} y sus dos hermanas). Tipo $(1,1,0)$: tres posiciones, cada una con $\\frac{2!}{1!\\,1!}=2$ etiquetados ({A|B|0} y {B|A|0}). Total: $3\\times1+3\\times2=9=3^2$ ✓ — la tabla MB de la pág. 2 reconstruida casilla por casilla.',
        '**(b) El 1/N! repartido nivel a nivel.** El conteo indistinguible divide por $N!=2$: $Q=q^2/2!$. En la base de ocupaciones, cada configuración debe pesar $\\frac{1}{N!}\\times$(etiquetados compatibles)$=\\frac{1}{n_1!\\,n_2!\\,n_3!}$ — que es exactamente el $g^{MB}$ de la pág. 7. Verificación numérica con los tres niveles al mismo peso de Boltzmann (niveles degenerados):\n$$\\sum g^{MB}=3\\times\\frac1{2!}+3\\times\\frac1{1!\\,1!}=1.5+3=4.5=\\frac92=\\frac{3^2}{2!}=\\frac{q^2}{N!}$$\n✓. El $1/N!$ global y el peso $1/\\prod_kn_k!$ por configuración son el MISMO conteo escrito en dos bases.',
        '**(c) La identidad general.** La expansión multinomial reordena $q^N$ por ocupaciones:\n$$q^N=\\left(\\sum_ke^{-\\beta\\varepsilon_k}\\right)^N=\\sum_{\\{n_k\\}}^{\\sum_kn_k=N}\\frac{N!}{\\prod_kn_k!}\\;e^{-\\beta\\sum_kn_k\\varepsilon_k}$$\ndonde la suma corre sobre todas las listas $\\{n_k\\}$ con $\\sum_kn_k=N$ (cada etiquetado pertenece a UNA lista). Dividiendo por $N!$ — la corrección de la pág. 6 para partículas idénticas — sobrevive por configuración $\\frac1{\\prod_kn_k!}$:\n$$\\frac{q^N}{N!}=\\sum_{\\{n_k\\}}g^{MB}\\{n_k\\}\\;e^{-\\beta\\sum_kn_k\\varepsilon_k}$$\nque es la forma canónica $\\varphi$ de la pág. 7 con el peso MB. La condición «número de niveles $\\gg N$» garantiza que casi nunca hay dos partículas en el mismo nivel (donde la corrección realmente importa): es el criterio del límite clásico.',
      ],
      result: 'g^{MB}\\{n_k\\}=\\frac{1}{\\prod_k n_k!}\\qquad\\frac{q^N}{N!}=\\sum_{\\{n_k\\}}g^{MB}\\{n_k\\}\\,e^{-\\beta\\sum_k n_k\\varepsilon_k}',
    },
    {
      id: 'ex18-3',
      title: 'La evaluación de Ξ^BE y Ξ^FD: la serie geométrica y el corte de Pauli',
      source: 'professor',
      statement:
        'El cierre de la nota (págs. 8–9): con los pesos $g$, la $\\Xi$ gran canónica se factoriza nivel a nivel. (a) Para bosones ($n_k=0,1,2,\\ldots$), muestre que\n$$\\Xi^{BE}=\\prod_{k=1}^{\\infty}\\sum_{n_k=0}^{\\infty}\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}=\\prod_{k=1}^{\\infty}\\left(1-e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{-1}$$\nusando la serie geométrica de la caja lateral («expand: $1/(1-x)=\\sum x^j$»), y diga qué exige la convergencia. (b) Para fermiones ($n_k\\in\\{0,1\\}$), muestre que Pauli corta la serie en el segundo término: $\\Xi^{FD}=\\prod_k\\left(1+e^{-\\beta(\\varepsilon_k-\\mu)}\\right)$. (c) Expanda ambos productos para un sistema de DOS niveles e identifique cada término con su ocupación permitida.',
      solution: [
        '**(a) La factorización y la serie.** La suma sobre TODAS las listas $\\{n_1,n_2,\\ldots\\}$ de un producto de potencias se separa nivel a nivel (cada $n_k$ es independiente en $e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}=\\prod_k\\left(e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{n_k}$):\n$$\\Xi^{BE}=\\sum_{n_1,n_2,\\ldots}\\,x_1^{n_1}x_2^{n_2}\\cdots=\\prod_k\\sum_{n_k=0}^{\\infty}x_k^{n_k}\\qquad x_k\\equiv e^{-\\beta(\\varepsilon_k-\\mu)}$$\nCon la serie geométrica de la caja lateral, $\\sum_{n=0}^{\\infty}x^n=\\frac1{1-x}$: $\\Xi^{BE}=\\prod_k(1-x_k)^{-1}$. La convergencia exige $x_k<1$ para todo $k$, es decir $\\mu<\\varepsilon_k$ hasta para el nivel más bajo: el potencial químico de un gas de bosones queda POR DEBAJO del espectro.',
        '**(b) El corte de Pauli.** Para fermiones, $n_k$ solo puede ser 0 ó 1: la misma serie, truncada en el segundo término — $\\sum_{n=0}^{1}x^n=1+x$ — y $\\Xi^{FD}=\\prod_k(1+x_k)$. El $+$ de FD y el $-$ (con inverso) de BE nacen del mismo sitio: la longitud permitida de la suma.',
        '**(c) Dos niveles, término a término.** BE: $\\frac1{(1-x_1)(1-x_2)}=1+(x_1+x_2)+(x_1^2+x_1x_2+x_2^2)+\\cdots$ — cada monomio ES una ocupación permitida: el 1 es $\\{0,0\\}$; $x_1$ es $\\{1,0\\}$; $x_1^2$ es $\\{2,0\\}$ (dos bosones abajo — permitido); $x_1x_2$ es $\\{1,1\\}$. FD: $(1+x_1)(1+x_2)=1+x_1+x_2+x_1x_2$ — exactamente las CUATRO ocupaciones permitidas; nótese lo que NO aparece: $x_1^2$ y $x_2^2$, los dobletes que Pauli prohíbe. La $\\Xi$ gran canónica de la Nota 17, escrita sobre la rejilla de ocupaciones, se convierte así en un producto simple: contar y sumar resultan la misma operación.',
      ],
      result: '\\Xi^{BE}=\\prod_{k=1}^{\\infty}\\left(1-e^{-\\beta(\\varepsilon_k-\\mu)}\\right)^{-1}\\qquad\\Xi^{FD}=\\prod_{k=1}^{\\infty}\\left(1+e^{-\\beta(\\varepsilon_k-\\mu)}\\right)',
    },
  ],

  exercises: [
    {
      id: 'ej18-1',
      title: 'Tres reglas de conteo, una sola física',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'Las tres tablas de las págs. 2–3 difieren SOLO en quién puede estar con quién. (a) Diga exactamente qué cambia entre MB, BE y FD (distinguibilidad y ocupación múltiple de niveles). (b) Explique por qué la nota ABRE anunciando que a temperatura suficientemente alta FD y BE «reduce to a simpler one». (c) Diga qué aporta la mecánica cuántica en el punto de partida de la pág. 1 y qué se limita a usar: ¿por qué la simetría de $\\Psi$ se cita y no se re-deriva?',
      hint: 'A alta temperatura (o baja densidad) casi nunca hay dos partículas en el mismo nivel — ¿qué les pasa entonces a las tres reglas de conteo?',
      solution: [
        '**(a) Qué cambia.** MB: partículas distinguibles (etiquetas A y B) y cualquier ocupación — cuenta ARREGLOS ($9=3^2$). BE: indistinguibles y sin tope — cuenta REPARTOS ($6=\\binom{2+3-1}{2}$, combinación con repetición). FD: indistinguibles y Pauli — cuenta ELECCIONES ($3=\\binom32$, sin repetición). Los niveles y las energías son los mismos en las tres: la estadística entera vive en la regla de conteo.',
        '**(b) Por qué coinciden a alta T.** Con muchos niveles disponibles por partícula (criterio de la pág. 6) o a temperatura alta, la ocupación doble es rara: casi todos los $n_k$ son 0 ó 1. En ese régimen los tres pesos coinciden — $g^B=1$, $g^{FD}=1$ (nada se rechaza) y en $g^{MB}=1/\\prod n_k!$ todos los factoriales valen 1 — y las tres $\\Xi$ se vuelven la misma: la «simpler one» del anuncio es la estadística de Boltzmann. La reducción no es una curiosidad: es la razón por la que la física clásica funcionó durante un siglo.',
        '**(c) Qué pone la mecánica cuántica.** El punto de partida cuántico es la simetría de $\\Psi$: fermiones antisimétrica (de ahí Pauli), bosones simétrica — contenido de Griffiths §5.1 que el profesor CITA sin re-derivar porque es prerrequisito de la asignatura de mecánica cuántica. Lo que esta nota añade es la traducción: de la simetría de la función de onda a las reglas de conteo, y de las reglas de conteo a las funciones de partición $\\Xi$ — el puente inter-asignaturas del curso.',
      ],
    },
    {
      id: 'ej18-2',
      title: 'La factorización a mano y su ruptura fermiónica (16/10/6 términos)',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La pág. 4 asegura que si $\\hat H=\\sum_i\\hat h(\\vec r_i)$ la función de partición factoriza, y la pág. 6 advierte que para fermiones «if two or more indices are the same, they cannot be included in the summation». Hágalo visible en los casos mínimos (los Examples 17-5 y 17-6 del McQuarrie entregado con esta nota). (a) Con dos partículas distinguibles $a$ y $b$ de DOS niveles cada una, escriba $Q$ término a término y verifique $Q=q_aq_b$. (b) Con DOS partículas en CUATRO niveles $\\varepsilon_1,\\ldots,\\varepsilon_4$: ¿cuántos términos tiene la suma etiquetada $\\sum_i\\sum_j e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$? (c) Reduzca a fermiones (solo pares $i<j$) y a bosones (pares $i\\le j$), cuente los términos y escriba ambas funciones de partición. ¿Cuál de las tres factoriza?',
      hint: 'En (a), factoriza cada exponencial e^{−β(εᵢ+εⱼ)} = e^{−βεᵢ}·e^{−βεⱼ} y reordena; en (c), la diagonal i = j es lo que Pauli elimina.',
      solution: [
        '**(a) El caso 2×2.** $Q=\\sum_{i=1}^{2}\\sum_{j=1}^{2}e^{-\\beta(\\varepsilon_i^a+\\varepsilon_j^b)}$ tiene cuatro términos: $e^{-\\beta(\\varepsilon_1^a+\\varepsilon_1^b)}+e^{-\\beta(\\varepsilon_1^a+\\varepsilon_2^b)}+e^{-\\beta(\\varepsilon_2^a+\\varepsilon_1^b)}+e^{-\\beta(\\varepsilon_2^a+\\varepsilon_2^b)}$. Cada uno factoriza ($e^{-\\beta(\\varepsilon_i^a+\\varepsilon_j^b)}=e^{-\\beta\\varepsilon_i^a}\\,e^{-\\beta\\varepsilon_j^b}$: la exponencial convierte sumas en productos), y reagrupando:\n$$Q=\\left(e^{-\\beta\\varepsilon_1^a}+e^{-\\beta\\varepsilon_2^a}\\right)\\left(e^{-\\beta\\varepsilon_1^b}+e^{-\\beta\\varepsilon_2^b}\\right)=q_a\\,q_b$$\n✓ — el mecanismo de la pág. 4, que aplicado a los grados de libertad moleculares da $q_\\text{mol}=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$.',
        '**(b) La suma etiquetada en 4 niveles.** Con dos partículas distinguibles sobre $\\varepsilon_1,\\ldots,\\varepsilon_4$: $\\sum_{i=1}^{4}\\sum_{j=1}^{4}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$ — los dos índices son independientes, así que hay $4^2=16$ términos: los 4 de la diagonal ($i=j$) y los 12 ordenados ($i\\ne j$).',
        '**(c) Fermiones y bosones.** Fermiones: Pauli elimina la diagonal ($i=j$ prohibido) y el intercambio no da un estado nuevo, así que $(i,j)$ y $(j,i)$ cuentan UNA vez — quedan los pares $i<j$: $\\binom42=6$ términos, $Q^F=\\sum_{i<j}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$. Bosones: sin prohibición pero sin etiquetas, $(i,j)$ y $(j,i)$ son el mismo estado y la diagonal vale una vez: pares $i\\le j$, $\\binom{2+4-1}{2}=\\binom53=10$ términos, $Q^B=\\sum_{i\\le j}e^{-\\beta(\\varepsilon_i+\\varepsilon_j)}$. De las tres, SOLO la etiquetada factoriza: en $Q^F$ y $Q^B$ los índices están atados por la restricción — «the indices are NOT independent of one another» — y por eso las estadísticas cuánticas no son un simple producto (la salida práctica del curso: el límite clásico $q^N/N!$). El contraste $16/10/6$ es la versión de 4 niveles de las tablas $9/6/3$.',
      ],
    },
    {
      id: 'ej18-3',
      title: 'Dos niveles con números: BE acumula, FD excluye',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Evalúe las funciones de partición del ejemplo resuelto para un sistema de DOS niveles $\\varepsilon_1=0$ y $\\varepsilon_2=\\varepsilon$, con $\\beta\\varepsilon=1$ y $\\mu=-2\\varepsilon$ (de modo que $x_1=e^{-\\beta(\\varepsilon_1-\\mu)}=e^{-2}$ y $x_2=e^{-\\beta(\\varepsilon_2-\\mu)}=e^{-3}$). (a) Calcule $\\Xi^{BE}$ y $\\Xi^{FD}$. (b) Escriba la probabilidad $P\\{n_1,n_2\\}=g\\{n_k\\}e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}/\\Xi$ de cada ocupación en ambas estadísticas y compare: ¿qué ocupaciones existen solo en BE? (c) Calcule $\\bar N$ en ambas estadísticas (en FD es una suma finita de 4 términos; en BE, sumando la serie directamente) y compare. (d) Compruebe que en el límite $x_k\\ll1$ ambas estadísticas coinciden término a término.',
      hint: 'Para N̄ en BE: Σ_n n xⁿ sale derivando la geométrica 1/(1−x) = Σxⁿ — el «truco de derivar» de la Nota 14p.',
      solution: [
        '**(a) Las dos funciones de partición.** Con $x_1=e^{-2}=0.1353$ y $x_2=e^{-3}=0.0498$:\n$$\\Xi^{BE}=\\frac1{(1-0.1353)(1-0.0498)}=\\frac1{0.8217}=1.217\\qquad\\Xi^{FD}=(1.1353)(1.0498)=1.192$$\n— cercanas entre sí, porque con estos $x_k$ pequeños casi todo el peso está en las mismas ocupaciones básicas.',
        '**(b) Las probabilidades, ocupación por ocupación.** BE: $P\\{0,0\\}=\\frac1{\\Xi}=0.822$, $P\\{1,0\\}=\\frac{x_1}{\\Xi}=0.111$, $P\\{0,1\\}=0.041$, $P\\{1,1\\}=\\frac{x_1x_2}{\\Xi}=0.0055$, y además $P\\{2,0\\}=\\frac{x_1^2}{\\Xi}=0.015$, $P\\{0,2\\}=0.0020$, … — la serie de ocupaciones múltiples sigue y sigue. FD: $P\\{0,0\\}=0.839$, $P\\{1,0\\}=0.114$, $P\\{0,1\\}=0.042$, $P\\{1,1\\}=0.0057$ — y NO HAY MÁS: $\\{2,0\\}$, $\\{0,2\\}$ y compañía no existen (Pauli). Con los mismos datos de reservoirio, el sitio bosónico aloja dobletes ($P\\{2,0\\}=1.5\\%$) que el fermiónico prohíbe: BE acumula, FD excluye.',
        '**(c) N̄ por suma directa.** FD (suma finita): $\\bar N=\\frac{0\\cdot1+1\\cdot x_1+1\\cdot x_2+2\\cdot x_1x_2}{\\Xi^{FD}}=\\frac{0.1353+0.0498+2(0.00674)}{1.192}=0.167$. BE (serie): $\\bar N=\\frac1\\Xi\\sum_{n_1,n_2}(n_1+n_2)x_1^{n_1}x_2^{n_2}$; como $\\sum_{n=0}^{\\infty}n\\,x^n=x\\frac{d}{dx}\\sum_nx^n=\\frac{x}{(1-x)^2}$ (el truco de derivar la geométrica), la doble suma se separa y, tras dividir por $\\Xi=\\frac1{(1-x_1)(1-x_2)}$, queda\n$$\\bar N=\\frac{x_1}{1-x_1}+\\frac{x_2}{1-x_2}=0.157+0.052=0.209$$\n— un 25 % más partículas que en FD, con el mismo $T$ y $\\mu$: los dobletes de la parte (b) hacen la diferencia. (Nótese que aquí solo se SUMÓ la lista de ocupaciones con el $P\\{n_k\\}$ de la pág. 8; la ley de ocupación promedio por nivel no se deriva en esta nota — el curso la desarrollará después, sobre esta misma $\\Xi$.)',
        '**(d) El límite clásico, a la vista.** Para $x_k\\ll1$: $\\Xi^{BE}=\\prod_k(1+x_k+x_k^2+\\cdots)\\approx\\prod_k(1+x_k)$ y $\\Xi^{FD}=\\prod_k(1+x_k)$ ya está — coinciden a primer orden, término a término, y las probabilidades se igualan: $P\\{1,0\\}\\approx x_1$, $P\\{0,1\\}\\approx x_2$, con las ocupaciones múltiples suprimidas a orden $x^2$. Es el anuncio de la pág. 1 verificado en el sistema más chico: cuando cada nivel está débilmente ocupado, las tres estadísticas son una sola.',
      ],
    },
    {
      id: 'ej18-4',
      title: 'El anuncio de la pág. 1 hecho número: las tres Ξ coinciden cuando x_k ≪ 1',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La nota ABRE con la promesa: «at sufficiently high temperatures both distribution laws for Fermi-Dirac and Bose-Einstein reduce to a simpler one». Ciérrela con la maquinaria de la propia nota. (a) Complete la suma que la clase dejó plantada en la pág. 9 — $\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=e^x$, la serie de la exponencial, hermana de la caja lateral «$1/(1-x)=\\sum x^j$» — y escriba $\\Xi^{MB}$ como producto. (b) Muestre que para $x_k\\ll1$ las tres $\\Xi$ coinciden a primer orden. (c) Explique por qué el criterio «número de niveles $\\gg N$» (pág. 6) conduce a este régimen, y conéctelo con la desigualdad 17.40 del McQuarrie (Nota 18a): $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$. (d) Diga qué NO se ha derivado en esta nota y sobre qué maquinaria se derivará cuando llegue.',
      hint: 'Cada factor de Ξ^MB es la serie eˣ evaluada en x_k; para comparar, expande e^{x_k} ≈ 1 + x_k para x_k pequeño.',
      solution: [
        '**(a) La suma pendiente.** Con el peso MB $1/n_k!$, cada nivel aporta $\\sum_{n=0}^{\\infty}\\frac{x_k^n}{n!}=e^{x_k}$ con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$:\n$$\\Xi^{MB}=\\prod_{k=1}^{\\infty}\\sum_{n_k=0}^{\\infty}\\frac1{n_k!}\\left[e^{-\\beta(\\varepsilon_k-\\mu)}\\right]^{n_k}=\\prod_k e^{x_k}=e^{\\sum_kx_k}$$\n— la línea donde la clase se cortó (la pág. 9 termina con el producto aún sin sumar; la serie de la exponencial es el cierre natural, matemática estándar al nivel de la caja lateral de la geométrica).',
        '**(b) La coincidencia a primer orden.** Para $x_k\\ll1$: $\\Xi^{MB}=\\prod_ke^{x_k}\\approx\\prod_k(1+x_k)$ (pues $e^x\\approx1+x$); $\\Xi^{FD}=\\prod_k(1+x_k)$ exactamente; y $\\Xi^{BE}=\\prod_k\\frac1{1-x_k}=\\prod_k(1+x_k+x_k^2+\\cdots)\\approx\\prod_k(1+x_k)$. Las tres coinciden a primer orden en $x_k$: las diferencias — el doblete $x_k^2$, el triplete $x_k^3$, … — viven a órdenes superiores y se desvanecen. Con $N=\\sum_k$ (ocupación total de primer orden, $\\bar N\\approx\\sum_kx_k$), la MB entrega además $\\Xi^{MB}=e^{\\bar N}$ — la función de partición del gas clásico ideal.',
        '**(c) El criterio y su forma cuantitativa.** «Número de niveles $\\gg N$» significa: muchísimos niveles accesibles por partícula, de modo que las ocupaciones sean casi todas 0 ó 1 — exactamente el régimen $x_k\\ll1$ de (b), donde los pesos coinciden y la corrección $1/n_k!$ es 1. La desigualdad 17.40 del McQuarrie, $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$, es la forma cuantitativa de la misma dilución («favored by large mass, high temperature, low density»): comparar el volumen por partícula con el volumen térmico $\\left(h^2/8mk_BT\\right)^{3/2}$. La tabla 17.1 la evalúa: N₂ a 20 °C da $1.23\\times10^{-7}$ (Boltzmann de sobra) y He líquido 1.5 o los electrones del sodio 1400 (degeneración cuántica: $q^N/N!$ ya no sirve y hay que usar $\\Xi^{BE}$ o $\\Xi^{FD}$).',
        '**(d) El corte honesto.** Esta nota construye las FUNCIONES DE PARTICIÓN de las tres estadísticas ($\\Xi^{BE}$, $\\Xi^{FD}$ y la $\\Xi^{MB}$ aquí completada), no las distribuciones de ocupación promedio $\\langle n_k\\rangle$ — no se derivan en el apunte y no se adelantan. Cuando el curso las desarrolle (lo hará en la Nota 25, sobre esta misma $\\Xi$ y con el truco de derivar $\\lambda\\,\\partial\\lambda\\ln\\Xi$), la vía ya está pavimentada: son las derivadas de estos mismos productos.',
      ],
    },
  ],

  applications: [
    'Por qué el **helio líquido y los electrones de un metal NO son gases clásicos**: la tabla 17.1 del McQuarrie (Nota 18a) evalúa el criterio $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}$ — He líquido da 1.5 y los electrones en sodio 1400, en plena degeneración cuántica: hay que usar $\\Xi^{BE}$ y $\\Xi^{FD}$, no $q^N/N!$.',
    'La **factorización molecular** $q_\\text{mol}=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$ es la herramienta de trabajo de la termodinámica estadística de moléculas: con ella, el capítulo 18 del McQuarrie (Nota 18p) calcula desde el $C_V$ del O₂ hasta las poblaciones rotacionales medibles en espectroscopia.',
    'Las $\\Xi$ construidas aquí son el **punto de partida de la segunda mitad del curso**: el gas de fotones de la Nota 22 es esta maquinaria con $\\mu=0$ modo a modo, el gas de Fermi de las Notas 26–27 arranca de $\\Xi^{FD}$, y las distribuciones $\\langle n_k\\rangle$ que el profesor derivará (Nota 25) salen de estas mismas funciones de partición.',
  ],

  synthesis: [
    'La ecuación de Schrödinger de muchos cuerpos es insoluble; lo que sobrevive es la **simetría de $\\Psi$** (fermiones antisimétrica, bosones simétrica) — y las tres estadísticas son REGLAS DE CONTEO, no dinámicas nuevas.',
    'El contraste $9/6/3$: distinguibles e independientes ($3^N$) · indistinguibles sin tope (combinación con repetición) · indistinguibles con Pauli (sin repetición) — el conteo ES la lección, y la generalización $27/10/1$ muestra la brecha creciendo con $N$.',
    'Factorizar exige condiciones: $Q=q_aq_bq_c$ pide independencia Y partículas distinguibles; la antisimetría ATa los índices y rompe el producto; el $1/N!$ lo restaura en el régimen diluido — «número de niveles $\\gg N$», la desigualdad 17.40 del McQuarrie.',
    'El cambio de base a ocupaciones unifica todo: $\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum_kn_k(\\varepsilon_k-\\mu)}$ con TRES pesos — $g^{MB}=1/\\prod_kn_k!$ (la multinomial de la Nota 14, repartida nivel a nivel), $g^B=1$, $g^{FD}=1$ solo si cada $n_k\\in\\{0,1\\}$.',
    'Las firmas: $\\Xi^{BE}=\\prod_k(1-x_k)^{-1}$ (la geométrica completa), $\\Xi^{FD}=\\prod_k(1+x_k)$ (cortada por Pauli) y $\\Xi^{MB}=\\prod_ke^{x_k}=e^{\\sum_kx_k}$ (la exponencial que la clase dejó plantada) — siempre con $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$ y $\\mu$ dentro del exponente.',
    'El límite clásico es un límite de DILUCIÓN: con $x_k\\ll1$ las tres coinciden — «Boltzmann statistics» — y la frontera la fija la degeneración cuántica: He líquido y electrones en metales quedan al otro lado.',
  ],

  date: '9-4-2025',
  syllabus: 'U3 · Tema 20',
  provenance:
    'Base: Nota 18 del profesor (clase del 9-4-2025, 9 págs.) — análisis statistical-knowledge/notes/NOTA_18.md y transcripción TRANS-L1-N18.md, dictada en paralelo al capítulo 17 del McQuarrie (18a) que el profesor entregó como material del curso. Los tres ejemplos desarrollan el contenido propio de la nota (las tablas 9/6/3 de las págs. 2–3, el argumento del 1/N! y los pesos g de las págs. 6–7, y la evaluación de Ξ^BE/Ξ^FD de las págs. 8–9 con la serie geométrica); el ejercicio ej18-2 toma su enunciado de los Examples 17-5/17-6 del McQuarrie entregado (solución propia); el resto de ejercicios son complementos conforme a los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md. Se conserva el corte honesto de la clase: la Ξ^MB se completa solo en el ejercicio integrador, marcado como complemento, y las distribuciones ⟨n_k⟩ NO se derivan ni se anticipan como contenido del profesor (la Nota 25 las traerá sobre esta misma maquinaria).',
}
