// ════════════════════════════════════════════════════════════════════════════
// NOTA 22 — BLACKBODY RADIATION (clase completa)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 22 del profesor (10 págs.; la 10 en blanco y el resto de la 9
// tras el recuadro de Planck), sin fecha visible en las marcas de página —
// ventana contextual del lote: entre la 21 del 26-4-2025 y la 25 del 6-5-2025
// (finales de abril a principios de mayo de 2025, estimación no verificada),
// analizada en statistical-knowledge/notes/NOTA_22.md y transcrita en
// transcripts/TRANS-L2-N22.md. La tesis está en el encabezado: «An Ideal Gas
// of Photons» — la radiación de cuerpo negro ES un gas ideal de fotones, y el
// «However» subrayado de la pág. 1 decide TODO el tratamiento: el número de
// fotones NO se conserva ⇒ sin N fijo ⇒ canónico sin μ. Decisiones de
// fidelidad: (i) el calentamiento masivo (págs. 4–5) es la re-derivación casi
// literal de la Nota 13p con el MISMO ancla 10²⁸ — se conserva como
// calentamiento y su aritmética se desarrolla completa (la transcripción de
// la pág. 4 omite el exponente 3/2 del paréntesis en dΦ/dε: errata
// registrada — solo con el 3/2 el ancla da 10²⁸, como en la fórmula
// equivalente de 13p pág. 4); (ii) los signos garbled de la pág. 9 se
// sustituyen por la derivación limpia (laguna F.6 del análisis), citando el
// desliz; (iii) los límites Rayleigh-Jeens y Wien NO aparecen en la nota
// (sección D del análisis): se desarrollan como COMPLEMENTO marcado (pista
// h22-8, ejemplo 3, ejercicio 4 de la ficha de enriquecimiento), nunca como
// contenido del profesor; (iv) U∝T⁴ es la ley de Stefan-Boltzmann para la
// densidad de energía — el profesor recuadra sin nombrarla: se bautiza como
// complemento avisado; (v) notación unificada AVISANDO: Φ y Q designan la
// misma función (págs. 6–7), el profesor escribe ξ(4) por ζ(4), y la letra k
// vive doble vida (vector de onda y constante de Boltzmann) — como en el
// original. ζ(4)=π⁴/90 se enuncia como DATO (así lo da la nota).

import type { SmLesson } from '../types'

