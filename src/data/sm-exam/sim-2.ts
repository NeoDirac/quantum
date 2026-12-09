// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO DE EXAMEN FINAL · SIM 2 — «Ensambles y las tres estadísticas»
// ════════════════════════════════════════════════════════════════════════════
// Alcance: Notas 16, 17, 18, 18a y 19 (U3 completa): el ensemble canónico y la
// distribución de Boltzmann, el gran canónico y Ξ, las estadísticas MB/BE/FD
// y las funciones de partición moleculares.
//
// P1 · Dos estados en el canónico: Q = q^N, U = −∂lnQ/∂β, C_V (Notas 16, 18a)
// P2 · Gran canónico del gas clásico: Ξ = e^{zq}, pV = NkT, μ = kT ln(nλ³) (17–19)
// P3 · Tres maneras de contar tres partículas: 27/10/1 y las Ξ (Nota 18)
// P4 · De la caja al C_V del N₂: q_trans, q_rot, equipartición (18a, 19)
//
// Preguntas NUEVAS, calibradas con el estilo documentado del profesor
// (EVAL_STYLE/EVAL_MIDTERM/HW4: derivaciones «show that» desde el ensemble,
// una estimación numérica realista, justificación conceptual). Dos literales
// cierran hilos que el propio curso dejó abiertos (la Ξ^MB a medio escribir
// de la Nota 18 y el puente tabla→producto de las mismas notas).
// ════════════════════════════════════════════════════════════════════════════

import type { SmMockExam } from './types'

