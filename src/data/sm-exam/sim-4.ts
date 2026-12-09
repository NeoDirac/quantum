// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO 4 — «Integrador de alto valor: Fermi, BEC y cierre del curso»
// ════════════════════════════════════════════════════════════════════════════
// Alcance: Notas 26–32, priorizando lo de mayor probabilidad según el análisis
// del estilo del profesor (EVAL_STYLE §4): gas de Fermi + expansión de
// Sommerfeld (26–27) y gas de Bose + BEC con T_c y ζ(3/2)=2.612 (29–31), más
// paramagnetismo (28) y matriz densidad (32). Dificultad ALTA: la recta final.
// Formato: 4 problemas × 5 puntos, 90 minutos, «demuestre que» dominante.
// Preguntas nuevas inspiradas en HW5 y en las notas 26–32 (nunca copiadas).
// Los números-firma están verificados: ζ(3/2)=2.612, ζ(5/2)=1.341,
// C_V(T_c)=1.925 Nk_B, T_c(⁸⁷Rb, n=3e19)≈180 nK, (π²/2)(300/79000)≈0.019.
// ════════════════════════════════════════════════════════════════════════════

import type { SmExamProblem, SmMockExam } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 1 · Sommerfeld (Notas 26–27)
// ─────────────────────────────────────────────────────────────────────────────

