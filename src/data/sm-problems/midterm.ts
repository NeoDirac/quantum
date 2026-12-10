// ════════════════════════════════════════════════════════════════════════════
// SET «Midterm sem2-2025» — el examen REAL del profesor, resuelto y comentado.
// ════════════════════════════════════════════════════════════════════════════
// Documento fuente: «SP Midterm Daniela López.pdf» (5 págs., sem2-2025,
// recibido 7-10-2025) — el ÚNICO examen real del Prof. Eduardo V. Ludena que
// existe en el banco, resuelto a mano por la estudiante Daniela López
// (transcripción TRANS-LF-MIDTERM.md; análisis EVAL_MIDTERM.md).
//
// Formato del examen: 4 preguntas × 5 puntos, 90 minutos — dos de
// termodinámica clásica (bloques en contacto, Gibbs–Helmholtz) y dos de
// entropía estadística (Sackur–Tetrode, conteo micro/macro). Las soluciones
// de la estudiante están verificadas contra el enunciado; aquí cada pregunta
// se re-deriva con la resolución didáctica completa, y los DOS resbalones
// documentados se corrigen en la propia resolución (tono constructivo, y
// además como «errores comunes» para que nadie los repita):
//   · P4(c): respondió 1/8 (por microestado) cuando la pregunta — con
//     «macrostate» subrayado — pedía la probabilidad de cada MACROestado
//     (Ω/8 = 1/8, 3/8, 3/8, 1/8).
//   · P3(b): la derivación solo produce N ln V — el factor 1/N! (Gibbs)
//     entra «de memoria» en el recuadro final de Sackur–Tetrode. Aquí el
//     hueco se cierra: el 1/N! sale de la indistinguibilidad, y su Stirling
//     fabrica el −N ln N y el +N del resultado.
//   (+ desliz numérico menor en P2: «2×(−49.11)» donde el dato es −46.11;
//    el −92.22 final sí es el correcto.)

import type { SmProblemSet, SmSolvedProblem } from './types'

