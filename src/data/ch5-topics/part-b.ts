// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 5 — Parte B: §5.1.2 El pozo infinito a dos partículas y las
// fuerzas de intercambio + §5.2.1 Espín⊗espacio y el átomo de helio
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español), siguiendo las clases L43 y L44:
// el «laboratorio de juguete» del pozo infinito con dos partículas (verificación
// explícita de la autoestadidad, estado prohibido Ψ₁₁ = 0, base degenerado
// E₁₂ = 5E₁, exchange term) y la regla espín⊗espacio con el helio
// (V_ee «causa todos los problemas», −109 eV → +34 eV → −75 eV vs −79 eV).
// Las ecuaciones son las estándar de la mecánica cuántica.

import type { Ch5Topic } from './types'

export const PART_B_TOPICS: Ch5Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §5.1.2 — EL POZO INFINITO A DOS PARTÍCULAS Y LAS FUERZAS DE INTERCAMBIO
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-53',
    sectionId: '5.1.2',
    order: 3,
    title: 'El pozo infinito a dos partículas y las fuerzas de intercambio',
    tagline: 'El laboratorio de juguete de la pregunta 3: dos partículas en el pozo de §2.2, la construcción Ψ± con senos, el estado prohibido n = n′ — y el estado base real de dos electrones: E₁₂ = 5E₁, no 2E₁.',
    difficulty: 2,
    figure: 'well-pair',
    vignette:
      'Este es **el ejemplo-eje de la pregunta 3 del examen**: «construya la función de onda de dos partículas en el pozo infinito para partículas distinguibles, bosones y fermiones, y diga cuál es el estado base». En clase (L43) el profesor lo hizo completo: la maquinaria abstracta de $\\hat P$ «enfriada» en el sistema donde $\\psi_n$ y $E_n$ ya los sabes de memoria del capítulo 2 — y verificando **en el pizarrón** que las $\\Psi_\\pm$ construidas son autoestados del Hamiltoniano de dos partículas (nada por fe).\n\nTres números son la cosecha: $E_{nn\'}=(n^2+n\'^2)E_1$ para todos; el estado $n=n\'=1$ de fermiones **no existe** ($\\Psi_{11}=0$ — Pauli en acción); y el estado base de dos electrones es el **degenerado $E_{12}=E_{21}=5E_1$**. Y al final la sorpresa física: el término de intercambio en $\\langle(x_1-x_2)^2\\rangle$ actúa como una **fuerza efectiva** — atractiva para bosones, repulsiva para fermiones. La tarea 5.29 (tres partículas, tres estados) es exactamente este problema en $N=3$.',
    setup: [
      'El sistema: **dos partículas no interactuantes** en el mismo pozo infinito 1D de ancho $L$ (la interacción entre ellas es cero; la simetrización es lo único que las «relaciona»).',
      'El Hamiltoniano de dos partículas: cada una con su cinética, $V=0$ dentro:',
      '$$\\hat{\\mathcal H}(x,x\')=-\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}-\\frac{\\hbar^2}{2m}\\frac{d^2}{dx\'^2}\\quad(0<x,x\'<L).$$',
      'Lo que ya sabes de §2.2 (y se reutiliza tal cual):',
      '$$\\psi_n(x)=\\sqrt{\\frac2L}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right),\\qquad E_n=\\frac{n^2\\pi^2\\hbar^2}{2mL^2}=n^2E_1.$$',
      'Distinguibles: $\\Psi_{nn\'}(x,x\')=\\psi_n(x)\\psi_{n\'}(x\')$ con $E_{nn\'}=E_n+E_{n\'}$ (la verificación de autoestadidad es el primer paso de la derivación).',
      'Bosones y fermiones: las construcciones simétrica/antisimétrica del tema anterior, ahora con índices $n,n\'$ en lugar de $a,b$ — el $\\delta_{nn\'}$ hace el mismo papel que el $\\delta_{ab}$.',
      'El observatorio de las fuerzas de intercambio: la separación media al cuadrado, $\\langle(x_1-x_2)^2\\rangle$ — el «término de intercambio» será la pieza nueva.',
    ],
    derivation: {
      intro:
        'Primero las tres funciones (distinguibles, bosones, fermiones) con su verificación de autoestadidad — el pizarrón completo de L43 —; después el estado prohibido y el base real de dos electrones (5E₁); y al cierre el cálculo de ⟨(x₁−x₂)²⟩ que descubre las fuerzas de intercambio. Intenta cada verificación con lápiz antes de revelarla.',
      steps: [
        {
          title: 'Distinguibles: el producto y su verificación',
          text: 'Para partículas distinguibles, $\\Psi_{nn\'}(x,x\')=\\psi_n(x)\\psi_{n\'}(x\')$. Verifica que es autoestado: como el Hamiltoniano **se reparte** ($\\hat{\\mathcal H}$ con $\\frac{d^2}{dx^2}$ actúa sobre $x$ y el otro bloque sobre $x\'$), cada factor responde con su energía:\n$$\\hat{\\mathcal H}\\Psi_{nn\'}=\\left(E_n+E_{n\'}\\right)\\Psi_{nn\'},\\qquad E_{nn\'}=\\left(n^2+n\'^2\\right)E_1.$$\nEl truco del pizarrón: escribir $\\hat{\\mathcal H}_x$ actuando en $\\psi_n(x)$ (da $E_n$) mientras $x\'$ es espectador — y viceversa.',
        },
        {
          title: 'Bosones: la simétrica y SU verificación',
          text: 'Para bosones idénticos:\n$$\\Psi_{nn\'}(x,x\')=\\frac{\\psi_n(x)\\psi_{n\'}(x\')+\\psi_{n\'}(x)\\psi_n(x\')}{\\sqrt{2\\left(1+\\delta_{nn\'}\\right)}}$$\nEl Hamiltoniano es **lineal**: actuando término a término, el primero da $(E_n+E_{n\'})$ y el segundo da $(E_{n\'}+E_n)$ — ¡el mismo número! La combinación reagrupa y queda autoestado con $E_{nn\'}=\\left(n^2+n\'^2\\right)E_1$. Verificación completa, no por fe.',
        },
        {
          title: 'Fermiones: la antisimétrica y su verificación',
          text: 'Para fermiones idénticos:\n$$\\Psi_{nn\'}(x,x\')=\\frac{\\psi_n(x)\\psi_{n\'}(x\')-\\psi_{n\'}(x)\\psi_n(x\')}{\\sqrt2}$$\nMisma verificación: los dos términos dan la misma energía y la resta también es autoestado con $E_{nn\'}=(n^2+n\'^2)E_1$. Simétrica o antisimétrica, la **energía es la misma** — la estadística no cambia el espectro de dos partículas no interactuantes… hasta que lleguemos a los valores esperados.',
        },
        {
          title: 'Las tres funciones con senos, explícitas',
          text: 'Sustituyendo $\\psi_n=\\sqrt{\\frac2L}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)$, el pizarrón queda: distinguibles $\\frac2L\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\sin\\!\\left(\\frac{n\'\\pi x\'}{L}\\right)$; bosones $\\frac{\\sqrt2}{L\\sqrt{1+\\delta_{nn\'}\\ }}[\\sin\\cdot\\sin+\\sin\\cdot\\sin]$; fermiones $\\frac{\\sqrt2}{L}[\\sin\\cdot\\sin-\\sin\\cdot\\sin]$ — y en todos los casos $E_{nn\'}=(n^2+n\'^2)E_1$ con $E_1$ encerrado en círculo: la unidad de energía de todo el problema.',
        },
        {
          title: 'El estado prohibido: Ψ₁₁ = 0',
          text: 'Pon DOS electrones en el mismo nivel: $n=n\'=1$:\n$$\\Psi_{11}(x,x\')=\\frac{\\sqrt2}{L}\\left[\\sin\\!\\left(\\frac{\\pi x}{L}\\right)\\sin\\!\\left(\\frac{\\pi x\'}{L}\\right)-\\sin\\!\\left(\\frac{\\pi x\'}{L}\\right)\\sin\\!\\left(\\frac{\\pi x}{L}\\right)\\right]=0$$\n— **idénticamente cero**: la antisimetría destruye el estado (el «empty state» del tema anterior, ahora con senos). El nivel $E_{11}=2E_1$ queda **prohibido para fermiones**. Para bosones, en cambio, $\\Psi_{11}=\\psi_1\\psi_1$: tan válido y tan poblado como se quiera.',
        },
        {
          title: 'El estado base real de dos electrones: 5E₁',
          text: 'Si el $n=n\'=1$ está prohibido, ¿cuál es el estado base de dos electrones? Hay que subir una partícula al nivel 2: la configuración $(n,n\')=(1,2)$, con\n$$E_{12}=E_{21}=\\left(1+4\\right)E_1=5E_1,$$\nun estado **degenerado** («degenerate ground state for electrons» en el pizarrón). Ojo fino: $\\Psi_{21}=-\\Psi_{12}$ — la «doble degeneración» es una sola función física con signo global, así que físicamente hay UN estado base con $E=5E_1$.',
        },
        {
          title: 'El observatorio: ⟨(x₁−x₂)²⟩',
          text: '¿Cómo «siente» la estadística una medición? El profesor eligió la separación media al cuadrado: $\\langle(x_1-x_2)^2\\rangle=\\langle x_1^2\\rangle+\\langle x_2^2\\rangle-2\\langle x_1x_2\\rangle$ — un programa de tres casos (distinguibles, bosones, fermiones) que se ejecuta en cascada. Los dos primeros términos son fáciles; todo el drama está en el cruzado $\\langle x_1x_2\\rangle$.',
        },
        {
          title: 'Caso (1): distinguibles',
          text: 'Con $\\Psi=\\psi_n(x)\\psi_{n\'}(x\')$ los kets cruzados se separan: $\\langle x_1^2\\rangle=\\langle x^2\\rangle_n$, $\\langle x_2^2\\rangle=\\langle x^2\\rangle_{n\'}$ y $\\langle x_1x_2\\rangle=\\langle x\\rangle_n\\langle x\\rangle_{n\'}$ (el valor esperado del producto es el producto de valores esperados — no hay correlación). Resultado en recuadro:\n$$\\langle(x_1-x_2)^2\\rangle_\\text{dist}=\\langle x^2\\rangle_n+\\langle x^2\\rangle_{n\'}-2\\langle x\\rangle_n\\langle x\\rangle_{n\'}.$$',
        },
        {
          title: 'Caso (2): bosones — aparece el término de intercambio',
          text: 'Expandiendo la norma de $\\Psi_+$ con las $\\delta$: los cuadráticos dan el **promedio** $\\frac{\\langle x^2\\rangle_n+\\langle x^2\\rangle_{n\'}}{2}$ y el cruzado $\\langle x_1x_2\\rangle$ entrega una pieza nueva:\n$$\\langle x_1x_2\\rangle=\\langle x\\rangle_n\\langle x\\rangle_{n\'}+\\left|\\langle\\psi_n|x|\\psi_{n\'}\\rangle\\right|^{2},$$\ncon la etiqueta del pizarrón: **exchange term** — el módulo al cuadrado del elemento de matriz $\\langle x\\rangle_{nn\'}$. (Para $n=n\'$ el término se cancela con el $\\delta_{nn\'}$ y los bosones se comportan como distinguibles.)',
        },
        {
          title: 'Caso (3): fermiones — el mismo término con el otro signo',
          text: 'La misma expansión con la resta entrega el mismo exchange term pero **restando**. El resumen de los tres casos (para $n\\ne n\'$):\n$$\\langle(x_1-x_2)^2\\rangle=\\langle x^2\\rangle_n+\\langle x^2\\rangle_{n\'}-2\\langle x\\rangle_n\\langle x\\rangle_{n\'}\\ \\mp\\ 2\\left|\\langle x\\rangle_{nn\'}\\right|^2,$$\ncon el signo $-$ para **bosones** y el $+$ para **fermiones** (la nota del pizarrón: «+ for fermions!»). Para $n=n\'$: bosones = distinguibles; fermiones = el estado no existe.',
        },
        {
          title: 'La lectura física: fuerzas de intercambio',
          text: 'Bosones: el término $-2|\\langle x\\rangle_{nn\'}|^2$ **reduce** la separación media — están más cerca que si fueran distinguibles: una «atracción» efectiva. Fermiones: el $+2|\\dots|^2$ la **aumenta** — se alejan: «repulsión» efectiva. No es una fuerza nueva en el Hamiltoniano (¡no hay interacción!): es la **estadística** actuando sobre cualquier observável simétrico tipo $V(|x_1-x_2|)$. El signo del término de intercambio es la firma de la estadística.',
        },
      ],
    },
    keyResults: [
      { label: 'Distinguibles en el pozo', latex: '\\Psi_{nn\'}=\\psi_n(x)\\psi_{n\'}(x\'),\\qquad \\hat{\\mathcal H}\\Psi_{nn\'}=(E_n+E_{n\'}\\,)\\Psi_{nn\'}' },
      { label: 'Bosones', latex: '\\Psi_{nn\'}=\\frac{\\psi_n(x)\\psi_{n\'}(x\')+\\psi_{n\'}(x)\\psi_n(x\')}{\\sqrt{2(1+\\delta_{nn\'})}}' },
      { label: 'Fermiones', latex: '\\Psi_{nn\'}=\\frac{\\psi_n(x)\\psi_{n\'}(x\')-\\psi_{n\'}(x)\\psi_n(x\')}{\\sqrt2}' },
      { label: 'Energías (todos los casos)', latex: 'E_{nn\'}=\\left(n^2+n\'^2\\right)E_1,\\qquad E_1=\\frac{\\pi^2\\hbar^2}{2mL^2}', note: 'La estadística no cambia el espectro: cambia qué estados EXISTEN.' },
      { label: 'El estado prohibido', latex: '\\Psi_{11}=0\\quad\\Rightarrow\\quad E_{11}=2E_1\\ \\text{prohibido para fermiones}', note: 'Pauli con senos: la resta de términos idénticos se aniquila.' },
      { label: 'Base de dos electrones', latex: 'E_{12}=E_{21}=5E_1\\ \\text{(degenerado)},\\qquad \\Psi_{21}=-\\Psi_{12}', note: 'Una sola función física: el signo global no es un estado nuevo.' },
      { label: 'Separación media (n ≠ n′)', latex: '\\langle(x_1-x_2)^2\\rangle=\\langle x^2\\rangle_n+\\langle x^2\\rangle_{n\'}-2\\langle x\\rangle_n\\langle x\\rangle_{n\'}\\mp2\\left|\\langle x\\rangle_{nn\'}\\right|^2', note: '− bosones (más cerca: atractiva) · + fermiones (más lejos: repulsiva).' },
    ],
    hints: [
      {
        id: 'h53-1',
        kind: 'reconocimiento',
        title: '¿Qué piden cuando cae este tema?',
        text: 'El enunciado canónico: «dos partículas en el pozo infinito, escriba la función de onda y la energía del estado base para (a) distinguibles, (b) bosones, (c) fermiones». Variantes: tres partículas (tarea 5.29), partículas con espín (tema siguiente), o «¿a qué se debe la fuerza de intercambio?».',
        application: {
          intro: 'Checklist de reconocimiento:',
          steps: [
            { title: 'Confirma el pozo', text: '¿Ancho $L$, paredes infinitas, $V=0$ dentro y SIN interacción entre partículas? Entonces las $\\psi_n$ y $E_n$ de §2.2 entran tal cual y el único trabajo nuevo es la simetrización.' },
            { title: 'Identifica la población', text: '¿Distinguibles / bosones / fermiones? ¿Con o sin espín? El espín cambia la respuesta (abre el tema siguiente: dos electrones con ↑↓ SÍ pueden compartir nivel espacial).' },
            { title: 'Detecta si piden el base', text: '«Estado fundamental de dos electrones» ⇒ el $n=n\'=1$ está prohibido y la respuesta es $5E_1$ con $(1,2)$. Ese número es de los que el oral espera inmediato.' },
            { title: '¿Mencionan fuerzas de intercambio?', text: 'Palabras como «se atraen», «se repelen», «exchange term»: piden la cadena de $\\langle(x_1-x_2)^2\\rangle$ — peldaños finales de esta escalera.' },
          ],
        },
      },
      {
        id: 'h53-2',
        kind: 'planteamiento',
        title: 'La verificación de autoestadidad (el gesto del pizarrón)',
        text: 'El detalle que distingue una respuesta de examen de una respuesta sobresaliente: NO dar por obvio que las $\\Psi_\\pm$ son autoestados — actuar con $\\hat{\\mathcal H}$ término a término y reagrupar. Cada sumando entrega $\\left(E_n+E_{n\'}\\right)$, así que cualquier combinación lineal (¡suma o resta!) también lo es.',
        application: {
          steps: [
            { title: 'Separa el Hamiltoniano', text: '$\\hat{\\mathcal H}=\\hat{\\mathcal H}_x+\\hat{\\mathcal H}_{x\'}$: el bloque $x$ solo ve la coordenada de la partícula 1. Al actuar sobre $\\psi_n(x)\\psi_{n\'}(x\')$, el bloque $x$ da $E_n\\psi_n(x)$ y deja el resto quieto.' },
            { title: 'Aplica término a término', text: 'Sobre $\\psi_n(x)\\psi_{n\'}(x\')$: $(E_n+E_{n\'})$. Sobre $\\psi_{n\'}(x)\\psi_n(x\')$: $(E_{n\'}+E_n)$ — **la misma suma**. Por eso la combinación $\\pm$ la respeta: la linealidad reagrupa.' },
            { title: 'Decláralo en voz alta', text: '«La energía es $(n^2+n\'^2)E_1$ para los tres casos: la estadística no cambia el espectro — cambia qué estados existen y qué valores esperados salen». Esa frase resume el tema entero.' },
          ],
        },
      },
      {
        id: 'h53-3',
        kind: 'planteamiento',
        title: 'El estado base de dos electrones, paso a paso',
        text: 'La pregunta más probable del oral. La lógica en tres movimientos: **(1)** sin simetría, el «base» sería $n=n\'=1$ con $2E_1$; **(2)** Pauli mata ese estado ($\\Psi_{11}=0$); **(3)** el base real es la primera configuración disponible: $(1,2)$ con $5E_1$.',
        application: {
          steps: [
            { title: 'Propón el candidato ingenuo', text: '«A priori ambas en $n=1$: $E=2E_1$». Nombrarlo es útil: el oral consiste exactamente en mostrar por qué NO puede ser.' },
            { title: 'Mátalo con Pauli', text: '«Para fermiones, $\\Psi_{11}=\\frac{\\sqrt2}{L}[\\sin\\frac{\\pi x}{L}\\sin\\frac{\\pi x\'}{L}-\\sin\\frac{\\pi x\'}{L}\\sin\\frac{\\pi x}{L}]=0$ — el estado no existe». Los dos términos son idénticos: la resta es cero.' },
            { title: 'Sube una partícula', text: 'La configuración siguiente: una en $n=1$ y otra en $n=2$: $E=(1+4)E_1=5E_1$, doblemente etiquetable como $(1,2)$ o $(2,1)$ — pero es un solo estado físico ($\\Psi_{21}=-\\Psi_{12}$).' },
            { title: 'Compara con bosones', text: 'Para bosones el base SÍ es $\\Psi_{11}=\\psi_1\\psi_1$ con $2E_1$ — todos apilados abajo. El contraste $2E_1$ vs $5E_1$ ES la exclusión de Pauli hecha número.' },
          ],
        },
      },
      {
        id: 'h53-4',
        kind: 'tecnica',
        title: 'Las ⟨x⟩ y ⟨x²⟩ del pozo (la munición del intercambio)',
        text: 'Para los números del tema necesitas los valores esperados del pozo: $\\langle x\\rangle_n=\\frac L2$ (todos los niveles, por simetría del seno), $\\langle x^2\\rangle_n=L^2\\left(\\frac13-\\frac{1}{2n^2\\pi^2}\\right)$ — y el elemento de matriz $\\langle\\psi_n|x|\\psi_{n\'}\\rangle$ que solo conecta paridades opuestas.',
        application: {
          steps: [
            { title: 'Recupera ⟨x²⟩ con el truco del seno doble', text: 'Con $\\sin^2=\\frac{1-\\cos(2\\dots)}2$: $\\langle x^2\\rangle_n=\\int_0^L x^2\\frac2L\\sin^2\\!\\left(\\frac{n\\pi x}{L}\\right)dx=L^2\\!\\left(\\frac13-\\frac{1}{2n^2\\pi^2}\\right)$. Para $n=1$: $L^2(0.283)$ — un poco menos que $L^2/3$.' },
            { title: 'Recuerda qué conecta x', text: 'El operador $x$ es impar respecto al centro: $\\langle\\psi_n|x|\\psi_{n\'}\\rangle\\ne0$ solo si $n+n\'$ es impar (paridades opuestas). Por eso el caso estrella es $(1,2)$: ahí el término de intercambio es máximo.' },
            { title: 'El número del caso (1,2)', text: '$\\left|\\langle\\psi_1|x|\\psi_2\\rangle\\right|^2=\\frac{16L^2}{9\\pi^4}$ — de modo que el término de intercambio $\\pm2|\\langle x\\rangle_{12}|^2=\\pm\\frac{32L^2}{9\\pi^4}\\approx\\pm0.36\\,L^2$: ¡un 30 % de $L^2$ de efecto puramente estadístico!' },
          ],
        },
      },
      {
        id: 'h53-5',
        kind: 'tecnica',
        title: 'La expansión de ⟨x₁x₂⟩ con δ-s, auditada',
        text: 'El cálculo que hay que saber reconstruir: expande $\\langle\\Psi_\\pm|x_1x_2|\\Psi_\\pm\\rangle$ en cuatro términos con $\\langle\\psi_n|\\psi_{n\'}\\rangle=\\delta_{nn\'}$ anotado sobre cada uno. Los cuadráticos dan la mitad de $\\langle x^2\\rangle_n+\\langle x^2\\rangle_{n\'}$; los cruzados dan $\\langle x\\rangle_n\\langle x\\rangle_{n\'}\\pm|\\langle x\\rangle_{nn\'}|^2$.',
        application: {
          steps: [
            { title: 'Escribe los cuatro términos con etiquetas', text: '$\\langle x_1x_2\\rangle_\\pm=A^2[\\langle x\\rangle_n\\langle x\\rangle_{n\'}+\\langle x\\rangle_{n\'}\\langle x\\rangle_n\\pm\\langle x\\rangle_{nn\'}\\langle x\\rangle_{n\'n}\\pm\\langle x\\rangle_{nn\'}\\langle x\\rangle_{n\'n}]$ — cada producto con su par de índices.' },
            { title: 'Usa hermicidad de x', text: '$\\langle x\\rangle_{n\'n}=\\langle x\\rangle_{nn\'}^*=\\langle x\\rangle_{nn\'}$ (con convención de fases reales del seno): los cruzados gemelos dan $|\\langle x\\rangle_{nn\'}|^2$ y su signo $\\pm$.' },
            { title: 'Cierra con la regla de los n = n′', text: 'Con $n=n\'$ los términos cruzados $\\langle x\\rangle_{nn}$ se juntan con los cuadráticos y el $\\delta_{nn\'}$ del prefactor lo arregla todo: bosones = distinguibles; fermiones = 0. La contabilidad exacta es la del tema anterior.' },
          ],
        },
      },
      {
        id: 'h53-6',
        kind: 'interpretacion',
        title: 'Fuerzas de intercambio: qué son y qué NO son',
        text: 'La etiqueta «fuerza» es peligrosa: NO hay término de interacción en el Hamiltoniano — las partículas no interactúan. Lo que hay es que la **antisimetría/simetría** cambia los valores esperados de cualquier observável que dependa de la distancia, y eso se **ve** como si hubiera atracción (bosones) o repulsión (fermiones).',
        application: {
          steps: [
            { title: 'Reformula en términos de V(|x₁−x₂|)', text: 'Si añadieras una interacción simétrica $V(|x_1-x_2|)$, el argumento es el mismo: $\\langle V\\rangle$ difiere entre $\\Psi_+$ y $\\Psi_-$ — menor para bosones (más cerca), mayor para fermiones (más lejos). El signo del exchange term es el mecanismo.' },
            { title: 'Conecta con la química', text: 'El enlace covalente (¡y el helio del tema siguiente!) vive de esto: dos electrones apareados en singlete con espacial simétrica «se atraen» a través del término de intercambio. La covalencia es estadística, no coulombiana.' },
            { title: 'No exageres la «fuerza»', text: 'En el oral di «una fuerza o correlación **efectiva**, no una interacción nueva»: precisión de vocabulario que evita la pregunta incómoda de «¿dónde está el término en el Hamiltoniano?».' },
          ],
        },
      },
      {
        id: 'h53-7',
        kind: 'interpretacion',
        title: 'El contraste de los tres mundos en el pozo',
        text: 'La tabla mental que el oral premia: **distinguibles** — base $2E_1$ (ambas en $n=1$, dos estados si $a\\ne b$); **bosones** — base $2E_1$ (todos apilados, $\\Psi_{11}=\\psi_1\\psi_1$); **fermiones** — base $5E_1$ (la antisimetría expulsa a una al nivel 2). Mismo Hamiltoniano, tres espectros de ocupación distintos.',
        application: {
          steps: [
            { title: 'Dibuja el diagrama de llenado', text: 'Tres mini-diagramas: distinguido (1 y 1), bosones (1 y 1 apilados — permitido), fermiones (1 y 2 — prohibido apilar). El dibujo de tres niveles es la respuesta más rápida del oral.' },
            { title: 'Salta a N partículas', text: 'Para la tarea 5.29: fermiones llenan $1,2,3$ sin repetir; bosones pueden $1,1,1$; distinguibles son $3^3$ configuraciones. La extensión del pozo a N=3 es literalmente la tarea del examen.' },
            { title: 'La escala macroscópica', text: 'Con $N\\sim10^{23}$ fermiones el llenado sin repetición llega hasta $E_F$ — el mar de Fermi del tema «gas de electrones». Este tema es el eslabón micro→macro de la pregunta 3.' },
          ],
        },
      },
      {
        id: 'h53-8',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar: $E_{nn\'}=(n^2+n\'^2)E_1$ en los TRES casos ✓; $\\Psi_{21}=-\\Psi_{12}$ (no hay degeneración física real) ✓; $\\langle x\\rangle_n=\\frac L2$ para todo $n$ ⇒ el término $-2\\langle x\\rangle_n\\langle x\\rangle_{n\'}$ de distinguibles es $-\\frac{L^2}{2}$ ✓; y bosones con $n=n\'$ = distinguibles, fermiones con $n=n\'$ = 0 ✓.',
        application: {
          steps: [
            { title: 'Test del base fermión', text: 'Dos electrones: ¿te salió $2E_1$? Violaste Pauli — revisa: el estado $(1,1)$ no existe; el base es $(1,2)$ con $5E_1$.' },
            { title: 'Test de unidades del exchange', text: '$|\\langle x\\rangle_{nn\'}|^2$ tiene unidades de $L^2$ — igual que $\\langle(x_1-x_2)^2\\rangle$. Si tu término de intercambio no cuadra dimensionalmente, revisaste mal los cuadrados del elemento de matriz.' },
            { title: 'Test de límite n = n′', text: 'Sustituye $n=n\'$ en tus fórmulas: distinguibles y bosones deben dar LO MISMO, y fermiones deben anularse. Si no, el $\\delta_{nn\'}$ quedó mal colocado.' },
            { title: 'Test de signo', text: 'Bosones MÁS CERCA (signo −) y fermiones MÁS LEJOS (signo +). Si los tienes al revés, invertiste el signo del término cruzado al expandir $\\langle x_1x_2\\rangle$.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e53-1', q: 'Escriba las funciones de onda de dos partículas en el pozo infinito (distinguibles, bosones, fermiones) y verifique que son autoestados del Hamiltoniano con energía $(n^2+n\'^2)E_1$.', hintIndex: 1 },
      { id: 'e53-2', q: '¿Cuál es el estado base de dos electrones en el pozo infinito? Explique por qué el candidato obvio está prohibido y qué energía resulta.', hintIndex: 2 },
      { id: 'e53-3', q: 'Calcule $\\langle(x_1-x_2)^2\\rangle$ para los tres casos e identifique el término de intercambio: ¿qué signo corresponde a bosones y cuál a fermiones?', hintIndex: 4 },
      { id: 'e53-4', q: '¿Qué son las fuerzas de intercambio? Explique por qué aparecen sin que haya interacción en el Hamiltoniano y qué efecto tendrían sobre una $V(|x_1-x_2|)$ simétrica.', hintIndex: 5 },
      { id: 'e53-5', q: 'Con dos bosones en el pozo: ¿cuál es el estado base y cuántos bosones caben en el nivel $n=1$? Contraste con los fermiones.', hintIndex: 6 },
      { id: 'e53-6', q: '¿Por qué la «degeneración» $E_{12}=E_{21}$ del base fermiónico es una sola función física? ¿Qué implica $\\Psi_{21}=-\\Psi_{12}$?', hintIndex: 2 },
    ],
    commonMistakes: [
      'Dar el base de dos fermiones como $2E_1$: el estado $(1,1)$ es idénticamente cero — el base real es el degenerado $E_{12}=5E_1$ con una partícula en $n=2$.',
      'Contar $\\Psi_{21}$ y $\\Psi_{12}$ como dos estados distintos: son la misma función física con signo global ($\\Psi_{21}=-\\Psi_{12}$) — una sola configuración.',
      'Afirmar que la estadística «cambia las energías»: $E_{nn\'}=(n^2+n\'^2)E_1$ en todos los casos; lo que cambia es qué estados existen y los valores esperados.',
      'Invertir los signos del término de intercambio: bosones MÁS CERCA (−, atractiva), fermiones MÁS LEJOS (+, repulsiva).',
      'Perder el elemento de matriz correcto: el término de intercambio es $|\\langle\\psi_n|x|\\psi_{n\'}\\rangle|^2$ (con $x$, no $x^2$), y solo conecta niveles de paridad opuesta.',
      'Presentar la «fuerza de intercambio» como una interacción nueva en el Hamiltoniano: es un efecto de la simetría sobre valores esperados — no hay término extra alguno.',
    ],
    prerequisites: ['ch5-52'],
    ch2Connections: [
      { sectionId: '2.2', note: 'Todo el material de una partícula (ψn = √(2/L) sen(nπx/L), E_n = n²E₁) viene del pozo infinito de §2.2: este tema lo reutiliza tal cual y solo añade la simetrización.' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // §5.2 — ESPÍN⊗ESPACIO: SINGLETE, TRIPLETE Y EL ÁTOMO DE HELIO
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch5-54',
    sectionId: '5.2',
    order: 4,
    title: 'Espín y espacio: singlete, triplete y el átomo de helio',
    tagline: 'El electrón completo es Ψ(r)·χ(s): para que el TOTAL sea antisimétrico, el singlete (espín antisimétrico) se aparea con espacial simétrica y el triplete con espacial antisimétrica — la regla que decide el estado base del helio.',
    difficulty: 3,
    figure: 'spin-space',
    vignette:
      'La pregunta 3 cierra con esta regla: el estado de un electrón es $\\Psi(\\vec r)\\,\\chi(s)$ — **espacio por espín** — y para fermiones el producto total debe ser antisimétrico bajo intercambio. Hay dos maneras de lograrlo: espín antisimétrico (**singlete**) con espacial **simétrica**, o espín simétrico (**triplete**) con espacial **antisimétrica**. Esa disyuntiva gobierna el helio y el enlace covalente.\n\nEl helio es el primer átomo donde la antisimetría decide la estructura: el Hamiltoniano es «dos hidrógenos con $Z=2$ más la repulsión $V_{ee}$ — que causa todos los problemas» (el profesor lo proyectó del libro, p. 201, con $V_{ee}$ encerrado y anotado en rojo). Sin $V_{ee}$: base $\\psi_{100}(r_1)\\psi_{100}(r_2)$, simétrico ⇒ **singlete** con $E_0=8(-13.6)=-109$ eV; con la repulsión estimada $\\langle V_{ee}\\rangle\\approx+34$ eV queda $\\approx-75$ eV frente al experimental $-79$ eV. La pregunta típica del oral: «¿por qué el estado base del helio es singlete?»',
    setup: [
      'El estado COMPLETO de un electrón: función espacial por espín:',
      '$$\\Psi(\\vec r_1,\\vec r_2)\\,\\chi(s_1,s_2),$$',
      'donde la parte de espín vive en el espacio $\\uparrow/\\downarrow$ de cada partícula (el formalismo de §4.4).',
      'Los cuatro estados de espín de dos electrones (la construcción de §4.4.3 — ¡del capítulo 4!):',
      '$$\\chi_{11}=\\uparrow\\uparrow,\\quad \\chi_{10}=\\tfrac{1}{\\sqrt2}(\\uparrow\\downarrow+\\downarrow\\uparrow),\\quad \\chi_{1,-1}=\\downarrow\\downarrow,\\quad \\chi_{00}=\\tfrac{1}{\\sqrt2}(\\uparrow\\downarrow-\\downarrow\\uparrow).$$',
      'Los tres primeros ($s=1$, **TRIPLETE**) son simétricos bajo intercambio; $\\chi_{00}$ ($s=0$, **SINGLETE**) es antisimétrico.',
      'El requisito total para fermiones: el producto $\\Psi\\,\\chi$ debe ser **antisimétrico** bajo el intercambio completo de los dos electrones (posición Y espín).',
      'El átomo de helio ($Z=2$): el Hamiltoniano que el profesor escribió con anatomía etiquetada:',
      '$$\\hat{\\mathcal H}=\\left\\{-\\frac{\\hbar^2}{2m}\\nabla_1^2-\\frac{Ze^2}{4\\pi\\varepsilon_0r_1}\\right\\}+\\left\\{-\\frac{\\hbar^2}{2m}\\nabla_2^2-\\frac{Ze^2}{4\\pi\\varepsilon_0r_2}\\right\\}+\\frac{e^2}{4\\pi\\varepsilon_0|\\vec r_1-\\vec r_2|},$$',
      'con llaves «cinética del electrón 1/2», «$V_{en}$» (atracción electrón-núcleo) y «$V_{ee}$» (repulsión electrón-electrón) — este último término es el que «causa todos los problemas».',
    ],
    derivation: {
      intro:
        'Primero la regla espín⊗espacio (la construcción con los cuatro estados de espín y la contabilidad de simetrías), después el helio: el Hamiltoniano, el estado base espacial, su energía sin repulsión (−109 eV), la corrección con ⟨V_ee⟩ (+34 eV) y la comparación con el experimento (−79 eV). Cierra con parahelio/ortohelio.',
      steps: [
        {
          title: 'El electrón completo: Ψ(r)·χ(s)',
          text: 'Para describir completamente el estado de un electrón hacen falta DOS piezas: su distribución espacial $\\Psi(\\vec r_1,\\vec r_2)$ y su estado de espín $\\chi(s_1,s_2)$. El intercambio de «los electrones» intercambia AMBAS cosas a la vez (posiciones y espines). La función total de dos fermiones debe ser antisimétrica bajo ese intercambio completo — pero el producto $\\Psi\\cdot\\chi$ puede repartir el signo como quiera entre las dos piezas.',
        },
        {
          title: 'La contabilidad de simetrías',
          text: 'Un producto total antisimétrico solo se arma de dos maneras:\n$$\\underbrace{(\\text{espacial }+)}_{\\Psi_+}\\times\\underbrace{(\\text{espín }-)}_{\\chi_{00}}\\quad\\text{o}\\quad \\underbrace{(\\text{espacial }-)}_{\\Psi_-}\\times\\underbrace{(\\text{espín }+)}_{\\chi_{1m}}.$$\nEs pura álgebra de signos: $(+)(-)=-$ y $(-)(+)=-$; las combinaciones $(+)(+)$ y $(-)(-)$ serían simétricas — prohibidas para electrones. **Singlete ⇒ espacial simétrica; triplete ⇒ espacial antisimétrica.**',
        },
        {
          title: 'Los diagramas de ocupación',
          text: 'En niveles de energía con flechas de espín (el dibujo de la clase): **singlete** — dos electrones en el MISMO nivel $n$ con flechas opuestas $\\uparrow\\downarrow$ (la espacial simétrica $\\psi_n\\psi_n$ los deja cohabitar; la de espín compensa el signo). **Triplete** — los electrones en niveles distintos ($n$ y $n\'$) con flechas alineadas $\\uparrow\\uparrow$, $\\downarrow\\downarrow$ o $\\uparrow\\downarrow$ sobre niveles distintos (la espacial antisimétrica los mantiene separados).',
        },
        {
          title: 'El Hamiltoniano del helio, anatómico',
          text: 'Con $Z=2$ el Hamiltoniano son **dos hidrógenos de carga nuclear $2e$** más la repulsión:\n$$\\hat{\\mathcal H}=\\underbrace{\\left\\{\\hat H_\\text{hid}(Z\\!=\\!2)\\right\\}_1}_{\\text{electrón 1}}+\\underbrace{\\left\\{\\hat H_\\text{hid}(Z\\!=\\!2)\\right\\}_2}_{\\text{electrón 2}}+\\underbrace{\\frac{e^2}{4\\pi\\varepsilon_0|\\vec r_1-\\vec r_2|}}_{V_{ee}}.$$\nSi $V_{ee}$ no existiera, el problema se separaría en producto de hidrogenoides. «Es este último término el que causa todos los problemas» — el único que acopla $\\vec r_1$ con $\\vec r_2$.',
        },
        {
          title: 'Ignorar V_ee: el problema separado',
          text: 'Si simplemente ignoramos la repulsión, la ecuación se separa y las soluciones son productos de funciones hidrogenoides con $Z=2$: $\\psi_{nlm}(\\vec r_1)\\psi_{n\'l\'m\'}(\\vec r_2)$ — con el **radio de Bohr a la mitad** ($a_0/2$) y las **energías de Bohr cuadruplicadas** ($4\\times$). Las piezas son las del capítulo 4 con la carga cambiada.',
        },
        {
          title: 'El estado base espacial',
          text: 'El nivel más bajo de cada «hidrógeno $Z=2$» es el $1s$: el candidato a base es el producto\n$$\\psi_{100}(r)=\\sqrt{\\frac{Z^3}{\\pi a_0^3}}\\;e^{-Zr/a_0}\\ \\Rightarrow\\ \\Psi(\\vec r_1,\\vec r_2)=\\psi_{100}(r_1)\\psi_{100}(r_2)=\\frac{Z^3}{\\pi a_0^3}\\,e^{-Z(r_1+r_2)/a_0},$$\nque con $Z=2$ es $\\frac{8}{\\pi a_0^3}e^{-2(r_1+r_2)/a_0}$. Es **simétrico** bajo intercambio (ambos electrones en el MISMO orbital) — luego el espín tiene que ser el singlete.',
        },
        {
          title: 'La energía sin repulsión: −109 eV',
          text: 'Cada electrón en el $1s$ de un ion de carga $Z=2$ tiene $E=-13.6\\,\\frac{Z^2}{n^2}\\ \\text{eV}=-54.4$ eV. Los dos juntos:\n$$E_0=2\\times(-54.4\\ \\text{eV})=8(-13.6\\ \\text{eV})=-109\\ \\text{eV}.$$',
        },
        {
          title: 'La repulsión estimada: +34 eV',
          text: 'El término que ignoramos no es pequeño. Con la función base, el valor esperado de la repulsión es (Problema 5.10 del libro): $\\left\\langle\\frac{1}{|\\vec r_1-\\vec r_2|}\\right\\rangle=\\frac{5}{4a_0}$ — cinco cuartos del radio — y por tanto\n$$\\langle V_{ee}\\rangle=\\frac{e^2}{4\\pi\\varepsilon_0}\\,\\frac{5}{4a_0}=\\tfrac54(27.2\\ \\text{eV})\\approx+34\\ \\text{eV}.$$',
        },
        {
          title: 'La comparación con el experimento',
          text: 'Sumando la corrección: $E\\approx-109+34=-75$ eV. El valor experimental del base del helio es $-78.975$ eV (el libro lo redondea a $-79$ eV). «Not bad»: partimos de ignorar una interacción grande y quedamos a unos 4 eV — la repulsión real es algo menor que la estimada porque cada electrón **apantalla** al otro (los electrones también se evitan mutuamente, deformando la nube).',
        },
        {
          title: 'Excitados: parahelio y ortohelio',
          text: 'Los estados excitados tienen un electrón en $1s$ y otro en $n\\ge2$: $\\psi_{100}(\\vec r_1)\\psi_{nlm}(\\vec r_2)$. De ahí salen la combinación espacial **simétrica** (con singlete: **parahelio**) y la **antisimétrica** (con triplete: **ortohelio**). Como la espacial simétrica acerca a los electrones (tema anterior: fuerzas de intercambio), el parahelio sufre MÁS repulsión: sus niveles quedan algo MÁS ALTOS que los del ortohelio correspondiente — confirmado experimentalmente. El base solo existe como parahelio (singlete).',
        },
        {
          title: 'Moraleja: la antisimetría decide la estructura',
          text: 'El helio muestra el programa completo del capítulo 5 en un átomo: el Hamiltoniano many-body no se resuelve exacto, pero la **simetría** sí se impone con exactitud — el base es singlete con espacial simétrica porque esa combinación permite a ambos electrones ocupar el $1s$ (la configuración de menor energía espacial), y el espín compensa el signo. La antisimetría, que nació como una restricción formal, acaba decidiendo qué configuraciones existen y cuánta energía tienen.',
        },
      ],
    },
    keyResults: [
      { label: 'Electrón completo', latex: '\\Psi_\\text{total}(\\vec r_1,\\vec r_2,s_1,s_2)=\\Psi(\\vec r_1,\\vec r_2)\\,\\chi(s_1,s_2)' },
      { label: 'Regla espín⊗espacio', latex: '\\text{singlete }\\Rightarrow\\ \\Psi\\ \\text{simétrica},\\qquad \\text{triplete }\\Rightarrow\\ \\Psi\\ \\text{antisimétrica}', note: 'El producto total debe quedar antisimétrico para fermiones.' },
      { label: 'Los cuatro estados de espín', latex: '\\chi_{11},\\ \\chi_{10},\\ \\chi_{1,-1}\\ \\text{(triplete, simétricos)},\\qquad \\chi_{00}\\ \\text{(singlete, antisimétrico)}' },
      { label: 'Hamiltoniano del helio', latex: '\\hat{\\mathcal H}=\\{\\hat H_\\text{hid}(Z=2)\\}_1+\\{\\hat H_\\text{hid}(Z=2)\\}_2+\\frac{e^2}{4\\pi\\varepsilon_0|\\vec r_1-\\vec r_2|}', note: 'V_ee «causa todos los problemas»: es el único término que acopla r₁ con r₂.' },
      { label: 'Base sin repulsión', latex: '\\Psi_0=\\psi_{100}(r_1)\\psi_{100}(r_2)=\\frac{8}{\\pi a_0^3}\\,e^{-2(r_1+r_2)/a_0}', note: 'Simétrico ⇒ singlete (espines opuestos).' },
      { label: 'Energías del helio', latex: 'E_0=8(-13.6\\ \\text{eV})=-109\\ \\text{eV};\\quad \\langle V_{ee}\\rangle\\approx+34\\ \\text{eV}\\ \\Rightarrow\\ E\\approx-75\\ \\text{eV}', note: 'Experimental: −78.975 eV. ⟨1/|r₁−r₂|⟩ = 5/4a₀.' },
    ],
    hints: [
      {
        id: 'h54-1',
        kind: 'reconocimiento',
        title: '¿Cuándo cae la regla espín⊗espacio?',
        text: 'Señales: «dos electrones», «singlete/triplete con qué espacial», «helio», «parahelio/ortohelio», «enlace covalente», o cualquier enunciado que combine la antisimetría de fermiones con estados de espín. Si el problema da espines y pide la espacial (o al revés), este tema es la bisagra.',
        application: {
          steps: [
            { title: 'Clasifica la pregunta', text: '¿(i) la regla de emparejamiento (este tema)? ¿(ii) construir los cuatro estados de espín (cap. 4, §4.4.3)? ¿(iii) el helio y sus energías (aquí)? ¿(iv) el contraste para/orto? Cada una tiene su peldaño.' },
            { title: 'Mira qué te dan', text: '¿Te dan la espacial y preguntan el espín? O ¿te dan el espín y piden simetría espacial? En ambos casos el producto debe dar antisimétrico total — la tabla de signos de dos entradas.' },
            { title: 'Detecta el helio', text: '«$Z=2$», «dos electrones con el núcleo», «$V_{ee}$» — el átomo estrella de §5.2.1. Sus números: $-109$ eV, $+34$ eV, $-75$ eV, $-79$ eV.' },
          ],
        },
      },
      {
        id: 'h54-2',
        kind: 'planteamiento',
        title: 'La tabla de signos que hay que recitar',
        text: 'La regla completa en una línea: **antisimétrico total = (espacial +)·(espín −) o (espacial −)·(espín +)**. Singlete = espín − (con espacial +); triplete = espín + (con espacial −). Las otras dos combinaciones darían total + — prohibidas para electrones.',
        application: {
          intro: 'La contabilidad, en el orden del oral:',
          steps: [
            { title: 'Escribe el producto total', text: '«El estado completo es $\\Psi(\\vec r_1,\\vec r_2)\\chi(s_1,s_2)$; al intercambiar los electrones se intercambian AMBAS piezas».' },
            { title: 'Exige el signo total', text: '«Para fermiones el total debe dar $-1$ bajo intercambio: $(\\pm1)\\times(\\pm1)=-1$ solo con signos opuestos».' },
            { title: 'Recita los dos casos', text: '«Singlete: espín antisimétrico con espacial simétrica — dos electrones en el MISMO nivel con ↑↓. Triplete: espín simétrico con espacial antisimétrica — niveles distintos con ↑↑».' },
            { title: 'Cierra con el helio', text: '«Por eso el base del helio es singlete: la espacial simétrica $\\psi_{100}\\psi_{100}$ minimiza la energía espacial, y el espín compensa el signo». Ese cierre es la respuesta completa al oral.' },
          ],
        },
      },
      {
        id: 'h54-3',
        kind: 'planteamiento',
        title: 'Los cuatro estados de espín, desde el capítulo 4',
        text: 'No se derivan aquí: se HEREDAN de §4.4.3 (suma de dos espines ½). Triplete: $\\chi_{11}=\\uparrow\\uparrow$, $\\chi_{10}=\\tfrac{1}{\\sqrt2}(\\uparrow\\downarrow+\\downarrow\\uparrow)$, $\\chi_{1,-1}=\\downarrow\\downarrow$ — simétricos. Singlete: $\\chi_{00}=\\tfrac{1}{\\sqrt2}(\\uparrow\\downarrow-\\downarrow\\uparrow)$ — antisimétrico. Bajo intercambio: los tres primeros quedan idénticos, el singlete cambia de signo.',
        application: {
          steps: [
            { title: 'Verifica la simetría con la sustitución', text: 'Intercambia $1\\leftrightarrow2$ en $\\chi_{10}$: $\\uparrow\\downarrow+\\downarrow\\uparrow$ queda igual (simétrico) ✓. En $\\chi_{00}$: $\\uparrow\\downarrow-\\downarrow\\uparrow$ cambia de signo (antisimétrico) ✓. Dos segundos con lápiz y la tabla es tuya.' },
            { title: 'Recuerda de dónde salen', text: 'Son el resultado de sumar $\\tfrac12\\oplus\\tfrac12$: el triángulo da $s=1$ (tres estados) y $s=0$ (uno) — $4=3+1$. El tema «suma de momentos angulares» del cap. 4 los construyó con la escalera.' },
            { title: 'Conecta con las flechas de nivel', text: 'Los diagramas de la clase: singlete = ↑↓ en el MISMO nivel; triplete = ↑↑, ↓↓ o ↑↓ en niveles DISTINTOS. El dibujo de flechas es el idioma rápido del oral.' },
          ],
        },
      },
      {
        id: 'h54-4',
        kind: 'tecnica',
        title: 'El helio: montar el Hamiltoniano con anatomía',
        text: 'Escribir $\\hat{\\mathcal H}$ del helio con las llaves del pizarrón (cinética 1, $V_{en}$ 1, cinética 2, $V_{en}$ 2, $V_{ee}$) muestra que son DOS hidrógenos de $Z=2$ más un término de acople. Reorganízalo así: $\\{\\dots\\}_1+\\{\\dots\\}_2+V_{ee}$ — cada bloque es el Hamiltoniano hidrogenoide del cap. 4.',
        application: {
          steps: [
            { title: 'Escribe los dos bloques hidrogenoides', text: 'Cada bloque: $-\\frac{\\hbar^2}{2m}\\nabla_i^2-\\frac{Ze^2}{4\\pi\\varepsilon_0r_i}$ con $Z=2$. Sus autoestados son los $\\psi_{nlm}$ del capítulo 4 con $a_0\\to a_0/Z=a_0/2$ y $E_n\\to Z^2E_n=4E_n$.' },
            { title: 'Añade V_ee y di qué rompe', text: '$\\frac{e^2}{4\\pi\\varepsilon_0|\\vec r_1-\\vec r_2|}$ es el ÚNICO término que mezcla las coordenadas de ambos: sin él, separa en productos; con él, no. «Causa todos los problemas».' },
            { title: 'Identifica la estrategia', text: '«Ignoro $V_{ee}$ para la función de onda, y la recupero como corrección $\\langle V_{ee}\\rangle$»: el esquema de estimación que produce $-109\\to-75$ eV. Perturbación primitiva, espíritu del capítulo 6.' },
          ],
        },
      },
      {
        id: 'h54-5',
        kind: 'tecnica',
        title: 'La cadena de energías: −109 → +34 → −75 vs −79',
        text: 'Los cuatro números del helio en orden: **(1)** sin repulsión, $E_0=8(-13.6)=-109$ eV (dos electrones en el $1s$ de un ion $Z=2$: $-13.6Z^2$ cada uno); **(2)** la repulsión estimada $\\langle V_{ee}\\rangle=\\tfrac54\\times27.2\\approx+34$ eV (con $\\langle1/|r_1-r_2|\\rangle=5/4a_0$); **(3)** corregido: $\\approx-75$ eV; **(4)** experimental: $-78.975$ eV.',
        application: {
          steps: [
            { title: 'Chequea el 8 del −109', text: '¿De dónde sale el 8? $2\\times Z^2=2\\times4=8$: dos electrones, cada uno con la energía de Bohr $-13.6$ escalada por $Z^2=4$. Escribir $8(-13.6\\ \\text{eV})$ en el pizarrón muestra de dónde viene cada factor.' },
            { title: 'Chequea el 27.2', text: '$\\frac{e^2}{4\\pi\\varepsilon_0a_0}=27.2$ eV — el hartree de la unidad atómica (dos veces 13.6). Con $\\frac54$ de eso: $34$ eV. Saber estos dos números de memoria cierra el cálculo en el oral.' },
            { title: 'Explica la discrepancia', text: '«$-75$ vs $-79$: quedamos a unos 4 eV porque la función base que usamos no está deformada por la repulsión — el apantallamiento real reduce $\\langle V_{ee}\\rangle$». La honestidad del alcance suma.' },
            { title: 'No confundas con la pregunta del helio', text: '¿El helio base es singlete o triplete? **SINGLETE** — la espacial simétrica $\\psi_{100}\\psi_{100}$ (ambos en 1s) es la de menor energía espacial, y el espín debe compensar el signo. El triplete exigiría espacial antisimétrica: un electrón fuera del 1s — mucho más caro.' },
          ],
        },
      },
      {
        id: 'h54-6',
        kind: 'tecnica',
        title: 'El 5/4a₀ de la repulsión (el truco del problema 5.10)',
        text: 'El valor $\\left\\langle\\frac{1}{|\\vec r_1-\\vec r_2|}\\right\\rangle=\\frac{5}{4a_0}$ se calcula integrando primero $d^3\\vec r_2$ en esféricas con el eje polar a lo largo de $\\vec r_1$ (el hint del libro): la integral angular es inmediata y la radial se parte en dos tramos ($0\\to r_1$ y $r_1\\to\\infty$, con la raíz POSITIVA).',
        application: {
          steps: [
            { title: 'Monta la integral angular', text: 'Con el eje sobre $\\vec r_1$: $|\\vec r_1-\\vec r_2|=\\sqrt{r_1^2+r_2^2-2r_1r_2\\cos\\theta}$ y $\\int\\frac{\\sin\\theta\\,d\\theta\\,d\\varphi}{|\\vec r_1-\\vec r_2|}=\\frac{2\\pi}{r_1r_2}\\left(|r_1+r_2|-|r_1-r_2|\\right)$ — la integral de $1/|\\vec R|$ sobre ángulos.' },
            { title: 'Parte la integral radial', text: 'El $|r_1-r_2|$ obliga a partir $r_2$: de $0$ a $r_1$ ($|r_1-r_2|=r_1-r_2$) y de $r_1$ a $\\infty$ ($=r_2-r_1$). Con los exponentes $e^{-4r_2/a_0}$ de la función base, todo es gamma-functions elementales.' },
            { title: 'Recoge el 5/4', text: 'El resultado limpio: $\\frac{5}{4a_0}$ — «cinco cuartos del radio de Bohr». Un número bonito y memorable: al oral se presenta redondo.' },
          ],
        },
      },
      {
        id: 'h54-7',
        kind: 'interpretacion',
        title: 'Parahelio vs ortohelio: la firma de las fuerzas de intercambio',
        text: 'Los estados excitados vienen en las dos simetrías: parahelio (espacial simétrica + singlete) y ortohelio (espacial antisimétrica + triplete). La espacial simétrica AMENTA la probabilidad de encontrar electrones cerca — el parahelio sufre más repulsión y sus niveles quedan más ALTO que los del ortohelio correspondiente. Es el tema anterior (fuerzas de intercambio) medido en un átomo real.',
        application: {
          steps: [
            { title: 'Recuerda quién es quién', text: 'Para = singlete (espacial +, espín −); Orto = triplete (espacial −, espín +). El base solo puede ser Para (ambos electrones en 1s exigen espacial simétrica).' },
            { title: 'Predice el orden de energías', text: 'Espacial simétrica ⇒ electrones más cerca ⇒ $\\langle V_{ee}\\rangle$ mayor ⇒ parahelio MÁS ALTO que el ortohelio gemelo. Es exactamente la «atracción/repulsión» de intercambio del pozo, ahora con la repulsión coulombiana real.' },
            { title: 'Conecta con el puente de la clase', text: 'El profesor cerró con el diagrama XPS de un sólido (nivel de vacío, $\\varepsilon_F$, el $1s$) — la antesala del gas de electrones de §5.3: los niveles ocupados con ↑↓ y el nivel de Fermi que llenaremos en el tema siguiente.' },
          ],
        },
      },
      {
        id: 'h54-8',
        kind: 'interpretacion',
        title: '¿Por qué el base del helio ES singlete? (la pregunta-modelo)',
        text: 'La respuesta en tres frases, lista para el oral: «La energía mínima espacial pone ambos electrones en el $1s$ — la espacial es simétrica. Para fermiones el total debe ser antisimétrico, así que el espín compensa: singlete con espines opuestos. El triplete exigiría espacial antisimétrica, con un electrón fuera del $1s$ — muchísimo más caro».',
        application: {
          steps: [
            { title: 'Primero la energía, después el signo', text: 'El orden de los argumentos importa: la espacial la fija minimizar la energía (¿qué orbital ocupa?); la simetría del espín se deduce después, compensando el signo. Invertir el orden confunde al examinador.' },
            { title: 'Verifica con el conteo', text: 'El $1s$ admite DOS electrones (↑ y ↓): exactamente «dos por nivel» de Pauli. El helio base es el nivel $1s$ LLENO — y de ahí que el litio (Z=3) tenga que abrir el $2s$: la tabla periódica entera es esta historia repetida.' },
            { title: 'Anticipa la extensión', text: 'Si el oral sigue: «¿y con tres electrones?» — el tercero ya no cabe en el espacial antisimétrico del 1s: la estructura de capas ($1s^22s$) es Pauli escribiendo la química.' },
          ],
        },
      },
      {
        id: 'h54-9',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de cerrar: $a_0\\to a_0/Z=a_0/2$ y $E\\to Z^2E$ en cada bloque hidrogenoide ✓; $2\\times(-13.6)\\times4=-108.8\\approx-109$ eV ✓; $\\frac54\\times27.2=34$ eV ✓; $-109+34=-75$ vs $-79$ experimental (signo correcto: la repulsión SUBE la energía, la hace MENOS negativa) ✓; y el base es singlete, no triplete ✓.',
        application: {
          steps: [
            { title: 'Test del signo de la corrección', text: 'La repulsión es positiva ⇒ debe subir $E$ hacia arriba (menos negativo): $-109\\to-75$. Si tu corrección hiciera el número MÁS negativo, invertiste un signo en $\\langle V_{ee}\\rangle$.' },
            { title: 'Test del Z en el exponente', text: 'En $\\psi_{100}=\\sqrt{\\frac{Z^3}{\\pi a_0^3}}e^{-Zr/a_0}$ el exponente lleva $Z$: con $Z=2$, $e^{-2(r_1+r_2)/a_0}$. Un exponente sin $Z$ es la errata clásica (hubo que corregirla hasta en la transcripción de la clase).' },
            { title: 'Test de simetría del base', text: 'Intercambia $r_1\\leftrightarrow r_2$ en $\\Psi_0$: la función es idéntica (simétrica) ⇒ espín singlete. Dos segundos, y confirma el emparejamiento.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e54-1', q: 'Enuncie la regla espín⊗espacio: ¿qué parte de espín acompaña a una espacial simétrica y cuál a una antisimétrica, y por qué?', hintIndex: 1 },
      { id: 'e54-2', q: 'Escriba el Hamiltoniano del helio con $Z=2$ (con $V_{en}$ y $V_{ee}$ etiquetados) y explique qué término impide la separación exacta.', hintIndex: 3 },
      { id: 'e54-3', q: '¿Por qué el estado base del helio es singlete con parte espacial simétrica? Construya $\\Psi_0$ y dé su energía ignorando la repulsión.', hintIndex: 7 },
      { id: 'e54-4', q: 'Estime la corrección por repulsión electrón-electrón del base del helio ($\\langle V_{ee}\\rangle\\approx+34$ eV) y compare con el valor experimental.', hintIndex: 4 },
      { id: 'e54-5', q: '¿Qué son el parahelio y el ortohelio? Prediga cuál de los dos tiene niveles más altos y por qué.', hintIndex: 6 },
      { id: 'e54-6', q: 'Escriba los cuatro estados de espín de dos electrones y clasifique su simetría bajo intercambio (triplete/singlete).', hintIndex: 2 },
    ],
    commonMistakes: [
      'Emparejar el singlete con espacial antisimétrica: es al revés — singlete (espín −) ⇒ espacial SIMÉTRICA; triplete (espín +) ⇒ espacial ANTISIMÉTRICA. La tabla de signos del producto total no admite las otras combinaciones.',
      'Olvidar que el intercambio total incluye espín Y posición: la antisimetría exigida es del producto completo $\\Psi(\\vec r)\\chi(s)$, no de cada pieza por separado.',
      'Escribir $\\psi_{100}$ sin el $Z$ en el exponente: es $e^{-Zr/a_0}$ (con $Z=2$: $e^{-2r/a_0}$) — el error aparece hasta en las transcripciones de la clase.',
      'Esperar que la corrección por repulsión haga la energía MÁS negativa: la repulsión es positiva, sube $E$: de $-109$ a $\\approx-75$ eV (el experimento: $-79$).',
      'Dar el −109 eV como «la energía del helio»: es el valor SIN repulsión (dos hidrogenoides $Z=2$); el helio real vale $-79$ eV y la diferencia ES la repulsión.',
      'Confundir la notación del singlete: $\\chi_{00}$ (o $|0\\,0\\rangle$) — no «$|100\\rangle$» (errata de transcripción de la clase) ni el orbital $1s$.',
    ],
    prerequisites: ['ch5-53', 'ch4-44', 'ch4-47'],
    ch2Connections: [],
  },
]
