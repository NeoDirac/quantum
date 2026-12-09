// ════════════════════════════════════════════════════════════════════════════
// NOTA 30 — BOSE GAS AND BOSE EINSTEIN CONDENSATION (clase completa — Lote 3)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 30 del profesor (9 págs., sin fecha visible — sigue a la 29 del
// 15-5-2025), analizada en statistical-knowledge/notes/NOTA_30.md y transcrita
// en transcripts/TRANS-L3-N30.md. Cabecera validada contra NOTES_INDEX.md (id,
// nota, originalTitle «Bose Gas and Bose Einstein Condensation», lote 3,
// order 23, pages 9, figure, prerrequisitos 29–25–13pp). Cuerpo construido SOLO
// a partir del análisis de la nota + DIDACTIC_ORIENTATION.md (§Lote 3) +
// PROFESSOR_METHODOLOGY.md (§9) + topics/QUANTUM_GASES_AND_BEC.md.
//
// LA CADENA BEC (29→30: polilogaritmos, T_c, ζ(3/2)=2.612, fracción de
// condensado) ES DE PROBABILIDAD ALTÍSIMA EN EL EXAMEN FINAL (EVAL_STYLE §4:
// HW5 P7–P9 + notas 30–31): máxima rigurosidad, sin saltos.
//
// Fidelidad: se citan los recuadros y marcas del profesor (el virial con su
// frase «ideal gas plus the virial coefficient», la advertencia notacional
// g_n(z) vs g(ε), la gráfica-anuncio de C_V, el ancla experimental 1995/2001).
// Deslices del ORIGINAL verificados contra el PDF (documentados, NO
// propagados): «The limit of 1 is attained because z<0» (debe ser z≤1), la
// grafía ξ por ζ, la Z mayúscula por z, y el símbolo ε para la energía TOTAL
// de la pág. 2 (colisión con la ε monopartícula: aquí se escribe E). La pág. 8
// anuncia como anexo la Nobel Lecture de Cornell (2002) — NO entregada; el
// anexo recibido es la lecture de Schwartz (30p): discrepancia registrada.
// La pág. 9 deja el cálculo de g_{1/2}(z) a medias: la Nota 31 lo completa.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLesson } from '../types'

