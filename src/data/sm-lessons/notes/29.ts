// ════════════════════════════════════════════════════════════════════════════
// NOTA 29 — THE IDEAL BOSE GAS REVISITED (clase completa — Lote 3)
// ══════════════════════════════════════════════════════════════════════════
// Base: Nota 29 del profesor (5 págs., clase del 15-5-2025 — con un «11»
// circulado junto a la fecha, contador propio sin resolver), analizada en
// statistical-knowledge/notes/NOTA_29.md y transcrita en transcripts/
// TRANS-L3-N29.md. Cabecera validada contra NOTES_INDEX.md (id, nota,
// originalTitle — el título conservado tal como lo registra el índice, con la
// errata «Idel» del nombre de archivo; la cabecera manuscrita lee «The Ideal
// Bose Gas Revisited» —, lote 3, order 22, pages 5, figure, prerrequisitos
// 26–25–23). Cuerpo construido SOLO a partir del análisis de la nota +
// DIDACTIC_ORIENTATION.md (§Lote 3) + PROFESSOR_METHODOLOGY.md (§9) +
// topics/QUANTUM_GASES_AND_BEC.md.
//
// Fidelidad: el recuadro pV=(2/3)E «Equation of state for a Boson ideal gas»
// con su underbrace «E» (pág. 3) se cita como tal. Deslices del ORIGINAL
// verificados contra el PDF (documentados, NO propagados): el z líder ausente
// en la serie de la pág. 4 (la pág. 1 de la Nota 30 la escribe bien), la
// etiqueta «N/V» sobre la integral de energía (pág. 5 — el integrando es el de
// E/V) y el ħ sin cuadrado en k·dk (pág. 2 — el DOS final está bien). La clase
// termina CORTADA en un «=» suelto (pág. 5): la eliminación de z la completa
// la Nota 30 pág. 2 — el empalme se enseña como documento del ritmo real.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLesson } from '../types'

