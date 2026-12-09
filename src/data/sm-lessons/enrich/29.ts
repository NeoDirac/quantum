// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 29 «The Idel Bose Gas Revisited» (Lote 3)
// ══════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/29.ts, sm-29) en index.ts cuando la
// ola registre su enriquecimiento: añade objetivos, ejemplos resueltos de
// primera clase, ejercicios con solución diferida, aplicaciones, síntesis y
// metadatos. La ficha base ya trae viñeta, montaje, derivación guiada,
// resultados clave, escalera de pistas, preguntas de examen y errores comunes
// — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 29 del
// profesor (clase del 15-5-2025, 5 págs. — con el «11» circulado junto a la
// fecha, contador propio sin resolver), analizada en notes/NOTA_29.md y
// transcrita en transcripts/TRANS-L3-N29.md. Los TRES ejemplos completan las
// cadenas que el propio profesor dejó comprimidas en el pizarrón (el DOS de
// las págs. 1–2 «When we rupresent the summation over mergy stater», la
// integración por partes de la pág. 3 «integrating by parts we obtain» y la
// serie de alta T de la pág. 4); los cuatro ejercicios siguen los «ejercicios
// representativos a preparar» de DIDACTIC_ORIENTATION.md §F de la Nota 29
// (la reconstrucción de la pág. 5 re-etiquetada, el argón a 300 K, el empalme
// 29→30 hasta el virial — citando la errata documentada «U=32PV» del material
// de práctica del bloque, jamás replicada) — nada se inventa fuera de esas
// fuentes. Deslices del original (z líder ausente pág. 4, etiqueta «N/V» pág.
// 5, ħ sin cuadrado pág. 2): documentados, NO propagados.
// ══════════════════════════════════════════════════════════════════════════

import type { SmLessonEnrichment } from '../types'