export const LESSON_30: SmLesson = {
  id: 'sm-30',
  nota: 'Nota 30',
  originalTitle: "Bose Gas and Bose Einstein Condensation",
  lote: 3,
  order: 23,
  title: "El gas de Bose y la condensación de Bose–Einstein",
  tagline: "Los polilogaritmos g_n(z), T_c con ζ(3/2), el nivel 0 fuera de la integral y la fracción de condensado 1−(T/T_c)^{3/2} — Rb 1995, Nobel 2001.",
  difficulty: 3,
  pages: 9,
  figure: 'sphere',
  vignette:
    'Es la nota CENTRAL del bloque Bose y una de las cadenas más probables del examen final. Completa la derivación que la Nota 29 dejó cortada en un «=» (la eliminación de $z$, pág. 1–2 de esta nota) y después gira 180 grados: si la alta temperatura era el régimen $z\\ll1$, el límite de baja temperatura es $z\\to1$ — y ahí ocurre algo que el gas clásico no puede hacer: la condensación. El mapa completo en una palabra de control, la fugacidad: clásico ($z\\ll1$) → degenerado ($z\\to1$) → condensado ($T<T_c$).\n\nLa maquinaria nueva son los **polilogaritmos** $g_n(z)$ — la integral general $g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty\\frac{x^{n-1}dx}{z^{-1}e^x-1}$, cuya serie $\\sum_m\\frac{z^m}{m^n}$ se gana con una cancelación de $\\Gamma$ que el profesor muestra con underbrace («Γ(n) by definition») — con la advertencia notacional explícita: «Although these functions use the letter $g$, they have nothing in common with the density of states». En $z=1$ los polilogaritmos valen las funciones zeta de Riemann: $g_{3/2}(1)=\\zeta(3/2)=2{.}612$ — el número del bloque. De $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ sale la **temperatura crítica** $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$; de la divergencia de la ocupación del nivel fundamental, $n_{BE}(0)=\\frac z{1-z}$, sale la lección técnica más fina del curso: el nivel 0 va FUERA de la integral, $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$, y $z=1-\\frac1N$ — la fracción de condensado $\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$.\n\nLa nota ancla el fenómeno en la física real: el condensado de átomos débilmente interactuantes se creó en 1995 — Rubidium (con Sodium tachado y Lithium en el renglón), Eric Cornell, Carl Wieman, Wolfgang Ketterle, Nobel 2001 — y anuncia un anexo: la Nobel Lecture de Cornell; el material recibido es otro (la lecture de Schwartz, Nota 30p — discrepancia documentada). Y la pág. 6 dibuja una promesa: la gráfica de $C_V$ con un pico exactamente en $T_c$ — «We will show that» — que la Nota 31 cumple.',
  setup: [
    'El punto de partida: la serie de alta T que la Nota 29 dejó a medias, aquí escrita CON el $z$ líder correcto (pág. 1): $\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$, con $\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$, $z=e^{\\beta\\mu}$ y $x=\\beta\\varepsilon$.',
    'La limpieza de una errata de lectura: la pág. 5 de esta nota transcribe $\\lambda=\\frac1{\\sqrt{2\\pi\\hbar^2/mk_BT}}$ — verificado contra el original: es $\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$ (sin el inverso), coherente con las Notas 27 y 29.',
    'Los DOS regímenes anunciados por la nota: alta T ($z\\ll1$, $\\lambda^3\\frac NV\\ll1$ — «band [based] on the fact», grafía del original) y baja T («The Bose gas at Low Temparatures», pág. 3): el límite frío se alcanza para $z\\to1$, es decir $\\beta\\mu\\to0$.',
    'La condición estructural: $z\\in(0,1)$ — «cannot take values greater than 1». El texto dice «The limit of 1 is attained because $z<0$»: desliz del original verificado contra el PDF; lo físicamente correcto es $z\\le1$, es decir $\\mu\\le0$: si $z>1$, el denominador $z^{-1}e^{\\beta\\varepsilon}-1$ se anularía en $\\varepsilon=\\beta^{-1}\\ln z>0$ y la ocupación sería negativa cerca del cero — absurdo.',
    'La herramienta general de la pág. 3:\n$$g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty dx\\;\\frac{x^{n-1}}{z^{-1}e^x-1}$$\nlos **polilogaritmos**, con la advertencia del propio profesor: usan la letra g pero «they have nothing in common with the density of states» $g(\\varepsilon)$.',
    'El conteo en lenguaje de polilogaritmos: $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ — la integral maestra de la Nota 29 reciclada como función especial. La energía usará $g_{5/2}(z)$ (la Nota 31).',
    'El ancla numérica: en $z=1$, $g_n(1)=\\zeta(n)$ — la función zeta de Riemann (el profesor escribe la grafía $\\xi$ y la nombra: «This is the Riemann Zeta function»): $g_{3/2}(1)=\\zeta(3/2)=2{.}612$. La familia ya vista: $\\zeta(2)=\\frac{\\pi^2}6$ (Nota 27), $\\zeta(4)=\\frac{\\pi^4}{90}$ (Nota 22), y $\\zeta(5/2)$ llegará con la 31.',
    'La distribución y su singularidad: $n_{BE}(\\varepsilon)=\\frac1{z^{-1}e^{\\beta\\varepsilon}-1}$; en el nivel fundamental, $n_{BE}(0)=\\frac z{1-z}$ — DIVERGE cuando $z\\to1$: el estado $\\varepsilon=0$ tiene medida cero en la integral pero puede acumular ocupación macroscópica.',
    'La corrección al conteo (pág. 6): $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$ — la integral cuenta SOLO los estados excitados; el nivel 0 va aparte. Y su fugacidad (pág. 7): $z=1-\\frac1N$ (el original escribe la Z mayúscula — grafía conservada).',
    'Higiene notacional de la pág. 2: el símbolo $\\varepsilon$ designa ahí la energía TOTAL del gas (colisión con la $\\varepsilon$ monopartícula del resto del curso) — en esta clase se escribe $E$ para la total. De la Nota 13pp: $\\Gamma(n)=\\int_0^\\infty U^{n-1}e^{-U}dU$ por definición.',
  ],
  derivation: {
    intro:
      'La cadena BEC completa, en cuatro estaciones del mapa en $z$. (1) Cierre del alta T: inversión de la serie y el coeficiente del virial — la respuesta a la pág. 5 cortada de la Nota 29. (2) El giro a baja T: la condición $z\\le1$, los polilogaritmos como lenguaje único y su serie con la cancelación de Γ. (3) $z=1$: las ζ y la temperatura crítica $T_c$ con el número 2.612. (4) Debajo de $T_c$: la divergencia del nivel fundamental, la corrección $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$, la fugacidad $z=1-\\frac1N$ y la fracción de condensado $1-\\left(\\frac T{T_c}\\right)^{3/2}$ — con el ancla experimental de 1995 y la gráfica-anuncio de la Nota 31.',
    steps: [
      {
        title: 'El cierre del alta T: la inversión de z',
        text: 'La pág. 1 re-escribe la serie de la Nota 29 con el $z$ líder (el desliz de aquella pág. 4 queda así corregido) y la pág. 2 la invierte: «band [based] on the fact that $z\\ll1$, $\\lambda^3\\frac NV\\ll1$, we can write»\n$$z=\\lambda^3\\frac NV\\left(1-\\frac1{2\\sqrt2}\\lambda^3\\frac NV+\\cdots\\right)$$\nLa inversión es la de toda serie: si $\\lambda^3\\frac NV=a=z\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$, entonces $z=a\\left(1-\\frac a{2\\sqrt2}+\\cdots\\right)$ — sustituir la serie en sí misma y truncar al mismo orden.',
      },
      {
        title: 'La energía con el mismo pipeline',
        text: 'La densidad de energía repite la maquinaria de la pág. 5 de la Nota 29, ahora con la etiqueta correcta:\n$$\\frac EV=\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\frac z{\\beta^{3/2}}\\int_0^\\infty dx\\;x^{3/2}e^{-x}\\left(1+ze^{-x}+\\cdots\\right)=\\frac3{2\\lambda^3\\beta}z\\left(1+\\frac z{4\\sqrt2}+\\cdots\\right)$$\n(el original usa $\\varepsilon$ para la energía TOTAL en esta página — aquí $E$). «Replacing $z$ we obtain»: se sustituye el $z$ invertido del paso anterior y los dos paréntesis se multiplican.',
      },
      {
        title: 'El coeficiente del virial Bose',
        text: 'Al multiplicar, la corrección $-\\frac1{2\\sqrt2}$ de la inversión y la $+\\frac1{4\\sqrt2}$ de la energía se combinan en $-\\frac1{2^{3/2}}+\\frac1{2^{5/2}}=-\\frac1{2^{5/2}}=-\\frac1{4\\sqrt2}$, y con la ecuación de estado $pV=\\frac23E$ de la Nota 29 (pág. 3):\n$$PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$$\n«This represents a classical ideal gas plus the virial coefficient. The effect at high temperature is to reduce the pressure» — la firma estadística: la corrección Bose es NEGATIVA (los bosones se atraen estadísticamente; para Fermi sería positiva, el espejo de la Nota 27). Es la eliminación que la Nota 29 dejó cortada en «=», completada.',
      },
      {
        title: 'El giro a baja T: z→1 y la condición z≤1',
        text: '«The Bose gas at Low Temparatures» (pág. 3): el parámetro $z=e^{\\beta\\mu}$ vive en la función de partición, y el límite frío es $z\\to1$, es decir $\\beta\\mu\\to0$. ¿Por qué $z$ no pasa de 1? El texto del original dice «The limit of 1 is attained because $z<0$» — desliz verificado: debe ser $z\\le1$ ($\\mu\\le0$), como el propio texto repite tres líneas más abajo ($z\\in(0,1)$). La razón física: si $z>1$, el denominador $z^{-1}e^{\\beta\\varepsilon}-1$ se anula en $\\varepsilon=\\frac1\\beta\\ln z>0$ y la ocupación sería negativa por debajo de esa energía — absurdo. El potencial químico está enganchado por debajo del suelo del espectro.',
      },
      {
        title: 'El lenguaje único: los polilogaritmos',
        text: 'Para examinar el gas a baja T «it is necessary to examine the general integral» (pág. 3):\n$$g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty dx\\;\\frac{x^{n-1}}{z^{-1}e^x-1}$$\nCon ella, el número de partículas se escribe $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ (pág. 3, desarrollada en la pág. 1: $\\frac NV=\\frac1{4\\pi^2}\\left(\\frac{2mk_BT}{\\hbar^2}\\right)^{3/2}\\int_0^\\infty\\frac{x^{1/2}dx}{z^{-1}e^x-1}$). Y la advertencia del profesor, subrayada: «$g_n(z)$ is called polylogarithth [sic]. Although these functions use the letter $g$, they have nothing in common with the density of states» — la colisión notacional, nombrada antes de que el estudiante tropiece.',
      },
      {
        title: 'La serie de los polilogaritmos: la cancelación de Γ',
        text: 'La pág. 4 deriva la serie. Primero la re-escritura: $g_n(z)=\\frac1{\\Gamma(n)}\\int dx\\,\\frac{z\\,x^{n-1}e^{-x}}{1-ze^{-x}}$. Después la expansión geométrica $\\frac1{1-ze^{-x}}=\\sum_{m=0}^\\infty z^me^{-mx}$, y término a término el cambio $U=mx$ ($dU=m\\,dx$):\n$$g_n(z)=\\frac1{\\Gamma(n)}\\sum_{m=1}^\\infty\\frac{z^m}{m^n}\\int_0^\\infty dU\\;U^{n-1}e^{-U}=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$$\n— con el underbrace del profesor señalando la integral: «$\\Gamma(n)$ by definition». La $\\Gamma(n)$ del prefactor se cancela EXACTAMENTE con la integral: queda la serie más simple posible. (El desliz de la transcripción que escribe $m^{n-1}$ en un paso intermedio se corrige solo en la línea siguiente: la cuenta de factores $m$ da $m^n$. Par de control: para $n=\\frac32$, $m=1$ y $2$: $z+\\frac{z^2}{2^{3/2}}$ — exactamente la serie de alta T de la Nota 29. Los polilogaritmos SON esa serie, ahora sin truncar.)',
      },
      {
        title: 'z=1: las ζ y el número 2.612',
        text: 'En $z=1$ la serie se convierte en la función zeta de Riemann (pág. 5): $g_n(1)=\\zeta(n)=\\sum_{m=1}^\\infty\\frac1{m^n}$ — el profesor escribe la grafía $\\xi$ y la identifica: «This is the Riemann Zeta function». El número ancla del bloque:\n$$g_{3/2}(1)=\\zeta(3/2)=1+\\frac1{2^{3/2}}+\\frac1{3^{3/2}}+\\frac1{4^{3/2}}+\\cdots=1+0{.}354+0{.}192+0{.}125+\\cdots=2{.}612$$\n— la serie converge lento pero converge: $2{.}612$ estados de saturación por volumen térmico. (La familia del curso: $\\zeta(4)=\\frac{\\pi^4}{90}$ en los fotones de la 22, $\\zeta(2)=\\frac{\\pi^2}6$ en los metales de la 27.)',
      },
      {
        title: 'La temperatura crítica T_c',
        text: '«When we decrease the temperature keeping $\\frac NV$ fixed, $z$ and $g_{3/2}(z)$ increase; when $z=1$ the temperature of the system reaches $T=T_c$». El argumento: a densidad fija, enfriar encoge $\\lambda^{-3}\\propto T^{3/2}$, así que $g_{3/2}(z)$ debe crecer — y $g_{3/2}$ es monótona en $z$ con techo $\\zeta(3/2)$. El techo se alcanza exactamente en $z=1$: imponiéndolo en $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ (pág. 5):\n$$\\frac NV=\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}\\zeta(3/2)\\qquad\\Rightarrow\\qquad T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$$\n— el recuadro conceptual del bloque: más densidad o menos masa, más $T_c$; y la forma de escalamiento $\\frac NV\\frac1{\\zeta(3/2)}\\propto T_c^{3/2}$ (la proporcionalidad de la última línea de la pág. 5, que una errata de transcripción invirtió: es $\\propto T_c^{3/2}$, no $T_c^{-3/2}$).',
      },
      {
        title: '¿Se puede bajar de T_c? La gráfica-anuncio',
        text: '«The question remains whuther [whether] we can lower the temperature below $T_c$? The answer is yes. Actually $T_c$ is a temperature whrn [when] there is a phase transition and the heat capacity of a BE condeusate [condensate] changes it slope. We will show that» — y dibuja la gráfica de $C_V$ contra $T$: curva que sube desde 0, alcanza un PICO en $T_c$ y luego decae hacia la asíntota punteada $\\frac32Nk_B$. Es la gráfica-contrato que la Nota 31 cumple (el mismo patrón del final de la Nota 13: escribir por adelantado el título de la siguiente clase). Físicamente: $T_c$ no es un techo de temperatura — es la frontera donde el gas deja de comportarse como gas.',
      },
      {
        title: 'El nivel fundamental fuera de la integral',
        text: '¿Qué pasa debajo de $T_c$? El mecanismo (pág. 6): «Let assume that when $T\\to0$, $\\varepsilon\\to0$. Hence at $\\varepsilon=0$»:\n$$n_{BE}(0)=\\frac1{z^{-1}e^0-1}=\\frac1{z^{-1}-1}=\\frac z{1-z}$$\nLa ocupación del nivel 0 DIVERGE cuando $z\\to1$: un solo estado puede tragarse un número macroscópico de partículas. «There must be a correction to the particle density when $T\\to0$»:\n$$N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$$\n— la integral (estados excitados) MÁS el término aparte del estado fundamental. La lección técnica más fina del bloque: el paso suma$\\to$integral FALLA en $\\varepsilon=0$ — el nivel tiene medida cero pero ocupación macroscópica, y hay que contarlo aparte.',
      },
      {
        title: 'z = 1 − 1/N y la fracción de condensado',
        text: '«$N$ most [must] remain a finite number and $Z$ cannot reach 1» (pág. 7; la Z mayúscula es la grafía del original). Si $N_0=\\frac z{1-z}$, despejando $z=\\frac{N_0}{N_0+1}=1-\\frac1{N_0+1}\\approx1-\\frac1N$ para $N_0$ macroscópico: la fugacidad se queda a distancia $\\frac1N$ de 1 — cerca como para divergir, lejos como para no romper la serie. «This means that the colder it is, the more particles are going to be present at the level in which $\\varepsilon\\to0$. … This concentration of Bosons at the lowest energy level will form a condensate. This is the Bose-Einstein Condensate». Y la fracción en el estado fundamental (pág. 7):\n$$\\frac{N^{(0)}_{BE}}N=1-\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)=1-\\left(\\frac T{T_c}\\right)^{3/2}$$\n«when $T=T_c$ the fraction is zero» — y para $T<T_c$ crece hacia 1: población macroscópica del estado fundamental. El paso intermedio que la nota comprime: con $z=1$, $\\frac1{\\lambda^3}=\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}=\\left(\\frac T{T_c}\\right)^{3/2}\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}$, y el segundo factor es exactamente $\\frac NV\\frac1{\\zeta(3/2)}$ — al multiplicar por $\\frac VN\\zeta(3/2)$ solo queda $\\left(\\frac T{T_c}\\right)^{3/2}$.',
      },
      {
        title: 'La confirmación experimental y el empalme',
        text: 'Pág. 8: «The Bose-Einstein condensate of weakly interacting atoms (Bosons) was created in 1995: Rubidium [tachado: Sodium] Lithium. Eric Cornell, Carl Wieman. Wolfgang Ketterle. Nobel Prize in Physics 2001» — el tachón del profesor (empezó escribiendo Sodium y lo corrigió en vivo: también usado en BEC) se conserva como documento. Y el anuncio: «I am annexing E. Cornell\u2019s Nobel Lecture published in 2002» — ese documento NO llegó; el anexo recibido es la Lecture 12 de Schwartz (Harvard 2019), la Nota 30p: discrepancia registrada sin invención. La pág. 9, finalmente, arranca el cálculo de $g_{1/2}(z)$ para el estudio de una divergencia: $g_{1/2}(z)=\\frac z{\\Gamma(1/2)}\\int dx\\,\\frac{x^{-1/2}}{(1-z)+x}$ (con $e^x\\approx1+x$ cerca de $x=0$), la sustitución $U=\\sqrt{\\frac x{1-z}}$ y las cancelaciones escritas sobre el integrando — el cálculo se CORTA a mitad de página: la Nota 31 pág. 5 lo re-deriva completo (el empalme 30→31, igual que el 29→30).',
      },
    ],
  },
  keyResults: [
    { label: 'La inversión de z', latex: 'z=\\lambda^3\\frac NV\\left(1-\\frac1{2\\sqrt2}\\lambda^3\\frac NV+\\cdots\\right)', note: 'Pág. 2 — la respuesta a la pág. 5 cortada de la Nota 29.' },
    { label: 'El coeficiente del virial Bose', latex: 'PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)', note: 'Pág. 2 — «a classical ideal gas plus the virial coefficient»: presión REDUCIDA (atracción estadística; Fermi sería positiva).' },
    { label: 'Los polilogaritmos', latex: 'g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty dx\\;\\frac{x^{n-1}}{z^{-1}e^x-1}=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}', note: 'Págs. 3–4 — con la advertencia del profesor: nada que ver con el DOS g(ε); la cancelación de Γ con underbrace.' },
    { label: 'El conteo maestro', latex: '\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)', note: 'Pág. 3 — todo el gas de Bose en un polilogaritmo (la energía usará g_{5/2}: Nota 31).' },
    { label: 'El número del bloque', latex: 'g_{3/2}(1)=\\zeta(3/2)=2{.}612', note: 'Pág. 5 (grafía ξ del original) — el techo de partículas por volumen térmico que el gas excitado puede alojar.' },
    { label: 'La temperatura crítica', latex: 'T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}', note: 'Pág. 5 — más densidad o menos masa, más T_c.' },
    { label: 'El nivel 0 fuera de la integral', latex: 'N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}', note: 'Pág. 6 — n_BE(0)=z/(1−z) diverge en z→1: la integral no cuenta el estado fundamental.' },
    { label: 'La fugacidad del condensado', latex: 'z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N', note: 'Pág. 7 (Z mayúscula en el original) — a 1/N de la unidad, sin alcanzarla jamás.' },
    { label: 'La fracción de condensado', latex: '\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}', note: 'Pág. 7 — «when T=T_c the fraction is zero»; el resultado-firma que el examen pide (HW5 P8–P9).' },
  ],
  hints: [
    {
      id: 'h30-1',
      kind: 'reconocimiento',
      title: 'El mapa del gas de Bose en z',
      text: 'Toda la nota es un mapa con la fugacidad como brújula: $z\\ll1$ es el gas clásico con correcciones (el virial), $z\\to1$ es el gas degenerado al borde del colapso, y $z=1-\\frac1N$ con $T<T_c$ es el condensado. Antes de cualquier cálculo, saber en qué estación del mapa está el problema.',
      application: {
        steps: [
          { title: 'Las tres estaciones', text: '$z\\ll1$: las series truncadas de la Nota 29 (régimen clásico). $z\\to1$ ($\\beta\\mu\\to0$): los polilogaritmos y su techo $\\zeta(3/2)$. $T<T_c$: $z\\approx1-\\frac1N$ y el condensado con $N_0$ macroscópico.' },
          { title: 'Qué controla z', text: 'A densidad fija, la temperatura: al enfriar, $\\lambda^3\\propto T^{-3/2}$ CRECE, y la serie $\\frac NV=\\frac z{\\lambda^3}(1+\\cdots)$ exige entonces un $z$ cada vez mayor para sostener la misma densidad — el acercamiento inevitable hacia el techo $z=1$.' },
          { title: 'El examen lee el mapa', text: 'El HW5 pide esta cadena tal cual: ⟨n_k⟩ desde el gran canónico (Nota 25) → T_c (esta nota) → N₀/N (esta nota) → C_V bajo T_c (Nota 31). Reconocer la estación es la mitad del problema.' },
        ],
      },
    },
    {
      id: 'h30-2',
      kind: 'tecnica',
      title: 'La inversión de la serie de z',
      text: 'El paso mecánico de la pág. 2: de $\\lambda^3\\frac NV=z\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$ despejar $z$ como serie en $\\lambda^3\\frac NV$. Es la inversión de series estándar — y el lugar donde el $z$ líder de la Nota 29 se vuelve imprescindible.',
      application: {
        steps: [
          { title: 'Bautiza el pequeño parámetro', text: '$a\\equiv\\lambda^3\\frac NV\\ll1$ (el profesor: «band on the fact that $z\\ll1$, $\\lambda^3\\frac NV\\ll1$»). La ecuación es $a=z+\\frac{z^2}{2\\sqrt2}+\\cdots$ — un polinomio en $z$ al primer orden no trivial.' },
          { title: 'Invierte por sustitución iterada', text: 'A primer orden $z\\approx a$; sustituyendo en la corrección: $z=a-\\frac{z^2}{2\\sqrt2}+\\cdots\\approx a-\\frac{a^2}{2\\sqrt2}+\\cdots$ — cada iteración sube un orden. El resultado de la pág. 2: $z=a\\left(1-\\frac a{2\\sqrt2}+\\cdots\\right)$.' },
          { title: 'Verifica contra el caso clásico', text: 'Con $z=a$ sin corregir, $\\frac NV=\\frac z{\\lambda^3}$ exacto — el gas ideal clásico. La corrección $-\\frac a{2\\sqrt2}$ es puramente cuántica (Bose): el primer piso del edificio del virial.' },
        ],
      },
    },
    {
      id: 'h30-3',
      kind: 'interpretacion',
      title: 'El signo del virial: los bosones se atraen estadísticamente',
      text: 'El resultado $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$ tiene un signo que es FÍSICA pura: la corrección es negativa — el gas Bose empuja MENOS que el ideal. La frase del profesor lo dice: «The effect at high temperature is to reduce the pressure».',
      application: {
        steps: [
          { title: 'De dónde sale el signo', text: 'En la multiplicación de la pág. 2 se combinan $-\\frac1{2\\sqrt2}$ (la inversión de $z$: menos fugacidad de la que el clásico usaría) con $+\\frac1{4\\sqrt2}$ (la riqueza de la energía): $-\\frac1{2^{3/2}}+\\frac1{2^{5/2}}=-\\frac1{2^{5/2}}=-\\frac1{4\\sqrt2}$ — negativa.' },
          { title: 'La lectura estadística', text: 'Dos bosones tienen probabilidad aumentada de coincidir en el mismo estado (el $-1$ del denominador): la tendencia a amontonarse actúa como una atracción efectiva — el gas «se encoge» y presiona menos. Dos fermiones al revés (exclusión): presión extra — el espejo de la Nota 27/28.' },
          { title: 'La regla mnemotécnica del curso', text: 'Virial cuántico: Bose $-$, Fermi $+$. El mismo interruptor $\\pm1$ que produce las dos familias de funciones ($g_n$ contra $f_n$) produce los dos signos del virial: un formalismo, dos estadísticas.' },
        ],
      },
    },
    {
      id: 'h30-4',
      kind: 'tecnica',
      title: 'La cancelación de Γ: la serie de los polilogaritmos',
      text: 'La demostración-herramienta de la pág. 4: de la integral de $g_n(z)$ a la serie $\\sum_m\\frac{z^m}{m^n}$. El truco es el cambio $U=mx$ que vuelve CADA término una Γ exacta — y la Γ del prefactor se cancela con underbrace.',
      application: {
        steps: [
          { title: 'Reescribe el denominador', text: '$\\frac1{z^{-1}e^x-1}=\\frac{ze^{-x}}{1-ze^{-x}}$ y expande la geométrica: $\\sum_{m=0}^\\infty z^me^{-mx}$. El término $m=0$ muere (lleva $z^1$ tras juntar con el $z$ del numerador: la suma corre desde $m=1$).' },
          { title: 'Cambia U=mx en cada término', text: '$\\int_0^\\infty x^{n-1}e^{-mx}dx=\\frac1{m^n}\\int_0^\\infty U^{n-1}e^{-U}dU=\\frac{\\Gamma(n)}{m^n}$ — el cambio aporta $\\frac1{m^n}$ y la integral ES la definición de $\\Gamma(n)$ (el underbrace del profesor).' },
          { title: 'Cuela la verificación gratis', text: 'Con $n=\\frac32$ y truncada en $m=2$: $z+\\frac{z^2}{2^{3/2}}$ — exactamente la serie de alta T de la Nota 29. Los polilogaritmos no son una herramienta nueva: son la serie de la Nota 29 vista como función completa (y su versión Fermi, las $f_n$ de la 27, con $\\pm1$ cambiado).' },
        ],
      },
    },
    {
      id: 'h30-5',
      kind: 'planteamiento',
      title: 'Por qué z≤1: el techo de la fugacidad',
        text: 'La condición $z\\le1$ ($\\mu\\le0$) no es un capricho: es la positividad de la ocupación. El original la enuncia con un desliz («because $z<0$» — verificado: debe ser $z\\le1$) que conviene cazar en el examen.',
      application: {
        steps: [
          { title: 'Mira el denominador cerca de ε=0', text: 'Con $\\varepsilon\\to0^+$: $z^{-1}e^{\\beta\\varepsilon}\\to z^{-1}$. Si $z>1$, entonces $z^{-1}<1$ y el denominador $z^{-1}e^{\\beta\\varepsilon}-1$ se hace NEGATIVO para $\\varepsilon<\\frac1\\beta\\ln z$ — ocupación negativa: absurdo físico.' },
          { title: 'Tradúcelo a μ', text: '$z=e^{\\beta\\mu}\\le1\\iff\\mu\\le0$: el potencial químico del gas de Bose vive enganchado por debajo del suelo del espectro — a diferencia del gas de Fermi, cuyo $\\mu=\\varepsilon_F$ es profundo y positivo.' },
          { title: 'Caza el desliz', text: '«The limit of 1 is attained because $z<0$» (pág. 3 del original): una fugacidad negativa no existiría ($z=e^{\\beta\\mu}>0$ siempre) — lo correcto es $z\\le1$, como el propio texto dice tres líneas abajo ($z\\in(0,1)$). Desliz verificado contra el PDF que NO se propaga: las páginas siguientes usan la condición correcta.' },
        ],
      },
    },
    {
      id: 'h30-6',
      kind: 'tecnica',
      title: 'T_c: poner z=1 en el conteo maestro',
      text: 'La derivación de $T_c$ es un ejemplo de libro de cómo una condición de saturación se vuelve una temperatura. El conteo $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$, el hecho de que $g_{3/2}$ es monótona con techo $\\zeta(3/2)$, y el enfriamiento a densidad fija hacen el resto.',
      application: {
        steps: [
          { title: 'Satura el techo', text: 'A densidad fija, al bajar $T$ la serie exige $g_{3/2}(z)=\\lambda^3\\frac NV$ cada vez mayor (porque $\\lambda^3\\propto T^{-3/2}$ crece al enfriar). El techo $g_{3/2}(1)=\\zeta(3/2)=2{.}612$ se alcanza exactamente cuando $z\\to1$ — esa temperatura es $T_c$.' },
          { title: 'Impon z=1 y despeja', text: '$\\frac NV=\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}\\zeta(3/2)$; elevando a $\\frac23$: $\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}=\\frac{mk_BT_c}{2\\pi\\hbar^2}$, y de ahí el recuadro $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$.' },
          { title: 'Lee el escalamiento', text: '$T_c\\propto\\left(\\frac NV\\right)^{2/3}m^{-1}$: más denso o más liviano, más caliente el condensado — la lectura que Schwartz (30p) usa para explicar por qué se necesitó rubidio enfriado a nanokelvin y no hidrógeno a temperatura ambiente.' },
        ],
      },
    },
    {
      id: 'h30-7',
      kind: 'planteamiento',
      title: 'El nivel 0 fuera de la integral: la lección técnica más fina',
      text: 'La ecuación $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$ contiene una idea que el examen castiga si se ignora: el paso suma$\\to$integral FALLA para el estado fundamental. Un punto de medida cero no puede representar una ocupación macroscópica.',
      application: {
        steps: [
          { title: 'Cuenta los términos del problema', text: 'La suma $\\sum_k$ sobre estados incluye el $k=0$; la integral $\\int g(\\varepsilon)\\,d\\varepsilon$ NO lo incluye (un punto tiene medida cero). Para los estados excitados la diferencia es nula; para el fundamental es TODO el asunto.' },
          { title: 'Separa el nivel 0', text: '$N=\\underbrace{\\int_{\\varepsilon>0}g\\,n_{BE}\\,d\\varepsilon}_{\\frac V{\\lambda^3}g_{3/2}(z)}+\\underbrace{n_{BE}(0)}_{\\frac z{1-z}}$ — integral para los excitados, término aparte para el fundamental: la estructura que Schwartz (30p) enseña con la misma advertencia («a little too quick, however»).' },
          { title: 'Siente el mecanismo', text: 'Al bajar $T$ hacia $T_c$, la integral satura en $\\frac V{\\lambda^3}\\zeta(3/2)$ — no puede crecer más. Las partículas que siguen llegando SOLO pueden irse al nivel 0: el desborde ES la condensación. Por eso el condensado aparece exactamente debajo de $T_c$.' },
        ],
      },
    },
    {
      id: 'h30-8',
      kind: 'tecnica',
      title: 'z = 1 − 1/N y la fracción 1−(T/T_c)^{3/2}',
      text: 'Los dos resultados-firma de las págs. 6–7 se derivan en dos líneas cada uno — pero con un paso intermedio que la nota comprime y el examen quiere ver: la sustitución de $T_c$ en la fracción.',
      application: {
        steps: [
          { title: 'Invierte N₀ = z/(1−z)', text: 'De $N_0=\\frac z{1-z}$: $N_0(1-z)=z\\Rightarrow z=\\frac{N_0}{N_0+1}=1-\\frac1{N_0+1}$. Con $N_0$ macroscópico ($N_0\\approx N$ cerca de $T=0$): $z\\approx1-\\frac1N$ — a un paso de la unidad, nunca en ella (con $N$ finito la fugacidad se estaciona).' },
          { title: 'Escribe la fracción', text: 'Bajo $T_c$, $z\\approx1$ en la integral: $N_0=N-\\frac V{\\lambda^3}\\zeta(3/2)$, así que $\\frac{N_0}N=1-\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)$ — la forma intermedia de la pág. 7.' },
          { title: 'Sustituye T_c y simplifica', text: '$\\frac1{\\lambda^3}=\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}=\\left(\\frac T{T_c}\\right)^{3/2}\\left(\\frac{mk_BT_c}{2\\pi\\hbar^2}\\right)^{3/2}$ y el último paréntesis vale $\\frac NV\\frac1{\\zeta(3/2)}$ (la definición de $T_c$): $\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)=\\left(\\frac T{T_c}\\right)^{3/2}$. La fracción queda $\\frac{N_0}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$ ✓ — cero en $T_c$, uno en $T=0$.' },
        ],
      },
    },
    {
      id: 'h30-9',
      kind: 'verificacion',
      title: 'g_{3/2}(z) se atasca en 2.612: la saturación numérica',
      text: 'El mejor control numérico del bloque: evaluar la serie $g_{3/2}(z)=\\sum_m\\frac{z^m}{m^{3/2}}$ y VER cómo se aproxima al techo 2.612 — la saturación que obliga al desborde hacia el condensado (complemento numérico de la orientación didáctica).',
      application: {
        steps: [
          { title: 'Evalúa la serie', text: '$g_{3/2}(0{.}5)\\approx0{.}62$; $g_{3/2}(0{.}9)\\approx1{.}6$; $g_{3/2}(0{.}99)\\approx2{.}3$; y $g_{3/2}(1)=2{.}612$ exacto — el techo de Riemann. La serie converge más despacio a medida que $z\\to1$ (cada término pesa más tiempo).' },
          { title: 'Lee el atasco', text: 'A densidad fija, $\\lambda^3\\frac NV=g_{3/2}(z)$: si el gas necesita más de 2.612 volúmenes térmicos por partícula, NO HAY z que lo resuelva en la integral — las partículas sobrantes no tienen dónde ir salvo el nivel 0. Ese es el mecanismo entero de la condensación, en números.' },
          { title: 'El criterio gemelo', text: 'La condición de condensación tiene dos caras equivalentes: $T\\le T_c$ (la cara de temperatura) y $\\frac NV\\lambda^3\\ge\\zeta(3/2)=2{.}612$ (la cara de densidad térmica — la forma del Study 6). El examen puede pedir cualquiera de las dos: saber pasar de una a la otra es la ventaja.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e30-1', q: 'Desde la serie corregida $\\frac NV=\\frac z{\\lambda^3}\\left(1+\\frac z{2\\sqrt2}+\\cdots\\right)$, invierta $z$ (pág. 2) y obtenga el coeficiente del virial $PV=Nk_BT\\left(1-\\frac{\\lambda^3}{4\\sqrt2}\\frac NV+\\cdots\\right)$, explicando el signo de la corrección.', hintIndex: 1 },
    { id: 'e30-2', q: 'Demuestre que el polilogaritmo $g_n(z)=\\frac1{\\Gamma(n)}\\int_0^\\infty\\frac{x^{n-1}dx}{z^{-1}e^x-1}$ admite la serie $g_n(z)=\\sum_{m=1}^\\infty\\frac{z^m}{m^n}$, mostrando la cancelación de $\\Gamma(n)$ con el cambio $U=mx$ (pág. 4), y verifique con $n=\\frac32$ truncada en $m=2$ contra la serie de la Nota 29.', hintIndex: 3 },
    { id: 'e30-3', q: 'Explique por qué la fugacidad de un gas de Bose cumple $z\\le1$ ($\\mu\\le0$) a partir del denominador de $n_{BE}$, e identifique el desliz «The limit of 1 is attained because $z<0$» del original (pág. 3).', hintIndex: 4 },
    { id: 'e30-4', q: 'Desde $\\frac NV=\\frac1{\\lambda^3}g_{3/2}(z)$ con $g_{3/2}(1)=\\zeta(3/2)=2{.}612$, derive la temperatura crítica $T_c=\\frac{2\\pi\\hbar^2}{k_Bm}\\left(\\frac NV\\frac1{\\zeta(3/2)}\\right)^{2/3}$ y discuta su dependencia con la densidad y la masa (pág. 5).', hintIndex: 5 },
    { id: 'e30-5', q: 'Justifique la corrección $N=\\frac V{\\lambda^3}g_{3/2}(z)+\\frac z{1-z}$ (el nivel fundamental fuera de la integral, pág. 6) y demuestre que $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ para $N_0$ macroscópico (pág. 7).', hintIndex: 6 },
    { id: 'e30-6', q: 'Demuestre la fracción de condensado $\\frac{N^{(0)}_{BE}}N=1-\\left(\\frac T{T_c}\\right)^{3/2}$ (pág. 7), mostrando explícitamente el paso intermedio que inserta la definición de $T_c$ en $\\frac{N_0}N=1-\\frac VN\\frac1{\\lambda^3}\\zeta(3/2)$, y verifique que la fracción es cero en $T=T_c$.', hintIndex: 7 },
  ],
  commonMistakes: [
    'Contar el nivel fundamental dentro de la integral: el estado $\\varepsilon=0$ tiene medida cero en $\\int g\\,d\\varepsilon$ pero ocupación macroscópica — la corrección $\\frac z{1-z}$ va SIEMPRE aparte (pág. 6), y sin ella $N$ está mal bajo $T_c$.',
    'Poner $z=1$ exactamente: con $N$ finito la fugacidad se estaciona en $z=\\frac{N_0}{N_0+1}\\approx1-\\frac1N$ — el despeje de $N_0=\\frac z{1-z}$ lo muestra en una línea; $z=1$ exigiría $N_0\\to\\infty$.',
    'Confundir la grafía $\\xi$ del profesor con una función distinta: $\\xi(m)$ en el original ES la función zeta de Riemann $\\zeta(m)$ (el propio texto la nombra) — al buscar tablas, usar $\\zeta$.',
    'Aplicar la fracción $1-\\left(\\frac T{T_c}\\right)^{3/2}$ por encima de $T_c$: allí el condensado es (casi) cero y la fórmula no vale — la población del fundamental decae suavemente, no se vuelve negativa jamás.',
    'Perder el $\\Gamma(n)$ o el $m^n$: en la serie de los polilogaritmos el cambio $U=mx$ aporta $\\frac1{m^n}$ (no $m^{n-1}$) y la integral ES $\\Gamma(n)$ — el underbrace de la pág. 4 es la cuenta exacta de factores $m$.',
    'Mezclar la $\\varepsilon$ de la pág. 2 (energía TOTAL del gas, en el original) con la $\\varepsilon$ monopartícula del resto del curso — en el análisis y en el examen conviene escribir $E$ para la total, como aquí.',
  ],
  prerequisites: ['sm-29', 'sm-25', 'sm-13pp'],
}
