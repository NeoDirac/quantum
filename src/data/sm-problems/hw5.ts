// ════════════════════════════════════════════════════════════════════════════
// SET «Homework 5» — Ideal Fermi Gas, Ideal Bose Gas, and Bose–Einstein
// Condensation: el pronóstico del examen final.
// ════════════════════════════════════════════════════════════════════════════
// Documento fuente: «SP HW # 5 Q.pdf» (3 págs., Hand-out 5-nov · Hand-in
// 26-nov), transcripción TRANS-LF-HW5.md. El profesor lo tituló «Ideal Fermi
// Gas, Ideal Bose Gas, and Bose-Einstein Condensation» — la declaración del
// bloque que él considera el clímax del curso. La estructura es un espejo
// 5+5: los problemas 1–5 son gas de Fermi (bola de Fermi, U₀, T_F,
// Sommerfeld, presión de degeneración) y los 6–10 Bose/BEC (distribución,
// T_c, fracción de condensado, U bajo T_c, no-BEC en 2D) — el mismo espejo
// estructural 26–28 vs 29–31 del curso.
//
// Las resoluciones ADAPTAN el solucionario didáctico propio de la Tarea 5
// (transcripciones TRANS-LF-TAREA5R4.md y TRANS-LF-TAREA5R6.md — material
// del usuario producido en una sesión anterior de este proyecto, con
// SOLUTION en inglés para entregar + EXPLICACIÓN en español + autopruebas
// «¿Entendiste?»). Aquí ese material se reorganiza en parts/steps: la
// «caja de herramientas» ya vive en el primer compartido (TONG_TOOLBOX),
// las analogías (escalera, discoteca, aforo) y las autopruebas se conservan
// donde enseñan el paso que se suele saltar.
//
// Erratas detectadas en las fuentes (corregidas aquí):
//   · El solucionario imprime E_F = 1.08×10⁻¹⁹ J en un paso intermedio del
//     Problema 3: son 1.08×10⁻¹⁸ J (6.77 eV × 1.602×10⁻¹⁹ ≈ 10.85×10⁻¹⁹).
//     Los valores finales (6.77 eV, T_F ≈ 7.9×10⁴ K y P ≈ 3.5×10¹⁰ Pa) sí
//     son correctos.
//   · El enunciado del P1 imprime la celda como (2π)³ con la etiqueta d³p:
//     es el conteo en el espacio de números de onda k (la de la Nota 26,
//     pág. 9); con momentos físicos la misma celda mide (2πħ)³/V — sin el
//     ħ³, el literal (b) no cierra dimensionalmente.
//   · En el extracto (4), el despeje de μ(T) del P4 aparece con el exponente
//     +2/3; el correcto es −2/3: x = [1 + (π²/8)t²]^(−2/3) ≈ 1 − (π²/12)t².

import type { SmProblemSet, SmSolvedProblem } from './types'

