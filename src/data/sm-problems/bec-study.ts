// ════════════════════════════════════════════════════════════════════════════
// SET «Bose–Einstein Condensation Study Problems» — el nivel Tong completo.
// ════════════════════════════════════════════════════════════════════════════
// Documento fuente: «Bose-Einstein Condensation Stydy Problems.pdf» (8 págs.,
// nov. 2026, atribuido al Prof. Eduardo Ludena), transcripción
// TRANS-LF-BECSTUDY.md. Es el material MÁS AVANZADO del lote: abre con
// «§1 Notation (Tong's conventions)» y formaliza las notas 29–31 con la
// maquinaria completa de polilogaritmos, yendo MÁS ALLÁ de las notas (cúspide
// de C_V, plano P–v, catástrofe gran canónica, d>2, trampa armónica, fotones).
//
// El documento da soluciones MUY COMPRIMIDAS (estilo apunte de Tong). Aquí cada
// problema se desarrolla didácticamente: cada paso que el documento salta se
// rellena (de dónde sale el λ³, cómo se invierte la serie, por qué aparece el
// ζ…), en español y con las convenciones de Tong declaradas en su §1.
//
// Los problemas 4–10 van más allá de las notas del curso: se indica cuál es
// el nuevo terreno en cada caso.

import type { SmProblemSet, SmSolvedProblem } from './types'

