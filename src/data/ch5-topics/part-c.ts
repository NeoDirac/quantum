// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 5 — Parte C: §5.3.1 El gas de electrones libres + §5.3.2 El teorema
// de Bloch y la estructura de bandas
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español), siguiendo las clases L46/L47:
// el llenado del mar de Fermi con dos espines por estado de k (energía de
// Fermi, presión de degeneración) y la demostración operatorial del teorema
// de Bloch con el operador de desplazamiento D — la técnica de conmutadores
// del curso en su tercera aparición —, más el peine de deltas y la ecuación
// de bandas. Las ecuaciones son las estándar de la mecánica cuántica.

import type { Ch5Topic } from './types'

export const PART_C_TOPICS: Ch5Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §5.3.1 — EL GAS DE ELECTRONES LIBRES Y LA ENERGÍA DE FERMI
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-55',
    sectionId: '5.3.1',
    order: 5,
    title: 'El gas de electrones libres y la energía de Fermi',
    tagline: 'El principio de Pauli a escala macroscópica: N ∼ 10²³ electrones en una caja llenan los estados de k de dos en dos (↑ y ↓) hasta la energía de Fermi — y esa presión de degeneración es la que sostiene a los sólidos fríos.',
    difficulty: 2,
    figure: 'fermi-sea',
    vignette:
      'Aquí la pregunta 3 se vuelve **macroscópica**: si el pozo a dos partículas del tema anterior te pareció un juguete, pon $N\\sim10^{23}$ electrones en la misma caja y llénala con Pauli — «solo dos electrones, ↑ y ↓, comparten nivel». El resultado es el **mar de Fermi**: todos los estados de $k$ ocupados de dos en dos hasta una esfera de radio $k_F$, con la energía máxima $E_F$ en la frontera.\n\nLa cosecha física es enorme: la **energía de Fermi** (la fórmula que hay que escribir: $E_F=\\frac{\\hbar^2}{2m}(3\\pi^2\\rho)^{2/3}$), la **presión de degeneración** (la respuesta cuántica a «¿por qué un sólido frío no colapsa?») y la **distribución de Fermi–Dirac** que se convierte en escalón cuando $T\\to0$ (la clase L47 la proyectó del libro: «la Fermi–Dirac tiene un comportamiento particularmente simple cuando $T\\to0$»). Y la variante 2D, $E_F=\\pi\\hbar^2\\sigma/m$, es literalmente la tarea 5.30 del examen. La figura puente de XPS de la clase del helio (con $\\varepsilon_F$ y $\\phi_\\text{vac}$) era la antesala visual de este tema.',
    setup: [
      'El modelo de Sommerfeld: un sólido rectangular $l_x\\times l_y\\times l_z$ con las **paredes duras** del pozo infinito 3D y nada más — ni red, ni interacciones entre electrones:',
      '$$V(x,y,z)=\\begin{cases}0&\\text{dentro}\\\\ \\infty&\\text{fuera}\\end{cases}$$',
      'La ecuación se separa en cartesianas: $\\psi=X(x)Y(y)Z(z)$, con condiciones de pared en cada dirección. Los $k$ quedan cuantizados por el tamaño:',
      '$$k_x=\\frac{n_x\\pi}{l_x},\\quad k_y=\\frac{n_y\\pi}{l_y},\\quad k_z=\\frac{n_z\\pi}{l_z}\\quad(n_i=1,2,3,\\dots)$$',
      '(El profesor usa en clase la versión con bordes periódicos — la condición de Born–von Karman del tema siguiente: $k=\\frac{2\\pi n}{N_A L}$ con $N_A$ átomos: el MISMO espaciamiento de estados a escala macroscópica, con la esfera completa en lugar del octante.)',
      'Las energías de un estado: $E=\\frac{\\hbar^2k^2}{2m}$ con $k=|\\vec k|$ — la caja solo impone **qué $k$ existen**, no la física.',
      'El ingrediente estadístico: los electrones son fermiones ⇒ **dos por estado de $k$** (↑ y ↓) — el «2 por nivel» de Pauli convertido en regla de llenado.',
      'A $T\\to0$ (un sólido a temperatura ambiente es «frío» en este sentido: $T\\ll T_F$) todos los estados se llenan desde abajo hasta el límite $E_F$: el **mar de Fermi**.',
      'La densidad de electrones libres: $\\rho=\\frac{Nq}{V}$, con $q$ los electrones de conducción que aporta cada átomo.',
    ],
    derivation: {
      intro:
        'El programa: cuantizar los $k$ por el tamaño de la caja, contar estados en el espacio de k con la regla de los dos espines, cerrar la esfera con $Nq$ electrones (nace $k_F$ y $E_F$), calcular la energía total y la presión de degeneración, y ver la distribución de Fermi–Dirac convertirse en escalón a $T\\to0$. Al final, la variante 2D de la tarea 5.30.',
      steps: [
        {
          title: 'Los estados de k: la rejilla en el espacio de k',
          text: 'Cada triple $(n_x,n_y,n_z)$ es un punto de una **rejilla en el espacio de k**: con $k_i=n_i\\pi/l_i$, cada estado ocupa un volumen $\\frac{\\pi^3}{l_xl_yl_z}=\\frac{\\pi^3}{V}$ de ese espacio (versión del libro); con la condición periódica del profesor, la celda es $\\left(\\frac{2\\pi}{N_A L}\\right)^3$ y la esfera es completa. A escala macroscópica la rejilla es **cuasi-continua**: $N\\sim10^{23}$ puntos.',
        },
        {
          title: 'La regla de llenado: dos electrones por k',
          text: 'Los electrones son fermiones: por cada punto de la rejilla (por cada estado de $k$) caben exactamente **dos** electrones — ↑ y ↓ — y no uno más (Pauli; el «2 por nivel» de la clase). Si fueran bosones (o distinguibles), todos se apilarían en $\\vec k=(1,1,1)$: el fundamental colectivo sería trivial. La exclusión es la que convierte el llenado en un problema de geometría.',
        },
        {
          title: 'T → 0: llenar desde abajo — nace la esfera de Fermi',
          text: 'A temperatura cero el sistema busca su mínimo: se ocupan los estados de menor energía primero. Como $E=\\frac{\\hbar^2k^2}{2m}$ depende solo del módulo de $\\vec k$, llenar desde abajo = llenar una **esfera** de radio $k_F$ en el espacio de k: con paredes duras, un **octante** de esfera (todos los $n_i>0$); con la condición periódica del profesor, la esfera completa con la mitad de la celda. El mismo $k_F$ sale de ambas.',
        },
        {
          title: 'El conteo: Nq electrones cierran la esfera',
          text: 'Cuenta los estados dentro del octante y multiplícalos por 2 (los espines). El octante de esfera de radio $k_F$ tiene volumen $\\frac18\\frac43\\pi k_F^3$; dividiendo por la celda $\\pi^3/V$ y por pares:\n$$Nq=2\\cdot\\frac18\\,\\frac{4}{3}\\pi k_F^3\\,\\frac{V}{\\pi^3}=\\frac{V}{3\\pi^2}\\,k_F^3,$$\ncon $\\rho=\\frac{Nq}{V}$:\n$$\\boxed{\\ k_F=\\left(3\\pi^2\\rho\\right)^{1/3}\\ }$$',
        },
        {
          title: 'La energía de Fermi',
          text: 'El nivel más alto ocupado — la frontera del mar:\n$$E_F=\\frac{\\hbar^2k_F^2}{2m}\\ \\Rightarrow\\ \\boxed{\\ E_F=\\frac{\\hbar^2}{2m}\\left(3\\pi^2\\rho\\right)^{2/3}\\ }$$\nLa superficie que separa ocupado de vacío en el espacio de k es la **superficie de Fermi** (para el gas libre, una esfera). Es la firma de que el mar está lleno: para el cobre, con $\\rho$ de un electrón por átomo, $E_F\\approx7$ eV — una energía enorme a temperatura ambiente ($k_BT\\approx0.025$ eV: el sólido está «frío» en el sentido de Fermi).',
        },
        {
          title: 'La energía total del mar: (3/5)·N·E_F',
          text: 'Una capa esférica de espesor $dk$ contiene (con el octante y el factor 2 de espín) $\\frac{V}{\\pi^2}k^2dk$ estados, cada uno con energía $\\frac{\\hbar^2k^2}{2m}$ — la energía de la capa es $\\frac{\\hbar^2V}{2\\pi^2m}k^4dk$ y sumando hasta $k_F$:\n$$E_\\text{tot}=\\frac{\\hbar^2V}{10\\pi^2m}\\,k_F^5=\\frac35\\,Nq\\,E_F.$$\nEl promedio $\\langle E\\rangle=\\frac35E_F$: el «cero absoluto» cuántico no es energía cero — los electrones llevan una energía cinética enorme obligados por la exclusión.',
        },
        {
          title: 'La presión de degeneración',
          text: 'Como $E_\\text{tot}\\propto V^{-2/3}$, si la caja crece $dV$ la energía **cae** — y esa energía la entrega el gas como trabajo sobre las paredes: $dW=P\\,dV=-dE_\\text{tot}$. Resultado:\n$$P=\\frac{2}{3}\\frac{E_\\text{tot}}{V}=\\frac25\\,\\rho\\,E_F$$\n— la **presión de degeneración** (el libro: «exclusion pressure»): no tiene nada que ver con la repulsión eléctrica (¡que ignoramos!) ni con el calor (¡que excluimos!): es puramente la antisimetrización de fermiones empujando. Es la respuesta cuántica a «¿por qué un sólido frío no colapsa?» — y a escala estelar, lo que sostiene a las enanas blancas.',
        },
        {
          title: 'La distribución de Fermi–Dirac',
          text: 'A temperatura finita, la ocupación media de un estado de energía $\\varepsilon$ la da Fermi–Dirac (la proyectada en la clase L47, Ec. 5.102 del libro):\n$$n(\\varepsilon)=\\frac{1}{e^{(\\varepsilon-\\mu)/k_BT}+1}$$\ncon $\\mu$ el potencial químico. Interpretación: la probabilidad de que el estado esté ocupado.',
        },
        {
          title: 'El límite T → 0: el escalón',
          text: 'Cuando $T\\to0$, el exponente diverge: $n(\\varepsilon)\\to1$ si $\\varepsilon<\\mu$ y $\\to0$ si $\\varepsilon>\\mu$ — Fermi–Dirac se convierte en un **escalón**: todos los estados por debajo de $\\mu(0)$ llenos, todos los de arriba vacíos. Comparando con el mar de Fermi recién construido: $\\mu(0)=E_F$ exactamente. (A $T$ baja pero finita, el escalón «se suaviza» solo en una franja de ancho $k_BT$ alrededor de $E_F$: los únicos electrones que participan en la física del calor y la conducción.)',
        },
        {
          title: 'La variante 2D: la tarea 5.30',
          text: 'El examen trae el conteo en versión plana: electrones en un pozo 2D con densidad $\\sigma$ por unidad de área. En 2D la «esfera» es un disco y el conteo de área reemplaza al de volumen: estados dentro de radio $k_F$: $\\frac14\\pi k_F^2\\frac{A}{\\pi^2}$, con factor 2 de espín: $\\sigma A=\\frac{A k_F^2}{2\\pi}$ ⇒ $k_F^2=2\\pi\\sigma$ y\n$$\\boxed{\\ E_F=\\frac{\\pi\\hbar^2\\sigma}{m}\\ }$$\n— el resultado de la tarea 5.30, que sale de este mismo programa con una dimensión menos.',
        },
      ],
    },
    keyResults: [
      { label: 'Cuantización de k por el tamaño', latex: 'k_x=\\frac{n_x\\pi}{l_x}\\ (\\text{paredes}),\\qquad k=\\frac{2\\pi n}{N_A L}\\ (\\text{periódica})', note: 'El tamaño del sistema espacia la rejilla de k.' },
      { label: 'Radio de Fermi', latex: 'k_F=\\left(3\\pi^2\\rho\\right)^{1/3}', note: 'ρ = Nq/V: densidad de electrones libres.' },
      { label: 'Energía de Fermi (3D)', latex: 'E_F=\\frac{\\hbar^2}{2m}\\left(3\\pi^2\\rho\\right)^{2/3}', note: 'Cobre: ≈ 7 eV frente a k_BT ≈ 0.025 eV — el sólido está «frío».' },
      { label: 'Energía total del mar', latex: 'E_\\text{tot}=\\frac35\\,Nq\\,E_F', note: 'El promedio es 3/5 de E_F: ni siquiera a T = 0 la energía es cero.' },
      { label: 'Presión de degeneración', latex: 'P=\\frac25\\,\\rho\\,E_F', note: 'La antisimetrización empuja: sostiene a los sólidos fríos y a las enanas blancas.' },
      { label: 'Fermi–Dirac', latex: 'n(\\varepsilon)=\\frac{1}{e^{(\\varepsilon-\\mu)/k_BT}+1}\\ \\xrightarrow[\\ ]{T\\to0}\\ \\text{escalón en }\\mu(0)=E_F' },
      { label: 'Fermi 2D (tarea 5.30)', latex: 'k_F^2=2\\pi\\sigma,\\qquad E_F=\\frac{\\pi\\hbar^2\\sigma}{m}', note: 'El conteo 2D con σ electrones por unidad de área.' },
    ],
    hints: [
      {
        id: 'h55-1',
        kind: 'reconocimiento',
        title: '¿Cuándo cae el gas de Fermi?',
        text: 'Señales: «llenar estados», «energía de Fermi», «dos electrones por estado», «presión de degeneración», «enana blanca», o un enunciado con $N\\sim10^{23}$ partículas en una caja. La tarea 5.30 del examen (Fermi 2D con densidad $\\sigma$) ES este tema en versión plana.',
        application: {
          steps: [
            { title: 'Identifica la dimensión', text: '¿3D (esfera/octante en k) o 2D (disco/cuarto)? El programa es idéntico; solo cambia la geometría del conteo — y por eso la tarea 5.30 sale con $\\pi\\hbar^2\\sigma/m$.' },
            { title: 'Cuenta los datos que te dan', text: '¿Te dan $\\rho$ (densidad) o $N$ y $V$? ¿Piden $E_F$ o $P$? El camino es siempre: $\\rho\\to k_F\\to E_F\\to$ (si piden) energía total o presión.' },
            { title: 'Detecta si piden interpretación', text: '«¿Por qué no colapsa un sólido frío?» — presión de degeneración. «¿Qué pasa si son bosones?» — todos al fondo. El peldaño de interpretación de esta escalera lo cubre.' },
          ],
        },
      },
      {
        id: 'h55-2',
        kind: 'planteamiento',
        title: 'El programa de conteo (el esqueleto entero)',
        text: 'Cuatro movimientos fijos, válidos en 2D y 3D: **(1)** rejilla de estados de $k$ con celda fijada por el tamaño; **(2)** factor 2 de espín (Pauli); **(3)** geometría del llenado (esfera/octante en 3D, disco/cuarto en 2D) igualada al número de partículas; **(4)** $E_F$ desde la frontera. Recítalo así y solo cambia la forma.',
        application: {
          intro: 'El esqueleto aplicado a 3D:',
          steps: [
            { title: '1 · La celda', text: 'Estados $\\frac{n_i\\pi}{l_i}$: celda $\\frac{\\pi^3}{V}$; solo el primer octante de k. (Versión periódica: celda $\\left(\\frac{2\\pi}{L_\\text{tot}}\\right)^3$ y esfera completa — mismo $k_F$ al final.)' },
            { title: '2 · El factor 2', text: '«Cada estado de $k$ admite DOS electrones (↑↓)»: multiplica el conteo por 2. Olvidarlo es la errata №1 de este tema.' },
            { title: '3 · La geometría', text: 'Octante: $\\frac18\\frac43\\pi k_F^3$; estados: $2\\cdot\\frac18\\frac43\\pi k_F^3\\frac{V}{\\pi^3}=\\frac{V k_F^3}{3\\pi^2}=Nq$ ⇒ $k_F^3=3\\pi^2\\rho$.' },
            { title: '4 · La frontera', text: '$E_F=\\frac{\\hbar^2k_F^2}{2m}$ — con $k_F$ del paso 3: $E_F=\\frac{\\hbar^2}{2m}(3\\pi^2\\rho)^{2/3}$. Cuatro pasos, dos líneas, la fórmula completa.' },
          ],
        },
      },
      {
        id: 'h55-3',
        kind: 'tecnica',
        title: 'El conteo del octante, con los números a la vista',
        text: 'La cuenta concreta: el octante de esfera de radio $k_F$ vale $\\frac18\\cdot\\frac43\\pi k_F^3$; el número de celdas que contiene es ese volumen dividido por $\\frac{\\pi^3}{V}$; el número de electrones es el doble (espines). Igualar a $Nq$ y despejar $k_F$.',
        application: {
          steps: [
            { title: 'Escribe la igualdad con todos los factores', text: '$Nq=2\\times\\frac18\\times\\frac43\\pi k_F^3\\times\\frac{V}{\\pi^3}$. Simplifica: $2\\cdot\\frac18\\cdot\\frac43=\\frac13$, y $\\pi/\\pi^3=\\pi^{-2}$: $Nq=\\frac{Vk_F^3}{3\\pi^2}$.' },
            { title: 'Despeja con la densidad', text: '$k_F^3=3\\pi^2\\frac{Nq}{V}=3\\pi^2\\rho$ ⇒ $k_F=(3\\pi^2\\rho)^{1/3}$. Comprueba dimensiones: $\\rho$ en $\\text{m}^{-3}$ ⇒ $k_F$ en $\\text{m}^{-1}$ ✓.' },
            { title: 'Contrasta con la versión del profesor', text: 'Con condición periódica la celda es $\\left(\\frac{2\\pi}{N_A L}\\right)^3$ y se llena la esfera COMPLETA: $Nq=2\\cdot\\frac43\\pi k_F^3\\frac{V}{(2\\pi)^3}$ — el mismo $\\frac{Vk_F^3}{3\\pi^2}$. Dos geometrías, un resultado: tranquilidad conceptual.' },
          ],
        },
      },
      {
        id: 'h55-4',
        kind: 'tecnica',
        title: 'La energía total: la integral de capas',
        text: 'El conteo por capas esféricas es la técnica: la capa $[k,k+dk]$ contiene $\\frac{V}{\\pi^2}k^2dk$ electrones (octante + espín), cada uno con $\\frac{\\hbar^2k^2}{2m}$; integrar $k^4$ de 0 a $k_F$ da $\\frac{\\hbar^2V}{10\\pi^2m}k_F^5$, y con la relación de $k_F$ con $Nq$ queda $\\frac35NqE_F$.',
        application: {
          steps: [
            { title: 'Verifica el conteo de la capa', text: '$2\\times\\frac18\\times4\\pi k^2dk\\times\\frac{V}{\\pi^3}=\\frac{V}{\\pi^2}k^2dk$ — si te da $\\frac{V}{2\\pi^2}$, olvidaste el factor 2 de espín.' },
            { title: 'Integra la energía de la capa', text: '$dE=\\frac{\\hbar^2}{2m}\\frac{V}{\\pi^2}k^4dk$; $\\int_0^{k_F}k^4dk=\\frac{k_F^5}{5}$: $E_\\text{tot}=\\frac{\\hbar^2V}{10\\pi^2m}k_F^5$.' },
            { title: 'Tradúcelo a E_F', text: 'Con $Nq=\\frac{Vk_F^3}{3\\pi^2}$: $E_\\text{tot}=\\frac35Nq\\frac{\\hbar^2k_F^2}{2m}=\\frac35NqE_F$ — el promedio $\\frac{E_\\text{tot}}{Nq}=\\frac35E_F$, no $\\frac12E_F$ como en un gas clásico.' },
          ],
        },
      },
      {
        id: 'h55-5',
        kind: 'tecnica',
        title: 'La Fermi 2D de la tarea 5.30, paso a paso',
        text: 'La tarea del examen merece su escalera propia: en 2D la rejilla de k ocupa $\\frac{\\pi^2}{A}$ por estado, el «disco de Fermi» en el primer cuadrante vale $\\frac14\\pi k_F^2$, el factor 2 de espín sobrevive, y la densidad es $\\sigma$ por unidad de área.',
        application: {
          intro: 'La 5.30 completa (cuatro pasos):',
          steps: [
            { title: 'Estados dentro del disco', text: '$N=2\\times\\frac14\\pi k_F^2\\times\\frac{A}{\\pi^2}=\\frac{Ak_F^2}{2\\pi}$ con $N=\\sigma A$ (cuenta por área).' },
            { title: 'Despeja k_F', text: '$\\sigma=\\frac{k_F^2}{2\\pi}$ ⇒ $k_F^2=2\\pi\\sigma$ — análogo plano de $k_F^3=3\\pi^2\\rho$.' },
            { title: 'Energía de Fermi', text: '$E_F=\\frac{\\hbar^2k_F^2}{2m}=\\frac{\\hbar^2(2\\pi\\sigma)}{2m}=\\frac{\\pi\\hbar^2\\sigma}{m}$ — la respuesta de la 5.30.' },
            { title: 'Chequeo de dimensiones', text: '$\\sigma$ en $\\text{m}^{-2}$ ⇒ $\\frac{\\hbar^2\\sigma}{m}$ en $\\frac{\\text{J}^2\\text{s}^2\\cdot\\text{m}^{-2}}{\\text{kg}}=\\text{J}$ ✓ (recuerda $\\hbar^2/m$ lleva J·m²).' },
          ],
        },
      },
      {
        id: 'h55-6',
        kind: 'interpretacion',
        title: 'El escalón de Fermi–Dirac: por qué μ(0) = E_F',
        text: 'La distribución $n(\\varepsilon)=\\frac{1}{e^{(\\varepsilon-\\mu)/k_BT}+1}$ cuenta ocupación media. A $T\\to0$ el exponente $\\pm\\infty$ parte el eje en dos: $n\\to1$ bajo $\\mu$ y $n\\to0$ sobre $\\mu$. El mar de Fermi construido a mano ES esa función escalón — comparando, $\\mu(0)=E_F$: el potencial químico a cero absoluto es la energía de Fermi.',
        application: {
          steps: [
            { title: 'Dibuja la curva', text: 'A $T=0$: escalón perfecto en $E_F$. A $T$ baja: el borde se redondea en una franja de ancho $\\sim k_BT$ (a 300 K son 0.025 eV frente a 7 eV: una fracción minúscula — el «suavizado» de la figura del libro).' },
            { title: 'Interpreta el +1 del denominador', text: 'La firma fermiónica: el «+1» de Fermi–Dirac codifica la exclusión (una ocupación que nunca supera 1). Compáralo con el «−1» de Bose–Einstein (el estímulo a apiñarse) del tema siguiente.' },
            { title: 'Conecta con la conducción', text: 'Solo los electrones de la franja $\\sim k_BT$ alrededor de $E_F$ pueden cambiar de estado: por eso el calor específico electrónico es lineal en $T$ y tan pequeño. El mar profundo es invisible a $T$ baja — pero sostiene la presión.' },
          ],
        },
      },
      {
        id: 'h55-7',
        kind: 'interpretacion',
        title: 'Presión de degeneración: la antisimetría empuja',
          text: 'El cálculo termodinámico ($P=-\\frac{\\partial E_\\text{tot}}{\\partial V}$ con $E_\\text{tot}=\\frac35NqE_F$ y $E_F\\propto\\rho^{2/3}\\propto V^{-2/3}$) da $P=\\frac25\\rho E_F$: una presión sin repulsión eléctrica y sin calor — pura exclusión de Pauli. Los números dan vergüenza: en un metal, $\\sim10^{10}\\ \\text{Pa}$.',
        application: {
          steps: [
            { title: 'Haz la derivada con calma', text: '$E_\\text{tot}=\\frac35NqE_F$ con $E_F\\propto V^{-2/3}$: $\\frac{dE_\\text{tot}}{dV}=-\\frac23\\frac{E_\\text{tot}}{V}$ ⇒ $P=\\frac{2}{3}\\frac{E_\\text{tot}}{V}=\\frac25\\rho E_F$. La mecánica de $P=-\\partial E/\\partial V$ es termodinámica elemental — lo profundo es el origen de $E_\\text{tot}$.' },
            { title: 'Recita el porqué', text: '«Comprimir el sólido obliga a los electrones a subir de nivel (menos estados abajo): la energía sube y el gas resiste». Ni coulomb ni temperatura: la exclusión.' },
            { title: 'Escala estelar', text: 'La misma fórmula (con electrones relativistas) sostiene a las **enanas blancas** contra la gravedad — el libro lo explota en el problema 5.31. Mencionarlo muestra el alcance físico del tema.' },
          ],
        },
      },
      {
        id: 'h55-8',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar: ¿multiplicaste por 2 (espín) en el conteo? $k_F^3=3\\pi^2\\rho$ (3D) y $k_F^2=2\\pi\\sigma$ (2D) — las potencias $1/3$ y $1/2$ contrastan con la dimensión ✓; $E_F$ en eV para metales cae en 1–10 eV ✓; el promedio de energía es $\\frac35E_F$, no $\\frac12E_F$ ✓; y a $T\\to0$ Fermi–Dirac es escalón en $E_F$ ✓.',
        application: {
          steps: [
            { title: 'Test del factor 2', text: 'Si tu $k_F$ salió con un $2^{1/3}$ raro (o un $\\frac{1}{2\\pi^2}$ en el conteo), revisa el espín: el factor 2 DEBE estar. La errata más común del tema, señalada por las notas de clase del profesor.' },
            { title: 'Test dimensional', text: '$\\rho$ en m⁻³ ⇒ $k_F$ en m⁻¹ ⇒ $E_F=\\hbar^2k_F^2/2m$ en J. En 2D, $\\sigma$ en m⁻² ⇒ $k_F$ en m⁻¹, mismo final. Las dimensiones nunca perdonan un factor perdido.' },
            { title: 'Test del orden de magnitud', text: 'Metales: $\\rho\\sim10^{28}\\ \\text{m}^{-3}$ ⇒ $E_F\\sim$ unos pocos eV y $T_F=E_F/k_B\\sim10^4$–$10^5$ K — «frío» significa $T\\ll T_F$, y la temperatura ambiente lo es.' },
            { title: 'Test del límite bosón', text: 'Con bosones el llenado no existe: todos en el fondo y $E_\\text{tot}\\approx0$. Si tu resultado no distingue fermiones de bosones, no pusiste la exclusión.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e55-1', q: 'Explique el llenado del mar de Fermi: ¿por qué los electrones de un sólido ocupan estados hasta $E_F$ a temperatura cero, y qué papel juega el espín en el «dos por estado»?', hintIndex: 1 },
      { id: 'e55-2', q: 'Derive la energía de Fermi del gas de electrones libres: $E_F=\\frac{\\hbar^2}{2m}(3\\pi^2\\rho)^{2/3}$, contando estados en el espacio de k.', hintIndex: 2 },
      { id: 'e55-3', q: 'Calcule la energía total y la presión de degeneración del gas de Fermi, y explique por qué un sólido «frío» no colapsa.', hintIndex: 6 },
      { id: 'e55-4', q: 'Escriba la distribución de Fermi–Dirac y describa su comportamiento cuando $T\\to0$. ¿Qué relación hay entre $\\mu(0)$ y $E_F$?', hintIndex: 5 },
      { id: 'e55-5', q: 'Calcule la energía de Fermi de electrones en un pozo infinito 2D con densidad $\\sigma$ por unidad de área (la tarea 5.30).', hintIndex: 4 },
      { id: 'e55-6', q: '¿Qué cambia en el llenado si los electrones fueran bosones? Contraste la energía del estado fundamental en ambos casos.', hintIndex: 7 },
    ],
    commonMistakes: [
      'Olvidar el factor 2 de espín en el conteo de estados: cada $k$ admite DOS electrones (↑ y ↓) — sin él, el $k_F$ sale con error de $2^{1/3}$.',
      'Llenar la esfera completa con paredes duras: con $k_i=n_i\\pi/l_i$ (todos $n_i>0$) los estados viven en el PRIMER OCTANTE; la esfera completa corresponde a la condición periódica. El $k_F$ final coincide, pero el conteo intermedio debe ser coherente.',
      'Dar la energía media como $\\frac12E_F$ (equipartición clásica): el promedio del mar de Fermi es $\\frac35E_F$ — la equipartición no aplica a un gas degenerado.',
      'Confundir $E_F$ con la energía cinética TÍPICA térmica: a temperatura ambiente $k_BT\\ll E_F$; el sólido está «frío» en el sentido de Fermi y solo la franja de $\\sim k_BT$ alrededor de $E_F$ participa.',
      'Tratar la presión de degeneración como repulsión eléctrica o efecto térmico: es exclusión de Pauli pura — el modelo ni siquiera tiene interacción electrón-electrón.',
      'En 2D, reusar la fórmula 3D con $\\rho$ «por área»: el conteo plano da $k_F^2=2\\pi\\sigma$ y $E_F=\\pi\\hbar^2\\sigma/m$ — las potencias ($2/3$ vs $1$) y los factores cambian con la dimensión.',
    ],
    prerequisites: ['ch5-52'],
    ch2Connections: [
      { sectionId: '2.2', note: 'El pozo infinito 3D es la extensión directa del pozo de §2.2 en tres direcciones: la separación X(x)Y(y)Z(z) y las condiciones de pared son las mismas, y de aquí salen los k cuantizados que llenamos con Pauli.' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // §5.3.2 — SÓLIDOS: EL TEOREMA DE BLOCH Y LA ESTRUCTURA DE BANDAS
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-56',
    sectionId: '5.3.2',
    order: 6,
    title: 'Sólidos: el teorema de Bloch y la estructura de bandas',
    tagline: 'La simetría del cristal manda: si V(x+a) = V(x), las soluciones cumplen ψ(x+a) = e^{iKa}ψ(x) — demostrado con el operador de desplazamiento D. El peine de deltas convierte eso en bandas permitidas separadas por gaps.',
    difficulty: 3,
    figure: 'bands',
    vignette:
      '«Demuestre el teorema de Bloch» es **candidata fuerte de pregunta teórica del oral** — y el profesor lo demostró completo en clase (L46) con su herramienta maestra: el **operador de desplazamiento** $\\hat D$, $\\hat D\\psi(x)=\\psi(x+a)$. Es la TERCERA aparición de la técnica de conmutadores del curso: $\\hat P$ para el intercambio (cap. 5), $\\hat D$ para la traslación — misma maquinaria, otra simetría. La cadena: $V(x+a)=V(x)$ → $[\\hat D,\\hat{\\mathcal H}]=0$ → autoestados comunes → $|\\lambda|=1$ → $\\lambda=e^{ik_xL_x}$ (con el QED y el $\\square$ manuscritos del pizarrón).\n\nDespués viene el juguete que lo hace tangible: el **peine de deltas** (el «Dirac comb» que el profesor dibuja literalmente), donde el empalme en cada delta produce la ecuación $\\cos(KL)=\\cos z-\\beta\\,\\mathrm{sinc}(z)$: las $E$ donde $|f|\\le1$ forman **bandas** permitidas; los huecos son los gaps. Con $N\\sim10^{23}$ átomos hay $N$ niveles por banda — cuasi-continuos. Y la cuantización $k=\\frac{2\\pi n}{N_A L}$ del final es el pariente directo del conteo de la tarea 5.30.',
    setup: [
      'El hecho físico: «los materiales sólidos son inherentemente periódicos» — la red de núcleos genera un potencial con la periodicidad de la celda:',
      '$$V(x+L_x)=V(x)$$',
      '(celda de longitud $L_x$; en 3D, $V(\\vec r+\\vec L)=V(\\vec r)$ para los vectores de la red).',
      'El **operador de desplazamiento** (una celda a la derecha):',
      '$$\\hat D\\,\\psi(x)=\\psi(x+L_x),$$',
      'con la propiedad clave: como el potencial es periódico, trasladar no cambia el Hamiltoniano.',
      'La TISE de una partícula en el potencial periódico: $-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2}+V(x)\\psi=E\\psi$.',
      'El modelo juguete para las bandas: el **peine de deltas** (pozos delta idénticos y equiespaciados):',
      '$$V(x)=-\\alpha\\sum_{j=0}^{N-1}\\delta(x-jL_x)$$',
      '— pozos que representan, muy crudamente, la atracción de los núcleos de la red (la caricatura del peine que el profesor dibuja en clase).',
      'Las condiciones de empalme en un delta (herencia de §2.5): $\\psi$ continua y la derivada con el **kink** $\\frac{d\\psi}{dx}\\Big|_{0^+}-\\frac{d\\psi}{dx}\\Big|_{0^-}=-\\frac{2m\\alpha}{\\hbar^2}\\,\\psi(0)$.',
    ],
    derivation: {
      intro:
        'Primero el teorema de Bloch DEMOSTRADO con el operador D (la versión del profesor: conmutador por hermicidad, autoestado común, |λ| = 1) y los efectos de borde con la condición de Born–von Karman; después el peine de deltas: empalme en x = 0, la ecuación de bandas y su lectura (bandas permitidas y gaps). Intenta reproducir la demostración con lápiz antes de revelarla — es la pieza más «oral» del capítulo.',
      steps: [
        {
          title: 'La simetría de la red como operador',
          text: 'Que el potencial sea periódico, $V(x+L_x)=V(x)$, significa que **la traslación en una celda es una simetría del sistema**: el Hamiltoniano construido sobre $x$ y el construido sobre $x+L_x$ son el mismo. Formalmente: define el operador de desplazamiento $\\hat D\\psi(x)=\\psi(x+L_x)$. La pregunta de Bloch es: ¿qué forma tienen necesariamente las autofunciones de $\\hat{\\mathcal H}$?',
        },
        {
          title: 'Primer movimiento: [D, H] = 0',
          text: 'La técnica maestra del curso, tercera aparición: $\\langle\\psi|[\\hat D,\\hat{\\mathcal H}]|\\psi\\rangle=\\langle\\psi|\\hat D\\hat{\\mathcal H}|\\psi\\rangle-\\langle\\psi|\\hat{\\mathcal H}^\\dagger\\hat D|\\psi\\rangle=E\\left(\\langle\\hat D\\rangle-\\langle\\hat D\\rangle\\right)=0$, con $\\hat D=\\hat D^\\dagger$ y $\\hat{\\mathcal H}=\\hat{\\mathcal H}^\\dagger$ («desplazamiento y Hamiltoniano son observables»). Y la vía directa también funciona: $\\hat D\\left[-\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}+V(x)\\right]=\\left[-\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}+V(x+L_x)\\right]\\hat D=\\left[\\dots\\right]\\hat D$ — porque $\\frac{d^2}{d(x+L_x)^2}=\\frac{d^2}{dx^2}$ y $V(x+L_x)=V(x)$. Dos rutas, un resultado: $[\\hat D,\\hat{\\mathcal H}]=0$.',
        },
        {
          title: 'Autoestados comunes: D|Ψ⟩ = λ|Ψ⟩',
          text: 'Por el teorema de conmutación, podemos tomar los estados estacionarios como autoestados simultáneos: $\\hat{\\mathcal H}|\\Psi\\rangle=E|\\Psi\\rangle$ y $\\hat D|\\Psi\\rangle=\\lambda|\\Psi\\rangle$. En representación de posición, eso es exactamente la forma de Bloch: la función trasladada es la original por un número: $\\psi(x+L_x)=\\lambda\\,\\psi(x)$. Falta saber qué $\\lambda$ son posibles.',
        },
        {
          title: 'El módulo de λ: |λ| = 1',
          text: 'El desplazamiento no cambia la norma de $\\psi$ (trasladar la función no la deforma). En forma operatorial: $1=\\langle\\Psi|\\Psi\\rangle=\\langle\\Psi|\\hat D^\\dagger\\hat D|\\Psi\\rangle=|\\lambda|^2\\langle\\Psi|\\Psi\\rangle=|\\lambda|^2$, así que\n$$|\\lambda|=1\\ \\Longrightarrow\\ \\lambda=e^{i\\theta}$$\n— un número de módulo 1: una fase. (Sin la normalización, $\\lambda$ podría crecer o decaer con cada celda: la norma lo impide.)',
        },
        {
          title: 'La fase se escribe con un número de onda',
          text: 'Convención de escritura («w.l.o.g.» del pizarrón): llama $\\theta=k_xL_x$ con $\\theta\\in[-\\pi,\\pi]$, es decir\n$$\\boxed{\\ \\psi(x+L_x)=e^{ik_xL_x}\\,\\psi(x)\\ }$$\ncon $k_x\\in\\left[-\\frac{\\pi}{L_x},\\frac{\\pi}{L_x}\\right]$. Ese es el **teorema de Bloch**: trasladar una celda multiplica por una fase pura. **QED** (con el $\\square$ que el profesor escribe al cerrar demostraciones). Física inmediata: $|\\psi(x+L_x)|^2=|\\psi(x)|^2$ — la densidad de probabilidad ES periódica, como corresponde a la red.',
        },
        {
          title: 'El ejemplo físico: Γ y la cadena de carbono',
          text: 'El profesor lo aterriza con orbitales $2p_x$ de una cadena de C: con $k_x=0$ (el punto $\\Gamma$), $\\psi(x+L_x)=\\psi(x)$: la función repite la celda — los nodos quedan ENTRE átomos: «antibonding». Con $k_x=\\frac{\\pi}{L_x}$: $\\psi(x+L_x)=-\\psi(x)$: repite cada DOS celdas — «bonding», con la densidad acumulada entre átomos. La idea: la fase de Bloch codifica longitudes de onda mayores que la celda — $\\psi(x)e^{ik_xL_x}$ describe funciones con cualquier $\\lambda$ usando solo la celda.',
        },
        {
          title: 'Los efectos de borde: Born–von Karman',
          text: '«¿Y los bordes, si el sólido es finito?» (la pregunta retórica de la clase). Solución: el cristal mide $N_A L_x$ con $N_A\\sim10^{23}$; **enrolla la función alrededor de un círculo de esa longitud** — la condición de contorno periódica (de Born–von Karman): $\\psi(x+N_A L_x)=\\psi(x)$.',
        },
        {
          title: 'La cuantización de k por la muestra',
          text: 'Aplica Bloch $N_A$ veces: $\\psi(x+N_A L_x)=e^{iN_A L_xk_x}\\psi(x)=\\psi(x)$ exige $e^{iN_A L_xk_x}=1$, o sea $N_A L_xk_x=2\\pi n$:\n$$\\boxed{\\ k_x=\\frac{2\\pi n}{N_A L_x}\\ }$$\n— el número de onda queda **cuantizado por el tamaño de la muestra**. Con $N_A\\sim10^{23}$, hay $\\sim10^{23}$ valores de $k$ por banda, apretadísimos: **cuasi-continuos**. (Es el pariente directo del conteo del gas de Fermi y de la 5.30.)',
        },
        {
          title: 'El peine de deltas: el modelo de bandas',
          text: 'Ahora el juguete concreto: $V(x)=-\\alpha\\sum_j\\delta(x-jL_x)$ — pozos delta idénticos cada $L_x$. **Dentro** de una celda ($0<x<L_x$) el potencial es cero, así que la TISE es la de partícula libre:\n$$\\psi(x)=A\\cos(\\xi x)+B\\sin(\\xi x),\\qquad \\xi=\\frac{\\sqrt{2mE}}{\\hbar},$$\ny Bloch fija cómo se ve la misma función en la celda vecina: $\\psi$ en $(-L_x,0)$ es $e^{-iK L_x}[A\\cos(\\xi(x+L_x))+B\\sin(\\xi(x+L_x))]$.',
        },
        {
          title: 'El empalme en x = 0: continuidad + kink',
          text: 'En $x=0$ hay un delta, y las condiciones de §2.5 gobiernan. **Continuidad**: $B=e^{-iKL}[A\\sin(kL)+B\\cos(kL)]$ (la función de la celda izquierda debe coincidir con la de la derecha en el punto compartido). **El kink**: integrando la TISE a través del delta, la derivada salta $-\\frac{2m\\alpha}{\\hbar^2}\\psi(0)$ — «el kink en $x=0$» del pizarrón.',
        },
        {
          title: 'La ecuación de bandas',
          text: 'Sustituyendo la continuidad en el kink y simplificando (los $\\sin^2$, $\\cos^2$ y las fases $e^{\\pm iKL}$ se combinan — el paso de álgebra más denso de la clase; el resultado es lo que importa):\n$$\\boxed{\\ \\cos(KL)=\\cos(kL)-\\frac{m\\alpha}{\\hbar^2k}\\sin(kL)\\ }$$\nCon $z\\equiv kL$ y $\\beta\\equiv\\frac{m\\alpha L}{\\hbar^2}$ (fuerza adimensional de los pozos), el lado derecho es la **función de bandas**:\n$$f(z)=\\cos z-\\beta\\,\\frac{\\sin z}{z}=\\cos z-\\beta\\,\\mathrm{sinc}(z)$$\n— la forma empaquetada con la que el profesor la escribe.',
        },
        {
          title: 'La lectura: bandas permitidas y gaps',
          text: 'El lado izquierdo, $\\cos(KL)$, vive en $[-1,1]$ — solo hay solución cuando $|f(z)|\\le1$. Grafica $f(z)$: oscila con envolvente amortiguada y **se sale del corredor $[-1,1]$** una y otra vez. Los intervalos con $|f|\\le1$ son **bandas de energías permitidas**; donde $|f|>1$ no hay solución para ningún $K$: **gaps prohibidos**. Y como $KL=\\frac{2\\pi n}{N}$ solo toma $N$ valores, cada banda trae $\\sim N$ niveles espaciadísimos: cuasi-continuo. Ese es el nacimiento cuántico de la estructura de bandas — y de la distinción conductores/aislantes.',
        },
      ],
    },
    keyResults: [
      { label: 'Potencial periódico', latex: 'V(x+L_x)=V(x)' },
      { label: 'Teorema de Bloch', latex: '\\psi(x+L_x)=e^{ik_xL_x}\\psi(x),\\qquad k_x\\in\\left[-\\tfrac{\\pi}{L_x},\\tfrac{\\pi}{L_x}\\right]', note: 'Demostrado con el operador de desplazamiento D — QED.' },
      { label: 'Cadena de la demostración', latex: '[\\hat D,\\hat{\\mathcal H}]=0\\ \\Rightarrow\\ \\hat D\\Psi=\\lambda\\Psi,\\ \\ |\\lambda|=1\\ \\Rightarrow\\ \\lambda=e^{ik_xL_x}', note: 'Tercera aparición de la técnica de conmutadores del curso (P̂, D̂).' },
      { label: 'Born–von Karman', latex: '\\psi(x+N_A L_x)=\\psi(x)\\ \\Rightarrow\\ k_x=\\frac{2\\pi n}{N_A L_x}', note: 'Cuantización por el tamaño de la muestra: ~10²³ niveles por banda.' },
      { label: 'Peine de deltas', latex: 'V(x)=-\\alpha\\sum_{j=0}^{N-1}\\delta(x-jL_x)' },
      { label: 'Ecuación de bandas', latex: '\\cos(KL)=\\cos(kL)-\\frac{m\\alpha}{\\hbar^2k}\\sin(kL)', note: 'Con z = kL, β = mαL/ħ²: f(z) = cos z − β·sinc(z).' },
      { label: 'Bandas y gaps', latex: '|f(z)|\\le1\\ \\Rightarrow\\ \\text{permitido};\\qquad |f(z)|>1\\ \\Rightarrow\\ \\text{gap}', note: 'N átomos ⇒ N niveles por banda: cuasi-continuo.' },
    ],
    hints: [
      {
        id: 'h56-1',
        kind: 'reconocimiento',
        title: '¿Cuándo cae Bloch / bandas?',
        text: 'Señales: «potencial periódico», «celda unitaria», «teorema de Bloch» (¡demostrarlo!), «estructura de bandas», «peine de deltas», «conductor vs aislante». Si el enunciado trae $V(x+a)=V(x)$ o una red de átomos, el primer movimiento es Bloch; si trae deltas equiespaciados, el segundo es el empalme de bandas.',
        application: {
          steps: [
            { title: 'Clasifica la pregunta', text: '¿(i) demostrar Bloch (la cadena de D)? ¿(ii) usarlo (cuantizar k, contar niveles)? ¿(iii) el peine y la ecuación de bandas? ¿(iv) interpretar bandas/gaps? Cada una tiene peldaño propio.' },
            { title: 'Reconoce la técnica heredada', text: 'Si el problema pide «por conmutadores» o «operador de desplazamiento», es la misma técnica de $\\hat P$ del tema «operador de intercambio»: solo cambia el operador de simetría.' },
            { title: 'Mira el contexto de la tarea', text: 'La cuantización $k=\\frac{2\\pi n}{NL}$ es la que la tarea 5.30 usa para contar estados: si el enunciado mezcla bandas y conteo de Fermi, este tema es la bisagra.' },
          ],
        },
      },
      {
        id: 'h56-2',
        kind: 'planteamiento',
        title: 'La demostración de Bloch en cinco frases (el oral)',
        text: 'La versión del profesor, lista para recitar: **(1)** «Defino $\\hat D\\psi(x)=\\psi(x+L_x)$»; **(2)** «$V$ periódico ⇒ $[\\hat D,\\hat{\\mathcal H}]=0$ (por hermicidad: la expectativa del conmutador se anula — y por cálculo directo)»; **(3)** «Commutan ⇒ tomo autoestados comunes: $\\hat D\\Psi=\\lambda\\Psi$»; **(4)** «La norma no cambia al desplazar ⇒ $|\\lambda|=1$ ⇒ $\\lambda=e^{i\\theta}$»; **(5)** «Escribo $\\theta=k_xL_x$: $\\psi(x+L_x)=e^{ik_xL_x}\\psi(x)$. QED».',
        application: {
          intro: 'Los cinco movimientos, en el orden del pizarrón:',
          steps: [
            { title: '1 · El operador', text: 'Definir $\\hat D$ por su acción es la mitad del trabajo: muestra que sabes convertir una simetría en un operador. (La simetría de intercambio dio $\\hat P$; la de traslación da $\\hat D$.)' },
            { title: '2 · El conmutador', text: 'Di las DOS vías: «directa, porque $V(x+L_x)=V(x)$ y $\\frac{d^2}{d(x+L_x)^2}=\\frac{d^2}{dx^2}$; y por hermicidad en la expectativa». El profesor ofrece ambas — hazlo tú también.' },
            { title: '3 · Autoestados comunes', text: '«Commutan ⇒ comparten autoestados ⇒ puedo exigir $\\hat D\\Psi=\\lambda\\Psi$» — el teorema de conmutación del capítulo 3 aplicado sin rodeos.' },
            { title: '4 · El módulo uno', text: '«Desplazar no cambia la norma: $|\\lambda|^2=1$» — el paso que en el pizarrón va con la normalización $1=\\langle\\Psi|\\hat D^\\dagger\\hat D|\\Psi\\rangle$.' },
            { title: '5 · La fase como número de onda', text: '«Bautizo $\\lambda=e^{ik_xL_x}$ con $k_x\\in[-\\frac{\\pi}{L_x},\\frac{\\pi}{L_x}]$: teorema de Bloch». Cierra con el $\\square$: el detalle de estilo que el profesor marca al terminar una demostración.' },
          ],
        },
      },
      {
        id: 'h56-3',
        kind: 'planteamiento',
        title: 'La lectura física del teorema',
        text: 'Bloch dice: la función NO es periódica — lo es su **módulo al cuadrado**. La fase $e^{ikL}$ codifica el «impulso» con el que la densidad se repite. $k=0$ (el punto $\\Gamma$): la función misma se repite. $k=\\pm\\frac{\\pi}{L}$: la función cambia de signo cada celda (repite cada dos). Esa gradación de fases es el «número de onda» del electrón en la red.',
        application: {
          steps: [
            { title: 'Verifica la periodicidad de la densidad', text: 'De $\\psi(x+L)=e^{ikL}\\psi(x)$: $|\\psi(x+L)|^2=|\\psi(x)|^2$ — la densidad respeta la red aunque $\\psi$ no. Es la comprobación de 10 segundos que sella el teorema.' },
            { title: 'Enumera los extremos', text: '$k=0$: $\\psi$ periódica («antibonding» de la cadena de C, con nodos entre átomos); $k=\\frac{\\pi}{L}$: $\\psi$ antiperiódica («bonding», repetición cada $2L$). Entre ellos, toda la familia de fases.' },
            { title: 'Conecta con el electrón libre', text: 'Sin red ($V=0$) las soluciones son $e^{ikx}$ — y Bloch se cumple trivialmente con $\\psi$ ya siendo la propia exponencial. El teorema es la deformación que la red impone sobre esa familia: la celda modula, la fase global persiste.' },
          ],
        },
      },
      {
        id: 'h56-4',
        kind: 'tecnica',
        title: 'Born–von Karman: enrollar el cristal',
        text: 'La pregunta «¿y los bordes?» tiene respuesta quirúrgica: con $N_A\\sim10^{23}$ celdas, los bordes no pueden importar para un electrón del interior — así que **enrolla** el sólido en un círculo de longitud $N_A L_x$ y exige $\\psi(x+N_A L_x)=\\psi(x)$. Aplicando Bloch $N_A$ veces: $e^{iN_A L_xk}=1$ ⇒ $k=\\frac{2\\pi n}{N_A L_x}$.',
        application: {
          steps: [
            { title: 'Escribe la condición', text: '$\\psi(x+N_A L_x)=\\psi(x)$ — la función reaparece tras recorrer todo el sólido. Es una condición de contorno periódica: el dispositivo que salva el teorema para un cristal finito.' },
            { title: 'Cuenta los niveles', text: 'Con $k\\in[-\\frac{\\pi}{L},\\frac{\\pi}{L}]$ y paso $\\frac{2\\pi}{N_A L}$: son $N_A$ valores de $k$ por banda. A $10^{23}$ niveles en un rango de energías: el «cuasi-continuo» de bandas — y el mismo conteo que llena el mar de Fermi.' },
            { title: 'Reconoce el eco en 5.30', text: 'La tarea 5.30 (pozo 2D, densidad $\\sigma$) usa exactamente esta cuantización para contar estados por área. Si en el examen aparece «$k=\\frac{2\\pi n}{NL}$», piensa «Born–von Karman».' },
          ],
        },
      },
      {
        id: 'h56-5',
        kind: 'tecnica',
        title: 'El empalme del peine: continuidad + kink',
        text: 'En cada delta del peine se aplican las DOS condiciones de §2.5: **(1)** $\\psi$ continua en $x=0$: $B=e^{-iKL}[A\\sin(kL)+B\\cos(kL)]$; **(2)** la derivada con el salto $-\\frac{2m\\alpha}{\\hbar^2}\\psi(0)$ (el «kink»): la TISE integrada a través de la delta. Del par nace la ecuación de bandas.',
        application: {
          steps: [
            { title: 'Escribe la solución entre deltas', text: 'Entre $0$ y $L$: partícula libre: $\\psi=A\\cos(kx)+B\\sin(kx)$ con $k=\\frac{\\sqrt{2mE}}{\\hbar}$. En la celda de la izquierda, la MISMA solución corrida — y Bloch la conecta con la fase $e^{-iKL}$.' },
            { title: 'Aplica la continuidad', text: 'En $x=0$ las dos piezas se encuentran: la derecha vale $A$; la izquierda vale $e^{-iKL}[A\\cos(kL)-B\\sin(kL)]$... cuidado con los signos del argumento corrido — el pizarrón de la clase es la guía: la condición es $B=e^{-iKL}[A\\sin(kL)+B\\cos(kL)]$.' },
            { title: 'Aplica el kink', text: 'La derivada a la derecha de 0 es $kB$; la de la izquierda, la derivada de la celda corrida; su diferencia es $-\\frac{2m\\alpha}{\\hbar^2}B$ — el delta «torcido» la función. Sustituye la continuidad, cancela $B$ y simplifica: sale la ecuación de bandas.' },
            { title: 'Revisa la cifra del kink', text: 'El salto $-\\frac{2m\\alpha}{\\hbar^2}\\psi(0)$ viene de integrar $-\\frac{\\hbar^2}{2m}\\psi\'\'=E\\psi-\\alpha\\delta\\psi$ en $(0^{-},0^{+})$ — el mismo mecanismo del pozo delta de §2.5. El signo es el del pozo ATRACTIVO ($-\\alpha$).' },
          ],
        },
      },
      {
        id: 'h56-6',
        kind: 'tecnica',
        title: 'La ecuación de bandas y su gráfica',
        text: 'La condición final: $\\cos(KL)=\\cos z-\\beta\\,\\mathrm{sinc}(z)$ con $z=kL$ y $\\beta=\\frac{m\\alpha L}{\\hbar^2}$. La gráfica de $f(z)$ (con $\\beta=1$ en el libro) es el objeto de lectura: oscila y su envolvente decae; los tramos donde $|f|\\le1$ son bandas; los tramos fuera, gaps.',
        application: {
          steps: [
            { title: 'Identifica los dos lados', text: 'Izquierda: $\\cos(KL)$ — un coseno de algo real, atrapado en $[-1,1]$. Derecha: $f(z)$ — una función que se sale del corredor. La compatibilidad es el cuello de botella que crea los gaps.' },
            { title: 'Lee los puntos de cruce', text: 'Donde $f$ cruza $\\pm1$ terminan las bandas: en $z=n\\pi$ la $\\mathrm{sinc}$ se anula y $f=\\pm(-1)^n$ — las bandas se cierran cerca de los múltiplos de $\\pi$. Entre ellos, los gaps.' },
            { title: 'Pon los N niveles', text: 'Dentro de cada banda, $KL=\\frac{2\\pi n}{N}$ con $n=0,\\dots,N-1$: dibuja $N$ líneas horizontales cortando $f(z)$ — $N$ soluciones por banda, tan juntas que parecen continuas. La imagen mental de «banda cuasi-continua».' },
          ],
        },
      },
      {
        id: 'h56-7',
        kind: 'interpretacion',
        title: 'Bandas, gaps y por qué hay conductores y aislantes',
        text: 'El significado material: con $N$ átomos, cada nivel atómico se parte en $N$ niveles cuasi-continuos — una banda. Los electrones llenan las bandas de abajo arriba (con Pauli: 2 por nivel). Si la última banda queda **parcialmente llena** → conductor (siempre hay estados libres pegados). Si queda **completa** y encima hay un gap grande → aislante (hay que pagar el gap para mover).',
        application: {
          steps: [
            { title: 'Cuenta el llenado', text: 'Cada banda trae $N$ niveles ⇒ caben $2N$ electrones. Si cada átomo aporta un número PAR de electrones de valencia, la banda superior se llena justo: candidato a aislante (¡el diamante!). Si aporta impar: media banda: conductor.' },
            { title: 'Mide el gap', text: 'El tamaño del gap ($\\beta$ grande ⇒ gaps anchos) separa aislante ($\\sim$5–10 eV) de semiconductor ($\\sim$1 eV). Los tres se diferencian solo en la anatomía de las mismas bandas.' },
            { title: 'No digas «electrón prohibido»', text: 'Lo prohibido es la ENERGÍA, no el electrón: en el gap no hay autoestados. Precisión de vocabulario que el oral agradece.' },
          ],
        },
      },
      {
        id: 'h56-8',
        kind: 'interpretacion',
        title: 'Bloch ↔ intercambio: la misma maquinaria',
        text: 'Compara las dos demostraciones del capítulo: **intercambio**: $\\hat P$ conmuta con $\\hat{\\mathcal H}$ ⇒ $\\lambda=\\pm1$ (discreto — ¡y de ahí bosones/fermiones!). **Traslación**: $\\hat D$ conmuta con $\\hat{\\mathcal H}$ ⇒ $|\\lambda|=1$ (continuo — un número de onda). La moraleja del curso: cada simetría del Hamiltoniano produce un operador que conmuta, y sus autovalores clasifican los estados.',
        application: {
          steps: [
            { title: 'Haz la tabla comparativa', text: 'Simetría → operador → autovalores → etiqueta física: intercambio → $\\hat P$ → $\\pm1$ → bosón/fermión; traslación → $\\hat D$ → $e^{ikL}$ → número de onda de Bloch. Dos líneas que resumen el método.' },
            { title: 'Reutiliza la técnica de expectativa', text: 'En ambas demostraciones el conmutador se anula vía $\\langle\\Psi|[\\hat A,\\hat{\\mathcal H}]|\\Psi\\rangle=0$ con hermicidad. Es LA herramienta transferible del curso: si en el oral aparece otra simetría, ya sabes el protocolo.' },
            { title: 'Piensa el momento angular', text: 'La rotación ($[L^2,\\hat H]=0$ para $V$ central) es la tercera ficha del mismo rompecabezas: $l,m$ son las etiquetas de la simetría rotacional. El capítulo entero de simetrías se lee como una familia.' },
          ],
        },
      },
      {
        id: 'h56-9',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar: $|\\psi(x+L)|^2=|\\psi(x)|^2$ (la densidad es periódica) ✓; $k$ vive en $[-\\frac{\\pi}{L},\\frac{\\pi}{L}]$ (una celda de Brillouin) ✓; $\\beta=\\frac{m\\alpha L}{\\hbar^2}$ es adimensional ✓; a $\\alpha\\to0$ la ecuación de bandas da $\\cos(KL)=\\cos(kL)$ ⇒ $K=\\pm k$ (electrón libre recuperado) ✓; y con $N$ celdas, $N$ niveles por banda ✓.',
        application: {
          steps: [
            { title: 'Test del límite α → 0', text: 'Sin pozos: $\\cos(KL)=\\cos(kL)$ ⇒ $K=\\pm k+2\\pi n/L$: el electrón libre con su $E=\\hbar^2k^2/2m$ recuperado. Si tu ecuación de bandas no colapsa a esto, hay un error de signo en el kink.' },
            { title: 'Test del límite β → ∞', text: 'Pozos muy profundos: los gaps crecen hasta aislar los niveles — el átomo individual aislado recuperado (la banda colapsa a niveles atómicos). Los dos límites de la ecuación cuentan la historia completa: átomos ↔ electrón libre.' },
            { title: 'Test del rango de k', text: 'La primera celda de Brillouin: $|k|\\le\\frac{\\pi}{L}$. Si tu $k$ se pasa, «recicla» con la periodicidad del factor de Bloch: $e^{i(k+\\frac{2\\pi}{L})L}=e^{ikL}$ — valores fuera del rango no generan estados nuevos.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e56-1', q: 'Enuncie y demuestre el teorema de Bloch usando el operador de desplazamiento: la cadena completa desde $[\\hat D,\\hat{\\mathcal H}]=0$ hasta $\\lambda=e^{ik_xL_x}$.', hintIndex: 1 },
      { id: 'e56-2', q: 'Explique la condición de Born–von Karman y derive la cuantización $k_x=\\frac{2\\pi n}{N_A L_x}$. ¿Cuántos niveles hay por banda y por qué son cuasi-continuos?', hintIndex: 3 },
      { id: 'e56-3', q: 'Escriba el potencial del peine de deltas y derive la ecuación de bandas $\\cos(KL)=\\cos(kL)-\\frac{m\\alpha}{\\hbar^2k}\\sin(kL)$ a partir de las condiciones de empalme.', hintIndex: 4 },
      { id: 'e56-4', q: 'Explique cómo surgen las bandas permitidas y los gaps prohibidos a partir de la gráfica de $f(z)=\\cos z-\\beta\\,\\mathrm{sinc}(z)$, y qué relación hay con conductores y aislantes.', hintIndex: 5 },
      { id: 'e56-5', q: '¿Por qué la densidad de probabilidad es periódica aunque la función de Bloch no lo sea? Dé los ejemplos $k=0$ y $k=\\frac{\\pi}{L}$ (bonding/antibonding).', hintIndex: 2 },
      { id: 'e56-6', q: 'Compare la demostración del teorema de Bloch con la del operador de intercambio: ¿qué tienen en común y en qué se diferencian los autovalores?', hintIndex: 7 },
    ],
    commonMistakes: [
      'Decir que «la función de Bloch es periódica»: la fase $e^{ikL}$ hace que $\\psi$ NO lo sea — lo periódico es $|\\psi|^2$ (y eso es exactamente lo que la red exige).',
      'Afirmar que $\\lambda$ puede ser cualquier número: la normalización ($|\\lambda|=1$) es la que lo impide — sin ella el estado crecería o decaería en cada celda.',
      'Olvidar que el rango de $k$ es una celda de Brillouin, $[-\\frac{\\pi}{L},\\frac{\\pi}{L}]$: fuera de él el factor de Bloch se recicla, y no hay estados nuevos.',
      'Perder el signo del kink: el peine del libro es de pozos ATRACTIVOS ($-\\alpha$), y el salto de la derivada es $-\\frac{2m\\alpha}{\\hbar^2}\\psi(0)$. Un signo cambiado invierte el término $\\frac{m\\alpha}{\\hbar^2k}\\sin(kL)$ de la ecuación de bandas.',
      'Confundir $K$ con $k$: $k$ cuantiza la energía dentro de la celda ($k=\\sqrt{2mE}/\\hbar$) y $K$ es el número de onda de Bloch (cuantizado por la muestra: $K=\\frac{2\\pi n}{NL}$). Ambos viven en la ecuación $\\cos(KL)=f(z)$.',
      'Tratar los gaps como «energías donde el electrón no puede estar» sin precisar: lo que faltan son AUTOESTADOS en el gap — el electrón puede transitar por el gap solo si hay estados al otro lado (y pagarlo: fotoemisión, conducción).',
    ],
    prerequisites: ['ch5-55'],
    ch2Connections: [
      { sectionId: '2.5', note: 'El empalme en cada delta del peine (continuidad de ψ + salto de la derivada) es exactamente la condición de frontera del pozo delta de §2.5, aplicada N veces.' },
    ],
  },
]
