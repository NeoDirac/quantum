// ════════════════════════════════════════════════════════════════════════════
// TAREA 6 · parte A — Problemas 5.27 y 5.29 (Griffiths 1.ª ed., 1994)
// ════════════════════════════════════════════════════════════════════════════
// Enunciados parafraseados del libro; soluciones verificadas contra el
// solucionario del usuario (numeración de la 2.ª ed.: 5.30 y 5.33) y
// recomprobadas por cálculo directo. Texto pedagógico original.

import type { Tarea6Problem } from './types'

export const PART_A_PROBLEMS: Tarea6Problem[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 5.27 · La ley de desplazamiento de Wien
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't6-1',
    order: 1,
    number: '5.27',
    title: 'La ley de desplazamiento de Wien',
    tagline: 'De ρ(ω) a ρ(λ): cambia de variable con Jacobiano, maximiza con x = hc/λk_BT y gana la ley de Wien.',
    difficulty: 2,
    bookPage: 217,
    solutionManual: { problemNumber: '5.30', page: 148 },
    topics: ['cuerpo negro', 'cambio de variable', 'máximos', 'método numérico'],

    statement: [
      'La radiación de cuerpo negro en equilibrio a temperatura $T$ se describe con la **densidad espectral de Planck** por unidad de frecuencia angular (la ecuación 5.112 del libro):',
      '$$\\rho(\\omega)\\,d\\omega \\;=\\; \\frac{\\hbar\\,\\omega^{3}}{\\pi^{2}c^{3}}\\;\\frac{d\\omega}{e^{\\hbar\\omega/k_{B}T}-1}.$$',
      '**(a)** A partir de ella, encuentra la **densidad de energía por unidad de longitud de onda**, $\\rho(\\lambda)$ — la que integra $\\rho(\\lambda)\\,d\\lambda$ sobre el espectro. (El ancla conceptual: la energía contenida en un trocito de espectro no puede depender de la etiqueta con que midas ese trocito: $\\rho(\\omega)\\,d\\omega = \\rho(\\lambda)\\,d\\lambda$.)',
      '**(b)** Con tu resultado, deriva la **ley de desplazamiento de Wien** para la longitud de onda $\\lambda_{\\max}$ en la que la densidad espectral es máxima:',
      '$$\\lambda_{\\max}\\,T \\;=\\; 2{,}90\\times10^{-3}\\ \\mathrm{m\\cdot K},$$',
      'resolviendo numéricamente, a **tres cifras significativas**, la ecuación trascendente $(5 - x) = 5\\,e^{-x}$ que aparece al maximizar.',
    ],

    vignette: 'El profesor construyó $\\rho(\\omega)$ completa en la última clase (L47: fotones como bosones, la densidad de estados en $k$ y el resultado de Planck) — así que este problema solo añade dos movimientos: **traducir** la densidad de $\\omega$ a $\\lambda$ y **maximizar**. La recompensa es la ecuación 5.113 del libro: $\\lambda_{\\max}T = 2{,}90\\times10^{-3}\\ \\mathrm{m\\cdot K}$, el «termómetro» con el que la astronomía mide estrellas (el pico del espectro solar ronda $\\lambda = 500$ nm → $T \\approx 5800$ K). Y guarda la sutileza de oro: el máximo de $\\rho(\\omega)$ **no** es el mismo máximo — convertirlo ingenuamente con $c/\\omega_{\\max}$ da un número un $76\\ \\%$ mayor que $\\lambda_{\\max}$. Esa distinción cae en orales de física térmica desde hace un siglo; dominarla aquí es tenerla ganada para el lunes.',

    derivation: {
      intro: 'Tres movimientos: traducir intervalos, maximizar con la variable adimensional correcta y resolver una trascendente con tres cifras. Intenta cada paso con lápiz antes de revelarlo.',
      steps: [
        {
          title: 'La relación entre los intervalos',
          text: 'Longitud de onda y frecuencia están amarradas por $\\lambda\\,\\omega = 2\\pi c$. Despeja $\\omega = 2\\pi c/\\lambda$ y deriva:\n$$\\frac{d\\omega}{d\\lambda} = -\\frac{2\\pi c}{\\lambda^{2}} \\quad\\Longrightarrow\\quad |d\\omega| = \\frac{2\\pi c}{\\lambda^{2}}\\,d\\lambda.$$\nEl **signo** solo dice que $\\lambda$ y $\\omega$ corren en sentidos opuestos; una densidad habla del **tamaño** de su intervalo, nunca de su signo — trabaja con $|d\\omega|$.',
        },
        {
          title: 'Iguala la energía del mismo trocito de espectro',
          text: 'El trocito de radiación entre $\\omega$ y $\\omega+d\\omega$ es físicamente el mismo que vive entre $\\lambda$ y $\\lambda+d\\lambda$; su energía no puede depender de la etiqueta:\n$$\\rho(\\lambda)\\,d\\lambda = \\rho(\\omega)\\,|d\\omega| \\quad\\Longrightarrow\\quad \\rho(\\lambda) = \\rho(\\omega)\\,\\frac{2\\pi c}{\\lambda^{2}}.$$',
        },
        {
          title: 'Sustituye Planck con ω = 2πc/λ',
          text: 'El factor cúbico se abre limpio:\n$$\\frac{\\hbar\\,\\omega^{3}}{\\pi^{2}c^{3}} = \\frac{\\hbar\\,(2\\pi c)^{3}}{\\pi^{2}c^{3}\\lambda^{3}} = \\frac{(2\\pi)^{3}\\,\\hbar}{\\pi^{2}\\,\\lambda^{3}} = \\frac{8\\pi\\hbar}{\\lambda^{3}}.$$\nEl exponente, por su parte, pasa de $\\hbar\\omega/k_{B}T$ a $\\frac{\\hbar\\,(2\\pi c)}{\\lambda k_{B}T} = \\frac{hc}{\\lambda k_{B}T}$: el $h$ reúne al $2\\pi\\hbar$ y todo queda en longitudes de onda.',
        },
        {
          title: 'Cierra la contabilidad de constantes',
          text: 'Multiplica el cúbico por el Jacobiano $2\\pi c/\\lambda^{2}$:\n$$\\frac{8\\pi\\hbar}{\\lambda^{3}}\\cdot\\frac{2\\pi c}{\\lambda^{2}} = \\frac{16\\pi^{2}\\hbar c}{\\lambda^{5}} = \\frac{8\\pi\\,(2\\pi\\hbar)\\,c}{\\lambda^{5}} = \\frac{8\\pi h c}{\\lambda^{5}}.$$\nEl resultado — la parte **(a)** completa:\n$$\\boxed{\\;\\rho(\\lambda) = \\frac{8\\pi h c}{\\lambda^{5}}\\;\\frac{1}{e^{hc/\\lambda k_{B}T}-1}\\;}$$',
        },
        {
          title: 'Sanidad del resultado antes de maximizar',
          text: 'Unidades: $[hc/\\lambda^{5}] = \\mathrm{J\\cdot s\\cdot (m/s)}/\\mathrm{m^{5}} = \\mathrm{J/m^{4}}$ — energía por unidad de volumen y de longitud de onda ✓. Límites: $\\lambda \\to \\infty$ apaga el exponente exponencialmente y $\\lambda \\to 0$ mata con el $\\lambda^{-5}$; hay un máximo en medio, como debe ser.',
        },
        {
          title: 'La sustitución que gobierna el problema: x ≡ hc/(λk_BT)',
          text: 'Define la variable adimensional\n$$x \\equiv \\frac{hc}{\\lambda k_{B}T} = \\frac{a}{\\lambda}, \\qquad a \\equiv \\frac{hc}{k_{B}T},$$\nde modo que $\\lambda = a/x$. Escrita en función de $x$, la densidad queda $\\rho \\propto x^{5}/(e^{x}-1)$ con todo lo demás constante. Cuida el sentido: **λ decreciente ⇔ x creciente** — pero el mapeo es monótono, así que el máximo en $\\lambda$ aparece como máximo en $x$.',
        },
        {
          title: 'Maximiza por diferenciación logarítmica',
          text: 'Con $\\tilde\\rho(x) = x^{5}/(e^{x}-1)$: $\\ln\\tilde\\rho = 5\\ln x - \\ln(e^{x}-1)$, y derivar e igualar a cero da\n$$\\frac{5}{x} - \\frac{e^{x}}{e^{x}-1} = 0 \\quad\\Longrightarrow\\quad 5(e^{x}-1) = x\\,e^{x}.$$\nDivide entre $e^{x}$:\n$$\\boxed{\\;5\\left(1 - e^{-x}\\right) = x \\quad\\Longleftrightarrow\\quad (5 - x) = 5\\,e^{-x}.\\;}$$\nEs exactamente la trascendente del enunciado.',
        },
        {
          title: 'Localiza la raíz antes de iterar',
          text: 'En $x = 5$: izquierda $0$, derecha $5e^{-5} \\approx 0{,}034$ — la izquierda ya pasó. En $x = 4$: izquierda $1$, derecha $5e^{-4} \\approx 0{,}092$ — la izquierda manda. La raíz física vive en $(4, 5)$, pegada a $5$. (La «raíz» $x = 0$ es espuria: corresponde a $\\lambda \\to \\infty$, donde la densidad se anula — ahí no hay máximo.)',
        },
        {
          title: 'Punto fijo: x = 5(1 − e^(−x))',
          text: 'Escribe la ecuación como $x = 5(1-e^{-x})$ e itera desde $x_{0} = 4$:\n$$4 \\;\\to\\; 4{,}908 \\;\\to\\; 4{,}963 \\;\\to\\; 4{,}9651 \\;\\to\\; 4{,}9651,$$\nconverge rapidísimo (la derivada del lado derecho es $5e^{-x} \\approx 0{,}034$ allí: contracción fuerte). La raíz es $x = 4{,}9651$: a **tres cifras significativas**, $x \\approx 4{,}97$. El solucionario cita $4{,}966$ — la misma raíz con el redondeo corrido una cifra; cualquiera de las dos formas vale.',
        },
        {
          title: 'Construye la ley de Wien',
          text: 'Del máximo $x_{\\max} = 4{,}965$: $\\lambda_{\\max} = a/x = \\frac{hc}{4{,}965\\,k_{B}T}$, y por tanto\n$$\\boxed{\\;\\lambda_{\\max}\\,T = \\frac{hc}{4{,}965\\,k_{B}} = 2{,}898\\times10^{-3}\\ \\mathrm{m\\cdot K} \\approx 2{,}90\\times10^{-3}\\ \\mathrm{m\\cdot K}.\\;}$$\nEs la ecuación 5.113 del libro. Chequeo numérico: $hc/k_{B} = 1{,}438\\times10^{-2}\\ \\mathrm{m\\cdot K}$; dividido entre $4{,}965$ da $2{,}898\\times10^{-3}$ ✓.',
        },
        {
          title: 'La sutileza de oro: el máximo en ω NO es este',
          text: 'Si maximizas $\\rho(\\omega)$ con $y \\equiv \\hbar\\omega/k_{B}T$ obtienes $3(1-e^{-y}) = y$, con raíz $y = 2{,}821$ — un máximo **distinto**. Convertirlo ingenuamente con $\\lambda = c/\\omega_{\\max}$ daría $\\lambda T = hc/(2{,}821\\,k_{B}) = 5{,}10\\times10^{-3}\\ \\mathrm{m\\cdot K}$: un $76\\ \\%$ por encima de la ley de Wien. No es un error de cálculo: $\\rho(\\lambda)$ y $\\rho(\\omega)$ pesan el espectro con medidas distintas ($d\\lambda$ y $d\\omega$ no son proporcionales), y el máximo de una densidad no se traslada al cambiar la variable. Dilo así en el oral y el punto es tuyo.',
        },
      ],
    },

    keyResults: [
      { label: 'Densidad espectral en λ', latex: '\\rho(\\lambda) = \\frac{8\\pi h c}{\\lambda^{5}}\\;\\frac{1}{e^{hc/\\lambda k_{B}T}-1}', note: 'La parte (a): Planck traducida intervalo a intervalo, con h en lugar de ħ.' },
      { label: 'Ecuación de Wien', latex: '5\\,(1 - e^{-x}) = x \\;\\Longleftrightarrow\\; (5 - x) = 5\\,e^{-x}', note: 'Con x ≡ hc/(λk_BT); la raíz x = 0 es espuria.' },
      { label: 'Raíz de la trascendente', latex: 'x = 4{,}965 \\quad (3\\ \\text{cifras sig.:}\\ 4{,}97)', note: 'Punto fijo x = 5(1−e^(−x)) desde x₀ = 4; el solucionario cita 4.966 (misma raíz).' },
      { label: 'Ley de desplazamiento de Wien', latex: '\\lambda_{\\max}T = \\frac{hc}{4{,}965\\,k_{B}} = 2{,}90\\times10^{-3}\\ \\mathrm{m\\cdot K}', note: 'La ecuación 5.113 del libro; el «termómetro» de las estrellas.' },
      { label: 'Máximo en frecuencia (no confundir)', latex: '\\frac{\\hbar\\,\\omega_{\\max}}{k_{B}T} = 2{,}821 \\;\\neq\\; \\frac{hc}{\\lambda_{\\max}k_{B}T} = 4{,}965', note: 'Los máximos de ρ(ω) y ρ(λ) no se corresponden: son densidades en medidas distintas.' },
    ],

    hints: [
      {
        id: 'p27-1',
        kind: 'reconocimiento',
        title: '¿Qué pide la parte (a), exactamente?',
        text: 'Un cambio de variable de una **densidad**, no de una función: las densidades espectrales viven pegadas a su intervalo ($\\rho(\\omega)\\,d\\omega$ es «energía por volumen en este trocito»). Señales: el enunciado entrega una densidad en $\\omega$ y pide la que integra $d\\lambda$; la herramienta será un Jacobiano, nunca una sustitución punto a punto.',
        application: {
          intro: 'Reconocimiento aplicado a este problema:',
          steps: [
            { title: 'Identifica el objeto', text: '$\\rho(\\omega)$ es una densidad espectral: energía por unidad de volumen y por unidad de $\\omega$. Traducirla a $\\lambda$ exige redistribuirla sobre $d\\lambda$.' },
            { title: 'Fíjate en qué es invariante', text: 'La energía de un trocito físico de espectro no depende de cómo lo etiquetes. Ese invariante es el ancla de toda la parte (a).' },
            { title: 'Anticipa la herramienta', text: 'Un cambio de variable con Jacobiano: $d\\omega \\leftrightarrow d\\lambda$ vía $\\lambda\\omega = 2\\pi c$.' },
            { title: 'Predice la forma del resultado', text: 'Planck en $\\lambda$ tendrá $\\lambda^{-5}$ — tres potencias de $\\omega^{3}$ más dos del Jacobiano — y la misma estructura exponencial.' },
          ],
        },
      },
      {
        id: 'p27-2',
        kind: 'planteamiento',
        title: 'La regla de oro: igual energía, intervalos correspondientes',
        text: 'Escribe primero la igualdad física y traduce después: $\\rho(\\lambda)\\,d\\lambda = \\rho(\\omega)\\,|d\\omega|$ con $\\lambda\\,\\omega = 2\\pi c$. Todo lo demás es sustituir. Plantearlo así evita el error clásico de «evaluar» $\\rho(\\omega)$ en $\\omega = 2\\pi c/\\lambda$ y llamar a eso $\\rho(\\lambda)$.',
        application: {
          intro: 'El planteamiento, en tres líneas:',
          steps: [
            { title: 'Línea 1: la relación entre variables', text: '$\\omega = 2\\pi c/\\lambda$ — la relación de onda plana ($\\omega = 2\\pi\\nu$ con $\\nu = c/\\lambda$).' },
            { title: 'Línea 2: los intervalos', text: '$|d\\omega| = \\frac{2\\pi c}{\\lambda^{2}}\\,d\\lambda$ — derivando y tomando el tamaño del intervalo.' },
            { title: 'Línea 3: la igualdad de energías', text: '$\\rho(\\lambda) = \\rho(\\omega)\\,\\frac{2\\pi c}{\\lambda^{2}}$ — con el $\\rho(\\omega)$ evaluado en $\\omega = 2\\pi c/\\lambda$.' },
            { title: 'Y nada más', text: 'No hay que adivinar nada: sustituye Planck y junta constantes. La parte (a) es pura contabilidad.' },
          ],
        },
      },
      {
        id: 'p27-3',
        kind: 'tecnica',
        title: 'La derivada que nunca falla: dω/dλ = −2πc/λ²',
        text: 'Deriva $\\omega = 2\\pi c\\,\\lambda^{-1}$: $\\frac{d\\omega}{d\\lambda} = -\\frac{2\\pi c}{\\lambda^{2}}$. El signo negativo dice que el espectro corre en sentidos opuestos en las dos etiquetas; para una densidad importa el **tamaño** del intervalo, así que trabaja con $|d\\omega|$. Si tu $\\rho(\\lambda)$ sale negativa, perdiste el signo por el camino.',
        application: {
          intro: 'La derivada y su uso, paso a paso:',
          steps: [
            { title: 'Deriva', text: '$\\frac{d}{d\\lambda}\\left(\\frac{2\\pi c}{\\lambda}\\right) = -\\frac{2\\pi c}{\\lambda^{2}}$.' },
            { title: 'Interpreta el signo', text: 'A mayor $\\lambda$, menor $\\omega$: las dos listas se recorren en sentidos opuestos. Para la energía del trocito, irrelevante.' },
            { title: 'Toma el tamaño', text: '$|d\\omega| = \\frac{2\\pi c}{\\lambda^{2}}\\,d\\lambda$ — esto es lo que entra en $\\rho(\\lambda)\\,d\\lambda = \\rho(\\omega)\\,|d\\omega|$.' },
            { title: 'Por qué la traducción no es trivial', text: 'El factor $2\\pi c/\\lambda^{2}$ vale más en el violeta que en el rojo: la traducción estira el lado azul del espectro. Por eso $\\rho(\\lambda)$ no es «$\\rho(\\omega)$ re-escrita»: pesa distinto cada región.' },
          ],
        },
      },
      {
        id: 'p27-4',
        kind: 'tecnica',
        title: 'Contabilidad de constantes: de ħ a h sin perder un 2π',
        text: 'La única delicadeza algebraica de la parte (a) es que $\\hbar$ llega rodeado de potencias de $2\\pi$. Reúnelas: $(2\\pi)^{3}\\hbar/\\pi^{2} = 8\\pi\\hbar$; multiplicado por el Jacobiano $2\\pi c/\\lambda^{2}$ da $16\\pi^{2}\\hbar c = 8\\pi(2\\pi\\hbar)c = 8\\pi h c$. Y en el exponente $\\hbar\\,\\omega = \\hbar(2\\pi c/\\lambda) = hc/\\lambda$. El $h$ final no es capricho de notación: es $2\\pi\\hbar$ reunido.',
        application: {
          intro: 'La contabilidad completa, una línea a la vez:',
          steps: [
            { title: 'Abre el cúbico', text: '$\\frac{\\hbar(2\\pi c/\\lambda)^{3}}{\\pi^{2}c^{3}} = \\frac{(2\\pi)^{3}\\hbar}{\\pi^{2}\\lambda^{3}} = \\frac{8\\pi\\hbar}{\\lambda^{3}}$ — porque $(2\\pi)^{3} = 8\\pi^{3}$ y sobra un solo $\\pi$.' },
            { title: 'Pega el Jacobiano', text: '$\\frac{8\\pi\\hbar}{\\lambda^{3}}\\cdot\\frac{2\\pi c}{\\lambda^{2}} = \\frac{16\\pi^{2}\\hbar c}{\\lambda^{5}}$ — cinco potencias de $\\lambda$, como se preveía.' },
            { title: 'Reúne el 2π', text: '$16\\pi^{2}\\hbar = 8\\pi(2\\pi\\hbar) = 8\\pi h$ — y queda $\\rho(\\lambda) = \\frac{8\\pi h c}{\\lambda^{5}}\\frac{1}{e^{hc/\\lambda k_{B}T}-1}$.' },
            { title: 'Verifica contra el solucionario', text: 'La forma $\\frac{16\\pi^{2}\\hbar c}{\\lambda^{5}(e^{2\\pi\\hbar c/k_{B}T\\lambda}-1)}$ que cita el solucionario es literalmente la tuya con el $2\\pi\\hbar$ sin recoger.' },
          ],
        },
      },
      {
        id: 'p27-5',
        kind: 'planteamiento',
        title: 'Maximizar: elige la variable adimensional x = a/λ',
        text: 'Para maximizar una expresión exponencial en $1/\\lambda$, el movimiento estándar es definir $x \\equiv hc/(\\lambda k_{B}T) = a/\\lambda$: la densidad queda $\\propto x^{5}/(e^{x}-1)$ y la derivada es de libro. La dirección importa ($\\lambda$ y $x$ corren en sentidos opuestos), pero el mapeo es monótono: los extremos se conservan.',
        application: {
          intro: 'La sustitución aplicada a esta densidad:',
          steps: [
            { title: 'Define x y a', text: '$x = hc/(\\lambda k_{B}T)$ (adimensional) y $a = hc/k_{B}T$ (una longitud): $\\lambda = a/x$.' },
            { title: 'Re-escríbela', text: '$\\rho = \\frac{8\\pi h c}{a^{5}}\\,\\frac{x^{5}}{e^{x}-1}$ — todo lo demás es constante y no toca el máximo.' },
            { title: 'Cuida el sentido', text: 'λ decreciente ⇔ x creciente: el máximo de $\\rho$ en $\\lambda$ aparece como máximo de $x^{5}/(e^{x}-1)$ en $x$ — sin cambio de sentido que corregir.' },
            { title: 'Por qué no derivar directo en λ', text: 'Puedes — diferenciación logarítmica de $\\lambda^{-5}(e^{a/\\lambda}-1)^{-1}$ llega a lo mismo — pero con más tinta y más riesgo de signo.' },
          ],
        },
      },
      {
        id: 'p27-6',
        kind: 'tecnica',
        title: 'La trascendente, por diferenciación logarítmica',
        text: 'De $\\tilde\\rho = x^{5}(e^{x}-1)^{-1}$: $\\ln\\tilde\\rho = 5\\ln x - \\ln(e^{x}-1)$; derivar e igualar a cero da $\\frac{5}{x} = \\frac{e^{x}}{e^{x}-1}$, que re-ordenada es $5(1-e^{-x}) = x$, es decir $(5-x) = 5e^{-x}$. La logarítmica evita la regla del producto y hace la derivada casi mental.',
        application: {
          intro: 'La derivada, línea por línea:',
          steps: [
            { title: 'Logaritmo', text: '$\\ln\\tilde\\rho = 5\\ln x - \\ln(e^{x}-1)$.' },
            { title: 'Deriva e iguala', text: '$\\frac{5}{x} - \\frac{e^{x}}{e^{x}-1} = 0$.' },
            { title: 'Re-ordena', text: '$5(e^{x}-1) = x\\,e^{x}$; divide entre $e^{x}$: $5(1-e^{-x}) = x$, o $(5-x) = 5e^{-x}$.' },
            { title: 'Revisa la raíz espuria', text: '$x = 0$ satisface la ecuación pero corresponde a $\\lambda \\to \\infty$, donde la densidad se anula: no es el máximo. La raíz física está en $(4, 5)$.' },
          ],
        },
      },
      {
        id: 'p27-7',
        kind: 'tecnica',
        title: 'Resuelve la trascendente: punto fijo (o Newton)',
        text: 'Las trascendentes no se despejan: se **iteran**. La forma $x = 5(1-e^{-x})$ invita a punto fijo: parte de $x_{0} = 4$ y repite. Alternativa: Newton sobre $f(x) = 5 - x - 5e^{-x}$ con $f\'(x) = -1 + 5e^{-x}$. Ambas llegan a $x = 4{,}9651$ en tres o cuatro pasos.',
        application: {
          intro: 'El punto fijo, iteración por iteración:',
          steps: [
            { title: 'Semilla', text: '$x_{0} = 4$ — ya sabes que la raíz vive en $(4, 5)$.' },
            { title: 'Itera', text: '$x_{1} = 5(1-e^{-4}) = 4{,}908$; $x_{2} = 5(1-e^{-4{,}908}) = 4{,}963$; $x_{3} = 4{,}9651$; $x_{4} = 4{,}9651$ — clavado.' },
            { title: 'Por qué converge', text: 'El lado derecho $g(x) = 5(1-e^{-x})$ tiene $g\' = 5e^{-x} \\approx 0{,}034$ cerca de la raíz: contracción fuerte, converge a la primera.' },
            { title: 'Redondea con criterio', text: 'Tres cifras significativas: $x \\approx 4{,}97$. Trabajar con $x = 4{,}965$ (o el $4{,}966$ del solucionario — misma raíz) no cambia las cifras que importan de la ley de Wien.' },
          ],
        },
      },
      {
        id: 'p27-8',
        kind: 'verificacion',
        title: 'Los tres chequeos de oro antes de escribir 5.113',
        text: '(1) **Unidades**: $hc/k_{B}$ tiene unidades $\\mathrm{m\\cdot K}$ y dividirlo entre un número puro conserva $\\mathrm{m\\cdot K}$ ✓. (2) **Valor numérico**: $hc/k_{B} = 1{,}438\\times10^{-2}\\ \\mathrm{m\\cdot K}$; entre $4{,}965$ da $2{,}898\\times10^{-3}$ ✓. (3) **Límite físico**: mayor $T$ empuja $\\lambda_{\\max}$ menor (más caliente, más azul) — la ley se desplaza como su nombre dice.',
        application: {
          intro: 'Ejecuta los tres chequeos:',
          steps: [
            { title: 'Chequeo de unidades', text: '$[hc/k_{B}] = \\mathrm{J\\cdot s\\cdot (m/s)}/\\mathrm{(J/K)} = \\mathrm{m\\cdot K}$, y $\\lambda_{\\max}T$ queda en $\\mathrm{m\\cdot K}$ ✓.' },
            { title: 'Chequeo numérico', text: '$\\frac{1{,}438\\times10^{-2}}{4{,}965} = 2{,}898\\times10^{-3}\\ \\mathrm{m\\cdot K}$, redondeado $2{,}90\\times10^{-3}$ ✓ — coincide con la 5.113 del libro.' },
            { title: 'Chequeo de límite', text: 'El Sol ($\\approx 5800$ K) pica cerca de $500$ nm (el verde del visible); una estrella de $3000$ K pica cerca de $970$ nm (infrarrojo) — el desplazamiento es real y medible.' },
          ],
        },
      },
      {
        id: 'p27-9',
        kind: 'interpretacion',
        title: 'La trampa clásica: el máximo de ρ(ω) no es este',
        text: 'Maximizar $\\rho(\\omega)$ con $y \\equiv \\hbar\\omega/k_{B}T$ da $3(1-e^{-y}) = y$ con raíz $y = 2{,}821$. Si «conviertes» ese máximo con $\\lambda = c/\\omega_{\\max}$ obtienes $\\lambda T = hc/(2{,}821\\,k_{B}) = 5{,}10\\times10^{-3}\\ \\mathrm{m\\cdot K}$ — un $76\\ \\%$ más que la ley de Wien. Error conceptual, no numérico: $\\rho(\\lambda)$ y $\\rho(\\omega)$ pesan el espectro con medidas distintas ($d\\lambda$ y $d\\omega$ no son proporcionales) y el máximo de una densidad no se traslada al cambiar la variable.',
        application: {
          intro: 'Qué pasa exactamente:',
          steps: [
            { title: 'El otro máximo', text: 'En $\\rho(\\omega)$: $3(1-e^{-y}) = y$ → $y = 2{,}821$, es decir $\\hbar\\omega_{\\max} = 2{,}821\\,k_{B}T$.' },
            { title: 'La conversión ingenua (incorrecta)', text: '$\\lambda T = \\frac{hc}{2{,}821\\,k_{B}} = 5{,}10\\times10^{-3}\\ \\mathrm{m\\cdot K}$ — muy lejos de $2{,}90\\times10^{-3}$.' },
            { title: 'Por qué falla', text: 'El máximo de la densidad por unidad de $\\omega$ no es el de la densidad por unidad de $\\lambda$: el Jacobiano $d\\omega/d\\lambda$ re-pesa las regiones y desplaza el pico.' },
            { title: 'Cómo decirlo en el oral', text: '«Los dos máximos responden a preguntas distintas — energía por unidad de $\\omega$ contra energía por unidad de $\\lambda$ — y las densidades no se convierten punto a punto: se convierten intervalo a intervalo».' },
          ],
        },
      },
      {
        id: 'p27-10',
        kind: 'interpretacion',
        title: 'Qué se lleva el examen: la ley como termómetro',
        text: 'En clase (L47) ya construiste $\\rho(\\omega)$: fotones como bosones, densidad de estados $\\propto \\omega^{2}$, ocupación de Bose-Einstein. Este problema añade el cambio de variable y el máximo — con eso la ley de Wien queda «pagada». Su uso astronómico es la pregunta cálida del oral: mide el pico del espectro de una estrella y su $T$ sale sin tocar nada más.',
        application: {
          intro: 'Cómo defenderlo en 60 segundos:',
          steps: [
            { title: 'Lo que ya tenías', text: 'La construcción de $\\rho(\\omega)$ de L47 — esta tarea solo traduce intervalos y maximiza.' },
            { title: 'La cadena de dos pasos', text: '(a) Jacobiano → $\\rho(\\lambda)$ con $h$; (b) $x = hc/\\lambda k_{B}T$ → $(5-x) = 5e^{-x}$ → $x = 4{,}965$ → $\\lambda_{\\max}T = 2{,}90\\times10^{-3}\\ \\mathrm{m\\cdot K}$.' },
            { title: 'El detalle que impresiona', text: 'Pico solar $\\approx 500$ nm → $T \\approx 5800$ K: la ley funciona como termómetro de estrellas a parsecs de distancia.' },
            { title: 'Y la pregunta capciosa', text: '«¿Y el máximo en frecuencia?» — responde que es otro número ($2{,}821$, no $4{,}965$) y explica por qué (pista 9).' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: 'La respuesta: **(a)** $\\rho(\\lambda) = \\dfrac{8\\pi h c}{\\lambda^{5}}\\;\\dfrac{1}{e^{hc/\\lambda k_{B}T}-1}$ — la densidad de Planck por unidad de longitud de onda.\n\n**(b)** Con $x \\equiv \\dfrac{hc}{\\lambda k_{B}T}$, el máximo cumple $(5 - x) = 5e^{-x}$, cuya raíz es $x = 4{,}965$; por tanto\n$$\\lambda_{\\max}\\,T = \\frac{hc}{4{,}965\\,k_{B}} = 2{,}90\\times10^{-3}\\ \\mathrm{m\\cdot K},$$\nla ley de desplazamiento de Wien (ecuación 5.113 del libro).',
      note: 'Solucionario (2.ª ed.), problema 5.30, p. 148 — numeración por contenido, verificada.',
    },

    examQuestions: [
      { id: 'eq27-1', q: 'Escribe $\\rho(\\lambda)$ a partir de la $\\rho(\\omega)$ de Planck y explica la contabilidad de constantes que reúne el $h$.', hintIndex: 3 },
      { id: 'eq27-2', q: '¿Por qué la traducción correcta es $\\rho(\\omega)\\,d\\omega = \\rho(\\lambda)\\,d\\lambda$ y no «sustituir $\\omega = 2\\pi c/\\lambda$ en $\\rho$»? ¿Qué papel juega el Jacobiano?', hintIndex: 1 },
      { id: 'eq27-3', q: 'Deriva la ecuación $(5 - x) = 5e^{-x}$ a partir de la maximización de $\\rho(\\lambda)$, con $x = hc/\\lambda k_{B}T$.', hintIndex: 5 },
      { id: 'eq27-4', q: 'Resuelve la trascendente a tres cifras significativas y construye la constante de Wien. ¿Qué método numérico usarías?', hintIndex: 6 },
      { id: 'eq27-5', q: 'Si tomas el máximo de $\\rho(\\omega)$ y lo conviertes con $\\lambda = c/\\omega_{\\max}$, ¿qué número sale y por qué no es la ley de Wien?', hintIndex: 8 },
      { id: 'eq27-6', q: 'El espectro del Sol pica cerca de $\\lambda = 500$ nm: ¿qué temperatura da la ley de Wien y qué supone físicamente ese uso?', hintIndex: 9 },
    ],

    commonMistakes: [
      'Sustituir sin Jacobiano: escribir $\\rho(\\lambda)$ como «$\\rho(\\omega)$ con $\\omega = 2\\pi c/\\lambda$» — falta el factor $2\\pi c/\\lambda^{2}$ y el resultado ni siquiera tiene las unidades de una densidad en $\\lambda$.',
      'Arrastrar el signo de $d\\omega/d\\lambda = -2\\pi c/\\lambda^{2}$ hasta la respuesta: el intervalo de una densidad es un **tamaño**; trabaja con $|d\\omega|$.',
      'Dejar la respuesta con $16\\pi^{2}\\hbar$ y $2\\pi\\hbar c$ mezclados: la forma limpia $8\\pi hc/\\lambda^{5}$ (con $h$) es la que espera el solucionario.',
      'Aceptar la raíz espuria $x = 0$ de $(5-x) = 5e^{-x}$: en $\\lambda \\to \\infty$ la densidad se anula — el máximo está entre $4$ y $5$.',
      'Convertir el máximo de $\\rho(\\omega)$ con $c/\\omega_{\\max}$: sale $5{,}10\\times10^{-3}\\ \\mathrm{m\\cdot K}$, no la ley de Wien — los máximos de densidades en variables distintas no se corresponden.',
      'Redondear antes de converger: con tres cifras, $x \\approx 4{,}97$ (raíz $4{,}9651$); entregar «$5$» o «$4{,}6$» cuesta el punto numérico.',
    ],

    ch5Prerequisites: ['ch5-57'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5.29 · Contar estados de tres partículas
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't6-2',
    order: 2,
    number: '5.29',
    title: 'Contar estados de tres partículas',
    tagline: 'Tres partículas y tres estados: 27 si las etiquetas mandan, 10 si se abrazan (bosones), 1 si se excluyen (fermiones) — y dos formas independientes de contarlo.',
    difficulty: 1,
    bookPage: 218,
    solutionManual: { problemNumber: '5.33', page: 150 },
    topics: ['partículas idénticas', 'simetrización', 'combinatoria', 'principio de Pauli'],

    statement: [
      'Considera **tres partículas** y **tres estados de una partícula distintos**: $\\psi_a(x)$, $\\psi_b(x)$ y $\\psi_c(x)$. Las partículas pueden ocupar los estados en cualquier combinación — nada exige que terminen en estados distintos.',
      '¿Cuántos **estados de tres partículas** (linealmente independientes) se pueden construir con ellas? Responde en los tres casos:',
      '**(a)** las tres partículas son **distinguibles**;',
      '**(b)** son idénticas y son **bosones**;',
      '**(c)** son idénticas y son **fermiones**.',
    ],

    vignette: 'Es literalmente la **pregunta oral 3 en miniatura**: el examen preguntará por el conteo de estados de partículas idénticas y este problema es el mismo hueso con números pequeños. En clase ya construiste el caso $N = 2$ (L42/L43: $\\Psi_{\\pm}$, el operador de intercambio y el $\\delta_{ab}$ que mata al fermión con $a = b$); aquí el conteo se generaliza y se vuelve **combinatoria pura**: distinguibles $k^{N}$, bosones $\\binom{N+k-1}{N}$, fermiones $\\binom{k}{N}$. El fondo conceptual es el que el oral premia: qué cuenta un «estado» (un rayo del espacio de Hilbert con la simetría correcta) y por qué el fermión no queda en cero — los tres pueden ocupar $\\psi_a$, $\\psi_b$ y $\\psi_c$ uno cada uno, y ese determinante de Slater es exactamente un estado.',

    derivation: {
      intro: 'Dos movimientos: montar la base de productos y contarla dos veces (por etiquetas y por configuraciones de ocupación), e imponer después la simetría que exige cada estadística. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Monta el espacio de producto',
          text: 'El espacio de las tres partículas tiene por base los **productos etiquetados**\n$$\\psi_{n_1}(x_1)\\,\\psi_{n_2}(x_2)\\,\\psi_{n_3}(x_3), \\qquad n_1, n_2, n_3 \\in \\{a, b, c\\},$$\ncon $x_i$ la coordenada de la partícula $i$. El estado más general es la superposición de todos ellos, con un coeficiente $c_{n_1n_2n_3}$ por producto.',
        },
        {
          title: 'Parte (a): cada partícula elige con libertad',
          text: 'Con las partículas etiquetadas, cada una escoge uno de los tres estados sin consultar a las demás: $3\\times3\\times3 = 27$ productos básicos, linealmente independientes. ¿Por qué son distintos como vectores? Porque intercambiar etiquetas cambia el vector: «(1 en $a$, 2 en $b$, 3 en $c$)» y «(1 en $b$, 2 en $a$, 3 en $c$)» son direcciones distintas del espacio de Hilbert.',
        },
        {
          title: 'Reorganiza por configuraciones de ocupación',
          text: 'Para contar con método, agrupa los productos por sus **números de ocupación** $(N_a, N_b, N_c)$ con $N_a + N_b + N_c = 3$: hay 3 del tipo $(3,0,0)$ ($aaa$, $bbb$, $ccc$), 6 del tipo $(2,1,0)$ ($aab$, $aac$, $bba$, $bbc$, $cca$, $ccb$) y 1 del tipo $(1,1,1)$ ($abc$). **Diez configuraciones** en total — esa tabla es el esqueleto de las tres respuestas.',
        },
        {
          title: 'Parte (a) por configuraciones: el doble chequeo',
          text: 'Una configuración $(N_a, N_b, N_c)$ admite $\\dfrac{3!}{N_a!\\,N_b!\\,N_c!}$ asignaciones de etiquetas: $(3,0,0)$ lleva 1; $(2,1,0)$ lleva $\\frac{3!}{2!\\,1!} = 3$ (cuál etiqueta va sola); $(1,1,1)$ lleva $3! = 6$ (todas las bijecciones etiqueta→estado). Total:\n$$3\\cdot 1 + 6\\cdot 3 + 1\\cdot 6 = 27. \\;\\checkmark$$\nDos conteos independientes (elección libre y configuraciones) coinciden — ese doble chequeo es el que querrás tener en el oral.',
        },
        {
          title: 'Parte (b): solo sobrevive lo totalmente simétrico',
          text: 'Si las partículas son idénticas, el estado físico no puede distinguir «quién» está en cada estado: exige invariancia bajo intercambio. Por cada **configuración de ocupación** queda exactamente **un** estado bosónico: la combinación totalmente simétrica de todos los productos con esos números de ocupación. Diez configuraciones → diez estados bosónicos.',
        },
        {
          title: 'Enumera los diez estados bosónicos',
          text: '$aaa$, $bbb$, $ccc$ (**3**: un solo producto, sin nada que simetrizar); $aab$, $aac$, $bba$, $bbc$, $cca$, $ccb$ (**6**: cada uno la combinación simétrica de $3!/2! = 3$ productos); y $abc$ (**1**: la combinación simétrica de los $3! = 6$ productos). Total: $3 + 6 + 1 = 10$.',
        },
        {
          title: 'Escribe dos de ellos, con su normalización',
          text: 'Como los $\\psi$ son ortonormales, los $m$ productos de una combinación simétrica son ortonormales entre sí y el prefactor correcto es $1/\\sqrt{m}$:\n$$\\Psi_{aab} = \\tfrac{1}{\\sqrt{3}}\\left[\\psi_a(x_1)\\psi_a(x_2)\\psi_b(x_3) + \\psi_a(x_1)\\psi_b(x_2)\\psi_a(x_3) + \\psi_b(x_1)\\psi_a(x_2)\\psi_a(x_3)\\right],$$\ny $\\Psi_{abc} = \\tfrac{1}{\\sqrt{6}}$ (suma de los seis órdenes de $\\psi_a\\psi_b\\psi_c$ sobre $x_1, x_2, x_3$). Normas: $3\\times\\tfrac{1}{3} = 1$ ✓ y $6\\times\\tfrac{1}{6} = 1$ ✓.',
        },
        {
          title: 'Parte (b) por fórmula: barras y estrellas',
          text: 'Contar estados bosónicos es repartir 3 partículas idénticas entre 3 estados: alinear **3 barras y 2 separadores**, y contar las posiciones de los separadores entre 5 símbolos:\n$$\\binom{3+3-1}{3} = \\binom{5}{3} = 10. \\;\\checkmark$$\nEs el conteo de **multiconjuntos** de talla 3 sobre 3 tipos — el mismo «barras y estrellas» que ya usaste en la degeneración del 4.39.',
        },
        {
          title: 'Parte (c): antisimetrizar exige tres estados distintos',
          text: 'El estado fermiónico es el **determinante de Slater**: la combinación antisimétrica de los productos. Si dos partículas comparten estado, el determinante tiene dos columnas iguales y **se anula idénticamente** — la misma razón por la que el $\\delta_{ab}$ de clase mataba a $\\Psi_{-}$ con $a = b$. Las configuraciones $(3,0,0)$ y $(2,1,0)$ mueren; solo $(1,1,1)$ deja algo vivo.',
        },
        {
          title: 'El único superviviente',
          text: 'El estado fermiónico de la configuración $(1,1,1)$:\n$$\\psi_{abc} = \\tfrac{1}{\\sqrt{6}}\\sum_{P}(\\pm 1)^{P}\\;\\psi_{p_1}(x_1)\\,\\psi_{p_2}(x_2)\\,\\psi_{p_3}(x_3),$$\nsuma sobre las 6 permutaciones de $(a,b,c)$ con el signo de la paridad de cada una. Es **un** estado: exactamente 1. Y ojo con la lectura de Pauli: los fermiones no «no pueden existir» — pueden ocupar $\\psi_a$, $\\psi_b$ y $\\psi_c$ **uno cada uno**; Pauli prohíbe compartir, no existir.',
        },
        {
          title: 'Cierra con las fórmulas generales (oro de examen)',
          text: 'Con $k$ estados de una partícula y $N$ partículas: distinguibles $k^{N}$; bosones $\\binom{N+k-1}{N}$; fermiones $\\binom{k}{N}$ — y $0$ si $k < N$ (no caben). Aquí $k = N = 3$: $27$, $10$ y $1$ ✓. Las tres caen de la misma tabla de configuraciones: memorízala mejor derivándola que recitándola.',
        },
        {
          title: 'Verifica con el caso N = 2 de la clase',
          text: 'Con 2 estados y 2 partículas: distinguibles $2^{2} = 4$ ($aa$, $ab$, $ba$, $bb$); bosones $\\binom{3}{2} = 3$ ($aa$, $bb$, $\\Psi^{+}$); fermiones $\\binom{2}{2} = 1$ ($\\Psi^{-}$, con su $\\delta_{ab}$). Es exactamente la construcción de L42/L43 — la maquinaria general reproduce lo que ya viste en clase: el cierre perfecto para defenderla.',
        },
      ],
    },

    keyResults: [
      { label: 'Distinguibles', latex: 'k^{N} = 3^{3} = 27', note: 'Cada partícula etiquetada elige libremente; 27 productos básicos.' },
      { label: 'Bosones', latex: '\\binom{N+k-1}{N} = \\binom{5}{3} = 10', note: 'Un estado simétrico por configuración de ocupación (multiconjuntos).' },
      { label: 'Fermiones', latex: '\\binom{k}{N} = \\binom{3}{3} = 1', note: 'Solo (1,1,1) sobrevive: las configuraciones repetidas se anulan.' },
      { label: 'Bosónico con doble ocupación', latex: '\\Psi_{aab} = \\tfrac{1}{\\sqrt{3}}\\left[\\psi_a\\psi_a\\psi_b + \\psi_a\\psi_b\\psi_a + \\psi_b\\psi_a\\psi_a\\right]', note: '3!/2! = 3 términos; el 1/√3 los ortonormaliza.' },
      { label: 'Determinante de Slater', latex: '\\psi_{abc} = \\tfrac{1}{\\sqrt{6}}\\sum_{P}(\\pm 1)^{P}\\,\\psi_{p_1}(x_1)\\psi_{p_2}(x_2)\\psi_{p_3}(x_3)', note: 'El único estado fermiónico: antisimétrico bajo los tres intercambios.' },
    ],

    hints: [
      {
        id: 'p29-1',
        kind: 'reconocimiento',
        title: '¿Qué significa «un estado de tres partículas»?',
        text: 'No es una «configuración» ni un «reparto»: es un **vector del espacio de Hilbert producto** (mejor dicho, un rayo) que respeta — o no — la simetría que exija la estadística. Antes de contar, decide qué estás contando: productos etiquetados (distinguibles), combinaciones simétricas (bosones) o antisimétricas (fermiones).',
        application: {
          intro: 'Clasifica los tres objetos que conviven en este problema:',
          steps: [
            { title: 'Estado', text: 'Un rayo del espacio $\\mathcal{H}^{\\otimes 3}$: una función $\\Psi(x_1, x_2, x_3)$ — con (o sin) simetría de intercambio.' },
            { title: 'Configuración de ocupación', text: 'La terna $(N_a, N_b, N_c)$ con $N_a+N_b+N_c = 3$: cuántas partículas hay en cada estado, sin etiquetas.' },
            { title: 'Asignación etiquetada', text: 'Un producto $\\psi_{n_1}(x_1)\\psi_{n_2}(x_2)\\psi_{n_3}(x_3)$: qué etiqueta está en qué estado.' },
            { title: 'La pregunta del problema', text: 'Cuenta **estados** linealmente independientes en cada estadística — no configuraciones ni asignaciones sueltas.' },
          ],
        },
      },
      {
        id: 'p29-2',
        kind: 'planteamiento',
        title: 'Monta primero la base de productos',
        text: 'Todo el conteo parte de la misma base: los 27 productos $\\psi_{n_1}(x_1)\\psi_{n_2}(x_2)\\psi_{n_3}(x_3)$. Los distinguibles la usan tal cual; los bosones y fermiones toman de ella solo la parte (anti)simétrica. Escribir la base primero evita contar de memoria y perder términos.',
        application: {
          intro: 'La base y el estado general:',
          steps: [
            { title: 'La base', text: '27 productos con $n_1, n_2, n_3 \\in \\{a, b, c\\}$ — de $\\psi_a\\psi_a\\psi_a$ a $\\psi_c\\psi_c\\psi_c$.' },
            { title: 'El estado general distinguible', text: '$\\Psi = \\sum c_{n_1n_2n_3}\\,\\psi_{n_1}(x_1)\\psi_{n_2}(x_2)\\psi_{n_3}(x_3)$ — 27 coeficientes libres.' },
            { title: 'El plan para bosones y fermiones', text: 'Agrupa la base por configuración de ocupación y (anti)simetriza cada grupo: el conteo bajará solo.' },
          ],
        },
      },
      {
        id: 'p29-3',
        kind: 'tecnica',
        title: 'Cuenta configuraciones de ocupación primero',
        text: 'Agrupar por $(N_a, N_b, N_c)$ ordena el problema de punta a punta: 3 del tipo $(3,0,0)$, 6 del tipo $(2,1,0)$ y 1 del tipo $(1,1,1)$ — diez configuraciones. Esa tabla es el esqueleto de las tres respuestas: los distinguibles la multiplican por asignaciones, los bosones la toman tal cual y los fermiones solo conservan $(1,1,1)$.',
        application: {
          intro: 'La tabla de ocupaciones, a mano:',
          steps: [
            { title: '(3,0,0): concentradas', text: '$aaa$, $bbb$, $ccc$ — **3** configuraciones.' },
            { title: '(2,1,0): repartidas', text: '$aab$, $aac$, $bba$, $bbc$, $cca$, $ccb$ — **6** configuraciones (el estado doble elige 3 destinos y el simple, 2: $3\\times2 = 6$).' },
            { title: '(1,1,1): repartidas totales', text: '$abc$ — **1** configuración.' },
            { title: 'Total', text: '$3 + 6 + 1 = 10$ configuraciones de ocupación. Fíjalas: cada respuesta de (a)–(c) se lee sobre esta tabla.' },
          ],
        },
      },
      {
        id: 'p29-4',
        kind: 'tecnica',
        title: 'Distinguibles: cuenta etiquetas (dos veces)',
        text: 'La vía directa: $3^{3} = 27$, porque cada partícula etiquetada elige entre 3. La vía de control: cada configuración admite $\\frac{3!}{N_a!\\,N_b!\\,N_c!}$ asignaciones — $(3,0,0)$: 1; $(2,1,0)$: 3; $(1,1,1)$: 6 — y $3\\cdot1 + 6\\cdot3 + 1\\cdot6 = 27$. Que las dos vías coincidan es tu seguro contra huecos en el conteo.',
        application: {
          intro: 'Los dos conteos, lado a lado:',
          steps: [
            { title: 'Vía independiente', text: 'Partícula 1: 3 opciones; partícula 2: 3; partícula 3: 3 → $3^{3} = 27$.' },
            { title: 'Vía configuraciones', text: '$3\\times1 + 6\\times3 + 1\\times6 = 3 + 18 + 6 = 27$ ✓.' },
            { title: 'Por qué (2,1,0) lleva 3', text: 'Las 3 etiquetas se reparten en un grupo de 2 y uno de 1: $\\frac{3!}{2!\\,1!} = 3$ — cuál etiqueta va sola.' },
            { title: 'Por qué (1,1,1) lleva 6', text: 'Las 3 etiquetas en 3 estados distintos: $3! = 6$ — todas las bijecciones etiqueta→estado.' },
          ],
        },
      },
      {
        id: 'p29-5',
        kind: 'tecnica',
        title: 'Bosones: barras y estrellas (multiconjuntos)',
        text: 'Los bosones cuentan **multiconjuntos**: 3 partículas idénticas repartidas entre 3 estados. La imagen clásica: alinear 3 barras ($\\bullet$) y 2 separadores — cada alineación es un reparto, y elegir las 2 posiciones de los separadores entre 5 símbolos da $\\binom{5}{2} = 10$.',
        application: {
          intro: 'La fórmula y su imagen:',
          steps: [
            { title: 'La imagen', text: '$\\bullet\\bullet\\bullet|\\,|$ es «todo en el primer estado»; $\\bullet|\\,\\bullet\\,|$ es «uno y dos»; … — 3 barras + 2 separadores = 5 símbolos.' },
            { title: 'El conteo', text: 'Posiciones de los 2 separadores entre 5 símbolos: $\\binom{5}{2} = \\binom{5}{3} = 10$ ✓ — las mismas 10 configuraciones de la pista 3.' },
            { title: 'La fórmula general', text: '$N$ barras y $k-1$ separadores: $\\binom{N+k-1}{N}$ — con $N = k = 3$: $\\binom{5}{3} = 10$.' },
            { title: 'El parentesco', text: 'Es el mismo «barras y estrellas» de la degeneración del oscilador 3D (4.39): combinatoria de reparto, otra vez.' },
          ],
        },
      },
      {
        id: 'p29-6',
        kind: 'tecnica',
        title: 'Normaliza los estados con repetición',
        text: 'Un estado bosónico con doble ocupación ($aab$) suma $3!/2! = 3$ productos; el repartido ($abc$) suma $3! = 6$. Como los $\\psi$ son ortonormales, los productos de una misma combinación son ortonormales entre sí: los prefactores correctos son $1/\\sqrt{3}$ y $1/\\sqrt{6}$. Sin ellos, la norma no es 1.',
        application: {
          intro: 'Dos ejemplos, con su factor:',
          steps: [
            { title: 'El aab completo', text: '$\\Psi_{aab} = \\frac{1}{\\sqrt{3}}\\left[\\psi_a(x_1)\\psi_a(x_2)\\psi_b(x_3) + \\psi_a(x_1)\\psi_b(x_2)\\psi_a(x_3) + \\psi_b(x_1)\\psi_a(x_2)\\psi_a(x_3)\\right]$.' },
            { title: 'Por qué 1/√3', text: 'Los tres términos son ortonormales: la norma al cuadrado es $3\\times\\frac{1}{3} = 1$ ✓.' },
            { title: 'El abc', text: 'Los 6 órdenes de $(a,b,c)$ sobre $(x_1,x_2,x_3)$, cada uno con $\\frac{1}{\\sqrt{6}}$ — norma $6\\times\\frac{1}{6} = 1$ ✓.' },
            { title: 'Regla general', text: 'Combinación simétrica de $m$ productos ortonormales: prefactor $1/\\sqrt{m}$, con $m$ = número de permutaciones distintas de las etiquetas.' },
          ],
        },
      },
      {
        id: 'p29-7',
        kind: 'interpretacion',
        title: 'Fermiones: el determinante con columnas iguales vale cero',
        text: 'Antisimetrizar exige signos: el estado fermiónico es el determinante cuyas columnas son los $\\psi$ ocupados. Dos columnas iguales → determinante nulo: la antisimetrización de una configuración repetida **se anula idénticamente** (el $\\delta_{ab}$ del caso $N = 2$ de clase, generalizado). Solo $(1,1,1)$ deja algo vivo: exactamente 1 estado.',
        application: {
          intro: 'Por qué solo uno, y qué es lo que Pauli sí prohíbe:',
          steps: [
            { title: 'La imagen del determinante', text: 'Filas $x_1, x_2, x_3$; columnas $\\psi_a, \\psi_b, \\psi_c$: el determinante 3×3 con signo por permutación.' },
            { title: 'Repetición = cero', text: 'Con $aab$ (dos columnas iguales) el determinante es 0: antisimetrizar $aaa$ o $aab$ no da un estado, da el vector nulo.' },
            { title: 'Lo que Pauli NO dice', text: 'No dice que los fermiones «no puedan estar»: dice que no pueden **compartir** estado. Los tres pueden ocupar $\\psi_a$, $\\psi_b$, $\\psi_c$ — uno cada uno — y ese Slater es un estado perfectamente válido.' },
            { title: 'La cuenta', text: 'Solo la configuración $(1,1,1)$ sobrevive → $\\binom{3}{3} = 1$ estado fermiónico.' },
          ],
        },
      },
      {
        id: 'p29-8',
        kind: 'verificacion',
        title: 'Verifica con las fórmulas generales y el caso N = 2',
        text: 'Las tres respuestas deben caer de las fórmulas generales ($k^{N}$, $\\binom{N+k-1}{N}$, $\\binom{k}{N}$) y del caso de clase $N = k = 2$: 4, 3 y 1 — exactamente $\\Psi_{\\pm}$ con su $\\delta_{ab}$. Si tus números no reproducen ambos, algo contaste mal.',
        application: {
          intro: 'Doble verificación:',
          steps: [
            { title: 'Con las fórmulas', text: '$k = N = 3$: distinguibles $3^{3} = 27$; bosones $\\binom{5}{3} = 10$; fermiones $\\binom{3}{3} = 1$ ✓ — todo cae.' },
            { title: 'Con N = k = 2 (el de clase)', text: 'Distinguibles $4$; bosones $\\binom{3}{2} = 3$ ($aa$, $bb$, $\\Psi^{+}$); fermiones $\\binom{2}{2} = 1$ ($\\Psi^{-}$) ✓ — la construcción de L42/L43.' },
            { title: 'La alerta de k < N', text: 'Fermiones con $k < N$: $\\binom{k}{N} = 0$ — no caben. Aquí $k = N$ justito y sobrevive un único Slater.' },
            { title: 'Y el sanity de simetría', text: 'Bosones ≥ fermiones siempre (la parte simétrica «cabe» más) y distinguibles ≥ ambos: $27 \\ge 10 \\ge 1$ ✓.' },
          ],
        },
      },
      {
        id: 'p29-9',
        kind: 'interpretacion',
        title: 'Esto ES la pregunta oral 3 en miniatura',
        text: 'La tercera pregunta del examen pide razonar sobre conteo de estados con estadísticas — este problema es la misma estructura con números pequeños. Entrénalo al revés: ante $N$ y $k$ cualesquiera debes **derivar** las fórmulas (elección libre, barras y estrellas, determinantes) sin recitarlas. La mitad del punto es explicar por qué cada fórmula es lo que es.',
        application: {
          intro: 'Cómo defenderlo en el oral:',
          steps: [
            { title: 'La cadena de 60 segundos', text: '«Espacio de producto → $k^{N}$; si son idénticas, exijo simetría: los bosones cuentan repartos (multiconjuntos, $\\binom{N+k-1}{N}$) y los fermiones determinantes sin columnas repetidas ($\\binom{k}{N}$)».' },
            { title: 'El ejemplo de bolsillo', text: 'Cita $k = N = 3$: 27, 10 y 1 — con las 10 configuraciones de la pista 3 como tabla de respaldo.' },
            { title: 'La pregunta capciosa', text: '«¿Por qué los fermiones no dan cero?» — porque pueden ocupar los tres estados uno cada uno: Pauli prohíbe compartir, no existir.' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: 'La respuesta: **(a)** $3^{3} = 27$ · **(b)** $\\binom{5}{3} = 10$ · **(c)** $1$.\n\nEl detalle: (a) cada partícula etiquetada elige libremente su estado; (b) un estado simétrico por cada una de las diez configuraciones de ocupación ($aaa$, $bbb$, $ccc$, $aab$, $aac$, $bba$, $bbc$, $cca$, $ccb$, $abc$); (c) solo la configuración $(1,1,1)$ antisimetriza sin anularse — el determinante de Slater $\\psi_{abc}$.',
      note: 'Solucionario (2.ª ed.), problema 5.33, p. 150 — numeración por contenido, verificada.',
    },

    examQuestions: [
      { id: 'eq29-1', q: 'Da los tres números ($27$, $10$ y $1$) y justifica cada conteo con su propio argumento — sin citar los otros dos.', hintIndex: 2 },
      { id: 'eq29-2', q: 'Escribe el estado bosónico con dos partículas en $\\psi_a$ y una en $\\psi_b$, con su normalización correcta y explicada.', hintIndex: 5 },
      { id: 'eq29-3', q: '¿Qué prohíbe exactamente el principio de Pauli y por qué los tres fermiones SÍ tienen un estado aquí?', hintIndex: 6 },
      { id: 'eq29-4', q: 'Escribe las fórmulas generales para $k$ estados y $N$ partículas en las tres estadísticas y verifica con $k = N = 2$.', hintIndex: 7 },
      { id: 'eq29-5', q: '¿Cuántas configuraciones de ocupación hay en este problema y en qué se diferencian de «estados» en cada estadística?', hintIndex: 0 },
      { id: 'eq29-6', q: '¿Por qué el estado fermiónico se escribe como determinante y qué le pasa a ese determinante cuando dos columnas coinciden?', hintIndex: 6 },
    ],

    commonMistakes: [
      'Contar «3 estados distinguibles» (uno por partícula) o confundir las 10 configuraciones de ocupación con la respuesta distinguible: son 27 — la etiqueta multiplica.',
      'Creer que los bosones con ocupación repetida generan más de un estado: la combinación simétrica de $aab$ es **una** — los tres repartos no son vectores independientes.',
      'Responder «0 estados fermiónicos» porque «no pueden compartir»: pueden ocupar $\\psi_a$, $\\psi_b$ y $\\psi_c$ uno cada uno — el Slater de $(1,1,1)$ es exactamente un estado.',
      'Intercambiar las fórmulas al memorizarlas: bosones $\\binom{N+k-1}{N}$, fermiones $\\binom{k}{N}$ — se distinguen derivándolas, no recitándolas.',
      'Olvidar los prefactores: $1/\\sqrt{3}$ para $aab$ y $1/\\sqrt{6}$ para $abc$ — sin ellos la norma no sale 1.',
      'Escribir el Slater «sin signos»: la antisimetría ES el $(\\pm 1)^{P}$ — sin él lo que queda es el estado bosónico, no el fermiónico.',
    ],

    ch5Prerequisites: ['ch5-51', 'ch5-52'],
    ch4Prerequisites: ['ch4-44'],
  },
]