export const BEC_STUDY_PROBLEMS: SmSolvedProblem[] = [
  {
    id: 'bec-1',
    number: 1,
    title: 'Ecuación de estado y expansión del virial del gas de Bose',
    tagline: 'La maquinaria completa — ln𝓩, g_{5/2}(z), U = (3/2)PV — y la primera corrección cuántica con su signo.',
    difficulty: 2,
    topics: ['Gran canónico', 'Polilogaritmos', 'Virial', 'Límite clásico'],
    statement:
      'Consider an ideal gas of spinless bosons of mass $m$ in a box of volume $V$.\n\n**(a)** Starting from the grand partition function, show that (ignoring the ground state)\n\n$$\\frac{N}{V} = \\frac{g_{3/2}(z)}{\\lambda^3}, \\qquad \\frac{P}{k_B T} = \\frac{g_{5/2}(z)}{\\lambda^3}, \\qquad U = \\tfrac{3}{2} P V.$$\n\n**(b)** At high temperature ($n\\lambda^3 \\ll 1$), find the first quantum correction to the ideal-gas law and the second virial coefficient. Interpret the sign.',
    parts: [
      {
        id: 'bec-1-a',
        label: '(a)',
        prompt: 'Starting from the grand partition function, show that (ignoring the ground state) N/V = g_{3/2}(z)/λ³, P/k_BT = g_{5/2}(z)/λ³, U = (3/2)PV.',
        asks: 'Las tres cantidades del gas de Bose ideal — densidad, presión y energía — escritas con la familia g_n(z), saliendo TODAS del mismo objeto: el logaritmo del gran canónico.',
        approach:
          'Escribir ln𝓩 para bosones (el logaritmo hace el trabajo que la exponencial hacía sufrir), convertir la suma sobre niveles en integral con la celda (2π)³/V, expandir el logaritmo en serie geométrica y reconocer la definición de g_n(z). N y P salen derivando; U sale derivando con respecto a β a z fija.',
        steps: [
          {
            title: 'Paso 1 · El punto de partida: el gran canónico de un gas de bosones',
            text:
              'En el gran canónico cada nivel $\\mathbf{k}$ de energía $\\varepsilon_{\\mathbf{k}}$ puede tener $0, 1, 2, \\dots$ ocupantes (bosones: amontonarse permitido). El peso de cada ocupación es $e^{-\\beta(\\varepsilon_{\\mathbf{k}} - \\mu)}$ elevado al número de partículas, y el producto sobre niveles se convierte en suma al tomar el logaritmo:\n\n$$\\ln \\mathcal{Z} = -\\sum_{\\mathbf{k}} \\ln\\left(1 - z\\, e^{-\\beta \\varepsilon_{\\mathbf{k}}}\\right),$$\n\ndonde ya bautizamos la fugacidad de Tong $z \\equiv e^{\\beta\\mu}$. Fíjate en el signo menos: $-\\ln(1-x) = x + x^2/2 + x^3/3 + \\cdots$ es positivo, como debe ser un logaritmo de una función de partición.',
          },
          {
            title: 'Paso 2 · La suma se vuelve integral: la celda (2π)³/V',
            text:
              'La suma sobre $\\mathbf{k}$ con condiciones de frontera periódicas se reemplaza por la regla de conteo del curso (Notas 13 y 15): cada estado ocupa una celda de volumen $(2\\pi)^3/V$ del espacio de momentos, así que\n\n$$\\sum_{\\mathbf{k}} (\\cdots) \\;\\to\\; \\frac{V}{(2\\pi)^3} \\int d^3k.$$\n\n**Qué ignoramos el estado base:** la integral solo ve los estados excitados — el nivel $\\mathbf{k} = 0$ tiene medida cero en la integral. Esto es exactamente lo que el enunciado avisa con «ignoring the ground state»: perfecto por encima de $T_c$, y es justo lo que habrá que arreglar en el Problema 2.',
          },
          {
            title: 'Paso 3 · Expandir el logaritmo y hacer la integral gaussiana',
            text:
              'Con $x = z\\,e^{-\\beta\\varepsilon_{\\mathbf{k}}}$, expandimos $-\\ln(1-x) = \\sum_{l=1}^{\\infty} x^l / l$:\n\n$$\\ln \\mathcal{Z} = \\frac{V}{(2\\pi)^3} \\sum_{l=1}^{\\infty} \\frac{z^l}{l} \\int d^3k\\; e^{-l\\beta \\hbar^2 k^2/2m}.$$\n\nLa integral es gaussiana en 3D (la de siempre): $\\int d^3k\\; e^{-\\alpha k^2} = (\\pi/\\alpha)^{3/2}$ con $\\alpha = l\\beta\\hbar^2/2m$, lo que da\n\n$$\\int d^3k\\; e^{-l\\beta \\hbar^2 k^2/2m} = \\left(\\frac{2\\pi m}{l\\beta \\hbar^2}\\right)^{3/2} = l^{-3/2}\\, \\frac{(2\\pi)^3}{\\lambda^3},$$\n\ndonde reconocimos la longitud de onda térmica de Tong, $\\lambda = \\sqrt{2\\pi\\hbar^2/mk_BT}$ (haz la cuenta: $\\hbar^2 \\beta/m = \\lambda^2/2\\pi$). El $l^{-3/2}$ es el regalo del índice de la gaussiana: es el que convertirá la serie en $g_{5/2}$.',
          },
          {
            title: 'Paso 4 · Reconocer el polilogaritmo: ln𝓩 = (V/λ³) g_{5/2}(z)',
            text:
              'Juntando las piezas, el $l^{-3/2}$ de la integral se suma con el $1/l$ del logaritmo:\n\n$$\\ln \\mathcal{Z} = \\frac{V}{\\lambda^3} \\sum_{l=1}^{\\infty} \\frac{z^l}{l^{5/2}} = \\frac{V}{\\lambda^3}\\, g_{5/2}(z).$$\n\nEsta es la ecuación madre del problema — en el documento aparece comprimida como «integrating by parts gives»; la vía de la expansión del logaritmo llega al mismo resultado sin esconderte de dónde sale el exponente 5/2. **Memoriza el mecanismo, no la fórmula**: logaritmo → serie geométrica → gaussiana → $g_{5/2}$.',
          },
          {
            title: 'Paso 5 · Las partículas: N = z ∂_z ln𝓩 = V g_{3/2}(z)/λ³',
            text:
              'En el gran canónico, $N = z\\,\\partial \\ln\\mathcal{Z}/\\partial z$ (equivalente a $k_BT\\, \\partial/\\partial\\mu$ — compruébalo con la regla de la cadena: $\\partial/\\partial\\mu = \\beta z\\, \\partial/\\partial z$). Aplicándolo al resultado del Paso 4 y usando la regla de derivación de la familia de Tong, $z\\, dg_n/dz = g_{n-1}(z)$:\n\n$$N = \\frac{V}{\\lambda^3}\\; z\\,\\frac{d g_{5/2}}{dz} = \\frac{V}{\\lambda^3}\\, g_{3/2}(z).$$\n\nLa regla $z\\,dg_n/dz = g_{n-1}$ es gratis: deriva $\\sum z^l/l^n$ término a término y el exponente baja en uno. Es la escalera con la que se sube y baja toda la termodinámica del gas de Bose.',
          },
          {
            title: 'Paso 6 · La presión: PV = k_BT ln𝓩',
            text:
              'La presión en el gran canónico es $PV = k_BT \\ln \\mathcal{Z}$ (el potencial de Landau es $\\Phi_G = -PV$, y $\\Phi_G = -k_BT \\ln\\mathcal{Z}$). Sustituyendo:\n\n$$\\frac{P}{k_B T} = \\frac{g_{5/2}(z)}{\\lambda^3}.$$\n\nCompara con el Paso 5: la densidad lleva $g_{3/2}$ y la presión $g_{5/2}$ — un piso de escalera de diferencia. Esa asimetría entre $N$ y $P$ es la firma de un gas con energía cinética $\\varepsilon \\propto p^2$ (para fotones, $\\varepsilon \\propto p$, será $U = 3PV$ — el Problema 10).',
          },
          {
            title: 'Paso 7 · La energía: derivar respecto a β con z fija',
            text:
              'La energía es $U = -\\partial \\ln\\mathcal{Z}/\\partial \\beta \\big|_z$ — **con $z$ fija** (ojo: si derivaras a $\\mu$ fija, arrastrarías la $z$ y el resultado cambia). Como $\\lambda^{-3} \\propto T^{3/2} \\propto \\beta^{-3/2}$:\n\n$$\\ln\\mathcal{Z} = C\\,\\beta^{-3/2} g_{5/2}(z) \\;\\Rightarrow\\; U = \\tfrac{3}{2}\\, C\\, \\beta^{-5/2} g_{5/2}(z) = \\tfrac{3}{2}\\, k_B T\\, \\frac{V}{\\lambda^3} g_{5/2}(z) = \\tfrac{3}{2} P V.$$\n\n**Errata del documento:** el PDF imprime «U = 32PV» — la barra de la fracción $3/2$ se perdió al maquetar (los glifos «3» y «2» quedan a la misma altura). El resultado correcto $U = \\tfrac{3}{2}PV$ está bien escrito en los Problemas 3 y 10 del mismo documento. En el examen escribe $U = \\frac{3}{2}PV$ sin dudar.',
          },
        ],
        result: '\\ln \\mathcal{Z} = \\frac{V}{\\lambda^3} g_{5/2}(z), \\qquad \\frac{N}{V} = \\frac{g_{3/2}(z)}{\\lambda^3}, \\qquad \\frac{P}{k_B T} = \\frac{g_{5/2}(z)}{\\lambda^3}, \\qquad U = \\tfrac{3}{2} P V',
      },
      {
        id: 'bec-1-b',
        label: '(b)',
        prompt: 'At high temperature (nλ³ ≪ 1), find the first quantum correction to the ideal-gas law and the second virial coefficient. Interpret the sign.',
        asks: 'La ley de gases con su primera corrección cuántica: P/(nk_BT) = 1 − nλ³/2^{5/2} + ⋯, es decir el segundo coeficiente del virial B₂ = −λ³/2^{5/2} — negativo para bosones.',
        approach:
          'A alta temperatura z es chiquita (nλ³ = g_{3/2}(z) ≈ z ≪ 1). Estrategia en tres movimientos: (1) desarrollar ambas g a segundo orden en z; (2) invertir la relación N(z) para tener z(nλ³); (3) sustituir en P(z). El coeficiente final sale solo — es álgebra de series, nada más.',
        steps: [
          {
            title: 'Paso 1 · El parámetro pequeño es z',
            text:
              'A alta temperatura y baja densidad, $n\\lambda^3 \\ll 1$: las ondas de materia están lejos de solaparse. De la ecuación de partículas, $n\\lambda^3 = g_{3/2}(z) = z + z^2/2^{3/2} + \\cdots$, se ve que $n\\lambda^3 \\ll 1$ obliga a $z \\ll 1$. El desarrollo del virial es un desarrollo en potencias de $n\\lambda^3$ — el «pequeño» del problema.',
          },
          {
            title: 'Paso 2 · Desarrollar la ecuación de partículas a segundo orden',
            text:
              'Truncando la definición $g_n(z) = z + z^2/2^n + \\cdots$ en el segundo término (que es lo que hace falta para el virial a orden $n^2$):\n\n$$n\\lambda^3 = z + \\frac{z^2}{2^{3/2}} + \\mathcal{O}(z^3).$$\n\nEl $2^{3/2}$ viene del nivel $l = 2$ de la serie: $l^{3/2} = 2^{3/2}$. Nada misterioso — es la misma serie del Paso 4 del literal (a) con el índice 3/2.',
          },
          {
            title: 'Paso 3 · Invertir la serie: z como función de nλ³',
            text:
              'Necesitamos $z(n\\lambda^3)$ al mismo orden. La inversión de series se hace igualando orden por orden: proponemos $z = x + a\\,x^2 + \\mathcal{O}(x^3)$ con $x \\equiv n\\lambda^3$ y sustituimos:\n\n$$x = \\left(x + a x^2\\right) + \\frac{1}{2^{3/2}}\\left(x^2 + \\cdots\\right) \\;\\Rightarrow\\; 0 = \\left(a + \\frac{1}{2^{3/2}}\\right) x^2 \\;\\Rightarrow\\; a = -\\frac{1}{2^{3/2}}.$$\n\n$$z = n\\lambda^3 - \\frac{(n\\lambda^3)^2}{2^{3/2}} + \\mathcal{O}\\left((n\\lambda^3)^3\\right).$$\n\n**Fíjate en el signo:** para que $n\\lambda^3$ llegue a un valor dado con la contribución positiva del $z^2$, la $z$ lineal tiene que quedarse corta. La estadística «empuja» y la fugacidad se corrige hacia abajo.',
          },
          {
            title: 'Paso 4 · Sustituir en la presión',
            text:
              'La presión es $P\\lambda^3/k_BT = g_{5/2}(z) = z + z^2/2^{5/2} + \\mathcal{O}(z^3)$. Sustituyendo la $z(n\\lambda^3)$ del Paso 3:\n\n$$\\frac{P\\lambda^3}{k_BT} = \\left[n\\lambda^3 - \\frac{(n\\lambda^3)^2}{2^{3/2}}\\right] + \\frac{(n\\lambda^3)^2}{2^{5/2}} + \\mathcal{O}(x^3) = n\\lambda^3 + (n\\lambda^3)^2\\left[\\frac{1}{2^{5/2}} - \\frac{1}{2^{3/2}}\\right].$$\n\nEl corchete se simplifica en una línea: $\\frac{1-2}{2^{5/2}} = -\\frac{1}{2^{5/2}}$.',
          },
          {
            title: 'Paso 5 · Leer el coeficiente del virial y su signo',
            text:
              'Dividiendo entre $n\\lambda^3$ queda la ecuación de estado corregida:\n\n$$\\frac{P}{n k_B T} = 1 - \\frac{n\\lambda^3}{2^{5/2}} + \\cdots \\qquad\\Rightarrow\\qquad B_2 = -\\frac{\\lambda^3}{2^{5/2}} < 0.$$\n\n**Interpretación física (la parte que el examen quiere en palabras):** la presión es MENOR que la clásica. La causa es el bunching de los bosones: como se amontonan gustosamente en el mismo estado, la «efectiva» tendencia es como una atracción — golpean las paredes un poco menos que partículas indiferentes. Es el signo OPUESTO al de los fermiones ($B_2 = +\\lambda^3/2^{5/2}$: el principio de Pauli actúa como repulsión efectiva, la presión de degeneración de la Nota 26). Misma $\\lambda^3$, signos opuestos: toda la diferencia entre los dos gases cuánticos cabe en ese signo.',
          },
        ],
        result: '\\frac{P}{n k_B T} = 1 - \\frac{n\\lambda^3}{2^{5/2}} + \\cdots, \\qquad B_2 = -\\frac{\\lambda^3}{2^{5/2}} < 0 \\;\\;\\text{(bosones: atracción efectiva)}',
      },
    ],
    keyFormulas: [
      { label: 'El gran potencial del gas de Bose', latex: '\\ln \\mathcal{Z} = \\frac{V}{\\lambda^3}\\, g_{5/2}(z)', note: 'La ecuación madre: de aquí salen N, P y U derivando.' },
      { label: 'La escalera de los g_n', latex: 'z\\,\\frac{dg_n}{dz} = g_{n-1}(z)', note: 'Regla de Tong: baja un piso por cada derivada respecto a z.' },
      { label: 'Ecuación de estado en series', latex: 'n\\lambda^3 = g_{3/2}(z), \\qquad \\frac{P\\lambda^3}{k_BT} = g_{5/2}(z)', note: 'Cuenta partículas / pesa presión: un piso de diferencia.' },
      { label: 'La relación energética', latex: 'U = \\tfrac{3}{2} P V', note: 'La misma del gas clásico — con ε ∝ p². (El PDF imprime «32PV» por errata de maquetación.)' },
      { label: 'Virial cuántico', latex: 'B_2^{\\text{Bose}} = -\\frac{\\lambda^3}{2^{5/2}}, \\qquad B_2^{\\text{Fermi}} = +\\frac{\\lambda^3}{2^{5/2}}', note: 'El signo es toda la física: bunching vs Pauli.' },
    ],
    tongNote:
      'Este problema ES la sección «Notation (Tong\u2019s conventions)» del documento en acción: $z = e^{\\beta\\mu}$ como variable natural del gran canónico, $\\lambda = \\sqrt{2\\pi\\hbar^2/mk_BT}$ concentrando toda la dependencia térmica, y la familia $g_n(z)$ con su regla de derivación $z\\,dg_n/dz = g_{n-1}$. Si en clase aparece $\\mathrm{Li}_n(z)$, es exactamente el mismo objeto: $g_n = \\mathrm{Li}_n$ — Tong simplemente le pone apellido corto.',
    examTips: [
      'La ruta completa (logaritmo → serie → gaussiana → $g_{5/2}$ → derivar) es LA pregunta larga tipo del bloque Bose: el midterm P3 ya mostró que el profesor comprime una cadena de tres notas en una sola pregunta.',
      'En el examen conviene escribir explícitamente la inversión de series del literal (b): el profesor valora que se vea el orden a orden ($z = x + ax^2$), no el resultado caído del cielo.',
      'El resultado $B_2 < 0$ con su interpretación en palabras es la clásica pregunta conceptual de 1 punto: «bosones se amontonan ⇒ presión menor ⇒ atracción efectiva».',
    ],
    commonMistakes: [
      'Derivar $\\ln\\mathcal{Z}$ respecto a $\\beta$ con $\\mu$ fija en vez de $z$ fija al calcular $U$ — el $z(\\beta)$ extra arruina el resultado.',
      'Olvidar el signo menos en $-\\ln(1-x)$ y terminar con $\\ln\\mathcal{Z}$ negativo.',
      'Confundir los pisos: $N$ lleva $g_{3/2}$ y $P$ lleva $g_{5/2}$ — al revés sale una presión que no depende de $N$ y se nota a la primera.',
      'Copiar «U = 32PV» del PDF: es errata de maquetación (la barra de la fracción 3/2 se perdió). El correcto es $U = \\frac{3}{2}PV$, confirmado por los Problemas 3 y 10 del mismo documento.',
    ],
    selfTest: [
      {
        q: '¿De dónde sale exactamente el exponente 5/2 de $g_{5/2}$? ¿Quién contribuye, el logaritmo o la gaussiana?',
        a: 'Ambos: el logaritmo aporta $1/l$ y la integral gaussiana del $l$-ésimo término aporta $l^{-3/2}$. Sumados, $1/l \\cdot l^{-3/2} = l^{-5/2}$. Ese mecanismo es lo que hay que saber reproducir.',
      },
      {
        q: '¿Por qué al invertir $n\\lambda^3 = z + z^2/2^{3/2}$ la corrección de $z$ sale NEGATIVA?',
        a: 'Porque el término $z^2$ de la serie es positivo: para que la suma siga valiendo $n\\lambda^3$ con el extra del cuadrado, la $z$ lineal tiene que quedarse corta. Se cancela orden por orden: $a = -1/2^{3/2}$.',
      },
      {
        q: '¿Qué significa FÍSICAMENTE que $B_2 < 0$? ¿Y qué pasaría con fermiones?',
        a: 'Que a la misma $T$ y $n$ los bosones ejercen MENOS presión que un gas clásico: amontonarse en el mismo estado actúa como una atracción efectiva. Para fermiones es exactamente al revés ($B_2 > 0$): el Pauli los obliga a estados de momento mayor — repulsión efectiva, presión de degeneración.',
      },
    ],
    links: [
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
    ],
  },
  {
    id: 'bec-2',
    number: 2,
    title: 'La temperatura crítica y la fracción del condensado',
    tagline: 'El argumento de existencia de la BEC completo: z ≤ 1 por positividad, el techo ζ(3/2) de los excitados, la T_c — y el helio-4 numérico contra el punto lambda.',
    difficulty: 2,
    topics: ['Temperatura crítica', 'Saturación de estados', 'Fracción del condensado', 'Helio-4'],
    statement:
      '**(a)** Explain why $\\mu \\le 0$, and show that $N/V = g_{3/2}(z)/\\lambda^3$ cannot be satisfied below a temperature $T_c$. Find $T_c$.\n\n**(b)** Show that below $T_c$ the fraction of particles in the ground state is $N_0/N = 1 - (T/T_c)^{3/2}$.\n\n**(c)** Estimate $T_c$ for liquid helium-4, with density $\\rho = 145\\ \\mathrm{kg\\,m^{-3}}$, and compare with the lambda point at 2.17 K.',
    parts: [
      {
        id: 'bec-2-a',
        label: '(a)',
        prompt: 'Explain why μ ≤ 0, and show that N/V = g_{3/2}(z)/λ³ cannot be satisfied below a temperature T_c. Find T_c.',
        asks: 'El argumento de existencia de la BEC: por qué μ no puede ser positivo, por qué la ecuación de número se queda sin solución debajo de cierta temperatura, y la fórmula de T_c.',
        approach:
          'Imponer que la ocupación de Bose sea positiva en TODOS los niveles (el más exigente: el base) da z ≤ 1. Como g_{3/2} crece monótonamente pero está acotada por ζ(3/2), la densidad que los excitados admiten tiene techo — y al enfriar, nλ³ sube hasta chocar con él. La temperatura del choque es T_c.',
        steps: [
          {
            title: 'Paso 1 · La ocupación debe ser positiva: eso acota z',
            text:
              'La ocupación de un nivel es $n(\\varepsilon) = 1/(z^{-1}e^{\\beta\\varepsilon} - 1)$. El número de partículas de un nivel no puede ser negativo, así que el denominador debe ser positivo en TODOS los niveles — y el más exigente es el más bajo. Con el cero de energías puesto en el estado base ($\\varepsilon_0 = 0$):\n\n$$\\varepsilon = 0: \\quad \\frac{1}{z^{-1} - 1} \\ge 0 \\;\\Rightarrow\\; z \\le 1.$$\n\nComo $z = e^{\\beta\\mu}$ con $\\beta > 0$, la condición $z \\le 1$ es exactamente $\\mu \\le 0$: el potencial químico de un gas de bosones jamás sube por encima de su estado base. Si $z > 1$, el denominador del nivel base sería negativo — una ocupación negativa, que es un sinsentido. (Contraste: para fermiones $\\mu$ sí puede ser positivo — Nota 26; el Pauli les permite vivir cómodos con $\\mu$ sobre el cero.)',
          },
          {
            title: 'Paso 2 · La ecuación de número leída al revés',
            text:
              'Fijados $T$ (que fija $\\lambda$) y la densidad $n$, la ecuación del Problema 1, $n\\lambda^3 = g_{3/2}(z)$, deja de ser una fórmula para calcular $N$: es una ECUACIÓN cuya incógnita es $z$. Toda la cuestión de la condensación cabe en una sola pregunta: ¿esa ecuación tiene solución con $z \\le 1$ a cualquier temperatura?',
          },
          {
            title: 'Paso 3 · g_{3/2} crece pero tiene techo: ζ(3/2)',
            text:
              'La función $g_{3/2}(z) = \\sum_k z^k/k^{3/2}$ es una serie de términos positivos: crece monótonamente con $z$. Pero en $z = 1$ se detiene en\n\n$$g_{3/2}(1) = \\sum_{k=1}^{\\infty}\\frac{1}{k^{3/2}} = \\zeta(3/2) = 2.612,$$\n\nfinita porque el exponente $3/2 > 1$ hace convergente a la serie de recíprocos. Conclusión central: a la temperatura $T$, los estados excitados solo pueden alojar como máximo $\\zeta(3/2)/\\lambda^3$ partículas por unidad de volumen. Los excitados tienen CAPACIDAD FINITA — y el estado base no está en esa cuenta (la integral del Problema 1 nunca lo vio).',
          },
          {
            title: 'Paso 4 · Enfriar a n fija: nλ³ sube hasta chocar con el techo',
            text:
              'A densidad fija, $\\lambda \\propto T^{-1/2}$, así que $n\\lambda^3 \\propto T^{-3/2}$ CRECE al enfriar, mientras el techo $\\zeta(3/2)$ no se mueve. Llega una temperatura donde $n\\lambda^3 = \\zeta(3/2)$: ahí $z$ llega a 1 ($\\mu$ llega a 0) y la ecuación agota sus soluciones. Por debajo de ella, la igualdad $n\\lambda^3 = g_{3/2}(z)$ con $z \\le 1$ ES IMPOSIBLE — esto es exactamente lo que el enunciado pide mostrar. La temperatura del choque define $T_c$:\n\n$$n\\,\\lambda^3(T_c) = \\zeta(3/2).$$',
          },
          {
            title: 'Paso 5 · Despejar T_c',
            text:
              'Con $\\lambda^3 = (2\\pi\\hbar^2/mk_BT)^{3/2}$, la condición de saturación se despeja elevando todo a $2/3$:\n\n$$k_BT_c = \\frac{2\\pi\\hbar^2}{m}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}.$$\n\nLectura inmediata: $T_c$ sube con densidad alta y masa grande (bosones pesados condensan antes). El exponente $2/3$ es el mismo de la energía de Fermi en función de $n$ — misma densidad, dos mecanismos distintos (exclusión de Pauli vs saturación de estados).',
          },
          {
            title: 'Paso 6 · La lectura física: λ(T_c) ≈ 1.38 n^{−1/3}',
            text:
              'Reescribe la condición como $\\lambda(T_c) = (\\zeta(3/2)/n)^{1/3} = 1.38\\,n^{-1/3}$: en la condensación, la longitud de onda térmica de Broglie se vuelve COMPARABLE a la separación media entre partículas ($n^{-1/3}$). Las ondas de materia de partículas vecinas se solapan y la indistincibilidad cuántica deja de ser un detalle microscópico. Esa imagen — BEC cuando λ ~ espaciado interpartícula — es la frase con la que el examen quiere ver el fenómeno resumido.',
          },
        ],
        result: 'k_BT_c = \\frac{2\\pi\\hbar^2}{m}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}, \\qquad \\lambda(T_c) = \\left(\\frac{\\zeta(3/2)}{n}\\right)^{1/3} \\approx 1.38\\,n^{-1/3}',
      },
      {
        id: 'bec-2-b',
        label: '(b)',
        prompt: 'Show that below T_c the fraction of particles in the ground state is N₀/N = 1 − (T/T_c)^{3/2}.',
        asks: 'La fracción de condensado N₀/N = 1 − (T/T_c)^{3/2}: cuántas partículas caben en los excitados bajo T_c y a dónde va el resto.',
        approach:
          'Bajo T_c los excitados están saturados con z = 1, así que N_ex = Vζ(3/2)/λ³ ∝ T^{3/2}. La definición de T_c (el techo valía N en T_c) cierra la proporción, y la conservación de N manda el resto al estado base.',
        steps: [
          {
            title: 'Paso 1 · Bajo T_c la fugacidad queda clavada en z = 1',
            text:
              'Por debajo de $T_c$ la ecuación de número pide más de lo que $g_{3/2}$ puede dar con $z \\le 1$. La salida: el sistema satura los excitados al máximo ($z = 1$, $\\mu = 0$) y el resto de las partículas va al estado base, que nunca estuvo en la integral. La ecuación $N_{\\mathrm{ex}} = (V/\\lambda^3)g_{3/2}(z)$ describe ahora SOLO al gas excitado — y bajo T_c hay que evaluarla en su techo $z = 1$.',
          },
          {
            title: 'Paso 2 · La población de excitados baja como T^{3/2}',
            text:
              'Con $z = 1$:\n\n$$N_{\\mathrm{ex}} = \\frac{V}{\\lambda^3}\\,\\zeta(3/2) \\propto V\\,T^{3/2}.$$ \n\nAl enfriar, el gas excitado se vacía suavemente: cada partícula que se libera de un estado excitado cae al condensado. Nada de saltos — la pérdida es gradual, como $T^{3/2}$, porque el techo $\\zeta(3/2)/\\lambda^3$ se encoge con la temperatura.',
          },
          {
            title: 'Paso 3 · Reescribir N_ex con N y T_c',
            text:
              'El paso de cierre usa la definición de $T_c$: en $t = T/T_c = 1$ el techo era EXACTAMENTE $N$ (así se definió), o sea $N = V\\zeta(3/2)/\\lambda^3(T_c)$. Dividiendo las dos expresiones y usando $\\lambda^3 \\propto T^{-3/2}$:\n\n$$\\frac{N_{\\mathrm{ex}}}{N} = \\frac{\\lambda^3(T_c)}{\\lambda^3(T)} = \\left(\\frac{T}{T_c}\\right)^{3/2}.$$ \n\nLa fracción excitada queda como función universal de $T/T_c$, sin ningún otro parámetro del gas.',
          },
          {
            title: 'Paso 4 · La conservación de N hace el resto',
            text:
              'Las partículas no desaparecen: lo que sale de los excitados aparece en el estado base, $N_0 = N - N_{\\mathrm{ex}}$:\n\n$$\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}.$$ \n\nEn $T = T_c$ el condensado nace con pendiente NULA ($d(N_0/N)/dT \\propto \\sqrt{T/T_c} \\to 0$) y en $T \\to 0$ lo tiene todo. La fracción crece sin saltos: la transición se anuncia en las derivadas (Problema 4), no en $N_0$ mismo.',
          },
        ],
        result: '\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}',
      },
      {
        id: 'bec-2-c',
        label: '(c)',
        prompt: 'Estimate T_c for liquid helium-4, with density ρ = 145 kg m⁻³, and compare with the lambda point at 2.17 K.',
        asks: 'T_c numérica para el He-4 líquido (ρ = 145 kg/m³) y la comparación con el punto lambda real, 2.17 K.',
        approach:
          'n = ρ/m con m_He = 6.65×10⁻²⁷ kg, y a la fórmula de T_c. El número sale 3.1 K, asombrosamente cerca del punto lambda — y la moraleja es sobre lo que el modelo ideal puede y no puede.',
        steps: [
          {
            title: 'Paso 1 · De la densidad másica a la numérica',
            text:
              '$n = \\rho/m_{\\mathrm{He}} = 145/(6.65\\times10^{-27}\\ \\mathrm{kg}) = 2.18\\times10^{28}\\ \\mathrm{m^{-3}}$. Es la densidad de un LÍQUIDO: el espaciado medio entre átomos es $n^{-1/3} \\approx 0.36$ nm, con los átomos casi tocándose. (Compara: el gas de átomos fríos del Problema 9 es decenas de miles de veces más diluido — y por eso necesita mil veces menos temperatura para condensar.)',
          },
          {
            title: 'Paso 2 · El prefactor y la potencia, contados claros',
            text:
              'La fórmula es $T_c = (2\\pi\\hbar^2/mk_B)\\,(n/\\zeta(3/2))^{2/3}$. Con la masa del He-4, el prefactor vale $2\\pi\\hbar^2/mk_B = 7.61\\times10^{-19}\\ \\mathrm{m^2K}$. La potencia: $n/\\zeta(3/2) = 2.18\\times10^{28}/2.612 = 8.35\\times10^{27}$, y $(8.35\\times10^{27})^{2/3} = 4.12\\times10^{18}\\ \\mathrm{m^{-2}}$ — porque $8.35^{2/3} \\approx 4.12$ y $(10^{27})^{2/3} = 10^{18}$. Nada más que cuentas de potencias de diez.',
          },
          {
            title: 'Paso 3 · El número y la comparación con el punto lambda',
            text:
              '$$T_c = 7.61\\times10^{-19}\\ \\mathrm{m^2K} \\times 4.12\\times10^{18}\\ \\mathrm{m^{-2}} \\approx 3.1\\ \\mathrm{K}.$$ \n\nEl helio-4 líquido real transita a superfluido en $T_\\lambda = 2.17$ K. El gas ideal SIN INTERACCIONES acierta el orden de magnitud en un líquido — la sorpresa del problema — y se pasa por ~40%: las interacciones fuertes del líquido, que el modelo ignora por completo, bajan la temperatura real. La lección honesta: la BEC ideal fija la ESCALA; la transición superfluida real es condensado MÁS interacciones (Nota 31: «BEC is not a superfluid»).',
          },
        ],
        result: 'T_c^{\\mathrm{He}} \\approx 3.1\\ \\mathrm{K} \\qquad \\text{vs} \\qquad T_\\lambda = 2.17\\ \\mathrm{K}',
      },
    ],
    keyFormulas: [
      { label: 'La temperatura crítica', latex: 'k_BT_c = \\frac{2\\pi\\hbar^2}{m}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}', note: 'La condición de saturación nλ³(T_c) = ζ(3/2) despejada.' },
      { label: 'El techo de los excitados', latex: 'n\\lambda^3 \\le g_{3/2}(1) = \\zeta(3/2)', note: 'La capacidad máxima de los estados excitados: el origen de TODO.' },
      { label: 'La fracción del condensado', latex: '\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}', note: 'La población excitada cae como (T/T_c)^{3/2}.' },
      { label: 'El criterio de solapamiento', latex: '\\lambda(T_c) = \\left(\\frac{\\zeta(3/2)}{n}\\right)^{1/3} \\approx 1.38\\,n^{-1/3}', note: 'BEC cuando λ ~ separación interpartícula.' },
    ],
    tongNote:
      'El argumento entero vive en la notación de Tong: $z = e^{\\beta\\mu}$ convierte «μ ≤ 0» en «z ≤ 1» y hace visible que la ecuación de número $n\\lambda^3 = g_{3/2}(z)$ es una búsqueda de z en el intervalo (0, 1]. El techo $\\zeta(3/2)$ es el valor de $g_{3/2}$ en el borde $z = 1$ — y toda la BEC es la historia de lo que pasa cuando esa búsqueda se queda sin solución.',
    examTips: [
      'La cadena conceptual (positividad → z ≤ 1 → techo ζ(3/2) → saturación → T_c) es LA pregunta de la Nota 30: saber decir «los excitados se saturan y el resto cae al estado base» con la fórmula del techo puesta.',
      'El par de números del He-4 (3.1 K vs 2.17 K) con su lectura — acierta la escala, se pasa el 40% por interacciones — es la respuesta tipo si piden «compare con el punto lambda».',
      'Toda T_c de este set (caja, trampa 2D, trampa 3D) sale de la MISMA receta: N = capacidad de excitados con z = 1. Practicarla aquí es tener los tres problemas resueltos.',
    ],
    commonMistakes: [
      'Proponer μ > 0 «para acomodar más partículas»: con z > 1 la ocupación del estado base saldría NEGATIVA — el techo z = 1 no se negocia.',
      'Citar la fórmula de T_c sin la condición que la define (nλ³ = ζ(3/2)): sin el argumento de saturación, la fórmula vale la mitad en el examen.',
      'Escribir N₀/N = 1 − T/T_c (lineal): la población excitada cae como T^{3/2} porque λ³ ∝ T^{−3/2} — el exponente es la física.',
      'Esperar que el modelo ideal reproduzca T_λ exacto: 3.1 K vs 2.17 K es lo que un modelo sin interacciones PUEDE dar — la diferencia es física, no error de cuenta.',
    ],
    selfTest: [
      {
        q: '¿Por qué exactamente la ecuación nλ³ = g_{3/2}(z) «no puede satisfacerse» bajo T_c? ¿Qué es lo que se agota?',
        a: 'El rango de g_{3/2}: crece monótonamente pero está acotada por ζ(3/2) = 2.612 (su valor en z = 1). Bajo T_c, nλ³ > ζ(3/2) y ninguna z ≤ 1 reproduce la densidad: los excitados están llenos y el excedente va al estado base.',
      },
      {
        q: '¿Por qué la condición μ ≤ 0 sale del estado base y no de los excitados?',
        a: 'Porque la ocupación 1/(z^{−1}e^{βε} − 1) es chiquita a ε grande: el nivel que primero daría un denominador negativo si z > 1 es el de ε = 0. Exigir positividad en el estado base basta para acotar a todos los demás.',
      },
      {
        q: '¿Qué significa λ(T_c) ≈ 1.38 n^{−1/3} en palabras?',
        a: 'Que la longitud de onda térmica se vuelve comparable a la separación media entre partículas: las ondas de materia de vecinas se solapan y la indistinguibilidad cuántica se vuelve macroscópica. Ese solapamiento es la condición física de la condensación.',
      },
    ],
    links: [
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
      { label: 'Schwartz (Harvard) · La BEC paso a paso', lessonId: 'sm-30p' },
    ],
  },
  {
    id: 'bec-3',
    number: 3,
    title: 'Termodinámica bajo T_c: el condensado no aprieta',
    tagline: 'Con z = 1 todo se cierra: P ∝ T^{5/2} independiente de V (compresibilidad infinita), U y C_V con el 1.925 Nk_B del pico, y S/N_ex = 1.28 k_B con el condensado sin entropía.',
    difficulty: 2,
    topics: ['Termodinámica del condensado', 'Calor específico', 'Entropía', 'Tercera ley'],
    statement: 'For $T < T_c$, compute $P$, $U$, $C_V$ and $S$. Show that the pressure is independent of volume, and find the entropy per excited particle.',
    parts: [
      {
        id: 'bec-3-i',
        label: '(i)',
        prompt: 'For T < T_c, compute P, U, C_V and S. Show that the pressure is independent of volume, and find the entropy per excited particle.',
        asks: 'Las cuatro cantidades termodinámicas del gas condensado — P, U, C_V, S — con sus dos propiedades-firma: presión que no depende del volumen y entropía que el condensado no lleva.',
        approach:
          'Bajo T_c vale z = 1: todas las fórmulas del Problema 1 se evalúan en ζ(5/2), y la población de excitados es la del Problema 2, N_ex = N(T/T_c)^{3/2}. La entropía sale de S = (U − F)/T con F = μN − PV = −PV (porque μ = 0).',
        steps: [
          {
            title: 'Paso 1 · La receta bajo T_c: todo con z = 1',
            text:
              'El Problema 2 dejó la regla de juego: bajo $T_c$ los excitados están saturados y $z = 1$ ($\\mu = 0$) exactamente. Entonces la termodinámica del gas excitado es la del Problema 1 evaluada en $g_n(1) = \\zeta(n)$ — sin resolver ninguna ecuación para z. El único dato de población es $N_{\\mathrm{ex}} = V\\zeta(3/2)/\\lambda^3 = N(T/T_c)^{3/2}$. Y el condensado, con $\\varepsilon_0 = 0$ y presión nula, no aporta a nada de lo que sigue: todo lo ponen los excitados.',
          },
          {
            title: 'Paso 2 · La presión: solo depende de T — compresibilidad infinita',
            text:
              'De $P = k_BT\\,g_{5/2}(z)/\\lambda^3$ con $z = 1$:\n\n$$P = \\frac{k_BT\\,\\zeta(5/2)}{\\lambda^3} \\propto T^{5/2}.$$ \n\nNO hay V ni N en el resultado: a temperatura fija, comprimir el sistema no sube la presión — la compresibilidad isotérmica es INFINITA. La razón: el condensado tiene presión cero y absorbe cualquier partícula extra sin costo. Un gas normal no puede hacer esto; en el plano P–v del Problema 5 esta independencia será una meseta plana, idéntica en apariencia a una coexistencia.',
          },
          {
            title: 'Paso 3 · La energía: solo la llevan los excitados',
            text:
              'Con $U = \\frac{3}{2}PV$ (Problema 1) y $V/\\lambda^3$ tomado de la población excitada, $V/\\lambda^3 = N_{\\mathrm{ex}}/\\zeta(3/2) = N(T/T_c)^{3/2}/\\zeta(3/2)$:\n\n$$U = \\frac{3}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_BT\\left(\\frac{T}{T_c}\\right)^{3/2}.$$ \n\nLa estructura se lee sola: $\\zeta(5/2)/\\zeta(3/2) \\approx 0.51$ es la presión saturada contra la densidad saturada, y $(T/T_c)^{3/2}$ es la fracción de partículas que está activa — el resto, en el condensado, ni se mueve ni guarda energía.',
          },
          {
            title: 'Paso 4 · El calor específico: derivar el producto T^{5/2}',
            text:
              'Como $U \\propto T\\cdot T^{3/2}$, cada derivada trae un factor $\\frac{5}{2}$:\n\n$$C_V = \\frac{15}{4}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}.$$ \n\nEn $T_c$: $C_V(T_c) = 3.75\\times(1.341/2.612)\\,Nk_B = 1.925\\,Nk_B$ — POR ENCIMA del valor clásico $\\frac{3}{2}Nk_B$. Aunque cada vez hay menos partículas activas, la población excitada cae lentamente ($T^{3/2}$) y el calor específico total EXCEDE al clásico: la transición se anuncia como un pico de capacidad, cuya forma fina es el Problema 4.',
          },
          {
            title: 'Paso 5 · La entropía: por qué aquí S = (U + PV)/T',
            text:
              'La ruta general es $S = (U - F)/T$. Falta $F$, y sale de la identidad gran canónica del Problema 1: el potencial de Landau es $\\Phi_G = F - \\mu N = -PV$ (así se demostró $PV = k_BT\\ln\\mathcal{Z}$). Bajo $T_c$, $\\mu = 0$, y el término $\\mu N$ DESAPARECE:\n\n$$F = \\mu N - PV = -PV \\quad\\Rightarrow\\quad S = \\frac{U - F}{T} = \\frac{U + PV}{T}.$$ \n\nEste es el paso que el documento comprime en «using μ = 0». Con $U = \\frac{3}{2}PV$:\n\n$$S = \\frac{5}{2}\\,\\frac{PV}{T} = \\frac{5}{2}\\,\\frac{k_B V\\,\\zeta(5/2)}{\\lambda^3} \\propto VT^{5/2}.$$',
          },
          {
            title: 'Paso 6 · La entropía por partícula excitada: 1.28 k_B',
            text:
              'El divisor correcto es $N_{\\mathrm{ex}}$ — SOLO los excitados llevan entropía (el condensado es un único microestado: nada que reordenar):\n\n$$\\frac{S}{N_{\\mathrm{ex}}} = \\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_B = 2.5\\times\\frac{1.341}{2.612}\\,k_B \\approx 1.28\\,k_B.$$ \n\nUn número limpio, SIN T: cada partícula del gas excitado saturado lleva exactamente $1.28\\,k_B$ de entropía a cualquier temperatura. Es el número que el Problema 5 convertirá en calor latente multiplicándolo por $T$.',
          },
          {
            title: 'Paso 7 · El chequeo de la tercera ley',
            text:
              'Con V fijo, $S \\propto T^{5/2} \\to 0$ cuando $T \\to 0$: el sistema se ordena por completo y la tercera ley queda satisfecha. Y $S$ es CONTINUA en $T_c$ — la misma fórmula empasta con la rama de arriba, porque allí $\\mu \\to 0$ al acercarse a la transición. Quien salta (en su pendiente) es $C_V = T\\,(\\partial S/\\partial T)$: el Problema 4 lo cuantifica.',
          },
        ],
        result: 'P = \\frac{k_BT\\,\\zeta(5/2)}{\\lambda^3} \\propto T^{5/2}, \\qquad U = \\frac{3}{2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_BT\\left(\\frac{T}{T_c}\\right)^{3/2}, \\qquad C_V = \\frac{15}{4}\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}, \\qquad \\frac{S}{N_{\\mathrm{ex}}} = \\frac{5}{2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_B \\approx 1.28\\,k_B',
      },
    ],
    keyFormulas: [
      { label: 'Presión del gas condensado', latex: 'P = \\frac{k_BT\\,\\zeta(5/2)}{\\lambda^3} \\propto T^{5/2}', note: 'Independiente de V: compresibilidad infinita.' },
      { label: 'Energía y calor', latex: 'U = \\frac{3}{2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_BT\\left(\\frac{T}{T_c}\\right)^{3/2}, \\quad C_V = \\frac{15}{4}\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\left(\\frac{T}{T_c}\\right)^{3/2}', note: 'C_V(T_c) = 1.925 Nk_B > 3/2 Nk_B clásico.' },
      { label: 'Entropía', latex: 'S = \\frac{5}{2}\\frac{k_BV\\,\\zeta(5/2)}{\\lambda^3}', note: 'Con μ = 0, F = −PV y S = (U + PV)/T.' },
      { label: 'Entropía por excitado', latex: '\\frac{S}{N_{\\mathrm{ex}}} = \\frac{5}{2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_B \\approx 1.28\\,k_B', note: 'El condensado lleva entropía cero.' },
    ],
    tongNote:
      'Bajo T_c la notación de Tong se simplifica sola: cada $g_n$ se convierte en $\\zeta(n)$ y la escalera $z\\,dg_n/dz = g_{n-1}$ deja de hacer falta — ya no queda z que variar. Este problema es literalmente el Problema 1 evaluado en el borde $z = 1$, con la población excitada del Problema 2 como dato de entrada.',
    examTips: [
      'Las cuatro cantidades bajo T_c son LA pregunta de la Nota 31. La receta completa en dos líneas: «z = 1 y N_ex = N(T/T_c)^{3/2}» — con eso, P, U, C_V y S salen en cinco minutos.',
      'Los números-firma para citar de memoria: C_V(T_c) = 1.925 Nk_B (por encima del clásico) y S/N_ex = 1.28 k_B (el calor latente del Problema 5 es T por ese número).',
      '«La presión no depende del volumen» se defiende mejor con la frase física: el condensado absorbe partículas a presión cero — compresibilidad infinita, y meseta en el plano P–v.',
    ],
    commonMistakes: [
      'Poner ζ(3/2) en la presión: la densidad lleva g_{3/2} y la presión g_{5/2} — un piso de escalera de diferencia (Problema 1); bajo T_c eso es ζ(5/2) para P.',
      'Dividir S entre N total: el enunciado pide la entropía POR PARTÍCULA EXCITADA — el condensado no lleva entropía, y con N no sale el 1.28 k_B limpio.',
      'Justificar S = (U+PV)/T «porque sí»: la cadena es μ = 0 ⟹ F = μN − PV = −PV ⟹ S = (U − F)/T = (U + PV)/T. Es el paso que el documento comprime y el profesor puede pedir explícito.',
      'Olvidar que N_ex cambia con T: es la fracción (T/T_c)^{3/2} del Problema 2 — sin ella, U y C_V no salen.',
    ],
    selfTest: [
      {
        q: '¿Por qué la presión bajo T_c no depende del volumen, y qué significa eso?',
        a: 'Porque P = k_BTζ(5/2)/λ³ solo contiene T: los excitados están saturados y el condensado no ejerce presión, así que comprimir a T fija solo traslada partículas del gas excitado al condensado sin cambiar P. Compresibilidad isotérmica infinita.',
      },
      {
        q: '¿Por qué C_V(T_c) EXCEDE el valor clásico si cada vez hay menos partículas activas?',
        a: 'Porque la población excitada cae lentamente (como T^{3/2}) mientras el calor por partícula crece como T: el producto T^{5/2} gana. En T_c da 1.925 Nk_B > 3/2 Nk_B — el hombro del pico de la transición.',
      },
      {
        q: '¿Qué rol jugó μ = 0 en el cálculo de S, y por qué el condensado lleva entropía cero?',
        a: 'μ = 0 convirtió F en −PV (de Φ_G = F − μN = −PV) y permitió S = (U + PV)/T. El condensado no aparece en S porque todas sus partículas comparten un único microestado: nada que reordenar — y por eso S → 0 con T → 0 (tercera ley).',
      },
    ],
    links: [
      { label: 'Nota 31 · C_V y la transición BEC', lessonId: 'sm-31' },
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
    ],
  },
  {
    id: 'bec-4',
    number: 4,
    title: 'El calor específico sobre T_c: continuo, pero con cúspide',
    tagline: 'La regla de la cadena completa para dU/dT a N fijo, la divergencia de g_{1/2} que empasta las dos ramas, y el 2√(πα) que produce el salto de pendiente 3.66 Nk_B/T_c.',
    difficulty: 3,
    topics: ['Calor específico', 'Regla de la cadena', 'Cúspide', 'Desarrollo asintótico'],
    statement:
      '**(a)** Show that for $T > T_c$\n\n$$\\frac{C_V}{Nk_B} = \\frac{15}{4}\\frac{g_{5/2}(z)}{g_{3/2}(z)} - \\frac{9}{4}\\frac{g_{3/2}(z)}{g_{1/2}(z)}.$$\n\n**(b)** Show that $C_V$ is continuous at $T_c$, and find the leading high-temperature correction.\n\n**(c)** Using $g_{3/2}(e^{-\\alpha}) \\approx \\zeta(3/2) - 2\\sqrt{\\pi\\alpha}$ for small $\\alpha$, show that $dC_V/dT$ jumps at $T_c$ by $\\frac{27}{16\\pi}\\zeta(3/2)^2\\,Nk_B/T_c \\approx 3.66\\,Nk_B/T_c$.',
    parts: [
      {
        id: 'bec-4-a',
        label: '(a)',
        prompt: 'Show that for T > T_c, C_V/Nk_B = (15/4)·g_{5/2}(z)/g_{3/2}(z) − (9/4)·g_{3/2}(z)/g_{1/2}(z).',
        asks: 'La fórmula de C_V sobre T_c: la regla de la cadena que trata a z(T) como esclava de la ecuación de número, con sus dos términos.',
        approach:
          'A N y V fijos hay DOS dependencias de T en U = (3/2)k_BT(V/λ³)g_{5/2}(z): el prefactor explícito T^{5/2} y la z(T) escondida. Primero deriva la ecuación de número para tener (1/z)dz/dT; luego aplica la cadena a U y divide entre Nk_B.',
        steps: [
          {
            title: 'Paso 1 · El problema técnico: U depende de T dos veces',
            text:
              'Sobre $T_c$ la energía es $U = \\frac{3}{2}k_BT\\,\\frac{V}{\\lambda^3}\\,g_{5/2}(z)$ (Problema 1). El punto delicado que este problema ejercita: con $N$ y $V$ fijos, $z$ NO es un parámetro libre — queda esclavizada a la ecuación de número. Al derivar respecto a T hay DOS dependencias: la explícita del prefactor ($T\\cdot\\lambda^{-3} \\propto T^{5/2}$) y la escondida $z(T)$. Perder la segunda es el error clásico — y el que da un $C_V$ que ni siquiera tiende al valor correcto.',
          },
          {
            title: 'Paso 2 · La ecuación de número diferenciada: (1/z)dz/dT',
            text:
              'A $n$ fija, $g_{3/2}(z(T)) = n\\lambda^3 \\propto T^{-3/2}$. Derivando ambos lados respecto a T (regla de la cadena a la izquierda):\n\n$$\\frac{dg_{3/2}}{dz}\\,\\frac{dz}{dT} = -\\frac{3}{2T}\\,g_{3/2}(z).$$ \n\nCon la escalera de Tong, $z\\,dg_{3/2}/dz = g_{1/2}$, es decir $dg_{3/2}/dz = g_{1/2}(z)/z$:\n\n$$\\frac{1}{z}\\frac{dz}{dT} = -\\frac{3}{2T}\\,\\frac{g_{3/2}(z)}{g_{1/2}(z)}.$$ \n\n(El documento imprime esta línea comprimida y con un desliz: escribe «(1/2)dz/dT» — lo correcto es la derivada logarítmica $(1/z)dz/dT$, como exige la escalera. Chequea el signo: al subir T, $n\\lambda^3$ baja, luego $z$ baja — el menos es correcto.)',
          },
          {
            title: 'Paso 3 · El término explícito de dU/dT',
            text:
              'Reagrupa $U = \\frac{3}{2}k_B\\frac{V}{\\lambda^3}\\,T\\,g_{5/2}(z(T))$ con $V/\\lambda^3 \\propto T^{3/2}$: el prefactor completo es $T^{5/2}$. Derivando SOLO la T explícita (z congelada):\n\n$$\\frac{5}{2}\\cdot\\frac{3}{2}\\,k_B\\frac{V}{\\lambda^3}\\,g_{5/2}(z)$$ \n\n— el $5/2$ de $T^{5/2}$, que ya anuncia el $15/4 = \\frac{3}{2}\\cdot\\frac{5}{2}$ del resultado final.',
          },
          {
            title: 'Paso 4 · El término escondido: la z que baja',
            text:
              'Ahora la cadena que el documento salta por completo. La contribución de $z(T)$ es $\\frac{\\partial U}{\\partial z}\\frac{dz}{dT} = \\frac{3}{2}k_BT\\frac{V}{\\lambda^3}\\,\\frac{dg_{5/2}}{dz}\\frac{dz}{dT}$, y con $dg_{5/2}/dz = g_{3/2}/z$ multiplicado por el $(1/z)dz/dT$ del Paso 2:\n\n$$T\\,\\frac{1}{z}\\frac{dz}{dT}\\,g_{3/2} = -\\frac{3}{2}\\,\\frac{g_{3/2}^2}{g_{1/2}}.$$ \n\nNEGATIVO, y físico: subir T baja z, y esa fuga de fugacidad le quita energía al gas. Este término es el que decide la forma de la cúspide — sin él, $C_V$ no tendería a $\\frac{3}{2}Nk_B$ clásico sino a $\\frac{15}{4}Nk_B$.',
          },
          {
            title: 'Paso 5 · Juntar y dividir entre Nk_B',
            text:
              '$$\\frac{dU}{dT} = \\frac{3}{2}\\,k_B\\frac{V}{\\lambda^3}\\left[\\frac{5}{2}g_{5/2} - \\frac{3}{2}\\,\\frac{g_{3/2}^2}{g_{1/2}}\\right].$$ \n\nEl divisor es la ecuación de número otra vez, $Nk_B = k_B\\frac{V}{\\lambda^3}g_{3/2}$, y cada sumando se simplifica con un $g_{3/2}$:\n\n$$\\frac{C_V}{Nk_B} = \\frac{15}{4}\\frac{g_{5/2}}{g_{3/2}} - \\frac{9}{4}\\frac{g_{3/2}}{g_{1/2}}.$$ \n\nLos coeficientes $15/4 = \\frac{3}{2}\\cdot\\frac{5}{2}$ y $9/4 = \\frac{3}{2}\\cdot\\frac{3}{2}$ recuerdan de dónde salieron: prefactor $\\frac{3}{2}$, exponente $\\frac{5}{2}$ explícito y $\\frac{3}{2}$ escondido.',
          },
          {
            title: 'Paso 6 · Los dos chequeos de sanidad',
            text:
              '(i) Clásico ($z \\to 0$): todos los $g_n \\approx z$, así que $C_V/Nk_B \\to \\frac{15}{4} - \\frac{9}{4} = \\frac{3}{2}$ — el gas clásico recuperado. (ii) Frontera ($z \\to 1$): $g_{1/2}(1) = \\sum_k k^{-1/2}$ DIVERGE, así que el segundo término muere y queda $\\frac{15}{4}\\zeta(5/2)/\\zeta(3/2) = 1.925$ — exactamente el valor desde abajo (Problema 3). La fórmula ya anuncia su propia continuidad en $T_c$, que es el literal (b).',
          },
        ],
        result: '\\frac{C_V}{Nk_B} = \\frac{15}{4}\\frac{g_{5/2}(z)}{g_{3/2}(z)} - \\frac{9}{4}\\frac{g_{3/2}(z)}{g_{1/2}(z)}',
      },
      {
        id: 'bec-4-b',
        label: '(b)',
        prompt: 'Show that C_V is continuous at T_c, and find the leading high-temperature correction.',
        asks: 'La continuidad de C_V en T_c (el término con g_{1/2} se muere) y la corrección de alta temperatura C_V → (3/2)Nk_B(1 + nλ³/2^{7/2}).',
        approach:
          'En T_c⁺ la divergencia de g_{1/2}(z) mata el segundo término y la fórmula empasta con el Problema 3. A alta T se parte del U del virial del Problema 1(b), derivando con cuidado el producto T·nλ³ (nλ³ ∝ T^{−3/2} no es constante).',
        steps: [
          {
            title: 'Paso 1 · La divergencia de g_{1/2} garantiza la continuidad',
            text:
              'Cerca de $T_c$ desde arriba, $z \\to 1$ y $g_{1/2}(z) \\to \\infty$ (la serie de recíprocos de $\\sqrt{k}$: divergente). El segundo término, $\\frac{9}{4}g_{3/2}/g_{1/2}$, se apaga solo:\n\n$$\\frac{C_V(T_c^+)}{Nk_B} = \\frac{15}{4}\\frac{\\zeta(5/2)}{\\zeta(3/2)} = 1.925,$$ \n\nidéntico al límite desde abajo del Problema 3: $C_V$ es CONTINUA en $T_c$. La divergencia de $g_{1/2}$ — la misma que en el literal (c) producirá el $2\\sqrt{\\pi\\alpha}$ — es la amiga que empasta las dos ramas sin esfuerzo.',
          },
          {
            title: 'Paso 2 · La alta temperatura parte del virial del Problema 1',
            text:
              'A $T \\gg T_c$ (o sea $n\\lambda^3 \\ll 1$), el Problema 1(b) ya resolvió la energía con su corrección cuántica:\n\n$$U = \\frac{3}{2}Nk_BT\\left(1 - \\frac{n\\lambda^3}{2^{5/2}}\\right).$$ \n\nCuidado al derivar: $n\\lambda^3$ depende de la temperatura ($\\propto T^{-3/2}$), así que el producto $T\\cdot n\\lambda^3$ NO es lineal en T. Derivarlo «apresuradamente», con $n\\lambda^3$ congelado, es el error que este literal quiere cazar.',
          },
          {
            title: 'Paso 3 · Derivar el producto con la regla de potencias',
            text:
              'Para una corrección $\\propto T^b$ conviene usar $T\\,d(\\cdot)/dT = b\\,(\\cdot)$; aquí $b = -3/2$, así que $T\\,d(n\\lambda^3)/dT = -\\frac{3}{2}n\\lambda^3$, y el término corregido aporta $-T\\,d(n\\lambda^3/2^{5/2})/dT = +\\frac{3}{2}\\,n\\lambda^3/2^{5/2}$:\n\n$$C_V = \\frac{3}{2}Nk_B\\left[1 - \\frac{n\\lambda^3}{2^{5/2}} + \\frac{3}{2}\\frac{n\\lambda^3}{2^{5/2}}\\right] = \\frac{3}{2}Nk_B\\left[1 + \\frac{n\\lambda^3}{2^{7/2}}\\right].$$ \n\nLa cuenta del corchete: $-1 + \\frac{3}{2} = \\frac{1}{2}$, y $\\frac{1}{2}\\cdot\\frac{1}{2^{5/2}} = \\frac{1}{2^{7/2}}$.',
          },
          {
            title: 'Paso 4 · La forma de cúspide',
            text:
              'El resultado se acerca a $\\frac{3}{2}Nk_B$ POR ARRIBA ($n\\lambda^3 > 0$): desde 1.925 Nk_B en $T_c$, $C_V$ decae hacia el clásico a alta temperatura. Junto con la rama $(T/T_c)^{3/2}$ que sube desde cero, la curva tiene un PICO con la punta exactamente en $T_c$ — la «cúspide». $C_V$ es continua; la pregunta que queda abierta es si su PENDIENTE también lo es: ese es el literal (c).',
          },
        ],
        result: 'C_V(T_c) = \\frac{15}{4}\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B = 1.925\\,Nk_B, \\qquad C_V \\to \\frac{3}{2}Nk_B\\left(1 + \\frac{n\\lambda^3}{2^{7/2}}\\right) \\;\\; (T \\gg T_c)',
      },
      {
        id: 'bec-4-c',
        label: '(c)',
        prompt: 'Using g_{3/2}(e^{−α}) ≈ ζ(3/2) − 2√(πα) for small α, show that dC_V/dT jumps at T_c by (27/16π)ζ(3/2)²·Nk_B/T_c ≈ 3.66 Nk_B/T_c.',
        asks: 'El salto de PENDIENTE de C_V en T_c: el desarrollo 2√(πα), la α(t) cuadrática y la doble derivada que produce el 3.66 Nk_B/T_c.',
        approach:
          'Parametriza z = e^{−α} y t = T/T_c. Primero desarrolla el 2√(πα) (la divergencia de g_{1/2} integrada), luego resuelve la ecuación de número para α(t), reinyéctala en U y compara con la rama baja: la diferencia es ∝ (t−1)², y derivar dos veces da el salto de pendiente.',
        steps: [
          {
            title: 'Paso 1 · Parametrizar la vecindad de T_c',
            text:
              'Cerca de $T_c$ desde arriba, $z$ está pegada a 1: escribe $z = e^{-\\alpha}$ con $\\alpha \\to 0^+$ (de modo que $\\beta\\mu = \\ln z = -\\alpha$) y $t \\equiv T/T_c$. La ecuación de número $n\\lambda^3 = g_{3/2}(z)$, con $n\\lambda^3 \\propto t^{-3/2}$ y su valor $\\zeta(3/2)$ justo en $t = 1$, queda\n\n$$g_{3/2}(e^{-\\alpha}) = \\zeta(3/2)\\,t^{-3/2}.$$ \n\nTodo el literal es: resolver esto para $\\alpha(t)$ y seguir la huella de $\\alpha$ hasta $C_V$.',
          },
          {
            title: 'Paso 2 · De dónde sale el 2√(πα) (el paso que el documento da por fe)',
            text:
              'Es la divergencia de $g_{1/2}$ INTEGRADA. Con $z = e^{-\\alpha}$, como $dz/d\\alpha = -z$, la escalera de Tong $z\\,dg_n/dz = g_{n-1}$ se reescribe como $dg_n/d\\alpha = -g_{n-1}$. Integrando entre 0 y α:\n\n$$g_{3/2}(e^{-\\alpha}) = \\zeta(3/2) - \\int_0^{\\alpha} g_{1/2}(e^{-s})\\,ds.$$ \n\nY cerca de $s = 0$ la representación integral del §1 da el comportamiento singular de $g_{1/2}$: con $e^{x+s} - 1 \\approx x + s$, el cambio $x = s\\,u$ y la integral de Euler $\\int_0^{\\infty} u^{-1/2}/(1+u)\\,du = \\pi$ (la función beta $B(1/2,1/2)$) producen\n\n$$g_{1/2}(e^{-s}) \\approx \\frac{1}{\\sqrt{\\pi}}\\int_0^{\\infty}\\frac{x^{-1/2}\\,dx}{x+s} = \\sqrt{\\frac{\\pi}{s}}.$$ \n\nIntegrando esa divergencia suave: $\\int_0^{\\alpha}\\sqrt{\\pi/s}\\,ds = 2\\sqrt{\\pi\\alpha}$, y por tanto\n\n$$g_{3/2}(e^{-\\alpha}) \\approx \\zeta(3/2) - 2\\sqrt{\\pi\\alpha}.$$ \n\nLa corrección es RAÍZ CUADRÁTICA en α, no lineal — porque integrar $s^{-1/2}$ da $s^{1/2}$. Esa raíz es la firma de que $g_{1/2}$ diverge, y es la que hará que el salto caiga en $dC_V/dT$ y no antes.',
          },
          {
            title: 'Paso 3 · Despejar α(t): cuadrática en (t−1)',
            text:
              'Sustituye la expansión en la ecuación de número:\n\n$$\\zeta(3/2) - 2\\sqrt{\\pi\\alpha} = \\zeta(3/2)\\,t^{-3/2}.$$ \n\nDespeja y usa $t^{-3/2} \\approx 1 - \\frac{3}{2}(t-1)$ cerca de $t = 1$:\n\n$$2\\sqrt{\\pi\\alpha} \\approx \\frac{3}{2}\\zeta(3/2)(t-1) \\quad\\Rightarrow\\quad \\alpha \\approx \\frac{9\\,\\zeta(3/2)^2}{16\\pi}(t-1)^2.$$ \n\nLa fugacidad se acerca a 1 CUADRÁTICAMENTE con la temperatura. Ese exponente 2 es el dato clave: cada derivada respecto a T le quita una potencia a $(t-1)$, y la discontinuidad aparecerá recién en la segunda derivada de $U$ — es decir, en la pendiente de $C_V$.',
          },
          {
            title: 'Paso 4 · U en las dos ramas',
            text:
              'La energía $U = \\frac{3}{2}k_BT\\frac{V}{\\lambda^3}g_{5/2}(z)$ pide dos sustituciones. (i) El piso de arriba: $g_{5/2}(e^{-\\alpha}) \\approx \\zeta(5/2) - \\zeta(3/2)\\,\\alpha$ — la MISMA integración del Paso 2 un piso más arriba ($dg_{5/2}/d\\alpha = -g_{3/2} \\approx -\\zeta(3/2)$, ahora casi constante porque $g_{3/2}$ no diverge). (ii) $V/\\lambda^3 = N\\,t^{3/2}/\\zeta(3/2)$, de la ecuación de número $N = (V/\\lambda^3)g_{3/2}$. Resultado:\n\n$$U_> = \\frac{3}{2}Nk_BT_c\\,t^{5/2}\\left[\\frac{\\zeta(5/2)}{\\zeta(3/2)} - \\alpha\\right],$$ \n\nmientras que la rama baja del Problema 3, $U_< = \\frac{3}{2}Nk_BT_c t^{5/2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}$, es EXACTAMENTE la misma expresión con $\\alpha = 0$. La diferencia entre ramas es el trozo en α — y solo él.',
          },
          {
            title: 'Paso 5 · La diferencia de energías es (t−1)²',
            text:
              '$$U_> - U_< \\approx -\\frac{3}{2}Nk_BT_c\\,t^{5/2}\\,\\alpha \\approx -\\frac{3}{2}Nk_BT_c\\,\\frac{9\\zeta(3/2)^2}{16\\pi}(t-1)^2,$$ \n\ncon $t^{5/2} \\approx 1$ cerca de la transición. Continua (el cuadrático se anula en $t = 1$), pero con curvatura nueva SOLO del lado de arriba: el gas sobre $T_c$ tiene un poquito MENOS de energía que la extrapolación de la rama de abajo.',
          },
          {
            title: 'Paso 6 · Diferenciar dos veces: el salto de pendiente',
            text:
              'Cada derivada respecto a T baja un grado al polinomio en $(t-1)$ — y añade un $1/T_c$ por el cambio de variable $t = T/T_c$. Con $K \\equiv \\frac{3}{2}Nk_BT_c\\frac{9\\zeta(3/2)^2}{16\\pi}$:\n\n$$C_> - C_< = \\frac{d(U_> - U_<)}{dT} = -\\frac{2K}{T_c}(t-1) \\quad\\Rightarrow\\quad \\frac{dC_>}{dT} - \\frac{dC_<}{dT} = -\\frac{2K}{T_c^2}.$$ \n\nEl salto pedido (el valor absoluto del de arriba):\n\n$$\\frac{dC_V}{dT}\\bigg|_{T_c^-} - \\frac{dC_V}{dT}\\bigg|_{T_c^+} = \\frac{27}{16\\pi}\\zeta(3/2)^2\\,\\frac{Nk_B}{T_c} \\approx 3.66\\,\\frac{Nk_B}{T_c},$$ \n\ndonde $\\frac{3}{2}\\cdot\\frac{9\\cdot 2}{16} = \\frac{27}{16}$ junta los factores y $2.612^2\\times\\frac{27}{16\\pi} = 6.82\\times0.537 = 3.66$ confirma el número.',
          },
          {
            title: 'Paso 7 · El retrato completo de la cúspide',
            text:
              'Los números ya están todos: desde abajo, $\\frac{dC_V}{dT}\\big|_{T_c^-} = \\frac{3}{2}\\times1.925\\,\\frac{Nk_B}{T_c} = 2.89\\,\\frac{Nk_B}{T_c}$ (de la fórmula $(T/T_c)^{3/2}$ del Problema 3); desde arriba, $2.89 - 3.66 = -0.77\\,\\frac{Nk_B}{T_c}$. El pico apunta EXACTAMENTE en $T_c$: sube con pendiente $+2.89$ y sale con pendiente $-0.77$. $C_V$ continua, $dC_V/dT$ discontinua — en la clasificación de Ehrenfest, segundo orden. La trampa armónica del Problema 9 romperá TAMBIÉN la continuidad de $C_V$, y la razón será justo la contraria: su polilogaritmo de piso 2 no diverge.',
          },
        ],
        result: '\\left(\\frac{dC_V}{dT}\\right)_{T_c^-} - \\left(\\frac{dC_V}{dT}\\right)_{T_c^+} = \\frac{27}{16\\pi}\\zeta(3/2)^2\\,\\frac{Nk_B}{T_c} \\approx 3.66\\,\\frac{Nk_B}{T_c}',
      },
    ],
    keyFormulas: [
      { label: 'C_V sobre T_c', latex: '\\frac{C_V}{Nk_B} = \\frac{15}{4}\\frac{g_{5/2}(z)}{g_{3/2}(z)} - \\frac{9}{4}\\frac{g_{3/2}(z)}{g_{1/2}(z)}', note: 'La regla de la cadena de los g_n a N, V fijos.' },
      { label: 'El motor: z(T)', latex: '\\frac{1}{z}\\frac{dz}{dT} = -\\frac{3}{2T}\\,\\frac{g_{3/2}}{g_{1/2}}', note: 'La ecuación de número diferenciada.' },
      { label: 'La expansión en el borde', latex: 'g_{3/2}(e^{-\\alpha}) \\approx \\zeta(3/2) - 2\\sqrt{\\pi\\alpha}', note: 'La divergencia de g_{1/2} ≈ √(π/α) integrada — por eso la raíz.' },
      { label: 'El salto de pendiente', latex: '\\Delta\\frac{dC_V}{dT} = \\frac{27}{16\\pi}\\zeta(3/2)^2\\frac{Nk_B}{T_c} \\approx 3.66\\,\\frac{Nk_B}{T_c}', note: 'C_V continua, su pendiente no: la cúspide.' },
      { label: 'Alta temperatura', latex: 'C_V \\to \\frac{3}{2}Nk_B\\left(1 + \\frac{n\\lambda^3}{2^{7/2}}\\right)', note: 'El clásico recuperado por arriba.' },
    ],
    tongNote:
      'Este problema obliga a subir la escalera de Tong un piso más abajo que las notas: $g_{1/2}(z)$, que DIVERGE en $z = 1$ (la serie $\\sum k^{-1/2}$ es divergente). Toda la forma de la cúspide está codificada en esa divergencia: integrada una vez produce el $2\\sqrt{\\pi\\alpha}$, integrada otra produce el salto de pendiente. Es el problema-técnica del set — y el candidato natural si el final trae una pregunta BEC difícil.',
    examTips: [
      'La cadena completa (número diferenciado → (1/z)dz/dT → dos términos de dU/dT → dividir entre Nk_B) es LA pregunta larga tipo del nivel Tong: practicarla entera una vez, sin mirar, es la mejor inversión del set.',
      'El desarrollo g_{3/2}(e^{−α}) ≈ ζ(3/2) − 2√(πα) invita a la pregunta «¿de dónde sale?»: tener lista la respuesta — es g_{1/2} ≈ √(π/α) integrada con dg_n/dα = −g_{n−1}, que es la escalera de Tong reescrita con α = −ln z.',
      'Los números-firma: C_V(T_c) = 1.925 Nk_B, salto de pendiente 3.66 Nk_B/T_c, pendientes laterales +2.89 y −0.77 — con ellos se dibuja la cúspide en diez segundos.',
    ],
    commonMistakes: [
      'Derivar U a z fija y perder el término escondido −(3/2)g_{3/2}²/g_{1/2}: el chequeo del límite clásico lo caza (saldría 15/4 Nk_B en vez de 3/2).',
      'Aceptar el 2√(πα) por fe: es la divergencia de g_{1/2} integrada — la pregunta de seguimiento favorita del profesor.',
      'Esperar un salto de C_V como en la trampa armónica: en la caja α ∝ (t−1)² hace que el salto caiga recién en dC_V/dT — quien salta aquí es la PENDIENTE (cúspide).',
      'Al derivar U = (3/2)Nk_BT(1 − nλ³/2^{5/2}) tratar nλ³ como constante: es ∝ T^{−3/2}, y sin eso el coeficiente sale 2^{5/2} en vez de 2^{7/2}.',
    ],
    selfTest: [
      {
        q: '¿Por qué el término −(9/4)g_{3/2}/g_{1/2} muere exactamente en T_c y en ninguna otra parte?',
        a: 'Porque solo en la frontera z = 1 el denominador g_{1/2} diverge (Σ 1/√k = ∞): el cociente se apaga solo ahí. Esa divergencia es la razón matemática de que C_V empaste sus dos ramas sin salto.',
      },
      {
        q: '¿Por qué el salto cae en dC_V/dT y no en C_V, si en la trampa (Problema 9) cae en C?',
        a: 'Por la rapidez con que z llega a 1: en la caja g_{1/2} diverge y α ∝ (t−1)² (cuadrático) ⟹ U_> − U_< ∝ (t−1)², continua, con salto recién en la segunda derivada (dC_V/dT). En la trampa g₂(1) es finito, α ∝ (t−1) y el salto sube un piso: cae en C mismo.',
      },
      {
        q: '¿Qué papel juega g_{5/2}(e^{−α}) ≈ ζ(5/2) − ζ(3/2)α en el literal (c)?',
        a: 'Es el análogo del 2√(πα) un piso arriba: dg_{5/2}/dα = −g_{3/2} ≈ −ζ(3/2), casi constante cerca de α = 0, así que su integral es LINEAL en α. Esa linealidad mete el α(t) cuadrático directamente en U_> y produce el (t−1)² de la diferencia de energías.',
      },
    ],
    links: [
      { label: 'Nota 31 · C_V y la transición BEC', lessonId: 'sm-31' },
      { label: 'Schwartz (Harvard) · La BEC paso a paso', lessonId: 'sm-30p' },
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
    ],
  },
  {
    id: 'bec-5',
    number: 5,
    title: 'La BEC como transición de fase en el plano P–v',
    tagline: 'Isotermas con meseta plana como la coexistencia líquido–vapor, la línea de transición Pv^{5/3} = const, calor latente por partícula y Clausius–Clapeyron verificado número por número.',
    difficulty: 2,
    topics: ['Plano P–v', 'Clausius–Clapeyron', 'Calor latente', 'Orden de la transición'],
    statement:
      '**(a)** Sketch the isotherms of the ideal Bose gas in the $P$–$v$ plane ($v = V/N$). Show that the transition line satisfies $P\\,v^{5/3} = \\mathrm{const}$.\n\n**(b)** Treating the condensate as a phase with $v = 0$ and $s = 0$, find the latent heat per particle and verify the Clausius–Clapeyron equation.',
    parts: [
      {
        id: 'bec-5-a',
        label: '(a)',
        prompt: 'Sketch the isotherms of the ideal Bose gas in the P–v plane (v = V/N). Show that the transition line satisfies P·v^{5/3} = const.',
        asks: 'Las isotermas del gas de Bose en el plano presión–volumen específico: rama de gas normal, meseta plana del condensado, y la ecuación de la línea que une los quiebres.',
        approach:
          'A T fija, la frontera es v_c = λ³/ζ(3/2). Para v > v_c hay z < 1 y gas normal (P decrece con v); para v < v_c los excitados se saturan y P se congela. La línea se obtiene eliminando λ entre P(T) y v_c(T), usando la definición de λ invertida.',
        steps: [
          {
            title: 'Paso 1 · Cambiar de plano: a T fija, variar v',
            text:
              'Los Problemas 2–4 trabajaron a densidad fija variando T. Aquí el plano es otro: cada ISOTERMA recorre el volumen específico $v = V/N$ (v grande = diluido) a temperatura fija. La frontera entre regímenes es donde los excitados se saturan:\n\n$$v_c(T) = \\frac{\\lambda^3(T)}{\\zeta(3/2)},$$ \n\nque es la condición $n\\lambda^3 = \\zeta(3/2)$ del Problema 2 reescrita en v. A la derecha de $v_c$, gas normal; a la izquierda, condensado + gas excitado saturado.',
          },
          {
            title: 'Paso 2 · v > v_c: la isoterma de un gas (casi) clásico',
            text:
              'Para $v > v_c$ la ecuación de número $\\lambda^3/v = g_{3/2}(z)$ define una $z < 1$ que BAJA al crecer v (menos densidad ⟹ menos fugacidad), y con ella la presión $P = k_BT g_{5/2}(z)/\\lambda^3$ baja suavemente — la curva del gas clásico con su corrección del virial (Problema 1). Nada nuevo en esta región: es el gas de siempre.',
          },
          {
            title: 'Paso 3 · v < v_c: la meseta de coexistencia',
            text:
              'Para $v < v_c$ los excitados están saturados ($z = 1$) y la presión se congela en el valor del Problema 3:\n\n$$P = \\frac{k_BT\\,\\zeta(5/2)}{\\lambda^3} \\quad \\text{(independiente de } v).$$ \n\nLa isoterma es PLANA: comprimir a T fija no sube la presión, solo traslada partículas del gas excitado al condensado — que no opone resistencia (presión cero). Visualmente es indistinguible de la meseta de coexistencia líquido–vapor: en este plano, la BEC PARECE una transición de primer orden con el condensado haciendo el papel de «líquido».',
          },
          {
            title: 'Paso 4 · La línea de transición: eliminar λ',
            text:
              'La línea une los quiebres de todas las isotermas: en cada T, $P(T) = k_BT\\zeta(5/2)/\\lambda^3$ en el punto $v_c(T) = \\lambda^3/\\zeta(3/2)$. Para su ecuación, escribe la temperatura en función de λ desde la DEFINICIÓN de λ: $k_BT = 2\\pi\\hbar^2/m\\lambda^2$. Entonces\n\n$$P = \\frac{k_BT\\,\\zeta(5/2)}{\\lambda^3} = \\frac{2\\pi\\hbar^2}{m}\\,\\frac{\\zeta(5/2)}{\\lambda^5},$$ \n\ny de $\\lambda^3 = \\zeta(3/2)v_c$ sale $\\lambda^5 = (\\zeta(3/2)v_c)^{5/3}$ — elevando $\\lambda^3$ a la potencia $5/3$.',
          },
          {
            title: 'Paso 5 · Pv^{5/3} = const y de dónde sale el 5/3',
            text:
              '$$P\\,v_c^{5/3} = \\frac{2\\pi\\hbar^2}{m}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)^{5/3}} = \\mathrm{const}.$$ \n\nLa constante solo trae $\\hbar^2/m$ y zetas: la línea es universal para el gas ideal. El exponente se desarma así: sobre la línea $P \\propto \\lambda^{-5}$ (un $\\lambda^{-3}$ del conteo de estados más un $\\lambda^{-2}$ del $k_BT$), mientras $v_c \\propto \\lambda^3$ — luego $P \\propto v_c^{-5/3}$. Es la huella de la dispersión $\\varepsilon \\propto p^2$ en 3D.',
          },
        ],
        result: 'P\\,v^{5/3} = \\frac{2\\pi\\hbar^2}{m}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)^{5/3}} = \\mathrm{const}',
      },
      {
        id: 'bec-5-b',
        label: '(b)',
        prompt: 'Treating the condensate as a phase with v = 0 and s = 0, find the latent heat per particle and verify the Clausius–Clapeyron equation.',
        asks: 'El calor latente por partícula L = (5/2)(ζ(5/2)/ζ(3/2))k_BT y la verificación de Clausius–Clapeyron sobre la línea de transición.',
        approach:
          'El condensado es la fase con v = 0 y s = 0; el gas en la línea es el excitado saturado, con s = 1.28 k_B del Problema 3. L = TΔs, y Clausius–Clapeyron compara dP/dT = (5/2)P/T contra L/(TΔv) con Δv = v_c.',
        steps: [
          {
            title: 'Paso 1 · El condensado como fase: v = 0, s = 0',
            text:
              'El truco conceptual del problema: tratar el condensado como una fase termodinámica al estilo líquido–vapor. Sus variables específicas: $v = 0$ (todas las partículas en un único estado — un «líquido» infinitamente denso) y $s = 0$ (el Problema 3: el condensado no lleva entropía). La otra fase, el «gas», es el excitado saturado sobre la línea de transición.',
          },
          {
            title: 'Paso 2 · La entropía específica del gas en la línea',
            text:
              'El Problema 3 ya calculó la entropía por partícula del gas excitado saturado — y resultó independiente de la temperatura:\n\n$$s_{\\mathrm{gas}} = \\frac{S}{N_{\\mathrm{ex}}} = \\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_B \\approx 1.28\\,k_B.$$ \n\nEse 1.28 k_B constante es lo que hace posible todo el literal: el mismo número sirve a cualquier temperatura de la línea.',
          },
          {
            title: 'Paso 3 · El calor latente por partícula',
            text:
              'La transición gas → condensado congela la entropía específica $\\Delta s = s_{\\mathrm{gas}} - 0 = 1.28\\,k_B$: condensar cada partícula exige evacuar esa entropía como calor. El calor latente POR PARTÍCULA:\n\n$$L = T\\,\\Delta s = \\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_BT.$$ \n\nEl mismo 1.28 k_B del Problema 3 multiplicado por T — los problemas del set van encajando unos en otros.',
          },
          {
            title: 'Paso 4 · Clausius–Clapeyron: el lado de la pendiente',
            text:
              'La ecuación es $dP/dT = L/(T\\Delta v)$, con $\\Delta v = v_{\\mathrm{gas}} - v_{\\mathrm{cond}} = v_c - 0 = \\lambda^3/\\zeta(3/2)$ sobre la línea. La pendiente se deriva de la presión de la línea, $P = k_BT\\zeta(5/2)/\\lambda^3 \\propto T^{5/2}$ (Problema 3):\n\n$$\\frac{dP}{dT} = \\frac{5}{2}\\,\\frac{P}{T} = \\frac{5}{2}\\,\\frac{k_B\\,\\zeta(5/2)}{\\lambda^3}.$$ \n\n(La derivada de $T^{5/2}$ da el $5/2$, y el resultado se reescribe con la propia P.)',
          },
          {
            title: 'Paso 5 · El lado del calor latente: coinciden',
            text:
              '$$\\frac{L}{T\\Delta v} = \\frac{\\frac{5}{2}(\\zeta(5/2)/\\zeta(3/2))\\,k_BT}{T\\,\\lambda^3/\\zeta(3/2)} = \\frac{5}{2}\\,\\frac{k_B\\,\\zeta(5/2)}{\\lambda^3}.$$ \n\nLos $\\zeta(3/2)$ se cancelan EXACTAMENTE y queda idéntico al lado izquierdo: Clausius–Clapeyron verificado. La analogía con la coexistencia líquido–vapor no es decorativa — es cuantitativa.',
          },
          {
            title: 'Paso 6 · ¿Primer orden aquí, continuo allá? Las dos caras',
            text:
              'En el plano P–v la BEC muestra TODOS los rasgos de primer orden: meseta de coexistencia, calor latente, dos fases con $v$ y $s$ distintos. Pero a densidad fija (Problemas 3–4) $N_0/N$ arranca suave y $C_V$ es continua con cúspide: rasgos de segundo orden. No hay contradicción: la transición luce distinta según el plano en que se la mire, y ambas descripciones son estándar. La síntesis para el examen: en el plano P–v PARECE primer orden (con L y meseta reales); en el plano C_V–T a densidad fija ES continua con cúspide.',
          },
        ],
        result: 'L = \\frac{5}{2}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_BT \\approx 1.28\\,k_BT, \\qquad \\frac{dP}{dT} = \\frac{5}{2}\\frac{P}{T} = \\frac{L}{T\\Delta v} = \\frac{5}{2}\\frac{k_B\\,\\zeta(5/2)}{\\lambda^3}',
      },
    ],
    keyFormulas: [
      { label: 'La meseta', latex: 'P = \\frac{k_BT\\,\\zeta(5/2)}{\\lambda^3} \\quad (v < v_c)', note: 'Plana en v: coexistencia gas + condensado.' },
      { label: 'La línea de transición', latex: 'P\\,v^{5/3} = \\frac{2\\pi\\hbar^2}{m}\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)^{5/3}}', note: 'P ∝ λ^{−5} contra v_c ∝ λ³.' },
      { label: 'Calor latente por partícula', latex: 'L = \\frac{5}{2}\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,k_BT', note: 'TΔs con s del condensado = 0.' },
      { label: 'Clausius–Clapeyron', latex: '\\frac{dP}{dT} = \\frac{5}{2}\\frac{P}{T} = \\frac{L}{T\\Delta v}, \\qquad \\Delta v = \\frac{\\lambda^3}{\\zeta(3/2)}', note: 'Ambos lados dan (5/2)k_Bζ(5/2)/λ³.' },
    ],
    tongNote:
      'El plano es el de la termodinámica clásica de transiciones (v = V/N, calor latente, Clausius–Clapeyron), pero los ingredientes son todos de Tong: $v_c = \\lambda^3/\\zeta(3/2)$ como frontera de saturación y $P = k_BT\\zeta(5/2)/\\lambda^3$ como presión del gas saturado. La línea $Pv^{5/3} = \\mathrm{const}$ es el único lugar del set donde la definición de λ se usa INVERTIDA ($k_BT = 2\\pi\\hbar^2/m\\lambda^2$).',
    examTips: [
      'El «sketch» de (a) se dibuja en veinte segundos y puntúa completo: curva suave hasta v_c, meseta plana debajo, y la línea Pv^{5/3} = const pasando por los quiebres de las isotermas.',
      'La verificación de Clausius–Clapeyron sale en tres líneas si se saben los resultados del Problema 3: L = T·(1.28 k_B) y dP/dT = (5/2)P/T — ambos lados dan (5/2)k_Bζ(5/2)/λ³. Practicar la cadena de sustituciones, no memorizarla.',
      'La pregunta conceptual probable: «¿cómo puede parecer de primer orden aquí y continua en C_V?» — la respuesta del Paso 6, con las dos caras del mismo fenómeno.',
    ],
    commonMistakes: [
      'Tratar v_c como una constante: v_c = λ³(T)/ζ(3/2) SE MUEVE con la temperatura — por eso existe una línea de transición y no una vertical en el plano P–v.',
      'Usar la entropía del gas total en el calor latente: la fase gas en la línea es el excitado saturado, y su entropía específica es el 1.28 k_B del Problema 3.',
      'Equivocar Δv: el condensado tiene v = 0, así que Δv = v_c completo — no «la mitad» ni «v del gas normal».',
      'Concluir «entonces C_V también salta»: la apariencia de primer orden es propia del plano P–v; a densidad fija C_V es continua con cúspide (Problema 4). El error es mezclar los dos planos.',
    ],
    selfTest: [
      {
        q: '¿Por qué la isoterma es plana debajo de v_c, y qué papel juega el condensado?',
        a: 'Porque los excitados están saturados: P = k_BTζ(5/2)/λ³ solo depende de T. Al comprimir, las partículas que sobran pasan al condensado, que tiene presión cero: el sistema absorbe el cambio de volumen sin que la presión se mueva (compresibilidad infinita).',
      },
      {
        q: '¿De dónde sale el exponente 5/3 de la línea de transición?',
        a: 'De P ∝ λ^{−5} (un λ^{−3} del conteo de estados más un λ^{−2} de k_BT = 2πħ²/mλ²) contra v_c ∝ λ³: eliminando λ, P ∝ v_c^{−5/3}. El exponente codifica la dispersión ε ∝ p² en 3D.',
      },
      {
        q: '¿Qué dos fases compara el Clausius–Clapeyron de este problema, y con qué valores de v y s?',
        a: 'El gas excitado saturado (v = v_c = λ³/ζ(3/2), s = 1.28 k_B) contra el condensado (v = 0, s = 0). Con L = TΔs y Δv = v_c, el cociente L/(TΔv) da (5/2)k_Bζ(5/2)/λ³ — igual a la pendiente de la línea dP/dT = (5/2)P/T.',
      },
    ],
    links: [
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 31 · C_V y la transición BEC', lessonId: 'sm-31' },
      { label: 'Schwartz (Harvard) · La BEC paso a paso', lessonId: 'sm-30p' },
    ],
  },
  {
    id: 'bec-6',
    number: 6,
    title: '¿Por qué se privilegia solo el estado base?',
    tagline: 'El condensado en caja: μ se pega al nivel base como −k_BT/N₀, y el primer excitado solo junta ~N^{2/3} partículas — la justificación matemática de separar UN solo estado de la integral.',
    difficulty: 2,
    topics: ['Fugacidad', 'Estado base', 'Límite termodinámico', 'Ocupación macroscópica'],
    statement:
      'Below $T_c$, take a cubic box of side $L$ with periodic boundary conditions.\n\n**(a)** Show that $\\mu \\approx -k_BT/N_0$.\n\n**(b)** Estimate the occupation $n_1$ of the first excited level, and show that $n_1/N \\to 0$ in the thermodynamic limit, even though $N_0/N$ stays finite.',
    parts: [
      {
        id: 'bec-6-a',
        label: '(a)',
        prompt: 'Show that μ ≈ −k_BT/N₀ (cubic box of side L with periodic boundary conditions, below T_c).',
        asks: 'La distancia exacta entre μ y el nivel base bajo T_c: μ ≈ −k_BT/N₀ — la colchoneta microscópica que sostiene un condensado finito.',
        approach:
          'El estado base hay que tratarlo SIN la aproximación de integral: su ocupación exacta N₀ = 1/(z^{−1} − 1) se invierte para despejar z, y el logaritmo de z = N₀/(N₀+1) se expande para N₀ grande.',
        steps: [
          {
            title: 'Paso 1 · El estado base fuera de la integral',
            text:
              'Todo el set hasta ahora ignoró el estado base (medida cero en la integral — «ignoring the ground state» del Problema 1). Pero si hay condensado, el estado base ES el asunto: hay que sacarlo de la suma y tratarlo aparte, con su ocupación EXACTA. Con el cero de energías en el nivel base ($\\varepsilon_0 = 0$):\n\n$$N_0 = \\frac{1}{z^{-1}e^{\\beta\\varepsilon_0} - 1} = \\frac{1}{z^{-1} - 1}.$$ \n\nEsta fórmula es el punto de partida — y notoriamente NO vale ponerle z = 1: el denominador sería cero.',
          },
          {
            title: 'Paso 2 · Despejar z en términos de N₀',
            text:
              'De $N_0 = 1/(z^{-1}-1)$: $z^{-1} - 1 = 1/N_0$, o sea $z^{-1} = (N_0+1)/N_0$:\n\n$$z = \\frac{N_0}{N_0+1}.$$ \n\nLa fugacidad queda a un paso de 1: la fracción que le falta es $1/(N_0+1)$ — del orden de $1/N_0$, exactamente la inversa del tamaño del condensado.',
          },
          {
            title: 'Paso 3 · El logaritmo y la aproximación',
            text:
              '$$\\beta\\mu = \\ln z = \\ln\\frac{N_0}{N_0+1} = -\\ln\\left(1 + \\frac{1}{N_0}\\right) \\approx -\\frac{1}{N_0},$$ \n\ncon la expansión $\\ln(1+x) \\approx x$ para $x = 1/N_0 \\ll 1$. Por tanto\n\n$$\\mu \\approx -\\frac{k_BT}{N_0}.$$ \n\nEl potencial químico queda pegado POR DEBAJO del nivel base a una distancia $k_BT/N_0$: una fracción $1/N_0$ de la energía térmica — absurdamente chiquita.',
          },
          {
            title: 'Paso 4 · Por qué esto legaliza z = 1 para los excitados',
            text:
              'Aquí está el equilibrio fino del tratamiento estándar: si μ fuera EXACTAMENTE 0, la ocupación del base sería infinita. El $-k_BT/N_0$ es el regulador físico que la sostiene finita. Y para cualquier nivel EXCITADO, esa misma μ es indistinguible de cero: el error relativo es $1/N_0 \\to 0$. Por eso se puede poner z = 1 en las sumas sobre excitados (Problemas 2–3) sin tocar el base: una sola μ sirve de colchoneta al condensado y de cero exacto para el resto.',
          },
        ],
        result: 'z = \\frac{N_0}{N_0+1}, \\qquad \\beta\\mu = \\ln z \\approx -\\frac{1}{N_0} \\;\\Rightarrow\\; \\mu \\approx -\\frac{k_BT}{N_0}',
      },
      {
        id: 'bec-6-b',
        label: '(b)',
        prompt: 'Estimate the occupation n₁ of the first excited level, and show that n₁/N → 0 in the thermodynamic limit, even though N₀/N stays finite.',
        asks: 'La ocupación del primer excitado n₁ ≈ k_BT/ε₁ = L²/πλ² ~ N^{2/3}/π — mucha, pero sub-macroscópica: solo el estado base gana O(N).',
        approach:
          'Con condiciones periódicas, ε₁ = (ħ²/2m)(2π/L)². La jerarquía β|μ| ≪ βε₁ ≪ 1 simplifica n₁ ≈ 1/βε₁ = k_BT/ε₁, que se reescribe con λ como L²/πλ²; cerca de T_c, λ³ ~ V/N fija la escala N^{2/3}.',
        steps: [
          {
            title: 'Paso 1 · El primer excitado en caja periódica',
            text:
              'Con condiciones de frontera periódicas en un cubo de lado L, los momentos permitidos son $\\mathbf{k} = 2\\pi(n_x, n_y, n_z)/L$ con enteros (positivos, negativos o cero). El nivel más bajo distinto del base tiene un solo $n_i = \\pm 1$:\n\n$$\\varepsilon_1 = \\frac{\\hbar^2}{2m}\\left(\\frac{2\\pi}{L}\\right)^2.$$ \n\nEl espaciado cae como $L^{-2}$: en un sistema macroscópico, el primer excitado está pegadísimo al base.',
          },
          {
            title: 'Paso 2 · La jerarquía de escalas y la ocupación de n₁',
            text:
              'El nivel 1 es un excitado más: $n_1 = 1/(z^{-1}e^{\\beta\\varepsilon_1} - 1)$. Cerca o bajo $T_c$ hay dos escalas chiquitas con jerarquía clara:\n\n$$\\beta|\\mu| = \\frac{1}{N_0} \\ll \\beta\\varepsilon_1 \\ll 1,$$ \n\n(la primera es $O(1/N)$; la segunda cae como $L^{-2}$ pero es muchísimo mayor). Expandiendo $z^{-1}e^{\\beta\\varepsilon_1} \\approx (1 + 1/N_0)(1 + \\beta\\varepsilon_1) \\approx 1 + \\beta\\varepsilon_1$, el $1/N_0$ no alcanza a influir:\n\n$$n_1 \\approx \\frac{1}{\\beta\\varepsilon_1} = \\frac{k_BT}{\\varepsilon_1}.$$ \n\n(Con $\\beta\\varepsilon_1 \\ll 1$ el nivel está en régimen de ALTA ocupación — no vale la Boltzmann decaída.)',
          },
          {
            title: 'Paso 3 · Reescribir con la λ: n₁ = L²/πλ²',
            text:
              'Con la definición $\\lambda^2 = 2\\pi\\hbar^2/mk_BT$, es decir $2mk_BT/\\hbar^2 = 4\\pi/\\lambda^2$:\n\n$$n_1 = \\frac{k_BT}{\\varepsilon_1} = k_BT\\,\\frac{2m}{\\hbar^2}\\,\\frac{L^2}{4\\pi^2} = \\frac{L^2}{4\\pi^2}\\,\\frac{4\\pi}{\\lambda^2} = \\frac{L^2}{\\pi\\lambda^2}.$$ \n\nLectura física: la ocupación del primer excitado es el número de «celdas térmicas» $\\lambda^2$ que caben en la cara del cubo — decenas de miles en un gas de laboratorio, pero nada macroscópico.',
          },
          {
            title: 'Paso 4 · Escalar cerca de T_c: n₁ ~ N^{2/3}',
            text:
              'El conteo de tamaños: cerca de $T_c$ vale $\\lambda^3 \\sim V/N = L^3/N$, así que $\\lambda \\sim L/N^{1/3}$ y\n\n$$n_1 \\sim \\frac{L^2}{\\pi\\lambda^2} \\sim \\frac{L^2}{\\pi\\,L^2/N^{2/3}} = \\frac{N^{2/3}}{\\pi}.$$ \n\nEl primer excitado junta $N^{2/3}$ partículas: MUCHAS... pero sub-macroscópicas. (Los niveles 2, 3, … tienen energías mayores y juntan todavía menos.)',
          },
          {
            title: 'Paso 5 · La comparación decisiva contra N',
            text:
              '$$\\frac{n_1}{N} \\sim \\frac{1}{\\pi\\,N^{1/3}} \\xrightarrow[N \\to \\infty]{} 0, \\qquad \\text{mientras } \\frac{N_0}{N} \\text{ se queda finito.}$$ \n\nEl nivel 1 no puede competir: gana $N^{2/3}$ contra las $N$ del condensado, y la razón $N^{-1/3}$ muere en el límite termodinámico. Solo el estado base — energía CERO exacta, a $1/N_0$ del límite μ = 0 — acumula ocupación $O(N)$.',
          },
          {
            title: 'Paso 6 · La moraleja metodológica',
            text:
              'Por eso el tratamiento estándar separa UN solo término de la suma (el base) y al resto lo mete en la integral con μ = 0: no es una convención cómoda, es una demostración — cada excitado individual es $o(N)$. En la trampa armónica del Problema 9 el mismo argumento corre con espaciados $\\hbar\\omega$: separar el base, integrar el resto. Y en el Problema 7 veremos que esta honestidad con el base tiene una consecuencia incómoda (las fluctuaciones gran canónicas).',
          },
        ],
        result: 'n_1 \\approx \\frac{k_BT}{\\varepsilon_1} = \\frac{L^2}{\\pi\\lambda^2} \\sim \\frac{N^{2/3}}{\\pi}, \\qquad \\frac{n_1}{N} \\sim \\frac{1}{\\pi N^{1/3}} \\to 0',
      },
    ],
    keyFormulas: [
      { label: 'La ocupación del condensado, exacta', latex: 'N_0 = \\frac{1}{z^{-1} - 1}', note: 'El estado base tratado aparte de la integral.' },
      { label: 'La fugacidad pegada a 1', latex: 'z = \\frac{N_0}{N_0+1} \\;\\Rightarrow\\; \\mu \\approx -\\frac{k_BT}{N_0}', note: 'La colchoneta que sostiene N₀ finito.' },
      { label: 'El primer excitado', latex: '\\varepsilon_1 = \\frac{\\hbar^2}{2m}\\left(\\frac{2\\pi}{L}\\right)^2, \\qquad n_1 \\approx \\frac{k_BT}{\\varepsilon_1} = \\frac{L^2}{\\pi\\lambda^2}', note: 'Válida porque β|μ| ≪ βε₁ ≪ 1.' },
      { label: 'La comparación decisiva', latex: '\\frac{n_1}{N} \\sim \\frac{1}{\\pi N^{1/3}} \\to 0 \\quad \\text{con} \\quad \\frac{N_0}{N} \\; \\text{finito}', note: 'Solo el base gana ocupación macroscópica.' },
    ],
    tongNote:
      'La ocupación del condensado escrita en z, $N_0 = 1/(z^{-1}-1)$, es el único lugar del set donde z NO puede aproximarse por 1 sin más: el $-1/N_0$ del logaritmo ES el resultado. Es la formalización del «z = 1 − 1/N» que la Nota 30 usa de atajo — aquí queda justificado línea por línea.',
    examTips: [
      'El literal (a) son tres líneas (N₀ exacta → despejar z → expandir el logaritmo) que conviene tener a la mano: formaliza el «μ = 0 bajo T_c» con su corrección honesta.',
      'La escala n₁ ~ N^{2/3} vs N₀ ~ N es el argumento que JUSTIFICA separar el estado base de la integral — si el profesor pide «¿por qué solo el base?», esta es la respuesta completa.',
      'Cuidado con decir «μ = 0 bajo T_c» sin el matiz: es μ ≈ −k_BT/N₀, y esa microscópica diferencia es la que sostiene N₀ finito.',
    ],
    commonMistakes: [
      'Poner μ = 0 exacto y después escribir N₀ = 1/(z^{−1}−1): con z = 1 la ocupación del base DIVERGE — el −k_BT/N₀ es el regulador físico que hay que exhibir.',
      'Aproximar n₁ con la exponencial de Boltzmann e^{−β(ε₁−μ)}: con βε₁ ≪ 1 el nivel está en régimen de alta ocupación y la respuesta es 1/βε₁, no un decaimiento.',
      'Saltarse la jerarquía β|μ| ≪ βε₁ ≪ 1: es justo lo que permite ignorar μ en n₁ y a la vez mantenerla para el condensado — el examen puede pedir explicitarla.',
      'Concluir que «los excitados no importan»: TODOS juntos son N_ex = N(T/T_c)^{3/2}, la mayoría cerca de T_c — lo que muere es la fracción de CADA excitado individual.',
    ],
    selfTest: [
      {
        q: '¿Por qué μ no puede ser exactamente 0 si N₀ es finito?',
        a: 'Porque N₀ = 1/(z^{−1}−1): con z = 1 el denominador es cero y la ocupación diverge. μ = −k_BT/N₀ mantiene la fracción z^{−1}−1 = 1/N₀ chiquita pero finita: la divergencia queda regulada por el tamaño del condensado.',
      },
      {
        q: '¿De dónde sale la escala N^{2/3} de la ocupación del primer excitado?',
        a: 'De n₁ = L²/πλ² con λ³ ~ V/N cerca de T_c: λ ~ L/N^{1/3}, así que n₁ ~ L²/(L²/N^{2/3}) = N^{2/3}. El exponente 2/3 es la huella de que el primer excitado «vive» en un área L² mientras el condensado vive en el volumen L³.',
      },
      {
        q: '¿Por qué NO separamos también el primer excitado de la integral?',
        a: 'Porque su ocupación es sub-extensiva (N^{2/3} ≪ N): solo el estado base gana O(N). Separar el base es matemáticamente necesario (su ocupación macroscópica rompería la integral); para el resto, la integral los cuenta bien con μ = 0.',
      },
    ],
    links: [
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
    ],
  },
  {
    id: 'bec-7',
    number: 7,
    title: 'Fluctuaciones del número de ocupación',
    tagline: 'La varianza de Bose ⟨Δn²⟩ = ⟨n⟩(1+⟨n⟩) con su término de onda ⟨n⟩², y su consecuencia incómoda: la «catástrofe gran canónica» ΔN₀ ~ N bajo T_c.',
    difficulty: 2,
    topics: ['Fluctuaciones', 'Bunching', 'Catástrofe gran canónica', 'Ensambles'],
    statement:
      '**(a)** For a single bosonic mode in the grand canonical ensemble, show that $\\langle(\\Delta n)^2\\rangle = \\langle n\\rangle(1+\\langle n\\rangle)$. Compare with fermions and classical particles.\n\n**(b)** What does this imply for the condensate below $T_c$? Comment on the physical validity.',
    parts: [
      {
        id: 'bec-7-a',
        label: '(a)',
        prompt: 'For a single bosonic mode in the grand canonical ensemble, show that ⟨(Δn)²⟩ = ⟨n⟩(1+⟨n⟩). Compare with fermions and classical particles.',
        asks: 'La varianza de la ocupación de un modo bosónico — ⟨Δn²⟩ = ⟨n⟩(1+⟨n⟩) — y la tabla de comparación con fermiones (1−⟨n⟩) y con Poisson (⟨n⟩).',
        approach:
          'Un solo nivel con pesos xⁿ es una serie geométrica: 𝓩₁ = 1/(1−x) con x = e^{−β(ε−μ)}. La media y la varianza salen del mismo operador x∂_x aplicado a ln𝓩₁ (media: una derivada; varianza: dos), y la factorización final es puro álgebra con la media.',
        steps: [
          {
            title: 'Paso 1 · Un modo y su función de partición',
            text:
              'Aislemos UN nivel de energía ε (un «modo»). En el gran canónico sus ocupaciones n = 0, 1, 2, … van con peso $x^n$ por partícula, donde\n\n$$x \\equiv e^{-\\beta(\\varepsilon-\\mu)}$$ \n\nes la fugacidad local del modo (la z de Tong particularizada a un nivel). La convergencia exige $x < 1$, o sea $\\mu < \\varepsilon$ — la condición z ≤ 1 del Problema 2 disfrazada. La suma es geométrica:\n\n$$\\mathcal{Z}_1 = \\sum_{n=0}^{\\infty} x^n = \\frac{1}{1-x}.$$',
          },
          {
            title: 'Paso 2 · La distribución de n es geométrica',
            text:
              'La probabilidad de ocupación n es el peso partido por la suma:\n\n$$P(n) = \\frac{x^n}{\\mathcal{Z}_1} = (1-x)\\,x^n,$$ \n\nuna distribución geométrica — el «decaimiento exponencial discreto»: cada partícula extra es $x$ veces menos probable. Toda la estadística del modo sale de derivar $\\ln\\mathcal{Z}_1$ respecto a x, igual que el gas entero salía de $z\\,\\partial_z$ (Problema 1).',
          },
          {
            title: 'Paso 3 · La media: recupera Bose–Einstein',
            text:
              'Aplicando el operador $x\\,\\partial_x$:\n\n$$\\langle n\\rangle = x\\,\\partial_x \\ln\\mathcal{Z}_1 = \\frac{x}{1-x} = \\frac{1}{x^{-1}-1},$$ \n\ny con $x = e^{-\\beta(\\varepsilon-\\mu)}$ esto es EXACTAMENTE la distribución de Bose–Einstein del nivel: el gran canónico reproduce bien los promedios. (Es la misma 𝓩 que el Problema 1 sumaba sobre niveles — aquí miramos un solo estante de la estantería.)',
          },
          {
            title: 'Paso 4 · La varianza: derivar dos veces',
            text:
              'La identidad general de fluctuaciones: $\\langle(\\Delta n)^2\\rangle = (x\\,\\partial_x)^2\\ln\\mathcal{Z}_1$. (¿Por qué? $(x\\partial_x)\\mathcal{Z}_1 = \\langle n\\rangle\\mathcal{Z}_1$; derivando otra vez y dividiendo entre 𝓩₁, el segundo momento menos el cuadrado de la media.) Aplicándola:\n\n$$\\langle(\\Delta n)^2\\rangle = x\\,\\partial_x\\left(\\frac{x}{1-x}\\right) = \\frac{x}{(1-x)^2}.$$ \n\nY la factorización con la media del Paso 3 cierra el problema:\n\n$$\\frac{x}{(1-x)^2} = \\frac{x}{1-x}\\cdot\\frac{1}{1-x} = \\langle n\\rangle\\left(1 + \\frac{x}{1-x}\\right) = \\langle n\\rangle(1+\\langle n\\rangle).$$',
          },
          {
            title: 'Paso 5 · Las tres estadísticas lado a lado',
            text:
              '$$\\text{Bosones: } \\langle n\\rangle(1+\\langle n\\rangle) \\qquad \\text{Fermiones: } \\langle n\\rangle(1-\\langle n\\rangle) \\qquad \\text{Clásicos: } \\langle n\\rangle.$$ \n\nLectura física: los fermiones fluctúan MENOS que Poisson (con $\\langle n\\rangle = 1$ la varianza es CERO: el nivel lleno no fluctúa, el Pauli lo congela); los bosones MÁS. El término extra $\\langle n\\rangle^2$ es la contribución «de onda» — el bunching: mientras más hay en el modo, más probable es que lleguen más (emisión estimulada). Es exactamente la partición que Einstein encontró en 1909 para las fluctuaciones del cuerpo negro: término de partícula + término de onda (Nota 22; el fotón del Problema 10 es el mismo objeto). En el límite $\\langle n\\rangle \\ll 1$ las tres coinciden — el mundo clásico.',
          },
        ],
        result: '\\langle n\\rangle = \\frac{x}{1-x}, \\qquad \\langle(\\Delta n)^2\\rangle = \\frac{x}{(1-x)^2} = \\langle n\\rangle(1+\\langle n\\rangle)',
      },
      {
        id: 'bec-7-b',
        label: '(b)',
        prompt: 'What does this imply for the condensate below T_c? Comment on the physical validity.',
        asks: 'La «catástrofe gran canónica»: bajo T_c el GC predice ΔN₀ ~ N₀ ~ O(N) — fluctuaciones del 100% que un gas aislado no tiene. Las medias sí se salvan; las fluctuaciones, no.',
        approach:
          'Aplicar la fórmula del literal (a) al modo condensado (x → 1⁻): la varianza ~ N₀², o sea fluctuaciones relativas del 100%. Diagnosticar por qué el ensemble las inventa y qué cantidades siguen siendo confiables.',
        steps: [
          {
            title: 'Paso 1 · Aplicar la fórmula al modo condensado',
            text:
              'Bajo $T_c$, el modo condensado tiene $x = e^{\\beta\\mu} \\to 1^-$ (el Problema 6: $\\beta|\\mu| = 1/N_0$). Su media es enorme y la fórmula del literal (a) da\n\n$$\\langle(\\Delta N_0)^2\\rangle = \\langle N_0\\rangle\\left(1 + \\langle N_0\\rangle\\right) \\approx \\langle N_0\\rangle^2 \\quad\\Rightarrow\\quad \\Delta N_0 \\sim \\langle N_0\\rangle \\sim O(N).$$ \n\nLa distribución $(1-x)x^{N_0}$ es geométrica: su ancho es COMPARABLE a su media — fluctuaciones relativas del 100%.',
          },
          {
            title: 'Paso 2 · La «catástrofe gran canónica»',
            text:
              'El gran canónico está construido para dejar fluctuar N (fija μ, no N) — y cerca de $x = 1$ la media $1/(x^{-1}-1)$ es ultra sensible a x. Pero el condensado REAL no puede fluctuar en $O(N)$: en un gas aislado N está fijado y $N_{\\mathrm{ex}}$ está saturado en $N(T/T_c)^{3/2}$, así que $N_0 = N - N_{\\mathrm{ex}}$ queda esencialmente clavado. El ensemble predice fluctuaciones gigantes que el sistema físico no tiene: la «grand canonical catastrophe».',
          },
          {
            title: 'Paso 3 · Qué se salva y qué no',
            text:
              'El diagnóstico fino: las MEDIAS gran canónicas están bien — $N_0/N$, $P$, $U$, $C_V$, $S$ (los Problemas 2–5) coinciden con el cálculo canónico en el límite termodinámico. Lo que NO coincide es la estadística de las fluctuaciones del condensado: en el canónico/microcanónico resultan mucho menores que N (sub-extensivas). Regla para el examen: el gran canónico es una herramienta confiable para promedios de cantidades extensivas, NO para la distribución de $N_0$.',
          },
          {
            title: 'Paso 4 · La moraleja de método',
            text:
              'Saber cuándo un ensemble miente. Los ensambles son equivalentes para medias extensivas en el límite termodinámico — pero esa equivalencia NO cubre las fluctuaciones de una cantidad que se vuelve macroscópica (aquí, $N_0$). Es el mismo espíritu del Problema 6: el condensado es un objeto singular que rompe las costumbres del resto del gas, y hay que tratarlo con la técnica correcta (canónico, o correcciones al GC) cuando se preguntan por sus fluctuaciones.',
          },
        ],
        result: '\\Delta N_0 \\sim \\langle N_0\\rangle \\sim O(N) \\;\\; \\text{(GC)} \\qquad \\text{vs. sub-extensivas (canónico): las medias coinciden, las fluctuaciones no}',
      },
    ],
    keyFormulas: [
      { label: 'La distribución de un modo', latex: '\\mathcal{Z}_1 = \\frac{1}{1-x}, \\qquad P(n) = (1-x)\\,x^n', note: 'Geométrica, con x = e^{−β(ε−μ)}.' },
      { label: 'Media y varianza', latex: '\\langle n\\rangle = \\frac{x}{1-x}, \\qquad \\langle(\\Delta n)^2\\rangle = \\frac{x}{(1-x)^2} = \\langle n\\rangle(1+\\langle n\\rangle)' },
      { label: 'Las tres estadísticas', latex: '\\text{Bose: } \\langle n\\rangle + \\langle n\\rangle^2 \\;\\;|\\;\\; \\text{Fermi: } \\langle n\\rangle - \\langle n\\rangle^2 \\;\\;|\\;\\; \\text{clásica: } \\langle n\\rangle', note: 'El ⟨n⟩² de más es bunching: el término de onda de Einstein.' },
      { label: 'La catástrofe', latex: '\\Delta N_0 \\sim \\langle N_0\\rangle \\sim O(N) \\;\\; (\\text{GC})', note: 'Fluctuaciones no físicas del condensado; las medias sí se salvan.' },
    ],
    tongNote:
      '$x = e^{-\\beta(\\varepsilon-\\mu)}$ es la fugacidad «local» de un solo modo — la z de Tong particularizada a un nivel. Media y varianza salen del mismo operador $x\\,\\partial_x$ que construyó todo el gas en el Problema 1: aquí solo se mira un estante de la estantería, con la técnica idéntica.',
    examTips: [
      'La técnica $(x\\partial_x)^2\\ln\\mathcal{Z}$ para varianzas es LA herramienta de fluctuaciones del curso (Nota 14p): tenerla automatizada junto con su justificación de una línea.',
      'La tabla de tres columnas (Bose/Fermi/clásica) con la lectura «bunching vs Pauli» es pregunta conceptual de un punto — citar la partición de Einstein del cuerpo negro redondea la respuesta.',
      'El literal (b) es el matiz «límite honesto del GC»: la frase que pide el profesor es «las medias coinciden entre ensambles, las fluctuaciones no».',
    ],
    commonMistakes: [
      'Escribir ⟨Δn²⟩ = ⟨n⟩ por reflejo de Poisson: solo vale en el límite clásico ⟨n⟩ ≪ 1, donde 1+⟨n⟩ ≈ 1 y las tres estadísticas coinciden.',
      'Poner el signo de fermiones al revés: es ⟨n⟩(1−⟨n⟩), con MENOS — el Pauli suprime fluctuaciones (nivel lleno = varianza cero), no las amplifica.',
      'Concluir que «la mecánica estadística está rota»: no — el GC es una herramienta; para fluctuaciones del condensado hay que ir a canónico/microcanónico.',
      'Reportar ΔN₀ ~ N₀ sin el comentario de validez: el número es correcto DEL ENSEMBLE, pero la mitad del literal es diagnosticar por qué el ensemble miente ahí.',
    ],
    selfTest: [
      {
        q: '¿Qué significa cada término de ⟨Δn²⟩ = ⟨n⟩ + ⟨n⟩²?',
        a: '⟨n⟩ es el ruido de partícula (tiro discreto, tipo Poisson); ⟨n⟩² es la contribución de onda/estimulada: mientras más ocupado el modo, más probable que lleguen más (bunching). Einstein particionó así las fluctuaciones del cuerpo negro en 1909.',
      },
      {
        q: '¿Por qué el gran canónico exagera las fluctuaciones del condensado?',
        a: 'Porque construye el condensado con μ fijada (x → 1): N₀ = 1/(x^{−1}−1) es ultra sensible a x cerca de 1, y el GC no tiene el ancla de N total. En el canónico, N₀ = N − N_ex con N fijo y N_ex saturado: casi no hay margen para fluctuar.',
      },
      {
        q: '¿Qué cantidades SÍ se pueden calcular en gran canónico bajo T_c sin miedo?',
        a: 'Las medias extensivas: N₀/N, P, U, C_V, S — coinciden con el canónico en el límite termodinámico. Lo que no se puede es la distribución o las fluctuaciones de N₀.',
      },
    ],
    links: [
      { label: 'Nota 14p · Fluctuaciones y paseo aleatorio', lessonId: 'sm-14p' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 22 · Radiación de cuerpo negro', lessonId: 'sm-22' },
    ],
  },
  {
    id: 'bec-8',
    number: 8,
    title: 'No hay BEC en dos dimensiones (resultado exacto)',
    tagline: 'En 2D la densidad de estados es constante: g₁(z) = −ln(1−z) diverge y los excitados nunca se llenan — sin BEC en caja; pero en trampa armónica 2D sí, porque la DOS crece. La versión exacta del HW5 · P10.',
    difficulty: 2,
    topics: ['BEC en 2D', 'Densidad de estados', 'Dimensión crítica', 'Trampa armónica'],
    statement:
      '**(a)** For a free Bose gas in 2D with area $A$, show that $n = N/A = -\\ln(1-z)/\\lambda^2$. Solve for $\\mu(T)$ and show that there is no BEC at any $T > 0$.\n\n**(b)** Generalise: in $d$ dimensions, for which $d$ does BEC occur?\n\n**(c)** Now confine the 2D gas in an isotropic harmonic trap of frequency $\\omega$. Show that BEC does occur, and find $T_c$.',
    parts: [
      {
        id: 'bec-8-a',
        label: '(a)',
        prompt: 'For a free Bose gas in 2D with area A, show that n = N/A = −ln(1−z)/λ². Solve for μ(T) and show that there is no BEC at any T > 0.',
        asks: 'La ecuación de número 2D exacta, el despeje μ(T) = k_BT ln(1 − e^{−nλ²}) < 0 para toda T, y por qué la divergencia de g₁(1) mata la condensación.',
        approach:
          'Contar estados en el plano k: la DOS 2D por área es m/2πħ², CONSTANTE en energía — eso baja el polilogaritmo al piso 1, que es un logaritmo. Despejar z es exacto, y el techo de excitados g₁(1) = ∞ explica la ausencia de condensado.',
        steps: [
          {
            title: 'Paso 1 · La densidad de estados 2D (la clave silenciosa)',
            text:
              'Conteo en el plano k: cada estado ocupa $(2\\pi)^2/A$, y el número de estados con energía menor que ε es el área del disco de radio $k(\\varepsilon) = \\sqrt{2m\\varepsilon}/\\hbar$:\n\n$$N(\\varepsilon) = \\frac{A}{(2\\pi)^2}\\,\\pi\\frac{2m\\varepsilon}{\\hbar^2} = \\frac{Am}{2\\pi\\hbar^2}\\,\\varepsilon \\;\\Rightarrow\\; \\frac{g(\\varepsilon)}{A} = \\frac{m}{2\\pi\\hbar^2}.$$ \n\nCONSTANTE: el área del anillo entre k y k+dk (∝ k dk) se reescribe con ε ∝ k² como k dk = m dε/ħ² — sin ninguna ε. (En 3D el anillo ∝ k²dk ∝ √ε dε crece; en 1D decae.) Dato útil: $m/2\\pi\\hbar^2 = 1/(\\lambda^2 k_BT)$, la misma λ de siempre.',
          },
          {
            title: 'Paso 2 · La ecuación de número con DOS constante',
            text:
              'Con la DOS plana, la integral de ocupación se hace con $x = \\beta\\varepsilon$:\n\n$$n = \\frac{m}{2\\pi\\hbar^2}\\int_0^\\infty \\frac{d\\varepsilon}{z^{-1}e^{\\beta\\varepsilon}-1} = \\frac{m\\,k_BT}{2\\pi\\hbar^2}\\int_0^\\infty\\frac{dx}{z^{-1}e^x - 1} = \\frac{g_1(z)}{\\lambda^2},$$ \n\ndonde reconocimos la representación integral del §1 con n = 1: la integral es $\\Gamma(1)g_1(z) = g_1(z)$. La DOS constante baja el polilogaritmo del piso 3/2 (caja 3D) al piso 1 (caja 2D).',
          },
          {
            title: 'Paso 3 · g₁ es un logaritmo — y el despeje es exacto',
            text:
              'El piso más bajo de la escalera de Tong: $g_1(z) = \\sum_k z^k/k = -\\ln(1-z)$ (la serie del logaritmo, exacta). Entonces\n\n$$n\\lambda^2 = -\\ln(1-z),$$ \n\nla ecuación de número 2D — el único caso del set donde la inversión es A MANO:\n\n$$z = 1 - e^{-n\\lambda^2} \\quad\\Rightarrow\\quad \\mu = k_BT\\,\\ln\\left(1 - e^{-n\\lambda^2}\\right) < 0.$$',
          },
          {
            title: 'Paso 4 · Leer el resultado: μ < 0 para TODA T',
            text:
              'El logaritmo de algo menor que 1 es negativo: $\\mu < 0$ a cualquier $T > 0$. Al enfriar, $n\\lambda^2 \\to \\infty$, así que $e^{-n\\lambda^2} \\to 0$ y $\\mu \\to 0$ POR DEBAJO — pero solo lo alcanza en $T = 0$. A diferencia de la caja 3D (donde μ llega a 0 a temperatura finita y se queda clavado), aquí μ nunca llega a clavarse: no hay saturación a temperatura finita.',
          },
          {
            title: 'Paso 5 · Por qué no hay condensado: el techo es infinito',
            text:
              'La BEC ocurriría si los excitados se LLENARAN. Su capacidad es $(A/\\lambda^2)\\,g_1(1)$ — pero\n\n$$g_1(1) = -\\ln 0 = \\infty.$$ \n\nEl techo de excitados es INFINITO: a cualquier T > 0, por muchas partículas que haya, los excitados 2D pueden acomodarlas todas (basta acercar z a 1 lo suficiente). Sin saturación no hay condensado forzado — no BEC a ninguna temperatura. En 3D el techo era $\\zeta(3/2)/\\lambda^3$ FINITO, y esa es toda la diferencia entre condensar y no condensar.',
          },
        ],
        result: 'n = \\frac{g_1(z)}{\\lambda^2} = -\\frac{\\ln(1-z)}{\\lambda^2}, \\qquad \\mu = k_BT\\,\\ln\\left(1 - e^{-n\\lambda^2}\\right) < 0 \\;\\; \\forall\\, T > 0',
      },
      {
        id: 'bec-8-b',
        label: '(b)',
        prompt: 'Generalise: in d dimensions, for which d does BEC occur?',
        asks: 'La dimensión crítica: el techo ζ(d/2) de excitados es finito si y solo si d > 2 — BEC para d ≥ 3 en dimensiones enteras.',
        approach:
          'En d dimensiones la ecuación de número es nλ^d = g_{d/2}(z): el conteo de la bola-k da DOS ∝ ε^{d/2−1}. Todo se reduce a si ζ(d/2) converge.',
        steps: [
          {
            title: 'Paso 1 · La ecuación de número en d dimensiones',
            text:
              'El mismo conteo en d dims: el volumen de la bola-k ∝ k^d con ε ∝ k² da $g(\\varepsilon) \\propto \\varepsilon^{d/2-1}$, y la integral de ocupación calca los pasos del literal (a):\n\n$$n\\lambda^d = g_{d/2}(z).$$ \n\nTodo el problema de la BEC cabe en una pregunta: ¿es FINITO el techo $g_{d/2}(1) = \\zeta(d/2)$?',
          },
          {
            title: 'Paso 2 · La condición de finitud: d > 2',
            text:
              'La serie $\\zeta(s) = \\sum_k k^{-s}$ converge solo si $s > 1$. Con $s = d/2$: el techo es finito si $d/2 > 1$, es decir\n\n$$d > 2 \\quad \\text{(en dimensiones enteras: BEC para } d \\ge 3).$$ \n\nEn d = 2 el techo diverge logarítmicamente ($\\zeta(1) = \\infty$, el literal (a)); en d < 2 diverge peor. La 2D es exactamente la frontera donde el argumento de saturación deja de funcionar.',
          },
          {
            title: 'Paso 3 · La lectura física de la dimensión crítica',
            text:
              'La dimensión baja mata la BEC por ABAJO en energía: con una DOS que no crece, hay demasiados estados de baja energía disponibles y el sistema los usa en lugar de condensar. La BEC necesita que los estados excitados de baja energía SE ACABEN — y eso requiere una DOS que crezca lo bastante rápido cerca de ε = 0. Ese criterio universal es el que el literal (c) confirma.',
          },
        ],
        result: 'n\\lambda^d = g_{d/2}(z), \\qquad \\text{techo finito} \\Leftrightarrow \\zeta(d/2) < \\infty \\Leftrightarrow d > 2',
      },
      {
        id: 'bec-8-c',
        label: '(c)',
        prompt: 'Now confine the 2D gas in an isotropic harmonic trap of frequency ω. Show that BEC does occur, and find T_c.',
        asks: 'La trampa armónica 2D SÍ condensa: su DOS crece (g(ε) = ε/(ħω)²), el techo de excitados ζ(2)(k_BT/ħω)² es finito, y T_c = ħω√(N/ζ(2)) = ħω√(6N)/π.',
        approach:
          'En la trampa, E = ħω(n_x+n_y): los estados bajo ε forman un triángulo de lado ε/ħω, así que g(ε) = ε/(ħω)² CRECE. La capacidad de excitados sale con la integral patrón Γ(2)ζ(2) — finita: hay BEC y su T_c sale de N = capacidad.',
        steps: [
          {
            title: 'Paso 1 · La trampa reordena los estados: DOS creciente',
            text:
              'En una trampa armónica isotrópica 2D, $E = \\hbar\\omega(n_x + n_y)$ con $n_x, n_y = 0, 1, 2, \\dots$ Los estados con energía bajo ε son los puntos enteros con $n_x + n_y \\le \\varepsilon/\\hbar\\omega$: un triángulo de lado $\\varepsilon/\\hbar\\omega$, con $\\approx (\\varepsilon/\\hbar\\omega)^2/2$ puntos. Derivando:\n\n$$g(\\varepsilon) = \\frac{\\varepsilon}{(\\hbar\\omega)^2}.$$ \n\nCONSTANTE ya no: la DOS CRECE linealmente. La trampa apila sus niveles equiespaciados con degeneración creciente — y eso reordena la física de baja energía.',
          },
          {
            title: 'Paso 2 · La capacidad de los excitados, con la integral patrón',
            text:
              'La población máxima de excitados (condición de saturación, z = 1):\n\n$$N_{\\mathrm{ex}} = \\int_0^\\infty \\frac{g(\\varepsilon)\\,d\\varepsilon}{e^{\\beta\\varepsilon}-1} = \\frac{(k_BT)^2}{(\\hbar\\omega)^2}\\int_0^\\infty \\frac{x\\,dx}{e^x-1} = \\zeta(2)\\left(\\frac{k_BT}{\\hbar\\omega}\\right)^2,$$ \n\ncon la integral patrón $\\int_0^\\infty x\\,dx/(e^x-1) = \\Gamma(2)\\zeta(2) = \\zeta(2)$. Como $\\zeta(2) = \\pi^2/6$ es FINITO, el techo de excitados es finito: la BEC vuelve a ser posible — en la MISMA dimensión que la caja no condensaba.',
          },
          {
            title: 'Paso 3 · La temperatura crítica',
            text:
              'La transición ocurre cuando la demanda N alcanza la capacidad: $N = \\zeta(2)(k_BT_c/\\hbar\\omega)^2$. Despejando:\n\n$$k_BT_c = \\hbar\\omega\\sqrt{\\frac{N}{\\zeta(2)}} = \\frac{\\hbar\\omega\\sqrt{6N}}{\\pi}.$$ \n\nMismo mecanismo que el Problema 2, otra DOS: la receta universal es siempre «N = capacidad de excitados con z = 1».',
          },
          {
            title: 'Paso 4 · El contraste caja–trampa en la MISMA dimensión',
            text:
              'Caja 2D: DOS constante, techo $\\infty$, sin BEC. Trampa 2D: DOS ∝ ε, techo $\\zeta(2)(k_BT/\\hbar\\omega)^2$ finito, con BEC. La dimensión NO manda por sí sola: manda la FORMA de la DOS a baja energía. (La caja necesita d > 2 para que g ∝ ε^{d/2−1} crezca; la trampa 2D logra con su degeneración lineal lo mismo que la caja 3D con su √ε.)',
          },
          {
            title: 'Paso 5 · Conexión con el HW5',
            text:
              'Este problema es la versión exacta y ampliada del P10 de la tarea: allí se pedía el cálculo 2D en caja; aquí quedó redondo con la generalización d-dimensional y el contraste con la trampa. Practicar este problema ES preparar esa pregunta — el mecanismo de fondo (techo finito o infinito) es el corazón de ambas.',
          },
        ],
        result: 'g(\\varepsilon) = \\frac{\\varepsilon}{(\\hbar\\omega)^2}, \\qquad N_{\\mathrm{ex}} = \\zeta(2)\\left(\\frac{k_BT}{\\hbar\\omega}\\right)^2, \\qquad k_BT_c = \\hbar\\omega\\sqrt{\\frac{N}{\\zeta(2)}} = \\frac{\\hbar\\omega\\sqrt{6N}}{\\pi}',
      },
    ],
    keyFormulas: [
      { label: 'La ecuación de número 2D', latex: 'n = \\frac{g_1(z)}{\\lambda^2} = -\\frac{\\ln(1-z)}{\\lambda^2}', note: 'DOS constante ⟹ polilogaritmo de piso 1 = logaritmo.' },
      { label: 'El μ 2D exacto', latex: '\\mu = k_BT\\,\\ln\\left(1 - e^{-n\\lambda^2}\\right) < 0 \\quad \\forall\\, T > 0', note: 'Se acerca a 0 solo cuando T → 0.' },
      { label: 'El criterio dimensional', latex: 'n\\lambda^d = g_{d/2}(z), \\qquad \\text{BEC} \\Leftrightarrow \\zeta(d/2) < \\infty \\Leftrightarrow d > 2' },
      { label: 'La trampa 2D', latex: 'k_BT_c = \\hbar\\omega\\sqrt{\\frac{N}{\\zeta(2)}} = \\frac{\\hbar\\omega\\sqrt{6N}}{\\pi}', note: 'DOS ∝ ε: techo finito y BEC en la misma 2D.' },
    ],
    tongNote:
      'El piso más bajo de la escalera de Tong protagoniza el problema: $g_1(z) = -\\ln(1-z)$ es el único polilogaritmo que es una función elemental — y su divergencia en $z = 1$ es exactamente la razón por la que no hay BEC en caja 2D. En la trampa, en cambio, los índices vuelven a ser enteros (Γ(2)ζ(2) y amigos): la degeneración creciente restaura el comportamiento «3D-like».',
    examTips: [
      'La derivación 2D completa (DOS constante → g₁ → despeje exacto de μ) es LA pregunta del HW5 · P10 — este problema es su versión resuelta y ampliada: hacer uno es hacer el otro.',
      'La generalización d-dimensional en dos líneas (nλ^d = g_{d/2}, ζ finito si d > 2) es el cierre elegante que el profesor valora tras el cálculo 2D.',
      'La pregunta conceptual del literal (c): «¿la BEC depende de la dimensión o de la DOS?» — respuesta: de la DOS a baja energía; la trampa 2D lo demuestra condensando donde la caja no podía.',
    ],
    commonMistakes: [
      'Reemplazar la DOS 2D por la 3D (∝ √ε) «por costumbre»: la DOS es EL objeto del problema — en 2D es constante y eso baja el polilogaritmo del piso 3/2 al 1.',
      'Invocar Mermin–Wagner para justificar la ausencia de BEC: aquí la razón es puramente de densidad de estados (g₁(1) = ∞); ese teorema es otra historia (simetría continua e interacciones) — mezclarlos se penaliza.',
      'Concluir «no hay BEC en 2D» a secas: en CAJA no hay; en trampa armónica 2D sí (literal (c)). La frase correcta es «no hay BEC homogéneo en 2D».',
      'Escribir nλ² = g_{3/2}(z) en 2D por inercia: el índice del polilogaritmo es d/2 — en 2D es g₁.',
    ],
    selfTest: [
      {
        q: '¿Por qué exactamente la divergencia de g₁(z) impide la BEC en 2D?',
        a: 'La BEC requiere que los excitados se saturen (techo finito g_{d/2}(1)). En 2D el techo es g₁(1) = −ln 0 = ∞: por muchas partículas que haya, existe z < 1 que las acomoda todas en excitados. Sin saturación no hay condensado.',
      },
      {
        q: '¿Qué cambia la trampa armónica para que el MISMO sistema 2D sí condense?',
        a: 'La densidad de estados: de constante (caja) a creciente g(ε) = ε/(ħω)². El techo de excitados pasa de infinito a ζ(2)(k_BT/ħω)² finito — y vuelve a existir T_c.',
      },
      {
        q: '¿Cuál es el criterio GENERAL de BEC que este problema enseña?',
        a: 'Comparar N con la capacidad de los excitados a z = 1: N_ex^max = ∫g(ε)dε/(e^{βε}−1). Finita ⟹ existe T_c; infinita ⟹ no hay condensación. La forma de g(ε) a baja energía — no la dimensión por sí sola — decide.',
      },
    ],
    links: [
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Schwartz (Harvard) · La BEC paso a paso', lessonId: 'sm-30p' },
    ],
  },
  {
    id: 'bec-9',
    number: 9,
    title: 'BEC en una trampa armónica (los átomos fríos de 1995)',
    tagline: 'La DOS elipsoidal g(ε) = ε²/2(ħω̄)³, la T_c con ζ(3) — 450 nK para 10⁶ átomos de Rb — y el calor específico que, a diferencia de la caja, SALTA en T_c.',
    difficulty: 3,
    topics: ['Trampa armónica', 'Átomos fríos', 'Calor específico', 'Salto de C'],
    statement:
      'A gas of $N$ bosons is held in a 3D harmonic trap with mean frequency $\\bar{\\omega} = (\\omega_x\\omega_y\\omega_z)^{1/3}$.\n\n**(a)** Show that $g(\\varepsilon) = \\varepsilon^2/2(\\hbar\\bar{\\omega})^3$. Find $T_c$ and $N_0/N$.\n\n**(b)** Evaluate $T_c$ for $N = 10^6$ Rb atoms with $\\bar{\\omega} = 2\\pi \\times 100$ Hz.\n\n**(c)** Find $C$ below $T_c$, and show that, unlike in a box, $C$ is discontinuous at $T_c$.',
    parts: [
      {
        id: 'bec-9-a',
        label: '(a)',
        prompt: 'Show that g(ε) = ε²/2(ħω̄)³ for the 3D harmonic trap with ω̄ = (ω_xω_yω_z)^{1/3}. Find T_c and N₀/N.',
        asks: 'La DOS cuadrática de la trampa (octante de elipsoide), la capacidad ζ(3)(k_BT/ħω̄)³, y las fórmulas T_c = (ħω̄/k_B)(N/ζ(3))^{1/3} y N₀/N = 1 − (T/T_c)³.',
        approach:
          'Los niveles son E = ħ(ω_xn_x + ω_yn_y + ω_zn_z): contar los estados bajo ε es medir el octante de un elipsoide en el espacio de números cuánticos. Derivando sale g(ε) ∝ ε²; luego, la receta universal: N = capacidad de excitados con z = 1.',
        steps: [
          {
            title: 'Paso 1 · El espectro de la trampa',
            text:
              'El potencial es $V = \\frac{m}{2}(\\omega_x^2x^2 + \\omega_y^2y^2 + \\omega_z^2z^2)$, y los niveles son los de tres osciladores independientes:\n\n$$E = \\hbar\\left(\\omega_x n_x + \\omega_y n_y + \\omega_z n_z\\right), \\qquad n_i = 0, 1, 2, \\dots$$ \n\nLas trampas reales son anisotrópicas (a veces MUCHO: discos «2D» y cigarros «1D») — de ahí que todo venga empaquetado en la media geométrica $\\bar{\\omega} = (\\omega_x\\omega_y\\omega_z)^{1/3}$, que definirá el problema.',
          },
          {
            title: 'Paso 2 · Contar estados: el octante del elipsoide',
            text:
              'Con N grande, el número de estados con energía bajo ε es el número de puntos enteros $(n_x, n_y, n_z)$ bajo el plano $\\hbar\\omega_x n_x + \\hbar\\omega_y n_y + \\hbar\\omega_z n_z \\le \\varepsilon$ — y cada punto entero pesa como una celda unitaria (el error es de superficie, despreciable a N grande). Esa región es el octante positivo de un elipsoide de semiejes $\\varepsilon/\\hbar\\omega_x$, $\\varepsilon/\\hbar\\omega_y$, $\\varepsilon/\\hbar\\omega_z$ (el volumen del elipsoide completo es $\\frac{4\\pi}{3}abc$):\n\n$$N(\\varepsilon) = \\frac{1}{8}\\cdot\\frac{4\\pi}{3}\\cdot\\frac{\\varepsilon^3}{\\hbar^3\\omega_x\\omega_y\\omega_z} = \\frac{\\varepsilon^3}{6\\hbar^3\\omega_x\\omega_y\\omega_z}.$$ \n\nEs el mismo mecanismo del volumen de la esfera-k en la caja (Problema 1) — aquí en el espacio de números cuánticos.',
          },
          {
            title: 'Paso 3 · Derivar: la DOS cuadrática y el ω̄',
            text:
              '$$g(\\varepsilon) = \\frac{dN}{d\\varepsilon} = \\frac{\\varepsilon^2}{2\\hbar^3\\omega_x\\omega_y\\omega_z} = \\frac{\\varepsilon^2}{2(\\hbar\\bar{\\omega})^3}, \\qquad \\bar{\\omega} \\equiv (\\omega_x\\omega_y\\omega_z)^{1/3}.$$ \n\nLa media geométrica empaca toda la anisotropía en un solo número: solo importa el PRODUCTO de frecuencias. Y compara con la caja: allí $g(\\varepsilon) \\propto \\sqrt{\\varepsilon}$; aquí $\\propto \\varepsilon^2$ — crece mucho más rápido, y eso cambiará TODOS los exponentes del problema (T_c, N₀/N, C).',
          },
          {
            title: 'Paso 4 · La capacidad de los excitados',
            text:
              'La población excitada en la condición de saturación (z = 1), con la integral patrón $\\int_0^\\infty x^2dx/(e^x-1) = \\Gamma(3)\\zeta(3) = 2\\zeta(3)$:\n\n$$N_{\\mathrm{ex}} = \\int_0^\\infty \\frac{g(\\varepsilon)\\,d\\varepsilon}{e^{\\beta\\varepsilon}-1} = \\frac{(k_BT)^3}{2(\\hbar\\bar{\\omega})^3}\\,2\\zeta(3) = \\zeta(3)\\left(\\frac{k_BT}{\\hbar\\bar{\\omega}}\\right)^3.$$ \n\n$\\zeta(3) = 1.202$ es finito: hay techo de excitados, hay BEC — exactamente la receta del Problema 2 con otra DOS.',
          },
          {
            title: 'Paso 5 · T_c y la fracción de condensado',
            text:
              'La transición ocurre cuando la demanda iguala la capacidad, $N = \\zeta(3)(k_BT_c/\\hbar\\bar{\\omega})^3$:\n\n$$k_BT_c = \\hbar\\bar{\\omega}\\left(\\frac{N}{\\zeta(3)}\\right)^{1/3}, \\qquad \\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^3.$$ \n\nFíjate en los exponentes nuevos frente a la caja: $N^{1/3}$ (vs $N^{2/3}$) y $(T/T_c)^3$ (vs $3/2$). Cerca de $T_c$ el condensado de la trampa crece el DOBLE de rápido que el de la caja (pendiente 3 contra 3/2) — la DOS más rica concentra la transición.',
          },
        ],
        result: 'g(\\varepsilon) = \\frac{\\varepsilon^2}{2(\\hbar\\bar{\\omega})^3}, \\qquad k_BT_c = \\hbar\\bar{\\omega}\\left(\\frac{N}{\\zeta(3)}\\right)^{1/3}, \\qquad \\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^3',
      },
      {
        id: 'bec-9-b',
        label: '(b)',
        prompt: 'Evaluate T_c for N = 10⁶ Rb atoms with ω̄ = 2π × 100 Hz.',
        asks: 'El número de la escala de 1995: ħω̄/k_B = 4.80 nK y (10⁶/ζ(3))^{1/3} = 94.0, o sea T_c ≈ 450 nK.',
        approach:
          'Dos factores separados: la escala de energía de la trampa (ħω̄/k_B, que es de nanokelvin) y el factor de población N^{1/3}. El producto es la temperatura de los experimentos pioneros.',
        steps: [
          {
            title: 'Paso 1 · La escala de energía de la trampa',
            text:
              'Para $\\bar{\\omega} = 2\\pi\\times100$ Hz:\n\n$$\\hbar\\bar{\\omega} = 1.055\\times10^{-34}\\ \\mathrm{J\\,s} \\times 628.3\\ \\mathrm{s^{-1}} = 6.63\\times10^{-32}\\ \\mathrm{J} \\quad\\Rightarrow\\quad \\frac{\\hbar\\bar{\\omega}}{k_B} = \\frac{6.63\\times10^{-32}}{1.381\\times10^{-23}} = 4.80\\ \\mathrm{nK}.$$ \n\nLa cuantización de una trampa típica es de NANOKELVIN — no es capricho que los experimentos de BEC hayan necesitado récords de enfriamiento: es la fórmula la que lo exige.',
          },
          {
            title: 'Paso 2 · El factor de población',
            text:
              '$$\\left(\\frac{N}{\\zeta(3)}\\right)^{1/3} = \\left(\\frac{10^6}{1.202}\\right)^{1/3} = (8.32\\times10^5)^{1/3} = 94.0,$$ \n\n(cuenta de control: $94^3 = 8.31\\times10^5$). Con un millón de átomos, la raíz cúbica apenas aporta ~100: las trampas necesitan N grande y T minúscula al mismo tiempo.',
          },
          {
            title: 'Paso 3 · El número de 1995',
            text:
              '$$T_c = 4.80\\ \\mathrm{nK} \\times 94.0 \\approx 450\\ \\mathrm{nK}.$$ \n\nEs la escala exacta de los experimentos pioneros (Anderson et al., rubidio, 1995 — el Nobel de 2001). Los valores medidos salieron entre ~170 nK y ~2 μK según N y la trampa: misma escala, otros parámetros — la fórmula es el mapa correcto del terreno.',
          },
        ],
        result: '\\frac{\\hbar\\bar{\\omega}}{k_B} = 4.80\\ \\mathrm{nK}, \\qquad \\left(\\frac{10^6}{\\zeta(3)}\\right)^{1/3} = 94.0, \\qquad T_c \\approx 450\\ \\mathrm{nK}',
      },
      {
        id: 'bec-9-c',
        label: '(c)',
        prompt: 'Find C below T_c, and show that, unlike in a box, C is discontinuous at T_c.',
        asks: 'Bajo T_c: C = 12(ζ(4)/ζ(3))Nk_B(T/T_c)³ con C(T_c⁻) = 10.8 Nk_B; sobre T_c: C/Nk_B = 12g₄/g₃ − 9g₃/g₂ → 4.23 — SALTO de 9ζ(3)/ζ(2) ≈ 6.6 Nk_B porque g₂(1) es FINITO.',
        approach:
          'U bajo T_c sale de la integral Γ(4)ζ(4) con la DOS cuadrática. Sobre T_c, el calco del Problema 4 con exponentes 3 y 4 da C/Nk_B = 12g₄/g₃ − 9g₃/g₂ — y la clave está en que g₂(1) = ζ(2) NO diverge: el segundo término sobrevive y C salta.',
        steps: [
          {
            title: 'Paso 1 · U bajo T_c (z = 1)',
            text:
              'La energía de los excitados con la DOS cuadrática (el condensado no aporta: ε₀ = 0), con la integral patrón $\\int_0^\\infty x^3dx/(e^x-1) = \\Gamma(4)\\zeta(4) = 6\\zeta(4)$:\n\n$$U = \\int_0^\\infty \\frac{g(\\varepsilon)\\,\\varepsilon\\,d\\varepsilon}{e^{\\beta\\varepsilon}-1} = \\frac{(k_BT)^4}{2(\\hbar\\bar{\\omega})^3}\\,6\\zeta(4) = \\frac{3\\zeta(4)(k_BT)^4}{(\\hbar\\bar{\\omega})^3}.$$ \n\nEscala nueva: $T^4$ (en caja era $T^{5/2}$) — la DOS más rica hace que la energía crezca más rápido con la temperatura.',
          },
          {
            title: 'Paso 2 · Reescribir con N y T_c',
            text:
              'Con la definición de $T_c$, $(k_BT_c/\\hbar\\bar{\\omega})^3 = N/\\zeta(3)$, y el $T^4$ se parte como $T\\cdot T^3$:\n\n$$U = 3\\,\\frac{\\zeta(4)}{\\zeta(3)}\\,Nk_BT\\left(\\frac{T}{T_c}\\right)^3.$$ \n\nLa estructura es la de la caja con todos los exponentes corridos: el prefactor $\\zeta(4)/\\zeta(3)$ compara la energía saturada contra la población saturada.',
          },
          {
            title: 'Paso 3 · El calor específico bajo T_c',
            text:
              'Derivando el producto $T\\cdot(T/T_c)^3 = T^4$:\n\n$$C = 12\\,\\frac{\\zeta(4)}{\\zeta(3)}\\,Nk_B\\left(\\frac{T}{T_c}\\right)^3, \\qquad C(T_c^-) = 12\\times\\frac{1.082}{1.202}\\,Nk_B = 10.8\\,Nk_B.$$ \n\nDiez coma ocho — tres veces y media el valor clásico de la trampa, que es $3Nk_B$ (tres osciladores armónicos por partícula: 6 términos cuadráticos × ½k_B). El pico bajo T_c es enorme.',
          },
          {
            title: 'Paso 4 · Sobre T_c: el calco del Problema 4',
            text:
              'Encima de $T_c$ la z vuelve a ser esclava de la ecuación de número, ahora $N = (k_BT/\\hbar\\bar{\\omega})^3 g_3(z)$, con la energía $U = 3(k_BT)^4 g_4(z)/(\\hbar\\bar{\\omega})^3$. La cadena del Problema 4(a) con los exponentes nuevos (3 y 4 en vez de 3/2 y 5/2) da, paso a paso igual:\n\n$$\\frac{1}{z}\\frac{dz}{dT} = -\\frac{3}{T}\\frac{g_3}{g_2}, \\qquad \\frac{C}{Nk_B} = 12\\frac{g_4}{g_3} - 9\\frac{g_3}{g_2}.$$ \n\n(Verifícalo: el término explícito de $T^4$ da 12 = 3×4, y el escondido $-3\\times3 = -9$; el divisor $Nk_B \\propto g_3$.)',
          },
          {
            title: 'Paso 5 · El límite z → 1: el segundo término SOBREVIVE',
            text:
              'Aquí está toda la diferencia con la caja: al acercarse z a 1, el denominador del segundo término es $g_2(1) = \\zeta(2) = \\pi^2/6 = 1.645$ — FINITO, no diverge como el $g_{1/2}$ de la caja. El término $-9g_3/g_2$ NO se apaga:\n\n$$\\frac{C(T_c^+)}{Nk_B} = 12\\frac{\\zeta(4)}{\\zeta(3)} - 9\\frac{\\zeta(3)}{\\zeta(2)} = 10.80 - 6.58 = 4.23.$$',
          },
          {
            title: 'Paso 6 · El salto',
            text:
              '$$\\Delta C = C(T_c^-) - C(T_c^+) = 9\\,\\frac{\\zeta(3)}{\\zeta(2)}\\,Nk_B \\approx 6.6\\,Nk_B.$$ \n\n(Chequeo del álgebra: el primer término de arriba, $12\\zeta(4)/\\zeta(3) = 10.8$, es EXACTAMENTE el $C(T_c^-)$ — el salto es entero del segundo término.) A diferencia de la caja (Problema 4: cúspide continua), en la trampa C CAE de golpe de 10.8 a 4.2 Nk_B al cruzar T_c, y desde ahí decae suave al clásico: en el límite $z \\to 0$, $g_n \\approx z$ y $C/Nk_B \\to 12 - 9 = 3Nk_B$ — tres osciladores por partícula, equipartición.',
          },
          {
            title: 'Paso 7 · Por qué la trampa salta y la caja no (la razón profunda)',
            text:
              'Repite el análisis del Problema 4(c): cerca de $T_c$, con $z = e^{-\\alpha}$, la escalera integrada da $g_3(e^{-\\alpha}) \\approx \\zeta(3) - \\zeta(2)\\,\\alpha$ — corrección LINEAL en α, porque $dg_3/d\\alpha = -g_2$ y $g_2(1)$ es finito (en la caja era $-2\\sqrt{\\pi\\alpha}$, por la divergencia de $g_{1/2}$). Entonces la ecuación de número da $\\alpha \\propto (t-1)$ LINEAL, la diferencia de energías $U_> - U_< \\propto -(t-1)$, y la discontinuidad aparece YA en $C = dU/dT$: el salto se sube un piso. Una sola estructura, dos desenlaces: $g_{1/2}$ diverge (caja: cúspide), $g_2$ no (trampa: salto).',
          },
        ],
        result: 'C = 12\\frac{\\zeta(4)}{\\zeta(3)}Nk_B\\left(\\frac{T}{T_c}\\right)^3, \\quad C(T_c^-) = 10.8\\,Nk_B, \\quad \\frac{C(T_c^+)}{Nk_B} = 12\\frac{\\zeta(4)}{\\zeta(3)} - 9\\frac{\\zeta(3)}{\\zeta(2)} = 4.23, \\quad \\Delta C = 9\\frac{\\zeta(3)}{\\zeta(2)}\\,Nk_B \\approx 6.6\\,Nk_B',
      },
    ],
    keyFormulas: [
      { label: 'La DOS de la trampa', latex: 'g(\\varepsilon) = \\frac{\\varepsilon^2}{2(\\hbar\\bar{\\omega})^3}', note: 'Octante de elipsoide derivado; ω̄ = media geométrica.' },
      { label: 'T_c en trampa', latex: 'k_BT_c = \\hbar\\bar{\\omega}\\left(\\frac{N}{\\zeta(3)}\\right)^{1/3}, \\qquad \\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^3', note: 'La receta universal N = capacidad con z = 1.' },
      { label: 'C bajo T_c', latex: 'C = 12\\frac{\\zeta(4)}{\\zeta(3)}Nk_B\\left(\\frac{T}{T_c}\\right)^3, \\qquad C(T_c^-) = 10.8\\,Nk_B' },
      { label: 'C sobre T_c', latex: '\\frac{C}{Nk_B} = 12\\frac{g_4(z)}{g_3(z)} - 9\\frac{g_3(z)}{g_2(z)} \\;\\to\\; 4.23', note: 'El término −9g₃/g₂ sobrevive: g₂(1) = ζ(2) es finito.' },
      { label: 'El salto', latex: '\\Delta C = 9\\frac{\\zeta(3)}{\\zeta(2)}\\,Nk_B \\approx 6.6\\,Nk_B', note: 'C discontinua en la trampa, a diferencia de la caja.' },
    ],
    tongNote:
      'En la trampa, los índices de los polilogaritmos son ENTEROS (3 y 4) porque la DOS crece como ε² — y el que decide todo es $g_2(1) = \\zeta(2)$ FINITO: en la caja el análogo era $g_{1/2}(1) = \\infty$. Finito vs divergente es literalmente la diferencia entre un salto de C (trampa) y una cúspide (caja). Y $\\bar{\\omega} = (\\omega_x\\omega_y\\omega_z)^{1/3}$ es a las frecuencias lo que λ es a la temperatura: un solo número que empaca toda la dependencia.',
    examTips: [
      'El trío de resultados (T_c con ζ(3), N₀/N = 1 − (T/T_c)³, C(T_c⁻) = 10.8 Nk_B) es la tarjeta de visita de la trampa — el anclaje experimental 1995 de la Nota 30.',
      'El literal (c) es el cierre conceptual del set: «¿por qué aquí salta y en la caja no?» — tener lista la respuesta del Paso 7 (g₂ finito vs g_{1/2} divergente; α lineal vs cuadrático).',
      'Chequeo rápido de cualquier fórmula en trampa: el límite clásico es 3Nk_B, no 3/2 — son osciladores (energía potencial además de cinética). Si tu fórmula no lo reproduce, algo se rompió.',
    ],
    commonMistakes: [
      'Usar los exponentes de la caja (T_c ∝ N^{2/3}, N₀/N = 1 − (T/T_c)^{3/2}) en la trampa: la DOS ∝ ε² cambia todo — aquí son N^{1/3} y (T/T_c)³.',
      'Contar los estados de la trampa con la esfera-k de la caja: el conteo correcto es en el espacio de números cuánticos (octante de elipsoide), y de ahí sale el producto ω_xω_yω_z.',
      'Esperar continuidad de C «como en la caja»: aquí g₂(1) = ζ(2) es FINITO, el término −9g₃/g₂ sobrevive y C salta 6.6 Nk_B — el salto es el resultado estrella.',
      'Olvidar el chequeo del límite clásico: C → 3Nk_B a alta T (equipartición de osciladores); con 3/2 Nk_B se nota al instante el error de DOS.',
    ],
    selfTest: [
      {
        q: '¿Por qué en la trampa C salta en T_c y en la caja no?',
        a: 'Por quién diverge: en la caja g_{1/2}(1) = ∞ mataba el término de corrección y C empataba continua (cúspide); en la trampa g₂(1) = ζ(2) es finito, el término −9g₃/g₂ sobrevive valiendo 6.58 Nk_B, y C cae de 10.8 a 4.2 Nk_B al cruzar T_c.',
      },
      {
        q: '¿De dónde sale el octante del elipsoide?',
        a: 'De contar puntos enteros (n_x, n_y, n_z) con ħ(ω_xn_x + ω_yn_y + ω_zn_z) ≤ ε: la región bajo un plano en el octante positivo, cuya forma límite es 1/8 del elipsoide de semiejes ε/ħω_i. Derivando su volumen, g(ε) = ε²/2(ħω̄)³.',
      },
      {
        q: '¿Qué controla la escala de T_c en una trampa, y por qué salen nanokelvin?',
        a: 'T_c = (ħω̄/k_B)(N/ζ(3))^{1/3}: la escala es la cuantización de la trampa (ħω̄/k_B ~ 5 nK a 100 Hz) por un factor N^{1/3} (~100 para 10⁶ átomos). Trampas poco profundas y N moderado fuerzan nanokelvin.',
      },
    ],
    links: [
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Schwartz (Harvard) · La BEC paso a paso', lessonId: 'sm-30p' },
      { label: 'Nota 31 · C_V y la transición BEC', lessonId: 'sm-31' },
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
    ],
  },
  {
    id: 'bec-10',
    number: 10,
    title: 'El gas de fotones como gas de Bose con μ = 0',
    tagline: 'Fotones sin número conservado: F mínima obliga μ = 0 y sin N fijado no hay saturación que forzar — y con todo el aparato de Bose sale Stefan–Boltzmann, P = U/3V y los 410 fotones/cm³ del CMB.',
    difficulty: 2,
    topics: ['Gas de fotones', 'Cuerpo negro', 'Potencial químico cero', 'CMB'],
    statement:
      '**(a)** Explain why $\\mu = 0$ for photons, and why there is no Bose–Einstein condensation of black-body photons.\n\n**(b)** Using $g(\\omega) = V\\omega^2/\\pi^2 c^3$ (two polarisations), find $U/V$, $P$, the number density $n$, and the mean energy per photon.\n\n**(c)** Evaluate $n$ for the cosmic microwave background, with $T = 2.725$ K.',
    parts: [
      {
        id: 'bec-10-a',
        label: '(a)',
        prompt: 'Explain why μ = 0 for photons, and why there is no Bose–Einstein condensation of black-body photons.',
        asks: 'El argumento μ = 0 (minimizar F respecto a N cuando N no se conserva) y por qué sin N fijado no hay saturación que forzar — el «condensado» de fotones sería el vacío.',
        approach:
          'Las paredes absorben y emiten fotones: N fluctúa libremente y el equilibrio minimiza F respecto a N, es decir μ = ∂F/∂N = 0. La BEC necesita un N impuesto contra un techo de excitados; con N esclavo de T, no hay nada que saturar.',
        steps: [
          {
            title: 'Paso 1 · El número de fotones no se conserva',
            text:
              'La pared de la cavidad absorbe y re-emite fotones sin llevar contabilidad: a cada temperatura hay un equilibrio entre modos, pero N fluctúa libremente. A diferencia de los átomos (donde N es sagrado y μ queda determinado por la ecuación de número), aquí el número de partículas es una variable interna del equilibrio, no un dato.',
          },
          {
            title: 'Paso 2 · Minimizar F respecto a N: μ = 0',
            text:
              'El principio general: si N no está restringido, el equilibrio busca el mínimo de la energía libre respecto a N:\n\n$$\\frac{\\partial F}{\\partial N} = \\mu = 0.$$ \n\nEl potencial químico es el costo de añadir una partícula; si el número no cuesta nada fijarlo, ese costo se anula. El mismo argumento pone μ = 0 para fonones, magnones y cuasi-partículas en general — y explica el contraste con los átomos de Bose, cuyo μ puede ser negativo y acercarse a cero solo al condensar.',
          },
          {
            title: 'Paso 3 · Sin N fijado no hay saturación que forzar',
            text:
              'Recuerda la máquina de la BEC (Problema 2): el condensado aparece porque un N FIJO no cabe en los estados excitados — el techo ζ(3/2)/λ³ se satura y el excedente cae al base. Aquí N no está fijado: a cada T el número de fotones se ajusta solo al que minimiza F. No hay «excedente» que empujar al estado base, así que no hay condensado — aunque μ = 0 (z = 1) permanentemente. La condición que en átomos señala la transición es aquí el estado permanente del equilibrio.',
          },
          {
            title: 'Paso 4 · ¿Y el «condensado de fotones» sería qué?',
            text:
              'Si todos los fotones cayeran al nivel más bajo, ese nivel sería ω = 0 — energía cero: el vacío. Un «condensado» de cero fotones no calienta ni aprieta. La radiación de cuerpo negro no condensa porque su N es un esclavo de T, no un prisionero. (Para tener BEC de fotones hay que fabricar la conservación del número — como en las microcavidades con colorante de 2010, donde el equilibrio térmico con el medio fija efectivamente un N.)',
          },
        ],
        result: '\\mu = \\frac{\\partial F}{\\partial N} = 0 \\quad (N \\text{ libre}), \\qquad \\text{sin } N \\text{ fijado} \\Rightarrow \\text{sin saturación} \\Rightarrow \\text{sin BEC}',
      },
      {
        id: 'bec-10-b',
        label: '(b)',
        prompt: 'Using g(ω) = Vω²/π²c³ (two polarisations), find U/V, P, the number density n, and the mean energy per photon.',
        asks: 'Stefan–Boltzmann U/V = π²k_B⁴T⁴/15ħ³c³, la presión de radiación P = U/3V, la densidad n = (2ζ(3)/π²)(k_BT/ħc)³ y ⟨E⟩ = 2.70 k_BT por fotón.',
        approach:
          'Con x = βħω, las integrales patrón Γ(4)ζ(4) y Γ(3)ζ(3) hacen todo el trabajo. La presión sale del virial con ε = pc (el análogo relativista de U = (3/2)PV), y la entropía de nuevo con F = −PV (μ = 0): S = (4/3)U/T ∝ VT³.',
        steps: [
          {
            title: 'Paso 1 · Montar la integral de energía',
            text:
              'La DOS de modos electromagnéticos por frecuencia (dos polarizaciones contadas) es $g(\\omega) = V\\omega^2/\\pi^2c^3$ — el conteo de la caja en el espacio k con la relación luminosa $\\omega = ck$. Con ocupación de Bose a $\\mu = 0$ y $x \\equiv \\beta\\hbar\\omega$:\n\n$$\\frac{U}{V} = \\int_0^\\infty \\frac{\\hbar\\omega\\,g(\\omega)/V}{e^{\\beta\\hbar\\omega}-1}\\,d\\omega = \\frac{\\hbar}{\\pi^2c^3}\\int_0^\\infty \\frac{\\omega^3\\,d\\omega}{e^{\\beta\\hbar\\omega}-1}.$$ \n\n(Nada nuevo en la estructura: es el Problema 1 con otra relación de dispersión y con μ = 0 clavado.)',
          },
          {
            title: 'Paso 2 · La integral patrón y Stefan–Boltzmann',
            text:
              'Con $\\omega^3\\,d\\omega = (k_BT/\\hbar)^4 x^3dx$ y la integral del curso $\\int_0^\\infty x^3dx/(e^x-1) = \\Gamma(4)\\zeta(4) = 6\\times\\pi^4/90 = \\pi^4/15$:\n\n$$\\frac{U}{V} = \\frac{\\hbar}{\\pi^2c^3}\\left(\\frac{k_BT}{\\hbar}\\right)^4\\frac{\\pi^4}{15} = \\frac{\\pi^2 k_B^4}{15\\hbar^3c^3}\\,T^4.$$ \n\nStefan–Boltzmann salido del aparato de Bose con μ = 0 — el mismo Γζ de todos los problemas del set, ahora con índices enteros.',
          },
          {
            title: 'Paso 3 · La presión: por qué P = U/3V',
            text:
              'Es el análogo relativista del $U = \\frac{3}{2}PV$ del Problema 1. La identidad de la presión cinética es $PV = \\frac{1}{3}\\sum\\langle\\mathbf{p}\\cdot\\mathbf{v}\\rangle$ (el teorema del virial de la presión). Para una partícula no relativista, $\\varepsilon = p^2/2m$ da $\\langle\\mathbf{p}\\cdot\\mathbf{v}\\rangle = 2\\langle\\varepsilon\\rangle$, y de ahí $U = \\frac{3}{2}PV$. Para un fotón $\\varepsilon = pc$ con $\\mathbf{v} = c\\,\\hat{\\mathbf{p}}$, así que $\\mathbf{p}\\cdot\\mathbf{v} = pc = \\varepsilon$:\n\n$$PV = \\frac{1}{3}\\sum\\varepsilon = \\frac{U}{3}.$$ \n\nPor unidad de densidad de energía, la radiación empuja la MITAD que un gas masivo ($u/3$ contra $2u/3$): el gas no relativista saca $2\\varepsilon$ de virial por cada $\\varepsilon$ de energía, y el fotón solo $\\varepsilon$ — la velocidad acotada por c le quita empuje.',
          },
          {
            title: 'Paso 4 · Densidad de fotones y energía media',
            text:
              'La misma integral SIN el ħω, con $\\int_0^\\infty x^2dx/(e^x-1) = \\Gamma(3)\\zeta(3) = 2\\zeta(3)$:\n\n$$n = \\frac{1}{\\pi^2c^3}\\left(\\frac{k_BT}{\\hbar}\\right)^3 2\\zeta(3) = \\frac{2\\zeta(3)}{\\pi^2}\\left(\\frac{k_BT}{\\hbar c}\\right)^3.$$ \n\nY dividiendo la densidad de energía entre la de partículas:\n\n$$\\langle E\\rangle = \\frac{U/V}{n} = \\frac{\\pi^4}{30\\zeta(3)}\\,k_BT = 2.70\\,k_BT.$$ \n\nDos setenta — ni 3k_BT: la densidad de modos ω² carga la distribución hacia frecuencias bajas, y la media queda por debajo de lo que la intuición «3 grados de libertad» sugeriría.',
          },
          {
            title: 'Paso 5 · La entropía y la adiabática de la radiación',
            text:
              'Con μ = 0 vuelve a valer $F = -PV$ (la identidad del Problema 3), así que $S = (U+PV)/T = (U + U/3)/T = \\frac{4}{3}\\frac{U}{T} \\propto VT^3$ (usando $U \\propto VT^4$). Expansión adiabática: $S$ constante obliga a\n\n$$VT^3 = \\mathrm{const}.$$ \n\nEs la ley adiabática de la radiación — y exactamente la que sigue el fondo cósmico al expandirse el Universo: T ∝ 1/a con el factor de escala.',
          },
          {
            title: 'Paso 6 · El inventario completo, reconstruido',
            text:
              'Todo el paquete de cuerpo negro (Nota 22) salió del gran canónico de Bose: $u \\propto T^4$ con la constante exacta, $P = u/3$, $n \\propto T^3$, $\\langle E\\rangle = 2.70\\,k_BT$, $S \\propto VT^3$ con la adiabática $VT^3$. La diferencia con el gas de átomos no está en el aparato (idéntico) sino en la condición de contorno: μ = 0 fijo por conservación ausente, en vez de una z(T) que resuelve ecuaciones y un día se satura.',
          },
        ],
        result: '\\frac{U}{V} = \\frac{\\pi^2k_B^4}{15\\hbar^3c^3}T^4, \\quad P = \\frac{U}{3V}, \\quad n = \\frac{2\\zeta(3)}{\\pi^2}\\left(\\frac{k_BT}{\\hbar c}\\right)^3, \\quad \\langle E\\rangle = \\frac{\\pi^4}{30\\zeta(3)}k_BT \\approx 2.70\\,k_BT',
      },
      {
        id: 'bec-10-c',
        label: '(c)',
        prompt: 'Evaluate n for the cosmic microwave background, with T = 2.725 K.',
        asks: 'La densidad de fotones del CMB: k_BT/ħc = 1190 m⁻¹ y n ≈ 4.1×10⁸ m⁻³ ≈ 410 fotones por cm³.',
        approach:
          'Calcular la escala k_BT/ħc (el recíproco de la longitud de onda de un fotón de energía k_BT), elevar al cubo y multiplicar por 2ζ(3)/π² = 0.2436. Traducir a cm³ y leer la física cosmológica del número.',
        steps: [
          {
            title: 'Paso 1 · La escala térmica del CMB',
            text:
              'La combinación $k_BT/\\hbar c$ es el recíproco de la longitud de onda de un fotón de energía $k_BT$:\n\n$$\\frac{k_BT}{\\hbar c} = \\frac{1.381\\times10^{-23}\\times2.725}{1.055\\times10^{-34}\\times3\\times10^8} = 1190\\ \\mathrm{m^{-1}}.$$ \n\nEl recíproco es ~0.84 mm — el orden del pico de la distribución en microondas, como debe ser.',
          },
          {
            title: 'Paso 2 · Sustituir en n',
            text:
              'Con el factor $2\\zeta(3)/\\pi^2 = 2\\times1.202/9.870 = 0.2436$:\n\n$$n = 0.2436\\times(1190)^3 = 0.2436\\times1.69\\times10^9 \\approx 4.1\\times10^8\\ \\mathrm{m^{-3}}.$$ \n\nToda la dificultad del literal es cuidar las potencias de diez: $(1190)^3 \\approx 1.7\\times10^9$.',
          },
          {
            title: 'Paso 3 · Traducir a centímetros cúbicos y leer la física',
            text:
              'Un m³ tiene $10^6$ cm³:\n\n$$n \\approx 410 \\;\\text{fotones/cm}^3.$$ \n\nEse es el Universo: unos cuatrocientos fotones de fondo en cada centímetro cúbico — contra apenas ~0.25 bariones por m³. La razón fotón/barión es ~10⁹, uno de los números de entrada de la cosmología. Que un problema de Física Estadística termine en el dato medido más limpio de la cosmología es el cierre perfecto del set.',
          },
        ],
        result: 'n_{\\mathrm{CMB}} = \\frac{2\\zeta(3)}{\\pi^2}\\left(\\frac{k_BT}{\\hbar c}\\right)^3 \\approx 4.1\\times10^8\\ \\mathrm{m^{-3}} \\approx 410\\ \\mathrm{cm^{-3}}',
      },
    ],
    keyFormulas: [
      { label: 'La condición de fotones', latex: '\\mu = \\frac{\\partial F}{\\partial N} = 0', note: 'Número no conservado ⟹ equilibrio en el mínimo de F respecto a N.' },
      { label: 'Stefan–Boltzmann', latex: '\\frac{U}{V} = \\frac{\\pi^2 k_B^4}{15\\hbar^3c^3}\\,T^4', note: 'La integral patrón Γ(4)ζ(4) = π⁴/15.' },
      { label: 'Presión de radiación', latex: 'P = \\frac{U}{3V}', note: 'ε = pc: el análogo relativista de U = (3/2)PV.' },
      { label: 'Densidad y energía media', latex: 'n = \\frac{2\\zeta(3)}{\\pi^2}\\left(\\frac{k_BT}{\\hbar c}\\right)^3, \\qquad \\langle E\\rangle = 2.70\\,k_BT' },
      { label: 'La adiabática', latex: 'S = \\frac{4}{3}\\frac{U}{T} \\;\\Rightarrow\\; VT^3 = \\mathrm{const}', note: 'La ley de enfriamiento del CMB.' },
    ],
    tongNote:
      'μ = 0 es z = 1 para siempre: el gas de fotones vive exactamente EN el borde donde el gas de átomos condensa — y sin embargo no condensa, porque le falta el ingrediente N fijo. La notación de Tong hace visible la comparación: misma ocupación $1/(z^{-1}e^{\\beta\\varepsilon}-1)$ con $z = 1$, distinta condición de contorno sobre el número. Los índices de las integrales son enteros (Γ(4)ζ(4), Γ(3)ζ(3)) porque la relación de dispersión luminosa $\\varepsilon = \\hbar ck$ es lineal.',
    examTips: [
      'La derivación μ = 0 (minimizar F respecto a N cuando N no se conserva) es la pregunta conceptual clásica — y su inversa: «¿por qué el gas de átomos SÍ condensa?» (N fijo + techo de excitados).',
      'Los dos números de recitado: ⟨E⟩ = 2.70 k_BT por fotón y n(CMB) ≈ 410 fotones/cm³ con T = 2.725 K.',
      'Saber pasar de U a S = (4/3)U/T (con μ = 0, F = −PV) y de ahí la adiabática VT³ = const — el puente a la cosmología que el profesor puede pedir.',
    ],
    commonMistakes: [
      'Poner un μ < 0 «por ser bosones»: el μ de fotones lo fija la NO conservación del número (μ = 0), no la estadística. La estadística solo da la forma de la ocupación 1/(e^{βħω}−1).',
      'Usar U = (3/2)PV para la radiación: esa relación es de ε ∝ p²; con ε = pc la presión es U/3V — el doble de empuje por unidad de energía.',
      'Buscar la BEC de fotones «a baja temperatura»: sin N fijado no hay saturación que forzar — el número se adapta a cada T. (El único «condensado» posible sería el vacío.)',
      'Olvidar las DOS polarizaciones: el enunciado las trae ya incluidas en g(ω) = Vω²/π²c³; si las cuentas aparte duplicas n y U.',
    ],
    selfTest: [
      {
        q: '¿Por qué μ = 0 para fotones y no para átomos de rubidio?',
        a: 'Porque el número de fotones no se conserva (las paredes los absorben y emiten): el equilibrio minimiza F respecto a N, y esa condición ES μ = 0. Los átomos tienen N fijo: μ es una variable real que la ecuación de número determina y que se clava en 0 solo al condensar.',
      },
      {
        q: '¿Por qué no hay BEC de fotones si μ = 0 (z = 1) parece «la condición de saturación»?',
        a: 'Porque la saturación compara un N IMPUESTO contra la capacidad de los excitados. Con N libre no hay nada que saturar: el número de fotones se ajusta solo a cada T. La BEC necesita un prisionero; el fotón es libre.',
      },
      {
        q: '¿De dónde sale P = U/3V sin integrar nada?',
        a: 'Del virial de la presión, PV = (1/3)Σ⟨p·v⟩: para fotones ε = pc con v = c p̂, así que p·v = pc = ε y PV = U/3. En el gas masivo p·v = p²/m = 2ε da U = (3/2)PV — el mismo teorema con dos dispersiones.',
      },
    ],
    links: [
      { label: 'Nota 22 · Radiación de cuerpo negro', lessonId: 'sm-22' },
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
      { label: 'Nota 30 · BEC: la temperatura crítica', lessonId: 'sm-30' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
    ],
  },
]

export const BEC_STUDY_SET: SmProblemSet = {
  id: 'bec-study',
  kind: 'study',
  label: 'BEC Study Problems',
  title: 'Condensación de Bose–Einstein — el nivel Tong completo',
  subtitle: '10 problemas que formalizan las notas 29–31 con polilogaritmos y van más allá: cúspide de C_V, plano P–v, fluctuaciones del condensado, trampa armónica y fotones.',
  date: 'Noviembre 2026',
  source:
    'Documento typeset atribuido al Prof. Eduardo Ludena (nov. 2026). Sus soluciones están muy comprimidas — aquí cada problema se desarrolla paso a paso, rellenando todos los saltos.',
  coverage: 'Notas 22, 29–31 (y más allá: los problemas 4–10 superan las notas)',
  examWeight: 1,
  note:
    'El material MÁS AVANZADO del lote. Si el final incluye una pregunta BEC difícil, será del nivel de los problemas 4, 5, 7 u 8 de este set. El problema 8 es la versión exacta del HW5 · P10 (no-BEC en 2D) — practicar uno ES preparar el otro.',
  problems: BEC_STUDY_PROBLEMS,
}