export const SIM_2: SmMockExam = {
  id: 'sim-2',
  label: 'Simulacro 2 · Ensambles',
  subtitle: 'Los tres ensambles y las estadísticas de Maxwell–Boltzmann, Bose–Einstein y Fermi–Dirac',
  scope:
    'Unidad 3 completa · Notas 16, 17, 18, 18a y 19 · ensemble canónico y distribución de Boltzmann, ensemble gran canónico y Ξ, las tres estadísticas y las funciones de partición moleculares',
  focus: [
    'El ensemble canónico: factorización de Q y las recetas U = −∂lnQ/∂β y P = kT∂lnQ/∂V (Notas 16 y 18a).',
    'El ensemble gran canónico: Ξ, promedios como derivadas de ln Ξ y pV = kT ln Ξ (Nota 17).',
    'Las tres estadísticas: conteos MB/BE/FD, pesos g{n_k} y funciones de partición gran canónicas (Nota 18).',
    'Funciones de partición moleculares: q_trans, q_rot, factorización por grados de libertad y equipartición (Notas 18a y 19).',
    'El límite clásico: nλ_T³ ≪ 1, fugacidad y potencial químico negativo del gas ideal (Notas 18a y 19).',
  ],
  suggestedMinutes: 90,
  points: 20,
  instructions: [
    'Cuatro problemas por 5 puntos cada uno, para un total de 20 puntos en 90 minutos (los tiempos por problema son solo sugeridos).',
    'Declare siempre desde qué ensemble parte (microcanónico, canónico o gran canónico) antes de escribir la función de partición: la ruta es parte de la respuesta.',
    'Muestre el procedimiento completo: se evalúa la derivación desde el ensemble correcto, no la fórmula final.',
    'Se aceptan respuestas en función de las constantes dadas (k, h, N_A, R, masas, momentos de inercia, temperaturas).',
    'Toda aproximación (serie geométrica, serie exponencial, suma reemplazada por integral, límite clásico) debe declararse con su condición de validez.',
    'Los literales están encadenados: si no resuelve uno, use su resultado para continuar; revise al final normalizaciones y límites (T → 0, T → ∞, x → 0).',
  ],
  problems: [
    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 1 · Dos estados en el ensemble canónico
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p1',
      number: 1,
      points: 5,
      themeLabel: 'Ensemble canónico',
      title: 'Centros de dos estados en el ensemble canónico',
      statement:
        'Un sólido diluido contiene $N$ centros magnéticos distinguibles y no interactuantes. Cada centro tiene dos estados: $\\sigma=+1$ con energía $-\\varepsilon$ y $\\sigma=-1$ con energía $+\\varepsilon$, con $\\varepsilon>0$ (el estado $\\sigma=+1$ es el de menor energía). El sistema está en contacto térmico con un reservorio a temperatura $T$; se define $\\beta=1/kT$.',
      minutes: 20,
      literals: [
        {
          id: 'a',
          prompt:
            'Escriba la función de partición $q$ de UN centro y demuestre que la del sistema es $Q_{N}=[2\\cosh(\\beta\\varepsilon)]^{N}$, mostrando explícitamente por qué la suma sobre los estados del sistema se factoriza en un producto de sumas de un centro.',
          expected:
            '$q=e^{\\beta\\varepsilon}+e^{-\\beta\\varepsilon}=2\\cosh(\\beta\\varepsilon)$ y $Q_{N}=q^{N}=[2\\cosh(\\beta\\varepsilon)]^{N}$',
          criteria: [
            'Se escribe el estado de cada centro con su energía (σ = ±1, energías ∓ε) y la energía total como suma E = −εΣσᵢ.',
            'La exponencial de una suma se convierte en producto de exponenciales y las sumas se reparten: Σ_{σ₁}···Σ_{σ_N} Πᵢ = Πᵢ Σ_σ.',
            'La factorización se justifica por distinguibilidad e independencia (los centros ocupan sitios distintos del sólido).',
            'El resultado se reconoce como 2cosh(βε), con el estado de menor energía aportando e^{+βε}.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La función de partición de un sistema de $N$ centros independientes de dos estados, reducida a la de un solo centro por factorización.',
            },
            {
              kind: 'knowledge',
              text: 'La definición canónica $Q=\\sum_{j}e^{-\\beta E_{j}}$ (Notas 16 y 18a); la factorización $Q=q_{a}q_{b}\\cdots=q^{N}$ para partículas independientes y distinguibles (Notas 18 y 19); la identidad $e^{x}+e^{-x}=2\\cosh x$.',
            },
            {
              kind: 'approach',
              text: 'Escribir la energía total como suma de términos de un centro; partir la exponencial en producto; repartir las sumas; reconocer el coseno hiperbólico.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Los estados del sistema.** Un microestado del sistema es la lista $\\{\\sigma_{1},\\ldots,\\sigma_{N}\\}$ con cada $\\sigma_{i}=\\pm1$. Su energía es aditiva porque los centros no interactúan:\n$$E(\\{\\sigma_{i}\\})=-\\varepsilon\\sum_{i=1}^{N}\\sigma_{i}=\\sum_{i=1}^{N}(-\\varepsilon\\,\\sigma_{i}).$$\nCada centro aporta su energía propia: $-\\varepsilon\\sigma_{i}=\\mp\\varepsilon$.\n**Paso 2 — La función de partición del sistema.**\n$$Q_{N}=\\sum_{\\sigma_{1}=\\pm1}\\cdots\\sum_{\\sigma_{N}=\\pm1}\\exp\\!\\left[-\\beta\\sum_{i=1}^{N}(-\\varepsilon\\sigma_{i})\\right].$$\n**Paso 3 — Partir la exponencial.** La exponencial de una suma es el producto de exponenciales:\n$$\\exp\\!\\left[\\beta\\varepsilon\\sum_{i}\\sigma_{i}\\right]=\\prod_{i=1}^{N}e^{\\beta\\varepsilon\\sigma_{i}}.$$\n**Paso 4 — Repartir las sumas.** El producto de factores (uno por centro) permite que cada suma se aplique a su propio factor: sumar sobre $\\sigma_{1}$ solo toca el factor $e^{\\beta\\varepsilon\\sigma_{1}}$, y así sucesivamente:\n$$Q_{N}=\\prod_{i=1}^{N}\\left(\\sum_{\\sigma_{i}=\\pm1}e^{\\beta\\varepsilon\\sigma_{i}}\\right)=\\left(e^{\\beta\\varepsilon}+e^{-\\beta\\varepsilon}\\right)^{N}.$$\nLa legalidad del paso exige dos condiciones juntas: los centros son **independientes** (la energía es suma de términos de un centro) y **distinguibles** (los sitios del sólido los etiquetan; Notas 18 y 19: «independent and distinguishable»).\n**Paso 5 — El coseno hiperbólico.** $q=e^{\\beta\\varepsilon}+e^{-\\beta\\varepsilon}=2\\cosh(\\beta\\varepsilon)$, así que\n$$Q_{N}=q^{N}=[2\\cosh(\\beta\\varepsilon)]^{N}.$$\nEl término dominante a baja temperatura es $e^{+\\beta\\varepsilon}$ (el estado $\\sigma=+1$, de menor energía): por eso $Q\\to e^{N\\beta\\varepsilon}=e^{-\\beta(-N\\varepsilon)}$ cuando $T\\to0$, con la energía del suelo $-N\\varepsilon$.',
            },
            {
              kind: 'justification',
              text: 'La factorización del Paso 4 es el teorema distributivo aplicado a sumas finitas: $(\\sum a)(\\sum b)=\\sum_{a,b}a\\cdot b$, iterado $N$ veces; ningún límite ni aproximación está involucrado. La exigencia de distinguibilidad es física: si los centros fueran idénticos e indistinguibles habría que dividir entre $N!$ (régimen de Boltzmann) o usar las estadísticas cuánticas — el problema 3 lo hace. El control de bajo $\\beta\\to\\infty$ del Paso 5 verifica que el estado fundamental está correcto: $Q$ debe crecer como $e^{+N\\beta\\varepsilon}$ porque la energía del suelo es $-N\\varepsilon$.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,q=2\\cosh(\\beta\\varepsilon),\\qquad Q_{N}=[2\\cosh(\\beta\\varepsilon)]^{N}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'La distinción con el problema 1 del Simulacro 1 es el ensemble: allí los microestados eran equiprobables a priori (sistema aislado, tabla combinatoria); aquí el contacto térmico con el reservorio a $T$ pondera cada microestado por $e^{-\\beta E}$, y toda la pregunta cambia de «¿cuántos?» a «¿cuánto pesa cada uno?». El costo de ese cambio es mínimo (una suma de dos términos) y la ganancia enorme: $Q$ entrega toda la termodinámica, como muestran los literales siguientes.',
            },
          ],
          links: [
            { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que la energía media del sistema es $\\langle U\\rangle=-N\\varepsilon\\tanh(\\beta\\varepsilon)$, usando la receta canónica $\\langle U\\rangle=-\\left(\\partial\\ln Q/\\partial\\beta\\right)_{N,V}$, y verifique los límites $T\\to0$ y $T\\to\\infty$.',
          usesFrom: 'la $Q_{N}=[2\\cosh(\\beta\\varepsilon)]^{N}$ del literal (a)',
          expected:
            '$\\ln Q_{N}=N\\ln[2\\cosh(\\beta\\varepsilon)]$ y $\\langle U\\rangle=-N\\varepsilon\\tanh(\\beta\\varepsilon)$; límites: $-N\\varepsilon$ y $0$',
          criteria: [
            'Se aplica ln a Q antes de derivar (la potencia N baja como factor).',
            'La derivada de ln cosh produce ε tanh(βε) — con la regla de la cadena respecto de β.',
            'Los límites se evalúan con tanh(βε) → 1 (T → 0) y tanh(βε) → βε (T → ∞).',
            'Se interpreta U = −Nε⟨σ⟩: tanh(βε) es la magnetización relativa media por centro.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La energía media del sistema de dos estados desde la función de partición, con sus dos límites físicos.',
            },
            {
              kind: 'knowledge',
              text: 'La receta canónica $\\langle U\\rangle=-\\partial\\ln Q/\\partial\\beta$ (Notas 16, 18a y 19); las derivadas de las funciones hiperbólicas; el significado de $\\tanh$ como diferencia de poblaciones relativas.',
            },
            {
              kind: 'approach',
              text: 'Tomar logaritmo de $Q_{N}$ (la potencia $N$ baja), derivar respecto de $\\beta$ con la regla de la cadena, y evaluar los límites con el comportamiento de $\\tanh$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El logaritmo.**\n$$\\ln Q_{N}=N\\ln\\left[2\\cosh(\\beta\\varepsilon)\\right].$$\n**Paso 2 — Derivar respecto de β.** Con $\\frac{d}{dx}\\cosh x=\\sinh x$ y la regla de la cadena ($x=\\beta\\varepsilon$, $dx/d\\beta=\\varepsilon$):\n$$\\frac{\\partial\\ln Q_{N}}{\\partial\\beta}=N\\,\\frac{2\\varepsilon\\sinh(\\beta\\varepsilon)}{2\\cosh(\\beta\\varepsilon)}=N\\varepsilon\\tanh(\\beta\\varepsilon).$$\n**Paso 3 — La energía media.**\n$$\\langle U\\rangle=-\\frac{\\partial\\ln Q_{N}}{\\partial\\beta}=-N\\varepsilon\\tanh(\\beta\\varepsilon).$$\n**Paso 4 — El límite T → 0 (β → ∞).** $\\tanh(\\beta\\varepsilon)\\to1$, así que $\\langle U\\rangle\\to-N\\varepsilon$: todos los centros en el estado $\\sigma=+1$ (suelo). Correcto.\n**Paso 5 — El límite T → ∞ (β → 0).** $\\tanh(\\beta\\varepsilon)\\approx\\beta\\varepsilon$, así que $\\langle U\\rangle\\to-N\\beta\\varepsilon^{2}\\to0$: los dos estados se pueblan por igual y las energías se compensan. Correcto: energía acotada, media que tiende al punto medio entre $-N\\varepsilon$ y $+N\\varepsilon$.\n**Paso 6 — Lectura física de tanh.** Como $\\langle U\\rangle=-\\varepsilon\\langle\\textstyle\\sum_i\\sigma_{i}\\rangle$, el resultado dice $\\langle\\sigma\\rangle=\\tanh(\\beta\\varepsilon)$: la tangente hiperbólica ES la polarización neta (diferencia relativa de poblaciones), que va de 1 (todo alineado) a 0 (desordenado).',
            },
            {
              kind: 'justification',
              text: 'La receta $\\langle U\\rangle=-\\partial\\ln Q/\\partial\\beta$ es la identidad canónica de las Notas 16 y 18a (equivale a $\\langle U\\rangle=kT^{2}\\partial\\ln Q/\\partial T$ tras el cambio $\\beta=1/kT$). Los dos límites son controles independientes de consistencia: un resultado que no saturara en $-N\\varepsilon$ a temperatura nula tendría mal el signo o el factor $N$; uno que no tendiera a 0 con $T$ infinita delataría poblaciones asimétricas sin justificación.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\langle U\\rangle=-N\\varepsilon\\tanh(\\beta\\varepsilon),\\qquad\\langle\\sigma\\rangle=\\tanh(\\beta\\varepsilon)\\,}$$\ncon $\\langle U\\rangle\\to-N\\varepsilon$ ($T\\to0$) y $\\langle U\\rangle\\to0$ ($T\\to\\infty$).',
            },
            {
              kind: 'interpretation',
              text: 'Este es el ejemplo del protón en campo (Example 17-1 del material de la Nota 18a) en versión de $N$ centros: la misma estructura $\\cosh/\\tanh$ que aparecerá en el paramagnetismo (Nota 28). La energía no es $-N\\varepsilon$ «más un poquito»: a temperatura ambiente la polarización suele ser diminuta, y el literal (d) lo cuantifica con números reales.',
            },
          ],
          links: [
            { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
          ],
        },
        {
          id: 'c',
          prompt:
            'Demuestre que la capacidad calorífica es\n$$C_{V}=Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2}\\frac{1}{\\cosh^{2}(\\beta\\varepsilon)},$$\ny obtenga sus límites de alta y de baja temperatura, $C_{V}\\to Nk(\\varepsilon/kT)^{2}$ para $\\varepsilon\\ll kT$ y $C_{V}\\to0$ (de forma exponencial) para $T\\to0$. Indique a qué temperatura aproximada (en unidades de $\\varepsilon/k$) se alcanza el máximo.',
          usesFrom: 'la $\\langle U\\rangle=-N\\varepsilon\\tanh(\\beta\\varepsilon)$ del literal (b)',
          expected:
            '$C_{V}=Nk(\\varepsilon/kT)^{2}/\\cosh^{2}(\\beta\\varepsilon)$; alta T: $Nk(\\varepsilon/kT)^{2}$; baja T: $4Nk(\\varepsilon/kT)^{2}e^{-2\\varepsilon/kT}$; máximo en $\\varepsilon/kT\\approx1.2$',
          criteria: [
            'La derivada respecto de T usa la cadena con dβ/dT = −1/kT² = −β/T.',
            'El factor 1/cosh²(βε) aparece al derivar tanh (sin perder signos).',
            'El límite de alta T usa 1/cosh²(βε) → 1 y deja (ε/kT)² explícito.',
            'El límite de baja T usa 1/cosh²(βε) ≈ 4e^{−2βε} y muestra el congelamiento exponencial (tercera ley).',
            'Se ubica el máximo (pico de Schottky) resolviendo o estimando tanh(βε)·βε ≈ 1, en ε/kT ≈ 1.2.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La capacidad calorífica del sistema de dos estados con su doble límite y su pico intermedio (la anomalía de Schottky).',
            },
            {
              kind: 'knowledge',
              text: 'La definición $C_{V}=\\left(\\partial\\langle U\\rangle/\\partial T\\right)_{N,V}$ (Nota 18a); la derivada $\\frac{d}{dx}\\tanh x=1/\\cosh^{2}x$; el cambio de variable $\\beta=1/kT$ con $d\\beta/dT=-1/kT^{2}$; la tercera ley como $C_{V}\\to0$.',
            },
            {
              kind: 'approach',
              text: 'Derivar la energía media respecto de $T$ a través de $\\beta$ (regla de la cadena); simplificar hasta la forma $Nk(\\varepsilon/kT)^{2}/\\cosh^{2}(\\beta\\varepsilon)$; expandir los dos límites.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — La cadena de derivación.** $\\langle U\\rangle=-N\\varepsilon\\tanh(\\beta\\varepsilon)$ con $\\beta=\\beta(T)=1/kT$:\n$$C_{V}=\\frac{\\partial\\langle U\\rangle}{\\partial T}=\\frac{d\\langle U\\rangle}{d\\beta}\\cdot\\frac{d\\beta}{dT}.$$\n**Paso 2 — Los dos factores.** Primero, con $\\frac{d}{dx}\\tanh x=1/\\cosh^{2}x$:\n$$\\frac{d\\langle U\\rangle}{d\\beta}=-N\\varepsilon\\cdot\\frac{\\varepsilon}{\\cosh^{2}(\\beta\\varepsilon)}=-\\frac{N\\varepsilon^{2}}{\\cosh^{2}(\\beta\\varepsilon)}.$$\nSegundo, de $\\beta=1/kT$:\n$$\\frac{d\\beta}{dT}=-\\frac{1}{kT^{2}}.$$\n**Paso 3 — El producto.**\n$$C_{V}=\\left[-\\frac{N\\varepsilon^{2}}{\\cosh^{2}(\\beta\\varepsilon)}\\right]\\left[-\\frac{1}{kT^{2}}\\right]=\\frac{N\\varepsilon^{2}}{kT^{2}}\\cdot\\frac{1}{\\cosh^{2}(\\beta\\varepsilon)}=Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2}\\frac{1}{\\cosh^{2}(\\beta\\varepsilon)}.$$\nLos dos signos menos del Paso 2 se cancelan: $C_{V}\\ge0$, como debe (los sistemas no se enfrían al calentarse).\n**Paso 4 — Alta temperatura ($\\beta\\varepsilon\\ll1$).** $\\cosh(\\beta\\varepsilon)\\to1$, así que\n$$C_{V}\\to Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2}:$$\ndisminuye con $T$ porque las poblaciones ya están saturadas en $1/2$ y $1/2$: no queda nada que reorganizar.\n**Paso 5 — Baja temperatura ($\\beta\\varepsilon\\gg1$).** $\\cosh(\\beta\\varepsilon)\\approx\\tfrac12e^{\\beta\\varepsilon}$, así que $1/\\cosh^{2}\\approx4e^{-2\\beta\\varepsilon}$:\n$$C_{V}\\to4Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2}e^{-2\\varepsilon/kT}\\to0\\quad\\text{(exponencialmente).}$$\nEs la tercera ley en acción: un espectro discreto con gap se congela; el sistema ya está en el suelo y calentarlo «no encuentra» estados accesibles hasta que $kT\\sim\\varepsilon$.\n**Paso 6 — El máximo.** $C_{V}$ es el producto de un factor creciente $x^{2}$ y uno decreciente $1/\\cosh^{2}x$ (con $x=\\varepsilon/kT$); el máximo está donde se equilibran. Derivando $x^{2}/\\cosh^{2}x$: $2/x-2\\tanh x=0$, es decir $x\\tanh x=1$, cuya solución es $x\\approx1.2$. El pico de capacidad calorífica (anomalía de Schottky) se sienta en $\\varepsilon/kT\\approx1.2$: equivalente a $\\Delta/kT\\approx2.4$ para el par de niveles $0,\\Delta$ (con $\\Delta=2\\varepsilon$), el número estándar del material de la Nota 18a.',
            },
            {
              kind: 'justification',
              text: 'El Paso 2 es el punto donde los exámenes pierden signos: $d\\beta/dT$ es negativo, y su signo menos es el que compensa el de $d\\langle U\\rangle/d\\beta$ — el control físico ($C_{V}\\ge0$) del Paso 3 lo sella. Las expansiones de $\\cosh$ en los Pasos 4 y 5 son las estándar de funciones hiperbólicas, válidas en los regímenes declarados ($x\\ll1$ y $x\\gg1$). La condición $x\\tanh x=1$ del Paso 6 es exacta para el máximo de esta $C_{V}$; su solución numérica $x\\approx1.2$ es la estimación que el examen pide.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,C_{V}=Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2}\\frac{1}{\\cosh^{2}(\\beta\\varepsilon)}\\,}$$\n$$\\boxed{\\,\\varepsilon\\ll kT:\\ C_{V}\\approx Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2};\\qquad T\\to0:\\ C_{V}\\approx4Nk\\left(\\frac{\\varepsilon}{kT}\\right)^{2}e^{-2\\varepsilon/kT};\\qquad \\text{máximo en }\\frac{\\varepsilon}{kT}\\approx1.2\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El doble cero (a $T$ alta y a $T$ baja) con un pico en medio es la firma de todo espectro discreto con gap: la capacidad calorífica mide cuántos estados nuevos «se encienden» al subir la temperatura, y solo en la ventana $kT\\sim\\varepsilon$ hay encendido. La equipartición clásica ($C_{V}=Nk$ por grado de libertad cuadrático) falla aquí a ambas puntas: la estadística corrige a la clase clásica exactamente donde el espectro discreto importa — el argumento histórico de Einstein contra Dulong–Petit que reaparecerá con los cristales.',
            },
          ],
          links: [
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
            { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
          ],
        },
        {
          id: 'd',
          prompt:
            'Aplique a un caso real: cada centro es un espín electrónico con $\\varepsilon=\\mu_{B}B$, donde $\\mu_{B}=9.27\\times10^{-24}$ J/T es el magnetón de Bohr y $B=1.0$ T. Demuestre que a $T=300$ K la polarización neta por centro es $\\langle\\sigma\\rangle=\\tanh(\\beta\\varepsilon)\\approx2.2\\times10^{-3}$ (es decir, un 0.22%), y comente qué implica esa magnitud sobre el paramagnetismo de espín a temperatura ambiente. Use $k=1.381\\times10^{-23}$ J/K.',
          usesFrom: 'la polarización $\\langle\\sigma\\rangle=\\tanh(\\beta\\varepsilon)$ del literal (b)',
          expected:
            '$\\beta\\varepsilon=\\mu_{B}B/kT=2.24\\times10^{-3}$, luego $\\langle\\sigma\\rangle\\approx2.2\\times10^{-3}$ (0.22% de exceso de espines en el nivel bajo)',
          criteria: [
            'El adimensional βε = μ_B B/kT se calcula como cociente de energías (≈ 2.24×10⁻³), con las potencias de diez bien manejadas.',
            'Se justifica tanh(x) ≈ x para x ≈ 10⁻³ (la corrección es de orden x³, despreciable).',
            'El resultado se traduce a fracción de la población: (N₊ − N₋)/N ≈ 0.22%.',
            'El comentario conecta con la ley de Curie: la polarización es lineal en B/T y diminuta a 300 K con 1 T.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La estimación numérica realista de la polarización de espín a temperatura ambiente en un campo de un tesla, con su lectura física.',
            },
            {
              kind: 'knowledge',
              text: 'La polarización $\\langle\\sigma\\rangle=\\tanh(\\beta\\varepsilon)$ del literal (b); el magnetón de Bohr como unidad de momento magnético atómico; la expansión $\\tanh x\\approx x$ para $x\\ll1$.',
            },
            {
              kind: 'approach',
              text: 'Formar el adimensional $\\beta\\varepsilon=\\mu_{B}B/kT$ (energía magnética contra energía térmica), evaluarlo con cuidado de potencias de diez, y linealizar $\\tanh$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El adimensional.** La energía magnética de un espín en 1 T contra la energía térmica a 300 K:\n$$\\beta\\varepsilon=\\frac{\\mu_{B}B}{kT}=\\frac{(9.27\\times10^{-24})(1.0)}{(1.381\\times10^{-23})(300)}=\\frac{9.27\\times10^{-24}}{4.14\\times10^{-21}}=2.24\\times10^{-3}.$$\n**Paso 2 — Linealizar tanh.** Para $x=2.24\\times10^{-3}\\ll1$, $\\tanh x=x-\\tfrac{x^{3}}{3}+\\cdots$; la corrección es $\\sim4\\times10^{-9}$, totalmente despreciable:\n$$\\langle\\sigma\\rangle=\\tanh(\\beta\\varepsilon)\\approx2.24\\times10^{-3}.$$\n**Paso 3 — Traducir a poblaciones.** $\\langle\\sigma\\rangle=(N_{+}-N_{-})/N$: por cada millón de centros hay apenas 2.240 más en el nivel bajo que en el alto — un exceso del 0.22%.\n**Paso 4 — La lectura física.** El paramagnetismo de espín a temperatura ambiente es débil por una razón puramente estadística: la energía magnética ($\\mu_{B}B\\approx9\\times10^{-24}$ J) es mil veces menor que $kT$, y el factor de Boltzmann apenas inclina las poblaciones. La polarización es lineal en $B/T$ (régimen de Curie, $\\langle\\sigma\\rangle\\approx\\mu_{B}B/kT$): para alinear espines de verdad hay que subir $B$, bajar $T$, o ambos — por eso las experiencias de espín se hacen a helio líquido o con imanes fuertes, y por eso la saturación del literal (b) ($\\langle U\\rangle\\to-N\\varepsilon$) exige $\\mu_{B}B\\gg kT$.',
            },
            {
              kind: 'justification',
              text: 'El cálculo es una sustitución, pero el examen califica lo que la rodea: el armado del adimensional correcto ($\\mu_{B}B$ contra $kT$) y la decisión justificada de linealizar $\\tanh$ (la corrección cúbica es nueve órdenes de magnitud menor). El resultado intermedio $\\beta\\varepsilon\\approx2\\times10^{-3}$ es el que un físico debe poder estimar de memoria para cualquier espín a temperatura ambiente.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\frac{\\mu_{B}B}{kT}=2.24\\times10^{-3}\\ \\Longrightarrow\\ \\langle\\sigma\\rangle\\approx2.2\\times10^{-3}\\ (0.22\\%)\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El número explica un hecho experimental cotidiano: el aluminio o el oxígeno líquido son solo débilmente paramagnéticos a 300 K, y la resonancia de espín (EPR/NMR) lucha contra esta dilución de población todo el tiempo — su sensibilidad depende exactamente del exceso $e^{\\beta\\varepsilon}-e^{-\\beta\\varepsilon}$ que aquí resultó ser 0.44%. El mismo cálculo con el protón (momento nuclear, mil veces menor) da $\\sim10^{-6}$: esa es la razón histórica de los imanes superconductores en resonancia magnética.',
            },
          ],
          links: [
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
          ],
        },
      ],
      commonMistakes: [
        'Escribir al revés los pesos del par de estados: el de menor energía (σ = +1, energía −ε) pesa e^{+βε}, no e^{−βε}.',
        'Olvidar que la factorización Q = q^N exige partículas distinguibles e independientes: para idénticas haría falta el 1/N! (o las estadísticas del problema 3).',
        'Al pasar de U a C_V, perder el signo de dβ/dT = −1/kT² y obtener una capacidad calorífica negativa.',
        'Derivar ln Q con β tratándolo como constante o derivar respecto de T sin la cadena: los dos caminos exigen el mismo cuidado de signos.',
        'Confundir el β de este problema (β = 1/kT, positivo, del canónico) con el multiplicador β = −1/T de la maximización del Simulacro 1: son convenciones distintas y el resultado final coincide.',
      ],
      links: [
        { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
        { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
        { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
      ],
    },

    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 2 · El gran canónico del gas ideal clásico
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p2',
      number: 2,
      points: 5,
      themeLabel: 'Ensemble gran canónico',
      title: 'El gran canónico del gas ideal clásico: Ξ, pV y el potencial químico',
      statement:
        'Un gas ideal clásico en contacto con un reservorio a temperatura $T$ y potencial químico $\\mu$ se describe con la función de partición gran canónica (Nota 17, con la fugacidad $z=e^{\\beta\\mu}$):\n$$\\Xi(V,T,\\mu)=\\sum_{N,j}e^{-\\beta U_{Nj}}e^{\\beta\\mu N}=\\sum_{N=0}^{\\infty}z^{N}\\,Q_{N}(V,T),$$\ndonde $Q_{N}=q^{N}/N!$ es la función de partición canónica del gas ideal (Nota 19) y $q=V(2\\pi mkT/h^{2})^{3/2}$. Recuerde que en el ensemble gran canónico $V$, $T$ y $\\mu$ son las variables fijas, y que la tabla de la Nota 17 entrega $\\langle N\\rangle=kT(\\partial\\ln\\Xi/\\partial\\mu)_{V,T}$ y $pV=kT\\ln\\Xi$.',
      minutes: 25,
      literals: [
        {
          id: 'a',
          prompt:
            'Demuestre que $\\Xi=\\exp(zq)$. Este resultado cierra un hilo del curso: es la $\\Xi^{MB}$ que la Nota 18 dejó a medio escribir, donde la suma sobre ocupaciones con el peso $g^{MB}\\{n_k\\}=1/(n_1!\\,n_2!\\cdots)$ se convierte en una serie exponencial.',
          expected: '$\\Xi=\\sum_{N}(zq)^{N}/N!=\\exp(zq)$',
          criteria: [
            'Se sustituye Q_N = q^N/N! en la suma y se reconoce (zq)^N/N!.',
            'Se identifica la serie exponencial Σ x^N/N! = e^x con x = zq.',
            'La convergencia se menciona: la serie de e^x converge para todo x (el 1/N! es lo que doma los términos grandes).',
            'Se conecta explícitamente con la construcción interrumpida de Ξ^MB en la Nota 18 (peso 1/∏n_k!).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La función de partición gran canónica completa del gas ideal clásico: la suma sobre todos los $N$ colapsa a una exponencial.',
            },
            {
              kind: 'knowledge',
              text: 'La definición de $\\Xi$ de la Nota 17; la $Q_{N}=q^{N}/N!$ del gas ideal (Nota 19); la serie $e^{x}=\\sum_{N}x^{N}/N!$; el peso $g^{MB}=1/\\prod_k n_k!$ de la Nota 18.',
            },
            {
              kind: 'approach',
              text: 'Sustituir $Q_{N}$ en la definición de $\\Xi$; reconocer el término general de la serie exponencial; identificar la suma.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Sustituir la función canónica.** Con $Q_{N}=q^{N}/N!$:\n$$\\Xi=\\sum_{N=0}^{\\infty}z^{N}\\frac{q^{N}}{N!}=\\sum_{N=0}^{\\infty}\\frac{(zq)^{N}}{N!}.$$\n**Paso 2 — Reconocer la serie.** El término general $(zq)^{N}/N!$ es exactamente el de la expansión de la exponencial:\n$$e^{x}=1+x+\\frac{x^{2}}{2!}+\\frac{x^{3}}{3!}+\\cdots=\\sum_{N=0}^{\\infty}\\frac{x^{N}}{N!},$$\ncon $x=zq$. Por tanto:\n$$\\Xi=\\exp(zq).$$\n**Paso 3 — Por qué converge.** La serie exponencial converge para cualquier $x$ finito: el factorial del denominador crece más rápido que cualquier potencia. Aquí ese factorial proviene físicamente del $1/N!$ de Gibbs en $Q_{N}$: sin él, $\\Xi$ sería la suma de $(zq)^{N}$ sin amortiguador y divergería. La corrección de Gibbs no es opcional en el gran canónico: es la que hace que el ensemble exista.\n**Paso 4 — El hilo de la Nota 18.** La misma estructura aparece contando por ocupaciones: con niveles de una partícula $\\varepsilon_k$ y el peso $g^{MB}\\{n_k\\}=1/\\prod_k n_k!$,\n$$\\Xi^{MB}=\\sum_{\\{n_k\\}}\\frac{1}{\\prod_k n_k!}\\prod_k\\left[e^{-\\beta(\\varepsilon_k-\\mu)}\\right]^{n_k}=\\prod_k\\sum_{n=0}^{\\infty}\\frac{x_k^{n}}{n!}=\\prod_k e^{x_k}=\\exp\\!\\left(\\sum_k x_k\\right),$$\ncon $x_k=e^{-\\beta(\\varepsilon_k-\\mu)}$; y para el gas en caja $\\sum_k e^{-\\beta\\varepsilon_k}=q$, de modo que $\\sum_k x_k=zq$ y las dos rutas dan lo mismo: $\\Xi=e^{zq}$. La Nota 18 dejó esta $\\Xi^{MB}$ a media línea — aquí está cerrada.',
            },
            {
              kind: 'justification',
              text: 'El Paso 1 usa la $Q_{N}=q^{N}/N!$ del gas ideal, cuya condición de validez es el límite clásico (el número de niveles accesibles mucho mayor que $N$; Notas 18, 18a y 19) — bajo esa hipótesis, y solo bajo ella, vale esta $\\Xi$. El Paso 4 es la verificación de consistencia entre las dos construcciones del curso (por número de partículas, Nota 17; por ocupaciones, Nota 18): ambas series son la misma exponencial, lo que confirma que el peso $1/\\prod n_k!$ y el factor $1/N!$ describen la misma física.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\Xi(V,T,\\mu)=\\sum_{N=0}^{\\infty}\\frac{(zq)^{N}}{N!}=\\exp(zq),\\qquad z=e^{\\beta\\mu},\\quad q=V\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'La forma $\\Xi=e^{zq}$ condensa toda la estadística del gas clásico: cada factor $z$ es una partícula «pedida» al reservorio, cada factor $q$ es su contribución de estados, y el $1/N!$ evita contar dos veces las permutaciones. Los promedios del literal (b) saldrán de derivar esta exponencial — la misma estructura que reaparecerá en los gases cuánticos con el signo $\\mp$ en el exponente.',
            },
          ],
          links: [
            { label: 'Nota 17 · El ensemble gran canónico', lessonId: 'sm-17' },
            { label: 'Nota 18 · Las tres estadísticas', lessonId: 'sm-18' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que $\\langle N\\rangle=zq$ usando la receta de la tabla de la Nota 17, y que de $pV=kT\\ln\\Xi$ se sigue la ecuación de estado $pV=\\langle N\\rangle kT$.',
          usesFrom: 'la $\\Xi=\\exp(zq)$ del literal (a)',
          expected: '$\\langle N\\rangle=kT\\,\\partial(zq)/\\partial\\mu=zq$ y $pV=kT\\,zq=\\langle N\\rangle kT$',
          criteria: [
            'La derivada respecto de μ recuerda que z = e^{βμ} depende de μ (∂z/∂μ = βz).',
            'El resultado intermedio kTβ = 1 se usa para simplificar.',
            'pV = kT lnΞ = kT zq se conecta con ⟨N⟩ = zq para dar la ecuación de estado.',
            'Se enuncia el significado: el gran canónico reproduce PV = NkT — la tercera columna de la tabla de la Nota 17.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'Los dos promedios centrales del gran canónico del gas ideal: el número medio de partículas y la ecuación de estado.',
            },
            {
              kind: 'knowledge',
              text: 'Las recetas de la tabla de la Nota 17: $\\langle N\\rangle=kT(\\partial\\ln\\Xi/\\partial\\mu)_{V,T}$ y $pV=kT\\ln\\Xi$; la regla de la cadena con $z=e^{\\beta\\mu}$.',
            },
            {
              kind: 'approach',
              text: 'Derivar $\\ln\\Xi=zq$ respecto de $\\mu$ cuidando la dependencia de $z$; evaluar $pV$ directamente del logaritmo; unir los dos resultados.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El logaritmo.** Del literal (a): $\\ln\\Xi=zq$ (con $q$ independiente de $\\mu$: $q$ depende de $V$ y $T$).\n**Paso 2 — Derivar respecto de μ.** La fugacidad $z=e^{\\beta\\mu}$ depende de $\\mu$:\n$$\\frac{\\partial z}{\\partial\\mu}=\\beta e^{\\beta\\mu}=\\beta z.$$\nEntonces\n$$\\frac{\\partial\\ln\\Xi}{\\partial\\mu}=q\\,\\frac{\\partial z}{\\partial\\mu}=\\beta zq.$$\n**Paso 3 — El promedio.**\n$$\\langle N\\rangle=kT\\left(\\frac{\\partial\\ln\\Xi}{\\partial\\mu}\\right)_{V,T}=kT\\,\\beta zq=zq,$$\ndonde $kT\\beta=kT/(kT)=1$. El número medio de partículas es exactamente el argumento de la exponencial.\n**Paso 4 — La presión.** De la tabla de la Nota 17, $pV=kT\\ln\\Xi=kT\\,zq$. Sustituyendo el $zq$ del Paso 3:\n$$pV=\\langle N\\rangle\\,kT.$$\n**Paso 5 — La verificación de consistencia.** La ecuación de estado del gas ideal salió aquí de la tercera columna del edificio (la gran canónica), mientras que en el Simulacro 1 (problema 2) salió de la primera (la microcanónica, vía $\\partial S/\\partial V$). El mismo $pV=NkT$ por dos rutas independientes es la equivalencia de ensembles en acción: para el gas diluido las fluctuaciones de $N$ son relativas de orden $1/\\sqrt N$ y los ensembles coinciden en el límite termodinámico.',
            },
            {
              kind: 'justification',
              text: 'El Paso 2 es el único punto delicado: olvidar que $z$ depende de $\\mu$ (y tratarla como constante) es el error típico que deja $\\langle N\\rangle$ sin el factor correcto. La receta $pV=kT\\ln\\Xi$ es el resultado del desarrollo de Legendre de la Nota 17 ($TS=kT\\ln\\Xi+U-\\mu N$ con la identidad de Euler $U=TS-pV+\\mu N$), no una definición nueva. La coincidencia con la ruta microcanónica del Paso 5 no es trivial: es el contenido físico de la equivalencia de ensembles que la Nota 16 enuncia y el problema 1 del Simulacro 1 cuantificó con el $1/\\sqrt N$.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\langle N\\rangle=zq,\\qquad pV=kT\\ln\\Xi=kT\\,zq=\\langle N\\rangle\\,kT\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El gran canónico paga un costo conceptual (el número de partículas fluctúa) y cobra una ganancia enorme: $\\Xi$ es una sola exponencial que entrega $N$, $p$ y — en el literal (c) — $\\mu$. Para el gas clásico el resultado es el mismo del canónico y del microcanónico; la diferencia se volverá real (¡y decisiva!) con bosones y fermiones, donde las estadísticas cuánticas se montan exactamente sobre esta maquinaria.',
            },
          ],
          links: [
            { label: 'Nota 17 · El ensemble gran canónico', lessonId: 'sm-17' },
          ],
        },
        {
          id: 'c',
          prompt:
            'Despeje $\\mu$ de $\\langle N\\rangle=zq$ y demuestre que el potencial químico del gas ideal clásico es\n$$\\mu=kT\\ln\\left(n\\lambda_{T}^{3}\\right),\\qquad\\lambda_{T}=\\frac{h}{\\sqrt{2\\pi mkT}},$$\ncon $n=\\langle N\\rangle/V$ la densidad numérica. Interprete el signo de $\\mu$ y evalúe $n\\lambda_{T}^{3}$ y $\\mu$ para el helio ($m=6.65\\times10^{-27}$ kg) a $T=300$ K y $P=1.0\\times10^{5}$ Pa, verificando el criterio del límite clásico $n\\lambda_{T}^{3}\\ll1$. Datos: $k=1.381\\times10^{-23}$ J/K, $h=6.626\\times10^{-34}$ J s.',
          usesFrom: 'el $\\langle N\\rangle=zq$ del literal (b)',
          expected:
            '$\\lambda_{T}=5.0\\times10^{-11}$ m, $n=2.4\\times10^{25}$ m⁻³, $n\\lambda_{T}^{3}=3.1\\times10^{-6}\\ll1$ y $\\mu=-0.33$ eV $\\approx-32$ kJ/mol (negativo)',
          criteria: [
            'Se usa q = V/λ_T³ (equivalente a la q dada) para despejar μ = kT ln(N/q).',
            'Se verifica que λ_T = h/√(2πmkT) reproduce la q de la Nota 19.',
            'La densidad sale de n = P/kT (gas ideal), no de un dato externo.',
            'Las potencias de diez de nλ³ se manejan por partes y dan ~3×10⁻⁶ ≪ 1.',
            'El signo se interpreta: nλ³ < 1 implica ln(nλ³) < 0, μ < 0; el gas clásico siempre tiene potencial químico negativo.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'El potencial químico del gas ideal clásico en términos de la longitud de onda térmica, con su evaluación numérica real para helio y la verificación del criterio clásico.',
            },
            {
              kind: 'knowledge',
              text: 'El despeje del literal (b); la longitud de onda térmica $\\lambda_{T}=h/\\sqrt{2\\pi mkT}$ (que reescribe $q=V/\\lambda_{T}^{3}$, Nota 19); el criterio del límite clásico $n\\lambda_{T}^{3}\\ll1$ (Notas 18a y 19); la densidad de un gas ideal $n=P/kT$.',
            },
            {
              kind: 'approach',
              text: 'Reescribir $q$ como $V/\\lambda_{T}^{3}$; despejar $z=\\langle N\\rangle/q$ y tomar logaritmo; interpretar el signo; evaluar numéricamente $\\lambda_{T}$, $n$, el producto y $\\mu$ para el helio.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Reescribir q.** La $q$ dada se reorganiza definiendo la longitud de onda térmica:\n$$\\lambda_{T}=\\frac{h}{\\sqrt{2\\pi mkT}}\\ \\Longrightarrow\\ q=V\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}=\\frac{V}{\\lambda_{T}^{3}}.$$\n$\\lambda_{T}$ es la longitud de de Broglie evaluada a la energía térmica: el «tamaño cuántico» de la partícula a esa temperatura.\n**Paso 2 — Despejar μ.** Del literal (b), $\\langle N\\rangle=zq=e^{\\beta\\mu}q$:\n$$e^{\\beta\\mu}=\\frac{\\langle N\\rangle}{q}=\\frac{\\langle N\\rangle\\,\\lambda_{T}^{3}}{V}=n\\lambda_{T}^{3}.$$\nTomando logaritmo y multiplicando por $kT$:\n$$\\mu=kT\\ln\\left(n\\lambda_{T}^{3}\\right).$$\n**Paso 3 — El signo.** Si el gas es clásico, las partículas están diluidas respecto de su longitud de onda: $n\\lambda_{T}^{3}\\ll1$, así que $\\ln(n\\lambda_{T}^{3})<0$ y\n$$\\mu<0.$$\nFísicamente: agregar una partícula más a un gas diluido «cuesta» menos que cero porque el estado agregado dispone de muchísimas más celdas de fase que partículas — la entropía paga la fiesta. $\\mu$ se vuelve menos negativo al comprimir (más $n$) y al enfriar (más $\\lambda_{T}$).\n**Paso 4 — El helio: λ_T.**\n$$\\lambda_{T}=\\frac{6.626\\times10^{-34}}{\\sqrt{2\\pi(6.65\\times10^{-27})(1.381\\times10^{-23})(300)}}=\\frac{6.626\\times10^{-34}}{\\sqrt{1.73\\times10^{-46}}}=\\frac{6.626\\times10^{-34}}{1.32\\times10^{-23}}=5.0\\times10^{-11}\\ \\mathrm{m}.$$\nUn décimo de nanómetro: la longitud de onda térmica de un átomo a 300 K.\n**Paso 5 — La densidad.** Del gas ideal con $pV=\\langle N\\rangle kT$:\n$$n=\\frac{P}{kT}=\\frac{1.0\\times10^{5}}{(1.381\\times10^{-23})(300)}=\\frac{10^{5}}{4.14\\times10^{-21}}=2.4\\times10^{25}\\ \\mathrm{m^{-3}}.$$\n**Paso 6 — El criterio.**\n$$n\\lambda_{T}^{3}=(2.4\\times10^{25})(5.0\\times10^{-11})^{3}=(2.4\\times10^{25})(1.25\\times10^{-31})=3.0\\times10^{-6}\\ll1:$$\nel helio a 300 K y 1 bar está profundamente en el régimen clásico (un millonésimo). Por eso el Simulacro 1 y este problema dan la misma física por cualquier ruta.\n**Paso 7 — El potencial químico.**\n$$\\mu=kT\\ln(3.0\\times10^{-6})=(4.14\\times10^{-21}\\ \\mathrm{J})(-12.7)=-5.3\\times10^{-20}\\ \\mathrm{J}.$$\nEn electrón-volt: $\\mu=-5.3\\times10^{-20}/1.602\\times10^{-19}\\approx-0.33$ eV; por mol:\n$$\\mu=(-5.3\\times10^{-20})(6.022\\times10^{23})\\approx-3.2\\times10^{4}\\ \\mathrm{J\\,mol^{-1}}\\approx-32\\ \\mathrm{kJ\\,mol^{-1}}.$$\nUn potencial químico negativo de unas decenas de kJ/mol: exactamente el orden de los valores tabulados de $\\mu$ para gases nobles en condiciones estándar.',
            },
            {
              kind: 'justification',
              text: 'El Paso 1 no es un truco algebraico: define la cantidad con la que todo el bloque de gases cuánticos del curso mide la degeneración ($n\\lambda_{T}^{3}$ es el número de partículas dentro de una celda de longitud de onda térmica al cubo). El Paso 3 usa que el logaritmo es monótono: $n\\lambda^{3}<1\\iff\\ln<0$. El Paso 6 es el criterio cuantitativo de validez de TODO el aparato clásico de este problema (la $Q_{N}=q^{N}/N!$, la $\\Xi=e^{zq}$, el propio $\\mu$): si $n\\lambda^{3}\\sim1$, el gas entra en régimen cuántico y las estadísticas del problema 3 dejan de ser una curiosidad para volverse obligatorias.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\mu=kT\\ln\\!\\left(n\\lambda_{T}^{3}\\right),\\qquad\\lambda_{T}=\\frac{h}{\\sqrt{2\\pi mkT}}\\,}$$\n$$\\boxed{\\,\\mathrm{He}\\ (300\\ \\mathrm{K},\\ 1\\ \\mathrm{bar}):\\ \\lambda_{T}=5.0\\times10^{-11}\\ \\mathrm{m},\\quad n\\lambda_{T}^{3}=3.0\\times10^{-6},\\quad\\mu\\approx-0.33\\ \\mathrm{eV}\\approx-32\\ \\mathrm{kJ\\,mol^{-1}}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El número $n\\lambda_{T}^{3}\\approx3\\times10^{-6}$ del helio gaseoso dice que las ondas de dos átomos rara vez se tocan: por eso el helio es casi ideal y casi clásico. Cuando ese número crece hacia 1 (enfriar, comprimir, aligerar la masa: el helio líquido tiene $n\\lambda^{3}\\sim1$; los electrones de un metal, $\\sim10^{3}$ según la tabla del material de la Nota 18a), la distinción bosón/fermión del problema 3 deja de ser un detalle para convertirse en la física dominante — condensación de Bose, gas de Fermi, y todo el bloque final del curso.',
            },
          ],
          links: [
            { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
            { label: 'Nota 17 · El ensemble gran canónico', lessonId: 'sm-17' },
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
          ],
        },
      ],
      commonMistakes: [
        'Escribir la fugacidad con el signo invertido: con Ξ = Σ e^{−βU}e^{βμN}, z = e^{+βμ} (el γ = −βμ de la Nota 17 lleva ese signo).',
        'Olvidar el 1/N! en Q_N al construir Ξ: sin él la serie Σ(zq)^N diverge — el factorial es el que amortigua los términos grandes.',
        'Al derivar lnΞ respecto de μ, tratar z como constante: lnΞ = zq y z = e^{βμ} depende de μ.',
        'Concluir μ > 0 para el gas clásico: el criterio nλ³ ≪ 1 obliga a ln(nλ³) < 0, o sea μ < 0.',
        'Comparar λ_T (una longitud) con la densidad n: el criterio es adimensional, nλ_T³ ≪ 1.',
      ],
      links: [
        { label: 'Nota 17 · El ensemble gran canónico', lessonId: 'sm-17' },
        { label: 'Nota 18 · Las tres estadísticas', lessonId: 'sm-18' },
        { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
      ],
    },

    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 3 · Las tres estadísticas: conteo y funciones de partición
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p3',
      number: 3,
      points: 5,
      themeLabel: 'Las estadísticas MB, BE y FD',
      title: 'Tres maneras de contar tres partículas',
      statement:
        'Tres partículas ocupan tres niveles de una partícula $\\varepsilon_{1}<\\varepsilon_{2}<\\varepsilon_{3}$ (no degenerados). Bajo estadística de Maxwell–Boltzmann las partículas se tratan como distinguibles y un nivel puede alojar cualquier número de ellas; bajo Bose–Einstein son idénticas sin restricción de ocupación; bajo Fermi–Dirac son idénticas con exclusión de Pauli ($n_k\\in\\{0,1\\}$). En el formalismo gran canónico de la Nota 18, cada estadística aporta su peso $g\\{n_k\\}$ a la suma\n$$\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}\\,e^{-\\beta\\sum_k n_k(\\varepsilon_k-\\mu)}.$$\nDefina $x_{k}=e^{-\\beta(\\varepsilon_{k}-\\mu)}$.',
      minutes: 20,
      literals: [
        {
          id: 'a',
          prompt:
            'Demuestre que el número total de microestados es $27$ bajo Maxwell–Boltzmann, $10$ bajo Bose–Einstein y $1$ bajo Fermi–Dirac. Para bosones, use el conteo de soluciones enteras de $n_1+n_2+n_3=3$ con $n_k\\ge0$ (y verifíquelo enumerando); para fermiones, explique la unicidad del estado y su conexión con la tercera ley.',
          expected:
            'MB: $3^{3}=27$; BE: soluciones de $n_1+n_2+n_3=3$, que son $\\binom{5}{2}=10$; FD: $\\binom{3}{3}=1$ (el estado $\\{1,1,1\\}$)',
          criteria: [
            'El caso MB se argumenta con la elección independiente por partícula (3×3×3), no enumerando 27 casos.',
            'El caso BE usa el problema de soluciones enteras no negativas (multiconjuntos) y da C(5,2) = 10.',
            'El conteo BE se verifica con la enumeración por n₁ (1+2+3+4 = 10).',
            'El caso FD se argumenta con la exclusión: elegir los 3 niveles ocupados entre 3, C(3,3) = 1.',
            'Se conecta el estado fermiónico único con S = k ln 1 = 0 (tercera ley, Nota 13).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'Los tres conteos totales (27/10/1) para tres partículas en tres niveles, argumentados con las estructuras combinatorias de cada estadística.',
            },
            {
              kind: 'knowledge',
              text: 'Las tablas de conteo de la Nota 18 (2 partículas en 3 niveles: 9/6/3) y su generalización; combinaciones con y sin repetición; la exclusión de Pauli como restricción $n_k\\in\\{0,1\\}$; la tercera ley como $\\Omega=1$ en el estado fundamental (Nota 13).',
            },
            {
              kind: 'approach',
              text: 'MB: elecciones independientes por partícula. BE: contar multiconjuntos (soluciones de la ecuación de ocupación). FD: elegir niveles distintos para cada partícula. Verificar por enumeración pequeña.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Maxwell–Boltzmann (distinguibles).** Cada partícula etiquetada elige uno de los 3 niveles, independientemente de las demás (varias pueden caer en el mismo):\n$$N_{ms}^{MB}=3\\times3\\times3=3^{3}=27.$$\nEs la tabla de la Nota 18 (9 para 2 partículas) con una partícula más: el patrón es $r^{N}$ con $r$ niveles.\n**Paso 2 — Bose–Einstein (idénticas, sin restricción).** Al ser idénticas, un estado queda especificado solo por las ocupaciones: la lista $(n_1,n_2,n_3)$ con $n_k\\ge0$ y\n$$n_{1}+n_{2}+n_{3}=3.$$\nContar estados bosónicos es contar las soluciones enteras no negativas de esa ecuación. La fórmula general (repartir 3 unidades entre 3 cajas) da\n$$\\binom{3+3-1}{3-1}=\\binom{5}{2}=10.$$\n**Paso 3 — Verificación por enumeración.** Por valores de $n_1$: si $n_1=3$ queda 1 solución $(3,0,0)$; si $n_1=2$, $n_2+n_3=1$ da 2; si $n_1=1$, $n_2+n_3=2$ da 3; si $n_1=0$, $n_2+n_3=3$ da 4:\n$$1+2+3+4=10\\ \\checkmark$$\n(es el mismo patrón $1+2+3=6$ de la tabla 2×3 de la Nota 18, con un nivel más de profundidad).\n**Paso 4 — Fermi–Dirac (idénticas, con exclusión).** Cada $n_k\\in\\{0,1\\}$ y hay que acomodar 3 partículas: la única posibilidad es ocupar los tres niveles, $\\{1,1,1\\}$:\n$$N_{ms}^{FD}=\\binom{3}{3}=1.$$\n**Paso 5 — La conexión con la tercera ley.** Con exactamente $N=r$ fermiones en $r$ niveles no degenerados, el estado fundamental es único: $\\Omega=1$, $S=k\\ln1=0$. Es el contenido de la Nota 13 (tercera ley: en $T\\to0$ el sistema puede tener un único microestado) hecho conteo explícito: la exclusión de Pauli llena los niveles de abajo hacia arriba de una sola forma posible.',
            },
            {
              kind: 'justification',
              text: 'Cada conteo refleja la simetría cuántica de la función de onda (Nota 18): distinguibles = etiquetas físicas; bosones = simetría total, las permutaciones no generan estados nuevos y la ocupación múltiple sí cuenta; fermiones = antisimetría, que además excluye la ocupación doble. La fórmula del Paso 2 (combinaciones con repetición) y la del Paso 4 (sin repetición) son las estructuras que generalizan a cualquier $N$ y $r$; las enumeraciones pequeñas son el control de que se aplicaron bien.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,N_{ms}^{MB}=3^{3}=27,\\qquad N_{ms}^{BE}=\\binom{5}{2}=10,\\qquad N_{ms}^{FD}=\\binom{3}{3}=1\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'La jerarquía 27 > 10 > 1 es la lección: la indistinguibilidad reduce el conteo (27 → 10) y la exclusión lo reduce aún más (10 → 1). En el límite clásico (niveles accesibles ≫ N) los tres conteos coinciden en la práctica — el literal (c) lo demuestra a nivel de $\\Xi$ — pero con $N\\approx r$ las diferencias son el fenómeno: para fermiones con $N=r$ el sistema está rígidamente congelado (¡entropía cero!), mientras que los bosones de la misma densidad aún tienen 10 configuraciones.',
            },
          ],
          links: [
            { label: 'Nota 18 · Las tres estadísticas', lessonId: 'sm-18' },
            { label: 'Nota 13 · Microestados y entropía', lessonId: 'sm-13' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Para fermiones sin espín, parta de la forma general $\\Xi^{FD}=\\sum_{\\{n_k\\}}e^{-\\beta\\sum_k n_k(\\varepsilon_k-\\mu)}$ con $n_k\\in\\{0,1\\}$, y demuestre que\n$$\\Xi^{FD}=\\prod_{k}\\left(1+x_{k}\\right),\\qquad x_{k}=e^{-\\beta(\\varepsilon_{k}-\\mu)}.$$\nExpándala explícitamente para el sistema de tres niveles e identifique el término de tres partículas con el único microestado fermiónico del literal (a).',
          usesFrom: 'el conteo $\\binom{3}{3}=1$ del literal (a)',
          expected:
            '$\\Xi^{FD}=(1+x_{1})(1+x_{2})(1+x_{3})=1+(x_{1}+x_{2}+x_{3})+(x_{1}x_{2}+x_{1}x_{3}+x_{2}x_{3})+x_{1}x_{2}x_{3}$: 8 términos agrupados por $N=0,1,2,3$',
          criteria: [
            'La suma sobre listas {n_k} ∈ {0,1} se separa en un producto de sumas de dos términos cada una.',
            'La separación se justifica: el exponente es aditivo y las sumas independientes por nivel.',
            'La expansión tiene 8 términos agrupados correctamente por número de partículas (1+3+3+1).',
            'El término x₁x₂x₃ = e^{−β(ε₁+ε₂+ε₃−3μ)} se identifica con el único estado de 3 fermiones del literal (a).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La función de partición gran canónica fermiónica como producto finito, y su expansión explícita para tres niveles.',
            },
            {
              kind: 'knowledge',
              text: 'El formalismo unificado de la Nota 18: $\\Xi=\\sum_{\\{n_k\\}}g\\{n_k\\}e^{-\\beta\\sum n_k(\\varepsilon_k-\\mu)}$; el peso fermiónico $g^{FD}=1$ si $n_k\\in\\{0,1\\}$ y 0 en otro caso; la separación de sumas de productos.',
            },
            {
              kind: 'approach',
              text: 'Escribir la suma sobre todas las listas $(n_1,n_2,n_3)$ de ceros y unos; reconocer que el exponencial factoriza nivel por nivel; convertir la suma triple en producto de tres sumas binarias; expandir.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — La suma sobre ocupaciones.** Con el peso fermiónico ($g^{FD}=1$ para ocupaciones 0/1), la suma corre sobre TODAS las listas binarias:\n$$\\Xi^{FD}=\\sum_{n_{1}=0}^{1}\\sum_{n_{2}=0}^{1}\\sum_{n_{3}=0}^{1}\\exp\\!\\left[-\\beta\\sum_{k=1}^{3}n_{k}(\\varepsilon_{k}-\\mu)\\right].$$\n**Paso 2 — Factorizar el exponencial.** La exponencial de la suma es el producto de exponenciales, una por nivel:\n$$e^{-\\beta\\sum_k n_k(\\varepsilon_k-\\mu)}=\\prod_{k=1}^{3}\\left[e^{-\\beta(\\varepsilon_k-\\mu)}\\right]^{n_k}=\\prod_{k=1}^{3}x_{k}^{\\,n_k}.$$\n**Paso 3 — Separar las sumas.** Cada suma $n_k=0,1$ toca solo su factor $x_{k}^{\\,n_k}$, así que la suma triple de productos se convierte en el producto de las sumas:\n$$\\Xi^{FD}=\\left(\\sum_{n_{1}=0}^{1}x_{1}^{\\,n_{1}}\\right)\\left(\\sum_{n_{2}=0}^{1}x_{2}^{\\,n_{2}}\\right)\\left(\\sum_{n_{3}=0}^{1}x_{3}^{\\,n_{3}}\\right)=(1+x_{1})(1+x_{2})(1+x_{3}).$$\nEs la regla de la Nota 18 (su producto general $\\prod_k\\sum_{n_k=0}^{1}$) derivada paso a paso.\n**Paso 4 — Expandir para tres niveles.**\n$$\\Xi^{FD}=1+(x_{1}+x_{2}+x_{3})+(x_{1}x_{2}+x_{1}x_{3}+x_{2}x_{3})+x_{1}x_{2}x_{3}.$$\nOcho términos ($2^{3}$, una elección binaria por nivel), agrupados por número de partículas: 1 término con $N=0$ (el vacío), 3 con $N=1$ (una partícula en cada nivel posible), 3 con $N=2$ (pares de niveles ocupados), 1 con $N=3$.\n**Paso 5 — El término de tres partículas.**\n$$x_{1}x_{2}x_{3}=e^{-\\beta(\\varepsilon_{1}+\\varepsilon_{2}+\\varepsilon_{3}-3\\mu)}$$\nes el peso del estado con los tres niveles ocupados: exactamente el ÚNICO microestado fermiónico de 3 partículas del literal (a). La expansión de $\\Xi$ hace visible el conteo: el número de términos con $N$ partículas es el número de microestados de $N$ fermiones (1, 3, 3, 1 — números combinatorios $\\binom{3}{N}$).',
            },
            {
              kind: 'justification',
              text: 'El Paso 3 es la misma legalidad del problema 1 (sumas finitas que se reparten sobre productos), aquí aplicada a las ocupaciones en lugar de las partículas; la diferencia crucial es que el rango $n_k\\in\\{0,1\\}$ ya no es infinito, y por eso el producto es FINITO: para fermiones la función de partición es un polinomio, no una serie. La correspondencia término-microestado del Paso 5 es la gran virtud del formalismo de ocupaciones: $\\Xi$ enumera físicamente los estados de muchas partículas sin resolver nunca la ecuación de Schrödinger de $N$ cuerpos (el punto de partida de la Nota 18).',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\Xi^{FD}=\\prod_{k}\\left(1+e^{-\\beta(\\varepsilon_{k}-\\mu)}\\right)=(1+x_{1})(1+x_{2})(1+x_{3})\\,}$$\n$$\\Xi^{FD}=1+(x_{1}+x_{2}+x_{3})+(x_{1}x_{2}+x_{1}x_{3}+x_{2}x_{3})+x_{1}x_{2}x_{3}$$',
            },
            {
              kind: 'interpretation',
              text: 'Cada factor $(1+x_{k})$ es un nivel con sus dos opciones: vacío (el 1) u ocupado (el $x_{k}$). La multiplicación de opciones es la combinatoria hecha álgebra: los coeficientes de la expansión SON los conteos del literal (a) para cada $N$. Con niveles infinitos, el mismo producto con $g^{FD}$ es el punto de partida del gas de Fermi del bloque final del curso (Notas 25 y 26), donde $\\Xi^{FD}$ se evalúa en el continuo de estados de la caja.',
            },
          ],
          links: [
            { label: 'Nota 18 · Las tres estadísticas', lessonId: 'sm-18' },
            { label: 'Nota 17 · El ensemble gran canónico', lessonId: 'sm-17' },
          ],
        },
        {
          id: 'c',
          prompt:
            'Demuestre que en el límite de ocupación diluida, $x_{k}=e^{-\\beta(\\varepsilon_{k}-\\mu)}\\ll1$ para todo $k$, tanto $\\Xi^{BE}=\\prod_{k}(1-x_{k})^{-1}$ como $\\Xi^{FD}$ del literal (b) se reducen, a primer orden, a la forma de Maxwell–Boltzmann\n$$\\Xi^{MB}=\\exp\\!\\left(\\sum_{k}x_{k}\\right),$$\ny conecte la condición $x_{k}\\ll1$ con el criterio del curso «el número de niveles accesibles debe ser mucho mayor que $N$» y con el $n\\lambda_{T}^{3}\\ll1$ del problema 2.',
          usesFrom: 'la $\\Xi^{FD}$ del literal (b) y el criterio del problema 2',
          expected:
            '$\\ln\\Xi^{FD}=\\sum_k\\ln(1+x_k)\\approx\\sum_k x_k$ y $\\ln\\Xi^{BE}=-\\sum_k\\ln(1-x_k)\\approx\\sum_k x_k$; la forma MB se obtiene con la serie $\\sum_n x^n/n!=e^{x}$',
          criteria: [
            'La Ξ^BE se deriva (o se usa) con la serie geométrica, declarando la condición de convergencia x_k < 1.',
            'La forma MB se construye con el peso 1/∏n_k! y la serie exponencial por nivel.',
            'Las expansiones ln(1+x) ≈ x y −ln(1−x) ≈ x se aplican con su condición x ≪ 1.',
            'La condición x_k ≪ 1 se traduce: ocupación media de cada nivel ≪ 1, muchos más niveles que partículas.',
            'Se enlaza con nλ³ ≪ 1 del problema 2: es el mismo criterio escrito en el espacio de fases.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La reducción de las tres estadísticas a una sola (la de Maxwell–Boltzmann) en el límite clásico: por qué «a temperatura suficientemente alta, ambas leyes de distribución se reducen a una más simple».',
            },
            {
              kind: 'knowledge',
              text: 'La serie geométrica $\\sum_{n}x^{n}=1/(1-x)$ para $|x|<1$ (Nota 18); la serie exponencial (problema 2); las expansiones $\\ln(1\\pm x)\\approx\\pm x$ para $x\\ll1$; los pesos $g^{BE}=1$ y $g^{MB}=1/\\prod n_k!$ (Nota 18); el criterio del límite clásico (Notas 18, 18a y 19).',
            },
            {
              kind: 'approach',
              text: 'Primero construir las tres $\\Xi$ (BE con la serie geométrica, MB con la exponencial, FD ya construida); luego compararlas a través de sus logaritmos, expandiendo a primer orden en $x_{k}$; finalmente interpretar la condición.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — La $\\Xi^{BE}$ con la serie geométrica.** Para bosones, $n_k=0,1,2,\\ldots$ y $g^{BE}=1$:\n$$\\Xi^{BE}=\\sum_{\\{n_k\\}}\\prod_{k}x_{k}^{\\,n_k}=\\prod_{k}\\left(\\sum_{n=0}^{\\infty}x_{k}^{\\,n}\\right)=\\prod_{k}\\frac{1}{1-x_{k}},$$\nválido mientras $x_{k}<1$ (la serie geométrica converge ahí; físicamente, $\\mu<\\varepsilon_{1}$ para que el nivel más bajo no diverja).\n**Paso 2 — La $\\Xi^{MB}$ con la serie exponencial.** Con el peso $g^{MB}\\{n_k\\}=1/\\prod_k n_k!$:\n$$\\Xi^{MB}=\\sum_{\\{n_k\\}}\\prod_{k}\\frac{x_{k}^{\\,n_k}}{n_k!}=\\prod_{k}\\left(\\sum_{n=0}^{\\infty}\\frac{x_{k}^{\\,n}}{n!}\\right)=\\prod_{k}e^{x_{k}}=\\exp\\!\\left(\\sum_{k}x_{k}\\right).$$\n(Es la misma estructura del problema 2, literal (a), nivel por nivel.)\n**Paso 3 — El límite diluido para FD.** Del literal (b):\n$$\\ln\\Xi^{FD}=\\sum_{k}\\ln(1+x_{k}).$$\nSi $x_{k}\\ll1$ para todo $k$, la expansión $\\ln(1+x)=x-\\tfrac{x^{2}}{2}+\\cdots$ deja a primer orden\n$$\\ln\\Xi^{FD}\\approx\\sum_{k}x_{k}\\ \\Longrightarrow\\ \\Xi^{FD}\\approx\\exp\\!\\left(\\sum_{k}x_{k}\\right).$$\n**Paso 4 — El límite diluido para BE.** Análogamente:\n$$\\ln\\Xi^{BE}=-\\sum_{k}\\ln(1-x_{k})\\approx-\\sum_{k}\\left(-x_{k}-\\frac{x_{k}^{2}}{2}-\\cdots\\right)\\approx\\sum_{k}x_{k}\\ \\Longrightarrow\\ \\Xi^{BE}\\approx\\exp\\!\\left(\\sum_{k}x_{k}\\right).$$\n**Paso 5 — La convergencia de las tres.** A primer orden en $x_{k}$:\n$$\\Xi^{FD}=\\prod_k(1+x_k),\\qquad\\Xi^{BE}=\\prod_k\\frac{1}{1-x_k},\\qquad\\Xi^{MB}=e^{\\sum_k x_k}$$\ntodas valen lo mismo: las diferencias (los términos $x^{2}$ y superiores) son las correlaciones de ocupación — exactamente lo que la exclusión (FD) o el estímulo (BE) añaden — y desaparecen cuando la ocupación media de cada nivel es tan pequeña que dos partículas casi nunca compiten por el mismo estado.\n**Paso 6 — La condición, traducida.** $x_{k}\\ll1$ significa que el peso de ocupar el nivel $k$ es diminuto, es decir, $\\langle n_{k}\\rangle\\approx x_{k}\\ll1$ para TODO nivel: las $N$ partículas se reparten entre muchísimos niveles, cada uno casi vacío — el criterio de la Nota 18: «el número de niveles debe ser mucho mayor que $N$». En el gas (problema 2, literal (c)), contar niveles accesibles contra partículas es comparar el volumen con las celdas de longitud de onda térmica: el mismo criterio en la forma $n\\lambda_{T}^{3}\\ll1$. Cuando falla ($n\\lambda^{3}\\sim1$), los términos $x^{2}$ dominan la física: condensado de Bose, gas de Fermi degenerado.',
            },
            {
              kind: 'justification',
              text: 'Las dos expansiones de logaritmo del Paso 3 y 4 son las series de Mercator estándar, válidas para $|x|<1$ y controladas cuando $x\\ll1$ (el error es de orden $x^{2}$, sumado sobre todos los niveles: pequeño mientras el número de niveles con $x_{k}$ apreciable sea subdominante). La construcción de $\\Xi^{MB}$ del Paso 2 usa la misma separación de sumas justificada en el problema 2; y la equivalencia final no es una casualidad algebraica sino el teorema del límite clásico: con ocupaciones diluidas, la (anti)simetría de la función de onda se vuelve irrelevante porque los estados dobles prácticamente no ocurren.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,x_{k}\\ll1\\ \\forall k:\\quad\\ln\\Xi^{FD}=\\sum_k\\ln(1+x_k)\\approx\\sum_k x_k,\\qquad\\ln\\Xi^{BE}=-\\sum_k\\ln(1-x_k)\\approx\\sum_k x_k,\\qquad\\ln\\Xi^{MB}=\\sum_k x_k\\,}$$\nLas tres estadísticas coinciden a primer orden: $\\Xi\\approx\\exp(\\sum_k e^{-\\beta(\\varepsilon_k-\\mu)})$.',
            },
            {
              kind: 'interpretation',
              text: 'Esta es la justificación interna del curso: todo lo hecho con $Q_{N}=q^{N}/N!$ (Simulacro 1, problema 4; problema 2 de aquí) presupone el límite clásico, y este literal muestra que ese presupuesto es la reducción BE,FD → MB cuando ningún nivel está poblado de manera apreciable. La frontera es nítida y medible: para el helio a 300 K es $n\\lambda^{3}\\approx3\\times10^{-6}$ (clásico total); para el helio líquido, $\\sim1$ (cuántico); para los electrones de un metal, $\\sim10^{3}$ (fermiones degenerados). El bloque final del curso vive al otro lado de esa frontera.',
            },
          ],
          links: [
            { label: 'Nota 18 · Las tres estadísticas', lessonId: 'sm-18' },
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
          ],
        },
      ],
      commonMistakes: [
        'Contar los bosones con combinaciones sin repetición: el conteo bosónico admite ocupación múltiple (multiconjuntos: C(5,2) = 10, no C(3,3)).',
        'Olvidar que la exclusión de Pauli es sobre ESTADOS (niveles no degenerados aquí): con degeneración g, cada nivel admite hasta g fermiones.',
        'Perder términos al expandir (1+x₁)(1+x₂)(1+x₃): son 2³ = 8, agrupados 1+3+3+1 por número de partículas.',
        'Expandir −ln(1−x) ≈ −x (signo cambiado): el desarrollo correcto da +x a primer orden.',
        'Pedir x_k ≫ 1 para el límite clásico: es al revés — la ocupación debe ser diluida, x_k ≪ 1 (equivale a nλ_T³ ≪ 1).',
      ],
      links: [
        { label: 'Nota 18 · Las tres estadísticas', lessonId: 'sm-18' },
        { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
        { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
      ],
    },

    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 4 · De la caja al C_V del gas diatómico
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p4',
      number: 4,
      points: 5,
      themeLabel: 'Funciones de partición moleculares',
      title: 'De la caja al calor específico del nitrógeno: q_trans, q_rot y equipartición',
      statement:
        'Para una molécula diatómica a temperatura ambiente, la función de partición molecular factoriza por grados de libertad, $q=q_{\\text{trans}}\\,q_{\\text{rot}}$ (la vibración y los estados electrónicos están congelados a esa temperatura). Los espectros son:\n$$\\varepsilon_{\\text{trans}}=\\frac{h^{2}}{8ma^{2}}\\left(n_{x}^{2}+n_{y}^{2}+n_{z}^{2}\\right),\\qquad n_{x},n_{y},n_{z}=1,2,\\ldots$$\npara la partícula en una caja cúbica de lado $a$ (volumen $V=a^{3}$), y\n$$E_{J}=\\frac{\\hbar^{2}}{2I}J(J+1),\\qquad g_{J}=2J+1,\\qquad J=0,1,2,\\ldots$$\npara el rotador rígido de momento de inercia $I$. Se define la temperatura rotacional $\\theta_{r}=\\hbar^{2}/2Ik$. Para el N$_2$: $\\theta_{r}=2.88$ K. También: $k=1.381\\times10^{-23}$ J/K, $h=6.626\\times10^{-34}$ J s, $R=8.314$ J K$^{-1}$ mol$^{-1}$.',
      minutes: 25,
      literals: [
        {
          id: 'a',
          prompt:
            'Demuestre que la función de partición traslacional es $q_{\\text{trans}}=(2\\pi mkT/h^{2})^{3/2}\\,V$, aproximando la suma sobre $n$ por la integral gaussiana $\\int_{0}^{\\infty}e^{-\\alpha n^{2}}dn=(\\pi/4\\alpha)^{1/2}$, y justifique la aproximación comparando el espaciamiento del espectro con $kT$ para un gas típico.',
          expected:
            "$q=\\left[\\sum_n e^{-\\alpha n^2}\\right]^3$ con $\\alpha=h^2/8makT$; suma→integral da $(\\pi/4\\alpha)^{3/2}=(2\\pi mkT/h^2)^{3/2}a^3$",
          criteria: [
            'La suma triple factoriza en tres sumas idénticas porque el exponente es aditivo y cada eje es independiente.',
            'Se define α = h²/8ma²kT y se aplica la integral gaussiana dada.',
            'El álgebra reúne las constantes hasta (2πmkT/h²)^{3/2}a³, con a³ = V.',
            'La justificación cuantifica: h²/8ma² ≪ kT (para un átomo en una caja macroscópica, ~10⁻¹⁹), de modo que el espectro es casi continuo.',
            'Se reconoce esta q_trans como la misma q del problema 2 (literal c).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La función de partición traslacional de la Nota 19, derivada completa: de la suma triple sobre números cuánticos al resultado cerrado en $(V,T)$.',
            },
            {
              kind: 'knowledge',
              text: 'El espectro de la partícula en caja (Notas 13p y 19); la factorización de sumas por ejes; la aproximación «summation by an integral» de la Nota 19 con la integral gaussiana $\\int_{0}^{\\infty}e^{-\\alpha n^{2}}dn=\\tfrac12\\sqrt{\\pi/\\alpha}$; la escala $h^{2}/8ma^{2}$ del espaciamiento.',
            },
            {
              kind: 'approach',
              text: 'Escribir $q$ como suma triple; separarla en tres sumas de un eje por la aditividad del exponente; aproximar cada suma por la integral gaussiana; simplificar con $a^{3}=V$. Cerrar justificando la aproximación con la escala del espaciamiento.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — La suma triple.**\n$$q_{\\text{trans}}=\\sum_{n_{x}=1}^{\\infty}\\sum_{n_{y}=1}^{\\infty}\\sum_{n_{z}=1}^{\\infty}\\exp\\!\\left[-\\frac{\\beta h^{2}}{8ma^{2}}\\left(n_{x}^{2}+n_{y}^{2}+n_{z}^{2}\\right)\\right].$$\n**Paso 2 — Factorizar por ejes.** El exponente es una suma de un término por eje, así que la exponencial es un producto de tres factores y la suma triple se separa:\n$$q_{\\text{trans}}=\\left[\\sum_{n=1}^{\\infty}e^{-\\alpha n^{2}}\\right]^{3},\\qquad\\alpha\\equiv\\frac{\\beta h^{2}}{8ma^{2}}=\\frac{h^{2}}{8ma^{2}kT}.$$\n**Paso 3 — Aproximar la suma por la integral.** Si $\\alpha\\ll1$, la función $e^{-\\alpha n^{2}}$ varía lentamente con $n$ y la suma se aproxima por la integral dada:\n$$\\sum_{n=1}^{\\infty}e^{-\\alpha n^{2}}\\approx\\int_{0}^{\\infty}e^{-\\alpha n^{2}}\\,dn=\\left(\\frac{\\pi}{4\\alpha}\\right)^{1/2}$$\n(la integral se extiende desde 0: con $\\alpha\\ll1$ el primer término de la suma vale $e^{-\\alpha}\\approx1$, y el corrimiento de la frontera de 1 a 0 introduce una corrección relativa de orden $\\alpha$, del mismo tamaño que la que ya se desprecia al usar el continuo).\n**Paso 4 — Simplificar.**\n$$\\frac{\\pi}{4\\alpha}=\\frac{\\pi\\,8ma^{2}kT}{4h^{2}}=\\frac{2\\pi ma^{2}kT}{h^{2}},$$\nasí que\n$$q_{\\text{trans}}=\\left(\\frac{\\pi}{4\\alpha}\\right)^{3/2}=\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}a^{3}=\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}V.$$\n**Paso 5 — Justificar α ≪ 1.** El espaciamiento característico del espectro cerca del nivel bajo es $h^{2}/8ma^{2}$; para un átomo de helio ($m=6.65\\times10^{-27}$ kg) en una caja de $a=10$ cm:\n$$\\frac{h^{2}/8ma^{2}}{kT}=\\frac{(6.626\\times10^{-34})^{2}}{8(6.65\\times10^{-27})(0.10)(4.14\\times10^{-21})}\\approx2\\times10^{-19}\\ll1.$$\nEl espectro es continuo a todos los efectos prácticos: hay $\\sim10^{57}$ niveles bajo $kT$ — la suma es una integral con enorme margen. (Esta es la misma $q$ que el problema 2 usó como $q=V/\\lambda_{T}^{3}$: $\\lambda_{T}=h/\\sqrt{2\\pi mkT}$.)',
            },
            {
              kind: 'justification',
              text: 'La factorización del Paso 2 es exacta (mismo argumento que los problemas 1 y 3: sumas finitas separables sobre exponentes aditivos); la única aproximación es el Paso 3, y el Paso 5 la calibra: con espaciamientos relativos de $10^{-19}$, el error de la aproximación suma-integral es despreciable frente a cualquier medición termodinámica. La forma final solo depende de $V$ y $T$ (no de la forma de la caja para $a$ grande): esa universalidad es la que permitirá usar la misma $q_{\\text{trans}}$ en cualquier contenedor.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,q_{\\text{trans}}=\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}V\\,}$$\nválida mientras $h^{2}/8ma^{2}\\ll kT$ (espectro cuasi-continuo).',
            },
            {
              kind: 'interpretation',
              text: 'La $q$ traslacional crece con $V$ (más caja, más estados) y con $T$ (más energía térmica, más niveles accesibles): de esas dos dependencias saldrán, en el literal (c), la presión ($\\partial\\ln q/\\partial V$) y la energía ($\\partial\\ln q/\\partial T$) de todo el bloque de gases del curso. El número $q_{\\text{trans}}$ es astronómico ($\\sim10^{25}$ por molécula en condiciones estándar): la traslación está muy lejos de sus efectos cuánticos.',
            },
          ],
          links: [
            { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que a alta temperatura ($T\\gg\\theta_{r}$) la función de partición rotacional es\n$$q_{\\text{rot}}=\\sum_{J=0}^{\\infty}(2J+1)\\,e^{-\\theta_{r}J(J+1)/T}\\ \\approx\\ \\frac{T}{\\theta_{r}},$$\nusando la aproximación suma→integral con el cambio de variable $u=J(J+1)$, y evalúe $q_{\\text{rot}}$ para el N$_2$ a 300 K.',
          expected:
            '$\\int_0^\\infty(2J+1)e^{-\\theta_rJ(J+1)/T}dJ=\\int_0^\\infty e^{-\\theta_ru/T}du=T/\\theta_r$; para N₂: $q_{\\text{rot}}\\approx104\\approx10^{2}$',
          criteria: [
            'Se escribe la suma con la degeneración 2J+1 y el exponente en la forma θ_rJ(J+1)/T.',
            'El cambio de variable u = J(J+1) produce du = (2J+1)dJ, que absorbe exactamente la degeneración.',
            'La integral restante es ∫₀^∞ e^{−θ_ru/T}du = T/θ_r.',
            'Se justifica la aproximación: T ≫ θ_r implica que muchos niveles J contribuyen (J* ~ √(T/θ_r)).',
            'La evaluación numérica para N₂ da ~104.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La función de partición rotacional de la molécula diatómica en el límite de alta temperatura, con el cambio de variable que hace la degeneración $2J+1$ desaparecer limpiamente.',
            },
            {
              kind: 'knowledge',
              text: 'El rotador rígido con degeneración $2J+1$ (el «rigid rotator» del material de la Nota 18a); la temperatura rotacional $\\theta_{r}=\\hbar^{2}/2Ik$; la técnica suma→integral de la Nota 19 (la misma del literal (a)).',
            },
            {
              kind: 'approach',
              text: 'Escribir $q_{\\text{rot}}$ como suma sobre $J$ con la degeneración; aproximar por la integral; sustituir $u=J(J+1)$ cuyo diferencial es justo $(2J+1)\\,dJ$; evaluar la integral exponencial elemental.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — La suma con degeneración.** El nivel $J$ tiene energía $E_{J}=\\tfrac{\\hbar^{2}}{2I}J(J+1)=k\\theta_{r}J(J+1)$ y degeneración $g_{J}=2J+1$:\n$$q_{\\text{rot}}=\\sum_{J=0}^{\\infty}(2J+1)\\,e^{-\\theta_{r}J(J+1)/T}.$$\n**Paso 2 — Cuándo la suma es una integral.** El máximo del sumando está en $J^{*}$ tal que derivar el exponente da cero; el factor $e^{-\\theta_{r}J(J+1)/T}$ decae a partir de $J(J+1)\\sim T/\\theta_{r}$, es decir $J^{*}\\sim\\sqrt{T/\\theta_{r}}$. Si $T\\gg\\theta_{r}$, entonces $J^{*}\\gg1$: muchísimos niveles contribuyen y la suma es una integral con error relativo $\\sim1/J^{*}$.\n**Paso 3 — El cambio de variable.** Con\n$$u=J(J+1),\\qquad\\frac{du}{dJ}=2J+1,$$\nel factor de degeneración se absorbe exactamente:\n$$q_{\\text{rot}}\\approx\\int_{0}^{\\infty}(2J+1)\\,e^{-\\theta_{r}J(J+1)/T}\\,dJ=\\int_{0}^{\\infty}e^{-\\theta_{r}u/T}\\,du.$$\n**Paso 4 — La integral.** Elemental:\n$$\\int_{0}^{\\infty}e^{-\\theta_{r}u/T}\\,du=\\left[-\\frac{T}{\\theta_{r}}e^{-\\theta_{r}u/T}\\right]_{0}^{\\infty}=\\frac{T}{\\theta_{r}}.$$\n**Paso 5 — El N$_2$ a 300 K.** Con $\\theta_{r}=2.88$ K:\n$$\\frac{T}{\\theta_{r}}=\\frac{300}{2.88}\\approx104\\approx10^{2}.$$\nUnas cien estados rotacionales térmicamente accesibles: la rotación de una molécula pesada a temperatura ambiente es esencialmente clásica ($T/\\theta_{r}\\approx100\\gg1$, consistente con el Paso 2).',
            },
            {
              kind: 'justification',
              text: 'La degeneración $2J+1$ no es un adorno: es el número de orientaciones del momento angular para cada $J$, y su presencia es lo que hace que el cambio $u=J(J+1)$ funcione exactamente (el integrando se vuelve la derivada del exponente). La condición de validez es transparente: $T\\gg\\theta_{r}$ con $\\theta_{r}$ la escala de espaciamiento rotacional — para N$_2$ (2.88 K) sobra a 300 K, pero para el H$_2$ ($\\theta_{r}\\approx85$ K) la aproximación empieza a fallar por debajo de la temperatura ambiente, y con él la equipartición del literal (c).',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,q_{\\text{rot}}\\approx\\frac{T}{\\theta_{r}},\\qquad\\theta_{r}=\\frac{\\hbar^{2}}{2Ik};\\qquad q_{\\text{rot}}(\\mathrm{N_2},\\,300\\ \\mathrm{K})\\approx\\frac{300}{2.88}\\approx1.0\\times10^{2}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El resultado $q_{\\text{rot}}\\propto T$ es todo lo que el literal (c) necesita: una dependencia lineal con la temperatura aporta exactamente $kT$ de energía media (un término cuadrático clásico), y de ahí sale el $+1$ en el $C_{V}=\\tfrac52R$ del gas diatómico. Nótese el contraste de escalas: la rotación se «enciende» a unos pocos kelvin ($\\theta_r$), la traslación a $10^{-19}$ del espaciamiento, y la vibración del N$_2$ solo a $\\sim3370$ K: cada grado de libertad tiene su temperatura de encendido, y cuáles están encendidos a 300 K decide el calor específico.',
            },
          ],
          links: [
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
            { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
          ],
        },
        {
          id: 'c',
          prompt:
            'Ensamble la función de partición canónica del gas diatómico, $Q_{N}=(q_{\\text{trans}}\\,q_{\\text{rot}})^{N}/N!$, y demuestre que la energía interna es $U=\\tfrac52NkT$ y que $C_{V}=\\tfrac52Nk$. Compare el valor molar $\\tfrac52R=20.8$ J K$^{-1}$ mol$^{-1}$ con el medido para N$_2$ a 300 K ($C_{V}\\approx20.8$ J K$^{-1}$ mol$^{-1}$) y explique por qué la vibración no contribuye a esa temperatura.',
          usesFrom: 'las $q_{\\text{trans}}$ y $q_{\\text{rot}}$ de los literales (a) y (b)',
          expected:
            "$\\ln Q_{N}=N[\\ln q_{\\text{trans}}+\\ln q_{\\text{rot}}]-\\ln N!$ y $U=NkT^{2}(\\tfrac{3}{2T}+\\tfrac{1}{T})=\\tfrac52NkT$; $C_{V}=\\tfrac52Nk$; N$_2$ medido $\\approx20.8$ J K$^{-1}$ mol$^{-1}$",
          criteria: [
            'Se ensambla lnQ_N con las dos q y el −ln N!, y se observa que solo los términos en T aportan a U.',
            'Las derivadas ∂lnq_trans/∂T = 3/(2T) y ∂lnq_rot/∂T = 1/T se justifican con las dependencias de las q.',
            'El −ln N! se declara inerte para U (no depende de T) pero necesario para S y P.',
            'C_V = (5/2)Nk se compara con (5/2)R = 20.8 J/K·mol y con el valor medido.',
            'La vibración se excluye con su escala: θ_vib(N₂) ≈ 3374 K ≫ 300 K, excitación ~e^{−11} despreciable.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La energía interna y el calor específico del gas diatómico a temperatura ambiente, ensamblando las funciones de partición moleculares, con la comparación contra el valor medido del nitrógeno.',
            },
            {
              kind: 'knowledge',
              text: 'El ensamblaje $Q_{N}=q^{N}/N!$ del gas ideal (Nota 19); la receta $U=kT^{2}(\\partial\\ln Q/\\partial T)_{N,V}$ (Notas 16 y 19); las dependencias $q_{\\text{trans}}\\propto T^{3/2}V$ y $q_{\\text{rot}}\\propto T$; la equipartición como resultado; la escala vibracional del N$_2$.',
            },
            {
              kind: 'approach',
              text: 'Escribir $\\ln Q_{N}$ con las dos $q$; identificar las dependencias con $T$; derivar con la receta canónica; obtener $C_{V}$; cerrar con la comparación experimental y la exclusión de la vibración.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El logaritmo de Q.** Con $q=q_{\\text{trans}}\\,q_{\\text{rot}}$ (factorización por grados de libertad, Nota 18a) y la corrección de indistinguibilidad:\n$$\\ln Q_{N}=N\\ln q_{\\text{trans}}+N\\ln q_{\\text{rot}}-\\ln N!.$$\n**Paso 2 — Las dependencias con T.** De los literales (a) y (b):\n$$q_{\\text{trans}}=\\left(\\frac{2\\pi mk}{h^{2}}\\right)^{3/2}V\\,T^{3/2}\\ \\Longrightarrow\\ \\ln q_{\\text{trans}}=\\tfrac32\\ln T+\\text{ctes.},\\qquad\\frac{\\partial\\ln q_{\\text{trans}}}{\\partial T}=\\frac{3}{2T},$$\n$$q_{\\text{rot}}\\approx\\frac{T}{\\theta_{r}}\\ \\Longrightarrow\\ \\frac{\\partial\\ln q_{\\text{rot}}}{\\partial T}=\\frac1T.$$\n**Paso 3 — El −ln N! es inerte.** El término $-\\ln N!$ no depende de $T$: no aporta a $U$. (No es inútil: es imprescindible para la entropía y la presión, como el Simulacro 1 demostró — pero la energía interna no lo siente.)\n**Paso 4 — La energía interna.** Con $U=kT^{2}(\\partial\\ln Q_{N}/\\partial T)_{N,V}$ y los Pasos 2–3:\n$$U=NkT^{2}\\left(\\frac{3}{2T}+\\frac{1}{T}\\right)=\\frac52NkT=\\frac52RT\\quad\\text{(por mol).}$$\n**Paso 5 — El calor específico.**\n$$C_{V}=\\left(\\frac{\\partial U}{\\partial T}\\right)_{N,V}=\\frac52Nk\\ \\Longrightarrow\\ C_{V,\\text{molar}}=\\frac52R=\\frac52(8.314)=20.8\\ \\mathrm{J\\,K^{-1}mol^{-1}}.$$\n**Paso 6 — La comparación con el experimento.** El valor medido para N$_2$ a 300 K es $C_{V}\\approx20.8$ J K$^{-1}$ mol$^{-1}$: coincidencia esencialmente exacta (la tabla del material de la Nota 18a muestra el mismo acuerdo para O$_2$). La estadística canónica predice el calor específico del aire con dos cifras significativas.\n**Paso 7 — Por qué la vibración no contribuye.** El modo vibracional del N$_2$ tiene espaciamiento $h\\nu/k\\approx3374$ K. A 300 K, la fracción de moléculas en el primer estado vibracional excitado es $\\sim e^{-3374/300}\\approx e^{-11}\\approx2\\times10^{-5}$: la vibración está congelada, con su $q_{\\text{vib}}$ aportando una constante (casi el punto cero) que no depende de $T$ — igual que el $-\\ln N!$, inerte para $U$. La vibración «se encenderá» (y $C_{V}$ subirá hacia $\\tfrac72R$) solo a temperaturas comparables a miles de kelvin: el argumento es el mismo del problema 1, literal (c) — cada grado de libertad discreto aporta solo cuando $kT$ alcanza su espaciamiento.',
            },
            {
              kind: 'justification',
              text: 'La receta del Paso 4 es la identidad canónica central (equivalente a $U=-\\partial\\ln Q/\\partial\\beta$); su aplicación exige separar correctamente qué depende de $T$ — de ahí el Paso 2, que convierte las funciones de partición en sus pendientes logarítmicas. La equipartición no se postuló: cayó del resultado. Cada término cuadrático clásico ($\\tfrac12kT$) aparece como una potencia de $T$ en $q$ (dos ejes rotacionales → $q\\propto T^{1}$; tres traslacionales → $q\\propto T^{3/2}$). La comparación del Paso 6 es la validación experimental del aparato completo del simulacro: ensemble canónico → factorización molecular → funciones de partición derivadas desde el espectro cuántico.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,U=\\frac52NkT,\\qquad C_{V}=\\frac52Nk=\\frac52R=20.8\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\,}$$\nMedido (N$_2$, 300 K): $C_{V}\\approx20.8$ J K$^{-1}$ mol$^{-1}$ — la vibración ($\\theta_{\\text{vib}}\\approx3374$ K) está congelada.',
            },
            {
              kind: 'interpretation',
              text: 'El resultado $\\tfrac52R$ es la respuesta a una pregunta clásica del siglo XIX: por qué el aire tiene $C_{V}=\\tfrac52R$ y no $\\tfrac32R$ (monoatómico) ni $\\tfrac72R$ (con vibración). La respuesta estadística es una regla de encendido por escalas: traslación (encendida siempre), rotación (encendida sobre unos pocos K), vibración (apagada salvo a miles de K). El mismo diagrama de escalas — con las estadísticas cuánticas de este simulacro en lugar de la Boltzmann — resolverá después los cristales (Einstein, Debye), los fotones y los metales: todo el bloque de aplicaciones del curso.',
            },
          ],
          links: [
            { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
            { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
          ],
        },
      ],
      commonMistakes: [
        'Olvidar la degeneración 2J+1 en q_rot: sin ella el cambio de variable u = J(J+1) no funciona y el resultado no es T/θ_r.',
        'Arrancar la suma rotacional desde J = 1: el espectro del rotador empieza en J = 0 (estado fundamental no degenerado en energía).',
        'En la energía interna, arrastrar términos independientes de T (incluido el −ln N!): solo las dependencias de T alimentan U.',
        'Declarar que la equipartición da 3kT por molécula diatómica: la vibración está congelada a 300 K, y solo trans (3/2) + rot (1) están activas.',
        'En q_trans, olvidar que la aproximación suma→integral exige h²/8ma² ≪ kT (espectro cuasi-continuo), no solo «T grande» sin escala.',
      ],
      links: [
        { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
        { label: 'Nota 18a · Factor de Boltzmann (McQuarrie)', lessonId: 'sm-18a' },
        { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
      ],
    },
  ],
}
