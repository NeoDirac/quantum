// ════════════════════════════════════════════════════════════════════════════
// SET «Study Problems # 6» — el índice de estudio del profesor.
// ════════════════════════════════════════════════════════════════════════════
// Documento fuente: «SP Study Problems Set 6.pdf» (3 págs., Yachay Tech
// University — Statistical Physics, Prof. Eduardo V. Ludena), transcripción
// TRANS-LF-STUDY6.md. La cabecera del propio documento declara el nivel:
// «Student Study Problems at the level of David Tong (2012) and
// Greiner–Neise–Stöcker — elaborated by EV Ludena with the help of Copilot».
// Erratas de cabecera del original («YACHAT TECH», «STATITICAL PHYSICS»,
// «ECFN 108»): documentadas en EVAL_STUDY6.md.
//
// Es el documento más «oficial» de los tres sets de estudio: la lista de 10
// temas ES un índice de estudio priorizado por el propio profesor — cinco
// preguntas del gas de Fermi (1–5) y cinco del gas de Bose/BEC (6–10), cada
// una una pregunta-firma de examen al nivel Tong + Greiner.
//
// Las respuestas del documento son de UNA línea (estilo «Answer: μ(T=0) =
// E_F»). Aquí cada una se desarrolla como demostración completa y
// reproducible en examen: cada paso que el documento calla se escribe, con
// las convenciones de Tong (z = e^{βμ}, λ, g_n(z), ζ) y los anclajes de las
// notas 22–31.

import type { SmProblemSet, SmSolvedProblem } from './types'