export const MIDTERM_PROBLEMS: SmSolvedProblem[] = [
  // ── P1 · Dos bloques: espontaneidad, reversibilidad y trabajo ─────────────
  {
    id: 'midterm-1',
    number: 1,
    title: 'Dos bloques a 400 K y 298 K: espontaneidad, reversibilidad y trabajo',
    tagline: 'La pregunta de termodinámica clásica: con ΔE=0 el contacto directo termina en la media aritmética (349 K) con ΔS>0; el acople reversible termina en la geométrica (345.3 K) y entrega un trabajo de 7.49·C julios.',
    difficulty: 2,
    topics: ['Termodinámica clásica', 'Entropía', 'Espontaneidad', 'Proceso reversible', 'Trabajo extraíble'],
    statement:
      'Consider two identical blocks 1 and 2 which are initially at temperatures $T_1 = 400$ K and $T_2 = 298$ K, respectively.\n\n**(a)** Calculate the final temperature $T_f$ attained when they are brought together and reach equilibrium, and show that this process of thermal equilibration is spontaneous by calculating the change of entropy for this process, showing that $\\Delta S > 0$, with $\\Delta E = 0$.\n\n**(b)** Calculate the final temperature $T_f$ when they are brought together in a reversible fashion where $\\Delta S = 0$ with $\\Delta E = 0$.\n\n**(c)** What is the work done in the reversible process?',
    parts: [
      {
        id: 'midterm-1-a',
        label: '(a)',
        prompt: 'Calculate the final temperature T_f attained when they are brought together and reach equilibrium, and show that this process of thermal equilibration is spontaneous by calculating the change of entropy for this process, showing that ΔS > 0, with ΔE = 0.',
        asks: 'La temperatura final del contacto directo (349 K) y la demostración — con el número desarrollado — de que ΔS > 0: el certificado de espontaneidad.',
        approach:
          'ΔE = 0 fija la media aritmética; luego ΔS se calcula bloque a bloque integrando C dT/T por un camino reversible (S es función de estado). El argumento del logaritmo, 349²/119200, se desarrolla numéricamente y resulta mayor que 1.',
        steps: [
          {
            title: 'Paso 1 · El montaje: dos bloques idénticos de capacidad C',
            text:
              'El par de bloques está aislado del exterior — eso dice la condición $\\Delta E = 0$: la energía total se conserva y nada entra ni sale. Los bloques son idénticos, así que cada uno tiene la misma capacidad calorífica $C$, con cambios de energía interna $\\Delta U = C\\,\\Delta T$. **El examen nunca dice cuánto vale $C$** — y es deliberado: el $C$ se cancela en las temperaturas y el trabajo queda expresado en múltiplos de $C$.',
          },
          {
            title: 'Paso 2 · Conservación de la energía: la media aritmética',
            text:
              'La energía inicial del par es $C\\,T_1 + C\\,T_2$; la final, con ambos bloques a la temperatura común $T_f$, es $2\\,C\\,T_f$. Imponer $\\Delta E = 0$:\n\n$$C\\,T_1 + C\\,T_2 = 2\\,C\\,T_f \\;\\;\\Rightarrow\\;\\; T_f = \\frac{T_1+T_2}{2} = \\frac{400+298}{2} = 349\\ \\text{K}$$\n\nEl $C$ se cancela solo — por eso no hacía falta conocerlo. La temperatura final del contacto directo es la **media aritmética** de las dos iniciales.',
          },
          {
            title: 'Paso 3 · La entropía se calcula por un camino reversible',
            text:
              'El proceso de (a) es irreversible — el calor cruza una diferencia finita de temperatura — y no hay un $Q/T$ directo que calcular. Pero $S$ es **función de estado**: su cambio depende solo de los estados extremos, así que se computa por cualquier camino conveniente. El estándar: llevar cada bloque de $T_i$ a $T_f$ con un acople reversible e infinitesimalmente lento (una serie de baños a temperaturas intermedias), para el cual $dS = C\\,dT/T$:\n\n$$\\Delta S_{\\text{bloque}} = \\int_{T_i}^{T_f} C\\,\\frac{dT}{T} = C\\ln\\frac{T_f}{T_i}$$\n\nProceso irreversible, cálculo reversible: ese desacople es EL truco estándar de la entropía.',
          },
          {
            title: 'Paso 4 · Sumar los dos bloques',
            text:
              'Cada bloque aporta su logaritmo, y el total se junta en uno solo:\n\n$$\\Delta S = C\\ln\\frac{T_f}{T_1} + C\\ln\\frac{T_f}{T_2} = C\\ln\\frac{T_f^2}{T_1\\,T_2} = C\\ln\\frac{349^2}{400\\times 298}$$\n\nEl bloque caliente pierde entropía ($T_f < T_1$: su logaritmo es negativo) y el frío gana la suya positiva — quién gana lo decide el argumento total del logaritmo.',
          },
          {
            title: 'Paso 5 · Desarrollar el número: por qué el logaritmo es positivo',
            text:
              'Aquí se cobra el «show that» del enunciado, con la aritmética visible:\n\n$$349^2 = 121801, \\qquad 400\\times 298 = 119200, \\qquad \\frac{121801}{119200} \\approx 1.0218 > 1$$\n\nUn logaritmo de argumento mayor que uno es positivo:\n\n$$\\Delta S = C\\ln(1.0218) \\approx 0.0216\\,C > 0$$\n\nLa equilibración térmica del par aislado AUMENTA la entropía — es espontánea, que es lo que había que demostrar. (El manuscrito del examen comprime este paso en un «$C\\times(0.02) > 0$»: el número está; el argumento $121801/119200$ escrito explícito es lo que convence a un corrector.)',
          },
          {
            title: 'Paso 6 · La garantía general: la desigualdad de las medias',
            text:
              'Y no es casualidad de estos datos. Como $T_f$ es la media aritmética, el argumento del logaritmo es $\\frac{(T_1+T_2)^2}{4\\,T_1T_2}$, y la desigualdad aritmético-geométrica garantiza $\\left(\\frac{T_1+T_2}{2}\\right)^2 \\ge T_1T_2$ siempre, con igualdad solo si $T_1 = T_2$. Es decir: **cualquier** par de bloques a temperaturas distintas, puestos en contacto dentro de un sistema aislado, produce $\\Delta S \\ge 0$ — la forma de Clausius de la segunda ley. Los números $121801 > 119200$ son esa desigualdad con los datos del examen.',
          },
        ],
        result: 'T_f = \\frac{T_1+T_2}{2} = 349\\ \\text{K}, \\qquad \\Delta S = C\\ln\\frac{121801}{119200} \\approx 0.0216\\,C > 0 \\;\\Rightarrow\\; \\text{espontáneo}',
      },
      {
        id: 'midterm-1-b',
        label: '(b)',
        prompt: 'Calculate the final temperature T_f when they are brought together in a reversible fashion where ΔS = 0 with ΔE = 0.',
        asks: 'La temperatura final del acople reversible: la media geométrica √(T₁T₂) = 345.3 K — distinta de la del literal (a).',
        approach:
          'Ahora hay DOS condiciones (ΔE = 0 y ΔS = 0): la misma fórmula del ΔS del literal (a) se iguala a cero, los logaritmos se cancelan y queda T_f² = T₁T₂. La imagen física: una máquina de Carnot intercalada entre los bloques.',
        steps: [
          {
            title: 'Paso 1 · Qué cambia respecto del literal (a): dos condiciones',
            text:
              'En (a) el proceso era el real: aislado ($\\Delta E = 0$) e irreversible, y la espontaneidad se certificó con $\\Delta S > 0$. En (b) el proceso es DISTINTO: reversible, y la reversibilidad de un sistema aislado exige $\\Delta S = 0$. Dos condiciones en vez de una — y por eso la temperatura final también va a ser otra. Responder otra vez 349 K es la trampa clásica de esta pregunta.',
          },
          {
            title: 'Paso 2 · Imponer ΔS = 0 y despejar',
            text:
              'Se usa la MISMA fórmula del cambio de entropía del literal (a) — cambian los extremos, no la herramienta:\n\n$$C\\ln\\frac{T_f}{T_1} + C\\ln\\frac{T_f}{T_2} = 0 \\;\\Rightarrow\\; \\ln\\frac{T_f^2}{T_1\\,T_2} = 0 \\;\\Rightarrow\\; \\frac{T_f^2}{T_1T_2} = e^0 = 1$$\n\nEs decir, $T_f^2 = T_1T_2$: la condición de entropía nula no iguala energías — iguala LOGARITMOS.',
          },
          {
            title: 'Paso 3 · La máquina que lo hace: un Carnot entre los bloques',
            text:
              '¿Qué dispositivo físico acopla dos bloques con $\\Delta S = 0$? El manuscrito del examen lo bautiza justo: «reversible (carnot)». Se intercala una máquina de Carnot entre los bloques mientras sus temperaturas se acercan: en cada ciclo toma calor del bloque caliente, entrega parte al frío y exporta el resto como trabajo. La condición de reversibilidad es el balance de entropía nulo en cada paso — la ecuación diferencial que el propio manuscrito escribe:\n\n$$\\frac{dT_C}{T_C} = -\\frac{dT_H}{T_H}$$\n\nIntegrada desde las temperaturas iniciales hasta la común: $\\ln\\frac{T_f}{T_2} = -\\ln\\frac{T_f}{T_1}$ — exactamente la ecuación del Paso 2. La máquina de Carnot ES el proceso del literal (b).',
          },
          {
            title: 'Paso 4 · El número: la media geométrica',
            text:
              '$$T_f = \\sqrt{T_1T_2} = \\sqrt{400\\times 298} = \\sqrt{119200} \\approx 345.3\\ \\text{K}$$\n\nLa temperatura final del proceso reversible es la **media geométrica** de las iniciales — un objeto matemático distinto de la aritmética del literal (a).',
          },
          {
            title: 'Paso 5 · Leer el resultado: geométrica < aritmética, y eso es física',
            text:
              'La desigualdad de las medias garantiza $\\sqrt{T_1T_2} \\le \\frac{T_1+T_2}{2}$: 345.3 K < 349 K. El proceso reversible termina MÁS FRÍO que el irreversible — y no es un defecto: al exportar trabajo (literal (c)), el par de bloques entrega energía hacia afuera y su estado final tiene menos energía interna. La entropía del universo no cambió ($\\Delta S = 0$); la energía que sobró salió en forma ordenada.',
          },
        ],
        result: 'T_f = \\sqrt{T_1T_2} = \\sqrt{119200} \\approx 345.3\\ \\text{K} \\quad (\\text{media geométrica})',
      },
      {
        id: 'midterm-1-c',
        label: '(c)',
        prompt: 'What is the work done in the reversible process?',
        asks: 'El trabajo extraído en el proceso reversible: W = C(T₁+T₂−2√(T₁T₂)) ≈ 7.49·C J — la energía que en el literal (a) se quedó dentro como calor degradado.',
        approach:
          'Primera ley para el par de bloques: con Q = 0, la energía que falta en el estado final reversible (más frío) solo pudo salir como trabajo. Se resta la energía interna final de la inicial y el trabajo aparece solo.',
        steps: [
          {
            title: 'Paso 1 · El balance de energía del proceso reversible',
            text:
              'El par de bloques sigue sin intercambiar calor con el exterior ($Q = 0$), pero ahora entrega trabajo: la primera ley para el par es $\\Delta E = Q - W = -W$, es decir\n\n$$W = -\\Delta U = U_i - U_f$$\n\ncon $W$ el trabajo EXTRAÍDO del par (positivo cuando el sistema nos entrega energía). Todo lo que hay que hacer es comparar la energía interna del estado final reversible con la inicial.',
          },
          {
            title: 'Paso 2 · Las dos energías',
            text:
              'La inicial es la de siempre: $U_i = C(T_1+T_2) = 698\\,C$. La final usa la temperatura del literal (b): $U_f = 2\\,C\\sqrt{T_1T_2} = 2\\,C\\times 345.25 = 690.51\\,C$.',
          },
          {
            title: 'Paso 3 · El trabajo',
            text:
              '$$W = C\\left(T_1 + T_2 - 2\\sqrt{T_1T_2}\\right) = C\\,(698 - 690.51) \\approx 7.49\\,C\\ \\text{J}$$\n\nUnos $7.5\\,C$ julios extraíbles. (El recuadro manuscrito del examen lee $7.48\\,C$ J — el mismo cálculo con el intermedio redondeado a 345.26; con $\\sqrt{119200} = 345.25$ salen $7.49\\,C$. A la precisión del examen: $7.5\\,C$.)',
          },
          {
            title: 'Paso 4 · La desigualdad de las medias, ahora como teorema del trabajo',
            text:
              'La misma desigualdad del literal (a) garantiza que este trabajo nunca es negativo:\n\n$$W = 2C\\left(\\frac{T_1+T_2}{2} - \\sqrt{T_1T_2}\\right) \\ge 0$$\n\ncon igualdad solo si $T_1 = T_2$. La lectura física: una diferencia de temperaturas es un activo energético convertible en trabajo; sin diferencia, no hay nada que extraer — el argumento de Carnot de que un solo baño térmico no rinde trabajo.',
          },
          {
            title: 'Paso 5 · La lectura que une los tres literales',
            text:
              'En el literal (a), esos mismos $\\approx 7.5\\,C$ julios NO salieron: se quedaron dentro del par, degradados como calor en el estado final a 349 K — y esa degradación es exactamente el $\\Delta S > 0$ que certificó la espontaneidad. En los literales (b) y (c), el camino reversible los exporta ordenadamente como trabajo, termina más frío (345.3 K) y no genera entropía. **El trabajo del proceso reversible es el trabajo que la irreversibilidad deja perdido** — el examen cobra las dos caras del balance en (a) y (c).',
          },
        ],
        result: 'W = C\\left(T_1 + T_2 - 2\\sqrt{T_1T_2}\\right) = C\\,(698 - 690.51) \\approx 7.49\\,C\\ \\text{J} \\approx 7.5\\,C\\ \\text{J}',
      },
    ],
    keyFormulas: [
      { label: 'El ΔS de dos cuerpos que se equilibran', latex: '\\Delta S = C\\ln\\frac{T_f}{T_1} + C\\ln\\frac{T_f}{T_2} = C\\ln\\frac{T_f^2}{T_1T_2}', note: 'Entropía de estado: el cambio del proceso irreversible se calcula integrando C dT/T por un camino reversible.' },
      { label: 'Las dos temperaturas finales', latex: 'T_f^{\\text{irr}} = \\frac{T_1+T_2}{2} = 349\\ \\text{K}, \\qquad T_f^{\\text{rev}} = \\sqrt{T_1T_2} \\approx 345.3\\ \\text{K}', note: 'Aritmética para el contacto directo (ΔE=0); geométrica para el reversible (ΔE=0 y además ΔS=0).' },
      { label: 'El trabajo del reversible', latex: 'W = C\\left(T_1+T_2-2\\sqrt{T_1T_2}\\right) \\ge 0', note: 'La desigualdad de las medias como teorema del trabajo extraíble — cero solo si T₁ = T₂.' },
    ],
    examTips: [
      'El formato del profesor es fijo: 4 preguntas × 5 puntos en 90 minutos — esta es la pregunta de termodinámica clásica del bloque U1 y rinde en unos 20 min si las tres fórmulas firma (el ΔS, las dos $T_f$, el $W$) ya están en la hoja de repaso.',
      'Los datos se eligen para dar números limpios: 349 K, 345.3 K, $\\approx 7.5\\,C$ — el profesor evalúa la aritmética DESARROLLADA y con unidades ($349^2 = 121801$), no solo el resultado final.',
      'El verbo del enunciado es «show»: en (a) hay que demostrar la espontaneidad con el número ($\\Delta S \\approx 0.0216\\,C > 0$) o con la desigualdad de las medias — escribir «espontáneo porque es irreversible» sin desarrollo no muestra nada.',
      'Etiqueta cada temperatura final con su condición ($\\Delta E = 0$ frente a $\\Delta E = 0$ y $\\Delta S = 0$): el par (a)/(b) es una trampa de lectura tan clásica como la propia pregunta.',
    ],
    commonMistakes: [
      'Responder la misma $T_f$ en (a) y en (b): son procesos distintos — el contacto directo solo exige $\\Delta E = 0$ (media aritmética); el reversible añade $\\Delta S = 0$ (media geométrica). 349 K y 345.3 K son DOS respuestas.',
      'Calcular $\\Delta S$ con el calor del proceso irreversible real en vez de integrar $C\\,dT/T$ por un camino reversible — $S$ es función de estado y el camino de CÁLCULO es libre; el del proceso real no es calculable así.',
      'El signo del trabajo en (c): $W = -\\Delta U$ del PAR de bloques. El sistema pierde energía interna ($U_f < U_i$) y el trabajo extraído sale positivo; escribir $W = \\Delta U$ entrega $-7.49\\,C$ y delata la convención al revés.',
      'Dejar el «show that $\\Delta S > 0$» sin número: mostrar es desarrollar $349^2 = 121801 > 119200$ — o citar la desigualdad aritmético-geométrica, que lo garantiza para cualquier par de temperaturas distintas.',
    ],
    selfTest: [
      {
        q: '¿Por qué el proceso reversible termina MÁS FRÍO (345.3 K) que el irreversible (349 K)? ¿A dónde fue la diferencia de energía?',
        a: 'Porque el reversible exporta trabajo mientras iguala las temperaturas: el par de bloques termina con menos energía interna ($690.51\\,C$ frente a $698\\,C$). La diferencia — $7.49\\,C$ — es exactamente el trabajo del literal (c).',
      },
      {
        q: '¿Qué garantiza que $\\Delta S > 0$ en (a) para CUALQUIER par de temperaturas distintas, sin calcular nada?',
        a: 'La desigualdad aritmético-geométrica: $\\left(\\frac{T_1+T_2}{2}\\right)^2 \\ge T_1T_2$, con igualdad solo si $T_1 = T_2$. Como $T_f$ es la aritmética, el argumento del logaritmo es $\\ge 1$ siempre — la equilibración de un par aislado jamás baja la entropía.',
      },
      {
        q: 'En (b), ¿por qué la condición $\\Delta E = 0$ ya no basta para fijar $T_f$?',
        a: 'Porque ya se gastó en (a) y solo produce la media aritmética. La reversibilidad aporta la SEGUNDA condición ($\\Delta S = 0$), que actúa sobre los logaritmos y selecciona la media geométrica. Dos condiciones distintas, dos literales, dos temperaturas distintas.',
      },
    ],
    links: [
      { label: 'Nota 13 · Microestados y entropía: por qué S crece al equilibrarse', lessonId: 'sm-13' },
      { label: 'Nota 14 · El pico del macroestado: el equilibrio como reparto más probable', lessonId: 'sm-14' },
    ],
  },

  // ── P2 · Gibbs–Helmholtz: el amoníaco a 700 K ─────────────────────────────
  {
    id: 'midterm-2',
    number: 2,
    title: 'Gibbs–Helmholtz: el ΔG° de la síntesis del amoníaco a 700 K',
    tagline: 'La pregunta de termodinámica química: integrar ∂(ΔG/T)/∂T = −ΔH/T² con ΔH° constante para llevar el ΔG°_r de −32.90 kJ (298 K) a +47.1 kJ (700 K) — la reacción exotérmica deja de ser espontánea.',
    difficulty: 2,
    topics: ['Gibbs–Helmholtz', 'Energía libre de Gibbs', 'Termodinámica química', 'Reacción exotérmica'],
    statement:
      'Consider the following chemical reaction\n\n$$\\mathrm{N_2(g) + 3\\,H_2(g) \\rightarrow 2\\,NH_3(g)}$$\n\nAt 298 K and 1 atm the standard Gibbs free energy of formation is $\\Delta G^\\circ_f[\\mathrm{NH_3(g)}] = -16.45$ kJ/mol and the standard enthalpy of formation is $\\Delta H^\\circ_f[\\mathrm{NH_3(g)}] = -46.11$ kJ/mol.\n\n**(a)** Using the Gibbs–Helmholtz equation\n\n$$\\left(\\frac{\\partial(\\Delta G/T)}{\\partial T}\\right)_p = -\\frac{\\Delta H}{T^2}$$\n\ncalculate $\\Delta G^\\circ_r$ for the chemical reaction given above at 700 K and 1 atm. (Hint: integrate the Gibbs–Helmholtz equation.)',
    parts: [
      {
        id: 'midterm-2-a',
        label: '(a)',
        prompt: 'Using the Gibbs–Helmholtz equation (∂(ΔG/T)/∂T)_p = −ΔH/T², calculate ΔG°_r for the chemical reaction given above at 700 K and 1 atm. (Hint: integrate the Gibbs–Helmholtz equation.)',
        asks: 'El ΔG°_r de la reacción N₂ + 3H₂ → 2NH₃ a 700 K: ≈ +47.1 kJ — la reacción espontánea a 298 K deja de serlo a 700 K.',
        approach:
          'Tres movimientos: (1) pasar los datos de formación (por mol de NH₃) a valores de reacción con la estequiometría (×2); (2) integrar Gibbs–Helmholtz entre 298 K y 700 K con ΔH°_r constante; (3) despejar ΔG°_r(700) con la aritmética completa y con unidades — el tipo de cálculo que este profesor evalúa línea a línea.',
        steps: [
          {
            title: 'Paso 1 · Los datos: formación por mol vs reacción con estequiometría',
            text:
              'Los valores del enunciado son de FORMACIÓN: por mol de NH₃ producido desde los elementos en su estado estándar ($\\mathrm{N_2}$ y $\\mathrm{H_2}$ puros, que por definición aportan $\\Delta G^\\circ_f = \\Delta H^\\circ_f = 0$). La reacción tal como está escrita produce 2 mol de NH₃, así que los valores de REACCIÓN llevan el factor 2 de la estequiometría:\n\n$$\\Delta G^\\circ_r(298) = 2\\times(-16.45) = -32.90\\ \\text{kJ}, \\qquad \\Delta H^\\circ_r(298) = 2\\times(-46.11) = -92.22\\ \\text{kJ}$$\n\n(Nota del banco: el manuscrito del examen real escribe «$2\\times(-49.11)$» — un desliz de copia del dato, que es $-46.11$. El $-92.22$ que escribe después SÍ es el correcto, y es el que sigue esta resolución: el control es que $2\\times 46.11 = 92.22$.)',
          },
          {
            title: 'Paso 2 · La hipótesis que hace integrable la ecuación: ΔH°_r constante',
            text:
              'Entre 298 K y 700 K el $\\Delta H^\\circ_r$ depende de la temperatura a través de las capacidades caloríficas de los gases ($\\Delta C_p$) — pero el enunciado no las da, y su hint de «integrar la ecuación» tal cual señala la hipótesis de trabajo estándar: $\\Delta H^\\circ_r$ constante en todo el tramo. (Es equivalente a tomar también $\\Delta S^\\circ_r$ constante — el control del Paso 6 lo explota.)',
          },
          {
            title: 'Paso 3 · Integrar Gibbs–Helmholtz entre 298 K y 700 K',
            text:
              'La ecuación es una derivada exacta lista para integrar: $d(\\Delta G/T) = -\\Delta H^\\circ\\,T^{-2}\\,dT$. Integrando de $T_1 = 298$ K a $T_2 = 700$ K — con la primitiva $\\int T^{-2}\\,dT = -1/T$, cuyo menos se combina con el de la ecuación:\n\n$$\\frac{\\Delta G^\\circ(T_2)}{T_2} - \\frac{\\Delta G^\\circ(T_1)}{T_1} = \\Delta H^\\circ\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$\n\nEsta es la forma integrada que el hint pedía. Ahora se sustituye por el lado de los datos.',
          },
          {
            title: 'Paso 4 · Sustituir: primero los inversos, luego los kJ',
            text:
              'El orden que mantiene las unidades visibles línea a línea:\n\n$$\\frac{1}{700} - \\frac{1}{298} = 0.001429 - 0.003356 = -0.001927\\ \\text{K}^{-1}$$\n\n$$\\Delta H^\\circ_r\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right) = (-92.22\\ \\text{kJ})\\times(-0.001927\\ \\text{K}^{-1}) = +0.1777\\ \\frac{\\text{kJ}}{\\text{K}}$$\n\n$$\\frac{\\Delta G^\\circ_r(298)}{298} = \\frac{-32.90\\ \\text{kJ}}{298\\ \\text{K}} = -0.1104\\ \\frac{\\text{kJ}}{\\text{K}}$$\n\nLos dos menos del primer producto se cancelan — cuidado con perderlos: un solo signo mal voltea el resultado completo.',
          },
          {
            title: 'Paso 5 · Despejar ΔG°_r(700)',
            text:
              '$$\\frac{\\Delta G^\\circ_r(700)}{700} = 0.1777 - 0.1104 = 0.0673\\ \\frac{\\text{kJ}}{\\text{K}} \\;\\;\\Rightarrow\\;\\; \\Delta G^\\circ_r(700) = 700\\times 0.0673 \\approx +47.1\\ \\text{kJ}$$\n\n(El manuscrito del examen llega al mismo $47.12$ kJ — la aritmética completa de arriba es la versión que conviene escribir en el examen: cada línea con su número y su unidad.)',
          },
          {
            title: 'Paso 6 · La lectura física: exotérmica con ΔS° negativa',
            text:
              'El signo se invirtió: de $-32.90$ kJ (espontánea a 298 K) a $+47.1$ kJ (no espontánea a 700 K). La razón está en la estequiometría de gases: 4 mol de reactivos se contraen a 2 mol de producto — el sistema pierde estados accesibles y $\\Delta S^\\circ_r < 0$. El control cuantitativo, que además valida la hipótesis del Paso 2:\n\n$$\\Delta S^\\circ_r = \\frac{\\Delta H^\\circ_r - \\Delta G^\\circ_r}{T} = \\frac{-92.22+32.90}{298} = -0.199\\ \\frac{\\text{kJ}}{\\text{K}}, \\qquad \\Delta G^\\circ(700) \\underset{\\text{control}}{=} -92.22 - 700\\times(-0.199) = +47.1\\ \\text{kJ}$$\n\nLa misma respuesta por el camino $\\Delta G = \\Delta H - T\\Delta S$: dos rutas, un número — la hipótesis de constantes es consistente y el resultado queda blindado.',
          },
        ],
        result: '\\Delta G^\\circ_r(700\\ \\text{K}) = 700\\left[\\Delta H^\\circ_r\\left(\\frac{1}{700}-\\frac{1}{298}\\right) + \\frac{\\Delta G^\\circ_r(298)}{298}\\right] \\approx +47.1\\ \\text{kJ} \\quad (> 0:\\ \\text{ya no espontánea})',
      },
    ],
    keyFormulas: [
      { label: 'La ecuación de Gibbs–Helmholtz', latex: '\\left(\\frac{\\partial(\\Delta G/T)}{\\partial T}\\right)_p = -\\frac{\\Delta H}{T^2}', note: 'Cómo se mueve ΔG con T a presión fija — la ecuación que el enunciado entrega.' },
      { label: 'La forma integrada (con ΔH constante)', latex: '\\frac{\\Delta G(T_2)}{T_2} - \\frac{\\Delta G(T_1)}{T_1} = \\Delta H\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)', note: 'El hint del enunciado: integrar entre 298 K y 700 K con ΔH°_r constante.' },
      { label: 'Estequiometría de los datos de formación', latex: '\\Delta G^\\circ_r(298) = 2(-16.45) = -32.90\\ \\text{kJ}, \\qquad \\Delta H^\\circ_r(298) = 2(-46.11) = -92.22\\ \\text{kJ}', note: 'Los datos son por mol de NH₃; la reacción produce 2 — y los elementos valen cero.' },
      { label: 'El control de coherencia', latex: '\\Delta S^\\circ_r = \\frac{\\Delta H^\\circ_r - \\Delta G^\\circ_r}{T} = -0.199\\ \\text{kJ/K} \\;\\Rightarrow\\; \\Delta G^\\circ(700) = \\Delta H^\\circ - T\\,\\Delta S^\\circ = +47.1\\ \\text{kJ}', note: '4 mol de gas → 2: ΔS° negativa, y el −TΔS° crece con T hasta dominar.' },
    ],
    examTips: [
      'El formato del profesor: 4 × 5 puntos, 90 min — esta es la pregunta de termodinámica QUÍMICA del bloque U1: el perfil físico-químico de su propio libro (Ludeña, 1982) aparece literal en el examen.',
      'El cálculo con unidades es parte de la nota: el profesor elige datos que dan números limpios (−32.90, −92.22, +47.1) y espera ver la aritmética línea a línea — 1/700 = 0.001429 K⁻¹, con su unidad.',
      'Cuando el enunciado trae hint («integrate the Gibbs–Helmholtz equation»), el hint ES la instrucción de qué puntúa: la integral con sus límites y la primitiva visible.',
      'Copia los datos con una pasada de control antes de sustituir (el −46.11 que en el manuscrito real llegó a ser −49.11): el resultado final −92.22 es el detector natural del dato mal copiado.',
    ],
    commonMistakes: [
      'El desliz documentado del examen real: copiar «−49.11» donde el dato es −46.11. El −92.22 final del manuscrito sí es el correcto (2×46.11) — en cálculo con datos reales, el resultado sirve de control del dato copiado.',
      'Olvidar el ×2 de la estequiometría: −16.45 kJ/mol es el ΔG° de formación de UN mol de NH₃; el ΔG°_r de la reacción es −32.90 kJ. Usar el dato crudo entrega la mitad de todo.',
      'Perder los signos en la integral: ∫T⁻²dT = −1/T trae un segundo menos — el producto de los dos signos es el que deja (1/T₂ − 1/T₁). Repetir la primitiva en la hoja es más barato que cazar un signo perdido.',
      'Quedarse en el número sin la lectura: +47.1 kJ pide la conclusión «a 700 K ya no es espontánea» y su causa (ΔS°_r < 0 por la contracción de moles de gas) — el verbo del examen es show/justify también aquí.',
    ],
    selfTest: [
      {
        q: '¿Por qué el ΔG°_r de ESTA reacción crece con la temperatura hasta volverse positivo?',
        a: 'Porque ΔS°_r < 0: la reacción contrae 4 mol de gas a 2, el sistema pierde estados accesibles. En ΔG° = ΔH° − TΔS°, el término −TΔS° es positivo y crece linealmente con T; a 700 K supera los 92.22 kJ del ΔH° negativo.',
      },
      {
        q: '¿Qué asume exactamente la integración, y cómo se valida a posteriori?',
        a: 'Que ΔH°_r es constante entre 298 K y 700 K (no hay datos de C_p) — lo que equivale a ΔS°_r constante. Validación: recalcular por ΔG° = ΔH° − TΔS° con ΔS° = −0.199 kJ/K da el mismo +47.1 kJ: dos rutas independientes, mismo número.',
      },
      {
        q: '¿A qué temperatura se anula el ΔG°_r (la frontera de espontaneidad)?',
        a: 'En $T = \\Delta H^\\circ_r/\\Delta S^\\circ_r = (-92.22)/(-0.199) \\approx 463$ K (≈ 190 °C): debajo, espontánea; encima, no — por eso la síntesis industrial del amoníaco es un compromiso de temperatura.',
      },
    ],
    links: [
      { label: 'Nota 18a · McQuarrie 17: la termodinámica desde la función de partición', lessonId: 'sm-18a' },
      { label: 'Nota 15 · Sackur–Tetrode: por qué 4 mol → 2 mol baja la entropía', lessonId: 'sm-15' },
    ],
  },

  // ── P3 · Del cascarón ω(E,V,N) a Sackur–Tetrode ───────────────────────────
  {
    id: 'midterm-3',
    number: 3,
    title: 'Del cascarón ω(E,V,N) a Sackur–Tetrode: la entropía del gas ideal',
    tagline: 'La derivación larga del examen: justificar S = k ln Ω (aditividad → logaritmo) y ensamblar la entropía del gas ideal desde el volumen de la N-esfera — aquí con el 1/N! de Gibbs explicado desde el conteo, no encajado al final.',
    difficulty: 3,
    topics: ['Microcanónico', 'Entropía del gas ideal', 'Sackur–Tetrode', 'Función Gamma', 'Factor de Gibbs'],
    statement:
      'The number of states contained in a volume with energy less than or equal to a given energy $E$ is given by $\\omega(E,V,N)$, which is defined by\n\n$$\\omega(E,V,N) = \\int_{H(q_\\nu, P_\\nu) \\le E} d^{3N}q\\; d^{3N}p$$\n\nFor an ideal gas (a gas formed by non-interacting particles which only have kinetic energy),\n\n$$\\omega(E,V,N) = \\frac{\\pi^{3N/2}\\, R^{3N}\\, V^N}{\\tfrac{3N}{2}\\; \\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}, \\qquad R = (2mE)^{1/2}$$\n\nThe number of microstates having an energy between $E$ and $E + \\Delta E$ can be related to the volume of the shell\n\n$$\\Delta\\omega = \\omega(E+\\Delta E) - \\omega(E)$$\n\nIn the limit when $\\Delta E \\to 0$, the volume of this shell becomes a surface defined by $\\sigma(E)$\n\n$$\\lim_{\\Delta E \\to 0} \\frac{\\Delta\\omega}{\\Delta E} = \\sigma(E) = \\frac{d\\omega}{dE}$$\n\nThis surface is proportional to the number of states with a given energy, defined by\n\n$$\\Omega = \\frac{\\sigma}{\\sigma_0}$$\n\n**(a)** Justify the choice of $\\Omega$ to define the entropy of a system as $S = k\\ln\\Omega$.\n\n**(b)** From the definition of $\\omega(E,V,N)$ given above for an ideal gas, obtain the expression for the entropy of an ideal gas. Use the approximation $\\ln\\Gamma(n) = n\\ln n - n$.',
    parts: [
      {
        id: 'midterm-3-a',
        label: '(a)',
        prompt: 'Justify the choice of Ω to define the entropy of a system as S = k ln Ω.',
        asks: 'La justificación conceptual (por palabras, con fórmulas de apoyo): por qué Ω y no otra medida, por qué LOGARITMO y por qué la k de Boltzmann — el tipo de pregunta que este profesor califica como «justify».',
        approach:
          'Empaquetar las tres propiedades que la termodinámica exige de la entropía (creciente en los microestados, aditiva para sistemas independientes, en unidades termodinámicas) y mostrar que el único objeto matemático que las cumple a la vez es k ln Ω.',
        steps: [
          {
            title: 'Paso 1 · Qué está contando Ω: los microestados del cascarón',
            text:
              'El sistema aislado a energía fija no visita toda la bola $\\omega(E)$ — visita el cascarón delgado entre $E$ y $E+\\delta E$, cuyo «volumen» de espacio de fases es la superficie $\\sigma(E) = d\\omega/dE$ (la derivada que el enunciado construye con el límite $\\Delta E \\to 0$). Dividir por la celda $\\sigma_0$ convierte esa medida continua en un CONTEO: $\\Omega = \\sigma/\\sigma_0$ es cuántos microestados hay en el cascarón — un número puro, adimensional, como debe ser para entrar después en un logaritmo.',
          },
          {
            title: 'Paso 2 · Primera exigencia: la entropía crece con los microestados',
            text:
              'La entropía mide el número de configuraciones microscópicas compatibles con lo que se sabe del sistema — el «desorden» en su sentido literal: cuántas maneras hay de realizar el macroestado observado. Cualquier candidato a entropía debe ser **creciente en $\\Omega$**: más microestados accesibles, más entropía. La lista de candidatos ya se achica a las funciones monótonas crecientes de $\\Omega$.',
          },
          {
            title: 'Paso 3 · La propiedad decisiva: aditividad — y el logaritmo es el único',
            text:
              'Ahora el filtro que decide. Para dos sistemas independientes A y B, un microestado del compuesto es (un microestado de A) Y (un microestado de B): los conteos se MULTIPLICAN, $\\Omega_{AB} = \\Omega_A\\,\\Omega_B$. Pero la entropía termodinámica es ADITIVA: juntar dos vasos de agua duplica la entropía, $S_{AB} = S_A + S_B$. La función que convierte productos en sumas es una sola:\n\n$$\\ln(\\Omega_A\\,\\Omega_B) = \\ln\\Omega_A + \\ln\\Omega_B$$\n\nConclusión: $S \\propto \\ln\\Omega$. Ninguna otra elección respeta la aditividad — esta línea es el corazón de la justificación (y es la que el manuscrito del examen escribe justa: la clave estaba).',
          },
          {
            title: 'Paso 4 · La constante de proporcionalidad: la k de Boltzmann',
            text:
              'Queda fijar el prefactor, y lo fija la Termodinámica: la pendiente $\\left(\\frac{\\partial S}{\\partial E}\\right)_{V,N} = \\frac{1}{T}$ debe reproducir temperaturas medidas. Ajustar la constante de proporcionalidad entre «conteos adimensionales» y «julios por kelvin» da $k = 1.38\\times10^{-23}$ J/K — la constante de Boltzmann, el precio de cambio de unidades entre la estadística y la termodinámica.',
          },
          {
            title: 'Paso 5 · El cierre: por qué ESTA definición es la buena',
            text:
              'Con $S = k\\ln\\Omega$ todo cierra a la vez: el equilibrio de un sistema aislado es el reparto que maximiza $\\Omega$ (dos subsistemas se igualan cuando $d\\ln\\Omega = 0$), la segunda ley («$S$ crece») se vuelve «el sistema deriva hacia donde hay más microestados», y en el límite $T\\to 0$ con $\\Omega\\to 1$ queda $S\\to 0$ (tercera ley). La elección no es una comodidad: es la ÚNICA compatible con la entropía que la termodinámica ya conocía.',
          },
        ],
        result: 'S = k\\,\\ln\\Omega \\qquad \\text{porque} \\qquad \\Omega_{AB} = \\Omega_A\\,\\Omega_B \\;\\Rightarrow\\; \\ln\\Omega_{AB} = \\ln\\Omega_A + \\ln\\Omega_B',
      },
      {
        id: 'midterm-3-b',
        label: '(b)',
        prompt: 'From the definition of ω(E,V,N) given above for an ideal gas, obtain the expression for the entropy of an ideal gas. Use the approximation ln Γ(n) = n ln n − n.',
        asks: 'La entropía del gas ideal en forma Sackur–Tetrode: S = Nk ln[(V/N)(4πmE/3N)^{3/2}] + (5/2)Nk — derivada completa, con el factor 1/N! de Gibbs incluido desde el conteo.',
        approach:
          'Cuatro etapas: (1) derivar el cascarón σ(E) = dω/dE (la derivada cancela el 3N/2); (2) armar el conteo Ω = σ/(N!·h^{3N}) — celda cuántica + indistinguibilidad; (3) tomar el logaritmo y aplicar la aproximación dada a la Γ y su gemela al N!; (4) agrupar términos de orden N: el −N ln N del 1/N! es el que fabrica el V/N del resultado final.',
        steps: [
          {
            title: 'Paso 1 · La derivada del cascarón: el 3N/2 se cancela solo',
            text:
              'Toda la dependencia energética de $\\omega$ vive en $R^{3N} = (2mE)^{3N/2}$, así que $\\frac{d\\omega}{dE} = \\frac{\\pi^{3N/2}V^N}{\\frac{3N}{2}\\Gamma(3N/2)}(2m)^{3N/2}\\cdot\\frac{3N}{2}\\,E^{\\frac{3N}{2}-1}$ — y el $\\frac{3N}{2}$ que trae la derivada cancela exactamente el del denominador:\n\n$$\\sigma(E) = \\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\frac{3N}{2}\\right)}\\,(2m)^{\\frac{3N}{2}}\\; V^N\\; E^{\\frac{3N}{2}-1}$$\n\nEs la cancelación más satisfactoria del problema: la derivada muerde un exponente (de $\\frac{3N}{2}$ a $\\frac{3N}{2}-1$) y deja la $\\Gamma$ limpia de prefactor.',
          },
          {
            title: 'Paso 2 · Del cascarón al conteo: la celda h^{3N} y el factor de Gibbs 1/N!',
            text:
              'El enunciado define $\\Omega = \\sigma/\\sigma_0$ y esconde en $\\sigma_0$ las dos piezas que convierten la medida en CONTEO. Primera: la celda cuántica $\\sigma_0 = h^{3N}$ — el espacio de fases se cuantifica en celdas de $h$ por grado de libertad (Nota 13, pág. 9); dividir por la celda hace del hipervolumen un número de microestados. Segunda: el **factor de Gibbs $1/N!$** por indistinguibilidad:\n\n$$\\Omega = \\frac{\\sigma(E)}{N!\\; h^{3N}}$$\n\n¿Por qué el $N!$? Porque la integral $\\omega$ recorre el espacio de fases ETIQUETADO: la configuración «partícula 1 en $(q_1,p_1)$ y partícula 2 en $(q_2,p_2)$» es un punto distinto de la que las tiene intercambiadas — pero para átomos idénticos ambas son EL MISMO estado físico. El conteo etiquetado infla $\\Omega$ por las $N!$ permutaciones de etiquetas, y dividir por $N!$ lo corrige. Este es exactamente el hueco consciente que la Nota 15 dejó abierto y que las Notas 18/19 cierran con el criterio $q^N/N!$ — y el que el manuscrito del examen real salta: su derivación produce solo $N\\ln V$ y el $V/N$ aparece encajado «de memoria» en el recuadro final. Aquí el hueco queda cerrado desde el conteo.',
          },
          {
            title: 'Paso 3 · El logaritmo, término a término',
            text:
              '$$\\frac{S}{k} = \\ln\\Omega = \\frac{3N}{2}\\ln\\pi + \\frac{3N}{2}\\ln(2m) + N\\ln V + \\left(\\frac{3N}{2}-1\\right)\\ln E - \\ln\\Gamma\\!\\left(\\frac{3N}{2}\\right) - \\ln N! - 3N\\ln h$$\n\nCada pieza de $\\sigma$ aporta su logaritmo, y las dos divisiones del Paso 2 aportan los dos restos ($\\ln N!$ y $3N\\ln h$). Todo lo que sigue es reorganizar esta suma con la aproximación del enunciado.',
          },
          {
            title: 'Paso 4 · La aproximación dada — y su gemela para el N!',
            text:
              'El enunciado regala $\\ln\\Gamma(n) \\approx n\\ln n - n$. Con $n = \\frac{3N}{2}$:\n\n$$\\ln\\Gamma\\!\\left(\\frac{3N}{2}\\right) \\approx \\frac{3N}{2}\\ln\\frac{3N}{2} - \\frac{3N}{2}$$\n\ny como $\\Gamma(N+1) = N!$, la MISMA fórmula con $n = N$ es el Stirling del factorial:\n\n$$\\ln N! \\approx N\\ln N - N$$\n\nDos sustituciones, una sola herramienta. (El $-\\ln E$ del exponente $\\frac{3N}{2}-1$ es de orden 1 frente a los términos de orden $N$, y se desprecia — el manuscrito del examen lo hace explícito con su «if $N \\gg 1$, $\\ln E$ is despreciable».)',
          },
          {
            title: 'Paso 5 · Agrupar: de dónde sale CADA término del resultado',
            text:
              'Los términos de energía se reúnen con el $-\\frac{3N}{2}\\ln\\frac{3N}{2}$ que trajo la $\\Gamma$ (multiplicando numerador y denominador por 2):\n\n$$\\frac{3N}{2}\\left[\\ln\\pi + \\ln(2m) + \\ln E - \\ln\\frac{3N}{2}\\right] = \\frac{3N}{2}\\,\\ln\\frac{4\\pi mE}{3N}$$\n\nLos de volumen, con el $-N\\ln N$ que trajo el $1/N!$:\n\n$$N\\ln V - N\\ln N = N\\ln\\frac{V}{N}$$\n\nLos lineales se suman: $+\\frac{3N}{2}$ (de la $\\Gamma$) $+\\,N$ (del $N!$) $= \\frac{5N}{2}$. Y el $-3N\\ln h$ de la celda entra al argumento como un $1/h^3$ por partícula — la forma adimensional completa es $\\frac{V}{N}\\left(\\frac{4\\pi mE}{3Nh^2}\\right)^{3/2}$, que el examen (como la Nota 15 con su $\\sigma_0$) trae implícita.',
          },
          {
            title: 'Paso 6 · El recuadro: Sackur–Tetrode, y su lectura',
            text:
              '$$S(E,V,N) = Nk\\,\\ln\\left[\\frac{V}{N}\\left(\\frac{4\\pi mE}{3N}\\right)^{\\frac{3}{2}}\\right] + \\frac{5}{2}\\,Nk$$\n\nLa lectura: $V$ y $E$ entran POR PARTÍCULA — la extensividad que la fórmula sin el $N!$ no podía dar; el $\\frac{3}{2}$ del interior es la dimensionalidad del espacio de momentos; y el $\\frac{5}{2} = \\frac{3}{2} + 1$ lleva la firma de las dos factoriales: $\\frac{3}{2}$ de la $\\Gamma$ de la esfera y $1$ del $+N$ del Stirling del $N!$. Con $E = \\frac{3}{2}NkT$ se reescribe en función de $T$ — la ecuación de Sackur–Tetrode de los libros, la que reproduce contra las tablas las entropías de los gases nobles. El recuadro del manuscrito del examen era exactamente este; la diferencia es que ahora cada término tiene su línea de origen.',
          },
        ],
        result: 'S = Nk\\,\\ln\\left[\\frac{V}{N}\\left(\\frac{4\\pi mE}{3N}\\right)^{\\frac{3}{2}}\\right] + \\frac{5}{2}Nk \\qquad (\\text{Sackur–Tetrode};\\ \\text{celda } h^3 \\text{ implícita})',
      },
    ],
    keyFormulas: [
      { label: 'El cascarón del gas ideal', latex: '\\sigma(E) = \\frac{d\\omega}{dE} = \\frac{\\pi^{3N/2}}{\\Gamma(3N/2)}(2m)^{3N/2}V^N E^{3N/2-1}', note: 'La derivada cancela el 3N/2 del prefactor de la N-esfera y muerde un exponente.' },
      { label: 'El conteo completo', latex: '\\Omega = \\frac{\\sigma(E)}{N!\\,h^{3N}}', note: 'Las dos piezas que el enunciado esconde en σ₀: la celda cuántica y el factor de Gibbs por indistinguibilidad.' },
      { label: 'Stirling (la que el examen regala — y su gemela)', latex: '\\ln\\Gamma(n) \\approx n\\ln n - n, \\qquad \\ln N! \\approx N\\ln N - N', note: 'Γ(N+1) = N!: la misma herramienta para las dos factoriales de Ω.' },
      { label: 'Sackur–Tetrode', latex: 'S = Nk\\ln\\left[\\frac{V}{N}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right] + \\frac{5}{2}Nk', note: 'V y E por partícula; el 5/2 = 3/2 (Γ de la esfera) + 1 (N! de Gibbs).' },
    ],
    examTips: [
      'Esta pregunta ES la cadena Nota 13 → 13p → 15 comprimida en 5 puntos: el profesor reusa sus propios desarrollos de clase — estudiar las notas es, literalmente, estudiar el examen.',
      'El literal (a) es de palabras y se califica como justificación: tres líneas ordenadas (monótona en Ω, aditiva → logaritmo, k fija unidades) valen más que media página de fórmulas — el manuscrito real lo resuelve así y funciona.',
      'La aproximación ln Γ(n) ≈ n ln n − n viene DADA: no hay que demostrarla, pero sí reconocer su gemela para el N! (Γ(N+1) = N!) — el que solo la aplica a la Γ termina sin el V/N del resultado.',
      'Para el final: la misma maquinaria (contar → derivar el cascarón → logaritmo con Stirling) reaparece en los gases cuánticos — lo que cambiará es la estadística del conteo, no la geometría.',
    ],
    commonMistakes: [
      'El resbalón documentado del examen real: derivar solo hasta N ln V y encajar el 1/N! «de memoria» en el recuadro final — el V/N del resultado no salía de ninguna línea de la derivación. Corrección: el 1/N! está en Ω desde el conteo (indistinguibilidad), y su Stirling fabrica el −N ln N y el +N.',
      'Olvidar la celda: sin dividir σ entre h^{3N} el «número de microestados» es una medida continua (infinitos puntos) y el logaritmo no tiene sentido — Ω debe quedar adimensional antes de entrar al ln.',
      'Mala mecánica en la derivada: el exponente baja de 3N/2 a 3N/2 − 1 y el 3N/2 que trae la derivada cancela el del prefactor — escribir σ sin verificar esa cancelación deja un prefactor roto que se arrastra hasta el recuadro.',
      'Despreciar de más: el −ln E y el −1 del exponente son de orden 1 (frente a N) y se van; pero N ln N es de orden N y JAMÁS se desprecia — es justamente el término que fabrica el V/N.',
    ],
    selfTest: [
      {
        q: '¿Qué se estaba contando de más sin el 1/N!, y por qué exactamente N! veces?',
        a: 'La integral ω recorre el espacio de fases etiquetado: permutar las etiquetas de las N partículas da otro punto del espacio pero el MISMO estado físico (átomos idénticos). Como hay N! permutaciones de etiquetas, cada estado físico quedó contado ~N! veces — dividir por N! lo corrige (el criterio q^N/N! de las Notas 18/19).',
      },
      {
        q: '¿De qué línea exacta de la derivación sale el V/N del resultado? ¿Y el 5/2?',
        a: 'El V/N sale de N ln V − N ln N: el segundo término es el Stirling del 1/N!. El 5/2 = 3/2 + 1: el 3/2 es el término lineal de la Γ de la esfera de momentos; el 1, el +N del Stirling del N!.',
      },
      {
        q: '¿Por qué Ω = σ/σ₀ y no Ω = ω/σ₀ — qué mide cada objeto?',
        a: 'ω(E) cuenta todo lo que está por debajo de E, pero un sistema a energía fija solo visita el cascarón [E, E+δE], cuya área es σ(E) = dω/dE. Ω es el conteo de ESE cascarón (dividido por la celda σ₀): la bola entera es la historia acumulada, el cascarón es el presente microcanónico.',
      },
    ],
    links: [
      { label: 'Nota 13 · S = k ln Ω: el porqué del logaritmo', lessonId: 'sm-13' },
      { label: 'Nota 13p · La N-esfera y el volumen ω(E,V,N)', lessonId: 'sm-13p' },
      { label: 'Nota 15 · La entropía del gas ideal (la misma derivación, con el hueco del N!)', lessonId: 'sm-15' },
      { label: 'Nota 19 · Distinguibles vs idénticos: el criterio q^N/N!', lessonId: 'sm-19' },
    ],
  },

  // ── P4 · Tres partículas distinguibles en dos niveles ────────────────────
  {
    id: 'midterm-4',
    number: 4,
    title: 'Tres partículas distinguibles en dos niveles: la tabla del examen',
    tagline: 'La pregunta de conteo: 8 microestados, 4 macroestados con Ω = 1, 3, 3, 1 — y la probabilidad de cada MACROestado (Ω/8), que es donde el examen escondió la trampa micro/macro.',
    difficulty: 1,
    topics: ['Conteo de microestados', 'Macroestado vs microestado', 'Distribución binomial', 'Equiprobabilidad'],
    statement:
      'Consider a system having 3 distinguishable particles and 2 energy levels $\\varepsilon_1$ and $\\varepsilon_2$.\n\n**(a)** Indicate how many microstates can be generated.\n\n**(b)** Make a table for the distribution of these particles in the energy states and indicate the macrostates formed and how many microstates correspond to each macrostate.\n\n**(c)** Indicate the probability of each **macrostate**.',
    parts: [
      {
        id: 'midterm-4-a',
        label: '(a)',
        prompt: 'Indicate how many microstates can be generated.',
        asks: 'El total de microestados del sistema: 2³ = 8 — y la regla general r^N que lo produce.',
        approach:
          'Un microestado especifica quién (A, B, C) está en qué nivel (ε₁, ε₂): cada partícula distinguible elige independientemente, y las elecciones independientes se multiplican.',
        steps: [
          {
            title: 'Paso 1 · Qué es un microestado aquí',
            text:
              'Las partículas son distinguibles — tienen etiquetas: A, B, C. Un **microestado** es la especificación completa: QUÉ partícula está en QUÉ nivel. «A y B en $\\varepsilon_1$, C en $\\varepsilon_2$» es un microestado; «A y C en $\\varepsilon_1$, B en $\\varepsilon_2$» es otro, distinto — las etiquetas importan.',
          },
          {
            title: 'Paso 2 · Las elecciones independientes se multiplican',
            text:
              'Cada partícula tiene 2 opciones ($\\varepsilon_1$ o $\\varepsilon_2$) y las tres elecciones son independientes entre sí — el conteo de producto da\n\n$$2\\times 2\\times 2 = 2^3 = 8\\ \\text{microestados}$$\n\nEn general, $N$ partículas distinguibles en $r$ niveles generan $r^N$ microestados: con 4 partículas y 2 niveles (la tabla de la Nota 14 en clase), $2^4 = 16$.',
          },
          {
            title: 'Paso 3 · El control que anticipa la tabla',
            text:
              'Los 8 se pueden anticipar ya agrupados: las tres en $\\varepsilon_1$ (1 manera), exactamente dos en $\\varepsilon_1$ (3 maneras: cuál queda fuera), exactamente una (3) y ninguna (1). $1+3+3+1 = 8$ ✓ — esa descomposición ES la tabla del literal (b), vista desde aquí.',
          },
        ],
        result: '2^3 = 8\\ \\text{microestados} \\qquad (r^N \\text{ en general})',
      },
      {
        id: 'midterm-4-b',
        label: '(b)',
        prompt: 'Make a table for the distribution of these particles in the energy states and indicate the macrostates formed and how many microstates correspond to each macrostate.',
        asks: 'La tabla: 4 macroestados (3,0), (2,1), (1,2), (0,3) con Ω = 1, 3, 3, 1 — contados con el multinomio 3!/(n₁!n₂!) y verificados contra el control 8.',
        approach:
          'El macroestado es la pareja de ocupaciones (n₁,n₂) — solo cuántos hay en cada nivel, sin quién. Son 4, y sus microestados se cuentan con el binomio 3!/(n₁!n₂!): la fila 1, 3, 3, 1 del triángulo de Pascal.',
        steps: [
          {
            title: 'Paso 1 · Qué es un macroestado: ocupaciones sin etiquetas',
            text:
              'Un **macroestado** ignora quién está dónde y retiene solo CUÁNTOS hay en cada nivel: la distribución $(n_1, n_2)$ con $n_1 + n_2 = 3$. Sus soluciones no negativas son 4:\n\n$$(3,0), \\qquad (2,1), \\qquad (1,2), \\qquad (0,3)$$\n\nOjo: (2,1) y (1,2) son macroestados DISTINTOS — intercambiar los niveles cambia la distribución; sus $\\Omega$ coinciden (3 y 3) por la simetría de la tabla, pero no son el mismo estado.',
          },
          {
            title: 'Paso 2 · Contar los microestados de cada macroestado: el multinomio',
            text:
              '¿De cuántas maneras las etiquetas realizan el reparto $(n_1, n_2)$? El conteo de la Nota 14 (su ec. (1), recuadrada en clase):\n\n$$\\Omega(n_1, n_2) = \\frac{3!}{n_1!\\; n_2!}$$\n\nLa lógica: ordenar las 3 etiquetas ($3!$ maneras) y descontar las permutaciones internas de cada nivel ($n_1!$ y $n_2!$) — las que, mirando solo ocupaciones, no se notan. Para (2,1): $\\frac{3!}{2!\\,1!} = 3$ — las tres maneras de elegir qué partícula queda sola en $\\varepsilon_2$.',
          },
          {
            title: 'Paso 3 · La tabla',
            text:
              '$$\\begin{array}{lccc}\\hline\\text{macroestado} & \\text{en } \\varepsilon_1 & \\text{en } \\varepsilon_2 & \\Omega \\\\\\hline(3,0) & \\{A,B,C\\} & \\{\\,\\} & 1 \\\\ (2,1) & \\{A,B\\},\\,\\{A,C\\},\\,\\{B,C\\} & \\{C\\},\\,\\{B\\},\\,\\{A\\} & 3 \\\\ (1,2) & \\{A\\},\\,\\{B\\},\\,\\{C\\} & \\{B,C\\},\\,\\{A,C\\},\\,\\{A,B\\} & 3 \\\\ (0,3) & \\{\\,\\} & \\{A,B,C\\} & 1 \\\\\\hline\\end{array}$$\n\nCada fila es un macroestado; cada pareja llave-por-llave, uno de sus microestados. Es exactamente la tabla 4×2 de la Nota 14 (4 partículas, 16 microestados, $\\Omega = 1, 4, 6, 4, 1$) con $N = 3$ en lugar de $N = 4$: el profesor reusó su ejemplo de clase cambiando el número de partículas.',
          },
          {
            title: 'Paso 4 · El control: la suma devuelve los 8',
            text:
              '$$1 + 3 + 3 + 1 = 8 = 2^3 \\;\\;\\checkmark$$\n\nCada microestado quedó contado exactamente una vez. La verificación fila a fila es la disciplina del propio profesor en la Nota 14 (pág. 4, con las factoriales expandidas) — y el mejor seguro contra un conteo mal hecho.',
          },
          {
            title: 'Paso 5 · La fila del binomio',
            text:
              'Los $\\Omega$ de la tabla son la fila $N = 3$ del triángulo de Pascal: $\\binom{3}{0}, \\binom{3}{1}, \\binom{3}{2}, \\binom{3}{3} = 1, 3, 3, 1$. Con la lectura de monedas: $\\Omega(n_1) = \\binom{3}{n_1}$ cuenta de cuántas maneras 3 partículas dejan $n_1$ en el nivel $\\varepsilon_1$ — la puerta al binomio de la Nota 14p.',
          },
        ],
        result: '(3,0),\\ (2,1),\\ (1,2),\\ (0,3): \\qquad \\Omega = 1,\\ 3,\\ 3,\\ 1 = \\binom{3}{n_1} \\qquad (\\text{control: } 1+3+3+1 = 8 = 2^3)',
      },
      {
        id: 'midterm-4-c',
        label: '(c)',
        prompt: 'Indicate the probability of each macrostate.',
        asks: 'La probabilidad de cada MACROestado: P = Ω/8 = 1/8, 3/8, 3/8, 1/8 — NO 1/8 para todos (1/8 es la de cada microestado).',
        approach:
          'Primero la hipótesis (los 8 microestados equiprobables: 1/8 cada uno), después la agrupación: un macroestado es un evento que reúne a sus Ω microestados, y su probabilidad es la suma — Ω/8. El control: las cuatro suman 1.',
        steps: [
          {
            title: 'Paso 1 · La hipótesis: microestados equiprobables',
            text:
              'El sistema está aislado y no hay nada que distinga un microestado de otro: la hipótesis microcanónica de la Nota 13 asigna a cada uno el mismo peso. Con 8 microestados totales:\n\n$$P(\\text{cada microestado}) = \\frac{1}{8}$$\n\n(Esta es la línea que el manuscrito del examen real escribe como respuesta — y es CIERTA, pero responde a la pregunta de los microestados; la del enunciado, con «macrostate» subrayado, pide un paso más.)',
          },
          {
            title: 'Paso 2 · Un macroestado es un EVENTO: reúne microestados',
            text:
              'El macroestado $(2,1)$ no es un microestado: es el conjunto de los TRES microestados que lo realizan ($\\{A,B|C\\}$, $\\{A,C|B\\}$, $\\{B,C|A\\}$). La probabilidad de un evento es la suma de las probabilidades de sus casos:\n\n$$P(n_1, n_2) = \\frac{\\Omega(n_1, n_2)}{2^3}$$\n\nLa ec. (2) de la Nota 14: $P_J = \\Omega_J/r^N$ — el $\\Omega$ de la tabla del literal (b) pasa de conteo a peso.',
          },
          {
            title: 'Paso 3 · Los cuatro números',
            text:
              '$$P(3,0) = \\frac{1}{8}, \\qquad P(2,1) = \\frac{3}{8}, \\qquad P(1,2) = \\frac{3}{8}, \\qquad P(0,3) = \\frac{1}{8}$$\n\nLos repartos desbalanceados de las puntas pesan poco; los equilibrados del centro dominan. Con $N = 3$ apenas se insinúa, pero es el mismo mecanismo que con $N \\sim 10^{23}$ convierte el pico en una aguja (el «maximum macrostate = equilibrium» de la Nota 14).',
          },
          {
            title: 'Paso 4 · El control que detecta el error',
            text:
              'Las cuatro probabilidades suman $\\frac{1+3+3+1}{8} = \\frac{8}{8} = 1$ ✓ — los cuatro macroestados reparten todo el espacio muestral. Este control es el que delata el resbalón del examen real: si cada macroestado pesara $\\frac{1}{8}$ (la respuesta de microestados), las cuatro sumarían $\\frac{4}{8} = \\frac{1}{2} \\ne 1$ — probabilidad perdida. La palabra del enunciado era «macrostate», subrayada: cuatro letras de diferencia entre micro y macro, un factor $\\Omega$ de diferencia en la respuesta — y aquí, un punto entero del examen.',
          },
          {
            title: 'Paso 5 · La lectura binomial (el puente a la Nota 14p)',
            text:
              'Con $p = \\frac{1}{2}$ (cada partícula «lanza una moneda» al elegir nivel), la tabla es la binomial $P(n_1) = \\binom{3}{n_1}\\left(\\frac{1}{2}\\right)^3$ — la misma familia que en la Nota 14p produce las medias $\\bar{n}_1 = pN$ y las fluctuaciones $\\sigma^2 = Npq$. El sistema de juguete del examen es la puerta de entrada exacta al formalismo de distribuciones del curso.',
          },
        ],
        result: 'P(3,0) = \\frac{1}{8}, \\quad P(2,1) = \\frac{3}{8}, \\quad P(1,2) = \\frac{3}{8}, \\quad P(0,3) = \\frac{1}{8}, \\qquad P_J = \\frac{\\Omega_J}{2^3}',
      },
    ],
    keyFormulas: [
      { label: 'El total de microestados', latex: 'r^N = 2^3 = 8', note: 'Partículas distinguibles, elecciones independientes: el conteo se multiplica.' },
      { label: 'El conteo de cada macroestado', latex: '\\Omega(n_1,n_2) = \\frac{N!}{n_1!\\,n_2!} = \\binom{N}{n_1}', note: 'La ec. (1) de la Nota 14: ordenaciones de etiquetas divididas por las permutaciones internas de cada nivel.' },
      { label: 'La probabilidad del macroestado', latex: 'P_J = \\frac{\\Omega_J}{r^N} = \\frac{\\Omega_J}{2^3}', note: 'La ec. (2) de la Nota 14: el evento reúne sus Ω_J microestados equiprobables.' },
      { label: 'El control de la tabla', latex: '\\sum_J \\Omega_J = r^N, \\qquad \\sum_J P_J = 1', note: '1+3+3+1 = 8: cada microestado contado una vez, toda la probabilidad repartida.' },
    ],
    examTips: [
      'La tabla de la Nota 14 con 4 partículas es EL ejemplo de clase: el profesor reusa sus propios ejemplos cambiando N — la P4 del examen es esa tabla con 3 partículas. Estudiar la nota ES tener esta pregunta resuelta de antemano.',
      'El enunciado subrayó «macrostate»: leer el sustantivo de la pregunta (micro vs macro) decide la fórmula (1/r^N frente a Ω/r^N) — cuatro letras de diferencia, un punto entero del examen real.',
      'El control suma-1 es el seguro más barato del conteo: las probabilidades de todos los macroestados deben sumar exactamente 1 (y los Ω, exactamente r^N) — dos segundos que habrían detectado el resbalón documentado.',
      'Formato: esta es la pregunta «fácil» de los 4 × 5 puntos — unos 10 min si la tabla sale fluida; el tiempo que sobra se invierte en la derivación larga (la P3).',
    ],
    commonMistakes: [
      'El resbalón documentado del examen real: responder «1/8» (la probabilidad de cada MICROestado) cuando la pregunta — subrayada — pedía la de cada MACROestado (Ω/8). El control lo delata: cuatro respuestas de 1/8 suman 1/2, no 1. La respuesta de microestados es cierta… para otra pregunta.',
      'Construir la tabla como si (2,1) y (1,2) fueran el mismo macroestado «con los niveles intercambiados»: son distribuciones distintas con Ω igual (3) — son cuatro macroestados, no tres.',
      'Confundir macroestado con microestado al listar: el macroestado es solo la pareja (n₁, n₂) — si la tabla presenta los 8 microestados como si fueran macroestados, el conteo Ω queda sin sentido.',
      'Saltarse la verificación 1+3+3+1 = 8: sin el control, un conteo mal hecho (por ejemplo, Ω(2,1) = 2) pasa inadvertido — el profesor verifica fila a fila en la Nota 14 y el examen espera lo mismo.',
    ],
    selfTest: [
      {
        q: '¿Por qué la probabilidad 1/8 de cada microestado NO responde el literal (c)?',
        a: 'Porque (c) pregunta por macroestados: el evento «(2,1)» reúne tres microestados ({A,B|C}, {A,C|B}, {B,C|A}) y su probabilidad es 3 × 1/8 = 3/8. La del microestado es la materia prima; la del macroestado, la suma de sus miembros.',
      },
      {
        q: 'La misma pregunta con 4 partículas (la tabla de la Nota 14): ¿qué cambia?',
        a: '16 microestados; macroestados (4,0), (3,1), (2,2), (1,3), (0,4) con Ω = 1, 4, 6, 4, 1 (fila N = 4 de Pascal); probabilidades Ω/16. El examen reusó el ejemplo de clase cambiando N — dominar una tabla es dominar la otra.',
      },
      {
        q: '¿Qué hipótesis física sostiene que todos los microestados pesen 1/8?',
        a: 'La equiprobabilidad microcanónica (Nota 13): un sistema aislado sin información que favorezca un microestado sobre otro. Es la hipótesis de la que la Nota 14 hereda P_J = Ω_J/r^N — y la que S = k ln Ω convierte en predicción termodinámica.',
      },
    ],
    links: [
      { label: 'Nota 14 · La tabla 4×2: microestados, macroestados y el conteo Ω', lessonId: 'sm-14' },
      { label: 'Nota 14p · El binomio: medias, fluctuaciones y el 1/√N', lessonId: 'sm-14p' },
      { label: 'Nota 13 · La equiprobabilidad de los microestados', lessonId: 'sm-13' },
    ],
  },
]

export const MIDTERM_SET: SmProblemSet = {
  id: 'midterm',
  kind: 'exam',
  label: 'Midterm · sem2-2025',
  title: 'El examen real del semestre anterior — resuelto y comentado',
  subtitle: 'El único examen real del profesor en el banco: 4 preguntas × 5 puntos en 90 minutos — dos de termodinámica clásica y dos de entropía estadística, resueltas y comentadas paso a paso.',
  source: 'Examen real del Prof. Eduardo V. Ludena (edición sem2-2025, recibido 7-10-2025), resuelto a mano por la estudiante Daniela López. Aquí cada pregunta se re-deriva con resolución didáctica completa, corrigiendo los dos resbalones documentados en el análisis del banco.',
  coverage: 'U1–U2 del sílabo (el midterm corta en el tema 17; el final cortará en el 33)',
  examWeight: 2,
  note: 'Formato fijo del profesor: 4 × 5 puntos, 90 min, una pregunta por gran bloque, datos numéricos elegidos para dar resultados limpios. La P4 ES la tabla de la Nota 14 con 3 partículas; la P3 es la cadena 13→15 comprimida — estudiar las notas ES estudiar el examen.',
  problems: MIDTERM_PROBLEMS,
}
