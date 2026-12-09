// ════════════════════════════════════════════════════════════════════════════
// NOTA 20 — EINSTEIN'S MODEL FOR THE HEAT CAPACITY OF AN ATOMIC CRYSTAL
// ════════════════════════════════════════════════════════════════════════════
// Clase manuscrita (6 págs., dos temas: 1) el cristal de Einstein completo;
// 2) estados vs niveles y la q_elec con las tablas de Moore). Sin fecha de
// clase visible en las marcas de página. Contenido construido SOLO a partir
// de statistical-knowledge/notes/NOTA_20.md (secciones C.1–C.7, lagunas de F
// y anexo de erratas). El manuscrito mezcla h/ħ (espectro con ħω, páginas
// 2–4 con hω — errata 1): aquí se unifica a ħω, salvo el dato del diamante
// ω=2.75×10¹³ s⁻¹, que es una FRECUENCIA ν (λ=c/ν con λ=c/ω en el apunte) y
// da θ_E=hν/k≈1320 K (= Example 17-3 de McQuarrie, Nota 18a). El tercer
// exponente de q_elec(H) transcrito (85129.242) difiere del 82259.272 de la
// tabla — errata registrada, conservada ambas cifras.

import type { SmLesson } from '../types'

export const LESSON_20: SmLesson = {
  id: 'sm-20',
  nota: 'Nota 20',
  originalTitle: "Einstein's Model Heat Capacity Crystal",
  lote: 2,
  order: 13,
  title: "El modelo de Einstein: la capacidad calorífica del cristal",
  tagline: "La red de 3N osciladores distinguibles: Q=q^{3N} sin N!, la C_V de Einstein y el dato del diamante — la primera validación experimental del curso.",
  difficulty: 2,
  pages: 6,
  figure: 'crystal',
  vignette:
    'Es la **primera aplicación a un sistema que no es un gas** — y la primera del curso donde la cuantización cambia una magnitud macroscópica medible. El modelo es de una economía radical: un cristal atómico son $N$ átomos localizados en los sitios de la red, cada uno vibra como un oscilador armónico 3D, y «because all the atomic sites are identical Einstein assumed that each atom vibrated with the same frequency» — UNA sola $\\omega$ para todo el cristal. Con la $q$ del oscilador (la serie geométrica que la Nota 18 estrenó con la $\\Xi^{BE}$) y la maquinaria $U=-\\partial\\ln Q/\\partial\\beta$ de la Nota 19, la $C_V$ del sólido sale en media página. El clásico esperaría la constante de Dulong–Petit; el resultado de Einstein DEPENDE de la temperatura y tiende a $3R$ solo a $T$ alta — el congelamiento cuántico de los modos que la física clásica no podía explicar.\n\nLa decisión estructural de la nota está en una frase que el profesor escribe (y defiende contra su propia primera tentativa, tachada en el original): «Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!» — la $Q$ del cristal es $q^{3N}$ SIN el $N!$ que el gas ideal sí necesitaba. La distinguibilidad de SITIOS sustituye a la de partículas: la distinción más fina del curso, aplicada en una línea. Y el pago es experimental: el dato del diamante ($\\omega=2.75\\times10^{13}\\ \\mathrm{s^{-1}}$, convertido a la longitud de onda tangible $\\lambda=1.09\\times10^{-3}$ cm) y **la gráfica de $C_V/R$ contra $T$ con puntos experimentales** — la primera vez que un resultado del curso se valida contra datos.\n\nLa segunda mitad abre otra puerta: «states vs levels» — un ESTADO es una función de onda $\\Psi_n$; un NIVEL es una energía, y puede haber varios estados en el mismo nivel: la **degeneración** $g=2J+1$ de las tablas atómicas (la tabla de Moore del H y el He, cuarta fuente bibliográfica del curso). Con ella, la $q_{\\text{elec}}=g_{e_1}+g_{e_2}e^{-\\beta\\varepsilon_{e_2}}+\\cdots$ que la Nota 19 dejó anunciada queda construida — la pieza que completa la $q$ molecular del átomo.',
  setup: [
    'El modelo físico: un cristal atómico son $N$ átomos en los sitios de la red; cada átomo oscila armónicamente en 3D alrededor de su sitio; sitios idénticos ⇒ Einstein: la MISMA $\\omega$ para todos («because all the atomic sites are identical…»).',
    'El espectro del oscilador cuantizado: $\\varepsilon_n=\\left(n+\\frac12\\right)\\hbar\\omega$, $n=0,1,2,\\ldots$ (el manuscrito alterna $\\hbar\\omega$ en la pág. 1 con $h\\omega$ en las págs. 2–4 — mezcla documentada; aquí unificado a $\\hbar\\omega$).',
    'La herramienta de suma: la serie geométrica — $(e^{-\\alpha})^n=e^{-\\alpha n}$ y $\\sum_{n=0}^{\\infty}x^n=\\frac1{1-x}$ con $x=e^{-\\beta\\hbar\\omega}$ — la MISMA de la $\\Xi^{BE}$ de la Nota 18 pág. 8.',
    'Las recetas: $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ (Nota 19, pág. 9) y el paso a temperatura $C_V=\\left(\\frac{\\partial U}{\\partial T}\\right)_{N,V}$ vía la cadena $\\beta=1/kT$ (con el cuidado del signo: errata 5 del apunte).',
    'La constante del mol: $kN=R$ con $N$ el número de Avogadro — la $C_V$ se expresa con $R$.',
    'El dato del diamante: $\\omega=2.75\\times10^{13}\\ \\mathrm{s^{-1}}$ con $c=3\\times10^{10}$ cm/s ⇒ $\\lambda=c/\\omega=1.09\\times10^{-3}$ cm — la frecuencia abstracta traducida a longitud de onda (el $\\omega$ del dato es una frecuencia $\\nu$: la temperatura de Einstein resultante es $\\theta_E=h\\nu/k\\approx1320$ K).',
    'La distinción **estado/nivel**: un estado $n$ queda caracterizado por ($\\Psi_n$, $E_n$) con $\\Psi_n\\neq\\Psi_m$ si $n\\neq m$; un nivel queda caracterizado por la energía — puede haber varios estados del mismo nivel (degenerados).',
    'La degeneración atómica: $g=2J+1$ por nivel, con la notación espectroscópica de términos ${}^{2S+1}L_J$; las tablas de niveles (H, He) con energías en cm⁻¹ — referencia citada: «Ref. CEMoore "Atomic Energy Tables"».',
  ],
  derivation: {
    intro:
      'La cadena del cristal en cuatro movimientos: la $q$ del oscilador 1D por serie geométrica; la extensión a 3D y a $N$ átomos con la decisión estructural de NO dividir por $N!$ (sitios distinguibles); la energía interna con sus dos piezas (punto cero + térmica) y la $C_V$ con toda el álgebra; y el contraste con el experimento — el diamante, la gráfica, el límite de Dulong–Petit a $T$ alta (y el congelamiento a $T$ baja). Después, el segundo tema: estados vs niveles, la degeneración $g=2J+1$ y la $q_{\\text{elec}}$ con las tablas de Moore.',
    steps: [
      {
        title: 'El modelo: N osciladores en la red',
        text: 'El cristal atómico: $N$ átomos en sitios de red, cada uno un oscilador armónico 3D. La hipótesis de Einstein: como los sitios son todos idénticos, todos vibran con la MISMA $\\omega$ — una sola frecuencia para todo el sólido, la del material. QUÉ se hace: reducir el sólido a $3N$ osciladores idénticos. POR QUÉ: los átomos están localizados (no vuelan como en el gas) y la red fija la geometría de las vibraciones. QUÉ produce: un sistema de piezas independientes — terreno perfecto para funciones de partición.',
      },
      {
        title: 'La q del oscilador 1D: la serie geométrica',
        text: 'El espectro cuantizado $\\varepsilon_n=\\left(n+\\frac12\\right)\\hbar\\omega$ entra en $q=\\sum_ne^{-\\beta\\varepsilon_n}$; el punto cero factoriza y el resto es la serie geométrica (el repaso explícito del profesor: $(e^{-\\alpha})^n=e^{-\\alpha n}$):\n$$q_{h.o.}(T)=\\sum_{n=0}^{\\infty}e^{-\\beta(n+\\frac12)\\hbar\\omega}=e^{-\\frac\\beta2\\hbar\\omega}\\sum_{n=0}^{\\infty}\\left(e^{-\\beta\\hbar\\omega}\\right)^n=\\frac{e^{-\\frac\\beta2\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}$$\n«This is the partition function of a 1-D harmonic oscillator» — exactamente la $q$ vibratoria del McQuarrie (18.23, Nota 18p) y el ladrillo con que la Nota 23 releerá los fonones. QUÉ produce: la pieza elemental del modelo.',
      },
      {
        title: 'De 1D al cristal: Q = q^{3N} SIN N!',
        text: 'Tres dimensiones: $n=(n_x,n_y,n_z)$ y el espectro suma las tres direcciones ⇒ la $q$ 3D es el cubo: $q^{\\text{3D}}=(q_{h.o.})^3$. Los $N$ átomos: $Q=\\left[(q_{h.o.})^3\\right]^N=(q_{h.o.})^{3N}$. Y la decisión estructural, contra la primera tentativa que el propio profesor tacha en el original: «Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!» ⇒\n$$Q=\\left(\\frac{e^{-\\frac\\beta2\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}\\right)^{3N}$$\nQUÉ se hace: aplicar el contraste distinguible/indistinguible de la Nota 19 al caso nuevo. POR QUÉ: el átomo en el SITIO k-ésimo está etiquetado por su posición — los sitios son distinguibles aunque los átomos sean idénticos. QUÉ produce: la $Q$ del cristal — la misma estructura de la Ec. 17.28 de McQuarrie (el Example 17-3 de la 18a, aquí dictado por el profesor).',
      },
      {
        title: 'ln Q y U: punto cero + térmica (recuadrado)',
        text: 'De $\\ln Q=3N\\left\\{-\\frac\\beta2\\hbar\\omega-\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)\\right\\}$ y la receta $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$:\n$$U=\\frac{3N\\hbar\\omega}{2}+\\frac{3N\\hbar\\omega\\ e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}$$\n— **recuadrado por el profesor**, con dos anotaciones de significado físico dentro de la fórmula: la primera pieza es la **energía de punto cero** ($\\frac32N\\hbar\\omega$: la que queda a $T=0$, pura cuántica — la anotación del margen está garbled en la transcripción, «2 are port energy», probablemente «zero point energy») y la segunda «increase of vibrational energy with temperature» (en color): crece con $T$ desde 0 — es la parte TÉRMICA, la que absorbe calor. La forma equivalente del segundo término, $\\frac{3N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$, muestra que a $T\\to0$ se apaga y a $T$ alta crece linealmente (equipartición).',
      },
      {
        title: 'La derivada β→T y el álgebra de C_V',
        text: 'Para derivar contra $T$ hace falta la cadena (el apunte escribe $C_V=\\frac1{kT^2}\\left(\\frac{\\partial U}{\\partial\\beta}\\right)$ con el signo a medias — errata marcada; la línea siguiente, con el signo global menos, es la consistente): con $\\beta=1/kT$, $\\frac{\\partial}{\\partial T}=-\\frac1{kT^2}\\frac{\\partial}{\\partial\\beta}$. Sobre $U_{\\text{t}}=\\frac{3N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$, la regla del cociente del profesor (ambos términos a la vista):\n$$C_V=-\\frac{3N\\hbar\\omega}{kT^2}\\left[-\\frac{\\hbar\\omega\\ e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}-\\frac{\\hbar\\omega\\ e^{-2\\beta\\hbar\\omega}}{\\left(1-e^{-\\beta\\hbar\\omega}\\right)^2}\\right]$$\nQUÉ se hace: derivar $e^{-x}/(1-e^{-x})$ contra $\\beta$ (los dos términos de la regla del cociente, tal como el apunte los escribe). QUÉ produce: la expresión intermedia que solo pide simplificación.',
      },
      {
        title: 'La fórmula de Einstein para C_V',
        text: 'La simplificación: los dos corchetes se reúnen sobre denominador común — $e^{-x}(1-e^{-x})+e^{-2x}=e^{-x}$ con $x=\\beta\\hbar\\omega$ — y con $kN=R$:\n$$C_V=3R\\left(\\frac{\\hbar\\omega}{kT}\\right)^2\\frac{e^{-\\hbar\\omega/kT}}{\\left(1-e^{-\\hbar\\omega/kT}\\right)^2}$$\n— la **fórmula de Einstein** (idéntica a la $\\bar C_{V,\\text{vib}}$ de 18.26 multiplicada por 3 direcciones; equivalente a la forma estándar $3R\\left(\\frac{\\Theta_E}{T}\\right)^2\\frac{e^{\\Theta_E/T}}{\\left(e^{\\Theta_E/T}-1\\right)^2}$ con $\\Theta_E=\\hbar\\omega/k$). «Notice that $C_V$ depends upon the vibrational frequency $\\omega$. In the Einstein model $\\omega$ is a given frequency for a particular material» — el modelo es semiempírico: $\\omega$ se ajusta por material.',
      },
      {
        title: 'El diamante: el dato y la gráfica',
        text: 'El número: $\\omega=2.75\\times10^{13}\\ \\mathrm{s^{-1}}$; con $c=3\\times10^{10}$ cm/s: $\\lambda=c/\\omega=1.09\\times10^{-3}$ cm $=1.09\\times10^{-5}$ m — la frecuencia abstracta traducida a una longitud de onda tangible (el dato es una frecuencia $\\nu$: $\\theta_E=h\\nu/k=1320$ K — el mismo número del Example 17-3 de la 18a). La gráfica de la pág. 4: $C_V/R$ contra $T$ (escala 500–2000 K) con puntos experimentales subiendo hacia 3 — pie: «Einstein model for the heat capacity of diamond as a function of the temperature». Es la **primera validación teoría/datos del curso**: la curva de la fórmula pasa por los puntos del diamante con $\\omega$ como único parámetro.',
      },
      {
        title: 'T alta: la ley de Dulong–Petit recuperada',
        text: 'A $T$ alta, $\\frac{\\hbar\\omega}{kT}$ es pequeño y $e^{-\\hbar\\omega/kT}\\approx1-\\frac{\\hbar\\omega}{kT}+\\cdots$:\n$$C_V\\approx3R\\left(\\frac{\\hbar\\omega}{kT}\\right)^2\\frac{\\left(1-\\frac{\\hbar\\omega}{kT}\\right)}{\\left(1-1+\\frac{\\hbar\\omega}{kT}\\right)^2}\\approx3R$$\n«At high T $C_V\\approx3R$ **(Law of Dulong and Petit)**» — el resultado clásico recuperado como verificación: cada átomo aporta $3k$ ($\\frac12k$ cinética + $\\frac12k$ potencial, ×3 direcciones — equipartición clásica). El modelo de Einstein NO contradice a Dulong–Petit: lo contiene como límite, y corrige su fallo a $T$ baja.',
      },
      {
        title: 'T baja: el congelamiento cuántico',
        text: 'El complemento que la gráfica muestra y la nota no deriva: a $T\\to0$, $x=\\hbar\\omega/kT\\to\\infty$ y $1-e^{-x}\\to1$, así que $C_V\\to3Rx^2e^{-x}\\to0$ — **congelamiento exponencial**: con $kT\\ll\\hbar\\omega$ el primer estado excitado del oscilador está inalcanzable y no hay nada que absorber. Es la firma de la cuantización (la clásica daría $3R$ hasta $T=0$, en contradicción con el experimento y con la tercera ley de la Nota 13: sin estados accesibles, $C_V\\to0$). La pendiente exacta del congelamiento — $e^{-\\Theta_E/T}$ — será el punto débil que el modelo de Debye corregirá con $T^3$ (Nota 24): ahí el dato manda, no la fórmula.',
      },
      {
        title: 'Estados vs niveles: la degeneración',
        text: 'Nueva sección: «The electronic energy partition function for atoms — States vs levels». La ecuación de Schrödinger $\\hat H\\Psi_n=E_n\\Psi_n$: cada ESTADO $n$ es un par ($\\Psi_n$, $E_n$), y todas las $\\Psi_n$ son distintas; pero puede haber funciones de onda DISTINTAS con la MISMA energía — varios estados de un mismo NIVEL. «When several states have the same energy they are said to be **degenerate**. The number of states occupying the same level is called the degeneracy of the level and is labelled $g_e$». La tabla atómica (Atom · Electron configuration · Term Symbol ${}^{2S+1}L_J$ · Degeneracy $g=2J+1$ · Energy cm⁻¹): H con $1s\\ {}^2S_{1/2}$, $g=2$, $E=0$; niveles a 82258.907 y 82258.942 cm⁻¹ (g=2 cada uno) y 82259.272 cm⁻¹ (g=4); He $1s^2\\ {}^1S_0$, $g=1$, $E=0$, y niveles a 159 850.318 (g=3) y 166 271.700 cm⁻¹ (g=1) — «Ref. CEMoore "Atomic Energy Tables"», la cuarta fuente bibliográfica del curso (tras McQuarrie, Greiner, Reif).',
      },
      {
        title: 'La q_elec: suma sobre niveles con peso g',
        text: 'La consecuencia para la función de partición: hay que sumar sobre NIVELES, pesando cada uno por su degeneración — la suma sobre estados contaría cada nivel $g_e$ veces de golpe:\n$$q_{\\text{elec}}(T)=g_{e_1}e^{-\\beta\\varepsilon_{e_1}}+g_{e_2}e^{-\\beta\\varepsilon_{e_2}}+\\cdots$$\nY con la convención $\\varepsilon_{e_1}\\equiv0$ (excitaciones medidas desde el fundamental; $e^{-\\beta\\cdot0}=1$):\n$$q_{\\text{elec}}(T)=g_{e_1}+g_{e_2}e^{-\\beta\\varepsilon_{e_2}}+\\cdots$$\nEl ejemplo del hidrógeno con los números de la tabla: $q_{\\text{elec}}(H)=2+2e^{-\\beta\\cdot82258.907}+2e^{-\\beta\\cdot82258.942}+4e^{-\\beta\\cdot85129.242}+\\cdots$ — con cm⁻¹ en el exponente; el tercer exponente transcrito difiere del 82259.272 de la tabla (errata registrada). Con $k=0.695\\ \\mathrm{cm^{-1}K^{-1}}$: a 300 K cada $\\beta\\varepsilon$ vale $\\sim\\frac{82259}{0.695\\times300}\\approx395$ — $e^{-395}$ es cero para todo propósito: los términos excitados mueren a temperatura ambiente y $q_{\\text{elec}}\\approx g_{e_1}$. La pieza electrónica de la $q$ molecular (Nota 19, pág. 6) queda construida.',
      },
    ],
  },
  keyResults: [
    { label: 'q del oscilador armónico', latex: 'q_{h.o.}(T)=\\frac{e^{-\\frac\\beta2\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}', note: 'Pág. 2: serie geométrica (la de Ξ^BE, Nota 18) — el ladrillo vibracional de todo el curso (= 17.28 de McQuarrie y 18.23).' },
    { label: 'Q del cristal SIN N!', latex: 'Q=\\left(\\frac{e^{-\\frac\\beta2\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}\\right)^{3N}', note: 'Pág. 2: «the lattice sites are distinguishable… no need to divide Q by N!» — el contraste estructural con el gas ideal de la Nota 19.' },
    { label: 'U del cristal (recuadrado)', latex: 'U=\\frac{3N\\hbar\\omega}2+\\frac{3N\\hbar\\omega\\ e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}', note: 'Pág. 3: punto cero (permanente) + térmica (crece con T) — las dos piezas con su lectura física anotada en color.' },
    { label: 'C_V de Einstein', latex: 'C_V=3R\\left(\\frac{\\hbar\\omega}{kT}\\right)^2\\frac{e^{-\\hbar\\omega/kT}}{\\left(1-e^{-\\hbar\\omega/kT}\\right)^2}', note: 'Pág. 4: la fórmula del modelo (= 17.29 de McQuarrie); depende de ω, el parámetro por material.' },
    { label: 'Dulong–Petit a T alta', latex: 'C_V\\ \\xrightarrow[{T\\gg\\Theta_E}]{}\\ 3R=24.9\\ \\mathrm{J\\,K^{-1}mol^{-1}}', note: 'Pág. 4, con e^x≈1+x: la ley clásica recuperada como límite — equipartición (½kT+½kT por dirección).' },
    { label: 'Congelamiento a T baja', latex: 'C_V\\ \\xrightarrow[{T\\ll\\Theta_E}]{}\\ 3R\\left(\\frac{\\Theta_E}{T}\\right)^2e^{-\\Theta_E/T}\\to0', note: 'Visible en la gráfica; la derivación del límite es desarrollo didáctico — la tercera ley de la Nota 13 hecha capacidad calorífica.' },
    { label: 'La temperatura de Einstein del diamante', latex: '\\theta_E=\\frac{h\\nu}{k}=\\frac{h\\,(2.75\\times10^{13}\\ \\mathrm{s^{-1}})}{k}\\approx1320\\ \\mathrm K,\\qquad\\lambda=\\frac c\\nu=1.09\\times10^{-3}\\ \\mathrm{cm}', note: 'El dato del apunte es una frecuencia ν (λ=c/ν): θ_E coincide con el Example 17-3 de la 18a.' },
    { label: 'q_elec con degeneraciones', latex: 'q_{\\text{elec}}(T)=g_{e_1}+g_{e_2}e^{-\\beta\\varepsilon_{e_2}}+\\cdots\\qquad(g=2J+1)', note: 'Pág. 6: suma sobre NIVELES con peso g; con βε≈395 a 300 K, q_elec≈g_{e1} salvo halógenos (18p, Ex. 18-1).' },
  ],
  hints: [
    {
      id: 'h20-1',
      kind: 'reconocimiento',
      title: 'Por qué el cristal no divide por N!',
      text: 'La frase-clave de la nota merece desplegarse: «Since the locations of the lattice sites… are distinguishable, there is no need to divide Q by N!». Es la aplicación directa del contraste de la Nota 19 — pero con un giro: lo distinguible no son las partículas, son los SITIOS.',
      application: {
        steps: [
          { title: 'El gas de la Nota 19', text: 'Átomos idénticos volando en el volumen: reordenar N partículas no da un estado nuevo ⇒ dividir por $N!$ (en el límite clásico). La indistinguibilidad vive en las partículas.' },
          { title: 'El cristal aquí', text: 'Átomos idénticos PERO clavados cada uno en su sitio: el «átomo del sitio k» es etiquetable por su posición — el reordenamiento no existe ni siquiera como posibilidad. Con etiquetas efectivas, $Q=q^{3N}$ limpio.' },
          { title: 'La regla general', text: 'La pregunta correcta nunca es «¿divido por $N!$?» sino «¿quiénes son los individuos distinguibles del sistema?»: partículas (gas ⇒ $N!$), sitios (cristal ⇒ nada), orientaciones moleculares (18p ⇒ $\\sigma$). Tres manifestaciones del mismo principio de conteo.' },
        ],
      },
    },
    {
      id: 'h20-2',
      kind: 'tecnica',
      title: 'La serie geométrica, reciclada con verificación numérica',
      text: 'La misma herramienta de la $\\Xi^{BE}$ (Nota 18): $\\sum_{n=0}^{\\infty}x^n=\\frac1{1-x}$ con $x=e^{-\\beta\\hbar\\omega}$. Conviene verificarla una vez con números para confiar en ella para siempre — y para ver cuándo NO se puede reemplazar por una integral.',
      application: {
        steps: [
          { title: 'La factorización del punto cero', text: '$q=e^{-\\beta\\hbar\\omega/2}\\left(1+e^{-\\beta\\hbar\\omega}+e^{-2\\beta\\hbar\\omega}+\\cdots\\right)$: el primer factor es constante (no afectará $C_V$), la serie es la geométrica con razón $x=e^{-\\beta\\hbar\\omega}<1$ — converge SIEMPRE.' },
          { title: 'Verifica con números', text: 'Con $x=\\frac{\\theta_E}{T}=\\frac{1320}{300}=4.4$ (diamante a 300 K): la suma parcial $1+e^{-4.4}+e^{-8.8}+\\cdots=1+0.0123+0.00015+\\cdots=1.0125$ contra la forma cerrada $\\frac1{1-0.0123}=1.0125$ ✓ — con DOS términos ya coincide en la cuarta cifra: el oscilador cuántico está congelado en su fundamental.' },
          { title: 'Y por qué NO integral', text: 'A $T=300$ K el espaciamiento es $\\theta_E\\sim10^3$ K: los niveles están MUY separados frente a $kT$ — la suma→integral de la Nota 19 daría un disparate (es el Problem 18-16 de McQuarrie/18p). El oscilador exige la suma exacta: por eso aquí la serie geométrica es la técnica correcta.' },
        ],
      },
    },
    {
      id: 'h20-3',
      kind: 'tecnica',
      title: 'La derivación de C_V, limpia y paso a paso',
      text: 'La pág. 3 del apunte comprime el cálculo con la regla del cociente a medias (y un signo con errata). La cadena limpia, que el examen puede pedir completa.',
      application: {
        steps: [
          { title: 'Cambia de variable con la cadena', text: 'Con $\\beta=1/kT$: $C_V=\\frac{\\partial U}{\\partial T}=\\frac{d\\beta}{dT}\\frac{\\partial U}{\\partial\\beta}=-\\frac1{kT^2}\\frac{\\partial U}{\\partial\\beta}$ — el signo menos de la cadena compensa los que vienen.' },
          { title: 'Deriva U_θ = 3Nħω/(e^{βħω}−1)', text: '$\\frac{\\partial}{\\partial\\beta}\\frac{1}{e^{\\beta\\hbar\\omega}-1}=-\\frac{\\hbar\\omega\\,e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}$, así que $\\frac{\\partial U}{\\partial\\beta}=-3N\\hbar\\omega\\cdot\\frac{\\hbar\\omega\\,e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}$ — el cuadrado del denominador ES la regla del cociente.' },
          { title: 'Reúne y simplifica', text: '$C_V=\\frac{3N\\hbar\\omega}{kT^2}\\cdot\\frac{\\hbar\\omega\\,e^{\\beta\\hbar\\omega}}{\\left(e^{\\beta\\hbar\\omega}-1\\right)^2}=3R\\left(\\frac{\\hbar\\omega}{kT}\\right)^2\\frac{e^{-\\hbar\\omega/kT}}{\\left(1-e^{-\\hbar\\omega/kT}\\right)^2}$ — con $N=N_A$ y $kN_A=R$; la última igualdad multiplica arriba y abajo por $e^{-2\\beta\\hbar\\omega}$.' },
        ],
      },
    },
    {
      id: 'h20-4',
      kind: 'interpretacion',
      title: 'El punto cero calienta nada',
      text: 'El matiz fino de la pág. 3: $U$ contiene $\\frac32N\\hbar\\omega$ — una energía enorme e ineludible — pero $C_V$ no la siente para nada. La anotación en color del profesor («increase of vibrational energy with temperature») apunta solo al segundo término.',
      application: {
        steps: [
          { title: 'La cuenta estructural', text: '$C_V=\\frac{\\partial U}{\\partial T}$ y el punto cero NO depende de $T$: su derivada es exactamente cero. La energía de punto cero es un pedestal fijo — visible en $U$, invisible en el calor.' },
          { title: 'Por qué es importante', text: 'Filosóficamente: la parte más grande de la energía del cristal a temperatura ambiente es cuántica PURA ($\\frac32N\\hbar\\omega$ con $\\theta_E\\sim10^3$ K), y sin embargo los calorímetros no la ven — solo miden el margen térmico encima del pedestal.' },
          { title: 'El eco en 18p', text: 'La misma estructura aparece en el $\\bar U$ del diatómico (18.40 de McQuarrie): $R\\frac{\\Theta_{\\text{vib}}}{2}$ fijo + térmica variable; y el Problem 18-36 lo formaliza: cambiar el cero de energía desplaza $U$ en una constante y NO toca ni $P$ ni $C_V$.' },
        ],
      },
    },
    {
      id: 'h20-5',
      kind: 'interpretacion',
      title: 'El 3R de Dulong–Petit ES equipartición',
      text: 'El límite de $T$ alta no es un milagro algebraico: es la equipartición clásica contada de nuevo — y entenderlo así explica de un golpe POR QUÉ falla a $T$ baja (la tesis de Einstein).',
      application: {
        steps: [
          { title: 'La cuenta clásica', text: 'Cada átomo: 3 direcciones × (cinética cuadrática + potencial cuadrática) = 6 términos de $\\frac12kT$ ⇒ $3kT$ por átomo, $C_V=3Nk=3R$ — exactamente el límite de la fórmula de Einstein con $e^x\\approx1+x$. La Nota 19 lo enunció para la traslación ($\\frac12RT$ por dirección); aquí reaparece para la vibración.' },
          { title: 'Por qué la clásica falla a T baja', text: 'La equipartición reparte $\\frac12kT$ por coordenada SIN preguntar si el sistema puede absorberla. La cuántica pone un piso ($\\frac12\\hbar\\omega$ ya ocupado) y un escalón ($\\hbar\\omega$ para el primer excitado): con $kT\\ll\\hbar\\omega$ no hay escalón alcanzable — el modo está congelado y su $C_V$ muere exponencialmente.' },
          { title: 'El diagnóstico de Einstein', text: 'El problema clásico de $C_V$ de sólidos (Dulong–Petit constante, fallaba para diamante y a baja $T$) queda diagnosticado: los modos de alta frecuencia se congelan; $\\omega$ es el termómetro del congelamiento. El dato del diamante ($\\theta_E\\approx1320$ K) explica por qué a 300 K su $C_V$ sigue muy por debajo de $3R$ — el diamante es un sólido «frío» incluso a temperatura ambiente.' },
        ],
      },
    },
    {
      id: 'h20-6',
      kind: 'tecnica',
      title: 'θ_E del diamante: la gráfica hecha cálculo',
      text: 'La gráfica de la pág. 4 se puede leer con regla y con lápiz: la $\\theta_E$ del dato ($1320$ K) predice EN QUÉ rango de $T$ el diamante recupera Dulong–Petit — la lectura cuantitativa que el ejercicio de la clase pide.',
      application: {
        steps: [
          { title: 'Calcula θ_E', text: 'El dato $\\nu=2.75\\times10^{13}$ Hz es frecuencia: $\\theta_E=\\frac{h\\nu}{k}=\\frac{6.626\\times10^{-34}\\times2.75\\times10^{13}}{1.381\\times10^{-23}}=1320$ K — la misma del Example 17-3 de la 18a; la $\\lambda=1.09\\times10^{-3}$ cm del apunte es la onda asociada a esa frecuencia ($c/\\nu$).' },
          { title: 'El 90 % de 3R', text: '$\\frac{C_V}{3R}=x^2\\frac{e^{-x}}{(1-e^{-x})^2}$ con $x=\\theta_E/T$: resolviendo $=0.9$ sale $x\\approx1.15$ ⇒ $T\\approx\\frac{\\theta_E}{1.15}\\approx1150$ K. La escala horizontal de la gráfica (500–2000 K) es exactamente esa ventana: el diamante asciende hacia 3 en ese rango — la gráfica y la $\\theta_E$ cuentan la misma historia.' },
          { title: 'El chequeo a 300 K', text: 'Con $x=4.4$: $\\frac{C_V}{3R}=\\frac{19.4\\times0.0123}{(0.9877)^2}\\approx0.24$ ⇒ $C_V\\approx0.73R\\approx6$ J·K⁻¹·mol⁻¹ — el orden del valor medido del diamante a temperatura ambiente (~6 J·K⁻¹·mol⁻¹): el modelo funciona donde la clásica daba 25.' },
        ],
      },
    },
    {
      id: 'h20-7',
      kind: 'verificacion',
      title: 'Los dos límites como banco de control',
      text: 'La fórmula de Einstein tiene dos testigos que nunca fallan — conviene tenerlos a mano para cualquier fórmula de $C_V$: el límite clásico (equipartición) y el límite cuántico (tercera ley).',
      application: {
        steps: [
          { title: 'T → ∞', text: '$x\\to0$: $x^2\\frac{e^{-x}}{(1-e^{-x})^2}\\to\\frac{x^2(1-x)}{x^2}\\to1$ ⇒ $C_V\\to3R$ ✓ — toda fórmula de $C_V$ con modos cuantizados debe morir en equipartición a $T$ alta; si no, hay un error de conteo de grados de libertad.' },
          { title: 'T → 0', text: '$x\\to\\infty$: $e^{-x}$ gana a todo ⇒ $C_V\\to3Rx^2e^{-x}\\to0$ ✓ — la tercera ley de la Nota 13 en su forma calorífica: sin estados accesibles no hay absorción. (Una $C_V$ clásica constante violaría esto — el fallo histórico que motivó a Einstein.)' },
          { title: 'El patrón del curso', text: 'La MISMA estructura reaparecerá en Debye ($T^3$, Nota 24), en el gas de Fermi ($\\gamma T$, Notas 26–27) y en el gas de fotones ($T^4$, Nota 22): límite clásico arriba, tercera ley abajo, y la física en la transición. Verificar los dos extremos es la higiene mínima de cualquier derivación.' },
        ],
      },
    },
    {
      id: 'h20-8',
      kind: 'reconocimiento',
      title: 'Estados vs niveles: el ejemplo mínimo contable',
        text: 'Antes de las tablas de Moore conviene el conteo con las manos (la laguna didáctica que la nota deja implícita): la distinción estado/nivel es la clave para no contar dos veces en $q_{\\text{elec}}$.',
      application: {
        steps: [
          { title: 'El sistema mínimo', text: 'Tres estados $\\Psi_1,\\Psi_2,\\Psi_3$ con $E_1=E_2=\\varepsilon_a$ y $E_3=\\varepsilon_b$: DOS niveles ($a$ con $g=2$, $b$ con $g=1$). La suma sobre ESTADOS: $e^{-\\beta\\varepsilon_a}+e^{-\\beta\\varepsilon_a}+e^{-\\beta\\varepsilon_b}$; la suma sobre NIVELES con peso: $2e^{-\\beta\\varepsilon_a}+1\\,e^{-\\beta\\varepsilon_b}$ — idénticas.' },
          { title: 'El error que evita', text: 'Sumar estados SIN degeneración daría $e^{-\\beta\\varepsilon_a}+e^{-\\beta\\varepsilon_b}$ — el nivel $a$ queda contado a medias. La regla: $q=\\sum_{\\text{niveles}}g_j\\,e^{-\\beta\\varepsilon_j}$ — la $g$ está DENTRO de la suma, multiplicando.' },
          { title: 'La notación espectroscópica', text: 'En las tablas, $g=2J+1$ viene del momento angular: el término ${}^{2S+1}L_J$ tiene $2J+1$ valores de $m_J$ con la misma energía (H: ${}^2S_{1/2}$ ⇒ $g=2$; He: ${}^1S_0$ ⇒ $g=1$). Las energías en cm⁻¹ se convierten con $k=0.695\\ \\mathrm{cm^{-1}K^{-1}}$ — la misma contabilidad del Example 18-1 de la 18p.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e20-1', q: 'Derive $q_{h.o.}=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}$ desde el espectro $\\varepsilon_n=(n+\\frac12)\\hbar\\omega$ indicando qué herramienta usa y por qué aquí NO vale la aproximación suma→integral.', hintIndex: 1 },
    { id: 'e20-2', q: 'Explique por qué la $Q$ del cristal de Einstein NO lleva el factor $N!$ («the lattice sites are distinguishable»), contrastando con el gas ideal de la Nota 19.', hintIndex: 0 },
    { id: 'e20-3', q: 'Desde $Q=\\left(\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}\\right)^{3N}$, derive $U$ (identificando la energía de punto cero y la térmica) y la fórmula de Einstein para $C_V$.', hintIndex: 2 },
    { id: 'e20-4', q: 'Demuestre el límite de Dulong–Petit ($C_V\\to3R$ a $T$ alta) y el congelamiento ($C_V\\to0$ a $T$ baja), e interprete ambos con equipartición y tercera ley.', hintIndex: 4 },
    { id: 'e20-5', q: 'Con el dato del diamante ($\\nu=2.75\\times10^{13}$ s⁻¹), calcule la temperatura de Einstein y estime a qué temperatura alcanza el 90 % de $3R$; compare con el rango de la gráfica del apunte.', hintIndex: 5 },
    { id: 'e20-6', q: 'Construya $q_{\\text{elec}}(H)$ desde la tabla de niveles (g = 2, 2, 2, 4) y decida a qué temperaturas los términos excitados son despreciables; explique la distinción estados/niveles que la construcción usa.', hintIndex: 7 },
  ],
  commonMistakes: [
    'Dividir por $N!$ la $Q$ del cristal: los átomos son idénticos pero los SITIOS son distinguibles — «there is no need to divide Q by N!». El $N!$ es de partículas intercambiables, no de partículas localizadas.',
    'Esperar que la energía de punto cero contribuya a $C_V$: es constante frente a $T$, su derivada es cero — visible en $U$, invisible en el calor (la anotación en color del apunte apunta solo al término térmico).',
    'Mezclar h y ħ: el dato del diamante $2.75\\times10^{13}$ s⁻¹ es una FRECUENCIA ν (el apunte calcula λ=c/ν) — la escala correcta es $h\\nu/k=1320$ K; escribir $\\hbar\\nu/k$ baja la temperatura de Einstein en un factor $2\\pi$ y rompe la comparación con la gráfica.',
    'Perder el signo de la cadena $\\beta\\leftrightarrow T$: $\\frac{\\partial}{\\partial T}=-\\frac1{kT^2}\\frac{\\partial}{\\partial\\beta}$ — el apunte mismo deja el signo a medias en la pág. 3 (errata registrada); la línea con el signo global menos es la consistente.',
    'Sumar estados en vez de niveles en $q_{\\text{elec}}$ (o niveles sin el peso $g$): la degeneración $g=2J+1$ multiplica DENTRO de la suma — sin ella el nivel queda contado a medias.',
    'Tomar Dulong–Petit como válido a toda temperatura: es el límite $T\\gg\\Theta_E$; para el diamante ($\\Theta_E\\approx1320$ K) a 300 K se está en pleno congelamiento ($C_V\\approx0.24\\times3R$) — la gráfica del apunte lo muestra.',
  ],
  prerequisites: ['sm-19', 'sm-18', 'sm-18a'],
}