export const LESSON_29: SmLesson = {
  id: 'sm-29',
  nota: 'Nota 29',
  originalTitle: "The Idel Bose Gas Revisited",
  lote: 3,
  order: 22,
  title: "El gas ideal de Bose revisitado",
  tagline: "El espejo fermiónico sin g_s=2: g(ε)=V/4π²(2m/ħ²)^{3/2}ε^{1/2}, pV=(2/3)E por partes y la serie en z — la página que la Nota 30 completa.",
  difficulty: 3,
  pages: 5,
  figure: 'sphere',
  vignette:
    'Es la nota que **abre el bloque Bose (29→30→30p→31)** — el espejo exacto del bloque Fermi que acaba de cerrarse. El «revisitado» del título es método: el gas de Bose ya fue estudiado a lo McQuarrie en las Notas 19 y 25, pero aquí no se CITA sino que se RECONSTRUYE desde cero como sistema cuántico, con la caja y el conteo de la Nota 26 y el interruptor $+1\\to-1$ en el denominador. El estudiante debe VER que el formalismo es uno solo y que la estadística es lo que cambia — el patrón «consolidar antes de extender» del profesor, quinta vez documentada en el curso.\n\nLa plataforma que la nota monta en cinco páginas: la cuantización $k=\\frac{2\\pi}Ln$ en la caja y el paso suma$\\to$integral, la densidad de estados del gas de Bose $g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$ (con $g_s=1$: el bosón masivo del curso, el átomo que la Nota 30 condensará), las fórmulas maestras $\\bar N$, $U$, $pV$, y la ecuación de estado $pV=\\frac23E$ por integración por partes — el mismo $\\frac23$ del gas clásico y del gas de Fermi, con el $\\frac13$ de los fotones (Nota 22) como la excepción relativista. Después, el primer régimen: alta temperatura, la serie en $z\\ll1$ y el comportamiento asintótico $z\\propto T^{-3/2}$.\n\nLa clase termina de la manera más literal posible: la pág. 5 queda CORTADA en un «$=$» suelto, con un tercio de hoja en blanco — la eliminación de $z$ quedó a mitad y la Nota 30 pág. 2 la completa (el empalme 29→30, documentado igual que 13→15 y 26→27: el curso fluye en derivaciones continuadas entre sesiones). Y la nota trae tres deslices del propio manuscrito, hoy verificados contra el PDF: el $z$ líder ausente en la serie de la pág. 4, la etiqueta «N/V» puesta sobre la integral de energía y un $\\hbar$ sin cuadrado que no se propaga — material perfecto para el músculo de «verifica antes de usar».',
  setup: [
    'El objeto (pág. 1): «A non-relativistic gas of non-interacting Bosons» — bosones que «can be particles or energy modes, like photons or phonons». Aquí son partículas MASIVAS de masa $m$ (a diferencia del fotón de la Nota 22): el átomo bosónico que la Nota 30 condensará, contado con UNA sola orientación de espín ($g_s=1$: el espejo del $g_s=2$ electrónico de la Nota 26).',
    'La energía monopartícula no relativista: $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$ (la transcripción resbala un exponente en la pág. 1 — el cuadrado sobre la $k$ está verificado en la pág. 2; errata de lectura, no del original).',
    'La caja cuántica con contorno periódico — la convención de la Nota 26: $k_x=\\frac{2\\pi}Ln_x$, etc., $\\vec k=\\frac{2\\pi}L\\vec n$, con lo cual $\\vec n=\\frac L{2\\pi}\\vec k$. (Una línea de higiene: la convención $\\frac{\\pi}Ln$ de las Notas 13p/22/24 — y de Schwartz en la 30p — cuenta los mismos estados: caja de paredes de lado $L$ contra caja periódica de lado $2L$; el conteo final coincide.)',
    'El paso al continuo, tal como lo escribe la pág. 1:\n$$\\sum_{n_xn_yn_z}\\equiv\\sum_{\\vec n}\\approx\\int d^3\\vec n=\\frac V{(2\\pi)^3}\\int d^3\\vec k=\\frac{4\\pi V}{(2\\pi)^3}\\int dk\\,k^2$$\n— la esfera COMPLETA en el espacio de $\\vec k$ (los $n$ enteros positivos y negativos llenan todas las direcciones).',
    'La distribución de Bose-Einstein con fugacidad: $n_{BE}(\\varepsilon)=\\frac1{e^{\\beta(\\varepsilon-\\mu)}-1}=\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}$ con $z=e^{\\beta\\mu}$ (la pág. 2 introduce la $z$ justo para esta forma). Nota de grafía: el profesor escribe la fugacidad como $z=e^{u/k_BT}$ con $u$ por $\\mu$ — su grafía habitual, documentada también en las Notas 28 y 31.',
    'La longitud de onda térmica (aquí «thermal wave length»): $\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$ — la regla con la que se mide la cuantización del gas: $\\frac NV\\lambda^3$ es el número de partículas por volumen térmico.',
    'La densidad de estados del gas de Bose (pág. 2, con $g_s=1$):\n$$g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$$\n— la de la Nota 26 dividida entre 2: mismo techo de la caja, sin la degeneración de espín.',
    'Las fórmulas maestras que la nota montará: $\\bar N_{BE}=\\int d\\varepsilon\\,g(\\varepsilon)\\,n_{BE}(\\varepsilon)$, $U=\\int d\\varepsilon\\,\\varepsilon\\,g(\\varepsilon)\\,n_{BE}(\\varepsilon)$ y $pV=-\\frac1\\beta\\int d\\varepsilon\\,g(\\varepsilon)\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)$ — la forma de la función de partición de la Nota 23.',
    'La familia Γ disponible (Nota 13pp): $\\Gamma(3/2)=\\frac{\\sqrt\\pi}2$ y $\\Gamma(5/2)=\\frac{3\\sqrt\\pi}4$ — la pareja que generará todos los coeficientes de las series de alta temperatura.',
    'La restricción estructural de la que todo colgará: el denominador $z^{-1}e^{\\beta\\varepsilon}-1$ exige $z\\le1$ ($\\mu\\le0$) para que la ocupación sea positiva — la condición que la Nota 30 llevará al límite $z\\to1$.',
  ],
  derivation: {
    intro:
      'La nota monta la plataforma completa del gas de Bose en cinco movimientos: la caja cuántica y el conteo suma$\\to$integral (la maquinaria de la Nota 26 con $g_s=1$), la densidad de estados, las tres fórmulas maestras ($\\bar N$, $U$, $pV$) y la ecuación de estado $pV=\\frac23E$ por integración por partes; después, el régimen de alta temperatura: la serie geométrica del denominador, los cambios de variable $x=\\beta\\varepsilon$ y $u^2=x$ que traen a las Γ, el comportamiento $z\\propto T^{-3/2}$ y el arranque de la eliminación de $z$ — la manipulación que la clase dejó cortada en un «=» y que la Nota 30 completa.',
    steps: [
      {
        title: 'El método del «revisitado»',
        text: 'El gas de Bose ya existe en el curso: las sumas barradas de la Nota 19, la $\\Xi^{BE}$ de la 18 y la 23, las $\\langle n_k\\rangle$ de la 25. Pero el profesor no las cita: reconstruye TODO el gas con las herramientas de la Nota 26 — la caja, el conteo, el DOS — cambiando sistemáticamente $+1\\to-1$ en el denominador. El repaso no es repaso: es la re-derivación con la caja cuántica (quinta vez del patrón «re-derivación comprimida antes de extender»: 15, 17, 22, 23, 25 y ahora 29).',
      },
      {
        title: 'La caja cuántica y el paso al continuo',
        text: 'En la descripción cuántica el momento está cuantizado: $\\vec k=\\frac{2\\pi}L\\vec n$, así que contar estados es contar tripletas de enteros. El paso al continuo de la pág. 1:\n$$\\sum_{\\vec n}\\approx\\int d^3\\vec n=\\frac V{(2\\pi)^3}\\int d^3\\vec k=\\frac{4\\pi V}{(2\\pi)^3}\\int dk\\,k^2$$\n— cada celda de tamaño 1 del retículo de $\\vec n$ vale un estado, y la integral sobre la esfera completa en $\\vec k$ los acumula todos. Es EXACTAMENTE el conteo de la Nota 26, ahora para el gas de Bose.',
      },
      {
        title: 'La densidad de estados con g_s=1',
        text: 'Para pasar de $k$ a $\\varepsilon$: de $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$ sale $d\\varepsilon=\\frac{\\hbar^2}m k\\,dk$ (la transcripción arrastra un $\\hbar$ sin cuadrado — desliz que no se propaga: el DOS final está bien) y $k=\\sqrt{\\frac{2m\\varepsilon}{\\hbar^2}}$. Sustituyendo:\n$$\\frac{4\\pi V}{(2\\pi)^3}\\int dk\\,k^2=\\frac V{2\\pi^2}\\int d\\varepsilon\\;\\frac m{\\hbar^2}\\sqrt{\\frac{2m\\varepsilon}{\\hbar^2}}=\\int d\\varepsilon\\;g(\\varepsilon)$$\ncon\n$$g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$$\n— idéntica a la de la Nota 26 salvo el factor de degeneración: el bosón del curso se cuenta con $g_s=1$.',
      },
      {
        title: 'Las fórmulas maestras',
        text: 'Con el DOS y la distribución BE montadas, las tres cantidades termodinámicas son integrales inmediatas (págs. 2–3):\n$$\\bar N_{BE}=\\int d\\varepsilon\\;g(\\varepsilon)\\,\\frac1{z^{-1}e^{\\beta\\varepsilon}-1},\\qquad U=\\int d\\varepsilon\\;\\varepsilon\\,g(\\varepsilon)\\,\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}$$\n$$pV=-\\frac1\\beta\\int d\\varepsilon\\;g(\\varepsilon)\\,\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)$$\nLa de la presión es la forma gran canónica de la Nota 23: el $\\ln\\Xi$ convertido en integral sobre el DOS. Todo el gas de Bose queda en estas tres líneas.',
      },
      {
        title: 'La integración por partes: pV = (2/3)E',
        text: 'El paso elegante de la pág. 3: «Since $g(\\varepsilon)\\cong\\varepsilon^{1/2}$, integrating by parts we obtain». Como $g$ es proporcional a $\\varepsilon^{1/2}$, su primitiva es $G(\\varepsilon)=\\frac23\\,\\varepsilon\\,g(\\varepsilon)$ (porque $\\int\\varepsilon^{1/2}d\\varepsilon=\\frac23\\varepsilon^{3/2}$). Integrando por partes $\\int g\\,\\ln(1-ze^{-\\beta\\varepsilon})d\\varepsilon$, los términos de borde se van ($\\ln(1-ze^{-\\beta\\varepsilon})\\to0$ en el infinito para $z<1$; $G(0)=0$ en el origen) y la derivada del $\\ln$ regenera exactamente el integrando de $U$:\n$$pV=\\frac23\\left[\\int d\\varepsilon\\;\\varepsilon\\,g(\\varepsilon)\\,\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}\\right]\\qquad\\Rightarrow\\qquad pV=\\frac23E$$\n— el recuadro «Equation of state for a Boson ideal gas», con el underbrace del profesor señalando el corchete: eso es $E$.',
      },
      {
        title: 'Alta T: la serie geométrica del denominador',
        text: 'El subtítulo subrayado: «High Temperature Behavior of an Ideal Bosu Gas» (grafía del original). En el régimen $z\\ll1$ el denominador se expande con la serie geométrica (la que la pág. 4 re-cita: $\\sum_i x^i=\\frac1{1-x}$):\n$$\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}=\\frac{ze^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}=ze^{-\\beta\\varepsilon}\\left(1+ze^{-\\beta\\varepsilon}+z^2e^{-2\\beta\\varepsilon}+\\cdots\\right)$$\n— el gas clásico ($ze^{-\\beta\\varepsilon}$, Maxwell-Boltzmann) más las correcciones Bose: una en cada potencia de $z$.',
      },
      {
        title: 'Los cambios de variable x=βε y u²=x',
        text: 'Con $x=\\beta\\varepsilon$ las integrales quedan $\\int_0^\\infty dx\\,x^{1/2}e^{-x}(1+ze^{-x}+\\cdots)$. El truco documentado de la pág. 4: «Further changing to the variable $u^2=x$ we transform $e^{-x}$ into $e^{-u^2}$ and we can handle the integration» — la gaussiana de la Nota 13 que aquí trae a las Γ. Cada término vale $\\int_0^\\infty x^s e^{-mx}dx=\\frac{\\Gamma(s+1)}{m^{s+1}}$: con $s=\\frac12$, $\\Gamma(3/2)=\\frac{\\sqrt\\pi}2$ para el primero y $\\frac{\\Gamma(3/2)}{2^{3/2}}$ para el segundo. Juntando todo con el prefactor $\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\frac z{\\beta^{3/2}}=\\frac z{\\lambda^3}$:\n$$\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$$\n— con el $z$ LÍDER que la física exige. (El original de la pág. 4 escribe $\\frac NV=\\frac1{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ SIN el $z$: desliz verificado contra el PDF — la Nota 30 pág. 1 lo escribe correctamente. La prueba de cordura: $z\\to0$ ($\\mu\\to-\\infty$) debe vaciar el gas, así que $\\frac NV$ tiene que morirse con $z$.)',
      },
      {
        title: 'El comportamiento de z(T): z ∝ T^{−3/2}',
        text: 'La pág. 4 estudia $z=e^{\\beta\\mu}$ (su grafía $z=e^{u/k_BT}$): «when $T\\to\\infty$, $u\\to-\\infty$ faster than $\\beta\\to0$. So $\\frac z{\\lambda^3}$ tends to a constant». A densidad fija, $\\frac NV$ no cambia, así que la serie exige\n$$\\frac z{\\lambda^3}=z\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}\\Rightarrow\\text{ constante}\\qquad\\Rightarrow\\qquad z\\Rightarrow(T)^{-3/2}$$\nLa lectura física: al calentar, $\\mu$ cae más rápido de lo que $\\beta$ se apaga — el gas se vuelve clásico ($z\\to0$: el límite MB) por su propia cuenta. Y al ENFRIAR, $z$ sube hacia 1: el interruptor de regímenes que la Nota 30 explotará.',
      },
      {
        title: 'La densidad de energía: el mismo pipeline con x^{3/2}',
        text: '«The equation of state for a high T Bose gas is» — y la pág. 5 repite el pipeline con el integrando de ENERGÍA, $\\varepsilon\\cdot\\varepsilon^{1/2}=\\varepsilon^{3/2}$ (la nota la etiqueta «N/V» en vivo y el tachón «ε ε$^{1/2}$» muestra la re-etiquetación: desliz documentado — la integral es la de $\\frac EV$):\n$$\\frac EV=\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\frac z{\\beta^{3/2}}\\int_0^\\infty dx\\;x^{3/2}e^{-x}\\left(1+ze^{-x}+\\cdots\\right)=\\frac{3z}{2\\lambda^3\\beta}\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)$$\ncon $\\Gamma(5/2)=\\frac{3\\sqrt\\pi}4$ generando el $\\frac32$ y el segundo término en $\\frac1{2^{5/2}}=\\frac1{4\\sqrt2}$.',
      },
      {
        title: 'La eliminación de z — cortada en el «=»',
        text: '«Now, we want to eliminate $z$ … and express $z$ in terms of $\\frac NV$»: la pág. 5 arranca la inversión desde la serie, $\\left(\\frac NV\\right)\\lambda^3=1+\\frac z{2\\sqrt2}$ (la forma SIN el $z$ líder), despeja $\\frac z{2\\sqrt2}=\\left(\\frac NV\\right)\\lambda^3-1$, factoriza $z=2\\sqrt2\\left(\\frac NV\\right)\\lambda^3\\left(1-\\frac1{\\left(\\frac NV\\right)\\lambda^3}\\right)$… y la página TERMINA: un «$=$» suelto y un tercio de hoja en blanco. La clase se cortó a mitad de la manipulación. La eliminación completa — con la serie corregida — es el empalme con la Nota 30 pág. 2: invirtiendo $z$ entre las dos series aparece $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$, la primera corrección cuántica al gas ideal (el coeficiente del virial, NEGATIVA: los bosones se atraen estadísticamente).',
      },
    ],
  },
  keyResults: [
    { label: 'El DOS del gas de Bose', latex: 'g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}', note: 'Pág. 2 — el de la Nota 26 con g_s=1: el bosón masivo del curso se cuenta sin degeneración de espín.' },
    { label: 'Las fórmulas maestras', latex: '\\bar N=\\int g\\,n_{BE}\\,d\\varepsilon,\\quad U=\\int\\varepsilon g\\,n_{BE}\\,d\\varepsilon,\\quad pV=-\\frac1\\beta\\int g\\ln(1-ze^{-\\beta\\varepsilon})d\\varepsilon', note: 'Págs. 2–3 — todo el gas de Bose en tres integrales (la de pV: la forma de la Nota 23).' },
    { label: 'La ecuación de estado', latex: 'pV=\\frac23E', note: 'Recuadrado, pág. 3 («Equation of state for a Boson ideal gas»), con underbrace señalando E — por integración por partes.' },
    { label: 'La serie de alta T', latex: '\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)', note: 'Pág. 4 del original sin el z líder (desliz verificado); la forma física — la que la Nota 30 pág. 1 escribe.' },
    { label: 'La longitud de onda térmica', latex: '\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}', note: '«Thermal wave length» (pág. 4) — la regla de cuantización del gas: N/V·λ³ cuenta partículas por volumen térmico.' },
    { label: 'El apagado de la fugacidad', latex: 'z\\Rightarrow(T)^{-3/2}', note: 'Pág. 4 — a alta T el gas se vuelve clásico solo: z→0 es el límite MB.' },
    { label: 'La densidad de energía', latex: '\\frac EV=\\frac{3z}{2\\lambda^3\\beta}\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)', note: 'Pág. 5 (etiquetada «N/V» en el original: desliz documentado) — el pipeline con x^{3/2} y Γ(5/2).' },
  ],
  hints: [
    {
      id: 'h29-1',
      kind: 'reconocimiento',
      title: 'Qué significa «revisitado» — y qué cambia con el espejo ±1',
      text: 'La pregunta de entrada: si el gas de Bose ya se estudió (19, 25), ¿qué aporta esta nota? Respuesta: la RECONSTRUCCIÓN cuántica — la caja, el conteo, el DOS — con el denominador $-1$ donde Fermi tenía $+1$. Ver la simetría como interruptor es el objetivo de la nota entera.',
      application: {
        steps: [
          { title: 'Inventario de lo ya sabido', text: 'Las sumas barradas de la 19, la $\\Xi^{BE}$ (serie geométrica) de la 18/23, las $\\langle n_k\\rangle=\\frac1{e^{\\beta(\\varepsilon_k-\\mu)}-1}$ de la 25 — el gas de Bose DISCRETO ya existe en el curso.' },
          { title: 'Lo nuevo de la 29', text: 'El gas como CAJA CUÁNTICA de partículas masivas: $k=\\frac{2\\pi}Ln$, conteo $\\sum_{\\vec n}\\to\\frac V{(2\\pi)^3}\\int d^3k$, DOS con $g_s=1$ — la plataforma CONTINUA que las Notas 30–31 necesitan para integrar.' },
          { title: 'El interruptor', text: 'Todo lo demás es la Nota 26 con $+1\\to-1$: el mismo conteo, el mismo $\\varepsilon^{1/2}$, otra estadística. Las diferencias estructurales ($\\mu\\le0$, la acumulación en el estado fundamental) solo aparecerán cuando $z\\to1$ — la Nota 30.' },
        ],
      },
    },
    {
      id: 'h29-2',
      kind: 'planteamiento',
      title: 'La convención de la caja: 2πn/L y la esfera completa',
      text: 'El paso suma$\\to$integral de la pág. 1 usa la esfera COMPLETA en $\\vec k$ — a diferencia del octante de las Notas 13p/22/24. Entender por qué ambas convenciones cuentan lo mismo evita el factor 8 que arruina cualquier examen.',
      application: {
        steps: [
          { title: 'Condiciones periódicas', text: 'Con contorno periódico, $k=\\frac{2\\pi}Ln$ con $n$ entero POSITIVO O NEGATIVO: los estados llenan todas las direcciones de $\\vec k$ — la esfera completa, $\\frac{4\\pi V}{(2\\pi)^3}\\int k^2dk$.' },
          { title: 'La convención hermana', text: 'Con paredes duras (la de 13p y la de Schwartz en la 30p), $k=\\frac\\pi Ln$ con $n\\ge1$ SOLO en el octante positivo: $\\frac18\\int 4\\pi n^2dn$. El número de estados por unidad de volumen de $\\vec k$ resulta el mismo: $\\frac V{(2\\pi)^3}$ — caja de lado $2L$ contra caja de lado $L$.' },
          { title: 'La regla práctica', text: 'Elige UNA convención y sosténla hasta el final; si mezclas (integral de esfera completa con DOS de octante, o viceversa), el error es un factor 8. El profesor usa aquí la de la 26: esfera completa, $2\\pi/L$.' },
        ],
      },
    },
    {
      id: 'h29-3',
      kind: 'tecnica',
      title: 'El DOS con g_s=1: el cambio de variable k→ε',
      text: 'La derivación de la pág. 2 es un cambio de variable con higiene: de $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$ sale la relación $k\\,dk$ y el DOS cae en una línea. Es el mismo cálculo de la Nota 26 con un factor menos.',
      application: {
        steps: [
          { title: 'Deriva la relación k·dk', text: 'De $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$: $d\\varepsilon=\\frac{\\hbar^2}m k\\,dk$, así que $k\\,dk=\\frac m{\\hbar^2}d\\varepsilon$ y $k=\\sqrt{\\frac{2m\\varepsilon}{\\hbar^2}}$ (el original arrastra un ħ sin cuadrado: desliz que no se propaga).' },
          { title: 'Sustituye en el conteo', text: '$\\frac{4\\pi V}{(2\\pi)^3}\\int k^2dk=\\frac V{2\\pi^2}\\int k\\,(k\\,dk)=\\frac V{2\\pi^2}\\int\\frac m{\\hbar^2}\\sqrt{\\frac{2m\\varepsilon}{\\hbar^2}}d\\varepsilon$ — todo el cambio es multiplicar por $\\frac m{\\hbar^2}$ y evaluar $k$ en $\\varepsilon$.' },
          { title: 'Reconoce y compara', text: '$g(\\varepsilon)=\\frac V{2\\pi^2}\\frac m{\\hbar^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{1/2}\\varepsilon^{1/2}=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$ — exactamente la MITAD del DOS electrónico de la Nota 26: sin el $g_s=2$ del espín ½.' },
        ],
      },
    },
    {
      id: 'h29-4',
      kind: 'tecnica',
      title: 'La integración por partes de pV',
      text: 'El paso comprimido en una frase («integrating by parts we obtain») es el corazón técnico de la pág. 3 — y una de las piezas más pedibles del bloque. La clave: la primitiva de $\\varepsilon^{1/2}$ es $\\frac23\\varepsilon^{3/2}$, y la derivada del $\\ln$ regenera la distribución BE.',
      application: {
        steps: [
          { title: 'Prepara las piezas', text: '$\\int g\\,\\ln(1-ze^{-\\beta\\varepsilon})d\\varepsilon$ con $u=\\ln(1-ze^{-\\beta\\varepsilon})$ y $dv=g\\,d\\varepsilon$, de primitiva $G(\\varepsilon)=\\frac23\\cdot\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{3/2}=\\frac23\\varepsilon\\,g(\\varepsilon)$.' },
          { title: 'Mata los bordes', text: 'En $\\varepsilon\\to\\infty$: $\\ln(1-ze^{-\\beta\\varepsilon})\\to\\ln 1=0$ (vale $z<1$). En $\\varepsilon=0$: $G(0)=0$. Los términos de borde se van solos — la integración por partes queda limpia.' },
          { title: 'Deriva el ln y reconoce', text: '$\\frac{d}{d\\varepsilon}\\ln(1-ze^{-\\beta\\varepsilon})=\\frac{\\beta z e^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}$, así que $pV=\\int G\\,\\frac{ze^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}d\\varepsilon=\\frac23\\int\\varepsilon\\,g(\\varepsilon)\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}d\\varepsilon=\\frac23U$ — el underbrace «E» del recuadro.' },
        ],
      },
    },
    {
      id: 'h29-5',
      kind: 'tecnica',
      title: 'La pareja de cambios x=βε, u²=x y las Γ de los coeficientes',
      text: 'Los coeficientes $\\frac1{2\\sqrt2}$ y $\\frac1{4\\sqrt2}$ de las series no son magia: son $\\frac1{2^{3/2}}$ y $\\frac1{2^{5/2}}$, y salen del cambio $U=mx$ en $\\int x^s e^{-mx}dx$. El truco gaussiano de la Nota 13, ahora como máquina de series.',
      application: {
        steps: [
          { title: 'Cambia x=βε', text: '$\\int_0^\\infty d\\varepsilon\\,\\varepsilon^{1/2}f(\\beta\\varepsilon)\\to\\beta^{-3/2}\\int_0^\\infty x^{1/2}f(x)dx$ — la potencia de $\\beta$ es SIEMPRE $s+1$ (aquí $\\frac12+1=\\frac32$; para la energía, $\\frac32+1=\\frac52$).' },
          { title: 'La Gaussiana', text: 'Con $u^2=x$ la $e^{-x}$ se vuelve $e^{-u^2}$ — «we can handle the integration» — y $\\int_0^\\infty x^s e^{-x}dx=\\Gamma(s+1)$ por definición: $\\Gamma(3/2)=\\frac{\\sqrt\\pi}2$ (N/V) y $\\Gamma(5/2)=\\frac{3\\sqrt\\pi}4$ (E/V).' },
          { title: 'El término m-ésimo', text: '$\\int_0^\\infty x^s e^{-mx}dx=\\frac{\\Gamma(s+1)}{m^{s+1}}$ (cambio $U=mx$): el segundo término de la serie de N/V vale $\\frac{\\Gamma(3/2)}{2^{3/2}}$ y el de E/V $\\frac{\\Gamma(5/2)}{2^{5/2}}$ — de ahí $\\frac z{2\\sqrt2}$ y $\\frac z{4\\sqrt2}$ (el prefactor $\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\Gamma(3/2)\\beta^{-3/2}$ es exactamente $\\frac1{\\lambda^3}$).' },
        ],
      },
    },
    {
      id: 'h29-6',
      kind: 'interpretacion',
      title: 'λ³N/V: partículas por volumen térmico',
      text: 'La combinación $\\frac NV\\lambda^3$ que aparece en todas las series es EL criterio de cuantización del gas: cuántas partículas caben en el volumen que barre la longitud de onda térmica. Leerla así convierte la matemática en física.',
      application: {
        steps: [
          { title: 'Qué es λ', text: '$\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$ es la longitud de onda de Broglie evaluada a la energía térmica: la huella cuántica de cada partícula a temperatura $T$. Al subir $T$, $\\lambda$ se encoge.' },
          { title: 'Qué cuenta λ³N/V', text: 'El número de partículas por volumen térmico: si $\\frac NV\\lambda^3\\ll1$ las huellas no se tocan — régimen clásico, la serie en $z$ converge rápido y $z\\ll1$. Si $\\frac NV\\lambda^3\\gtrsim1$ las huellas se solapan — régimen cuántico, y $z$ se acerca a 1.' },
          { title: 'Hacia dónde apunta', text: 'La Nota 30 llevará este criterio a su forma exacta: la condensación ocurre cuando $\\frac NV\\lambda^3$ alcanza a $g_{3/2}(1)=\\zeta(3/2)=2{.}612$ — el gas ya no cabe en los estados excitados. Esta nota monta la mitad clásica de esa historia.' },
        ],
      },
    },
    {
      id: 'h29-7',
      kind: 'interpretacion',
      title: 'z ∝ T^{−3/2}: por qué μ cae más rápido de lo que T sube',
      text: 'El argumento de la pág. 4 («$u\\to-\\infty$ faster than $\\beta\\to0$») es pura conservación del número de partículas. Entenderlo es entender por qué el gas se clasiciza solo al calentar — y se cuantiza solo al enfriar.',
      application: {
        steps: [
          { title: 'Fija N y baja la serie', text: 'Con $\\frac NV$ fija, la serie pide $\\frac z{\\lambda^3}\\approx$ constante. Como $\\lambda^3\\propto T^{-3/2}$, eso obliga a $z\\propto\\lambda^3\\propto T^{-3/2}$ — la fugacidad se apaga al calentar.' },
          { title: 'Tradúcelo a μ', text: '$z=e^{\\beta\\mu}$ con $z\\sim T^{-3/2}$ da $\\mu\\approx-\\frac32 k_BT\\ln T+\\text{ct}$: $\\mu\\to-\\infty$ como $T\\ln T$ — MÁS rápido que $k_BT\\to0$: por eso el producto $\\beta\\mu$ diverge hacia abajo y el gas se comporta como Maxwell-Boltzmann ($e^{\\beta\\mu}$ diminuto).' },
          { title: 'El lado inverso', text: 'Al enfriar a densidad fija, $z$ sube monótonamente hacia su techo $z=1$ ($\\mu\\to0$): la frontera donde el gas clásico se agota y la Nota 30 abre el régimen degenerado — el interruptor de todo el bloque Bose.' },
        ],
      },
    },
    {
      id: 'h29-8',
      kind: 'verificacion',
      title: 'El z líder ausente: encuentra el desliz del original',
      text: 'La pág. 4 escribe la serie SIN el $z$ líder — un desliz del propio manuscrito, verificado contra el PDF. Detectarlo con una prueba de límite es el mejor ejercicio de higiene física que esta nota ofrece (y el profesor lo corrige implícitamente en la pág. 1 de la Nota 30).',
      application: {
        steps: [
          { title: 'Aplica el límite z→0', text: 'Si $\\frac NV=\\frac1{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ fuera correcta, a $z\\to0$ (potencial químico muy negativo: CERO partículas) quedaría $\\frac NV=\\frac1{\\lambda^3}\\neq0$ — un gas sin partículas con densidad finita: absurdo.' },
          { title: 'Restaura el líder', text: 'Con el $z$ líder, $\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$, el límite $z\\to0$ vacía el gas correctamente — y además toda la serie es consistente con la expansión geométrica del paso anterior (el término clásico ES $z e^{-\\beta\\varepsilon}$).' },
          { title: 'Aprende la costumbre', text: 'Verificar fórmulas nuevas contra casos límite (cero partículas, cero temperatura, campo nulo) es el hábito que atrapa la mayoría de los deslices — los del profesor incluidos: el z líder, la etiqueta N/V de la pág. 5 y el ħ de la pág. 2 se detectan así. Los deslices NO se propagan: los resultados finales siempre salen bien.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e29-1', q: 'Deduzca la densidad de estados del gas de Bose $g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$ desde la cuantización $k=\\frac{2\\pi}Ln$ y el paso $\\sum_{\\vec n}\\approx\\frac V{(2\\pi)^3}\\int d^3k$ (págs. 1–2), y explíquela como el DOS de la Nota 26 sin el factor $g_s=2$.', hintIndex: 2 },
    { id: 'e29-2', q: 'Partiendo de $pV=-\\frac1\\beta\\int d\\varepsilon\\,g(\\varepsilon)\\ln(1-ze^{-\\beta\\varepsilon})$, complete la integración por partes de la pág. 3 (términos de borde incluidos) y demuestre la ecuación de estado $pV=\\frac23E$ del gas ideal de bosones.', hintIndex: 3 },
    { id: 'e29-3', q: 'Construya la serie de alta temperatura de $\\frac NV$ usando la expansión geométrica del denominador y los cambios de variable $x=\\beta\\varepsilon$, $u^2=x$ (pág. 4), obtenga $\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ y explique por qué el $z$ líder es obligatorio (identificando el desliz del original).', hintIndex: 4 },
    { id: 'e29-4', q: 'Demuestre que a densidad fija la fugacidad obedece $z\\propto T^{-3/2}$ a alta temperatura, y discuta por qué $\\mu(T)$ debe caer más rápido de lo que $T$ crece para conservar el número de partículas.', hintIndex: 6 },
    { id: 'e29-5', q: 'Escriba las dos series de alta temperatura ($\\frac NV$ y $\\frac EV$) y complete la eliminación de $z$ que la pág. 5 dejó cortada en «=», llegando a $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$ — el resultado que la Nota 30 pág. 2 recuadra (el empalme 29→30).', hintIndex: 7 },
  ],
  commonMistakes: [
    'Escribir el denominador con $+1$ (Fermi-Dirac) por inercia del bloque anterior: el gas de Bose lleva $z^{-1}e^{\\beta\\varepsilon}-1$ — el interruptor $\\pm1$ ES la física de esta nota, y arruina cualquier integral si se equivoca.',
    'Arrastrar el $g_s=2$ de la Nota 26: el bosón masivo del curso se cuenta con $g_s=1$ (una sola orientación de espín) — el DOS queda exactamente a la mitad del electrónico.',
    'Reproducir de memoria la serie sin el $z$ líder: el original de la pág. 4 lo omite (desliz verificado contra el PDF) — sin el líder, el límite $z\\to0$ dejaría partículas en un gas vacío. La Nota 30 pág. 1 la escribe bien.',
    'Aceptar la etiqueta «N/V» de la pág. 5 sobre la integral con integrando $\\varepsilon^{3/2}$: esa es la densidad de ENERGÍA $\\frac EV$ — el tachón del manuscrito («ε ε^{1/2}») registra la re-etiquetación en vivo.',
    'Mezclar las convenciones de caja: la integral de la esfera completa ($\\frac{2\\pi}Ln$, la de esta nota) con el conteo del octante ($\\frac\\pi Ln$, la de 13p/22/24) introduce un factor 8 — elegir una y verificar el DOS final.',
    'Olvidar desde el arranque que $z\\le1$ ($\\mu\\le0$): la convergencia de la serie geométrica y la positividad de la ocupación lo exigen — es la condición que la Nota 30 convertirá en la puerta de la condensación.',
  ],
  prerequisites: ['sm-26', 'sm-25', 'sm-23'],
}
