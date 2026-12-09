// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 30 «Bose Gas and Bose Einstein Condensation» (Lote 3)
// ══════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/30.ts, sm-30) en index.ts cuando la
// ola registre su enriquecimiento: añade objetivos, ejemplos resueltos de
// primera clase, ejercicios con solución diferida, aplicaciones, síntesis y
// metadatos. La ficha base ya trae viñeta, montaje, derivación guiada,
// resultados clave, escalera de pistas, preguntas de examen y errores comunes
// — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 30 del
// profesor (9 págs., sin fecha visible — sigue a la 29 del 15-5-2025),
// analizada en notes/NOTA_30.md y transcrita en transcripts/TRANS-L3-N30.md.
// La cadena BEC (polilogaritmos, T_c con ζ(3/2)=2.612, fracción de condensado)
// ES de probabilidad altísima en el examen final (EVAL_STYLE §4: HW5 P7–P9 +
// notas 30–31) — máxima rigurosidad. Los TRES ejemplos completan las cadenas
// del propio pizarrón (la inversión de z y el virial de las págs. 1–2, la
// cancelación de Γ de la pág. 4, la fracción de condensado de las págs. 6–7
// con el paso intermedio que la nota comprime — HW5 P8); el ejercicio de
// derivación ES el HW5 P7 del profesor; los numéricos siguen los «ejercicios
// representativos a preparar» de DIDACTIC_ORIENTATION.md §F de la Nota 30.
// Deslices del original («The limit of 1 is attained because z<0» pág. 3,
// grafía ξ por ζ, ε por energía total pág. 2, Z mayúscula pág. 7):
// documentados, NO propagados.
// ══════════════════════════════════════════════════════════════════════════

import type { SmLessonEnrichment } from '../types'