export const ENRICH_29: SmLessonEnrichment = {
  objectives: [
    'Reconstruir el conteo de estados del gas de Bose con la caja cuántica de la Nota 26 — la cuantización $k=\\frac{2\\pi}Ln$, el paso $\\sum_{\\vec n}\\to\\frac V{(2\\pi)^3}\\int d^3k$ y el cambio $k\\to\\varepsilon$ — hasta el DOS $g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$ con $g_s=1$, identificándolo como la MITAD del DOS electrónico.',
    'Escribir las tres fórmulas maestras del gas de Bose — $\\bar N=\\int g\\,n_{BE}\\,d\\varepsilon$, $U=\\int\\varepsilon\\,g\\,n_{BE}\\,d\\varepsilon$ y $pV=-\\frac1\\beta\\int g\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)d\\varepsilon$ — reconociendo en la de la presión la forma gran canónica de la Nota 23.',
    'Ejecutar completa la integración por partes de la pág. 3 (la primitiva $G=\\frac23\\varepsilon g$, la muerte de los términos de borde, la derivada del $\\ln$ que regenera la distribución BE) hasta el recuadro $pV=\\frac23E$ «Equation of state for a Boson ideal gas».',
    'Desarrollar el régimen de alta temperatura: la serie geométrica del denominador, los cambios de variable $x=\\beta\\varepsilon$ y $u^2=x$, y la pareja $\\Gamma(3/2)=\\frac{\\sqrt\\pi}2$, $\\Gamma(5/2)=\\frac{3\\sqrt\\pi}4$ que genera los coeficientes $\\frac1{2\\sqrt2}$ y $\\frac1{4\\sqrt2}$ de las series.',
    'Deducir el apagado $z\\propto T^{-3/2}$ a densidad fija y leer $\\frac NV\\lambda^3$ como partículas por volumen térmico — el criterio de cuantización que la Nota 30 convertirá en el número $\\zeta(3/2)=2{.}612$.',
    'Cazar con pruebas de límite los tres deslices documentados del original (el $z$ líder ausente de la pág. 4, la etiqueta «N/V» de la pág. 5, el $\\hbar$ sin cuadrado de la pág. 2): la higiene de verificar cada fórmula nueva contra sus casos límite.',
  ],

  examples: [
    {
      id: 'ex29-1',
      title: 'El DOS del gas de Bose: de la caja al cambio k→ε',
      source: 'professor',
      statement:
        'El desarrollo comprimido de las págs. 1–2 de la nota: desde la cuantización de la caja periódica $\\vec k=\\frac{2\\pi}L\\vec n$ y el paso al continuo $\\sum_{\\vec n}\\approx\\frac V{(2\\pi)^3}\\int d^3\\vec k$, deduzca la densidad de estados del gas de Bose con $g_s=1$,\n$$g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$$\ny verifique que es exactamente la MITAD del DOS electrónico de la Nota 26 (¿de dónde sale el factor 2?). Cace de paso el desliz $\\hbar$ sin cuadrado de la pág. 2 («When we rupresent [sic] the summation over mergy [sic] stater [sic]» — grafías del original).',
      solution: [
        '**El conteo de la caja.** Con contorno periódico los números cuánticos son enteros positivos O negativos: $k_i=\\frac{2\\pi}Ln_i$, y cada tripleta $\\vec n$ vale un estado. El paso al continuo de la pág. 1 convierte la suma en la esfera COMPLETA de $\\vec k$ (la convención de la Nota 26 — la hermana $\\frac\\pi Ln$ de las Notas 13p/22/24 cuenta los mismos estados: caja periódica de lado $2L$ contra caja de paredes de lado $L$):\n$$\\sum_{\\vec n}\\approx\\int d^3\\vec n=\\frac V{(2\\pi)^3}\\int d^3\\vec k=\\frac{4\\pi V}{(2\\pi)^3}\\int dk\\,k^2$$\n— una celda de tamaño 1 del retículo de $\\vec n$ por estado, acumuladas todas por la integral esférica.',
        '**El cambio de variable k→ε.** De $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$ sale $d\\varepsilon=\\frac{\\hbar^2}m k\\,dk$, es decir $k\\,dk=\\frac m{\\hbar^2}d\\varepsilon$ (la transcripción arrastra un $\\hbar$ sin cuadrado — desliz documentado que NO se propaga: el DOS final del original está bien), y la $k$ que sobra se evalúa como $k=\\sqrt{\\frac{2m\\varepsilon}{\\hbar^2}}$. Sustituyendo el par $k\\,(k\\,dk)$ en el conteo:\n$$\\frac{4\\pi V}{(2\\pi)^3}\\int dk\\,k^2=\\frac V{2\\pi^2}\\int d\\varepsilon\\;\\frac m{\\hbar^2}\\sqrt{\\frac{2m\\varepsilon}{\\hbar^2}}$$\n— todo el cambio es multiplicar por $\\frac m{\\hbar^2}$ y evaluar la $k$ restante en $\\varepsilon$.',
        '**El ensamblaje del DOS.** El integrando se recoge como $g(\\varepsilon)=\\frac V{2\\pi^2}\\frac m{\\hbar^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{1/2}\\varepsilon^{1/2}$. El prefactor se simplifica con la cuenta de potencias $\\frac m{\\hbar^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{1/2}=\\frac{\\sqrt2\\,m^{3/2}}{\\hbar^3}=\\frac12\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$, y queda\n$$g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$$\n— el resultado de la pág. 2: el mismo techo de la caja de la Nota 26 sin la degeneración de espín.',
        '**El factor 2 contra la Nota 26.** El DOS electrónico (con su $g_s=2$ del espín $\\frac12$) vale por unidad de volumen $\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$; el de Bose por unidad de volumen vale $\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}=\\frac{\\sqrt2\\,m^{3/2}}{2\\pi^2\\hbar^3}$: exactamente la MITAD. El bosón masivo del curso — el átomo que la Nota 30 condensará — se cuenta con UNA sola orientación de espín, $g_s=1$. La nota no lo comenta: la tabla comparativa de degeneraciones Fermi/Bose es el cierre que la orientación didáctica pide explicitar.',
      ],
      result: 'g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}\\qquad\\left(g_s=1\\right)',
    },
    {
      id: 'ex29-2',
      title: 'La integración por partes: el recuadro pV = (2/3)E',
      source: 'professor',
      statement:
        'El paso elegante que la pág. 3 comprime en una frase — «Since $g(\\varepsilon)\\cong\\varepsilon^{1/2}$, integrating by parts we obtain» —: partiendo de la fórmula maestra de la presión, $pV=-\\frac1\\beta\\int_0^\\infty d\\varepsilon\\;g(\\varepsilon)\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)$, complete la integración por partes CON sus términos de borde y demuestre la ecuación de estado recuadrada $pV=\\frac23E$ — «Equation of state for a Boson ideal gas», con el underbrace del profesor señalando el corchete que es $E$.',
      solution: [
        '**Las piezas de la integración por partes.** En $\\int_0^\\infty g\\,\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)d\\varepsilon$ se toma $u=\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)$ y $dv=g\\,d\\varepsilon$. La primitiva de $g$ sale en una línea: como $g(\\varepsilon)=C\\varepsilon^{1/2}$ con $C=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$, se tiene $\\int g\\,d\\varepsilon=\\frac23C\\varepsilon^{3/2}=\\frac23\\,\\varepsilon\\,g(\\varepsilon)\\equiv G(\\varepsilon)$ — la primitiva es $\\frac23$ veces energía-por-DOS.',
        '**Los bordes mueren solos.** En $\\varepsilon\\to\\infty$: $ze^{-\\beta\\varepsilon}\\to0$ (vale $z<1$) y $\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)\\to\\ln1=0$ — el borde superior se anula porque el logaritmo se apaga. En $\\varepsilon=0$: $G(0)=\\frac23\\cdot0\\cdot g(0)=0$ — el inferior se anula porque la primitiva muere con $\\varepsilon^{3/2}$. La integración por partes queda limpia de bordes: este es el paso que la frase comprimida del profesor omite.',
        '**La derivada del ln regenera la distribución.** $\\frac d{d\\varepsilon}\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)=\\frac{\\beta z e^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}$ — y ese cociente ES la distribución BE re-escrita: $\\frac{ze^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}=\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}$ (multiplicar numerador y denominador por $e^{\\beta\\varepsilon}$). Entonces\n$$pV=-\\frac1\\beta\\int g\\,\\ln\\left(1-ze^{-\\beta\\varepsilon}\\right)d\\varepsilon=\\frac1\\beta\\int G\\,\\frac{\\beta z e^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}d\\varepsilon=\\frac23\\int d\\varepsilon\\;\\varepsilon\\,g(\\varepsilon)\\,\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}$$\n— el corchete con el underbrace «E» del recuadro.',
        '**El reconocimiento y la familia de ecuaciones de estado.** La última integral es exactamente $U=\\int\\varepsilon\\,g\\,n_{BE}\\,d\\varepsilon$ (fórmula maestra de las págs. 2–3), así que $pV=\\frac23U=\\frac23E$ — el recuadro de la pág. 3. El $\\frac23$ no es de Bose: es de la NO relatividad ($\\varepsilon\\propto k^2$). El gas clásico del curso lo cumple, y el gas de Fermi también (Notas 26–27: $PV=\\frac25N\\varepsilon_F=\\frac23E$ vía $\\bar E=\\frac35N\\varepsilon_F$); la excepción es el fotón de la Nota 22 con $pV=\\frac13E$ ($\\varepsilon\\propto k$): la misma integración por partes con otro exponente de dispersión.',
      ],
      result: 'pV=\\frac23E\\qquad\\text{(equation of state for a Boson ideal gas)}',
    },
    {
      id: 'ex29-3',
      title: 'La serie de alta temperatura y la pareja de Γ',
      source: 'professor',
      statement:
        'El régimen de la pág. 4 — «High Temperature Behavior of an Ideal Bosu Gas» (grafía del original): con $z\\ll1$, desarrolle completo el conteo de partículas: la expansión geométrica del denominador de $n_{BE}$, los cambios de variable $x=\\beta\\varepsilon$ y $u^2=x$ («we transform $e^{-x}$ into $e^{-u^2}$ and we can handle the integration»), y la pareja de Γ que genera los coeficientes, hasta\n$$\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$$\nVerifique que el prefactor ES $\\lambda^{-3}$ y use el límite $z\\to0$ para explicar por qué el $z$ líder es obligatorio (el original de la pág. 4 lo omite: desliz documentado contra el PDF; la Nota 30 pág. 1 lo escribe bien).',
      solution: [
        '**La expansión del denominador.** En el régimen $z\\ll1$ el argumento $ze^{-\\beta\\varepsilon}<z\\ll1$ autoriza la serie geométrica (la que la propia pág. 4 re-cita, $\\sum_ix^i=\\frac1{1-x}$):\n$$\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}=\\frac{ze^{-\\beta\\varepsilon}}{1-ze^{-\\beta\\varepsilon}}=ze^{-\\beta\\varepsilon}\\left(1+ze^{-\\beta\\varepsilon}+z^2e^{-2\\beta\\varepsilon}+\\cdots\\right)$$\n— el término clásico de Maxwell-Boltzmann ($ze^{-\\beta\\varepsilon}$) más una corrección Bose en cada potencia de $z$.',
        '**El cambio x=βε y el patrón de los términos.** Con $\\bar N=\\int g\\,n_{BE}\\,d\\varepsilon$, $g(\\varepsilon)=C\\varepsilon^{1/2}$ y $x=\\beta\\varepsilon$ ($d\\varepsilon=\\frac{dx}\\beta$):\n$$\\frac{\\bar N}V=C\\,\\beta^{-3/2}\\int_0^\\infty dx\\;x^{1/2}\\left(ze^{-x}+z^2e^{-2x}+\\cdots\\right)$$\nCada término es del patrón $\\int_0^\\infty x^se^{-mx}dx$, que se resuelve con el cambio $U=mx$ ($dU=m\\,dx$): vale $\\frac{\\Gamma(s+1)}{m^{s+1}}$ — con $u^2=x$ la $e^{-x}$ se vuelve gaussiana y «we can handle the integration» (la integral ES la definición de Γ de la Nota 13pp, y el cambio aporta $\\frac1{m^{s+1}}$).',
        '**Los dos primeros coeficientes.** Con $s=\\frac12$: el primer término ($m=1$) vale $\\Gamma\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}2$ y el segundo ($m=2$) vale $\\frac{\\Gamma(3/2)}{2^{3/2}}$ — de ahí el $\\frac1{2\\sqrt2}$ del paréntesis: es $\\frac1{2^{3/2}}$, primer peldaño de la escalera $\\frac1{m^{3/2}}$ que continuará con $\\frac1{2^{5/2}}=\\frac1{4\\sqrt2}$ en la densidad de energía.',
        '**El prefactor es λ^{-3}.** El producto de constantes $C\\,\\beta^{-3/2}\\,z\\,\\Gamma\\left(\\frac32\\right)=V\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}(k_BT)^{3/2}\\,z\\,\\frac{\\sqrt\\pi}{8\\pi^2}$ se reagrupa con la única cuenta necesaria: $\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}=(4\\pi)^{3/2}\\left(\\frac m{2\\pi\\hbar^2}\\right)^{3/2}$ y $(4\\pi)^{3/2}\\cdot\\frac{\\sqrt\\pi}{8\\pi^2}=\\frac{8\\pi^{3/2}\\sqrt\\pi}{8\\pi^2}=1$, así que el prefactor queda $V\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}z=\\frac{Vz}{\\lambda^3}$ — y juntando todo:\n$$\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$$\n— la forma física, con el $z$ LÍDER.',
        '**Por qué el z líder es obligatorio.** Prueba de límite: si la serie fuera $\\frac NV=\\frac1{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ (como el original escribe en la pág. 4 — desliz verificado contra el PDF), el límite $z\\to0$ (potencial químico muy negativo: cero partículas) dejaría $\\frac NV=\\frac1{\\lambda^3}\\neq0$ — un gas vacío con densidad finita: absurdo. Con el líder, $z\\to0$ vacía el gas correctamente; y el propio argumento de la pág. 4 («So $\\frac z{\\lambda^3}$ tends to a constant») lo presupone. La Nota 30 pág. 1 la escribe bien.',
      ],
      result: '\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)\\qquad\\left(\\frac1{2\\sqrt2}=\\frac1{2^{3/2}}\\right)',
    },
  ],

  exercises: [
    {
      id: 'ej29-1',
      title: 'El interruptor ±1 y la regla λ³N/V',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La nota abre el bloque Bose como espejo del Fermi.\n(a) Enumere qué se recicla tal cual de la Nota 26 y qué cambia exactamente.\n(b) ¿Por qué el gas de Bose vive con $\\mu\\le0$ mientras el de Fermi tiene $\\mu=\\varepsilon_F>0$ profundo?\n(c) Lea $\\frac NV\\lambda^3$ en palabras físicas y diga qué régimen marca cada extremo.',
      hint: 'Mira el denominador de $n_{BE}$ cuando ε→0: ¿qué exigencia impone? Y para λ: ¿cuánto mide la huella cuántica frente a la separación entre partículas?',
      solution: [
        '**(a) Lo reciclado y lo cambiado.** Se recicla la caja ($k=\\frac{2\\pi}Ln$), el conteo $\\sum_{\\vec n}\\to\\frac V{(2\\pi)^3}\\int d^3k$, la estructura $\\varepsilon^{1/2}$ del DOS y las tres fórmulas maestras. Cambian DOS cosas: el denominador $z^{-1}e^{\\beta\\varepsilon}-1$ (el $-1$ de Bose contra el $+1$ de Fermi — el interruptor que ES la estadística) y el factor de degeneración $g_s=1$ contra $g_s=2$ (el DOS queda a la mitad). Todo lo demás es la Nota 26 vuelta a escribir.',
        '**(b) El techo de μ.** En Bose, la ocupación $\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}$ debe ser positiva para TODA $\\varepsilon\\ge0$; en el límite $\\varepsilon\\to0^+$ el denominador tiende a $z^{-1}-1$, que solo es positivo si $z\\le1$, es decir $\\mu\\le0$: el potencial químico cuelga por debajo del suelo del espectro — la condición estructural que la Nota 30 convertirá en la puerta de la condensación. En Fermi no hay tal techo: el $+1$ mantiene la ocupación $\\le1$ pase lo que pase con μ, y a baja T $\\mu=\\varepsilon_F$ es positivo y profundo (el mar de Fermi de la Nota 26). El interruptor $\\pm1$ decide hasta dónde puede subir μ.',
        '**(c) Partículas por volumen térmico.** $\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$ es la longitud de onda de Broglie evaluada a la energía térmica: la huella cuántica de cada partícula a temperatura $T$. $\\frac NV\\lambda^3$ cuenta cuántas partículas comparten cada volumen térmico $\\lambda^3$. Si $\\frac NV\\lambda^3\\ll1$: las huellas no se tocan — régimen clásico, la serie en $z$ converge rápido y $z\\ll1$. Si $\\frac NV\\lambda^3\\gtrsim1$: las huellas se solapan — régimen cuántico, $z$ sube hacia 1, y la condensación llega exactamente cuando $\\frac NV\\lambda^3$ alcanza a $\\zeta(3/2)=2{.}612$ (la Nota 30: la cara exacta de este criterio).',
      ],
    },
    {
      id: 'ej29-2',
      title: 'La densidad de energía de la pág. 5 (re-etiquetada)',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La pág. 5 repite el pipeline de alta T con el integrando de ENERGÍA — la nota la etiqueta «N/V» en vivo y el tachón «ε ε^{1/2}» registra la re-etiquetación (desliz documentado: la integral es la de $\\frac EV$). Reconstrúyela: partiendo de $U=\\int d\\varepsilon\\;\\varepsilon\\,g(\\varepsilon)\\,n_{BE}(\\varepsilon)$ con la expansión de $n_{BE}$ en $z\\ll1$, llegue a\n$$\\frac EV=\\frac{3z}{2\\lambda^3\\beta}\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)$$\ny muestre de dónde salen el $\\frac32$ y el $\\frac1{4\\sqrt2}$.',
      hint: 'El mismo pipeline del ejemplo 3 con $x^{3/2}$: la potencia de $\\beta$ es SIEMPRE $s+1$, y $\\Gamma(5/2)=\\frac32\\Gamma(3/2)$.',
      solution: [
        '**El integrando y el cambio x=βε.** El integrando de energía es $\\varepsilon\\cdot C\\varepsilon^{1/2}=C\\varepsilon^{3/2}$. Con la expansión geométrica de $n_{BE}$ y $x=\\beta\\varepsilon$ ($d\\varepsilon=\\frac{dx}\\beta$):\n$$\\frac EV=C\\,\\beta^{-5/2}\\int_0^\\infty dx\\;x^{3/2}\\left(ze^{-x}+z^2e^{-2x}+\\cdots\\right)$$\n— la potencia de $\\beta$ es $s+1$ con $s=\\frac32$: $\\frac52$, una más que en el conteo de partículas.',
        '**Las Γ del pipeline.** El primer término ($m=1$) vale $\\Gamma\\left(\\frac52\\right)=\\frac{3\\sqrt\\pi}4$ (la escalera de la Nota 13pp: $\\Gamma(5/2)=\\frac32\\Gamma(3/2)$); el segundo ($m=2$) vale $\\frac{\\Gamma(5/2)}{2^{5/2}}$ — el cambio $U=mx$ aporta $\\frac1{m^{s+1}}$ con $s+1=\\frac52$: de ahí el $\\frac1{2^{5/2}}=\\frac1{4\\sqrt2}$ del paréntesis.',
        '**El prefactor y el cierre.** $C\\,\\beta^{-5/2}\\,z\\,\\Gamma\\left(\\frac52\\right)=\\frac32\\cdot\\frac1\\beta\\cdot\\left[C\\,\\beta^{-3/2}\\,z\\,\\Gamma\\left(\\frac32\\right)\\right]=\\frac32\\,k_BT\\,\\frac z{\\lambda^3}$ — usando que el corchete es exactamente el prefactor del ejemplo anterior ($=\\frac z{\\lambda^3}$). Juntando:\n$$\\frac EV=\\frac{3z}{2\\lambda^3\\beta}\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)$$\nEl término líder es la equipartición clásica $\\frac32Nk_BT$ (el $\\frac32$ de las tres dimensiones cuadráticas); las correcciones Bose vienen en potencias de $z$, y el $\\frac1{4\\sqrt2}$ es el segundo peldaño de la MISMA escalera $\\frac1{2^{3/2}},\\frac1{2^{5/2}},\\dots$ que el $\\frac1{2\\sqrt2}$ del conteo.',
      ],
    },
    {
      id: 'ej29-3',
      title: 'Argón a 300 K: ¿qué tan clásico es un gas noble?',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'La verificación numérica que la orientación de la nota encarga: para Ar a 300 K y 1 atm (m$\\approx$40 uma; $n=\\frac p{k_BT}$):\n(a) Estime $\\lambda$.\n(b) Calcule $\\frac NV\\lambda^3$.\n(c) Evalúe la corrección de Bose al virial, $-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV$, y concluya sobre la «bosonicidad» del argón ambiente.',
      hint: 'Con m$\\sim$40 uma, λ resulta una centésima de nanómetro; después solo hay que multiplicar $n\\lambda^3$.',
      solution: [
        '**(a) La longitud de onda térmica.** Con $m\\approx6{.}6\\times10^{-26}$ kg: $mk_BT=6{.}6\\times10^{-26}\\times4{.}1\\times10^{-21}\\approx2{.}7\\times10^{-46}$ y $2\\pi\\hbar^2\\approx7\\times10^{-68}$, así que $\\lambda^2=\\frac{2\\pi\\hbar^2}{mk_BT}\\approx2{.}6\\times10^{-22}$ y $\\lambda\\approx1{.}6\\times10^{-11}$ m — una centésima de nanómetro, unas veinte veces MENOR que el propio diámetro atómico ($\\sim0{.}3$ nm): a temperatura ambiente la huella cuántica del argón es diminuta.',
        '**(b) Partículas por volumen térmico.** $n=\\frac p{k_BT}=\\frac{1{.}0\\times10^5}{4{.}1\\times10^{-21}}\\approx2{.}4\\times10^{25}$ m$^{-3}$ (el número de Loschmidt a 300 K), y $n\\lambda^3=2{.}4\\times10^{25}\\times4{.}1\\times10^{-33}\\approx1{.}0\\times10^{-7}$: una partícula por cada diez millones de volúmenes térmicos — las huellas cuánticas están totalmente separadas.',
        '**(c) La corrección y la conclusión.** $\\frac{\\lambda^3}{4\\sqrt2}\\frac NV=\\frac{n\\lambda^3}{4\\sqrt2}\\approx\\frac{10^{-7}}{5{.}7}\\approx2\\times10^{-8}$: el argón obedece $PV=Nk_BT\\left(1-2\\times10^{-8}\\right)$ — la corrección Bose es una parte en cincuenta millones, inmedible: el gas noble a temperatura ambiente es clásico de libro. Para que $n\\lambda^3\\sim1$ hay que enfriar (λ crece como $T^{-1/2}$) y/o concentrar — exactamente el programa del bloque que la Nota 30 cierra con $T_c$ y el condensado de 1995.',
      ],
    },
    {
      id: 'ej29-4',
      title: 'El «=» cortado: completar la eliminación de z',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La pág. 5 de la nota termina CORTADA en un «=» suelto, con un tercio de hoja en blanco: la clase se quedó a mitad de la manipulación que eliminaba $z$ entre las series, y la Nota 30 pág. 2 la completa. Complétela aquí: partiendo de las DOS series corregidas (resultados clave de la Nota 29),\n$$\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)\\qquad\\qquad\\frac EV=\\frac{3z}{2\\lambda^3\\beta}\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)$$\nelimine $z$ y demuestre la primera corrección cuántica a la ecuación de estado del gas ideal,\n$$PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$$\n— la que el profesor recuadra con la frase «This represents a classical ideal gas plus the virial coefficient».',
      hint: 'Bautiza $a\\equiv\\lambda^3\\frac NV\\ll1$, invierte $z$ como serie ($z=a-\\frac{a^2}{2\\sqrt2}+\\cdots$) y multiplica los dos paréntesis conservando solo el primer orden en $a$.',
      solution: [
        '**Bautice el pequeño parámetro e invierta.** $a\\equiv\\lambda^3\\frac NV\\ll1$ (el régimen de alta temperatura de la Nota 29). La serie de número es $a=z\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)=z+\\frac{z^2}{2\\sqrt2}+\\cdots$ — un polinomio en $z$ al primer orden no trivial. Inversión por sustitución iterada: a primer orden $z=a$; sustituyendo DENTRO de la corrección, $z=a-\\frac{a^2}{2\\sqrt2}+\\cdots=a\\left(1-\\frac a{2\\sqrt2}+\\cdots\\right)$ — la forma que la Nota 30 pág. 2 escribe con «band [based] on the fact that $z\\ll1$, $\\lambda^3\\frac NV\\ll1$» (grafía del original).',
        '**Sustituya en la energía y combine.** En la densidad de energía: $\\frac z{\\lambda^3}=\\frac NV\\left(1-\\frac a{2\\sqrt2}+\\cdots\\right)$ y el paréntesis propio $\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)\\approx1+\\frac a{4\\sqrt2}$ (para la corrección basta $z\\approx a$). Multiplicando los dos paréntesis y conservando el primer orden en $a$:\n$$\\left(1-\\frac a{2^{3/2}}\\right)\\left(1+\\frac a{2^{5/2}}\\right)=1-a\\left(\\frac2{2^{5/2}}-\\frac1{2^{5/2}}\\right)=1-\\frac a{2^{5/2}}=1-\\frac a{4\\sqrt2}$$\nasí que $E=\\frac32Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$.',
        '**Cierre con la ecuación de estado.** Con $pV=\\frac23E$ (el recuadro de la pág. 3 de esta nota — la integración por partes del ejemplo 2):\n$$PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$$\nEl coeficiente es la combinación $-\\frac1{2^{3/2}}+\\frac1{2^{5/2}}=-\\frac1{2^{5/2}}$: NEGATIVA — los bosones presionan MENOS que el gas ideal, la tendencia a coincidir del $-1$ actúa como una atracción estadística (para Fermi sería positiva: el espejo de la Nota 27). Esta es la eliminación que quedó cortada en el «=»: el empalme 29→30 verificado.',
        '**La cadena en notación de examen.** El material de práctica del bloque (BEC Study Problems, P1 — el nivel Tong del curso) pide esta misma cadena con polilogaritmos: $\\ln\\Xi=\\frac V{\\lambda^3}g_{5/2}(z)$, $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$, $\\frac P{k_BT}=\\frac1{\\lambda^3}g_{5/2}(z)$ y $U=\\frac32PV$ (las $g_n$ son las de la Nota 30). Ese documento trae una errata tipográfica documentada: en su problema 1(a) imprime «U = 32PV» — la fracción $\\frac32$ perdió la barra al tipografiar (verificación visual contra el impreso); el resultado correcto es $U=\\frac32PV$, el inverso del $pV=\\frac23E$ de esta nota, y el propio documento lo escribe bien en sus problemas 3 y 10. Errata citada como documentada, jamás replicada: los resultados finales del material siempre son correctos.',
      ],
    },
  ],

  applications: [
    'La **familia de ecuaciones de estado**: $pV=\\frac23E$ vale para toda partícula masiva no relativista sin interacción — el gas clásico del curso, el gas de Fermi de las Notas 26–27 (vía $PV=\\frac25N\\varepsilon_F$ con $\\bar E=\\frac35N\\varepsilon_F$) y ahora el de Bose — mientras los fotones de la Nota 22 llevan $pV=\\frac13E$: la misma integración por partes con $\\varepsilon\\propto k^2$ contra $\\varepsilon\\propto k$, la firma de la relación de dispersión (la comparación que la orientación didáctica pide explicitar).',
    'La **regla de diseño de los gases cuánticos**: la condición $\\frac NV\\lambda^3\\gtrsim1$ obliga a longitudes de onda térmicas comparables a la separación entre partículas — temperaturas de nanokelvin en gases diluidos o densidades de líquido: la puerta de ingeniería que la Nota 30 cruza con el condensado de 1995 (⁸⁷Rb en el JILA).',
    'El **virial cuántico como firma estadística**: la corrección $-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV$ existe SIN interacción alguna — es puro intercambio — y su signo opuesto en Fermi separa el efecto estadístico del efecto interactivo (el van der Waals de la Nota 19): dos maneras distintas de «no ser un gas ideal clásico», distinguibles por su dependencia con $T$ ($\\lambda^3\\propto T^{-3/2}$ contra el paquete interactivo).',
  ],

  synthesis: [
    'La nota reconstruye el gas de Bose con la caja de la Nota 26 cambiando sistemáticamente $+1\\to-1$ en el denominador y $g_s=2\\to1$: el formalismo es uno solo — la estadística es el interruptor (quinta vez documentada del patrón «consolidar antes de extender»).',
    'El DOS del gas de Bose $g(\\varepsilon)=\\frac V{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon^{1/2}$ es exactamente la MITAD del electrónico: el bosón masivo del curso se cuenta con una sola orientación de espín, $g_s=1$.',
    'Las tres fórmulas maestras ($\\bar N$, $U$, $pV$) más la integración por partes que cierra $pV=\\frac23E$ (recuadrado en la pág. 3, con underbrace «E»): la ecuación de estado universal no relativista — el $\\frac13$ de los fotones (Nota 22) es la excepción de la dispersión.',
    'Alta temperatura: $\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ — el gas clásico más correcciones Bose en cada potencia de $z$; el $z$ líder que el original omitió (desliz verificado) es obligatorio: $z\\to0$ debe vaciar el gas.',
    '$z\\propto T^{-3/2}$ a densidad fija: $\\mu$ cae más rápido de lo que $T$ sube — el gas se clasiciza solo al calentar; al enfriar, $z$ sube monótonamente hacia su techo 1: el interruptor de regímenes que la Nota 30 explota.',
    '$\\frac NV\\lambda^3$ cuenta partículas por volumen térmico: $\\ll1$ régimen clásico, $\\gtrsim1$ régimen cuántico — el criterio que la Nota 30 convertirá en el número exacto $\\zeta(3/2)=2{.}612$ (las dos caras del mismo umbral).',
  ],

  date: '15-5-2025',
  syllabus: 'U4 · Tema 30',
  provenance:
    'Base: Nota 29 del profesor (clase del 15-5-2025, 5 págs. — con el «11» circulado junto a la fecha, sin resolver), analizada en statistical-knowledge/notes/NOTA_29.md y transcrita en TRANS-L3-N29.md. Los tres ejemplos completan cadenas del propio pizarrón (el DOS de las págs. 1–2, la integración por partes de la pág. 3 «integrating by parts we obtain», la serie de alta T de la pág. 4 con el desliz del $z$ líder documentado y corregido según la Nota 30 pág. 1); los cuatro ejercicios y la errata «U=32PV» citada como documentada siguen los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md §F de la Nota 29. Etiqueta de sílabo verificada contra assessments/EVAL_SYLLABUS.md (notas 22–32 ⇒ temas 23–33: gas de Bose ideal = U4 · Tema 30).',
}
