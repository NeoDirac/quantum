// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 28 «Paramagnetism» (Lote 3)
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/28.ts, sm-28) en index.ts cuando la
// ola registre su enriquecimiento: añade objetivos, ejemplos resueltos de
// primera clase, ejercicios con solución diferida, aplicaciones, síntesis y
// metadatos. La ficha base ya trae viñeta, montaje, derivación guiada,
// resultados clave, escalera de pistas, preguntas de examen y errores comunes
// — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 28 del
// profesor (5 págs., sin fecha visible — ventana entre la 27, ~7-5-2025, y la
// 29, 15-5-2025), analizada en notes/NOTA_28.md y transcrita en
// transcripts/TRANS-L3-N28.md. Los ejemplos 1 y 2 completan cadenas que el
// propio profesor dejó escritas en el pizarrón (el tanh/Curie de las págs. 2–3
// y el binomio de la pág. 4); el ejemplo 3 y los ejercicios son complementos
// propios siguiendo los «ejercicios representativos a preparar» de
// DIDACTIC_ORIENTATION.md §F de la Nota 28 (números de Curie/Pauli para el
// cobre, consistencia dimensional, el puente de Γ(5/2), el cierre 27↔28) —
// nada se inventa fuera de esa fuente. Complementos marcados como tales:
// el diamagnetismo de Landau (hueco consciente de la nota) y la función de
// Langevin/Brillouin como generalización J.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLessonEnrichment } from '../types'

