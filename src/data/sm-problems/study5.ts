// ════════════════════════════════════════════════════════════════════════════
// SET «Study Problems Set # 5» — el repaso ampliado 5+5+5 (un bloque por ensamble).
// ════════════════════════════════════════════════════════════════════════════
// Documento fuente: «SP Study Problems 5.pdf» (17 págs., cabecera Yachay Tech
// University · Statistical Physics ECFN 1008, II SEM 2026 · Prof. Eduardo V.
// Ludena), transcripción TRANS-LF-STUDY5.md y evaluación EVAL_STUDY5.md.
// Es un set de práctica CON soluciones producido como material de apoyo del
// usuario en una sesión anterior de este proyecto: la última página del PDF
// conserva el cierre de un asistente de IA y varias secciones explicativas en
// ROJO quedaron como plantillas sin completar («[red text] Here goes a detailed
// explanation of the transformation of the integral into a summation…»,
// págs. 2–5, en el P2). Aquí cada problema se desarrolla didácticamente y el
// hueco rojo se rellena: la identidad de la delta de Dirac
// δ(f(p)) = Σ δ(p−pᵢ)/|f′(pᵢ)| que el PDF traía en azul se explica con el
// PORQUÉ del jacobiano (P2, Paso 4).
//
// Estructura 5+5+5: microcanónico (espines ½, caja 1D, gas ideal, Einstein,
// equivalencia) + canónico (oscilador 3D, rotor, Einstein, espines, binomial)
// + gran canónico (potenciales, lattice gas, bosones 1D, Fermi por DOS,
// equivalencia Poisson). Es el MISMO mapa del HW4 ampliado; los P13–P14 son
// los puentes directos al bloque cuántico del final (HW5).
//
// Convenciones y erratas del fuente (registradas en los pasos correspondientes):
// • P1 usa E = −μB Σ s_i (energía del espín i: −μB s_i, con s_i = ±1) —
//   seguido tal cual, con el signo explicado en el Paso 1.
// • P6: el documento escribe Z = (2π/βωh)³ con h; la forma con ħ es la misma
//   (2π/h = 1/ħ ⇒ Z = (k_BT/ħω)³) — no es errata, es notación.
// • P3: la línea final del PDF omite el E^{3N/2−1} (le falta un 1/E frente a
//   su propia línea previa, que sí es correcta) — corregida y señalada.
// • P7: el PDF dice «more precisely» para dos formas de Z que son idénticas
//   (2I/βħ² = T/θ_rot); la refinación real es la corrección de Mulholland.

import type { SmProblemSet, SmSolvedProblem } from './types'