export const STUDY6_PROBLEMS: SmSolvedProblem[] = [
  {
    id: 'study6-1',
    number: 1,
    title: 'μ(T = 0) = E_F: el costo de añadir el fermión siguiente',
    tagline: 'Por qué el potencial químico del gas de Fermi a temperatura nula ES la energía de Fermi — el argumento del llenado de Pauli y su verificación por derivación explícita.',
    difficulty: 1,
    topics: ['Gas de Fermi', 'Energía de Fermi', 'Potencial químico'],
    statement: 'Show that the chemical potential of an ideal Fermi gas at $T = 0$ equals the Fermi energy.',
    parts: [
      {
        id: 'study6-1-i',
        label: '(i)',
        prompt: 'Show that the chemical potential of an ideal Fermi gas at T = 0 equals the Fermi energy.',
        asks: 'La igualdad μ(T = 0) = E_F: demostrarla por definición de potencial químico (la energía de añadir una partícula) y verificarla con el conteo explícito del mar de Fermi.',
        approach:
          'A T = 0 el gas está en su estado fundamental: el mar de Fermi, con todos los estados llenos hasta E_F. Como μ = ∂U/∂N es la energía de añadir una partícula más, y por Pauli esa partícula solo puede entrar en el primer estado VACÍO (la cima del mar), μ = E_F. La verificación formal: escribir N(E_F) y U(E_F) con la g(E) del Problema 3 y derivar.',
        steps: [
          {
            title: 'Paso 1 · Qué es μ: el precio de añadir una partícula',
            text:
              'El potencial químico se define como\n\n$$\\mu = \\left(\\frac{\\partial U}{\\partial N}\\right)_{S,V}$$\n\n— la energía que cuesta añadir una partícula manteniendo fija la entropía y el volumen. A $T = 0$ el sistema está en su estado fundamental, que para fermiones es ÚNICO: el mar de Fermi. Un estado fundamental único tiene $S = 0$, así que cualquier cambio a $T = 0$ es automáticamente a entropía fija. El problema se reduce entonces a una pregunta de conteo: ¿en qué estado cae la partícula número $N+1$?',
          },
          {
            title: 'Paso 2 · El mar de Fermi: Pauli llena desde abajo hasta agotar fermiones',
            text:
              'A $T = 0$ cada fermión ocupa el estado más bajo DISPONIBLE. «Disponible» = no ocupado: como máximo dos fermiones (espines $\\uparrow$ y $\\downarrow$) por estado de momento, el llenado es: el nivel más bajo con dos partículas, el siguiente con dos, y así «until we run out of Fermions» (Nota 26). La frontera entre lo lleno y lo vacío — la energía del ÚLTIMO estado ocupado — es por definición la **energía de Fermi** $E_F$. Todo esto es la distribución escalón que el Problema 2 demuestra por la vía de la distribución FD.',
          },
          {
            title: 'Paso 3 · La partícula N+1 solo puede entrar en la cima',
            text:
              'Añade ahora una partícula más. Todo estado por debajo de $E_F$ está LLENO (Pauli lo prohíbe) y todo estado por encima está vacío. El estado más bajo disponible es el primero sobre la superficie de Fermi: cuesta exactamente $E_F$ (más una $\\delta E \\to 0$ que se esfuma en el límite termodinámico). Es decir, al nivel del gas entero:\n\n$$dU = E_F\\, dN.$$',
          },
          {
            title: 'Paso 4 · Conclusión: μ(T = 0) = E_F',
            text:
              'Juntando la definición del Paso 1 con el costo del Paso 3:\n\n$$\\mu(T = 0) = \\left(\\frac{\\partial U}{\\partial N}\\right)_{S,V} = E_F.$$\n\n— la respuesta del documento. El potencial químico a temperatura nula ES la energía de Fermi: la frontera misma del mar. A $T > 0$ la igualdad se rompe por un término cuadrático pequeño, $\\mu(T) \\approx E_F\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{k_BT}{E_F}\\right)^2\\right]$ (la corrección de Sommerfeld de la Nota 27), pero a $T = 0$ la igualdad es exacta.',
          },
          {
            title: 'Paso 5 · Verificación por derivación: el conteo explícito',
            text:
              'La vía formal, sin argumento verbal. Con la $g(E)$ del Problema 3 (con espín, $g_s = 2$):\n\n$$N = \\int_0^{E_F} g(E)\\,dE = \\frac{g_s V}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E_F^{3/2}, \\qquad U = \\int_0^{E_F} E\\,g(E)\\,dE = \\frac{3}{5}NE_F.$$\n\nDe la primera, a volumen fijo $E_F \\propto N^{2/3}$. Entonces\n\n$$\\mu = \\frac{d}{dN}\\left[\\frac{3}{5}N\\,E_F(N)\\right] = \\frac{3}{5}E_F + \\frac{3}{5}N\\cdot\\frac{2}{3}\\cdot\\frac{E_F}{N} = \\frac{3}{5}E_F + \\frac{2}{5}E_F = E_F. \\;\\checkmark$$\n\nEl costo marginal de un fermión extra a $T = 0$ es exactamente $E_F$ — la misma conclusión por los dos caminos.',
          },
        ],
        result: '\\mu(T=0) = \\left(\\frac{\\partial U}{\\partial N}\\right)_{S,V} = E_F',
      },
    ],
    keyFormulas: [
      { label: 'La definición', latex: '\\mu = \\left(\\frac{\\partial U}{\\partial N}\\right)_{S,V}', note: 'A T = 0, S = 0: la derivada es pura frontera del mar.' },
      { label: 'El conteo del mar', latex: 'N = \\int_0^{E_F} g(E)\\,dE, \\qquad U = \\tfrac{3}{5}NE_F', note: 'Las dos integrales que fijan la frontera y la energía del mar.' },
      { label: 'El resultado', latex: '\\mu(T=0) = E_F', note: 'La respuesta del documento — pregunta-firma del bloque Fermi.' },
    ],
    tongNote:
      'En las convenciones de Tong toda la información de μ viaja en la fugacidad $z = e^{\\beta\\mu}$. A $T = 0$ el gas de Fermi tiene $z = e^{\\beta E_F} \\gg 1$: el límite fuertemente degenerado, el terreno natural de la expansión de Sommerfeld que la Nota 27 usa para corregir $\\mu(T)$. (Para el gas de Bose, en cambio, $z \\le 1$ siempre — Problema 6: las dos estadísticas viven en lados opuestos de $z = 1$.)',
    examTips: [
      'Esta es una de las dos preguntas conceptuales-firma del bloque Fermi (la otra es el escalón del Problema 2): hay que saberla por los DOS caminos — el argumento verbal de Pauli y el conteo con g(E).',
      'Si piden «demostrar», escribe la definición μ = ∂U/∂N y el paso dU = E_F dN: en esas dos líneas está todo el puntaje.',
    ],
    commonMistakes: [
      'Confundir μ con la energía MEDIA ⟨E⟩ = (3/5)E_F: el potencial químico es el costo de la partícula SIGUIENTE (la cima del mar), no el promedio.',
      'Olvidar que la igualdad es solo a T = 0: a T > 0 μ cae como E_F[1 − (π²/12)(k_BT/E_F)²] (Nota 27).',
      'Escribir μ = E_F para bosones: para el gas de Bose el criterio es el OPUESTO — μ ≤ 0 (Problema 6).',
    ],
    selfTest: [
      {
        q: '¿Por qué la partícula N+1 no puede entrar con energía menor que E_F?',
        a: 'Porque todos los estados por debajo de E_F ya están ocupados (dos fermiones por estado de momento, contando el espín) y Pauli prohíbe un tercero. El primer hueco está justo en la superficie de Fermi.',
      },
      {
        q: 'La energía media del mar es (3/5)E_F y sin embargo μ = E_F. ¿Hay contradicción?',
        a: 'No: μ es el costo MARGINAL (añadir una partícula), no el promedio. La verificación por derivación lo cierra: d[(3/5)NE_F(N)]/dN = (3/5)E_F + (2/5)E_F = E_F.',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi', lessonId: 'sm-26' },
      { label: 'Nota 25 · El gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 27 · Metales y γT + αT³', lessonId: 'sm-27' },
    ],
  },
  {
    id: 'study6-2',
    number: 2,
    title: 'El escalón de Fermi: la FD se congela cuando T → 0',
    tagline: 'f(E) → Θ(E_F − E): la distribución de Fermi–Dirac se convierte en la función escalón — lleno debajo de E_F, vacío encima — y el suavizado de ancho ~4k_BT que sobrevive a baja temperatura.',
    difficulty: 1,
    topics: ['Gas de Fermi', 'Distribución FD', 'Límite T = 0'],
    statement: 'For a Fermi gas, prove that every state below $E_F$ is occupied and every state above $E_F$ is empty at $T = 0$.',
    parts: [
      {
        id: 'study6-2-i',
        label: '(i)',
        prompt: 'For a Fermi gas, prove that every state below E_F is occupied and every state above E_F is empty at T = 0.',
        asks: 'El límite T → 0 de la distribución de Fermi–Dirac: la función escalón Θ(E_F − E), con el análisis por regiones de los dos exponentes y el ancho del suavizado.',
        approach:
          'Partir de f(E) = 1/(e^{(E−μ)/k_BT} + 1), usar μ(T=0) = E_F (Problema 1) y tomar T → 0 región por región: E < E_F (exponente → −∞) y E > E_F (exponente → +∞). Cerrar con la lectura física del escalón y la ventana de ancho ~4k_BT.',
        steps: [
          {
            title: 'Paso 1 · El punto de partida: la distribución de Fermi–Dirac',
            text:
              'La ocupación media de un estado de energía $E$ a temperatura $T$ es la FD:\n\n$$f(E) = \\frac{1}{e^{(E-\\mu)/k_BT} + 1}.$$\n\nEl Problema 1 ya fijó $\\mu(T = 0) = E_F$, así que el único parámetro que queda por llevar al límite es la temperatura: $T \\to 0$ significa $\\beta = 1/k_BT \\to \\infty$. Todo el juego está en el signo del exponente $(E - E_F)/k_BT$.',
          },
          {
            title: 'Paso 2 · Debajo de E_F: el exponente se hunde a −∞',
            text:
              'Para $E < E_F$ la diferencia $E - E_F < 0$ es negativa, y dividirla entre $k_BT \\to 0^+$ la dispara: $(E - E_F)/k_BT \\to -\\infty$, de modo que $e^{(E-E_F)/k_BT} \\to 0$ y\n\n$$f(E) \\to \\frac{1}{0 + 1} = 1.$$\n\nCada estado por debajo de la frontera está OCUPADO — ocupación uno.',
          },
          {
            title: 'Paso 3 · Encima de E_F: el exponente explota a +∞',
            text:
              'Para $E > E_F$ el exponente se va a $+\\infty$, $e^{(E-E_F)/k_BT} \\to \\infty$ y\n\n$$f(E) \\to \\frac{1}{\\infty} = 0.$$\n\nCada estado por encima de la frontera está VACÍO. Nota fina: en la frontera misma, $E = E_F$, el exponente es cero a cualquier temperatura y $f = \\frac{1}{2}$ — el pivote del escalón, el único punto que no se congela.',
          },
          {
            title: 'Paso 4 · El resultado: la función escalón',
            text:
              'En las dos regiones el límite es la función escalón de Heaviside:\n\n$$f(E) \\xrightarrow[T \\to 0]{} \\Theta(E_F - E) = \\begin{cases}1 & E < E_F\\\\0 & E > E_F\\end{cases}$$\n\n— exactamente lo que escribe el documento. Este escalón ES el llenado de Pauli del Problema 1: lleno hasta agotar fermiones, vacío desde la frontera. En el espacio de momentos dibuja el mar de Fermi: la esfera llena de radio $k_F$ con $\\hbar k_F = \\sqrt{2mE_F}$ (Nota 26).',
          },
          {
            title: 'Paso 5 · La lectura de baja temperatura: el suavizado de ancho ~4k_BT',
            text:
              'A $T > 0$ el escalón se suaviza en una ventana angosta: evaluando en $E = E_F \\pm 2k_BT$, $f = \\frac{1}{e^{\\pm2}+1}$ da $0.88$ y $0.12$ — la caída del 88% al 12% ocupa unos $4k_BT$. Su derivada es una campana centrada en $\\mu$:\n\n$$-\\frac{\\partial f}{\\partial E} = \\frac{\\beta}{4\\cosh^2\\left[\\beta(E-\\mu)/2\\right]}$$\n\n— el kernel que las notas 26–27 usan para mostrar que solo los estados a distancia $\\sim k_BT$ de la superficie responden al calentamiento, y de ahí la ley $C_V \\propto T$ de los metales.',
          },
        ],
        result: 'f(E) = \\frac{1}{e^{(E-\\mu)/k_BT}+1} \\xrightarrow[T \\to 0]{} \\Theta(E_F - E)',
      },
    ],
    keyFormulas: [
      { label: 'El escalón', latex: 'f(E) \\xrightarrow[T\\to0]{} \\Theta(E_F - E)', note: 'Lleno debajo, vacío encima: el mar de Fermi a T = 0.' },
      { label: 'El pivote', latex: 'f(E_F) = \\tfrac{1}{2}', note: 'A cualquier temperatura: la frontera siempre queda al 50%.' },
      { label: 'La campana', latex: '-\\frac{\\partial f}{\\partial E} = \\frac{\\beta}{4\\cosh^2\\left[\\beta(E-\\mu)/2\\right]}', note: 'El kernel de ancho ~k_BT de las correcciones de baja T (Notas 26–27).' },
    ],
    examTips: [
      'La pregunta-firma del bloque Fermi junto con la P1: el análisis por regiones (E < E_F / E > E_F) hay que saber escribirlo en dos líneas, no de memoria.',
      'El suavizado ~4k_BT y la campana −∂f/∂E son el puente hacia C_V = γT de la Nota 27: si el examen encadena preguntas conceptuales, el encadenamiento sale de aquí.',
    ],
    commonMistakes: [
      'Tomar el límite sin fijar primero μ(T=0) = E_F: si dejas μ simbólica, el escalón queda en μ, no en E_F, y la frase «la frontera se llama E_F» se pierde.',
      'Escribir que el escalón salta «infinitamente»: Θ salta de 1 a 0, un salto finito; la FD nunca lo alcanza, solo lo aproxima al enfriar.',
      'Concluir que a T = 0 «los electrones están quietos»: todos los estados BAJO la superficie tienen momento finito — el mar tiene energía (3/5)NE_F y presión (Problema 9).',
    ],
    selfTest: [
      {
        q: '¿Por qué el punto E = E_F no entra en el análisis del límite?',
        a: 'Porque ahí el exponente es cero para cualquier T y f = 1/2 siempre: es el único punto que NO se congela. Todo el efecto térmico del gas vive en la ventana de ancho ~4k_BT alrededor de él.',
      },
      {
        q: '¿Cuánto vale f(E_F + 2k_BT) a temperatura finita, y qué mide ese número?',
        a: 'f = 1/(e² + 1) ≈ 0.12. Junto con f(E_F − 2k_BT) ≈ 0.88, muestra que la caída completa del escalón ocupa ~4k_BT: el origen del «solo los estados a ~k_BT de E_F cuentan».',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi', lessonId: 'sm-26' },
      { label: 'Nota 27 · Metales y γT + αT³', lessonId: 'sm-27' },
      { label: 'Nota 25 · El gran canónico', lessonId: 'sm-25' },
    ],
  },
  {
    id: 'study6-3',
    number: 3,
    title: 'La densidad de estados 3D: contar celdas en la esfera de momentos',
    tagline: 'g(E) = (V/4π²)(2m/ħ²)^{3/2}√E desde el conteo de celdas del espacio de momentos — y el factor de espín g_s que hace de esta respuesta la MISMA g(ε) de las notas 22 y 26.',
    difficulty: 2,
    topics: ['Densidad de estados', 'Espacio de momentos', 'Espín'],
    statement: 'Determine the density of states $g(E)$ for a three-dimensional free-particle gas.',
    parts: [
      {
        id: 'study6-3-i',
        label: '(i)',
        prompt: 'Determine the density of states g(E) for a three-dimensional free-particle gas.',
        asks: 'La fórmula g(E) = (V/4π²)(2m/ħ²)^{3/2}E^{1/2} — derivada contando celdas en la esfera de momentos, con la discusión del factor de espín (g_s = 2) que la conecta con la g(ε) de las notas 22 y 26.',
        approach:
          'Contar estados: con contorno periódico cada estado de partícula libre ocupa una celda de volumen (2πħ)³/V del espacio de momentos. El número de estados con energía menor que E es el volumen de la esfera de momentos dividido por la celda; derivar respecto a E entrega g(E); el factor de espín g_s multiplica al final.',
        steps: [
          {
            title: 'Paso 1 · La celda: cada estado ocupa (2πħ)³/V en el espacio de momentos',
            text:
              'Con condiciones de contorno periódicas en la caja de lado $L$, los momentos permitidos son $\\mathbf{p} = \\hbar\\mathbf{k}$ con $\\mathbf{k} = \\frac{2\\pi}{L}\\mathbf{n}$, $\\mathbf{n} \\in \\mathbb{Z}^3$: una red con un punto por volumen $(2\\pi/L)^3$ de k-espacio, es decir, UN estado de partícula libre por celda de volumen $(2\\pi\\hbar)^3/V$ del espacio de momentos (la regla de conteo de las Notas 13 y 26). Contar estados es medir volúmenes sobre esa red.',
          },
          {
            title: 'Paso 2 · La esfera de momentos: estados con energía menor que E',
            text:
              'De la dispersión libre $\\varepsilon = p^2/2m$, los estados de energía menor que $E$ viven dentro de la esfera de radio $p = \\sqrt{2mE}$. El número de celdas — de estados — es el volumen de la esfera dividido por la celda:\n\n$$G(E) = \\frac{\\frac{4}{3}\\pi p^3}{(2\\pi\\hbar)^3/V} = \\frac{V}{6\\pi^2\\hbar^3}\\,p^3 = \\frac{V}{6\\pi^2}\\left(\\frac{2mE}{\\hbar^2}\\right)^{3/2}.$$\n\n(De momento sin espín: una celda = un estado. El factor $g_s$ entra en el Paso 4.)',
          },
          {
            title: 'Paso 3 · La regla de la cadena: de G(E) a g(E) = dG/dE',
            text:
              'La densidad de estados es la derivada $g(E) = dG/dE$: cuántos estados nuevos aparecen por unidad de energía. Con $G \\propto E^{3/2}$:\n\n$$g(E) = \\frac{3}{2}\\cdot\\frac{V}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E^{1/2} = \\frac{V}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E^{1/2}$$\n\n— exactamente la respuesta del documento. (Camino equivalente, cascarón por cascarón: $dG = \\frac{V}{(2\\pi\\hbar)^3}\\,4\\pi p^2\\,dp$ y $\\frac{dp}{dE} = \\frac{m}{p}$, así que $g = \\frac{V}{(2\\pi\\hbar)^3}\\,4\\pi m p \\propto \\sqrt{E}$.)',
          },
          {
            title: 'Paso 4 · El factor de espín: g_s multiplicando',
            text:
              'La cuenta anterior da un estado por celda de momento. Para fermiones de espín $\\frac{1}{2}$ cada celda aloja DOS estados (los espines $\\uparrow$ y $\\downarrow$); en general $g_s = 2s+1$ para espín $s$. La fórmula general, como la escribe Tong:\n\n$$g(E) = \\frac{g_s V}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E^{1/2}.$$\n\nLa respuesta del documento, con $\\frac{V}{4\\pi^2}$, es la versión POR ESPECIE DE ESPÍN ($g_s = 1$: sin espín, o por cada orientación) — exactamente la que usa el gas de Bose SIN espín de la Nota 29.',
          },
          {
            title: 'Paso 5 · Por qué coincide con la g(ε) de las notas 22 y 26',
            text:
              'Con $g_s = 2$ (los electrones de la Nota 26):\n\n$$g(E) = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E^{1/2} = \\frac{\\sqrt{2}\\,m^{3/2}}{\\pi^2\\hbar^3}\\,V\\,E^{1/2}$$\n\n— la fórmula con la que el profesor cerró la Nota 26 (cotejada contra Utermöhle, McQuarrie y el propio Tong: las tres escrituras coinciden). No hay contradicción con el documento: es la MISMA función con el factor de espín explícito ($\\frac{g_sV}{4\\pi^2}$, versión del documento) o absorbido ($\\frac{V}{2\\pi^2}$ con $g_s = 2$, versión de las notas). En el examen: escribe la forma general con $g_s$ y declara qué valor usas.',
          },
          {
            title: 'Paso 6 · Pruebas de cordura',
            text:
              '(1) $g(E) \\propto \\sqrt{E}$ CRECE con la energía: en 3D los cascarones esféricos ganan área ($4\\pi p^2$) al subir el momento — a diferencia del fotón o del gas 1D. (2) La integración reproduce el conteo del Problema 1: $\\int_0^{E_F} g\\,dE = \\frac{g_sV}{6\\pi^2}\\left(\\frac{2mE_F}{\\hbar^2}\\right)^{3/2} = N$ — cuadra. (3) Y con esta $g$ la maquinaria entera del banco ($N$, $U$, $P$ vía integrales con $f$) arranca sola: es la pieza que alimenta los Problemas 1, 2 y 4.',
          },
        ],
        result: 'g(E) = \\frac{g_s V}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E^{1/2} \\qquad \\left(g_s = 1: \\tfrac{V}{4\\pi^2}\\ \\text{(respuesta del documento)}; \\quad g_s = 2: \\tfrac{V}{2\\pi^2}\\ \\text{(notas 22/26)}\\right)',
      },
    ],
    keyFormulas: [
      { label: 'El conteo de celdas', latex: 'G(E) = \\frac{V}{6\\pi^2}\\left(\\frac{2mE}{\\hbar^2}\\right)^{3/2}', note: 'Volumen de la esfera de momentos sobre celda (2πħ)³/V — sin espín.' },
      { label: 'La DOS 3D', latex: 'g(E) = \\frac{g_s V}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}E^{1/2}', note: 'Con el factor de espín explícito: g_s = 2 para electrones.' },
      { label: 'La forma de las notas', latex: 'g(\\varepsilon) = \\frac{\\sqrt{2}\\,m^{3/2}}{\\pi^2\\hbar^3}\\,V\\,\\varepsilon^{1/2}', note: 'Notas 22/26 con g_s = 2 — la misma función, espín absorbido.' },
    ],
    tongNote:
      'Tong escribe la DOS 3D con el factor de espín fuera: $g(\\varepsilon) = \\frac{g_sV}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$. La respuesta de este documento es el caso $g_s = 1$ (por especie de espín) y la de las notas 22/26 el caso $g_s = 2$: con $g_s$ explícito no hay confusión posible. Ojo con la letra: la $g(E)$ densidad de estados y la $g_n(z)$ polilogaritmo de Tong no tienen nada que ver — la Nota 30 lo advierte expresamente.',
    examTips: [
      'Este conteo es el Paso 2 de casi toda pregunta larga de gases cuánticos: la g(ε) alimenta las integrales de N, U y P. Los factores de la constante (1/4π², el 3/2 de derivar) hay que sacarlos sin mirar.',
      'Si el enunciado dice «free-particle gas» sin especificar espín, entrega la forma con g_s y añade la frase de los dos casos (V/4π² por especie, V/2π² para espín ½): el corrector busca esa conciencia.',
    ],
    commonMistakes: [
      'Perder o duplicar el factor de espín: la respuesta del documento (V/4π²) es por especie de espín; para electrones hay que multiplicar por 2 (V/2π²). Declarar SIEMPRE qué g_s se usa.',
      'Derivar la esfera en p y olvidar el jacobiano dp/dE = m/p: los factores sueltos de p y m son la errata clásica del dG/dE.',
      'Confundir las dos letras g: g(E) es la densidad de estados y g_n(z) el polilogaritmo — objetos sin relación (Nota 30).',
    ],
    selfTest: [
      {
        q: '¿Dónde exactamente entra el factor 2 del espín en el conteo?',
        a: 'En la celda: con espín ½ cada punto de la red de momentos son DOS estados (↑ y ↓). Equivale a multiplicar G y g por g_s = 2 — la esfera no cambia; cambia cuántos caben en ella.',
      },
      {
        q: '¿Por qué g(E) crece como √E en 3D?',
        a: 'Porque el número de estados hasta p es proporcional al volumen p³ (la esfera), y al derivar respecto de E ∝ p² queda g ∝ p²·(dp/dE) ∝ p²·(m/p) ∝ p ∝ √E. La geometría de los cascarones manda.',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi', lessonId: 'sm-26' },
      { label: 'Nota 22 · Fotones y cuerpo negro', lessonId: 'sm-22' },
      { label: 'Nota 29 · El gas de Bose', lessonId: 'sm-29' },
    ],
  },
  {
    id: 'study6-4',
    number: 4,
    title: 'PV = (2/3)U: la ecuación de estado que no depende de la estadística',
    tagline: 'La relación presión–energía de todo gas ideal cuántico con ε = p²/2m — válida para Maxwell, Fermi y Bose por igual: la vía cinética (⟨p²/3m⟩) y la vía gran canónica (integración por partes).',
    difficulty: 2,
    topics: ['Ecuación de estado', 'Presión', 'Gran canónico'],
    statement: 'Show that\n\n$$PV = \\frac{2}{3}U$$\n\nfor an ideal quantum gas.',
    parts: [
      {
        id: 'study6-4-i',
        label: '(i)',
        prompt: 'Show that PV = (2/3)U for an ideal quantum gas (using ε = p²/2m, P = (2/3)U/V).',
        asks: 'La identidad PV = (2/3)U para cualquier gas ideal cuántico con dispersión ε = p²/2m — demostrada por la vía cinética y por la vía gran canónica con integración por partes.',
        approach:
          'Dos rutas independientes. (1) Cinética: la presión es el flujo de momento a la pared, P = ⟨p²/3m⟩ por densidad — y p²/3m = (2/3)ε punto por punto. (2) Gran canónica: PV = ±k_BT∫g ln(1 ± ze^{−βε})dε, e integrar por partes para que aparezca la MISMA integral de U. Las dos entregan 2/3 sin usar nunca la forma de la distribución.',
        steps: [
          {
            title: 'Paso 1 · La clave estructural: ε = p²/2m',
            text:
              'Para una partícula libre no relativista, energía y momento están amarrados por $p^2 = 2m\\varepsilon$, es decir\n\n$$\\frac{p^2}{3m} = \\frac{2}{3}\\,\\varepsilon.$$\n\nLa presión de un gas en equilibrio mide el transporte de la componente NORMAL del momento, $p^2/3m$ por partícula; la energía mide $\\varepsilon$ por partícula. La identidad $PV = \\frac{2}{3}U$ es la aritmética de esa dispersión — la estadística no entra. Las dos vías que siguen lo hacen explícito.',
          },
          {
            title: 'Paso 2 · Vía cinética: la presión es ⟨p²/3m⟩ por densidad',
            text:
              'La presión sobre una pared es el momento transferido por unidad de área y tiempo. Para una distribución isotrópica $n(\\mathbf{p})$ (número de partículas por unidad de volumen por elemento $d^3p$ de momento — con cualquier forma: MB, FD o BE), el promedio angular $\\langle\\cos^2\\theta\\rangle = \\frac{1}{3}$ entrega el resultado clásico de la teoría cinética:\n\n$$P = \\frac{1}{3}\\int d^3p\\; n(\\mathbf{p})\\,\\frac{p^2}{m}.$$',
          },
          {
            title: 'Paso 3 · Reconocer el 2ε/3 y cerrar',
            text:
              'Con $\\frac{p^2}{m} = 2\\cdot\\frac{p^2}{2m} = 2\\varepsilon$:\n\n$$P = \\frac{2}{3}\\int d^3p\\; n(\\mathbf{p})\\,\\varepsilon(p) = \\frac{2}{3}\\,\\frac{U}{V} \\qquad\\Longrightarrow\\qquad PV = \\frac{2}{3}U.$$\n\nLa energía total es $U = \\int_0^\\infty \\varepsilon\\, g(\\varepsilon)\\, f(\\varepsilon)\\,d\\varepsilon$ con $f$ la FD o la BE: la identidad vale para las dos. El documento comprime exactamente esto en su respuesta: «Using ε = p²/2m, P = (2/3)U/V».',
          },
          {
            title: 'Paso 4 · Vía gran canónica (fermiones): integración por partes',
            text:
              'La ruta «desde el gran potencial» que el examen puede exigir. Para fermiones, $PV = k_BT\\ln\\mathcal{Z} = k_BT\\int_0^\\infty g(\\varepsilon)\\ln\\left(1 + ze^{-\\beta\\varepsilon}\\right)d\\varepsilon$, con $g(\\varepsilon) = C\\sqrt{\\varepsilon}$ (el Problema 3). Integra por partes con $u = \\ln(1+ze^{-\\beta\\varepsilon})$ y $dv = \\sqrt{\\varepsilon}\\,d\\varepsilon \\Rightarrow v = \\frac{2}{3}\\varepsilon^{3/2}$:\n\n$$PV = k_BT\\,C\\left[\\frac{2}{3}\\varepsilon^{3/2}\\ln\\left(1+ze^{-\\beta\\varepsilon}\\right)\\right]_0^\\infty + k_BT\\,C\\,\\frac{2}{3}\\beta\\int_0^\\infty \\varepsilon^{3/2}\\, f_{FD}(\\varepsilon)\\,d\\varepsilon$$\n\nLos bordes mueren (la exponencial mata al polinomio en $\\infty$; $\\varepsilon^{3/2}$ mata al logaritmo en $0$), y $k_BT\\,\\beta = 1$. El integrando que queda es exactamente $\\varepsilon\\cdot C\\sqrt{\\varepsilon}\\cdot f_{FD}$:\n\n$$PV = \\frac{2}{3}\\int_0^\\infty \\varepsilon\\, g(\\varepsilon)\\, f_{FD}(\\varepsilon)\\, d\\varepsilon = \\frac{2}{3}\\,U.$$',
          },
          {
            title: 'Paso 5 · Vía gran canónica (bosones): los signos se cancelan',
            text:
              'Para bosones todo se repite con dos signos cambiados: $PV = -k_BT\\int_0^\\infty g(\\varepsilon)\\ln\\left(1 - ze^{-\\beta\\varepsilon}\\right)d\\varepsilon$ (el menos viene de $\\ln\\mathcal{Z} = -\\sum\\ln(1 - ze^{-\\beta\\varepsilon})$), y ahora $\\frac{d}{d\\varepsilon}\\ln(1-ze^{-\\beta\\varepsilon}) = +\\beta f_{BE}(\\varepsilon)$. La integración por partes entrega\n\n$$PV = -k_BT\\,C\\left\\{0 - \\frac{2}{3}\\beta\\int_0^\\infty \\varepsilon^{3/2} f_{BE}\\,d\\varepsilon\\right\\} = \\frac{2}{3}\\int_0^\\infty \\varepsilon\\, g(\\varepsilon)\\, f_{BE}(\\varepsilon)\\,d\\varepsilon = \\frac{2}{3}\\,U.$$',
          },
          {
            title: 'Paso 6 · Las lecturas cruzadas',
            text:
              'El signo menos del logaritmo (bosones) y el más de su derivada se cancelan — por eso la identidad es CIEGA a la estadística: solo la dispersión $\\varepsilon = p^2/2m$ escribió el $\\frac{2}{3}$. La identidad se lee al revés, $U = \\frac{3}{2}PV$, en el gas de Bose del set BEC (de $\\ln\\mathcal{Z} = \\frac{V}{\\lambda^3}g_{5/2}(z)$ sale la misma pareja). Y con la energía del mar a $T = 0$, $U = \\frac{3}{5}NE_F$ (Problema 1), entrega la ecuación de estado del gas degenerado:\n\n$$P = \\frac{2}{3}\\frac{U}{V} = \\frac{2}{5}\\,\\frac{N}{V}\\,E_F$$\n\n— la presión de degeneración: NO nula a $T = 0$ y creciente con la densidad (Nota 27). Para fotones ($\\varepsilon \\propto p$, relativistas) el mismo conteo cinético da $U = 3PV$: el coeficiente lleva la huella de la DISPERSIÓN, no de la estadística.',
          },
        ],
        result: 'PV = \\frac{2}{3}U \\qquad\\Longleftrightarrow\\qquad U = \\frac{3}{2}PV \\qquad \\left(\\varepsilon = \\tfrac{p^2}{2m};\\; \\text{cualquiera que sea la estadística}\\right)',
      },
    ],
    keyFormulas: [
      { label: 'La presión cinética', latex: 'P = \\frac{1}{3}\\int d^3p\\; n(\\mathbf{p})\\,\\frac{p^2}{m}', note: 'El 1/3 es el promedio angular. Vale para MB, FD y BE.' },
      { label: 'La identidad', latex: 'PV = \\frac{2}{3}U \\;\\Longleftrightarrow\\; U = \\frac{3}{2}PV', note: 'La misma relación en sus dos lecturas del banco (Fermi aquí, Bose en el set BEC).' },
      { label: 'El gas degenerado', latex: 'P = \\frac{2}{5}\\,\\frac{N}{V}\\,E_F', note: 'Con U = (3/5)NE_F: la presión de degeneración a T = 0 (Nota 27).' },
    ],
    tongNote:
      'Con las convenciones de Tong, todo el contenido gran canónico del problema vive en $\\ln\\mathcal{Z}$: $PV = k_BT\\ln\\mathcal{Z}$, y las derivadas $z\\,\\partial_z$ o $\\partial_\\beta|_z$ generan N y U. La integración por partes que cierra $PV = \\frac{2}{3}U$ es la misma maniobra que conecta $g_{5/2}$ con $g_{3/2}$ en el gas de Bose: bajar un piso del integrando a cambio de un factor $\\frac{2}{3}\\varepsilon$.',
    examTips: [
      'Si el examen pide «starting from the grand partition function», usa la vía de integración por partes; si pide una justificación física, la cinética. Saber las DOS es el seguro.',
      'El cierre con el gas degenerado (P = (2/5)(N/V)E_F) convierte esta pregunta corta en la puerta de la conceptual del Problema 9 — conviene tenerlo ensayado.',
    ],
    commonMistakes: [
      'Atribuir la identidad a la estadística: no hay nada de Fermi ni de Bose en ella — solo ε = p²/2m e isotropía. Para fotones (ε ∝ p) el coeficiente es 3, no 2/3.',
      'Perder los signos en la integración por partes: el signo del logaritmo se cancela con el de su derivada — el resultado es el mismo para fermiones y bosones. Escribe la cancelación explícita.',
      'Aplicarla sin cuidado debajo de T_c: la identidad vale para el gas de estados EXCITADOS (los que llevan energía y presión); el condensado no aporta ni a U ni a P (Problema 9).',
    ],
    selfTest: [
      {
        q: '¿Qué parte del argumento fallaría para fotones?',
        a: 'La relación p² = 2mε: para un fotón ε = pc. El mismo conteo cinético entrega P = U/3V, o sea U = 3PV — el coeficiente cambia porque cambió la dispersión, no la estadística.',
      },
      {
        q: '¿Por qué la integración por partes produce exactamente la integral de U?',
        a: 'Porque el v de la integración por partes es (2/3)ε^{3/2} y la derivada del logaritmo es βf: juntos reescriben el integrando como (2/3)·ε·(g·f), que es la definición misma de U. La presión «hereda» el peso (2/3)ε del cambio de variable.',
      },
    ],
    links: [
      { label: 'Nota 25 · El gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 29 · El gas de Bose', lessonId: 'sm-29' },
      { label: 'Nota 26 · El gas de Fermi', lessonId: 'sm-26' },
    ],
  },
  {
    id: 'study6-5',
    number: 5,
    title: 'ζ(3/2) = 2.612: el número-firma del bloque Bose',
    tagline: 'El valor de la serie Σ l^{−3/2}, su convergencia lenta, por qué no tiene forma cerrada — y por qué el curso lo declara constante de examen: es el techo de g_{3/2}(z) y el número de la condición de BEC.',
    difficulty: 1,
    topics: ['Función zeta', 'Constantes de examen', 'Gas de Bose'],
    statement: 'What is the value of\n\n$$\\zeta(3/2)?$$',
    parts: [
      {
        id: 'study6-5-i',
        label: '(i)',
        prompt: 'What is the value of ζ(3/2)?',
        asks: 'El número ζ(3/2) = 2.612: su definición como serie, una estimación numérica honesta (parciales + cola) y el papel físico que lo vuelve constante de examen.',
        approach:
          'Definir la serie ζ(s) = Σ l^{−s}, evaluar los primeros términos de s = 3/2, estimar la cola con una integral, y cerrar con POR QUÉ este número importa: es g_{3/2}(1), el techo de partículas por volumen térmico de los estados excitados del gas de Bose.',
        steps: [
          {
            title: 'Paso 1 · La definición: la serie de Riemann en s = 3/2',
            text:
              'La función zeta de Riemann es $\\zeta(s) = \\sum_{l=1}^{\\infty}\\frac{1}{l^s}$. En $s = \\frac{3}{2}$:\n\n$$\\zeta(3/2) = 1 + \\frac{1}{2^{3/2}} + \\frac{1}{3^{3/2}} + \\frac{1}{4^{3/2}} + \\cdots$$\n\nLa serie converge (es una p-serie con $p = 3/2 > 1$) — pero LENTO: los términos caen como $l^{-3/2}$, apenas más rápido que $1/l$.',
          },
          {
            title: 'Paso 2 · Los primeros términos: la suma parcial apenas llega a ~2',
            text:
              'Evaluando: $1 + 0.354 + 0.192 + 0.125 + 0.089 + 0.068 + \\cdots$ — tras 10 términos la suma parcial vale $\\approx 1.995$: todavía no llegó a 2. La cola se estima como una integral:\n\n$$\\sum_{l>N} \\frac{1}{l^{3/2}} \\approx \\int_N^{\\infty} \\frac{dl}{l^{3/2}} = \\frac{2}{\\sqrt N}$$\n\n— tras los primeros 10 términos quedan $\\approx 0.63$ por sumar. La lentitud de la serie no es un defecto: es la razón de que el número no sea «obvio» y haya que memorizarlo.',
          },
          {
            title: 'Paso 3 · El valor: 2.612',
            text:
              'Sumando la serie completa (con la cola estimada o con cualquier aceleración de convergencia):\n\n$$\\zeta(3/2) = 2.612375\\ldots \\approx 2.612$$\n\n— el número que el documento pide y que el curso trata como constante de examen, al nivel de $\\pi^2/6$ o $e$.',
          },
          {
            title: 'Paso 4 · Por qué ES constante de examen: el techo de g_{3/2}(z)',
            text:
              'En las convenciones de Tong, $g_n(z) = \\sum_{l=1}^{\\infty}\\frac{z^l}{l^n}$ es monótona creciente en $z$, y para bosones $z \\le 1$ (Problema 6). Su techo se alcanza en $z = 1$:\n\n$$g_{3/2}(1) = \\zeta(3/2) = 2.612$$\n\n— el máximo de partículas por volumen térmico $\\lambda^3$ que los estados EXCITADOS del gas de Bose pueden alojar (Nota 30: «2.612 estados de saturación por volumen térmico»). Toda la condición de BEC ($n\\lambda^3 \\gtrsim 2.612$, Problema 10), toda la temperatura crítica (Problema 7) y toda la fracción de condensado viven en este número.',
          },
          {
            title: 'Paso 5 · La familia del curso',
            text:
              'Los enteros PARES tienen forma cerrada: $\\zeta(2) = \\frac{\\pi^2}{6} \\approx 1.645$ (el cierre de los metales, Nota 27) y $\\zeta(4) = \\frac{\\pi^4}{90} \\approx 1.082$ (los fotones, Nota 22). Los semienteros NO: $\\zeta(3/2) = 2.612$ (la condición de BEC), $\\zeta(5/2) \\approx 1.341$ (la $C_V$ del condensado, Nota 31) y $\\zeta(3) \\approx 1.202$ (sin forma cerrada conocida). La lección operativa: los semienteros se memorizan NUMéricamente — y el que hay que saber sin dudar es 2.612.',
          },
        ],
        result: '\\zeta(3/2) = \\sum_{l=1}^{\\infty}\\frac{1}{l^{3/2}} = 2.612375\\ldots \\approx 2.612',
      },
    ],
    keyFormulas: [
      { label: 'La definición', latex: '\\zeta(s) = \\sum_{l=1}^{\\infty}\\frac{1}{l^s}', note: 'En s = 3/2 converge lento — la cola vale ~ 2/√N.' },
      { label: 'El número', latex: '\\zeta(3/2) = 2.612', note: 'El techo de g_{3/2}(z): máximas partículas excitadas por λ³.' },
      { label: 'La familia de examen', latex: '\\zeta(2) = \\frac{\\pi^2}{6}, \\qquad \\zeta(4) = \\frac{\\pi^4}{90}, \\qquad \\zeta(5/2) \\approx 1.341', note: 'Metales, fotones y C_V del condensado — los vecinos del curso.' },
    ],
    tongNote:
      'En la notación de Tong, la ζ aparece como el valor frontera del polilogaritmo: $g_{3/2}(z) \\to \\zeta(3/2)$ cuando $z \\to 1$ — la ζ ES el $g_n$ en su techo. (La grafía que el profesor usa en pizarra, $\\xi$, es la misma función: «This is the Riemann Zeta function», Nota 30.)',
    examTips: [
      'El examen puede pedirlo como pregunta corta literal («¿valor de ζ(3/2)?») o escondido en una larga («calcule T_c»): en ambos casos el 2.612 sale igual de seguro.',
      'Saber emparejar cada ζ con su física: 3/2 → criterio de BEC, 5/2 → C_V del condensado, 2 → metales, 4 → fotones.',
    ],
    commonMistakes: [
      'Confundir ζ(3/2) con ζ(3) ≈ 1.202 o con ζ(2) = 1.645: cada exponente es otro número de otro problema. El del bloque BEC es 2.612.',
      'Creer que 2.612 es la densidad del condensado: no — es el número de partículas por volumen térmico que CABEN en los estados excitados. El condensado es el EXCESO.',
      'Escribir ζ(3/2) con forma cerrada tipo π^{3/2}/algo: los semienteros NO la tienen — solo valor numérico.',
    ],
    selfTest: [
      {
        q: '¿Por qué la serie converge tan lento y cómo se estima su cola?',
        a: 'Porque los términos caen como l^{−3/2}, apenas más rápido que 1/l. La cola se aproxima por la integral: Σ_{l>N} l^{−3/2} ≈ ∫_N^∞ l^{−3/2}dl = 2/√N — con N = 10 quedan ~0.63 por sumar.',
      },
      {
        q: '¿Qué papel físico juega 2.612 en el gas de Bose?',
        a: 'Es g_{3/2}(1) = ζ(3/2): el máximo de partículas por volumen térmico λ³ en los estados excitados. Si nλ³ lo supera, el excedente NO cabe y condensa — es la frontera misma del BEC.',
      },
    ],
    links: [
      { label: 'Nota 30 · BEC y T_c', lessonId: 'sm-30' },
      { label: 'Nota 29 · El gas de Bose', lessonId: 'sm-29' },
      { label: 'Nota 31 · C_V y la transición', lessonId: 'sm-31' },
    ],
  },
  {
    id: 'study6-6',
    number: 6,
    title: 'Por qué el potencial químico del gas de Bose es μ ≤ 0',
    tagline: 'El denominador de la distribución de Bose debe ser positivo para TODOS los niveles — y con el estado base en ε = 0 eso fuerza μ ≤ 0: la restricción que los fermiones no tienen.',
    difficulty: 1,
    topics: ['Gas de Bose', 'Potencial químico', 'Fugacidad'],
    statement: 'Show that the Bose chemical potential satisfies\n\n$$\\mu \\leq 0.$$',
    parts: [
      {
        id: 'study6-6-i',
        label: '(i)',
        prompt: 'Show that the Bose chemical potential satisfies μ ≤ 0.',
        asks: 'La desigualdad μ ≤ 0 para el gas de Bose ideal: demostrada desde la positividad del denominador de la distribución de Bose, con las lecturas en fugacidad (z ≤ 1) y en series (g_n(z)), y el contraste con los fermiones.',
        approach:
          'La ocupación de un nivel de Bose es n(ε) = 1/(e^{β(ε−μ)} − 1) y debe ser positiva y finita para TODO nivel. Escribir la condición sobre el denominador, imponerla al nivel más bajo del espectro (ε₀ = 0 con el cero de energía en el base) y leer la desigualdad. Cerrar con la frontera μ = 0 (la condensación) y el contraste Fermi.',
        steps: [
          {
            title: 'Paso 1 · La distribución de Bose–Einstein y su exigencia física',
            text:
              'La ocupación media del nivel $\\varepsilon$ es\n\n$$n(\\varepsilon) = \\frac{1}{e^{\\beta(\\varepsilon - \\mu)} - 1} = \\frac{1}{z^{-1}e^{\\beta\\varepsilon} - 1}$$\n\ncon $z = e^{\\beta\\mu}$ la fugacidad de Tong. Físicamente $n(\\varepsilon)$ es un número de partículas: debe ser POSITIVO (y finito) para cada nivel del espectro. Esa exigencia inocente es toda la demostración.',
          },
          {
            title: 'Paso 2 · La condición sobre el denominador',
            text:
              'Con numerador 1, la ocupación es positiva exactamente cuando el denominador lo es:\n\n$$e^{\\beta(\\varepsilon - \\mu)} - 1 > 0 \\qquad\\Longleftrightarrow\\qquad \\varepsilon > \\mu$$\n\npara TODOS los niveles accesibles: el potencial químico debe quedar POR DEBAJO del nivel más bajo del espectro. (El documento: «the denominator of the Bose distribution must remain positive».)',
          },
          {
            title: 'Paso 3 · Imponer el nivel más bajo: ε₀ = 0',
            text:
              'El cero de energía se elige en el estado base: $\\varepsilon_0 = 0$. Imponer la condición en el nivel más bajo es lo más restrictivo — y basta:\n\n$$0 = \\varepsilon_0 > \\mu \\qquad\\Longrightarrow\\qquad \\mu < 0.$$',
          },
          {
            title: 'Paso 4 · Por qué el absurdo: ocupaciones negativas',
            text:
              'Si $\\mu$ fuera positivo, TODOS los niveles con $\\varepsilon < \\mu$ tendrían $e^{\\beta(\\varepsilon-\\mu)} - 1 < 0$, es decir $n(\\varepsilon) < 0$: un número NEGATIVO de partículas en un nivel — sin sentido físico. La desigualdad del documento se escribe $\\mu \\le 0$ (y no $\\mu < 0$) porque la frontera sí se alcanza: en la condensación $\\mu \\to 0^-$ exactamente.',
          },
          {
            title: 'Paso 5 · Las dos lecturas equivalentes y el contraste con Fermi',
            text:
              'En fugacidad: $\\mu < 0 \\Leftrightarrow z = e^{\\beta\\mu} < 1$ — y la serie $g_n(z) = \\sum_l \\frac{z^l}{l^n}$ solo converge para $z \\le 1$: si $z > 1$ los términos crecen sin cota y toda la maquinaria de polilogaritmos se rompe. Las dos lecturas dicen lo mismo: el gas de Bose vive en $0 < z \\le 1$. Para FERMIONES la restricción NO existe: el denominador $e^{\\beta(\\varepsilon-\\mu)} + 1$ es siempre $\\ge 1$, y de hecho $\\mu(T=0) = E_F > 0$ (Problema 1). El «μ ≤ 0» es una firma exclusiva de la estadística de Bose: sus partículas se amontonan, y si μ tocara un nivel permitido el sistema entero colapsaría hacia él — que es exactamente lo que pasa, controladamente, en la condensación.',
          },
        ],
        result: 'n(\\varepsilon) = \\frac{1}{e^{\\beta(\\varepsilon-\\mu)}-1} \\ge 0\\;\\;\\forall\\varepsilon \\;\\Longrightarrow\\; \\mu < \\varepsilon_0 = 0 \\;\\Longrightarrow\\; \\mu \\le 0 \\quad (z = e^{\\beta\\mu} \\le 1)',
      },
    ],
    keyFormulas: [
      { label: 'La distribución BE', latex: 'n(\\varepsilon) = \\frac{1}{z^{-1}e^{\\beta\\varepsilon} - 1}', note: 'Con z = e^{βμ}: positiva exige z < 1.' },
      { label: 'La restricción', latex: '\\mu < \\varepsilon_0 = 0', note: 'μ debe quedar por debajo del nivel más bajo del espectro.' },
      { label: 'El contraste estadístico', latex: '\\text{Fermi: } \\mu(T{=}0) = E_F > 0 \\qquad \\text{vs.} \\qquad \\text{Bose: } \\mu \\le 0', note: 'El +1 del denominador FD lo cambia todo.' },
    ],
    examTips: [
      'Pregunta corta casi segura del bloque Bose: la respuesta completa son tres líneas — distribución, denominador positivo, ε₀ = 0. Practícala así de comprimida pero completa.',
      'La variante trampa del examen: «¿vale lo mismo para fermiones?» — no: escribe el contraste con μ(0) = E_F del Problema 1 y gana el punto extra.',
    ],
    commonMistakes: [
      'Decir «μ < 0 siempre»: estrictamente μ < 0 solo ARRIBA de la condensación; en y debajo de T_c, μ → 0⁻ (z → 1⁻). El «≤» del documento es exactamente eso.',
      'Aplicar la restricción a los fermiones: para FD el denominador lleva +1 y nunca se anula — μ puede ser positivo (y a T = 0 lo es: μ = E_F).',
      'Olvidar de dónde sale el «ε₀ = 0»: es una ELECCIÓN de cero de energía (el base en cero). Con otro cero la condición sería μ < ε₀ — lo físico es «μ por debajo del base».',
    ],
    selfTest: [
      {
        q: '¿Por qué la condición se impone al nivel base y no a cualquier otro?',
        a: 'Porque la exigencia vale para TODOS los niveles, y el más restrictivo es el más bajo: si μ < ε₀, entonces μ < ε automáticamente para todos los ε ≥ ε₀. Con el cero en el base, ε₀ = 0 y queda μ < 0.',
      },
      {
        q: '¿Qué pasaría con la serie g_{3/2}(z) si z > 1?',
        a: 'Sus términos z^l/l^{3/2} crecerían sin cota: la serie diverge y con ella N/V. La condición z ≤ 1 no es un capricho — es la frontera de validez de toda la maquinaria de polilogaritmos.',
      },
    ],
    links: [
      { label: 'Nota 29 · El gas de Bose', lessonId: 'sm-29' },
      { label: 'Nota 30 · BEC y T_c', lessonId: 'sm-30' },
      { label: 'Nota 25 · El gran canónico', lessonId: 'sm-25' },
    ],
  },
  {
    id: 'study6-7',
    number: 7,
    title: 'La fracción de condensado a T_c/2: 1 − (1/2)^{3/2} ≈ 0.646',
    tagline: 'N₀/N = 1 − (T/T_c)^{3/2} evaluada en T = T_c/2: cómo la saturación de los estados excitados (techo ζ(3/2)/λ³) fija cuántas partículas sobran para el condensado.',
    difficulty: 1,
    topics: ['BEC', 'Fracción de condensado', 'Temperatura crítica'],
    statement: 'Determine the condensate fraction at\n\n$$T = \\frac{1}{2}T_c.$$',
    parts: [
      {
        id: 'study6-7-i',
        label: '(i)',
        prompt: 'Determine the condensate fraction at T = (1/2)T_c.',
        asks: 'El número N₀/N = 1 − (1/2)^{3/2} ≈ 0.646: derivar la ley de la fracción de condensado desde la saturación de los estados excitados y evaluarla en T = T_c/2.',
        approach:
          'Debajo de T_c la fugacidad satura (z = 1) y los estados excitados alojan su máximo: N_exc = Vζ(3/2)/λ³ ∝ T^{3/2}. La definición de T_c es esa misma cuenta con N_exc = N. Dividiendo, el prefactor se cancela y queda N_exc/N = (T/T_c)^{3/2}; lo que falta está en el condensado. Evaluar en T_c/2 y verificar los extremos.',
        steps: [
          {
            title: 'Paso 1 · Debajo de T_c: los excitados saturan y el resto condensa',
            text:
              'Para $T < T_c$ el gas se parte en dos poblaciones: los estados excitados, llenos hasta el tope (fugacidad $z \\to 1$, $\\mu \\to 0$ — Problema 6), y el estado base, que absorbe el excedente:\n\n$$N = N_0 + N_{\\text{exc}}, \\qquad N_{\\text{exc}} = \\frac{V}{\\lambda^3}\\,g_{3/2}(z)\\Big|_{z=1} = \\frac{V}{\\lambda^3}\\,\\zeta(3/2).$$\n\nEl paso sutil (Nota 30): $g_{3/2}(z)$ ya no puede crecer — su techo es $\\zeta(3/2) = 2.612$ (Problema 5) — así que TODA partícula extra cae al nivel $\\varepsilon = 0$.',
          },
          {
            title: 'Paso 2 · La definición de T_c: la misma cuenta con N_exc = N',
            text:
              '$T_c$ se define donde el techo apenas alcanza para alojar TODAS las partículas:\n\n$$N = \\frac{V}{\\lambda_c^3}\\,\\zeta(3/2), \\qquad \\lambda_c \\equiv \\lambda(T_c).$$\n\nEsta ecuación despeja la temperatura crítica usual, $T_c = \\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac{N}{V}\\frac{1}{\\zeta(3/2)}\\right)^{2/3}$ — pero aquí solo se necesita como REFERENCIA de normalización.',
          },
          {
            title: 'Paso 3 · Dividir: la ley de la fracción',
            text:
              'Dividiendo la cuenta del Paso 1 entre la del Paso 2, el prefactor $V\\zeta(3/2)$ se cancela y solo queda la dependencia térmica de $\\lambda^{-3} \\propto T^{3/2}$:\n\n$$\\frac{N_{\\text{exc}}}{N} = \\left(\\frac{\\lambda_c}{\\lambda}\\right)^3 = \\left(\\frac{T}{T_c}\\right)^{3/2} \\qquad\\Longrightarrow\\qquad \\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}$$\n\n— la fórmula-firma del condensado (Nota 30; el HW5 la evaluó en varios puntos).',
          },
          {
            title: 'Paso 4 · Evaluar en T = T_c/2',
            text:
              'Con $T = \\frac{1}{2}T_c$:\n\n$$\\frac{N_0}{N} = 1 - \\left(\\frac{1}{2}\\right)^{3/2} = 1 - \\frac{1}{2\\sqrt{2}} = 1 - 0.3536 \\approx 0.646$$\n\n— la respuesta del documento. A la mitad de la temperatura crítica, casi dos tercios de las partículas ya están en el estado base: la condensación no es un fenómeno de último momento cerca del cero — arranca fuerte apenas se cruza $T_c$.',
          },
          {
            title: 'Paso 5 · Prueba de cordura: los extremos',
            text:
              'En $T = T_c$: $N_0/N = 1 - 1 = 0$ (nada condensado aún), como debe ser. En $T \\to 0$: $N_0/N \\to 1$ (todo condensado — el Problema 8). La curva es cóncava: la caída inicial de $N_{\\text{exc}}$ es la más rápida, porque el volumen térmico $\\lambda^3$ crece como $T^{-3/2}$ justamente al inicio.',
          },
        ],
        result: '\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2} \\;\\Big|_{T = T_c/2} = 1 - \\left(\\frac{1}{2}\\right)^{3/2} \\approx 0.646',
      },
    ],
    keyFormulas: [
      { label: 'La fracción de condensado', latex: '\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}', note: 'Válida para T ≤ T_c — la curva-firma del BEC.' },
      { label: 'La temperatura crítica', latex: 'T_c = \\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac{N}{V}\\frac{1}{\\zeta(3/2)}\\right)^{2/3}', note: 'La referencia de normalización: N = Vζ(3/2)/λ_c³.' },
      { label: 'Los excitados saturados', latex: 'N_{\\text{exc}} = \\frac{V}{\\lambda^3}\\,\\zeta(3/2) \\propto T^{3/2}', note: 'El techo de partículas fuera del condensado.' },
    ],
    commonMistakes: [
      'Evaluar (1/2)^{3/2} como 1/2³ = 1/8: el exponente es 3/2, no 3 — (1/2)^{3/2} = 1/(2√2) ≈ 0.354, y la fracción es 0.646, no 0.875.',
      'Usar la fórmula por encima de T_c: para T > T_c vale N₀ = 0 — la ley 1 − (T/T_c)^{3/2} daría negativo. Es una ley del régimen condensado.',
      'Olvidar que N₀ no entra en la presión: los excitados son los únicos que empujan las paredes (Problema 9) — la pregunta conceptual que suele venir pegada a esta.',
    ],
    selfTest: [
      {
        q: '¿De dónde sale exactamente el exponente 3/2 de la ley?',
        a: 'De λ³: N_exc = Vζ(3/2)/λ³ con λ ∝ T^{−1/2}, así que N_exc ∝ T^{3/2}. Es la misma dependencia que la de T_c — dos caras del mismo λ.',
      },
      {
        q: '¿Y la fracción excitada a T_c/2?',
        a: 'N_exc/N = (1/2)^{3/2} ≈ 0.354: un tercio de las partículas sigue fuera. La condensación a media temperatura es fuerte pero no total.',
      },
    ],
    examTips: [
      'La pregunta aparece en dos formatos: «evalúe N₀/N a T_c/2» (aplicación directa, como aquí) o «derive la ley de la fracción» (pregunta larga). Los pasos 1–3 son la respuesta larga ya escrita.',
      'El error numérico del exponente (3/2 vs 3) es el descuento clásico: ensaya 1 − 1/(2√2) a mano.',
    ],
    links: [
      { label: 'Nota 30 · BEC y T_c', lessonId: 'sm-30' },
      { label: 'Nota 31 · C_V y la transición', lessonId: 'sm-31' },
    ],
  },
  {
    id: 'study6-8',
    number: 8,
    title: 'T → 0: todas las partículas caen al condensado',
    tagline: 'N₀ → N porque los estados excitados se apagan como T^{3/2}: la lectura límite de la fracción de condensado, con el detalle gran canónico (z = 1 − 1/N).',
    difficulty: 1,
    topics: ['BEC', 'Estado base', 'Límite T = 0'],
    statement: 'Find the occupation number of the ground state as $T \\to 0$.',
    parts: [
      {
        id: 'study6-8-i',
        label: '(i)',
        prompt: 'Find the occupation number of the ground state as T → 0.',
        asks: 'El límite N₀ → N: demostrar que la ocupación del estado base devora todo N cuando T → 0, porque la población excitada se apaga como T^{3/2}.',
        approach:
          'Debajo de T_c la población excitada está saturada y vale N_exc = Vζ(3/2)/λ³ ∝ T^{3/2}. Tomar T → 0 apaga ese término, así que N₀ = N − N_exc → N. Cerrar con la lectura gran canónica (z → 1 − 1/N) y el contraste con el gas de Fermi.',
        steps: [
          {
            title: 'Paso 1 · El balance de poblaciones debajo de T_c',
            text:
              'Como en el Problema 7: $N = N_0 + N_{\\text{exc}}$ con los excitados saturados en su techo,\n\n$$N_0 = N - \\frac{V\\zeta(3/2)}{\\lambda^3}.$$',
          },
          {
            title: 'Paso 2 · La dependencia térmica: λ crece al enfriar',
            text:
              'La longitud de onda térmica\n\n$$\\lambda = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}} \\propto T^{-1/2}$$\n\nCRECE al bajar la temperatura — cada partícula se vuelve cuánticamente más «ancha» (Problema 10). Entonces\n\n$$N_{\\text{exc}} = \\frac{V\\zeta(3/2)}{\\lambda^3} \\propto T^{3/2} \\xrightarrow[T\\to0]{} 0.$$',
          },
          {
            title: 'Paso 3 · El límite: N₀ → N',
            text:
              'Con el término excitado apagado:\n\n$$N_0 = N - N_{\\text{exc}} \\xrightarrow[T\\to0]{} N.$$\n\nTODAS las partículas terminan en el estado base — la frase del documento: «all particles collapse into the condensate». El estado base pasa de «muy poblado» a «poblado por el sistema entero»: la ocupación macroscópica llevada a su extremo.',
          },
          {
            title: 'Paso 4 · El detalle gran canónico: z se acerca a 1 sin tocarlo',
            text:
              'La vista fina (Nota 30): la ocupación del base es $N_0 = \\frac{z}{1-z}$, así que\n\n$$z = \\frac{N_0}{N_0+1} = 1 - \\frac{1}{N_0+1} \\approx 1 - \\frac{1}{N}$$\n\ncuando $N_0$ es macroscópico. La fugacidad se queda a distancia $\\frac{1}{N}$ de la unidad: lo bastante cerca para que el base aloje $\\sim N$ partículas, lo bastante lejos para que la serie $g_{3/2}(z)$ no diverja. En el límite exacto $T \\to 0$: $z \\to 1^-$, $\\mu \\to 0^-$ (Problema 6) — el μ se pega a cero por debajo, sin cruzarlo jamás.',
          },
          {
            title: 'Paso 5 · La lectura física del colapso',
            text:
              'A $T \\to 0$ el gas de Bose ideal no se «congela» como el de Fermi (que conserva su mar lleno y su presión de degeneración, Problema 9): se ACUMULA. El momento típico de las partículas excitadas no cambia — simplemente cada vez menos quedan fuera. Por eso la presión del gas de Bose muere como $T^{5/2}$ ($P = \\frac{k_BT}{\\lambda^3}\\zeta(5/2)$, Nota 31) mientras la del gas de Fermi sobrevive a $T = 0$: el contraste estructural entre los dos gases cuánticos.',
          },
        ],
        result: 'N_0 = N - \\frac{V\\zeta(3/2)}{\\lambda^3} \\xrightarrow[T\\to0]{} N \\qquad \\left(N_{\\text{exc}} \\propto T^{3/2} \\to 0\\right)',
      },
    ],
    keyFormulas: [
      { label: 'El balance', latex: 'N_0 = N - \\frac{V\\zeta(3/2)}{\\lambda^3}', note: 'Debajo de T_c: lo que no cabe excitado, condensa.' },
      { label: 'El apagado excitado', latex: 'N_{\\text{exc}} \\propto \\lambda^{-3} \\propto T^{3/2}', note: 'El volumen térmico λ³ crece y vacía los excitados.' },
      { label: 'La fugacidad del condensado', latex: 'N_0 = \\frac{z}{1-z} \\;\\Rightarrow\\; z \\approx 1 - \\frac{1}{N}', note: 'Cerca de 1 a distancia 1/N — sin tocarla jamás.' },
    ],
    commonMistakes: [
      'Interpretar el colapso como que las partículas pierden momento: las que siguen excitadas mantienen su espectro; lo que se apaga es su NÚMERO, como T^{3/2}.',
      'Escribir z = 1 exactamente: la fugacidad se acerca a 1 a distancia 1/N — si valiera 1 exactamente, N₀ = z/(1−z) divergería (y la serie g_{3/2} también).',
      'Aplicar el argumento por encima de T_c: ahí N_exc = N (nada condensa) y el balance con ζ(3/2) no vale — el régimen es otro.',
    ],
    selfTest: [
      {
        q: '¿Por qué N_exc se apaga como T^{3/2} y no de otra forma?',
        a: 'Porque su fórmula saturada es Vζ(3/2)/λ³ y λ³ ∝ T^{−3/2}. El exponente 3/2 es la firma de la densidad de estados 3D con ε ∝ p² — la misma raíz que el 3/2 de la ley de T_c.',
      },
      {
        q: '¿Qué le pasa a la presión del gas cuando T → 0?',
        a: 'Muere: P = (k_BT/λ³)ζ(5/2) ∝ T^{5/2} → 0. El estado base no transfiere momento a las paredes — el condensado no ejerce presión (Problema 9).',
      },
    ],
    examTips: [
      'La pregunta suele venir emparejada con la P7: misma maquinaria, dos lecturas (un punto de la curva y el límite). Prepararlas juntas.',
      'El detalle z ≈ 1 − 1/N es el que distingue una respuesta sobresaliente: muestra que entiendes por qué el gran canónico no explota.',
    ],
    links: [
      { label: 'Nota 30 · BEC y T_c', lessonId: 'sm-30' },
      { label: 'Nota 31 · C_V y la transición', lessonId: 'sm-31' },
    ],
  },
  {
    id: 'study6-9',
    number: 9,
    title: 'Presión de degeneración vs condensación de Bose: dos destinos cuánticos',
    tagline: 'La pregunta conceptual-firma del bloque: Pauli OBLIGA a los fermiones a momentos altos (presión que sobrevive a T = 0) vs el amontonamiento de los bosones (la presión se desacopla de la densidad y muere con T).',
    difficulty: 1,
    topics: ['Presión de degeneración', 'BEC', 'Contraste Fermi–Bose'],
    statement: 'Explain physically the difference between degeneracy pressure and Bose condensation.',
    parts: [
      {
        id: 'study6-9-i',
        label: '(i)',
        prompt: 'Explain physically the difference between degeneracy pressure and Bose condensation.',
        asks: 'Una explicación física completa del contraste: qué es la presión de degeneración (Pauli, momentos forzados, presión a T = 0) y qué es la condensación (ocupación macroscópica del base, presión que se apaga) — con las fórmulas que sostienen cada frase.',
        approach:
          'Estructura de tres tiempos: (1) el mecanismo fermiónico — la exclusión de Pauli llena el mar y fuerza momentos altos incluso a T = 0, con P = (2/5)(N/V)E_F como respaldo; (2) el mecanismo bosónico — sin exclusión, el techo ζ(3/2)/λ³ de los excitados desborda al base, y la presión P ∝ T^{5/2} se desacopla de la densidad; (3) la síntesis: repulsión estadística vs amontonamiento estadístico.',
        steps: [
          {
            title: 'Paso 1 · El mecanismo fermiónico: Pauli obliga a subir de momento',
            text:
              'La respuesta del documento, primera mitad: «Fermi pressure arises from the Pauli exclusion principle, forcing particles into higher momentum states». Aunque $T = 0$ (cero energía térmica), un fermión NO puede descansar en el estado base: máximo dos (espines $\\uparrow\\downarrow$) por estado, así que llenar $N$ partículas obliga a subir la escalera de momentos hasta $p_F$ — «until we run out of Fermions» (Nota 26). El resultado es un mar de Fermi con momentos típicos $\\sim p_F \\neq 0$: el gas tiene energía cinética neta y EMPUJA las paredes A TEMPERATURA CERO.',
          },
          {
            title: 'Paso 2 · El respaldo cuantitativo: la presión que no se congela',
            text:
              'Del Problema 4 con la energía del mar $U = \\frac{3}{5}NE_F$ (Problema 1):\n\n$$P = \\frac{2}{3}\\frac{U}{V} = \\frac{2}{5}\\,\\frac{N}{V}\\,E_F \\propto \\left(\\frac{N}{V}\\right)^{5/3}.$$\n\nFíjate en lo AUSENTE: no hay $T$ en ninguna parte — la presión de degeneración no se apaga al enfriar, solo crece al comprimir (como $n^{5/3}$). Es la presión que sostiene a las enanas blancas contra la gravedad (Chandrasekhar) y a las estrellas de neutrones contra el colapso, y la que impide que un metal se colapse: comprimir no puede vaciar el mar.',
          },
          {
            title: 'Paso 3 · El mecanismo bosónico: amontonarse en un solo estado',
            text:
              'Segunda mitad del documento: «Bose condensation arises because many bosons may occupy a single quantum state, producing macroscopic ground-state occupation». Sin exclusión, al enfriar los estados excitados no se «llenan» — saturan su CAPACIDAD en $N_{\\text{exc}} = \\frac{V}{\\lambda^3}\\zeta(3/2)$ (Problema 5) y todo el excedente cae al nivel base: $\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}$ (Problema 7). No hay fuerza hacia arriba de momentos — hay un embudo hacia abajo: el amontonamiento estadístico.',
          },
          {
            title: 'Paso 4 · El respaldo cuantitativo: la presión que se desacopla',
            text:
              'Abajo de $T_c$ la presión la ejercen SOLO los excitados (el base no transfiere momento a las paredes):\n\n$$P = \\frac{k_BT}{\\lambda^3}\\,\\zeta(5/2) \\propto T^{5/2}$$\n\n— sin $N$ y sin $V$: comprimir un condensado NO sube su presión, y enfriarlo la mata. Es el contraste exacto con el $P \\propto (N/V)^{5/3}$ fermiónico: la presión de degeneración SOBREVIVE a $T = 0$, la del condensado MUERE con $T$. (Esta es la firma con la que la Nota 31 dibuja el plano P–v de la transición.)',
          },
          {
            title: 'Paso 5 · La síntesis: dos destinos del mismo régimen cuántico',
            text:
              'Ambos fenómenos viven en el mismo régimen ($n\\lambda^3 \\gtrsim 1$: ondas de materia solapadas, Problema 10) pero son respuestas OPUESTAS a la indistinguibilidad: los fermiones responden con REPULSIÓN estadística (momentos forzados, presión residual, un gas que no se deja comprimir) y los bosones con ATRACCIÓN estadística efectiva (amontonamiento en el base, presión que se apaga, un gas que se deja acumular). Misma $\\lambda^3$, signos opuestos — la pareja de preguntas que resume todo el bloque de gases cuánticos. Los escenarios del Paso 2 (enanas blancas, metales) tienen su contraparte bosónica: el superfluido del helio y los condensados atómicos de 1995 (Nobel 2001).',
          },
        ],
        result: '\\text{Fermi: } P_0 = \\frac{2}{5}\\frac{N}{V}E_F \\propto \\left(\\frac{N}{V}\\right)^{5/3} \\;\\text{(Pauli: sobrevive a } T{=}0\\text{)} \\qquad \\text{vs.} \\qquad \\text{Bose: } P = \\frac{k_BT}{\\lambda^3}\\zeta(5/2) \\propto T^{5/2} \\;\\text{(condensado: muere con } T\\text{)}',
      },
    ],
    keyFormulas: [
      { label: 'La presión de degeneración', latex: 'P = \\frac{2}{5}\\,\\frac{N}{V}\\,E_F', note: 'T = 0 y no hay T en la fórmula: solo densidad. Enanas blancas, metales.' },
      { label: 'La presión del condensado', latex: 'P = \\frac{k_BT}{\\lambda^3}\\,\\zeta(5/2)', note: 'Abajo de T_c: no depende de N/V — solo de T.' },
      { label: 'El contraste conceptual', latex: '\\text{Pauli: momentos forzados} \\quad \\neq \\quad \\text{Bose: estado base compartido}', note: 'La frase corta que la pregunta pide, con las dos fórmulas como respaldo.' },
    ],
    commonMistakes: [
      'Explicar la presión de degeneración como «agitación térmica de los electrones»: NO es térmica — existe exactamente a T = 0. Su fuente es la exclusión, no la temperatura.',
      'Atribuir la condensación a una fuerza de atracción entre bosones: el gas es IDEAL — no hay interacción. El amontonamiento es estadística pura (el bunching del virial del set BEC).',
      'Decir que el condensado «tiene presión»: el estado base tiene p = 0 y no transfiere momento — la presión abajo de T_c viene solo de los excitados.',
    ],
    selfTest: [
      {
        q: '¿Qué le pasa a cada gas si lo comprimes isotérmicamente muy por debajo de su régimen clásico?',
        a: 'El de Fermi resiste: P ∝ (N/V)^{5/3} crece sin límite (degeneración). El de Bose abajo de T_c no nota el volumen: su P ∝ T^{5/2} no lleva N/V — comprimirlo solo mete más partículas al condensado.',
      },
      {
        q: '¿Los dos efectos exigen frío absoluto?',
        a: 'No: exigen nλ³ ≳ 1. La degeneración fermiónica es exacta a T = 0, pero el helio líquido condensa a kelvins por ser denso, y el Rb necesita nanokelvin por ser pesado y diluido (Problema 10).',
      },
    ],
    examTips: [
      'Esta ES la pregunta conceptual-firma del bloque (la eligió el propio documento para su índice): la respuesta completa = la frase del documento + las dos fórmulas de presión. Nada más, nada menos.',
      'Si viene en formato largo: añade los escenarios (enanas blancas, superfluido de He, Rb 1995) — conectan con las notas 26–27 y 30.',
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi', lessonId: 'sm-26' },
      { label: 'Nota 27 · Metales y γT + αT³', lessonId: 'sm-27' },
      { label: 'Nota 30 · BEC y T_c', lessonId: 'sm-30' },
    ],
  },
  {
    id: 'study6-10',
    number: 10,
    title: 'λ_T y la condición de BEC: nλ³ ≳ 2.612',
    tagline: 'La longitud de onda térmica como el tamaño cuántico de cada partícula, su estimación numérica (helio y rubidio) y la derivación de la condición de solapamiento nλ_T³ ≳ ζ(3/2) desde g_{3/2}(z) ≤ ζ(3/2).',
    difficulty: 2,
    topics: ['Longitud de onda térmica', 'Criterio de BEC', 'Solapamiento de ondas'],
    statement: 'Estimate the thermal de Broglie wavelength\n\n$$\\lambda_T = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_B T}}.$$\n\nState the BEC condition in terms of $\\lambda_T$.',
    parts: [
      {
        id: 'study6-10-i',
        label: '(i)',
        prompt: 'Estimate the thermal de Broglie wavelength λ_T = √(2πħ²/mk_BT) and state the BEC condition in terms of λ_T.',
        asks: 'La condición nλ_T³ ≳ 2.612: derivarla desde el techo g_{3/2}(z) ≤ ζ(3/2) de la ecuación de partículas, estimar λ_T numéricamente para el helio y el rubidio, y leerla físicamente como el solapamiento de las ondas de materia.',
        approach:
          'Tres movimientos: (1) qué es λ_T — la de Broglie a energía térmica, con la π exacta que sale del promedio maxwelliano; (2) dos estimaciones numéricas para anclar la escala (helio a ~3 K, rubidio a 100 nK); (3) la condición: nλ³ = g_{3/2}(z) ≤ ζ(3/2) — cuando la densidad excede lo que los excitados alojan, el excedente condensa.',
        steps: [
          {
            title: 'Paso 1 · Qué es λ_T: la de Broglie a energía térmica',
            text:
              'La longitud de onda de de Broglie de una partícula de momento $p$ es $h/p$. A temperatura $T$ el momento típico viene de $\\frac{p^2}{2m} \\sim k_BT$, y promediar la gaussiana de Maxwell entrega (con la π exacta que sale de esa integral):\n\n$$\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_BT}} = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}.$$',
          },
          {
            title: 'Paso 2 · Estimación numérica 1: helio líquido (~3 K)',
            text:
              'Para el $^4$He ($m = 6.6\\times10^{-27}$ kg) a $T \\approx 3$ K: $\\lambda_T \\approx 0.5$ nm — comparable a la separación interatómica del líquido ($d = n^{-1/3} \\approx 0.4$ nm), así que $n\\lambda_T^3$ es de orden 2–3: el helio líquido es un gas cuántico DEGENERADO a pocos kelvin — la razón física de su superfluido. (El gas ideal predeciría $T_c \\approx 3$ K; las interacciones reales bajan la transición al λ-point de 2.17 K: la estimación es de orden, no exacta.)',
          },
          {
            title: 'Paso 3 · Estimación numérica 2: rubidio ultr frío (100 nK)',
            text:
              'Para átomos de Rb ($m \\approx 1.4\\times10^{-25}$ kg) a $T = 100$ nK: $\\lambda_T \\approx 0.6\\;\\mu\\text{m}$. Con las densidades de los gases atómicos ($n \\sim 10^{14}\\,\\mathrm{cm}^{-3}$, o sea $d = n^{-1/3} \\approx 0.2\\;\\mu\\text{m}$):\n\n$$n\\lambda_T^3 \\sim 20 \\;\\gg\\; 2.612$$\n\n— régimen condensado. La lección de las dos estimaciones: la condición NO exige frío absoluto — exige λ_T comparable al espaciamiento, y se logra igual con partículas ligeras y densas (He) que con pesadas y frías (Rb).',
          },
          {
            title: 'Paso 4 · La derivación de la condición: nλ³ = g_{3/2}(z) ≤ ζ(3/2)',
            text:
              'La ecuación de partículas del gas de Bose (Nota 29) es $\\frac{N}{V} = \\frac{g_{3/2}(z)}{\\lambda^3}$, válida para los estados excitados. Como $z \\le 1$ (Problema 6) y $g_{3/2}$ es monótona creciente en $z$, la derecha tiene TECHO:\n\n$$n\\lambda^3 = g_{3/2}(z) \\le g_{3/2}(1) = \\zeta(3/2) = 2.612.$$',
          },
          {
            title: 'Paso 5 · La frontera: la igualdad define T_c',
            text:
              'Si pides acomodar TODO el gas en estados excitados, la desigualdad debe poder cumplirse; la frontera es la igualdad, que define $T_c$:\n\n$$n\\lambda_T^3 \\gtrsim \\zeta(3/2) \\qquad\\Longleftrightarrow\\qquad T \\lesssim T_c = \\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}.$$',
          },
          {
            title: 'Paso 6 · La lectura física: solapamiento de ondas de materia',
            text:
              'La condición $n\\lambda_T^3 \\gtrsim 2.612$ dice que hay más de ~2.6 partículas por volumen térmico $\\lambda_T^3$ — es decir, el espaciamiento medio $d = n^{-1/3}$ es MENOR que $\\lambda_T$: las ondas de materia de partículas vecinas se SOLAPAN. Cuando las ondas se tocan, «partícula A aquí, partícula B allá» deja de tener sentido: la indistinguibilidad deja de ser un tecnicismo y se vuelve la física dominante. El documento lo dice exactamente: «this corresponds approximately to overlap of neighboring matter waves». (El 2.612 es el recuento fino del umbral: orden uno en estimación de salón, exacto en examen.)',
          },
        ],
        result: '\\lambda_T = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}} \\;\\Rightarrow\\; \\text{BEC cuando } n\\lambda_T^3 \\gtrsim \\zeta(3/2) = 2.612 \\;\\left(d = n^{-1/3} \\lesssim \\lambda_T\\right)',
      },
    ],
    keyFormulas: [
      { label: 'La longitud de onda térmica', latex: '\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_BT}} = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}', note: 'El tamaño cuántico de cada partícula a temperatura T.' },
      { label: 'La condición de BEC', latex: 'n\\lambda_T^3 \\gtrsim \\zeta(3/2) = 2.612', note: 'La forma λ_T del criterio — el examen puede pedirla en cualquiera de sus dos formas.' },
      { label: 'La forma equivalente', latex: 'T_c = \\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}', note: 'La misma frontera, leída como temperatura.' },
    ],
    tongNote:
      'La λ de Tong es exactamente esta λ_T, y el curso la usa como vara de medir en TODOS los contextos: el régimen clásico es $n\\lambda^3 \\ll 1$ (huellas separadas), la frontera cuántica es $n\\lambda^3 \\sim 1$, y el BEC es $n\\lambda^3 \\ge \\zeta(3/2)$. En el lenguaje del curso, λ³ es «el volumen térmico»: el número que cuenta cuántas partículas lo comparten (Notas 29–30).',
    commonMistakes: [
      'Escribir la condición con 1 en vez de 2.612: «nλ³ ≳ 1» es la estimación de orden de magnitud; el techo exacto de los excitados es ζ(3/2) = 2.612 — el examen puede pedir ambas.',
      'Olvidar la π de λ_T (usar h/√(2mk_BT) sin el 2π): ese factor sale del promedio maxwelliano; sin él, la T_c queda mal por un factor ~2.',
      'Confundir la condición con «λ_T grande»: manda el PRODUCTO nλ_T³ — se llega igual con λ mediana y n enorme (helio líquido) que con λ enorme y n mínima (rubidio).',
    ],
    selfTest: [
      {
        q: '¿De dónde sale el 2.612 de la condición y por qué no es 1?',
        a: 'Del techo de g_{3/2}(z) en z = 1: los estados excitados de un gas 3D alojan hasta ζ(3/2) = 2.612 partículas por volumen térmico. El 1 es la estimación de salón; el 2.612 es la cuenta exacta.',
      },
      {
        q: '¿Por qué el helio condensa a kelvins y el rubidio necesita nanokelvin?',
        a: 'Por masa y densidad: λ_T ∝ (mT)^{−1/2}, así que el helio (ligero, denso) ya tiene nλ³ ~ 2.6 a pocos kelvin, mientras que el Rb (pesado, diluido) necesita λ_T de micras — temperaturas de nanokelvin.',
      },
    ],
    examTips: [
      'El examen puede pedir la condición en CUALQUIERA de sus dos formas — nλ³ ≳ 2.612 o T ≤ T_c — y espera el paso de una a la otra en una línea. Ensaya el Paso 5 completo.',
      'La «estimación» del enunciado pide números: ten dos anclas (He: ~0.5 nm a 3 K; Rb: ~0.6 µm a 100 nK) junto al espaciamiento n^{−1/3}.',
    ],
    links: [
      { label: 'Nota 29 · El gas de Bose', lessonId: 'sm-29' },
      { label: 'Nota 30 · BEC y T_c', lessonId: 'sm-30' },
    ],
  },
]

export const STUDY6_SET: SmProblemSet = {
  id: 'study6',
  kind: 'study',
  label: 'Study Problems # 6',
  title: 'El índice de estudio del profesor — gases cuánticos al nivel Tong + Greiner',
  subtitle: '10 preguntas cortas sobre el gas de Fermi y el gas de Bose: μ(0) = E_F, el escalón de Fermi, la densidad de estados, PV = (2/3)U, la ζ(3/2), el porqué de μ ≤ 0, la fracción de condensado, el T → 0, la diferencia física entre presión de degeneración y condensación, y la condición nλ³ ≳ 2.612.',
  source: 'Set elaborado bajo la dirección del Prof. Eduardo V. Ludena «with the help of Copilot» (declarado en el propio documento), al nivel de Tong (2012) y Greiner–Neise–Stöcker. Sus respuestas son de una línea — aquí se desarrollan completas.',
  coverage: 'Notas 22, 25–27, 29–30',
  examWeight: 2,
  note: 'El documento más «oficial» de los tres sets: su lista de 10 temas ES un índice de estudio priorizado por el propio profesor. La condición nλ³ ≳ 2.612 es la forma alternativa del criterio de BEC que el examen puede pedir en cualquiera de sus dos formas.',
  problems: STUDY6_PROBLEMS,
}
