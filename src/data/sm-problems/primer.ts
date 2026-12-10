// ════════════════════════════════════════════════════════════════════════════
// PRIMER compartido — la notación de Tong y la caja de herramientas.
// ════════════════════════════════════════════════════════════════════════════
// Dos paneles que abren la sección de problemas resueltos:
//   1. LA NOTACIÓN DE TONG — las convenciones declaradas por el curso (el set
//      de BEC las llama «§1 Notation (Tong's conventions)»): z, λ, g_n(z), los
//      valores de ζ y las tres relaciones maestras del gas de Bose.
//   2. LA CAJA DE HERRAMIENTAS — las ocho operaciones matemáticas que se
//      repiten en todos los problemas (adaptadas de la «Parte I: la caja de
//      herramientas» del solucionario de la Tarea 5): si las dominas, los
//      problemas se leen casi como un periódico.
// Contenido pedagógico ORIGINAL de la plataforma sobre matemática estándar.

export interface TongSymbol {
  latex: string
  name: string
  note: string
}

export const TONG_NOTATION: {
  intro: string
  symbols: TongSymbol[]
  relations: { latex: string; note: string }[]
  closing: string
} = {
  intro:
    'El curso declara usar las convenciones de los apuntes de **David Tong, *Statistical Physics* (2012)** — el set de BEC las abre con «§1 Notation (Tong\u2019s conventions)». Todo el banco de problemas está escrito con ellas. Si una ecuación de clase usa otra letra para lo mismo, esta tabla es el diccionario.',
  symbols: [
    { latex: '\\beta = \\frac{1}{k_B T}', name: 'Beta', note: 'La variable de temperatura. Todo se escribe en potencias de β: los factores de Boltzmann, las funciones de partición, las derivadas termodinámicas.' },
    { latex: 'z = e^{\\beta\\mu}', name: 'Fugacidad', note: 'La variable de actividad del gran canónico. Para bosones 0 ≤ z ≤ 1 (porque μ ≤ 0); z → 1⁻ es la frontera de la condensación.' },
    { latex: '\\lambda = \\sqrt{\\frac{2\\pi\\hbar^2}{m k_B T}}', name: 'Longitud de onda térmica', note: 'La longitud de De Broglie «típica» de una partícula a temperatura T. La condición de BEC se lee en su idioma: nλ³ ≳ 2.612 (las ondas de materia se solapan).' },
    { latex: 'g_n(z) = \\sum_{k=1}^{\\infty} \\frac{z^k}{k^n}', name: 'Función de Bose (polilogaritmo)', note: 'La familia que gobierna el gas de Bose ideal. En z = 1 se convierte en ζ(n); su regla de derivación es z · dg_n/dz = g_{n−1}.' },
    { latex: 'g_{1/2}(z),\\; g_{3/2}(z),\\; g_{5/2}(z)', name: 'Los tres pisos del gas de Bose', note: 'g_{1/2} aparece en el denominador de C_V; g_{3/2} cuenta partículas (nλ³ = g_{3/2}(z)); g_{5/2} da la presión (Pλ³/k_BT = g_{5/2}(z)).' },
    { latex: '\\ln\\mathcal{Z} = \\frac{V}{\\lambda^3} g_{5/2}(z)', name: 'Logaritmo del gran potencial (gas de Bose)', note: 'Con 𝓩 el gran canónico (Tong usa 𝓵𝓷𝓩). De aquí salen TODAS las cantidades del gas: N = z ∂_z ln𝓩, P = k_BT ln𝓩/V, U = −∂_β ln𝓩.' },
  ],
  relations: [
    { latex: '\\frac{N}{V} = \\frac{g_{3/2}(z)}{\\lambda^3}', note: 'La ecuación que cuenta partículas excitadas — la que se satura en T_c (g_{3/2}(1) = ζ(3/2)).' },
    { latex: '\\frac{P}{k_B T} = \\frac{g_{5/2}(z)}{\\lambda^3}, \\qquad U = \\tfrac{3}{2} P V', note: 'La presión y la energía del gas ideal de Bose (la relación U = (3/2)PV es la misma del gas clásico).' },
    { latex: 'k_B T_c = \\frac{2\\pi\\hbar^2}{m} \\left( \\frac{n}{\\zeta(3/2)} \\right)^{2/3}', note: 'La temperatura crítica con la constante firma del curso: ζ(3/2) = 2.612.' },
  ],
  closing:
    'Valores que el examen espera consultados de memoria operativa: ζ(3/2) = 2.612 · ζ(5/2) = 1.341 · ζ(2) = π²/6 = 1.645 · ζ(3) = 1.202 · ζ(4) = π⁴/90 = 1.082 · Γ(3/2) = √π/2 · Γ(5/2) = (3/4)√π.',
}

export interface ToolboxItem {
  id: string
  name: string
  purpose: string
  latex: string
  reading: string
  /** Problemas donde se usa (etiquetas cortas de este banco). */
  usedIn: string[]
}

