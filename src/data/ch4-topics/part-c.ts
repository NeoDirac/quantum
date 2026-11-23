// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 4 — Parte C: §4.4.1 Espín 1/2 + §4.4.2 Momento magnético y
// Stern-Gerlach
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español). Las ecuaciones son las estándar
// de la mecánica cuántica. Formato de texto: markdown ligero + LaTeX
// (mismo convenio que las pistas de los problemas: $...$ inline,
// $$...$$ en línea propia para ecuaciones destacadas).
// Mismo tono y densidad que part-a.ts (referencia de formato).

import type { Ch4Topic } from './types'

export const PART_C_TOPICS: Ch4Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §4.4.1 — ESPÍN 1/2: ESPINORES Y MATRICES DE PAULI
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-44',
    sectionId: '4.4.1',
    order: 4,
    title: 'Espín 1/2: espinores y matrices de Pauli',
    tagline: 'El momento angular intrínseco del electrón en su versión más simple: un plano de estados de dos dimensiones, espinores de dos componentes y las tres matrices de Pauli — el alfabeto de toda física de dos niveles.',
    difficulty: 2,
    figure: 'spinor',
    vignette:
      'Es **el momento angular que no viene de ningún giro espacial**. El orbital, $\\vec L=\\vec r\\times\\vec p$, solo admite $l$ entero porque sus estados llevan el factor $e^{im\\varphi}$; pero la máquina algebraica de §4.3 dejó abierta la puerta de los semienteros. Aquí esa puerta se abre de verdad: se postula un momento angular **intrínseco** $\\vec S$, con la misma álgebra ($[S_x,S_y]=i\\hbar S_z$) y número cuántico $s=\\tfrac12$ para el electrón. El resultado no es una función de onda más: es un espacio de estados de **dos dimensiones**, habitado por espinores de dos componentes y descrito por las tres **matrices de Pauli**. No es que el electrón «gire» — no hay esfera girando debajo.\n\n¿Por qué es oro de examen? Porque **medir $S_x$ sobre el espín arriba y explicar el 50/50** concentra todo el tema en una sola jugada: expandir un espinor en la base de otro observable. Si dominas esa jugada, dominas autoestados de $S_x$, probabilidades, valores esperados desde $(a,b)$ y la destrucción de información por medición (medir $x$ borra lo que sabías de $z$). Y de propina: las matrices de Pauli son el alfabeto de los qubits — lo que practiques aquí lo reutilizas en cualquier física de dos niveles.',
    setup: [
      'El postulado: existe un momento angular intrínseco $\\vec S$ que satisface la misma álgebra que el orbital,',
      '$$[S_x,S_y]=i\\hbar S_z\\quad(\\text{y cíclicas}),\\qquad [S^2,S_i]=0,$$',
      'con número cuántico $s=\\tfrac12$ para el electrón (y para protones, neutrones y quarks). No es que la partícula «gire»: $\\vec S$ no tiene representación de posición ni ecuación diferencial asociada.',
      'La cosecha algebraica de §4.3 con $s=\\tfrac12$: solo $2s+1=2$ estados, con autovalores',
      '$$S^2\\,|\\tfrac12\\,m_s\\rangle=\\frac{3}{4}\\hbar^2\\,|\\tfrac12\\,m_s\\rangle,\\qquad S_z\\,|\\tfrac12\\,m_s\\rangle=m_s\\hbar\\,|\\tfrac12\\,m_s\\rangle,\\qquad m_s=\\pm\\tfrac12.$$',
      'Base canónica: los dos autoestados de $S_z$ — $|\\uparrow\\rangle$ («espín arriba», $m_s=+\\tfrac12$) y $|\\downarrow\\rangle$ («espín abajo», $m_s=-\\tfrac12$). En esa base, un espinor general es $\\chi=a\\,\\chi_++b\\,\\chi_-$ con $\\chi_+=(1,0)^T$, $\\chi_-=(0,1)^T$, normalización $|a|^2+|b|^2=1$; $|a|^2$ es la probabilidad de medir $S_z=+\\hbar/2$.',
      'Las componentes de $\\vec S$ son matrices $2\\times2$: $\\vec S=\\tfrac{\\hbar}{2}\\,\\vec\\sigma$, con las **matrices de Pauli**',
      '$$\\sigma_x=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\qquad \\sigma_y=\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix},\\qquad \\sigma_z=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}.$$',
      'Propiedades de las Pauli (verifícalas todas en un minuto): hermíticas, $\\text{tr}\\,\\sigma_i=0$, $\\det\\sigma_i=-1$, autovalores $\\pm1$, $\\sigma_i^2=\\mathbb{1}$, y el producto general $\\sigma_i\\sigma_j=\\delta_{ij}\\mathbb{1}+i\\epsilon_{ijk}\\sigma_k$ — equivalente al anticonmutador $\\{\\sigma_i,\\sigma_j\\}=2\\delta_{ij}\\mathbb{1}$.',
      'El estado completo de una partícula con espín es el producto de las dos piezas: $\\Psi(\\vec r)=\\psi(\\vec r)\\,\\chi$ (producto tensorial: parte espacial de §4.1–4.2 por la espinorial). El espín es una pieza más de la función de onda total, y mientras el Hamiltoniano no lo acople, evoluciona a su aire.',
    ],
    derivation: {
      intro:
        'La construcción completa en doce pasos: por qué hace falta un momento angular nuevo, cómo se representan $S_z$, $S_x$, $S_y$ como matrices, y la historia entera de la medición secuencial que hace de este tema un clásico de examen. Intenta anticipar cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Por qué hace falta algo nuevo',
          text: 'El momento angular orbital exige $l$ entero: sus estados llevan el factor $e^{im\\varphi}$, que debe ser univaluado al girar $2\\pi$ (§4.3). Pero los experimentos de los años 1920 — Stern-Gerlach, los dobletes de la estructura fina, el Zeeman anómalo — apuntaban tercamente a estructuras de **dos** niveles que no encajaban con ningún $l$ entero. La salida fue audaz: postular un momento angular **intrínseco** $\\vec S$, sin coordenadas ni giro espacial detrás, gobernado por la misma álgebra de conmutadores. El orbital necesita que la partícula se mueva en círculos; el intrínseco es una propiedad de nacimiento, como la masa o la carga.',
        },
        {
          title: 'La estructura para s = 1/2: dos estados y nada más',
          text: 'Aplica la escalera de §4.3 con $s=\\tfrac12$: hay exactamente $2s+1=2$ peldaños, $m_s=+\\tfrac12$ (arriba) y $m_s=-\\tfrac12$ (abajo). Todo estado de espín es combinación lineal de esos dos: el espacio de estados es un **plano**. Además $S^2=\\hbar^2s(s+1)\\,\\mathbb{1}=\\tfrac34\\hbar^2\\,\\mathbb{1}$ es proporcional a la identidad: el mismo autovalor para todos los estados. Por eso $S^2$ apenas se menciona en espín 1/2 — no distingue nada; toda la física está en las componentes.',
        },
        {
          title: 'Construye S_z: la matriz diagonal',
          text: 'Elige como base los autoestados de $S_z$: $|\\uparrow\\rangle$ y $|\\downarrow\\rangle$. En su propia base, un operador hermítico es diagonal con sus autovalores en la diagonal:\n$$S_z=\\frac{\\hbar}{2}\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}=\\frac{\\hbar}{2}\\,\\sigma_z.$$\nAcaba de nacer la primera matriz de Pauli. El factor $\\hbar/2$ (el autovalor de $S_z$) es el que convertirá autovalores $\\pm1$ de las $\\sigma$ en $\\pm\\hbar/2$ de las $S$.',
        },
        {
          title: 'Construye S_x y S_y desde el álgebra',
          text: 'No se pueden inventar a gusto: el conmutador $[S_x,S_y]=i\\hbar S_z$, la hermeticidad y la exigencia $S_i^2=\\tfrac{\\hbar^2}{4}\\mathbb{1}$ (autovalores $\\pm\\hbar/2$) los determinan por completo, salvo la fase de la base. El resultado en la base de $S_z$:\n$$S_x=\\frac{\\hbar}{2}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}=\\frac{\\hbar}{2}\\,\\sigma_x,\\qquad S_y=\\frac{\\hbar}{2}\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix}=\\frac{\\hbar}{2}\\,\\sigma_y.$$\nMoraleja: el álgebra es tan rígida que **la representación no se elige — se deriva**. Esa rigidez es la que hace falsable la teoría.',
        },
        {
          title: 'Verifica el álgebra de las σ',
          text: 'La comprobación de diez segundos que vale puntos: $\\sigma_x\\sigma_y=\\begin{pmatrix}i&0\\\\0&-i\\end{pmatrix}=i\\,\\sigma_z$, y como $\\sigma_y\\sigma_x=-i\\sigma_z$, sale $[\\sigma_x,\\sigma_y]=2i\\sigma_z$. Multiplicando por $(\\hbar/2)^2$ recuperas $[S_x,S_y]=i\\hbar S_z$ ✓. Además $\\sigma_x^2=\\mathbb{1}$ (ídem $\\sigma_y$, $\\sigma_z$), lo que junto con la traza nula confirma autovalores $\\pm1$. Todo cabe en la fórmula compacta $\\sigma_i\\sigma_j=\\delta_{ij}\\mathbb{1}+i\\epsilon_{ijk}\\sigma_k$.',
        },
        {
          title: 'Los autoestados de S_x',
          text: 'Para medir $S_x$ necesitas su base. Diagonaliza: $\\det(\\sigma_x-\\lambda\\mathbb{1})=\\lambda^2-1=0$ da $\\lambda=\\pm1$ (o sea $S_x=\\pm\\hbar/2$, como tenía que ser). Los autovectores, normalizados:\n$$\\chi_+^{(x)}=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\1\\end{pmatrix},\\qquad \\chi_-^{(x)}=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\-1\\end{pmatrix}.$$\nSon ortonormales entre sí (producto interno $\\tfrac12(1-1)=0$) y cada uno da 50/50 si mides $S_z$: no podía ser de otro modo, porque $S_x$ y $S_z$ no comparten autoestados.',
        },
        {
          title: 'Medir S_x sobre |↑⟩: el 50/50',
          text: 'El clásico absoluto de examen. Expande el espín arriba en la base de $S_x$:\n$$\\chi_+=\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\frac{1}{\\sqrt2}\\,\\chi_+^{(x)}+\\frac{1}{\\sqrt2}\\,\\chi_-^{(x)}.$$\nLas amplitudes son $1/\\sqrt2$ cada una, así que $P(S_x=+\\hbar/2)=P(S_x=-\\hbar/2)=\\tfrac12$. La lectura física: un espín apuntando según $+z$ es perfectamente simétrico respecto a $+x$ y $-x$ (ambos perpendiculares a $z$), así que la medición no tiene por qué favorecer a ninguno.',
        },
        {
          title: 'Y ahora S_z otra vez: la información destruida',
          text: 'Supón que midió $+\\hbar/2$ en $S_x$: el estado colapsó a $\\chi_+^{(x)}$. Si ahora re-mides $S_z$, expande otra vez:\n$$\\chi_+^{(x)}=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\frac{1}{\\sqrt2}\\begin{pmatrix}0\\\\1\\end{pmatrix},$$\ny sale 50/50 otra vez — aunque **sabías perfectamente** que el espín estaba arriba. Medir $S_x$ destruyó la información de $S_z$: los dos observables son incompatibles ($[S_x,S_z]=-i\\hbar S_y\\ne0$) y ningún estado tiene ambos definidos. La secuencia $z\\to x\\to z$ es la medición cuántica contada en tres actos.',
        },
        {
          title: 'Valores esperados desde el espinor',
          text: 'Para un estado general $\\chi=(a,b)^T$, cada valor esperado es una multiplicación con matrices de $2\\times2$:\n$$\\langle S_z\\rangle=\\chi^\\dagger S_z\\chi=\\frac{\\hbar}{2}\\left(|a|^2-|b|^2\\right),$$\n$$\\langle S_x\\rangle=\\hbar\\,\\mathrm{Re}(a^*b),\\qquad \\langle S_y\\rangle=\\hbar\\,\\mathrm{Im}(a^*b).$$\nComprobación de la primera: $|a|^2$ y $|b|^2$ son las probabilidades de $\\pm\\hbar/2$, y el valor esperado pesa los resultados por sus probabilidades. Y observa que un único número complejo, $a^*b$, guarda las dos componentes transversales del espín: parte real para $x$, imaginaria para $y$.',
        },
        {
          title: 'El «cono» del espín',
          text: 'En $|\\uparrow\\rangle$, $S_z=\\hbar/2$ está definido, pero $S_x$ y $S_y$ fluctúan: sus valores esperados son 0 y sus medidas dan $\\pm\\hbar/2$ al azar. El módulo, en cambio, es fijo: $|\\vec S|=\\hbar\\sqrt{s(s+1)}=\\tfrac{\\sqrt3}{2}\\hbar$, **mayor** que $\\hbar/2$. La imagen correcta no es una flecha alineada con $z$ sino un **cono**: componente $z$ bien definida, transversal difusa. Y no es un detalle estético: si $\\vec S$ pudiera apuntar exactamente según $z$, tendrías $S_x=S_y=0$ definidos — violando la incompatibilidad. El cono es obligatorio.',
        },
        {
          title: 'Por qué NO es una rotación clásica',
          text: 'La palabra «espín» engaña, y el examen lo sabe. Primera razón: si el electrón fuera una esferita cargada del tamaño de su radio clásico ($\\sim3\\times10^{-15}$ m) girando con $|\\vec S|\\sim\\hbar/2$, la superficie debería moverse unas cien veces más rápido que la luz — el modelo es insostenible por relatividad. Segunda: bajo una rotación de $2\\pi$ el espinor cambia de **signo** ($\\chi\\to-\\chi$); solo vuelve idéntico tras $4\\pi$. Ningún vector clásico hace eso. «Intrínseco» significa exactamente esto: una propiedad sin mecanismo geométrico detrás.',
        },
        {
          title: 'Otros espines: la regla 2s+1',
          text: 'El electrón tiene $s=\\tfrac12$: dos estados. El fotón tiene $s=1$: tres valores de $m_s$ en la cuenta general (aunque, por su masa nula, solo dos polarizaciones se observan). Las partículas con $s=0$ (núcleos alfa, bosón de Higgs) tienen un único estado: sin espín que medir. La regla universal: espín $s$ ⇒ $2s+1$ estados base, con $m_s=-s,\\dots,s$. Y pegado a ella, el reparto estadístico: $s$ semientero ⇒ fermión (principio de exclusión), $s$ entero ⇒ bosón. La tabla periódica entera descansa en que el electrón tenga exactamente $s=\\tfrac12$.',
        },
      ],
    },
    keyResults: [
      { label: 'Espín en matrices de Pauli', latex: '\\vec S=\\frac{\\hbar}{2}\\,\\vec\\sigma', note: 'Todo el espín 1/2 cabe en tres matrices de 2×2.' },
      { label: 'Las tres matrices de Pauli', latex: '\\sigma_x=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\ \\ \\sigma_y=\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix},\\ \\ \\sigma_z=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}', note: 'Hermíticas, traza 0, det −1, autovalores ±1.' },
      { label: 'Autovalores (s = 1/2)', latex: 'S^2=\\frac{3}{4}\\hbar^2,\\qquad S_z=\\pm\\frac{\\hbar}{2}', note: 'm_s = ±1/2: exactamente dos estados base.' },
      { label: 'Autoestados de S_x', latex: '\\chi_\\pm^{(x)}=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\\\pm1\\end{pmatrix}', note: 'Autovalores ±ħ/2; los de S_y son (1, ±i)/√2.' },
      { label: 'Valores esperados desde (a, b)', latex: '\\langle S_z\\rangle=\\frac{\\hbar}{2}(|a|^2-|b|^2),\\quad \\langle S_x\\rangle=\\hbar\\,\\mathrm{Re}(a^*b),\\quad \\langle S_y\\rangle=\\hbar\\,\\mathrm{Im}(a^*b)', note: 'Un solo número complejo, a*b, guarda x e y.' },
      { label: 'Módulo del espín', latex: '|\\vec S|=\\hbar\\sqrt{s(s+1)}=\\frac{\\sqrt3}{2}\\hbar', note: '±ħ/2 es solo la componente z: la imagen es un cono.' },
      { label: 'Conteo de estados', latex: '2s+1\\ \\text{estados de }m_s', note: 's = 1/2: 2 estados · s = 1: 3 · s = 0: 1.' },
      { label: 'Álgebra de las Pauli', latex: '\\sigma_i\\sigma_j=\\delta_{ij}\\mathbb{1}+i\\epsilon_{ijk}\\sigma_k,\\qquad \\{\\sigma_i,\\sigma_j\\}=2\\delta_{ij}\\mathbb{1}', note: 'De aquí σ_i² = 1 y σ_xσ_y = iσ_z (y cíclicas).' },
    ],
    hints: [
      {
        id: 'pes-1',
        kind: 'reconocimiento',
        title: '¿Cuándo entra el juego del espín 1/2?',
        text: 'Señales del enunciado: espinores $\\chi=(a,b)^T$, matrices de Pauli, «mide $S_x$», «probabilidad de espín arriba», o una partícula con $s=\\tfrac12$ sin parte espacial en juego. Si además aparece $\\psi(\\vec r)$, el problema tiene dos piezas (espacial + espinorial) y este tema cubre la segunda. Si piden autovalores «por álgebra pura», eso es §4.3; si piden matrices, probabilidades y mediciones, esto es tuyo.',
        application: {
          intro: 'Checklist de reconocimiento:',
          steps: [
            { title: 'Clasifica la pregunta', text: '¿(i) escribir $\\vec S$ en matrices? ¿(ii) diagonalizar $S_x$ o $S_y$? ¿(iii) probabilidades y valores esperados desde $(a,b)$? ¿(iv) explicar una medición secuencial? Cada tipo tiene su pista más abajo en esta escalera.' },
            { title: 'Recita el diccionario espinorial', text: 'Ket de espín ↔ columna de dos números: $\\chi_+=(1,0)^T$ es arriba y $\\chi_-=(0,1)^T$ es abajo. El bra es la fila conjugada: $\\chi^\\dagger=(a^*,\\,b^*)$. Todo el cálculo del tema es álgebra de estas columnas.' },
            { title: 'Persigue el ħ/2', text: 'Cada vez que escribas $S_i$, el $\\hbar/2$ debe estar: las Pauli tienen autovalores $\\pm1$, pero $\\vec S=\\tfrac{\\hbar}{2}\\vec\\sigma$ los convierte en $\\pm\\hbar/2$. La mayoría de los errores numéricos del tema son este factor perdido.' },
            { title: '¿Solo espín o espín más espacio?', text: 'Si el estado es únicamente $\\chi$, todo ocurre en el plano de dos dimensiones. Si es $\\psi(\\vec r)\\chi$, la parte espacial se resuelve con la maquinaria de §4.1–4.2 y la espinorial con la de aquí: se tratan por separado mientras no haya campo magnético.' },
          ],
        },
      },
      {
        id: 'pes-2',
        kind: 'planteamiento',
        title: 'El postulado mínimo y el plano de dos dimensiones',
        text: 'Lo único que se supone: $\\vec S$ satisface la misma álgebra que $\\vec L$, y el electrón tiene $s=\\tfrac12$. Todo lo demás se deduce — empezando por el conteo: $2s+1=2$ estados base, y por tanto un espacio de **dos** dimensiones donde vive todo espínor $\\chi=a\\,\\chi_++b\\,\\chi_-$.',
        application: {
          steps: [
            { title: 'Enuncia el postulado sin adornos', text: '«$\\vec S$ es un momento angular: $[S_x,S_y]=i\\hbar S_z$, con número cuántico $s=\\tfrac12$; no tiene representación de posición.» La primera cláusula importa toda la maquinaria de §4.3; la segunda evita que busques armónicos esféricos donde no los hay.' },
            { title: 'Cuenta los estados', text: '$2s+1=2$: $m_s=\\pm\\tfrac12$, arriba y abajo. No existe tercer estado — quien escriba un espinor de tres componentes ya falló el planteamiento.' },
            { title: 'Reclama los autovalores', text: 'De §4.3 tal cual: $S^2\\to\\hbar^2s(s+1)=\\tfrac34\\hbar^2$ (el mismo para los dos estados: $S^2\\propto\\mathbb{1}$) y $S_z\\to m_s\\hbar=\\pm\\hbar/2$. Esta pareja es la respuesta estándar a «¿qué valores admiten $S^2$ y $S_z$?».' },
            { title: 'Di qué es χ con precisión', text: '$\\chi$ son las coordenadas del ket de espín en la base de $S_z$: $a=\\langle\\uparrow|\\chi\\rangle$ y $b=\\langle\\downarrow|\\chi\\rangle$. Cambiar de observable (p. ej. pasar a la base de $S_x$) cambia las coordenadas, no el estado físico.' },
          ],
        },
      },
      {
        id: 'pes-3',
        kind: 'planteamiento',
        title: 'La contabilidad del espinor: a, b y sus módulos',
        text: 'El espinor $\\chi=(a,b)^T$ es un mini-sistema contable: normalización $|a|^2+|b|^2=1$; $|a|^2$ y $|b|^2$ son las probabilidades de $S_z=\\pm\\hbar/2$; la fase global de $\\chi$ es inobservable, pero la fase relativa entre $a$ y $b$ sí se mide (vive en $a^*b$).',
        application: {
          steps: [
            { title: 'Normaliza antes de nada', text: 'Si te dan un espinor sin normalizar, divide entre $\\sqrt{|a|^2+|b|^2}$ y sigue. Todas las fórmulas de probabilidades exigen norma 1.' },
            { title: 'Traduce amplitudes a probabilidades', text: '$P(S_z=+\\hbar/2)=|a|^2$ y $P(S_z=-\\hbar/2)=|b|^2$. Módulo al cuadrado, nunca $a^2$: con $a$ complejo, $a^2$ no es ni real ni positivo.' },
            { title: 'Separa las dos fases', text: 'Multiplicar $\\chi$ entero por $e^{i\\gamma}$ no cambia nada observable (fase global); pero $a^*b$ cambia con la fase relativa, y ahí viven $\\langle S_x\\rangle$ y $\\langle S_y\\rangle$. Cuenta de grados de libertad: 4 números reales − 1 normalización − 1 fase global = 2: la esfera de Bloch.' },
            { title: 'Chequea con los casos límite', text: '$\\chi_+$: probabilidad 1 de arriba. $\\chi_+^{(x)}=(1,1)^T/\\sqrt2$: 50/50. Todo resultado intermedio debe comportarse sensatamente entre esos dos extremos.' },
          ],
        },
      },
      {
        id: 'pes-4',
        kind: 'tecnica',
        title: 'Kit de supervivencia de las matrices de Pauli',
        text: 'Las identidades que resuelven el 90% de los problemas: $\\sigma_i^2=\\mathbb{1}$; $\\sigma_x\\sigma_y=i\\sigma_z$ (y cíclicas, con signo menos en orden inverso); la fórmula compacta $\\sigma_i\\sigma_j=\\delta_{ij}\\mathbb{1}+i\\epsilon_{ijk}\\sigma_k$; traza nula; autovalores $\\pm1$; hermíticas. Con esto calculas cualquier $\\chi^\\dagger\\sigma_i\\chi$ sin multiplicar matrices enteras.',
        application: {
          steps: [
            { title: 'Memoriza el ciclo y su reverso', text: '$\\sigma_x\\sigma_y=i\\sigma_z$, $\\sigma_y\\sigma_z=i\\sigma_x$, $\\sigma_z\\sigma_x=i\\sigma_y$. En orden invertido sale el signo contrario: $\\sigma_y\\sigma_x=-i\\sigma_z$. Todos los productos cruzados son este patrón.' },
            { title: 'Carga la fórmula compacta', text: '$\\sigma_i\\sigma_j=\\delta_{ij}\\mathbb{1}+i\\epsilon_{ijk}\\sigma_k$ reproduce de golpe los cuadrados ($i=j$: sale $\\mathbb{1}$) y los productos cruzados ($i\\ne j$: sale $\\pm i\\sigma_k$). Su gemela: $\\{\\sigma_i,\\sigma_j\\}=2\\delta_{ij}\\mathbb{1}$. Con ambas, conmutadores y productos caen en una línea.' },
            { title: 'Sube de σ a S sin perder el ħ/2', text: '$\\vec S=\\tfrac{\\hbar}{2}\\vec\\sigma$, así que $\\langle S_i\\rangle=\\tfrac{\\hbar}{2}\\langle\\sigma_i\\rangle$ y los autovalores pasan de $\\pm1$ a $\\pm\\hbar/2$. Verifica cada resultado preguntándote dónde quedó el $\\hbar/2$.' },
            { title: 'Verifica propiedades en 10 segundos', text: 'Hermítica: $\\sigma_y^\\dagger=\\sigma_y$ ✓ (conjuga y traspone). Traza nula ✓. Determinante $-1$ ✓, consistente con autovalores $+1$ y $-1$. $\\sigma_i^2=\\mathbb{1}$ ✓. Estas cuatro son el test rápido de que escribiste bien la matriz.' },
            { title: 'Entrena con un producto típico', text: '$(\\sigma_x\\sigma_z)^2$: primero $\\sigma_x\\sigma_z=-i\\sigma_y$ (orden inverso del ciclo), luego $(-i\\sigma_y)^2=(-i)^2\\sigma_y^2=-\\mathbb{1}$. Cadenas así aparecen en las preguntas de «demuestre que».' },
          ],
        },
      },
      {
        id: 'pes-5',
        kind: 'tecnica',
        title: 'Diagonalizar S_x (y S_y) paso a paso',
        text: 'El procedimiento estándar para construir la base de $S_x$ o de $S_y$: determinante, autovectores, normalización. Hazlo completo una vez con lápiz y sale de memoria en cualquier examen.',
        application: {
          intro: 'La mini-derivación completa (dos minutos):',
          steps: [
            { title: 'Plantea el determinante', text: '$\\det(\\sigma_x-\\lambda\\mathbb{1})=\\det\\begin{pmatrix}-\\lambda&1\\\\1&-\\lambda\\end{pmatrix}=\\lambda^2-1=0$ ⇒ $\\lambda=\\pm1$, es decir $S_x=\\pm\\hbar/2$. Podías anticiparlo: toda matriz de Pauli tiene autovalores $\\pm1$.' },
            { title: 'Resuelve los autovectores', text: 'Con $\\lambda=+1$: $(\\sigma_x-\\mathbb{1})v=0$ obliga $v_2=v_1$, así que $v\\propto(1,1)^T$. Con $\\lambda=-1$: $v_2=-v_1$, así que $v\\propto(1,-1)^T$.' },
            { title: 'Normaliza', text: 'La norma de $(1,\\pm1)^T$ es $\\sqrt2$, de modo que $\\chi_\\pm^{(x)}=\\tfrac{1}{\\sqrt2}(1,\\pm1)^T$. Comprueba ortonormalidad: $\\chi_+^{(x)\\dagger}\\chi_-^{(x)}=\\tfrac12(1-1)=0$ ✓.' },
            { title: 'Repite con S_y para el kit completo', text: 'El mismo cálculo con $\\sigma_y$ da $\\chi_+^{(y)}=\\tfrac{1}{\\sqrt2}(1,\\,i)^T$ y $\\chi_-^{(y)}=\\tfrac{1}{\\sqrt2}(1,\\,-i)^T$. Verifica el emparejamiento: $\\sigma_y(1,\\,i)^T=(1,\\,i)^T$, así que $(1,i)$ lleva el autovalor $+1$. Las componentes complejas son la firma de que aquí la fase relativa importa.' },
            { title: 'Cierra con una comprobación física', text: 'Cada autoestado de $S_x$ da 50/50 al medir $S_z$: sus dos componentes tienen módulo $1/\\sqrt2$. Coherente con la incompatibilidad: ningún estado tiene $S_x$ y $S_z$ definidos a la vez.' },
          ],
        },
      },
      {
        id: 'pes-6',
        kind: 'tecnica',
        title: 'Valores esperados desde (a, b): las tres fórmulas',
        text: 'Todo valor esperado de espín es un producto $\\chi^\\dagger S_i\\chi$ con matrices de $2\\times2$: multiplicaciones de diez segundos. Las tres fórmulas que salen una y otra vez: $\\langle S_z\\rangle=\\tfrac{\\hbar}{2}(|a|^2-|b|^2)$, $\\langle S_x\\rangle=\\hbar\\,\\mathrm{Re}(a^*b)$, $\\langle S_y\\rangle=\\hbar\\,\\mathrm{Im}(a^*b)$. Derívalas una vez y reutilízalas para siempre.',
        application: {
          steps: [
            { title: 'Escribe la plantilla general', text: '$\\langle S_i\\rangle=\\chi^\\dagger S_i\\chi=\\tfrac{\\hbar}{2}\\,(a^*,\\,b^*)\\,\\sigma_i\\begin{pmatrix}a\\\\b\\end{pmatrix}$. Es un producto fila-matriz-columna: nada más que álgebra elemental, hecha con cuidado.' },
            { title: 'Haz S_z primero', text: '$\\chi^\\dagger\\sigma_z\\chi=(a^*,b^*)\\begin{pmatrix}a\\\\-b\\end{pmatrix}=|a|^2-|b|^2$, así que $\\langle S_z\\rangle=\\tfrac{\\hbar}{2}(|a|^2-|b|^2)$. Interpretación: probabilidades de $\\pm\\hbar/2$ pesadas por sus resultados.' },
            { title: 'Haz S_x y S_y juntas', text: '$\\chi^\\dagger\\sigma_x\\chi=a^*b+b^*a=2\\,\\mathrm{Re}(a^*b)$ y $\\chi^\\dagger\\sigma_y\\chi=-ia^*b+ib^*a=2\\,\\mathrm{Im}(a^*b)$. El mismo número complejo $a^*b$ guarda las dos componentes transversales: parte real para $x$, imaginaria para $y$.' },
            { title: 'Ejemplo patrón de examen', text: 'Con $\\chi=\\tfrac12(\\sqrt3,\\,1)^T$: $P(S_z=+\\hbar/2)=\\tfrac34$, $P(S_z=-\\hbar/2)=\\tfrac14$, $\\langle S_z\\rangle=\\tfrac{\\hbar}{2}(\\tfrac34-\\tfrac14)=\\tfrac{\\hbar}{4}$ y $\\langle S_x\\rangle=\\hbar\\,\\mathrm{Re}(\\sqrt3/4)=\\tfrac{\\sqrt3}{4}\\hbar$. Cuatro resultados en cuatro líneas — así debe verse tu examen.' },
          ],
        },
      },
      {
        id: 'pes-7',
        kind: 'interpretacion',
        title: 'La historia z → x → z: por qué el segundo 50/50',
        text: 'La secuencia que resume la medición cuántica: prepara espín arriba (mide $S_z$ y selecciona), mide $S_x$ (sale 50/50), re-mide $S_z$ (¡50/50 otra vez!). La pregunta de examen es el **por qué**: $S_x$ y $S_z$ son incompatibles, y toda medición colapsa el estado a la base del observable medido.',
        application: {
          steps: [
            { title: 'Acto 1: la preparación', text: 'Mide $S_z$ sobre un haz cualquiera y bloquea el resultado $-\\hbar/2$: lo que queda es $|\\uparrow\\rangle$ puro. A partir de aquí «sabes» el espín en $z$ — y solo en $z$.' },
            { title: 'Acto 2: la medición de S_x', text: '$|\\uparrow\\rangle=\\tfrac{1}{\\sqrt2}(\\chi_+^{(x)}+\\chi_-^{(x)})$: sale $\\pm\\hbar/2$ con 50/50, porque $+z$ es perpendicular a $x$ y no favorece a $+x$ ni a $-x$. El estado colapsa a un autoestado de $S_x$ — que ya no es $|\\uparrow\\rangle$.' },
            { title: 'Acto 3: la re-medición de S_z', text: 'El autoestado de $S_x$ contiene $\\chi_+$ y $\\chi_-$ a partes iguales, así que $S_z$ vuelve a dar 50/50. La información de la primera medición murió: medir $x$ aleatorizó $z$.' },
            { title: 'Cierra con el conmutador', text: '«$[S_x,S_z]=-i\\hbar S_y\\ne0$: los observables son incompatibles, no comparten base de autoestados, y medir uno perturba irreversiblemente al otro.» Esa frase, dicha sin trabarse, es la respuesta completa en oral.' },
          ],
        },
      },
      {
        id: 'pes-8',
        kind: 'interpretacion',
        title: 'Por qué el espín no es una rotación: v > c y el giro de 4π',
        text: '«Espín» sugiere una peonza, y la imagen falla dos veces. Primera: una esfera del radio clásico del electrón girando con $|\\vec S|\\sim\\hbar/2$ exigiría velocidades de superficie muy superiores a $c$. Segunda: el espinor cambia de signo bajo una rotación de $2\\pi$ y solo vuelve a sí mismo tras $4\\pi$ — ningún vector clásico hace eso.',
        application: {
          steps: [
            { title: 'La cuenta de la velocidad', text: 'Un cuerpo rígido con radio $r$ tiene $I\\sim m_e r^2$; para conseguir $S\\sim\\hbar/2$ hace falta $\\omega\\sim\\hbar/m_e r^2$, y con el radio clásico ($r\\sim3\\times10^{-15}$ m) la superficie iría a $\\omega r\\sim10^{10}$ m/s y pico — cientos de veces $c$. La rotación clásica queda descartada.' },
            { title: 'La firma del 2π', text: 'Los espinores rotan con $\\chi\\to e^{-i\\sigma_z\\phi/2}\\chi$. Con $\\phi=2\\pi$: $e^{-i\\pi\\sigma_z}=-\\mathbb{1}$, o sea $\\chi\\to-\\chi$. Las probabilidades no cambian (el signo global es inobservable), pero el objeto matemático necesita $4\\pi$ para volver exactamente igual.' },
            { title: 'Qué significa «intrínseco»', text: 'Que el espín es una propiedad de la partícula — como la masa o la carga — y no el resultado de ningún movimiento en el espacio: no hay ángulos $\\theta$, $\\varphi$ ni armónicos detrás. Por eso la única herramienta para construirlo fue el álgebra de §4.3.' },
            { title: 'Si lo preguntan en oral', text: 'Diagnostica la trampa del lenguaje: «espín arriba» no significa «girando hacia arriba» sino «proyección $S_z=+\\hbar/2$ al medir»; y remata con el cono: ni siquiera es una flecha exactamente alineada con $z$ (fluctúa en $x$ e $y$).' },
          ],
        },
      },
      {
        id: 'pes-9',
        kind: 'interpretacion',
        title: 'ψ(r)·χ: el estado completo y cuándo importa el espín',
        text: 'El estado completo de un electrón es $\\Psi(\\vec r)=\\psi(\\vec r)\\,\\chi$: pieza espacial (§4.1–4.2) por pieza espinorial, en espacios distintos — un producto tensorial. Mientras el Hamiltoniano ignore el espín, las dos piezas evolucionan por separado; basta un campo magnético para acoplarlas vía $-\\vec\\mu\\cdot\\vec B$.',
        application: {
          steps: [
            { title: 'Escribe el estado con sus dos piezas', text: '$\\Psi(\\vec r)=\\psi(\\vec r)\\chi$: conceptualmente, una columna de dos funciones. La normalización factoriza: $\\int|\\psi|^2d^3r=1$ por un lado y $|a|^2+|b|^2=1$ por el otro.' },
            { title: 'Predice cuándo el espín no importa', text: 'Si $H$ no contiene espín (pozo esférico, hidrógeno sin campo), las probabilidades espaciales no dependen de $(a,b)$: puedes calcular el espectro e ignorar $\\chi$… hasta que alguien encienda un imán.' },
            { title: 'Predice cuándo lo es todo', text: 'Con campo $\\vec B$ entra $H_\\text{espín}=-\\vec\\mu\\cdot\\vec B\\propto-\\vec S\\cdot\\vec B$: las energías se parten según $m_s$ (y $m_l$). Ese acoplamiento es Stern-Gerlach (este tema), la precesión de Larmor (§4.4.2) y el efecto Zeeman (capítulo 6).' },
            { title: 'Cataloga los demás espines', text: 'Electrones, protones, neutrones y quarks: $s=\\tfrac12$ (fermiones). Fotón: $s=1$. Núcleos alfa y bosón de Higgs: $s=0$. La regla de conteo es siempre $2s+1$, y semientero frente a entero decide fermión frente a bosón — con ello, la tabla periódica.' },
          ],
        },
      },
      {
        id: 'pes-10',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: los autovalores de cada $S_i$ son $\\pm\\hbar/2$ ✓; $\\text{tr}\\,S_i=0$ ✓ (es la suma de autovalores); tu $\\chi$ cumple $|a|^2+|b|^2=1$ ✓; $|\\langle\\vec S\\rangle|$ nunca excede $\\tfrac{\\sqrt3}{2}\\hbar$ ✓; y las bases que construiste (la de $S_x$, p. ej.) son ortonormales ✓.',
        application: {
          steps: [
            { title: 'Test de autovalores', text: 'Calcula $\\det(S_i-\\lambda\\mathbb{1})$ para tu matriz: debe dar $\\lambda^2-\\hbar^2/4=0$. Si aparece otra cosa, perdiste o duplicaste el factor $\\hbar/2$.' },
            { title: 'Test de traza y de norma', text: '$\\text{tr}\\,S_i=0$ (¿sumaste $\\hbar/2$ y $-\\hbar/2$?) y $\\chi^\\dagger\\chi=|a|^2+|b|^2=1$. Dos multiplicaciones de una línea que cazan la mayoría de los descuidos.' },
            { title: 'Test del techo del valor esperado', text: 'Tus resultados deben cumplir $|\\langle\\vec S\\rangle|^2\\le\\tfrac34\\hbar^2$ (el cuadrado del módulo máximo). Si te pasas, revisa las fórmulas de $a^*b$: es el error típico de signo o de factor 2.' },
            { title: 'Test de ortonormalidad de la base', text: 'Con la base de $S_x$: $\\chi_+^{(x)\\dagger}\\chi_-^{(x)}=0$ y cada norma $=1$. Una base de autoestados de un operador hermítico con autovalores distintos siempre debe pasar esta prueba — si no, hay un error de normalización o de signo.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e12-1', q: 'Escribe las tres matrices de Pauli y construye $S_x$, $S_y$, $S_z$. Verifica que $[S_x,S_y]=i\\hbar S_z$ y que cada $S_i$ tiene autovalores $\\pm\\hbar/2$.', hintIndex: 3 },
      { id: 'e12-2', q: 'Obtén los autoestados normalizados de $S_x$ en la base de $S_z$, con sus autovalores.', hintIndex: 4 },
      { id: 'e12-3', q: 'Dado $\\chi=\\tfrac12(\\sqrt3,\\,1)^T$: calcula $P(S_z=\\pm\\hbar/2)$, $\\langle S_z\\rangle$ y $\\langle S_x\\rangle$.', hintIndex: 5 },
      { id: 'e12-4', q: 'Un haz de electrones preparado en $|\\uparrow\\rangle$ atraviesa un analizador de $S_x$ y, a continuación, otro de $S_z$. Describe los resultados con sus probabilidades y explica por qué la segunda medición de $S_z$ ya no da 100% arriba.', hintIndex: 6 },
      { id: 'e12-5', q: 'Explica por qué el espín del electrón no puede ser una rotación clásica de una esfera cargada (dos argumentos independientes).', hintIndex: 7 },
      { id: 'e12-6', q: '¿Qué valores pueden tomar $S^2$ y $S_z$ para una partícula de espín $\\tfrac12$? ¿Cuántos estados base hay? ¿Y para una de espín 1?', hintIndex: 1 },
    ],
    commonMistakes: [
      'Escribir $|\\vec S|=\\tfrac{\\hbar}{2}$: el módulo es $\\hbar\\sqrt{s(s+1)}=\\tfrac{\\sqrt3}{2}\\hbar$; $\\pm\\hbar/2$ es solo la componente $S_z$.',
      'Olvidar el factor $\\hbar/2$: las matrices de Pauli tienen autovalores $\\pm1$, pero $\\vec S=\\tfrac{\\hbar}{2}\\vec\\sigma$ los convierte en $\\pm\\hbar/2$.',
      'Calcular probabilidades con $a^2$ en lugar de $|a|^2$: si $a$ es complejo, $a^2$ no es ni real ni probabilidad.',
      'Creer que «espín arriba» significa $\\vec S$ exactamente sobre el eje $z$: $S_x$ y $S_y$ fluctúan — la imagen correcta es el cono con $|\\vec S|=\\tfrac{\\sqrt3}{2}\\hbar$.',
      'Tratar el espinor como un vector de 3 componentes (una dirección espacial): $\\chi$ vive en un espacio de **dos** dimensiones y no apunta a ningún sitio del espacio físico.',
      'Errarle el signo en $\\sigma_y$: la entrada $-i$ va arriba y $+i$ abajo (hermítica, no simétrica). Escríbela dos veces antes de usarla.',
    ],
    prerequisites: ['ch4-43'],
    ch2Connections: [
      { sectionId: '2.3', note: 'Pariente algebraico del oscilador: la misma táctica de escalera, aquí con s = 1/2 y solo dos peldaños.' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // §4.4.2 — MOMENTO MAGNÉTICO Y STERN-GERLACH
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-45',
    sectionId: '4.4.2',
    order: 5,
    title: 'El momento magnético y el experimento de Stern-Gerlach',
    tagline: 'El puente entre el dipolo clásico y el espín: μ proporcional a L o a S (con factores g distintos), y el montaje de 1922 que partió un haz de plata en DOS manchas y reveló el espín al mundo.',
    difficulty: 2,
    figure: 'stern-gerlach',
    vignette:
      'Es **el tema que une el imán de la clase de clásica con la cuántica más pura**. Un bucle de corriente tiene un momento dipolar magnético $\\vec\\mu=I\\vec A$: eso es física del siglo XIX. Pero todo lo que orbita o tiene espín genera corriente y, por tanto, momento magnético — y ahí aparece la relación que hay que saber de memoria: $\\vec\\mu$ es **proporcional al momento angular**, con constantes distintas para lo orbital ($g_l=1$) y para el espín ($g_s\\approx2$). El espín produce el doble de momento magnético por unidad de momento angular: ese «2» es un regalo de la relatividad (Dirac).\n\nStern-Gerlach (1922) es el experimento que **reveló** el espín al mundo: átomos de plata atraviesan un campo magnético fuertemente inhomogéneo y dejan DOS manchas donde la física sin espín predice UNA — la plata tiene $L=0$, así que no hay momento orbital que salve la situación. Explicar el montaje completo es favorito de oral. Y la **trampa de energía** (¿cuál estado de espín es el de menor energía en $\\vec B=B\\hat z$?) es el detalle que separa al que memoriza del que entiende: por la carga negativa del electrón, gana el espín abajo, que es el del momento magnético alineado con el campo.',
    setup: [
      'Dipolo clásico: un bucle de corriente $I$ que abraza un área $A$ tiene momento $\\mu=I\\,A$, normal al bucle (regla de la mano derecha). En un campo $\\vec B$ siente un torque $\\vec\\tau=\\vec\\mu\\times\\vec B$ y una energía',
      '$$U=-\\vec\\mu\\cdot\\vec B,$$',
      'mínima cuando $\\vec\\mu$ queda alineado con $\\vec B$ — el dipolo «quiere» alinearse, como la aguja de una brújula.',
      'Fuerza neta SOLO si el campo es inhomogéneo: $\\vec F=\\nabla(\\vec\\mu\\cdot\\vec B)$. Con el dipolo orientado según $z$ y el gradiente también en $z$: $F_z=\\mu_z\\,\\partial B_z/\\partial z$. Campo uniforme: torque sí, fuerza neta — no hay desviación.',
      'Momento magnético orbital: un electrón «orbitando» es una corriente ($I=e/T$) que abraza un área; la mini-derivación clásica da',
      '$$\\vec\\mu_l=-\\frac{e}{2m_e}\\,\\vec L$$',
      '(el signo negativo es la carga: $\\vec\\mu_l$ es ANTI-paralelo a $\\vec L$).',
      'El magnetón de Bohr, la unidad natural de momento magnético atómico:',
      '$$\\mu_B=\\frac{e\\hbar}{2m_e}=9.27\\times10^{-24}\\ \\text{J/T}=5.79\\times10^{-5}\\ \\text{eV/T}.$$',
      'Con él, la componente orbital cuantizada se escribe $\\mu_{l,z}=-m_l\\,\\mu_B$.',
      'Momento magnético de espín: el espín genera el DOBLE de momento por unidad de momento angular,',
      '$$\\vec\\mu_s=-g_s\\,\\frac{e}{2m_e}\\,\\vec S,\\qquad g_s\\approx2$$',
      '(la ecuación de Dirac predice exactamente 2; la QED lo corrige a 2.0023).',
      'Consecuencia para el electrón: con $m_s=\\pm\\tfrac12$,',
      '$$\\mu_{s,z}=-g_s\\,\\mu_B\\,m_s\\approx\\mp\\mu_B,\\qquad |\\vec\\mu_s|=g_s\\,\\frac{e}{2m_e}\\,|\\vec S|\\approx\\sqrt3\\,\\mu_B.$$',
      'Momento total: $\\vec\\mu=-(\\mu_B/\\hbar)\\left(\\vec L+g_s\\,\\vec S\\right)$. Como $g_l=1\\ne g_s$, $\\vec\\mu$ NO es paralelo a $\\vec J=\\vec L+\\vec S$: el dipolo queda desalineado del momento angular total (ese desalineo esconde el factor de Landé del capítulo 6).',
      'El experimento: átomos de plata salen de un horno (~1000 °C), un par de rendajas los colima en un haz fino, atraviesan un imán en cuña con $\\partial B_z/\\partial z$ fuerte y se depositan en una pantalla.',
      'La plata: $[\\text{Kr}]4d^{10}5s^1$ — 46 electrones apareados (capas cerradas: momentos cancelados) y un único electrón de valencia en $5s$, con $l=0$. Conclusión: $\\vec L=0$ y $\\vec\\mu_l=0$; lo único magnético del átomo es el espín del electrón solitario.',
    ],
    derivation: {
      intro:
        'La derivación conecta tres mundos — el dipolo clásico, la cuantización y el montaje experimental — en trece pasos que terminan con la trampa de energía y los montajes secuenciales: los dos momentos donde más se falla. Intenta anticipar cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Del bucle clásico: μ = IA y U = −μ·B',
          text: 'Un bucle de corriente $I$ con área $A$ se comporta magnéticamente como un dipolo de «fuerza» $\\mu=I\\,A$, apuntando normal al plano del bucle según la mano derecha. Metido en un campo $\\vec B$, su energía de interacción es\n$$U=-\\vec\\mu\\cdot\\vec B,$$\ncon mínimo cuando $\\vec\\mu$ queda alineado con $\\vec B$: el dipolo «quiere» alinearse, exactamente como la aguja de una brújula. Esta $U$ es la que luego, cuantizada, partirá haces y niveles.',
        },
        {
          title: 'Por qué el campo debe ser INHOMOGÉNEO',
          text: 'En un campo uniforme el dipolo siente $\\vec\\tau=\\vec\\mu\\times\\vec B$ (gira hacia el alineamiento) pero la fuerza neta es cero: $\\vec F=-\\nabla U=\\nabla(\\vec\\mu\\cdot\\vec B)=0$ porque nada cambia de un punto a otro. Para **desviar** un haz necesitas que la fuerza dependa de la posición, y eso exige gradiente:\n$$F_z=\\mu_z\\,\\frac{\\partial B_z}{\\partial z}.$$\nDe ahí la forma de cuña del imán de Stern-Gerlach: apretar las líneas de campo para maximizar $\\partial B_z/\\partial z$. Moraleja de examen: campo uniforme = torque; campo inhomogéneo = torque **y** fuerza.',
        },
        {
          title: 'El electrón orbital como corriente: μ_l = −(e/2m)L',
          text: 'Modelo clásico: electrón de carga $-e$ y masa $m_e$ en órbita circular de radio $r$ con periodo $T$. Eso es un bucle de corriente con $I=e/T$ y área $A=\\pi r^2$, así que $\\mu=e\\pi r^2/T$. El momento angular vale $L=m_e v r=m_e\\,(2\\pi r/T)\\,r=2\\pi m_e r^2/T$, y dividiendo:\n$$\\frac{\\mu}{L}=\\frac{e\\pi r^2/T}{2\\pi m_e r^2/T}=\\frac{e}{2m_e}.$$\nEn módulos $\\mu=(e/2m_e)L$. Como la carga es negativa, el momento magnético apunta **al revés** que el momento angular: $\\vec\\mu_l=-(e/2m_e)\\vec L$. La proporcionalidad es clásica; la cuántica la heredará tal cual.',
        },
        {
          title: 'Cuantización orbital: nace el magnetón de Bohr',
          text: 'Cuantiza la componente: $L_z=m_l\\hbar$ con $m_l=-l,\\dots,l$. Entonces\n$$\\mu_{l,z}=-\\frac{e}{2m_e}\\,L_z=-m_l\\,\\frac{e\\hbar}{2m_e}=-m_l\\,\\mu_B,$$\ndonde acaba de aparecer la unidad natural del magnetismo atómico, el **magnetón de Bohr**:\n$$\\mu_B=\\frac{e\\hbar}{2m_e}=9.27\\times10^{-24}\\ \\text{J/T}=5.79\\times10^{-5}\\ \\text{eV/T}.$$\nPara $l=1$ hay tres valores ($\\mu_{l,z}=0,\\pm\\mu_B$): tres formas distintas de responder a un imán. Recuérdalo — es la vara de medir de todo el tema.',
        },
        {
          title: 'Y el espín: el factor g_s ≈ 2',
          text: 'El espín también acarrea momento magnético, pero con otra constante de proporcionalidad:\n$$\\vec\\mu_s=-g_s\\,\\frac{e}{2m_e}\\,\\vec S,\\qquad g_s\\approx2.0023.$$\nTraducción: **el espín genera el doble de momento magnético por unidad de momento angular que la órbita** ($g_l=1$ frente a $g_s\\approx2$). El valor exacto $2$ es un resultado de la ecuación de Dirac — cuántica **más relatividad** — sin explicación posible en la teoría no relativista; los $0.0023$ extra son la corrección de QED, una de las predicciones más precisamente verificadas de toda la física.',
        },
        {
          title: 'El montaje de 1922: horno, imán en cuña, pantalla',
          text: 'Frankfurt, 1922: Stern ideó el montaje y Gerlach lo ejecutó. Un horno volatiliza plata a unos 1000 °C; un par de rendajas colima los átomos en un haz fino; el haz atraviesa un imán cuyo polo norte es una cuña — $B_z$ varía bruscamente con $z$ — y termina en una placa donde la plata se deposita como película visible. La fuerza $F_z=\\mu_z\\,\\partial B_z/\\partial z$ actúa durante todo el tránsito: pequeñísima, pero constante y acumulativa.',
        },
        {
          title: 'La predicción SIN espín: un solo haz',
          text: 'La cuenta previa al experimento: la plata es $[\\text{Kr}]4d^{10}5s^1$. Los 46 electrones de las capas cerradas ($[\\text{Kr}]$ más el $4d^{10}$) están apareados: sus espines se cancelan dos a dos y sus orbitales esféricos dan $L=0$ neto. El único electrón de valencia está en $5s$: $l=0$, o sea $\\vec L=0$ y $\\vec\\mu_l=0$. Conclusión inevitable: momento magnético total nulo, fuerza nula, **una sola mancha sin desviar**. (Y con $l\\ne0$ se esperarían $2l+1$ manchas — pero nunca dos, porque $l$ es entero.)',
        },
        {
          title: 'El resultado: DOS manchas',
          text: 'La placa mostró **dos** manchas separadas y simétricas respecto al eje del haz. La única salida coherente: el átomo sí tiene un momento magnético con exactamente **dos** orientaciones posibles respecto a $z$. Dos valores de $m$ significan $2s+1=2$, es decir $s=\\tfrac12$: un momento angular que no puede ser orbital — tiene que ser **intrínseco**. Uhlenbeck y Goudsmit (1925) le pusieron nombre: espín. El detalle hermoso del experimento: la plata había apagado todos los momentos orbitales, dejando al espín solo en escena.',
        },
        {
          title: 'La fuerza sobre cada haz',
          text: 'Cada átomo de plata lleva el momento del electrón de valencia, con componente $\\mu_{s,z}=\\mp\\mu_B$ según su $m_s$. La fuerza correspondiente:\n$$F_z=\\mu_{s,z}\\,\\frac{\\partial B_z}{\\partial z}=\\mp\\mu_B\\,\\frac{\\partial B_z}{\\partial z}.$$\nDos fuerzas iguales y opuestas: dos aceleraciones, dos trayectorias parabólicas, dos manchas simétricas. Con gradientes de decenas de teslas por metro y unos centímetros de vuelo, la desviación es de fracciones de milímetro — pequeña, pero suficiente para dejar dos puntos nítidos en la placa.',
        },
        {
          title: 'La trampa de energía: el estado inferior es espín ABAJO',
          text: 'Con $\\vec B=B\\hat z$, la energía es $U=-\\mu_{s,z}B$ — y aquí cae todo el mundo. Para el electrón, espín arriba ($m_s=+\\tfrac12$) significa $\\mu_{s,z}\\approx-\\mu_B$, o sea\n$$U_{\\uparrow}\\approx+\\mu_B B\\ \\text{(mayor)},\\qquad U_{\\downarrow}\\approx-\\mu_B B\\ \\text{(menor)}.$$\n¡El estado de **menor** energía es el espín **abajo**! No es una perversión: la energía premia a $\\vec\\mu$ alineado con $\\vec B$, y por la carga negativa $\\vec\\mu$ apunta contra $\\vec S$ — alinear el dipolo desalinea el espín. La separación entre niveles: $\\Delta E=2\\mu_B B$. Este signo gobierna la precesión de Larmor y el orden de niveles del Zeeman.',
        },
        {
          title: 'Generalización: 2s+1 haces',
          text: 'Un imán de Stern-Gerlach mide la componente $z$ del momento magnético, y el número de manchas es el número de valores permitidos de esa componente: $2s+1$. Espín $\\tfrac12$ (plata, hidrógeno en 1s): 2 haces. Espín 1: 3 haces (la central sin desviar). Espín 0: 1 haz. El aparato es un **espectrómetro de espín**: cuenta manchas y te entrega $s$. La condición fina es que los demás momentos angulares estén apagados (como en la plata) o que midas el momento total $j$, con $2j+1$ haces.',
        },
        {
          title: 'Montajes secuenciales: z → x → z',
          text: 'El refinamiento que convierte el imán en laboratorio de medición: apila tres Stern-Gerlach. El primero (eje $z$) parte el haz; bloqueas el de abajo y conservas $|\\uparrow\\rangle$ puro. El segundo, girado 90° (eje $x$), parte ese haz **otra vez**, 50/50 — $|\\uparrow\\rangle$ no es autoestado de $S_x$ (§4.4.1). El tercero, de vuelta al eje $z$, vuelve a partir cualquier haz de salida al 50/50: medir $S_x$ destruyó la información de $S_z$. Tres imanes y ya tienes la incompatibilidad de observables hecha hardware: la parábola completa de la medición cuántica.',
        },
        {
          title: 'El protón también: magnetón nuclear y RMN',
          text: 'La misma receta con otra masa: para el protón, la unidad es el **magnetón nuclear** $\\mu_N=e\\hbar/2m_p$ — 1836 veces menor que $\\mu_B$, porque la masa es 1836 veces mayor — y el factor es $g_p=5.59$ (ni 1 ni 2: el protón no es elemental, su espín lo reparten los quarks). Con espín $\\tfrac12$ tiene dos niveles $m_I=\\pm\\tfrac12$ separados $2\\mu_p B$, y una radiofrecuencia a la frecuencia exacta los invierte: ese es el germen de la **resonancia magnética nuclear** y de la imagen por resonancia (MRI). El Stern-Gerlach del protón acaba en cada hospital.',
        },
      ],
    },
    keyResults: [
      { label: 'Momento orbital', latex: '\\vec\\mu_l=-\\frac{e}{2m_e}\\,\\vec L', note: 'Anti-paralelo a L: la carga del electrón es negativa.' },
      { label: 'Magnetón de Bohr', latex: '\\mu_B=\\frac{e\\hbar}{2m_e}=9.27\\times10^{-24}\\ \\text{J/T}=5.79\\times10^{-5}\\ \\text{eV/T}' },
      { label: 'Momento de espín', latex: '\\vec\\mu_s=-g_s\\,\\frac{e}{2m_e}\\,\\vec S,\\qquad g_s\\approx2', note: 'Dirac: exactamente 2; QED: 2.0023.' },
      { label: 'Componente z (electrón)', latex: '\\mu_{s,z}=-g_s\\,\\mu_B\\,m_s\\approx\\mp\\mu_B', note: 'm_s = +1/2 ⇒ μ_z = −μ_B: los signos van cruzados.' },
      { label: 'Módulo del momento de espín', latex: '|\\vec\\mu_s|\\approx\\sqrt3\\,\\mu_B', note: 'Se usa |S| = ħ√3/2, no ħ/2.' },
      { label: 'Fuerza en el imán', latex: 'F_z=\\mu_z\\,\\frac{\\partial B_z}{\\partial z}', note: 'Solo con campo inhomogéneo; dos μ_z ⇒ dos haces.' },
      { label: 'Energías en B = Bẑ', latex: 'U_{m_s=+1/2}=+\\mu_BB,\\quad U_{m_s=-1/2}=-\\mu_BB,\\quad \\Delta E=2\\mu_BB', note: 'El estado inferior es espín ABAJO: μ alineado con B.' },
      { label: 'Conteo de manchas', latex: '\\text{número de haces}=2s+1', note: 'Plata: 2 · espín 1: 3 · espín 0: 1 (sin desviar).' },
    ],
    hints: [
      {
        id: 'pmg-1',
        kind: 'reconocimiento',
        title: '¿Cuándo entra el juego magnético?',
        text: 'Señales: dipolo, bucle de corriente, «momento magnético», magnetón, factor $g$, campo inhomogéneo, Stern-Gerlach, «dos manchas», $-\\vec\\mu\\cdot\\vec B$. Si el problema pide desviar átomos con un imán, es este tema; si pide la evolución temporal del espín en $\\vec B$, es Larmor (§4.4.2, el siguiente); si mezcla $\\mu_B$ con espectros atómicos, camina hacia el Zeeman del capítulo 6.',
        application: {
          steps: [
            { title: 'Clasifica el sub-tema', text: '¿(i) derivar $\\vec\\mu$ de una órbita? ¿(ii) calcular fuerzas y desviaciones en el imán? ¿(iii) contar haces o deducir el espín? ¿(iv) decidir qué estado tiene menos energía? Cada una tiene su propia pista en esta escalera.' },
            { title: 'Identifica el actor magnético', text: '¿Momento orbital ($g_l=1$)? ¿De espín ($g_s\\approx2$)? ¿Total ($\\vec L+g_s\\vec S$)? ¿Nuclear ($\\mu_N$, $g_p=5.59$)? El actor decide la fórmula y el factor numérico.' },
            { title: 'Cuenta las manchas que te piden', text: '«¿Cuántos haces salen?» = «¿cuántos valores de $m$?» = $2s+1$. Traduce siempre el resultado experimental al número cuántico y viceversa: es la moneda de cambio del tema.' },
            { title: 'Vigila el signo desde el enunciado', text: 'En cuanto el actor es el electrón, $\\vec\\mu$ apunta contra $\\vec L$ o contra $\\vec S$. Detectarlo al leer el problema te ahorra la mitad de los errores de signo del tema.' },
          ],
        },
      },
      {
        id: 'pmg-2',
        kind: 'planteamiento',
        title: 'El kit del dipolo clásico',
        text: 'Cuatro fórmulas y para qué sirve cada una: $\\vec\\mu=I\\vec A$ (qué es el dipolo), $U=-\\vec\\mu\\cdot\\vec B$ (energía), $\\vec\\tau=\\vec\\mu\\times\\vec B$ (torque) y $\\vec F=\\nabla(\\vec\\mu\\cdot\\vec B)$ (fuerza). La pregunta clave: **¿cuándo hay fuerza?** Solo con campo inhomogéneo.',
        application: {
          steps: [
            { title: 'Escribe el cuarteto', text: '$\\vec\\mu=I\\vec A$; $U=-\\vec\\mu\\cdot\\vec B$; $\\vec\\tau=\\vec\\mu\\times\\vec B$; $\\vec F=\\nabla(\\vec\\mu\\cdot\\vec B)$. Las tres últimas son la misma física: la fuerza sale de la energía vía $\\vec F=-\\nabla U$, y el torque es la parte rotacional.' },
            { title: 'Deriva la fuerza desde la energía', text: '$\\vec F=-\\nabla U=\\nabla(\\vec\\mu\\cdot\\vec B)$. Con $\\vec\\mu$ orientado según $z$ y $\\vec B=B_z(z)\\hat z$: $F_z=\\mu_z\\,\\partial B_z/\\partial z$. Solo sobrevive el término con gradiente.' },
            { title: 'Responde el caso uniforme', text: '$\\vec B$ constante ⇒ $\\nabla(\\vec\\mu\\cdot\\vec B)=0$ ⇒ fuerza neta cero. El dipolo siente torque (gira hacia alinearse) pero su centro de masa no acelera: sin gradiente no hay Stern-Gerlach.' },
            { title: 'Distingue brújula de espectrómetro', text: 'La aguja de la brújula se alinea (torque, campo aproximadamente uniforme); el haz de átomos se parte en haces (fuerza, campo inhomogéneo). Dos experimentos clásicos, dos piezas distintas del kit.' },
          ],
        },
      },
      {
        id: 'pmg-3',
        kind: 'planteamiento',
        title: 'La mini-derivación μ_l = −(e/2m)L',
        text: 'La derivación clásica favorita de examen: electrón en órbita circular = bucle de corriente $I=e/T$ con área $\\pi r^2$; el momento $\\mu=IA$ resulta proporcional a $L$ con constante $e/2m_e$, y el signo negativo lo pone la carga. Cinco líneas que conviene saber escribir con los ojos cerrados.',
        application: {
          intro: 'La mini-derivación completa (dos minutos con lápiz):',
          steps: [
            { title: 'Identifica la corriente equivalente', text: 'Una carga $-e$ que completa una vuelta cada $T$ segundos equivale, en magnitud, a una corriente $I=e/T$ que circula en sentido contrario al movimiento del electrón (la corriente se define con cargas positivas).' },
            { title: 'Escribe el momento del bucle', text: '$\\mu=I\\,A=(e/T)\\,\\pi r^2$, con la dirección normal al plano de la órbita. De momento solo tenemos el módulo.' },
            { title: 'Pasa a momento angular', text: '$L=m_e v r=m_e(2\\pi r/T)r=2\\pi m_e r^2/T$. Divide: $\\mu/L=(e\\pi r^2/T)/(2\\pi m_e r^2/T)=e/2m_e$. La geometría ($r$, $T$) se cancela: la proporcionalidad es universal.' },
            { title: 'Recupera el signo', text: 'La carga es negativa, así que el momento apunta al revés que $\\vec L$: $\\vec\\mu_l=-(e/2m_e)\\vec L$. En el examen, la frase «la carga negativa invierte el sentido» vale tantos puntos como la cuenta.' },
            { title: 'Cuantiza y bautiza', text: 'Con $L_z=m_l\\hbar$: $\\mu_{l,z}=-m_l\\,e\\hbar/2m_e=-m_l\\,\\mu_B$. Acaba de nacer el magnetón de Bohr — anota su valor al lado: $9.27\\times10^{-24}$ J/T.' },
          ],
        },
      },
      {
        id: 'pmg-4',
        kind: 'tecnica',
        title: 'La contabilidad del factor g',
        text: 'Un número resume «cuánto momento magnético por unidad de momento angular»: el factor $g$. Orbital: $g_l=1$. Espín del electrón: $g_s\\approx2.0023$. Protón: $g_p=5.59$. La fórmula general es $\\vec\\mu=-g\\,(e/2m)\\,\\vec J$ y su traducción a componentes, $\\mu_z=-g\\,\\mu_B\\,m$. Este es el control de calidad de todos los resultados del tema.',
        application: {
          steps: [
            { title: 'Asigna el g correcto', text: '¿Habla el problema de órbita? $g_l=1$. ¿De espín? $g_s\\approx2$ (usa 2 salvo que pidan la corrección QED). ¿Del protón? $g_p=5.59$, con $\\mu_N$ en lugar de $\\mu_B$. Confundirlos cuesta factores de 2 enteros.' },
            { title: 'Aplica la fórmula de componente', text: '$\\mu_z=-g\\,\\mu_B\\,m$. Espín arriba ($m_s=+\\tfrac12$): $\\mu_{s,z}\\approx-\\mu_B$. Espín abajo: $\\mu_{s,z}\\approx+\\mu_B$. Los signos van cruzados — y ese cruce ES la trampa favorita de examen.' },
            { title: 'Calcula el módulo de espín', text: '$|\\vec\\mu_s|=g_s(e/2m_e)|\\vec S|\\approx2\\cdot\\tfrac{\\sqrt3}{2}\\mu_B=\\sqrt3\\,\\mu_B$. Ojo: se usa $|\\vec S|=\\tfrac{\\sqrt3}{2}\\hbar$ (el módulo), no $S_z=\\tfrac{\\hbar}{2}$.' },
            { title: 'Explica de dónde sale el 2', text: '«La ecuación de Dirac — cuántica más relatividad — predice $g_s=2$ exacto para una partícula elemental; la QED lo afina a 2.0023.» No hay explicación no relativista del 2: esa es la respuesta corta correcta.' },
            { title: 'Cuida el momento total', text: '$\\vec\\mu=-(\\mu_B/\\hbar)(\\vec L+g_s\\vec S)$ NO es paralelo a $\\vec J=\\vec L+\\vec S$ porque $g_l\\ne g_s$. Ese desalineo es la semilla del factor de Landé (capítulo 6): mencionarlo en oral suma puntos.' },
          ],
        },
      },
      {
        id: 'pmg-5',
        kind: 'tecnica',
        title: 'La fuerza en Stern-Gerlach y la desviación',
        text: 'La mecánica del experimento: cada átomo con componente $\\mu_z$ siente $F_z=\\mu_z\\,\\partial B_z/\\partial z$ durante el tránsito, describe una parábola y golpea la pantalla desplazado. El número de desplazamientos distintos = número de valores de $\\mu_z$ = $2s+1$. Aquí se ve por qué DOS haces y no un manchorro continuo: $\\mu_z$ está cuantizado.',
        application: {
          steps: [
            { title: 'Escribe la fuerza por haz', text: 'Para la plata: $F_z=\\mu_{s,z}\\,\\partial B_z/\\partial z=\\mp\\mu_B\\,\\partial B_z/\\partial z$ según $m_s$. Dos fuerzas iguales y opuestas ⇒ dos manchas simétricas respecto al haz original.' },
            { title: 'Estima la desviación', text: 'Con $F_z$ aproximadamente constante durante un vuelo de duración $t$: $\\Delta z\\approx\\tfrac12(F_z/m_\\text{Ag})t^2$. Con gradientes de decenas de T/m y trayectos de centímetros salen fracciones de milímetro — poco, pero nítido.' },
            { title: 'Explica por qué no es un continuo', text: 'Clásicamente $\\mu_z$ podría tomar cualquier valor entre $-\\mu$ y $+\\mu$: la pantalla mostraría una **línea** de plata. La cuantización de $m_s$ deja solo dos valores: dos puntos. El experimento mide la cuantización de la orientación, no solo la existencia del momento.' },
            { title: 'Cuenta haces para otros espines', text: 'Espín 1: $m=-1,0,+1$ ⇒ 3 haces (el central sin desviar). Espín 0: 1 haz. En general $2s+1$. Y si el átomo tuviera momento orbital además, el número lo dictaría el momento total $j$ ($2j+1$) — la plata evita ese lío con su $L=0$.' },
          ],
        },
      },
      {
        id: 'pmg-6',
        kind: 'tecnica',
        title: '¿Por qué PLATA? La configuración [Kr]4d¹⁰5s¹',
        text: 'La elección del elemento es media batalla del experimento. Plata: $[\\text{Kr}]4d^{10}5s^1$ — 46 electrones en capas cerradas (espines apareados, momentos orbitales cancelados por la simetría esférica de las capas llenas) y un único electrón de valencia en $5s$, con $l=0$. Todo lo orbital está apagado: la plata es un «espín 1/2 limpio».',
        application: {
          steps: [
            { title: 'Despliega la configuración', text: '$[\\text{Kr}]$ son 36 electrones en capas cerradas; $4d^{10}$ añade 10 más (subcapa llena); total 46 electrones apareados. Encima, un solo electrón $5s^1$ sin pareja.' },
            { title: 'Mata el momento orbital', text: 'Los 46 apareados cancelan sus momentos dos a dos. El solitario está en $5s$: $l=0$ ⇒ $\\vec L=0$ ⇒ $\\vec\\mu_l=0$. Lo único magnético del átomo entero es el espín de ese electrón.' },
            { title: 'Enuncia la predicción pre-espín', text: 'Con la física de 1922 (sin espín): $\\vec\\mu_\\text{total}=0$ ⇒ fuerza nula ⇒ UNA mancha centrada. Esa era la apuesta; el experimento se hizo para comprobarla.' },
            { title: 'Contrasta con lo observado', text: 'Dos manchas ⇒ momento magnético con dos orientaciones ⇒ $2s+1=2$ ⇒ $s=\\tfrac12$. La cadena «predicción → observación → conclusión» es exactamente lo que piden en oral.' },
            { title: '¿Y el hidrógeno?', text: 'También daría dos haces: su electrón está en $1s$ ($l=0$) con $s=\\tfrac12$. La plata se usó por razones prácticas: a ~1000 °C produce un haz denso y condensa sobre la placa formando película visible.' },
          ],
        },
      },
      {
        id: 'pmg-7',
        kind: 'interpretacion',
        title: 'Qué demostró exactamente el experimento',
        text: 'La conclusión fina: Stern-Gerlach demostró que **la orientación del momento magnético está cuantizada** (se esperaba un continuo clásico) y, con la plata de $L=0$, que existe un momento angular **intrínseco** con exactamente dos estados. El paso «dos manchas ⇒ $s=1/2$» es la deducción que hay que saber contar eslabón por eslabón.',
        application: {
          steps: [
            { title: 'Cuenta la cadena lógica completa', text: '«La plata tiene $L=0$ (5s¹); el haz se parte en DOS; luego hay dos valores de $\\mu_z$; luego dos valores de $m_s$ de un momento angular que no puede ser orbital; $2s+1=2$ da $s=\\tfrac12$.» Cinco eslabones, ninguno prescindible.' },
            { title: 'Separa lo demostrado de lo inferido', text: 'Directamente observable: dos manchas, no un continuo (cuantización espacial). Con el modelo atómico de la plata: el momento es intrínseco. El nombre «espín» y su imagen física llegaron después (Uhlenbeck y Goudsmit, 1925).' },
            { title: 'Generaliza el aparato', text: 'Otro espín $s$ daría $2s+1$ manchas: el imán es un espectrómetro de espín. «Contar manchas = medir $s$» es la frase que resume el montaje.' },
            { title: 'Suelda con §4.4.1', text: 'Los «dos estados» que revela el imán son exactamente el plano bidimensional de espinores: $|\\uparrow\\rangle$ y $|\\downarrow\\rangle$ con $S_z=\\pm\\hbar/2$. El experimento y el álgebra de Pauli cuentan la misma historia por dos caminos.' },
          ],
        },
      },
      {
        id: 'pmg-8',
        kind: 'interpretacion',
        title: 'La trampa de energía: ¿quién vive abajo?',
        text: 'La pregunta trampa favorita: con $\\vec B=B\\hat z$, ¿qué estado de espín tiene MENOR energía? El espín **abajo** ($m_s=-\\tfrac12$). La energía es $U=-\\vec\\mu\\cdot\\vec B$ y premia a $\\vec\\mu$ alineado con el campo — pero $\\vec\\mu$ es anti-paralelo a $\\vec S$ por la carga negativa. Alinear el dipolo equivale a desalinear el espín.',
        application: {
          steps: [
            { title: 'Escribe la energía correcta', text: '$U=-\\mu_{s,z}B$. No $-S_zB$: el campo acopla al momento magnético, no al espín directamente. Ese primer paso ya decide el resultado.' },
            { title: 'Traduce estado por estado', text: '$m_s=+\\tfrac12$: $\\mu_{s,z}\\approx-\\mu_B$ ⇒ $U\\approx+\\mu_BB$ (mayor). $m_s=-\\tfrac12$: $\\mu_{s,z}\\approx+\\mu_B$ ⇒ $U\\approx-\\mu_BB$ (menor). El estado inferior es el espín abajo.' },
            { title: 'Verbaliza el porqué en una frase', text: '«La energía premia a $\\vec\\mu$ alineado con $\\vec B$; pero $\\vec\\mu$ apunta contra $\\vec S$ por la carga negativa; el estado de mínima energía alinea el dipolo y, por tanto, deja el espín apuntando contra el campo.» Si la dices sin trabarte, el tema está tuyo.' },
            { title: 'Usa la separación', text: '$\\Delta E=2\\mu_BB$: con $B=1$ T son $1.16\\times10^{-4}$ eV — minúsculo frente a los eV atómicos, pero medible, y es la base de la precesión de Larmor y del Zeeman. En el próximo tema, esta $\\Delta E$ fija la frecuencia de precesión.' },
          ],
        },
      },
      {
        id: 'pmg-9',
        kind: 'interpretacion',
        title: 'Montajes secuenciales: la medición hecha hardware',
        text: 'Apila tres imanes de Stern-Gerlach en ejes $z$, $x$ y $z$, bloqueando los haces no deseados: el resultado (dos haces al 50/50 en cada etapa tras la primera) es la demostración experimental de la incompatibilidad $[S_x,S_z]\\ne0$. Filtrar por $z$, medir $x$ y re-medir $z$ da 50/50: la segunda medición destruyó la primera.',
        application: {
          steps: [
            { title: 'Montaje 1: el filtro z', text: 'El primer imán parte el haz; bloqueas el haz de espín abajo. Lo que continúa es $|\\uparrow\\rangle$ puro: un haz polarizado en $z$, listo para el experimento.' },
            { title: 'Montaje 2: el analizador x', text: 'El imán girado 90° mide $S_x$ sobre $|\\uparrow\\rangle$: dos haces de igual intensidad, porque $|\\uparrow\\rangle$ es combinación simétrica de los autoestados de $S_x$ (§4.4.1).' },
            { title: 'Montaje 3: la re-medición z', text: 'Cualquiera de los dos haces de $x$, al pasar por un tercer imán en $z$, se parte OTRA VEZ al 50/50. La información de la primera etapa murió al medir $x$: esa es la aleatorización cuántica.' },
            { title: 'Cierra con el conmutador', text: '«$[S_x,S_z]\\ne0$ ⇒ no existe base común ⇒ medir uno aleatoriza el otro.» Tres imanes y una línea de álgebra: la medición cuántica en miniatura, lista para contar en oral.' },
          ],
        },
      },
      {
        id: 'pmg-10',
        kind: 'interpretacion',
        title: 'μ desalineado de J (preludio de Landé) y el protón',
        text: 'Dos perlas de lectura fina. (1) Como $g_l=1$ pero $g_s\\approx2$, el momento total $\\vec\\mu=-(\\mu_B/\\hbar)(\\vec L+g_s\\vec S)$ NO es paralelo a $\\vec J=\\vec L+\\vec S$: el dipolo queda torcido respecto al momento angular total — y ese torcimiento produce el factor de Landé del capítulo 6. (2) El protón tiene $g_p=5.59$ y el magnetón nuclear $\\mu_N$ (1836 veces menor que $\\mu_B$): de ahí la RMN y la MRI.',
        application: {
          steps: [
            { title: 'Mira el desalineo', text: 'Incluso con $\\vec L$ y $\\vec S$ alineados entre sí, $\\vec\\mu$ apunta en otra dirección: la pieza de espín pesa el doble en el momento magnético. No hay estado donde el dipolo quede exactamente a lo largo de $\\vec J$.' },
            { title: 'Conecta con el capítulo 6', text: 'El factor de Landé $g_j$ es la contabilidad de ese desalineo cuando $\\vec\\mu$ precesa alrededor de $\\vec J$ y solo importa su promedio. Aquí basta dejarlo plantado: «$\\vec\\mu$ no es paralelo a $\\vec J$ porque $g_l\\ne g_s$».' },
            { title: 'Salta al protón', text: '$\\mu_N=e\\hbar/2m_p$: mismo formato que $\\mu_B$ con la masa del protón, 1836 veces menor. Y $g_p=5.59$ — no es partícula elemental, sus quarks reparten espín y momento. Momentos nucleares pequeños, pero medibles.' },
            { title: 'Aterriza en RMN y MRI', text: 'Dos niveles $m_I=\\pm\\tfrac12$ separados $2\\mu_pB$, más una radiofrecuencia sintonizada a la resonancia: eso es la RMN. La física de Stern-Gerlach con un imán de hospital alrededor — y con ella, la imagen por resonancia magnética.' },
          ],
        },
      },
      {
        id: 'pmg-11',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: $\\mu_B$ vale $9.27\\times10^{-24}$ J/T con unidades J/T ✓; con $g_s=2$, $\\mu_{s,z}=\\mp\\mu_B$ para $m_s=\\pm\\tfrac12$ ✓; $|\\vec\\mu_s|=\\sqrt3\\,\\mu_B$ (se usa $|\\vec S|=\\tfrac{\\sqrt3}{2}\\hbar$) ✓; la fuerza empuja hacia donde crece $B_z$ si $\\mu_z>0$ ✓; y el estado de menor energía es el de $\\vec\\mu$ alineado con $\\vec B$ (espín abajo del electrón) ✓.',
        application: {
          steps: [
            { title: 'Test de unidades del magnetón', text: '$[e\\hbar/2m]=\\text{C}\\cdot\\text{J·s}/\\text{kg}=\\text{J/T}$. Si tu resultado no da J/T (o eV/T tras convertir), revisa los factores que entraron.' },
            { title: 'Test de signos cruzados', text: 'Tabla de dos filas: $m_s=+\\tfrac12$ ⇒ $\\mu_{s,z}<0$ ⇒ $U>0$; $m_s=-\\tfrac12$ ⇒ $\\mu_{s,z}>0$ ⇒ $U<0$. Si tus signos no están cruzados, trataste al electrón como positivo.' },
            { title: 'Test del módulo', text: '$|\\vec\\mu_s|\\approx\\sqrt3\\,\\mu_B$ — no $\\mu_B$ (eso sería usar $S_z$) ni $2\\mu_B$ (eso, $|\\vec S|=\\hbar$). El $\\sqrt3$ viene de $\\sqrt{s(s+1)}$ con $s=\\tfrac12$.' },
            { title: 'Test del sentido de la fuerza', text: '$F_z=\\mu_z\\,\\partial B_z/\\partial z$: átomo con $\\mu_z>0$ acelera hacia la región de campo fuerte; con $\\mu_z<0$, escapa de ella. Dibuja la cuña del imán y comprueba que tus manchas caen del lado correcto.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'emg-1', q: 'Deriva el momento magnético orbital del electrón, $\\vec\\mu_l=-(e/2m_e)\\vec L$, desde el modelo de la órbita circular como bucle de corriente. Explica el signo.', hintIndex: 2 },
      { id: 'emg-2', q: 'Explica el experimento de Stern-Gerlach con plata: montaje, predicción sin espín, resultado observado y conclusión sobre $s$.', hintIndex: 5 },
      { id: 'emg-3', q: 'Calcula la fuerza sobre cada haz en el imán inhomogéneo. ¿Cuántas manchas aparecerían para una partícula de espín 1? ¿Y de espín 0?', hintIndex: 4 },
      { id: 'emg-4', q: 'En un campo $\\vec B=B\\hat z$, ¿qué estado de espín del electrón tiene menor energía? Justifícalo con $U=-\\vec\\mu\\cdot\\vec B$ y calcula $\\Delta E$.', hintIndex: 7 },
      { id: 'emg-5', q: 'Describe el montaje secuencial de tres Stern-Gerlach (ejes $z$, $x$, $z$) bloqueando los haces adecuados, y explica las probabilidades en cada etapa.', hintIndex: 8 },
      { id: 'emg-6', q: '¿En qué se diferencian los factores $g$ orbital y de espín? ¿Qué teoría predice $g_s$, con qué valor, y qué añade la QED?', hintIndex: 3 },
      { id: 'emg-7', q: 'Define el magnetón de Bohr con su valor y unidades, y calcula el módulo del momento magnético de espín del electrón.', hintIndex: 10 },
    ],
    commonMistakes: [
      'Creer que «espín arriba» es el estado de menor energía en $\\vec B=B\\hat z$: lo es el de $\\vec\\mu$ alineado con $\\vec B$ — que por la carga negativa es el espín **abajo** ($m_s=-\\tfrac12$).',
      'Dibujar $\\vec\\mu$ paralelo a $\\vec L$ o a $\\vec S$: para el electrón son **anti**-paralelos (carga negativa). Todas las fórmulas del tema llevan ese menos.',
      'Usar $g=1$ para el espín: es $g_s\\approx2$ — el espín genera el doble de momento magnético por unidad de momento angular. Confundirlos cuesta un factor 2 entero.',
      'Esperar deflexión en campo uniforme: sin $\\partial B_z/\\partial z$ no hay fuerza neta (solo torque). El imán de Stern-Gerlach es en cuña por algo.',
      'Atribuirle $l\\ne0$ a la plata: su electrón de valencia está en $5s$ ($l=0$) y los 46 restantes están apareados — por eso el experimento aísla el espín.',
      'Confundir el magnetón de Bohr $\\mu_B$ (electrón) con el nuclear $\\mu_N$ (protón, 1836 veces menor), o usar $g_p=2$ para el protón (es 5.59).',
    ],
    prerequisites: ['ch4-44'],
  },
]