const P1: SmExamProblem = {
  id: 'p1',
  number: 1 as const,
  points: 5,
  themeLabel: 'Gas de Fermi · Sommerfeld',
  title: 'El gas de Fermi a baja temperatura: la expansión de Sommerfeld',
  statement:
    'Un gas ideal de fermiones de espín $\\tfrac12$ (degeneración $g_s=2$), no relativista, tiene densidad fija $n=N/V$ y densidad de estados $g(\\varepsilon)=\\dfrac{g_sV}{4\\pi^2}\\left(\\dfrac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$. A baja temperatura ($T\\ll T_F$) su física se extrae con la expansión de Sommerfeld: para $\\beta\\mu\\gg1$ y cualquier $\\varphi$ suave,\n$$\\int_0^{\\infty}\\varphi(\\varepsilon)\\,\\frac{d\\varepsilon}{e^{\\beta(\\varepsilon-\\mu)}+1}=\\int_0^{\\mu}\\varphi(\\varepsilon)\\,d\\varepsilon+\\frac{\\pi^2}{6}\\left(k_BT\\right)^2\\varphi\'(\\mu)+\\cdots$$\nque puede usar sin derivar. La energía de Fermi $\\varepsilon_F$ es, como siempre, el valor de $\\mu$ a $T=0$.',
  minutes: 25,
  literals: [
    {
      id: 'a',
      prompt:
        'Con $\\mu\\simeq\\varepsilon_F$ fijo, el número de partículas es $N=\\int_0^{\\infty}g(\\varepsilon)\\,\\bar n_{FD}(\\varepsilon)\\,d\\varepsilon$ con $\\bar n_{FD}=1/\\left(e^{\\beta(\\varepsilon-\\mu)}+1\\right)$. Derivando respecto a $T$ se obtiene el kernel térmico\n$$\\frac{\\partial\\bar n_{FD}}{\\partial T}=\\frac{\\varepsilon-\\varepsilon_F}{k_BT^2}\\,\\frac{1}{4\\cosh^2\\!\\left(\\frac{\\varepsilon-\\varepsilon_F}{2k_BT}\\right)}.$$\nEn la aproximación $g(\\varepsilon)\\simeq g(\\varepsilon_F)$ dentro de la franja activa, demuestre que $\\frac{dN}{dT}\\simeq0$ por paridad del integrando, y explique por qué la aproximación sobre $g$ está justificada cuando $k_BT\\ll\\varepsilon_F$.',
      expected:
        '$\\frac{dN}{dT}\\propto g(\\varepsilon_F)\\int\\frac{(\\varepsilon-\\varepsilon_F)\\,d\\varepsilon}{4\\cosh^2(\\cdot)}=0$: impar por par = nulo; el kernel solo pesa $|\\varepsilon-\\varepsilon_F|\\sim k_BT$',
      criteria: [
        'Reconoció que el kernel es PAR alrededor de $\\varepsilon_F$ y el factor $(\\varepsilon-\\varepsilon_F)$ es IMPAR',
        'Justificó $g(\\varepsilon)\\simeq g(\\varepsilon_F)$ con el ancho $\\sim k_BT$ de la franja frente a $\\varepsilon_F$',
        'Argumentó que impar por par integra a cero en un intervalo simétrico',
        'Concluyó que $\\mu$ se queda en $\\varepsilon_F$ a este orden ($d\\mu/dT\\big|_0=0$)',
        'No confundió «$N$ no cambia» con «ningún electrón se excita»: la franja SÍ se activa, pero simétricamente',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Demostrar que, a primer orden, el número total de partículas del gas de Fermi no cambia con la temperatura: la redistribución térmica alrededor de $\\varepsilon_F$ es simétrica y se cancela.',
        },
        {
          kind: 'knowledge',
          text: 'La distribución de Fermi–Dirac y su derivada térmica (el kernel en $\\cosh^2$ de la Nota 26); el argumento de paridad de integrales (impar por par = cero); y la jerarquía de escalas del gas degenerado: el kernel vive en una franja de ancho $k_BT$ alrededor de $\\varepsilon_F$, con $k_BT\\ll\\varepsilon_F$.',
        },
        {
          kind: 'approach',
          text: 'Escribir $dN/dT$ como integral del kernel contra $g(\\varepsilon)$; notar que el kernel es una campana par centrada en $\\varepsilon_F$ y estrecha; en esa franja $g$ es prácticamente constante, sale de la integral, y queda impar por par: cero.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la derivada total.** Con $\\mu\\simeq\\varepsilon_F$ independiente de $T$:\n$$\\frac{dN}{dT}=\\int_0^{\\infty}g(\\varepsilon)\\,\\frac{\\partial\\bar n_{FD}}{\\partial T}\\,d\\varepsilon=\\int_0^{\\infty}g(\\varepsilon)\\,\\frac{\\varepsilon-\\varepsilon_F}{k_BT^2}\\,\\frac{d\\varepsilon}{4\\cosh^2\\!\\left(\\frac{\\varepsilon-\\varepsilon_F}{2k_BT}\\right)}.$$\n**Paso 2 — la estructura del kernel.** El factor $1/\\cosh^2\\left(\\frac{\\varepsilon-\\varepsilon_F}{2k_BT}\\right)$ es una campana PAR en la variable $\\varepsilon-\\varepsilon_F$: vale 1 en el centro y cae exponencialmente cuando $|\\varepsilon-\\varepsilon_F|\\gtrsim2k_BT$. Todo el peso de la integral está en esa franja; el factor lineal $\\left(\\varepsilon-\\varepsilon_F\\right)$ es IMPAR en la misma variable.\n**Paso 3 — la aproximación sobre $g$.** Como la franja tiene ancho $\\sim k_BT$ y $k_BT\\ll\\varepsilon_F$, la densidad de estados no cambia apreciablemente dentro de ella: $g(\\varepsilon)\\simeq g(\\varepsilon_F)$, con correcciones relativas $\\sim k_BT/\\varepsilon_F$. El kernel es además despreciable en el borde inferior $\\varepsilon=0$ (está a $\\varepsilon_F$ del centro), así que extender la integración a $\\left(-\\infty,\\infty\\right)$ alrededor de $\\varepsilon_F$ no cambia nada.\n**Paso 4 — el argumento de paridad.** Con $g$ constante:\n$$\\frac{dN}{dT}\\simeq\\frac{g(\\varepsilon_F)}{k_BT^2}\\int_{-\\infty}^{\\infty}\\frac{\\left(\\varepsilon-\\varepsilon_F\\right)}{4\\cosh^2\\!\\left(\\frac{\\varepsilon-\\varepsilon_F}{2k_BT}\\right)}\\,d\\varepsilon=0,$$\nporque el integrando es impar alrededor de $\\varepsilon_F$ y el dominio es simétrico: cada electrón que la temperatura promueve por encima de $\\varepsilon_F$ (contribución positiva) se compensa con la despoblación simétrica por debajo (contribución negativa).\n**Paso 5 — la consecuencia.** A este orden $\\bar N$ no depende de $T$, y el potencial químico se queda pegado a $\\varepsilon_F$: $\\left.d\\mu/dT\\right|_{T\\to0}=0$. La campana solo se «ablanda» simétricamente alrededor del escalón.',
        },
        {
          kind: 'justification',
          text: 'La paridad es el corazón del literal y hay que enunciarla bien: impar $\\times$ par $=$ impar, y la integral de una función impar sobre un intervalo simétrico es cero. La aproximación $g\\simeq g(\\varepsilon_F)$ no es un adorno: es la que elimina la corrección de orden $g\'(\\varepsilon_F)\\left(k_BT\\right)^2$, y está justificada por la jerarquía $k_BT\\ll\\varepsilon_F$ (la misma que gobierna todo el régimen degenerado). El literal NO afirma que nada pase a $T>0$: los electrones de la franja sí se excitan; lo que se anula es el CAMBIO NETO del total $\\bar N$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\frac{dN}{dT}\\bigg|_{T\\to0}\\simeq0\\quad\\Longrightarrow\\quad\\mu(T)\\simeq\\varepsilon_F\\;\\text{a primer orden}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La física: el mar de Fermi se derrite desde la superficie. Calentar el gas no agrega partículas, solo redistribuye las que viven a menos de $\\sim k_BT$ de la superficie, y lo hace simétricamente. Este argumento de paridad es el mismo que la Nota 26 usa para justificar $\\mu\\simeq\\varepsilon_F$ antes del cálculo fino de Sommerfeld, y es el que permitirá, en el literal (c), tratar $\\mu$ como controlado por $N$ y corregirlo al orden $T^2$.',
        },
      ],
      links: [
        { label: 'Nota 26 · El kernel en cosh² y la paridad', lessonId: 'sm-26' },
        { label: 'Nota 27 · El régimen T≪T_F', lessonId: 'sm-27' },
      ],
    },
    {
      id: 'b',
      prompt:
        'Evalúe la integral\n$$\\int_0^{\\infty}\\frac{x\\,dx}{e^{x}+1}=\\frac{\\pi^2}{12}$$\nexpandiendo $1/\\left(e^x+1\\right)$ como serie geométrica alternada y usando $\\zeta(2)=\\pi^2/6$.',
      expected:
        '$\\sum_{m\\ge1}(-1)^{m+1}/m^2=\\left(1-\\tfrac{2}{2^2}\\right)\\zeta(2)=\\tfrac{\\pi^2}{12}$',
      criteria: [
        'Escribió $1/\\left(e^x+1\\right)=e^{-x}/\\left(1+e^{-x}\\right)$ y expandió con $|e^{-x}|<1$',
        'Obtuvo la serie alternada $\\sum_{m\\ge1}(-1)^{m+1}e^{-mx}$',
        'Integró término a término con la sustitución $u=mx$ y obtuvo $\\sum(-1)^{m+1}/m^2$',
        'Reagrupó los términos pares: $\\zeta(2)-2\\left(\\tfrac14\\right)\\zeta(2)$, no $\\zeta(2)$ entero',
        'Cerró con $\\zeta(2)=\\pi^2/6$ y llegó a $\\pi^2/12$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Demostrar el valor de la integral que alimenta la corrección de Sommerfeld: la «Proof» completa del curso, con la serie alternada y el reagrupamiento en la función zeta.',
        },
        {
          kind: 'knowledge',
          text: 'La serie geométrica con razón $e^{-x}\\in(0,1)$; la integral gamma $\\int_0^{\\infty}x\\,e^{-mx}dx=1/m^2$; y la función zeta $\\zeta(2)=\\pi^2/6$ con su serie alternada asociada (la misma técnica del $\\zeta(4)$ de los fotones, ahora con signo).',
        },
        {
          kind: 'approach',
          text: 'Factorizar $e^{-x}$ para que aparezca una serie geométrica de razón $-e^{-x}$; integrar cada exponencial con la sustitución de escala; reconocer la serie alternada de $\\zeta(2)$ y reagrupar los términos pares, que son los que traen el factor $1-2/2^2$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la serie.** Para $x>0$:\n$$\\frac{1}{e^{x}+1}=\\frac{e^{-x}}{1+e^{-x}}=e^{-x}\\left(1-e^{-x}+e^{-2x}-e^{-3x}+\\cdots\\right)=\\sum_{m=1}^{\\infty}\\left(-1\\right)^{m+1}e^{-mx}.$$\nLa expansión es la serie geométrica con razón $-e^{-x}$, convergente porque $e^{-x}<1$.\n**Paso 2 — integrar término a término.**\n$$\\int_0^{\\infty}\\frac{x\\,dx}{e^{x}+1}=\\sum_{m=1}^{\\infty}\\left(-1\\right)^{m+1}\\int_0^{\\infty}x\\,e^{-mx}\\,dx.$$\nCon la sustitución $u=mx$ ($x=u/m$, $dx=du/m$):\n$$\\int_0^{\\infty}x\\,e^{-mx}dx=\\frac{1}{m^2}\\int_0^{\\infty}u\\,e^{-u}\\,du=\\frac{1}{m^2},$$\npues $\\int_0^{\\infty}u\\,e^{-u}du=\\Gamma(2)=1$. Entonces\n$$\\int_0^{\\infty}\\frac{x\\,dx}{e^{x}+1}=\\sum_{m=1}^{\\infty}\\frac{\\left(-1\\right)^{m+1}}{m^{2}}=1-\\frac{1}{2^2}+\\frac{1}{3^2}-\\frac{1}{4^2}+\\cdots$$\n**Paso 3 — el reagrupamiento.** Separo la serie en TODOS los términos menos los pares: la serie completa de $\\zeta(2)$ es $1+\\tfrac{1}{2^2}+\\tfrac{1}{3^2}+\\cdots$. La alternada es la completa MENOS DOS VECES los términos pares (se restan los pares que estaban sumados y se añaden con signo menos):\n$$\\sum_{m\\ge1}\\frac{\\left(-1\\right)^{m+1}}{m^2}=\\left(1+\\frac{1}{2^2}+\\frac{1}{3^2}+\\cdots\\right)-2\\left(\\frac{1}{2^2}+\\frac{1}{4^2}+\\frac{1}{6^2}+\\cdots\\right).$$\nLos pares son $\\sum_{k\\ge1}1/\\left(2k\\right)^2=\\tfrac{1}{4}\\zeta(2)$. Por tanto:\n$$\\int_0^{\\infty}\\frac{x\\,dx}{e^{x}+1}=\\zeta(2)-2\\cdot\\frac{1}{4}\\zeta(2)=\\frac{1}{2}\\,\\zeta(2)=\\frac{1}{2}\\cdot\\frac{\\pi^2}{6}=\\frac{\\pi^2}{12}.$$',
        },
        {
          kind: 'justification',
          text: 'El intercambio suma-integral del Paso 2 está justificado por la convergencia absoluta de la serie para todo $x>0$ (los términos decaen exponencialmente). El reagrupamiento del Paso 3 es algebra exacta, no una manipulación condicionada: se suma y resta el mismo conjunto de términos. El contraste con los fotones es instructivo: allí el denominador era $e^x-1$ y la serie era directa ($\\zeta(4)$); aquí el $+1$ fermiónico produce la alternancia y el factor $1-\\tfrac12=\\tfrac12$: la estadística de Fermi «reduce a la mitad» la suma de Bose, primera aparición del efecto Pauli en una integral.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\int_0^{\\infty}\\frac{x\\,dx}{e^{x}+1}=\\frac{1}{2}\\,\\zeta(2)=\\frac{\\pi^2}{12}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Este número es el combustible de todo el literal (c): es la integral que aparece al expandir la diferencia $\\left(\\beta\\mu+\\eta\\right)^{n-1}-\\left(\\beta\\mu-\\eta\\right)^{n-1}$ en la derivación de Sommerfeld, y por su intermedio el $\\pi^2/12$ termina dentro de las correcciones $\\left(k_BT/\\varepsilon_F\\right)^2$ de $\\mu$ y de $U$. La familia zeta del curso queda completa: $\\zeta(2)$, $\\zeta(3/2)$, $\\zeta(4)$, $\\zeta(5/2)$, cada una etiquetando un bloque físico.',
        },
      ],
      links: [
        { label: 'Nota 27 · La Proof de ζ(2)=π²/6', lessonId: 'sm-27' },
        { label: 'Nota 22 · La familia ζ del curso', lessonId: 'sm-22' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Aplique la expansión de Sommerfeld del enunciado a $\\varphi(\\varepsilon)=\\varepsilon^{1/2}$ (número) y a $\\varphi(\\varepsilon)=\\varepsilon^{3/2}$ (energía) para demostrar que, a $N$ fijo,\n$$\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right],\\qquad\\frac{U}{N}=\\frac{3}{5}\\,\\varepsilon_F\\left[1+\\frac{5\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right].$$',
      usesFrom: 'la integral $\\pi^2/12$ del literal (b)',
      expected:
        '$\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]$; $\\frac UN=\\frac35\\varepsilon_F\\left[1+\\frac{5\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]$',
      criteria: [
        'Aplicó Sommerfeld a $\\varphi=\\varepsilon^{1/2}$: $N=A\\left[\\tfrac23\\mu^{3/2}+\\tfrac{\\pi^2}{12}(k_BT)^2\\mu^{-1/2}\\right]$',
        'Aplicó Sommerfeld a $\\varphi=\\varepsilon^{3/2}$: $U=A\\left[\\tfrac25\\mu^{5/2}+\\tfrac{\\pi^2}{4}(k_BT)^2\\mu^{1/2}\\right]$',
        'Fijó $N$ con la condición a $T=0$ ($N=A\\,\\tfrac23\\,\\varepsilon_F^{3/2}$) y despejó $\\mu(T)$ al orden $T^2$',
        'Al pasar de $U/N$ en función de $\\mu$ a función de $\\varepsilon_F$ sustituyó $\\mu(T)$ (no solo dividió)',
        'Conservó solo el orden $T^2$ en todos los productos',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Obtener las dos correcciones cuadráticas del gas de Fermi degenerado: el corrimiento descendente de $\\mu$ y el aumento de la energía media por partícula, ambos del orden $\\left(k_BT/\\varepsilon_F\\right)^2$.',
        },
        {
          kind: 'knowledge',
          text: 'La expansión de Sommerfeld (dada en el enunciado); las integrales elementales de $\\varepsilon^{1/2}$ y $\\varepsilon^{3/2}$; la definición de $\\varepsilon_F$ como el $\\mu$ de $T=0$ a $N$ fijo; y el álgebra de expansiones: $\\left(1+a\\right)\\left(1-b\\right)\\approx1+\\left(a-b\\right)$ al orden más bajo.',
        },
        {
          kind: 'approach',
          text: 'Definir la constante $A=\\frac{g_sV}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ que acompaña a ambas integrales. Sommerfeld con $\\varphi=\\varepsilon^{1/2}$ da $N\\left(\\mu\\right)$; con $\\varphi=\\varepsilon^{3/2}$ da $U\\left(\\mu\\right)$. La condición «$N$ fijo» conecta $\\mu$ con $\\varepsilon_F$; al final se re-expresa todo en $\\varepsilon_F$.',
        },
        {
          kind: 'development',
          text: 'Defino $A\\equiv\\dfrac{g_sV}{4\\pi^2}\\left(\\dfrac{2m}{\\hbar^2}\\right)^{3/2}$, de modo que $g(\\varepsilon)=A\\,\\varepsilon^{1/2}$.\n**Paso 1 — el número.** Con $\\varphi=\\varepsilon^{1/2}$, $\\varphi\'(\\mu)=\\tfrac12\\mu^{-1/2}$:\n$$N=A\\left[\\int_0^{\\mu}\\varepsilon^{1/2}d\\varepsilon+\\frac{\\pi^2}{6}\\left(k_BT\\right)^2\\cdot\\frac{1}{2}\\mu^{-1/2}\\right]=A\\left[\\frac{2}{3}\\mu^{3/2}+\\frac{\\pi^2}{12}\\left(k_BT\\right)^2\\mu^{-1/2}\\right].$$\nFactorizo $\\frac23\\mu^{3/2}$:\n$$N=A\\,\\frac{2}{3}\\,\\mu^{3/2}\\left[1+\\frac{\\pi^2}{8}\\left(\\frac{k_BT}{\\mu}\\right)^2\\right],$$\npues $\\frac{\\pi^2}{12}\\left(k_BT\\right)^2\\mu^{-1/2}=\\frac23\\mu^{3/2}\\cdot\\frac{\\pi^2}{8}\\left(k_BT/\\mu\\right)^2$.\n**Paso 2 — la energía.** Con $\\varphi=\\varepsilon^{3/2}$, $\\varphi\'(\\mu)=\\tfrac32\\mu^{1/2}$:\n$$U=A\\left[\\frac{2}{5}\\mu^{5/2}+\\frac{\\pi^2}{6}\\left(k_BT\\right)^2\\cdot\\frac{3}{2}\\mu^{1/2}\\right]=A\\,\\frac{2}{5}\\,\\mu^{5/2}\\left[1+\\frac{5\\pi^2}{8}\\left(\\frac{k_BT}{\\mu}\\right)^2\\right].$$\n**Paso 3 — el potencial químico a $N$ fijo.** A $T=0$ la misma fórmula del Paso 1 da $N=A\\,\\tfrac23\\,\\varepsilon_F^{3/2}$. Como $N$ no cambia (literal (a)), igualo:\n$$\\mu^{3/2}\\left[1+\\frac{\\pi^2}{8}\\left(\\frac{k_BT}{\\mu}\\right)^2\\right]=\\varepsilon_F^{3/2}.$$\nEscribo $\\mu=\\varepsilon_F\\left(1-\\delta\\right)$ con $\\delta\\ll1$; entonces $\\mu^{3/2}\\approx\\varepsilon_F^{3/2}\\left(1-\\tfrac32\\delta\\right)$ y, al orden más bajo, $\\left(k_BT/\\mu\\right)^2\\approx\\left(k_BT/\\varepsilon_F\\right)^2$:\n$$\\left(1-\\frac{3}{2}\\delta\\right)\\left[1+\\frac{\\pi^2}{8}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]=1\\quad\\Longrightarrow\\quad\\frac{3}{2}\\delta=\\frac{\\pi^2}{8}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2,$$\n$$\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right].$$\n**Paso 4 — la energía media.** Del cociente de los Pasos 2 y 1:\n$$\\frac{U}{N}=\\frac{3}{5}\\,\\mu\\,\\frac{\\left[1+\\frac{5\\pi^2}{8}\\left(k_BT/\\mu\\right)^2\\right]}{\\left[1+\\frac{\\pi^2}{8}\\left(k_BT/\\mu\\right)^2\\right]}\\approx\\frac{3}{5}\\,\\mu\\left[1+\\frac{4\\pi^2}{8}\\left(\\frac{k_BT}{\\mu}\\right)^2\\right]=\\frac{3}{5}\\,\\mu\\left[1+\\frac{\\pi^2}{2}\\left(\\frac{k_BT}{\\mu}\\right)^2\\right].$$\nAhora sustituyo el $\\mu(T)$ del Paso 3: $\\mu=\\varepsilon_F\\left(1-\\delta\\right)$ con $\\delta=\\tfrac{\\pi^2}{12}\\left(k_BT/\\varepsilon_F\\right)^2$, y $\\left(k_BT/\\mu\\right)^2\\approx\\left(k_BT/\\varepsilon_F\\right)^2$:\n$$\\frac{U}{N}\\approx\\frac{3}{5}\\,\\varepsilon_F\\left(1-\\delta\\right)\\left[1+\\frac{\\pi^2}{2}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]\\approx\\frac{3}{5}\\,\\varepsilon_F\\left[1+\\frac{\\pi^2}{2}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2-\\frac{\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right],$$\n$$\\frac{U}{N}=\\frac{3}{5}\\,\\varepsilon_F\\left[1+\\frac{5\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right].$$',
        },
        {
          kind: 'justification',
          text: 'Ambas aplicaciones de Sommerfeld usan la fórmula del enunciado tal cual, con las derivadas correctas de las potencias mitad. El Paso 3 es la condición física que fija $\\mu$: $N$ es el dato del problema, no $\\mu$; el corrimiento descendente $\\delta=\\pi^2/12$ es forzado por mantener el área bajo la campana mientras la cola de Fermi se abre. El Paso 4 tiene la trampa clásica del literal: NO basta con dividir las dos fórmulas y quedarse en $\\mu$; hay que re-expresar en $\\varepsilon_F$, y el corrimiento de $\\mu$ contribuye al mismo orden $T^2$ que la corrección directa de $U$ — por eso el coeficiente final es $\\tfrac{\\pi^2}{2}-\\tfrac{\\pi^2}{12}=\\tfrac{5\\pi^2}{12}$ y no $\\tfrac{\\pi^2}{2}$. Todos los productos se truncaron consistentemente al orden $T^2$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]\\,}\\qquad\\qquad\\boxed{\\,\\frac{U}{N}=\\frac{3}{5}\\,\\varepsilon_F\\left[1+\\frac{5\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Las dos correcciones son diminutas en un metal ($T/T_F\\sim10^{-3}$: del orden de $10^{-5}$) pero conceptualmente profundas. La $\\mu$ BAJA con $T$: la cola fermiónica por encima de $\\varepsilon_F$ obliga a bajar el borde para conservar el número de partículas. La $U$ SUBE: solo la franja de Fermi se termaliza, y su energía extra es $\\propto g\\left(\\varepsilon_F\\right)\\left(k_BT\\right)^2$. El contraste $5\\pi^2/12$ contra $\\pi^2/12$ cuenta la historia: la energía gana un factor 5 porque en ella la paridad NO cancela (el peso $\\varepsilon$ favorece la cola alta), mientras que en el número sí.',
        },
      ],
      links: [
        { label: 'Nota 27 · f_n(z) y la expansión de baja T', lessonId: 'sm-27' },
        { label: 'Nota 26 · μ(T=0)=ε_F', lessonId: 'sm-26' },
      ],
    },
    {
      id: 'd',
      prompt:
        'A partir de la $U/N$ del literal (c), derive la capacidad calorífica electrónica exacta\n$$C_V=\\frac{\\pi^2}{2}\\,Nk_B\\,\\frac{T}{T_F},\\qquad T_F\\equiv\\frac{\\varepsilon_F}{k_B},$$\ny verifique numéricamente, para el metal del curso ($T_F\\approx7.9\\times10^{4}\\ \\mathrm{K}$), que a $300\\ \\mathrm{K}$: las correcciones de $\\mu$ y de $U$ son del orden de $10^{-5}$, y que $C_V$ electrónica vale el $\\sim1\\%$ del valor clásico $\\tfrac32Nk_B$.',
      usesFrom: 'el $U/N$ y el $\\mu(T)$ del literal (c)',
      expected:
        '$C_V=\\frac{\\pi^2}{2}Nk_B\\frac{T}{T_F}$; a 300 K: $C_V^{el}\\approx0.019\\,Nk_B$ ($\\approx1.2\\%$ de $\\tfrac32Nk_B$); $\\Delta\\mu/\\varepsilon_F\\sim10^{-5}$',
      criteria: [
        'Derivó $U$ respecto a $T$ a $N$ fijo y obtuvo el factor $\\pi^2/2$ limpio',
        'Evaluó $\\left(\\pi^2/2\\right)\\left(300/79000\\right)\\approx0.019$ con potencias de diez',
        'Comparó contra $3/2$ y reportó el $\\sim1\\%$ con el factor correcto',
        'Evaluó $\\left(\\pi^2/12\\right)\\left(k_BT/\\varepsilon_F\\right)^2\\sim10^{-5}$ para el corrimiento de $\\mu$',
        'Interpretó: el metal es cuántico en su respuesta térmica pese a estar a 300 K',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Cerrar la cadena de Sommerfeld con la capacidad calorífica electrónica exacta y su verificación numérica a temperatura ambiente para un metal típico.',
        },
        {
          kind: 'knowledge',
          text: 'La $U/N$ del literal (c) con su corrección cuadrática; la definición $T_F=\\varepsilon_F/k_B$; el metal del curso con $n=8\\times10^{28}\\ \\mathrm{m^{-3}}$ ($\\varepsilon_F\\approx6.8\\ \\mathrm{eV}$, $T_F\\approx7.9\\times10^4\\ \\mathrm{K}$); y el valor clásico de referencia $\\tfrac32Nk_B$ de la equipartición.',
        },
        {
          kind: 'approach',
          text: 'Derivar la $U$ corregida respecto a $T$: la pieza de orden $T^0$ se anula y la cuadrática produce la lineal. Después, tres números: la fracción $T/T_F$, el $C_V$ en unidades de $Nk_B$, y el corrimiento relativo de $\\mu$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — derivar.** Del literal (c):\n$$U=N\\,\\frac{3}{5}\\varepsilon_F\\left[1+\\frac{5\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right].$$\nA $N$ y $V$ fijos, todo la constante salvo la $T$ del corchete:\n$$C_V=\\frac{\\partial U}{\\partial T}=N\\,\\frac{3}{5}\\varepsilon_F\\,\\frac{5\\pi^2}{12}\\cdot\\frac{2k_B^2T}{\\varepsilon_F^2}=N\\,\\frac{3}{5}\\cdot\\frac{10\\pi^2}{12}\\,\\frac{k_B^2T}{\\varepsilon_F}=\\frac{\\pi^2}{2}\\,Nk_B\\,\\frac{T}{T_F},$$\ncon $T_F=\\varepsilon_F/k_B$.\n**Paso 2 — el número del curso.** Para $n=8\\times10^{28}\\ \\mathrm{m^{-3}}$: $\\varepsilon_F\\approx6.8\\ \\mathrm{eV}$ y $T_F=\\varepsilon_F/k_B\\approx7.9\\times10^{4}\\ \\mathrm{K}$. A $T=300\\ \\mathrm{K}$:\n$$\\frac{T}{T_F}=\\frac{300}{79000}\\approx3.8\\times10^{-3}.$$\n**Paso 3 — la capacidad calorífica.**\n$$\\frac{C_V^{el}}{Nk_B}=\\frac{\\pi^2}{2}\\times3.8\\times10^{-3}=4.93\\times3.8\\times10^{-3}\\approx0.019.$$\nFrente al valor clásico $\\tfrac32=1.5$:\n$$\\frac{C_V^{el}}{\\frac32Nk_B}=\\frac{0.019}{1.5}\\approx1.3\\times10^{-2}\\approx1\\%.$$\n**Paso 4 — las correcciones diminutas.** El corrimiento del potencial químico a 300 K:\n$$\\frac{\\Delta\\mu}{\\varepsilon_F}=\\frac{\\pi^2}{12}\\left(3.8\\times10^{-3}\\right)^2=0.822\\times1.45\\times10^{-5}\\approx1.2\\times10^{-5},$$\ny la corrección de la energía:\n$$\\frac{\\Delta U}{U_0}=\\frac{5\\pi^2}{12}\\left(3.8\\times10^{-3}\\right)^2\\approx6\\times10^{-5}.$$\nAmbas son de una parte en cien mil: a todos los efectos prácticos $\\mu\\approx\\varepsilon_F$ y $U\\approx U_0$ a temperatura ambiente; pero la DERIVADA de la pieza pequeña ya es medible, porque compite con poco.',
        },
        {
          kind: 'justification',
          text: 'La derivada del Paso 1 es directa: la corrección cuadrática, al derivarse, produce la lineal exacta, y las constantes colapsan a $\\pi^2/2$ (verificación: $\\tfrac35\\times\\tfrac{5\\pi^2}{12}\\times2=\\tfrac{\\pi^2}{2}$). El Paso 3 muestra la paradoja didáctica del bloque: correcciones «invisibles» de $10^{-5}$ en $U$ producen un $C_V$ observable, porque la derivada $\\partial/\\partial T$ divide entre $T$ y las escalas se renormalizan. La comparación con $\\tfrac32Nk_B$ es la prueba experimental de la estadística de Fermi: el metal mide el uno por ciento del valor clásico.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,C_V=\\frac{\\pi^2}{2}\\,Nk_B\\,\\frac{T}{T_F}\\,}\\qquad\\qquad\\boxed{\\,C_V^{el}\\left(300\\ \\mathrm{K}\\right)\\approx0.019\\,Nk_B\\approx1\\%\\ \\text{de}\\ \\tfrac32Nk_B\\,}$$\n$$\\boxed{\\,\\frac{\\Delta\\mu}{\\varepsilon_F}\\left(300\\ \\mathrm{K}\\right)\\approx1.2\\times10^{-5}\\,,\\qquad\\frac{\\Delta U}{U_0}\\approx6\\times10^{-5}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Este es el resultado que cierra el programa del gas de Fermi: solo uno de cada $\\sim T_F/T\\sim260$ electrones participa del calor específico a 300 K, exactamente como predecía el argumento de la franja, y ahora con la constante exacta $\\pi^2/2$. Junto con el $\\alpha T^3$ de Debye, este $\\gamma T$ escribe la ley experimental de los metales, y la medición de $\\gamma$ (es decir, de $g\\left(\\varepsilon_F\\right)$) es la huella de laboratorio del mar de Fermi.',
        },
      ],
      links: [
        { label: 'Nota 27 · C_V=(π²/2)Nk_B·T/T_F', lessonId: 'sm-27' },
        { label: 'Nota 26 · El metal del curso', lessonId: 'sm-26' },
      ],
    },
  ],
  commonMistakes: [
    'Aplicar equipartición ($\\tfrac32Nk_B$) o $U_0=\\tfrac32N\\varepsilon_F$ al gas degenerado: las medias correctas son $\\tfrac35\\varepsilon_F$ y su corrección cuadrática',
    'Al pasar de $U/N$ en $\\mu$ a $U/N$ en $\\varepsilon_F$, olvidar sustituir el corrimiento $\\mu(T)$: el resultado queda con $\\pi^2/2$ en vez de $5\\pi^2/12$',
    'En la serie alternada, sumar $\\zeta(2)$ entero: el factor del reagrupamiento es $\\left(1-\\tfrac{2}{2^2}\\right)=\\tfrac12$',
    'Pensar que $\\mu$ crece con $T$: Sommerfeld predice que DECRECE (el cuadrático con signo menos)',
    'Perder el factor $\\lambda$ (o la $z$) al derivar las funciones de partición gran canónicas de las que nacen los kernels',
  ],
  links: [
    { label: 'Nota 27 · Heat Capacity of Metals', lessonId: 'sm-27' },
    { label: 'Nota 26 · The Ideal Fermi Gas', lessonId: 'sm-26' },
    { label: 'Nota 25 · Fugacidad y distribuciones', lessonId: 'sm-25' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 2 · T_c y fracción de condensado (Notas 29–30)
// ─────────────────────────────────────────────────────────────────────────────

const P2: SmExamProblem = {
  id: 'p2',
  number: 2 as const,
  points: 5,
  themeLabel: 'Gas de Bose · Condensación',
  title: 'Temperatura crítica y fracción de condensado',
  statement:
    'Un gas ideal de bosones de espín cero y masa $m$ ocupa un volumen $V$ con densidad fija $n=N/V$. La población de los estados excitados se cuenta con\n$$\\frac{N_{ex}}{V}=\\frac{1}{\\lambda_T^{3}}\\,g_{3/2}\\left(z\\right),\\qquad\\lambda_T=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}},\\qquad z=e^{\\beta\\mu},$$\ndonde $g_{3/2}\\left(z\\right)=\\sum_{m\\ge1}z^m/m^{3/2}$ es el polilogaritmo (nada que ver con la densidad de estados $g(\\varepsilon)$). Use $\\zeta(3/2)=2.612$.',
  minutes: 22,
  literals: [
    {
      id: 'a',
      prompt:
        'Demuestre que la ocupación física exige $\\mu\\le0$ (es decir, $z\\le1$) y que, como $g_{3/2}$ es creciente y acotada con $g_{3/2}(1)=\\zeta(3/2)$, los estados excitados admiten a lo sumo $N_{ex}^{max}=V\\,\\zeta(3/2)/\\lambda_T^{3}$ partículas. Concluya que existe una temperatura crítica $T_c$ y demuestre que\n$$T_c=\\frac{2\\pi\\hbar^2}{mk_B}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}.$$',
      expected:
        '$T_c=\\dfrac{2\\pi\\hbar^2}{mk_B}\\left(n/\\zeta(3/2)\\right)^{2/3}$; existe porque la capacidad excitada $\\propto T^{3/2}$ se satura en $n$',
      criteria: [
        'Argumentó $\\mu\\le0$ desde la positividad de la ocupación del estado base ($\\varepsilon_0=0$)',
        'Nombró que $\\sum 1/m^{3/2}$ converge (3/2>1): $g_{3/2}$ es acotada',
        'Reconoció que $\\lambda_T^{-3}\\propto T^{3/2}$: la capacidad excitada CAE al enfriar',
        'Definió $T_c$ con la saturación $n=\\zeta(3/2)/\\lambda_{T_c}^{3}$ y despejó con el exponente $2/3$ correcto',
        'No confundió $z\\to1$ con $\\mu=1$: $z=1$ es $\\mu=0$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Establecer el mecanismo de la condensación: el tope de población de los estados excitados, su dependencia con la temperatura, y la definición resultante de la temperatura crítica.',
        },
        {
          kind: 'knowledge',
          text: 'La distribución de Bose $\\bar n(\\varepsilon)=1/\\left(z^{-1}e^{\\beta\\varepsilon}-1\\right)$; la serie del polilogaritmo y su convergencia en $z=1$; la longitud de onda térmica $\\lambda_T$ y su escala $\\lambda_T\\propto T^{-1/2}$; y el criterio de positividad de las ocupaciones.',
        },
        {
          kind: 'approach',
          text: 'Primero la condición sobre $\\mu$ (positividad en el nivel más bajo); después el tope de $g_{3/2}$ (la serie converge a $\\zeta(3/2)$); la capacidad excitada resultante cae como $T^{3/2}$ al enfriar, y la temperatura crítica es donde la capacidad alcanza exactamente a $n$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — por qué $\\mu\\le0$.** Con el nivel base en $\\varepsilon_0=0$, su ocupación es\n$$\\bar n_0=\\frac{1}{z^{-1}-1}=\\frac{z}{1-z}.$$\nUna ocupación es un número de partículas: debe ser positiva (y finita). El denominador $z^{-1}-1$ es positivo solo si $z<1$, es decir $\\mu<0$ (y a $N$ finito, $z$ se acerca a 1 sin alcanzarlo). Si $z>1$, el estado base tendría ocupación negativa: absurdo. Entonces $z\\in(0,1]$ en todo el dominio físico.\n**Paso 2 — el tope de los estados excitados.** La serie\n$$g_{3/2}\\left(z\\right)=\\sum_{m=1}^{\\infty}\\frac{z^m}{m^{3/2}}$$\ntiene todos sus términos positivos y crecientes en $z$; en $z=1$ es $\\sum m^{-3/2}$, que CONVERGE (es una serie-p con $p=3/2>1$) y vale $\\zeta(3/2)=2.612$. Por tanto, para cualquier $T$, la nube de estados excitados puede alojar a lo sumo\n$$N_{ex}^{max}\\left(T\\right)=\\frac{V}{\\lambda_T^3}\\,\\zeta(3/2).$$\n**Paso 3 — la temperatura crítica.** Como $\\lambda_T=\\sqrt{2\\pi\\hbar^2/mk_BT}$, se tiene $\\lambda_T^{-3}=\\left(mk_BT/2\\pi\\hbar^2\\right)^{3/2}\\propto T^{3/2}$: al ENFRIAR a $n$ fija, la capacidad de la nube excitada CAE. Enfriando desde arriba, llega un momento en que la nube apenas puede contener a las $N$ partículas: eso define $T_c$:\n$$n=\\frac{\\zeta(3/2)}{\\lambda_{T_c}^{3}}=\\zeta(3/2)\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}.$$\n**Paso 4 — despejar.**\n$$\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}=\\frac{mk_BT_c}{2\\pi\\hbar^2}\\quad\\Longrightarrow\\quad T_c=\\frac{2\\pi\\hbar^2}{mk_B}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}.$$',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 es la condición de consistencia física (ocupaciones positivas) y es lo que distingue a los bosones de los fermiones: para estos $\\mu$ puede ser positivo. El Paso 2 usa que la serie-p con $p=3/2$ converge: la existencia del tope FINITO depende exactamente de ese $3/2$ (en 2D, el análogo $g_1\\left(z\\right)=-\\ln\\left(1-z\\right)$ DIVERGE y no hay $T_c$: el problema de la tarea). El Paso 4 despeja con el exponente $2/3$: elevar la ecuación $n\\propto T_c^{3/2}$ a $2/3$; escribir $3/2$ en la respuesta es el error clásico de despeje.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\mu\\le0\\;\\left(z\\le1\\right),\\qquad N_{ex}^{max}=\\frac{V\\,\\zeta(3/2)}{\\lambda_T^3}\\,}\\qquad\\qquad\\boxed{\\,T_c=\\frac{2\\pi\\hbar^2}{mk_B}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La condensación de Bose-Einstein es un fenómeno de capacidad: la nube excitada es un estacionamiento con un número finito de plazas ($2.612$ por volumen térmico $\\lambda_T^3$) que se ENCUGE al enfriar. Cuando el estacionamiento ya no da para todos, el exceso no tiene alternativa: los bosones, que no tienen prohibición de compartir estado, se acumulan en el nivel base. Esa acumulación macroscópica ES el condensado.',
        },
      ],
      links: [
        { label: 'Nota 30 · T_c y ζ(3/2)=2.612', lessonId: 'sm-30' },
        { label: 'Nota 29 · El gas de Bose revisitado', lessonId: 'sm-29' },
      ],
    },
    {
      id: 'b',
      prompt:
        'Para $T<T_c$, el exceso de partículas ocupa el estado fundamental. Demuestre que la fracción de condensado es\n$$\\frac{N_0}{N}=1-\\left(\\frac{T}{T_c}\\right)^{3/2}$$\ny que la ocupación del nivel base, $N_0=z/\\left(1-z\\right)$, fija la fugacidad en $z=1-\\dfrac{1}{N_0+1}$: a un macroscópico $1/N_0$ de la unidad.',
      usesFrom: 'el tope excitado y la $T_c$ del literal (a)',
      expected:
        '$N_0/N=1-\\left(T/T_c\\right)^{3/2}$; $z=\\dfrac{N_0}{N_0+1}=1-\\dfrac{1}{N_0+1}$',
      criteria: [
        'Usó que bajo $T_c$ la nube excitada está saturada: $N_{ex}=V\\zeta(3/2)/\\lambda_T^3$',
        'Re-expresó $V/\\lambda_T^3$ con la definición de $T_c$: $V/\\lambda_T^3=\\left(N/\\zeta(3/2)\\right)\\left(T/T_c\\right)^{3/2}$',
        'Restó de $N$ total para obtener $N_0$ y normalizó',
        'Despejó $z$ de $N_0=z/\\left(1-z\\right)$ sin error de álgebra',
        'Verificó los extremos: $T=T_c$ da $N_0=0$ y $T\\to0$ da $N_0\\to N$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Obtener la fracción de partículas en el condensado bajo la temperatura crítica y la relación exacta entre esa fracción y la fugacidad.',
        },
        {
          kind: 'knowledge',
          text: 'El mecanismo de saturación del literal (a); la ocupación de Bose del nivel base $N_0=z/\\left(1-z\\right)$ (la forma $\\varepsilon_0=0$ de la distribución); y la escala $\\lambda_T\\propto T^{-1/2}$.',
        },
        {
          kind: 'approach',
          text: 'Bajo $T_c$ la nube excitada está clavada en su tope; expresar ese tope en términos de $N$ y $T/T_c$ usando la definición de $T_c$; el resto de las partículas es el condensado. Para $z$, despejar de la ocupación del nivel base.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la nube saturada.** Para $T<T_c$, $z\\to1$ y todos los estados excitados retienen su población máxima:\n$$N_{ex}=\\frac{V}{\\lambda_T^{3}}\\,\\zeta(3/2).$$\n**Paso 2 — re-expresar con $T_c$.** De la definición de $T_c$ (literal (a)): $N=V\\,\\zeta(3/2)/\\lambda_{T_c}^{3}$, es decir $V/\\lambda_{T_c}^3=N/\\zeta(3/2)$. Como $\\lambda_T^{-3}\\propto T^{3/2}$:\n$$\\frac{V}{\\lambda_T^{3}}=\\frac{V}{\\lambda_{T_c}^{3}}\\left(\\frac{T}{T_c}\\right)^{3/2}=\\frac{N}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\nPor tanto\n$$N_{ex}=N\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\n**Paso 3 — el condensado.** El resto de las partículas está en el estado fundamental:\n$$N_0=N-N_{ex}=N\\left[1-\\left(\\frac{T}{T_c}\\right)^{3/2}\\right]\\quad\\Longrightarrow\\quad\\frac{N_0}{N}=1-\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\nVerificación de extremos: a $T=T_c$, $N_0=0$ (la transición apenas empieza); a $T\\to0$, $N_0\\to N$ (todo el gas colapsa al nivel base).\n**Paso 4 — la fugacidad.** La ocupación del nivel base es\n$$N_0=\\frac{z}{1-z}.$$\nDespejo: $N_0\\left(1-z\\right)=z\\Rightarrow N_0=z\\left(1+N_0\\right)\\Rightarrow$\n$$z=\\frac{N_0}{N_0+1}=1-\\frac{1}{N_0+1}.$$\nCon $N_0$ macroscópico ($\\sim N\\sim10^{23}$ bajo $T_c$), $z$ queda a una parte en $10^{23}$ de la unidad, sin alcanzarla jamás: $\\mu$ es negativo pero microscópicamente cercano a cero.',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 dice que bajo $T_c$ la integral de la nube excitada ya no puede crecer más: es la condición de saturación del literal (a), ahora como descripción del estado condensado. El Paso 2 es un simple cambio de variables termodinámico que concentra toda la física en el cociente $\\left(T/T_c\\right)^{3/2}$. El Paso 4 es el registro fino del curso: la integral SOBRE el continuo no cuenta el nivel $\\varepsilon=0$ (tiene medida cero), y hay que tratarlo aparte; la relación $z=1-1/\\left(N_0+1\\right)$ es la que impide la división por cero en la ocupación del base.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\frac{N_0}{N}=1-\\left(\\frac{T}{T_c}\\right)^{3/2}\\quad\\left(T<T_c\\right)\\,}\\qquad\\qquad\\boxed{\\,z=\\frac{N_0}{N_0+1}=1-\\frac{1}{N_0+1}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La fracción $1-\\left(T/T_c\\right)^{3/2}$ es el resultado-firma del bloque: la curva que en los experimentos de 1995 mostraba el pico del condensado creciendo al enfriar. El exponente $3/2$ es herencia directa de $g\\left(\\varepsilon\\right)\\propto\\varepsilon^{1/2}$ en 3D (la misma potencia que en el gas de Fermi, ahora del lado Bose). Y el estado de $z$: pegado a 1 pero sin tocarlo, con $\\mu\\to0^-$, es la firma matemática de una ocupación macroscópica conviviendo con un formalismo pensado para números de ocupación $O(1)$.',
        },
      ],
      links: [
        { label: 'Nota 30 · La fracción de condensado', lessonId: 'sm-30' },
        { label: 'Nota 31 · z bajo T_c', lessonId: 'sm-31' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Demuestre que el criterio de condensación puede enunciarse como una condición de solapamiento de ondas de materia:\n$$n\\,\\lambda_T^{3}\\gtrsim\\zeta(3/2)=2.612,$$\ne interprete: ¿qué ocurre físicamente con las longitudes de onda térmicas de de Broglie cuando el gas cruza la transición?',
      usesFrom: 'la definición de $T_c$ del literal (a)',
      expected:
        '$n\\lambda_T^3=\\zeta(3/2)$ exactamente en $T_c$; BEC $\\Leftrightarrow$ las $\\lambda_T$ se solapan ($\\lambda_T\\gtrsim n^{-1/3}$)',
      criteria: [
        'Partió de la condición de transición $n=\\zeta(3/2)/\\lambda_{T_c}^3$',
        'Reagrupó hasta $n\\lambda_T^3=\\zeta(3/2)$ sin errores de exponente',
        'Reconoció $n\\lambda_T^3$ como el número de partículas por volumen térmico',
        'Interpretó $\\lambda_T\\sim n^{-1/3}$ como solapamiento de ondas de materia',
        'Conectó con el criterio análogo del gas clásico ($n\\lambda_T^3\\ll1$)',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Reescribir el criterio de condensación en su forma de solapamiento cuántico y explicar su lectura física.',
        },
        {
          kind: 'knowledge',
          text: 'La condición de la transición del literal (a); la longitud de onda térmica $\\lambda_T=h/\\sqrt{2\\pi mk_BT}$ como la escala de de Broglie promedio del gas a temperatura $T$; y el parámetro de degeneración $n\\lambda_T^3$ que ya apareció como criterio del régimen clásico ($n\\lambda_T^3\\ll1$).',
        },
        {
          kind: 'approach',
          text: 'Es pura reorganización de la condición de saturación: multiplicar por $\\lambda^3$ y leer el lado izquierdo como «partículas por volumen térmico». Después, traducir a lenguaje de longitudes de onda comparando $\\lambda_T$ con el espaciado $n^{-1/3}$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la condición de transición.** Del literal (a), en $T=T_c$ la nube excitada está justo saturada con las $N$ partículas:\n$$n=\\frac{\\zeta(3/2)}{\\lambda_{T_c}^{3}}.$$\n**Paso 2 — reagrupar.** Multiplicando por $\\lambda_{T_c}^3$:\n$$n\\,\\lambda_{T_c}^{3}=\\zeta(3/2)=2.612.$$\nEs decir: la condensación ocurre cuando el número de partículas dentro de un volumen térmico $\\lambda_T^3$ alcanza el valor mágico $2.612$. Por encima de $T_c$, $n\\lambda_T^3<2.612$ (el gas se comporta casi clásico); al cruzar hacia abajo, la desigualdad se invierte y el exceso condensa.\n**Paso 3 — la lectura física.** $\\lambda_T\\propto T^{-1/2}$ es la longitud de onda de de Broglie promedio de las partículas del gas: al enfriar, cada partícula se «desparrama» espacialmente. El espaciado típico entre partículas es $d\\sim n^{-1/3}$. La condición $n\\lambda_T^3\\sim1$ dice exactamente $\\lambda_T\\sim d$: las ondas de materia de partículas distintas empiezan a SOLAPARSE. Cuando las ondas se tocan, ya no tiene sentido decir «esta partícula está aquí y aquella allá»: la simetría de intercambio deja de ser un matiz estadístico y pasa a definir la física. Para bosones, el resultado de ese solapamiento es la ocupación macroscópica del estado base.\n**Paso 4 — el contraste con el régimen clásico.** El mismo parámetro gobierna los dos mundos: $n\\lambda_T^3\\ll1$ es el gas de Maxwell-Boltzmann (ondas compactas, partículas distinguibles en la práctica), $n\\lambda_T^3\\gtrsim2.612$ es el condensado. El número $2.612$ fija con precisión dónde ocurre el cruce.',
        },
        {
          kind: 'justification',
          text: 'La reagrupación del Paso 2 es álgebra exacta de la definición de $T_c$: no hay aproximación. La interpretación del Paso 3 es la física del criterio: $n\\lambda_T^3$ cuenta partículas por celda térmica, y su unidad de volumen natural es $\\lambda_T^3$ porque dentro de esa esfera la fase de una partícula todavía es coherente consigo misma. El contraste del Paso 4 con el lado clásico es el mismo mapa del parámetro de degeneración que usa el gas de Fermi ($T/T_F$ pequeño es $n\\lambda_T^3$ grande también allí: solo cambia lo que hace la estadística con el solapamiento).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,n\\,\\lambda_T^{3}\\ge\\zeta(3/2)=2.612\\quad\\Longleftrightarrow\\quad\\text{BEC}\\,}$$\nEn la transición, $\\lambda_T\\sim n^{-1/3}$: las ondas de materia se solapan.',
        },
        {
          kind: 'interpretation',
          text: 'El criterio $n\\lambda_T^3\\gtrsim2.612$ es la forma más física de la condensación: no hay que enfriar «mucho» en absoluto, hay que enfriar lo suficiente para que las ondas de de Broglie se toquen. Por eso la BEC de laboratorio ocurre a densidades bajas y temperaturas de nanokelvin: con $n$ pequeño, $\\lambda_T$ debe crecer muchísimo para compensar. El mismo solapamiento, con fermiones, produce el mar de Fermi; con bosones, el condensado: la estadística decide qué se hace con la indistinguibilidad.',
        },
      ],
      links: [
        { label: 'Nota 30 · El mapa de regímenes en z', lessonId: 'sm-30' },
        { label: 'Nota 29 · λ_T y el régimen clásico', lessonId: 'sm-29' },
      ],
    },
    {
      id: 'd',
      prompt:
        'Componente numérica. El condensado de Cornell y Wieman (JILA, 1995; Nobel 2001) usó átomos de $^{87}\\mathrm{Rb}$, de masa $m=1.44\\times10^{-25}\\ \\mathrm{kg}$, a densidades típicas $n\\approx3\\times10^{19}\\ \\mathrm{m^{-3}}$. Estime $T_c$, compare con los $\\sim170$ nK del experimento y determine a qué temperatura la mitad de los átomos está en el condensado.',
      usesFrom: 'las fórmulas de $T_c$ y de $N_0/N$ de los literales (a) y (b)',
      expected:
        '$T_c\\approx1.8\\times10^{-7}\\ \\mathrm{K}\\approx180$ nK (JILA: $\\sim170$ nK); $T\\left(N_0/N=\\tfrac12\\right)=2^{-2/3}T_c\\approx0.63T_c\\approx113$ nK',
      criteria: [
        'Evaluó $2\\pi\\hbar^2/mk_B\\approx3.5\\times10^{-20}\\ \\mathrm{K\\cdot m^2}$ con las potencias de diez controladas',
        'Calculó $\\left(n/\\zeta(3/2)\\right)^{2/3}\\approx5.1\\times10^{12}\\ \\mathrm{m^{-2}}$',
        'Obtuvo $T_c\\approx1.8\\times10^{-7}\\ \\mathrm{K}$ y lo expresó en nanokelvin',
        'Usó $N_0/N=1-\\left(T/T_c\\right)^{3/2}$ invertida para la mitad: $T=\\left(\\tfrac12\\right)^{2/3}T_c$',
        'Comentó por qué la temperatura es tan baja (masa grande, densidad baja)',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'La estimación numérica del experimento fundacional de la BEC: temperatura crítica del rubidio-87 a densidad de laboratorio, comparación con el valor medido y la temperatura de media condensación.',
        },
        {
          kind: 'knowledge',
          text: 'La fórmula de $T_c$ del literal (a) y la fracción del literal (b); las constantes $\\hbar=1.055\\times10^{-34}\\ \\mathrm{J\\cdot s}$, $k_B=1.381\\times10^{-23}\\ \\mathrm{J/K}$; y el contexto experimental: Cornell y Wieman crearon el primer condensado en 1995 con $^{87}\\mathrm{Rb}$, seguidos de Ketterle; Nobel 2001.',
        },
        {
          kind: 'approach',
          text: 'Evaluar el prefactor $2\\pi\\hbar^2/mk_B$ (que solo depende de la masa), luego la potencia $2/3$ de $n/\\zeta(3/2)$, multiplicar y convertir a nanokelvin. Para la mitad, invertir la fracción de condensado.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el prefactor de masa.**\n$$\\frac{2\\pi\\hbar^2}{mk_B}=\\frac{2\\pi\\left(1.055\\times10^{-34}\\ \\mathrm{J\\,s}\\right)^2}{\\left(1.44\\times10^{-25}\\ \\mathrm{kg}\\right)\\left(1.381\\times10^{-23}\\ \\mathrm{J/K}\\right)}=\\frac{6.99\\times10^{-68}\\ \\mathrm{J^2s^2}}{1.99\\times10^{-48}\\ \\mathrm{J\\cdot m^2/K}}\\approx3.5\\times10^{-20}\\ \\mathrm{K\\cdot m^2}.$$\n**Paso 2 — la densidad reducida.**\n$$\\frac{n}{\\zeta(3/2)}=\\frac{3\\times10^{19}}{2.612}\\approx1.15\\times10^{19}\\ \\mathrm{m^{-3}}.$$\nSu potencia $2/3$: primero la raíz cúbica, $\\left(1.15\\times10^{19}\\right)^{1/3}=\\left(11.5\\right)^{1/3}\\times10^{6}\\approx2.26\\times10^{6}\\ \\mathrm{m^{-1}}$, y luego al cuadrado:\n$$\\left(1.15\\times10^{19}\\right)^{2/3}\\approx\\left(2.26\\times10^{6}\\right)^2\\approx5.1\\times10^{12}\\ \\mathrm{m^{-2}}.$$\n**Paso 3 — la temperatura crítica.**\n$$T_c=\\left(3.5\\times10^{-20}\\ \\mathrm{K\\cdot m^2}\\right)\\left(5.1\\times10^{12}\\ \\mathrm{m^{-2}}\\right)\\approx1.8\\times10^{-7}\\ \\mathrm{K}=180\\ \\mathrm{nK}.$$\nEl experimento de JILA reportó del orden de $170\\ \\mathrm{nK}$: la estimación del gas ideal acierta el orden y el valor (las diferencias del detalle vienen de la trampa inhomogénea y las interacciones débiles, fuera del modelo).\n**Paso 4 — la mitad del condensado.** Impongo $N_0/N=1/2$ en la fracción del literal (b):\n$$\\frac12=1-\\left(\\frac{T}{T_c}\\right)^{3/2}\\quad\\Longrightarrow\\quad\\left(\\frac{T}{T_c}\\right)^{3/2}=\\frac12\\quad\\Longrightarrow\\quad T=\\left(\\frac12\\right)^{2/3}T_c\\approx0.63\\,T_c,$$\n$$T\\approx0.63\\times180\\ \\mathrm{nK}\\approx113\\ \\mathrm{nK}.$$',
        },
        {
          kind: 'justification',
          text: 'Los pasos se controlan por dimensiones: el prefactor $2\\pi\\hbar^2/mk_B$ tiene unidades de $\\mathrm{K\\cdot m^2}$, y la densidad reducida a la $2/3$ aporta $\\mathrm{m^{-2}}$: el producto es kelvin, como debe. La raíz cúbica del Paso 2 se verifica al revés: $\\left(2.26\\right)^3\\approx11.5$ ✓. La comparación con 170 nK es honesta: el modelo ideal con densidad uniforme no incorpora ni la trampa armónica ni el espaciado de interacción, y aun así el número sale a la primera: el gas ideal de Bose ES la física correcta a esta escala.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,T_c\\approx1.8\\times10^{-7}\\ \\mathrm{K}\\approx180\\ \\mathrm{nK}\\;\\;\\left(\\text{JILA 1995: }\\sim170\\ \\mathrm{nK}\\right)\\,}$$\n$$\\boxed{\\,T\\left(N_0/N=\\tfrac12\\right)=2^{-2/3}T_c\\approx113\\ \\mathrm{nK}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'Por qué tan frío: la masa del $^{87}\\mathrm{Rb}$ es $\\sim10^5$ veces la del electrón y la densidad es $10^9$ veces menor que la de un metal; en $T_c\\propto n^{2/3}/m$ ambas cosas castigan la temperatura. A cambio, el criterio de solapamiento del literal (c) se satisface: a 180 nK las ondas de de Broglie del rubidio miden micras y se solapan entre sí. Ese fue el tour de fuerza de 1995 (por el que Cornell, Wieman y Ketterle recibieron el Nobel de 2001): fabricar el régimen $n\\lambda_T^3>2.612$ con átomos neutros y fríos, donde la estadística de Bose es toda la física.',
        },
      ],
      links: [
        { label: 'Nota 30 · El ancla de 1995 (Cornell/Wieman)', lessonId: 'sm-30' },
        { label: 'Nota 30p · La trampa de JILA y sus 170 nK', lessonId: 'sm-30p' },
      ],
    },
  ],
  commonMistakes: [
    'Escribir $\\mu=1$ o «$z=\\mu$»: $z=e^{\\beta\\mu}$, y el límite de condensación es $z\\to1$ con $\\mu\\to0^-$',
    'Despejar $T_c$ con el exponente $3/2$ en vez de $2/3$ (elevar al revés la proporción $n\\propto T_c^{3/2}$)',
    'Incluir el estado fundamental dentro de la integral: el continuo no lo cuenta (peso cero), se trata aparte',
    'Aplicar la fracción $1-\\left(T/T_c\\right)^{3/2}$ por encima de $T_c$ (allí $N_0=0$; la fórmula daría valores negativos)',
    'En el numérico, usar la masa del átomo en gramos con las constantes en SI, o perderse en la raíz cúbica de $10^{19}$',
  ],
  links: [
    { label: 'Nota 30 · Bose Gas and BEC', lessonId: 'sm-30' },
    { label: 'Nota 29 · The Ideal Bose Gas Revisited', lessonId: 'sm-29' },
    { label: 'Nota 31 · C_V y la transición', lessonId: 'sm-31' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 3 · Termodinámica bajo T_c (Notas 29–31)
// ─────────────────────────────────────────────────────────────────────────────

const P3: SmExamProblem = {
  id: 'p3',
  number: 3 as const,
  points: 5,
  themeLabel: 'BEC · Termodinámica bajo la transición',
  title: 'El condensado en equilibrio: energía, calor específico y entropía',
  statement:
    'El mismo gas ideal de bosones de espín cero del problema anterior ($g_s=1$, masa $m$, densidad $n=N/V$, temperatura crítica $T_c$) se analiza ahora bajo la transición. La densidad de estados es $g(\\varepsilon)=\\dfrac{V}{4\\pi^2}\\left(\\dfrac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$ y la ocupación de los estados excitados es la de Bose con $z\\to1$. Use $\\zeta(3/2)=2.612$ y $\\zeta(5/2)=1.341$.',
  minutes: 23,
  literals: [
    {
      id: 'a',
      prompt:
        'Partiendo de $U=\\int_0^{\\infty}\\varepsilon\\,g(\\varepsilon)\\,\\bar n_{BE}(\\varepsilon)\\,d\\varepsilon$ con $\\bar n_{BE}=1/\\left(z^{-1}e^{\\beta\\varepsilon}-1\\right)$, demuestre que la energía de la nube excitada puede escribirse como\n$$\\frac{U}{V}=\\frac{3}{2}\\,\\frac{k_BT}{\\lambda_T^{3}}\\,g_{5/2}\\left(z\\right).$$',
      expected:
        '$U/V=\\dfrac{3}{2}\\dfrac{k_BT}{\\lambda_T^3}g_{5/2}(z)$, con la sustitución $x=\\beta\\varepsilon$ y $\\Gamma(5/2)$',
      criteria: [
        'Sustituyó $g(\\varepsilon)$ y cambió a $x=\\beta\\varepsilon$ con las potencias correctas',
        'Reconoció la definición de polilogaritmo $g_{5/2}$ con la $\\Gamma(5/2)$',
        'Verificó la identidad de constantes $\\frac{\\sqrt\\pi\\,\\Gamma\\text{-coeficientes}}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}=\\frac{3}{2}\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}$',
        'Obtuvo el exponente $5/2$ en $\\left(k_BT\\right)^{5/2}$, no $3/2$',
        'No arrastró degeneración de espín ($g_s=1$ para este bosón)',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar la forma canónica de la energía del gas de Bose en el lenguaje de los polilogaritmos: la plataforma de la que caen todos los resultados bajo $T_c$.',
        },
        {
          kind: 'knowledge',
          text: 'La energía como integral de la ocupación contra la densidad de estados (Notas 25 y 29); la definición $g_n\\left(z\\right)=\\frac{1}{\\Gamma(n)}\\int_0^{\\infty}\\frac{x^{n-1}dx}{z^{-1}e^x-1}$ (Nota 30); los valores $\\Gamma(5/2)=\\frac34\\sqrt\\pi$, $\\Gamma(3/2)=\\frac{\\sqrt\\pi}{2}$; y $\\lambda_T^{-3}=\\left(mk_BT/2\\pi\\hbar^2\\right)^{3/2}$.',
        },
        {
          kind: 'approach',
          text: 'Sustituir la $g(\\varepsilon)$, cambiar la variable de integración a $x=\\beta\\varepsilon$ para que el integrando tome exactamente la forma de la definición de $g_{5/2}$, cerrar la constante en función de $\\lambda_T$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la integral.**\n$$\\frac{U}{V}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int_0^{\\infty}\\frac{\\varepsilon^{3/2}\\,d\\varepsilon}{z^{-1}e^{\\beta\\varepsilon}-1}.$$\n**Paso 2 — cambiar de variable.** Con $x=\\beta\\varepsilon$ ($\\varepsilon=x/\\beta=k_BT\\,x$ y $d\\varepsilon=k_BT\\,dx$):\n$$\\varepsilon^{3/2}d\\varepsilon=\\left(k_BT\\right)^{5/2}x^{3/2}dx,$$\n$$\\frac{U}{V}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\left(k_BT\\right)^{5/2}\\int_0^{\\infty}\\frac{x^{3/2}\\,dx}{z^{-1}e^{x}-1}.$$\n**Paso 3 — reconocer el polilogaritmo.** Por definición, con $n=5/2$ (pues $n-1=3/2$):\n$$\\int_0^{\\infty}\\frac{x^{3/2}dx}{z^{-1}e^x-1}=\\Gamma\\!\\left(\\tfrac52\\right)g_{5/2}\\left(z\\right).$$\n**Paso 4 — cerrar la constante.** Con $\\Gamma(5/2)=\\tfrac34\\sqrt\\pi$:\n$$\\frac{1}{4\\pi^2}\\cdot\\frac{3\\sqrt\\pi}{4}\\cdot\\left(2m\\right)^{3/2}=\\frac{3\\sqrt\\pi\\,2\\sqrt2}{16\\pi^2}m^{3/2}=\\frac{3}{2^{5/2}\\pi^{3/2}}m^{3/2},$$\npues $\\sqrt\\pi/\\pi^2=\\pi^{-3/2}$ y $2\\sqrt2/16=2^{-5/2}$. Por otro lado:\n$$\\frac{3}{2}\\,\\frac{1}{\\lambda_T^{3}}=\\frac{3}{2}\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}\\frac{1}{T^{3/2}}T^{3/2}\\Big/=\\frac{3}{2}\\cdot\\frac{m^{3/2}}{2^{3/2}\\pi^{3/2}\\hbar^3}=\\frac{3}{2^{5/2}\\pi^{3/2}}m^{3/2}\\hbar^{-3},$$\nque es exactamente el coeficiente anterior. Juntando:\n$$\\frac{U}{V}=\\frac{3}{2}\\,\\frac{k_BT}{\\lambda_T^{3}}\\,g_{5/2}\\left(z\\right).$$',
        },
        {
          kind: 'justification',
          text: 'El Paso 3 es el reconocimiento estructural del curso: el integrando $x^{3/2}$ con el denominador de Bose ES la definición de $g_{5/2}$, y la $\\Gamma(5/2)=\\tfrac34\\sqrt\\pi$ de la escalera de medios enteros es la que cancela la de la densidad de estados. El Paso 4 verifica la identidad de constantes con cuidado: el $2^{3/2}$ del $\\left(2m\\right)^{3/2}$ y el $\\sqrt\\pi$ de la $\\Gamma$ se reorganizan hasta el $3/2^{5/2}\\pi^{3/2}$ idéntico por ambos lados. El resultado es válido para CUALQUIER $z$: la especialización a $z\\to1$ ocurre en el siguiente literal.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\frac{U}{V}=\\frac{3}{2}\\,\\frac{k_BT}{\\lambda_T^{3}}\\,g_{5/2}\\left(z\\right)\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La estructura es idéntica a la del gas de Fermi con las $f_n$, solo que con los polilogaritmos de Bose: un factor de energía $\\left(k_BT\\right)^{5/2}$ (la energía térmica por partícula libre, $\\tfrac32k_BT$, por la densidad del gas excitado) multiplicado por la función que codifica la estadística. Esta es la entrada de la que saldrán $U$, $C_V$ y la entropía bajo la transición, y la columna vertebral de la Nota 31.',
        },
      ],
      links: [
        { label: 'Nota 31 · E/V y la regla de la cadena', lessonId: 'sm-31' },
        { label: 'Nota 30 · Los polilogaritmos g_n(z)', lessonId: 'sm-30' },
      ],
    },
    {
      id: 'b',
      prompt:
        'Para $T<T_c$ ($z\\to1$, $\\mu\\to0$), demuestre que la energía del gas es\n$$U=\\frac{3}{2}\\,Nk_BT\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}.$$',
      usesFrom: 'el $U/V$ del literal (a) y la saturación de la nube del problema anterior',
      expected:
        '$U=\\dfrac{3}{2}Nk_BT\\,\\dfrac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\dfrac{T}{T_c}\\right)^{3/2}$',
      criteria: [
        'Evaluó $g_{5/2}\\to\\zeta(5/2)$ y escribió $U=\\frac32Vk_BT\\,\\zeta(5/2)/\\lambda_T^3$',
        'Expresó $V/\\lambda_T^3=\\left(N/\\zeta(3/2)\\right)\\left(T/T_c\\right)^{3/2}$ con la definición de $T_c$',
        'Sustituyó y agrupó el cociente $\\zeta(5/2)/\\zeta(3/2)$',
        'No confundió $N$ (total, fijo) con $N_{ex}$ (el de la nube)',
        'Verificó que $U\\to0$ cuando $T\\to0$',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Evaluar la energía del gas de Bose bajo la temperatura crítica, expresada en términos de $N$, $T$ y $T_c$.',
        },
        {
          kind: 'knowledge',
          text: 'El $U/V$ del literal (a); la condición $z\\to1$ bajo $T_c$ ($g_{5/2}\\to\\zeta(5/2)$); y la cadena del problema anterior: la nube excitada saturada cumple $V/\\lambda_T^3=\\left(N/\\zeta(3/2)\\right)\\left(T/T_c\\right)^{3/2}$.',
        },
        {
          kind: 'approach',
          text: 'Evaluar el $g_{5/2}$ en su límite $\\zeta(5/2)$ y usar la misma re-expresión de $V/\\lambda_T^3$ en términos de $N$ y $\\left(T/T_c\\right)^{3/2}$ que produjo la fracción de condensado.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el límite de la nube condensada.** Para $T<T_c$, $z\\to1$ y $g_{5/2}\\left(z\\right)\\to\\zeta\\left(5/2\\right)=1.341$. El literal (a) queda:\n$$U=\\frac{3}{2}\\,Vk_BT\\,\\frac{\\zeta(5/2)}{\\lambda_T^{3}}.$$\n**Paso 2 — re-expresar el volumen térmico.** La nube excitada saturada tiene $N_{ex}=V\\zeta(3/2)/\\lambda_T^3$, y la definición de $T_c$ fija $V/\\lambda_{T_c}^3=N/\\zeta(3/2)$. Con $\\lambda_T^{-3}\\propto T^{3/2}$:\n$$\\frac{V}{\\lambda_T^{3}}=\\frac{V}{\\lambda_{T_c}^{3}}\\left(\\frac{T}{T_c}\\right)^{3/2}=\\frac{N}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\n**Paso 3 — sustituir.**\n$$U=\\frac{3}{2}\\,k_BT\\,\\zeta(5/2)\\cdot\\frac{N}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}=\\frac{3}{2}\\,Nk_BT\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\nVerificación de límites: a $T\\to0$, $U\\to0$ (el condensado no lleva energía: $\\varepsilon_0=0$); a $T=T_c$, $U=\\frac32Nk_BT_c\\,\\zeta(5/2)/\\zeta(3/2)$, la energía de la nube justo saturada.',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 usa que bajo $T_c$ la fugacidad está clavada en 1: $\\mu\\to0^-$ y los polilogaritmos se convierten en valores de zeta. El Paso 2 es la MISMA cadena del literal de la fracción de condensado: la clave es que $V/\\lambda_T^3$ se escribe con $N$ (el total fijo, dato del problema) y el factor $\\left(T/T_c\\right)^{3/2}$ que reparte las partículas entre nube y condensado. La energía resultante es la de la NUBE EXCITADA: el condensado no aporta porque su energía por partícula es cero en el modelo ideal.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,U=\\frac{3}{2}\\,Nk_BT\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}\\quad\\left(T<T_c\\right)\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La energía del gas bajo la transición es la de un gas «efectivo» de $N_{ex}=N\\left(T/T_c\\right)^{3/2}$ partículas, cada una con su $\\tfrac32k_BT$ clásico, con una corrección $\\zeta(5/2)/\\zeta(3/2)\\approx0.51$ por la estadística de Bose: la nube excitada tiene MENOS energía que un gas clásico de igual número de partículas, porque los bosones se apiñan en los niveles bajos. A medida que $T\\to0$, la nube se vacía y $U$ se apaga como $T^{5/2}$.',
        },
      ],
      links: [
        { label: 'Nota 31 · La energía bajo T_c', lessonId: 'sm-31' },
        { label: 'Nota 30 · z→1 y las ζ', lessonId: 'sm-30' },
      ],
    },
    {
      id: 'c',
      prompt:
        'Derive la capacidad calorífica bajo $T_c$,\n$$C_V=\\frac{15}{4}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2},$$\ny verifique que en la transición vale $C_V\\left(T_c\\right)=1.925\\,Nk_B$: continua, con un pico, y POR ENCIMA del valor clásico $\\tfrac32Nk_B$.',
      usesFrom: 'la $U(T)$ del literal (b)',
      expected:
        '$C_V=\\dfrac{15}{4}\\dfrac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\left(T/T_c\\right)^{3/2}$; $C_V(T_c)=1.925\\,Nk_B>\\tfrac32Nk_B$',
      criteria: [
        'Derivó $U\\propto T^{5/2}$ y obtuvo el factor $5/2$ del exponente',
        'Simplificó $\\left(3/2\\right)\\left(5/2\\right)=15/4$',
        'Evalúó $\\left(15/4\\right)\\left(1.341/2.612\\right)\\approx1.93$ en $T=T_c$',
        'Comparó contra $3/2$ y explicó por qué el pico está POR ENCIMA',
        'Enunció que $C_V$ es continua en $T_c$ (la singularidad está en la derivada)',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar la ley $T^{3/2}$ del calor específico del gas de Bose condensado y evaluar su valor en la transición.',
        },
        {
          kind: 'knowledge',
          text: 'La $U\\left(T\\right)$ del literal (b); la derivada de potencias ($T^{5/2}\\to\\tfrac52T^{3/2}$); y el perfil esperado de $C_V\\left(T\\right)$ del gas de Bose: cero en el origen, pico en $T_c$, relajación hacia $\\tfrac32Nk_B$ clásica por encima (la gráfica-anuncio de la Nota 30 que la 31 cumple).',
        },
        {
          kind: 'approach',
          text: 'Una sola derivada: $U\\propto T\\cdot T^{3/2}=T^{5/2}$, así que $C_V\\propto T^{3/2}$. Después evaluar en $T_c$ y comparar con el valor clásico.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — derivar.** Del literal (b), $U=C\\,T^{5/2}$ con $C=\\frac32Nk_B\\frac{\\zeta(5/2)}{\\zeta(3/2)}T_c^{-3/2}$:\n$$C_V=\\frac{\\partial U}{\\partial T}=\\frac{5}{2}\\,C\\,T^{3/2}=\\frac{5}{2}\\cdot\\frac{3}{2}\\,Nk_B\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}=\\frac{15}{4}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\n**Paso 2 — el valor en la transición.** En $T=T_c$:\n$$\\frac{C_V\\left(T_c\\right)}{Nk_B}=\\frac{15}{4}\\cdot\\frac{1.341}{2.612}=\\frac{15}{4}\\times0.5134\\approx1.925.$$\n**Paso 3 — la comparación clásica.** El gas clásico tiene $\\tfrac32Nk_B=1.5\\,Nk_B$ a cualquier temperatura. El gas de Bose bajo $T_c$ llega a la transición con $1.925\\,Nk_B$: un $28\\%$ POR ENCIMA. La razón física: enfriar el gas condensado no solo enfría la nube, también la VACÍA (partículas que se pasan al condensado dejan de transportar energía): hay que restar más energía por grado de lo que sugeriría la nube sola. Por encima de $T_c$ el mecanismo se apaga gradualmente y $C_V$ relaja hacia $\\tfrac32Nk_B$ desde arriba.\n**Paso 4 — la continuidad.** La $C_V$ del literal es continua en $T_c$: el valor $1.925\\,Nk_B$ es el mismo límite desde abajo; lo que se comporta de forma singular (divergente) es la DERIVADA $dC_V/dT$: la gráfica tiene una cúspide, no un salto. Esa es la firma de la transición en el gas ideal.',
        },
        {
          kind: 'justification',
          text: 'La derivada del Paso 1 es exacta bajo $T_c$, donde $z$ está clavado en 1 y NO hay término $dz/dT$ (ese término aparece por encima de $T_c$ y es el que cancela la divergencia de $g_{1/2}$). El número 1.925 es uno de los números-firma del bloque: $\\left(15/4\\right)\\left(\\zeta(5/2)/\\zeta(3/2)\\right)$ vale 1.925 con las zetas del curso. La lectura del «pico por encima de lo clásico» es el matiz fino: la capacidad calorífica no se limita a la equipartición porque el número de partículas TÉRMICAS cambia con $T$.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,C_V=\\frac{15}{4}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}\\quad\\left(T<T_c\\right)\\,}\\qquad\\boxed{\\,C_V\\left(T_c\\right)=1.925\\,Nk_B>\\frac{3}{2}Nk_B\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El perfil completo de $C_V\\left(T\\right)$ dibuja la transición: parte de cero como $T^{3/2}$ (el condensado está congelado), sube hasta el pico de $1.925\\,Nk_B$ exactamente en $T_c$ y luego decae hacia la asíntota clásica $\\tfrac32Nk_B=\\tfrac32R$ por mol («$\\tfrac12R$ por grado de libertad»). La continuidad con cúspide es lo que el experimento ve como la transición de orden superior del gas ideal; en el helio-4 real, las interacciones afilan esa cúspide hasta la famosa curva lambda.',
        },
      ],
      links: [
        { label: 'Nota 31 · La ley T^{3/2} y el pico en T_c', lessonId: 'sm-31' },
        { label: 'Nota 30 · La gráfica-anuncio de C_V', lessonId: 'sm-30' },
      ],
    },
    {
      id: 'd',
      prompt:
        'Bajo $T_c$ la presión de la nube excitada es $P=k_BT\\,\\zeta(5/2)/\\lambda_T^{3}$, independiente del volumen. Usando la identidad termodinámica $S=\\left(U+PV-\\mu N\\right)/T$ con $\\mu\\to0$, demuestre que\n$$S=\\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2},$$\nconcluya que el condensado no transporta entropía y que $S\\to0$ cuando $T\\to0$ (tercera ley). Comente la relación entre condensado y superfluido en el $^4\\mathrm{He}$.',
      usesFrom: 'el $U$ del literal (b) y la presión dada',
      expected:
        '$S=\\dfrac{5}{2}\\dfrac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\left(T/T_c\\right)^{3/2}$; $S/N_{ex}=\\dfrac{5}{2}\\dfrac{\\zeta(5/2)}{\\zeta(3/2)}k_B\\approx1.28\\,k_B$ y $S\\to0$',
      criteria: [
        'Usó $PV=\\frac23U$ de la nube (partículas no relativistas) o evaluó $PV$ directamente desde la $P$ dada',
        'Escribió $S=\\frac{\\left(U+PV\\right)}{T}$ con $\\mu=0$ y obtuvo $U+PV=\\frac53U$',
        'Obtuvo el coeficiente $\\frac53\\times\\frac32=\\frac52$ con el cociente de zetas',
        'Verificó la consistencia: $T\\,dS/dT$ reproduce el $C_V$ del literal (c)',
        'Enunció el límite $T\\to0$ y la lectura del condensado sin entropía',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Obtener la entropía del gas condensado, mostrar que vive solo en la nube excitada, verificar el cero de la tercera ley y cerrar con la conexión (y la distinción) con el superfluido.',
        },
        {
          kind: 'knowledge',
          text: 'La identidad $\\Omega=-PV=U-TS-\\mu N$ del ensemble (de donde $S=\\left(U+PV-\\mu N\\right)/T$); la relación $PV=\\tfrac23U$ para partículas no relativistas (Nota 29); la $P$ dada; y el cierre conceptual del curso: «BEC is not a superfluid» — la condensación es del gas ideal, la superfluidez requiere interacciones.',
        },
        {
          kind: 'approach',
          text: 'Evaluar $PV$ desde la presión dada y reconocer el $\\tfrac23$ frente al $U$ del literal (b); aplicar la identidad de la entropía con $\\mu=0$; verificar contra $C_V$; leer los límites.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — la presión en función de $U$.** Con la $P$ dada y $V/\\lambda_T^3=\\left(N/\\zeta(3/2)\\right)\\left(T/T_c\\right)^{3/2}$ (la cadena del literal (b)):\n$$PV=Vk_BT\\,\\frac{\\zeta(5/2)}{\\lambda_T^3}=k_BT\\,N\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\nComparando con el $U$ del literal (b):\n$$PV=\\frac{2}{3}\\,U\\quad\\Longleftrightarrow\\quad U=\\frac{3}{2}PV,$$\nla relación universal de partículas no relativistas (la de la Nota 29): coherente.\n**Paso 2 — la entropía.** Bajo $T_c$, $\\mu\\to0$ y el término $\\mu N$ desaparece de la identidad:\n$$S=\\frac{U+PV}{T}=\\frac{U+\\frac23U}{T}=\\frac{5}{3}\\,\\frac{U}{T}=\\frac{5}{3}\\cdot\\frac{3}{2}\\,Nk_B\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}=\\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\n**Paso 3 — consistencia con $C_V$.** La verificación interna: $C_V=T\\left(\\partial S/\\partial T\\right)_V$:\n$$C_V=T\\cdot\\frac{5}{2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\cdot\\frac{3}{2}\\frac{T^{1/2}}{T_c^{3/2}}=\\frac{15}{4}\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2},$$\nexactamente el literal (c). La cadena termodinámica es consistente.\n**Paso 4 — las lecturas.** La entropía por partícula de la NUBE: como $N_{ex}=N\\left(T/T_c\\right)^{3/2}$,\n$$\\frac{S}{N_{ex}}=\\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_B\\approx1.28\\,k_B,$$\nuna constante: TODA la entropía vive en la nube excitada, con la misma entropía por partícula en todo el régimen condensado; el condensado, con $N_0$ partículas en un único estado, no transporta entropía. Y a $T\\to0$, $S\\propto T^{3/2}\\to0$: la tercera ley se cumple sin ajustes.\n**Paso 5 — el cierre con el helio.** El $^4\\mathrm{He}$ (2 protones, 2 neutrones, 2 electrones: fermiones que suman un bosón) muestra a 2.17 K una transición con un pico de $C_V$ con forma de lambda, parecido al del gas ideal. La conexión es real pero la identidad NO: «BEC is not a superfluid». La superfluidez es consecuencia de interacciones repulsivas (por débiles que sean); el gas ideal condensa, pero se necesita el tratamiento con interacciones para describir el helio. El modelo ideal marca hasta dónde llega.',
        },
        {
          kind: 'justification',
          text: 'La identidad $S=\\left(U+PV-\\mu N\\right)/T$ es la lectura entrópica del potencial gran canónico ($\\Omega=U-TS-\\mu N=-PV$), válida para la nube excitada que es quien sostiene la presión; con $\\mu=0$ bajo $T_c$ el último término se apaga solo. La verificación del Paso 3 es el control de calidad de todo el problema: $S$, $U$ y $C_V$ son tres caras del mismo objeto, y el $\\left(5/3\\right)\\left(3/2\\right)=\\left(15/4\\right)$ cierra circularmente. La lectura del Paso 4 es la contraparte Bose del mar de Fermi: la entropía, como la energía y la capacidad calorífica, es un fenómeno de la superficie — aquí, de la nube.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,S=\\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}\\quad\\left(T<T_c\\right)\\,}$$\n$$\\boxed{\\,\\frac{S}{N_{ex}}=\\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_B\\approx1.28\\,k_B=\\text{constante},\\qquad S\\xrightarrow[T\\to0]{}0\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La entropía cuenta el número de configuraciones accesibles, y un condensado no tiene ninguna: todas sus partículas comparten un único estado cuántico. Por eso la entropía por partícula excitada se queda constante mientras el condensado crece: cada partícula que condensa entrega su entropía al baño y deja de contar. El $S\\to0$ del límite $T\\to0$ es la tercera ley emergiendo de la estadística, y el «1.28 $k_B$ por partícula de la nube» es el otro número-firma del bloque. El contraste con el helio superfluido, donde las interacciones afinan la transición hasta la curva lambda, deja la lección epistemológica del curso: el modelo ideal explica el MECANISMO, no todos los materiales.',
        },
      ],
      links: [
        { label: 'Nota 31 · Entropía y tercera ley; He-4', lessonId: 'sm-31' },
        { label: 'Nota 29 · pV=(2/3)E', lessonId: 'sm-29' },
        { label: 'Nota 30p · Termodinámica bajo T_c (nivel Tong)', lessonId: 'sm-30p' },
      ],
    },
  ],
  commonMistakes: [
    'Derivar $U\\propto T^{5/2}$ como si fuera $T^{3/2}$ y obtener $C_V$ con el exponente y el factor equivocados',
    'Intercambiar $\\zeta(5/2)$ y $\\zeta(3/2)$ en los cocientes: el $C_V$ y la $S$ los usan en proporciones distintas',
    'Atribuir entropía o energía al condensado: en el modelo ideal sus partículas están en $\\varepsilon_0=0$ y no cuentan',
    'Incluir un término $dz/dT$ bajo $T_c$: allí $z$ está clavado en 1 y ese término no existe',
    'Esperar una discontinuidad de $C_V$ en $T_c$: la transición del gas ideal es continua (cúspide, no salto)',
  ],
  links: [
    { label: 'Nota 31 · Heat Capacity and Phase Transition BEC', lessonId: 'sm-31' },
    { label: 'Nota 30 · Bose Gas and BEC', lessonId: 'sm-30' },
    { label: 'Nota 29 · El gas de Bose revisitado', lessonId: 'sm-29' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEMA 4 · Paramagnetismo + matriz densidad (Notas 28 y 32)
// ─────────────────────────────────────────────────────────────────────────────

const P4: SmExamProblem = {
  id: 'p4',
  number: 4 as const,
  points: 5,
  themeLabel: 'Paramagnetismo · Matriz densidad',
  title: 'Cierre del curso: espines en campo y el formalismo de la matriz densidad',
  statement:
    'Un gas de $N$ electrones de conducción ($g_s=2$) en un campo magnético $\\vec B$ uniforme responde con dos efectos: la fuerza de Lorentz (que no cambia la energía cinética) y el acoplamiento del espín con el campo, con momento magnético de magnitud $\\mu_B$. Las poblaciones de espín $N_\\uparrow$ y $N_\\downarrow$ se tratan como dos gases de Fermi con espectros desplazados $\\varepsilon\\mp\\mu_BB$. En la última parte se usará la matriz densidad del curso: $\\hat\\rho=e^{-\\beta\\hat H}/\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)$ y $\\langle\\hat A\\rangle=\\mathrm{Tr}\\left[\\hat\\rho\\,\\hat A\\right]$.',
  minutes: 20,
  literals: [
    {
      id: 'a',
      prompt:
        'Escriba las densidades $N_\\uparrow/V$ y $N_\\downarrow/V$ como integrales de la distribución de Fermi–Dirac sobre la densidad de estados por espín, y demuestre que la magnetización del gas es $M=\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right)$. Indique qué le pasa a la energía de un electrón cuando su espín se alinea con el campo.',
      expected:
        '$\\frac{N_{\\uparrow,\\downarrow}}{V}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int\\frac{\\varepsilon^{1/2}d\\varepsilon}{e^{\\beta\\left(\\varepsilon\\mp\\mu_BB-\\mu\\right)}+1}$; alinear BAJA la energía ($\\varepsilon-\\mu_BB$)',
      criteria: [
        'Usó la densidad de estados POR ESPÍN: la mitad de la total',
        'Escribió los desplazamientos con los signos correctos: alineado $\\left(\\uparrow\\right)$ baja en $\\mu_BB$',
        'Equivalentemente: cada población es un gas de Fermi con $\\mu_{\\text{efectivo}}=\\mu\\pm\\mu_BB$',
        'Construyó $M$ como momento magnético por unidad de volumen: $\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right)$',
        'Descartó la fuerza de Lorentz del balance energético con la razón correcta',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Montar el modelo del paramagnetismo electrónico: las dos poblaciones de espín como dos gases de Fermi con espectros desplazados, y la magnetización como su desbalance.',
        },
        {
          kind: 'knowledge',
          text: 'El acoplamiento espín-campo: $\\varepsilon_{spin}=-\\vec\\mu\\cdot\\vec B$, con $|\\vec\\mu|=\\mu_B=9.27\\times10^{-24}\\ \\mathrm{J/T}$ el magnetón de Bohr; la densidad de estados total $g\\left(\\varepsilon\\right)=\\frac{1}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}V$ ($g_s=2$), que se reparte por mitad entre las dos orientaciones; y la distribución de Fermi–Dirac.',
        },
        {
          kind: 'approach',
          text: 'Primero la energía de cada orientación: el espín alineado con el campo BAJA su energía en $\\mu_BB$, el antiparalelo la sube. Eso convierte cada población en un gas de Fermi con potencial químico efectivo desplazado. La magnetización es el momento neto: alineados menos antialineados, por $\\mu_B$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — los dos efectos del campo y la energía de espín.** La fuerza de Lorentz $\\vec F=q\\,\\vec v\\times\\vec B$ es perpendicular a la velocidad: no realiza trabajo y no cambia la energía cinética; por eso no entra en el balance energético del equilibrio. El efecto que importa es el acoplamiento del momento magnético del espín con el campo: la energía de orientación es $\\varepsilon_{spin}=-\\vec\\mu\\cdot\\vec B$. Un espín alineado con el campo ($\\uparrow$) BAJA su energía en $\\mu_BB$; el antiparalelo ($\\downarrow$) la sube en $\\mu_BB$.\n**Paso 2 — las poblaciones.** Cada orientación tiene disponible la mitad de la densidad de estados (el espín reparte los estados en dos familias):\n$$\\frac{g\\left(\\varepsilon\\right)}{2}V^{-1}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}\\quad\\text{por unidad de volumen y por espín}.$$\nUn electrón $\\uparrow$ con energía cinética $\\varepsilon$ tiene energía total $\\varepsilon-\\mu_BB$, así que su ocupación es la de Fermi evaluada en $\\varepsilon-\\mu_BB$:\n$$\\frac{N_\\uparrow}{V}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int_0^{\\infty}\\frac{\\varepsilon^{1/2}\\,d\\varepsilon}{e^{\\beta\\left(\\varepsilon-\\mu_BB-\\mu\\right)}+1},$$\n$$\\frac{N_\\downarrow}{V}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int_0^{\\infty}\\frac{\\varepsilon^{1/2}\\,d\\varepsilon}{e^{\\beta\\left(\\varepsilon+\\mu_BB-\\mu\\right)}+1}.$$\n(En el lenguaje de las funciones de Fermi: $N_{\\uparrow,\\downarrow}=\\frac{V}{\\lambda^3}f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)$: cada población es un gas con fugacidad desplazada.)\n**Paso 3 — la magnetización.** El momento magnético total por unidad de volumen es la suma de los momentos: cada $\\uparrow$ aporta $+\\mu_B$, cada $\\downarrow$ aporta $-\\mu_B$:\n$$M=\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right).$$',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 descarta la Lorentz por la razón correcta: perpendicular a $\\vec v$ ⇒ trabajo nulo ⇒ sin cambio de $\\varepsilon$; enumerar el efecto y no usarlo es parte del modelo (el diamagnetismo orbital de Landau queda fuera del alcance del curso). El Paso 2 traslada el desplazamiento de energía a un desplazamiento de potencial químico efectivo: $\\mu\\to\\mu\\pm\\mu_BB$, exactamente lo que hace legítimo usar la maquinaria del gas de Fermi ya construida en cada población. El Paso 3 es contabilidad de momentos: $M$ es densidad de momento magnético, y el signo de cada portador es el de su orientación.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\frac{N_{\\uparrow,\\downarrow}}{V}=\\frac{1}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int_0^{\\infty}\\frac{\\varepsilon^{1/2}\\,d\\varepsilon}{e^{\\beta\\left(\\varepsilon\\mp\\mu_BB-\\mu\\right)}+1}\\,}\\qquad\\qquad\\boxed{\\,M=\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right)\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El modelo separa limpiamente las dos piezas: la cinética (el mar de Fermi, compartida por ambos espines) y la de orientación (el pequeño desplazamiento $\\mp\\mu_BB$ que rompe el empate). El campo no crea estados: solo hace que la población alineada sea energéticamente más barata. Toda la física de los literales siguientes es la competición entre ese pequeño incentivo ($\\mu_BB$) y la escala que gobierna el mar ($k_BT$ a alta temperatura, $\\varepsilon_F$ a baja).',
        },
      ],
      links: [
        { label: 'Nota 28 · Los dos gases de Fermi desplazados', lessonId: 'sm-28' },
        { label: 'Nota 26 · El gas de Fermi base', lessonId: 'sm-26' },
      ],
    },
    {
      id: 'b',
      prompt:
        'En el límite de alta temperatura y campo débil, $f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)\\approx ze^{\\pm\\beta\\mu_BB}$. Demuestre que\n$$M=\\mu_BN\\tanh\\left(\\beta\\mu_BB\\right)$$\ny que la susceptibilidad a campo nulo cumple la ley de Curie, $\\chi=N\\mu_B^2/k_BT$.',
      usesFrom: 'las poblaciones del literal (a)',
      expected:
        '$M=\\mu_BN\\tanh\\left(\\beta\\mu_BB\\right)$; $\\chi=N\\mu_B^2/k_BT$',
      criteria: [
        'Sustituyó la aproximación de $f_{3/2}$ en ambas poblaciones',
        'Formó $N=N_\\uparrow+N_\\downarrow$ con $2\\cosh$ y $N_\\uparrow-N_\\downarrow$ con $2\\sinh$',
        'Dividió para eliminar $z$ y $\\lambda_T$ y obtuvo el $\\tanh$',
        'Derivó $\\chi=\\partial M/\\partial B|_{B=0}$ usando $\\tanh x\\approx x$',
        'Obtuvo la dependencia $1/T$ de Curie con el factor $N\\mu_B^2$ correcto',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar la respuesta magnética clásica del gas de electrones: la forma de Langevin del magnetización y la ley de Curie para la susceptibilidad.',
        },
        {
          kind: 'knowledge',
          text: 'El régimen clásico de las funciones de Fermi: $f_{3/2}\\left(z\\right)\\approx z$ cuando $z\\ll1$; las identidades $e^{x}-e^{-x}=2\\sinh x$ y $e^{x}+e^{-x}=2\\cosh x$; la serie $\\tanh x=x-\\tfrac{x^3}{3}+\\cdots$; y la definición de susceptibilidad $\\chi=\\left.\\partial M/\\partial B\\right|_{B=0}$.',
        },
        {
          kind: 'approach',
          text: 'Aproximar las funciones de Fermi por su primer término, formar $N$ (suma, con cosh) y $M$ (diferencia, con sinh), dividir y quedará el $\\tanh$; después derivar en $B=0$ con la serie del $\\tanh$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — las poblaciones clásicas.** Con $f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)\\approx ze^{\\pm\\beta\\mu_BB}$:\n$$N_\\uparrow=\\frac{V}{\\lambda_T^{3}}\\,z\\,e^{+\\beta\\mu_BB},\\qquad N_\\downarrow=\\frac{V}{\\lambda_T^{3}}\\,z\\,e^{-\\beta\\mu_BB}.$$\n**Paso 2 — la suma y la diferencia.**\n$$N=N_\\uparrow+N_\\downarrow=\\frac{Vz}{\\lambda_T^{3}}\\left(e^{+\\beta\\mu_BB}+e^{-\\beta\\mu_BB}\\right)=\\frac{2Vz}{\\lambda_T^{3}}\\cosh\\left(\\beta\\mu_BB\\right),$$\n$$N_\\uparrow-N_\\downarrow=\\frac{Vz}{\\lambda_T^{3}}\\left(e^{+\\beta\\mu_BB}-e^{-\\beta\\mu_BB}\\right)=\\frac{2Vz}{\\lambda_T^{3}}\\sinh\\left(\\beta\\mu_BB\\right).$$\n**Paso 3 — dividir.** El prefactor común $2Vz/\\lambda_T^3$ se cancela:\n$$\\frac{N_\\uparrow-N_\\downarrow}{N}=\\frac{\\sinh\\left(\\beta\\mu_BB\\right)}{\\cosh\\left(\\beta\\mu_BB\\right)}=\\tanh\\left(\\beta\\mu_BB\\right),$$\ny con $M=\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right)$:\n$$M=\\mu_BN\\tanh\\left(\\beta\\mu_BB\\right).$$\n**Paso 4 — la susceptibilidad.** Para campo débil, $\\tanh x\\approx x$ con $x=\\beta\\mu_BB=\\mu_BB/k_BT$:\n$$M\\approx\\mu_BN\\,\\frac{\\mu_BB}{k_BT}=\\frac{N\\mu_B^2}{k_BT}\\,B\\quad\\Longrightarrow\\quad\\chi=\\left.\\frac{\\partial M}{\\partial B}\\right|_{B=0}=\\frac{N\\mu_B^2}{k_BT}.$$',
        },
        {
          kind: 'justification',
          text: 'La aproximación del Paso 1 es el límite clásico de las funciones de Fermi: cuando $\\lambda_T^3N/V\\ll1$ la estadística deja de importar y cada $f_n\\left(z\\right)\\to z$. El Paso 3 elimina todas las constantes del gas (masa, volumen, fugacidad): el resultado solo recuerda que hay $N$ espines con dos orientaciones — es el resultado de Langevin para $J=\\tfrac12$, y no podría depender de la cinética porque en el régimen clásico cinética y espín se factorizan. El Paso 4 usa la definición de $\\chi$ EN CAMPO NULO (la pendiente de la curva $M\\left(B\\right)$ en el origen), y el $1/T$ de Curie es la firma térmica: a mayor temperatura, más ruido contra el alineamiento.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,M=\\mu_BN\\tanh\\left(\\beta\\mu_BB\\right)\\,}\\qquad\\qquad\\boxed{\\,\\chi=\\frac{N\\mu_B^2}{k_BT}\\;\\left(\\text{ley de Curie}\\right)\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El $\\tanh$ es la curva de saturación del espín ½: campo débil, respuesta lineal; campo fuerte, $M\\to\\mu_BN$ (todos alineados). La ley de Curie $\\chi\\propto1/T$ es la predicción clásica: a temperatura ambiente, la competencia es entre el alineamiento ($\\sim\\mu_BB$) y el desorden ($\\sim k_BT$). Para electrones LIBRES esto es una sobreestimación enorme, como el siguiente literal mostrará: el gas real es degenerado, y Pauli protege el interior del mar.',
        },
      ],
      links: [
        { label: 'Nota 28 · Alta T: Curie', lessonId: 'sm-28' },
        { label: 'Nota 25 · El límite clásico de f_n', lessonId: 'sm-25' },
      ],
    },
    {
      id: 'c',
      prompt:
        'A baja temperatura se conserva solo el término líder de la expansión de Sommerfeld, $f_{3/2}\\left(z\\right)\\approx\\left(\\beta\\mu\\right)^{3/2}/\\Gamma\\left(5/2\\right)$, con la identidad $\\dfrac{1}{\\lambda_T^{3}}\\dfrac{\\beta^{3/2}}{\\Gamma\\left(5/2\\right)}=\\dfrac{1}{6\\pi^2}\\left(\\dfrac{2m}{\\hbar^2}\\right)^{3/2}$. Demuestre que\n$$M\\simeq\\mu_B^{2}\\,g\\left(\\varepsilon_F\\right)\\,B,\\qquad\\chi_{Pauli}=\\mu_B^{2}\\,g\\left(\\varepsilon_F\\right),$$\ncon $g\\left(\\varepsilon_F\\right)$ la densidad de estados TOTAL en la superficie de Fermi, e interprete: ¿por qué solo responde la superficie de Fermi?',
      usesFrom: 'las poblaciones del literal (a) en el régimen degenerado',
      expected:
        '$M\\approx\\mu_B^2g\\left(\\varepsilon_F\\right)B$; $\\chi=\\mu_B^2g\\left(\\varepsilon_F\\right)$ constante (Pauli), $\\chi_{Pauli}/\\chi_{Curie}\\approx\\tfrac32T/T_F$',
      criteria: [
        'Usó el término líder de $f_{3/2}$ con las fugacidades desplazadas: $\\left[\\beta\\left(\\mu\\pm\\mu_BB\\right)\\right]^{3/2}$',
        'Aplicó la identidad dada para convertir $1/\\lambda^3$ en la constante de la densidad de estados',
        'Tomó $\\mu\\to\\varepsilon_F$ en el régimen degenerado',
        'Expandió $\\left(\\varepsilon_F\\pm\\mu_BB\\right)^{3/2}$ a primer orden y canceló las piezas pares',
        'Reconoció el resultado final como $\\mu_B^2g\\left(\\varepsilon_F\\right)$ con la $g$ TOTAL',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Derivar la susceptibilidad de Pauli: la respuesta magnética del gas de electrones degenerado, independiente de la temperatura, y su lectura microscópica.',
        },
        {
          kind: 'knowledge',
          text: 'La expansión de Sommerfeld al orden cero: $f_{3/2}\\approx\\left(\\beta\\mu\\right)^{3/2}/\\Gamma\\left(5/2\\right)$ con $\\Gamma\\left(5/2\\right)=\\tfrac34\\sqrt\\pi$; la identidad dada (el puente 27–28 del curso); el binomio $\\left(1\\pm y\\right)^{3/2}\\approx1\\pm\\tfrac32y$; y la densidad de estados total en la superficie: $g\\left(\\varepsilon_F\\right)=\\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}$.',
        },
        {
          kind: 'approach',
          text: 'En el régimen degenerado cada población es un gas de Fermi con potencial químico efectivo $\\mu\\pm\\mu_BB$; a primer orden de Sommerfeld sus números son potencias $3/2$ de esos potenciales. La diferencia de las dos potencias, expandida alrededor de $\\varepsilon_F$, es lineal en $B$; el coeficiente se reorganiza como $g\\left(\\varepsilon_F\\right)$.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — las poblaciones degeneradas.** Con el término líder y la identidad dada:\n$$N_\\uparrow=\\frac{V}{\\lambda_T^{3}}\\,\\frac{\\left[\\beta\\left(\\mu+\\mu_BB\\right)\\right]^{3/2}}{\\Gamma\\left(5/2\\right)}=\\frac{V}{6\\pi^{2}}\\left(\\frac{2m}{\\hbar^{2}}\\right)^{3/2}\\left(\\mu+\\mu_BB\\right)^{3/2},$$\n$$N_\\downarrow=\\frac{V}{6\\pi^{2}}\\left(\\frac{2m}{\\hbar^{2}}\\right)^{3/2}\\left(\\mu-\\mu_BB\\right)^{3/2}.$$\nEn el régimen degenerado $\\mu\\simeq\\varepsilon_F$.\n**Paso 2 — la magnetización.**\n$$M=\\mu_B\\,\\frac{V}{6\\pi^{2}}\\left(\\frac{2m}{\\hbar^{2}}\\right)^{3/2}\\left[\\left(\\varepsilon_F+\\mu_BB\\right)^{3/2}-\\left(\\varepsilon_F-\\mu_BB\\right)^{3/2}\\right].$$\n**Paso 3 — el binomio.** Con $y=\\mu_BB/\\varepsilon_F\\ll1$: $\\left(\\varepsilon_F\\pm\\mu_BB\\right)^{3/2}=\\varepsilon_F^{3/2}\\left(1\\pm y\\right)^{3/2}\\approx\\varepsilon_F^{3/2}\\left(1\\pm\\tfrac32y\\right)$. Las piezas constantes SE CANCELAN en la diferencia:\n$$\\left[\\cdots\\right]-\\left[\\cdots\\right]\\approx\\varepsilon_F^{3/2}\\cdot3y=3\\,\\mu_BB\\,\\varepsilon_F^{1/2}.$$\n**Paso 4 — reorganizar.**\n$$M\\approx\\mu_B\\,\\frac{V}{6\\pi^{2}}\\left(\\frac{2m}{\\hbar^{2}}\\right)^{3/2}\\cdot3\\mu_BB\\,\\varepsilon_F^{1/2}=\\mu_B^{2}B\\,\\frac{V}{2\\pi^{2}}\\left(\\frac{2m}{\\hbar^{2}}\\right)^{3/2}\\varepsilon_F^{1/2}.$$\nEl factor final es exactamente la densidad de estados TOTAL (con $g_s=2$) evaluada en la superficie de Fermi:\n$$g\\left(\\varepsilon_F\\right)=\\frac{V}{2\\pi^{2}}\\left(\\frac{2m}{\\hbar^{2}}\\right)^{3/2}\\varepsilon_F^{1/2},$$\nasí que\n$$M\\simeq\\mu_B^{2}\\,g\\left(\\varepsilon_F\\right)\\,B\\qquad\\Longrightarrow\\qquad\\chi_{Pauli}=\\mu_B^{2}\\,g\\left(\\varepsilon_F\\right),$$\nindependiente de la temperatura. (Equivalentemente $\\chi_{Pauli}=\\tfrac32N\\mu_B^2/\\varepsilon_F$, usando $g\\left(\\varepsilon_F\\right)=\\tfrac32N/\\varepsilon_F$.)\n**Paso 5 — la comparación con Curie.**\n$$\\frac{\\chi_{Pauli}}{\\chi_{Curie}}=\\frac{\\mu_B^{2}\\,\\frac32N/\\varepsilon_F}{N\\mu_B^{2}/k_BT}=\\frac32\\,\\frac{T}{T_F}.$$\nPara el metal del curso a 300 K, $\\tfrac32\\times3.8\\times10^{-3}\\approx6\\times10^{-3}$: Curie sobreestima la respuesta en un factor $\\sim200$.',
        },
        {
          kind: 'justification',
          text: 'El Paso 1 es el orden cero de Sommerfeld: en el gas degenerado las funciones $f$ se vuelven potencias del potencial químico, y el desplazamiento $\\mu\\to\\mu\\pm\\mu_BB$ hereda el efecto del campo. El Paso 3 contiene la cancelación clave: la respuesta LINEAL en $B$ nace de la diferencia de dos potencias $3/2$; sus piezas pares (la población total) se van, y solo queda la proporcional a $g\'$ de la densidad — es decir, a $g\\left(\\varepsilon_F\\right)$. El Paso 4 verifica que la constante es la $g$ TOTAL (la de $g_s=2$), no la por espín: el factor $1/6\\pi^2\\times3\\to1/2\\pi^2$ hace esa contabilidad.',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,M\\simeq\\mu_B^{2}\\,g\\left(\\varepsilon_F\\right)\\,B\\,}\\qquad\\qquad\\boxed{\\,\\chi_{Pauli}=\\mu_B^{2}\\,g\\left(\\varepsilon_F\\right)=\\frac32\\,\\frac{N\\mu_B^{2}}{\\varepsilon_F}=\\text{constante}\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'La lectura microscópica es la gemela de la del calor específico lineal: los electrones del interior del mar tienen todos sus destinos ocupados y el principio de exclusión les PROHIBE girar el espín (el estado de misma energía con espín opuesto ya está tomado). Solo la franja de la superficie de Fermi, con estados vacíos a su alcance, puede re-orientarse; esa franja mide $g\\left(\\varepsilon_F\\right)\\mu_BB$, y de ahí el producto $\\mu_B^2g\\left(\\varepsilon_F\\right)$. Que $\\chi$ no dependa de $T$ es la firma experimental del gas de Fermi: el metal responde igual a 1 K que a 300 K, mientras Curie diría trescientas veces más.',
        },
      ],
      links: [
        { label: 'Nota 28 · Baja T: Pauli', lessonId: 'sm-28' },
        { label: 'Nota 27 · El término líder de Sommerfeld', lessonId: 'sm-27' },
      ],
    },
    {
      id: 'd',
      prompt:
        'Cierre con la matriz densidad. Para UN solo espín $\\tfrac12$ en el campo, con Hamiltoniano $\\hat H=-\\mu_BB\\,\\hat\\sigma_z$ en la base de autoestados de $\\hat\\sigma_z$, construya\n$$\\hat\\rho=\\frac{e^{-\\beta\\hat H}}{\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)},$$\nexpresando $e^{-\\beta\\hat H}$ como matriz diagonal, calcule $\\langle\\sigma_z\\rangle=\\mathrm{Tr}\\left[\\hat\\rho\\,\\hat\\sigma_z\\right]$ y verifique que reproduce $M=N\\mu_B\\tanh\\left(\\beta\\mu_BB\\right)$, el resultado del literal (b). Explique por qué este cálculo de DOS niveles no puede producir la ley de Pauli del literal (c).',
      usesFrom: 'el $M=\\mu_BN\\tanh\\left(\\beta\\mu_BB\\right)$ del literal (b)',
      expected:
        '$\\hat\\rho=\\frac{1}{2\\cosh\\left(\\beta\\mu_BB\\right)}\\begin{pmatrix}e^{\\beta\\mu_BB}&0\\\\0&e^{-\\beta\\mu_BB}\\end{pmatrix}$, $\\langle\\sigma_z\\rangle=\\tanh\\left(\\beta\\mu_BB\\right)$',
      criteria: [
        'Escribió $\\hat H$ diagonal con autovalores $\\mp\\mu_BB$',
        'Argumentó que el exponencial de un operador diagonal es diagonal: $e^{\\mp\\beta\\mu_BB}$',
        'Calculó $\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)=2\\cosh\\left(\\beta\\mu_BB\\right)$',
        'Evaluó $\\mathrm{Tr}\\left[\\hat\\rho\\hat\\sigma_z\\right]$ con los signos correctos y obtuvo el $\\tanh$',
        'Explicó la ausencia de Pauli: sin mar de Fermi no hay exclusión que suprimir',
      ],
      solution: [
        {
          kind: 'asked',
          text: 'Reconstruir el resultado de Langevin/Curie del literal (b) desde el formalismo de la matriz densidad, y delimitar por qué el cálculo de dos niveles no ve la física de Pauli.',
        },
        {
          kind: 'knowledge',
          text: 'La matriz densidad canónica del curso: $\\hat\\rho=e^{-\\beta\\hat H}/\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)$ con $\\langle\\hat A\\rangle=\\mathrm{Tr}\\left[\\hat\\rho\\hat A\\right]$ (Nota 32); el espectro de $\\hat\\sigma_z=\\pm1$; y la propiedad clave de la Nota 32: si $\\hat H\\Psi_j=E_j\\Psi_j$, entonces $e^{-\\beta\\hat H}\\Psi_j=e^{-\\beta E_j}\\Psi_j$ (el exponencial de un operador actúa sobre sus autovalores).',
        },
        {
          kind: 'approach',
          text: 'En la base de autoestados de $\\hat\\sigma_z$, el Hamiltoniano es diagonal con autovalores $-\\mu_BB$ (alineado) y $+\\mu_BB$ (antiparalelo). El exponencial es diagonal con exponenciales de los autovalores; la traza es su suma; el promedio de $\\hat\\sigma_z$ sale del producto de matrices diagonales.',
        },
        {
          kind: 'development',
          text: '**Paso 1 — el Hamiltoniano en su base propia.** En la base $\\left\\{\\left|\\uparrow\\right\\rangle,\\left|\\downarrow\\right\\rangle\\right\\}$ de autoestados de $\\hat\\sigma_z$ (autovalores $+1$ y $-1$):\n$$\\hat H=-\\mu_BB\\,\\hat\\sigma_z=\\begin{pmatrix}-\\mu_BB&0\\\\0&+\\mu_BB\\end{pmatrix}.$$\nEl estado alineado ($\\sigma_z=+1$) tiene la energía BAJA $-\\mu_BB$, como en el literal (a).\n**Paso 2 — el exponencial del operador.** Por la escalera operatorial del curso: si $\\hat H\\Psi=E\\Psi$, entonces $e^{-\\beta\\hat H}\\Psi=e^{-\\beta E}\\Psi$. El exponencial de una matriz diagonal es la matriz diagonal de los exponenciales:\n$$e^{-\\beta\\hat H}=\\begin{pmatrix}e^{+\\beta\\mu_BB}&0\\\\0&e^{-\\beta\\mu_BB}\\end{pmatrix}.$$\n**Paso 3 — la traza (la función de partición del espín).**\n$$Z\\equiv\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)=e^{\\beta\\mu_BB}+e^{-\\beta\\mu_BB}=2\\cosh\\left(\\beta\\mu_BB\\right).$$\n**Paso 4 — la matriz densidad y el promedio.**\n$$\\hat\\rho=\\frac{1}{2\\cosh\\left(\\beta\\mu_BB\\right)}\\begin{pmatrix}e^{\\beta\\mu_BB}&0\\\\0&e^{-\\beta\\mu_BB}\\end{pmatrix}.$$\nCon $\\hat\\sigma_z=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$, el producto $\\hat\\rho\\hat\\sigma_z$ es diagonal y su traza es la diferencia de las poblaciones:\n$$\\langle\\sigma_z\\rangle=\\mathrm{Tr}\\left[\\hat\\rho\\,\\hat\\sigma_z\\right]=\\frac{e^{\\beta\\mu_BB}-e^{-\\beta\\mu_BB}}{2\\cosh\\left(\\beta\\mu_BB\\right)}=\\frac{2\\sinh\\left(\\beta\\mu_BB\\right)}{2\\cosh\\left(\\beta\\mu_BB\\right)}=\\tanh\\left(\\beta\\mu_BB\\right).$$\n**Paso 5 — la magnetización.** Cada espín aporta $\\mu_B\\langle\\sigma_z\\rangle$ al momento:\n$$M=N\\mu_B\\,\\langle\\sigma_z\\rangle=N\\mu_B\\tanh\\left(\\beta\\mu_BB\\right):$$\nexactamente el literal (b). El mismo $\\tanh$: el formalismo operatorial reproduce la curva de Langevin.\n**Paso 6 — por qué no puede dar Pauli.** El sistema de dos niveles no tiene mar de Fermi: sus dos estados están disponibles para el espín sin competencia cinemática, y el peso de cada uno es el puro factor de Boltzmann $e^{\\mp\\beta\\mu_BB}$. La ley de Pauli exige que el giro de un espín dependa de qué estados de MOMENTUM tienen hueco, y eso solo existe en el gas degenerado de los literales (a) y (c), donde la escala que compite es $\\varepsilon_F$ (a través de $g\\left(\\varepsilon_F\\right)$), no $k_BT$. La matriz densidad de un solo espín es el régimen de Curie exacto a toda temperatura; la supresión de Pauli es una corrección de la estadística del conjunto, no del espín individual.',
        },
        {
          kind: 'justification',
          text: 'El Paso 2 usa la propiedad central de la Nota 32 (el exponencial de un operador hermítico actúa sobre su base propia con el exponencial de los autovalores), que es la misma que convierte $Q=\\sum e^{-\\beta E_j}$ en $\\mathrm{Tr}\\left(e^{-\\beta\\hat H}\\right)$. El Paso 4 muestra el mecanismo del formalismo: $\\langle\\hat A\\rangle=\\mathrm{Tr}\\left[\\hat\\rho\\hat A\\right]$ con matrices diagonales es literalmente «población por autovalor», la forma operatorial del promedio del ensemble. La discusión del Paso 6 es la lección de alcance del cierre del curso: la matriz densidad es un formalismo de ESTADOS; la física de Pauli vive en la ESTADÍSTICA de los estados ocupables, y para atacarla se necesita la matriz densidad del gas completo (con interacciones, el horizonte que la Nota 32 anuncia).',
        },
        {
          kind: 'result',
          text: '$$\\boxed{\\,\\hat\\rho=\\frac{1}{2\\cosh\\left(\\beta\\mu_BB\\right)}\\begin{pmatrix}e^{\\beta\\mu_BB}&0\\\\0&e^{-\\beta\\mu_BB}\\end{pmatrix}\\,}\\qquad\\boxed{\\,\\langle\\sigma_z\\rangle=\\tanh\\left(\\beta\\mu_BB\\right)\\Rightarrow M=N\\mu_B\\tanh\\left(\\beta\\mu_BB\\right)\\,}$$',
        },
        {
          kind: 'interpretation',
          text: 'El cierre circular del curso: la misma fórmula de Langevin que salió del gas clásico de los literales (a) y (b) reaparece como el promedio térmico de un espín cuántico único, ahora escrita como traza de un operador. Es la síntesis de la Nota 32: «contar microestados» y «tomar trazas de operadores» son el mismo cálculo. Y la frontera queda marcada con precisión: cuando los espines cabalgan sobre un mar de Fermi degenerado, la estadística del conjunto suprime la respuesta (Pauli); ese fenómeno colectivo excede al espín aislado y pide el paso siguiente del formalismo (la matriz densidad del gas, con o sin interacciones), exactamente la promesa con la que el curso cierra en la Nota 32.',
        },
      ],
      links: [
        { label: 'Nota 32 · La matriz densidad', lessonId: 'sm-32' },
        { label: 'Nota 28 · Curie y Pauli, los dos regímenes', lessonId: 'sm-28' },
      ],
    },
  ],
  commonMistakes: [
    'Incluir la fuerza de Lorentz en el balance de energía: es perpendicular a $\\vec v$ y no cambia $\\varepsilon$',
    'Cambiar el signo del acoplamiento: el espín ALINEADO con el campo BAJA su energía ($\\varepsilon-\\mu_BB$)',
    'Usar la densidad de estados total (con $g_s=2$) por cada población de espín en lugar de la mitad',
    'Confundir $\\langle\\sigma_z\\rangle$ con $\\langle\\sigma_z^2\\rangle=1$ al tomar la traza, o perder el signo del antiparalelo',
    'Esperar que la matriz densidad de un solo espín «debería» dar Pauli: sin el mar de Fermi no hay exclusión en juego',
  ],
  links: [
    { label: 'Nota 28 · Paramagnetism', lessonId: 'sm-28' },
    { label: 'Nota 32 · The Density Matrix', lessonId: 'sm-32' },
    { label: 'Nota 27 · Sommerfeld (la herramienta de (c))', lessonId: 'sm-27' },
  ],
}