export const TONG_TOOLBOX: ToolboxItem[] = [
  {
    id: 'shells',
    name: 'Herramienta 1 · Integral a esferas (cáscaras)',
    purpose: 'Los momentos viven en 3D, pero la energía solo depende del módulo p. Sumar por capas esféricas: la cáscara entre p y p+dp tiene «volumen» 4πp²dp.',
    latex: '\\int_{|p| \\le p_F} d^3p = \\int_0^{p_F} 4\\pi p^2\\, dp = \\frac{4\\pi p_F^3}{3}',
    reading: 'El 4πp² es el área de la cáscara; el dp su grosor. Es el truco de la cebolla para llenar la bola de Fermi o pesar un gas de excitaciones.',
    usedIn: ['HW5 · P1, P2, P5', 'BEC · P9', 'Study6 · P3'],
  },
  {
    id: 'geometric',
    name: 'Herramienta 2 · La serie geométrica infinita',
    purpose: 'Un nivel bosónico puede tener 0, 1, 2, … ocupantes: su función de partición ES la suma 1 + x + x² + ⋯ con x = e^{−β(ε−μ)} < 1.',
    latex: '\\sum_{n=0}^{\\infty} x^n = \\frac{1}{1-x} \\qquad (|x| < 1)',
    reading: 'Demostración de dos líneas: xS = S − 1 ⇒ S = 1/(1−x). De aquí sale la distribución de Bose entera, y el −1 del denominador es el «costo» de haber sumado desde n = 0.',
    usedIn: ['HW5 · P6', 'Study5 · P13', 'BEC · P7'],
  },
  {
    id: 'change',
    name: 'Herramienta 3 · El cambio de variable x = βp²/2m',
    purpose: 'Los denominadores e^{βp²/2m} − 1 no se integran en p. Bautizando el exponente entero con una letra, la integral se vuelve una función estándar.',
    latex: 'x \\equiv \\frac{\\beta p^2}{2m} \\;\\Rightarrow\\; p^2\\,dp = \\frac{(2mk_BT)^{3/2}}{2}\\, x^{1/2}\\, dx',
    reading: 'El factor p²dp se convierte en (constante)·x^{1/2}dx por la regla de la cadena. Esta sustitución es LA razón por la que aparecen los ζ(3/2) y ζ(5/2) del curso.',
    usedIn: ['HW5 · P7, P9', 'BEC · P1, P8', 'Study6 · P10'],
  },
  {
    id: 'binomial',
    name: 'Herramienta 4 · El binomio de primer orden',
    purpose: 'Cuando algo está «cerca de 1» y hay que despejar potencias fraccionarias: (1 + cosita)^α ≈ 1 + α·cosita.',
    latex: '(1+x)^\\alpha \\approx 1 + \\alpha x \\qquad (|x| \\ll 1)',
    reading: 'La versión de dos líneas de cortar la serie de Taylor. Con (1 + t²)^{3/2} ≈ 1 + (3/2)t² despejas μ(T) del gas de Fermi frío sin sudar.',
    usedIn: ['HW5 · P4', 'Study6 · P7', 'BEC · P4'],
  },
  {
    id: 'gamma-zeta',
    name: 'Herramienta 5 · La familia de integrales Γ·ζ',
    purpose: 'Después del cambio de variable, TODAS las integrales de Bose tienen la forma de esta fórmula clásica (se consulta, no se deriva):',
    latex: '\\int_0^{\\infty} \\frac{x^{\\nu-1}}{e^x - 1}\\, dx = \\Gamma(\\nu)\\, \\zeta(\\nu) \\qquad (\\nu > 1)',
    reading: 'Γ y ζ son colecciones de números con nombre. Los del curso: Γ(3/2)ζ(3/2) = (√π/2)·2.612 (cuenta partículas) y Γ(5/2)ζ(5/2) = (3√π/4)·1.341 (pesa la energía).',
    usedIn: ['HW5 · P7, P9', 'BEC · P2, P3, P10', 'Study5 · P14'],
  },
  {
    id: 'cell',
    name: 'Herramienta 6 · La celda del espacio de momentos (2πħ)³/V',
    purpose: 'Al pasar de sumas sobre niveles a integrales sobre p: cada estado ocupa una celda de volumen (2πħ)³ en el espacio de momentos.',
    latex: '\\sum_{\\mathbf{k}} (\\cdots) \\;\\to\\; \\frac{V}{(2\\pi)^3} \\int d^3k = \\frac{4\\pi V}{h^3} \\int p^2\\, dp',
    reading: 'Es la regla de conteo semiclásico del curso (Notas 13 y 15): con condiciones de frontera periódicas, los puntos autorizados del espacio k forman una red de paso 2π/L, y el número de ellos por celda ES el inverso de su volumen.',
    usedIn: ['HW4 · P1, P7, P10', 'HW5 · P1', 'BEC · P1, P6'],
  },
  {
    id: 'stirling',
    name: 'Herramienta 7 · Stirling y ln Γ(n) ≈ n ln n − n',
    purpose: 'La aproximación que convierte factoriales en algo derivable — la que el midterm pidió explícitamente.',
    latex: '\\ln N! \\approx N \\ln N - N \\quad \\Leftrightarrow \\quad \\ln \\Gamma(n) \\approx n \\ln n - n',
    reading: 'El error es O(ln n), despreciable frente a O(n). Con ella, ln de un binomio se vuelve una función suave de las fracciones — el corazón de Sackur–Tetrode.',
    usedIn: ['HW4 · P1, P2', 'Study5 · P1, P4', 'Midterm · P3'],
  },
  {
    id: 'sommerfeld',
    name: 'Herramienta 8 · La expansión de Sommerfeld',
    purpose: 'Integrales con la función de Fermi a T ≪ T_F: la corrección en T² toca la energía solo en la superficie de la bola de Fermi.',
    latex: '\\int_0^{\\infty} \\frac{\\phi(\\varepsilon)\\, d\\varepsilon}{e^{\\beta(\\varepsilon - \\mu)} + 1} = \\int_0^{\\mu} \\phi\\, d\\varepsilon + \\frac{\\pi^2}{6} (k_B T)^2 \\phi\\u2032(\\mu) + \\cdots',
    reading: 'El π²/6 es ζ(2) disfrazado. Con φ = g(ε) da μ(T); con φ = εg(ε) da U(T) y el C_V lineal de los metales — la pregunta-firma del gas de Fermi frío.',
    usedIn: ['HW5 · P4', 'Study5 · P14'],
  },
]