export const ENRICH_28: SmLessonEnrichment = {
  objectives: [
    'Enumerar y discriminar los dos efectos de un campo $\\vec B$ sobre el gas de electrones — la fuerza de Lorentz y el acoplamiento espín-campo $\\varepsilon_{spin}=\\mu_BB\\,m_s$ — y justificar por qué solo el segundo entra en el balance energético del paramagnetismo.',
    'Construir las dos poblaciones $N_\\uparrow$ y $N_\\downarrow$ como DOS gases de Fermi con espectros desplazados $\\mp\\mu_BB$, expresarlas en el lenguaje $f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)$ de la Nota 27 y deducir el balance de momentos $M=\\mu_B(N_\\uparrow-N_\\downarrow)$.',
    'Deducir el régimen clásico completo: $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ desde el primer término de la serie de $f$, y la ley de Curie $\\chi(B=0)=\\frac{N\\mu_B^2}{kT}$ desde la serie del $\\tanh$.',
    'Deducir el régimen degenerado completo: el término líder de Sommerfeld por orientación, la identidad $\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$, y el binomio que entrega $M\\approx\\mu_B^2g(\\varepsilon_F)B$ con la susceptibilidad de Pauli $\\chi=\\mu_B^2g(\\varepsilon_F)$ constante.',
    'Articicular la lectura microscópica (el principio de Pauli bloquea a los electrones profundos; solo la superficie de Fermi se re-orienta) y conectarla con el $C_V=\\gamma T$ de la Nota 27: las dos propiedades del gas degenerado salen del MISMO $g(\\varepsilon_F)$.',
    'Manejar la higiene del tema: las convenciones de espín ($m_s=\\pm\\frac12$ contra $s=\\pm1$), el signo de la definición de $M$, las unidades gaussianas contra SI del magnetón de Bohr, y el criterio de signo $\\chi>0$ que cierra la nota.',
  ],

  examples: [
    {
      id: 'ex28-1',
      title: 'De las dos f_{3/2} al tanh: la ley de Curie completa',
      source: 'professor',
      statement:
        'El ejercicio central de las págs. 2–3 de la nota: partiendo de las poblaciones $\\frac{N_{\\uparrow,\\downarrow}}V=\\frac1{\\lambda^3}f_{3/2}\\!\\left(ze^{\\pm\\beta\\mu_BB}\\right)$ en el régimen de alta temperatura y bajo campo ($z\\ll1$), deduzca $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ y verifique que la susceptibilidad en $B=0$ es $\\chi=\\frac{N\\mu_B^2}{kT}$ — el resultado recuadrado de la pág. 3, «Currie\u2019s Law after Pierre Currie» (grafía del profesor).',
      solution: [
        '**El régimen y la truncación.** A alta temperatura y bajo campo, $z\\ll1$: la serie de $f_{3/2}$ se trunca en su primer término, que ES el argumento — $f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)\\approx ze^{\\pm\\beta\\mu_BB}$. Es el gas de Maxwell-Boltzmann que vive dentro de la función de Fermi: cada orientación se comporta como un gas clásico con fugacidad $ze^{\\pm\\beta\\mu_BB}$.',
        '**La magnetización y el total.** El balance de momentos (recuadro de la pág. 2) evaluado en el régimen clásico: $M=\\frac{\\mu_BV}{\\lambda^3}\\left[ze^{+\\beta\\mu_BB}-ze^{-\\beta\\mu_BB}\\right]=\\frac{2\\mu_BVz}{\\lambda^3}\\sinh(\\beta\\mu_BB)$. El número total, con la misma truncación: $N=N_\\uparrow+N_\\downarrow=\\frac{Vz}{\\lambda^3}\\left[e^{+\\beta\\mu_BB}+e^{-\\beta\\mu_BB}\\right]=\\frac{2Vz}{\\lambda^3}\\cosh(\\beta\\mu_BB)$. (La línea del manuscrito transcrita como «$2e^{\\beta\\mu_BB}-2e^{-\\beta\\mu_BB}$» duplica el 2: el original lleva $z(e^{+}-e^{-})$, que es lo que produce el $2z\\sinh$ de la línea siguiente — desliz de lectura documentado.)',
        '**La división.** El cociente $\\frac MN$ cancela el $\\frac{2Vz}{\\lambda^3}$ — toda la termodinámica del gas clásico se va, y queda la pura competencia entre alineación y desorden:\n$$M=\\mu_BN\\frac{\\sinh(\\beta\\mu_BB)}{\\cosh(\\beta\\mu_BB)}=\\mu_BN\\tanh(\\beta\\mu_BB)$$\nSaturado en $\\mu_BN$ a campo alto ($\\beta\\mu_BB\\gg1$), lineal de pendiente $\\mu_BN\\beta\\mu_B$ a campo bajo.',
        '**La susceptibilidad.** Con la serie $\\tanh x=x-\\frac{x^3}3+\\frac{2x^5}{15}+\\cdots$: $M\\cong\\mu_BN\\left(\\beta\\mu_BB\\right)$, y derivando en $B=0$:\n$$\\chi(B=0)=\\mu_BN\\,\\beta\\mu_B=\\frac{N\\mu_B^2}{kT}$$\n— el recuadro de la pág. 3. La dependencia $\\frac1T$ es el desorden térmico desalineando: la ley clásica de Curie/Langevin (el $\\tanh$ es el caso $J=\\frac12$ de la función de Langevin — complemento: el nombre no está en la nota).',
      ],
      result: 'M=\\mu_BN\\tanh(\\beta\\mu_BB)\\;\\Rightarrow\\;\\chi(B=0)=\\frac{N\\mu_B^2}{kT}',
    },
    {
      id: 'ex28-2',
      title: 'El binomio de la pág. 4: de dos esferas corridas a g(ε_F)',
      source: 'professor',
      statement:
        'El complemento de la pág. 4: partiendo del término líder de la expansión de la Nota 27, $f_n(z)\\cong\\frac{(\\beta\\mu)^n}{\\Gamma(n+1)}$ (régimen degenerado $\\beta\\mu\\gg1$), deduzca paso a paso $M\\approx\\mu_B^2g(\\varepsilon_F)B$ — el recuadro de la pág. 4, con $g(\\varepsilon_F)$ circulada y la flecha «distribution of electrons on the Fermi Surface».',
      solution: [
        '**Una fórmula por orientación.** El logaritmo de la fugacidad efectiva de cada gas es $\\ln\\left(ze^{\\pm\\beta\\mu_BB}\\right)=\\beta(\\mu\\pm\\mu_BB)$, así que el término líder de Sommerfeld da $\\frac{N_\\uparrow}V\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu+\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)}$ y $\\frac{N_\\downarrow}V\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu-\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)}$. (El manuscrito escribe la $\\mu$ como $u$ — su grafía habitual — y los «$2e^{\\pm\\beta\\mu_BB}$» de la transcripción son la $z$ leída como 2: erratas registradas que no se propagan.) El paso que ordena la página: «We substitute $\\mu=\\varepsilon_F$».',
        '**La identidad puente.** El prefactor se convierte al lenguaje de la caja con $\\lambda^3=\\left(\\frac{2\\pi\\hbar^2}{mk_BT}\\right)^{3/2}$ y $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ (Nota 13pp): $\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ — las potencias de $\\beta$ se cancelan exactamente. Con ella:\n$$M=\\frac{\\mu_BV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\left[(\\varepsilon_F+\\mu_BB)^{3/2}-(\\varepsilon_F-\\mu_BB)^{3/2}\\right]$$\n— los DOS gases como dos esferas de Fermi corridas en $\\mp\\mu_BB$.',
        '**El binomio.** Con $x=\\frac{\\mu_BB}{\\varepsilon_F}\\ll1$: $(1\\pm x)^{3/2}=1\\pm\\frac32x+\\frac38x^2\\mp\\cdots$. En la DIFERENCIA los términos pares se cancelan y sobrevive $2\\cdot\\frac32x\\,\\varepsilon_F^{3/2}=3\\mu_BB\\,\\varepsilon_F^{1/2}$, así que $M\\cong\\frac{\\mu_BV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\cdot3\\mu_BB\\,\\varepsilon_F^{1/2}=\\frac{\\mu_B^2}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}B$.',
        '**El reconocimiento.** $\\frac V{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}$ es exactamente $g(\\varepsilon_F)$ — la densidad de estados de la Nota 26 (con su $g_s=2$) en la superficie de Fermi. Queda $M\\approx\\mu_B^2g(\\varepsilon_F)B$ — el recuadro con el círculo del profesor. La pendiente en $B$ es INDEPENDIENTE de $T$: esa es toda la diferencia con Curie.',
      ],
      result: 'M\\cong\\frac{\\mu_B^2}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}B=\\mu_B^2\\,g(\\varepsilon_F)\\,B',
    },
    {
      id: 'ex28-3',
      title: 'Curie contra Pauli con números: el cobre a 300 K',
      source: 'complement',
      statement:
        'Complemento numérico (los datos no están en la nota; sigue el ejercicio 2 de la orientación didáctica registrada): para el cobre a 300 K, con $n=8{.}5\\times10^{28}$ m$^{-3}$, $\\mu_B=9{.}27\\times10^{-24}$ J/T y $\\varepsilon_F\\approx7$ eV, compare la ley de Curie $\\chi_{Curie}=\\frac{N\\mu_B^2}{kT}$ con la de Pauli $\\chi_{Pauli}=\\mu_B^2g(\\varepsilon_F)$ (por unidad de volumen), calcule su cociente y discuta el resultado frente a la susceptibilidad medida del cobre ($\\chi\\approx-9{.}7\\times10^{-6}$).',
      solution: [
        '**Curie.** $\\chi_{Curie}=\\frac{n\\mu_B^2}{k_BT}=\\frac{8{.}5\\times10^{28}\\times\\left(9{.}27\\times10^{-24}\\right)^2}{1{.}38\\times10^{-23}\\times300}\\approx1{.}8\\times10^3$ — del orden de dos mil veces la del vacío. Es lo que predeciría un metal si sus electrones respondieran como momentos independientes.',
        '**Pauli.** Con $g(\\varepsilon_F)=\\frac{3n}{2\\varepsilon_F}$ (Nota 26) y $\\varepsilon_F=7$ eV$=1{.}12\\times10^{-18}$ J: $g(\\varepsilon_F)\\approx1{.}1\\times10^{47}$ J$^{-1}$m$^{-3}$, así que $\\chi_{Pauli}=\\mu_B^2g(\\varepsilon_F)\\approx10$ — un orden de magnitud apenas. El cociente: $\\frac{\\chi_{Pauli}}{\\chi_{Curie}}=\\frac32\\frac T{T_F}\\approx5{.}6\\times10^{-3}$ con $T_F=\\frac{\\varepsilon_F}{k_B}\\approx8{.}1\\times10^4$ K.',
        '**La lectura.** A temperatura ambiente la respuesta real del cobre es ~200 veces MENOR que la de Curie: el régimen degenerado gana de calle en un metal — la estadística de Fermi suprime la susceptibilidad por el factor $\\frac T{T_F}$. Aquí vive la física de la nota: solo una fracción $\\sim\\frac T{T_F}$ de los electrones (la vecindad de $\\varepsilon_F$) puede responder.',
        '**La discusión frente a la medición.** El cobre MEDIDO es diamagnético ($\\chi\\approx-9{.}7\\times10^{-6}$): faltan dos piezas que la nota deja conscientemente fuera — la respuesta orbital de Lorentz (los niveles de Landau, con $\\chi_{Landau}=-\\frac13\\mu_B^2g(\\varepsilon_F)$) y el núcleo iónico del metal. La suma de las tres (complemento Landau–Lifshitz, fuera del curso): $\\chi_{total}=\\frac23\\mu_B^2g(\\varepsilon_F)+\\chi_{iones}$ — del mismo orden que la medición. La nota calculó la pieza que le tocaba: el paramagnetismo de espín.',
      ],
      result: '\\frac{\\chi_{Pauli}}{\\chi_{Curie}}=\\frac32\\frac T{T_F}\\approx5{.}6\\times10^{-3}\\quad(\\text{Cu},\\ 300\\ \\text{K})',
    },
  ],

  exercises: [
    {
      id: 'ej28-1',
      title: 'Por qué la Lorentz queda fuera (y qué se pierde)',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'Explique por qué la fuerza de Lorentz $\\vec F_L=\\vec v\\times\\vec B$ no entra en el balance energético del cálculo del paramagnetismo de la Nota 28. ¿Qué parte de la respuesta magnética del gas de electrones se pierde con esa decisión, y por qué puede el apunte permitírsela?',
      hint: 'El trabajo de una fuerza es $\\vec F\\cdot d\\vec l$; la Lorentz es perpendicular a la velocidad.',
      solution: [
        'El trabajo que una fuerza hace sobre la partícula es $dW=\\vec F\\cdot d\\vec l=\\vec F\\cdot\\vec v\\,dt$. Para la Lorentz, $\\vec F_L\\cdot\\vec v=\\left(\\vec v\\times\\vec B\\right)\\cdot\\vec v=0$ siempre: la fuerza es perpendicular a la velocidad, no realiza trabajo y la energía cinética NO cambia. Como el paramagnetismo se calcula desde cómo cambia la ENERGÍA con $B$, la Lorentz no aporta: el profesor la enumera (efecto 1 de la pág. 1) y la descarta en vivo.',
        'Lo que se pierde: la respuesta ORBITAL del electrón — el movimiento circular forzado por el campo genera un momento magnético INDUCIDO opuesto al campo (diamagnetismo de Landau, con sus niveles de energía cuantizados $\\varepsilon=\\hbar\\omega_c\\left(j+\\frac12\\right)$). En el nivel del curso vale $\\chi_{Landau}=-\\frac13\\mu_B^2g(\\varepsilon_F)$: la misma escala que Pauli pero de signo contrario (complemento Landau–Lifshitz, fuera de la nota).',
        'Por qué puede permitírselo: la pieza de espín es la dominante del PARAMAGNETISMO (el fenómeno que la nota estudia) y la lección estructural — dos regímenes, un solo $g(\\varepsilon_F)$ — no depende de la pieza orbital. Con las tres piezas, $\\chi_{total}=\\frac23\\mu_B^2g(\\varepsilon_F)+\\chi_{iones}$: el hueco queda marcado como consciente, no como error.',
      ],
    },
    {
      id: 'ej28-2',
      title: 'La identidad puente de Γ(5/2)',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Verifique la identidad que convierte el lenguaje $\\lambda$ en el lenguaje de la caja en la pág. 4 de la nota:\n$$\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$$\nusando la definición $\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$ y el valor $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ de la Nota 13pp. Indique en qué paso de la derivación de la nota se usa.',
      hint: 'Escribe λ⁻³ en potencias de β; el β^{3/2} del numerador se cancela con el β^{-3/2} de λ⁻³.',
      solution: [
        '**El punto de partida.** De la definición de $\\lambda$: $\\lambda^3=\\left(\\frac{2\\pi\\hbar^2}{mk_BT}\\right)^{3/2}=\\left(\\frac{2\\pi\\hbar^2\\beta}m\\right)^{3/2}$, así que $\\frac1{\\lambda^3}=\\left(\\frac m{2\\pi\\hbar^2}\\right)^{3/2}\\beta^{-3/2}$.',
        '**La cancelación.** Multiplicando por $\\beta^{3/2}$: $\\frac{\\beta^{3/2}}{\\lambda^3}=\\frac{m^{3/2}}{\\left(2\\pi\\hbar^2\\right)^{3/2}}$ — las potencias de $\\beta$ (todo el contenido térmico explícito) desaparecen: por eso el resultado final de Pauli no depende de $T$.',
        '**El ensamblaje con Γ.** Dividiendo entre $\\Gamma(5/2)=\\frac34\\sqrt\\pi$: $\\frac{\\beta^{3/2}}{\\lambda^3\\Gamma(5/2)}=\\frac{m^{3/2}}{\\left(2\\pi\\right)^{3/2}\\hbar^3\\frac34\\sqrt\\pi}=\\frac{4\\,m^{3/2}}{3\\cdot2^{3/2}\\pi^2\\hbar^3}=\\frac{\\sqrt2\\,m^{3/2}}{3\\pi^2\\hbar^3}$ — y por otra parte $\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}=\\frac{2\\sqrt2\\,m^{3/2}}{6\\pi^2\\hbar^3}=\\frac{\\sqrt2\\,m^{3/2}}{3\\pi^2\\hbar^3}$ ✓.',
        '**Dónde se usa.** Es exactamente el paso intermedio de la pág. 4: convierte $\\frac{N_{\\uparrow,\\downarrow}}V\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu\\pm\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)}$ en la forma con $\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ que permite reconocer el $g(\\varepsilon_F)$ de la Nota 26 tras el binomio. Es el puente 27↔28 en una línea — el mismo papel que la identidad análoga jugó en la pág. 4 de la Nota 27.',
      ],
    },
    {
      id: 'ej28-3',
      title: 'Consistencia dimensional y el encuentro de las dos leyes',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        '(a) Verifique la consistencia dimensional de $\\chi=\\mu_B^2g(\\varepsilon_F)$ (por unidad de volumen: $\\mu_B$ en J/T y $g$ en estados por J y m³). (b) Con $g(\\varepsilon_F)=\\frac{3N}{2\\varepsilon_F}$ (Nota 26), evalúe la ley de Curie en $T=T_F$ y compare: ¿entre qué factor difieren las dos leyes en su frontera común?',
      hint: '$\\varepsilon_F=k_BT_F$ conecta las dos formas; el factor 3/2 viene de la forma del DOS.',
      solution: [
        '**(a) Dimensiones.** $\\left[\\mu_B^2\\right]=\\frac{\\text{J}^2}{\\text{T}^2}$ y $\\left[g(\\varepsilon_F)\\right]=\\frac{\\text{estados}}{\\text{J}\\,\\text{m}^3}$, así que $\\left[\\chi\\right]=\\frac{\\text{J}}{\\text{T}^2\\,\\text{m}^3}$ por unidad de volumen. La de Curie: $\\frac{\\left[N\\right]\\left[\\mu_B^2\\right]}{\\left[kT\\right]}=\\frac{\\text{J}\\cdot\\text{J}^2/\\text{T}^2}{\\text{J}}=\\frac{\\text{J}}{\\text{T}^2}$ por partícula — mismas dimensiones ✓: las dos leyes miden exactamente lo mismo.',
        '**(b) El encuentro en T_F.** Con $g(\\varepsilon_F)=\\frac{3N}{2\\varepsilon_F}$: $\\chi_{Pauli}=\\frac32\\frac{N\\mu_B^2}{\\varepsilon_F}=\\frac32\\frac{N\\mu_B^2}{k_BT_F}$. La de Curie evaluada en $T=T_F$ es $\\frac{N\\mu_B^2}{k_BT_F}$: difieren en el factor $\\frac32$ — el residuo de la forma del DOS ($\\varepsilon^{1/2}$) que sobrevive de la integral.',
        '**La lectura del factor.** Las dos leyes se tocan (salvo el 3/2) exactamente en $T=T_F$: la frontera donde el gas deja de ser degenerado. El factor $\\frac32$ no es un accidente: es $\\frac{\\varepsilon_F}{N}g(\\varepsilon_F)$, la fracción de estados en la superficie — la misma estructura que aparece en $\\bar\\varepsilon=\\frac35\\varepsilon_F$ y en el $\\frac{\\pi^2}2$ del $C_V$ (Nota 27). Para $T\\ll T_F$ las leyes se separan como $\\frac T{T_F}$: el metal real vive siempre del lado de Pauli.',
      ],
    },
    {
      id: 'ej28-4',
      title: 'El cierre 27↔28: dos leyes, un solo g(ε_F)',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El ejercicio integrador del bloque Fermi: demuestre que el MISMO $g(\\varepsilon_F)$ produce las dos leyes macroscópicas del gas degenerado — $C_V=\\frac{\\pi^2}2Nk\\frac T{T_F}$ (Nota 27) y $\\chi=\\mu_B^2g(\\varepsilon_F)$ (Nota 28) — y explique en palabras el heurístico compartido: «solo la vecindad de $\\varepsilon_F$ responde». ¿Qué verifica experimentalmente el par $\\gamma T$ + $\\chi$ constante en un metal?',
      hint: 'Una propiedad térmica (calentar) y una de respuesta (alinear): en ambas, la población activa es g(ε_F) por una ventana de energía.',
      solution: [
        '**La propiedad térmica (27).** Al calentar, la nube de Fermi solo se deforma en una ventana $\\sim k_BT$ alrededor de $\\varepsilon_F$: los electrones que ganan energía son $\\sim g(\\varepsilon_F)\\,k_BT$, cada uno ganando $\\sim k_BT$: $\\Delta U\\sim g(\\varepsilon_F)(k_BT)^2$, y $C_V=\\frac{\\partial U}{\\partial T}\\sim g(\\varepsilon_F)\\,k_B^2T$. El cálculo exacto de la Nota 27 (vía las $f_n$ y $\\zeta(2)=\\frac{\\pi^2}6$) convierte el $\\sim$ en $\\frac{\\pi^2}2$: $C_V=\\frac{\\pi^2}2Nk\\frac T{T_F}$, lineal en $T$.',
        '**La propiedad magnética (28).** Al encender $B$, las dos esferas de Fermi se corren en $\\mp\\mu_BB$ y SOLO los estados de la banda $\\mu_BB$ alrededor de $\\varepsilon_F$ pueden cambiar de orientación (los profundos están bloqueados por Pauli): el desbalance es $\\sim g(\\varepsilon_F)\\,\\mu_BB$ por unidad de energía, y $M=\\mu_B\\left(N_\\uparrow-N_\\downarrow\\right)\\approx\\mu_B^2g(\\varepsilon_F)B$ — el cálculo exacto de la pág. 4 (con su $\\frac32$ del binomio absorbido en $g(\\varepsilon_F)=\\frac{3N}{2\\varepsilon_F}$).',
        '**El heurístico compartido.** En ambos casos la población activa es $g(\\varepsilon_F)\\times$(ventana de energía): ventana térmica $k_BT$ para el calor, ventana de campo $\\mu_BB$ para el espín. Por eso ambas respuestas son proporcionales a $g(\\varepsilon_F)$ — y $g(\\varepsilon_F)$ no depende de $T$: de ahí el $\\gamma T$ (la ventana crece con $T$) y el $\\chi$ constante (la ventana la fija $B$).',
        '**La verificación experimental.** El par $\\left(\\gamma=\\frac{\\pi^2}2\\frac{Nk}{T_F},\\ \\chi=\\mu_B^2\\frac{3N}{2\\varepsilon_F}\\right)$ son DOS números medibles que dependen de las MISMAS dos cantidades microscópicas ($N$, $\\varepsilon_F$): medir ambos y encontrar consistencia es la doble firma experimental del gas de Fermi degenerado — el cierre del bloque 25–28 que la plataforma puede mostrar en una sola vista.',
      ],
    },
  ],

  applications: [
    'La **doble firma del gas degenerado**: el $\\gamma T$ de la Nota 27 y el $\\chi=\\mu_B^2g(\\varepsilon_F)$ de esta nota salen del MISMO $g(\\varepsilon_F)$ — la pareja de mediciones más limpia para confirmar el modelo de electrones libres en un metal (y la «ficha doble» que la orientación del lote pide compartir widget).',
    'El **criterio de signo** que cierra la nota ($\\chi>0$ paramagnético) es la puerta a la clasificación de materiales: paramagnéticos (espín, Pauli), diamagnéticos (Landa orbital, iones) — el metal real es la suma de las tres piezas y el cobre resulta netamente diamagnético (el hueco consciente de la nota, marcado como complemento Landau–Lifshitz: $\\chi_{total}=\\frac23\\mu_B^2g(\\varepsilon_F)+\\chi_{iones}$).',
    'La **familia de Langevin/Brillouin**: el $\\tanh(\\beta\\mu_BB)$ de la pág. 3 es el caso $J=\\frac12$ de la función de Langevin clásica — el puente con el magnetismo de momentos localizados (sales paramagnéticas), donde la ley de Curie SI manda porque no hay mar de Fermi que bloquee nada (complemento fuera de la nota).',
    'El **cierre circular del curso**: la Nota 32 (matriz densidad) puede re-derivar el $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ desde el operador de espín $\\frac12$ — el ejercicio integrador 28↔32 que la orientación del lote señala: el curso termina re-leyendo sus primeros resultados con las herramientas operatoriales.',
  ],

  synthesis: [
    'Un gas de electrones en $\\vec B$ sufre DOS efectos: la fuerza de Lorentz (perpendicular a $\\vec v$: no hay trabajo, no entra en la energía) y el acoplamiento espín-campo $\\varepsilon_{spin}=\\mu_BB\\,m_s$ — todo el paramagnetismo de la nota sale del segundo.',
    'Las dos orientaciones de espín son DOS gases de Fermi con espectros corridos en $\\mp\\mu_BB$: $\\frac{N_{\\uparrow,\\downarrow}}V=\\frac1{\\lambda^3}f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)$, y la magnetización es el balance de momentos $M=\\mu_B(N_\\uparrow-N_\\downarrow)$ — recuadrado en la pág. 2.',
    'A alta T y bajo B ($z\\ll1$): $f_{3/2}\\approx$ argumento, el cociente sinh/cosh entrega $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ y la serie del $\\tanh$ la **ley de Curie** $\\chi=\\frac{N\\mu_B^2}{kT}$ — recuadrada en la pág. 3 (grafía del profesor: «Currie»).',
    'A baja T ($\\beta\\mu\\gg1$): el término líder de Sommerfeld por orientación, la identidad de $\\Gamma(5/2)$ y el binomio (la parte par se cancela) entregan $M\\approx\\mu_B^2g(\\varepsilon_F)B$ — recuadrado en la pág. 4 con el $g(\\varepsilon_F)$ circulado: la **susceptibilidad de Pauli** $\\chi=\\mu_B^2g(\\varepsilon_F)$, CONSTANTE.',
    'La lectura microscópica (pág. 5): el principio de Pauli bloquea a los electrones profundos — solo la superficie de Fermi puede re-orientarse; esa es la razón de que $\\chi$ no caiga con $1/T$ y de que la población activa sea $g(\\varepsilon_F)\\times$ ventana y no $N$.',
    'El cierre del bloque: $C_V=\\frac{\\pi^2}2Nk\\frac T{T_F}$ (27) y $\\chi=\\mu_B^2g(\\varepsilon_F)$ (28) — las dos propiedades macroscópicas del gas degenerado, un solo $g(\\varepsilon_F)$: la doble firma experimental del gas de Fermi; y el criterio de signo $\\chi>0$ define el paramagnetismo.',
  ],

  syllabus: 'U4 · Tema 29',
  provenance:
    'Base: Nota 28 del profesor (5 págs., sin fecha visible — ventana entre la 27, ~7-5-2025, y la 29, 15-5-2025), analizada en statistical-knowledge/notes/NOTA_28.md y transcrita en TRANS-L3-N28.md. El cuerpo de la clase (viñeta, montaje, derivación, pistas) sigue el apunte página a página, con sus recuadros citados (M=μ_B(N↑−N↓), pág. 2; ley de Curie, pág. 3; M≈μ_B²g(ε_F)B, pág. 4) y sus erratas conservadas y documentadas (grafía «Currie» ×2, z↔2, fracción 2/2 tachada, u por μ, M=∂U/∂B sin el signo menos estándar). Los ejemplos 1–2 completan cadenas del propio pizarrón del profesor (págs. 2–3 y 4); el ejemplo 3 (números de cobre) y los ejercicios son complementos propios conforme a los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md §F de la Nota 28; el diamagnetismo de Landau y la función de Langevin se citan expresamente como complementos fuera de la nota. Etiqueta de sílabo verificada contra assessments/EVAL_SYLLABUS.md (notas 22–32 ⇒ temas 23–33: paramagnetismo = U4 · Tema 29).',
}