export const HW5_PROBLEMS: SmSolvedProblem[] = [
  {
    id: 'hw5-1',
    number: 1,
    title: 'La energía de Fermi a T = 0: llenar la bola y despejar el radio',
    tagline: 'El conteo que funda la mitad de Fermi: Pauli llena la bola del espacio de momentos y la densidad fija el radio p_F.',
    difficulty: 2,
    topics: ['Gas de Fermi', 'Espacio de momentos', 'Principio de Pauli', 'Conteo de estados'],
    statement:
      'Consider a non-relativistic ideal Fermi gas of spin $\\frac{1}{2}$ particles confined to a volume $V$.\n\n**(a)** Show that, at zero temperature,\n\n$$N = 2\\,\\frac{V}{(2\\pi)^3}\\int_{|p|\\leq p_F} d^3\\,p.$$\n\n**(b)** Derive the expression\n\n$$E_F = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3},$$\n\nwhere $n = N/V$.',
    parts: [
      {
        id: 'hw5-1-a',
        label: '(a)',
        prompt: 'Show that, at zero temperature, N = 2·V/(2π)³·∫_{|p|≤p_F} d³p.',
        asks: 'La fórmula que cuenta los N fermiones como celdas de la red del espacio de momentos dentro de la bola de radio p_F, con el 2 de los dos espines.',
        approach:
          'A T = 0 la ocupación de Fermi–Dirac es un escalón: todos los estados dentro de la bola de radio p_F llenos, todos los de fuera vacíos. Contar partículas es entonces contar celdas dentro de la bola, con la densidad de celdas y el 2 del espín.',
        steps: [
          {
            title: 'Paso 1 · El punto de partida: el escalón de Fermi a T = 0',
            text:
              'A temperatura cero la ocupación de Fermi–Dirac vale 1 para $\\varepsilon < E_F$ y 0 por encima: la escalera queda llena hasta el último piso. Como la energía de una partícula libre solo depende del módulo del momento, $\\varepsilon = p^2/2m$, la condición «estar lleno» dibuja una bola en el espacio de momentos: todos los estados con $|p| \\le p_F$ ocupados, todos los de fuera vacíos — el mar de Fermi. Contar los N fermiones es contar las celdas dentro de esa bola; su radio $p_F$ es el último asiento ocupado.',
          },
          {
            title: 'Paso 2 · La red del espacio de momentos: una celda, un estado',
            text:
              'Con condiciones de frontera periódicas ($k_x = 2\\pi n_x/L$, el «papel tapiz» de la Nota 26) los estados permitidos forman una red de paso $2\\pi/L$ en el espacio de números de onda: cada estado ocupa una celda de volumen $(2\\pi)^3/V$ en k, que con la etiqueta de momento $p = \\hbar k$ se lee $(2\\pi\\hbar)^3/V$.\n\nLa fórmula impresa del enunciado — con $(2\\pi)^3$ — es la cuenta en el espacio de k; la versión con momentos físicos lleva el $\\hbar^3$, y es la que usamos aquí para que las unidades salgan (sin él, $p_F$ saldría sin su $\\hbar$ y $E_F$ sin su $\\hbar^2$).',
          },
          {
            title: 'Paso 3 · El factor 2: dos electrones por celda (los dos espines)',
            text:
              'Una partícula de espín $1/2$ trae dos orientaciones ($g_s = 2s+1 = 2$: arriba y abajo), y cada orientación es un estado cuántico DISTINTO. Pauli prohibe compartir estado, pero permite un electrón por espín: caben exactamente 2 electrones por celda. Ese es el origen del 2 del enunciado — y es la única aparición del espín en toda la tarea: en la mitad de Bose los átomos se toman sin degeneración de espín.',
          },
          {
            title: 'Paso 4 · La integral es un volumen: la bola llena',
            text:
              'Dentro de la bola el integrando vale 1 (asiento ocupado) y fuera 0 (vacío): la integral de la constante 1 sobre la bola es su volumen. Con cáscaras esféricas (la Herramienta 1 del primer),\n\n$$N = 2\\,\\frac{V}{(2\\pi\\hbar)^3}\\int_{|p|\\leq p_F} d^3p = 2\\,\\frac{V}{(2\\pi\\hbar)^3}\\,\\frac{4\\pi p_F^3}{3} = \\frac{V\\,p_F^3}{3\\pi^2\\hbar^3},$$\n\ndonde $2 \\cdot 4\\pi/(2\\pi)^3 = 1/\\pi^2$ junta el 2 del espín con el $4\\pi/3$ de la bola en un solo coeficiente.',
          },
        ],
        result: 'N = 2\\,\\frac{V}{(2\\pi)^3}\\int_{|\\mathbf{k}|\\leq k_F} d^3k = 2\\,\\frac{V}{(2\\pi\\hbar)^3}\\int_{|\\mathbf{p}|\\leq p_F} d^3p = \\frac{V\\,p_F^3}{3\\pi^2\\hbar^3}',
      },
      {
        id: 'hw5-1-b',
        label: '(b)',
        prompt: 'Derive E_F = ħ²(3π²n)^{2/3}/2m, where n = N/V.',
        asks: 'El radio de la bola (p_F) y la energía del último asiento ocupado (E_F) como funciones de la densidad n — dos líneas de despeje y una raíz cúbica.',
        approach:
          'Despejar p_F de la cuenta del literal (a) (nada más que una raíz cúbica) y pasar de momento a energía con ε = p²/2m. Todo el contenido físico ya está en (a); aquí la tarea es álgebra limpia, sin saltos.',
        steps: [
          {
            title: 'Paso 1 · Despejar la densidad',
            text:
              'De (a), dividiendo entre V: la densidad de partículas es la densidad de la bola de Fermi,\n\n$$n = \\frac{N}{V} = \\frac{p_F^3}{3\\pi^2\\hbar^3}.$$\n\nLéela al revés: la densidad fija el radio. Más partículas en la misma escalera obligan a subir el último piso ocupado.',
          },
          {
            title: 'Paso 2 · La raíz cúbica',
            text:
              'Despejando $p_F^3 = 3\\pi^2\\hbar^3 n$ y tomando raíz cúbica:\n\n$$p_F = \\hbar\\,(3\\pi^2 n)^{1/3}.$$\n\nFíjate en el escalado: la bola engorda como $n^{1/3}$ — sub-lineal, porque engordar el radio en 3D compra un volumen $p_F^3$ de asientos nuevos.',
          },
          {
            title: 'Paso 3 · De momento a energía',
            text:
              'La energía de Fermi es la energía cinética del ÚLTIMO asiento ocupado (la frontera de la bola):\n\n$$E_F = \\frac{p_F^2}{2m} = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3}.$$\n\nEse es el resultado pedido, y es la escala de energía de todo el gas: los Problemas 2–5 la usan tal cual.',
          },
          {
            title: 'Paso 4 · Sanity check de escalado (gratis, mental)',
            text:
              'Si cuadruplicas la densidad, $E_F$ no se cuadruplica: crece como $4^{2/3} = 2^{4/3} \\approx 2.52$. Tiene sentido: más gente en la misma escalera sube el último piso, pero la bola engorda en tres direcciones y cada electrón extra cuesta menos. Este chequeo mental vale su punto en un oral.',
          },
        ],
        result: 'p_F = \\hbar\\,(3\\pi^2 n)^{1/3} \\qquad\\Rightarrow\\qquad E_F = \\frac{p_F^2}{2m} = \\frac{\\hbar^2}{2m}\\,(3\\pi^2 n)^{2/3}',
      },
    ],
    keyFormulas: [
      { label: 'La cuenta de la bola de Fermi', latex: 'N = 2\\,\\frac{V}{(2\\pi\\hbar)^3}\\,\\frac{4\\pi p_F^3}{3} = \\frac{V\\,p_F^3}{3\\pi^2\\hbar^3}', note: 'El conteo de Pauli: dos espines por celda, bola llena hasta p_F.' },
      { label: 'El momento de Fermi', latex: 'p_F = \\hbar\\,(3\\pi^2 n)^{1/3}', note: 'La densidad fija el radio de la bola.' },
      { label: 'La energía de Fermi', latex: 'E_F = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3}', note: 'La escala de energía del gas: U₀, T_F y P salen todas de aquí.' },
      { label: 'La celda del espacio de momentos', latex: '\\sum_{\\mathbf{k}} \\to \\frac{V}{(2\\pi)^3}\\int d^3k', note: '(2π)³/V en k; (2πħ)³/V en p. Un estado por celda (Notas 13 y 15).' },
    ],
    tongNote:
      'El enunciado imprime la celda como $(2\\pi)^3$ con la etiqueta $d^3p$: es la cuenta en el espacio de números de onda (la de las Notas 13, 15 y 26, pág. 9), donde la red de estados tiene paso $2\\pi/L$. Con momentos físicos la misma celda mide $(2\\pi\\hbar)^3/V = h^3/V$. Nota de fuente: la Nota 26 declara el potencial de paredes rígidas (pág. 8) pero cuantiza con condiciones periódicas (pág. 9) — mezcla inofensiva y comunísima: ambas convenciones dan la MISMA densidad de estados, y la respuesta defendible al «¿de dónde sale el 2π?» es el papel tapiz periódico.',
    examTips: [
      'Esta derivación ES la Nota 26 (págs. 1–4): si el final reproduce las notas del tramo, esta cae con seguridad — practícala hasta poder escribirla en menos de diez minutos.',
      'El 2 de espín aparece UNA sola vez en toda la tarea: aquí. Olvidarlo da $E_F$ con $(3\\pi^2 n/2)^{2/3}$, un error de factor $2^{2/3} \\approx 1.6$ que el profesor detecta a la vista.',
      'Chequeo de unidades barato: si el ħ³ no está en la cuenta del literal (a), el literal (b) no puede cerrar dimensionalmente — úsalo como detector de la celda equivocada.',
    ],
    commonMistakes: [
      'Leer la celda $(2\\pi)^3/V$ como si estuviera en unidades de momento físico: sin el ħ³, p_F sale sin ħ y E_F sin ħ² — el chequeo de unidades del literal (b) lo delata de inmediato.',
      'Olvidar el factor 2 del espín (o ponerlo también en la mitad de Bose, donde los átomos se toman sin degeneración de espín).',
      'Confundir E_F (la energía del ÚLTIMO estado ocupado) con la energía MEDIA por partícula — esa es $(3/5)E_F$ y es el Problema 2.',
    ],
    selfTest: [
      {
        q: '¿Por qué la integral del literal (a) no depende de la forma de la función de ocupación, solo de sus valores 0 y 1?',
        a: 'Porque a T = 0 la ocupación es un escalón: 1 en toda la bola y 0 fuera. El integrando es constante en la región, y la integral de una constante es la constante por el volumen de la región.',
      },
      {
        q: '¿De dónde sale el factor 2 y por qué NO aparece en la mitad de Bose de la tarea?',
        a: 'Es la degeneración de espín g_s = 2 (↑/↓) de las partículas de espín 1/2. En los problemas de Bose no aparece porque los átomos se toman sin degeneración de espín (g_s = 1).',
      },
      {
        q: 'Si la densidad se cuadruplica, ¿cuánto crece E_F?',
        a: '$E_F \\propto n^{2/3}$, así que crece $4^{2/3} = 2^{4/3} \\approx 2.52$ — sub-lineal, porque la bola engorda en 3D.',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi: el mar de Fermi y ε_F', lessonId: 'sm-26' },
      { label: 'Nota 23 · Las estadísticas BE/FD paso a paso', lessonId: 'sm-23' },
    ],
  },
  {
    id: 'hw5-2',
    number: 2,
    title: 'U₀ = (3/5)NE_F: la energía de la escalera llena',
    tagline: 'La misma integral del Problema 1 con el peso p²/2m: la geometría de la bola convierte la energía media en 3/5 del máximo.',
    difficulty: 1,
    topics: ['Gas de Fermi', 'Energía del estado base', 'Geometría del mar de Fermi', 'Conteo de estados'],
    statement:
      'Using the result of Problem 1, show that\n\n$$U_0 = \\frac{3}{5}NE_F.$$',
    parts: [
      {
        id: 'hw5-2-i',
        label: '(i)',
        prompt: 'Using the result of Problem 1, show that U₀ = (3/5)·N·E_F.',
        asks: 'La energía total del estado base: la MISMA integral del Problema 1 pero pesando cada asiento por su energía cinética p²/2m.',
        approach:
          'Copiar el conteo del Problema 1 cambiando d³p → (p²/2m)d³p, integrar en cáscaras esféricas (queda p⁴) y dividir entre la N ya conocida. El 3/5 no es un promedio a ojo: es pura geometría de la bola.',
        steps: [
          {
            title: 'Paso 1 · La pregunta: cuánta energía tiene la escalera llena',
            text:
              'El estado base del gas de Fermi es la escalera llena hasta $E_F$ (el Problema 1). Su energía es la suma de las energías cinéticas de todos los asientos ocupados: cada asiento en el momento $p$ carga $p^2/2m$. La única diferencia con el conteo del Problema 1 es el PESO: antes cada asiento valía 1 ($d^3p$) y ahora vale su energía ($(p^2/2m)\\,d^3p$). Misma bola, misma densidad de celdas, mismo factor 2 del espín.',
          },
          {
            title: 'Paso 2 · Cáscaras esféricas: aparece la integral p⁴',
            text:
              'Con $d^3p = 4\\pi p^2\\,dp$ (la Herramienta 1 del primer),\n\n$$U_0 = 2\\,\\frac{V}{(2\\pi\\hbar)^3}\\int_{p\\leq p_F} \\frac{p^2}{2m}\\,d^3p = 2\\,\\frac{V}{(2\\pi\\hbar)^3}\\,\\frac{4\\pi}{2m}\\int_0^{p_F} p^4\\,dp.$$\n\nEl peso $p^2$ del asiento se suma al $4\\pi p^2$ de la cáscara y queda $p^4$: una potencia más que en el Problema 1.',
          },
          {
            title: 'Paso 3 · El resultado crudo: V·p_F⁵/(10π²mħ³)',
            text:
              'La integral da $p_F^5/5$, y los coeficientes se juntan ($2 \\cdot 4\\pi/(2\\pi)^3 = 1/\\pi^2$, con el $1/2m$ adentro):\n\n$$U_0 = \\frac{V\\,p_F^5}{10\\pi^2 m\\hbar^3}.$$\n\nEsta es la forma intermedia que conviene tener a la vista: de aquí al resultado final solo falta dividir entre N.',
          },
          {
            title: 'Paso 4 · Dividir entre la N del Problema 1',
            text:
              'Con $N = V p_F^3/(3\\pi^2\\hbar^3)$, los $V$ y los $\\pi^2\\hbar^3$ se cancelan y queda\n\n$$\\frac{U_0}{N} = \\frac{3\\,p_F^2}{10\\,m}.$$\n\nLa cancelación vale la pena con lápiz: comprueba que el 3 de arriba es el del $3\\pi^2$ del conteo y el 5 de abajo el del $p_F^5/5$ de la integral.',
          },
          {
            title: 'Paso 5 · Reconocer el (3/5)E_F',
            text:
              '$(3/10)(p_F^2/m) = (3/5)(p_F^2/2m) = (3/5)E_F$, así que\n\n$$U_0 = \\frac{3}{5}\\,N\\,E_F.$$\n\nCon el $E_F = 6.77$ eV del Problema 3, la energía media por electrón del metal típico es $(3/5)\\cdot 6.77 \\approx 4.06$ eV.',
          },
          {
            title: 'Paso 6 · Por qué 3/5 y no 1/2: la geometría de la bola',
            text:
              'Suena justo que el promedio fuera «la mitad de la escalera», pero los asientos no valen todos igual: entre $p$ y $p+dp$ el número de asientos crece como $p^2dp$ — hay MÁS asientos cerca de la superficie que cerca del centro. El promedio queda sesgado hacia arriba: $\\langle p^2\\rangle = (3/5)p_F^2$. Es la misma geometría de promediar $r^2$ sobre una esfera sólida (de ahí sale el $(2/5)mR^2$ del momento de inercia): pura geometría, misma canción.',
          },
        ],
        result: 'U_0 = \\frac{V\\,p_F^5}{10\\pi^2 m\\hbar^3} = \\frac{3}{5}\\,N\\,E_F, \\qquad \\frac{U_0}{N} = \\frac{3}{5}E_F',
      },
    ],
    keyFormulas: [
      { label: 'La energía del estado base', latex: 'U_0 = \\frac{3}{5}\\,N\\,E_F', note: 'El promedio de la bola llena: 3/5 del máximo, no la mitad.' },
      { label: 'El promedio de p² sobre la bola', latex: '\\langle p^2 \\rangle = \\frac{3}{5}\\,p_F^2', note: 'La geometría que produce el 3/5: más asientos cerca de la superficie.' },
      { label: 'La forma cruda intermedia', latex: 'U_0 = \\frac{V\\,p_F^5}{10\\pi^2 m\\hbar^3}', note: 'Útil si el examen pide el paso antes de dividir entre N.' },
    ],
    examTips: [
      'El 3/5 es un número-firma del curso (Notas 26 y 27, y reaparece dentro del U(T) del Problema 4): si te sale 1/2, algo se saltó.',
      'El paso que el profesor valora es la división entre N con la cancelación explícita (Paso 4): muestra de dónde sale cada número, no un resultado caído del cielo.',
      'El contraste estrella para la conceptual: el condensado del Problema 8 tiene TODA su gente en ε = 0 y su U₀/N es CERO — tener o no a Pauli encima es la diferencia entre 0 y (3/5)E_F.',
    ],
    commonMistakes: [
      'Darle a cada partícula la energía E_F (la del último asiento): eso da U₀ = NE_F y se salta toda la geometría del problema.',
      'Perder el 1/2m dentro de la integral o el 1/5 de la p⁵: el resultado crudo queda mal por dentro aunque el final «se arregle» dividiendo a lo loco.',
      'Escribir ⟨p²⟩ = p_F²/2 «por simetría»: la bola no promedia así; el peso p²dp sesga el promedio hacia la superficie.',
    ],
    selfTest: [
      {
        q: '¿Qué cambia EXACTAMENTE entre el conteo del Problema 1 y el del Problema 2?',
        a: 'Solo el peso del integrando: d³p (contar asientos) se vuelve (p²/2m)d³p (sumar la energía de cada asiento). Región de integración, densidad de celdas y factor 2 del espín son idénticos.',
      },
      {
        q: '¿Por qué la energía media es (3/5)E_F y no E_F/2?',
        a: 'Porque hay MÁS asientos cerca de la superficie que del centro (el peso crece como p²dp): ⟨p²⟩ = (3/5)p_F² queda por encima de p_F²/2.',
      },
      {
        q: 'El condensado del Problema 8 tiene toda su gente en ε = 0. ¿Cuál sería su U₀/N?',
        a: 'Cero: todas las partículas en el asiento de energía nula suman energía nula. El contraste con (3/5)E_F muestra lo dramático que es tener o no a Pauli encima.',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi: el mar de Fermi y ε_F', lessonId: 'sm-26' },
      { label: 'Nota 27 · C_V de metales (Sommerfeld)', lessonId: 'sm-27' },
    ],
  },
  {
    id: 'hw5-3',
    number: 3,
    title: 'La temperatura de Fermi de un metal: la cadena de potencias de diez',
    tagline: 'El músculo de estimación del curso: T_F ≈ 8×10⁴ K para el metal típico, con la cadena de potencias de diez escrita como en la hoja de examen.',
    difficulty: 1,
    topics: ['Temperatura de Fermi', 'Estimación numérica', 'Potencias de diez', 'Electrones de un metal'],
    statement:
      'For electrons in a metal with density\n\n$$n = 8 \\times 10^{28}\\ \\text{m}^{-3},$$\n\nestimate the Fermi temperature.',
    parts: [
      {
        id: 'hw5-3-i',
        label: '(i)',
        prompt: 'For electrons in a metal with density n = 8×10²⁸ m⁻³, estimate the Fermi temperature.',
        asks: 'El número T_F = E_F/k_B para el metal típico del curso, con la cadena de potencias de diez visible eslabón por eslabón.',
        approach:
          'Definir T_F ≡ E_F/k_B, calcular E_F con la fórmula del Problema 1 en dos piezas (ħ²/2m y (3π²n)^{2/3}) y convertir a kelvin. La física es mínima: el músculo que entrena es el de estimar órdenes de magnitud.',
        steps: [
          {
            title: 'Paso 1 · La definición: E_F expresada en grados',
            text:
              'La temperatura de Fermi es simplemente la escala de energía de Fermi traducida a unidades de temperatura con el tornillo de conversión $E = k_BT$ (la definición del apunte 26, pág. 15):\n\n$$T_F \\equiv \\frac{E_F}{k_B} = \\frac{\\hbar^2}{2mk_B}(3\\pi^2 n)^{2/3}.$$\n\nNo hay física nueva — lo que el problema entrena es la aritmética de potencias de diez, que en el examen vale oro.',
          },
          {
            title: 'Paso 2 · La pieza de constantes: ħ²/2m',
            text:
              'Separa constantes de datos. $\\hbar^2/2m = (1.055\\times10^{-34})^2/(2\\cdot 9.11\\times10^{-31}) = 6.10\\times10^{-39}$ J·m². El salto de exponente que casi todos tienen mal: elevar al cuadrado duplica ($10^{-34} \\to 10^{-68}$) y dividir por $10^{-31}$ lo sube a $10^{-37}$, con el 1.055²/1.82 ≈ 0.61 que lo baja a $10^{-38}$·6.1 — o sea $6.10\\times10^{-39}$.',
          },
          {
            title: 'Paso 3 · La pieza de datos: (3π²n)^{2/3}',
            text:
              '$3\\pi^2 \\approx 30$, así que $3\\pi^2 n \\approx 2.4\\times10^{30}$ m⁻². Elevado a la 2/3: la potencia de diez se multiplica por el exponente ($10^{30} \\to 10^{20}$) y el 2.4 queda $2.4^{2/3} \\approx 1.78$:\n\n$$(3\\pi^2 n)^{2/3} \\approx 1.78\\times10^{20}\\ \\text{m}^{-4/3}.$$\n\nCada eslabón es solo «multiplico/resto exponentes».',
          },
          {
            title: 'Paso 4 · Multiplicar las piezas y convertir a eV',
            text:
              '$E_F = 6.10\\times10^{-39} \\times 1.78\\times10^{20} = 1.08\\times10^{-18}$ J. En electronvoltios (divide entre $1.602\\times10^{-19}$): **6.77 eV** — el valor típico que citan los libros para los electrones de un metal simple a esa densidad (el Cu, con n casi igual, da 7.0 eV).\n\nOjo con la conversión: 6.77 eV son $1.08\\times10^{-18}$ J (el $6.77 \\times 1.602 \\approx 10.85$ corre el punto decimal) — un despiste de exponente aquí cambia T_F por un factor 10.',
          },
          {
            title: 'Paso 5 · A kelvin: el número final',
            text:
              '$$T_F = \\frac{E_F}{k_B} = \\frac{1.08\\times10^{-18}}{1.38\\times10^{-23}} \\approx 7.9\\times10^{4}\\ \\text{K}.$$\n\nOrden de magnitud: $10^5$ K — unos 80 000 K. Ese es el número que el profesor espera ver de memoria operativa.',
          },
          {
            title: 'Paso 6 · El dramatismo: 80 000 K es una temperatura absurda',
            text:
              'La superficie del Sol está a 5 800 K; el filamento de una bomba vieja, a ~3 000 K. A temperatura ambiente (300 K) la razón $T/T_F$ es $300/79\\,000 \\approx 4\\times10^{-3}$: para los electrones del metal estamos a temperatura «cero». Incluso al rojo vivo siguen helados ($3\\,000/79\\,000 \\approx 0.04$). Consecuencia: los electrones de un metal viven SIEMPRE como un gas de Fermi casi degenerado, y el Problema 4 describe metales que tocas a diario, no una excentricidad de laboratorio.',
          },
        ],
        result: 'E_F = 1.08\\times10^{-18}\\ \\text{J} \\approx 6.77\\ \\text{eV} \\qquad\\Rightarrow\\qquad T_F = \\frac{E_F}{k_B} \\approx 7.9\\times10^{4}\\ \\text{K}',
      },
    ],
    keyFormulas: [
      { label: 'La definición de T_F', latex: 'T_F \\equiv \\frac{E_F}{k_B}', note: 'La escala de energía de Fermi expresada en grados (Nota 26, pág. 15).' },
      { label: 'La fórmula con el dato del curso', latex: 'E_F = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3} = 1.08\\times10^{-18}\\ \\text{J} = 6.77\\ \\text{eV}', note: 'Con n = 8×10²⁸ m⁻³ y la masa del electrón.' },
      { label: 'El criterio de degeneración', latex: '\\frac{T}{T_F} \\approx 4\\times10^{-3} \\;\\; (T = 300\\ \\text{K})', note: 'A temperatura ambiente el gas de electrones del metal está a T ≈ 0 efectiva.' },
    ],
    examTips: [
      'El dato n = 8×10²⁸ m⁻³ es el metal típico del curso (Notas 26–27): el profesor espera T_F ≈ 8×10⁴ K de memoria operativa, con la cadena de potencias visible.',
      'Escribe la cadena en dos piezas (ħ²/2m y (3π²n)^{2/3}): es el formato que permite ver un error de exponente a media hoja de distancia.',
      'Los eslabones (6.10×10⁻³⁹ y 1.78×10²⁰) se verifican mentalmente en segundos: repásalos como pasaporte de potencias de diez antes del examen.',
    ],
    commonMistakes: [
      'El salto de exponente al cuadrar ħ: (10⁻³⁴)² = 10⁻⁶⁸, y dividir por 10⁻³¹ sube a 10⁻³⁷ — ahí muere la mayoría de las cadenas.',
      'La conversión eV↔J: 6.77 eV son 1.08×10⁻¹⁸ J, no 10⁻¹⁹ (6.77×1.602 ≈ 10.85, el punto se corre). El solucionario propio arrastra este despiste en un paso intermedio; los valores eV y K del resultado final sí son correctos.',
      'Usar la masa del protón (o del átomo) en vez de la del electrón: un factor ~1800 en T_F.',
    ],
    selfTest: [
      {
        q: '¿Qué significa físicamente «T_F = 80 000 K» si el metal está a 300 K?',
        a: 'Que la escala natural de energía de los electrones (E_F) equivale a una temperatura gigantesca: a 300 K la ocupación es prácticamente el escalón de T = 0. El gas es «degenerado»: su física la manda Pauli, no la temperatura.',
      },
      {
        q: '¿Por qué se puede decir que a 300 K los electrones del metal están «a temperatura cero»?',
        a: 'Porque el criterio es comparativo: T/T_F ≈ 4×10⁻³ ≪ 1, y las correcciones térmicas entran como potencias de ese numerito (eso es exactamente el Problema 4).',
      },
      {
        q: 'Si E_F = 6.77 eV, ¿cuánto vale E_F en julios?',
        a: '1.08×10⁻¹⁸ J: multiplica por 1.602×10⁻¹⁹ y corre el punto (6.77×1.602 ≈ 10.85).',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi: el mar de Fermi y ε_F', lessonId: 'sm-26' },
      { label: 'Nota 27 · C_V de metales (Sommerfeld)', lessonId: 'sm-27' },
    ],
  },
  {
    id: 'hw5-4',
    number: 4,
    title: 'C_V lineal del gas de Fermi: Sommerfeld aplicado dos veces',
    tagline: 'La firma del gas de Fermi frío: solo la franja ~k_BT alrededor de E_F se entibia, y el prefactor π²/2 exacto sale de aplicar Sommerfeld a N y a U.',
    difficulty: 3,
    topics: ['Expansión de Sommerfeld', 'Capacidad calorífica', 'Potencial químico μ(T)', 'Gas de Fermi frío', 'Metales'],
    statement:
      'Show that for $T \\ll T_F$,\n\n$$C_V = \\frac{\\pi^2}{2} N k_B \\frac{T}{T_F}.$$\n\n(Hint: Use the Sommerfeld expansion.)',
    parts: [
      {
        id: 'hw5-4-i',
        label: '(i)',
        prompt: 'Show that for T ≪ T_F, C_V = (π²/2)·N·k_B·(T/T_F). (Hint: use the Sommerfeld expansion.)',
        asks: 'La firma del gas de Fermi frío: C_V lineal en T, con el prefactor exacto π²/2 que sale de la receta de Sommerfeld aplicada primero a N (para hallar μ(T)) y luego a U.',
        approach:
          'Tres movimientos: (1) la densidad de estados g(ε) derivada del Problema 1; (2) Sommerfeld sobre N a N fija → μ(T); (3) Sommerfeld sobre U con esa μ y derivar respecto a T. La física que guía todo: solo la franja ~k_BT alrededor de E_F se derrama.',
        steps: [
          {
            title: 'Paso 1 · La física antes del cálculo: solo la franja de E_F se derrama',
            text:
              'A T = 0 la ocupación es el escalón del Problema 1. Al subir T un poquito, los electrones cercanos a la frontera $E_F$ pueden saltar a asientos vacíos un poco más arriba; los del fondo NO pueden moverse (su asiento de arriba está ocupado: Pauli). Solo la franja de ancho $\\sim k_BT$ alrededor de $E_F$ participa del calentamiento.\n\nLa cuenta esperada: participan $\\sim N(T/T_F)$ electrones, cada uno gana $\\sim k_BT$, así que la energía extra es $\\sim Nk_B^2T^2/E_F$ y $C_V \\sim Nk_B(T/T_F)$ — lineal en T, con el prefactor exacto por calcular. Ese prefactor es el trabajo de la herramienta que el hint nombra.',
          },
          {
            title: 'Paso 2 · La densidad de estados g(ε), derivada (no citada)',
            text:
              'Del Problema 1, los estados por debajo de ε son $N(\\varepsilon) = V(2m\\varepsilon)^{3/2}/3\\pi^2\\hbar^3$ (la misma cuenta con la bola de radio $\\sqrt{2m\\varepsilon}$). Derivando la potencia 3/2:\n\n$$g(\\varepsilon) = \\frac{dN}{d\\varepsilon} = \\frac{V(2m)^{3/2}}{2\\pi^2\\hbar^3}\\,\\varepsilon^{1/2} = \\frac{3N}{2E_F^{3/2}}\\,\\varepsilon^{1/2},$$\n\ndonde el prefactor final sale de normalizar: $\\int_0^{E_F} g\\,d\\varepsilon = N$ a T = 0. Por eso $g$ se escribe sin V, m ni ħ: N y $E_F$ ya los contienen.',
          },
          {
            title: 'Paso 3 · La receta de Sommerfeld',
            text:
              'Para cualquier función suave $\\varphi$ y $k_BT \\ll \\mu$:\n\n$$\\int_0^{\\infty} \\frac{\\varphi(\\varepsilon)\\,d\\varepsilon}{e^{\\beta(\\varepsilon-\\mu)}+1} = \\int_0^{\\mu} \\varphi\\,d\\varepsilon + \\frac{\\pi^2}{6}(k_BT)^2\\,\\varphi^{\\prime}(\\mu) + \\cdots$$\n\nLéela así: «la integral ≈ la integral con frontera dura (hasta μ) + una corrección de curvatura del borrón de ancho $k_BT$». El primer término es el mundo a T = 0; el segundo es el derrame de la frontera. El $\\pi^2/6$ es $\\zeta(2)$ disfrazado — la misma familia ζ de la mitad de Bose asomando por el lado de Fermi.',
          },
          {
            title: 'Paso 4 · Primera aplicación: N fijo fija el μ(T)',
            text:
              'Con $\\varphi = g \\propto \\varepsilon^{1/2}$ (el peso de CONTEO) y exigiendo que el número de partículas no cambie:\n\n$$N = \\int_0^{\\mu} g\\,d\\varepsilon + \\frac{\\pi^2}{6}(k_BT)^2 g^{\\prime}(\\mu) \\;\\Rightarrow\\; 1 = \\left(\\frac{\\mu}{E_F}\\right)^{3/2} + \\frac{\\pi^2}{8}\\,t^2\\left(\\frac{\\mu}{E_F}\\right)^{-1/2},$$\n\ncon $t \\equiv k_BT/E_F$. El $\\pi^2/8$ sale de $g^{\\prime} = g/2\\mu$ (porque $g \\propto \\varepsilon^{1/2}$) al multiplicar $\\pi^2/6 \\cdot 3/4$.',
          },
          {
            title: 'Paso 5 · Despejar x = μ/E_F con el binomio',
            text:
              'Llamando $x \\equiv \\mu/E_F$: $1 = x^{3/2}\\left[1 + (\\pi^2/8)t^2 x^{-2}\\right]$, así que $x = \\left[1 + (\\pi^2/8)t^2 x^{-2}\\right]^{-2/3}$. A este orden la $x$ de adentro se evalúa en 1 (su desviación solo contribuye a orden $t^4$). Con el binomio de primer orden:\n\n$$x = \\left(1 + \\frac{\\pi^2}{8}t^2\\right)^{-2/3} \\approx 1 - \\frac{2}{3}\\cdot\\frac{\\pi^2}{8}t^2 = 1 - \\frac{\\pi^2}{12}t^2.$$\n\nFísica del signo: al calentar, la franja superior se puebla por encima de $E_F$; para conservar N, la cúspide del mar debe BAJAR un poco. El exponente es −2/3 (ojo: +2/3 es el error clásico).',
          },
          {
            title: 'Paso 6 · Segunda aplicación: U(T)',
            text:
              'Con $\\varphi = \\varepsilon g \\propto \\varepsilon^{3/2}$ (el peso de ENERGÍA: un exponente más que en el conteo), la misma receta da\n\n$$U(T) = \\frac{3}{5}NE_F\\left(\\frac{\\mu}{E_F}\\right)^{5/2} + \\frac{3\\pi^2}{8}\\,NE_F\\, t^2\\left(\\frac{\\mu}{E_F}\\right)^{1/2},$$\n\ndonde el segundo coeficiente es $\\pi^2/6 \\cdot 9/4 = 3\\pi^2/8$ (la derivada de $\\varepsilon g$ es $(9/4)\\,\\varepsilon^{1/2}$ en unidades del prefactor).',
          },
          {
            title: 'Paso 7 · Sustituir μ(T): el corchete térmico',
            text:
              'Con $x = 1 - (\\pi^2/12)t^2$: $x^{5/2} \\approx 1 - (5\\pi^2/24)t^2$, y la $x^{1/2}$ del segundo término vale 1 + O(t²) (su corrección, multiplicada por $t^2$, es O(t⁴)). Entonces\n\n$$U(T) = \\frac{3}{5}NE_F\\left[1 + \\left(\\frac{5\\pi^2}{8} - \\frac{5\\pi^2}{24}\\right)t^2\\right] = \\frac{3}{5}NE_F\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right].$$\n\nEl eco es hermoso: $(3/5)NE_F$ es el $U_0$ del Problema 2, y el corchete es la corrección térmica que este problema vino a buscar.',
          },
          {
            title: 'Paso 8 · Derivar y el punchline histórico',
            text:
              '$$C_V = \\frac{\\partial U}{\\partial T} = \\frac{3}{5}\\cdot\\frac{5\\pi^2}{12}\\cdot 2\\;NE_F\\,\\frac{T}{T_F^2} = \\frac{\\pi^2}{2}\\,N k_B\\,\\frac{T}{T_F},$$\n\nusando $E_F = k_BT_F$; los 3, 5 y 12 se cancelan solos. A temperatura ambiente $T/T_F \\sim 4\\times10^{-3}$, así que $C_V$ electrónico ≈ 0.02Nk_B, apenas ~1% del clásico $(3/2)Nk_B$. Esto resolvió el escándalo de 1900: si los electrones fueran partículas clásicas, el calor específico de los metales sería ~50% mayor que el medido. Es el argumento del apunte 27 (el γT de los metales) y el motivo por el que el modelo de electrones libres funciona TAN bien a temperatura ambiente.',
          },
        ],
        result: '\\mu(T) = E_F\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right], \\qquad U(T) = \\frac{3}{5}NE_F\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right] \\quad\\Rightarrow\\quad C_V = \\frac{\\pi^2}{2}\\,Nk_B\\,\\frac{T}{T_F}',
      },
    ],
    keyFormulas: [
      { label: 'La receta de Sommerfeld', latex: '\\int_0^{\\infty} \\frac{\\varphi\\,d\\varepsilon}{e^{\\beta(\\varepsilon-\\mu)}+1} = \\int_0^{\\mu} \\varphi\\,d\\varepsilon + \\frac{\\pi^2}{6}(k_BT)^2\\,\\varphi^{\\prime}(\\mu) + \\cdots', note: 'Frontera dura + borrón de curvatura; el π²/6 es ζ(2).' },
      { label: 'El potencial químico del gas frío', latex: '\\mu(T) = E_F\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]', note: 'La cúspide baja para conservar N mientras la franja se puebla.' },
      { label: 'La energía interna del gas frío', latex: 'U(T) = \\frac{3}{5}NE_F\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]', note: 'El U₀ del Problema 2 con su corrección térmica.' },
      { label: 'El C_V lineal', latex: 'C_V = \\frac{\\pi^2}{2}Nk_B\\,\\frac{T}{T_F}', note: 'LA firma del gas de Fermi: ~1% del clásico a temperatura ambiente.' },
    ],
    tongNote:
      'El $\\pi^2/6$ de la receta es $\\zeta(2)$ disfrazado — la misma familia de la mitad de Bose asomando por el lado de Fermi. La regla práctica de Tong para $k_BT \\ll E_F$: toda integral con la función de Fermi se reemplaza por «frontera dura + borrón de curvatura», y el borrón siempre pesa $(k_BT)^2\\,\\varphi^{\\prime}(\\mu)/6$. Dos aplicaciones bastan para toda la termodinámica del metal frío: $\\varphi = g$ cuenta partículas, $\\varphi = \\varepsilon g$ pesa energía.',
    examTips: [
      'El hint del enunciado nombra la herramienta exigida: escribir la receta COMPLETA con su término de curvatura es el primer punto del problema.',
      'La estructura de dos aplicaciones (N fija μ(T); U con esa μ) es lo que el profesor quiere ver paso a paso — no saltes de la receta al resultado final.',
      'La comparación gemela en una frase: fermiones C_V ∝ T con π²/2 (este problema), bosones C_V ∝ T^{3/2} bajo T_c con 0.770 (Problema 9). Pregunta segura del final.',
    ],
    commonMistakes: [
      'Derivar U respecto a T con μ constante en vez de sustituir la μ(T): la cancelación de los (π²/24) no ocurre y el prefactor sale equivocado.',
      'Usar φ = g (el peso de conteo) en la aplicación de U: ahí el peso es εg — un exponente de diferencia lo cambia todo.',
      'Despejar x con el exponente al revés: es x = [1 + (π²/8)t²]^(−2/3), no +2/3.',
      'Dejar C_V con E_F en vez de convertirla con E_F = k_BT_F: el resultado debe salir limpio en Nk_B·(T/T_F).',
    ],
    selfTest: [
      {
        q: '¿Por qué solo los electrones cerca de E_F absorben calor y no los del fondo del mar?',
        a: 'Porque para ganar energía necesitan un asiento DESOCUPADO arriba; cerca del fondo, todos los asientos superiores están ocupados (Pauli). Solo la franja ~k_BT bajo E_F tiene asientos libres al alcance.',
      },
      {
        q: '¿De dónde sale físicamente el signo menos de μ(T) = E_F[1 − (π²/12)(T/T_F)²]?',
        a: 'De conservar N: al calentar, la franja superior se puebla por encima de E_F, así que la cúspide del mar debe bajar un poco para que el total no cambie.',
      },
      {
        q: 'Si duplicas la temperatura (siguiendo frío, T ≪ T_F), ¿cuánto crece C_V?',
        a: 'Se duplica exactamente: la linealidad en T es LA firma del gas de Fermi. Los bosones del Problema 9 crecerían como 2^{3/2} ≈ 2.83.',
      },
    ],
    links: [
      { label: 'Nota 27 · C_V de metales (Sommerfeld)', lessonId: 'sm-27' },
      { label: 'Nota 26 · El gas de Fermi: el mar de Fermi y ε_F', lessonId: 'sm-26' },
      { label: 'Nota 31 · C_V y transición del gas de Bose', lessonId: 'sm-31' },
    ],
  },
  {
    id: 'hw5-5',
    number: 5,
    title: 'La presión del gas de Fermi a T = 0: la presión de degeneración',
    tagline: 'La identidad cinética P = (2/3)U/V más el U₀ del Problema 2: el gas empuja la pared a temperatura nula — la presión que sostiene a las enanas blancas.',
    difficulty: 1,
    topics: ['Presión de degeneración', 'Gas de Fermi a T = 0', 'Enanas blancas', 'Identidad cinética'],
    statement:
      'Show that\n\n$$P = \\frac{2}{5} n E_F.$$',
    parts: [
      {
        id: 'hw5-5-i',
        label: '(i)',
        prompt: 'Show that P = (2/5)·n·E_F.',
        asks: 'La presión del gas de Fermi a T = 0 exacto: el gas empuja la pared SIN temperatura — la presión de degeneración.',
        approach:
          'Usar la identidad cinética universal P = (2/3)(U/V) — válida para cualquier gas de partículas libres con ε ∝ p², clásico o cuántico — e insertar el U₀ del Problema 2. Ruta de control: P = −∂U₀/∂V con E_F ∝ V^{−2/3}.',
        steps: [
          {
            title: 'Paso 1 · La identidad cinética: P = (2/3)(U/V)',
            text:
              'La presión es lluvia de partículas contra la pared: cada rebote transfiere momento, y al promediar sobre todas las direcciones queda un factor 1/3 (solo la componente perpendicular empuja cada pared; las otras dos promedian a cero contra ella). Con $\\varepsilon = p^2/2m$, $m\\langle v^2\\rangle = 2\\langle\\varepsilon\\rangle$, así que\n\n$$P = \\frac{1}{3}\\,n\\,m\\,\\langle v^2\\rangle = \\frac{2}{3}\\,\\frac{U}{V}.$$\n\nEsta identidad NO sabe de estadísticas: vale para el gas ideal de termodinámica I y para el gas de Fermi igual. El profesor la deriva exactamente así en la Nota 29 (pág. 3).',
          },
          {
            title: 'Paso 2 · Insertar el U₀ del Problema 2',
            text:
              'A T = 0 la energía total es $U_0 = (3/5)NE_F$, así que\n\n$$P = \\frac{2}{3}\\cdot\\frac{3}{5}\\,n E_F = \\frac{2}{5}\\,n E_F.$$\n\nDos líneas: el $(2/3)\\cdot(3/5) = 2/5$. Todo el contenido del problema era tener el U correcto — el que la identidad no trae.',
          },
          {
            title: 'Paso 3 · La ruta de control: −∂U₀/∂V a entropía fija',
            text:
              'Termodinámicamente, $P = -\\partial U_0/\\partial V\\big|_S$. Como $E_F \\propto n^{2/3} \\propto V^{-2/3}$ (caja más grande → último piso más bajo), $U_0 = (3/5)N E_F \\propto V^{-2/3}$, y derivar da $P = (2/3)U_0/V$ — la misma respuesta.\n\nEste control vale una línea en el examen y muestra que la ruta cinética y la termodinámica dicen lo mismo.',
          },
          {
            title: 'Paso 4 · Lo conceptualmente nuevo: presión sin temperatura',
            text:
              'En el mundo clásico $P = nk_BT$ se anula a T = 0 y todos felices; aquí NO se anula. ¿Quién empuja? El principio de Pauli: como los fermiones no pueden amontonarse en los asientos más bajos, están forzados a ocupar momentos altos — y momento alto contra la pared es empuje. Esa presión a temperatura nula es la **presión de degeneración**, y es el concepto que este problema instala.',
          },
          {
            title: 'Paso 5 · El número del metal del curso',
            text:
              'Con $n = 8\\times10^{28}$ m⁻³ y $E_F = 1.08\\times10^{-18}$ J (Problemas 1 y 3):\n\n$$P = \\frac{2}{5}\\left(8\\times10^{28}\\right)\\left(1.08\\times10^{-18}\\right) \\approx 3.5\\times10^{10}\\ \\text{Pa} \\approx 3.4\\times10^{5}\\ \\text{atm}.$$\n\nUna presión brutal — contenida por la atracción de los iones del metal: si no, el metal explotaría.',
          },
          {
            title: 'Paso 6 · La escala astronómica: enanas blancas',
            text:
              'Es literalmente la presión que sostiene a las enanas blancas contra su propia gravedad: cuando el combustible nuclear se apaga, el remanente de electrones degenerados no se deja comprimir más, y esa resistencia es exactamente $(2/5)nE_F$ escalada a densidades astronómicas (el límite de Chandrasekhar sale de pedirle a la relatividad que también respete ese empuje). Mismo mecanismo que el metal de los Problemas 1–3, escala distinta.',
          },
        ],
        result: 'P = \\frac{2}{3}\\,\\frac{U_0}{V} = \\frac{2}{5}\\,n\\,E_F \\approx 3.5\\times10^{10}\\ \\text{Pa} \\approx 3.4\\times10^{5}\\ \\text{atm} \\quad (n = 8\\times10^{28}\\ \\text{m}^{-3})',
      },
    ],
    keyFormulas: [
      { label: 'La identidad cinética', latex: 'P = \\frac{1}{3}nm\\langle v^2\\rangle = \\frac{2}{3}\\,\\frac{U}{V}', note: 'Para partículas con ε ∝ p²: clásica o cuántica, la estadística no entra.' },
      { label: 'La presión de degeneración', latex: 'P = \\frac{2}{5}\\,n\\,E_F', note: 'La presión a T = 0 exacto — no se apaga al enfriar.' },
      { label: 'La ruta termodinámica de control', latex: 'P = -\\frac{\\partial U_0}{\\partial V}\\bigg|_S, \\quad E_F \\propto V^{-2/3}', note: 'La dependencia de E_F con V es todo el contenido del derivado.' },
    ],
    examTips: [
      'NO hay que re-derivar P = (2/3)(U/V) desde cero: el profesor la trae en la Nota 29 (pág. 3) — lo que se evalúa es insertar el U₀ CORRECTO (el (3/5)NE_F del Problema 2, no NE_F).',
      'La frase de examen: «presión de degeneración: Pauli fuerza momentos altos, y momento alto es empuje». Con la mención de la enana blanca, la conceptual queda cerrada.',
      'La ruta −∂U₀/∂V es un buen control de dos líneas si sobra tiempo: lo único que hay que ver es E_F ∝ V^{−2/3}.',
    ],
    commonMistakes: [
      'Insertar U = NE_F (todos en la cúspide): da P = (2/3)nE_F, que se pasa en un 67%.',
      'Tratar la presión como térmica y concluir que «a T = 0 no hay presión»: el punto conceptual del problema es exactamente lo contrario.',
      'En la ruta termodinámica, olvidar que E_F depende de V: derivar U₀ como si E_F fuera constante da P = 0.',
    ],
    selfTest: [
      {
        q: '¿Por qué la identidad P = (2/3)(U/V) funciona igual para el gas clásico y para el cuántico?',
        a: 'Porque solo usa geometría de rebotes: ε ∝ p² y promedio de direcciones (el 1/3). La estadística entra únicamente al elegir qué U total ponerle.',
      },
      {
        q: 'El gas clásico a T = 0 tiene P = 0. ¿Por qué el gas de Fermi no?',
        a: 'Porque a T = 0 sus fermiones siguen ocupando momentos altos (Pauli los obliga a subir por la escalera), y momento contra la pared es presión: la presión de degeneración.',
      },
      {
        q: 'Con n = 8×10²⁸ m⁻³ y E_F = 6.77 eV, ¿el orden de magnitud de P?',
        a: '~10¹⁰ Pa ≈ 3×10⁵ atm: (2/5)·8×10²⁸·1.08×10⁻¹⁸ ≈ 3.5×10¹⁰ Pa.',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi: el mar de Fermi y ε_F', lessonId: 'sm-26' },
      { label: 'Nota 29 · El gas ideal de Bose revisitado', lessonId: 'sm-29' },
    ],
  },
  {
    id: 'hw5-6',
    number: 6,
    title: 'La distribución de Bose–Einstein desde el gran canónico',
    tagline: 'La factorización del gran canónico convierte la serie geométrica en la distribución de Bose: un signo, dos universos.',
    difficulty: 2,
    topics: ['Gran canónico', 'Serie geométrica', 'Distribución de Bose', 'Fugacidad'],
    statement:
      'Starting with the grand canonical ensemble, derive\n\n$$\\bar{n}_i = \\frac{1}{e^{\\beta(\\epsilon_i - \\mu)} - 1}.$$',
    parts: [
      {
        id: 'hw5-6-i',
        label: '(i)',
        prompt: 'Starting with the grand canonical ensemble, derive n̄_i = 1/(e^{β(ε_i−μ)} − 1).',
        asks: 'La ocupación media de un nivel bosónico: la serie geométrica 1 + x + x² + ⋯ evaluada nivel por nivel, gracias a la factorización del gran canónico.',
        approach:
          'Escribir Ξ como suma de pesos e^{−β(E−μN)} sobre todas las ocupaciones {n₁, n₂, ⋯}; como E y N son sumas lineales, el peso se parte en un producto por nivel y la suma total en producto de sumas — una serie geométrica por nivel. La media sale derivando: ⟨n⟩ = x∂_x lnΞ_n.',
        steps: [
          {
            title: 'Paso 1 · Abrir el capó del gran canónico',
            text:
              'El enunciado pide partir del ensamble gran canónico, así que hay que abrirlo. «Gran canónico» significa: el número de partículas ya no está clavado — el sistema está en contacto con un reservorio que presta y recibe partículas, y lo que queda fijo es μ (el «precio por partícula»). La función de partición suma el peso estadístico $e^{-\\beta(E-\\mu N)}$ sobre TODAS las configuraciones de ocupación $\\{n_1, n_2, \\dots\\}$: la colección completa de fotos del sistema, cada una con su probabilidad (energía baja = probable; μ alto = el reservorio regala partículas y las fotos con más gente valen más).',
          },
          {
            title: 'Paso 2 · La factorización: el corazón del problema',
            text:
              'Una configuración es una lista $\\{n_i\\}$ con energía $E = \\sum_i \\varepsilon_i n_i$ y número de partículas $N = \\sum_i n_i$ — ambas sumas LINEALES. Entonces el peso se parte en un producto de factores independientes, uno por nivel:\n\n$$e^{-\\beta(E-\\mu N)} = \\prod_i e^{-\\beta(\\varepsilon_i - \\mu)\\,n_i},$$\n\ny al sumar sobre todas las configuraciones, la suma de productos se rompe en producto de sumas (distributiva):\n\n$$\\Xi = \\prod_i \\sum_{n=0}^{\\infty} e^{-\\beta(\\varepsilon_i - \\mu)\\,n}.$$\n\nEsa factorización es la razón por la que los gases cuánticos se resuelven nivel por nivel — exactamente lo que hace el profesor en la Nota 23 (págs. 3–4).',
          },
          {
            title: 'Paso 3 · La serie geométrica de un solo nivel',
            text:
              'Los bosones pueden tener $n = 0, 1, 2, \\dots$ ocupantes por nivel (Pauli no manda aquí). Cada factor es la serie geométrica de la Herramienta 2, con $x = e^{-\\beta(\\varepsilon_i - \\mu)} = z\\,e^{-\\beta\\varepsilon_i}$ (la fugacidad de Tong):\n\n$$\\Xi_i = \\sum_{n=0}^{\\infty} x^n = \\frac{1}{1-x}.$$\n\nLa convergencia exige $x < 1$, o sea $\\varepsilon_i - \\mu > 0$ ⇔ $z < 1$: la condición madre de toda la mitad de Bose de la tarea.',
          },
          {
            title: 'Paso 4 · La media: derivar la serie',
            text:
              'La probabilidad de un solo nivel es $P_i(n) = (1-x)\\,x^n$ (geométrica estándar: la $(1-x)$ es la normalización). La media sale con el truco de derivar la serie — $n\\,x^n = x\\, d(x^n)/dx$:\n\n$$\\bar{n}_i = \\sum_{n=0}^{\\infty} n\\,P_i(n) = (1-x)\\sum_{n=0}^{\\infty} n\\,x^n = x\\,\\frac{\\partial}{\\partial x}\\ln\\Xi_i = \\frac{x}{1-x}.$$\n\nEs la regla del gran canónico aplicada a un solo nivel: $\\bar{n} = x\\,\\partial_x \\ln\\Xi$.',
          },
          {
            title: 'Paso 5 · Volver a ε y μ: el −1 del denominador',
            text:
              'Reescribiendo $x/(1-x) = 1/(x^{-1}-1)$ y sustituyendo $x = e^{-\\beta(\\varepsilon_i-\\mu)}$:\n\n$$\\bar{n}_i = \\frac{1}{e^{\\beta(\\varepsilon_i - \\mu)} - 1}.$$\n\nEse $-1$ del denominador es la firma de Bose: el «costo» de haber admitido la escalera completa $n = 0, 1, 2, \\dots$ de multiplicidades en un solo asiento.',
          },
          {
            title: 'Paso 6 · El gemelo fermiónico: un signo, dos universos',
            text:
              'La MISMA cuenta para fermiones cambia solo en que la suma se trunca en $n = 1$ (Pauli): $\\Xi_i = 1 + x$, media $x/(1+x)$ — el $+1$ de Fermi–Dirac.\n\nUn solo signo separa los dos universos: el $-1$ permite ocupaciones mayores que 1 y hasta divergentes (amontonarse permitido); el $+1$ jamás deja pasar de 1. Si el examen pide la deducción de Fermi–Dirac, es este mismo guion con la serie truncada.',
          },
          {
            title: 'Paso 7 · Por qué z < 1 importa (nota de examen)',
            text:
              'Si $z \\ge 1$ la serie diverge: el peso de meter infinitos bosones en un nivel no se apagaría. Esa cota $z \\le 1$ (μ ≤ 0) es la misma tapa que en los Problemas 7–10 satura los estados excitados y provoca la condensación — toda la física del BEC vive pegada a esa condición de convergencia.',
          },
        ],
        result: '\\Xi = \\prod_i \\frac{1}{1 - z e^{-\\beta\\epsilon_i}} \\;\\Rightarrow\\; \\bar{n}_i = \\frac{x}{1-x} = \\frac{1}{z^{-1}e^{\\beta\\epsilon_i}-1} = \\frac{1}{e^{\\beta(\\epsilon_i-\\mu)}-1}',
      },
    ],
    keyFormulas: [
      { label: 'La factorización del gran canónico', latex: '\\Xi = \\prod_i \\sum_{n=0}^{\\infty} e^{-\\beta(\\varepsilon_i-\\mu)\\,n}', note: 'E y N lineales rompen la suma en un producto de sumas, una por nivel.' },
      { label: 'La serie geométrica por nivel', latex: '\\Xi_i = \\sum_{n=0}^{\\infty} x^n = \\frac{1}{1-x}, \\quad x = ze^{-\\beta\\varepsilon_i}', note: 'Converge solo si x < 1 ⇔ z < 1: la condición madre de la mitad de Bose.' },
      { label: 'La media por nivel', latex: '\\bar{n} = x\\,\\partial_x \\ln\\Xi_i = \\frac{x}{1-x}', note: 'Derivar la serie en vez de promediar a mano.' },
      { label: 'Bose contra Fermi', latex: '\\bar{n}^{\\,B} = \\frac{1}{e^{\\beta(\\varepsilon-\\mu)}-1}, \\qquad \\bar{n}^{\\,F} = \\frac{1}{e^{\\beta(\\varepsilon-\\mu)}+1}', note: 'El ±1 es toda la diferencia entre los dos gases cuánticos.' },
    ],
    tongNote:
      'La fugacidad $z = e^{\\beta\\mu}$ es la variable natural de Tong para el gran canónico: los bosones viven en $0 < z \\le 1$, y la frontera $z \\to 1^-$ es exactamente donde ocurrirá la condensación de los Problemas 7–10. Si en clase aparece la $\\Xi_{\\text{BE/FD}}$ con el ± en el denominador (Nota 23), es esta misma cuenta escrita compacta: la serie geométrica del Problema es el mecanismo, el ± es la estadística.',
    examTips: [
      'La factorización es el paso que más se valora: escribe explícitamente por qué E y N lineales rompen la suma en producto de sumas (Nota 23, págs. 3–4).',
      'La condición de convergencia ε − μ > 0 (z < 1) con su lectura física es la conceptual clásica de un punto: «¿por qué μ ≤ 0 en un gas de Bose?».',
      'Si piden la de Fermi–Dirac, es el MISMO guion con la serie truncada en n = 1: practica escribir las dos en paralelo.',
    ],
    commonMistakes: [
      'Sumar desde n = 1 en vez de n = 0: se pierde el término del vacío y la serie ya no es 1/(1−x).',
      'Olvidar exigir z < 1 y concluir que μ puede ser positivo en un gas de Bose: la serie diverge y la ocupación media saldría negativa.',
      'Promediar sin la normalización: la probabilidad de un solo nivel es (1−x)x^n, y el (1−x) no es opcional.',
    ],
    selfTest: [
      {
        q: '¿Qué significa, en palabras, la gran función de partición Ξ?',
        a: 'El sumatorio de pesos e^{−β(E−μN)} sobre TODAS las configuraciones de ocupación posibles: la colección completa de fotos del sistema, cada una con su probabilidad.',
      },
      {
        q: '¿Por qué Ξ se factoriza en un producto de sumas, una por nivel?',
        a: 'Porque E y N son sumas lineales de las ocupaciones: el peso se parte en factores independientes por nivel, y la suma de productos se rompe en producto de sumas por distributiva.',
      },
      {
        q: '¿Dónde entra exactamente que sean bosones y no fermiones?',
        a: 'En el rango de la suma de cada nivel: n = 0, 1, 2, ⋯ para bosones; n = 0, 1 para fermiones. Cambia 1/(1−x) por 1+x, y de ahí el −1 contra el +1.',
      },
    ],
    links: [
      { label: 'Nota 25 · El recordatorio gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 23 · Las estadísticas BE/FD paso a paso', lessonId: 'sm-23' },
      { label: 'Nota 29 · El gas ideal de Bose revisitado', lessonId: 'sm-29' },
    ],
  },
  {
    id: 'hw5-7',
    number: 7,
    title: 'La temperatura crítica del BEC: el aforo ζ(3/2)',
    tagline: 'LA derivación-firma del final: los estados excitados tienen aforo máximo Vζ(3/2)/λ³, y su saturación define T_c.',
    difficulty: 3,
    topics: ['BEC', 'Temperatura crítica', 'Función ζ', 'Longitud de onda térmica', 'Saturación'],
    statement:
      'Derive\n\n$$T_c = \\frac{2\\pi\\hbar^2}{m k_B} \\left( \\frac{n}{\\zeta(3/2)} \\right)^{2/3}.$$',
    parts: [
      {
        id: 'hw5-7-i',
        label: '(i)',
        prompt: 'Derive T_c = (2πħ²/mk_B)·(n/ζ(3/2))^{2/3}.',
        asks: 'LA fórmula-firma del final: la temperatura a la que los asientos excitados se saturan, con la constante ζ(3/2) = 2.612 saliendo de la integral de conteo.',
        approach:
          'Contar cuántos bosones caben en los estados excitados: N_exc = V·g_{3/2}(z)/λ³, que a lo más da Vζ(3/2)/λ³ cuando z llega a 1. La saturación define T_c: despejar T de nλ³(T_c) = ζ(3/2).',
        steps: [
          {
            title: 'Paso 1 · La pregunta de capacidad',
            text:
              'Toda la mitad de Bose de la tarea es una pregunta de aforo: ¿cuántos bosones caben en los asientos EXCITADOS (energía > 0)? Al enfriar, los bosones prefieren asientos bajos y la población de excitados se llena. Los Problemas 7–10 son el mismo argumento de saturación aplicado a cuatro preguntas distintas — y este es el paso que lo funda: contar la muchedumbre excitada.',
          },
          {
            title: 'Paso 2 · La tapa: por qué z no pasa de 1',
            text:
              'La ocupación del asiento base (con el cero de energía en ε₀ = 0) es la del Problema 6 evaluada allí: $1/(z^{-1}-1)$. Si $z > 1$, el denominador se vuelve negativo — absurdo (ocupación negativa). Así que $z \\le 1$, μ ≤ 0: el tanque de asientos excitados tiene una **tapa en z = 1** (μ llega a 0 desde abajo). Esa tapa es la madre de toda la física de la condensación.',
          },
          {
            title: 'Paso 3 · El conteo de excitados',
            text:
              'La población excitada es la suma de las ocupaciones medias del Problema 6 sobre todos los niveles, con la celda del espacio de momentos y cáscaras esféricas (las Herramientas 6 y 1 del primer):\n\n$$N_{\\text{exc}} = \\frac{V}{(2\\pi\\hbar)^3}\\,4\\pi \\int_0^{\\infty} \\frac{p^2\\,dp}{z^{-1}e^{\\beta p^2/2m}-1}.$$\n\nLéela pieza por pieza: asientos × ocupación media, sumado en capas esféricas. No hay nada aquí que no hayas visto ya — es el conteo del Problema 1 con la ocupación de Bose en vez del escalón.',
          },
          {
            title: 'Paso 4 · El cambio de variable que trae la temperatura',
            text:
              'Con $x \\equiv \\beta p^2/2m$ (la Herramienta 3), $p^2\\,dp = (2mk_BT)^{3/2}\\,x^{1/2}\\,dx/2$: TODA la temperatura del problema queda en el prefactor, y el resto es la función estándar\n\n$$\\int_0^{\\infty} \\frac{x^{1/2}\\,dx}{z^{-1}e^x-1}.$$\n\nEsta sustitución es LA razón por la que van a aparecer los ζ: las integrales de la familia Γ·ζ son su forma cerrada.',
          },
          {
            title: 'Paso 5 · La serie geométrica (otra vez) y la g_{3/2}',
            text:
              'Expandir $1/(z^{-1}e^x-1) = \\sum_{l=1}^{\\infty} z^l e^{-lx}$ (la herramienta del Problema 6) e integrar término a término: $\\int_0^{\\infty} x^{1/2}e^{-lx}dx = \\Gamma(3/2)\\,l^{-3/2}$. La suma recompone la función de Bose de Tong: $\\Gamma(3/2)\\sum_l z^l/l^{3/2} = \\Gamma(3/2)\\,g_{3/2}(z)$, y los prefactores se reúnen en $\\lambda^{-3} = (mk_BT/2\\pi\\hbar^2)^{3/2}$:\n\n$$N_{\\text{exc}} = \\frac{V}{\\lambda^3}\\,g_{3/2}(z), \\qquad \\lambda = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}.$$\n\nLectura: «número de asientos excitados» = (volumen por borrón térmico) × g_{3/2}(z).',
          },
          {
            title: 'Paso 6 · La saturación: el aforo tiene un máximo',
            text:
              'Al enfriar a n fija, $\\lambda \\propto T^{-1/2}$ crece y $V/\\lambda^3$ SE ENCOGE: el aforo baja como $T^{3/2}$. El máximo se alcanza pegado a la tapa $z = 1$, donde $g_{3/2}(1) = \\zeta(3/2) = 2.612$:\n\n$$N_{\\text{exc}}^{\\max} = \\frac{V\\,\\zeta(3/2)}{\\lambda^3}.$$\n\nEse es el número-firma del curso: el aforo 3D de asientos excitados es FINITO. (Que sea finito es lo que en el Problema 10 verá romperse en 2D.)',
          },
          {
            title: 'Paso 7 · Definir T_c y despejar',
            text:
              '$T_c$ es la temperatura más baja a la que TODAVÍA todos los N bosones caben en los excitados — justo cuando el aforo tocado en la tapa vale N:\n\n$$N = \\frac{V\\,\\zeta(3/2)}{\\lambda^3(T_c)} \\quad\\Longleftrightarrow\\quad n\\lambda^3(T_c) = \\zeta(3/2).$$\n\nDespejando ($n = \\zeta(3/2)(mk_BT_c/2\\pi\\hbar^2)^{3/2}$, elevar a 2/3 y aislar $T_c$):\n\n$$T_c = \\frac{2\\pi\\hbar^2}{mk_B}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}.$$\n\nLectura del resultado: MÁS denso (n grande) o MÁS liviana (m chica) → T_c más ALTA y alcanzable.',
          },
          {
            title: 'Paso 8 · La lectura física y el rubidio del Nobel',
            text:
              '$n\\lambda^3 \\approx 2.6$ dice que la condensación empieza cuando el borrón cuántico $\\lambda$ se hace comparable a la separación media entre partículas $n^{-1/3}$: las ondas de materia se solapan y las identidades individuales se pierden. La escala real: para el rubidio-87 de Cornell–Wieman (Nobel 2001, el experimento que la Nota 30 cita), $m = 1.443\\times10^{-25}$ kg y $n \\sim 2.5\\times10^{20}$ m⁻³ dan $T_c \\approx 7\\times10^{-7}$ K — microkelvin. (El He-4 sí condensa a 2.17 K, pero como líquido interactuante, no como el gas ideal de la tarea: por eso el «sí» del helio y el «casi nunca» de los gases fríos.)',
          },
        ],
        result: 'n\\lambda^3(T_c) = \\zeta(3/2) = 2.612 \\quad\\Rightarrow\\quad T_c = \\frac{2\\pi\\hbar^2}{mk_B}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}, \\qquad \\lambda = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}',
      },
    ],
    keyFormulas: [
      { label: 'El aforo de excitados', latex: 'N_{\\text{exc}} = \\frac{V}{\\lambda^3}\\,g_{3/2}(z)', note: 'Cuenta partículas; su máximo (z = 1) es Vζ(3/2)/λ³.' },
      { label: 'La condición de saturación', latex: 'n\\lambda^3 = \\zeta(3/2) = 2.612', note: 'El borrón térmico alcanza al espaciado medio: empieza la condensación.' },
      { label: 'La temperatura crítica', latex: 'T_c = \\frac{2\\pi\\hbar^2}{mk_B}\\left(\\frac{n}{\\zeta(3/2)}\\right)^{2/3}', note: 'LA fórmula-firma del examen final.' },
      { label: 'El aforo máximo baja al enfriar', latex: 'N_{\\text{exc}}^{\\max} = \\frac{V\\,\\zeta(3/2)}{\\lambda^3} \\propto T^{3/2}', note: 'λ ∝ T^{−1/2} al cubo: el 3/2 de todo el bloque Bose nace aquí.' },
    ],
    tongNote:
      'Aquí aparece todo el diccionario de Tong en una sola derivación: la fugacidad z (con su tapa z = 1), la longitud de onda térmica λ concentrando TODA la dependencia térmica, la familia g_n(z) (naciendo de la serie geométrica del Problema 6) y su valor en la frontera g_n(1) = ζ(n). La regla z·dg_n/dz = g_{n−1} es la escalera con la que la Nota 29 sube y baja toda la termodinámica del gas de Bose.',
    examTips: [
      'La derivación-firma del examen final (la EVAL del lote la marca como reproducción esperada de la Nota 30): practícala entera — conteo, cambio de variable, serie, saturación, despeje — en unos quince minutos.',
      'El argumento de saturación EN PALABRAS («los excitados tienen aforo máximo Vζ(3/2)/λ³; al enfriar el aforo baja; en T_c se llena») es la conceptual que acompaña a la fórmula.',
      'De memoria operativa: ζ(3/2) = 2.612 — el número-firma del curso; su ausencia en la fórmula final delata una ruta incompleta.',
    ],
    commonMistakes: [
      'Contar con g_{5/2} (el piso de la presión, Nota 29) en vez de g_{3/2} (el piso de las partículas): la T_c saldría con ζ(5/2).',
      'Resolver nλ³ = ζ(3/2) con el exponente al revés: T_c lleva 2/3 (viene de despejar λ³ ∝ 1/T^{3/2}).',
      'Afirmar que z puede pasarse de 1 para «acomodar más partículas»: la ocupación del estado base saldría negativa — la tapa es física, no contable.',
    ],
    selfTest: [
      {
        q: '¿Por qué la fugacidad z no puede pasar de 1 en un gas de Bose?',
        a: 'Porque la ocupación del nivel base, 1/(z^{−1}−1), sería negativa si z > 1: absurdo. La tapa z = 1 es la madre del argumento de saturación.',
      },
      {
        q: 'Al enfriar a n fija, ¿el aforo de asientos excitados crece o se encoge?',
        a: 'Se encoge: N_exc = Vζ(3/2)/λ³ y λ ∝ T^{−1/2}, así que N_exc ∝ T^{3/2} baja al enfriar.',
      },
      {
        q: '¿Por qué los experimentos de BEC necesitan microkelvin y no basta con helio líquido a 2 K?',
        a: 'T_c ∝ n^{2/3}/m: los átomos de álcali son MUY pesados frente al He-4 y las densidades de trampa son bajas (Rb-87: ~10⁻⁷ K). El He-4 condensa a 2.17 K pero es un líquido interactuante, no el gas ideal de la tarea.',
      },
    ],
    links: [
      { label: 'Nota 30 · El gas de Bose y la condensación (T_c)', lessonId: 'sm-30' },
      { label: 'Nota 29 · El gas ideal de Bose revisitado', lessonId: 'sm-29' },
      { label: 'Nota 30+ · BEC según Schwartz (Harvard)', lessonId: 'sm-30p' },
    ],
  },
  {
    id: 'hw5-8',
    number: 8,
    title: 'La fracción de condensado: 1 − (T/T_c)^{3/2}',
    tagline: 'Bajo T_c el aforo de excitados decrece como T^{3/2} y el sobrante cae al estado base: la curva-firma del condensado.',
    difficulty: 1,
    topics: ['BEC', 'Fracción de condensado', 'Saturación', 'Estado base macroscópico'],
    statement:
      'Show that for $T < T_c$,\n\n$$\\frac{N_0}{N} = 1 - \\left( \\frac{T}{T_c} \\right)^{3/2}.$$',
    parts: [
      {
        id: 'hw5-8-i',
        label: '(i)',
        prompt: 'Show that for T < T_c, N₀/N = 1 − (T/T_c)^{3/2}.',
        asks: 'Qué fracción del gas vive en el estado base debajo de T_c: el aforo de excitados (lleno, con z clavada en 1) decrece como T^{3/2} y el sobrante cae al asiento ε = 0.',
        approach:
          'Debajo de T_c los excitados están saturados: N_exc(T) = Vζ(3/2)/λ³(T). Comparar ese aforo a T con su valor a T_c (que por definición es N) y restar: N₀ = N − N_exc. La analogía: discoteca con aforo y antro de capacidad ilimitada.',
        steps: [
          {
            title: 'Paso 1 · Debajo de T_c: los excitados llenos, z clavada en 1',
            text:
              'Por debajo de $T_c$ los asientos excitados están SATURADOS: z no puede crecer más (la tapa del Problema 7), así que queda clavada en 1 mientras el sobrante cae al asiento base. El aforo a temperatura T es la fórmula del Problema 7 evaluada en la tapa:\n\n$$N_{\\text{exc}}(T) = \\frac{V\\,\\zeta(3/2)}{\\lambda^3(T)}.$$\n\nLa imagen: la discoteca de excitados con el aforo puesta, y el antro paralelo (el asiento base, ε = 0) de capacidad ilimitada — los bosones pueden amontonarse sin tope.',
          },
          {
            title: 'Paso 2 · Comparar los dos aforos',
            text:
              'A $T_c$, por definición, TODOS los N caben en excitados: $N = V\\zeta(3/2)/\\lambda^3(T_c)$. Dividiendo la fórmula del Paso 1 entre esta, los $V$ y los $\\zeta(3/2)$ se cancelan:\n\n$$\\frac{N_{\\text{exc}}(T)}{N} = \\frac{\\lambda^3(T_c)}{\\lambda^3(T)} = \\left(\\frac{T}{T_c}\\right)^{3/2},$$\n\nusando $\\lambda \\propto T^{-1/2}$ dos veces ($\\lambda^3 \\propto T^{-3/2}$, y el cociente al derecho queda $(T/T_c)^{3/2}$). Una línea — no hay más álgebra.',
          },
          {
            title: 'Paso 3 · Conservación de la gente',
            text:
              'El total N no cambia (es fijo del problema): la gente que ya no cabe en la discoteca cae al asiento base,\n\n$$N_0 = N - N_{\\text{exc}}(T) \\quad\\Rightarrow\\quad \\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}.$$\n\nEsa población macroscópica del asiento base ES el condensado.',
          },
          {
            title: 'Paso 4 · El exponente 3/2 y el número a media temperatura',
            text:
              'El 3/2 NO es negociable y conviene saber de dónde sale: es el $T^{-1/2}$ de la longitud de onda térmica elevado al cubo. A $T = T_c/2$ la fracción condensada ya es $1 - (1/2)^{3/2} \\approx 0.646$: casi dos tercios del gas en el estado fundamental a la MITAD de la temperatura crítica — la curva es empinada cerca de $T_c$ y luego se aplana hacia 1.',
          },
          {
            title: 'Paso 5 · El detalle fino: cómo carga el estado base',
            text:
              'La ocupación del asiento base es $z/(1-z)$ (el Problema 6 en ε = 0). Para que sea macroscópica ($N_0 \\sim 10^{23}$), z tiene que estar pegadísima a 1: $z = 1 - \\mathcal{O}(1/N_0)$. La diferencia es despreciable para la integral de excitados (por eso allí usamos z = 1 sin culpa) pero es JUSTO lo que concentra $N_0$ partículas abajo. Un algo infinitesimal cargando un número macroscópico: el sello matemático de una transición de fase (el profesor lo comenta en la Nota 30, págs. 6–7).',
          },
        ],
        result: 'N_{\\text{exc}}(T) = N\\left(\\frac{T}{T_c}\\right)^{3/2} \\quad\\Rightarrow\\quad \\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}',
      },
    ],
    keyFormulas: [
      { label: 'El aforo lleno bajo T_c', latex: 'N_{\\text{exc}}(T) = \\frac{V\\,\\zeta(3/2)}{\\lambda^3(T)} = N\\left(\\frac{T}{T_c}\\right)^{3/2}', note: 'z = 1 clavada: el aforo baja como T^{3/2} al enfriar.' },
      { label: 'La curva-firma del condensado', latex: '\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}', note: 'A T_c/2 ya hay ~65% condensado.' },
      { label: 'La ocupación del asiento base', latex: '\\bar{n}(\\varepsilon = 0) = \\frac{z}{1-z}', note: 'Macroscópica solo con z = 1 − O(1/N₀): el sello de la transición.' },
    ],
    examTips: [
      'La comparación de aforos es UNA línea de álgebra (dividir y cancelar V y ζ): el crédito está en escribir las dos fórmulas del aforo y el argumento de conservación N₀ = N − N_exc.',
      'El examen pedirá la cadena del exponente: λ ∝ T^{−1/2} ⇒ λ³ ∝ T^{−3/2} ⇒ N_exc ∝ T^{3/2}. Escríbela explícita — es la parte que más preguntan.',
      'Conceptual en una frase: «la discoteca de excitados tiene aforo, el asiento base no: el sobrante cae al piso ε = 0 y esa población macroscópica ES el condensado».',
    ],
    commonMistakes: [
      'Poner exponente 1 o 3: el 3/2 viene de elevar al CUBO el T^{−1/2} de la longitud de onda térmica — no de otra parte.',
      'Pensar que μ sigue bajando bajo T_c: no — z queda clavada en 1 (pegada por debajo), y lo que cambia con T es el reparto, no la fugacidad.',
      'Incluir el condensado dentro de la integral de excitados: la integral solo ve excitados (el nivel base tiene medida cero); el condensado se maneja aparte, con N₀ = N − N_exc.',
    ],
    selfTest: [
      {
        q: '¿Por qué el exponente es exactamente 3/2?',
        a: 'Porque el aforo es Vζ(3/2)/λ³ y λ³ ∝ T^{−3/2}: la capacidad de la «discoteca» baja como T^{3/2}. El 3/2 nace de elevar al cubo el T^{−1/2} de la longitud de onda térmica.',
      },
      {
        q: 'Si z está clavada en 1 bajo T_c, ¿cómo cambia N cuando cambia T?',
        a: 'N total no cambia (es fijo): cambia el reparto — N_exc(T) baja como T^{3/2} y el sobrante cae al condensado N₀ = N − N_exc.',
      },
      {
        q: 'A T = T_c/2, ¿qué fracción está condensada?',
        a: '1 − (1/2)^{3/2} ≈ 0.646: casi dos tercios de las partículas ya están en el estado fundamental.',
      },
    ],
    links: [
      { label: 'Nota 30 · El gas de Bose y la condensación (fracción de condensado)', lessonId: 'sm-30' },
      { label: 'Nota 30+ · BEC según Schwartz (Harvard)', lessonId: 'sm-30p' },
    ],
  },
  {
    id: 'hw5-9',
    number: 9,
    title: 'La energía interna bajo T_c: la contabilidad de los excitados',
    tagline: 'El condensado no aporta energía: U = (número de excitados) × (energía media por excitado), con el número-firma ζ(5/2)/ζ(3/2) = 0.513.',
    difficulty: 2,
    topics: ['BEC', 'Energía interna', 'ζ(5/2)', 'C_V ∝ T^{3/2}', 'Tercer principio'],
    statement:
      'Show that\n\n$$U = \\frac{3}{2} N k_B T \\, \\frac{\\zeta(5/2)}{\\zeta(3/2)} \\left( \\frac{T}{T_c} \\right)^{3/2}.$$',
    parts: [
      {
        id: 'hw5-9-i',
        label: '(i)',
        prompt: 'Show that U = (3/2)·N·k_B·T·[ζ(5/2)/ζ(3/2)]·(T/T_c)^{3/2}.',
        asks: 'La energía interna debajo de T_c: el condensado no aporta (ε = 0) y los excitados — que son N(T/T_c)^{3/2} — llevan en promedio 0.770·k_BT cada uno.',
        approach:
          'Escribir U como la integral de ε contra la ocupación de Bose con μ = 0 (z = 1 clavada), hacer el mismo cambio x = βp²/2m del Problema 7 (ahora la integral trae x^{3/2} → ζ(5/2)) y multiplicar por el N_exc del Problema 8. Estructura: U = (número de excitados) × (energía media por excitado).',
        steps: [
          {
            title: 'Paso 1 · La sorpresa: el condensado no aporta energía',
            text:
              'Las partículas del asiento base están en el nivel de energía nula (el cero de energía del problema está en el nivel base de la caja): acumular la gente que sea ahí cuesta CERO energéticamente. Toda la energía interna la lleva la muchedumbre que quedó en los excitados.\n\nDe ahí la estructura del resultado: U = (número de excitados) × (energía media por excitado). Si entiendes esa frase, ya entiendes el problema; lo demás es contabilidad.',
          },
          {
            title: 'Paso 2 · La integral de la energía',
            text:
              'Con z clavada en 1 bajo $T_c$ (μ = 0), la energía de los excitados es el conteo del Problema 7 con el peso extra $p^2/2m$:\n\n$$U = \\frac{V}{(2\\pi\\hbar)^3}\\,4\\pi \\int_0^{\\infty} \\frac{p^2}{2m}\\,\\frac{p^2\\,dp}{e^{\\beta p^2/2m}-1}.$$\n\nMisma celda, mismas cáscaras, mismo cambio de variable — solo cambia el peso: de contar asientos a sumar su energía.',
          },
          {
            title: 'Paso 3 · El mismo cambio de variable, un piso más arriba',
            text:
              'Con $x = \\beta p^2/2m$: $p^2/2m = k_BT\\,x$ y $p^2\\,dp = (2mk_BT)^{3/2}x^{1/2}dx/2$. El peso de energía suma UNA potencia de x al integrando, que pasa de $x^{1/2}$ (el conteo del Problema 7) a $x^{3/2}$:\n\n$$U \\propto \\int_0^{\\infty} \\frac{x^{3/2}\\,dx}{e^x - 1} = \\Gamma(5/2)\\,\\zeta(5/2) = \\frac{3\\sqrt{\\pi}}{4}\\,\\zeta(5/2),$$\n\ncon $\\zeta(5/2) = 1.341$ — la Herramienta 5 de la familia Γ·ζ, un piso de escalera arriba del conteo.',
          },
          {
            title: 'Paso 4 · Reunir el prefactor: la forma (3/2)k_BT·aforo',
            text:
              'Los prefactores se ensamblan igual que en el Problema 7 (el $\\lambda^{-3}$ se come toda la dependencia térmica) y queda\n\n$$U = \\frac{3}{2}\\,V k_B T\\,\\frac{\\zeta(5/2)}{\\lambda^3}.$$\n\nLa estructura es la del gas clásico — $\\tfrac{3}{2}k_BT$ por cabeza — pero la «cabeza» ahora es el aforo $V/\\lambda^3$ pesado con $\\zeta(5/2)$ en vez de contar con $\\zeta(3/2)$: el amontonamiento en energías bajas rebaja el promedio.',
          },
          {
            title: 'Paso 5 · La energía media por excitado',
            text:
              'Dividiendo entre $N_{\\text{exc}} = V\\zeta(3/2)/\\lambda^3$:\n\n$$\\langle\\varepsilon\\rangle_{\\text{exc}} = \\frac{3}{2}k_BT\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)} = 0.770\\,k_BT.$$\n\nEs MENOR que el clásico $(3/2)k_BT$: la distribución de Bose se acumula en energías bajas. El prefactor $\\zeta(5/2)/\\zeta(3/2) = 1.341/2.612 = 0.513$ es solo la proporción entre las dos integrales de Bose (energía/conteo).',
          },
          {
            title: 'Paso 6 · Insertar el N_exc del Problema 8',
            text:
              'Los excitados son $N_{\\text{exc}} = N(T/T_c)^{3/2}$ (Problema 8). Multiplicando las dos piezas ya calculadas:\n\n$$U = \\frac{3}{2}\\,N k_B T\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}.$$\n\nDos piezas de los Problemas 7 y 8, una multiplicación — así se cierra la contabilidad.',
          },
          {
            title: 'Paso 7 · La consecuencia estrella: C_V ∝ T^{3/2}',
            text:
              'Derivando: $C_V = \\frac{15}{4}Nk_B\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}$, que vale 0 en T = 0 (el tercer principio, cumplido) y $\\approx 1.93\\,Nk_B$ en $T_c$ — POR ENCIMA del clásico $3/2$: justo antes de condensar, el gas de Bose absorbe más que uno clásico. $U$ y $C_V$ son continuos en $T_c$, pero la PENDIENTE de $C_V$ salta: transición de segundo orden, sin calor latente (la gráfica que el profesor dibuja en la Nota 30, pág. 6). La comparación gemela para el examen: fermiones lineales $(\\pi^2/2)(T/T_F)$ (Problema 4), bosones $T^{3/2}$ con 0.770 — la respuesta cuántica gemela al mismo experimento de calentar.',
          },
        ],
        result: 'U = \\frac{3}{2}\\,N k_B T\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2}, \\qquad \\frac{\\zeta(5/2)}{\\zeta(3/2)} = 0.513, \\qquad \\langle\\varepsilon\\rangle_{\\text{exc}} = 0.770\\,k_BT',
      },
    ],
    keyFormulas: [
      { label: 'La energía de los excitados', latex: 'U = \\frac{3}{2}\\,V k_B T\\,\\frac{\\zeta(5/2)}{\\lambda^3}', note: 'Bajo T_c, con μ = 0: el condensado aporta cero.' },
      { label: 'La energía media por excitado', latex: '\\langle\\varepsilon\\rangle_{\\text{exc}} = \\frac{3}{2}k_BT\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)} = 0.770\\,k_BT', note: 'Por debajo del clásico (3/2)k_BT: el amontonamiento en energías bajas.' },
      { label: 'El C_V bajo T_c', latex: 'C_V = \\frac{15}{4}Nk_B\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac{T}{T_c}\\right)^{3/2} \\approx 1.93\\,Nk_B \\text{ en } T_c', note: 'Crece como T^{3/2}: cumple el tercer principio y supera al clásico en T_c.' },
    ],
    tongNote:
      'La escalera de los g_n en acción: la integral de conteo es $g_{3/2}(1) = \\zeta(3/2)$ (Problema 7) y la de energía $g_{5/2}(1) = \\zeta(5/2)$ — un piso de diferencia, exactamente como N y P en la Nota 29 ($n\\lambda^3 = g_{3/2}$, $P\\lambda^3/k_BT = g_{5/2}$). La regla $z\\,dg_n/dz = g_{n-1}$ es lo que conecta los pisos.',
    examTips: [
      'La frase-estructura del resultado es la clave para no perderse: U = (número de excitados) × (energía media por excitado) — dos piezas ya calculadas en los Problemas 7 y 8.',
      'El prefactor ζ(5/2)/ζ(3/2) = 0.513 (con el 3/2 delante: 0.770) es el número-firma de este problema: tenerlo a mano delata la ruta completa.',
      'La comparación gemela en una frase: los fermiones crecen lineales (π²/2)(T/T_F) y los bosones como T^{3/2} con 0.770 — la conceptual comparativa más probable del final.',
    ],
    commonMistakes: [
      'Sumarle la energía del condensado: sus partículas están en ε = 0 y aportan CERO — la energía la lleva solo la discoteca de excitados.',
      'Usar la integral x^{1/2} (la del conteo) en la energía: aquí el peso extra p²/2m sube el exponente a x^{3/2} — de ζ(3/2) a ζ(5/2).',
      'Decir que C_V «salta» en T_c: C_V es continuo (vale 1.93Nk_B); lo que salta es su PENDIENTE — transición de segundo orden, sin calor latente.',
    ],
    selfTest: [
      {
        q: '¿Por qué el condensado no aporta a U?',
        a: 'Porque sus partículas están en el nivel de energía nula (ε = 0, el cero de energía del problema): habrá las que haya, su energía suma cero.',
      },
      {
        q: '¿De dónde sale el prefactor ζ(5/2)/ζ(3/2) ≈ 0.51?',
        a: 'De dividir la integral de Bose con peso x^{3/2} (energía) entre la de x^{1/2} (conteo): Γ(5/2)ζ(5/2) / Γ(3/2)ζ(3/2) = (3/2)·1.341/2.612 ≈ 0.513.',
      },
      {
        q: '¿C_V del gas de Bose bajo T_c crece o decrece con T, y con qué potencia?',
        a: 'Crece como T^{3/2} (derivando U): vale 0 en T = 0 (cumple el tercer principio) y ≈1.93Nk_B en T_c.',
      },
    ],
    links: [
      { label: 'Nota 31 · C_V y transición del gas de Bose', lessonId: 'sm-31' },
      { label: 'Nota 30 · El gas de Bose y la condensación', lessonId: 'sm-30' },
      { label: 'Nota 27 · C_V de metales (Sommerfeld)', lessonId: 'sm-27' },
    ],
  },
  {
    id: 'hw5-10',
    number: 10,
    title: 'Por qué no hay BEC en un gas ideal 2D homogéneo',
    tagline: 'La única demostración de imposibilidad del banco: en 2D el aforo excitado diverge como −ln(1−z) y la saturación jamás llega.',
    difficulty: 3,
    topics: ['BEC', 'Densidad de estados', 'Dos dimensiones', 'Divergencia logarítmica', 'Límites del modelo ideal'],
    statement:
      'Show that Bose-Einstein condensation cannot occur in a homogeneous two-dimensional ideal gas.',
    parts: [
      {
        id: 'hw5-10-i',
        label: '(i)',
        prompt: 'Show that Bose-Einstein condensation cannot occur in a homogeneous two-dimensional ideal gas.',
        asks: 'La demostración de imposibilidad: en 2D el aforo de excitados es ILIMITADO (g₁(z) = −ln(1−z) → ∞ cuando z → 1), así que nunca se satura: siempre hay z < 1 que acomoda todo el gas y jamás se fuerza el condensado.',
        approach:
          'Repetir el conteo del Problema 7 en 2D: la medida es p·dp (anillo, no cáscara) y el aforo sale con g₁(z), que diverge logarítmicamente al llegar z → 1. Sin saturación no hay T_c. Contraste con 3D, donde el aforo ζ(3/2) es finito.',
        steps: [
          {
            title: 'Paso 1 · La misma pregunta, el final opuesto',
            text:
              'En 3D (Problema 7) preguntamos «¿cuánta gente cabe en los asientos excitados?» y la respuesta era UN NÚMERO FINITO, $V\\zeta(3/2)/\\lambda^3$: al enfriar el aforo bajaba y en $T_c$ la gente empezaba a caer al asiento base (condensación). En 2D la misma pregunta responderá INFINITO. Conviene revisar el argumento 3D pieza por pieza para ver exactamente cuál muere.',
          },
          {
            title: 'Paso 2 · El conteo 2D: anillos en vez de cáscaras',
            text:
              'En dos dimensiones (área A) la celda del espacio de momentos es $(2\\pi\\hbar)^2/A$ y la medida es el ANILLO entre p y p+dp, de área $2\\pi p\\,dp$ — un factor de p MENOS que la cáscara 3D $4\\pi p^2dp$:\n\n$$N_{\\text{exc}} = \\frac{A}{(2\\pi\\hbar)^2}\\,2\\pi\\int_0^{\\infty} \\frac{p\\,dp}{z^{-1}e^{\\beta p^2/2m}-1}.$$\n\nEse factor de p que falta es el que en 3D amortiguaba el origen — y aquí ya no está.',
          },
          {
            title: 'Paso 3 · El cambio de variable se simplifica (y eso es malo)',
            text:
              'Con $x = \\beta p^2/2m$ sale $p\\,dp = mk_BT\\,dx$ (la raíz del 3D se cancela: una potencia de x menos). El aforo queda\n\n$$N_{\\text{exc}} = \\frac{A\\,m k_BT}{2\\pi\\hbar^2}\\,g_1(z) = \\frac{A}{\\lambda^2}\\,g_1(z), \\qquad g_1(z) = \\int_0^{\\infty} \\frac{dx}{z^{-1}e^x - 1},$$\n\nla misma gramática de aforo del Problema 7 pero un piso abajo en la escalera de los $g_n$ — y ese piso es el problemático.',
          },
          {
            title: 'Paso 4 · El asesino: g₁(z) = −ln(1−z) diverge',
            text:
              'Expandiendo la geométrica del Problema 6, $g_1(z) = \\sum_{l=1}^{\\infty} z^l/l = -\\ln(1-z)$, que crece sin cota cuando $z \\to 1^-$ (en $z = 1$ exacto, la integral es $\\int dx/(e^x-1) \\sim \\int dx/x$ cerca del origen: el LOGARITMO — lento, pero divergente).\n\nLectura física: el asiento base está rodeado de una corteza infinitamente ancha de asientos casi gratuitos ($g(\\varepsilon) \\propto \\varepsilon^0$ constante en 2D: nunca se apaga en $\\varepsilon \\to 0$), y esa corteza absorbe cualquier N.',
          },
          {
            title: 'Paso 5 · Por qué el 3D se salvaba: la densidad de estados',
            text:
              'En dimensión d general, $g(\\varepsilon) \\propto \\varepsilon^{d/2-1}$. En 3D es $\\varepsilon^{1/2}$: el peso se APAGA en el origen y la integral de aforo converge ($\\Gamma(3/2)\\zeta(3/2)$, que necesita el exponente 1/2 amortiguando). En 2D es $\\varepsilon^0$: no se apaga nunca. En 1D sería $\\varepsilon^{-1/2}$: diverge todavía peor. El criterio compacto: el conteo a z = 1 converge solo si $d/2 > 1$, o sea **d > 2** — la condensación necesita dimensión.',
          },
          {
            title: 'Paso 6 · El argumento cerrado: nunca hay saturación',
            text:
              '$N_{\\text{exc}}(z) = (A/\\lambda^2)\\,g_1(z)$ es ILIMITADO cuando $z \\to 1^-$. Por eso, para CUALQUIER densidad n y CUALQUIER temperatura T > 0 existe una $z < 1$ (un μ < 0) que acomoda TODAS las partículas en los estados excitados: el argumento de saturación del Problema 7 jamás se dispara, por frío que esté el gas. Sin saturación no hay $T_c$ finita ni ocupación macroscópica del estado base: **no hay condensación**. En el idioma de la discoteca: el antro 2D tiene aforo infinito — el desborde que en 3D creó el condensado aquí nunca ocurre.',
          },
          {
            title: 'Paso 7 · La letra pequeña honesta (si el profesor sondea)',
            text:
              'Dos matices que suman puntos. Primero: la divergencia es LOGARÍTMICA y lenta, y un gas 2D real con interacción débil sí tiene una transición de Berezinskii–Kosterlitz–Thouless a T finita — pero ESA no es una condensación (vórtices y fase, sin ocupación macroscópica del base). Segundo: si rompes la homogeneidad la respuesta cambia — en una trampa armónica la densidad de estados decae, el aforo vuelve a ser finito y los gases 2D SÍ condensan (el régimen de los átomos fríos en discos planos). El «no» de este problema es exclusivo del gas ideal homogéneo. Resumen de examen en una frase: «en 2D el conteo de excitados diverge como −ln(1−z): nunca se satura, no hay T_c».',
          },
        ],
        result: 'n\\lambda^2 = g_1(z) = -\\ln(1-z) \\to \\infty \\;\\; (z \\to 1^-) \\quad\\Rightarrow\\quad \\text{sin saturación, sin } T_c: \\text{ no hay BEC en 2D homogéneo}',
      },
    ],
    keyFormulas: [
      { label: 'La función de Bose de orden 1', latex: 'g_1(z) = -\\ln(1-z)', note: 'El miembro fronterizo de la familia: diverge cuando z → 1⁻.' },
      { label: 'El aforo 2D', latex: 'n\\lambda^2 = g_1(z) \\;\\; (\\text{ilimitado})', note: 'Los excitados pueden acomodar cualquier densidad: jamás se llenan.' },
      { label: 'La densidad de estados en d dimensiones', latex: 'g(\\varepsilon) \\propto \\varepsilon^{d/2-1}', note: '3D: ε^{1/2} amortigua · 2D: ε⁰ constante · 1D: ε^{−1/2} diverge.' },
      { label: 'El criterio de dimensión', latex: '\\zeta(d/2) \\text{ converge} \\Leftrightarrow d > 2', note: 'BEC de gas ideal homogéneo solo en más de dos dimensiones.' },
    ],
    tongNote:
      'El miembro fronterizo de la familia $g_n(z)$: para cada $z < 1$ todas las $g_n$ son finitas (la serie $\\sum z^l/l^n$ converge), pero EN $z = 1$ solo convergen las de orden $n > 1$ — $g_1(1)$ es la serie armónica $\\sum 1/l$, la divergente famosa. Toda la física de este problema cabe en esa línea: el aforo 3D es $\\zeta(3/2)$ (finito), el 2D es $\\zeta(1)$ (infinito).',
    examTips: [
      'Es la única «demostración de imposibilidad» del banco (la EVAL la marca como candidata conceptual del final): entender los LÍMITES del modelo ideal es exactamente el músculo que el profesor evalúa.',
      'Presenta el contraste 3D↔2D en una línea: «la misma integral de aforo vale ζ(3/2) en 3D y −ln(1−z) en 2D — finita contra infinita».',
      'La letra pequeña suma puntos: la transición BKT con interacciones (que NO es BEC) y el sí del gas 2D en trampa armónica (porque su densidad de estados decae).',
    ],
    commonMistakes: [
      'Decir que «la integral diverge para cualquier z»: falso — para cada z < 1 la g₁(z) es finita. Lo que es ILIMITADO es su límite cuando z → 1⁻: la divergencia vive en el punto de saturación.',
      'Confundir la BKT bidimensional con una condensación: BKT es vórtices y fase, sin ocupación macroscópica del estado base.',
      'Concluir de aquí que «nada se condensa en 2D»: el gas de trampa armónica 2D SÍ condensa — el «no» es exclusivo del gas ideal homogéneo.',
    ],
    selfTest: [
      {
        q: '¿Qué cambia de las cáscaras esféricas al pasar de 3D a 2D, y por qué es letal?',
        a: 'El peso de asientos pasa de p²dp (cáscara) a p·dp (anillo): un factor p menos cerca de p = 0, y ese factor era el que amortiguaba el integrando en el origen. Sin él, la integral de bajísima energía es ∫dx/x: divergente.',
      },
      {
        q: '¿Dónde exactamente falla el argumento del Problema 7 en 2D?',
        a: 'En el paso «la integral de aforo a z = 1 es FINITA (ζ(3/2))». En 2D es infinita (−ln(1−z)), así que nunca hay saturación y nunca se define T_c.',
      },
      {
        q: '¿Un gas 2D en trampa armónica también se niega a condensar?',
        a: 'No: la trampa cambia la densidad de estados (decae en vez de ser constante), el aforo vuelve a ser finito y SÍ hay condensación. El «no» es exclusivo del gas ideal homogéneo.',
      },
    ],
    links: [
      { label: 'Nota 30 · El gas de Bose y la condensación (límites del conteo)', lessonId: 'sm-30' },
      { label: 'Nota 29 · El gas ideal de Bose revisitado', lessonId: 'sm-29' },
      { label: 'Nota 30+ · BEC según Schwartz (Harvard)', lessonId: 'sm-30p' },
    ],
  },
]

export const HW5_SET: SmProblemSet = {
  id: 'hw5',
  kind: 'homework',
  label: 'Homework 5',
  title: 'Gas de Fermi ideal, gas de Bose ideal y condensación — el pronóstico del final',
  subtitle: 'El tramo que el propio profesor tituló como el clímax del curso: 5 problemas de gas de Fermi (E_F, U₀ = (3/5)NE_F, T_F, Sommerfeld, presión de degeneración) y 5 de Bose/BEC (distribución, T_c, fracción de condensado, U bajo T_c, no-BEC en 2D).',
  date: 'Hand-out 5-nov-2026 · Hand-in 26-nov-2026',
  source: 'Enunciados de tarea del curso (Prof. Eduardo V. Ludena). Las resoluciones adaptan el solucionario didáctico propio de la Tarea 5 (material del usuario producido en una sesión anterior de este proyecto): solución-entrega + explicación paso a paso.',
  coverage: 'Notas 25–31',
  examWeight: 1,
  note: 'Si el midterm reprodujo las notas de su tramo, el final reproducirá las de este: la tarea ES el tramo, elegida por el propio profesor. Las tres derivaciones-firma: T_c con ζ(3/2), fracción de condensado y C_V lineal vía Sommerfeld.',
  problems: HW5_PROBLEMS,
}