export const STUDY5_PROBLEMS: SmSolvedProblem[] = [
  {
    id: 'study5-1',
    number: 1,
    title: 'Espines ½ en el microcanónico: de N↑ a la entropía extensiva',
    tagline: 'El conteo de dos niveles con la convención E = −μB Σ s_i: N↑(E), el binomio Ω(E) y la S(m) que demuestra la extensividad con Stirling.',
    difficulty: 2,
    topics: ['Microcanónico', 'Espines ½', 'Combinatoria', 'Entropía'],
    statement:
      'Consider $N$ non-interacting spin $\\frac{1}{2}$ particles in a magnetic field $B$. Each spin has energies $\\pm\\mu B$. In the **microcanonical ensemble**, the total energy is fixed to $E$.\n\n**(a)** Express the number of up-spins $N_{\\uparrow}$ in terms of $E$.\n\n**(b)** Compute the number of microstates $\\Omega(E)$.\n\n**(c)** Obtain the entropy $S(E)$ and show that in the limit $N \\gg 1$ it is extensive.',
    parts: [
      {
        id: 'study5-1-a',
        label: '(a)',
        prompt: 'Express the number of up-spins $N_\\uparrow$ in terms of the total energy $E$.',
        asks: 'La relación uno a uno entre la energía total y el tamaño del bando alineado: N↑ = N/2 − E/(2μB).',
        approach:
          'Escribir la energía total con la convención del documento (E = −μB Σ s_i, s_i = ±1), sumar los dos bandos y desplegar álgebra de primer grado. Cerrar con los chequeos de extremos, que detectan errores de signo al instante.',
        steps: [
          {
            title: 'Paso 1 · La convención de energía del documento: E = −μB Σ s_i',
            text:
              'Cada espín se etiqueta con $s_i = \\pm 1$ y el documento le asigna energía $-\\mu B\\, s_i$: el espín alineado con el campo ($s_i = +1$, «up») queda con la energía MENOR $-\\mu B$, y el antialineado con $+\\mu B$. **El signo no es decorativo**: es la física del momento magnético (quiere alinearse con $B$, como la brújula con el norte) y decide cuál bando es el estado base. La energía total es\n\n$$E = -\\mu B \\sum_{i=1}^{N} s_i.$$',
          },
          {
            title: 'Paso 2 · Sumar el ejército: Σ s_i = 2N↑ − N',
            text:
              'Si $N_\\uparrow$ espines tienen $s = +1$ y $N_\\downarrow = N - N_\\uparrow$ tienen $s = -1$, la suma solo cuenta la diferencia de bandos:\n\n$$\\sum_{i=1}^{N} s_i = N_\\uparrow - N_\\downarrow = 2N_\\uparrow - N,$$\n\ny por tanto $E = -\\mu B (2N_\\uparrow - N)$. La energía no mira CUÁLES espines apuntan arriba — solo cuántos.',
          },
          {
            title: 'Paso 3 · Despejar N↑ (y leer los extremos)',
            text:
              'Despejando:\n\n$$N_\\uparrow = \\frac{N}{2} - \\frac{E}{2\\mu B}, \\qquad N_\\downarrow = \\frac{N}{2} + \\frac{E}{2\\mu B}.$$\n\n**Chequeo de extremos:** $E = -N\\mu B$ (todo alineado: el estado base) da $N_\\uparrow = N$; $E = +N\\mu B$ da $N_\\uparrow = 0$; y $E = 0$ deja cada bando con la mitad. El espectro es ACOTADO, $-N\\mu B \\le E \\le N\\mu B$ — guárdalo para el literal (c).',
          },
          {
            title: 'Paso 4 · El chequeo de ida y vuelta',
            text:
              'Conviene cerrar el círculo: de las dos fórmulas sale $N_\\uparrow - N_\\downarrow = \\left(\\frac{N}{2} - \\frac{E}{2\\mu B}\\right) - \\left(\\frac{N}{2} + \\frac{E}{2\\mu B}\\right) = -\\frac{E}{\\mu B}$, y reinyectando en $E = -\\mu B(N_\\uparrow - N_\\downarrow)$ se recupera exactamente $E$ ✓. El despeje es consistente por construcción — pero este chequeo de ida y vuelta atrapa los errores de signo cuando todavía cuestan poco.',
          },
        ],
        result: 'N_\\uparrow = \\frac{N}{2} - \\frac{E}{2\\mu B}, \\qquad N_\\downarrow = \\frac{N}{2} + \\frac{E}{2\\mu B}, \\qquad -N\\mu B \\le E \\le N\\mu B',
      },
      {
        id: 'study5-1-b',
        label: '(b)',
        prompt: 'Compute the number of microstates $\\Omega(E)$.',
        asks: 'El número de configuraciones compatibles con E: un único coeficiente binomial Ω(E) = C(N, N↑).',
        approach:
          'Darse cuenta de que a energía fija le corresponde un N↑ fijo: contar microestados es elegir CUÁLES de los N espines apuntan arriba — el conteo de dos niveles de la Nota 14.',
        steps: [
          {
            title: 'Paso 1 · Energía fija significa N↑ fijo (exacto, no en promedio)',
            text:
              'En el microcanónico $E$ es exacta: como $E$ determina $N_\\uparrow$ uno a uno (literal a), fijar la energía es fijar CUÁNTOS espines apuntan arriba. Lo que la energía no ve es la identidad de esos espines: toda elección de los $N_\\uparrow$ que apuntan arriba (y los demás abajo) da la misma $E$.',
          },
          {
            title: 'Paso 2 · El conteo de dos niveles: un coeficiente binomial',
            text:
              'Elegir cuáles $N_\\uparrow$ de los $N$ espines llevan $s = +1$ es el problema central de la combinatoria:\n\n$$\\Omega(E) = \\binom{N}{N_\\uparrow} = \\binom{N}{\\frac{N}{2} - \\frac{E}{2\\mu B}}.$$\n\nEs el mismo binomio de la Nota 14 (dos niveles) y del P1 del HW4: el bloque microcanónico del curso abre siempre con este conteo — aquí con la energía como variable de entrada.',
          },
          {
            title: 'Paso 3 · Chequeos rápidos de la fórmula',
            text:
              'En $E = 0$: $\\Omega = \\binom{N}{N/2}$ — el MÁXIMO (la configuración más probable de $N$ monedas). En los extremos $E = \\pm N\\mu B$: $\\Omega = 1$ — un único microestado (todo arriba o todo abajo), así que $S = 0$: el tercer principio asoma en los bordes del espectro.',
          },
        ],
        result: '\\Omega(E) = \\binom{N}{N_\\uparrow} = \\binom{N}{\\frac{N}{2} - \\frac{E}{2\\mu B}}',
      },
      {
        id: 'study5-1-c',
        label: '(c)',
        prompt: 'Obtain the entropy $S(E)$ and show that in the limit $N \\gg 1$ it is extensive.',
        asks: 'La entropía de Stirling S(E) = N k_B[ln 2 − ((1+m)/2)ln(1+m) − ((1−m)/2)ln(1−m)], con m = −E/μBN — y la demostración de que escala como N.',
        approach:
          'Stirling sobre el logaritmo del binomio, cambio a la variable intensiva m (magnetización por espín) y lectura de la cancelación de los ln N: S queda como N por una función solo de m. ESO es extensividad.',
        steps: [
          {
            title: 'Paso 1 · Entropía y Stirling',
            text:
              '$S(E) = k_B \\ln \\Omega = k_B \\ln\\binom{N}{N_\\uparrow}$. Con Stirling ($\\ln n! \\approx n\\ln n - n$) sobre los tres factoriales:\n\n$$\\ln\\binom{N}{N_\\uparrow} \\approx N\\ln N - N_\\uparrow \\ln N_\\uparrow - (N - N_\\uparrow)\\ln(N - N_\\uparrow),$$\n\ndonde los términos lineales se cancelaron solos: $-N + N_\\uparrow + N_\\downarrow = 0$.',
          },
          {
            title: 'Paso 2 · Cambiar a la variable física: la magnetización por espín',
            text:
              'El documento define\n\n$$m \\equiv \\frac{2N_\\uparrow - N}{N} = -\\frac{E}{\\mu B N},$$\n\nla magnetización por espín: intensiva, de rango $[-1, 1]$. En sus términos $N_\\uparrow = N\\frac{1+m}{2}$ y $N - N_\\uparrow = N\\frac{1-m}{2}$. Fíjate: $m$ es un COCIENTE de escalares — no cambia al agrandar el sistema.',
          },
          {
            title: 'Paso 3 · La cancelación de los ln N (la extensividad en vivo)',
            text:
              'Al sustituir, cada $\\ln N_\\uparrow = \\ln N + \\ln\\frac{1+m}{2}$: los $\\ln N$ se agrupan como $\\ln N\\left[1 - \\frac{1+m}{2} - \\frac{1-m}{2}\\right] = 0$ — y sobrevive solo lo físico:\n\n$$S(E) \\approx N k_B \\left[\\ln 2 - \\frac{1+m}{2}\\ln(1+m) - \\frac{1-m}{2}\\ln(1-m)\\right].$$\n\nSi esa cancelación no ocurre (error de signo, de Stirling), $S$ no sale proporcional a $N$ y la extensividad no se ve.',
          },
          {
            title: 'Paso 4 · Leer la extensividad y chequear los bordes',
            text:
              'Quedó $S = N\\,s(m)$ con $s$ función solo de la intensiva $m$. Escala el sistema — $(E, N) \\to (\\lambda E, \\lambda N)$ — y $m$ no se mueve, así que $S \\to \\lambda S$: **extensiva**, como pedía el literal. Chequeos: $m = 0$ (campo apagado, $E = 0$) da $S = Nk_B\\ln 2$, el máximo; $m = \\pm 1$ da $S = 0$ (un único microestado).',
          },
          {
            title: 'Paso 5 · La firma del espectro acotado (contraste con el P2)',
            text:
              'Como $S(E)$ es simétrica y máxima en $E = 0$, para $E > 0$ la entropía DECRECE: $\\partial S/\\partial E < 0$, es decir temperatura NEGATIVA. Y aquí sí es legítima: el espectro tiene TECHO ($E \\le N\\mu B$), es la inversión de población del paramagnet de la Nota 28. Es el contrapunto del P2, donde la $T < 0$ no viene de un techo sino de tener UN solo grado de libertad.',
          },
        ],
        result: 'S(E) = N k_B \\left[\\ln 2 - \\frac{1+m}{2}\\ln(1+m) - \\frac{1-m}{2}\\ln(1-m)\\right], \\qquad m \\equiv -\\frac{E}{\\mu B N} \\;\\Rightarrow\\; S(\\lambda E, \\lambda N) = \\lambda\\,S(E,N)',
      },
    ],
    keyFormulas: [
      { label: 'N↑ en función de E', latex: 'N_\\uparrow = \\frac{N}{2} - \\frac{E}{2\\mu B}', note: 'Con E = −μB(2N↑−N): energía fija = bando fijo.' },
      { label: 'El conteo de dos niveles', latex: '\\Omega(E) = \\binom{N}{N_\\uparrow}', note: 'Máximo C(N, N/2) en E = 0; Ω = 1 en E = ±NμB.' },
      { label: 'La entropía de los espines', latex: 'S = Nk_B\\left[\\ln 2 - \\tfrac{1+m}{2}\\ln(1+m) - \\tfrac{1-m}{2}\\ln(1-m)\\right]', note: 'm = −E/μBN: extensiva, máxima Nk_B ln 2 en m = 0, cero en m = ±1.' },
    ],
    examTips: [
      'Este binomio con Stirling y la demostración de extensividad es LA plantilla del bloque microcanónico: la misma estructura del P1 del HW4 y de la Nota 14 — el profesor la pide con la cancelación de los ln N explícita.',
      'Escribe siempre el chequeo de extremos (E = −NμB da N↑ = N; E = 0 da N↑ = N/2): vale puntos y detecta errores de signo de la convención al instante.',
    ],
    commonMistakes: [
      'Darle la vuelta a la convención (E = +μB Σ s_i): con ella el espín alineado sería el de MAYOR energía, N↑ ↔ N↓ se intercambian y m cambia de signo. El documento fija E = −μB s_i por espín: alineado = menor energía.',
      'Tratar N↑ como promedio: en el microcanónico E es exacta, así que N↑ queda clavado — por eso Ω es UN coeficiente binomial, no una suma de ellos.',
      'Perder la cancelación de los ln N al sustituir N↑ = N(1+m)/2: sin ella S no sale proporcional a N y el literal (c) se responde a medias.',
    ],
    selfTest: [
      {
        q: '¿Por qué N↑ queda FIJADO por E y no solo su promedio?',
        a: 'Porque cada espín up aporta exactamente −μB y cada down +μB: dado el total, el número de cada bando está determinado. Lo único libre es CUÁLES espines forman cada bando — y eso es exactamente el binomio C(N, N↑).',
      },
      {
        q: '¿Dónde es máxima S(E) y qué implica para el signo de T en la mitad E > 0 del espectro?',
        a: 'En E = 0 (m = 0), con S = Nk_B ln 2. Para E > 0 la entropía decrece con E, así que 1/T = ∂S/∂E < 0: temperatura negativa — legítima aquí porque el espectro es acotado (hay techo en E = +NμB). Es el paramagnet de la Nota 28; no confundir con la T < 0 espuria del P2, donde no hay techo sino falta de límite termodinámico.',
      },
    ],
    links: [
      { label: 'Nota 14 · Dos niveles y conceptos estadísticos', lessonId: 'sm-14' },
      { label: 'Nota 21 · Problemas de estadística cuántica (espines)', lessonId: 'sm-21' },
      { label: 'Nota 28 · Paramagnetismo', lessonId: 'sm-28' },
    ],
  },
  {
    id: 'study5-2',
    number: 2,
    title: 'Una partícula en la caja 1D: la delta de Dirac y la temperatura que no era',
    tagline: 'La densidad de estados de UN grado de libertad — con la identidad δ(f(p)) = Σ δ(p−pᵢ)/|f′(pᵢ)| (el hueco rojo del PDF, relleno) — y la T negativa espuria que enseña por qué la temperatura necesita N grande.',
    difficulty: 2,
    topics: ['Microcanónico', 'Delta de Dirac', 'Densidad de estados', 'Temperatura negativa'],
    statement:
      'A single classical particle of mass $m$ moves in a 1D box of length $L$ with Hamiltonian $H = \\frac{p^2}{2m}$. In the microcanonical ensemble at energy $E$, compute the density of states $\\Omega(E)$ and the entropy $S(E)$. Comment on the dependence on $E$.',
    parts: [
      {
        id: 'study5-2-i',
        label: '(i)',
        prompt: 'In the microcanonical ensemble at energy $E$, compute the density of states $\\Omega(E)$ and the entropy $S(E)$. Comment on the dependence on $E$.',
        asks: 'La densidad de estados Ω(E) = (L/h)√(2m/E) — vía la identidad de la delta compuesta —, su entropía, y el comentario didáctico: T = −2E/k_B es espuria con N = 1.',
        approach:
          'Montar Ω(E) como integral de fase con la delta que clava el cascarón de energía; evaluar la integral en p con la identidad δ(f(p)) = Σ δ(p−pᵢ)/|f′(pᵢ)| (el placeholder rojo del PDF); luego S = k_B lnΩ, ∂S/∂E y la moraleja del documento.',
        steps: [
          {
            title: 'Paso 1 · Qué es Ω(E) para una sola partícula',
            text:
              'El espacio de fase es el plano $(x, p)$. Los microestados de energía $E$ viven en el CASCARÓN $p^2/2m = E$ — dos valores de momentum, $p = \\pm\\sqrt{2mE}$, replicados a lo largo de $x \\in [0, L]$. Para contarlos con la celda de Planck $h$ (Nota 13):\n\n$$\\Omega(E) = \\frac{1}{h}\\int_0^L dx \\int_{-\\infty}^{\\infty} dp\\;\\delta\\!\\left(E - \\frac{p^2}{2m}\\right).$$\n\nLa delta es la que CLAVA la integral al cascarón: sin ella integrarías el plano entero.',
          },
          {
            title: 'Paso 2 · La x se integra gratis',
            text:
              'El integrando no depende de $x$: $\\int_0^L dx = L$, y queda $\\Omega(E) = \\frac{L}{h}\\,I(E)$ con $I(E) \\equiv \\int_{-\\infty}^{\\infty} dp\\;\\delta(E - p^2/2m)$. Todo el problema vive en esa integral de momentum.',
          },
          {
            title: 'Paso 3 · El obstáculo: la delta tiene un argumento compuesto',
            text:
              'Esta NO es una delta amable $\\delta(p - p_0)$: su argumento $f(p) = E - p^2/2m$ es una parábola que cruza el cero en DOS puntos, $p = \\pm\\sqrt{2mE}$. Sustituir «a lo bruto» ($\\delta(E - p^2/2m) \\to \\delta(p - \\sqrt{2mE})$) ignora una raíz y el jacobiano. Aquí el PDF dejó su plantilla roja — «[red text] Here goes a detailed explanation of the transformation of the integral into a summation» — y la rellenó con texto azul que trae la fórmula; lo que sigue es el PORQUÉ de esa fórmula.',
          },
          {
            title: 'Paso 4 · La identidad de la delta compuesta (por qué el jacobiano)',
            text:
              'Para una función $f$ con ceros simples $p_i$:\n\n$$\\delta\\big(f(p)\\big) = \\sum_i \\frac{\\delta(p - p_i)}{|f^\\prime(p_i)|}.$$\n\n**La razón del jacobiano:** cerca de cada raíz $f(p) \\approx f^\\prime(p_i)(p - p_i)$ es lineal; cambiando de variable $y = f(p)$, el elemento $dy = |f^\\prime|\\,dp$ se estira donde $f$ es plana. La delta en $y$ debe pesar $1/|f^\\prime(p_i)|$ por raíz para conservar el peso total: $\\int\\delta(f(p))\\,dp = \\sum_i 1$ — cada raíz cuenta UNO, como debe ser.',
          },
          {
            title: 'Paso 5 · Las dos raíces y sus pendientes',
            text:
              'Con $f(p) = E - p^2/2m$: $f^\\prime(p) = -p/m$, así que en las raíces $p_\\pm = \\pm\\sqrt{2mE}$ la pendiente vale $|f^\\prime(p_\\pm)| = \\sqrt{2mE}/m$ — IGUAL en ambas, porque la parábola es simétrica. Entonces\n\n$$\\delta\\!\\left(E-\\frac{p^2}{2m}\\right) = \\frac{m}{\\sqrt{2mE}}\\left[\\delta\\!\\left(p-\\sqrt{2mE}\\right) + \\delta\\!\\left(p+\\sqrt{2mE}\\right)\\right].$$',
          },
          {
            title: 'Paso 6 · Integrar: cada delta pesa uno',
            text:
              'Al integrar sobre $p$, cada delta contribuye 1 con su factor $m/\\sqrt{2mE}$:\n\n$$I(E) = 2\\,\\frac{m}{\\sqrt{2mE}} = \\sqrt{\\frac{2m}{E}} \\qquad\\Rightarrow\\qquad \\Omega(E) = \\frac{L}{h}\\sqrt{\\frac{2m}{E}}.$$\n\n**Cross-check por la ruta del P3:** el área de fase BAJO $E$ es la región entre las rectas $x \\in [0, L]$ y la elipse $|p| \\le \\sqrt{2mE}$: $\\Gamma(E) = \\frac{2L\\sqrt{2mE}}{h} \\propto E^{1/2}$, y $\\Omega = \\partial\\Gamma/\\partial E = \\frac{L}{h}\\sqrt{2m/E}$ ✓ — la misma respuesta por Cavalieri (Nota 13), sin deltas.',
          },
          {
            title: 'Paso 7 · La entropía y su dependencia en E',
            text:
              '$$S(E) = k_B\\ln\\Omega = k_B\\left[\\ln\\frac{L}{h} + \\frac{1}{2}\\ln(2m) - \\frac{1}{2}\\ln E\\right].$$\n\nLa firma peligrosa: $\\Omega \\propto E^{-1/2}$ — la densidad de estados DISMINUYE al crecer la energía (el cascarón se adelgaza más rápido de lo que crece la elipse). Entonces\n\n$$\\frac{\\partial S}{\\partial E} = -\\frac{k_B}{2E} \\quad\\Rightarrow\\quad T = \\left(\\frac{\\partial S}{\\partial E}\\right)^{-1} = -\\frac{2E}{k_B},$$\n\nnegativa para todo $E > 0$.',
          },
          {
            title: 'Paso 8 · La moraleja del documento: un grado de libertad no hace termodinámica',
            text:
              'El documento cierra con la observación didáctica: esta $T < 0$ es «unphysical for a single degree of freedom — illustrating that a proper thermodynamic temperature requires many degrees of freedom». Con $N = 1$ el cascarón se ADELGAZA al subir la energía; con $N$ partículas la hipersuperficie de $3N$ momentos ENGORDA: $\\Omega \\propto E^{3N/2-1}$ crece (P3), $S$ crece y $T > 0$. La temperatura termodinámica es una propiedad del límite $N \\gg 1$. (Distínguela de la $T < 0$ honesta del P1: allá el espectro tiene techo; acá lo que falta es $N$, no el techo.)',
          },
        ],
        result: '\\Omega(E) = \\frac{L}{h}\\sqrt{\\frac{2m}{E}}, \\qquad S(E) = k_B\\left[\\ln\\frac{L}{h} + \\tfrac{1}{2}\\ln(2m) - \\tfrac{1}{2}\\ln E\\right], \\qquad \\frac{\\partial S}{\\partial E} = -\\frac{k_B}{2E} \\;\\Rightarrow\\; T = -\\frac{2E}{k_B}',
      },
    ],
    keyFormulas: [
      { label: 'La delta compuesta', latex: '\\delta\\big(f(p)\\big) = \\sum_i \\frac{\\delta(p - p_i)}{|f^\\prime(p_i)|}', note: 'Suma sobre los ceros simples pᵢ de f: cada raíz aporta con su jacobiano (la pendiente inversa).' },
      { label: 'Ω de la partícula 1D', latex: '\\Omega(E) = \\frac{L}{h}\\sqrt{\\frac{2m}{E}}', note: 'Cross-check: Γ(E) = 2L√(2mE)/h y Ω = ∂Γ/∂E — la ruta del P3 da lo mismo.' },
      { label: 'La temperatura espuria', latex: 'T = \\left(\\frac{\\partial S}{\\partial E}\\right)^{-1} = -\\frac{2E}{k_B}', note: 'N = 1 no es un sistema termodinámico: la temperatura requiere N ≫ 1 (compara con el P3).' },
    ],
    examTips: [
      'La identidad δ(f(p)) = Σ δ(p−pᵢ)/|f′(pᵢ)| es herramienta transversal: aparece al derivar densidades de estados clásicas y cuánticas (g(ε) del P14 usa la misma lógica de raíces con jacobiano). Tenla en la hoja.',
      'El comentario final (T negativa ⇒ un grado de libertad no define temperatura) es EL punto conceptual del problema: úsalo también como chequeo cruzado derivando Γ(E) y viendo que Ω ∝ E^{−1/2} cae.',
    ],
    commonMistakes: [
      'Aplicar δ(E − p²/2m) = δ(p − √(2mE)) sin jacobiano y sin la segunda raíz: falta el factor 2 y el m/√(2mE) — el resultado sale mal por órdenes de magnitud (justo lo que el texto azul del PDF venía a arreglar).',
      'Olvidar el 1/h (la celda de Planck de la Nota 13): sin él Ω tiene unidades de inversa de momentum y el logaritmo de la entropía ni siquiera existe.',
      'Interpretar esta T < 0 como la temperatura negativa legítima de un espectro acotado (P1, Nota 28): aquí el espectro NO tiene techo — la señal correcta es que falta el límite termodinámico, no que haya inversión de población.',
    ],
    selfTest: [
      {
        q: '¿Por qué la identidad de la delta necesita el |f′(pᵢ)| en el denominador?',
        a: 'Porque la delta mide en la variable y = f(p): al volver a p, dy = |f′| dp, y el peso unitario de δ(y) debe repartirse con el estiramiento local de f cerca de cada raíz. Con el cambio de variable linealizado, δ(f(p)) = δ(y)/|f′(pᵢ)| — y así cada raíz integra exactamente 1.',
      },
      {
        q: '¿Por qué Ω(E) DISMINUYE al crecer E aquí, si en el P3 crece como E^{3N/2−1}?',
        a: 'Porque aquí el espacio de fases es bidimensional (x, p) y hay UN solo momentum: la cáscara de la elipse se adelgaza (∝ E^{−1/2}) más rápido de lo que crece su perímetro. Con 3N momentos, la hipersuperficie de dimensión 3N−1 gana volumen con E: para N ≫ 1, Ω siempre crece y la T es positiva.',
      },
    ],
    links: [
      { label: 'Nota 13 · Número de microestados y entropía', lessonId: 'sm-13' },
      { label: 'Nota 13p · Estados con energía < E (la N-esfera)', lessonId: 'sm-13p' },
    ],
  },
  {
    id: 'study5-3',
    number: 3,
    title: 'El gas ideal 3D: del volumen de fase Γ(E) a la densidad Ω(E)',
    tagline: 'La bola de 3N momentos de radio √(2mE), la función Γ que la pesa, y la derivada que la convierte en la Ω(E) de la Nota 13p — con la cancelación Γ(z+1) = zΓ(z).',
    difficulty: 2,
    topics: ['Microcanónico', 'Espacio de fases', 'N-esfera', 'Función Γ'],
    statement:
      'For a 3D classical ideal gas of $N$ particles, derive the microcanonical density of states $\\Omega(E)$ by first computing the phase-space volume $\\Gamma(E)$ with energy less than $E$, and then differentiating $\\Omega(E) = \\partial\\Gamma/\\partial E$.',
    parts: [
      {
        id: 'study5-3-i',
        label: '(i)',
        prompt: 'Derive the microcanonical density of states $\\Omega(E)$ by first computing the phase-space volume $\\Gamma(E)$ with energy less than $E$, and then differentiating $\\Omega(E) = \\partial\\Gamma/\\partial E$.',
        asks: 'La densidad de estados del gas ideal: Ω(E) = V^N (2πm)^{3N/2} E^{3N/2−1}/(N! h^{3N} Γ(3N/2)) — la fórmula madre de la Sackur–Tetrode.',
        approach:
          'Volumen primero (Cavalieri, Nota 13): Γ(E) es la bola de 3N momentos de radio √(2mE), con el V^N de las posiciones, el h^{3N} de las celdas y el 1/N! de Gibbs. Después derivar: el 3N/2 de la derivada cancela exactamente la Γ(3N/2+1) vía Γ(z+1) = zΓ(z).',
        steps: [
          {
            title: 'Paso 1 · La estrategia en dos tiempos: volumen primero, derivada después',
            text:
              'La superficie exacta de energía $E$ (dimensión $6N-1$) es intratable; el VOLUMEN de todo el espacio con energía $\\le E$ es geometría pura — el principio de Cavalieri de la Nota 13. El plan: calcular $\\Gamma(E)$ y recuperar la cáscara con $\\Omega = \\partial\\Gamma/\\partial E$ (la banda $[E, E+dE]$ vale $\\sigma\\, dE$: área × separación).',
          },
          {
            title: 'Paso 2 · El volumen de fase y sus tres ingredientes',
            text:
              '$$\\Gamma(E) = \\frac{1}{N!\\,h^{3N}}\\int d^{3N}q\\; d^{3N}p\\;\\Theta(E - H), \\qquad H = \\sum_{i=1}^{N}\\frac{p_i^2}{2m}.$$\n\nCada factor tiene un porqué: las posiciones darán $V^N$ (cada partícula recorre TODO el volumen, y hay $N$ de ellas — no $3N$); $h^{3N}$ es la celda de Planck, un estado por celda (Nota 13); y $1/N!$ es la corrección de Gibbs por indistinguibilidad — la pieza que la Nota 15 dejaba como paradoja pendiente.',
          },
          {
            title: 'Paso 3 · La esfera de 3N momentos',
            text:
              'La condición $\\sum_i p_i^2/2m \\le E$ se lee $\\sum_i p_i^2 \\le 2mE$: una BOLA de dimensión $3N$ y radio $R = \\sqrt{2mE}$ en el espacio de momentos. Su volumen es el de la N-esfera de la Nota 13p:\n\n$$\\int d^{3N}p\\;\\Theta(E - H) = \\frac{\\pi^{3N/2}}{\\Gamma\\left(\\frac{3N}{2}+1\\right)}\\,(2mE)^{3N/2}.$$\n\nFíjate en el argumento: si $3N$ es par, $3N/2 + 1$ es entero y la Γ es un factorial; si es impar, es semientero y entra $\\Gamma(1/2) = \\sqrt\\pi$ (Nota 13pp).',
          },
          {
            title: 'Paso 4 · Γ(E) ensamblado',
            text:
              '$$\\Gamma(E) = \\frac{V^N}{N!\\,h^{3N}}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\left(\\frac{3N}{2}+1\\right)}\\,(2mE)^{3N/2}.$$\n\nEs el conteo ACUMULADO (todos los estados con energía $\\le E$) — el primo del octante de la Nota 13p, ahora en el espacio de fase completo y con el $1/N!$ de Gibbs puesto.',
          },
          {
            title: 'Paso 5 · Derivar: el 3N/2 se come a la Γ',
            text:
              'Derivar respecto a $E$ baja el exponente y trae un $3N/2$:\n\n$$\\Omega(E) = \\frac{\\partial\\Gamma}{\\partial E} = \\frac{V^N}{N!\\,h^{3N}}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\left(\\frac{3N}{2}+1\\right)}\\,\\frac{3N}{2}\\,(2m)^{3N/2}\\,E^{\\frac{3N}{2}-1}.$$\n\nY aquí la recursión de la Nota 13pp, $\\Gamma(z+1) = z\\,\\Gamma(z)$, hace su número: $\\frac{3N}{2}\\big/\\Gamma\\left(\\frac{3N}{2}+1\\right) = 1\\big/\\Gamma\\left(\\frac{3N}{2}\\right)$ — el prefactor desaparece exactamente, como en la Nota 15.',
          },
          {
            title: 'Paso 6 · El resultado — y la errata de la última línea del PDF',
            text:
              'Juntando $\\pi^{3N/2}(2m)^{3N/2} = (2\\pi m)^{3N/2}$:\n\n$$\\Omega(E) = \\frac{V^N\\,(2\\pi m)^{3N/2}\\,E^{\\frac{3N}{2}-1}}{N!\\,h^{3N}\\,\\Gamma\\left(\\frac{3N}{2}\\right)} = \\frac{V^N\\,(2\\pi m E)^{3N/2}}{N!\\,h^{3N}\\,\\Gamma\\left(\\frac{3N}{2}\\right)\\,E}.$$\n\n**Errata del fuente:** la línea final del PDF escribe $(2\\pi m E)^{3N/2}/\\Gamma(3N/2)$ SIN el $1/E$ — le falta el $E^{3N/2-1}$ que su propia línea previa (la del Paso 5) sí trae. La diferencia es un factor $E$, de orden $N^0$ en $\\ln\\Omega$ (invisible para la termodinámica, como cuando la Nota 15 desprecia el $-1$ del exponente frente a $3N/2$), pero la fórmula con $E^{3N/2-1}$ es la correcta.',
          },
          {
            title: 'Paso 7 · El sanity check de escalado (contra el P2)',
            text:
              'El exponente $\\frac{3N}{2} - 1$ es positivo para toda $N \\ge 1$: $\\Omega$ CRECE con $E$ — al revés del P2, donde con UN momentum $\\Omega \\propto E^{-1/2}$ caía. La diferencia es la dimensionalidad: con $3N$ momentos la hipersuperficie engorda con la energía, $S \\approx \\frac{3N}{2}k_B\\ln E$ crece, $\\partial S/\\partial E > 0$ y $T > 0$. La temperatura termodinámica existe — ese era el límite $N \\gg 1$ que al P2 le faltaba.',
          },
        ],
        result: '\\Gamma(E) = \\frac{V^N}{N!\\,h^{3N}}\\,\\frac{\\pi^{3N/2}}{\\Gamma\\left(\\frac{3N}{2}+1\\right)}\\,(2mE)^{3N/2}, \\qquad \\Omega(E) = \\frac{\\partial\\Gamma}{\\partial E} = \\frac{V^N\\,(2\\pi m)^{3N/2}\\,E^{\\frac{3N}{2}-1}}{N!\\,h^{3N}\\,\\Gamma\\left(\\frac{3N}{2}\\right)}',
      },
    ],
    keyFormulas: [
      { label: 'Volumen de la n-esfera', latex: 'V_n(R) = \\frac{\\pi^{n/2} R^n}{\\Gamma\\left(\\frac{n}{2}+1\\right)}', note: 'Nota 13p: aquí n = 3N y R = √(2mE).' },
      { label: 'El Γ(E) del gas ideal', latex: '\\Gamma(E) = \\frac{V^N}{N!\\,h^{3N}}\\frac{\\pi^{3N/2}}{\\Gamma\\left(\\frac{3N}{2}+1\\right)}(2mE)^{3N/2}', note: 'Conteo acumulado: posiciones V^N, celdas h^{3N}, Gibbs 1/N!.' },
      { label: 'La densidad de estados', latex: '\\Omega(E) = \\frac{V^N (2\\pi m)^{3N/2} E^{\\frac{3N}{2}-1}}{N!\\,h^{3N}\\,\\Gamma\\left(\\frac{3N}{2}\\right)}', note: 'Errata del PDF: su línea final omite el 1/E (el E^{3N/2−1}).' },
    ],
    examTips: [
      'Esta derivación (bola 3N → Γ(3N/2+1) → derivar → cancelación con Γ(3N/2)) es exactamente la ruta de la Nota 15 hacia la Sackur–Tetrode: domínala aquí y la entropía del gas ideal sale sola.',
      'Ojo con el enunciado: «states with energy less than E» pide Γ(E); «density of states at E» pide Ω = ∂Γ/∂E. No las mezcles — es la distinción Φ/g de la Nota 13p.',
    ],
    commonMistakes: [
      'Escribir V^{3N} en vez de V^N: la integral de posiciones da UN V por partícula; el 3N es la dimensión del espacio de MOMENTOS, no el de posiciones.',
      'Olvidar el 1/N! de Gibbs o el h^{3N}: sin ellos Γ no es adimensional (un puro número de celdas) y la entropía sale con unidades — la paradoja que la Nota 15 registra.',
      'Copiar la última línea del PDF sin el 1/E: difiere de la correcta en un factor E. La línea previa del propio PDF (con E^{3N/2−1}) es la buena.',
    ],
    selfTest: [
      {
        q: '¿De dónde sale el 3N de la esfera — y por qué no 3N+1 o N?',
        a: 'Cada partícula aporta TRES componentes de momento: el espacio de momentos es R^{3N}. El radio viene de Σpᵢ² ≤ 2mE, o sea R = √(2mE). Las posiciones ya se integraron antes (V^N) y no participan en la geometría de la esfera.',
      },
      {
        q: '¿Por qué es legítimo (y más fácil) calcular Γ(E) y derivar, en vez de integrar la superficie exacta a energía constante?',
        a: 'Por Cavalieri (Nota 13): el volumen bajo E es geométricamente simple (una bola), y la cáscara entre E y E+dE vale σ(E)·dE = (∂Γ/∂E)dE. Además, en lnΓ la diferencia entre cáscara y volumen es O(ln N) — invisible a efectos termodinámicos.',
      },
    ],
    links: [
      { label: 'Nota 13p · La N-esfera y el conteo de estados', lessonId: 'sm-13p' },
      { label: 'Nota 13pp · La función Γ', lessonId: 'sm-13pp' },
      { label: 'Nota 15 · Sackur–Tetrode', lessonId: 'sm-15' },
    ],
  },
  {
    id: 'study5-4',
    number: 4,
    title: 'El sólido de Einstein microcanónico: stars-and-bars y T(q,N)',
    tagline: 'Repartir q cuantos idénticos entre N osciladores distinguibles: Ω = C(q+N−1, q), S con Stirling y la temperatura como función de u = q/N.',
    difficulty: 2,
    topics: ['Microcanónico', 'Sólido de Einstein', 'Stars and bars', 'Temperatura'],
    statement:
      'An Einstein solid consists of $N$ identical quantum oscillators of frequency $\\omega$. The total energy is $E = \\hbar\\omega\\left(q + \\frac{N}{2}\\right)$, where $q$ is the total number of excitation quanta. In the microcanonical ensemble, $q$ is fixed.\n\n**(a)** Show that the number of microstates is $\\Omega(q,N) = \\binom{q+N-1}{q}$.\n\n**(b)** Compute the entropy $S(q,N)$.\n\n**(c)** Derive the temperature $T$ as a function of $q$ and $N$ in the limit $q, N \\gg 1$.',
    parts: [
      {
        id: 'study5-4-a',
        label: '(a)',
        prompt: 'Show that the number of microstates is $\\Omega(q,N) = \\binom{q+N-1}{q}$.',
        asks: 'El conteo stars-and-bars: el número de maneras de repartir q cuantos idénticos entre N osciladores distinguibles.',
        approach:
          'Identificar la estructura combinatoria (objetos idénticos en cajas distinguibles), montar la imagen de estrellas y barras y contar las posiciones de las barras. Un mini-ejemplo numérico convence más que la fórmula.',
        steps: [
          {
            title: 'Paso 1 · Qué hay que contar (y qué NO)',
            text:
              'Un microestado es una asignación $(n_1, n_2, \\dots, n_N)$ de cuantos por oscilador con $\\sum_i n_i = q$. Los OSCILADORES son distinguibles (cada átomo tiene su sitio en la red); los CUANTOS son idénticos — intercambiar dos cuantos no crea un microestado nuevo. Cuidado: esto NO es repartir objetos distinguibles (que daría $N^q$).',
          },
          {
            title: 'Paso 2 · El truco visual: q estrellas y N−1 barras',
            text:
              'Escribe los $q$ cuantos como ESTRELLAS en una fila y sepáralos en $N$ grupos (uno por oscilador) con $N-1$ BARRAS: por ejemplo, para $q = 3$, $N = 3$: $\\star\\star\\,|\\,\\star\\,|\\,\\varnothing$ es $(2,1,0)$. Cada configuración de la física es un acomodo de $q + N - 1$ símbolos donde $N-1$ son barras — y al revés.',
          },
          {
            title: 'Paso 3 · Contar: elegir dónde van las barras',
            text:
              'De los $q + N - 1$ huecos, elige los $q$ que llevan estrella (o los $N-1$ que llevan barra — es el mismo número):\n\n$$\\Omega(q, N) = \\binom{q+N-1}{q} = \\binom{q+N-1}{N-1}.$$\n\nEs el resultado de «stars and bars» (Nota 20): el sólido de Einstein es el problema estrella-y-barra del curso.',
          },
          {
            title: 'Paso 4 · Mini-verificación numérica',
            text:
              'Para $q = 2$, $N = 2$: $(2,0), (1,1), (0,2)$ — tres microestados, y $\\binom{3}{2} = 3$ ✓. Para $q = 3$, $N = 2$: $(3,0),(2,1),(1,2),(0,3)$ — cuatro, y $\\binom{4}{3} = 4$ ✓. La fórmula cuenta lo que la física lista.',
          },
        ],
        result: '\\Omega(q, N) = \\binom{q+N-1}{q} = \\binom{q+N-1}{N-1}',
      },
      {
        id: 'study5-4-b',
        label: '(b)',
        prompt: 'Compute the entropy $S(q, N)$.',
        asks: 'S(q,N) = k_B ln C(q+N−1, q), lista para Stirling: S ≈ k_B[(q+N)ln(q+N) − q ln q − N ln N].',
        approach:
          'Entropía igual a k_B por el logaritmo del conteo, con el −1 de q+N−1 despreciable ante q,N grandes. Dejar la forma factorial expandida: es la que el literal (c) necesita para derivar.',
        steps: [
          {
            title: 'Paso 1 · S = k_B ln Ω, con el −1 fuera de juego',
            text:
              '$$S(q, N) = k_B \\ln\\binom{q+N-1}{q} \\approx k_B \\ln\\binom{q+N}{q},$$\n\ndonde $q + N - 1 \\to q + N$ porque con $q, N \\gg 1$ el $-1$ es un polvo que Stirling ya enterró.',
          },
          {
            title: 'Paso 2 · Stirling sobre los tres factoriales',
            text:
              'Con $\\ln n! \\approx n\\ln n - n$ en los tres factoriales de $\\binom{q+N}{q} = \\frac{(q+N)!}{q!\\,N!}$:\n\n$$S \\approx k_B\\left[(q+N)\\ln(q+N) - q\\ln q - N\\ln N\\right].$$\n\n(Los términos lineales se cancelan: $-(q+N) + q + N = 0$.) Esta forma es el PUNTO DE PARTIDA del literal (c) — no la conviertas aún en nada.',
          },
        ],
        result: 'S(q,N) = k_B\\ln\\binom{q+N-1}{q} \\;\\approx\\; k_B\\left[(q+N)\\ln(q+N) - q\\ln q - N\\ln N\\right]',
      },
      {
        id: 'study5-4-c',
        label: '(c)',
        prompt: 'Derive the temperature $T$ as a function of $q$ and $N$ in the limit $q, N \\gg 1$.',
        asks: 'T = (ħω/k_B)[ln(1 + 1/u)]^{−1} con u = q/N — la temperatura microcanónica del sólido de Einstein.',
        approach:
          'Cambiar a la variable intensiva u = q/N, escribir S = Nk_B[(1+u)ln(1+u) − u ln u], derivar en cadena ∂S/∂E = (∂S/∂u)(∂u/∂E) y despejar T. Cerrar con los dos límites (u→0 y u≫1) que la confirman.',
        steps: [
          {
            title: 'Paso 1 · La variable natural: u = q/N',
            text:
              'Cuantos por oscilador. Sustituyendo $q = Nu$ en la S del literal (b), los $\\ln N$ se cancelan igual que en el P1 (la combinación $(1+u) - u - 1 = 0$ los mata) y queda\n\n$$S \\approx N k_B \\left[(1+u)\\ln(1+u) - u\\ln u\\right].$$\n\nDe nuevo extensividad en vivo: $S = N\\,s(u)$ con $u$ intensiva.',
          },
          {
            title: 'Paso 2 · La cadena de derivación (con el punto cero quieto)',
            text:
              'La temperatura pide derivar a $N$ fija:\n\n$$\\frac{1}{T} = \\left(\\frac{\\partial S}{\\partial E}\\right)_{\\!N} = \\frac{\\partial S/\\partial u}{\\partial E/\\partial u}, \\qquad E = \\hbar\\omega\\left(Nu + \\frac{N}{2}\\right) \\Rightarrow \\frac{\\partial E}{\\partial u} = \\hbar\\omega N.$$\n\n**Detalle que salva puntos:** el offset de punto cero $N\\hbar\\omega/2$ NO afecta la derivada (es constante) — el documento lo escribe $E \\approx \\hbar\\omega q$ para el régimen $q \\gg N$, pero $T$ sale igual con él o sin él.',
          },
          {
            title: 'Paso 3 · Derivar S(u): los +1 se cancelan',
            text:
              '$$\\frac{\\partial S}{\\partial u} = Nk_B\\left[\\ln(1+u) + 1 - \\ln u - 1\\right] = Nk_B\\,\\ln\\frac{1+u}{u}.$$\n\nLos $+1$ y $-1$ de $\\frac{d}{du}[(1+u)\\ln(1+u)] = \\ln(1+u) + 1$ y $\\frac{d}{du}[u\\ln u] = \\ln u + 1$ se matan entre sí. Si no los cancelas, te queda basura en $T$.',
          },
          {
            title: 'Paso 4 · Juntar y despejar T',
            text:
              '$$\\frac{1}{T} = \\frac{Nk_B \\ln\\frac{1+u}{u}}{\\hbar\\omega N} = \\frac{k_B}{\\hbar\\omega}\\,\\ln\\!\\left(1 + \\frac{1}{u}\\right) \\;\\Rightarrow\\; T = \\frac{\\hbar\\omega}{k_B}\\left[\\ln\\!\\left(1+\\frac{1}{u}\\right)\\right]^{-1}.$$\n\nT solo depende de $u$ — intensiva, como debe: agrandar el sólido con $u$ fija no cambia su temperatura.',
          },
          {
            title: 'Paso 5 · Los dos límites que confirman',
            text:
              '**Pocos cuantos** ($u \\to 0$): $\\ln(1+1/u) \\to \\infty$, así que $T \\to 0$ — el sólido frío solo tiene su punto cero. **Muchos cuantos** ($u \\gg 1$): $\\ln(1+1/u) \\approx 1/u$, así que $T \\approx \\frac{\\hbar\\omega}{k_B}u = \\frac{E}{Nk_B}$ — equipartición: cada oscilador 1D lleva $k_BT$, y $C_V \\to Nk_B$ (Dulong–Petit). El P8 canónico reproducirá exactamente estos dos límites.',
          },
        ],
        result: '\\frac{1}{T} = \\frac{k_B}{\\hbar\\omega}\\,\\ln\\frac{1+u}{u} \\;\\Rightarrow\\; T = \\frac{\\hbar\\omega}{k_B}\\left[\\ln\\!\\left(1+\\frac{1}{u}\\right)\\right]^{-1}, \\qquad u \\equiv \\frac{q}{N}',
      },
    ],
    keyFormulas: [
      { label: 'Stars and bars', latex: '\\Omega(q,N) = \\binom{q+N-1}{q}', note: 'q cuantos idénticos en N osciladores distinguibles: q estrellas, N−1 barras.' },
      { label: 'La entropía', latex: 'S \\approx Nk_B\\left[(1+u)\\ln(1+u) - u\\ln u\\right]', note: 'u = q/N: extensiva, con el −1 de q+N−1 enterrado por Stirling.' },
      { label: 'T microcanónica', latex: 'T = \\frac{\\hbar\\omega}{k_B}\\left[\\ln\\left(1+\\frac{1}{u}\\right)\\right]^{-1}', note: 'u→0: T→0; u≫1: T ≈ ħωu/k_B (equipartición, Dulong–Petit).' },
    ],
    examTips: [
      'Stars-and-bars + Stirling + derivar en cadena: es el paquete completo del Einstein microcanónico (Nota 20), tal como está en los tres literales — practícalo cronometrado.',
      'Verifica SIEMPRE el límite u ≫ 1 contra equipartición (T ≈ ħωu/k_B): es el chequeo más barato de que T salió bien, y conecta con el Dulong–Petit del P8.',
    ],
    commonMistakes: [
      'Contar N^q: eso reparte cuantos DISTINGUIBLES; los cuantos son intercambiables — el conteo correcto es stars-and-bars.',
      'Arrastrar el punto cero a la derivada: Nħω/2 es constante, su derivada es CERO — solo importa al fijar qué E corresponde a qué u (y en el P5, para que ambos ensambles usen la misma convención).',
      'Perder la cancelación de los +1 al derivar (1+u)ln(1+u) − u ln u: queda ln(1+u) − ln u = ln((1+u)/u); si te sobra un +1, T sale contaminada.',
    ],
    selfTest: [
      {
        q: '¿Por qué el offset Nħω/2 NO arruina el cálculo de T?',
        a: 'Porque T usa dE/dq = ħω (exacto): la derivada de una constante es cero. El offset sí importa al etiquetar energías — y es lo que permite que el P5 compare el E microcanónico con el ⟨E⟩ canónico sin desfases.',
      },
      {
        q: '¿Qué recuperas en el límite u ≫ 1 y cómo se llama?',
        a: 'T ≈ ħωu/k_B con E ≈ ħωNu, o sea E/N = k_BT: equipartición por oscilador 1D, C_V → Nk_B — el Dulong–Petit. Es exactamente el límite alto-T que el P8 canónico reproduce.',
      },
    ],
    links: [
      { label: 'Nota 20 · El sólido de Einstein', lessonId: 'sm-20' },
      { label: 'Nota 13 · Número de microestados y entropía', lessonId: 'sm-13' },
    ],
  },
  {
    id: 'study5-5',
    number: 5,
    title: 'Microcanónico ≡ canónico: el sólido de Einstein en los dos lenguajes',
    tagline: 'La sustitución u = ⟨n⟩ = 1/(e^{βħω}−1) convierte la T microcanónica del P4 en la T canónica: la equivalencia de ensambles hecha cálculo, no fe.',
    difficulty: 1,
    topics: ['Equivalencia de ensambles', 'Sólido de Einstein', 'Límite termodinámico'],
    statement:
      'For the Einstein solid of Problem 4, show qualitatively (and with a short calculation) that in the limit $N \\gg 1$, the microcanonical temperature obtained from $S(E)$ coincides with the canonical result\n\n$$\\langle E \\rangle = N \\frac{\\hbar\\omega}{2} + N \\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega} - 1}.$$',
    parts: [
      {
        id: 'study5-5-i',
        label: '(i)',
        prompt: 'Show qualitatively (and with a short calculation) that in the limit $N \\gg 1$, the microcanonical temperature obtained from $S(E)$ coincides with the canonical result $\\langle E \\rangle = N \\frac{\\hbar\\omega}{2} + N \\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega} - 1}$.',
        asks: 'La comprobación en dos pasos: identificar u con ⟨n⟩ canónico y ver que ln((1+u)/u) se convierte en βħω — la misma T en ambos ensambles.',
        approach:
          'Del lado canónico, ⟨E⟩ ya viene dado: su término térmico define cuantos promedio por oscilador ⟨n⟩. Del lado microcanónico, la T del P4 es función de u. Sustituir u = ⟨n⟩ y ver que 1/T = 1/T canónica.',
        steps: [
          {
            title: 'Paso 1 · Qué hay que comparar (y por qué es legítimo)',
            text:
              'El MISMO sólido en dos lenguajes: el microcanónico fija $E$ y deriva $T$; el canónico fija $T$ y promedia $E$. Que ambos den respuestas iguales NO es trivial: es la equivalencia de ensambles, y solo debe valer en el límite $N \\gg 1$, cuando las fluctuaciones de energía canónicas son relativa- y absolutamente chicas.',
          },
          {
            title: 'Paso 2 · El lado canónico: cuantos promedio por oscilador',
            text:
              'El $\\langle E\\rangle$ dado se lee en dos pedazos: el punto cero $N\\hbar\\omega/2$ y el térmico $N\\hbar\\omega/(e^{\\beta\\hbar\\omega}-1)$. Como cada cuanto vale $\\hbar\\omega$, el número promedio de cuantos por oscilador es\n\n$$\\langle n \\rangle = \\frac{1}{e^{\\beta\\hbar\\omega} - 1},$$\n\nla distribución de Bose evaluada en $\\varepsilon = \\hbar\\omega$ (es también el P8: $\\langle E\\rangle = N[\\hbar\\omega/2 + \\hbar\\omega\\langle n\\rangle]$).',
          },
          {
            title: 'Paso 3 · La apuesta del documento: fijar u = ⟨n⟩',
            text:
              'El documento propone sustituir la $u$ microcanónica por la $\\langle n\\rangle$ canónica. La justificación profunda: en el canónico el número total de cuantos $q$ fluctúa alrededor de $\\langle q\\rangle = N\\langle n\\rangle$, pero con ancho relativo $\\sim 1/\\sqrt{N}$ (la misma matemática del P10/P15): para $N \\gg 1$, la energía canónica está clavada en su promedio y las dos descripciones hablan del mismo estado.',
          },
          {
            title: 'Paso 4 · La sustitución que cierra la cuenta',
            text:
              'Con $u = \\langle n\\rangle = 1/(e^{\\beta\\hbar\\omega}-1)$:\n\n$$1 + u = \\frac{e^{\\beta\\hbar\\omega}}{e^{\\beta\\hbar\\omega}-1} \\quad\\Rightarrow\\quad \\frac{1+u}{u} = e^{\\beta\\hbar\\omega} \\quad\\Rightarrow\\quad \\ln\\frac{1+u}{u} = \\beta\\hbar\\omega.$$\n\nEl logaritmo que la T microcanónica traía colgado se vuelve exactamente el exponente canónico.',
          },
          {
            title: 'Paso 5 · Las dos temperaturas son la misma',
            text:
              'Sustituyendo en la $T$ del P4:\n\n$$\\frac{1}{T_{\\text{micro}}} = \\frac{k_B}{\\hbar\\omega}\\,\\beta\\hbar\\omega = \\beta k_B = \\frac{1}{T_{\\text{can}}}.$$\n\nEl documento lo escribe «$1/T = 1/T^\\prime$»: microcanónico y canónico predicen la MISMA temperatura en el límite termodinámico. Y las energías también cuadran: $\\langle E\\rangle = \\hbar\\omega(N\\langle n\\rangle + N/2) = \\hbar\\omega(q + N/2)$ — la misma convención de punto cero de ambos lados.',
          },
        ],
        result: 'u = \\frac{1}{e^{\\beta\\hbar\\omega}-1} \\;\\Rightarrow\\; \\ln\\frac{1+u}{u} = \\beta\\hbar\\omega \\;\\Rightarrow\\; \\frac{1}{T_{\\text{micro}}} = \\frac{k_B}{\\hbar\\omega}\\,\\beta\\hbar\\omega = \\frac{1}{T_{\\text{can}}}',
      },
    ],
    keyFormulas: [
      { label: 'Cuantos canónicos', latex: '\\langle n \\rangle = \\frac{1}{e^{\\beta\\hbar\\omega}-1}', note: 'La distribución de Bose en ε = ħω: el promedio de cuanta por oscilador.' },
      { label: 'La sustitución pegamento', latex: '\\ln\\frac{1+u}{u} \\;\\xrightarrow{\\;u\\,=\\,\\langle n\\rangle\\;}\\; \\beta\\hbar\\omega', note: 'Convierte la T microcanónica del P4 en la β canónica.' },
      { label: 'El veredicto', latex: '\\frac{1}{T_{\\text{micro}}} = \\frac{1}{T_{\\text{can}}} \\qquad (N \\gg 1)', note: 'Equivalencia de ensambles demostrada sobre un sistema concreto.' },
    ],
    examTips: [
      'Equivalencia de ensambles con un sistema concreto (el Einstein) es la pregunta conceptual favorita: el P5 muestra el mecanismo, el P15 lo generaliza con Poisson — ten los dos listos.',
      'Memoriza la sustitución (1+u)/u → e^{βħω}: es el pegamento entre literales; el resto del problema es sustituir y simplificar.',
    ],
    commonMistakes: [
      'Identificar u = ⟨n⟩ sin decir por qué: vale en el límite termodinámico porque Δq/⟨q⟩ ~ 1/√N — el pico canónico es tan agudo que E y ⟨E⟩ son intercambiables. Di la razón en una línea.',
      'Descuadrar los puntos ceros: si botas el Nħω/2 de un lado y no del otro, las energías no casan (aunque las T sí: el offset no entra en las derivadas).',
      'Vender «igualdad exacta»: es igualdad a orden N con correcciones O(1/N) — el enunciado mismo pide el límite N ≫ 1.',
    ],
    selfTest: [
      {
        q: '¿Qué legitima el paso u = ⟨n⟩?',
        a: 'La estrechez del pico canónico: la energía fluctúa con ancho relativo ~ 1/√N, así que para N ≫ 1 la distribución P(E) está concentrada en ⟨E⟩. Fijar E = ⟨E⟩ (microcanónico) y promediar (canónico) dan lo mismo a orden N.',
      },
      {
        q: '¿Dónde se esconde la distribución de Bose en este problema?',
        a: 'En ⟨n⟩ = 1/(e^{βħω}−1): el oscilador cuántico promedia sus niveles exactamente como un modo bosónico de energía ħω. Es la misma fórmula que gobierna fonones y fotones — y la que reaparece en el P13.',
      },
    ],
    links: [
      { label: 'Nota 20 · El sólido de Einstein', lessonId: 'sm-20' },
      { label: 'Nota 16 · El concepto de ensamble', lessonId: 'sm-16' },
    ],
  },
  {
    id: 'study5-6',
    number: 6,
    title: 'El oscilador armónico 3D clásico: Z, equipartición y C_V',
    tagline: 'Tres gaussianas por dimensión, la m que se cancela y el 2π/βωh del documento — con el puente h ↔ ħ y los 6 términos cuadráticos de la equipartición.',
    difficulty: 1,
    topics: ['Canónico', 'Oscilador armónico', 'Equipartición', 'Función de partición'],
    statement:
      'A classical 3D harmonic oscillator has Hamiltonian\n\n$$H = \\sum_{\\alpha=x,y,z} \\left[ \\frac{p_\\alpha^2}{2m} + \\frac{1}{2} m \\omega^2 x_\\alpha^2 \\right].$$\n\nUsing the canonical ensemble at temperature $T$, compute:\n\n**(a)** The partition function $Z$.\n\n**(b)** The average energy $\\langle E \\rangle$.\n\n**(c)** The heat capacity $C_V$.',
    parts: [
      {
        id: 'study5-6-a',
        label: '(a)',
        prompt: 'Compute the partition function $Z$ of the classical 3D harmonic oscillator at temperature $T$.',
        asks: 'La función de partición clásica: Z = (2π/βωh)³ — que con ħ se lee (k_BT/ħω)³.',
        approach:
          'Factorizar Z en tres copias 1D (la exponencial de una suma es el producto de exponenciales), evaluar las dos gaussianas por dimensión y juntar. Cerrar con el puente h ↔ ħ y el sanity check dimensional.',
        steps: [
          {
            title: 'Paso 1 · Factorizar: el 3D son tres 1D independientes',
            text:
              'El Hamiltoniano es una SUMA de tres osciladores 1D idénticos ($x$, $y$, $z$), y el peso canónico es $e^{-\\beta H}$ — exponencial de una suma = producto de exponenciales:\n\n$$Z = \\frac{1}{h^3} \\prod_{\\alpha=x,y,z} \\int dx_\\alpha\\, dp_\\alpha\\; e^{-\\beta\\left(\\frac{p_\\alpha^2}{2m} + \\frac12 m\\omega^2 x_\\alpha^2\\right)}.$$\n\nEs la misma factorización de $Z_N = Z_1^N$ del P8 y del P9: sin acoplamientos, cada grado de libertad se integra solo (Nota 16).',
          },
          {
            title: 'Paso 2 · Las dos gaussianas por dimensión',
            text:
              'La integral de momento es la de siempre, $\\int e^{-\\beta p^2/2m}dp = \\sqrt{2\\pi m/\\beta}$; la de posición su gemela, $\\int e^{-\\beta m\\omega^2 x^2/2}dx = \\sqrt{2\\pi/(\\beta m\\omega^2)}$. Ambas convergen porque el Hamiltoniano crece en las dos direcciones — sin confinamiento no hay $Z$.',
          },
          {
            title: 'Paso 3 · El producto por dimensión: la m se cancela',
            text:
              '$$\\frac{1}{h}\\sqrt{\\frac{2\\pi m}{\\beta}}\\;\\sqrt{\\frac{2\\pi}{\\beta m\\omega^2}} = \\frac{1}{h}\\,\\frac{2\\pi}{\\beta\\omega}.$$\n\n**Fíjate qué cancelación tan limpia:** la masa entra a una gaussiana arriba y a la otra abajo — cinética y potencial se reparten el papel y desaparecen. $Z$ no sabe de qué masa es el oscilador.',
          },
          {
            title: 'Paso 4 · El resultado del documento (con h) y su gemelo con ħ',
            text:
              'Cubando:\n\n$$Z = \\left(\\frac{2\\pi}{\\beta\\omega h}\\right)^3.$$\n\nEs la forma del documento — con $h$. Como $2\\pi/h = 1/\\hbar$, el mismo número es\n\n$$Z = \\left(\\frac{k_B T}{\\hbar\\omega}\\right)^3,$$\n\ny ahí se VE que es adimensional (energía/energía, tres veces). No es errata del PDF: h y ħ dan la misma Z con distinta ropa. **Puente al P8:** $(k_BT/\\hbar\\omega)$ es exactamente el límite alto-T de la $Z_1$ cuántica $1/(2\\sinh(\\beta\\hbar\\omega/2)) \\approx 1/(\\beta\\hbar\\omega)$ — este problema es el clásico que el Einstein cuántico devuelve a altas temperaturas.',
          },
        ],
        result: 'Z = \\left(\\frac{2\\pi}{\\beta\\omega h}\\right)^3 = \\left(\\frac{k_B T}{\\hbar\\omega}\\right)^3',
      },
      {
        id: 'study5-6-b',
        label: '(b)',
        prompt: 'Compute the average energy $\\langle E \\rangle$.',
        asks: '⟨E⟩ = 3k_BT: una por dimensión, o seis términos cuadráticos × ½k_BT si lo lees por equipartición.',
        approach:
          'Derivar lnZ respecto a β (lnZ = −3lnβ + constante, cae en una línea), y verificar por equipartición contando los términos cuadráticos del Hamiltoniano. Dos rutas, mismo número.',
        steps: [
          {
            title: 'Paso 1 · La ruta de la derivada',
            text:
              'Con $Z \\propto \\beta^{-3}$: $\\ln Z = -3\\ln\\beta + \\text{cte}$, así que\n\n$$\\langle E\\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta} = \\frac{3}{\\beta} = 3k_B T.$$\n\nLa constante (la que trae $h$, $m$, $\\omega$) muere en la derivada — por eso $\\langle E\\rangle$ no depende de ninguna de ellas.',
          },
          {
            title: 'Paso 2 · La ruta de equipartición (la que explica el PORQUÉ)',
            text:
              'El teorema de equipartición dice: cada término CUADRÁTICO del Hamiltoniano aporta $\\frac12 k_B T$ al promedio. Aquí hay SEIS: tres momentos ($p_x^2/2m$, $p_y^2/2m$, $p_z^2/2m$) y tres posiciones ($\\frac12 m\\omega^2 x_\\alpha^2$…):\n\n$$\\langle E \\rangle = 6 \\times \\frac{1}{2}k_B T = 3k_B T.$$\n\nAmbas rutas coinciden — como debe ser. Cuenta los términos y sabrás la energía sin derivar nada.',
          },
          {
            title: 'Paso 3 · El contexto de la familia',
            text:
              'Compara los tres sistemas clásicos del set: partícula libre 3D (3 términos, $\\frac32 k_BT$), rotor lineal (2 términos, $k_BT$ — el P7) y oscilador 3D (6 términos, $3k_BT$). La equipartición convierte el conteo de términos cuadráticos en energía — y el P8 mostrará cuándo (y por qué) falla.',
          },
        ],
        result: '\\langle E\\rangle = -\\frac{\\partial\\ln Z}{\\partial\\beta} = \\frac{3}{\\beta} = 3k_BT \\qquad (6\\ \\text{términos cuadráticos} \\times \\tfrac12 k_B T)',
      },
      {
        id: 'study5-6-c',
        label: '(c)',
        prompt: 'Compute the heat capacity $C_V$.',
        asks: 'C_V = 3k_B — constante, independiente de T: la firma de la equipartición clásica.',
        approach:
          'Derivar ⟨E⟩ respecto a T a V fijo; leer el resultado y comentar la física: el clásico no congela nada. La historia completa la cierra el P8.',
        steps: [
          {
            title: 'Paso 1 · Derivar: energía lineal ⇒ calor constante',
            text:
              '$$C_V = \\left(\\frac{\\partial\\langle E\\rangle}{\\partial T}\\right)_V = 3k_B.$$\n\nLineal en $T$ la energía, constante el calor específico — ni $m$, ni $\\omega$, ni $T$ aparecen. La equipartición clásica es democrática: todos los términos cuadráticos cotizan igual, siempre.',
          },
          {
            title: 'Paso 2 · La lectura física: lo que este resultado NO puede hacer',
            text:
              'A baja temperatura, los sólidos reales tienen $C_V \\to 0$: se congelan. El clásico no tiene ese mecanismo — sus niveles son continuos y la equipartición paga SIEMPRE. Este problema es la foto del «antes» de la historia del modelo de Einstein (Nota 20): el P8 mete los niveles discretos $\\hbar\\omega(n+\\frac12)$ y el congelamiento aparece solo.',
          },
          {
            title: 'Paso 3 · Dulong–Petit para N átomos (el puente cuantitativo)',
            text:
              'Un átomo en un sólido vibra como un oscilador 3D: $N$ átomos dan $\\langle E\\rangle = 3Nk_BT$ y\n\n$$C_V = 3Nk_B \\qquad (\\text{Dulong–Petit}),$$\n\nel valor clásico que a temperatura ambiente ya cuadra con experimento — y que a baja T fracasa estrepitosamente. Ese es el hueco que el P8 llena con la misma $\\omega$.',
          },
        ],
        result: 'C_V = \\left(\\frac{\\partial\\langle E\\rangle}{\\partial T}\\right)_V = 3k_B \\qquad (\\text{y } 3Nk_B \\text{ para } N \\text{ átomos: Dulong–Petit})',
      },
    ],
    keyFormulas: [
      { label: 'Z del oscilador 3D clásico', latex: 'Z = \\left(\\frac{2\\pi}{\\beta\\omega h}\\right)^3 = \\left(\\frac{k_BT}{\\hbar\\omega}\\right)^3', note: 'Con h o con ħ: 2π/h = 1/ħ — la m se cancela entre cinética y potencial.' },
      { label: 'Equipartición', latex: '\\langle E \\rangle = 3k_B T = 6\\times\\tfrac12 k_B T', note: 'Un ½k_BT por término cuadrático: 3 momentos + 3 posiciones.' },
      { label: 'El calor clásico', latex: 'C_V = 3k_B', note: 'Constante: el clásico no congela — el P8 cuántico sí (exponencialmente).' },
    ],
    examTips: [
      'Las gaussianas (2πm/β)^{1/2} y (2π/βmω²)^{1/2} y su producto 2π/βωh salen en TODOS los Z clásicos: tenlas pre-escritas en la hoja.',
      'Si la pregunta se escala a N osciladores (el sólido), Z_N = Z^N por independencia, ⟨E⟩ = 3Nk_BT y C_V = 3Nk_B (Dulong–Petit) — la multiplicación es gratis.',
    ],
    commonMistakes: [
      'Mezclar h y ħ en la misma fórmula ((2π/βωħ)³·(1/h)³ o similares): (2π/βωh)³ y (k_BT/ħω)³ son LA MISMA Z — 2π/h = 1/ħ. No las compongas.',
      'Contar solo los 3 momentos en la equipartición: son SEIS términos cuadráticos (posiciones incluidas); sin ellas sale k_BT en vez de 3k_BT.',
      'Esperar dependencia en T, m o ω de C_V: en el clásico NO hay — la equipartición es ciega a parámetros; la dependencia aparece solo en el P8.',
    ],
    selfTest: [
      {
        q: '¿Por qué la masa se cancela en Z?',
        a: 'Porque entra en las dos gaussianas con papeles opuestos: la de momento trae m arriba y la de posición trae m abajo, y el producto las tumba. Físicamente: cinética y potencial se reparten la energía simétricamente en la órbita, y la estadística solo ve el producto.',
      },
      {
        q: '¿Qué le falta a este resultado para describir un sólido a baja T?',
        a: 'La cuántica: con niveles ħω(n+½), el primer estado excitado cuesta ħω y a k_BT ≪ ħω nadie lo paga — C_V se congela como Nk_B(βħω)²e^{−βħω} (P8). Este problema es exactamente el límite alto-T del P8.',
      },
    ],
    links: [
      { label: 'Nota 18p · McQuarrie 18: Z y gases ideales', lessonId: 'sm-18p' },
      { label: 'Nota 16 · El concepto de ensamble', lessonId: 'sm-16' },
      { label: 'Nota 20 · El sólido de Einstein', lessonId: 'sm-20' },
    ],
  },
  {
    id: 'study5-7',
    number: 7,
    title: 'El rotor rígido: (2J+1), la θ_rot y el k_BT de dos grados',
    tagline: 'La suma degenerada del rotor diatómico, el truco x = J(J+1) que la integra exacta, y Z ≈ T/θ_rot con θ_rot = ħ²/2Ik_B — el gemelo rotacional de la Nota 18p.',
    difficulty: 2,
    topics: ['Canónico', 'Rotor rígido', 'Temperatura rotacional', 'Equipartición'],
    statement:
      'Consider a **quantum rigid rotor** (e.g., a diatomic molecule) with energy levels\n\n$$E_J = \\frac{\\hbar^2}{2I}J(J+1), \\quad J = 0, 1, 2, \\dots$$\n\nand degeneracy $g_J = 2J+1$.\n\n**(a)** Write the canonical partition function $Z(T)$.\n\n**(b)** Obtain the high-temperature approximation for $Z(T)$.\n\n**(c)** Find the average energy $\\langle E\\rangle$ in this high-$T$ limit.',
    parts: [
      {
        id: 'study5-7-a',
        label: '(a)',
        prompt: 'Write the canonical partition function $Z(T)$ of the quantum rigid rotor.',
        asks: 'La suma explícita: Z(T) = Σ_J (2J+1) e^{−βħ²J(J+1)/2I}, con la degeneración (2J+1) puesta.',
        approach:
          'Escribir Z como suma de pesos de Boltzmann sobre los niveles, sin olvidar que cada J trae (2J+1) estados (las proyecciones m_J). Reconocer el espectro de la molécula diatómica de la Nota 18p.',
        steps: [
          {
            title: 'Paso 1 · La suma canónica con degeneración',
            text:
              'La función de partición suma el peso de Boltzmann de cada ESTADO, y el nivel $J$ no es un estado: son $2J+1$ (las proyecciones $m_J = -J, \\dots, J$ — el rotor apunta a $2J+1$ direcciones). Sumar niveles y luego degeneraciones es lo mismo que sumar estados:\n\n$$Z(T) = \\sum_{J=0}^{\\infty} (2J+1)\\,\\exp\\left[-\\beta\\,\\frac{\\hbar^2}{2I}J(J+1)\\right].$$',
          },
          {
            title: 'Paso 2 · Leer la física del espectro',
            text:
              'El espaciamiento crece casi cuadráticamente en $J$ ($J(J+1) \\approx J^2$): a baja T solo $J = 0$ contribuye; a alta T muchos niveles participan y la suma engorda. La constante que gobierna la competencia es la energía del primer nivel, $\\hbar^2\\cdot 1\\cdot 2/2I = \\hbar^2/I$ frente a $k_BT$ — el literal (b) lo bautiza como temperatura rotacional.',
          },
        ],
        result: 'Z(T) = \\sum_{J=0}^{\\infty} (2J+1)\\,\\exp\\left[-\\beta\\,\\frac{\\hbar^2}{2I}J(J+1)\\right]',
      },
      {
        id: 'study5-7-b',
        label: '(b)',
        prompt: 'Obtain the high-temperature approximation for $Z(T)$.',
        asks: 'Z ≈ T/θ_rot con θ_rot = ħ²/2Ik_B — vía la suma convertida en integral y resuelta EXACTA con la sustitución x = J(J+1).',
        approach:
          'A T alta hay muchos J poblados: la suma se aproxima por integral. La clave elegante: (2J+1)dJ = d(J(J+1)) — la degeneración es la derivada de la energía, y la integral se hace sola. La ruta del documento (J² y 2J) da lo mismo.',
        steps: [
          {
            title: 'Paso 1 · Cuándo y por qué la suma se vuelve integral',
            text:
              'Si $T \\gg \\hbar^2/2Ik_B$, el peso cambia poco entre $J$ y $J+1$: muchos niveles aportan y la suma se aproxima por una integral — el mismo paso del continuo del P3, ahora en $J$. La condición se lee «el espaciamiento es chico frente a $k_BT$».',
          },
          {
            title: 'Paso 2 · El truco exacto: (2J+1)dJ = d[J(J+1)]',
            text:
              'Sustituye $x = J(J+1)$, cuyo diferencial es exactamente $dx = (2J+1)\\,dJ$ — ¡la degeneración ES la derivada de la energía! La integral queda de primer grado:\n\n$$Z \\approx \\int_0^{\\infty} (2J+1)\\,e^{-\\beta\\frac{\\hbar^2}{2I}J(J+1)}dJ = \\int_0^{\\infty} e^{-\\beta\\frac{\\hbar^2}{2I}x}\\,dx = \\frac{2I}{\\beta\\hbar^2}.$$\n\nUna línea, sin aproximación adicional en el integrando.',
          },
          {
            title: 'Paso 3 · La ruta del documento (la misma respuesta)',
            text:
              'El PDF hace $J(J+1) \\approx J^2$ y $2J+1 \\approx 2J$ para $J$ grande: $\\int_0^\\infty 2J\\,e^{-\\beta\\hbar^2J^2/2I}dJ = 2I/\\beta\\hbar^2$ — idéntico resultado, porque la gaussiana se domina en $J$ grande. Las dos rutas son legítimas; la del Paso 2 es más limpia (y exacta para la integral).',
          },
          {
            title: 'Paso 4 · Bautizar la escala: θ_rot',
            text:
              'Define la temperatura rotacional\n\n$$\\theta_{\\mathrm{rot}} \\equiv \\frac{\\hbar^2}{2Ik_B} \\quad\\Rightarrow\\quad Z \\approx \\frac{2Ik_BT}{\\hbar^2} = \\frac{T}{\\theta_{\\mathrm{rot}}}.$$\n\n**Aviso de errata didáctica:** el PDF dice «more precisely, one finds Z ≈ T/θ_rot» — pero $2I/(\\beta\\hbar^2)$ ES $T/\\theta_{\\mathrm{rot}}$, exactamente el mismo número (¡compruébalo!). La refinación REAL es la corrección de Mulholland (McQuarrie §18): $Z \\approx \\frac{T}{\\theta_{\\mathrm{rot}}} + \\frac13 + \\frac{1}{15}\\frac{\\theta_{\\mathrm{rot}}}{T} + \\cdots$ — el +1/3 es la corrección de Euler–Maclaurin por reemplazar suma por integral.',
          },
        ],
        result: 'Z \\approx \\frac{2I}{\\beta\\hbar^2} = \\frac{2Ik_BT}{\\hbar^2} = \\frac{T}{\\theta_{\\mathrm{rot}}}, \\qquad \\theta_{\\mathrm{rot}} \\equiv \\frac{\\hbar^2}{2Ik_B}',
      },
      {
        id: 'study5-7-c',
        label: '(c)',
        prompt: 'Find the average energy $\\langle E\\rangle$ in this high-$T$ limit.',
        asks: '⟨E⟩ = k_BT: dos grados rotacionales × ½k_BT — y C_V = k_B por molécula.',
        approach:
          'Derivar lnZ (que es −lnβ más constantes): la energía cae en una línea. Verificar con equipartición contando los DOS grados rotacionales de una molécula lineal.',
        steps: [
          {
            title: 'Paso 1 · La derivada',
            text:
              'Con $Z \\approx 2I/(\\beta\\hbar^2)$: $\\ln Z = -\\ln\\beta + \\text{cte}$, así que\n\n$$\\langle E\\rangle = -\\frac{\\partial\\ln Z}{\\partial\\beta} = \\frac{1}{\\beta} = k_B T.$$',
          },
          {
            title: 'Paso 2 · La lectura de equipartición: ¿por qué exactamente k_BT y no 3/2?',
            text:
              'Una molécula DIATÓMICA lineal tiene DOS grados de rotación libre (sobre los dos ejes perpendiculares al eje molecular); la rotación sobre su propio eje tiene $I \\approx 0$ (los electrones se llevan toda la inercia) y está congelada cuánticamente. Son 2 términos cuadráticos:\n\n$$\\langle E\\rangle = 2 \\times \\tfrac12 k_B T = k_B T.$$\n\nCompara: partícula libre 3D (3 grados, $\\frac32 k_BT$) y oscilador 3D (6 términos, $3k_BT$ — el P6). El rotor es el caso «2» de la familia.',
          },
          {
            title: 'Paso 3 · El calor rotacional (y su huella en C_V de gases)',
            text:
              '$C_V^{\\mathrm{rot}} = \\partial\\langle E\\rangle/\\partial T = k_B$ por molécula — constante a alta T, como todo lo clásico. Es la pieza que en un gas diatómico suma con la traslacional ($\\frac32 k_B$) y (a T suficiente alta) con la vibracional ($k_B$ del oscilador 1D en su régimen clásico): la escalera de $C_V$ de los gases es literalmente el conteo de grados de libertad que ya despertaron.',
          },
        ],
        result: '\\langle E\\rangle = -\\frac{\\partial\\ln Z}{\\partial\\beta} = k_B T \\qquad (2\\ \\text{grados rotacionales} \\times \\tfrac12 k_B T), \\qquad C_V^{\\mathrm{rot}} = k_B',
      },
    ],
    keyFormulas: [
      { label: 'Z del rotor', latex: 'Z = \\sum_{J=0}^{\\infty}(2J+1)\\,e^{-\\beta\\frac{\\hbar^2}{2I}J(J+1)}', note: 'Cada nivel J trae 2J+1 proyecciones.' },
      { label: 'La temperatura rotacional', latex: '\\theta_{\\mathrm{rot}} = \\frac{\\hbar^2}{2Ik_B}', note: 'T ≫ θ_rot es la condición para sumar con integral.' },
      { label: 'Z a alta T', latex: 'Z \\approx \\frac{T}{\\theta_{\\mathrm{rot}}} = \\frac{2Ik_BT}{\\hbar^2}', note: 'Con Mulholland: Z ≈ T/θ_rot + 1/3 + ⋯ (la corrección que el PDF confunde).' },
      { label: 'Energía rotacional', latex: '\\langle E\\rangle = k_B T, \\qquad C_V^{\\mathrm{rot}} = k_B', note: 'Dos grados rotacionales: equipartición.' },
    ],
    examTips: [
      'La pareja (2J+1, J(J+1)) con la sustitución x = J(J+1) es el truco elegante del rotor: escríbelo explícito — llega a 2I/βħ² en una línea y demuestra que sabes de dónde sale.',
      'Sabe citar θ_rot = ħ²/2Ik_B y el criterio T ≫ θ_rot: es la parte conceptual típica de pregunta corta, y conecta con la escalera de C_V de gases diatómicos (Nota 18p).',
    ],
    commonMistakes: [
      'Olvidar la degeneración (2J+1): sin ella Z ∝ T^{1/2} y ⟨E⟩ = k_BT/2 — un grado menos y el rotor engaña.',
      'Aproximar J(J+1) ≈ J² sin avisar que 2J+1 ≈ 2J va JUNTO (o mejor: usar la sustitución exacta x = J(J+1), dx = (2J+1)dJ, que no necesita ninguno de los dos recortes).',
      'Contar tres grados rotacionales: la molécula LINEAL solo tiene dos — la rotación sobre su eje tiene I ≈ 0 y está congelada.',
    ],
    selfTest: [
      {
        q: '¿Por qué (2J+1) hace que la integral se haga sola?',
        a: 'Porque es exactamente la derivada de J(J+1): con x = J(J+1), dx = (2J+1)dJ, y la integral degenerada se vuelve ∫e^{−βħ²x/2I}dx = 2I/βħ². La degeneración y la energía vienen de la misma fórmula — el espectro está diseñado para que esto pase.',
      },
      {
        q: 'El PDF dice «more precisely, one finds Z ≈ T/θ_rot» después de obtener Z ≈ 2I/βħ². ¿Hay diferencia?',
        a: 'Ninguna: 2I/(βħ²) = 2Ik_BT/ħ² = T/θ_rot — son el mismo número escrito distinto. La refinación real es la corrección de Mulholland (Z ≈ T/θ_rot + 1/3 + ⋯), que corrige el paso suma→integral vía Euler–Maclaurin.',
      },
    ],
    links: [
      { label: 'Nota 18p · McQuarrie 18: Z y el rotor', lessonId: 'sm-18p' },
      { label: 'Nota 16 · El concepto de ensamble', lessonId: 'sm-16' },
    ],
  },
  {
    id: 'study5-8',
    number: 8,
    title: 'El sólido de Einstein canónico: Z_N, ⟨E⟩ y la curva de C_V',
    tagline: 'La serie geométrica del oscilador cuántico elevada a N: energía con punto cero, y el C_V de Einstein que baja a cero exponencialmente y sube al Dulong–Petit.',
    difficulty: 2,
    topics: ['Canónico', 'Sólido de Einstein', 'Capacidad calorífica', 'Dulong–Petit'],
    statement:
      'For the Einstein solid of $N$ oscillators with frequency $\\omega$, compute in the canonical ensemble:\n\n**(a)** The partition function $Z_N$.\n\n**(b)** The average energy $\\langle E\\rangle$.\n\n**(c)** The heat capacity $C_V$.',
    parts: [
      {
        id: 'study5-8-a',
        label: '(a)',
        prompt: 'Compute the partition function $Z_N$ of $N$ independent quantum oscillators.',
        asks: 'La cadena Z₁ = e^{−βħω/2}/(1−e^{−βħω}) y su elevación a N: Z_N = Z₁^N.',
        approach:
          'Sumar la serie geométrica de un oscilador (niveles ħω(n+½)), reconocer el ratio e^{−βħω} y multiplicar N copias por independencia. Es la contraparte cuántica del P6 y la canónica del P4.',
        steps: [
          {
            title: 'Paso 1 · El espectro de UN oscilador',
            text:
              'Los niveles son $E_n = \\hbar\\omega(n + \\frac12)$ con $n = 0, 1, 2, \\dots$: el escalón $\\hbar\\omega$ más el punto cero $\\hbar\\omega/2$ que ninguno se quita (Nota 20). Es lo que distingue este problema del P6: aquí los niveles son discretos y a baja T eso va a importar muchísimo.',
          },
          {
            title: 'Paso 2 · La serie geométrica',
            text:
              'El peso del nivel $n$ es $e^{-\\beta\\hbar\\omega(n+1/2)} = e^{-\\beta\\hbar\\omega/2}\\,e^{-\\beta\\hbar\\omega n}$, así que\n\n$$Z_1 = \\sum_{n=0}^{\\infty} e^{-\\beta\\hbar\\omega(n+1/2)} = e^{-\\beta\\hbar\\omega/2}\\sum_{n=0}^{\\infty}\\left(e^{-\\beta\\hbar\\omega}\\right)^n = \\frac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}},$$\n\nuna geométrica de ratio $e^{-\\beta\\hbar\\omega} < 1$ — siempre convergente, porque el oscilador no tiene techo pero sí escalones.',
          },
          {
            title: 'Paso 3 · La forma simétrica (para reconocerla en el examen)',
            text:
              'Multiplicando arriba y abajo por $e^{\\beta\\hbar\\omega/2}$:\n\n$$Z_1 = \\frac{1}{e^{\\beta\\hbar\\omega/2} - e^{-\\beta\\hbar\\omega/2}} = \\frac{1}{2\\sinh(\\beta\\hbar\\omega/2)}.$$\n\n**Puente al P6:** para $\\beta\\hbar\\omega \\ll 1$, $2\\sinh(\\beta\\hbar\\omega/2) \\approx \\beta\\hbar\\omega$, así que $Z_1 \\approx k_BT/\\hbar\\omega$ — exactamente el oscilador 1D clásico del P6. El clásico es el límite alto-T del cuántico, como debe ser.',
          },
          {
            title: 'Paso 4 · N osciladores independientes',
            text:
              'Sin acoplamientos, el peso total es producto de pesos: $Z_N = Z_1^N$ — la misma factorización del P6 y del P9, y la razón por la que TODO el problema se resuelve con un solo oscilador y una potencia.',
          },
        ],
        result: 'Z_1 = \\sum_{n=0}^{\\infty} e^{-\\beta\\hbar\\omega(n+1/2)} = \\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}} = \\frac{1}{2\\sinh(\\beta\\hbar\\omega/2)}, \\qquad Z_N = Z_1^N',
      },
      {
        id: 'study5-8-b',
        label: '(b)',
        prompt: 'Compute the average energy $\\langle E\\rangle$.',
        asks: '⟨E⟩ = N[ħω/2 + ħω/(e^{βħω}−1)]: punto cero + cuantos térmicos — el ⟨E⟩ que el P5 ya usaba.',
        approach:
          'lnZ_N = N lnZ₁ y derivar respecto a β: el logaritmo de la geométrica se deriva en dos términos, que se leen como punto cero más ocupación térmica.',
        steps: [
          {
            title: 'Paso 1 · Reducir a un oscilador y derivar',
            text:
              '$\\langle E\\rangle = -\\frac{\\partial \\ln Z_N}{\\partial\\beta} = -N\\,\\frac{\\partial \\ln Z_1}{\\partial\\beta}$, con\n\n$$\\ln Z_1 = -\\frac{\\beta\\hbar\\omega}{2} - \\ln\\left(1 - e^{-\\beta\\hbar\\omega}\\right).$$\n\nSolo hay que derivar esas dos piezas.',
          },
          {
            title: 'Paso 2 · Derivar (con cuidado en el signo del logaritmo)',
            text:
              'La primera pieza da $-\\hbar\\omega/2$. La segunda: $\\frac{\\partial}{\\partial\\beta}\\left[-\\ln(1-e^{-\\beta\\hbar\\omega})\\right] = -\\frac{\\hbar\\omega\\, e^{-\\beta\\hbar\\omega}}{1 - e^{-\\beta\\hbar\\omega}}$ (regla de la cadena: el argumento CRECE con β, así que sale un menos). Juntando con el menos global de $\\langle E\\rangle$:\n\n$$\\frac{\\langle E\\rangle}{N} = \\frac{\\hbar\\omega}{2} + \\hbar\\omega\\,\\frac{e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}} = \\frac{\\hbar\\omega}{2} + \\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}.$$',
          },
          {
            title: 'Paso 3 · Leer el resultado: punto cero + cuantos térmicos',
            text:
              'El primer término es el $N\\hbar\\omega/2$ irremovible; el segundo es $\\hbar\\omega\\langle n\\rangle$ con $\\langle n\\rangle = 1/(e^{\\beta\\hbar\\omega}-1)$ — la distribución de Bose del P5. **Coherencia con el P4:** $\\langle E\\rangle = \\hbar\\omega(N\\langle n\\rangle + N/2) = \\hbar\\omega(q + N/2)$ — la MISMA fórmula de energía que el microcanónico, con $q$ promediado. Los dos ensambles cuentan la misma física.',
          },
          {
            title: 'Paso 4 · Los dos límites de la energía',
            text:
              '**Alta T** ($\\beta\\hbar\\omega \\ll 1$): $e^{\\beta\\hbar\\omega} \\approx 1 + \\beta\\hbar\\omega$, así que $\\langle E\\rangle \\approx N\\hbar\\omega/2 + Nk_BT$ — el punto cero se vuelve polvo y cada oscilador carga su $k_BT$ (P6 y Dulong–Petit). **Baja T** ($\\beta\\hbar\\omega \\gg 1$): $\\langle E\\rangle \\to N\\hbar\\omega/2 + N\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}$ — todo el mundo en el nivel 0: solo punto cero y un susurro exponencial de excitación.',
          },
        ],
        result: '\\langle E\\rangle = -\\frac{\\partial\\ln Z_N}{\\partial\\beta} = N\\left[\\frac{\\hbar\\omega}{2} + \\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}\\right]',
      },
      {
        id: 'study5-8-c',
        label: '(c)',
        prompt: 'Compute the heat capacity $C_V$.',
        asks: 'C_V = Nk_B(βħω)² e^{βħω}/(e^{βħω}−1)² — el famoso Einstein: Nk_B arriba, congelamiento exponencial abajo.',
        approach:
          'Derivar ⟨E⟩ respecto a T con la sustitución x = βħω para no perderse en la regla de la cadena. El punto cero se va (constante). Cerrar con los dos límites y su lectura histórica.',
        steps: [
          {
            title: 'Paso 1 · El punto cero no cotiza',
            text:
              'En $C_V = \\partial\\langle E\\rangle/\\partial T$ solo deriva el término térmico: el $N\\hbar\\omega/2$ es constante y MUERE. Primera lección del literal — la capacidad calorífica no ve el punto cero, solo los escalones que se excitan.',
          },
          {
            title: 'Paso 2 · La sustitución x = βħω y la regla de la cadena',
            text:
              'Con $x \\equiv \\beta\\hbar\\omega = \\hbar\\omega/k_BT$: $\\frac{dx}{dT} = -\\frac{x}{T}$, así que\n\n$$\\frac{\\partial}{\\partial T}\\left[\\frac{\\hbar\\omega}{e^{x}-1}\\right] = \\hbar\\omega\\,\\frac{-e^x}{(e^x-1)^2}\\cdot\\left(-\\frac{x}{T}\\right) = \\frac{\\hbar\\omega}{T}\\,\\frac{x\\,e^x}{(e^x-1)^2}.$$',
          },
          {
            title: 'Paso 3 · Recoger: la fórmula de Einstein',
            text:
              'Multiplicando por $N$ y usando $N\\hbar\\omega/T = Nk_B\\,x$:\n\n$$C_V = Nk_B\\,(\\beta\\hbar\\omega)^2\\,\\frac{e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}.$$\n\nEscribe SIEMPRE la sustitución $x = \\beta\\hbar\\omega$ antes de derivar: la mayoría de los errores del literal son de regla de la cadena, no de física.',
          },
          {
            title: 'Paso 4 · Los dos límites (la historia del modelo)',
            text:
              '**Alta T** ($x \\to 0$): $e^x \\approx 1+x$, así que $x^2e^x/(e^x-1)^2 \\to 1$ y $C_V \\to Nk_B$ — Dulong–Petit: la recuperación del clásico (P6 con N osciladores; $3N$ si son los 3N modos de N átomos). **Baja T** ($x \\to \\infty$): $C_V \\approx Nk_B\\,x^2 e^{-x} \\to 0$ — congelamiento EXPONENCIAL: el primer cuanto cuesta $\\hbar\\omega$ y a $k_BT \\ll \\hbar\\omega$ nadie lo paga.',
          },
          {
            title: 'Paso 5 · El contexto histórico (un párrafo de examen)',
            text:
              'Este es el resultado por el que Einstein metió la cuántica en la física del sólido (Nota 20): el Dulong–Petit clásico no podía explicar por qué el diamante a temperatura ambiente ya tiene $C_V$ reducida, y mucho menos el colapso a baja T. El modelo es cualitativamente correcto (congela), cuantitativamente imperfecto (congela como $e^{-\\hbar\\omega/k_BT}$; el sólido real, como $T^3$ — eso lo arregla Debye con un espectro de ω en vez de una sola frecuencia).',
          },
        ],
        result: 'C_V = Nk_B\\,(\\beta\\hbar\\omega)^2\\,\\frac{e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2} \\;\\to\\; \\begin{cases} Nk_B & T \\gg \\hbar\\omega/k_B \\;(\\text{Dulong–Petit}) \\\\ Nk_B(\\beta\\hbar\\omega)^2 e^{-\\beta\\hbar\\omega} & T \\ll \\hbar\\omega/k_B \end{cases}',
      },
    ],
    keyFormulas: [
      { label: 'Z₁ del oscilador cuántico', latex: 'Z_1 = \\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}} = \\frac{1}{2\\sinh(\\beta\\hbar\\omega/2)}', note: 'Geométrica con ratio e^{−βħω}; a alta T se vuelve k_BT/ħω (el P6).' },
      { label: 'La energía', latex: '\\langle E\\rangle = N\\left[\\frac{\\hbar\\omega}{2} + \\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}\\right]', note: 'Punto cero + ħω⟨n⟩: el ⟨n⟩ de Bose del P5.' },
      { label: 'C_V de Einstein', latex: 'C_V = Nk_B(\\beta\\hbar\\omega)^2\\frac{e^{\\beta\\hbar\\omega}}{(e^{\\beta\\hbar\\omega}-1)^2}', note: 'Nk_B a alta T; congelamiento exponencial a baja T.' },
    ],
    examTips: [
      'La cadena Z₁ → Z_N = Z₁^N → ⟨E⟩ → C_V con sus DOS límites es el pipeline canónico más citado del curso (Nota 20): el profesor la pide completa, límites incluidos.',
      'Escribe la sustitución x = βħω explícitamente antes de derivar: evita el error del cuadrado del denominador y demuestra control de la regla de la cadena.',
    ],
    commonMistakes: [
      'Arrastrar el punto cero a C_V: Nħω/2 es constante, su derivada es CERO — C_V solo ve el término térmico.',
      'Perder el cuadrado del denominador al derivar (regla de la cadena): el (e^x−1)² del denominador es la firma de la fórmula; sin él, los límites no cuadran.',
      'Confundir N osciladores 1D con N átomos: el sólido de Einstein de N átomos lleva 3N osciladores (uno por dirección) y su Dulong–Petit es 3Nk_B — aquí el documento trabaja con N osciladores, y el límite alto-T es Nk_B.',
    ],
    selfTest: [
      {
        q: '¿De dónde sale el e^{βħω} del numerador de C_V?',
        a: 'De derivar (e^{βħω}−1)^{−1} respecto a T: la regla de la cadena trae e^{βħω}·(dx/dT); al recomponer con el x de dx/dT queda el x² delante. Es exactamente el paso donde más se equivoca la gente.',
      },
      {
        q: '¿Qué arregla este modelo que el clásico del P6 no podía, y qué sigue mal?',
        a: 'Arregla el congelamiento: C_V → 0 cuando k_BT ≪ ħω porque el primer excitado cuesta ħω. Sigue mal la FORMA del congelamiento: Einstein da e^{−ħω/k_BT}, el sólido real da T³ (Debye, con espectro de frecuencias en vez de una sola ω).',
      },
    ],
    links: [
      { label: 'Nota 20 · El sólido de Einstein', lessonId: 'sm-20' },
      { label: 'Nota 16 · El concepto de ensamble', lessonId: 'sm-16' },
    ],
  },
  {
    id: 'study5-9',
    number: 9,
    title: 'Espines independientes en el canónico: cosh, tanh y la ley de Curie',
    tagline: 'El mismo sistema del P1 en el otro ensamble: Z_N = [2cosh(βμB)]^N, M = Nμ tanh(βμB) y χ = Nμ²/k_BT — con el signo de la convención explicado.',
    difficulty: 2,
    topics: ['Canónico', 'Paramagnetismo', 'Ley de Curie', 'Espines ½'],
    statement:
      'Consider $N$ independent spin-$\\frac{1}{2}$ particles in a magnetic field $B$, with energies $\\pm\\mu B$. Using the canonical ensemble:\n\n**(a)** Compute the partition function $Z_N$.\n\n**(b)** Find the magnetization $M$.\n\n**(c)** Show that the susceptibility obeys Curie\u2019s law.',
    parts: [
      {
        id: 'study5-9-a',
        label: '(a)',
        prompt: 'Compute the partition function $Z_N$ of $N$ independent spins in a magnetic field $B$.',
        asks: 'Z₁ = 2cosh(βμB) y su elevación a N: Z_N = [2cosh(βμB)]^N.',
        approach:
          'Un espín tiene DOS estados con pesos de Boltzmann e^{±βμB}: la suma de dos exponenciales es 2cosh. N espines independientes multiplican. Mismo sistema, misma convención de signos que el P1.',
        steps: [
          {
            title: 'Paso 1 · Un espín: dos pesos de Boltzmann',
            text:
              'Con la convención del P1 (energía $-\\mu B s$, $s = \\pm 1$): el espín alineado (up) pesa $e^{+\\beta\\mu B}$ (energía $-\\mu B$) y el antialineado pesa $e^{-\\beta\\mu B}$. La función de partición de DOS estados es su suma:\n\n$$Z_1 = e^{-\\beta\\mu B} + e^{\\beta\\mu B} = 2\\cosh(\\beta\\mu B).$$\n\nEl cosh lo guarda TODO: crece con el campo (el gap se abre) y vale 2 en $B = 0$ (dos estados degenerados).',
          },
          {
            title: 'Paso 2 · N espines: el producto de siempre',
            text:
              'Sin interacciones, el peso total es el producto: $Z_N = Z_1^N$, o sea\n\n$$Z_N = \\left[2\\cosh(\\beta\\mu B)\\right]^N.$$\n\nLa misma factorización del P6 y del P8 — es LA estructura del ensamble canónico para piezas independientes (Nota 16). **Chequeo de consistencia con el P1:** en $B = 0$, $Z_N = 2^N$ y $S = k_B\\ln Z_N = Nk_B\\ln 2$ — exactamente la entropía máxima del conteo microcanónico. Los dos ensambles se tocan ya en este chequeo.',
          },
        ],
        result: 'Z_1 = e^{-\\beta\\mu B} + e^{\\beta\\mu B} = 2\\cosh(\\beta\\mu B), \\qquad Z_N = \\left[2\\cosh(\\beta\\mu B)\\right]^N',
      },
      {
        id: 'study5-9-b',
        label: '(b)',
        prompt: 'Find the magnetization $M$.',
        asks: 'M = Nμ tanh(βμB): saturación Nμ a campo fuerte, respuesta lineal a campo débil.',
        approach:
          'La magnetización es el momento total: M = Nμ⟨s⟩. El promedio del espín sale de la suma ponderada de s = ±1 — el cosh normaliza, el sinh sobrevive: tanh.',
        steps: [
          {
            title: 'Paso 1 · M como promedio del espín total',
            text:
              'Cada espín aporta $\\mu s_i$ al momento magnético: $M = \\mu\\sum_i \\langle s_i\\rangle = N\\mu\\,\\langle s\\rangle$. Todo el literal es calcular $\\langle s\\rangle$ — el mismo $m$ del P1, pero ahora promedio canónico.',
          },
          {
            title: 'Paso 2 · El promedio de dos valores',
            text:
              'Con los dos estados $s = \\pm 1$ y sus pesos:\n\n$$\\langle s \\rangle = \\frac{(+1)e^{\\beta\\mu B} + (-1)e^{-\\beta\\mu B}}{e^{\\beta\\mu B} + e^{-\\beta\\mu B}} = \\frac{2\\sinh(\\beta\\mu B)}{2\\cosh(\\beta\\mu B)} = \\tanh(\\beta\\mu B).$$\n\nEl cosh del denominador es $Z_1$; el sinh del numerador es la señal menos el ruido. **Puente al P1:** $\\langle s\\rangle = m$ — la magnetización canónica ES la m microcanónica evaluada en equilibrio: sustituyendo $m = \\tanh(\\beta\\mu B)$ en la $S(m)$ del P1 se recupera la entropía canónica exacta.',
          },
          {
            title: 'Paso 3 · Leer los dos regímenes de M',
            text:
              '$$M = N\\mu\\tanh(\\beta\\mu B).$$\n\n**Campo fuerte / T baja** ($\\beta\\mu B \\gg 1$): $\\tanh \\to 1$ y $M \\to N\\mu$ — saturación total, el estado base del P1. **Campo débil / T alta** ($\\beta\\mu B \\ll 1$): $\\tanh x \\approx x$, así que $M \\approx N\\mu\\cdot\\beta\\mu B = \\frac{N\\mu^2}{k_B T}B$ — respuesta LINEAL, el régimen donde vive la ley de Curie del literal (c).',
          },
        ],
        result: 'M = N\\mu\\langle s\\rangle = N\\mu\\tanh(\\beta\\mu B)',
      },
      {
        id: 'study5-9-c',
        label: '(c)',
        prompt: 'Show that the susceptibility obeys Curie\u2019s law.',
        asks: 'χ = Nμ²/k_BT a campo débil: la firma del paramagnetismo de momentos independientes.',
        approach:
          'Derivar M respecto a B a T fija (la sech² es la derivada de tanh), y tomar el límite βμB ≪ 1 donde sech² → 1. Leer el 1/T y contarlo como Curie.',
        steps: [
          {
            title: 'Paso 1 · Derivar la tanh',
            text:
              'La susceptibilidad es la respuesta lineal, $\\chi = \\left(\\frac{\\partial M}{\\partial B}\\right)_T$:\n\n$$\\chi = N\\mu(\\beta\\mu)\\,\\mathrm{sech}^2(\\beta\\mu B) = \\frac{N\\mu^2}{k_B T}\\,\\mathrm{sech}^2(\\beta\\mu B).$$\n\nLa derivada de $\\tanh$ es $\\mathrm{sech}^2$ — y con ella el factor $\\beta = 1/k_BT$ ya está a la vista.',
          },
          {
            title: 'Paso 2 · El límite de campo débil: la sech² se apaga',
            text:
              'La ley de Curie es ley de CAMPO DÉBIL: para $\\beta\\mu B \\ll 1$, $\\mathrm{sech}^2(\\beta\\mu B) \\to 1$ (la respuesta aún no satura) y queda\n\n$$\\chi = \\frac{N\\mu^2}{k_B T} \\qquad (\\text{ley de Curie}).$$\n\nEl documento la marca como «High-T (small βμB)» — las dos condiciones son la misma.',
          },
          {
            title: 'Paso 3 · La física del 1/T (y qué lo corta)',
            text:
              'El $1/T$ es la competencia universal del paramagnetismo: el campo alinea, el calor desordena. A T alta el desorden gana ($\\chi \\to 0$); al bajar T la susceptibilidad crece sin freno — HASTA que el factor $\\mathrm{sech}^2(\\beta\\mu B)$ y el techo $N\\mu$ del espectro finito cortan la divergencia: no hay más espines que alinear. (En el Ising CON interacciones, la divergencia se vuelve real en $T_C$ — la transición ferromagnética, más allá de este problema.)',
          },
        ],
        result: '\\chi = \\left(\\frac{\\partial M}{\\partial B}\\right)_T = N\\mu^2\\beta\\,\\mathrm{sech}^2(\\beta\\mu B) \\;\\xrightarrow{\\;\\beta\\mu B \\ll 1\\;}\\; \\chi = \\frac{N\\mu^2}{k_B T} \\quad (\\text{Curie})',
      },
    ],
    keyFormulas: [
      { label: 'Z del espín', latex: 'Z_1 = 2\\cosh(\\beta\\mu B), \\qquad Z_N = Z_1^N', note: 'La suma de dos exponenciales: el building block del bloque de espines.' },
      { label: 'Magnetización', latex: 'M = N\\mu\\tanh(\\beta\\mu B)', note: 'Saturación Nμ a βμB → ∞; lineal a βμB ≪ 1.' },
      { label: 'Ley de Curie', latex: '\\chi = \\frac{N\\mu^2}{k_B T}', note: 'sech²(βμB) ≈ 1 en el régimen lineal: χ ∝ 1/T.' },
    ],
    examTips: [
      'La cadena 2cosh → tanh → sech² → Curie es LA pregunta de paramagnetismo (Nota 28): estos tres literales, tal cual, son formato de examen.',
      'Escribe el chequeo de saturación (βμB → ∞ ⇒ M → Nμ): un punto barato que demuestra que la convención de signos quedó bien desde el Z₁.',
    ],
    commonMistakes: [
      'Darle la vuelta al signo de la energía (espín up con +μB): entonces ⟨s⟩ = tanh(−βμB) = −tanh(βμB) y M apunta CONTRA el campo — absurdo. Con E = −μBs (la del P1), alineado = menor energía = peso mayor.',
      'Aplicar Curie a campo fuerte: la sech²(βμB) apaga la respuesta cuando el sistema satura — Curie es ley de campo débil (y de T alta), no universal.',
      'Confundir este sistema con la cadena de Ising con interacciones J: aquí no hay J y no hay transición — el problema dice «without interactions» y eso es lo que hace todo resoluble en una línea por espín.',
    ],
    selfTest: [
      {
        q: '¿Cómo se conecta este problema con el P1, exactamente?',
        a: 'Es el MISMO sistema en el ensamble canónico: la m del P1 (m = −E/μBN) cumple aquí m = ⟨s⟩ = tanh(βμB). Sustituyendo esa m en la S(m) del P1 se recupera la entropía canónica de Z_N — micro y canónico coinciden, como el P5 mostró con el sólido de Einstein.',
      },
      {
        q: '¿Por qué χ ∝ 1/T diverge al bajar T en la ley de Curie, y qué la corta en la realidad de este sistema?',
        a: 'Porque a campo débil la pendiente de tanh en el origen es βμB ∝ 1/T: menos ruido térmico, más respuesta. El corte está en el propio sistema: el factor sech²(βμB) — la saturación del espectro finito, no puedes alinear más que Nμ. (Con interacciones, el corte se rompe y nace la transición ferromagnética.)',
      },
    ],
    links: [
      { label: 'Nota 14 · Dos niveles y conceptos estadísticos', lessonId: 'sm-14' },
      { label: 'Nota 21 · Problemas de estadística cuántica (espines)', lessonId: 'sm-21' },
      { label: 'Nota 28 · Paramagnetismo', lessonId: 'sm-28' },
    ],
  },
  {
    id: 'study5-10',
    number: 10,
    title: 'Fluctuaciones de N_A en un subsistema: la binomial y el 1/√N',
    tagline: 'Cada partícula decide independiente en qué mitad estar: la binomial de p = V_A/V, su varianza Np(1−p) y la fluctuación relativa que muere como 1/√N.',
    difficulty: 1,
    topics: ['Canónico', 'Distribución binomial', 'Fluctuaciones', 'Límite termodinámico'],
    statement:
      'A large canonical system of $N$ non-interacting particles is partitioned into two subsystems A and B, with volumes $V_A$ and $V_B$ ($V_A + V_B = V$). Particles can move freely between A and B, but the total $N$ is fixed.\n\n**(a)** Show that the probability that subsystem A contains $N_A$ particles is binomial.\n\n**(b)** Compute the mean $\\langle N_A \\rangle$ and the variance $(\\Delta N_A)^2$.\n\n**(c)** Show that the relative fluctuation $\\frac{\\Delta N_A}{\\langle N_A \\rangle}$ scales as $1/\\sqrt{N}$.',
    parts: [
      {
        id: 'study5-10-a',
        label: '(a)',
        prompt: 'Show that the probability that subsystem A contains $N_A$ particles is binomial.',
        asks: 'La distribución P(N_A) = C(N, N_A) p^{N_A}(1−p)^{N−N_A} con p = V_A/V.',
        approach:
          'Reconocer la estructura de Bernoulli: en un gas ideal las POSICIONES son independientes, así que cada partícula está en A con probabilidad p = V_A/V — N ensayos independientes, y el conteo de éxitos es binomial.',
        steps: [
          {
            title: 'Paso 1 · El gas ideal como N monedas',
            text:
              'En un gas ideal (sin interacciones) la posición de cada partícula es independiente de las demás y uniforme sobre $V$. Para UNA partícula, la probabilidad de estar en la región A es el cociente de volúmenes:\n\n$$p = \\frac{V_A}{V}.$$\n\nTodo el problema es N veces esta moneda — la independencia estadística es lo que el «non-interacting» compra.',
          },
          {
            title: 'Paso 2 · N ensayos independientes: la binomial',
            text:
              '$N_A$ cuenta cuántas de las N partículas «caen» en A (éxito), con cada ensayo independiente y probabilidad $p$:\n\n$$P(N_A) = \\binom{N}{N_A}\\, p^{N_A}\\,(1-p)^{N-N_A}.$$\n\nEl binomio elige CUÁLES partículas están en A; $p^{N_A}(1-p)^{N-N_A}$ pesa cada asignación. Es la binomial de la Nota 14p.',
          },
          {
            title: 'Paso 3 · Chequeo de normalización (y de cordura)',
            text:
              '$\\sum_{N_A} P(N_A) = \\sum_k \\binom{N}{k}p^k(1-p)^{N-k} = (p + (1-p))^N = 1$ — el binomio de Newton la normaliza gratis. Y en $p = 1$ (A es todo el volumen), $P(N) = 1$: sin lugar adónde ir, sin fluctuación.',
          },
        ],
        result: 'P(N_A) = \\binom{N}{N_A}\\, p^{N_A}(1-p)^{N-N_A}, \\qquad p = \\frac{V_A}{V}',
      },
      {
        id: 'study5-10-b',
        label: '(b)',
        prompt: 'Compute the mean $\\langle N_A \\rangle$ and the variance $(\\Delta N_A)^2$.',
        asks: '⟨N_A⟩ = Np = N·V_A/V y (ΔN_A)² = Np(1−p) — la pareja de la binomial.',
        approach:
          'Usar los momentos de la binomial (o derivarlos en una línea: la suma de N Bernoulli independientes suma medias y varianzas). Cerrar con la lectura: la varianza es máxima a p = ½.',
        steps: [
          {
            title: 'Paso 1 · La media: densidad repartida proporcionalmente',
            text:
              '$$\\langle N_A \\rangle = Np = N\\,\\frac{V_A}{V}.$$\n\nSanity check obligatorio: en promedio, la densidad $\\langle N_A\\rangle/V_A = N/V$ — la misma que el sistema total. La binomial no inventa acumulaciones.',
          },
          {
            title: 'Paso 2 · La varianza: las independencias suman',
            text:
              'Cada partícula es una Bernoulli con varianza $p(1-p)$; como son INDEPENDIENTES, las covarianzas son cero y las varianzas suman:\n\n$$(\\Delta N_A)^2 = N\\,p(1-p) = N\\,\\frac{V_A}{V}\\left(1 - \\frac{V_A}{V}\\right).$$\n\n(Es la misma álgebra de la Nota 14p.) La varianza es MÁXIMA en $p = \\frac12$ — máxima incertidumbre — y se anula en $p = 0, 1$.',
          },
        ],
        result: '\\langle N_A\\rangle = N\\frac{V_A}{V}, \\qquad (\\Delta N_A)^2 = N\\frac{V_A}{V}\\left(1-\\frac{V_A}{V}\\right)',
      },
      {
        id: 'study5-10-c',
        label: '(c)',
        prompt: 'Show that the relative fluctuation $\\frac{\\Delta N_A}{\\langle N_A \\rangle}$ scales as $1/\\sqrt{N}$.',
        asks: 'ΔN_A/⟨N_A⟩ = √((1−p)/(Np)) ~ 1/√N: para N ~ 10²³, la densidad en A está clavada.',
        approach:
          'Dividir la varianza entre la media al cuadrado y leer el escalado. Cerrar con las dos caras del resultado: fluctuación absoluta enorme (√N), fluctuación relativa nula (1/√N).',
        steps: [
          {
            title: 'Paso 1 · El cociente',
            text:
              '$$\\frac{\\Delta N_A}{\\langle N_A\\rangle} = \\frac{\\sqrt{Np(1-p)}}{Np} = \\sqrt{\\frac{1-p}{Np}} \\;\\sim\\; \\frac{1}{\\sqrt N}$$\n\npara cualquier $p$ fijo en $(0, 1)$ — es decir, mientras A y B sean ambos macroscópicos.',
          },
          {
            title: 'Paso 2 · El número que hay que decir en voz alta',
            text:
              'Para $N \\sim 10^{23}$: $1/\\sqrt N \\sim 10^{-11}$ o menos. La densidad de A está determinada con once cifras de precisión relativa — por eso los manuales dibujan el gas con densidad uniforme y nadie miente.',
          },
          {
            title: 'Paso 3 · Las dos caras del resultado (ninguna sobra)',
            text:
              '**Absoluta:** $\\Delta N_A \\sim \\sqrt{Np(1-p)} \\sim 10^{11}$ partículas — una fluctuación GIGANTE en términos humanos. **Relativa:** $10^{-11}$ — invisible para la termodinámica, que trabaja a orden $N$. Las dos lecturas juntas son la respuesta completa: el mundo microscópico nunca para de moverse, y el macroscópico no lo nota.',
          },
          {
            title: 'Paso 4 · El puente hacia el gran canónico',
            text:
              'Si A es chico frente a B ($p \\ll 1$), la binomial se relaja a Poisson con $Np$ fijo — y mirar A solo es un gran canónico encubierto (B es el baño de partículas). Esa es exactamente la maquinaria del P15: fíjate cómo el «no interactions» de aquí y el «ideal gas» de allá son la misma hipótesis.',
          },
        ],
        result: '\\frac{\\Delta N_A}{\\langle N_A\\rangle} = \\sqrt{\\frac{1-p}{Np}} \\sim \\frac{1}{\\sqrt N} \\;\\to\\; 0 \\qquad (N \\sim 10^{23}: \\; \\text{fluctuación relativa} \\sim 10^{-11})',
      },
    ],
    keyFormulas: [
      { label: 'La binomial de subsistema', latex: 'P(N_A) = \\binom{N}{N_A}\\,p^{N_A}(1-p)^{N-N_A}', note: 'p = V_A/V: N ensayos Bernoulli independientes.' },
      { label: 'Media y varianza', latex: '\\langle N_A\\rangle = Np, \\qquad (\\Delta N_A)^2 = Np(1-p)', note: 'Las independencias suman varianzas; máximo de incertidumbre en p = ½.' },
      { label: 'Fluctuación relativa', latex: '\\frac{\\Delta N_A}{\\langle N_A\\rangle} \\sim \\frac{1}{\\sqrt N}', note: '~10^{−11} para N ~ 10²³: la densidad está clavada.' },
    ],
    examTips: [
      'Binomial → media/varianza → 1/√N: la plantilla completa de «fluctuations in a subsystem» (Nota 14p) — es una pregunta corta típica de tres literales exactos.',
      'Aprende de memoria que la varianza binomial es Np(1−p): se reutiliza TAL CUAL en el lattice gas (P12) y en el límite Poisson (P15) — tres problemas por el precio de una fórmula.',
    ],
    commonMistakes: [
      'Empezar en Poisson: Poisson es el límite p ≪ 1 con Np fijo; el enunciado pide la binomial general — la Poisson es la protagonista del P15, no de este.',
      'Olvidar el (1−p) en la varianza (dejar Np): solo vale si p ≪ 1; a p = ½ el factor es ¼ y no es decorativo.',
      'Leer «ΔN_A ~ √N ⇒ fluctuaciones grandes» sin el cociente: absolutamente enormes, relativamente nulas — las dos frases juntas son la física; cualquiera sola está incompleta.',
    ],
    selfTest: [
      {
        q: '¿Por qué la binomial y no la gaussiana, si al final todo es gaussiano?',
        a: 'La binomial es EXACTA para N ensayos independientes; la gaussiana es su aproximación para N grande (de Moivre–Laplace, vía Stirling). El literal (a) pide la exacta — la gaussiana es el siguiente capítulo, no este.',
      },
      {
        q: '¿Qué papel juega el subsistema B en todo esto?',
        a: 'Garantiza que el total N esté fijo (es el «baño de partículas») y define el 1−p de la binomial. Cuando B es muchísimo más grande que A, mirar A aislado es un gran canónico encubierto — el puente directo al P15.',
      },
    ],
    links: [
      { label: 'Nota 14p · Binomial y fluctuaciones', lessonId: 'sm-14p' },
      { label: 'Nota 16 · El concepto de ensamble', lessonId: 'sm-16' },
      { label: 'Nota 17 · El ensamble gran canónico', lessonId: 'sm-17' },
    ],
  },
  {
    id: 'study5-11',
    number: 11,
    title: 'El gas ideal gran canónico: Φ_G, ⟨N⟩ y la Sackur–Tetrode escondida',
    tagline: 'De lnΞ = zV/λ³ salen las tres cantidades: Φ_G = −PV, la ecuación de estado que emerge sola, y S = (5/2 k_B − μ/T)⟨N⟩ que ES la Sackur–Tetrode.',
    difficulty: 2,
    topics: ['Gran canónico', 'Potencial gran canónico', 'Sackur–Tetrode', 'Entropía'],
    statement:
      'For a classical ideal gas in the grand canonical ensemble at $(T, V, \\mu)$, the grand partition function is\n\n$$\\Xi = \\exp\\left(e^{\\beta\\mu}\\frac{V}{\\lambda^3}\\right), \\qquad \\lambda = \\sqrt{\\frac{2\\pi\\hbar^2}{mk_B T}}.$$\n\nCompute:\n\n**(a)** The grand potential $\\Phi_G$.\n\n**(b)** The average particle number $\\langle N\\rangle$.\n\n**(c)** The entropy $S$.',
    parts: [
      {
        id: 'study5-11-a',
        label: '(a)',
        prompt: 'Compute the grand potential $\\Phi_G$.',
        asks: 'Φ_G = −k_BT e^{βμ} V/λ³ = −PV — y con ello la ecuación de estado del gas ideal.',
        approach:
          'Φ_G = −k_BT lnΞ es la definición del potencial gran canónico; el logaritmo de la exponencial dada es inmediato. Leer después: Φ_G = −PV y que es extensivo (∝ V).',
        steps: [
          {
            title: 'Paso 1 · Qué es esta Ξ (y de dónde sale)',
            text:
              'Con la fugacidad de Tong $z \\equiv e^{\\beta\\mu}$, el logaritmo dado es\n\n$$\\ln \\Xi = z\\,\\frac{V}{\\lambda^3}.$$\n\nEs el límite CLÁSICO (Maxwell–Boltzmann, $n\\lambda^3 \\ll 1$, $z \\ll 1$) del gran canónico: para bosones $\\ln\\Xi = \\frac{V}{\\lambda^3}g_{5/2}(z)$ y $g_{5/2}(z) \\approx z$ a fugacidad chica; para fermiones, $-\\frac{V}{\\lambda^3}g_{5/2}(-z)$, lo mismo a la leading order. El gas ideal clásico es el punto de encuentro de los dos gases cuánticos.',
          },
          {
            title: 'Paso 2 · El potencial y su lectura',
            text:
              '$$\\Phi_G = -k_B T \\ln \\Xi = -k_B T\\, e^{\\beta\\mu}\\,\\frac{V}{\\lambda^3}.$$\n\nDos lecturas inmediatas: (1) es EXTENSIVO, $\\Phi_G \\propto V$ — como exige un potencial termodinámico; (2) para un sistema homogéneo $\\Phi_G = -PV$, así que ya tenemos la presión: $PV = k_BT\\, e^{\\beta\\mu}V/\\lambda^3$ — y el literal (b) revelará que ese factor es exactamente $\\langle N\\rangle$.',
          },
        ],
        result: '\\Phi_G = -k_B T \\ln\\Xi = -k_B T\\, e^{\\beta\\mu}\\frac{V}{\\lambda^3} = -PV',
      },
      {
        id: 'study5-11-b',
        label: '(b)',
        prompt: 'Compute the average particle number $\\langle N\\rangle$.',
        asks: '⟨N⟩ = e^{βμ}V/λ³ = zV/λ³ — y con ella, PV = ⟨N⟩k_BT emerge sin haberla supuesto.',
        approach:
          'Aplicar la derivada gran canónica −∂Φ_G/∂μ a T,V fijos (solo e^{βμ} depende de μ, y su derivada trae un β que cancela el k_BT). Reconocer el resultado como el primer peldaño de la escalera g_n(z) de Tong.',
        steps: [
          {
            title: 'Paso 1 · La derivada gran canónica',
            text:
              'En el ensamble de $(T, V, \\mu)$, las partículas son la derivada del potencial:\n\n$$\\langle N\\rangle = -\\left(\\frac{\\partial \\Phi_G}{\\partial \\mu}\\right)_{T,V} = k_B T\\,\\frac{\\partial}{\\partial\\mu}\\left[e^{\\beta\\mu}\\frac{V}{\\lambda^3}\\right] = k_B T\\,\\beta\\, e^{\\beta\\mu}\\frac{V}{\\lambda^3} = e^{\\beta\\mu}\\frac{V}{\\lambda^3},$$\n\nporque $k_B T\\beta = 1$ — la derivada de $e^{\\beta\\mu}$ trae un β que se lo come al prefactor. (Equivalente de Tong: $\\langle N\\rangle = z\\,\\partial\\ln\\Xi/\\partial z$.)',
          },
          {
            title: 'Paso 2 · La ecuación de estado que cae sola',
            text:
              'Comparando con el literal (a): el factor de $\\Phi_G$ era $\\langle N\\rangle$, así que\n\n$$\\Phi_G = -\\langle N\\rangle k_B T \\quad\\Rightarrow\\quad PV = \\langle N\\rangle k_B T.$$\n\nNadie SUPUSO el gas ideal: la ecuación de estado EMERGIÓ del gran canónico + el límite clásico. Ese es el momento didáctico del problema.',
          },
          {
            title: 'Paso 3 · La lectura de Tong: un piso de la escalera',
            text:
              'En el lenguaje del curso, $\\langle N\\rangle = \\frac{V}{\\lambda^3}\\,z$ es el límite $z \\ll 1$ de $\\langle N\\rangle = \\frac{V}{\\lambda^3}g_{3/2}(z)$ (bosones) o $-\\frac{V}{\\lambda^3}g_{3/2}(-z)$ (fermiones): la clásica es el primer peldaño de la escalera $g_n(z) \\approx z$. El set de BEC y el HW5 suben esa misma escalera.',
          },
        ],
        result: '\\langle N\\rangle = -\\left(\\frac{\\partial\\Phi_G}{\\partial\\mu}\\right)_{T,V} = e^{\\beta\\mu}\\frac{V}{\\lambda^3} = \\frac{V}{\\lambda^3}\\,z \\quad\\Rightarrow\\quad PV = \\langle N\\rangle k_B T',
      },
      {
        id: 'study5-11-c',
        label: '(c)',
        prompt: 'Compute the entropy $S$.',
        asks: 'S = (5/2 k_B − μ/T)⟨N⟩ — que tras sustituir μ se convierte en la Sackur–Tetrode.',
        approach:
          'S = −∂Φ_G/∂T a V,μ fijos, CON CUIDADO: a μ fija, e^{βμ} también depende de T (vía β). Escribir λ^{−3} = AT^{3/2}, derivar y sustituir ⟨N⟩. Cerrar verificando contra la Sackur–Tetrode de la Nota 15.',
        steps: [
          {
            title: 'Paso 1 · El peligro del literal: DOS dependencias en T',
            text:
              'En $\\Phi_G = -k_B T e^{\\beta\\mu}V/\\lambda^3$ la temperatura entra por TRES sitios: el prefactor $k_B T$, la $\\lambda^{-3} \\propto T^{3/2}$ y — la trampa — la $e^{\\beta\\mu} = e^{\\mu/k_BT}$ escondida. A $\\mu$ fija (que es lo que pide $S = -\\partial\\Phi_G/\\partial T|_{V,\\mu}$), derivar solo las primeras dos deja la entropía coja.',
          },
          {
            title: 'Paso 2 · Reunir las potencias y derivar',
            text:
              'Escribe $\\lambda^{-3} = A\\,T^{3/2}$ (con $A$ agrupando constantes): $\\Phi_G = -k_B V A\\, e^{\\mu/k_BT}\\, T^{5/2}$. Con $\\frac{\\partial}{\\partial T}e^{\\mu/k_BT} = -\\frac{\\mu}{k_B T^2}e^{\\mu/k_BT}$:\n\n$$S = -\\frac{\\partial\\Phi_G}{\\partial T} = k_B V A\\, e^{\\beta\\mu}\\left[\\frac{5}{2}T^{3/2} - \\frac{\\mu}{k_B}T^{1/2}\\right].$$',
          },
          {
            title: 'Paso 3 · Sustituir ⟨N⟩ y leer',
            text:
              'Como $\\langle N\\rangle = V A e^{\\beta\\mu} T^{3/2}$:\n\n$$S = \\langle N\\rangle k_B\\left[\\frac{5}{2} - \\frac{\\mu}{k_B T}\\right] = \\left(\\frac{5}{2}k_B - \\frac{\\mu}{T}\\right)\\langle N\\rangle.$$\n\nEs la forma del documento. ¿Entropía escrita con μ? No hay trampa: μ queda determinado por (T, V, ⟨N⟩) — el siguiente paso lo hace explícito.',
          },
          {
            title: 'Paso 4 · La verificación obligatoria: es la Sackur–Tetrode',
            text:
              'Del literal (b), $z = e^{\\beta\\mu} = \\langle N\\rangle\\lambda^3/V = n\\lambda^3$, o sea $\\beta\\mu = \\ln(n\\lambda^3)$. Sustituyendo:\n\n$$S = \\langle N\\rangle k_B\\left[\\frac52 - \\ln(n\\lambda^3)\\right] = \\langle N\\rangle k_B\\left[\\ln\\frac{V}{\\langle N\\rangle\\lambda^3} + \\frac52\\right]$$\n\n— exactamente la Sackur–Tetrode de la Nota 15. El gran canónico clásico la escupe sin haberla pedido. (Atajo de verificación por termodinámica: $S = (U - \\Phi_G - \\mu\\langle N\\rangle)/T$ con $U = \\frac32\\langle N\\rangle k_BT$ da lo mismo en dos líneas.)',
          },
        ],
        result: 'S = \\left(\\frac{5}{2}k_B - \\frac{\\mu}{T}\\right)\\langle N\\rangle = \\langle N\\rangle k_B\\left[\\ln\\frac{V}{\\langle N\\rangle\\lambda^3} + \\frac{5}{2}\\right] \\;\\;(\\text{Sackur–Tetrode})',
      },
    ],
    keyFormulas: [
      { label: 'El gran potencial', latex: '\\Phi_G = -k_B T\\, e^{\\beta\\mu}\\frac{V}{\\lambda^3} = -PV', note: 'lnΞ = zV/λ³: el límite clásico de la escalera g_n(z).' },
      { label: 'Partículas y estado', latex: '\\langle N\\rangle = e^{\\beta\\mu}\\frac{V}{\\lambda^3} \\;\\Rightarrow\\; PV = \\langle N\\rangle k_B T', note: 'La ecuación de estado EMERGE del gran canónico.' },
      { label: 'La entropía', latex: 'S = \\left(\\frac{5}{2}k_B - \\frac{\\mu}{T}\\right)\\langle N\\rangle', note: 'Sustituye βμ = ln(nλ³) y es la Sackur–Tetrode.' },
    ],
    tongNote:
      'z = e^{βμ} es LA variable del gran canónico de Tong: lnΞ = zV/λ³ es el primer peldaño (g_n(z) ≈ z) de la escalera que en el set de BEC llega a g_{5/2}(z). Y λ = √(2πħ²/mk_BT) concentra TODA la dependencia térmica: cualquier resultado del gas clásico es potencias de T por potencias de λ — mira la estructura de Φ_G ∝ T·λ^{−3} = T^{5/2}.',
    examTips: [
      'La tripleta Φ_G = −k_BT e^{βμ}V/λ³, ⟨N⟩ = e^{βμ}V/λ³, PV = ⟨N⟩k_BT es el corazón del gran canónico clásico (Nota 25): apréndela como UN bloque, no como tres fórmulas.',
      'La trampa del literal (c) es la doble dependencia en T de e^{βμ} a μ fija: muéstrala explícita (Paso 2) — el corrector la está buscando; y cierra SIEMPRE con la verificación Sackur–Tetrode.',
    ],
    commonMistakes: [
      'Derivar Φ_G en T olvidando que e^{βμ} también depende de T (vía β = 1/k_BT) a μ fija: se pierde el término −μ/T y la entropía sale incompleta — es EL error del literal.',
      'Confundir las derivadas: ⟨N⟩ es −∂Φ_G/∂μ con T,V FIJOS; S es −∂Φ_G/∂T con V,μ fijos. Cada potencial se deriva contra sus variables naturales.',
      'Dejar la S en función de μ sin verificar: solo al sustituir βμ = ln(nλ³) se ve que ES la Sackur–Tetrode — y que no hay contradicción en una entropía «con μ».',
    ],
    selfTest: [
      {
        q: '¿Por qué puede escribirse la entropía con μ, si S es variable natural de (T, V, ⟨N⟩)?',
        a: 'Porque en el gran canónico μ queda DETERMINADO por (T, V, ⟨N⟩) vía ⟨N⟩ = e^{βμ}V/λ³: al sustituir βμ = ln(nλ³), la S se escribe solo con sus variables naturales y aparece la Sackur–Tetrode. La forma con μ es un intermedio, no el destino.',
      },
      {
        q: '¿De qué ensamble sale exactamente esta Ξ?',
        a: 'Del límite clásico (z ≪ 1, nλ³ ≪ 1) del gran canónico: para bosones lnΞ = (V/λ³)g_{5/2}(z) → zV/λ³; para fermiones, −(V/λ³)g_{5/2}(−z) → lo mismo. A fugacidad chica, Bose y Fermi convergen al gas ideal clásico — el P12 y el P13 muestran los dos extremos.',
      },
    ],
    links: [
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 17 · El ensamble gran canónico', lessonId: 'sm-17' },
      { label: 'Nota 15 · Sackur–Tetrode', lessonId: 'sm-15' },
    ],
  },
  {
    id: 'study5-12',
    number: 12,
    title: 'El lattice gas: (1+e^{βμ})^M, ocupación tipo Fermi y fluctuaciones √M',
    tagline: 'Un sitio, dos estados: la gran canónica más simple del curso — con la ocupación que resulta ser la distribución de Fermi en ε = 0 y la varianza Bernoulli M⟨n⟩(1−⟨n⟩).',
    difficulty: 1,
    topics: ['Gran canónico', 'Lattice gas', 'Fluctuaciones', 'Bernoulli'],
    statement:
      'Consider a lattice gas with $M$ sites, each of which can be either empty or occupied by one particle (no interactions). In the grand canonical ensemble at $(T, \\mu)$:\n\n**(a)** Compute the grand partition function $\\Xi$.\n\n**(b)** Find the average occupation $\\langle n \\rangle$ per site.\n\n**(c)** Show that the total particle number fluctuations scale as $\\sqrt{M}$.',
    parts: [
      {
        id: 'study5-12-a',
        label: '(a)',
        prompt: 'Compute the grand partition function $\\Xi$ of a lattice gas with $M$ independent sites.',
        asks: 'Ξ₁ = 1 + e^{βμ} y el producto sobre sitios: Ξ = (1+e^{βμ})^M.',
        approach:
          'Un sitio tiene DOS estados (vacío, ocupado) con pesos gran canónicos 1 y e^{βμ}: la suma es Ξ₁. M sitios sin interacciones multiplican — la gemela gran canónica del Z_N = Z₁^N del bloque canónico.',
        steps: [
          {
            title: 'Paso 1 · Un sitio: la gran canónica de dos términos',
            text:
              'El sitio vacío ($n = 0$) tiene energía 0 (el documento la toma como cero) y peso $1$; el ocupado ($n = 1$) aporta peso $e^{-\\beta(0 - \\mu)} = e^{\\beta\\mu}$ (la partícula cobra su potencial químico):\n\n$$\\Xi_1 = 1 + e^{\\beta\\mu}.$$\n\nEs la función de partición gran canónica más pequeña posible — dos términos, como el Z₁ = 2cosh del espín en el P9, pero ahora el segundo término lleva μ en vez de B.',
          },
          {
            title: 'Paso 2 · M sitios independientes: el producto',
            text:
              'Sin interacciones entre sitios, los pesos multiplican:\n\n$$\\Xi = \\Xi_1^M = \\left(1 + e^{\\beta\\mu}\\right)^M.$$\n\nLa estructura es EXACTAMENTE la del Z_N = Z₁^N canónico (P6, P8, P9): piezas independientes ⇒ potencias. La diferencia de ensamble solo cambia qué suma el pedacito (estados de energía vs. de energía−μN).',
          },
          {
            title: 'Paso 3 · Reconocer la estructura: exclusión = Fermi',
            text:
              'Un sitio que admite 0 o 1 partícula es el Pauli en versión reticular. El literal (b) lo confirmará: la ocupación media será la función de Fermi–Dirac evaluada en $\\varepsilon = 0$ — el lattice gas es un gas de fermiones disfrazado (EVAL_STUDY5 lo rastrea a las Notas 25–26). Compáralo con el P13: un nivel bosónico admite k = 0, 1, 2, … y su Ξₙ es una SERIE geométrica infinita; aquí son dos términos y se acabó.',
          },
        ],
        result: '\\Xi_1 = 1 + e^{\\beta\\mu}, \\qquad \\Xi = \\left(1+e^{\\beta\\mu}\\right)^M',
      },
      {
        id: 'study5-12-b',
        label: '(b)',
        prompt: 'Find the average occupation $\\langle n \\rangle$ per site.',
        asks: '⟨n⟩ = e^{βμ}/(1+e^{βμ}) = 1/(e^{−βμ}+1): la distribución de Fermi–Dirac en energía cero.',
        approach:
          'El promedio de una variable 0/1 es la probabilidad del 1: el peso del estado ocupado normalizado por Ξ₁. Leer después los tres regímenes (μ→−∞, μ=0, μ→+∞) y reconocer la Fermi.',
        steps: [
          {
            title: 'Paso 1 · La probabilidad de estar ocupado',
            text:
              'Para una variable $n \\in \\{0, 1\\}$, $\\langle n\\rangle = P(n=1)$ — el promedio ES la probabilidad del uno. Con los pesos del literal (a):\n\n$$P(n=1) = \\frac{e^{\\beta\\mu}}{1 + e^{\\beta\\mu}} \\quad\\Rightarrow\\quad \\langle n\\rangle = \\frac{e^{\\beta\\mu}}{1+e^{\\beta\\mu}}.$$',
          },
          {
            title: 'Paso 2 · Reescribir: es la Fermi–Dirac',
            text:
              'Dividiendo arriba y abajo por $e^{\\beta\\mu}$:\n\n$$\\langle n\\rangle = \\frac{1}{e^{-\\beta\\mu} + 1} = f_{\\mathrm{FD}}(\\varepsilon = 0),$$\n\nla distribución de Fermi–Dirac del P14 evaluada en energía cero. No es coincidencia: «máximo una partícula por sitio» es la exclusión de Pauli — estadística FD = exclusión, no = electrones.',
          },
          {
            title: 'Paso 3 · Los tres regímenes de la ocupación',
            text:
              '**μ → −∞** (partículas caras): $\\langle n\\rangle \\to 0$ — red vacía. **μ = 0**: $\\langle n\\rangle = 1/2$ — cada sitio es una moneda justa. **μ → +∞** (partículas gratis): $\\langle n\\rangle \\to 1$ — red llena. La interpolación es SUAVE y acotada en [0, 1]: el sitio excluyente nunca se pasa de 1, pase lo que pase con μ — el contrapunto exacto del amontonamiento divergente del P13.',
          },
        ],
        result: '\\langle n\\rangle = \\frac{e^{\\beta\\mu}}{1+e^{\\beta\\mu}} = \\frac{1}{e^{-\\beta\\mu}+1} = f_{\\mathrm{FD}}(\\varepsilon=0)',
      },
      {
        id: 'study5-12-c',
        label: '(c)',
        prompt: 'Show that the total particle number fluctuations scale as $\\sqrt{M}$.',
        asks: '(ΔN)² = M⟨n⟩(1−⟨n⟩) y ΔN ~ √M — verificada por partida doble: Bernoulli y la fórmula de fluctuaciones k_BT ∂⟨N⟩/∂μ.',
        approach:
          'El total N = Σ nᵢ es la suma de M Bernoulli independientes: la estructura exacta del P10 con p = ⟨n⟩. Las varianzas suman. Verificar después con la fórmula gran canónica de fluctuaciones — dos rutas, mismo número.',
        steps: [
          {
            title: 'Paso 1 · El total como suma de Bernoulli',
            text:
              '$N = \\sum_{i=1}^{M} n_i$ con cada $n_i$ una Bernoulli de parámetro $p = \\langle n\\rangle$ (el literal (b)). Como los sitios son independientes, las covarianzas son cero y las varianzas suman:\n\n$$(\\Delta N)^2 = M\\,\\langle n\\rangle\\left(1 - \\langle n\\rangle\\right),$$\n\nque para $\\langle n\\rangle$ fijo en $(0, 1)$ da $\\Delta N \\sim \\sqrt M$ — exactamente el escalado pedido.',
          },
          {
            title: 'Paso 2 · La verificación gran canónica (el auto-chequeo)',
            text:
              'El ensamble gran canónico tiene su fórmula de fluctuaciones (Nota 25): $(\\Delta N)^2 = k_B T\\left(\\frac{\\partial\\langle N\\rangle}{\\partial\\mu}\\right)_{T,V}$. Con $\\langle N\\rangle = M\\frac{e^{\\beta\\mu}}{1+e^{\\beta\\mu}}$:\n\n$$\\frac{\\partial\\langle N\\rangle}{\\partial\\mu} = M\\,\\beta\\,\\frac{e^{\\beta\\mu}}{\\left(1+e^{\\beta\\mu}\\right)^2} = \\beta M\\,\\langle n\\rangle(1-\\langle n\\rangle) \\;\\Rightarrow\\; (\\Delta N)^2 = M\\langle n\\rangle(1-\\langle n\\rangle)\\;\\checkmark.$$\n\nLa misma respuesta por la ruta del ensamble: si las dos no coinciden, algo se rompió.',
          },
          {
            title: 'Paso 3 · La relativa y la lectura física',
            text:
              '$$\\frac{\\Delta N}{\\langle N\\rangle} = \\frac{\\sqrt{M\\langle n\\rangle(1-\\langle n\\rangle)}}{M\\langle n\\rangle} \\sim \\frac{1}{\\sqrt M} \\to 0,$$\n\nel mismo 1/√M del P10 con N→M: la red macroscópica tiene su ocupación clavada. Las fluctuaciones son MÁXIMAS en ⟨n⟩ = ½ (máxima incertidumbre por sitio) y se anulan en vacío y en red llena — no hay nada que fluctuar sin libertad de decisión.',
          },
        ],
        result: '(\\Delta N)^2 = M\\langle n\\rangle(1-\\langle n\\rangle), \\qquad \\Delta N \\sim \\sqrt{M}, \\qquad \\frac{\\Delta N}{\\langle N\\rangle} \\sim \\frac{1}{\\sqrt M}',
      },
    ],
    keyFormulas: [
      { label: 'Ξ del lattice gas', latex: '\\Xi = \\left(1+e^{\\beta\\mu}\\right)^M', note: 'Un sitio, dos estados: la gran canónica más simple del curso.' },
      { label: 'Ocupación por sitio', latex: '\\langle n\\rangle = \\frac{e^{\\beta\\mu}}{1+e^{\\beta\\mu}} = f_{\\mathrm{FD}}(\\varepsilon=0)', note: 'La distribución de Fermi evaluada en ε = 0: exclusión disfrazada.' },
      { label: 'Fluctuaciones', latex: '(\\Delta N)^2 = M\\langle n\\rangle(1-\\langle n\\rangle)', note: 'M Bernoulli — y también k_B T ∂⟨N⟩/∂μ: las dos rutas coinciden.' },
    ],
    examTips: [
      'Ξ = (1+e^{βμ})^M con ⟨n⟩ = z/(1+z) es la versión discreta más limpia del gran canónico (Nota 25): pregunta corta perfecta de «write Ξ and ⟨n⟩».',
      'Muestra la verificación (ΔN)² = k_BT ∂⟨N⟩/∂μ del literal (c): conecta con la fórmula general de fluctuaciones del ensamble y demuestra que sabes que hay dos caminos.',
    ],
    commonMistakes: [
      'Dejar que un sitio acoja más de una partícula: la serie sería Σ_k e^{kβμ} = 1/(1−e^{βμ}), que DIVERGE para μ > 0 — ese es el problema de BOSONES del P13, no este. El lattice gas es exclusión: máximo uno.',
      'Confundir ⟨n⟩ (ocupación por sitio, entre 0 y 1) con ⟨N⟩ (total, entre 0 y M): una es probabilidad, el otro un censo.',
      'Olvidar el (1−⟨n⟩) de la varianza — o no verificar con k_BT ∂⟨N⟩/∂μ: la doble ruta es el auto-chequeo del literal (c).',
    ],
    selfTest: [
      {
        q: '¿Por qué el lattice gas es «fermiónico» sin ser un gas de electrones?',
        a: 'Porque la regla del juego (0 o 1 por sitio) es matemáticamente la exclusión de Pauli: la gran canónica por sitio, 1 + e^{βμ}, es la de un nivel fermiónico de energía cero. Estadística FD = exclusión — los electrones son solo su caso más famoso.',
      },
      {
        q: '¿Dónde son máximas las fluctuaciones y por qué se anulan en los extremos?',
        a: 'En ⟨n⟩ = ½: máxima incertidumbre por sitio (el producto p(1−p) de la Bernoulli es máximo ahí). En red vacía o llena no queda libertad de elección: cada sitio tiene decidido su estado y no hay nada que fluctuar.',
      },
    ],
    links: [
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
      { label: 'Nota 17 · El ensamble gran canónico', lessonId: 'sm-17' },
      { label: 'Nota 26 · El gas de Fermi ideal', lessonId: 'sm-26' },
    ],
  },
  {
    id: 'study5-13',
    number: 13,
    title: 'Bosones en la caja 1D: producto geométrico y distribución de Bose',
    tagline: 'La Ξ de un nivel es una serie geométrica — con la condición μ < ε₁ — y derivarla con z∂_z entrega la distribución de Bose–Einstein nivel por nivel.',
    difficulty: 1,
    topics: ['Gran canónico', 'Bosones', 'Distribución BE', 'Caja 1D'],
    statement:
      'Non-interacting bosons in a 1D infinite potential well of length $L$ have single-particle energies\n\n$$\\varepsilon_n = \\frac{\\pi^2 \\hbar^2 n^2}{2mL^2}, \\quad n = 1, 2, \\dots$$\n\nIn the grand canonical ensemble at $(T, \\mu)$:\n\n**(a)** Write the grand partition function $\\Xi$.\n\n**(b)** Give the expression for the average occupation number $\\langle n_n \\rangle$.\n\n**(c)** Write the expression for the average total particle number $\\langle N \\rangle$.',
    parts: [
      {
        id: 'study5-13-a',
        label: '(a)',
        prompt: 'Write the grand partition function $\\Xi$ for non-interacting bosons in the 1D well.',
        asks: 'La serie geométrica por nivel, Ξₙ = 1/(1−e^{−β(εₙ−μ)}), y el producto sobre todos: Ξ = Πₙ Ξₙ.',
        approach:
          'Un nivel bosónico admite k = 0, 1, 2, … partículas con peso e^{−kβ(εₙ−μ)}: la suma es una geométrica que pide μ < εₙ. El nivel más bajo fija la cota real: μ < ε₁. Los niveles independientes multiplican.',
        steps: [
          {
            title: 'Paso 1 · Un nivel bosónico: cualquier k vale',
            text:
              'A diferencia del sitio del P12 (0 o 1) y del espín del P9 (±1), un nivel bosónico se puede AMONTONAR: $k = 0, 1, 2, \\dots$ partículas en el MISMO estado $n$, cada una pesando $e^{-\\beta(\\varepsilon_n - \\mu)}$ (energía por partícula, menos el químico):\n\n$$\\Xi_n = \\sum_{k=0}^{\\infty} e^{-\\beta(\\varepsilon_n - \\mu)k}.$$\n\nEs la firma de Bose: la serie es infinita porque nadie pone techo a k.',
          },
          {
            title: 'Paso 2 · La condición de convergencia (¡física, no matemática de adorno!)',
            text:
              'La geométrica de ratio $e^{-\\beta(\\varepsilon_n - \\mu)}$ converge solo si $\\varepsilon_n > \\mu$. Como debe valer PARA TODOS los niveles, la cota real la fija el más bajo:\n\n$$\\mu < \\varepsilon_1 = \\frac{\\pi^2\\hbar^2}{2mL^2}.$$\n\nY tiene lectura física: el potencial químico de bosones nunca alcanza al suelo, porque en cuanto lo toca el estado base absorbe población sin límite — ese es el mecanismo de la BEC de las Notas 29–30 (en 3D, donde los excitados sí se saturan).',
          },
          {
            title: 'Paso 3 · Sumar la geométrica y multiplicar los niveles',
            text:
              '$$\\Xi_n = \\frac{1}{1 - e^{-\\beta(\\varepsilon_n - \\mu)}}, \\qquad \\Xi = \\prod_{n=1}^{\\infty} \\Xi_n = \\prod_{n=1}^{\\infty}\\frac{1}{1-e^{-\\beta(\\varepsilon_n-\\mu)}}.$$\n\nEn notación de Tong, $\\Xi_n = \\left(1 - z\\,e^{-\\beta\\varepsilon_n}\\right)^{-1}$ con $z = e^{\\beta\\mu}$, y $\\ln\\Xi = -\\sum_n \\ln\\left(1 - ze^{-\\beta\\varepsilon_n}\\right)$ — la MISMA estructura que en 3D se convierte en $(V/\\lambda^3)g_{5/2}(z)$ vía la celda $(2\\pi)^3/V$ (set de BEC). Aquí la suma se queda discreta: la caja 1D no tiene suficiente densidad de niveles para colapsar en un polilogaritmo bonito.',
          },
        ],
        result: '\\Xi_n = \\sum_{k=0}^{\\infty} e^{-\\beta(\\varepsilon_n-\\mu)k} = \\frac{1}{1-e^{-\\beta(\\varepsilon_n-\\mu)}}, \\qquad \\Xi = \\prod_{n=1}^{\\infty}\\frac{1}{1-e^{-\\beta(\\varepsilon_n-\\mu)}}, \\quad \\mu < \\varepsilon_1',
      },
      {
        id: 'study5-13-b',
        label: '(b)',
        prompt: 'Give the expression for the average occupation number $\\langle n_n \\rangle$.',
        asks: 'La distribución de Bose–Einstein: ⟨nₙ⟩ = 1/(e^{β(εₙ−μ)}−1) — divergente cuando μ → εₙ.',
        approach:
          'Derivar lnΞₙ respecto a μ (o con la fugacidad: ⟨nₙ⟩ = z ∂_z lnΞₙ). Verificar contra el promedio directo de la geométrica. Leer los dos comportamientos límite.',
        steps: [
          {
            title: 'Paso 1 · Derivar el logaritmo (la regla de Tong)',
            text:
              'La ocupación del nivel es la derivada gran canónica. Con la fugacidad $z = e^{\\beta\\mu}$ (regla de Tong: $\\langle n_n\\rangle = z\\,\\frac{\\partial\\ln\\Xi_n}{\\partial z}$):\n\n$$\\ln\\Xi_n = -\\ln\\left(1 - ze^{-\\beta\\varepsilon_n}\\right) \\;\\Rightarrow\\; \\langle n_n \\rangle = \\frac{ze^{-\\beta\\varepsilon_n}}{1 - ze^{-\\beta\\varepsilon_n}} = \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)} - 1}.$$\n\nDeriva $\\sum_l z^l/l$ término a término y el exponente baja — la misma maquinaria de la escalera $g_n(z)$ del set de BEC.',
          },
          {
            title: 'Paso 2 · Verificar con el promedio directo de la geométrica',
            text:
              'Ruta alternativa: el promedio de k con pesos $x^k$ (x = e^{−β(εₙ−μ)}) es $\\langle k\\rangle = \\sum_k k\\,x^k/\\sum_k x^k = \\frac{x}{1-x}$ — el mismo $\\frac{ze^{-\\beta\\varepsilon_n}}{1-ze^{-\\beta\\varepsilon_n}}$ ✓. Dos rutas, una fórmula: es la distribución de **Bose–Einstein**.',
          },
          {
            title: 'Paso 3 · Leer los dos regímenes (el −1 vs el +1 del P12)',
            text:
              '**Cola clásica** ($\\beta(\\varepsilon_n - \\mu) \\gg 1$): $\\langle n_n\\rangle \\approx e^{-\\beta(\\varepsilon_n-\\mu)}$ — Maxwell–Boltzmann, el −1 ya no importa. **Borde de condensación** ($\\mu \\to \\varepsilon_n$): $\\langle n_n\\rangle \\sim 1/\\beta(\\varepsilon_n - \\mu) \\to \\infty$ — el amontonamiento. Compara con el +1 del P12: el sitio fermiónico se SATURA en 1; el nivel bosónico se DISPARA. Toda la diferencia entre las dos estadísticas cabe en ese signo.',
          },
        ],
        result: '\\langle n_n\\rangle = \\frac{ze^{-\\beta\\varepsilon_n}}{1-ze^{-\\beta\\varepsilon_n}} = \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}-1} \\qquad (\\mu < \\varepsilon_1)',
      },
      {
        id: 'study5-13-c',
        label: '(c)',
        prompt: 'Write the expression for the average total particle number $\\langle N \\rangle$.',
        asks: '⟨N⟩ = Σₙ 1/(e^{β(εₙ−μ)}−1) — la suma que define la ecuación de estado gran canónica del gas de Bose 1D.',
        approach:
          'Sumar las ocupaciones de todos los niveles. Y completar el comentario cualitativo que el título del problema anuncia: qué pasa con esa suma cuando μ → ε₁ (la respuesta 1D no es la BEC de 3D).',
        steps: [
          {
            title: 'Paso 1 · La suma',
            text:
              'El total es la suma de las ocupaciones — partícula por partícula, nivel por nivel:\n\n$$\\langle N\\rangle = \\sum_{n=1}^{\\infty} \\langle n_n\\rangle = \\sum_{n=1}^{\\infty} \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)} - 1}, \\qquad \\varepsilon_n = \\frac{\\pi^2\\hbar^2 n^2}{2mL^2}.$$\n\nEsta ecuación IMPLÍCITA es la ecuación de estado del gas: dado N, T y L, se resuelve (numéricamente) para μ. Todo el problema de muchos cuerpos bosónico quedó comprimido en una suma.',
          },
          {
            title: 'Paso 2 · El comentario cualitativo: qué pasa cuando μ → ε₁',
            text:
              'Empujando μ hacia ε₁, el término del suelo se dispara y puede cargar cualquier N él solo. ¿Y los excitados? En el límite termodinámico, la población de estados excitados con μ → ε₁ DIVERGE suavemente (en 1D la densidad de estados por energía cae como ε^{−1/2} — la firma del P2 — y la suma ∫ε^{−1/2}f(ε)dε no converge en el borde): nunca se llenan. **Consecuencia: no hay BEC a T finita en 1D** — siempre hay sala en los excitados.',
          },
          {
            title: 'Paso 3 · El puente a 3D (el examen del bloque cuántico)',
            text:
              'En 3D la misma suma se vuelve $\\langle N\\rangle = \\frac{V}{\\lambda^3}g_{3/2}(z)$ (Notas 29–30, HW5), y allí los excitados SÍ saturan: $g_{3/2}(1) = 2.612$ es el famoso techo. Cuando $N$ excede $\\frac{V}{\\lambda^3}\\,g_{3/2}(1)$, el excedente cae al estado base — la condensación. Este problema es la puerta exacta de ese bloque: misma Ξ, distinta dimensión, física nueva.',
          },
        ],
        result: '\\langle N\\rangle = \\sum_{n=1}^{\\infty}\\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}-1}, \\qquad \\varepsilon_n = \\frac{\\pi^2\\hbar^2 n^2}{2mL^2}, \\qquad \\mu < \\varepsilon_1',
      },
    ],
    keyFormulas: [
      { label: 'Ξ por nivel', latex: '\\Xi_n = \\frac{1}{1-e^{-\\beta(\\varepsilon_n-\\mu)}}', note: 'Geométrica que converge solo si μ < εₙ; la cota real es μ < ε₁.' },
      { label: 'Distribución de Bose', latex: '\\langle n_n\\rangle = \\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}-1}', note: 'Derivada con z∂_z: el amontonamiento diverge cuando μ → εₙ.' },
      { label: 'El número total', latex: '\\langle N\\rangle = \\sum_{n=1}^{\\infty}\\frac{1}{e^{\\beta(\\varepsilon_n-\\mu)}-1}', note: 'La ecuación de estado gran canónica — que en 1D nunca se satura.' },
    ],
    tongNote:
      'La operación z∂_z lnΞ (con z = e^{βμ}) es la regla de Tong para contar partículas nivel por nivel: aplicada a −ln(1−ze^{−βεₙ}) entrega la distribución de Bose sin integrar nada. En 3D, la misma suma con la celda (2π)³/V se convierte en la familia g_n(z) — aquí, en 1D, se queda como suma discreta.',
    examTips: [
      'La pareja Ξₙ = (1−ze^{−βεₙ})^{−1} y ⟨nₙ⟩ = 1/(e^{β(εₙ−μ)}−1) es inseparable en el bloque Bose (HW5, Nota 29): saber derivar la segunda de la primera con z∂_z es media pregunta de examen.',
      'La observación cualitativa «μ < ε₁, y el estado base aparte» es la puerta de la BEC: menciónala aunque el problema no la pida — es el puente directo al HW5 y a las Notas 29–30.',
    ],
    commonMistakes: [
      'Olvidar la condición μ < ε₁: sin ella la geométrica diverge — y la divergencia no es un problema técnico sino la SEÑAL de que el estado base quiere tratamiento separado (la lección de la BEC en 3D).',
      'Escribir ⟨nₙ⟩ = 1/(e^{βεₙ}−1) sin μ: esa es la versión fotones/fonones (μ = 0); aquí μ es la perilla que controla N.',
      'Esperar BEC en 1D «porque los bosones se condensan»: la condensación pide que los excitados SATUREN; en 1D nunca se saturan — la transición necesita d > 2 (Notas 29–30 la hacen en 3D).',
    ],
    selfTest: [
      {
        q: '¿Por qué la serie geométrica exige μ < εₙ nivel por nivel — y cuál es la cota real?',
        a: 'Porque el estado de k partículas pesa e^{−kβ(εₙ−μ)}: si εₙ−μ ≤ 0 los términos no decrecen y la suma explota. Como debe cumplirse para TODOS los niveles, la cota la fija el más bajo: μ < ε₁.',
      },
      {
        q: '¿Qué cambia al pasar a 3D, con la misma estructura de Ξ?',
        a: 'La suma se vuelve (V/λ³)g_{3/2}(z) y los excitados SÍ se saturan en g_{3/2}(1)·V/λ³: el excedente de partículas cae al estado base — la BEC de las Notas 29–30. En 1D el conteo de excitados diverge: nunca se llena la sala, no hay T_c finita.',
      },
    ],
    links: [
      { label: 'Nota 18 · Boltzmann, FD y BE', lessonId: 'sm-18' },
      { label: 'Nota 29 · El gas de Bose ideal', lessonId: 'sm-29' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
    ],
  },
  {
    id: 'study5-14',
    number: 14,
    title: 'El gas de Fermi 3D por densidad de estados: g(ε), ⟨N⟩ y ⟨E⟩',
    tagline: 'La ruta ∫g(ε)f(ε)dε con g(ε) ∝ √ε (espín incluido): el formalismo que produce ε_F y (3/5)Nε_F en el límite T = 0.',
    difficulty: 2,
    topics: ['Gran canónico', 'Gas de Fermi', 'Densidad de estados', 'Distribución FD'],
    statement:
      'Consider non-interacting spin-$\\frac{1}{2}$ fermions in a 3D box of volume $V$. In the grand canonical ensemble at $(T, \\mu)$:\n\n**(a)** Write the expression for the average particle number $\\langle N \\rangle$ using the density of states $g(\\varepsilon)$.\n\n**(b)** Give $g(\\varepsilon)$ for free particles in 3D.\n\n**(c)** Write the expression for the average energy $\\langle E \\rangle$.',
    parts: [
      {
        id: 'study5-14-a',
        label: '(a)',
        prompt: 'Write the expression for the average particle number $\\langle N \\rangle$ using the density of states $g(\\varepsilon)$.',
        asks: '⟨N⟩ = ∫₀^∞ g(ε) f(ε) dε con f(ε) = 1/(e^{β(ε−μ)}+1) — el +1 del Pauli.',
        approach:
          'Cada estado de energía ε se ocupa en promedio según Fermi–Dirac; sumar sobre estados es integrar contra la densidad de estados. El cambio de perspectiva (suma discreta → integral con DOS) es el mismo paso del continuo del P3.',
        steps: [
          {
            title: 'Paso 1 · La ocupación de UN estado fermiónico',
            text:
              'Un estado fermiónico admite 0 o 1 partícula (exclusión — el gemelo del sitio del P12). Su gran canónica de dos términos, $1 + ze^{-\\beta\\varepsilon}$, da la ocupación media\n\n$$f(\\varepsilon) = \\frac{1}{e^{\\beta(\\varepsilon-\\mu)} + 1}$$\n\n— la distribución de **Fermi–Dirac**: el +1 del denominador ES el Pauli (compáralo con el −1 de Bose del P13: un signo, dos mundos).',
          },
          {
            title: 'Paso 2 · De la suma a la integral (la densidad de estados)',
            text:
              'Con $N \\sim 10^{23}$ los niveles son tan densos que la suma sobre estados se reemplaza por la integral contra $g(\\varepsilon)$ — el número de estados por unidad de energía:\n\n$$\\langle N\\rangle = \\int_0^{\\infty} g(\\varepsilon)\\, f(\\varepsilon)\\, d\\varepsilon.$$\n\nEs el mismo paso del continuo del P3 y de la Nota 13p (retículo → volumen), ahora en el eje de ENERGÍA. La fórmula es un promedio: $g$ cuenta asientos, $f$ dice cuántos están ocupados en promedio.',
          },
          {
            title: 'Paso 3 · Los límites que hay que saber leer',
            text:
              '**Clásico** ($f \\approx ze^{-\\beta\\varepsilon}$, $n\\lambda^3 \\ll 1$): $\\langle N\\rangle = \\frac{V}{\\lambda^3}z$ — el P11 recuperado. **T = 0** ($\\beta \\to \\infty$): $f \\to \\theta(\\mu - \\varepsilon)$, una función escalón — todo lleno hasta μ, todo vacío encima: el mar de Fermi. Este problema es el punto de encuentro de los TRES gases del curso: MB, BE y FD comparten la maquinaria y se diferencian solo en un signo y una DOS.',
          },
        ],
        result: '\\langle N\\rangle = \\int_0^{\\infty} g(\\varepsilon)\\, f(\\varepsilon)\\, d\\varepsilon, \\qquad f(\\varepsilon) = \\frac{1}{e^{\\beta(\\varepsilon-\\mu)}+1}',
      },
      {
        id: 'study5-14-b',
        label: '(b)',
        prompt: 'Give $g(\\varepsilon)$ for free particles in 3D.',
        asks: 'g(ε) = (V/2π²)(2m/ħ²)^{3/2} √ε — con el factor 2 de espín incluido.',
        approach:
          'Contar estados en el espacio k (celda (2π)³/V por estado, ×2 por espín ½), en el cascarón esférico 4πk²dk, y convertir k → ε con ε = ħ²k²/2m. El resultado es el famoso √ε de 3D.',
        steps: [
          {
            title: 'Paso 1 · Los asientos en el espacio de k',
            text:
              'Con condiciones de frontera periódicas, cada estado ocupa una celda $(2\\pi)^3/V$ del espacio de momentos (la regla de conteo del curso — Notas 13 y 15). Con espín $\\frac12$ hay DOS estados (↑, ↓) por cada $\\mathbf{k}$:\n\n$$\\text{estados en } [k, k+dk] = 2\\times\\frac{V}{(2\\pi)^3}\\times 4\\pi k^2\\,dk = \\frac{V}{\\pi^2}\\,k^2\\,dk.$$\n\nEl 2 del espín y el 4πk²dk del cascarón esférico — la misma geometría de bola del P3, ahora en gajos.',
          },
          {
            title: 'Paso 2 · Cambiar de variable: de k a ε',
            text:
              'Con $\\varepsilon = \\hbar^2 k^2/2m$: $k = \\sqrt{2m\\varepsilon}/\\hbar$ y $k\\,dk = \\frac{m}{\\hbar^2}d\\varepsilon$, así que $k^2 dk = k\\cdot k\\,dk = \\frac{\\sqrt{2m}}{\\hbar}\\sqrt\\varepsilon\\,\\frac{m}{\\hbar^2}\\,d\\varepsilon = \\frac{\\sqrt{2}\\,m^{3/2}}{\\hbar^3}\\sqrt\\varepsilon\\,d\\varepsilon$. Juntando todo:\n\n$$g(\\varepsilon) = \\frac{V}{\\pi^2}\\cdot\\frac{\\sqrt2\\,m^{3/2}}{\\hbar^3}\\sqrt\\varepsilon = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt\\varepsilon.$$',
          },
          {
            title: 'Paso 3 · Leer la estructura (y comparar dimensiones)',
            text:
              'El $\\sqrt\\varepsilon$ es la firma de 3D: sube más lento que el volumen de la bola ($\\varepsilon^{3/2}$) porque g es su DERIVADA — la misma relación Γ→Ω del P3. En 1D sería $\\propto \\varepsilon^{-1/2}$ (¡la del P2!) y en 2D, constante: la dimensión decide la forma de g(ε) — y con ella la suerte de la BEC del P13 y la del mar de Fermi de aquí.',
          },
        ],
        result: 'g(\\varepsilon) = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt{\\varepsilon} \\qquad (\\text{con el factor } 2 \\text{ de espín incluido})',
      },
      {
        id: 'study5-14-c',
        label: '(c)',
        prompt: 'Write the expression for the average energy $\\langle E \\rangle$.',
        asks: '⟨E⟩ = ∫₀^∞ ε g(ε) f(ε) dε — que a T = 0 produce ε_F y ⟨E⟩₀ = (3/5)Nε_F.',
        approach:
          'El mismo promedio del literal (a) con un ε de más por partícula: ocupación × energía. Desarrollar el límite T = 0 (el documento lo anuncia): la escalera de Fermi convierte las integrales en potencias de ε_F.',
        steps: [
          {
            title: 'Paso 1 · La integral de energía',
            text:
              'Cada estado ocupado en $\\varepsilon$ aporta $\\varepsilon$ a la energía total; el promedio es la misma maquinaria del literal (a) con un peso extra:\n\n$$\\langle E\\rangle = \\int_0^{\\infty} \\varepsilon\\, g(\\varepsilon)\\, f(\\varepsilon)\\, d\\varepsilon.$$\n\nUn promedio, dos observables: con $f$ cuentas partículas, con $\\varepsilon f$ cuentas energía.',
          },
          {
            title: 'Paso 2 · El límite T = 0: la escalera de Fermi',
            text:
              'A $\\beta \\to \\infty$, $f(\\varepsilon) \\to \\theta(\\mu - \\varepsilon)$: lleno hasta $\\mu \\equiv \\varepsilon_F$, vacío encima. Las integrales se hacen con potencias:\n\n$$N = \\int_0^{\\varepsilon_F} g\\,d\\varepsilon = \\frac{V}{3\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{3/2} \\;\\Rightarrow\\; \\varepsilon_F = \\frac{\\hbar^2}{2m}\\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3}.$$',
          },
          {
            title: 'Paso 3 · La energía del mar de Fermi: el (3/5)',
            text:
              '$$\\langle E\\rangle_0 = \\int_0^{\\varepsilon_F} \\varepsilon\\,g\\,d\\varepsilon = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\frac{2}{5}\\varepsilon_F^{5/2} = \\frac{3}{5}\\,N\\,\\varepsilon_F,$$\n\ndonde el cociente de integrales $\\frac{2}{5}\\varepsilon_F^{5/2}\\big/\\frac{2}{3}\\varepsilon_F^{3/2} = \\frac35\\varepsilon_F$ es el promedio de ε sobre el mar lleno: la energía media por fermión a T = 0 (Nota 26). El cero de la cuántica no es el cero clásico: la exclusión cobra su precio en energía.',
          },
          {
            title: 'Paso 4 · T finita: el nombre de la herramienta',
            text:
              'El documento cierra con «at finite T, one uses Sommerfeld expansion»: es LA herramienta del gas de Fermi a baja T — desarrollar en $k_BT/\\varepsilon_F \\ll 1$ y sacar, por ejemplo, la corrección $\\langle E\\rangle \\approx \\frac35 N\\varepsilon_F\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{k_BT}{\\varepsilon_F}\\right)^2\\right]$ de la que sale $C_V \\propto T$. Es el material del HW5: este problema es su formalismo puro.',
          },
        ],
        result: '\\langle E\\rangle = \\int_0^{\\infty}\\varepsilon\\, g(\\varepsilon) f(\\varepsilon)\\, d\\varepsilon; \\qquad T = 0: \\; \\varepsilon_F = \\frac{\\hbar^2}{2m}\\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3}, \\quad \\langle E\\rangle_0 = \\frac{3}{5}N\\varepsilon_F',
      },
    ],
    keyFormulas: [
      { label: 'Distribución FD', latex: 'f(\\varepsilon) = \\frac{1}{e^{\\beta(\\varepsilon-\\mu)}+1}', note: 'El +1 del Pauli — el −1 del P13 es su gemelo bosónico.' },
      { label: 'DOS 3D con espín', latex: 'g(\\varepsilon) = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt\\varepsilon', note: '√ε en 3D: la dimensión decide la forma de g.' },
      { label: 'Los T=0', latex: '\\varepsilon_F = \\frac{\\hbar^2}{2m}\\left(\\frac{3\\pi^2N}{V}\\right)^{2/3}, \\qquad \\langle E\\rangle_0 = \\frac35 N\\varepsilon_F', note: 'El mar de Fermi lleno hasta la superficie.' },
    ],
    tongNote:
      'λ³ y g(ε) son las dos caras del mismo conteo: ∫g(ε)f(ε)dε es la forma «densidad de estados» de la suma gran canónica. En el límite clásico f ≈ ze^{−βε} y ⟨N⟩ = (V/λ³)z recupera el P11 — la DOS es el punto de encuentro de los tres gases: MB (P11), FD (aquí) y BE (P13).',
    examTips: [
      'g(ε) con su factor 2 de espín y los resultados T = 0 (ε_F y 3/5 Nε_F) son el paquete mínimo del gas de Fermi (Nota 26): el bloque cuántico del final los da por sabidos.',
      'El literal (b) puede pedirlo al revés («derive g(ε) from k-space»): practica la ruta 2 × (V/(2π)³) × 4πk²dk → dε — es la misma maña del conteo de la bola del P3, en gajos.',
    ],
    commonMistakes: [
      'Olvidar el factor 2 de espín: g sale a la mitad, ε_F sale mal por 2^{2/3} y el (3/5)Nε_F ya no cuadra con N.',
      'Usar el signo BE (−1) en f: fermiones son +1 — todo el P12/P14 contra el P13 cabe en ese signo.',
      'Poner la g fuera de las integrales o intercambiar los pesos: g va DENTRO de ambos (multiplicando a f para N, a εf para E) — un promedio, dos observables, mismos asientos.',
    ],
    selfTest: [
      {
        q: '¿Cómo sale el (3/5) de ⟨E⟩₀?',
        a: 'Del cociente de dos integrales sobre el mar lleno: ∫₀^{ε_F}ε·√ε dε/∫₀^{ε_F}√ε dε = (2/5)ε_F^{5/2}/(2/3)ε_F^{3/2} = (3/5)ε_F — la energía media por fermión a T = 0, ponderada por más estados arriba que abajo (g ∝ √ε).',
      },
      {
        q: '¿Por qué la MISMA integral ∫gf sirve para ⟨N⟩ y para ⟨E⟩?',
        a: 'Porque f(ε) es la ocupación media del estado a energía ε: contra g cuenta partículas (asientos ocupados), contra εg cuenta energía (asientos por su precio). Cambiar el observable es cambiar el peso, no la maquinaria.',
      },
    ],
    links: [
      { label: 'Nota 26 · El gas de Fermi ideal', lessonId: 'sm-26' },
      { label: 'Nota 18 · Boltzmann, FD y BE', lessonId: 'sm-18' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
    ],
  },
  {
    id: 'study5-15',
    number: 15,
    title: 'Canónico ≡ gran canónico: Poisson, 1/√⟨N⟩ y el 10⁻¹¹',
    tagline: 'La P(N) del gas ideal clásico es Poisson: ΔN² = ⟨N⟩, la fluctuación relativa 10⁻¹¹ para N ~ 10²³ — y la razón profunda de que los tres ensambles sean uno.',
    difficulty: 1,
    topics: ['Gran canónico', 'Distribución de Poisson', 'Equivalencia de ensambles', 'Fluctuaciones'],
    statement:
      'For a classical ideal gas, compare the canonical ensemble (fixed $N$) and grand canonical ensemble (fluctuating $N$):\n\n**(a)** Show that in the grand canonical ensemble, the variance of $N$ is $(\\Delta N)^2 = \\langle N \\rangle$.\n\n**(b)** Show that the relative fluctuation $\\frac{\\Delta N}{\\langle N \\rangle}$ scales as $1/\\sqrt{\\langle N \\rangle}$.\n\n**(c)** Explain why this implies equivalence of canonical and grand canonical ensembles for macroscopic systems.',
    parts: [
      {
        id: 'study5-15-a',
        label: '(a)',
        prompt: 'Show that in the grand canonical ensemble, the variance of $N$ is $(\\Delta N)^2 = \\langle N \\rangle$.',
        asks: 'La P(N) del gas ideal clásico es Poisson — y su varianza ES la media: (ΔN)² = ⟨N⟩.',
        approach:
          'Derivar P(N) en dos líneas: P(N) = z^N Z_N/Ξ con la Z_N clásica (V/λ³)^N/N!, y reconocer la serie de Ξ como la exponencial. La Poisson tiene varianza = media, y el documento lo remite a un «Problem 6 (previous set)» que aquí se re-deriva completo.',
        steps: [
          {
            title: 'Paso 1 · La probabilidad de tener exactamente N partículas',
            text:
              'En el gran canónico, $N$ ya no está fijo: la probabilidad de ver $N$ partículas es el peso de ese sector normalizado por el total,\n\n$$P(N) = \\frac{z^N Z_N}{\\Xi},$$\n\ncon $z = e^{\\beta\\mu}$ la fugacidad, $Z_N$ la canónica de $N$ partículas y $\\Xi = \\sum_N z^N Z_N$ (que es su definición de serie de potencias). El sector con $N$ partículas pesa $z^N Z_N$ — el químico premia o castiga según N.',
          },
          {
            title: 'Paso 2 · La Z_N clásica y el colapso a exponencial',
            text:
              'Para el gas ideal clásico (con el 1/N! de Gibbs, Notas 15 y 25): $Z_N = \\frac{1}{N!}\\left(\\frac{V}{\\lambda^3}\\right)^N$. La serie de $\\Xi$ se vuelve la exponencial de siempre:\n\n$$\\Xi = \\sum_{N=0}^{\\infty} \\frac{\\left(zV/\\lambda^3\\right)^N}{N!} = \\exp\\left(\\frac{zV}{\\lambda^3}\\right)$$\n\n— exactamente la $\\Xi$ del P11. **El 1/N! de Gibbs es el héroe anónimo:** sin él no hay exponencial ni Poisson.',
          },
          {
            title: 'Paso 3 · Leer P(N): es Poisson',
            text:
              'Sustituyendo, con $\\bar N \\equiv zV/\\lambda^3$ (que el P11 identificó como $\\langle N\\rangle$):\n\n$$P(N) = \\frac{\\bar N^N e^{-\\bar N}}{N!} \\qquad (\\text{Poisson}).$$\n\nEl documento cita aquí un «Problem 6 (previous set)» como fuente del resultado — en este set la derivación completa son los dos pasos de arriba.',
          },
          {
            title: 'Paso 4 · La firma de Poisson: varianza = media',
            text:
              'La Poisson tiene la propiedad más famosa de la estadística: $\\langle N^2\\rangle - \\langle N\\rangle^2 = \\bar N$ (se prueba con la función generatriz $G(s) = e^{\\bar N(s-1)}$ y sus derivadas en $s=1$, o sumando a mano con Stirling). Por tanto\n\n$$(\\Delta N)^2 = \\langle N\\rangle.$$\n\nEs el final natural de la cadena de fluctuaciones del set: binomial (P10) → Bernoulli por sitios (P12) → Poisson: el gas ideal sin interacciones fluctúa como ruido de conteo puro.',
          },
        ],
        result: 'P(N) = \\frac{\\langle N\\rangle^N e^{-\\langle N\\rangle}}{N!} \\;(\\text{Poisson}) \\qquad\\Rightarrow\\qquad (\\Delta N)^2 = \\langle N\\rangle',
      },
      {
        id: 'study5-15-b',
        label: '(b)',
        prompt: 'Show that the relative fluctuation $\\frac{\\Delta N}{\\langle N \\rangle}$ scales as $1/\\sqrt{\\langle N \\rangle}$.',
        asks: 'ΔN/⟨N⟩ = 1/√⟨N⟩ ~ 10⁻¹¹ para ⟨N⟩ ~ 10²³ — el mismo 1/√N del P10 y del P12.',
        approach:
          'Dividir y evaluar el número. El escalado es universal en sistemas de partículas independientes: este problema lo clausura con el ejemplo más extremo.',
        steps: [
          {
            title: 'Paso 1 · El cociente',
            text:
              '$$\\frac{\\Delta N}{\\langle N\\rangle} = \\frac{\\sqrt{\\langle N\\rangle}}{\\langle N\\rangle} = \\frac{1}{\\sqrt{\\langle N\\rangle}}.$$',
          },
          {
            title: 'Paso 2 · El número de once ceros',
            text:
              'Para una muestra macroscópica, $\\langle N\\rangle \\sim 10^{23}$:\n\n$$\\frac{\\Delta N}{\\langle N\\rangle} \\sim 10^{-11} \\text{ o menor}$$\n\n(el documento escribe «~10⁻¹¹ or smaller»: $1/\\sqrt{10^{23}} = 10^{-11.5}$, del orden de 10⁻¹² — el orden de magnitud que hay que citar es 10⁻¹¹). El GRAN canónico fluctúa en N con once dígitos de precisión relativa: en la práctica, N está fijo.',
          },
          {
            title: 'Paso 3 · El patrón del set completo',
            text:
              'Es el tercer 1/√N del documento: el subsistema del P10 (binomial), la red del P12 (Bernoulli) y ahora el gas entero (Poisson). La razón es la misma en los tres: fluctuaciones que SUMAN como √N frente a valores que suman como N — la estadística de números grandes. Donde haya partículas independientes, hay 1/√N.',
          },
        ],
        result: '\\frac{\\Delta N}{\\langle N\\rangle} = \\frac{1}{\\sqrt{\\langle N\\rangle}} \\sim 10^{-11} \\quad (\\langle N\\rangle \\sim 10^{23})',
      },
      {
        id: 'study5-15-c',
        label: '(c)',
        prompt: 'Explain why this implies equivalence of canonical and grand canonical ensembles for macroscopic systems.',
        asks: 'El argumento de cierre: una fluctuación relativa de 10⁻¹¹ no puede mover ninguna cantidad a orden N — los dos ensambles predicen lo mismo.',
        approach:
          'El argumento en tres frases: la termodinámica es orden N; las fluctuaciones del gran canónico son orden √N; luego son invisibles. Cerrar con las dos verdades a la vez (absoluta enorme, relativa nula) y el mapa completo del set.',
        steps: [
          {
            title: 'Paso 1 · El argumento central (tres frases)',
            text:
              'La termodinámica predice cantidades extensivas a orden $N$ (energía, entropía, partículas) e intensivas a orden $N^0$ (T, P, μ) evaluadas EN el valor medio. En el gran canónico, $N$ fluctúa — pero con ancho relativo $10^{-11}$: al recalcular cualquier observable con $N = \\langle N\\rangle \\pm \\Delta N$, la corrección es $\\mathcal{O}(\\Delta N/\\langle N\\rangle) \\sim 10^{-11}$, invisible a orden $N$. Fijar $N$ (canónico) o promediarlo (gran canónico) da las MISMAS predicciones en el límite termodinámico.',
          },
          {
            title: 'Paso 2 · Las dos verdades a la vez (el matiz que el profesor quiere)',
            text:
              'Ojo con vender «N no fluctúa»: fluctúa, y MUCHO en absoluto — $\\Delta N = \\sqrt{\\langle N\\rangle} \\sim 3\\times10^{11}$ partículas, un número macroscópico de sobra. La equivalencia no es que el ruido sea chico: es que sea INVISIBLE A ESCALA RELATIVA ($10^{-11}$). Las dos lecturas juntas — absoluto gigante, relativo nulo — son la respuesta completa del literal.',
          },
          {
            title: 'Paso 3 · La foto de familia del set (y del curso)',
            text:
              'El P5 ya lo mostró con la ENERGÍA del sólido de Einstein (micro ≡ canónico); este problema lo cierra con las PARTÍCULAS del gas (canónico ≡ gran canónico); el P10 lo hizo en un subsistema y el P12 en una red. El 5+5+5 termina donde tenía que terminar: los tres ensambles del curso — microcanónico, canónico, gran canónico — son UNA sola física vista con variables fijadas distintas, y el límite $N \\to \\infty$ es el que borra las costuras.',
          },
        ],
        result: '\\frac{\\Delta N}{\\langle N\\rangle} \\sim 10^{-11} \\;\\Rightarrow\\; \\text{canónico} \\equiv \\text{gran canónico} \\quad \\text{en el límite termodinámico}',
      },
    ],
    keyFormulas: [
      { label: 'La Poisson gran canónica', latex: 'P(N) = \\frac{\\langle N\\rangle^N e^{-\\langle N\\rangle}}{N!}', note: 'De P(N) = z^N Z_N/Ξ con Z_N = (V/λ³)^N/N!: el 1/N! la produce.' },
      { label: 'Varianza = media', latex: '(\\Delta N)^2 = \\langle N\\rangle', note: 'La firma de Poisson — y del conteo de partículas independientes.' },
      { label: 'El escalado universal', latex: '\\frac{\\Delta N}{\\langle N\\rangle} = \\frac{1}{\\sqrt{\\langle N\\rangle}} \\sim 10^{-11}', note: 'Para ⟨N⟩ ~ 10²³: el tercer 1/√N del set (P10, P12, P15).' },
    ],
    examTips: [
      '«Show the ensembles are equivalent» = este problema completo: Poisson, ΔN² = ⟨N⟩, 1/√⟨N⟩, 10²³ ⇒ 10⁻¹¹, y la frase final del literal (c). Es pregunta de CIERRE de examen favorita porque resume todo el bloque de ensambles.',
      'Cita los tres hermanos en tu respuesta (P5 para la energía, P10 y P12 para N en subsistema y red): mostrar el patrón 1/√N en los cuatro contextos ES el argumento, no un adorno.',
    ],
    commonMistakes: [
      '«Como ΔN² = ⟨N⟩, las fluctuaciones son grandes/chicas»: absolutamente GRANDES (√N ~ 10^{11} partículas), relativamente NULAS (10⁻¹¹) — la equivalencia vive en la relativa; decir una sola de las dos es media respuesta.',
      'Poner (ΔN)² = ⟨N⟩² o = M⟨n⟩(1−⟨n⟩): esas son otras distribuciones (la binomial del P10/P12); Poisson es el límite p → 0 con Np fijo, y su varianza es la media.',
      'Concluir «N no fluctúa en el gran canónico»: fluctúa SIEMPRE — lo que se anula en el límite termodinámico es su IMPORTANCIA relativa para cualquier observable a orden N.',
    ],
    selfTest: [
      {
        q: '¿De dónde sale exactamente la Poisson — y qué papel juega el 1/N!?',
        a: 'De P(N) = z^N Z_N/Ξ con la canónica clásica Z_N = (V/λ³)^N/N!: la serie de Ξ se colapsa a la exponencial, y cada término normalizado queda ⟨N⟩^N e^{−⟨N⟩}/N!. Sin el 1/N! de Gibbs la serie no es una exponencial y la Poisson no existe — otra vez el mismo héroe anónimo de la Sackur–Tetrode.',
      },
      {
        q: '¿Cómo se articulan el P10 y este problema — no son lo mismo con distinta letra?',
        a: 'Son el mismo fenómeno en dos escalas: el P10 mira un SUBSISTEMA de un sistema cerrado (binomial con p = V_A/V, N fijo), y este mira el sistema entero desde un baño infinito (Poisson, ⟨N⟩ controlado por μ). El puente es el límite p → 0 con Np fijo: binomial → Poisson. Fijar N o fijar μ son las dos puntas del mismo dilema, y las dos terminan en 1/√N.',
      },
    ],
    links: [
      { label: 'Nota 14p · Binomial, Poisson y fluctuaciones', lessonId: 'sm-14p' },
      { label: 'Nota 17 · El ensamble gran canónico', lessonId: 'sm-17' },
      { label: 'Nota 25 · El ensamble gran canónico', lessonId: 'sm-25' },
    ],
  },
]

export const STUDY5_SET: SmProblemSet = {
  id: 'study5',
  kind: 'study',
  label: 'Study Problems Set # 5',
  title: 'El repaso ampliado 5+5+5 — un bloque por ensamble',
  subtitle: '15 problemas en tres bloques de cinco: microcanónico (espines ½, caja 1D, gas ideal, sólido de Einstein), canónico (oscilador 3D, rotor rígido, Ising sin interacciones, fluctuaciones) y gran canónico (potenciales, lattice gas, bosones 1D, gas de Fermi 3D).',
  source: 'Set de práctica con soluciones (material de apoyo del usuario elaborado en una sesión anterior de este proyecto; algunas secciones rojas del PDF eran plantillas sin completar — aquí se desarrollan).',
  coverage: 'Notas 13–18p, 21, 25, 26, 28–30',
  examWeight: 3,
  note: 'El mapa de repaso más completo de ensambles: el mismo mapa del HW4, ampliado. Los problemas 13–14 son los puentes directos al bloque del final (bosones en 1D y gas de Fermi por densidad de estados).',
  problems: STUDY5_PROBLEMS,
}
