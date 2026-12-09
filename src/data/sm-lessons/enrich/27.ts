// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 27 «The Heat Capacity of Metals» (Lote 2 — NÚCLEO)
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/27.ts, sm-27) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 27 del
// profesor (13 págs., sin fecha visible — sigue a la 26 del 7-5-2025 y abre
// citándola; el Lote 2 cierra aquí), analizada en notes/NOTA_27.md y
// transcrita en transcripts/TRANS-L2-N27.md. El ejemplo 1 desarrolla la
// «Proof» en rojo de las págs. 9–10 con la verificación numérica que encarga
// la orientación (ejercicio 2 de su sección F); el ejemplo 2 despliega el
// paso comprimido de la pág. 11 — del recuadro general de f_n(z) al recuadro
// N/V corregido, con la identidad puente de Γ(5/2) —; el ejemplo 3 reconstruye
// el C_V de Einstein del recap en su forma limpia de la Nota 20 (la errata de
// los exponentes /2 de la pág. 5 está documentada y no se propaga — laguna 3).
// Los ejercicios siguen los «ejercicios representativos a preparar» de la
// sección F de NOTA_27.md: los tres niveles del C_V electrónico, la familia ζ
// (laguna 9), los números de γT (ejercicio 3) y la verificación de γT+αT³ con
// sus regímenes y su temperatura de cruce (ejercicio 4). La expansión se
// cita como «de Sommerfeld» SOLO como complemento didáctico: el nombre NO
// aparece en la nota. La pareja 26–27 es NÚCLEO del examen final.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLessonEnrichment } from '../types'

