// ════════════════════════════════════════════════════════════════════════════
// SIMULACRO DE EXAMEN FINAL · SIM 1 — «Fundamentos: microestados y entropía»
// ════════════════════════════════════════════════════════════════════════════
// Alcance: Notas 13, 13p, 13pp, 14, 14p y 15 (U2 completa): espacio de fases,
// conteo de microestados, S = k ln Ω, combinatoria de distribuciones y la
// entropía del gas ideal (Sackur–Tetrode).
//
// P1 · Dos niveles: tabla, media y fluctuaciones (Notas 13–14 + 14p)
// P2 · Cadena de Cavalieri: ω → σ → Ω → ecuación de estado (13, 13p, 13pp, 15)
// P3 · Entropía de Gibbs de una distribución y maximización (Nota 14)
// P4 · Factor 1/N! de Gibbs: extensividad, paradoja y Sackur–Tetrode (15)
//
// Preguntas NUEVAS, calibradas con el estilo documentado del profesor
// (EVAL_STYLE/EVAL_MIDTERM: derivación canónica «show that», conteo tocable,
// una estimación numérica realista, justificación conceptual). El solucionario
// desarrolla cada paso sin saltos y sella cada literal con los 7 bloques.
// ════════════════════════════════════════════════════════════════════════════

import type { SmMockExam } from './types'