export const SIM_4: SmMockExam = {
  id: 'sim-4',
  label: 'Simulacro 4',
  subtitle: 'Integrador de alto valor: Fermi, BEC y cierre del curso',
  scope: 'U4–U5 · Notas 26–32: gases cuánticos, condensación y matriz densidad',
  focus: [
    'Gas de Fermi: expansión de Sommerfeld y correcciones a baja temperatura',
    'Gas de Bose: temperatura crítica, fracción de condensado y solapamiento',
    'Termodinámica del condensado: energía, calor específico y entropía',
    'Paramagnetismo de Curie frente a Pauli, cerrado con la matriz densidad',
  ],
  suggestedMinutes: 90,
  points: 20,
  instructions: [
    'Cuatro problemas · 5 puntos cada uno · 20 puntos en total · 90 minutos (aprox. 22 minutos por problema).',
    'Este es el simulacro de la recta final: se esperan las cadenas canónicas completas (Sommerfeld, $T_c$, fracción de condensado) con todos sus pasos.',
    'Cuando el enunciado diga «demuestre que», el resultado final está dado: lo que se evalúa es la ruta completa desde la función de partición o el modelo correcto.',
    'Los literales están encadenados: si un resultado no le sale, úselo simbólicamente para continuar.',
    'Constantes del curso: $k_B=1.381\\times10^{-23}\\ \\mathrm{J/K}$, $\\hbar=1.055\\times10^{-34}\\ \\mathrm{J\\cdot s}$, $m_e=9.109\\times10^{-31}\\ \\mathrm{kg}$, $\\mu_B=9.27\\times10^{-24}\\ \\mathrm{J/T}$, $1\\ \\mathrm{eV}=1.602\\times10^{-19}\\ \\mathrm{J}$. Material de examen, de memoria: $\\zeta(3/2)=2.612$, $\\zeta(5/2)=1.341$, $\\zeta(2)=\\pi^2/6$.',
    'El cálculo numérico se hace «en hoja de examen»: dos cifras significativas, potencias de diez controladas y comparación física del resultado (¿es grande, es pequeño, contra qué escala?).',
  ],
  problems: [P1, P2, P3, P4],
}
