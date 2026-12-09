// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 18a «McQuarrie Ch 17 — Boltzmann Factor and
// Partition Functions» (material de referencia del profesor)
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-c.ts, sm-18a) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (sílabo,
// procedencia). La ficha base ya trae viñeta, montaje, derivación guiada,
// resultados clave, escalera de pistas y preguntas de examen — este archivo
// NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base de esta clase es el
// capítulo 17 COMPLETO del McQuarrie (*Physical Chemistry: A Molecular
// Approach*, pp. 693–722), impreso y entregado por el profesor junto con la
// Nota 18 — la fuente impresa de lo que las Notas 16 y 18 desarrollan a mano.
// Los tres ejemplos son los Examples 17-1, 17-3 y 17-4 del propio capítulo
// (protón en B_z, cristal de Einstein, van der Waals), aquí desplegados paso
// a paso; los ejercicios toman sus enunciados del banco de problemas 17-2,
// 17-19 y 17-38 del mismo capítulo (soluciones desarrollo propio), más un
// ejercicio conceptual que une las dos rutas al factor de Boltzmann, conforme
// a DIDACTIC_ORIENTATION.md. Sin fecha de clase propia: es material de
// referencia (entregado con la clase del 9-4-2025, Nota 18).

import type { SmLessonEnrichment } from '../types'

export const ENRICH_18A: SmLessonEnrichment = {
  objectives: [
    'Seguir la deducción funcional del factor de Boltzmann (§17-1): la razón $\\frac{a_2}{a_1}$ solo puede depender de $E_1-E_2$ (arbitrariedad del cero de energía), las razones se componen multiplicativamente ($f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)$) y eso fuerza la exponencial.',
    'Normalizar hasta $p_j=e^{-\\beta E_j}/Q$ y manejar la doble vida de $\\beta$: el libro la posterga («later we will present several different arguments»); el curso la cierra con la primera ley en la Nota 14 — dos rutas al mismo factor.',
    'Aplicar las recetas $\\langle E\\rangle=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}=k_BT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$, $C_V=\\left(\\frac{\\partial\\langle E\\rangle}{\\partial T}\\right)_{N,V}$ y $\\langle P\\rangle=k_BT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,\\beta}$ a ejemplos con física real: el protón en un campo, el O₂, el diamante de Einstein y la van der Waals.',
    'Factorizar $Q$ para partículas independientes ($Q=q^N$ distinguibles; $Q=q^N/N!$ idénticas) con el criterio del límite clásico $\\frac NV\\left(\\frac{h^2}{8mk_BT}\\right)^{3/2}\\ll1$ (17.40) y su tabla de números — y reconocer la «Boltzmann statistics» como un RÉGIMEN, no una ley aparte.',
    'Descomponer la función de partición molecular $q=q_\\text{trans}q_\\text{rot}q_\\text{vib}q_\\text{elec}$ distinguiendo estados de niveles ($q=\\sum_jg_je^{-\\varepsilon_j/k_BT}$ con las degeneraciones $g_j$) — el puente hacia la espectroscopia.',
    'Usar las fluctuaciones $\\sigma_E^2=k_BT^2C_V$ y $\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$ (problema 17-38) como justificación interna del postulado «the ensemble average = observed value» y de la equivalencia de ensembles.',
  ],

  examples: [
    {
      id: 'ex18a-1',
      title: 'Example 17-1: el protón en el campo B_z (y su lectura cosh/tanh)',
      source: 'professor',
      statement:
        'El ejemplo insignia del capítulo — y el puente con el espín ½ de la parte de mecánica cuántica. Un protón (espín ½) en un campo $B_z$. (a) Escriba los dos niveles y la función de partición $Q(T,B_z)$. (b) Calcule $\\langle E\\rangle$ con la receta 17.20 y reescríbala con las funciones cosh/tanh (la forma que pide el problema 17-5). (c) Discuta los límites $T\\to0$ y $T\\to\\infty$ y léalos físicamente (la Figura 17.2 ES esta curva). (d) Con $\\gamma=26.7522\\times10^7$ rad·T⁻¹·s⁻¹ (problema 17-8), estime la escala de energía $\\hbar\\gamma B_z/k_B$ para $B_z=5$ T y comente la razón $N_\\uparrow/N_\\downarrow$ a temperatura ambiente.',
      solution: [
        '**(a) Dos niveles y su Q.** Para un núcleo de espín ½ en campo $B_z$ la energía toma dos valores, $E_{\\pm\\frac12}=\\pm\\frac12\\hbar\\gamma B_z$ (el espín paralelo al campo y el antiparalelo), con $\\gamma$ la razón giromagnética. La función de partición tiene solo dos términos:\n$$Q=e^{\\beta\\hbar\\gamma B_z/2}+e^{-\\beta\\hbar\\gamma B_z/2}$$\n— y sumando y restando exponenciales se reconoce el coseno hiperbólico: $Q=2\\cosh\\left(\\frac{\\beta\\hbar\\gamma B_z}{2}\\right)$ (la forma del problema 17-5).',
        '**(b) La energía media.** $\\langle E\\rangle=-\\frac{\\partial\\ln Q}{\\partial\\beta}=-\\frac1Q\\frac{\\partial Q}{\\partial\\beta}$; derivando término a término, $\\frac{\\partial Q}{\\partial\\beta}=\\frac{\\hbar\\gamma B_z}{2}\\left(e^{\\beta\\hbar\\gamma B_z/2}-e^{-\\beta\\hbar\\gamma B_z/2}\\right)$, así que\n$$\\langle E\\rangle=-\\frac{\\hbar\\gamma B_z}{2}\\;\\frac{e^{\\beta\\hbar\\gamma B_z/2}-e^{-\\beta\\hbar\\gamma B_z/2}}{e^{\\beta\\hbar\\gamma B_z/2}+e^{-\\beta\\hbar\\gamma B_z/2}}=-\\frac{\\hbar\\gamma B_z}{2}\\tanh\\left(\\frac{\\beta\\hbar\\gamma B_z}{2}\\right)$$\n— la forma del problema 17-6. La energía media es el desequilibrio de poblaciones $\\left(p_{+\\frac12}-p_{-\\frac12}\\right)$ multiplicado por el semiancho del doblete $\\frac{\\hbar\\gamma B_z}{2}$, con signo menos porque el nivel bajo es el que más se puebla.',
        '**(c) Los límites.** $T\\to0$ ($\\beta\\to\\infty$): $\\tanh\\to1$, $\\langle E\\rangle\\to-\\frac{\\hbar\\gamma B_z}{2}$ — todo el ensemble en el fundamental: sin energía térmica, el protón se alinea con certeza con el campo. $T\\to\\infty$ ($\\beta\\to0$): $\\tanh x\\approx x\\to0$, $\\langle E\\rangle\\to0$ — poblaciones iguales: el campo ya no puede distinguir arriba de abajo. Entre ambos extremos, la curva suave de la Figura 17.2: el desequilibrio decae con la temperatura.',
        '**(d) La escala numérica del NMR.** Con los datos del problema 17-8: $\\hbar\\gamma B_z=(1.055\\times10^{-34})(26.75\\times10^{7})(5)\\approx1.4\\times10^{-25}$ J, es decir $\\hbar\\gamma B_z/k_B\\approx0.01$ K. A temperatura ambiente ($300$ K), $N_\\uparrow/N_\\downarrow=e^{-\\hbar\\gamma B_z/k_BT}=e^{-0.01/300}\\approx1-3\\times10^{-5}$: el exceso de población alineada es de una parte en $10^5$. Esa minucia es toda la señal de la resonancia magnética — y la razón de que el NMR necesite imanes grandes y técnica de promediado.',
      ],
      result: 'Q=2\\cosh\\left(\\frac{\\beta\\hbar\\gamma B_z}{2}\\right)\\qquad\\langle E\\rangle=-\\frac{\\hbar\\gamma B_z}{2}\\tanh\\left(\\frac{\\beta\\hbar\\gamma B_z}{2}\\right)',
    },
    {
      id: 'ex18a-2',
      title: 'Example 17-3: el modelo de Einstein del cristal y la ley de Dulong–Petit',
      source: 'professor',
      statement:
        'El modelo de 1907: $N$ átomos en sitios de red, cada uno vibrando como oscilador armónico 3D de frecuencia $\\nu$, con energía de sublimación $U_0$ a 0 K. La función de partición (derivada en el problema 17-20) es $Q=e^{-\\beta U_0}\\left(\\frac{e^{-\\beta h\\nu/2}}{1-e^{-\\beta h\\nu}}\\right)^{3N}$. (a) Calcule $U$ con la receta 17.20 e identifique sus tres términos. (b) Derive la capacidad calorífica molar $\\bar C_V$ (ec. 17.29). (c) Tome el límite de alta temperatura con $e^x\\approx1+x$ y recupere la ley de Dulong–Petit $3R=24.9$ J·K⁻¹·mol⁻¹. (d) Evalúe con el diamante ($\\nu=2.75\\times10^{13}$ s⁻¹, Figura 17.4): ¿qué da el modelo a 300 K y por qué el diamante «violaba» la ley de Dulong–Petit?',
      solution: [
        '**(a) La energía y sus tres términos.** $\\ln Q=-\\beta U_0-\\frac{3N}{2}\\beta h\\nu-3N\\ln(1-e^{-\\beta h\\nu})$ (el logaritmo de la potencia $3N$ reparte el factor a cada oscilador). Derivando respecto a $\\beta$:\n$$U=-\\frac{\\partial\\ln Q}{\\partial\\beta}=U_0+\\frac{3Nh\\nu}{2}+\\frac{3Nh\\nu\\,e^{-\\beta h\\nu}}{1-e^{-\\beta h\\nu}}$$\n— los tres términos del libro: la energía de sublimación $U_0$, el punto cero $\\frac{3Nh\\nu}{2}$ de $N$ osciladores tridimensionales, y el aumento térmico (una geométrica de términos: $h\\nu$, $2h\\nu$, …, con pesos de Boltzmann decrecientes).',
        '**(b) La capacidad calorífica.** $C_V=\\left(\\frac{\\partial U}{\\partial T}\\right)_{N,V}=-\\frac1{k_BT^2}\\frac{\\partial U}{\\partial\\beta}$ (regla de la cadena con $\\beta=1/k_BT$). Aplicándola al tercer término de $U$ — la derivada del cociente genera los dos sumandos del libro — se recoge\n$$\\bar C_V=3R\\left(\\frac{h\\nu}{k_BT}\\right)^2\\frac{e^{-h\\nu/k_BT}}{\\left(1-e^{-h\\nu/k_BT}\\right)^2}$$\npara un mol ($N=N_A$, $N_Ak_B=R$): la ec. 17.29. Conviene verla como $\\bar C_V=3R\\left(\\frac{u/2}{\\sinh(u/2)}\\right)^2$ con $u=h\\nu/k_BT$: mismo contenido, forma compacta.',
        '**(c) El límite de Dulong–Petit.** Para $T$ alta, $u=h\\nu/k_BT$ es pequeño; con $e^x\\approx1+x$: el numerador $e^{-u}\\approx1-u$ y el denominador $(1-e^{-u})^2\\approx u^2$, de modo que\n$$\\bar C_V\\approx3R\\,u^2\\,\\frac{1}{u^2}=3R=24.9\\ \\text{J}\\,\\text{K}^{-1}\\text{mol}^{-1}$$\n— la ley de Dulong y Petit, que jugó su papel histórico en la determinación de masas atómicas en el siglo XIX.',
        '**(d) El diamante.** Con $\\nu=2.75\\times10^{13}$ s⁻¹: $h\\nu/k_B\\approx1320$ K — la «temperatura de Einstein» del diamante es cuatro veces la ambiente. A 300 K, $u\\approx4.4$ y el modelo da $\\bar C_V\\approx6$ J·K⁻¹·mol⁻¹, en acuerdo con los datos de la Figura 17.4 (y con el valor experimental, alrededor de 6.1). Ese es el punto histórico: el diamante a temperatura ambiente está en pleno régimen cuántico — su salto vibracional $h\\nu$ es grande frente a $k_BT$, casi nada se excita, y el $C_V$ queda MUY por debajo de $3R$; la ley de Dulong–Petit solo era universal para sólidos de $\\nu$ pequeña o a $T$ altas.',
      ],
      result: '\\bar C_V=3R\\left(\\frac{h\\nu}{k_BT}\\right)^2\\frac{e^{-h\\nu/k_BT}}{\\left(1-e^{-h\\nu/k_BT}\\right)^2}\\ \\xrightarrow[{T\\to\\infty}]{}\\ 3R=24.9\\ \\text{J}\\,\\text{K}^{-1}\\text{mol}^{-1}',
    },
    {
      id: 'ex18a-3',
      title: 'Example 17-4: reconocer la van der Waals desde la función de partición',
      source: 'professor',
      statement:
        'El clásico «lee la ecuación de estado desde $Q$» (el mismo ejercicio que la Nota 19 del curso retomará con su propia $Q$). Dada\n$$Q(N,V,\\beta)=\\frac1{N!}\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3N/2}(V-Nb)^N e^{\\beta aN^2/V}$$\ncon $a$ y $b$ constantes: (a) escriba $\\ln Q$ y separe lo que depende de $V$; (b) aplique $\\langle P\\rangle=k_BT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,\\beta}$; (c) reordene e identifique la ecuación de estado; (d) lea físicamente qué hacen $a$ y $b$.',
      solution: [
        '**(a) El logaritmo.**\n$$\\ln Q=N\\ln(V-Nb)+\\frac{\\beta aN^2}{V}+\\text{términos que dependen solo de } N \\text{ y } \\beta$$\n— el prefactor traslacional $\\frac1{N!}\\left(\\frac{2\\pi m}{h^2\\beta}\\right)^{3N/2}$ no toca $V$ y no entrará en la derivada.',
        '**(b) La derivada.** $\\frac{\\partial\\ln Q}{\\partial V}=\\frac{N}{V-Nb}-\\frac{\\beta aN^2}{V^2}$ (el primer término por la regla de la cadena en $\\ln(V-Nb)$; el segundo por derivar $1/V$), así que\n$$\\langle P\\rangle=k_BT\\left(\\frac{N}{V-Nb}-\\frac{\\beta aN^2}{V^2}\\right)=\\frac{Nk_BT}{V-Nb}-\\frac{aN^2}{V^2}$$',
        '**(c) La identificación.** Pasando el último término a la izquierda y multiplicando por $(V-Nb)$:\n$$\\left(P+\\frac{aN^2}{V^2}\\right)(V-Nb)=Nk_BT$$\n— la ecuación de van der Waals, reconocida entre las líneas de una función de partición.',
        '**(d) La lectura física de a y b.** $b$ recorta el volumen accesible ($V-Nb$): es la exclusión de volumen de esferas duras — cada partícula resta el volumen que las demás no pueden pisar. $a$ baja la presión: el factor $e^{\\beta aN^2/V}$ multiplica el peso de los estados compactos, que es exactamente lo que hace una atracción entre partículas — a igual $T$, un gas atractivo empuja menos la pared. La lección del ejemplo: cualquier $Q(N,V,T)$ razonable ES una ecuación de estado esperando ser derivada — la presión estadística es el promedio de la fuerza generalizada $-(\\partial E_j/\\partial V)$.',
      ],
      result: '\\left(P+\\frac{aN^2}{V^2}\\right)(V-Nb)=Nk_BT',
    },
  ],

  exercises: [
    {
      id: 'ej18a-1',
      title: 'Dos rutas al mismo factor: la del libro y la del profesor',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El curso tiene dos deducciones de $e^{-\\beta E_j}$ y conviene tenerlas juntas (la laguna 1 de la orientación de este material). (a) Escriba la ruta del libro (§17-1): la razón $\\frac{a_2}{a_1}=f(E_1-E_2)$, la composición de razones $\\frac{a_3}{a_1}=\\frac{a_2}{a_1}\\cdot\\frac{a_3}{a_2}$ y la solución exponencial. (b) Escriba la ruta del profesor (Notas 14 y 16): multinomial $W(\\vec a)$, Stirling, Lagrange. (c) ¿Qué enseña cada ruta que la otra no? (d) ¿Dónde cierra cada una la identificación $\\beta=1/k_BT$?',
      hint: 'Una ruta usa solo razones de poblaciones; la otra cuenta configuraciones y maximiza.',
      solution: [
        '**(a) La ruta del libro.** La razón de ocupaciones entre dos estados no puede depender del cero de energía: $\\frac{a_2}{a_1}=f(E_1-E_2)$. Y las razones se componen: $\\frac{a_3}{a_1}=\\frac{a_2}{a_1}\\cdot\\frac{a_3}{a_2}$ obliga a $f(E_1-E_3)=f(E_1-E_2)\\,f(E_2-E_3)$; como $e^{x+y}=e^xe^y$, la solución es $f(E)=e^{\\beta E}$, es decir $a_j=Ce^{-\\beta E_j}$ (ec. 17.11) — el factor de Boltzmann sin haber contado configuración alguna.',
        '**(b) La ruta del profesor.** El ensemble se organiza en una tabla de ocupaciones $\\{a_j\\}$ con $W(\\vec a)=A!/\\prod_i a_i!$ configuraciones; el pico agudo de $W$ permite identificar la distribución más probable con la real, y su maximización con Lagrange y Stirling (Nota 16, pág. 6) entrega $a_j^{\\,*}=e^{-\\alpha\'}e^{-\\beta U_j}$ — la misma exponencial, ahora ganada contando.',
        '**(c) Qué enseña cada una.** La del libro muestra que el factor NO depende de cómo se cuente: solo de que las razones dependan de diferencias de energía y se compongan bien — es la deducción más general. La del profesor lo conecta con la entropía (el máximo de $W$ ES el equilibrio) y hace visible por qué la distribución más probable domina: el pico de la multinomial. Tener ambas es saber que la exponencial es inevitable y saber de dónde sale el pico.',
        '**(d) El cierre de β.** El libro posterga la identificación («later we will present several different arguments», §17-2). El curso la cierra en la Nota 14 comparando la entropía estadística con la primera ley: $dS=k\\beta\\,dU$ contra $dS=dU/T$ da $\\beta=1/k_BT$ — la temperatura como pendiente de la entropía. Las dos rutas convergen en el mismo factor y en la misma identificación.',
      ],
    },
    {
      id: 'ej18a-2',
      title: 'Problema 17-2: la ecuación funcional f(x+y) = f(x)f(y)',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El corazón matemático de §17-1, en el enunciado del propio libro: «If $f(x+y)=f(x)f(y)$ for all $x$ and $y$, each side must equal a constant, say $a$. Show that $f(x)\\propto e^{ax}$». (a) Verifique que $f(x)=e^{ax}$ satisface la ecuación funcional. (b) Demuestre que es la única solución continua: derive la ecuación respecto a $y$, evalúe en $y=0$ y resuelva la ecuación diferencial resultante. (c) Aplique el resultado a $f(E_1-E_3)=f(E_1-E_2)\\,f(E_2-E_3)$ y explique de dónde sale el signo de $\\beta$ en $a_j=Ce^{-\\beta E_j}$.',
      hint: 'Al derivar respecto a y, el lado izquierdo da f’(x+y); con y = 0 aparece f’(0), una constante.',
      solution: [
        '**(a) Verificación.** $f(x)f(y)=e^{ax}e^{ay}=e^{a(x+y)}=f(x+y)$ ✓ — la exponencial es LA función que convierte sumas en productos, que es exactamente lo que la composición de razones de poblaciones exige.',
        '**(b) Unicidad.** Derivando $f(x+y)=f(x)f(y)$ respecto a $y$: $f\'(x+y)=f(x)f\'(y)$. Evaluando en $y=0$: $f\'(x)=f(x)f\'(0)$ — llamando $a=f\'(0)$, queda la ecuación diferencial $f\'(x)=a\\,f(x)$, cuya solución continua con $f(0)=1$ (de evaluar la ecuación funcional en $x=y=0$: $f(0)=f(0)^2$) es\n$$f(x)=e^{ax}$$\n— única. La constante «say $a$» del libro es la pendiente inicial de $f$.',
        '**(c) El signo de β.** Con $x=E_1-E_2$ e $y=E_2-E_3$: $f(E_1-E_2)=e^{a(E_1-E_2)}$, así que la razón de ocupaciones es $\\frac{a_2}{a_1}=e^{a(E_1-E_2)}$. Las poblaciones DECRECEN al subir la energía (los estados altos son menos visitados): eso exige $a<0$. Escribiendo $a\\equiv-\\beta$ con $\\beta>0$: $a_j=Ce^{-\\beta E_j}$ — la ec. 17.11. Toda la física del factor de Boltzmann cabe en el signo de una constante.',
      ],
    },
    {
      id: 'ej18a-3',
      title: 'Problema 17-19: dos niveles y un C_V con máximo',
      source: 'professor',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El sistema mínimo con física interesante (el enunciado es del banco del capítulo): partículas independientes distinguibles con dos estados, $\\epsilon_0=0$ y $\\epsilon_1=\\varepsilon$. (a) Escriba $Q$ y $\\langle E\\rangle$. (b) Muestre que la capacidad calorífica molar es $\\bar C_V=R(\\beta\\varepsilon)^2\\frac{e^{-\\beta\\varepsilon}}{(1+e^{-\\beta\\varepsilon})^2}$. (c) Demuestre que $\\bar C_V$ pasa por un máximo en la solución de $\\frac{\\beta\\varepsilon}{2}=\\coth\\frac{\\beta\\varepsilon}{2}$, verifique que $\\beta\\varepsilon\\approx2.40$ y calcule el valor del máximo. (d) Explique por qué $\\bar C_V\\to0$ en AMBOS extremos de temperatura.',
      hint: 'Reescribe e^{−u}/(1+e^{−u})² = 1/(2cosh(u/2))² con u = βε; luego deriva u²sech²(u/2).',
      solution: [
        '**(a) Q y la energía.** $Q=1+e^{-\\beta\\varepsilon}$ y $\\langle E\\rangle=\\frac{\\varepsilon\\,e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=\\frac{\\varepsilon}{e^{\\beta\\varepsilon}+1}$ — la fracción excitada por el salto (el mismo sistema de dos niveles de la Nota 16).',
        '**(b) La capacidad calorífica.** Con $u\\equiv\\beta\\varepsilon=\\varepsilon/k_BT$: $\\frac{du}{dT}=-\\frac{u}{T}$, y derivando $\\langle E\\rangle=\\varepsilon(1+e^{-u})^{-1}$ respecto a $u$ (regla del cociente): $\\frac{d\\langle E\\rangle}{du}=-\\varepsilon\\frac{e^{-u}}{(1+e^{-u})^2}$. Entonces\n$$C_V=\\frac{d\\langle E\\rangle}{dT}=\\varepsilon\\frac{e^{-u}}{(1+e^{-u})^2}\\cdot\\frac{u}{T}=k_B\\,u^2\\frac{e^{-u}}{(1+e^{-u})^2}$$\ny por mol ($N_Ak_B=R$): $\\bar C_V=R\\,u^2e^{-u}/(1+e^{-u})^2$ con $u=\\beta\\varepsilon$ ✓.',
        '**(c) El máximo.** Usando $1+e^{-u}=e^{-u/2}\\left(e^{u/2}+e^{-u/2}\\right)=e^{-u/2}\\cdot2\\cosh(u/2)$: $\\frac{e^{-u}}{(1+e^{-u})^2}=\\frac1{4\\cosh^2(u/2)}$, así que $\\bar C_V=R\\left[\\frac{u}{2\\cosh(u/2)}\\right]^2$. Maximizar: $\\frac{d}{du}\\left[u^2\\operatorname{sech}^2(u/2)\\right]=2u\\operatorname{sech}^2(u/2)-u^2\\operatorname{sech}^2(u/2)\\tanh(u/2)=0$, es decir $\\tanh(u/2)=\\frac2u$ — o, tomando recíprocos, $\\frac{u}{2}=\\coth\\frac{u}{2}$ ✓. Iterando (o con tabla de $\\coth$): $u=2.40$ resuelve la ecuación ($\\coth1.20=1.1996\\approx1.20$). El máximo vale $\\bar C_V^{\\max}=R\\frac{5.76}{4\\cosh^2(1.20)}\\approx0.44R\\approx3.65$ J·K⁻¹·mol⁻¹.',
        '**(d) La física de los dos ceros.** A $T\\to0$ ($u\\to\\infty$): $\\bar C_V\\sim R\\,u^2e^{-u}\\to0$ — todo congelado en el fundamental, no hay nada que absorber (congelamiento exponencial). A $T\\to\\infty$ ($u\\to0$): $\\bar C_V\\approx R\\,u^2/4\\to0$ — las poblaciones saturan en mitad y mitad, no queda nada por poblar. El calor específico vive en la franja intermedia $k_BT\\sim\\varepsilon$ donde el sistema puede absorber energía: esa joroba es la firma «tipo Schottky» de todo sistema con una escala de energía discreta.',
      ],
    },
    {
      id: 'ej18a-4',
      title: 'Problema 17-38: fluctuaciones — por qué el promedio del ensemble ES lo que se mide',
      source: 'professor',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La joya conceptual del banco, con su pregunta final: «What does this trend say about the likely observed deviations?» Parta de $Q=\\sum_j e^{-\\beta E_j}$. (a) Muestre que $\\langle E^2\\rangle=\\frac1Q\\frac{\\partial^2Q}{\\partial\\beta^2}$. (b) Demuestre que $\\sigma_E^2=\\langle E^2\\rangle-\\langle E\\rangle^2=k_BT^2C_V$. (c) Para un gas ideal monoatómico ($\\langle E\\rangle=\\frac32Nk_BT$, $C_V=\\frac32Nk_B$), muestre que $\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$ y estime el número para $N\\sim10^{23}$. (d) Cierre: ¿qué dice esto del postulado «the ensemble average = observed value» del §17-3 y de la equivalencia de ensembles enunciada en la Nota 16 (pág. 2)?',
      hint: 'σ² = ⟨E²⟩ − ⟨E⟩² sale también como ∂²lnQ/∂β²; y con dβ/dT = −1/k_BT² el puente a C_V es la regla de la cadena.',
      solution: [
        '**(a) El segundo momento.** $\\frac{\\partial^2Q}{\\partial\\beta^2}=\\sum_jE_j^2e^{-\\beta E_j}$ (cada derivada baja una energía del exponente); dividiendo por $Q$: $\\frac1Q\\frac{\\partial^2Q}{\\partial\\beta^2}=\\sum_jp_jE_j^2=\\langle E^2\\rangle$ — la misma mecánica de «derivar el exponente», aplicada dos veces.',
        '**(b) La varianza.** $\\sigma_E^2=\\langle E^2\\rangle-\\langle E\\rangle^2=\\frac1Q\\frac{\\partial^2Q}{\\partial\\beta^2}-\\left(\\frac1Q\\frac{\\partial Q}{\\partial\\beta}\\right)^2=\\frac{\\partial^2\\ln Q}{\\partial\\beta^2}=-\\frac{\\partial\\langle E\\rangle}{\\partial\\beta}$. Con la regla de la cadena, $\\frac{\\partial}{\\partial\\beta}=-k_BT^2\\frac{\\partial}{\\partial T}$ (de $\\beta=1/k_BT$):\n$$\\sigma_E^2=k_BT^2\\left(\\frac{\\partial\\langle E\\rangle}{\\partial T}\\right)_{N,V}=k_BT^2C_V$$\n— la identidad pedida: la fluctuación de energía del canónico la mide la capacidad calorífica.',
        '**(c) La escala.** Con $\\langle E\\rangle=\\frac32Nk_BT$ y $C_V=\\frac32Nk_B$: $\\sigma_E^2=k_BT^2\\cdot\\frac32Nk_B=\\frac32N(k_BT)^2$, así que $\\sigma_E=\\sqrt{\\frac32N}\\,k_BT$ y\n$$\\frac{\\sigma_E}{\\langle E\\rangle}=\\frac{\\sqrt{3N/2}\\;k_BT}{\\frac32Nk_BT}=\\sqrt{\\frac{2}{3N}}\\ \\sim\\ N^{-1/2}$$\nPara $N\\sim10^{23}$: del orden de $10^{-11}$ — una parte en cien mil millones (la misma ley $1/\\sqrt N$ del random walk de la Nota 14p).',
        '**(d) El cierre conceptual.** Las desviaciones probables de la energía macroscópica son invisibles: el promedio del ensemble no es una aproximación a lo observado — ES lo observado, dentro de toda precisión experimental. Eso JUSTIFICA el postulado del §17-3 desde dentro del propio formalismo, y con él la equivalencia de ensembles de la Nota 16: «fijar $E$» (microcanónico) y «fijar $T$» (canónico) describen el mismo sistema macroscópico, porque la energía que el canónico deja fluctuar no fluctúa en cantidad medible. La estadística entera del curso descansa sobre $N^{-1/2}\\to0$.',
      ],
    },
  ],

  applications: [
    'Resonancia magnética y NMR: el Example 17-1 es la física de la imantación nuclear — la razón $N_\\uparrow/N_\\downarrow=e^{-\\hbar\\gamma B_z/k_BT}$ (problema 17-8) fija la intensidad de la señal; con $B_z=5$ T el desequilibrio a temperatura ambiente es de una parte en $10^5$, y de ahí la exigencia de imanes intensos y promediado de señal.',
    'Calorimetría y espectroscopia se dan la mano: el $\\bar C_V$ del O₂ calculado desde $q$ con el dato espectroscópico $h\\nu/k=2240$ K reproduce la curva experimental (Figura 17.3, «agreement excellent») — la prueba de que las poblaciones de Boltzmann son reales y medibles.',
    'Ciencia de materiales: el modelo de Einstein explica por qué el diamante «violaba» la ley de Dulong–Petit — su temperatura de Einstein $h\\nu/k_B\\approx1320$ K lo deja en régimen cuántico a temperatura ambiente ($\\bar C_V\\approx6$ frente a $24.9$ J·K⁻¹·mol⁻¹); el mismo modelo, con $\\nu$ pequeñas, describe sólidos «normales».',
    'El criterio 17.40 decide la física de gases, líquidos y metales: N₂ a 20 °C ($1.23\\times10^{-7}$) es Boltzmann de sobra; He líquido (1.5) y los electrones del sodio (1400) exigen las estadísticas cuánticas de la Nota 18 — la frontera de la degeneración cuántica en una tabla de números.',
  ],

  synthesis: [
    'El factor de Boltzmann es inevitable por dos caminos: la composición de razones de §17-1 y la maximización de $W$ de las Notas 14/16 — la exponencial no es un postulado, es la única función compatible con la estructura del problema.',
    '$Q$ es el generador termodinámico: derivar $\\ln Q$ respecto a $\\beta$, $T$ o $V$ y multiplicar por el prefactor que toca entrega $\\langle E\\rangle$, $C_V$ y $\\langle P\\rangle$ — todo sale de UNA suma sobre el espectro.',
    'Los ejemplos con física real son la prueba del formalismo: el protón (espín ½, cosh/tanh), el O₂ (espectroscopía → calorimetría), el diamante de Einstein ($3R$ recuperado) y la van der Waals leída desde $Q$ — el mismo aparato calcula el mundo.',
    'Factorizar exige condiciones: independencia ($\\hat H$ suma de un cuerpo), distinguibilidad (sitios de red) o el límite clásico 17.40 (masa grande, $T$ alta, baja densidad) — $Q=q^N/N!$ es un RÉGIMEN, no un derecho, y la tabla 17.1 marca la frontera.',
    'Estados y niveles no son lo mismo: $q=\\sum_jg_je^{-\\varepsilon_j/k_BT}$ lleva las degeneraciones (el rotador: $g_J=2J+1$) — sin ellas el conteo queda corto.',
    'Las fluctuaciones justifican el postulado: $\\sigma_E^2=k_BT^2C_V$ con $\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$ — para $N\\sim10^{23}$ las desviaciones son de una parte en $10^{11}$; el promedio del ensemble ES lo observado, y microcanónico y canónico cuentan la misma física.',
  ],

  syllabus: 'U3 · Tema 18–20 (material de apoyo)',
  provenance:
    'Base: capítulo 17 completo del McQuarrie (Physical Chemistry: A Molecular Approach, pp. 693–722), impreso y entregado por el profesor junto con la Nota 18 (9-4-2025) — análisis statistical-knowledge/notes/NOTA_18A.md y transcripción TRANS-L1-N18A.md. Los tres ejemplos son los Examples 17-1, 17-3 y 17-4 del propio capítulo (protón en B_z, cristal de Einstein, van der Waals), aquí desplegados paso a paso con sus datos; los ejercicios toman sus enunciados del banco de problemas del capítulo (17-2, 17-19 y 17-38) con soluciones desarrolladas aquí, y el ejercicio conceptual ej18a-1 une las dos rutas al factor de Boltzmann conforme a la laguna 1 de DIDACTIC_ORIENTATION.md. Sin fecha de clase propia: es material de referencia del profesor, no un apunte manuscrito con cabecera datada.',
}