export const ENRICH_30: SmLessonEnrichment = {
  objectives: [
    'Completar el cierre del régimen de alta temperatura: la inversión de la serie $a=z\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$, la sustitución en la densidad de energía (resultado clave de la Nota 29) y la combinación $-\\frac1{2^{3/2}}+\\frac1{2^{5/2}}=-\\frac1{4\\sqrt2}$ que entrega el coeficiente del virial $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$.',
    'Interpretar el signo del virial (los bosones REDUCEN la presión: atracción estadística) y contrastarlo con su espejo fermiónico positivo — «The effect at high temperature is to reduce the pressure».',
    'Manejar los polilogaritmos $g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty\\frac{x^{n-1}dx}{z^{-1}e^x-1}=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$ con la cancelación de $\\Gamma(n)$ del cambio $U=mx$ — y la advertencia del profesor: nada que ver con el DOS $g(\\varepsilon)$.',
    'Establecer la condición estructural $z\\le1$ ($\\mu\\le0$) desde la positividad de la ocupación, identificando el desliz «The limit of 1 is attained because $z<0$» del original (pág. 3).',
    'Derivar la temperatura crítica $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$ desde la saturación $g_{3/2}(1)=\\zeta(3/2)=2{.}612$ — la derivación pedida por el HW5 (P7) — y leer su escalamiento con densidad y masa.',
    'Justificar la corrección del nivel fundamental ($N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$, $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$) y completar la fracción de condensado $\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$ con el paso intermedio de $T_c$ (HW5 P8).',
  ],

  examples: [
    {
      id: 'ex30-1',
      title: 'El cierre del alta T: la inversión de z y el coeficiente del virial',
      source: 'professor',
      statement:
        'La respuesta a la pág. 5 cortada de la Nota 29, tal como la escribió el profesor en las págs. 1–2 de esta nota: «band [based] on the fact that $z\\ll1$, $\\lambda^3\\frac NV\\ll1$, we can write» — y tras sustituir, «Replacing $z$ we obtain» la ecuación de estado.\n(a) Invierta la serie de número $a\\equiv\\lambda^3\\frac NV=z\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ hasta primer orden.\n(b) Sustituya en la densidad de energía (resultado clave de la Nota 29, pág. 5) y combine las dos correcciones.\n(c) Cierre con $pV=\\frac23E$ hasta el recuadro $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$ y discuta el signo.',
      solution: [
        '**(a) La inversión iterada.** La serie de número es $a=z+\\frac{z^2}{2^{3/2}}+\\cdots$ — un polinomio en $z$ al primer orden no trivial. Con el ansatz $z=a\\left(1+\\alpha a+\\cdots\\right)$: $a=a\\left(1+\\alpha a\\right)\\left(1+\\frac{a\\left(1+\\alpha a\\right)}{2^{3/2}}+\\cdots\\right)\\approx a\\left[1+\\left(\\alpha+\\frac1{2^{3/2}}\\right)a\\right]$, de donde $\\alpha=-\\frac1{2^{3/2}}$. Entonces\n$$z=a\\left(1-\\frac a{2^{3/2}}+\\cdots\\right)=\\lambda^3\\frac NV\\left(1-\\frac1{2\\sqrt2}\\lambda^3\\frac NV+\\cdots\\right)$$\n— la pág. 2. A orden cero $z=a$ ES el gas clásico exacto ($\\frac NV=\\frac z{\\lambda^3}$): la corrección $-\\frac a{2\\sqrt2}$ es puramente cuántica, el primer piso del virial.',
        '**(b) La sustitución y la combinación.** La densidad de energía de la Nota 29 (pág. 5, re-etiquetada): $\\frac EV=\\frac32\\frac{k_BT}{\\lambda^3}\\,z\\left(1+\\frac z{2^{5/2}}+\\cdots\\right)$. Con $\\frac z{\\lambda^3}=\\frac NV\\left(1-\\frac a{2^{3/2}}\\right)$ y $\\left(1+\\frac z{2^{5/2}}\\right)\\approx1+\\frac a{2^{5/2}}$ (a la corrección basta $z\\approx a$), los dos paréntesis se multiplican:\n$$\\left(1-\\frac a{2^{3/2}}\\right)\\left(1+\\frac a{2^{5/2}}\\right)=1-a\\left(\\frac2{2^{5/2}}-\\frac1{2^{5/2}}\\right)=1-\\frac a{2^{5/2}}$$\npues $\\frac1{2^{3/2}}=\\frac2{2^{5/2}}$. Queda $E=\\frac32Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$ — con $\\frac1{2^{5/2}}=\\frac1{4\\sqrt2}$.',
        '**(c) El cierre.** Con $pV=\\frac23E$ (el recuadro de la Nota 29 pág. 3, la integración por partes):\n$$PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$$\n— el recuadro de la pág. 2 con la frase del profesor: «This represents a classical ideal gas plus the virial coefficient. The effect at high temperature is to reduce the pressure». La combinación física del signo: $-\\frac1{2^{3/2}}$ de la inversión (el gas cuántico necesita MENOS fugacidad de la que el clásico usaría) más $\\frac1{2^{5/2}}$ de la riqueza de la energía: neto $-\\frac1{2^{5/2}}$.',
        '**El signo como física.** NEGATIVA: dos bosones tienen probabilidad aumentada de coincidir en el mismo estado (el $-1$ del denominador agrupa), y esa tendencia actúa como una ATRACCIÓN estadística: el gas «se encoge» y presiona menos que el ideal. El espejo exacto es Fermi: la exclusión de Pauli actúa como repulsión y su virial es POSITIVO (la estructura $f_n$ de la Nota 27 con el interruptor $+1$). Un formalismo, dos estadísticas, dos signos — la regla mnemotécnica del curso: virial cuántico, Bose $-$, Fermi $+$.',
      ],
      result: 'PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)\\qquad\\left(-\\frac1{2^{3/2}}+\\frac1{2^{5/2}}=-\\frac1{2^{5/2}}\\right)',
    },
    {
      id: 'ex30-2',
      title: 'La cancelación de Γ: la serie de los polilogaritmos',
      source: 'professor',
      statement:
        'La demostración-herramienta de la pág. 4: desde la definición integral de la pág. 3,\n$$g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty dx\\;\\frac{x^{n-1}}{z^{-1}e^x-1}$$\ndemuestre la serie $g_n(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$, mostrando la cancelación de $\\Gamma(n)$ con el cambio $U=mx$ (el underbrace del profesor: «Γ(n) by definition»), y verifique con $n=\\frac32$ truncada en $m=2$ contra la serie de alta T de la Nota 29. Aclare de paso la advertencia del profesor: «Although these functions use the letter $g$, they have nothing in common with the density of states».',
      solution: [
        '**Reescriba el denominador y expanda.** $\\frac1{z^{-1}e^x-1}=\\frac{ze^{-x}}{1-ze^{-x}}$, y con la serie geométrica $\\frac1{1-ze^{-x}}=\\sum_{k=0}^\\infty z^ke^{-kx}$ el integrando queda $ze^{-x}\\sum_{k=0}^\\infty z^ke^{-kx}=\\sum_{k=0}^\\infty z^{k+1}e^{-(k+1)x}$: al juntar el $z$ del numerador con la serie, el término general lleva $z^{k+1}$, de modo que con $m\\equiv k+1$ la suma corre desde $m=1$.',
        '**El cambio U=mx, término a término.** $\\int_0^\\infty x^{n-1}e^{-mx}dx$ con $U=mx$ ($dU=m\\,dx$, $x^{n-1}=\\left(\\frac Um\\right)^{n-1}$): vale $\\frac1{m^n}\\int_0^\\infty U^{n-1}e^{-U}dU=\\frac{\\Gamma(n)}{m^n}$ — el cambio aporta EXACTAMENTE $\\frac1{m^n}$ (una cuenta de factores $m$; no $m^{n-1}$ como un desliz de transcripción escribió en un paso intermedio — se corrige solo en la línea siguiente) y la integral ES la definición de $\\Gamma(n)$ de la Nota 13pp: el underbrace «Γ(n) by definition».',
        '**La cancelación.**\n$$g_n(z)=\\frac1{\\Gamma(n)}\\sum_{m=1}^\\infty\\frac{z^m}{m^n}\\,\\Gamma(n)=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$$\nLa $\\Gamma(n)$ del prefactor muere contra la integral de CADA término: queda la serie más simple posible — el lenguaje único del gas de Bose.',
        '**La verificación y la advertencia.** Con $n=\\frac32$: $g_{3/2}(z)=z+\\frac{z^2}{2^{3/2}}+\\cdots$ — exactamente la serie de alta T de la Nota 29 pág. 4 (con su $z$ líder): los polilogaritmos NO son una herramienta nueva, son aquella serie vista como función completa (y su versión Fermi son las $f_n$ de la Nota 27 con el $\\pm1$ cambiado). La advertencia del profesor es necesaria: esta $g_n(z)$ usa la letra g pero no tiene NADA que ver con el DOS $g(\\varepsilon)$ — una es una familia de funciones de la fugacidad (en $z=1$ valen las ζ), la otra es el número de estados por unidad de energía.',
      ],
      result: 'g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty\\frac{x^{n-1}dx}{z^{-1}e^x-1}=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}',
    },
    {
      id: 'ex30-3',
      title: 'La fracción de condensado con el paso intermedio de T_c',
      source: 'professor',
      statement:
        'El resultado-firma de la pág. 7 — «when $T=T_c$ the fraction is zero» —, cuya cadena la nota comprime en dos saltos (el despeje de $z$ y la sustitución de $T_c$; la laguna está registrada en el análisis). Desarróllela completa: partiendo de la corrección del nivel fundamental (pág. 6), $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$:\n(a) Deduzca $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ y justifique por qué bajo $T_c$ la integral satura en $\\frac V{\\lambda^3}\\zeta(3/2)$.\n(b) Escriba $\\frac{N_0}N=1-\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)$ (la forma intermedia de la pág. 7) e inserte la definición de $T_c$ para cerrar $\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$. Esta es la derivación que el HW5 del curso pide tal cual (P8).',
      solution: [
        '**(a) La fugacidad del condensado.** El nivel fundamental aporta $N_0=n_{BE}(0)=\\frac z{1-z}$ (pág. 6: la ocupación de $\\varepsilon=0$ diverge cuando $z\\to1$). Despejando: $N_0(1-z)=z$, luego $z=\\frac{N_0}{N_0+1}=1-\\frac1{N_0+1}\\approx1-\\frac1N$ para $N_0$ macroscópico ($N_0\\approx N$ cerca de $T=0$): la fugacidad se queda a distancia $\\frac1N$ de la unidad — bastante cerca para que $g_{3/2}(z)\\approx g_{3/2}(1)$ en la integral, lejos como para que $N_0$ sea finito. (El original escribe la Z mayúscula — grafía conservada — y el texto: «N most [must] remain a finite number and Z cannot reach 1».)',
        '**(a\') La saturación de los excitados.** Bajo $T_c$ el excedente va al nivel 0 y la integral de excitados se evalúa con $z\\approx1$: $N_{exc}=\\frac V{\\lambda^3}g_{3/2}(1)=\\frac V{\\lambda^3}\\zeta(3/2)$ — el TECHO: a cada temperatura, los estados excitados solo pueden alojar $\\zeta(3/2)=2{.}612$ partículas por volumen térmico. Ese es el mecanismo entero: lo que no cabe, condensa.',
        '**(b) La forma intermedia.** $N_0=N-\\frac V{\\lambda^3}\\zeta(3/2)$, así que $\\frac{N_0}N=1-\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)$ (la pág. 7; el profesor escribe la grafía ξ por ζ y la nombra: «This is the Riemann Zeta function»). El paso comprimido: $\\frac1{\\lambda^3}=\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}=\\left(\\frac T{T_c}\\right)^{3/2}\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}$, y el último factor es la definición de $T_c$ re-escrita: $\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}=\\frac NV\\frac1{\\zeta(3/2)}$. Entonces\n$$\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)=\\frac VN\\left(\\frac T{T_c}\\right)^{3/2}\\frac NV\\frac1{\\zeta(3/2)}\\zeta(3/2)=\\left(\\frac T{T_c}\\right)^{3/2}$$\nTODO se cancela salvo la potencia de $T$.',
        '**El cierre.** $\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$ — recuadrado: cero en $T_c$ (la frase del profesor), $\\to1$ en $T\\to0$, monótona. Por ejemplo a $T=\\frac{T_c}2$: $1-2^{-3/2}=1-0{.}354\\approx0{.}65$ — dos tercios del gas en el fundamental a media temperatura. Es la derivación pedida por el HW5 (P8) y el resultado al que la ruta de Schwartz llega por el modelo de dos estados (Nota 30p, Ec. 33): dos rutas, una física.',
      ],
      result: '\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}',
    },
  ],

  exercises: [
    {
      id: 'ej30-1',
      title: 'El techo de la fugacidad: z ≤ 1',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La pág. 3 enuncia la condición estructural del gas de Bose — y el original la escribe con un desliz: «The limit of 1 is attained because $z<0$».\n(a) Demuestre la condición correcta ($z\\le1$, es decir $\\mu\\le0$) desde el denominador de $n_{BE}$.\n(b) Cace el desliz: ¿por qué «$z<0$» no puede ser la razón?\n(c) Traduzca: ¿dónde vive $\\mu$ en el gas de Bose, y cómo se compara con el $\\mu=\\varepsilon_F>0$ del gas de Fermi de la Nota 26?',
      hint: 'Mira el denominador de $n_{BE}$ cuando ε→0 con z>1: ¿de qué signo queda la ocupación por debajo?',
      solution: [
        '**(a) La positividad exige z≤1.** Para $\\varepsilon\\to0^+$ el denominador $z^{-1}e^{\\beta\\varepsilon}-1$ tiende a $z^{-1}-1=\\frac{1-z}{z}$. Si $z>1$, hay una energía $\\varepsilon^*=\\frac1\\beta\\ln z>0$ donde el denominador se ANULA, y por debajo de ella la ocupación sería NEGATIVA — absurdo físico. Solo $z\\le1$ mantiene $n_{BE}\\ge0$ para todo el espectro; y como $z=e^{\\beta\\mu}$ con $\\beta>0$: $z\\le1\\iff\\mu\\le0$.',
        '**(b) La caza del desliz.** $z=e^{\\beta\\mu}$ es una exponencial: $z>0$ SIEMPRE — una fugacidad negativa no existiría, así que «because $z<0$» no puede ser la razón de nada. La frase correcta — que el propio original usa tres líneas más abajo: «Remember that $z\\in(0,1)$ and cannot take values greater than 1» — es $z\\le1$ ($\\mu\\le0$): el LÍMITE de $z$ es 1 y se alcanza por abajo. Desliz del original verificado contra el PDF, documentado y NO propagado: las páginas siguientes usan la condición correcta.',
        '**(c) El potencial químico en las dos estadísticas.** En Bose, $\\mu$ cuelga por debajo del suelo del espectro ($\\mu\\le\\varepsilon_0=0$): el potencial químico está enganchado bajo el nivel fundamental — la condición que la pág. 6 convierte en la puerta de la condensación ($z\\to1\\iff\\mu\\to0^-$) y que Schwartz dice con otras palabras en la Nota 30p: «μ will always be lower then [than] all the energies». En Fermi al revés: el $+1$ garantiza ocupación $\\le1$ sin techo para $\\mu$, y a baja temperatura $\\mu=\\varepsilon_F$ es positivo y profundo — el mar de Fermi. El interruptor $\\pm1$ decide hasta dónde puede subir $\\mu$.',
      ],
    },
    {
      id: 'ej30-2',
      title: 'La temperatura crítica (HW5 P7)',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La derivación que el homework del curso pide tal cual (HW5 P7): desde el conteo maestro $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ con $g_{3/2}(1)=\\zeta(3/2)=2{.}612$, derive\n$$T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$$\nmostrando el mecanismo completo: por qué al enfriar a densidad fija $z$ sube, por qué el techo es $z=1$, y qué temperatura fija el punto donde el techo se alcanza.',
      hint: 'Al enfriar a densidad fija, λ³ crece: la ecuación nλ³=g_{3/2}(z) exige cada vez más g_{3/2} — pero g_{3/2} tiene techo.',
      solution: [
        '**El mecanismo del enfriamiento.** A $\\frac NV$ fija, la ecuación de número es $n\\lambda^3=g_{3/2}(z)$ con $\\lambda^3\\propto T^{-3/2}$: al bajar $T$, $\\lambda^3$ CRECE, así que $g_{3/2}(z)$ debe crecer para sostener la misma densidad — y $g_{3/2}$ es monótona creciente en $z$ (su serie $\\sum_m\\frac{z^m}{m^{3/2}}$ suma más cuanto mayor $z$). Enfriar = subir $z$: «When we decrease the temperature keeping $\\frac NV$ fixed, $z$ and $g_{3/2}(z)$ increase» (pág. 5).',
        '**El techo.** $g_{3/2}$ es monótona PERO con techo: $g_{3/2}(1)=\\zeta(3/2)=1+\\frac1{2^{3/2}}+\\frac1{3^{3/2}}+\\cdots=1+0{.}354+0{.}192+0{.}125+\\cdots=2{.}612$ — la serie converge lento pero converge: el origen NO mágico del número. La condición $z\\le1$ (ejercicio anterior) fija ese techo: los estados excitados no pueden alojar más de $\\zeta(3/2)$ partículas por volumen térmico.',
        '**El punto de saturación.** El techo se alcanza exactamente cuando $n\\lambda^3(T_c)=\\zeta(3/2)$: $n=\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}\\zeta(3/2)$. Elevando a $\\frac23$ y despejando: $\\left(\\frac n{\\zeta(3/2)}\\right)^{2/3}=\\frac{mk_BT_c}{2\\pi\\hbar^2}$, luego\n$$T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$$\n— el recuadro conceptual del bloque (el profesor escribe la grafía ξ por ζ).',
        '**La lectura del escalamiento.** $T_c\\propto\\left(\\frac NV\\right)^{2/3}m^{-1}$: más denso o más liviano, más caliente el condensado — la lectura con la que Schwartz (Nota 30p) explica por qué el experimento necesitó rubidio a nanokelvin. Y el mecanismo debajo de $T_c$: la integral está saturada, así que las partículas extra SOLO pueden ir al nivel 0 — el desborde que la pág. 6 escribe como la corrección $\\frac z{1-z}$.',
      ],
    },
    {
      id: 'ej30-3',
      title: 'g_{3/2}(z) se atasca en 2.612',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El control numérico del bloque (la orientación de la nota lo encarga): evalúe la serie $g_{3/2}(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^{3/2}}$ para $z=0{.}5$, $z=0{.}9$ y $z=0{.}99$ (sume términos hasta que la contribución individual caiga por debajo del medio punto por ciento), verifique el techo $g_{3/2}(1)=\\zeta(3/2)=2{.}612$, y lea el atasco: ¿qué le pasa a un gas que necesita $\\frac NV\\lambda^3>2{.}612$?',
      hint: 'La serie converge cada vez más despacio conforme z→1: a z=0.99 hacen falta cientos de términos.',
      solution: [
        '**Las tres evaluaciones.** Para $z=0{.}5$: $0{.}5+0{.}088+0{.}024+0{.}0078+\\cdots\\approx0{.}62$ — converge rapidísimo (cada término pierde un factor $\\sim2$). Para $z=0{.}9$: $0{.}9+0{.}286+0{.}140+0{.}082+0{.}053+\\cdots\\approx1{.}6$. Para $z=0{.}99$ la serie se arrastra — cientos de términos — y se aproxima a $\\approx2{.}3$: cuanto más cerca de 1, más términos pesan y más despacio converge. En $z=1$ exacto: $\\zeta(3/2)=2{.}612$.',
        '**La lectura del atasco.** La ecuación de número es $\\frac NV\\lambda^3=g_{3/2}(z)$: el miembro izquierdo lo fija el experimento (densidad y temperatura); el derecho tiene techo 2.612. Si el gas necesita MÁS de 2.612 partículas por volumen térmico, NO EXISTE $z$ que resuelva la ecuación dentro de la integral — las partículas sobrantes no tienen dónde ir salvo el nivel 0: el desborde ES la condensación (el mecanismo de la pág. 6, en números).',
        '**Las dos caras del criterio.** $\\frac NV\\lambda^3\\ge\\zeta(3/2)\\iff T\\le T_c$ (sustituyendo $\\lambda^3(T_c)$ en la definición): la misma condición en su cara de densidad térmica — la forma física del Study 6 del curso (P10) — y su cara de temperatura (la forma de esta nota). El examen puede pedir cualquiera de las dos: pasar de una a la otra en una línea es la ventaja.',
      ],
    },
    {
      id: 'ej30-4',
      title: 'El control numérico del bloque: T_c del rubidio',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El control numérico que la orientación del bloque encarga: ⁸⁷Rb (m$\\approx1{.}44\\times10^{-25}$ kg) como gas diluido uniforme con $n=10^{20}$ m$^{-3}$.\n(a) Calcule $T_c=3{.}31\\frac{\\hbar^2}{k_Bm}\\left(\\frac NV\\right)^{2/3}$ con potencias de diez.\n(b) El JILA midió $T_c\\approx170$ nK (Nota 30p, pág. 7): ¿qué densidad pico corresponde?\n(c) ¿Qué fracción está condensada a $T=\\frac{T_c}2$? ¿Y a qué temperatura la fracción llega al 90%?\n(d) Discuta el escalamiento: ¿por qué nanokelvin, y por qué rubidio y no hidrógeno?',
      hint: 'Todo está en $T_c\\propto n^{2/3}m^{-1}$: evalúa con $n=10^{20}$ m$^{-3}$ (te salen centenas de nK) y luego invierte la proporcionalidad para los 170 nK.',
      solution: [
        '**(a) T_c para n=10²⁰ m⁻³.** $\\frac{\\hbar^2}{k_Bm}=\\frac{\\left(1{.}05\\times10^{-34}\\right)^2}{1{.}38\\times10^{-23}\\times1{.}44\\times10^{-25}}\\approx\\frac{1{.}1\\times10^{-68}}{2{.}0\\times10^{-48}}\\approx5{.}6\\times10^{-21}$ K·m². Y $n^{2/3}=\\left(10^{20}\\right)^{2/3}\\approx2{.}15\\times10^{13}$ m$^{-2}$. Entonces $T_c=3{.}31\\times5{.}6\\times10^{-21}\\times2{.}15\\times10^{13}\\approx4{.}0\\times10^{-7}$ K $\\approx400$ nK: centenas de nanokelvin — el orden del experimento.',
        '**(b) La densidad detrás de los 170 nK.** $T_c\\propto n^{2/3}$ se invierte: $n=n_0\\left(\\frac{170}{400}\\right)^{3/2}\\approx10^{20}\\times0{.}425^{3/2}\\approx10^{20}\\times0{.}28\\approx3\\times10^{19}$ m$^{-3}$ — el orden de las densidades pico de la trampa del JILA: «in excellent agreement with the general formula» (Nota 30p, pág. 7). Dos rutas, el mismo número.',
        '**(c) La fracción.** A $T=\\frac{T_c}2$: $\\frac{N_0}N=1-\\left(\\frac12\\right)^{3/2}=1-0{.}354\\approx0{.}65$ — dos tercios del gas en el fundamental a media temperatura (la curva es cóncava: se dispara al final). Para el 90%: $\\left(\\frac T{T_c}\\right)^{3/2}=0{.}1\\Rightarrow\\frac T{T_c}=0{.}1^{2/3}\\approx0{.}22$: ya al 22% de $T_c$ el condensado tiene el noventa por ciento del gas.',
        '**(d) El escalamiento y la ingeniería.** $T_c\\propto n^{2/3}m^{-1}$: la dilución extrema (necesaria para que el gas no solidifique, Nota 30p) cobra su precio en temperatura — nanokelvin, al alcance solo con MOT + enfriamiento evaporativo. ¿Por qué rubidio y no hidrógeno? El H liviano SUBIRÍA $T_c$ a densidad igual, pero «lasers weren\u2019t available… for cooling hydrogen» (Schwartz): el rubidio tenía «a convenient set of energy levels» para el enfriamiento láser. La física del escalamiento y la ingeniería del láser explican juntas el experimento de 1995 — y el Nobel de 2001.',
      ],
    },
  ],

  applications: [
    'El **ancla experimental del bloque**: el condensado de átomos débilmente interactuantes se creó en 1995 (Rubidium — con Sodium tachado y Lithium en el renglón del pizarrón; Eric Cornell, Carl Wieman, Wolfgang Ketterle; Nobel 2001) — y la pág. 6 dibuja la gráfica-anuncio: el pico de $C_V$ exactamente en $T_c$, que la Nota 31 cumple («We will show that»).',
    'Las **dos caras del criterio de condensación**: $T\\le T_c$ y $\\frac NV\\lambda^3\\ge\\zeta(3/2)=2{.}612$ — la misma condición en su forma de temperatura y de densidad térmica (la forma física del Study 6, P10): el examen puede pedir cualquiera de las dos.',
    'La **escala de $T_c$ en la materia** (complemento numérico, con la densidad del He-4 líquido $\\sim2\\times10^{28}$ m$^{-3}$): la fórmula ideal predice $T_c\\sim3$ K — notablemente cerca del punto λ real (2.17 K) pese a las interacciones fuertes del líquido: la cercanía que explica por qué el He-4 fue el candidato históricamente natural, y la Nota 31 pone el matiz: «BEC is not a superfluid».',
    'Los **números-firma como tarjetas de examen**: $\\zeta(3/2)=2{.}612$ y la fracción $1-\\left(\\frac T{T_c}\\right)^{3/2}$ son las derivaciones pedidas por el HW5 (P7–P8) — junto con el gas de Fermi (P1–P5), el pronóstico más fuerte del examen final.',
  ],

  synthesis: [
    'El mapa del gas de Bose en $z$: clásico ($z\\ll1$: las series de la Nota 29 y el virial) → degenerado ($z\\to1$: los polilogaritmos) → condensado ($T<T_c$: $z=1-\\frac1N$) — la fugacidad como parámetro de control; a densidad fija, la temperatura es la manivela que mueve $z$.',
    '$g_n(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$ — los polilogaritmos, con la advertencia del profesor: nada que ver con el DOS — son la serie de alta T de la Nota 29 vista como función completa; en $z=1$ valen las ζ, y $g_{3/2}(1)=\\zeta(3/2)=2{.}612$ es el número del bloque.',
    'El virial $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$ — NEGATIVO: los bosones se atraen estadísticamente y presionan menos que el gas ideal (Fermi el espejo positivo): la eliminación de $z$ que la Nota 29 dejó cortada en «=», completada.',
    '$T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$: el techo de $g_{3/2}(1)=2{.}612$ partículas por volumen térmico en los estados excitados fija la frontera — más densidad o menos masa, más $T_c$ (el escalamiento que el rubidio de 1995 confirma).',
    'El nivel 0 fuera de la integral: $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$ con $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ — el paso suma→integral FALLA en el fundamental (medida cero, ocupación macroscópica): el desborde de la integral saturada ES la condensación.',
    'La fracción $\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$ — cero en $T_c$, uno en $T=0$ — el resultado-firma (HW5 P8), idéntico al de la ruta de Schwartz (30p, Ec. 33): dos rutas, una física, anclada en 1995 (Rb; Cornell, Wieman, Ketterle; Nobel 2001).',
  ],

  date: 'sin fecha visible (sigue a la 29, 15-5-2025)',
  syllabus: 'U4 · Tema 31',
  provenance:
    'Base: Nota 30 del profesor (9 págs., sin fecha visible — sigue a la 29 del 15-5-2025), analizada en statistical-knowledge/notes/NOTA_30.md y transcrita en TRANS-L3-N30.md. Los tres ejemplos completan cadenas del propio pizarrón (la inversión de z y el virial de las págs. 1–2, la cancelación de Γ de la pág. 4, la fracción de condensado de las págs. 6–7 con el paso intermedio de T_c que la nota comprime — HW5 P8); el ejercicio de derivación ES el HW5 P7 del profesor (assessments/EVAL_HW5.md); los numéricos (saturación de g_{3/2}, T_c del rubidio, escala del He-4 como complemento) siguen los «ejercicios representativos» de DIDACTIC_ORIENTATION.md §F de la Nota 30. Deslices del original («z<0» pág. 3, ξ por ζ, ε por energía total pág. 2, Z mayúscula pág. 7): documentados, no propagados. Etiqueta de sílabo verificada contra assessments/EVAL_SYLLABUS.md (BEC = U4 · Tema 31).',
}