export const ENRICH_27: SmLessonEnrichment = {
  objectives: [
    'Enunciar el problema experimental clásico de los metales — Dulong-Petit a temperatura ambiente, caída de $C_V$ al enfriar — y su descomposición estadística en DOS contribuciones: electrones de conducción (fermiones a baja $T$) y vibraciones de red (fonones), con los recaps comprimidos de Einstein (Nota 20) y Debye (Nota 24) que la nota reúne.',
    'Completar el término electrónico estructural: el Taylor de $\\varepsilon g(\\varepsilon)$ heredado de la 26, el cambio $x=\\beta(\\varepsilon-\\varepsilon_F)$, la anulación por paridad del término constante y el recuadro $C_v\\approx g(\\varepsilon_F)T$ — junto con su lectura heurística «only electrons which have a distance equal to $kT$ of the Fermi energy contribute» hasta $C_v=2k_B^2g(\\varepsilon_F)T$.',
    'Manejar la síntesis $C_V=\\gamma T+\\alpha T^3$ (recuadro de la pág. 6) con las expresiones microscópicas de $\\gamma$ y $\\alpha$, y sus DOS regímenes de validez simultáneos: $T\\ll T_F$ (electrones, $T_F\\sim10^5$ K) y $T\\ll T_D$ (red, $T_D\\sim10^2$–$10^3$ K).',
    'Ejecutar la ruta rigurosa de las integrales de Fermi $f_n(z)$: el corte de la integral en $\\beta\\mu$, las dos sustituciones simétricas $\\eta_1$ y $\\eta_2$, el binomio que cancela la parte par, la «Proof» $\\zeta(2)=\\frac{\\pi^2}6$ que entrega $\\int_0^\\infty\\frac{x\\,dx}{e^x+1}=\\frac{\\pi^2}{12}$, y el recuadro de la expansión (la de Sommerfeld — sin nombre en la nota).',
    'Ensamblar los finales corregidos: el retroceso $\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{kT}{\\varepsilon_F}\\right)^2\\right]$ desde $N/V$ fijo, el $\\frac UN=\\frac35\\varepsilon_F\\left(1+\\frac{5\\pi^2}{12}\\left(\\frac{kT}{\\varepsilon_F}\\right)^2\\right)$, el $C_V=Nk\\frac{\\pi^2}2\\frac T{T_F}$ exacto (la constante que la 26 dejó pendiente) y la ecuación de estado $PV=\\frac25N\\varepsilon_F$.',
    'Manejar la higiene del tema: la tabla de notación obligatoria ($\\lambda$-fugacidad de la 25 contra $z=e^{\\beta\\mu}$ contra $\\lambda$-onda térmica), la familia $\\zeta$ ($\\zeta(2)$ aquí, $\\zeta(4)$ en la 22) y la distinción entre los TRES niveles del $C_V$ electrónico (estructural, heurístico, exacto) con sus regímenes.',
  ],

  examples: [
    {
      id: 'ex27-1',
      title: 'La «Proof» en rojo: ζ(2)=π²/6 y la integral π²/12, con verificación numérica',
      source: 'professor',
      statement:
        'Las págs. 9–10 de la nota demuestran la integral clave — la que convierte la expansión de $f_n$ en un número cerrado — con la palabra «Proof» escrita en rojo. Desarróllela completa: (a) construya la serie $\\frac1{e^\\eta+1}=e^{-\\eta}-e^{-2\\eta}+e^{-3\\eta}-\\cdots$ y justifique la integración término a término. (b) Efectúe el cambio $u=m\\eta$ con $\\Gamma(2)=1$ y escriba la suma alternada. (c) Ejecute el reagrupamiento de la «Proof»: $\\left(1-\\frac2{2^2}\\right)\\zeta(2)=\\frac12\\cdot\\frac{\\pi^2}6$. (d) Verifique numéricamente que $\\sum_{m=1}^\\infty\\frac{(-1)^{m+1}}{m^2}$ converge a $\\frac{\\pi^2}{12}\\approx0.822$.',
      solution: [
        '**(a) La serie.** Para $\\eta>0$: $\\frac1{e^\\eta+1}=\\frac{e^{-\\eta}}{1+e^{-\\eta}}$, y el denominador invita a la serie geométrica $\\frac1{1+e^{-\\eta}}=1-e^{-\\eta}+e^{-2\\eta}-\\cdots$, de modo que\n$$\\frac1{e^\\eta+1}=e^{-\\eta}-e^{-2\\eta}+e^{-3\\eta}-\\cdots$$\n— alternada, con términos que decrecen monótonamente. La integración término a término se justifica cortando primero en $[\\delta,\\infty)$ (donde la convergencia es uniforme) y tomando $\\delta\\to0$: el borde inferior no aporta, porque cada término $\\eta\\,e^{-m\\eta}\\to0$ cuando $\\eta\\to0$.',
        '**(b) El cambio u=mη.** Cada término se integra con el patrón $\\Gamma$ de la Nota 13pp: con $u=m\\eta$, $\\int_0^\\infty\\eta\\,e^{-m\\eta}d\\eta=\\frac1{m^2}\\int_0^\\infty u\\,e^{-u}du=\\frac{\\Gamma(2)}{m^2}=\\frac1{m^2}$. Así\n$$\\int_0^\\infty\\frac{\\eta\\,d\\eta}{e^\\eta+1}=\\sum_{m=1}^\\infty\\frac{(-1)^{m+1}}{m^2}=1-\\frac1{2^2}+\\frac1{3^2}-\\cdots$$\n— la suma alternada de Euler.',
        '**(c) El reagrupamiento.** La suma completa $\\zeta(2)=1+\\frac1{2^2}+\\frac1{3^2}+\\cdots$ MENOS los pares contados dos veces: $2\\left(\\frac1{2^2}+\\frac1{4^2}+\\frac1{6^2}+\\cdots\\right)=\\frac2{2^2}\\zeta(2)$ (los pares son $\\frac1{2^2}$ de la suma total). Queda\n$$\\int_0^\\infty\\frac{\\eta\\,d\\eta}{e^\\eta+1}=\\zeta(2)-\\frac12\\zeta(2)=\\left(1-\\tfrac12\\right)\\zeta(2)=\\frac12\\cdot\\frac{\\pi^2}6=\\frac{\\pi^2}{12}$$\n— con $\\zeta(2)=\\frac{\\pi^2}6$ (la transcripción escribe «$\\wp(2)$»: la $\\zeta$ manuscrita leída como $\\wp$ — errata documentada, grafía estándar aquí).',
        '**(d) La verificación numérica.** $\\frac{\\pi^2}{12}=0.8225$. Las sumas parciales alternadas acorralan el valor: $S_1=1$, $S_2=0.75$, $S_3=0.861$, $S_4=0.799$, $S_5=0.839$, $S_6=0.811$, $S_7=0.831$, $S_8=0.816$, $S_9=0.828$, $S_{10}=0.818$ — las parciales pares suben, las impares bajan, y el intervalo $[0.818,\\ 0.828]$ ya encierra al $0.8225$ ✓. La convergencia es lenta (términos $\\sim\\frac1{m^2}$) pero firmemente acotada — exactamente el control «en hoja de examen» que el curso práctica: dos cifras y un orden de magnitud, verificados.',
      ],
      result: '\\int_0^\\infty\\frac{x\\,dx}{e^x+1}=\\left(1-\\tfrac12\\right)\\zeta(2)=\\frac{\\pi^2}{12}',
    },
    {
      id: 'ex27-2',
      title: 'Del recuadro general de f_n(z) al N̄ corregido: f_{3/2}, Γ(5/2) y el π²/8',
      source: 'professor',
      statement:
        'La pág. 11 escribe el número corregido con un paso comprimido: «con $z=e^{\\mu/kT}$, $\\ln z=\\mu/kT$, $\\Gamma(5/2)=\\frac34\\sqrt\\pi$». Desarróllelo sin saltos: (a) especialice el recuadro $f_n(z)=\\frac{(\\ln z)^n}{\\Gamma(n+1)}\\left(1+\\frac{\\pi^2}6\\frac{n(n-1)}{(\\ln z)^2}+\\cdots\\right)$ en $n=\\frac32$ y verifique que el coeficiente de la corrección es $\\frac{\\pi^2}8$. (b) Con $\\frac1{\\lambda^3}=\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}$ y $\\ln z=\\frac{\\mu}{kT}$, muestre que $\\frac1{\\lambda^3}\\frac{(\\ln z)^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\frac{(2m\\mu)^{3/2}}{\\hbar^3}$. (c) Ensamble el recuadro $\\frac NV=\\frac{g_s}{6\\pi^2}\\frac{(2m\\mu)^{3/2}}{\\hbar^3}\\left(1+\\frac{\\pi^2}8\\left(\\frac{kT}{\\mu}\\right)^2+\\cdots\\right)$ y verifique que a $T\\to0$ reproduce el conteo que despeja $\\varepsilon_F$ (resultado clave de la Nota 26). (d) Anote el gemelo $n=\\frac52$ (corrección $\\frac{5\\pi^2}8$) que alimenta $\\frac UV$.',
      solution: [
        '**(a) El recuadro en n=3/2.** Con $n=\\frac32$: $\\Gamma(n+1)=\\Gamma\\left(\\frac52\\right)=\\frac34\\sqrt\\pi$ y el coeficiente $\\frac{\\pi^2}6\\,n(n-1)=\\frac{\\pi^2}6\\cdot\\frac32\\cdot\\frac12=\\frac{\\pi^2}8$, así que\n$$f_{3/2}(z)=\\frac{(\\ln z)^{3/2}}{\\Gamma(5/2)}\\left(1+\\frac{\\pi^2}8\\cdot\\frac1{(\\ln z)^2}+\\cdots\\right)$$\n— el $\\frac{\\pi^2}8$ del recuadro del número corregido ya está a la vista, y el parámetro pequeño $\\frac1{(\\ln z)^2}=\\left(\\frac{kT}{\\mu}\\right)^2$ es el $(T/T_F)^2$ de todo el bloque.',
        '**(b) La identidad puente.** Con $z=e^{\\mu/kT}$: $\\ln z=\\frac{\\mu}{kT}$, así que $\\frac{(\\ln z)^{3/2}}{\\lambda^3}=\\frac{\\mu^{3/2}}{(kT)^{3/2}}\\left(\\frac{mkT}{2\\pi\\hbar^2}\\right)^{3/2}=\\frac{(m\\mu)^{3/2}}{(2\\pi)^{3/2}\\hbar^3}$ — la temperatura se cancela completa. Dividiendo entre $\\Gamma(5/2)=\\frac34\\sqrt\\pi$:\n$$\\frac1{\\lambda^3}\\frac{(\\ln z)^{3/2}}{\\Gamma(5/2)}=\\frac{(m\\mu)^{3/2}}{(2\\pi)^{3/2}\\hbar^3\\cdot\\frac34\\sqrt\\pi}=\\frac{\\sqrt2}{3}\\frac{(m\\mu)^{3/2}}{\\pi^2\\hbar^3}=\\frac1{6\\pi^2}\\frac{(2m\\mu)^{3/2}}{\\hbar^3}$$\n— el paso comprimido de la pág. 11, desarrollado (la misma identidad que la pág. 4 de la Nota 28 usará para reconocer su $g(\\varepsilon_F)$).',
        '**(c) El ensamblaje y el control a T=0.** El número (recuadro de la pág. 7) es $\\frac NV=g_s\\frac1{\\lambda^3}f_{3/2}(z)$; insertando (a) y (b):\n$$\\frac NV=\\frac{g_s}{6\\pi^2}\\frac{(2m\\mu)^{3/2}}{\\hbar^3}\\left(1+\\frac{\\pi^2}8\\left(\\frac{kT}{\\mu}\\right)^2+\\cdots\\right)$$\n— el recuadro de la pág. 11. El control: a $T\\to0$ queda $\\frac NV=\\frac{g_s}{6\\pi^2}\\frac{(2m\\varepsilon_F)^{3/2}}{\\hbar^3}$, que al despejar reproduce $\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}$ — el resultado clave de la Nota 26 ✓: la expansión degrada limpiamente al conteo del mar.',
        '**(d) El gemelo n=5/2.** Para la energía, $\\frac UV=g_s\\frac1{\\lambda^3}\\frac32\\,kT\\,f_{5/2}(z)$ con $\\Gamma\\left(\\frac72\\right)=\\frac{15}8\\sqrt\\pi$ y coeficiente $\\frac{\\pi^2}6\\cdot\\frac52\\cdot\\frac32=\\frac{5\\pi^2}8$: la MISMA identidad puente da $\\frac UV=g_s\\frac{(2m)^{3/2}\\mu^{5/2}}{10\\pi^2\\hbar^3}\\left(1+\\frac{5\\pi^2}8\\left(\\frac{kT}{\\mu}\\right)^2+\\cdots\\right)$ — la forma de la pág. 12, que junto al paso $\\mu\\to\\varepsilon_F$ (el retroceso de $\\mu$ por $N$ fijo, reconstruido en las pistas de la clase) alimenta el $\\frac UN$ corregido y de ahí el $C_V$ exacto.',
      ],
      result: '\\frac NV=\\frac{g_s}{6\\pi^2}\\frac{(2m\\mu)^{3/2}}{\\hbar^3}\\left(1+\\frac{\\pi^2}8\\left(\\frac{kT}{\\mu}\\right)^2+\\cdots\\right),\\qquad\\frac UV=g_s\\frac{(2m)^{3/2}\\mu^{5/2}}{10\\pi^2\\hbar^3}\\left(1+\\frac{5\\pi^2}8\\left(\\frac{kT}{\\mu}\\right)^2+\\cdots\\right)',
    },
    {
      id: 'ex27-3',
      title: 'El C_V de Einstein del recap, en su forma limpia (la errata de la pág. 5 no se propaga)',
      source: 'professor',
      statement:
        'El recap de las págs. 4–5 trae el modelo de Einstein: niveles $\\epsilon_n=\\left(n+\\frac12\\right)\\hbar\\omega$, la $\\phi(T)$ del oscilador y el $U$ del cristal — pero la transcripción de su $C_V$ arrastra exponentes $/2$ resbalados (errata documentada; la forma limpia es la de la Nota 20 pág. 4). Reconstruya la cadena: (a) desde $\\phi(T)=\\frac{e^{-\\beta\\hbar\\omega/2}}{1-e^{-\\beta\\hbar\\omega}}$ y $Q=\\left[\\phi(T)\\right]^{3N}$, calcule $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$. (b) Con $x=\\frac{\\hbar\\omega}{k_BT}$ derive $C_V=3R\\,\\frac{x^2e^x}{(e^x-1)^2}$. (c) Verifique los dos límites: $T\\to\\infty$ (Dulong-Petit $3R$) y $T\\to0$ (congelamiento exponencial). (d) Lea el papel de este modelo en la síntesis de la pág. 6: por qué su fallo a baja $T$ exige el $\\alpha T^3$ de Debye.',
      solution: [
        '**(a) La U del cristal.** Con $\\ln Q=3N\\left[-\\frac{\\beta\\hbar\\omega}2-\\ln\\left(1-e^{-\\beta\\hbar\\omega}\\right)\\right]$ (los sitios de la red son distinguibles: sin $N!$ — la lección de la Nota 20):\n$$U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}=\\frac{3N\\hbar\\omega}2+3N\\hbar\\omega\\,\\frac{e^{-\\beta\\hbar\\omega}}{1-e^{-\\beta\\hbar\\omega}}$$\n— el punto cero más la parte térmica: la forma del recap (pág. 4), idéntica a la de la Nota 20.',
        '**(b) La derivada y la forma limpia.** Con $x=\\frac{\\hbar\\omega}{k_BT}$ la parte térmica es $\\frac1{e^x-1}$, y $\\frac{dx}{dT}=-\\frac xT$, así que\n$$C_V=\\left(\\frac{\\partial U}{\\partial T}\\right)_{N,V}=3N\\hbar\\omega\\,\\frac xT\\,\\frac{e^x}{(e^x-1)^2}=3Nk_B\\,\\frac{x^2e^x}{(e^x-1)^2}$$\n— usando $\\hbar\\omega=xk_BT$; por mol ($R=N_Ak_B$): $C_V=3R\\left(\\frac{\\hbar\\omega}{k_BT}\\right)^2\\frac{e^{\\hbar\\omega/k_BT}}{\\left(1-e^{-\\hbar\\omega/k_BT}\\right)^2}$ — la forma limpia de la Nota 20 pág. 4 (la pág. 5 del apunte lleva los exponentes $/2$: errata documentada, aquí no propagada).',
        '**(c) Los dos límites.** Alta $T$ ($x\\to0$): $e^x\\approx1+x$ y $e^x-1\\approx x$, así que $\\frac{x^2e^x}{(e^x-1)^2}\\to1$ y $C_V\\to3R$ — Dulong-Petit, la asíntota «high T» de la gráfica del original. Baja $T$ ($x\\gg1$): $\\frac{x^2e^x}{(e^x-1)^2}\\approx x^2e^{-x}$ — congelamiento EXPONENCIAL: al enfriar, el modelo muere demasiado rápido.',
        '**(d) El papel en la síntesis.** La pág. 6 suma las piezas: el electrón aporta $\\gamma T$ (el gas de Fermi de las Notas 26–27) y la red el $\\alpha T^3$ de Debye (Nota 24) — y Einstein queda como el contraejemplo que JUSTIFICA a Debye: su exponencial no puede reproducir el comportamiento $T\\to0$ que la calorimetría mide (la caída suave $T^3$). El recap no es adorno: presenta los TRES candidatos (Einstein, Debye, Sommerfeld electrónico) que la síntesis $C_V=\\gamma T+\\alpha T^3$ resuelve — la gráfica de $C_V$ contra $T$ con las tres leyes es el mapa completo del problema de los metales.',
      ],
      result: 'C_V^{Einstein}=3R\\left(\\frac{\\hbar\\omega}{k_BT}\\right)^2\\frac{e^{\\hbar\\omega/k_BT}}{\\left(1-e^{-\\hbar\\omega/k_BT}\\right)^2}\\;\\to\\;3R\\ (T\\to\\infty),\\qquad\\sim3R\\,x^2e^{-x}\\ (T\\to0)',
    },
  ],

  exercises: [
    {
      id: 'ej27-1',
      title: 'Los tres niveles del C_V electrónico',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La nota convive con TRES formas del término electrónico: $C_v\\approx g(\\varepsilon_F)T$ (recuadro pág. 3), $C_v=2k_B^2\\,g(\\varepsilon_F)T$ (heurística, pág. 3) y $C_v=Nk\\frac{\\pi^2}2\\frac T{T_F}$ (exacta, pág. 12). (a) Explique de dónde sale cada una y qué constantes trae (o no trae). (b) ¿Por qué el recuadro de la pág. 3 lleva «$\\approx$» y no puede convertirse en igualdad sin contabilidad adicional? (c) ¿Qué papel juega el retroceso $\\mu(T)$ en la diferencia entre las rutas? (d) ¿Cuál usaría para una estimación en hoja de examen y cuál para el valor definitivo?',
      hint: 'La ruta de la pág. 3 clava ε_F dentro del factor de Fermi; mantener N fijo obliga a μ a retroceder.',
      solution: [
        '(a) **El estructural (pág. 3)** viene del Taylor de $\\varepsilon g(\\varepsilon)$ y el kernel cosh² heredado de la 26: la paridad anula el término constante y queda $C_V\\approx\\frac32\\,g(\\varepsilon_F)\\,T\\int dx\\,\\frac{x^2}{4\\cosh^2(x/2)}$ — con la integral SIN evaluar y sin $k_B^2$: el recuadro declara la ESTRUCTURA (lineal en $T$, $\\propto g(\\varepsilon_F)$) y nada más. **La heurística (pág. 3)** cuenta la franja activa: $n\\sim g(\\varepsilon_F)\\,k_BT$ electrones dentro de la ventana, cada uno con $\\sim k_BT$ de energía ⇒ $C_v=2k_B^2\\,g(\\varepsilon_F)T$ — una estimación de ORDEN con su constante a mano. **La exacta (pág. 12)** es la ruta de las $f_n(z)$ con $N$ fijo: $C_v=Nk\\frac{\\pi^2}2\\frac T{T_F}=\\frac{\\pi^2}3\\,g(\\varepsilon_F)\\,k_B^2\\,T$ — la constante definitiva.',
        '(b) La construcción de la pág. 3 clava $\\varepsilon_F$ DENTRO del factor de Fermi (deriva con $e^{\\beta(\\varepsilon-\\varepsilon_F)}$, es decir a $\\varepsilon_F$ fijo) — pero el gas tiene los electrones que tiene: al calentarse y redondearse el escalón, mantener el ÁREA (el número) obliga al centro a bajar. Sin ese libro mayor la constante no puede salir: la misma integral vale $\\frac{\\pi^2}2\\,g(\\varepsilon_F)k_B^2T$ a $\\varepsilon_F$ clavado y $\\frac{\\pi^2}3\\,g(\\varepsilon_F)k_B^2T$ a $N$ clavado — el «$\\approx$» es deliberado y honesto.',
        '(c) La diferencia entre las dos contabilidades ES el retroceso: $\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{kT}{\\varepsilon_F}\\right)^2\\right]$ (desde $\\frac NV$ fijo), y ese ajuste resta $\\frac{\\pi^2}6\\,g(\\varepsilon_F)k_B^2T$ del resultado a $\\varepsilon_F$ fijo. Las tres formas conviven sin contradecirse: miden lo mismo con distinta contabilidad de $\\mu$.',
        '(d) Para estimar: la heurística de los $kT$ — la física en tres líneas y la constante correcta en orden de magnitud ($2$ contra $\\frac{\\pi^2}3\\approx3.3$). Para el valor definitivo: $Nk\\frac{\\pi^2}2\\frac T{T_F}$ — cerrada, en los dos lenguajes ($N$-$T_F$ o $g(\\varepsilon_F)$). El recuadro estructural es el MAPA: dice qué manda (la superficie de Fermi) y por qué el resto del mar no contribuye.',
      ],
    },
    {
      id: 'ej27-2',
      title: 'La familia ζ del otro signo: del π²/12 fermiónico al π⁴/15 bosónico',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La «Proof» de esta nota usa el denominador $e^\\eta+1$ (fermiones); la Nota 22 necesitó el $e^\\eta-1$ (fotones) y la 24 lo heredó (fonones). Cierre el patrón: (a) con $\\frac1{e^x-1}=\\sum_{m=1}^\\infty e^{-mx}$ (serie geométrica sin alternancia), muestre que $\\int_0^\\infty\\frac{x^3\\,dx}{e^x-1}=\\Gamma(4)\\,\\zeta(4)=\\frac{\\pi^4}{15}$. (b) Compare con el cálculo fermiónico: ¿por qué el signo del denominador cambia la serie y el factor — $\\zeta(4)$ directo contra $\\left(1-\\frac12\\right)\\zeta(2)$? (c) Conecte con el $\\alpha T^3$ de Debye: ¿en qué paso del cálculo de la Nota 24 vive esta integral? (d) Escriba el patrón general $\\int_0^\\infty\\frac{x^{s-1}dx}{e^x+1}=\\left(1-2^{1-s}\\right)\\Gamma(s)\\zeta(s)$ y examine el borde $s\\to1^+$: ¿por qué la integral de $\\frac1{e^x+1}$ sigue siendo finita mientras la de $\\frac1{e^x-1}$ diverge?',
      hint: 'Sin alternancia no hay reagrupamiento: la serie directa ya es ζ(4); con +1, el reagrupamiento deja el factor (1−2^{1−s}).',
      solution: [
        '**(a) La serie sin alternancia.** Para $x>0$: $\\frac1{e^x-1}=\\frac{e^{-x}}{1-e^{-x}}=e^{-x}+e^{-2x}+e^{-3x}+\\cdots$ — la MISMA serie geométrica del fotón y del fonón (Notas 22/24), todos los signos POSITIVOS. Entonces\n$$\\int_0^\\infty\\frac{x^3\\,dx}{e^x-1}=\\sum_{m=1}^\\infty\\int_0^\\infty x^3e^{-mx}dx=\\sum_{m=1}^\\infty\\frac{3!}{m^4}=6\\,\\zeta(4)=6\\cdot\\frac{\\pi^4}{90}=\\frac{\\pi^4}{15}$$\n— con el cambio $u=mx$ y $\\int_0^\\infty u^3e^{-u}du=\\Gamma(4)=3!=6$ (la Nota 13pp otra vez).',
        '**(b) La diferencia de signos.** En el lado fermiónico la serie es ALTERNADA y el reagrupamiento de la «Proof» cobra el peaje $\\left(1-\\frac2{2^2}\\right)=\\frac12$: $\\int_0^\\infty\\frac{x\\,dx}{e^x+1}=\\frac12\\zeta(2)=\\frac{\\pi^2}{12}$. En el lado bosónico no hay alternancia ni reagrupamiento: la serie directa YA es $\\zeta(4)$ y la integral sale $\\Gamma(4)\\zeta(4)$. El patrón general: $\\int_0^\\infty\\frac{x^{s-1}dx}{e^x+1}=\\left(1-2^{1-s}\\right)\\Gamma(s)\\zeta(s)$ contra $\\int_0^\\infty\\frac{x^{s-1}dx}{e^x-1}=\\Gamma(s)\\zeta(s)$ — el $+1$ de Pauli descuenta los niveles ocupados y rebaja la cuenta en el factor $\\left(1-2^{1-s}\\right)$.',
        '**(c) Dónde vive en Debye.** La $U$ del recap: $U=\\frac{3V\\hbar}{2\\pi^2c_s^3}\\int_0^{\\omega_D}\\frac{\\omega^3\\,d\\omega}{e^{\\beta\\hbar\\omega}-1}$. A $T\\ll T_D$ el corte $\\omega_D$ puede llevarse a $\\infty$ (el factor $e^{-\\beta\\hbar\\omega}$ mata la cola), y con $x=\\beta\\hbar\\omega$: $\\int_0^\\infty\\frac{\\omega^3d\\omega}{e^{\\beta\\hbar\\omega}-1}=\\frac{1}{(\\beta\\hbar)^4}\\cdot\\frac{\\pi^4}{15}$ — así $U\\propto T^4$ y $C_V=\\frac{\\partial U}{\\partial T}\\propto T^3$: el $\\alpha T^3$ de la síntesis NACE de esta integral. La «Proof» de esta nota (fermiones) y la ley $T^3$ de Debye (fonones) son la MISMA técnica con los dos signos del denominador.',
        '**(d) El borde s→1⁺.** En $\\int_0^\\infty\\frac{x^{s-1}dx}{e^x+1}=\\left(1-2^{1-s}\\right)\\Gamma(s)\\zeta(s)$: cuando $s\\to1^+$, $\\zeta(s)\\sim\\frac1{s-1}$ diverge, pero $1-2^{1-s}\\sim(s-1)\\ln2$ se anula — el producto tiende a $\\ln2$, y de hecho $\\int_0^\\infty\\frac{dx}{e^x+1}=\\ln2$ (se verifica con el cambio $u=e^{-x}$). El factor fermiónico PROTEGE el límite: $\\frac1{e^x+1}$ es finita en el origen ($\\to\\frac12$), mientras $\\frac1{e^x-1}$ diverge como $\\frac1x$ y hace imposibles sus $s\\le1$ — la firma analítica de las dos estadísticas.',
      ],
    },
    {
      id: 'ej27-3',
      title: 'El γT con números: el cobre a 300 K contra la equipartición',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El puzzle histórico que la síntesis resuelve: si los electrones de conducción aportaran clásicamente, el metal excedería Dulong-Petit. Para el cobre ($T_F\\approx8.2\\times10^4$ K, $R=8.314\\ \\mathrm{J\\,mol^{-1}K^{-1}}$): (a) calcule $\\gamma=\\frac{\\pi^2}2\\frac R{T_F}$ por mol. (b) Calcule $C_V^{el}=\\gamma T$ a 300 K y compárela con $\\frac32R$, la aportación clásica esperada — y con el $3R$ de Dulong-Petit de la red. (c) Estime el retroceso de $\\mu$ a 300 K: $\\mu=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac T{T_F}\\right)^2\\right]$ — ¿confirma la afirmación «$\\mu$ independiente de $T$» de la pág. 9 de la Nota 26? (d) Concluya: ¿qué fracción del calor específico del Cu a 300 K es electrónica?',
      hint: 'γ = (π²/2)R/T_F ≈ 5×10⁻⁴ J·mol⁻¹·K⁻²; y T/T_F a 300 K es ~3.7×10⁻³.',
      solution: [
        '**(a) El γ por mol.** $\\gamma=\\frac{\\pi^2}2\\frac R{T_F}=\\frac{4.935\\times8.314}{8.2\\times10^4}=\\frac{41.0}{8.2\\times10^4}\\approx5.0\\times10^{-4}\\ \\mathrm{J\\,mol^{-1}K^{-2}}$ — medio mili-julio por mol y kelvin al cuadrado: el coeficiente que la calorimetría de baja temperatura mide.',
        '**(b) El C_V electrónico a 300 K.** $C_V^{el}=\\gamma T=(5.0\\times10^{-4})(300)\\approx0.15\\ \\mathrm{J\\,mol^{-1}K^{-1}}$. La equipartición clásica daría $\\frac32R=12.5\\ \\mathrm{J\\,mol^{-1}K^{-1}}$: la estadística de Fermi SUPRIME la aportación electrónica por un factor $\\sim80$. Y con ella se resuelve el puzzle histórico: con electrones clásicos el total sería $3R+\\frac32R=\\frac92R$ — un 50% por encima de Dulong-Petit, que los datos de calorimetría niegan de plano.',
        '**(c) El retroceso de μ.** $\\frac T{T_F}=\\frac{300}{8.2\\times10^4}=3.7\\times10^{-3}$, así que $\\frac{\\pi^2}{12}\\left(\\frac T{T_F}\\right)^2=\\frac{\\pi^2}{12}\\left(1.36\\times10^{-5}\\right)\\approx1.1\\times10^{-5}$: $\\mu(300\\ \\mathrm{K})=\\varepsilon_F\\left(1-1.1\\times10^{-5}\\right)$ — el potencial químico cae apenas un 0.001%. La afirmación de la pág. 9 de la Nota 26 («$\\mu$ is independent of $T$», de donde $\\left.d\\mu/dT\\right|_{T=0}=0$) queda verificada como aproximación a PRIMER ORDEN: la primera corrección es $O(T^2)$ y minúscula — el refinamiento de la 27 no contradice a la 26, la gradúa.',
        '**(d) La fracción electrónica.** A 300 K el Cu muestra $C_V\\approx3R=24.9\\ \\mathrm{J\\,mol^{-1}K^{-1}}$ (Dulong-Petit: manda la red): la parte electrónica $0.15$ es el $0.6\\%$ del total — invisible a temperatura ambiente. Su reino es el frío: por debajo de unos pocos kelvin el $T^3$ de la red muere y el $\\gamma T$ electrónico hereda la curva (el ejercicio siguiente lo cuantifica). (El $\\gamma$ MEDIDO del Cu, $\\approx0.7$ mJ·mol⁻¹·K⁻², queda ~40% por encima del de electrones libres: $\\gamma$ mide la densidad de estados REAL en la superficie de Fermi — complemento fuera de la nota.)',
      ],
    },
    {
      id: 'ej27-4',
      title: 'La síntesis verificada: γT + αT³ del cobre, sus regímenes y su cruce',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La ecuación experimental de los metales, verificada con los números del curso. Para el cobre: $T_F\\approx8.2\\times10^4$ K, $T_D\\approx343$ K, $R=8.314\\ \\mathrm{J\\,mol^{-1}K^{-1}}$. (a) Calcule $\\gamma=\\frac{\\pi^2}2\\frac R{T_F}$ y $\\alpha=\\frac{12\\pi^4}{5}\\frac R{T_D^3}$ (la forma de la Nota 24 con $R=Nk$). (b) Evalúe AMBAS contribuciones a 1 K y a 10 K: ¿cuál domina en cada caso? (c) Verifique el comportamiento $T\\to0$ de la suma $C_V=\\gamma T+\\alpha T^3$: ¿por qué el término electrónico gana inevitablemente el límite? (d) Calcule la temperatura de cruce $T^*=\\sqrt{\\gamma/\\alpha}$ y discuta la ventana de validez de la síntesis ($T\\ll T_F$ y $T\\ll T_D$ simultáneos): ¿qué le pasa a la extrapolación $\\alpha T^3$ al acercarse a $T_D$?',
      hint: 'γ/α tiene unidades de K²; el cruce cae en pocos kelvin. Para (c), compara γT con αT³.',
      solution: [
        '**(a) Los dos coeficientes.** $\\gamma=\\frac{\\pi^2}2\\frac R{T_F}=5.0\\times10^{-4}\\ \\mathrm{J\\,mol^{-1}K^{-2}}$. Y de la Nota 24 (con $R=Nk$): $\\alpha=\\frac{12\\pi^4R}{5T_D^3}=\\frac{12(97.4)(8.314)}{5(343)^3}=\\frac{9712}{2.0\\times10^8}\\approx4.8\\times10^{-5}\\ \\mathrm{J\\,mol^{-1}K^{-4}}$ — cada coeficiente es la firma de SU gas: $\\gamma$ mide la densidad de estados en la superficie de Fermi; $\\alpha$ mide la dureza de la red.',
        '**(b) Las contribuciones a 1 K y 10 K.** A $1$ K: $\\gamma T=5.0\\times10^{-4}$ contra $\\alpha T^3=4.8\\times10^{-5}$ — el término electrónico manda por un factor $\\sim10$. A $10$ K: $\\gamma T=5.0\\times10^{-3}$ contra $\\alpha T^3=4.8\\times10^{-2}$ — la red manda por un factor $\\sim10$. El intercambio de mando ocurre entre esos dos puntos, y es el que el test experimental $\\frac{C_V}T=\\gamma+\\alpha T^2$ dibuja como una recta.',
        '**(c) El límite T→0.** En la suma, ambos términos mueren, pero el cociente $\\frac{\\gamma T}{\\alpha T^3}=\\left(\\frac{T^*}{T}\\right)^2$ diverge cuando $T\\to0$: el $T^3$ muere más rápido que el $T$, y el término electrónico GANA inevitablemente el límite — exactamente lo que la calorimetría ve: la cola más fría de la curva del metal es LINEAL, y su pendiente ES $\\gamma$ (la ordenada en el origen del test $\\frac{C_V}T$ contra $T^2$).',
        '**(d) El cruce y la ventana.** $T^*=\\sqrt{\\frac\\gamma\\alpha}=\\sqrt{\\frac{5.0\\times10^{-4}}{4.8\\times10^{-5}}}\\approx\\sqrt{10.4}\\approx3.2$ K: debajo de ~3 K manda el electrón, encima la red. La ventana de validez exige $T\\ll T_F$ (trivial: $8.2\\times10^4$ K) y $T\\ll T_D$ (lo exigente: 343 K) SIMULTÁNEOS — y la extrapolación lo delata: $\\alpha T^3$ alcanzaría $3R$ hacia $T=\\left(\\frac{3R}{\\alpha}\\right)^{1/3}=\\left(\\frac{24.9}{4.8\\times10^{-5}}\\right)^{1/3}\\approx80$ K, mucho antes de la cual la curva real ya se dobla hacia la saturación de Dulong-Petit. La síntesis $\\gamma T+\\alpha T^3$ es la física del FRÍO: desde $T^*$ hasta unas décimas de $T_D$, la ventana donde el metal muestra sus dos gases cuánticos a la vez.',
      ],
    },
  ],

  applications: [
    'El **test experimental de la síntesis**: dividiendo entre $T$, la ecuación se vuelve $\\frac{C_V}{T}=\\gamma+\\alpha T^2$ — una RECTA en la variable $T^2$, con ordenada $\\gamma$ (electrones) y pendiente $\\alpha$ (fonones). Así se reportan los datos de calorimetría de metales desde 1912: los DOS gases cuánticos del metal en una sola recta medible (la gráfica validadora que la orientación encarga como complemento).',
    'La **doble firma del gas degenerado**: $\\gamma=\\frac{\\pi^2}2\\frac{Nk}{T_F}=\\frac{\\pi^2}3\\,g(\\varepsilon_F)k_B^2$ aquí y la susceptibilidad de Pauli $\\chi=\\mu_B^2\\,g(\\varepsilon_F)$ en la Nota 28 — dos números medibles que dependen de las mismas cantidades microscópicas: la confirmación más limpia del modelo de electrones libres, y la ficha doble que comparte widget con la 28.',
    'La **ecuación de estado del gas degenerado**: $PV=\\frac25N\\varepsilon_F$ y $U=\\frac35N\\varepsilon_F+N\\varepsilon_F\\frac{\\pi^2}4\\left(\\frac{kT}{\\varepsilon_F}\\right)^2$ (la pág. 13, con la $N$ del segundo término restaurada) — presión a temperatura CERO fabricada por Pauli: la presión de degeneración que sostiene a las enanas blancas (complemento fuera del curso).',
    'La **familia ζ como idioma común de los tres gases cuánticos**: $\\zeta(2)=\\frac{\\pi^2}6$ (electrones, aquí), $\\zeta(4)=\\frac{\\pi^4}{90}$ (fotones de la 22 y fonones de la 24), $\\zeta\\left(\\frac32\\right)=2.612$ (la condensación de la 30) — una sola técnica de series con el signo del denominador cambiando la estadística: el lenguaje unificado del bloque final.',
  ],

  synthesis: [
    'El metal tiene DOS contribuciones a $C_V$: electrones de conducción (fermiones a baja $T$) y vibraciones de red (fonones). A temperatura ambiente manda la red y se respeta Dulong-Petit; la caída al enfriar es cuántica en las dos piezas — el problema clásico insoluble, resuelto por la estadística.',
    'El término electrónico en TRES niveles, sin contradicción: $C_v\\approx g(\\varepsilon_F)T$ (estructural, pág. 3 — integral sin evaluar, sin $k_B^2$), $C_v=2k_B^2\\,g(\\varepsilon_F)T$ (heurística de la franja $kT$) y $C_v=Nk\\frac{\\pi^2}2\\frac T{T_F}=\\frac{\\pi^2}3\\,g(\\varepsilon_F)k_B^2T$ (exacta, pág. 12): la diferencia entre rutas es el libro mayor de $\\mu(T)$.',
    'LA SÍNTESIS (recuadro pág. 6): $C_V=\\gamma T+\\alpha T^3$ a $T\\ll T_D$, con $\\gamma\\to$ electrones y $\\alpha\\to$ fonones (las flechas del margen) — $\\gamma=\\frac{\\pi^2}2\\frac{Nk}{T_F}$ y $\\alpha=\\frac{12\\pi^4}{5}\\frac{Nk}{T_D^3}$, con DOS regímenes simultáneos ($T\\ll T_F\\sim10^5$ K y $T\\ll T_D\\sim10^2$–$10^3$ K) y el cruce $T^*=\\sqrt{\\gamma/\\alpha}$ en pocos kelvin: el electrón gana el $T\\to0$, la red la ventana intermedia, y todo satura en $3R$.',
    'La ruta exacta: $f_n(z)=\\frac{(\\ln z)^n}{\\Gamma(n+1)}\\left(1+\\frac{\\pi^2}6\\frac{n(n-1)}{(\\ln z)^2}+\\cdots\\right)$ — el corte de la integral en $\\beta\\mu$, las dos sustituciones $\\eta_1$ y $\\eta_2$ (ambos denominadores quedan $1+e^\\eta$), el binomio que cancela la parte par, y la «Proof» $\\zeta(2)=\\frac{\\pi^2}6$ que fija $\\int_0^\\infty\\frac{x\\,dx}{e^x+1}=\\frac{\\pi^2}{12}$; el parámetro pequeño es $\\left(\\frac{kT}{\\mu}\\right)^2=\\left(\\frac T{T_F}\\right)^2$ (en la literatura, expansión de Sommerfeld — el nombre NO está en la nota).',
    'Los finales corregidos: $\\mu(T)=\\varepsilon_F\\left[1-\\frac{\\pi^2}{12}\\left(\\frac{kT}{\\varepsilon_F}\\right)^2\\right]$ (desde $N/V$ fijo — el refinamiento del «$d\\mu/dT=0$» de la 26), $\\frac UN=\\frac35\\varepsilon_F\\left(1+\\frac{5\\pi^2}{12}\\left(\\frac{kT}{\\varepsilon_F}\\right)^2\\right)$ con su $\\frac{5\\pi^2}{12}=\\frac{\\pi^2}2-\\frac{\\pi^2}{12}$ contable, y $C_V=Nk\\frac{\\pi^2}2\\frac T{T_F}$ — LA CONSTANTE que la Nota 26 dejó pendiente.',
    'La ecuación de estado del gas degenerado cierra el Lote 2: $PV=\\frac25N\\varepsilon_F$ — presión de degeneración pura, la contraparte de $\\bar E=\\frac35N\\varepsilon_F$: «cero térmico» no es cero de nada.',
  ],

  date: 'sin fecha visible (sigue a la 26, 7-5-2025)',
  syllabus: 'U4 · Tema 28',
  provenance:
    'Base: Nota 27 del profesor (13 págs., sin fecha visible — sigue a la 26 del 7-5-2025 y abre citándola; el Lote 2 cierra aquí), analizada en statistical-knowledge/notes/NOTA_27.md y transcrita en TRANS-L2-N27.md. Los ejemplos 1–3 desarrollan contenido propio del apunte que quedó comprimido o erratado (la «Proof» en rojo de las págs. 9–10 con la verificación numérica del ejercicio 2 de la orientación; el paso a f_{3/2} de la pág. 11 con la identidad puente de Γ(5/2); el C_V de Einstein del recap en su forma limpia de la Nota 20 — errata de la pág. 5 documentada y no propagada); los ejercicios siguen los «ejercicios representativos a preparar» de la sección F de NOTA_27.md (los tres niveles del C_V, la familia ζ de la laguna 9, los números de γT y la verificación de γT+αT³ con sus regímenes y su cruce — ejercicio 4 de la orientación). La expansión se cita como «de Sommerfeld» solo como complemento didáctico: el nombre no aparece en la nota. Etiqueta de sílabo verificada contra assessments/EVAL_SYLLABUS.md (notas 22–32 ⇒ temas 23–33: heat capacity of metals = U4 · Tema 28).',
}