export const SIM_1: SmMockExam = {
  id: 'sim-1',
  label: 'Simulacro 1 · Fundamentos',
  subtitle: 'Microestados y entropía: del espacio de fases a la fórmula de Sackur–Tetrode',
  scope:
    'Unidad 2 completa · Notas 13, 13p, 13pp, 14, 14p y 15 · espacio de fases, conteo de microestados, S = k ln Ω, combinatoria de distribuciones y entropía estadística del gas ideal',
  focus: [
    'Conteo de microestados y macroestados: tablas, fórmula multinomial y probabilidad (Notas 13, 14 y 14p).',
    'Cadena de Cavalieri: volumen de la N-esfera, función Γ y el número de microestados del gas ideal (Notas 13p, 13pp y 15).',
    'El puente S = k ln Ω hacia las variables termodinámicas: 1/T, P y la ecuación de estado (Notas 13 y 15).',
    'Entropía de Gibbs de una distribución, aproximación de Stirling y maximización con restricciones (Notas 14 y 14p).',
    'Extensividad, factor 1/N! de Gibbs y fórmula de Sackur–Tetrode con evaluación numérica real (Notas 15 y 19).',
  ],
  suggestedMinutes: 90,
  points: 20,
  instructions: [
    'Cuatro problemas por 5 puntos cada uno, para un total de 20 puntos en 90 minutos (los tiempos por problema son solo sugeridos).',
    'Muestre el procedimiento completo: se evalúa la ruta (qué se cuenta, qué hipótesis se usan, qué aproximación se declara), no la fórmula final.',
    'Se aceptan respuestas en función de las constantes dadas (k, h, N_A, R, masas, temperaturas), siempre que las sumas e integrales queden reducidas.',
    'Toda aproximación (Stirling, desprecio de términos subextensivos) debe declararse junto con su condición de validez.',
    'Los literales están encadenados: cada uno entrega resultados que los siguientes reutilizan; si no resuelve uno, puede usar su resultado para continuar.',
    'Responda con tinta y deje la revisión final para el cierre: verifique las sumas de control (normalización, extensividad, límites).',
  ],
  problems: [
    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 1 · Conteo y fluctuaciones en un sistema de dos niveles
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p1',
      number: 1,
      points: 5,
      themeLabel: 'Microestados y macroestados',
      title: 'Un sistema de dos niveles: conteo, media y fluctuaciones',
      statement:
        'Un sistema aislado está formado por $N=5$ partículas distinguibles, etiquetadas $A,B,C,D,E$. Cada partícula puede ocupar dos niveles de energía, $\\varepsilon_1=0$ y $\\varepsilon_2=\\varepsilon>0$. Por el postulado de equiprobabilidad, cada microestado del sistema es a priori igual de probable. Un macroestado queda especificado por las ocupaciones $(n_1,n_2)$, con $n_1+n_2=5$; la energía de un microestado del macroestado $(n_1,n_2)$ es $E=n_2\\,\\varepsilon$.',
      minutes: 20,
      literals: [
        {
          id: 'a',
          prompt:
            'Determine el número total de microestados del sistema y construya la tabla de macroestados: para cada valor $n_2=0,\\ldots,5$ indique el número de microestados $\\Omega(n_2)$, la fórmula que lo produce y la probabilidad $P(n_2)$. Verifique con una suma de control que la tabla reproduce el total de microestados e identifique el (o los) macroestado(s) más probable(s).',
          expected:
            '$N_{ms}=2^{5}=32$; $\\Omega(n_2)=\\binom{5}{n_2}=1,5,10,10,5,1$ con $P(n_2)=\\Omega(n_2)/32$; máximo doble en $n_2=2$ y $n_2=3$',
          criteria: [
            'La tabla se construye con la fórmula multinomial Ω = 5!/(n₁!n₂!) (o el coeficiente binomial), no enumerando microestados a mano.',
            'La suma de control da 32: Σ Ω(n₂) = 2⁵, y las probabilidades suman 1.',
            'Las probabilidades se expresan como fracción del total de microestados, P = Ω/2⁵.',
            'Se identifica el empate de los macroestados más probables (Ω = 10 en n₂ = 2 y n₂ = 3), no un único máximo.',
            'El texto distingue con claridad microestado (asignación etiquetada completa) de macroestado (ocupaciones).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'Producir la tabla completa de macroestados con su número de microestados y su probabilidad: el conteo tocable con el que la Nota 14 abre todo el bloque de entropía estadística.',
            },
            {
              kind: 'knowledge',
              text: 'La tabla 4 partículas × 2 niveles de la Nota 14; la fórmula multinomial $\\Omega=N!/(n_1!\\cdots n_r!)$ para el número de microestados de un macroestado; el postulado de equiprobabilidad de la Nota 13 y la probabilidad de un macroestado como fracción de microestados.',
            },
            {
              kind: 'approach',
              text: 'Contar primero el total (cada partícula elige entre 2 niveles). Luego, para cada $n_2$, contar cuántas asignaciones etiquetadas producen esa ocupación con la multinomial. Cerrar con las dos sumas de control y leer el máximo de la tabla.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El total de microestados.** Un microestado es una asignación completa: cada una de las 5 partículas etiquetadas está en $\\varepsilon_1$ o en $\\varepsilon_2$. La partícula $A$ tiene 2 opciones, la $B$ otras 2, y así sucesivamente; como las elecciones son independientes, el número de asignaciones es el producto\n$$N_{ms}=2\\times2\\times2\\times2\\times2=2^{5}=32.$$\n**Paso 2 — Qué especifica un macroestado.** Un macroestado solo registra cuántas partículas hay en cada nivel: la pareja $(n_1,n_2)$ con $n_1+n_2=5$. Los macroestados posibles son los seis valores $n_2=0,1,\\ldots,5$. Dos microestados distintos (por ejemplo, $A$ arriba y $B$ abajo, contra $A$ abajo y $B$ arriba) pertenecen al mismo macroestado: esa es toda la diferencia entre micro y macro.\n**Paso 3 — Cuántos microestados tiene cada macroestado.** Fijado $n_2$, hay que elegir cuáles de las 5 etiquetas caen en el nivel superior: es el problema de repartir 5 objetos distinguibles en dos grupos de $n_2$ y $5-n_2$, cuya solución es la multinomial de la Nota 14:\n$$\\Omega(n_2)=\\frac{5!}{n_2!\\,(5-n_2)!}=\\binom{5}{n_2}.$$\nControl con un caso: para $n_2=2$, $\\Omega=5!/(2!\\,3!)=120/12=10$.\n**Paso 4 — La tabla.** Evaluando la fórmula para cada $n_2$:\n$$\\Omega(n_2)=1,\\ 5,\\ 10,\\ 10,\\ 5,\\ 1$$\n(es la fila 5 del triángulo de Pascal: cada partícula aporta un factor binomial, igual que cada paso del paseo aleatorio de la Nota 14p).\n**Paso 5 — Probabilidades.** Por equiprobabilidad, cada microestado pesa $1/32$, así que la probabilidad de un macroestado es su fracción de microestados, $P(n_2)=\\Omega(n_2)/2^{5}$:\n$$P(n_2)=\\frac{1}{32},\\ \\frac{5}{32},\\ \\frac{10}{32},\\ \\frac{10}{32},\\ \\frac{5}{32},\\ \\frac{1}{32}.$$\n**Paso 6 — Sumas de control.** $\\sum_{n_2}\\Omega(n_2)=1+5+10+10+5+1=32=N_{ms}$, y $\\sum P(n_2)=1$. La primera no es casual: es el teorema del binomio $(1+1)^{5}=\\sum_{n_2}\\binom{5}{n_2}$, que garantiza la suma para cualquier $N$.\n**Paso 7 — El más probable.** El máximo es doble: $(n_1,n_2)=(3,2)$ y $(2,3)$, ambos con $\\Omega=10$ y $P=10/32\\approx0.31$. El empate no es casual: los dos niveles son a priori equiprobables, de modo que la tabla es simétrica bajo $n_2\\leftrightarrow5-n_2$ y el máximo se sienta en el centro.',
            },
            {
              kind: 'justification',
              text: 'La multinomial cuenta asignaciones etiquetadas: ordenar las 5 etiquetas ($5!$ formas) y dividir entre las permutaciones internas de cada grupo ($n_2!$ y $(5-n_2)!$), que no producen microestados nuevos. La equiprobabilidad de microestados es el postulado de la Nota 13, aplicado aquí a priori, antes de que aparezca temperatura alguna (la ponderación de Boltzmann llega en el problema 3). La suma de control es el teorema del binomio: para cualquier $N$, $\\sum_{n}\\binom{N}{n}=2^{N}$, de modo que una tabla con suma distinta de $2^{N}$ contiene un error de conteo.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,N_{ms}=2^{5}=32,\\qquad\\Omega(n_2)=\\binom{5}{n_2}=\\frac{5!}{n_2!\\,(5-n_2)!}=1,5,10,10,5,1\\,}$$\n$$\\boxed{\\,P(n_2)=\\frac{\\Omega(n_2)}{2^{5}}:\\ \\tfrac{1}{32},\\ \\tfrac{5}{32},\\ \\tfrac{10}{32},\\ \\tfrac{10}{32},\\ \\tfrac{5}{32},\\ \\tfrac{1}{32}\\,}$$\nMacroestados más probables: $(3,2)$ y $(2,3)$, con $\\Omega=10$.',
            },
            {
              kind: 'interpretation',
              text: 'La estructura binomial (fila de Pascal) aparece porque cada partícula elige independientemente entre dos opciones a priori equiprobables: es el mismo objeto matemático del paseo aleatorio de la Nota 14p con $p=q=\\tfrac12$. Con $N=5$ la distribución es ancha y el macroestado más probable apenas destaca ($P\\approx0.31$); el literal (c) mostrará que con $N\\sim10^{23}$ ese mismo pico se vuelve un alfiler, que es la razón física por la que el equilibrio termodinámico es nítido.',
            },
          ],
          links: [
            { label: 'Nota 13 · Microestados y entropía', lessonId: 'sm-13' },
            { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que el número medio de partículas en el nivel superior es $\\langle n_2\\rangle=N/2$ y que la energía media del sistema es $\\langle E\\rangle=(N/2)\\varepsilon=\\tfrac52\\varepsilon$. La suma $\\sum_{n_2}n_2\\,\\Omega(n_2)$ debe evaluarse sin expandir los coeficientes binomiales uno a uno.',
          usesFrom: 'la tabla $\\Omega(n_2)$ del literal (a)',
          expected:
            '$\\sum n_2\\Omega(n_2)=\\left.x\\frac{d}{dx}(1+x)^{5}\\right|_{x=1}=80$, luego $\\langle n_2\\rangle=5/2$ y $\\langle E\\rangle=\\tfrac52\\varepsilon$',
          criteria: [
            'Se introduce un polinomio generador G(x) = Σ Ω(n₂)x^{n₂} = (1+x)⁵ y se justifica con el binomio de Newton.',
            'La suma se evalúa con el operador x·d/dx aplicado a G (o equivalentemente con el truco de derivar respecto a p de la Nota 14p), no expandiendo coeficientes.',
            'El resultado intermedio Σ n₂Ω(n₂) = 80 se verifica contra la tabla (0+5+20+30+20+5 = 80).',
            'La generalización a N arbitrario da ⟨n₂⟩ = N/2, no solo el valor 5/2.',
            'Se incluye un control de simetría: ⟨n₁⟩ = 5/2 también, y ⟨n₁⟩+⟨n₂⟩ = 5.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'El número medio de partículas en el nivel alto y la energía media, obtenidos con un método que no dependa de expandir la tabla: el operador de derivación del polinomio generador.',
            },
            {
              kind: 'knowledge',
              text: 'El teorema del binomio de Newton como generador de los coeficientes; el truco de la Nota 14p ($n\\,x^{n}=x\\,\\partial(x^{n})/\\partial x$) para calcular promedios de distribuciones sin sumar término a término; la definición de promedio $\\langle n_2\\rangle=\\sum n_2 P(n_2)$.',
            },
            {
              kind: 'approach',
              text: 'Generar los $\\Omega(n_2)$ como coeficientes de $(1+x)^{5}$; aplicar el operador $x\\,d/dx$ (que baja el exponente como factor) para pesar cada término por $n_2$; evaluar en $x=1$ y dividir entre el total $2^{5}$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Qué se necesita.** Por definición,\n$$\\langle n_2\\rangle=\\frac{1}{32}\\sum_{n_2=0}^{5}n_2\\,\\Omega(n_2).$$\nExpandir los 6 coeficientes es posible aquí, pero el método que sirve para cualquier $N$ (y el que el curso usó en la Nota 14p) es generar la suma con un polinomio.\n**Paso 2 — El polinomio generador.** El binomio de Newton organiza los coeficientes de la tabla:\n$$G(x)=\\sum_{n_2=0}^{5}\\binom{5}{n_2}\\,x^{n_2}=(1+x)^{5}.$$\n**Paso 3 — El operador que pesa por $n_2$.** Derivar respecto de $x$ y multiplicar por $x$ baja el exponente de cada término como factor:\n$$x\\frac{dG}{dx}=\\sum_{n_2}n_2\\binom{5}{n_2}x^{n_2}.$$\nEs exacto en polinomios (no hay aproximación): cada término $x^{n}$ produce $n x^{n-1}$ al derivar y vuelve a $n x^{n}$ al multiplicar por $x$.\n**Paso 4 — Evaluar en $x=1$.** Con $G(x)=(1+x)^{5}$:\n$$x\\frac{dG}{dx}=5x(1+x)^{4}\\ \\Longrightarrow\\ \\left.\\sum_{n_2}n_2\\,\\Omega(n_2)=5x(1+x)^{4}\\right|_{x=1}=5\\cdot2^{4}=80.$$\nControl contra la tabla del literal (a): $0+1(5)+2(10)+3(10)+4(5)+5(1)=0+5+20+30+20+5=80$ ✓.\n**Paso 5 — La media.** $\\langle n_2\\rangle=80/32=5/2=N/2$. Para $N$ arbitrario el mismo cálculo da $\\sum n\\binom{N}{n}=N2^{N-1}$ y por tanto $\\langle n_2\\rangle=N/2$ siempre.\n**Paso 6 — La energía.** Cada partícula en el nivel 2 aporta $\\varepsilon$:\n$$\\langle E\\rangle=\\varepsilon\\,\\langle n_2\\rangle=\\frac{N}{2}\\varepsilon=\\frac{5}{2}\\varepsilon.$$\n**Paso 7 — Control de simetría.** Los niveles son a priori equiprobables, así que $\\langle n_1\\rangle=5/2$ también; y en efecto $\\langle n_1\\rangle+\\langle n_2\\rangle=5=N$ ✓. La media reparte las partículas al centro, coherente con el doble máximo de la tabla en $(3,2)$ y $(2,3)$.',
            },
            {
              kind: 'justification',
              text: 'El operador $x\\,d/dx$ es exacto sobre polinomios, así que el Paso 4 no introduce error alguno. Evaluar en $x=1$ es legítimo porque $G(1)=2^{5}=32$ es exactamente la suma de normalización de la tabla (Paso 6 del literal (a)). La división final entre $2^{5}$ usa de nuevo el postulado de equiprobabilidad: el promedio se toma sobre microestados, no sobre macroestados.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\langle n_2\\rangle=\\frac{N}{2}=\\frac52,\\qquad\\langle E\\rangle=\\frac{N}{2}\\,\\varepsilon=\\frac52\\varepsilon\\,}$$\ncon $\\sum_{n_2}n_2\\Omega(n_2)=80=\\left.x\\frac{d}{dx}(1+x)^{5}\\right|_{x=1}$.',
            },
            {
              kind: 'interpretation',
              text: 'La media cae en el centro de la tabla, y para $N$ grande media y macroestado más probable coinciden: es la misma verificación que el profesor hizo en la Nota 14p con la tabla 4×2 de la Nota 14 (media $\\bar{\\mathcal E}_T=6.0$, justo el macroestado más probable). Nótese lo que NO se ha usado: ninguna temperatura, ninguna ponderación de Boltzmann; solo conteo y equiprobabilidad a priori. La máquina canónica (temperatura fija) re-ponderará esta tabla en el Simulacro 2.',
            },
          ],
          links: [
            { label: 'Nota 14p · Herramientas de distribuciones', lessonId: 'sm-14p' },
            { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
          ],
        },
        {
          id: 'c',
          prompt:
            'Demuestre que la varianza del número de partículas en el nivel superior es $\\sigma^{2}(n_2)=N/4$ y que la anchura relativa de la distribución es $\\sigma/\\langle n_2\\rangle=1/\\sqrt{N}$. Evalúe ambos para $N=5$, estime la anchura relativa para $N\\sim10^{23}$ y concluya por qué, en un sistema macroscópico, el macroestado de equilibrio domina la escena.',
          usesFrom: 'la media $\\langle n_2\\rangle=N/2$ del literal (b)',
          expected:
            '$\\langle n_2^2\\rangle=7.5$, $\\sigma^2=5/4$, $\\sigma\\approx1.12$; $\\sigma/\\langle n_2\\rangle=1/\\sqrt5\\approx0.45$; para $N\\sim10^{23}$, $\\sim3\\times10^{-12}$',
          criteria: [
            'La varianza se calcula como ⟨n₂²⟩ − ⟨n₂⟩², con ⟨n₂²⟩ obtenido aplicando dos veces el operador x·d/dx (o la fórmula N(N+1)2^(N−2) de la binomial).',
            'Se verifica el segundo momento contra la tabla: 240/32 = 7.5.',
            'El resultado general σ² = Npq con p = q = 1/2 se conecta con la varianza del paseo aleatorio de la Nota 14p.',
            'La anchura relativa 1/√N se evalúa numéricamente para N = 5 y para N ~ 10²³.',
            'La conclusión cuantifica cuán improbable es alejarse del máximo (argumento en número de σ), no solo dice «el pico es angosto».',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La varianza y la anchura relativa de la distribución de macroestados, con su escalado $1/\\sqrt{N}$: la pieza matemática que explica por qué el equilibrio es nítido.',
            },
            {
              kind: 'knowledge',
              text: 'La definición $\\sigma^{2}=\\overline{u^{2}}-\\bar u^{2}$ de la Nota 14p; el operador $x\\,d/dx$ aplicado dos veces para el segundo momento; la varianza de la binomial $\\sigma^{2}=Npq$ (Nota 14p, random walk) y su límite gaussiano.',
            },
            {
              kind: 'approach',
              text: 'Calcular $\\langle n_2^{2}\\rangle$ con el operador de derivación aplicado dos veces al polinomio generador; restar el cuadrado de la media; formar el cociente $\\sigma/\\langle n_2\\rangle$ y evaluarlo en las dos escalas de $N$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Definir la varianza.** $\\sigma^{2}(n_2)=\\langle n_2^{2}\\rangle-\\langle n_2\\rangle^{2}$, con $\\langle n_2^{2}\\rangle=\\frac{1}{32}\\sum_{n_2}n_2^{2}\\,\\Omega(n_2)$.\n**Paso 2 — El segundo momento con el mismo operador.** Aplicar $x\\frac{d}{dx}$ dos veces pesa cada término por $n_2^{2}$:\n$$\\left(x\\frac{d}{dx}\\right)^{2}G(x)=\\sum_{n_2}n_2^{2}\\binom{5}{n_2}x^{n_2}.$$\n**Paso 3 — Evaluar.** Primera pasada (literal (b)): $x\\frac{d}{dx}(1+x)^{5}=5x(1+x)^{4}$. Segunda pasada, con regla del producto:\n$$x\\frac{d}{dx}\\left[5x(1+x)^{4}\\right]=5x(1+x)^{4}+20x^{2}(1+x)^{3}.$$\nEn $x=1$: $5\\cdot16+20\\cdot8=80+160=240$. Por tanto $\\langle n_2^{2}\\rangle=240/32=7.5$.\n**Paso 4 — La varianza.** Con $\\langle n_2\\rangle=2.5$:\n$$\\sigma^{2}=7.5-6.25=1.25=\\frac54=\\frac N4,\\qquad\\sigma=\\sqrt{1.25}\\approx1.12.$$\nPara $N$ arbitrario, el Paso 3 produce $\\sum n^{2}\\binom{N}{n}=N(N+1)2^{N-2}$ y por tanto $\\sigma^{2}=N/4$: es exactamente $\\sigma^{2}=Npq$ con $p=q=\\tfrac12$, la varianza del paseo aleatorio de la Nota 14p.\n**Paso 5 — Anchura relativa.**\n$$\\frac{\\sigma}{\\langle n_2\\rangle}=\\frac{\\sqrt{N/4}}{N/2}=\\frac{1}{\\sqrt N}.$$\nPara $N=5$: $1/\\sqrt5\\approx0.45$, un 45%: con 5 partículas las fluctuaciones de ocupación son enormes (la distribución de la tabla es ancha y plana).\n**Paso 6 — La escala macroscópica.** Para $N\\sim10^{23}$: $1/\\sqrt N\\approx3\\times10^{-12}$. El límite gaussiano de la Nota 14p, $W(n)\\propto e^{-(n-\\bar n)^{2}/2Npq}$, permite traducir: una desviación relativa $r$ son $r\\sqrt N$ anchuras $\\sigma$; con $r=10^{-10}$ y $N=10^{23}$ ya se está a $\\sim30\\sigma$ de la cima, con probabilidad $e^{-450}\\sim10^{-195}$.\n**Paso 7 — Conclusión física.** Con $N\\sim10^{23}$, todo macroestado distinguible del máximo está a decenas (o miles) de desviaciones estándar: el macroestado más probable no es solo el más frecuente, es el único observable. Ese es el contenido profundo del recuadro de la Nota 14: «el macroestado máximo corresponde al estado de equilibrio».',
            },
            {
              kind: 'justification',
              text: 'El operador aplicado dos veces es exacto, igual que en el literal (b); la identidad de la varianza $\\overline{u^{2}}-\\bar u^{2}$ está demostrada expandiendo el cuadrado en la Nota 14p (pág. 3). La conexión con $\\sigma^{2}=Npq$ no es una analogía suelta: la tabla de macroestados de $N$ partículas en dos niveles es exactamente una binomial con $p=q=1/2$, de modo que todos los resultados del paseo aleatorio se trasladan. La traducción a «número de σ» del Paso 6 usa el límite gaussiano, válido para $N$ grande, que es justamente el régimen macroscópico que se quiere afirmar.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\sigma^{2}(n_2)=\\frac N4=\\frac54,\\qquad\\frac{\\sigma}{\\langle n_2\\rangle}=\\frac{1}{\\sqrt N}\\,}$$\n$$\\boxed{\\,N=5:\\ \\sigma\\approx1.12\\ (45\\%);\\qquad N\\sim10^{23}:\\ \\sigma/\\langle n_2\\rangle\\approx3\\times10^{-12}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El escalado $1/\\sqrt N$ es el argumento cuantitativo de la equivalencia microscópico-macroscópica: a $N=5$ las fluctuaciones son del tamaño de la señal (un gas de 5 átomos no tiene temperatura bien definida), y a $N=10^{23}$ son una parte en $10^{12}$ (por eso la termodinámica funciona con dos cifras decimales). Este mismo resultado reaparecerá en el Simulacro 2 como $\\sigma_{E}/\\langle E\\rangle\\sim N^{-1/2}$ del ensemble canónico: las fluctuaciones relativas son la razón por la que los tres ensembles dan la misma física.',
            },
          ],
          links: [
            { label: 'Nota 14p · Herramientas de distribuciones', lessonId: 'sm-14p' },
            { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
          ],
        },
      ],
      commonMistakes: [
        'Responder la probabilidad de un MICROestado (1/32) cuando se pide la de un MACROestado (Ω/32): es el desliz documentado en el examen real de este curso.',
        'Construir la tabla enumerando microestados a mano en lugar de usar la multinomial, y perder el control de suma Σ Ω = 2⁵.',
        'Calcular la media o la varianza promediando sobre los 6 macroestados como si pesaran igual, en lugar de promediar sobre los 32 microestados.',
        'Concluir que hay un único macroestado más probable: con N = 5 y niveles a priori equiprobables el máximo es doble.',
      ],
      links: [
        { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
        { label: 'Nota 14p · Herramientas de distribuciones', lessonId: 'sm-14p' },
        { label: 'Nota 13 · Microestados y entropía', lessonId: 'sm-13' },
      ],
    },

    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 2 · La cadena de Cavalieri y la ecuación de estado
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p2',
      number: 2,
      points: 5,
      themeLabel: 'Espacio de fases y Ω del gas ideal',
      title: 'La cadena de Cavalieri: del espacio de fases a la ecuación de estado',
      statement:
        'El gas ideal clásico de $N$ partículas de masa $m$, encerrado en un volumen $V$, tiene el Hamiltoniano $H=\\sum_{\\nu=1}^{3N}p_{\\nu}^{2}/2m$, que no depende de las posiciones. El volumen de fases contenido bajo la energía $E$ es el resultado del truco gaussiano de las Notas 13 y 13p (esfera de radio $R=\\sqrt{2mE}$ en el espacio de $3N$ momentos):\n$$\\omega(E,V,N)=V^{N}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}+1\\right)}\\,(2mE)^{3N/2}.$$\nEl espacio de fases cuántico se descompone en celdas de tamaño $h^{3N}$, de modo que el número de microestados es el volumen de fase de la capa de energía dividido entre $h^{3N}$.',
      minutes: 20,
      literals: [
        {
          id: 'a',
          prompt:
            'Explique por qué, para contar microestados, basta calcular el volumen $\\omega(E)$ en lugar del área $\\sigma(E)$ de la superficie de energía constante (principio de Cavalieri), y demuestre la relación $\\sigma(E)=\\partial\\omega/\\partial E$ verificándola primero con la esfera ordinaria $\\omega(R)=\\tfrac43\\pi R^{3}$.',
          expected:
            '$\\sigma(R)=\\frac{d}{dR}\\left(\\tfrac43\\pi R^{3}\\right)=4\\pi R^{2}$; en general $\\Delta\\omega=\\sigma(E)\\,\\Delta E$ junto con $\\Delta\\omega=\\frac{\\partial\\omega}{\\partial E}\\Delta E$ da $\\sigma=\\partial\\omega/\\partial E$',
          criteria: [
            'Se enuncia la dificultad real: integrar sobre la hipersuperficie H = E es mucho más difícil que integrar el volumen H ≤ E.',
            'El argumento de la capa compara las dos maneras de calcular Δω (diferencia de volúmenes y área por espesor).',
            'La verificación con la esfera ordinaria da 4πR², el área exacta.',
            'Se menciona la analogía de dirección: R ↔ E (la energía juega el papel del radio en el espacio de momentos).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'Justificar el atajo de Cavalieri (volumen en lugar de superficie) y demostrar $\\sigma=\\partial\\omega/\\partial E$ con la verificación esférica que el profesor usa como ancla didáctica.',
            },
            {
              kind: 'knowledge',
              text: 'El espacio de fases de $6N$ dimensiones y la superficie $H=E$ (Nota 13); la capa de energía $E\\le H\\le E+\\Delta E$; la analogía esfera ordinaria $\\omega(R)=\\tfrac43\\pi R^{3}$, $\\sigma(R)=4\\pi R^{2}$ (Notas 13 y 15).',
            },
            {
              kind: 'approach',
              text: 'Plantear la capa delgada de energía de dos maneras: como diferencia de dos volúmenes (diferencial de $\\omega$) y como área por espesor. Igualar ambas expresiones. Verificar el mecanismo con la esfera de 3 dimensiones antes de usarlo en $3N$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El problema de la superficie.** Contar microestados pide, en principio, el área de la hipersuperficie $H=E$ en el espacio de fases de $6N$ dimensiones,\n$$\\sigma(E,V,N)=\\int_{H=E}d\\sigma,$$\nuna integral sobre un objeto de $6N-1$ dimensiones: difícil de parametrizar y de evaluar directamente.\n**Paso 2 — El argumento de la capa.** Lo que físicamente se necesita son los estados de la capa delgada $E\\le H\\le E+\\Delta E$. Su volumen se puede calcular de dos maneras. Primero, como diferencia de dos volúmenes (Taylor a primer orden):\n$$\\Delta\\omega=\\omega(E+\\Delta E)-\\omega(E)\\approx\\left(\\frac{\\partial\\omega}{\\partial E}\\right)\\Delta E.$$\nSegundo, geométricamente: la capa es el área de la superficie interior por su espesor en la dirección de la energía:\n$$\\Delta\\omega=\\sigma(E)\\,\\Delta E.$$\nIgualando ambas expresiones (para $\\Delta E$ arbitrario):\n$$\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}.$$\nEste es el principio de Cavalieri del curso: el volumen bajo $E$ es una integral mucho más manejable, y la derivada respecto de $E$ entrega el objeto superficial que hace falta para contar.\n**Paso 3 — Verificación con la esfera ordinaria.** Con $\\omega(R)=\\tfrac43\\pi R^{3}$:\n$$\\sigma(R)=\\frac{d\\omega}{dR}=\\frac{d}{dR}\\left(\\frac43\\pi R^{3}\\right)=4\\pi R^{2},$$\nexactamente el área de la esfera de radio $R$. El papel de cada variable: el radio $R$ es a la esfera lo que la energía $E$ es al espacio de momentos del gas, porque la condición $\\sum p_\\nu^{2}\\le2mE$ define una bola de radio $R=\\sqrt{2mE}$ (Notas 13 y 13p). El mecanismo verificado en 3 dimensiones es el mismo que se usará en $3N$.\n**Paso 4 — Por qué basta.** El número de microestados de la capa es $\\Omega=\\Delta\\omega/h^{3N}=\\sigma(E)\\Delta E/h^{3N}$: el $\\Delta E$ es un parámetro del aparato experimental, no del sistema, y en la entropía $S=k\\ln\\Omega$ aporta un término $\\ln\\Delta E$ de orden unitario, invisible frente a los términos de orden $N$ (el argumento de la Nota 13: para entropías relativas no hace falta fijar el espesor).',
            },
            {
              kind: 'justification',
              text: 'La expansión de Taylor de $\\omega(E+\\Delta E)$ a primer orden es válida porque la capa es delgada ($\\Delta E/E\\ll1$). La identificación $\\Delta\\omega=\\sigma(E)\\Delta E$ trata el espesor como uniforme; en rigor, $\\partial\\omega/\\partial E$ es el área ponderada por $1/|\\nabla H|$, pero para el gas ideal esa corrección es absorbida por la celda de fase y el curso la omite conscientemente (Notas 13 y 15). La verificación esférica no es decorativa: prueba que el mecanismo derivada-del-volumen produce exactamente el área en el único caso donde ambas se saben de memoria.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\sigma(E)=\\frac{\\partial\\omega}{\\partial E},\\qquad\\text{verificación: }\\sigma(R)=\\frac{d}{dR}\\left(\\tfrac43\\pi R^{3}\\right)=4\\pi R^{2}\\,}$$\nLa analogía estructural es $R\\leftrightarrow E$ con $R=\\sqrt{2mE}$.',
            },
            {
              kind: 'interpretation',
              text: 'Cavalieri convierte un problema geométrico difícil (área de hipersuperficie) en uno fácil (volumen de bola y derivada). La misma jerarquía reaparecerá en el literal (b): derivar $\\omega\\propto E^{3N/2}$ baja la potencia en una unidad, igual que $R^{3}\\to R^{2}$, y esa potencia decreciente es la que al final produce $E=\\tfrac32NkT$ y $PV=NkT$ (literal (c)).',
            },
          ],
          links: [
            { label: 'Nota 13 · Microestados y entropía', lessonId: 'sm-13' },
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que el número de microestados de la capa de energía es\n$$\\Omega(E,V,N)=\\frac{1}{h^{3N}}\\,V^{N}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1},$$\nmostrando explícitamente cómo el factor $\\tfrac{3N}{2}$ que produce la derivada cancela el $\\tfrac{3N}{2}$ del argumento de la función Gamma.',
          usesFrom: 'la relación $\\sigma(E)=\\partial\\omega/\\partial E$ del literal (a)',
          expected:
            '$\\Omega=\\frac{1}{h^{3N}}\\frac{\\partial\\omega}{\\partial E}$ con la cancelación $\\Gamma(\\tfrac{3N}{2}+1)=\\tfrac{3N}{2}\\,\\Gamma(\\tfrac{3N}{2})$; queda $\\Omega\\propto V^{N}E^{3N/2-1}$',
          criteria: [
            'Se parte de Ω = (1/h^{3N})∂ω/∂E, no de una fórmula memorizada.',
            'La derivada de (2mE)^{3N/2} se hace con la regla de la potencia y produce (3N/2)(2m)^{3N/2}E^{3N/2−1}.',
            'Se usa la recursión Γ(z+1) = zΓ(z) con z = 3N/2 para cancelar el 3N/2.',
            'El resultado final exhibe la potencia E^{3N/2−1}, una menos que el volumen, en paralelo con R³ → R² del literal (a).',
            'Se nota que el ΔE de la capa aporta solo un término de orden unitario en ln Ω (subextensivo).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'El conteo $\\Omega(E,V,N)$ del gas ideal, obtenido del volumen dado mediante Cavalieri, con la cancelación Gamma explícita.',
            },
            {
              kind: 'knowledge',
              text: 'El volumen de la N-esfera con la función Gamma (Notas 13p y 13pp): $V_{n}(R)=\\pi^{n/2}R^{n}/\\Gamma(\\tfrac n2+1)$; la recursión $\\Gamma(z+1)=z\\Gamma(z)$ demostrada por partes en la Nota 13pp; la celda $h^{3N}$ de la Nota 13.',
            },
            {
              kind: 'approach',
              text: 'Derivar el $\\omega$ dado respecto de $E$ (solo el factor $(2mE)^{3N/2}$ depende de la energía), reconocer en el resultado el $3N/2$ que cancela la recursión de Gamma, y dividir entre la celda $h^{3N}$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — De dónde sale el $\\omega$ dado.** El Hamiltoniano no contiene posiciones, así que la integral espacial da $V^{N}$ y el resto es la bola de momentos: $\\sum_\\nu p_\\nu^{2}\\le2mE$ es una esfera de radio $R=\\sqrt{2mE}$ en $3N$ dimensiones, cuyo volumen es $\\pi^{3N/2}R^{3N}/\\Gamma(\\tfrac{3N}{2}+1)$. Eso produce el $\\omega$ del enunciado (Notas 13 y 15).\n**Paso 2 — Aplicar Cavalieri.** Por el literal (a), el conteo de la capa es la derivada dividida entre la celda:\n$$\\Omega=\\frac{1}{h^{3N}}\\frac{\\partial\\omega}{\\partial E}.$$\n**Paso 3 — Derivar.** De todo el $\\omega$, solo el factor $(2mE)^{3N/2}$ depende de $E$. Regla de la potencia:\n$$\\frac{\\partial}{\\partial E}(2mE)^{3N/2}=\\frac{3N}{2}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}.$$\nEntonces\n$$\\frac{\\partial\\omega}{\\partial E}=V^{N}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}+1\\right)}\\,\\frac{3N}{2}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}.$$\n**Paso 4 — La cancelación Gamma.** La recursión de la Nota 13pp con $z=\\tfrac{3N}{2}$:\n$$\\Gamma\\!\\left(\\tfrac{3N}{2}+1\\right)=\\tfrac{3N}{2}\\,\\Gamma\\!\\left(\\tfrac{3N}{2}\\right).$$\nEl $\\tfrac{3N}{2}$ del numerador (Paso 3) cancela exactamente el $\\tfrac{3N}{2}$ de esta recursión en el denominador:\n$$\\frac{\\partial\\omega}{\\partial E}=V^{N}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}.$$\n**Paso 5 — El conteo.** Dividiendo entre la celda $h^{3N}$:\n$$\\Omega(E,V,N)=\\frac{V^{N}}{h^{3N}}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}.$$\nEl exponente bajó de $3N/2$ a $3N/2-1$, exactamente igual que $R^{3}\\to R^{2}$ en la esfera del literal (a): derivar el volumen baja la dimensión efectiva en uno.\n**Paso 6 — El ΔE de la capa.** El conteo estricto de la capa incluiría un factor $\\Delta E$; en $S=k\\ln\\Omega$ ese factor aporta $\\ln\\Delta E$, de orden unitario frente a los términos de orden $N$ (subextensivo). El curso lo omite por la razón de la Nota 13: solo importan entropías relativas.',
            },
            {
              kind: 'justification',
              text: 'Cada paso es mecánico y cerrado: la regla de la potencia es cálculo elemental; la recursión $\\Gamma(z+1)=z\\Gamma(z)$ está demostrada por integración por partes en la Nota 13pp; la cancelación del Paso 4 es algebra exacta, no aproximación. La división entre $h^{3N}$ es lo que vuelve adimensional el conteo (Nota 13, celdas cuánticas de Heisenberg): sin ella, $\\Omega$ tendría unidades de acción al cubo por partícula.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\Omega(E,V,N)=\\frac{1}{h^{3N}}\\,V^{N}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}\\,}$$\ncon la cancelación $\\tfrac{3N}{2}\\big/\\Gamma(\\tfrac{3N}{2}+1)=1\\big/\\Gamma(\\tfrac{3N}{2})$.',
            },
            {
              kind: 'interpretation',
              text: 'El resultado ya anticipa termodinámica: $\\Omega\\propto V^{N}E^{3N/2-1}$ dice que la entropía crece logarítmicamente con $V$ y con $E$ — más volumen o más energía, más microestados. Las dependencias $N\\ln V$ y $\\tfrac{3N}{2}\\ln E$ son las que, al derivarse en el literal (c), producirán $P$ y $1/T$. Falta una pieza de física (el factor $1/N!$ de Gibbs): se incorpora en el problema 4, donde cambia $V^{N}$ por $V^{N}/N!$ y arregla la extensividad.',
            },
          ],
          links: [
            { label: 'Nota 13p · Estados con energía menor que E', lessonId: 'sm-13p' },
            { label: 'Nota 13pp · La función Gamma', lessonId: 'sm-13pp' },
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
          ],
        },
        {
          id: 'c',
          prompt:
            'A partir de $S=k\\ln\\Omega$ con el $\\Omega$ del literal (b), demuestre que $\\left(\\partial S/\\partial E\\right)_{V,N}=\\tfrac{3N}{2}\\,\\tfrac{k}{E}$ y $\\left(\\partial S/\\partial V\\right)_{E,N}=\\tfrac{Nk}{V}$, y obtenga de las identidades termodinámicas $1/T=(\\partial S/\\partial E)_{V,N}$ y $P/T=(\\partial S/\\partial V)_{E,N}$ la energía media y la ecuación de estado del gas ideal. Justifique por qué es legítimo despreciar el $-1$ del exponente $E^{\\frac{3N}{2}-1}$.',
          usesFrom: 'el $\\Omega(E,V,N)$ del literal (b)',
          expected: '$E=\\tfrac{3}{2}NkT$ y $PV=NkT$',
          criteria: [
            'Se toma ln Ω y se identifica qué términos dependen de E y de V (el resto es constante para las derivadas).',
            'Las dos derivadas parciales dan (3N/2)k/E y Nk/V.',
            'Las identidades 1/T y P/T se aplican en el orden correcto y con las variables mantenidas fijas.',
            'Se despeja E = (3/2)NkT y PV = NkT.',
            'El desprecio del −1 se justifica como corrección relativa de orden 1/N (subextensiva), no «porque es chico» a secas.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La verificación termodinámica completa de la entropía contada: energía media y ecuación de estado, obtenidas solo con derivadas de $S=k\\ln\\Omega$.',
            },
            {
              kind: 'knowledge',
              text: 'Las identidades fundamentales de la Nota 13: $\\left(\\partial S/\\partial E\\right)_{V,N}=1/T$ y $\\left(\\partial S/\\partial V\\right)_{E,N}=P/T$; el logaritmo del $\\Omega$ del literal (b); la equipartición como verificación independiente.',
            },
            {
              kind: 'approach',
              text: 'Tomar $\\ln\\Omega$ y clasificar los términos: los que llevan $E$, los que llevan $V$ y los que solo llevan $N$ (constantes para estas derivadas). Derivar, aplicar las dos identidades y despejar.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El logaritmo.** Del literal (b):\n$$\\ln\\Omega=N\\ln\\frac{V}{h^{3}}+\\left(\\frac{3N}{2}-1\\right)\\ln E+C(N),$$\ndonde $C(N)=\\tfrac{3N}{2}\\ln(2\\pi m)-\\ln\\Gamma(\\tfrac{3N}{2})$ agrupa todo lo que depende solo de $N$ (y de constantes). Para las derivadas a $N$ fijo, $C$ es una constante.\n**Paso 2 — Derivar respecto de E.** Solo sobrevive el término en $\\ln E$:\n$$\\left(\\frac{\\partial S}{\\partial E}\\right)_{V,N}=k\\,\\frac{\\frac{3N}{2}-1}{E}\\approx\\frac{3N}{2}\\,\\frac{k}{E}.$$\n**Paso 3 — Derivar respecto de V.** Solo sobrevive $N\\ln(V/h^{3})$:\n$$\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N}=\\frac{Nk}{V}.$$\n**Paso 4 — Identificar con la termodinámica.** Las identidades fundamentales del curso (Nota 13, pág. 8):\n$$\\frac1T=\\left(\\frac{\\partial S}{\\partial E}\\right)_{V,N},\\qquad\\frac PT=\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N}.$$\nDe la primera, con el Paso 2:\n$$\\frac1T=\\frac{3N}{2}\\frac{k}{E}\\ \\Longrightarrow\\ E=\\frac32NkT,$$\nque es la energía cinética media con $\\tfrac32kT$ por partícula (equipartición en tres dimensiones traslacionales). De la segunda, con el Paso 3:\n$$\\frac PT=\\frac{Nk}{V}\\ \\Longrightarrow\\ PV=NkT,$$\nla ecuación de estado del gas ideal, obtenida sin usar ninguna termodinámica: solo conteo de celdas de fase y $S=k\\ln\\Omega$.\n**Paso 5 — El desprecio del −1.** Si se conserva el exponente exacto $3N/2-1$, el Paso 2 daría $E=(\\tfrac{3N}{2}-1)kT$: un corrimiento relativo de $1/(\\tfrac{3N}{2})\\approx10^{-23}$ para $N\\sim10^{23}$. Es una corrección subextensiva (de orden unitario frente a $N$), del mismo tamaño que el $\\ln\\Delta E$ ya despreciado: invisible a la precisión termodinámica. La Nota 15 hace exactamente el mismo desprecio al pasar de $E^{3N/2-1}$ a $E^{3N/2}$.',
            },
            {
              kind: 'justification',
              text: 'Las derivadas parciales mantienen $N$ fijo, así que $C(N)$ es constante y no contribuye: esta es la legalidad central del Paso 1. Las identidades del Paso 4 son las que la Nota 13 dedujo de la termodinámica clásica; usarlas al revés (de $S$ hacia $T$ y $P$) es la verificación de que el conteo estadístico y la termodinámica hablan del mismo objeto. El resultado doble $E=\\tfrac32NkT$ y $PV=NkT$ coincide con la equipartición y con la ecuación de estado medida: dos confirmaciones independientes de que ningún signo se perdió.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\left(\\frac{\\partial S}{\\partial E}\\right)_{V,N}=\\frac{3N}{2}\\frac{k}{E}=\\frac1T\\ \\Longrightarrow\\ E=\\frac32NkT\\,}$$\n$$\\boxed{\\,\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N}=\\frac{Nk}{V}=\\frac PT\\ \\Longrightarrow\\ PV=NkT\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'Esta es la verificación que cierra el ciclo de las Notas 13 a 15: la entropía contada reproduce la termodinámica medida. Nótese que no apareció ninguna constante ajustable: la celda $h^{3N}$ la fijó la mecánica cuántica, $k$ la termodinámica, y el resto es geometría de la bola de momentos. Con la misma $S$ se llega a la fórmula de Sackur–Tetrode completa en el problema 4 — allí el examen exige además que la entropía sea extensa, y eso pedirá el factor $1/N!$.',
            },
          ],
          links: [
            { label: 'Nota 13 · Microestados y entropía', lessonId: 'sm-13' },
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
          ],
        },
      ],
      commonMistakes: [
        'Derivar (2mE)^{3N/2} perdiendo el factor 3N/2 (o conservarlo y no cancelarlo con la recursión de Gamma), lo que deja el exponente o el denominador equivocados.',
        'Escribir la recursión con el argumento desplazado: es Γ(z+1) = zΓ(z) con z = 3N/2, no Γ(3N/2) = (3N/2)Γ(3N/2).',
        'Al derivar S respecto de E o de V, arrastrar los términos que dependen de N como si variaran.',
        'Usar h o h³ donde corresponde h^{3N}: la celda es del espacio de fases completo (una por partícula y por triple de coordenadas).',
      ],
      links: [
        { label: 'Nota 13 · Microestados y entropía', lessonId: 'sm-13' },
        { label: 'Nota 13p · Estados con energía menor que E', lessonId: 'sm-13p' },
        { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
      ],
    },

    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 3 · Entropía de una distribución y maximización
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p3',
      number: 3,
      points: 5,
      themeLabel: 'Combinatoria y distribución de Boltzmann',
      title: 'La entropía de una distribución y la máquina de maximización',
      statement:
        '$N$ partículas distinguibles ocupan $r$ niveles de energía $\\varepsilon_{1},\\ldots,\\varepsilon_{r}$. Un macroestado es la distribución $\\{n_{1},\\ldots,n_{r}\\}$, con $\\sum_i n_i=N$ y energía $U=\\sum_i n_i\\varepsilon_i$. El número de microestados del macroestado es\n$$\\Omega=\\frac{N!}{n_1!\\,n_2!\\cdots n_r!}.$$\nEl sistema está aislado; puede usar la aproximación de Stirling $\\ln x!\\approx x\\ln x-x$, válida para $x$ grande.',
      minutes: 22,
      literals: [
        {
          id: 'a',
          prompt:
            'Demuestre que la entropía del macroestado, $S=k\\ln\\Omega$, se reduce a la forma de Gibbs $S=-k\\sum_i n_i\\ln(n_i/N)$, mostrando explícitamente la cancelación de los términos lineales $-N$ y $\\sum_i n_i$.',
          expected:
            '$S=k\\left[N\\ln N-\\sum_i n_i\\ln n_i\\right]=-k\\sum_i n_i\\ln\\!\\left(n_i/N\\right)$',
          criteria: [
            'Stirling se aplica a ln N! y a cada ln nᵢ! con su signo.',
            'La cancelación usa explícitamente la restricción Σ nᵢ = N.',
            'El resultado se escribe en las dos formas equivalentes (con N ln N y como entropía de Gibbs).',
            'Se hace un control de límites: distribución concentrada da S = 0, distribución uniforme da S = Nk ln r.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'Pasar de $S=k\\ln\\Omega$ con la multinomial a la entropía de Gibbs de la distribución: la cadena de Stirling de la Nota 14, completa y sin saltos.',
            },
            {
              kind: 'knowledge',
              text: 'La multinomial $\\Omega=N!/\\prod_i n_i!$ (Notas 14 y 14p); la aproximación de Stirling $\\ln x!\\approx x\\ln x-x$ con el control del profesor ($\\ln100!\\approx364$ contra $361$: error relativo menor al 1%); la restricción $\\sum_i n_i=N$.',
            },
            {
              kind: 'approach',
              text: 'Tomar logaritmo de la multinomial, aplicar Stirling a cada factorial, agrupar los términos lineales y usar la restricción para cancelarlos; reescribir como función de las fracciones $n_i/N$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El logaritmo del conteo.** La entropía del macroestado es\n$$S=k\\ln\\Omega=k\\left[\\ln N!-\\sum_{i=1}^{r}\\ln n_i!\\right].$$\n**Paso 2 — Stirling en cada factorial.** Para $N$ y cada $n_i$ grandes:\n$$\\ln N!\\approx N\\ln N-N,\\qquad\\ln n_i!\\approx n_i\\ln n_i-n_i.$$\nSustituyendo:\n$$S\\approx k\\left[N\\ln N-N-\\sum_i\\left(n_i\\ln n_i-n_i\\right)\\right]=k\\left[N\\ln N-N-\\sum_i n_i\\ln n_i+\\sum_i n_i\\right].$$\n**Paso 3 — La cancelación.** La restricción del macroestado es $\\sum_i n_i=N$, así que el último término es exactamente $N$ y cancela el $-N$:\n$$S=k\\left[N\\ln N-\\sum_i n_i\\ln n_i\\right].$$\n**Paso 4 — Forma de Gibbs.** Se suma y resta $\\sum_i n_i\\ln N=N\\ln N$:\n$$S=-k\\sum_i n_i\\ln\\frac{n_i}{N}=-Nk\\sum_i\\frac{n_i}{N}\\ln\\frac{n_i}{N}.$$\nLa entropía queda como función solo de las fracciones de ocupación $p_i=n_i/N$: es la entropía de Gibbs de la distribución.\n**Paso 5 — Controles de límite.** Distribución concentrada ($n_1=N$, resto cero): el único término es $-Nk\\ln1=0$, y en efecto hay un solo microestado. Distribución uniforme sobre $r$ niveles ($n_i=N/r$): $S=-Nkr(1/r)\\ln(1/r)=Nk\\ln r$, el logaritmo del número de configuraciones equiprobables. Ambos extremos son los correctos.',
            },
            {
              kind: 'justification',
              text: 'Stirling se aplica por igual a $N$ y a cada $n_i$ porque en el régimen termodinámico ambas son grandes («Real Thermodynamics deals with $10^{23}$ particles and $10^{15}$ levels», Nota 14); para $n_i$ pequeños la aproximación falla, y eso es una limitación declarada del método. La cancelación del Paso 3 es algebra exacta condicionada por la restricción: sin escribir $\\sum n_i=N$ explícitamente, el $-N$ no desaparece. Los controles del Paso 5 son la prueba de que ningún signo se perdió: una fórmula de entropía que no diera 0 para el estado único estaría mal.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,S=k\\left[N\\ln N-\\sum_{i=1}^{r}n_i\\ln n_i\\right]=-k\\sum_{i=1}^{r}n_i\\ln\\frac{n_i}{N}=-Nk\\sum_i p_i\\ln p_i\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'La entropía de un macroestado no depende de las etiquetas ni de las energías: solo de cómo se reparten las fracciones $p_i$. Esa es la razón por la que la misma fórmula servirá para cualquier distribución de probabilidad (la entropía de Shannon-Gibbs citada en la Nota 16) y por la que la maximización del literal (c) producirá una ley universal.',
            },
          ],
          links: [{ label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' }],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que la forma diferencial de esa entropía es $dS=-k\\sum_i\\ln(n_i/N)\\,dn_i$, sin términos sobrantes en $dN$ ni en $\\sum_i dn_i$.',
          usesFrom: 'la forma de Gibbs $S=-k\\sum_i n_i\\ln(n_i/N)$ del literal (a)',
          expected:
            '$d\\!\\left[n_i\\ln(n_i/N)\\right]=\\ln(n_i/N)\\,dn_i+dn_i-(n_i/N)dN$; al sumar, $\\sum dn_i=dN$ cancela los términos extra y queda $dS=-k\\sum_i\\ln(n_i/N)\\,dn_i$',
          criteria: [
            'El diferencial se toma con N variable (N = Σ nⱼ también cambia al cambiar los nᵢ).',
            'El producto-cociente se expande completo: ln(nᵢ/N)dnᵢ + dnᵢ − (nᵢ/N)dN.',
            'La suma sobre i usa Σ dnᵢ = dN y Σ(nᵢ/N) = 1 para cancelar los dos términos extra.',
            'El resultado final no contiene dN: toda la dependencia está dentro de los nᵢ/N.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'El diferencial $dS$ de la entropía de Gibbs de la distribución, en la forma limpia que la maximización del literal (c) necesita.',
            },
            {
              kind: 'knowledge',
              text: 'Diferenciación de producto y de logaritmo; las dos identidades de la distribución: $\\sum_i n_i=N$ y $\\sum_i(n_i/N)=1$ (la ecuación (3) de la Nota 14).',
            },
            {
              kind: 'approach',
              text: 'Derivar el sumando genérico $n_i\\ln(n_i/N)$ tratando $N$ como función de los $n_i$; sumar sobre $i$ y usar las dos identidades para eliminar los términos extra.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El punto delicado.** En $\\ln(n_i/N)$ el denominador $N=\\sum_j n_j$ también es variable: cambiar algún $n_j$ cambia $N$. Hay que derivar con ese cuidado.\n**Paso 2 — El diferencial del sumando.** Con producto y cociente:\n$$d\\!\\left[n_i\\ln\\frac{n_i}{N}\\right]=\\ln\\frac{n_i}{N}\\,dn_i+n_i\\,d\\!\\left(\\ln n_i-\\ln N\\right)=\\ln\\frac{n_i}{N}\\,dn_i+n_i\\left(\\frac{dn_i}{n_i}-\\frac{dN}{N}\\right).$$\nSimplificando el segundo término:\n$$d\\!\\left[n_i\\ln\\frac{n_i}{N}\\right]=\\ln\\frac{n_i}{N}\\,dn_i+dn_i-\\frac{n_i}{N}\\,dN.$$\n**Paso 3 — Sumar sobre todos los niveles.**\n$$\\sum_i d\\!\\left[n_i\\ln\\frac{n_i}{N}\\right]=\\sum_i\\ln\\frac{n_i}{N}\\,dn_i+\\underbrace{\\sum_i dn_i}_{=\\,dN}-\\underbrace{\\left(\\sum_i\\frac{n_i}{N}\\right)}_{=\\,1}dN.$$\nLos dos últimos términos son $dN-dN=0$: se cancelan exactamente.\n**Paso 4 — El diferencial de S.** Como $S=-k\\sum_i n_i\\ln(n_i/N)$:\n$$dS=-k\\sum_{i=1}^{r}\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i.$$\nNo queda rastro de $dN$: toda la dependencia en el total vive dentro de las razones $n_i/N$, y el $dN=\\sum dn_i$ fue absorbido.',
            },
            {
              kind: 'justification',
              text: 'El Paso 1 no es un formalismo: olvidar que $N$ varía es la fuente principal de error en esta derivación (aparecen términos espurios en $dN$ que rompen la comparación con la primera ley del literal (c)). Las identidades usadas son las dos restricciones definitorias de la distribución; su cancelación mutua es la razón por la que $dS$ tiene exactamente la forma $-k\\sum(\\text{algo})\\,dn_i$ con un solo factor por nivel, que es lo que permitirá aplicar el argumento de independencia de los $dn_i$.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,dS=-k\\sum_{i=1}^{r}\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'El diferencial dice que la entropía responde al traslado de partículas entre niveles con el «precio» $-k\\ln(n_i/N)$ por partícula movida al nivel $i$: los niveles muy poblados (cociente grande) abaratan el incremento. Esa estructura de precios es la que la condición de equilibrio del literal (c) igualará entre todos los niveles a través de los multiplicadores.',
            },
          ],
          links: [{ label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' }],
        },
        {
          id: 'c',
          prompt:
            'Imponga la condición de equilibrio $dS=0$ sujeta a las restricciones $dN=\\sum_i dn_i=0$ y $dU=\\sum_i\\varepsilon_i\\,dn_i=0$, introduciendo los multiplicadores que correspondan, y demuestre que la distribución de equilibrio es\n$$\\frac{n_i}{N}=\\frac{e^{-\\varepsilon_i/kT}}{Z},\\qquad Z=\\sum_{i=1}^{r}e^{-\\varepsilon_i/kT}.$$\nIdentifique el multiplicador de la energía comparando $dS$ con la primera ley (con la convención del curso el resultado es $\\beta=-1/T$), y muestre que la distribución puede escribirse $n_i/N=e^{-(\\varepsilon_i-\\mu)/kT}$, lo que fija el otro multiplicador como $\\alpha=\\mu/T$.',
          usesFrom: 'el diferencial $dS=-k\\sum_i\\ln(n_i/N)\\,dn_i$ del literal (b)',
          expected:
            '$n_i/N=e^{-(\\varepsilon_i-\\mu)/kT}=e^{-\\varepsilon_i/kT}/Z$ con $\\beta=-1/T$ y $\\alpha=\\mu/T$',
          criteria: [
            'Los multiplicadores se suman multiplicando las restricciones (que valen cero), no «adivinando» la combinación.',
            'El argumento de independencia de los dnᵢ se enuncia explícitamente tras absorber las restricciones.',
            'La normalización define Z y fija e^{α/k} = 1/Z.',
            'La identificación de β sale de comparar dS = −αdN − βdU con dS = dU/T − (μ/T)dN, con los signos correctos.',
            'Se advierte la convención de signos (el curso suma los multiplicadores con + y obtiene β = −1/T; otros textos usan el signo opuesto).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La distribución de equilibrio (Boltzmann) desde la maximización de la entropía de Gibbs con dos restricciones: la máquina completa de la Nota 14, con la identificación termodinámica de los multiplicadores.',
            },
            {
              kind: 'knowledge',
              text: 'La técnica de multiplicadores (Notas 14, 16 y 17: la misma en las tres); el argumento «each term must be zero» de la Nota 14; la primera ley $dU=TdS-PdV+\\mu dN$ reescrita como $dS=\\tfrac1TdU+\\tfrac PTdV-\\tfrac\\mu TdN$; la función de partición como normalización.',
            },
            {
              kind: 'approach',
              text: 'Sumar a $dS$ los dos ceros $\\alpha dN+\\beta dU$; coleccionar términos por $dn_i$; invocar la independencia de los $dn_i$; normalizar; identificar $\\beta$ y $\\alpha$ comparando con la primera ley.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Las restricciones como ceros.** El sistema está aislado: toda redistribución física válida satisface $dN=\\sum_i dn_i=0$ y $dU=\\sum_i\\varepsilon_i\\,dn_i=0$ (las ecs. (4) y (5) de la Nota 14).\n**Paso 2 — Sumar los multiplicadores.** Como ambas restricciones valen cero, puede sumarse $0=\\alpha dN+\\beta dU$ con $\\alpha,\\beta$ por ahora arbitrarios, y exigir $dS=0$:\n$$dS+\\alpha\\,dN+\\beta\\,dU=0.$$\n**Paso 3 — Todo en función de los $dn_i$.** Con el $dS$ del literal (b) y las formas de $dN$, $dU$:\n$$\\sum_i\\left[-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i\\right]dn_i=0.$$\n**Paso 4 — Independencia de los $dn_i$.** Los multiplicadores han absorbido las dos restricciones; los $dn_i$ restantes son independientes entre sí. Para que la suma sea cero para toda elección de $dn_i$, cada corchete debe anularse («each term of this equation must be zero», Nota 14):\n$$-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i=0\\ \\Longrightarrow\\ \\frac{n_i}{N}=e^{\\alpha/k}\\,e^{\\beta\\varepsilon_i/k}.$$\n**Paso 5 — Normalización.** $1=\\sum_i n_i/N=e^{\\alpha/k}\\sum_i e^{\\beta\\varepsilon_i/k}$, que define la función de partición\n$$Z=\\sum_{i=1}^{r}e^{\\beta\\varepsilon_i/k},\\qquad e^{\\alpha/k}=\\frac1Z.$$\n**Paso 6 — Identificar los multiplicadores.** Con la distribución de equilibrio, el diferencial del literal (b) es\n$$dS=-k\\sum_i\\frac{\\alpha+\\beta\\varepsilon_i}{k}\\,dn_i=-\\alpha\\sum_i dn_i-\\beta\\sum_i\\varepsilon_i dn_i=-\\alpha\\,dN-\\beta\\,dU.$$\nLa primera ley escrita para $S$ (a $dV=0$) es $dS=\\tfrac1TdU-\\tfrac\\mu TdN$. Igualando coeficientes de $dU$ y $dN$:\n$$-\\beta=\\frac1T\\ \\Longrightarrow\\ \\beta=-\\frac1T,\\qquad-\\alpha=-\\frac\\mu T\\ \\Longrightarrow\\ \\alpha=\\frac\\mu T.$$\n**Paso 7 — La distribución final.** Sustituyendo $\\beta=-1/T$ en el Paso 4 (el signo de $\\beta$ se invierte dentro de la exponencial):\n$$\\frac{n_i}{N}=\\frac{e^{-\\varepsilon_i/kT}}{Z},\\qquad Z=\\sum_i e^{-\\varepsilon_i/kT}$$\n— la distribución de Boltzmann del recuadro rojo de la Nota 14. Y con $\\alpha=\\mu/T$:\n$$\\frac{n_i}{N}=e^{\\alpha/k}e^{\\beta\\varepsilon_i/k}=\\frac{e^{-(\\varepsilon_i-\\mu)/kT}}{\\sum_j e^{-(\\varepsilon_j-\\mu)/kT}}.$$\n**Paso 8 — La convención de signos.** Con la convención del curso (multiplicadores sumados con $+$), $\\beta=-1/T$. Otros textos (McQuarrie) definen los multiplicadores con signo opuesto y escriben $\\beta=+1/kT$ con $e^{-\\beta\\varepsilon}$: la distribución final es idéntica. Lo que no admite convención es el resultado físico: niveles más altos, menos población, con la razón $n_i/n_j=e^{-(\\varepsilon_i-\\varepsilon_j)/kT}$.',
            },
            {
              kind: 'justification',
              text: 'La libertad de sumar $\\alpha dN+\\beta dU$ es exacta porque ambas cantidades son cero sobre el conjunto de redistribuciones físicas; su efecto es liberar los $dn_i$ de las restricciones, que es lo que legitima el Paso 4 (sin multiplicadores, los $dn_i$ no serían independientes y «cada corchete igual a cero» sería ilegal). La identificación del Paso 6 reproduce la ruta de la Nota 14: comparar con la primera ley es lo que conecta la máquina estadística con la temperatura medida. La advertencia de signos del Paso 8 resuelve en el examen la confusión documentada entre la convención del profesor y la de McQuarrie.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\frac{n_i}{N}=\\frac{e^{-\\varepsilon_i/kT}}{Z},\\qquad Z=\\sum_{i=1}^{r}e^{-\\varepsilon_i/kT},\\qquad\\beta=-\\frac1T,\\qquad\\alpha=\\frac\\mu T\\,}$$\n$$\\boxed{\\,\\frac{n_i}{N}=\\frac{e^{-(\\varepsilon_i-\\mu)/kT}}{\\sum_j e^{-(\\varepsilon_j-\\mu)/kT}}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'Toda la estadística de equilibrio del curso acaba de salir de un solo principio: la entropía es máxima con las restricciones del aislamiento. La función de partición $Z$ apareció como simple normalización, pero es el objeto central del Simulacro 2: allí la misma distribución se re-deriva desde el ensemble canónico (Nota 16) y se generaliza al gran canónico (Notas 17 y 18), donde $e^{-(\\varepsilon-\\mu)/kT}$ gobierna también bosones y fermiones.',
            },
          ],
          links: [
            { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
            { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
          ],
        },
        {
          id: 'd',
          prompt:
            'Aplique el resultado a un sistema real de dos niveles ($\\varepsilon_1=0$, $\\varepsilon_2=\\varepsilon$) a $T=300$ K con espaciamiento $\\varepsilon=kT\\ln 2$: halle las poblaciones de equilibrio, la energía media por partícula y la entropía por mol, y compare con la entropía por partícula $k\\ln 2$ del límite $T\\to\\infty$ (poblaciones iguales). Datos: $k=1.381\\times10^{-23}$ J/K, $R=8.314$ J K$^{-1}$ mol$^{-1}$.',
          usesFrom: 'la distribución $n_i/N=e^{-\\varepsilon_i/kT}/Z$ del literal (c)',
          expected:
            '$p_1=2/3$, $p_2=1/3$; $\\langle\\varepsilon\\rangle=\\varepsilon/3$; $S=0.636\\,R\\approx5.3$ J K$^{-1}$ mol$^{-1}$, por debajo de $R\\ln 2=5.76$ J K$^{-1}$ mol$^{-1}$',
          criteria: [
            'Se calcula primero Z = 1 + e^{−ε/kT} = 3/2 con ε = kT ln 2, y las poblaciones salen 2/3 y 1/3.',
            'La energía media usa p₂ = 1/3, dando ε/3 (con el valor numérico de ε si se evalúa).',
            'La entropía se calcula con la forma de Gibbs del literal (a), no con k ln 2 sin más.',
            'La comparación con el límite T → ∞ declara cuál es mayor y por qué (la restricción energética inclina las poblaciones).',
            'El espaciamiento ε = kT ln 2 se evalúa en eV o julios como orden de magnitud físico.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La aplicación numérica limpia de la distribución de Boltzmann a un sistema de dos niveles con un espaciamiento elegido para dar poblaciones exactas: poblaciones, energía media y entropía molar.',
            },
            {
              kind: 'knowledge',
              text: 'La distribución del literal (c); la entropía de Gibbs del literal (a) escrita con las fracciones $p_i$; las constantes $k$ y $R$; la escala de energías moleculares ($kT\\approx0.0259$ eV a 300 K).',
            },
            {
              kind: 'approach',
              text: 'Calcular $e^{-\\varepsilon/kT}=e^{-\\ln2}=\\tfrac12$, construir $Z$, sacar las poblaciones, la energía y la entropía; cerrar comparando con el tope $k\\ln2$ de la distribución uniforme.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El espaciamiento.** $\\varepsilon=kT\\ln2$ con $T=300$ K:\n$$\\varepsilon=(1.381\\times10^{-23})(300)(0.6931)=2.87\\times10^{-21}\\ \\mathrm{J}\\approx0.018\\ \\mathrm{eV},$$\nun espaciamiento de escala molecular (comparable a niveles rotacionales): el dato es físicamente razonable.\n**Paso 2 — La función de partición.** Con $\\varepsilon_1=0$ y $\\varepsilon_2=\\varepsilon$, y usando $e^{-\\varepsilon/kT}=e^{-\\ln2}=\\tfrac12$:\n$$Z=1+e^{-\\varepsilon/kT}=1+\\tfrac12=\\tfrac32.$$\n**Paso 3 — Las poblaciones.**\n$$p_1=\\frac{1}{Z}=\\frac{2}{3},\\qquad p_2=\\frac{e^{-\\varepsilon/kT}}{Z}=\\frac{1/2}{3/2}=\\frac{1}{3}.$$\nDos de cada tres partículas en el nivel bajo; la razón de poblaciones es $p_2/p_1=e^{-\\ln2}=1/2$, como debe ser.\n**Paso 4 — La energía media.**\n$$\\langle\\varepsilon\\rangle=p_2\\,\\varepsilon=\\frac{\\varepsilon}{3}=\\frac{2.87\\times10^{-21}}{3}=9.6\\times10^{-22}\\ \\mathrm{J}\\approx0.006\\ \\mathrm{eV}$$\npor partícula.\n**Paso 5 — La entropía.** Con la forma de Gibbs del literal (a), $S=-Nk\\sum_i p_i\\ln p_i$:\n$$\\frac{S}{N}=-k\\left[\\frac23\\ln\\frac23+\\frac13\\ln\\frac13\\right]=k\\left[\\ln3-\\frac23\\ln2\\right]=0.636\\,k.$$\nPor mol: $S=0.636\\times8.314\\approx5.3$ J K$^{-1}$ mol$^{-1}$.\n**Paso 6 — Comparación con el tope.** Si $\\varepsilon/kT\\to0$ (es decir $T\\to\\infty$ a espaciamiento fijo), $p\\to(\\tfrac12,\\tfrac12)$ y $S/N\\to k\\ln2=0.693k$, que es el máximo posible para dos niveles ($R\\ln2=5.76$ J K$^{-1}$ mol$^{-1}$ por mol). El valor 0.636k está por debajo, como debe: a temperatura finita la restricción energética inclina las poblaciones hacia abajo y reduce el número de configuraciones accesibles; la entropía converge al tope solo cuando el techo energético deja de notarse.',
            },
            {
              kind: 'justification',
              text: 'El Paso 2 es el único cómputo «limpio» del problema: $e^{-\\ln2}=1/2$ es exacto, y de ahí que las poblaciones sean exactas ($2/3$ y $1/3$) — así se calibra un examen: los datos se eligen para que el álgebra cierre sin calculadora. El Paso 5 reutiliza la fórmula del literal (a): la entropía de una distribución no se recalcula desde la multinomial, se evalúa en el equilibrio. La desigualdad del Paso 6 es un control termodinámico: la entropía a $T$ finita no puede exceder la del límite de poblaciones iguales, que es la distribución uniforme (máxima entropía sin restricción energética efectiva).',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,Z=\\tfrac32,\\qquad(p_1,p_2)=\\left(\\tfrac23,\\tfrac13\\right),\\qquad\\langle\\varepsilon\\rangle=\\frac{\\varepsilon}{3}=9.6\\times10^{-22}\\ \\mathrm{J}\\,}$$\n$$\\boxed{\\,S=\\left[\\ln3-\\tfrac23\\ln2\\right]Nk=0.636\\,R\\approx5.3\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\ <\\ R\\ln2=5.76\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'Un espaciamiento de $kT\\ln2\\approx0.018$ eV a 300 K es exactamente el que deja un tercio de las partículas excitadas: esa es la escala en la que un sistema de dos niveles «siente» la temperatura ambiente. La comparación final enseña el papel de las restricciones: la entropía máxima sin más es la uniforme, pero el equilibrio con $U$ fijo la inclina; cuando $T$ crece, la inclinación se nota menos y las dos se acercan. Ese mismo sistema de dos niveles reaparece en el Simulacro 2 montado sobre el ensemble canónico, donde $Z$ (aquí una suma de dos términos) se convierte en la llave de toda la termodinámica.',
            },
          ],
          links: [
            { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
            { label: 'Nota 14p · Herramientas de distribuciones', lessonId: 'sm-14p' },
          ],
        },
      ],
      commonMistakes: [
        'Perder el signo del multiplicador: con la convención del curso (dS + αdN + βdU = 0) sale β = −1/T; escribir β = +1/T con esa convención invierte las poblaciones.',
        'Aplicar Stirling con signo equivocado: −ln N! aporta −N ln N + N, y ese +N es justamente el que completa el 5/2 de la entropía del gas ideal en el problema 4.',
        'En el diferencial, olvidar que Σ dnᵢ = dN y que Σ(nᵢ/N) = 1: sin esas dos identidades no se cancelan los términos extra y el dS queda sucio.',
        'Declarar «cada término es cero» antes de introducir los multiplicadores: los dnᵢ solo son independientes después de absorber las restricciones.',
        'Normalizar mal: e^{α/k} = 1/Z, no Z; el error invierte la distribución.',
      ],
      links: [
        { label: 'Nota 14 · Conceptos estadísticos', lessonId: 'sm-14' },
        { label: 'Nota 14p · Herramientas de distribuciones', lessonId: 'sm-14p' },
        { label: 'Nota 16 · El concepto de ensemble', lessonId: 'sm-16' },
      ],
    },

    // ════════════════════════════════════════════════════════════════════════
    // PROBLEMA 4 · Factor 1/N!, extensividad, paradoja de Gibbs y Sackur–Tetrode
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'p4',
      number: 4,
      points: 5,
      themeLabel: 'Sackur–Tetrode y extensividad',
      title: 'La corrección de Gibbs y la paradoja de la mezcla',
      statement:
        'Cuando el conteo del gas ideal se corrige por la indistinguibilidad de las partículas (factor $1/N!$ de Gibbs), el número de microestados de la capa de energía es\n$$\\Omega(E,V,N)=\\frac{1}{N!\\,h^{3N}}\\;V^{N}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}.$$\nUse $\\ln x!\\approx x\\ln x-x$ tanto para $N!$ como para $\\Gamma(3N/2)$, y desprecie el $-1$ del exponente. Para el literal final: $k=1.381\\times10^{-23}$ J/K, $h=6.626\\times10^{-34}$ J s, $N_A=6.022\\times10^{23}$ mol$^{-1}$, $R=8.314$ J K$^{-1}$ mol$^{-1}$.',
      minutes: 28,
      literals: [
        {
          id: 'a',
          prompt:
            'Demuestre que la entropía resultante es la fórmula de Sackur–Tetrode,\n$$S(E,V,N)=Nk\\left[\\ln\\!\\left(\\frac VN\\,\\frac{(4\\pi mE/3N)^{3/2}}{h^{3}}\\right)+\\frac52\\right],$$\nseñalando de dónde sale cada término constante: el $+N$ del Stirling de $N!$ y el $+3N/2$ del Stirling de la función Gamma.',
          expected:
            '$S=Nk\\left[\\ln\\frac VN\\left(\\frac{4\\pi mE}{3Nh^{2}}\\right)^{3/2}+\\frac52\\right]$ con $1+\\tfrac32=\\tfrac52$ de los términos lineales de Stirling',
          criteria: [
            'El logaritmo de Ω se descompone término a término: N ln V − ln N! − 3N ln h + (3N/2)ln(2πm) + (3N/2)ln E − ln Γ(3N/2).',
            'Stirling se aplica a las DOS piezas: ln N! ≈ N ln N − N y ln Γ(3N/2) ≈ (3N/2)ln(3N/2) − 3N/2.',
            'Los términos lineales +N y +3N/2 se suman en el 5/2 del corchete.',
            'Los logaritmos se agrupan hasta formar (V/N) y (4πmE/3N)^(3/2)/h³.',
            'El resultado es la fórmula pedida, no una forma «parecida» con V en lugar de V/N.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La entropía absoluta del gas ideal con el factor de Gibbs: la derivación completa de Sackur–Tetrode desde el $\\Omega$ corregido, con la contabilidad exacta de los términos constantes.',
            },
            {
              kind: 'knowledge',
              text: 'El logaritmo de $\\Omega$ del gas ideal (problema 2); Stirling doble ($\\ln N!$ y $\\ln\\Gamma$); el origen del factor $1/N!$: permutar partículas idénticas no genera microestados nuevos (Notas 18 y 19).',
            },
            {
              kind: 'approach',
              text: 'Tomar $\\ln\\Omega$ pieza por pieza, aplicar Stirling a $\\ln N!$ y a $\\ln\\Gamma(\\tfrac{3N}{2})$, agrupar los logaritmos en las combinaciones intensivas $(V/N)$ y $(E/N)$ y juntar las constantes lineales.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — El logaritmo por piezas.** Del $\\Omega$ dado (con $E^{3N/2-1}\\approx E^{3N/2}$):\n$$\\ln\\Omega=N\\ln V-\\ln N!-3N\\ln h+\\frac{3N}{2}\\ln(2\\pi m)+\\frac{3N}{2}\\ln E-\\ln\\Gamma\\!\\left(\\tfrac{3N}{2}\\right).$$\nCada factor aporta su logaritmo: $V^{N}\\to N\\ln V$; $h^{3N}\\to-3N\\ln h=-N\\ln h^{3}$; $\\pi^{3N/2}(2m)^{3N/2}\\to\\tfrac{3N}{2}\\ln(2\\pi m)$.\n**Paso 2 — Stirling en N!.**\n$$-\\ln N!\\approx-N\\ln N+N.$$\n**Paso 3 — Stirling en la Gamma.** Con $x=\\tfrac{3N}{2}$ y $\\ln\\Gamma(x)\\approx x\\ln x-x$:\n$$-\\ln\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)\\approx-\\frac{3N}{2}\\ln\\frac{3N}{2}+\\frac{3N}{2}.$$\n**Paso 4 — Juntar todo.**\n$$\\ln\\Omega\\approx N\\ln\\frac VN+\\frac{3N}{2}\\ln E+\\frac{3N}{2}\\ln(2\\pi m)-\\frac{3N}{2}\\ln\\frac{3N}{2}-N\\ln h^{3}+N+\\frac{3N}{2}.$$\n**Paso 5 — Las constantes lineales.** El $+N$ (Paso 2) y el $+3N/2$ (Paso 3) suman $\\tfrac{5N}{2}$: ese es el origen exacto del $5/2$ del corchete. Sin el factor $1/N!$ ese $+N$ no existiría y la constante sería $3/2$ (literal (c)).\n**Paso 6 — Agrupar los logaritmos.** Los términos con $E$:\n$$\\frac{3N}{2}\\left[\\ln E+\\ln(2\\pi m)-\\ln\\frac{3N}{2}\\right]=\\frac{3N}{2}\\ln\\frac{2\\pi mE}{3N/2}=\\frac{3N}{2}\\ln\\frac{4\\pi mE}{3N},$$\ndonde $2\\pi m\\times\\tfrac23=\\tfrac43\\pi m$. Reuniendo con el $N\\ln(V/N)-N\\ln h^{3}$ del Paso 4:\n$$\\ln\\Omega=N\\ln\\frac VN-N\\ln h^{3}+\\frac{3N}{2}\\ln\\frac{4\\pi mE}{3N}+\\frac{5N}{2}=N\\left[\\ln\\!\\left(\\frac VN\\,\\frac{(4\\pi mE/3N)^{3/2}}{h^{3}}\\right)+\\frac52\\right],$$\ndonde $N\\ln\\tfrac VN-N\\ln h^{3}=N\\ln\\left(\\tfrac VN\\,\\tfrac1{h^{3}}\\right)$ junta el volumen por partícula con la celda.\n**Paso 7 — La entropía.** Multiplicando por $k$:\n$$S(E,V,N)=Nk\\left[\\ln\\!\\left(\\frac VN\\,\\frac{(4\\pi mE/3N)^{3/2}}{h^{3}}\\right)+\\frac52\\right].$$\nEs la fórmula de Sackur–Tetrode: absoluta (sin constantes ajustables) y extensa (literal siguiente).',
            },
            {
              kind: 'justification',
              text: 'La única diferencia con el conteo del problema 2 es el $-\\ln N!$ del Paso 1, y es física, no contable: para partículas idénticas, las $N!$ permutaciones de etiquetas son el mismo microestado (Notas 18 y 19); sin esa división se sobreconta. Stirling se aplica por igual a las dos factoriales generalizadas porque tanto $N$ como $3N/2$ son grandes en el régimen termodinámico. La contabilidad del Paso 5 es el control de que nada se perdió: $1+\\tfrac32=\\tfrac52$ exactamente.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,S(E,V,N)=Nk\\left[\\ln\\!\\left(\\frac VN\\,\\frac{(4\\pi mE/3N)^{3/2}}{h^{3}}\\right)+\\frac52\\right]\\,}$$\n(la forma equivalente con $E=\\tfrac32NkT$: $S=Nk\\left[\\ln\\frac VN\\left(\\tfrac{2\\pi mkT}{h^{2}}\\right)^{3/2}+\\tfrac52\\right]$.)',
            },
            {
              kind: 'interpretation',
              text: 'La entropía quedó en función de las variables intensivas por partícula ($V/N$ y $E/N$): esa es la firma de la extensividad, que el literal (b) demuestra y el (c) pone a prueba. La fórmula es absoluta: fija el cero de la entropía del gas ideal monoatómico sin constante arbitraria (la celda $h^{3}$ por partícula la fija la mecánica cuántica). El examen real de este curso dejó el $N!$ como un hueco — apareció en el recuadro final sin derivarse; este problema lo cierra.',
            },
          ],
          links: [
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
            { label: 'Nota 13pp · La función Gamma', lessonId: 'sm-13pp' },
          ],
        },
        {
          id: 'b',
          prompt:
            'Demuestre que esta entropía es extensa: $S(\\lambda E,\\lambda V,\\lambda N)=\\lambda\\,S(E,V,N)$ para todo $\\lambda>0$. Señale exactamente qué se cancela dentro del logaritmo y qué papel juega el factor $1/N!$ en esa cancelación.',
          usesFrom: 'la Sackur–Tetrode del literal (a)',
          expected:
            '$S(\\lambda E,\\lambda V,\\lambda N)=\\lambda S(E,V,N)$: dentro del logaritmo, $\\lambda V/\\lambda N=V/N$ y $4\\pi m\\,\\lambda E/(3\\,\\lambda N)=4\\pi mE/3N$; el $1/N!$ es lo que produce el $V/N$',
          criteria: [
            'Se escala el argumento completo (λE, λV, λN), no solo una variable.',
            'Se muestra que λV/λN = V/N y que λE/λN = E/N (los cocientes son intensivos).',
            'El factor λ sale limpio del corchete multiplicando a N.',
            'Se identifica el 1/N! como el origen del N del denominador (sin él quedaría λV).',
            'Se enuncia qué significa extensividad: duplicar el sistema duplica la entropía.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La prueba de extensividad de Sackur–Tetrode: duplicar (o escalar por cualquier $\\lambda$) el sistema duplica exactamente la entropía.',
            },
            {
              kind: 'knowledge',
              text: 'La fórmula del literal (a); el concepto de variable intensiva ($V/N$, $E/N$) frente a extensiva ($S$, $E$, $V$, $N$); la exigencia termodinámica de aditividad $S_{1+2}=S_1+S_2$ para sistemas independientes.',
            },
            {
              kind: 'approach',
              text: 'Evaluar la fórmula en $(\\lambda E,\\lambda V,\\lambda N)$ y verificar que todos los $\\lambda$ internos se cancelan; el $\\lambda N$ del prefactor es lo que produce la proporcionalidad exacta.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Evaluar en el sistema escalado.**\n$$S(\\lambda E,\\lambda V,\\lambda N)=\\lambda N k\\left[\\ln\\!\\left(\\frac{\\lambda V}{\\lambda N}\\,\\frac{(4\\pi m\\,\\lambda E/3\\,\\lambda N)^{3/2}}{h^{3}}\\right)+\\frac52\\right].$$\n**Paso 2 — Dentro del primer cociente.** $\\lambda V/\\lambda N=V/N$: el $\\lambda$ del numerador cancela el del denominador. El volumen por partícula es intensivo.\n**Paso 3 — Dentro del segundo cociente.** $4\\pi m\\,\\lambda E/(3\\,\\lambda N)=4\\pi mE/3N$: de nuevo, energía y número de partículas escalan juntos y su cociente (la energía por partícula) es intensivo. La masa $m$ es la misma: es la misma sustancia.\n**Paso 4 — La cancelación total.** El argumento del logaritmo queda idéntico al original; el único $\\lambda$ que sobrevive es el del prefactor $\\lambda N$:\n$$S(\\lambda E,\\lambda V,\\lambda N)=\\lambda\\,Nk\\left[\\ln\\!\\left(\\frac VN\\,\\frac{(4\\pi mE/3N)^{3/2}}{h^{3}}\\right)+\\frac52\\right]=\\lambda\\,S(E,V,N).$$\n**Paso 5 — El papel del $1/N!$.** La cancelación del Paso 2 usa el $N$ del denominador, y ese $N$ provino del $-N\\ln N$ del Stirling de $-\\ln N!$. Sin el factor de Gibbs, dentro del logaritmo quedaría $\\lambda V$ (sin dividir) y sobreviviría un término $\\lambda Nk\\ln\\lambda$: la entropía dejaría de ser extensa — es el literal (c).',
            },
            {
              kind: 'justification',
              text: 'La extensividad no es una propiedad estética: la termodinámica exige que la entropía sea aditiva, $S_{\\text{total}}=S_1+S_2$, para dos porciones independientes del mismo gas en el mismo estado. La prueba es algebra pura una vez la fórmula está en variables por partícula; y la clave física es que $E$ y $N$ escalan juntos (el duplicar el sistema duplica también la energía total a igual energía por partícula).',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,S(\\lambda E,\\lambda V,\\lambda N)=\\lambda\\,S(E,V,N)\\quad\\forall\\,\\lambda>0\\,}$$\nLa cancelación: $\\lambda V/\\lambda N=V/N$ y $\\lambda E/\\lambda N=E/N$; el $V/N$ interno existe gracias al $1/N!$.',
            },
            {
              kind: 'interpretation',
              text: 'Extensiva quiere decir reproducible: dos vasos idénticos de gas al mismo estado tienen exactamente el doble de entropía que uno, como el experimento exige. La prueba muestra además la estructura correcta de cualquier entropía estadística: función de las variables intensivas, multiplicada por $N$. Cuando una fórmula candidata no tiene esa forma, algo está sobrecontado — el literal (c) convierte esa observación en una paradoja cuantitativa.',
            },
          ],
          links: [
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
            { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
          ],
        },
        {
          id: 'c',
          prompt:
            'Ahora omita el factor $1/N!$: demuestre que la entropía resultante,\n$$S\'=Nk\\left[\\ln\\!\\left(\\frac{V}{h^{3}}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right)+\\frac32\\right],$$\nno es extensa y que, al mezclar dos porciones idénticas del mismo gas ($(N,V,E)+(N,V,E)$ a la misma temperatura), predeciría un cambio de entropía $\\Delta S\'=2Nk\\ln2=2R\\ln2\\approx11.5$ J K$^{-1}$ mol$^{-1}$. Muestre que con el factor $1/N!$ el resultado correcto es $\\Delta S=0$, y compare el valor espurio con la entropía de mezcla real de dos gases diferentes.',
          usesFrom: 'el método del literal (a) y la extensividad del literal (b)',
          expected:
            "$S\'(2E,2V,2N)-2S\'(E,V,N)=2Nk\\ln2\\neq0$ (espuria); con $1/N!$, $\\Delta S=0$; el valor espurio $2R\\ln2$ coincide con la mezcla real de dos gases diferentes",
          criteria: [
            'Se verifica que S′ es la fórmula que queda sin el −ln N! (constante 3/2 y V sin dividir).',
            'El escalado S′(2E,2V,2N) se hace completo y produce 2S′ + 2Nk ln 2.',
            'La identificación del ΔS espurio usa el escenario de mezcla (2N,2V,2E) menos dos veces el original.',
            'Se concluye ΔS = 0 con el factor correcto, vía la extensividad del literal (b).',
            'Se señala que el valor espurio coincide con la entropía de mezcla real de gases diferentes: la fórmula sin N! no distingue idéntico de diferente.',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La paradoja de Gibbs cuantificada: sin el factor $1/N!$, la mezcla de un gas consigo mismo produciría entropía de la nada; con él, $\\Delta S=0$.',
            },
            {
              kind: 'knowledge',
              text: 'La derivación del literal (a) sin el término $-\\ln N!$ (que es exactamente el resultado de la Nota 15, con $V$ sin dividir y constante $3/2$); la extensividad del literal (b); la entropía de mezcla de dos gases diferentes ($2Nk\\ln2$ a volúmenes iguales).',
            },
            {
              kind: 'approach',
              text: 'Repetir la derivación de (a) suprimiendo el $-\\ln N!$, escalar $(E,V,N)\\to(2E,2V,2N)$ y calcular el exceso frente a $2S\'$; interpretar el exceso como entropía de mezcla espuria; cerrar con el caso corregido.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — La fórmula sin Gibbs.** Si en el Paso 1 del literal (a) se suprime $-\\ln N!$, no aparece el $-N\\ln N+N$; el $+N$ falta (la constante baja de $5/2$ a $3/2$) y el $V$ no se divide entre $N$:\n$$S\'=Nk\\left[\\ln\\!\\left(\\frac{V}{h^{3}}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right)+\\frac32\\right].$$\nEs exactamente la forma de la Nota 15: el hueco del $N!$ del curso.\n**Paso 2 — Escalar sin el factor.**\n$$S\'(2E,2V,2N)=2Nk\\left[\\ln\\!\\left(\\frac{2V}{h^{3}}\\left(\\frac{4\\pi m\\,2E}{3\\cdot2N}\\right)^{3/2}\\right)+\\frac32\\right].$$\nDentro del paréntesis interno el 2 de $E$ cancela el de $N$; pero el $2V$ sobrevive:\n$$S\'(2E,2V,2N)=2Nk\\left[\\ln\\!\\left(\\frac{V}{h^{3}}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right)+\\ln2+\\frac32\\right]=2S\'(E,V,N)+2Nk\\ln2.$$\n**Paso 3 — La mezcla de un gas consigo mismo.** Dos porciones idénticas $(N,V,E)$, la misma sustancia, la misma temperatura, separadas por una pared; se retira la pared y el sistema final es $(2N,2V,2E)$. El conteo sin Gibbs predeciría\n$$\\Delta S\'=S\'(2E,2V,2N)-2S\'(E,V,N)=2Nk\\ln2.$$\nPara un mol de cada porción ($N=N_A$):\n$$\\Delta S\'=2R\\ln2=2(8.314)(0.6931)=11.5\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\neq0:$$\nse crearía entropía de la nada al retirar una pared entre dos mitades del MISMO gas.\n**Paso 4 — Con el factor de Gibbs.** Por la extensividad demostrada en el literal (b), $S(2E,2V,2N)=2S(E,V,N)$, así que\n$$\\Delta S=S(2E,2V,2N)-2S(E,V,N)=0,$$\ncomo exige el experimento: retirar la partición de un gas idéntico a sí mismo no produce flujo de calor, ni trabajo, ni cambio de estado observable.\n**Paso 5 — El contraste fino.** El valor espurio $2Nk\\ln2$ coincide exactamente con la entropía de mezcla REAL de dos gases DIFERENTES (cada uno se expande libremente de $V$ a $2V$ a la misma $T$: $\\Delta S=2Nk\\ln2$). La fórmula sin $N!$ asigna a la mezcla de idénticos la misma entropía que a la de diferentes: no distingue «idéntico» de «diferente». Esa es la paradoja de Gibbs en su forma más aguda, y el factor $1/N!$ es lo que la resuelve.',
            },
            {
              kind: 'justification',
              text: 'El Paso 2 es el mismo álgebra del literal (b) con una pieza menos: el lector debe ver que la única diferencia entre las dos fórmulas es el destino del factor $\\lambda$ (o 2) del volumen. La exigencia $\\Delta S=0$ para idénticos es experimental: no hay forma termodinámica de detectar que la pared se retiró (ninguna variable de estado cambia). El Paso 5 no es un adorno: muestra que el $1/N!$ no elimina la entropía de mezcla donde sí debe existir (gases diferentes), solo donde no debe (idénticos).',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\Delta S\'=2Nk\\ln2=2R\\ln2\\approx11.5\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\ \\ (\\text{espurio, sin }N!)\\,}$$\n$$\\boxed{\\,\\Delta S=0\\ \\ \\text{con el factor }1/N!\\ \\ \\text{(mezcla de idénticos)}\\,}$$',
            },
            {
              kind: 'interpretation',
              text: 'La paradoja operó históricamente como una máquina de descubrimientos: forzó a Gibbs a introducir el $1/N!$ medio siglo antes de que la mecánica cuántica explicara por qué (las partículas idénticas son indistinguibles: permutarlas no genera un estado nuevo). Para el examen, la lección es operativa: el $N!$ no es un ajuste cosmético, es la pieza que hace que el conteo reproduzca la termodinámica — y su ausencia produce un número medible y falso (11.5 J/K por mol).',
            },
          ],
          links: [
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
            { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
          ],
        },
        {
          id: 'd',
          prompt:
            'Evalúe $S$ para un mol de helio ($m=6.65\\times10^{-27}$ kg) a $T=300$ K y $P=1.00\\times10^{5}$ Pa, usando $E=\\tfrac32NkT$ (que se obtiene de $\\partial S/\\partial E=1/T$ aplicado a la fórmula del literal (a)) para pasar a la forma en temperatura, y compare con el valor tabulado $S\\approx126$ J K$^{-1}$ mol$^{-1}$ para He gaseoso en condiciones estándar.',
          usesFrom: 'la Sackur–Tetrode del literal (a)',
          expected:
            '$V/N=kT/P=4.14\\times10^{-26}$ m³, $(2\\pi mkT/h^{2})^{3/2}=7.8\\times10^{30}$ m⁻³, $S/Nk=15.2$ y $S\\approx126$ J K$^{-1}$ mol$^{-1}$, consistente con la tabla',
          criteria: [
            'La conversión E → T usa 4πmE/3N = 2πmkT, no sustituye E numéricamente en la forma en E.',
            'El volumen por partícula sale del gas ideal: V/N = kT/P = 4.14×10⁻²⁶ m³.',
            'Las potencias de diez se manejan por separado (coeficiente y exponente) hasta el final.',
            'El argumento del logaritmo queda adimensional: (V/N)·(2πmkT/h²)^{3/2} ≈ 3.2×10⁵.',
            'El resultado final 126 J/K·mol se compara con la tabla y se declara la coincidencia (o la desviación).',
          ],
          solution: [
            {
              kind: 'asked',
              text: 'La evaluación numérica realista de Sackur–Tetrode: la entropía absoluta de un mol de helio a 300 K y 1 bar, con toda la cadena de potencias de diez, contra el valor tabulado.',
            },
            {
              kind: 'knowledge',
              text: 'La forma en temperatura de Sackur–Tetrode; la relación $E=\\tfrac32NkT$ (problema 2, literal (c)); el volumen molar del gas ideal $V/N=kT/P$; los valores de $k$, $h$, $N_A$, $R$.',
            },
            {
              kind: 'approach',
              text: 'Pasar la fórmula a la forma en $T$; calcular $V/N$ del gas ideal; calcular el factor térmico $(2\\pi mkT/h^{2})^{3/2}$ separando coeficiente y exponente; multiplicar, tomar logaritmo y cerrar con $R$.',
            },
            {
              kind: 'development',
              text: '**Paso 1 — Pasar a la forma en T.** De $\\partial S/\\partial E=1/T$ con la $S$ del literal (a): $\\partial S/\\partial E=Nk\\cdot\\tfrac32/E$, así que $E=\\tfrac32NkT$. Sustituyendo $4\\pi mE/3N=4\\pi m(\\tfrac32kT)/3=2\\pi mkT$:\n$$S=Nk\\left[\\ln\\!\\left(\\frac VN\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}\\right)+\\frac52\\right].$$\n**Paso 2 — El volumen por partícula.** Del gas ideal con $E=\\tfrac32NkT$ (problema 2): $PV=NkT$, así que\n$$\\frac VN=\\frac{kT}{P}=\\frac{(1.381\\times10^{-23})(300)}{1.00\\times10^{5}}=\\frac{4.14\\times10^{-21}}{10^{5}}=4.14\\times10^{-26}\\ \\mathrm{m^{3}}.$$\n**Paso 3 — El factor térmico.** Numerador: $2\\pi mkT=2\\pi(6.65\\times10^{-27})(4.14\\times10^{-21})=1.73\\times10^{-46}$ kg² m² s⁻² (con $2\\pi m=4.18\\times10^{-26}$ kg). Denominador: $h^{2}=(6.626\\times10^{-34})^{2}=4.39\\times10^{-67}$ J²s².\n$$\\frac{2\\pi mkT}{h^{2}}=\\frac{1.73\\times10^{-46}}{4.39\\times10^{-67}}=3.94\\times10^{20}\\ \\mathrm{m^{-2}}.$$\nElevando a $3/2$: primero el coeficiente, $3.94^{3/2}=3.94\\times\\sqrt{3.94}=3.94\\times1.99\\approx7.8$; después el exponente, $10^{20\\cdot3/2}=10^{30}$:\n$$\\left(3.94\\times10^{20}\\right)^{3/2}=7.8\\times10^{30}\\ \\mathrm{m^{-3}}.$$\n**Paso 4 — El argumento del logaritmo.**\n$$\\frac VN\\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}=(4.14\\times10^{-26})(7.8\\times10^{30})=3.2\\times10^{5}$$\n(adimensional, como debe: m³ × m⁻³).\n**Paso 5 — El logaritmo.** $\\ln(3.2\\times10^{5})=\\ln3.2+5\\ln10=1.16+11.51=12.7$. Con el $+5/2$:\n$$\\frac SN=k\\left[12.7+2.5\\right]=15.2\\,k.$$\n**Paso 6 — La entropía molar.** $S=15.2\\,Nk=15.2\\,R$ (para un mol, $Nk=N_Ak=R$):\n$$S=15.2\\times8.314=126\\ \\mathrm{J\\,K^{-1}mol^{-1}}.$$\n**Paso 7 — Comparación con la tabla.** El valor tabulado para He gaseoso en condiciones estándar es $S\\approx126.15$ J K$^{-1}$ mol$^{-1}$ (298 K, 1 bar): la coincidencia es del orden del 0.1%. Un conteo puro de celdas de fase — geometría de la bola $3N$ más la celda $h^{3}$ por partícula y el $1/N!$ — reproduce la entropía absoluta medida en calorimetría.',
            },
            {
              kind: 'justification',
              text: 'Cada potencia de diez se manejó por separado (coeficiente y exponente): así se hace la aritmética «en la hoja de examen», y así se detectan los errores de escala de inmediato. La adimensionalidad del argumento del logaritmo (Paso 4) es el control de unidades del cálculo completo: si el argumento no sale adimensional, algún factor $h$ o $m$ está mal colocado. La comparación final es legítima porque el helio a 300 K es un gas noble casi ideal: sin grados internos (monoatómico), las correcciones cuánticas al conteo son mínimas.',
            },
            {
              kind: 'result',
              text: '$$\\boxed{\\,\\frac SN=15.2\\,k,\\qquad S=15.2\\,R\\approx1.26\\times10^{2}\\ \\mathrm{J\\,K^{-1}mol^{-1}}\\,}$$\nTabla: $S(\\mathrm{He},\\,298\\ \\mathrm{K},\\,1\\ \\mathrm{bar})=126.15$ J K$^{-1}$ mol$^{-1}$ — coincidencia al 0.1%.',
            },
            {
              kind: 'interpretation',
              text: 'El número $S/Nk\\approx15$ dice que cada partícula del gas explora del orden de $e^{15}\\approx3\\times10^{6}$ celdas de fase: por eso la entropía es enorme aunque «no se vea». La concordancia con la tabla valida de un golpe toda la cadena del simulacro: espacio de fases, Cavalieri, N-esfera, Gamma, Stirling y el factor de Gibbs. Para moléculas (nitrógeno, por ejemplo) el mismo método exige sumar los grados internos: rotación y vibración — exactamente el trabajo del Simulacro 2.',
            },
          ],
          links: [
            { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
            { label: 'Nota 13p · Estados con energía menor que E', lessonId: 'sm-13p' },
          ],
        },
      ],
      commonMistakes: [
        'Olvidar que el +N del Stirling de −ln N! y el +3N/2 del Stirling de −ln Γ(3N/2) se suman: 1 + 3/2 = 5/2 en el corchete. Con 3/2 se obtiene la fórmula SIN Gibbs (la de la Nota 15), que no es extensa.',
        'Dejar V (en vez de V/N) dentro del logaritmo: es exactamente el error que produce la entropía de mezcla espuria del literal (c).',
        'En la parte numérica, no verificar la adimensionalidad del argumento del logaritmo, o mezclar las potencias de diez del coeficiente y del exponente al elevar a 3/2.',
        'Sustituir E numéricamente en la forma en E en lugar de convertir primero con E = (3/2)NkT, lo que complica innecesariamente las potencias de diez.',
        'Concluir que la corrección de Gibbs «ajusta» la extensividad cambiando la celda h: la celda es una constante física; lo que se corrige es el conteo (1/N!), no la celda.',
      ],
      links: [
        { label: 'Nota 15 · Entropía del gas ideal', lessonId: 'sm-15' },
        { label: 'Nota 19 · Distribuciones y el criterio q^N/N!', lessonId: 'sm-19' },
        { label: 'Nota 13pp · La función Gamma', lessonId: 'sm-13pp' },
      ],
    },
  ],
}