export const LESSON_22: SmLesson = {
  id: 'sm-22',
  nota: 'Nota 22',
  originalTitle: "Blackbody Radiation",
  lote: 2,
  order: 15,
  title: "El gas ideal de fotones: la radiación de cuerpo negro",
  tagline: "La cavidad como gas de Bose sin N fijo: ondas estacionarias, el conteo del octante con doble polarización, la ζ(4) y el espectro de Planck.",
  difficulty: 2,
  pages: 10,
  figure: 'photon',
  vignette:
    'El problema físico de apertura es el más antiguo de toda la mecánica cuántica: un material (una pieza de metal) con una cavidad de volumen $V$ calentado a temperatura $T$, cuyos átomos de pared «constantly emit and absorb radiation» — la **blackbody cavity**. La teoría cuántica de la radiación trata esa onda electromagnética como compuesta de **fotones**: partículas sin masa, de momento angular de espín $\\hbar$ (espín 1), bosones — «form an ideal Bose-Einstein gas». Y el encabezado de la nota anuncia la tesis entera: **«An Ideal Gas of Photons»** — la radiación de cuerpo negro ES un gas ideal de fotones. La decisión que gobierna el tratamiento llega subrayada en la pág. 1, la palabra **«However»**: «In a blackbody cavity the number of photons is not conserved. So we do not have a fixed $N$ denoting the number of photons» — sin $N$ fijo no hay multiplicador químico, y el gas se trata en el ensemble canónico SIN $\\mu$. De esa única hipótesis fluye todo: las sumas de ocupación quedan libres, la función de partición se factoriza modo a modo en series geométricas, y el pago final es la distribución de Planck $\\rho(\\omega,T)$ — «Planck\'s blackbody radiation distribution» — aquí DERIVADA desde la $Q$, no postulada. (El profesor no relata el drama histórico: va directo a la maquinaria. La catástrofe ultravioleta y los límites de Wien y Rayleigh-Jeens NO están en la nota — esta clase los desarrolla como complemento claramente marcado.)\n\nLa cadena es la del patrón «derivar lo conocido y cambiar UN ingrediente»: primero el calentamiento — la re-derivación casi literal del conteo de la Nota 13p para una partícula MASIVA en la caja (el octante, $\\Phi(\\varepsilon)$, la banda EN ROJO $g(\\varepsilon,\\Delta\\varepsilon)$ y la misma cifra ancla $10^{28}$ con los mismos datos: $T=300$ K, $m=10^{-22}$ g, $L=10$ cm) — y solo entonces: «Let us now consider the same situation but for a photon instead of a particle in a cubic box». Con la relación lineal $\\varepsilon=\\hbar ck$, la misma esfera del espacio de números cuánticos entrega $\\Phi(k)=\\frac{Vk^3}{6\\pi^2}$ y $g(k)\\,dk=\\frac{Vk^2\\,dk}{2\\pi^2}$; el cambio a energía y el factor 2 de polarización producen la densidad de estados de fotones EN ROJO: $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$. Después, la $Q$ canónica de la Nota 16 y la serie geométrica de la $\\Xi^{BE}$ de la Nota 18 (aquí sin $\\mu$), la suma→integral, la expansión $\\ln(1-x)=-\\sum\\frac{x^n}{n}$, la integración término a término y el cierre con $\\zeta(4)=\\frac{\\pi^4}{90}$ — la PRIMERA aparición de la función zeta en el curso: $\\ln Q=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$ y $U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ (recuadrado).\n\nLa posición en el curso es de bisagra: es la primera aplicación COMPLETA del formalismo a un gas cuántico real, y todas las notas de aplicaciones la citan o la heredan. La Nota 23 la retro-referencia explícitamente: «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics» — el gas de fotones queda instalado como el caso $\\mu=0$ de la $\\Xi^{BE}$; la Nota 24 (Debye) mapea sistemáticamente fotón→fonón ($c\\to c_s$, 3 polarizaciones, corte $\\omega_D$) reutilizando TODA esta maquinaria; la Nota 25 generalizará el aparato de densidades de estados; y la Nota 27 repetirá la técnica serie-integral con $\\zeta(2)$. La nota cierra con un segundo tratamiento del mismo cálculo en la variable $\\omega$ («Treatment based on the angular frequency $\\omega$») — el profesor muestra que la física no depende de la variable de conteo — y se corta justo tras el recuadro de Planck: el resto de la pág. 9 y la 10 quedan en blanco.',
  setup: [
    'La **blackbody cavity**: un material (pieza de metal) con una cavidad de volumen $V$ calentado a temperatura $T$; «the atoms in the wall of the cavity constantly emit and absorb radiation» — la radiación interna es la *blackbody radiation*, onda electromagnética que la teoría cuántica «regards as composed of photons» (pág. 1).',
    'El fotón: «a massless particle of spin angular momentum $\\hbar$ (a spin of 1)» — sin masa, espín 1, **bosón**; los fotones «form an ideal Bose-Einstein gas».',
    'La hipótesis que decide el tratamiento (pág. 1, subrayado): «In a blackbody cavity the number of photons is not conserved» — no hay $N$ fijo, no hay restricción $\\sum_kn_k=N$ sobre las ocupaciones, y el gas se trata en el canónico SIN multiplicador químico (su $Q$ será la $\\Xi^{BE}$ de la Nota 18 con $\\mu=0$).',
    'El diccionario onda-partícula (pág. 2, con RECUADROS del original): $k=\\frac{2\\pi}{\\lambda}$ (el *wave vector*), $\\omega=2\\pi\\nu=kc$; la energía y el momento del fotón: $\\varepsilon=h\\nu=\\hbar\\omega=\\hbar ck$ y $P=\\frac h\\lambda=\\hbar k$.',
    'La radiación en equilibrio «is formed by standing waves»: $\\phi(x,t)=\\sin(kx-\\omega t)+\\sin(kx+\\omega t)=2\\sin kx\\,\\cos\\omega t$, con nodos donde $\\sin kx=0$ (es decir $kx=n\\pi$); la onda está «fixed at the end points 0 and L» ⇒ $k_n=\\frac{n\\pi}L$, y en 3D $\\vec k=\\frac{\\pi}{L}\\vec n$ con $k^2=\\frac{\\pi^2}{L^2}\\left(n_x^2+n_y^2+n_z^2\\right)$ — cada modo de la cavidad es una terna de enteros positivos.',
    'La transversalidad: $\\vec E(\\vec r,t)=\\vec\\sigma\\,e^{i(\\vec k\\cdot\\vec r-\\omega t)}$ con $\\vec\\sigma\\cdot\\vec k=0$ (vector de polarización perpendicular a la propagación) — la onda es transversal y cada modo lleva DOS polarizaciones independientes: el «spin degeneracy (polarization) with 2 values» de la pág. 6.',
    'Las herramientas heredadas del calentamiento (págs. 4–5, reprise de la Nota 13p): el espectro de la caja $\\varepsilon_{n_xn_yn_z}=\\frac{h^2}{8mL^2}\\left(n_x^2+n_y^2+n_z^2\\right)$; el OCTANTE de la esfera de números cuánticos; $\\Phi(\\varepsilon)=\\frac\\pi6\\left(\\frac{8mL^2}{h^2}\\varepsilon\\right)^{3/2}$; la banda EN ROJO $g(\\varepsilon,\\Delta\\varepsilon)=\\frac{d\\Phi(\\varepsilon)}{d\\varepsilon}\\Delta\\varepsilon$ — «the number of states between $\\varepsilon$ and $\\varepsilon+\\Delta\\varepsilon$»; y el ancla $g\\approx10^{28}$ con los datos de 13p: $\\varepsilon=\\frac32kT$, $T=300$ K, $m=10^{-22}$ g, $L=10$ cm, $\\Delta\\varepsilon=0.01\\,\\varepsilon$.',
    'Las herramientas de ensamble: la función de partición canónica $Q$ (Nota 16); la serie geométrica de la $\\Xi^{BE}$ (Nota 18, pág. 8) — aquí en versión canónica, sin $\\mu$; el gran canónico de la Nota 17 queda DISPONIBLE pero el profesor prescinde de él precisamente porque $N$ no se conserva (el contraste estructural que la Nota 23 explotará).',
    'Avisos de notación del original: $\\Phi(V,T)$ y $Q(V,T)$ designan la MISMA función de partición (págs. 6–7); el profesor escribe «$\\xi(4)$» por la función zeta de Riemann $\\zeta(4)$ (grafía conservada en cita); y la letra $k$ vive doble vida — vector de onda ($k=\\frac{2\\pi}\\lambda$) y constante de Boltzmann ($kT$): el contexto separa. $\\beta=1/kT$ (convención unificada del curso).',
  ],
  derivation: {
    intro:
      'La cadena lógica de la nota: fijar el diccionario del fotón ($\\varepsilon=\\hbar\\omega=\\hbar ck$, $P=\\hbar k$); cuantizar los modos de la cavidad con las ondas estacionarias ($k_n=n\\pi/L$; $\\vec k=\\frac\\pi L\\vec n$); calentar re-derivando el conteo de la Nota 13p para la partícula masiva (octante, $\\Phi(\\varepsilon)$, banda en rojo, ancla $10^{28}$); cambiar UN ingrediente — el fotón con $\\varepsilon=\\hbar ck$ — y rehacer el conteo en el espacio $k$ ($\\Phi(k)$, $g(k)$); pasar a energía con el factor 2 de polarización (la $g(\\varepsilon)$ en rojo); escribir la $Q$ del gas como producto de series geométricas sin $\\mu$; convertir la suma en integral, expandir $\\ln(1-e^{-\\beta\\epsilon})$ e integrar término a término hasta $\\zeta(4)=\\frac{\\pi^4}{90}$; obtener $U\\propto T^4$ (recuadro); y rehacer el cálculo en la variable $\\omega$ hasta la distribución de Planck (recuadro) — sin saltos: cada resultado previo se cita con su origen.',
    steps: [
      {
        title: 'El fotón y el diccionario onda-partícula',
        text: 'La onda eléctrica de la pág. 2: $E(x,t)=\\sin\\left[\\frac{2\\pi}{\\lambda}(x-ct)\\right]$ — se propaga en $x$ con la velocidad $c$ de la luz, con $\\lambda$ la longitud de onda, $\\frac c\\lambda=\\nu$ la frecuencia y $\\lambda\\nu=c$. En la forma estándar $E(x,t)=\\sin(kx-\\omega t)$, con los RECUADROS de la pág. 2:\n$$\\boxed{k=\\frac{2\\pi}{\\lambda}}\\ \\text{(wave vector)},\\qquad\\omega=\\frac{2\\pi}{\\lambda}c=2\\pi\\nu,\\qquad\\boxed{\\omega=kc}$$\nQUÉ se hace: fijar el diccionario onda-partícula — la energía y el momento del fotón, $\\varepsilon=h\\nu=\\hbar\\omega=\\hbar ck$ y $P=\\frac h\\lambda=\\hbar k$. POR QUÉ es válido: es el dato de entrada de la mecánica cuántica de la radiación, que la nota cita sin derivar. QUÉ produce: el espectro LINEAL $\\varepsilon=\\hbar ck$ del fotón — el único ingrediente que distinguirá su conteo del de la partícula masiva.',
      },
      {
        title: 'Ondas estacionarias: los nodos fijan k',
        text: 'La radiación de cuerpo negro en equilibrio «is formed by standing waves»: la superposición de dos ondas viajeras contrarias,\n$$\\phi(x,t)=\\sin(kx-\\omega t)+\\sin(kx+\\omega t)=2\\sin kx\\,\\cos\\omega t$$\n«It does not move either backward or forward and vanishes at the points where $\\sin kx=0$ for all values of $t$. These points are the nodes and occur when $kx=n\\pi$» — el dibujo de la pág. 2 marca los nodos en $\\pi$ y $2\\pi$. En forma compleja (la transcripción trae un $e^{ckx}$ garbled; lo consistente con la pág. 2 es): $e^{i(kx-\\omega t)}+e^{i(kx+\\omega t)}=e^{ikx}\\left(e^{-i\\omega t}+e^{i\\omega t}\\right)=2e^{ikx}\\cos\\omega t$. QUÉ se hace: encajar la onda en la cavidad. POR QUÉ: las paredes metálicas fijan la onda «at the end points 0 and L» — nodos en ambas paredes exigen que en $L$ quepan un número entero de medias longitudes de onda ($\\lambda_n=\\frac{2L}n$), es decir $k_nL=n\\pi$. QUÉ produce (pág. 3, cuantización):\n$$k_n=\\frac{n\\pi}{L},\\qquad n=1,2,\\ldots$$\nel vector de onda del modo queda CUANTIZADO (nota marginal del original: «Actually $k\\equiv k_n$ so far, each n term as a sea wave», parcialmente ilegible).',
      },
      {
        title: 'Tres dimensiones: el modo y la transversalidad',
        text: 'En 3D la onda viajera es $\\vec E(\\vec r,t)=\\vec\\sigma\\,e^{i(\\vec k\\cdot\\vec r-\\omega t)}$ con $|\\vec k|=\\frac{2\\pi}\\lambda$ y $\\vec\\sigma$ el vector de polarización; la condición $\\vec\\sigma\\cdot\\vec k=0$ dice que $\\vec E$ es una ONDA TRANSVERSAL (el dibujo: $\\vec E$ vertical, $\\vec r$ horizontal). Su forma estacionaria: $\\vec E(\\vec r,t)=2\\vec\\sigma\\,e^{i\\vec k\\cdot\\vec r}\\cos\\omega t$. Y la cuantización de la pág. 3 se hereda eje por eje:\n$$\\vec k=\\frac{\\pi}{L}\\vec n,\\qquad\\vec n=n_x\\hat x+n_y\\hat y+n_z\\hat z,\\qquad k^2=\\frac{\\pi^2}{L^2}\\left(n_x^2+n_y^2+n_z^2\\right)$$\nQUÉ produce: cada modo de la cavidad queda etiquetado por una terna de enteros POSITIVOS $(n_x,n_y,n_z)$, y cada modo trae DOS polarizaciones independientes (el plano perpendicular a $\\vec k$ es bidimensional). POR QUÉ importa: contar modos será contar puntos de una retícula en el octante positivo — la misma geometría de la Nota 13p — y el factor 2 de polarización entrará al final del conteo (pág. 6).',
      },
      {
        title: 'El calentamiento: el conteo de la partícula masiva',
        text: '«To go further, we consider the quantum mechanical energy of a particle in three dimensional well with infinite potential walls» (pág. 4):\n$$\\varepsilon_{n_xn_yn_z}=\\frac{h^2}{8mL^2}\\left(n_x^2+n_y^2+n_z^2\\right),\\qquad M=\\frac{8mL^2}{h^2}\\,\\varepsilon=n_x^2+n_y^2+n_z^2$$\n«The degeneracy of the energy is given by the number of ways in which $M$ can be written as the sum of three square integers» — la grilla con ejes $n_y,n_x$ y los cuadrantes de la circunferencia es la MISMA figura de la Nota 13p pág. 2: los tripletes válidos son puntos de retícula, la condición energética es la esfera $R^2=n_x^2+n_y^2+n_z^2$ con $R\\sim\\frac{2L}{h}\\sqrt{2m\\varepsilon}$, y como $n_i\\ge1$ solo cuenta el OCTANTE:\n$$\\Phi(\\varepsilon)=\\frac18\\frac{4\\pi R^3}{3}=\\frac\\pi6\\left(\\frac{8mL^2}{h^2}\\varepsilon\\right)^{3/2},\\qquad\\frac{d\\Phi}{d\\varepsilon}=\\frac\\pi4\\left(\\frac{8mL^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}$$\ny EN ROJO la banda: $g(\\varepsilon,\\Delta\\varepsilon)=\\frac{d\\Phi(\\varepsilon)}{d\\varepsilon}\\Delta\\varepsilon$. (La transcripción de la pág. 4 omite el exponente $3/2$ del paréntesis en $\\frac{d\\Phi}{d\\varepsilon}$ — errata registrada: sin él la dimensional falla y el ancla del paso siguiente no cuadra; con él se recupera exactamente la $w(E,\\Delta E)=\\frac\\pi4\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E$ de la Nota 13p pág. 4.) QUÉ produce: la maquinaria de conteo lista, en la variable que el profesor ya dominaba.',
      },
      {
        title: 'El ancla 10²⁸',
        text: '«How large is this degeneracy?» (pág. 5): con los MISMOS datos de la Nota 13p — $\\varepsilon=\\frac32kT$ con $T=300$ K, $m=10^{-22}$ g, $L=10$ cm, $\\Delta\\varepsilon=0.01\\,\\varepsilon$ (banda del 1%) — el profesor re-evalúa su propio cálculo:\n$$g(\\varepsilon,\\Delta\\varepsilon)\\approx10^{28}$$\n(la aritmética completa, paso a paso con las constantes del apunte: ver el ejemplo resuelto 1). QUÉ produce: la justificación del paso suma→integral — con $\\sim10^{28}$ estados en una banda del 1%, el espectro es una nube que se puede tratar como continuo. POR QUÉ el profesor lo re-deriva aquí: es su ancla-firma reciclada (13p, págs. 3–4) — el número que impresiona vuelve como puente entre notas, justo antes de cambiar el ingrediente.',
      },
      {
        title: 'El conteo para el fotón: el octante en el espacio k',
        text: '«Let us now consider the same situation but for a photon instead of a particle in a cubic box» (pág. 5). El ingrediente que cambia es la relación energía-vector de onda: para el fotón, $\\varepsilon=\\hbar c\\,|\\vec k|=\\hbar ck$ — LINEAL en $k$, no cuadrática. Con las ondas estacionarias de la pág. 3 (margen: «see p(3) standing waves»):\n$$\\frac{k^2L^2}{\\pi^2}=n_x^2+n_y^2+n_z^2=M$$\n«The problem is to find all the values of $M$ that can be obtained from the sum of the squares of $n_x,n_y,n_z$». La esfera ahora tiene radio $R=\\frac{kL}{\\pi}$, y los estados que caben en el octante:\n$$\\Phi(k)=\\frac18\\frac43\\pi R^3=\\frac\\pi6\\left(\\frac{kL}{\\pi}\\right)^3=\\frac{L^3k^3}{6\\pi^2}=\\frac{Vk^3}{6\\pi^2}\\qquad\\Rightarrow\\qquad g(k)\\,dk=\\frac{d\\Phi(k)}{dk}dk=\\frac{Vk^2\\,dk}{2\\pi^2}$$\nQUÉ se hace: la MISMA geometría (esfera + octante) con la nueva relación $R=\\frac{kL}\\pi$. POR QUÉ es válido: la retícula de $(n_x,n_y,n_z)$ no cambió — solo la interpretación de $R$ en términos de la energía. QUÉ produce: la densidad de modos por unidad de $k$, creciente como $k^2$ porque es la superficie de la esfera (Cavalieri, Nota 13).',
      },
      {
        title: 'El cambio a energía y el factor 2',
        text: 'Cambio de variable $\\varepsilon=\\hbar ck$ (pág. 6): $k^2=\\frac{\\varepsilon^2}{\\hbar^2c^2}$ y $dk=\\frac{d\\varepsilon}{\\hbar c}$, así que\n$$g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2}{2\\pi^2\\hbar^2c^2}\\cdot\\frac{d\\varepsilon}{\\hbar c}=\\frac{V\\varepsilon^2d\\varepsilon}{2\\pi^2\\hbar^3c^3}$$\nY el ingrediente fotónico propio: «In the case of the photon, it can have also a spin degeneracy (polarization) with 2 values» — la transversalidad de la pág. 3 son DOS polarizaciones independientes por modo. El resultado, EN ROJO (pág. 6) — la densidad de estados para fotones:\n$$g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$$\nQUÉ produce: el objeto que convierte cualquier suma sobre modos en una integral. POR QUÉ el factor 2: contar modos contó cada $\\vec k$ una vez; el fotón sin masa de espín 1 solo admite las dos orientaciones transversales — dos estados de polarización por modo.',
      },
      {
        title: 'La función de partición sin μ',
        text: '«How to use the density of states for photons» (pág. 6). La energía total en números de ocupación: $E[\\{n_k\\}]=\\sum_kE_kn_k=\\sum_k\\varepsilon_kn_k$, con $n_k=0,1,2,\\ldots$ (bosones: sin techo). «Since photons are Bosons, the partition function is» $\\Phi(V,T)=\\sum_{\\{n_k\\}}e^{-\\beta E[\\{n_k\\}]}=\\sum_{\\{n_k\\}}e^{-\\beta\\sum_k\\varepsilon_kn_k}$. Y aquí la frase que decide (pág. 6, última línea): «Since the number of photons is not conserved, we do not have a [suma restringida $\\sum n_k=N$] but actually»\n$$Q(V,T)=\\prod_k\\left(\\sum_{n_k=0}^{\\infty}e^{-\\beta\\epsilon_kn_k}\\right)\\quad\\Rightarrow\\quad Q(V,T)=\\prod_k\\frac{1}{1-e^{-\\beta\\epsilon_k}}$$\nQUÉ se hace: la suma múltiple sobre listas de ocupación se vuelve PRODUCTO de sumas de un solo modo. POR QUÉ es válido: el exponencial ya factoriza, $e^{-\\beta\\sum_k\\varepsilon_kn_k}=\\prod_ke^{-\\beta\\varepsilon_kn_k}$, y SIN la restricción $N=\\sum_kn_k$ ningún acoplamiento impide separar las sumas (el paso que en la Nota 19 exigía sumas barradas y que la Nota 23 conseguirá sumando sobre todos los $N$); cada factor es la serie geométrica de la $\\Xi^{BE}$ de la Nota 18 (pág. 8) con $\\mu=0$, de razón $e^{-\\beta\\epsilon_k}<1$. QUÉ produce: la $Q$ del gas entero como producto infinito — y de paso, el motivo profundo de que no haya $\\mu$: no hay $N$ al que imponérselo. (El profesor usa aquí $\\Phi$ y $Q$ para la misma función, y tacha «sum» al anunciar el siguiente paso.)',
      },
      {
        title: 'ln Q como integral y la expansión del logaritmo',
        text: '«Taking the logarithmetic» (sic) — el logaritmo convierte el producto en suma: $\\ln Q(V,T)=-\\sum_k\\ln\\left(1-e^{-\\beta\\epsilon_k}\\right)$. Y con la densidad de estados, «we transform the [tachado: sum] to an integral»:\n$$\\ln Q(V,T)=-\\int g(\\epsilon)\\ln\\left(1-e^{-\\beta\\epsilon}\\right)d\\epsilon=-\\frac{V}{\\pi^2c^3\\hbar^3}\\int_0^{\\infty}\\epsilon^2\\ln\\left(1-e^{-\\beta\\epsilon}\\right)d\\epsilon$$\nPara evaluarla, la expansión con $x=e^{-\\beta\\epsilon}$ — la SEGUNDA línea del apunte es la correcta (la primera está garbled: errata registrada):\n$$\\ln(1-x)=-x-\\frac{x^2}{2}-\\frac{x^3}{3}-\\cdots=-\\sum_{n=1}^{\\infty}\\frac{x^n}{n}\\quad\\Rightarrow\\quad-\\ln\\left(1-e^{-\\beta\\epsilon}\\right)=\\sum_{n=1}^{\\infty}\\frac1n\\,e^{-n\\beta\\epsilon}$$\nQUÉ produce: el integrando convertido en una SERIE de integrales elementales,\n$$\\ln Q(V,T)=\\frac{V}{\\pi^2c^3\\hbar^3}\\sum_{n=1}^{\\infty}\\frac1n\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}\\,d\\epsilon$$\nPOR QUÉ es válido: para $\\beta\\epsilon>0$ la serie converge uniformemente y el integrando decae exponencialmente — el intercambio suma-integral es legítimo.',
      },
      {
        title: 'Término a término y la ζ(4)',
        text: '«Integrating term by term» (pág. 8). La integral patrón que el profesor aplica sin escribirla (laguna documentada del apunte — su demostración completa en la pista 5 y el ejemplo 2):\n$$\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}\\,d\\epsilon=\\frac{2}{(n\\beta)^3}$$\nEntonces:\n$$\\ln Q=\\frac{V}{\\pi^2\\hbar^3c^3}\\,\\frac{2}{\\beta^3}\\sum_{n=1}^{\\infty}\\frac{1}{n^4}=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\,\\xi(4)$$\n«Where $\\xi(4)$ is the Riemann Zeta function and represents the summation and $\\xi(4)=\\frac{\\pi^4}{90}$» — el estreno de la función zeta en el curso (el profesor escribe $\\xi$; grafía conservada en cita, $\\zeta$ en el cuerpo). El valor $\\zeta(4)=\\frac{\\pi^4}{90}$ se enuncia SIN prueba: es un dato del apunte (la prueba clásica por series de Fourier es complemento opcional). QUÉ produce, con $\\beta=\\frac1{kT}$:\n$$\\ln Q=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$$\nla función de partición del gas de fotones en forma cerrada.',
      },
      {
        title: 'La energía interna: U ∝ T⁴',
        text: 'La receta canónica (resultado clave de la Nota 16): $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_V$. Con $\\ln Q=\\frac{\\pi^2V}{45(c\\hbar)^3}(kT)^3$, la derivada es $\\frac{\\partial}{\\partial T}(kT)^3=3k(kT)^2$ (la línea intermedia del apunte aparece garbled — «$3\\left(\\frac kk T\\right)^2k^3$», errata registrada; el recuadro final es correcto):\n$$U=kT^2\\cdot\\frac{\\pi^2V}{45(c\\hbar)^3}\\cdot3k(kT)^2=\\frac{3\\pi^2V(kT)^4}{45(c\\hbar)^3}$$\n$$\\boxed{U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}}$$\nQUÉ produce: la densidad de energía crece como $T^4$ — es la ley de Stefan-Boltzmann para la densidad de energía, que el profesor RECUADRA sin nombrar (el nombre se añade aquí como complemento avisado). POR QUÉ sale tan limpia: en el gas de fotones no hay $N$ con quien comparar — su única termodinámica es $U(V,T)$, sin $\\mu$ y sin $N$.',
      },
      {
        title: 'El tratamiento en ω y la distribución de Planck',
        text: '«Treatment based on the angular frequency $\\omega$» (pág. 8): $\\omega=2\\pi\\nu$ ($\\nu$ = *linear frequency*) y $\\varepsilon=h\\nu=\\hbar\\omega$ (el apunte lo escribe en su forma tortuera $\\varepsilon=h\\nu=\\hbar\\,2\\pi\\nu\\,\\frac{2\\pi}{2\\pi}=\\hbar\\omega$ — conservada en cita). El índice de la suma cambia de $\\sum_{\\varepsilon_k}$ a $\\sum_{\\omega_k}$, y la densidad de estados se re-escribe con el Jacobiano $d\\varepsilon=\\hbar\\,d\\omega$:\n$$g(\\varepsilon)d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2c^3\\hbar^3}\\ \\rightarrow\\ g(\\omega)d\\omega=\\frac{V(\\hbar\\omega)^2\\hbar\\,d\\omega}{\\pi^2c^3\\hbar^3}=\\frac{V\\omega^2}{\\pi^2c^3}\\,d\\omega$$\n(pág. 9) $\\ln Q(V,T)=-\\int g(\\omega)\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega$ (el $\\hbar$ EN ROJO) $=-\\frac{V}{\\pi^2c^3}\\int_0^{\\infty}\\omega^2\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega$. La energía por derivada respecto a $\\beta$: $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_V$, con la derivada limpia (los signos del apunte quedaron garbled — errata registrada; reconstrucción en la pista 7):\n$$\\frac{\\partial}{\\partial\\beta}\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)=\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}\\quad\\Rightarrow\\quad\\frac{U}{V}=\\frac{\\hbar}{\\pi^2c^3}\\int_0^{\\infty}\\frac{\\omega^3d\\omega}{e^{\\beta\\hbar\\omega}-1}=\\int_0^{\\infty}\\rho(\\omega,T)\\,d\\omega$$\ncon el recuadro de la pág. 9 — «Planck\'s blackbody radiation distribution»:\n$$\\boxed{\\rho(\\omega,T)=\\frac{\\hbar}{\\pi^2c^3}\\,\\omega^3\\,\\frac{1}{e^{\\beta\\hbar\\omega}-1}}$$\nQUÉ produce: el espectro completo del cuerpo negro. La nota TERMINA aquí — el resto de la pág. 9 y la 10 quedan en blanco. Los límites clásicos de $\\rho$ (Rayleigh-Jeens y Wien) NO aparecen en el apunte: se desarrollan como complemento marcado en la pista 8, el ejemplo 3 y el ejercicio 4.',
      },
    ],
  },
  keyResults: [
    { label: 'Modos de la cavidad (ondas estacionarias)', latex: 'k_n=\\frac{n\\pi}{L};\\qquad\\vec k=\\frac{\\pi}{L}\\vec n,\\qquad k^2=\\frac{\\pi^2}{L^2}\\left(n_x^2+n_y^2+n_z^2\\right)', note: 'Págs. 2–3: los nodos en las paredes 0 y L cuantizan el vector de onda; cada modo es una terna de enteros positivos con DOS polarizaciones (transversalidad σ⃗·k⃗=0).' },
    { label: 'El fotón (con k=2π/λ y ω=kc recuadrados)', latex: '\\varepsilon=h\\nu=\\hbar\\omega=\\hbar ck,\\qquad P=\\frac{h}{\\lambda}=\\hbar k', note: 'Pág. 2: el diccionario onda-partícula — el dato de entrada de la mecánica cuántica de la radiación, citado sin derivar.' },
    { label: 'El conteo en k', latex: '\\Phi(k)=\\frac{Vk^3}{6\\pi^2},\\qquad g(k)\\,dk=\\frac{Vk^2\\,dk}{2\\pi^2}', note: 'Pág. 5: la esfera de radio R=kL/π y su octante — la misma geometría de la Nota 13p con la relación lineal ε=ℏck.' },
    { label: 'La densidad de estados de fotones (en rojo)', latex: 'g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3};\\qquad g(\\omega)\\,d\\omega=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}', note: 'Pág. 6: tras el cambio ε=ℏck (dispersión lineal ⇒ potencia ε²) y el factor 2 de polarización («spin degeneracy with 2 values») — el objeto que convierte sumas en integrales.' },
    { label: 'La Q sin μ', latex: 'Q(V,T)=\\prod_k\\frac{1}{1-e^{-\\beta\\epsilon_k}}', note: 'Pág. 7: la Ξ^BE de la Nota 18 con μ=0 — sin conservación de N no hay restricción que acople las sumas; la Nota 23 pág. 4 lo retro-explicará.' },
    { label: 'ln Q con ζ(4)', latex: '\\ln Q=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\,\\zeta(4)=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3},\\qquad\\zeta(4)=\\frac{\\pi^4}{90}', note: 'Págs. 7–8: expansión ln(1−x)=−Σxⁿ/n + integral término a término — el ESTRENO de la función zeta en el curso (el profesor escribe ξ(4); el valor se da como dato).' },
    { label: 'U (recuadrado por el profesor)', latex: 'U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}', note: 'Pág. 8: la densidad de energía ∝ T⁴ — ES la ley de Stefan-Boltzmann para la densidad de energía; el profesor la recuadra sin nombrarla (nombre añadido como complemento).' },
    { label: 'Planck (recuadrado por el profesor)', latex: '\\rho(\\omega,T)=\\frac{\\hbar}{\\pi^2c^3}\\,\\frac{\\omega^3}{e^{\\beta\\hbar\\omega}-1}', note: 'Pág. 9: «Planck\'s blackbody radiation distribution» — el resultado que cierra la nota (el resto de la pág. 9 y la 10 quedan en blanco).' },
  ],
  hints: [
    {
      id: 'h22-1',
      kind: 'reconocimiento',
      title: 'La tesis del encabezado: un gas de Bose sin N',
      text: 'Antes de cualquier fórmula, la física de la pág. 1: ¿por qué el gas de fotones no tiene $N$ fijo — y qué se gana con eso? El encabezado lo anuncia («An Ideal Gas of Photons») y el «However» subrayado lo decide.',
      application: {
        steps: [
          { title: 'Por qué N no se conserva', text: 'La cavidad la rodean átomos de pared que «constantly emit and absorb radiation»: un fotón puede ser absorbido por la pared y re-emitido como dos de menor energía, o a la inversa — en el equilibrio lo que fija la pared a temperatura $T$ es la ENERGÍA intercambiada, no el número de cuantos. No existe un $N$ del gas de fotones que conservar.' },
          { title: 'Qué se gana: las sumas libres', text: 'La función de partición suma sobre TODAS las listas de ocupación $\\{n_k\\}$; con la restricción $\\sum_kn_k=N$ las sumas quedan acopladas (las sumas barradas de la Nota 19) y nada factoriza. Sin ella, $e^{-\\beta\\sum_k\\varepsilon_kn_k}=\\prod_ke^{-\\beta\\varepsilon_kn_k}$ se separa de inmediato en $\\prod_k\\sum_{n_k}e^{-\\beta\\varepsilon_kn_k}$ — el producto de series geométricas de la pág. 7.' },
          { title: 'La lectura de ensemble (sin nombrarla aún)', text: 'Imponer $N$ exigiría un multiplicador — un $\\mu$ — y con él la $\\Xi^{BE}$ de la Nota 18. El fotón no lo necesita: su $Q$ ES la $\\Xi^{BE}$ con $\\mu=0$. La Nota 23 (pág. 4) lo dirá de retorno: «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics» — el gas de fotones, caso particular del formalismo general, derivado ANTES de que el general exista en el curso.' },
        ],
      },
    },
    {
      id: 'h22-2',
      kind: 'planteamiento',
      title: 'Ondas estacionarias: por qué k_n = nπ/L',
      text: 'El apunte da la cuantización por sabida; el argumento completo (laguna F.1 del análisis): solo las ondas que encajan en la cavidad sobreviven al equilibrio.',
      application: {
        steps: [
          { title: 'La superposición que no viaja', text: 'Dos ondas viajeras contrarias suman $\\sin(kx-\\omega t)+\\sin(kx+\\omega t)=2\\sin kx\\,\\cos\\omega t$: un perfil $\\sin kx$ fijo que oscila en $\\cos\\omega t$ — «it does not move either backward or forward». Los nodos ($\\sin kx=0$) están quietos para TODO $t$: $kx=n\\pi$.' },
          { title: 'Las paredes exigen nodos', text: 'La onda está «fixed at the end points 0 and L»: nodo en $x=0$ (automático en $\\sin kx$) y nodo en $x=L$ exigen $kL=n\\pi$ — en la cavidad caben $n$ medias longitudes de onda ($\\lambda_n=\\frac{2L}n$). De ahí $k_n=\\frac{n\\pi}L$, $n=1,2,\\ldots$, con «$L$ is the dimension of the cavity».' },
          { title: 'La coexistencia de los dos k', text: 'La pág. 2 recuadra $k=\\frac{2\\pi}\\lambda$ (la onda VIAJERA) y la pág. 3 cuantiza $\\vec k=\\frac{\\pi}{L}\\vec n$ (la ESTACIONARIA): el espaciamiento de modos es $\\frac{\\pi}L$ por eje — no $\\frac{2\\pi}L$ — porque los nodos fijan MEDIAS longitudes de onda. La nota marginal del original lo advierte: «Actually $k\\equiv k_n$ so far, each n term as a sea wave» (parcialmente ilegible).' },
          { title: 'En 3D, un modo por terna', text: 'La onda $\\vec E=\\vec\\sigma\\,e^{i(\\vec k\\cdot\\vec r-\\omega t)}$ con $\\vec\\sigma\\cdot\\vec k=0$ es transversal: por cada $\\vec k$ hay DOS polarizaciones independientes (el plano perpendicular a $\\vec k$ es bidimensional). Contar modos = contar ternas $(n_x,n_y,n_z)$ de enteros positivos — y duplicar al final por polarización.' },
        ],
      },
    },
    {
      id: 'h22-3',
      kind: 'tecnica',
      title: 'El octante, otra vez: la geometría heredada de 13p',
      text: 'El conteo de modos es la MISMA construcción de la Nota 13p (y del Problem 18-42 de McQuarrie) con una variable nueva: la esfera en el espacio de números cuánticos y su octante.',
      application: {
        steps: [
          { title: 'De modos a puntos de retícula', text: 'Cada terna $(n_x,n_y,n_z)$ es un punto de la retícula de enteros positivos; la condición de energía fija dibuja la esfera $R^2=n_x^2+n_y^2+n_z^2$: masiva con $R\\sim\\frac{2L}{h}\\sqrt{2m\\varepsilon}$ (pág. 4), fotón con $R=\\frac{kL}{\\pi}$ (pág. 5). El conteo no cambia: cambia la relación entre $R$ y la energía.' },
          { title: 'Por qué solo el octante', text: 'Los números cuánticos de la caja con paredes duras son POSITIVOS ($n_i=1,2,\\ldots$ — no hay estado $n=0$): de los 8 octantes de la esfera solo cuenta el positivo — el mismo matiz registrado en 13p. Por eso $\\Phi=\\frac18\\cdot\\frac43\\pi R^3$.' },
          { title: 'Derivar el volumen', text: '$\\Phi(k)=\\frac{Vk^3}{6\\pi^2}$ y $g(k)=\\frac{d\\Phi}{dk}=\\frac{Vk^2}{2\\pi^2}$: la densidad de modos crece como $k^2$ porque la superficie de la esfera crece como $R^2$ — el conteo ES geometría (el principio de Cavalieri de la Nota 13 hecho densidad de estados).' },
          { title: 'El cambio a energía con Jacobiano', text: 'Con $\\varepsilon=\\hbar ck$: $k^2=\\frac{\\varepsilon^2}{\\hbar^2c^2}$ y $dk=\\frac{d\\varepsilon}{\\hbar c}$ — el $\\varepsilon^2$ del fotón viene de $k^2\\times k$ (superficie × Jacobiano). El contraste con la masiva: allí $\\varepsilon\\propto k^2$ da $g(\\varepsilon)\\propto\\varepsilon^{1/2}$ (pág. 4); aquí $\\varepsilon\\propto k$ da $g(\\varepsilon)\\propto\\varepsilon^2$ — LA DISPERSIÓN DECIDE LA POTENCIA, y esa diferencia es todo lo que cambia entre el calentamiento y el conteo fotónico.' },
        ],
      },
    },
    {
      id: 'h22-4',
      kind: 'verificacion',
      title: 'El ancla 10²⁸: el control numérico del profesor',
      text: 'Antes de cambiar de ingrediente, el profesor re-evalúa su número-firma («How large is this degeneracy?», pág. 5) — el control que autoriza el continuo.',
      application: {
        steps: [
          { title: 'Los datos de 13p, intactos', text: '$\\varepsilon=\\frac32kT$ con $T=300$ K, $m=10^{-22}$ g, $L=10$ cm, $\\Delta\\varepsilon=0.01\\,\\varepsilon$: exactamente los de las págs. 3–4 de la Nota 13p — el ancla re-reciclada, puente entre notas (la firma didáctica del profesor).' },
          { title: 'La aritmética, con la fórmula completa', text: 'Con $g=\\frac\\pi4\\left(\\frac{8mL^2}{h^2}\\right)^{3/2}\\varepsilon^{1/2}\\Delta\\varepsilon$: $\\frac{8mL^2}{h^2}=1.8\\times10^{40}$, $\\varepsilon^{1/2}=7.9\\times10^{-11}$, $\\Delta\\varepsilon=6.2\\times10^{-23}$ — producto: $g\\approx9.5\\times10^{27}\\approx10^{28}$ ✓ (la transcripción omite el exponente $3/2$ del paréntesis: sin él el resultado cae a $\\sim10^8$ — el ancla ES el detector de la errata).' },
          { title: 'Lo que el ancla compra', text: '$10^{28}$ estados en una banda del 1%: el espectro es una nube, no una escalera — la suma $\\sum_k$ puede reemplazarse por $\\int g(\\varepsilon)d\\varepsilon$ sin pérdida apreciable. El mismo argumento que justificará TODOS los pasos suma→integral del resto del curso (Notas 19, 24, 25, 26…).' },
        ],
      },
    },
    {
      id: 'h22-5',
      kind: 'tecnica',
      title: 'La integral patrón del gas de fotones',
      text: 'El profesor aplica $\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}d\\epsilon=\\frac{2}{(n\\beta)^3}$ sin escribirla (pág. 8) — la laguna F.4 del análisis. Se gana con el truco de derivar de las Notas 14p/21.',
      application: {
        steps: [
          { title: 'La integral madre', text: '$\\int_0^{\\infty}e^{-a\\epsilon}d\\epsilon=\\frac1a$ para $a>0$ — elemental. Todo lo demás son derivadas de esta con respecto al parámetro.' },
          { title: 'El truco de derivar respecto al parámetro', text: 'Derivando dos veces bajo la integral: $\\frac{\\partial^2}{\\partial a^2}\\int_0^{\\infty}e^{-a\\epsilon}d\\epsilon=\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon=\\frac{\\partial^2}{\\partial a^2}\\left(\\frac1a\\right)=\\frac{2}{a^3}$ — el pariente directo del operador $\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n$ de las Notas 14p y 21 (allí sobre la serie geométrica; aquí sobre la integral). Con $a=n\\beta$: $\\frac{2}{(n\\beta)^3}$ ✓.' },
          { title: 'La escala Γ de fondo', text: 'En general $\\int_0^{\\infty}\\epsilon^se^{-a\\epsilon}d\\epsilon=\\frac{\\Gamma(s+1)}{a^{s+1}}$ (la función Γ de la Nota 13pp): con $s=2$, $\\Gamma(3)=2!=2$ ✓. La misma escalera aparecerá con $\\omega^3$ ($s=3$, $\\Gamma(4)=6$) en la comprobación $U/V=\\int\\rho\\,d\\omega$ — y en Debye (Nota 24).' },
          { title: 'Verificación rápida', text: 'Dimensiones: $[\\epsilon^2d\\epsilon/a^3]=$ energía³ × (1/energía)³ ✓ adimensional. Y con $a=n\\beta$ cada término decae como $\\frac1{n^3}$: la serie $\\sum\\frac1n\\cdot\\frac1{n^3}=\\sum\\frac1{n^4}$ converge — ese es exactamente el advenimiento de la $\\zeta(4)$.' },
        ],
      },
    },
    {
      id: 'h22-6',
      kind: 'tecnica',
      title: 'La cadena ζ: del logaritmo a ζ(4)=π⁴/90',
      text: 'El cierre del cálculo tiene dos piezas enunciadas: la expansión de $\\ln(1-x)$ y el valor $\\zeta(4)$. El profesor las escribe y las NOMBRA («Riemann Zeta function»); el valor se da como dato.',
      application: {
        steps: [
          { title: 'La expansión correcta (y la garbled)', text: 'El apunte escribe dos líneas: la primera ($\\ln(1-x)=(1-x)-\\frac{(x)^2}{2}+\\cdots$) está garbled; la segunda es la buena: $\\ln(1-x)=-x-\\frac{x^2}{2}-\\frac{x^3}{3}-\\cdots=-\\sum_{n\\ge1}\\frac{x^n}{n}$. El signo importa: $\\ln Q$ lleva un menos delante, así que $-\\ln(1-e^{-\\beta\\epsilon})=\\sum\\frac1ne^{-n\\beta\\epsilon}>0$ — la línea final del apunte omite el signo (es la expansión de $-\\ln(1-x)$: errata registrada).' },
          { title: 'La suma ζ(4) como dato del apunte', text: '$\\sum_{n=1}^{\\infty}\\frac1{n^4}=\\zeta(4)=\\frac{\\pi^4}{90}$ — enunciado sin prueba (la clásica por series de Fourier de $x^2$ es complemento opcional). Lo que la nota SÍ registra es el nombre: «Where $\\xi(4)$ is the Riemann Zeta function and represents the summation» — el patrón del profesor de nombrar la herramienta que usa (grafía $\\xi$ conservada en cita).' },
          { title: 'El ensamblaje final', text: '$\\ln Q=\\frac{V}{\\pi^2\\hbar^3c^3}\\cdot\\frac2{\\beta^3}\\cdot\\zeta(4)=\\frac{2V}{\\pi^2(c\\hbar\\beta)^3}\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$ — con el chequeo de escala: $\\frac{(kT)^3}{(\\hbar c)^3}$ tiene unidades de $\\frac{\\text{energía}^3}{(\\text{energía}\\cdot\\text{longitud})^3}=\\frac1{\\text{longitud}^3}$, y multiplicado por $V$ queda adimensional ✓ (como debe ser un $\\ln Q$).' },
        ],
      },
    },
    {
      id: 'h22-7',
      kind: 'interpretacion',
      title: 'El doble tratamiento ε→ω y la derivada limpia de U',
      text: 'El profesor rehace el cálculo en la variable $\\omega$ (págs. 8–9) — «Treatment based on the angular frequency $\\omega$» — y el paso a $U$ de la pág. 9 quedó con los signos garbled en la transcripción: la reconstrucción limpia (laguna F.6 del análisis) es parte del contenido de esta clase.',
      application: {
        steps: [
          { title: 'El cambio de variable, dos veces legítimo', text: 'La física no depende de la variable de conteo: $g(\\omega)d\\omega=\\frac{V\\omega^2}{\\pi^2c^3}d\\omega$ con $\\varepsilon=\\hbar\\omega$, o sea $\\varepsilon^2d\\varepsilon\\to(\\hbar\\omega)^2\\hbar\\,d\\omega$ — el $\\hbar$ EN ROJO del apunte es justamente el Jacobiano $d\\varepsilon=\\hbar\\,d\\omega$, que come las tres $\\hbar$ del denominador. La misma $Q$, escrita en otra lengua.' },
          { title: 'La derivada limpia', text: '$U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_V=\\frac{V}{\\pi^2c^3}\\int_0^{\\infty}\\omega^2\\,\\frac{\\partial}{\\partial\\beta}\\left[-\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)\\right]d\\omega$; con la regla de la cadena, $\\frac{\\partial}{\\partial\\beta}\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)=\\frac{\\hbar\\omega\\,e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}=\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$ — el signo menos del $-\\ln$ y el signo menos de la derivada del interior se cancelan; de ahí el denominador $e^{\\beta\\hbar\\omega}-1$ del recuadro (el resultado intermedio transcrito con signos invertidos es la errata #12 del análisis).' },
          { title: 'Dos rutas a la misma U', text: 'Por la vía $\\varepsilon$: $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_V=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ (recuadro de la pág. 8). Por la vía $\\omega$: $\\frac UV=\\int_0^{\\infty}\\rho(\\omega,T)d\\omega$ (pág. 9). La igualdad de las dos es el teorema de consistencia del formalismo — y el mejor ejercicio de la nota (ver ejercicios).' },
        ],
      },
    },
    {
      id: 'h22-8',
      kind: 'interpretacion',
      title: 'Qué dice el espectro de Planck (complemento: los límites)',
      text: 'La nota recuadra $\\rho(\\omega,T)$ y se corta: la LECTURA del espectro — sus límites clásicos y su máximo — no está en el apunte. Lo que sigue es COMPLEMENTO de plataforma marcado (lagunas F.7 y F.8 del análisis), construido sobre el recuadro.',
      application: {
        steps: [
          { title: 'La forma: una competencia de dos potencias', text: '$\\rho=\\frac{\\hbar}{\\pi^2c^3}\\omega^3\\cdot\\frac1{e^{\\beta\\hbar\\omega}-1}$ es el producto de $\\omega^3$ (más modos a mayor frecuencia: $g(\\omega)\\propto\\omega^2$, más el $\\hbar\\omega$ por fotón) y el decaimiento tipo Boltzmann $e^{-\\beta\\hbar\\omega}$ (fotones caros, improbables): de la competencia nace un MÁXIMO — el espectro no diverge.' },
          { title: 'Baja frecuencia: Rayleigh-Jeans y la catástrofe', text: 'Para $\\beta\\hbar\\omega\\ll1$: $e^{\\beta\\hbar\\omega}\\approx1+\\beta\\hbar\\omega$ y $\\rho\\to\\frac{\\hbar\\omega^3}{\\pi^2c^3\\,\\beta\\hbar\\omega}=\\frac{kT\\,\\omega^2}{\\pi^2c^3}$ — el resultado CLÁSICO (equipartición: cada modo porta $kT$), que crece como $\\omega^2$ sin freno: la catástrofe ultravioleta que motivó a Planck. El $\\hbar$ del exponente es exactamente lo que la cura.' },
          { title: 'Alta frecuencia: Wien y el desplazamiento', text: 'Para $\\beta\\hbar\\omega\\gg1$: $\\rho\\to\\frac{\\hbar\\omega^3}{\\pi^2c^3}e^{-\\beta\\hbar\\omega}$ — la cola exponencial de Wien. Y en la variable $\\lambda$ el máximo se corre como $\\lambda_{max}T=2.898\\times10^{-3}$ m·K (la ley de desplazamiento: el horno rojo que se azulea al calentar — ver el ejemplo 3).' },
          { title: 'U ∝ T⁴ tiene nombre', text: 'El recuadro $U=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ es la ley de Stefan-Boltzmann para la densidad de energía: $\\frac UV=aT^4$ con $a=\\frac{\\pi^2k^4}{15\\hbar^3c^3}$ — el profesor NO la nombra (el bautismo es complemento, como toda esta pista).' },
        ],
      },
    },
    {
      id: 'h22-9',
      kind: 'verificacion',
      title: 'Las verificaciones disponibles (y una ausencia reveladora)',
      text: 'El método del curso: ningún resultado sin su control. Para el gas de fotones hay dos controles inmediatos y uno estructural que contrasta con Debye.',
      application: {
        steps: [
          { title: 'U/V = ∫ρ dω', text: 'Con $x=\\beta\\hbar\\omega$: $\\frac{\\hbar}{\\pi^2c^3}\\left(\\frac{kT}{\\hbar}\\right)^4\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}$ y $\\int_0^{\\infty}\\frac{x^3dx}{e^x-1}=\\sum_{n\\ge1}\\frac{3!}{n^4}=6\\zeta(4)=\\frac{\\pi^4}{15}$, así que $\\frac UV=\\frac{\\pi^2(kT)^4}{15\\hbar^3c^3}$ — EXACTAMENTE el recuadro $U/V$ de la pág. 8 ✓: dos rutas, un número (la marca de un formalismo sano).' },
          { title: 'Dimensiones de ρ', text: '$\\left[\\frac{\\hbar\\omega^3}{c^3}\\right]=\\frac{\\text{J·s}\\cdot\\text{s}^{-3}}{\\text{m}^3\\text{s}^{-3}}=\\frac{\\text{J·s}}{\\text{m}^3}$ ✓ — energía por unidad de volumen por unidad de $\\omega$: multiplicar por $d\\omega$ da densidad de energía, que es lo que $\\frac UV=\\int\\rho\\,d\\omega$ afirma.' },
          { title: 'Por qué el fotón NO necesita corte (y el fonón sí)', text: '$\\int_0^{\\infty}g(\\omega)d\\omega$ diverge — hay infinitos modos — y no pasa nada: el número de fotones no se fija, no hay $3N$ que normalizar, y el propio $e^{-\\beta\\hbar\\omega}$ apaga el ultravioleta en $U$. El contraste estructural con la Nota 24: en Debye la red tiene $3N$ grados de libertad y el corte $\\omega_D$ es contabilidad física obligatoria — misma maquinaria, dos contabilidades.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e22-1', q: 'Explique por qué el gas de fotones se trata en el ensemble canónico sin multiplicador químico (la no conservación de $N$ y sus consecuencias sobre las sumas de ocupación) y derive $Q(V,T)=\\prod_k\\left(1-e^{-\\beta\\epsilon_k}\\right)^{-1}$ desde la suma sobre listas de ocupación — indicando la relación con la $\\Xi^{BE}$ de la Nota 18.', hintIndex: 0 },
    { id: 'e22-2', q: 'Construya la cuantización de los modos de la cavidad: la onda estacionaria $2\\sin kx\\cos\\omega t$, sus nodos, $k_n=\\frac{n\\pi}L$ y $\\vec k=\\frac{\\pi}{L}\\vec n$; explique la transversalidad $\\vec\\sigma\\cdot\\vec k=0$ y el origen del factor 2 de polarización.', hintIndex: 1 },
    { id: 'e22-3', q: 'Derive el conteo del fotón: la esfera $R=\\frac{kL}{\\pi}$ en el espacio de números cuánticos, el octante, $\\Phi(k)=\\frac{Vk^3}{6\\pi^2}$ y $g(k)\\,dk=\\frac{Vk^2\\,dk}{2\\pi^2}$; efectúe el cambio $\\varepsilon=\\hbar ck$ e incluya las dos polarizaciones para obtener $g(\\varepsilon)\\,d\\varepsilon=\\frac{V\\varepsilon^2d\\varepsilon}{\\pi^2\\hbar^3c^3}$ (y su versión en $\\omega$).', hintIndex: 2 },
    { id: 'e22-4', q: 'Reproduzca el ancla $10^{28}$ del profesor con sus datos ($\\varepsilon=\\frac32kT$, $T=300$ K, $m=10^{-22}$ g, $L=10$ cm, $\\Delta\\varepsilon=0.01\\,\\varepsilon$) y explique qué propiedad del espectro autoriza, en adelante, el paso suma→integral.', hintIndex: 3 },
    { id: 'e22-5', q: 'Evalúe $\\ln Q$ término a término: la expansión $\\ln(1-x)=-\\sum\\frac{x^n}{n}$, la integral patrón $\\int_0^{\\infty}\\epsilon^2e^{-n\\beta\\epsilon}d\\epsilon=\\frac{2}{(n\\beta)^3}$ y el dato $\\zeta(4)=\\frac{\\pi^4}{90}$, hasta $\\ln Q=\\frac{\\pi^2V(kT)^3}{45(c\\hbar)^3}$; obtenga después $U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_V=\\frac{\\pi^2V(kT)^4}{15(\\hbar c)^3}$ (recuadro).', hintIndex: 5 },
    { id: 'e22-6', q: 'El tratamiento en $\\omega$: escriba $g(\\omega)\\,d\\omega=\\frac{V\\omega^2d\\omega}{\\pi^2c^3}$ y $\\ln Q=-\\frac{V}{\\pi^2c^3}\\int_0^{\\infty}\\omega^2\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)d\\omega$; derive $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_V$ con $\\frac{\\partial}{\\partial\\beta}\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)=\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$, obtenga la distribución de Planck $\\rho(\\omega,T)$ (recuadro) y verifique $\\frac UV=\\int_0^{\\infty}\\rho\\,d\\omega$ contra el recuadro de la pág. 8.', hintIndex: 6 },
  ],
  commonMistakes: [
    'Imponer un $N$ fijo (o introducir $\\mu$) en el gas de fotones: «the number of photons is not conserved» — la suma sobre ocupaciones es LIBRE y por eso factoriza; la $Q$ del gas es la $\\Xi^{BE}$ de la Nota 18 con $\\mu=0$, NO una canónica con la restricción $\\sum_kn_k=N$.',
    'Confundir los dos $k$ de las primeras páginas: $k=\\frac{2\\pi}\\lambda$ (la onda viajera, pág. 2) y $\\vec k=\\frac{\\pi}{L}\\vec n$ (los modos estacionarios, pág. 3) — el espaciamiento de modos es $\\frac{\\pi}L$ por eje (medias longitudes de onda entre nodos), no $\\frac{2\\pi}L$; y no mezclar el $k$ del vector de onda con el $k$ de $kT$ (el original usa la misma letra para ambos).',
    'Olvidar el factor 2 de polarización (o aplicarlo dos veces): la transversalidad $\\vec\\sigma\\cdot\\vec k=0$ da DOS polarizaciones por modo; sin el $\\times2$ la densidad de estados — y con ella $U$ y $\\rho$ — sale por la mitad.',
    'Perder el signo en la expansión: $\\ln(1-x)=-\\sum\\frac{x^n}{n}$ — la primera línea del apunte está garbled y la última omite el signo; $\\ln Q$ es POSITIVO porque lleva el menos delante del $\\ln\\left(1-e^{-\\beta\\epsilon}\\right)$. Escribir $\\sum\\frac{x^n}{n}$ sin el menos entrega un $\\ln Q$ negativo: el control inmediato.',
    'Usar $\\int_0^{\\infty}\\epsilon^2e^{-a\\epsilon}d\\epsilon=\\frac1{a^3}$ (sin el 2) o $\\frac2{a^2}$: la integral patrón vale $\\frac2{a^3}$ ($\\Gamma(3)=2!=2$) — y con $a=n\\beta$ la serie queda $\\sum\\frac1{n^4}=\\zeta(4)$, no $\\sum\\frac1{n^3}$.',
    'Derivar $\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)$ respecto a $\\beta$ perdiendo el factor $\\hbar\\omega$ o el signo (el desliz garbled de la pág. 9): la regla de la cadena da $\\frac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$ — el $-$ del $-\\ln$ y el $-$ de la derivada del interior se cancelan, y el denominador del recuadro es $e^{\\beta\\hbar\\omega}-1$, no $1-e^{-\\beta\\hbar\\omega}$.',
  ],
  prerequisites: ['sm-13p', 'sm-16', 'sm-18', 'sm-13', 'sm-17'],
}
