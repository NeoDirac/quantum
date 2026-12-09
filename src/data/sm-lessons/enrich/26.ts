// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 26 «The Ideal Fermi Gas» (Lote 2 — NÚCLEO DEL EXAMEN)
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/26.ts, sm-26) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 26 del
// profesor (clase del 7-5-2025, 11 págs., con la duplicación interna de págs.
// 6–7 documentada), analizada en notes/NOTA_26.md y transcrita en
// transcripts/TRANS-L2-N26.md. El ejemplo 1 reconstruye la cadena limpia que
// el análisis encarga para la pág. 4 (el ensayo con tachones re-escrito en
// forma h — laguna 3); el ejemplo 2 despliega el cotejo d-dimensional de
// Utermöhle de la pág. 3 (la verificación d=3 del profesor, extendida a d=1
// y d=2 conforme al ejercicio 2 de la orientación); el ejemplo 3 y los
// ejercicios son complementos propios con los anclas numéricas del profesor
// (Cu 7 eV, Ag/Au ≈5 eV) siguiendo los «ejercicios representativos a
// preparar» de la sección F de NOTA_26.md. La pareja 26–27 es NÚCLEO del
// examen final y se estudia como UNA unidad didáctica: aquí la construcción
// y la estimación; en la 27 las constantes exactas.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLessonEnrichment } from '../types'

export const ENRICH_26: SmLessonEnrichment = {
  objectives: [
    'Montar el modelo del gas de Fermi: los electrones de conducción como «non-interacting and non-relativistic Fermions trapped in a three-dimensional box with volume $V=L^3$», con el espectro de contorno periódico $k=\\frac{2\\pi}{L}n$, la celda de k-espacio $\\left(\\frac{2\\pi}{L}\\right)^3$ y el argumento de que su conteo por unidad de volumen coincide con la convención de nodos de la Nota 13p.',
    'Derivar la densidad de estados $g(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$ desde la definición delta de la Nota 25 — la parte angular, el delta con cambio de variable y el espín $g_s=2$ — y cotejarla con las tres escrituras externas que la nota cita (Utermöhle 2018, McQuarrie 1976, Tong 2012).',
    'Operar el régimen degenerado $T\\to0$: el escalón de $n_{FD}$, la definición física $\\mu(T=0)=\\varepsilon_F$ vía el llenado de Pauli («until we run out of Fermions») y las imágenes del mar — esfera, superficie y momento de Fermi, $\\hbar k_F=\\sqrt{2m\\varepsilon_F}$.',
    'Calcular la escala completa del metal: el conteo $N=\\int_0^{\\varepsilon_F}g\\,d\\varepsilon$ que despeja $\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}$, las anclas $\\varepsilon_F$ de 5 a 10 eV y $T_F\\sim10^5$ K, y los números del Cu ($k_F$, $\\lambda_F$, $T_F$) que concluyen el grado de degeneración a temperatura ambiente.',
    'Construir la energía del gas degenerado $\\bar E=\\frac35N\\varepsilon_F$ y leerla: cero térmico NO es cero de energía — la presión de degeneración como consecuencia del llenado forzado por Pauli.',
    'Establecer el arranque de baja temperatura — la derivada en cosh², el argumento de paridad que congela $\\bar N$ y el Taylor que entrega $C_V\\propto T\\,g(\\varepsilon_F)$ — y enunciar con precisión el corte honesto de la nota: qué constantes faltan y quién las trae (la Nota 27).',
  ],

  examples: [
    {
      id: 'ex26-1',
      title: 'La pág. 4 en limpio: del par maestro de la Nota 25 al conteo N̄ en forma h',
      source: 'professor',
      statement:
        'El recuadro de la pág. 4 del apunte — el conteo de partículas del gas de Fermi con las constantes escritas con $h$ — llega tras una página entera de ensayo con tachones que el análisis manda sustituir por la cadena limpia. Reconstrúyala: (a) parta del par maestro de la Nota 25 en su convención por unidad de volumen, $\\frac{\\bar N}{V}=\\int_0^\\infty n_{FD}(\\varepsilon)\\,g(\\varepsilon)\\,d\\varepsilon$, e inserte el $g(\\varepsilon)$ recuadrado de las págs. 2–3. (b) Convierta las constantes de $\\hbar$ a $h=2\\pi\\hbar$ y verifique $\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}$. (c) Escriba el recuadro de la pág. 4. (d) Compruebe su consistencia con el conteo a $T=0$ que despeja $\\varepsilon_F$ (pág. 8).',
      solution: [
        '**(a) El punto de partida maestro.** El par de la Nota 25 conecta el número medio de partículas con la distribución y la densidad de estados: cada nivel de energía $\\varepsilon$ contribuye con su ocupación $n_{FD}(\\varepsilon)=\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}$, y el peine de niveles se integra con el $g(\\varepsilon)$ por unidad de volumen — por eso el miembro izquierdo es $\\frac{\\bar N}{V}$ y no $\\bar N$. Insertando el recuadro de las págs. 2–3, $g(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$ (con el espín $g_s=2$ ya incluido):\n$$\\frac{\\bar N}{V}=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\int_0^\\infty\\frac{\\varepsilon^{1/2}\\,d\\varepsilon}{e^{\\beta(\\varepsilon-\\mu)}+1}$$\n— la integral que el resto del bloque de metales evaluará (primero como escalón, luego con las $f_n$ de la Nota 27).',
        '**(b) La conversión ħ→h.** Con $\\hbar=\\frac{h}{2\\pi}$, el denominador se abre como $\\pi^2\\hbar^3=\\pi^2\\left(\\frac h{2\\pi}\\right)^3=\\frac{h^3}{8\\pi}$, así que\n$$\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}=\\frac{8\\sqrt2\\,\\pi\\,m^{3/2}}{h^3}=4\\pi\\,\\frac{2\\sqrt2\\,m^{3/2}}{h^3}=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}$$\n— la escritura de McQuarrie 1976 que la nota coteja en su pág. 5: las dos constantes son el mismo número con la barra de Planck repartida de otra manera.',
        '**(c) El recuadro de la pág. 4.** Multiplicando por $V$ y usando (b):\n$$\\bar N=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}V\\int_0^\\infty\\varepsilon^{1/2}\\left(\\frac1{e^{\\beta(\\varepsilon-\\mu)}+1}\\right)d\\varepsilon$$\n— el recuadro del apunte. Los intermedios tachados de esa página («$4\\cdot e\'\'$», un espurio $\\frac83$) no se reproducen: son trabajo visible a medio tachar; el resultado final SÍ es consistente con el $g(\\varepsilon)$ correcto, y esta cadena es la comprobación completa de esa consistencia.',
        '**(d) El control a T=0.** En el límite degenerado el factor de Fermi se convierte en el escalón y la integral corta en $\\mu=\\varepsilon_F$: $\\bar N=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}V\\cdot\\frac23\\,\\varepsilon_F^{3/2}$. ¿Coincide con el conteo de la pág. 8? Con $g_s=2$: $N=\\frac{g_sV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{3/2}=\\frac{V}{3\\pi^2}\\cdot\\frac{8\\pi^3(2m)^{3/2}}{h^3}\\,\\varepsilon_F^{3/2}=\\frac{8\\pi}{3}\\left(\\frac{2m}{h^2}\\right)^{3/2}V\\,\\varepsilon_F^{3/2}$ ✓ — el mismo número ($4\\pi\\cdot\\frac23=\\frac{8\\pi}3$): la forma h de la pág. 4 y el conteo del mar de la pág. 8 son UNA sola contabilidad.',
      ],
      result: '\\bar N=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}V\\int_0^\\infty\\frac{\\varepsilon^{1/2}\\,d\\varepsilon}{e^{\\beta(\\varepsilon-\\mu)}+1}\\qquad\\text{con }\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}=4\\pi\\left(\\frac{2m}{h^2}\\right)^{3/2}',
    },
    {
      id: 'ex26-2',
      title: 'El cotejo d-dimensional de Utermöhle: d=3 verificada y la firma del confinamiento',
      source: 'professor',
      statement:
        'La pág. 3 de la nota cita la fórmula d-dimensional de F. Utermöhle («Density of States», 2018) y la verifica en $d=3$: «coincide con la derivación propia». Despliegue el cotejo completo con la escalera de $\\Gamma$ de la Nota 13pp: (a) verifique $d=3$ con $\\Gamma\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}{2}$. (b) Evalúe $d=2$ con $\\Gamma(1)=1$ y lea la meseta. (c) Evalúe $d=1$ con $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$ y lea la divergencia del fondo. (d) Escriba la firma dimensional $g\\propto\\varepsilon^{(d-2)/2}$ y discuta su lectura física: ¿qué dice la dimensionalidad del confinamiento sobre el reparto de los estados?',
      solution: [
        '**(a) d=3: la verificación del profesor.** La fórmula citada es $g(\\varepsilon)=\\frac{m^{d/2}}{2^{d/2-1}\\pi^{d/2}\\hbar^d\\Gamma\\left(\\frac d2\\right)}\\varepsilon^{(d-2)/2}\\Theta(\\varepsilon)$. Con $d=3$ el denominador vale $\\sqrt2\\,\\pi^{3/2}\\hbar^3\\cdot\\frac{\\sqrt\\pi}2=\\frac{\\sqrt2\\,\\pi^2\\hbar^3}{2}$, así que\n$$g(\\varepsilon)=\\frac{2}{\\sqrt2}\\,\\frac{m^{3/2}}{\\pi^2\\hbar^3}\\,\\varepsilon^{1/2}\\,\\Theta(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\,\\varepsilon^{1/2}\\,\\Theta(\\varepsilon)$$\n— exactamente el recuadro de las págs. 2–3: la fuente externa GENERALIZA la derivación propia y la confirma.',
        '**(b) d=2: la meseta.** Con $d=2$ el exponente es $\\frac{d-2}2=0$ y el denominador $2^{0}\\pi\\hbar^2\\Gamma(1)=\\pi\\hbar^2$ (con $\\Gamma(1)=1$), de modo que $g_{2D}(\\varepsilon)=\\frac{m}{\\pi\\hbar^2}$ — CONSTANTE: en dos dimensiones cada franja $d\\varepsilon$ de energía trae el mismo número de estados, sin importar a qué altura del llenado esté. El gas 2D no sabe «a qué energía» está: su densidad de estados es una meseta.',
        '**(c) d=1: la divergencia del fondo.** Con $d=1$ el exponente es $-\\frac12$ y el denominador $2^{-1/2}\\sqrt\\pi\\,\\hbar\\,\\Gamma\\left(\\frac12\\right)=2^{-1/2}\\pi\\hbar$, así que\n$$g_{1D}(\\varepsilon)=\\frac{2^{1/2}\\sqrt m}{\\pi\\hbar}\\,\\varepsilon^{-1/2}=\\frac{\\sqrt{2m}}{\\pi\\hbar}\\,\\varepsilon^{-1/2}$$\n— divergente cuando $\\varepsilon\\to0$: en una dimensión los estados se apiñan en el fondo de la banda, y la densidad se acumula sin cota en el borde inferior (el nivel más bajo concentra densidad infinita).',
        '**(d) La firma y su lectura.** La familia completa es $g\\propto\\varepsilon^{(d-2)/2}$: divergente en el fondo para $d=1$, meseta para $d=2$, raíz creciente para $d=3$. La dimensionalidad del confinamiento deja su huella en cómo se reparten los estados: cuantas MENOS dimensiones, más se acumulan abajo — y el caso 3D del metal, con su $\\varepsilon^{1/2}$ creciente, es solo un miembro de la familia. La función $\\Theta(\\varepsilon)$ recuerda que las energías empiezan en $\\varepsilon=0$ («to denote that the energy values start from $\\varepsilon=0$» — grafía «demote» del original, documentada).',
      ],
      result: 'g(\\varepsilon)=\\frac{m^{d/2}}{2^{d/2-1}\\pi^{d/2}\\hbar^d\\Gamma\\!\\left(\\frac d2\\right)}\\varepsilon^{(d-2)/2}:\\quad d=1:\\ \\frac{\\sqrt{2m}}{\\pi\\hbar}\\,\\varepsilon^{-1/2};\\quad d=2:\\ \\frac{m}{\\pi\\hbar^2};\\quad d=3:\\ \\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\,\\varepsilon^{1/2}',
    },
    {
      id: 'ex26-3',
      title: 'El cobre en el k-espacio: k_F, λ_F y el espaciado atómico',
      source: 'complement',
      statement:
        'Complemento numérico (el ejercicio 4 de la orientación; los números no están en la nota, el ancla Cu sí). El apunte define el momento de Fermi $\\hbar k_F=\\sqrt{2m\\varepsilon_F}$ pero no lo evalúa. Para el cobre, con un electrón de conducción por átomo y $n\\approx8.5\\times10^{28}\\ \\mathrm{m^{-3}}$: (a) verifique numéricamente la relación $\\hbar k_F=\\sqrt{2m\\varepsilon_F}$ con $k_F=(3\\pi^2n)^{1/3}$ y $\\varepsilon_F=7$ eV. (b) Calcule la longitud de onda de Fermi $\\lambda_F=\\frac{2\\pi}{k_F}$. (c) Compárela con el espaciado interatómico del Cu ($\\sim2$ Å) y concluya sobre el carácter cuántico del gas. (d) Estime la velocidad $v_F=\\frac{\\hbar k_F}{m}$ de los electrones de la superficie y confronte la energía media $\\frac35\\varepsilon_F$ con la agitación térmica $\\frac32k_BT$ a 300 K.',
      solution: [
        '**(a) La relación verificada.** De $k_F=(3\\pi^2n)^{1/3}$: $3\\pi^2n=3(9.87)(8.5\\times10^{28})=2.5\\times10^{30}\\ \\mathrm{m^{-3}}$, así que $k_F=(2.5\\times10^{30})^{1/3}\\approx1.36\\times10^{10}\\ \\mathrm{m^{-1}}$. Entonces $\\hbar k_F=(1.055\\times10^{-34})(1.36\\times10^{10})=1.43\\times10^{-24}\\ \\mathrm{kg\\,m/s}$; y por el otro lado $\\sqrt{2m\\varepsilon_F}=\\sqrt{2(9.109\\times10^{-31})(7\\times1.602\\times10^{-19})}=\\sqrt{2.05\\times10^{-48}}=1.43\\times10^{-24}\\ \\mathrm{kg\\,m/s}$ ✓ — la relación del apunte es la relación de dispersión $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$ evaluada en el último electrón del mar.',
        '**(b) La longitud de onda de Fermi.** $\\lambda_F=\\frac{2\\pi}{k_F}=\\frac{6.283}{1.36\\times10^{10}}\\approx4.6\\times10^{-10}\\ \\mathrm{m}=4.6$ Å — la longitud de onda de Broglie del electrón más energético del mar, el que define la superficie de Fermi.',
        '**(c) La comparación estructural.** El espaciado interatómico del Cu es del orden de 2 Å: resulta $\\lambda_F\\approx2$ veces el espaciado — MISMO orden de magnitud. Con longitudes de onda comparables a la distancia entre átomos, las funciones de onda electrónicas se solapan de pared a pared sin opción de localizarse: no existe descripción clásica del gas. Es la verificación numérica de la precisión del apunte — «the Fermions which occupy the levels are not localized in physical space… they are localized in momentum space»: el electrón de conducción es delocalizado en el cristal y localizado en k-espacio.',
        '**(d) Un mar que se mueve.** $v_F=\\frac{\\hbar k_F}{m}=\\frac{1.43\\times10^{-24}}{9.109\\times10^{-31}}\\approx1.6\\times10^6\\ \\mathrm{m/s}$ — cerca del 0.5% de la velocidad de la luz, a temperatura NULA: la presión de degeneración es energía cinética pura de Pauli. La energía media por electrón $\\frac35\\varepsilon_F\\approx4.2$ eV contra los $\\frac32k_BT\\approx0.039$ eV de la equipartición a 300 K: un factor $\\sim10^2$ — el mar está a cien veces la energía térmica aunque el metal esté «frío». Por eso el aporte electrónico al $C_V$ tiene que ser minúsculo: la Nota 27 lo cuantifica.',
      ],
      result: 'k_F=(3\\pi^2n)^{1/3}\\approx1.36\\times10^{10}\\ \\mathrm{m^{-1}},\\qquad\\lambda_F=\\frac{2\\pi}{k_F}\\approx4.6\\times10^{-10}\\ \\mathrm{m},\\qquad v_F=\\frac{\\hbar k_F}{m}\\approx1.6\\times10^6\\ \\mathrm{m/s}',
    },
  ],

  exercises: [
    {
      id: 'ej26-1',
      title: 'T_F: lo que mide y por qué el metal está degenerado',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El apunte define $T_F=\\frac{\\varepsilon_F}{k_B}$, da las anclas ($\\varepsilon_F$ de 5 a 10 eV en los metales) pero no la evalúa. (a) ¿Qué compara físicamente $T_F$: dos energías, dos temperaturas, una de cada? (b) A temperatura ambiente, $k_BT\\approx0.025$ eV: estime $\\frac T{T_F}$ para un metal típico y diga en qué régimen habita el gas electrónico. (c) ¿Por qué hace fallar esa separación de escalas a la equipartición clásica para los electrones de conducción, y qué tendría que cumplirse para que la estadística de Maxwell-Boltzmann sirviera?',
      hint: 'T_F traduce la frontera del mar a unidades de temperatura: compara k_BT con ε_F.',
      solution: [
        '(a) $T_F$ compara DOS energías disfrazadas de temperaturas: pregunta cuándo la energía térmica típica $k_BT$ alcanza a la frontera del mar $\\varepsilon_F$. Dividir $\\varepsilon_F$ entre $k_B$ produce la temperatura a la que eso ocurriría: si $T\\ll T_F$, el calor disponible no alcanza a excitar al mar; si $T\\gtrsim T_F$, sí. Es el mismo truco que $T_D=\\frac{\\hbar\\omega_D}{k_B}$ para los fonones (Nota 24): una energía de corte re-escrita como temperatura.',
        '(b) Con $\\varepsilon_F=5$ eV: $T_F=\\frac{5\\times1.602\\times10^{-19}}{1.381\\times10^{-23}}\\approx5.8\\times10^4$ K; con 10 eV: $T_F\\approx1.2\\times10^5$ K — el orden $10^5$ K del ancla del curso. A 300 K: $\\frac T{T_F}\\sim3\\times10^{-3}$ (en el Cu, con $T_F\\approx8.2\\times10^4$ K: $3.7\\times10^{-3}$): el gas electrónico habita el régimen PROFUNDAMENTE degenerado aunque el metal esté caliente al tacto — la energía térmica no llega ni a un uno por mil de la frontera.',
        '(c) La equipartición clásica reparte $\\frac12k_BT$ por grado de libertad a TODAS las partículas por igual: daría $\\frac32Nk_BT$ de energía electrónica y un $C_V=\\frac32Nk_B$ entero, del tamaño del de la red. El fallo es el llenado: Pauli ya ocupó todos los estados bajos, y solo los electrones de la vecindad $k_BT$ de $\\varepsilon_F$ encuentran sitio donde excitarse (la lectura heurística «only electrons which have a distance equal to $kT$ of the Fermi energy contribute» de la Nota 27). Para que Maxwell-Boltzmann sirviera habría que tener $T\\gtrsim T_F$ — fundir el metal mucho antes que degenerar su gas electrónico: la ventana clásica del electrón libre no existe en la práctica, y esa es la razón de todo el bloque cuántico final del curso.',
      ],
    },
    {
      id: 'ej26-2',
      title: 'La esfera contada dos veces: el mar por la ruta geométrica',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El conteo de la pág. 8, $N=\\int_0^{\\varepsilon_F}g(\\varepsilon)d\\varepsilon$, cuenta el mar integrando en energías. Repítalo por la ruta geométrica — la MISMA esfera que el $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$ de Debye (Nota 24): (a) escriba el número de estados dentro de la esfera $|\\vec k|\\le k_F$ con la celda $\\left(\\frac{2\\pi}{L}\\right)^3$ y el espín $g_s$: $N=g_s\\frac{V}{(2\\pi)^3}\\frac43\\pi k_F^3$. (b) Despeje $k_F$ y suba al espectro $\\varepsilon_F=\\frac{\\hbar^2k_F^2}{2m}$. (c) Verifique que las dos rutas coinciden: cambie de variable $\\varepsilon\\to k$ en la integral de $g$ y muestre que colapsa al conteo geométrico. (d) Cierre con la lectura: ¿qué técnica única del curso están ejercitando fonones y electrones?',
      hint: 'Con g_s=2, el conteo de la esfera da N = V k_F³/3π²; y dε = (ħ²k/m) dk.',
      solution: [
        '**(a) La esfera de estados.** Cada estado de momento ocupa una celda $\\left(\\frac{2\\pi}{L}\\right)^3$ de k-espacio (pág. 2 del apunte), y cada celda admite $g_s=2$ electrones de espín. El mar lleno es la bola $|\\vec k|\\le k_F$, de volumen $\\frac43\\pi k_F^3$:\n$$N=g_s\\,\\frac{V}{(2\\pi)^3}\\,\\frac43\\pi k_F^3=\\frac{g_sV}{6\\pi^2}\\,k_F^3$$\n— con $g_s=2$: $N=\\frac{Vk_F^3}{3\\pi^2}$, es decir $k_F=(3\\pi^2n)^{1/3}$.',
        '**(b) El espectro sube el conteo a energías.** El último electrón, el de la superficie, cumple $\\varepsilon_F=\\frac{\\hbar^2k_F^2}{2m}$, así que\n$$\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}$$\n— el recuadro de la pág. 8 recuperado por pura geometría: contar estados es medir esferas.',
        '**(c) La coincidencia exacta.** En la integral de la pág. 8 (en la forma con $g_s$ explícito, $N=\\frac{g_sV}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int_0^{\\varepsilon_F}\\varepsilon^{1/2}d\\varepsilon$), cambie de variable con el espectro: $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$ ⇒ $d\\varepsilon=\\frac{\\hbar^2k}{m}dk$ y $\\varepsilon^{1/2}=\\frac{\\hbar k}{\\sqrt{2m}}$, así que el integrando se vuelve $\\frac{g_sV}{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\frac{\\hbar k}{\\sqrt{2m}}\\frac{\\hbar^2k}{m}dk=\\frac{g_sV}{2\\pi^2}\\,k^2\\,dk$. Integrando de $0$ a $k_F$: $N=\\frac{g_sV}{2\\pi^2}\\cdot\\frac{k_F^3}{3}=\\frac{g_sVk_F^3}{6\\pi^2}$ ✓ — exactamente el conteo geométrico de (a): las dos rutas son la misma contabilidad.',
        '**(d) La técnica única.** Contar partículas no interactuantes es medir el volumen de una esfera en el espacio de números cuánticos o de momentos: el octante de la Nota 13p, la $\\omega_D$ de Debye y esta $k_F$ son UNA sola construcción. Entre fonones y electrones solo cambian la relación dispersión-frecuencia ($\\omega=c_sk$ contra $\\varepsilon=\\frac{\\hbar^2k^2}{2m}$) y el peso de espín ($6\\pi^2\\to\\frac{6\\pi^2}{g_s}$): la geometría es la misma — la firma del «mismo formalismo, tres gases» que la Nota 27 sintetiza.',
      ],
    },
    {
      id: 'ej26-3',
      title: 'La plata del profesor: verificar el ancla ≈5 eV (el 5 tachado)',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El apunte ancla «Ag, Au $\\varepsilon_F\\approx5$ [tachado] eV» — el 5 tachado sugiere que el profesor corregía hacia el valor estándar $\\approx5.5$ eV. Verifíquelo con la plata: con $\\rho=10.5$ g/cm³, $M=108$ g/mol, un electrón de conducción por átomo y $\\frac{\\hbar^2}{2m}=6.11\\times10^{-39}\\ \\mathrm{J\\,m^2}$: (a) calcule la densidad electrónica $n$. (b) Calcule $\\varepsilon_F$ y convierta a eV. (c) Calcule $T_F$. (d) Confronte con el ancla del apunte y con el cobre (7 eV): ¿qué dice la comparación sobre la universalidad de la escala?',
      hint: 'n = ρN_A/M (en cm⁻³, luego a m⁻³); después ε_F = (ħ²/2m)(3π²n)^{2/3}.',
      solution: [
        '**(a) La densidad electrónica.** Un electrón por átomo: $n=\\frac{\\rho N_A}{M}=\\frac{10.5}{108}(6.022\\times10^{23})=5.9\\times10^{22}\\ \\mathrm{cm^{-3}}=5.9\\times10^{28}\\ \\mathrm{m^{-3}}$ — dentro del orden $10^{28}$–$10^{29}\\ \\mathrm{m^{-3}}$ característico de los electrones de conducción de los metales.',
        '**(b) La energía de Fermi.** $3\\pi^2n=29.6\\times5.9\\times10^{28}=1.75\\times10^{30}\\ \\mathrm{m^{-3}}$, y $\\left(1.75\\times10^{30}\\right)^{2/3}\\approx1.45\\times10^{20}\\ \\mathrm{m^{-2}}$. Entonces $\\varepsilon_F=(6.11\\times10^{-39})(1.45\\times10^{20})=8.9\\times10^{-19}\\ \\mathrm{J}=5.5$ eV ✓ — el valor al que el 5 tachado del apunte apunta: la corrección del profesor, verificada por el cálculo.',
        '**(c) La temperatura de Fermi.** $T_F=\\frac{\\varepsilon_F}{k_B}=\\frac{5.5\\times1.602\\times10^{-19}}{1.381\\times10^{-23}}\\approx6.4\\times10^4$ K — más de doscientas veces la temperatura ambiente: a 300 K, $\\frac T{T_F}\\approx4.7\\times10^{-3}$.',
        '**(d) La lectura.** Ag ($5.5$ eV) y Cu ($7$ eV) caen dentro del rango 5–10 eV del ancla: la escala de $\\varepsilon_F$ es UNIVERSAL para los metales. La razón es la insensibilidad de la fórmula: $\\varepsilon_F\\propto n^{2/3}$, y las densidades electrónicas de los metales solo varían en un factor $\\sim2$–$3$ unas de otras — el exponente $\\frac23$ comprime esa variación a un factor $\\sim2$ en $\\varepsilon_F$. Por eso TODOS los metales comparten la escala 5–10 eV y el $T_F\\sim10^5$ K que hace del gas electrónico un sistema degenerado universal.',
      ],
    },
    {
      id: 'ej26-4',
      title: 'La escala completa del mar del Cu: del conteo al C_V que la Nota 27 cierra',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El programa entero de la nota sobre el metal del profesor. Para el cobre ($\\rho=8.96$ g/cm³, $M=63.5$ g/mol, un electrón de conducción por átomo): (a) calcule $n$ y $\\varepsilon_F$, y verifique el ancla «Cu $\\varepsilon_F=7$ eV» del apunte. (b) Calcule $T_F$ y el cociente $\\frac T{T_F}$ a 300 K. (c) Calcule la energía media por electrón $\\frac35\\varepsilon_F$ y compárela con la equipartición $\\frac32k_BT$ a 300 K. (d) Con $g(\\varepsilon_F)=\\frac32\\frac NV\\frac1{\\varepsilon_F}$ estime $C_V\\sim g(\\varepsilon_F)\\,k_B^2T$ relativa a la clásica $\\frac32Nk_B$, y anuncie el cierre exacto que traerá la Nota 27: $C_V=Nk\\frac{\\pi^2}2\\frac T{T_F}$.',
      hint: 'Cada literal usa el anterior: n → ε_F → T_F → (3/5)ε_F → C_V/C_V^{clásica} ~ T/T_F.',
      solution: [
        '**(a) El conteo.** $n=\\frac{\\rho N_A}{M}=\\frac{8.96}{63.5}(6.022\\times10^{23})=8.5\\times10^{28}\\ \\mathrm{m^{-3}}$; $3\\pi^2n=2.52\\times10^{30}\\ \\mathrm{m^{-3}}$, $\\left(\\cdot\\right)^{2/3}=1.85\\times10^{20}\\ \\mathrm{m^{-2}}$, así que $\\varepsilon_F=(6.11\\times10^{-39})(1.85\\times10^{20})=1.13\\times10^{-18}\\ \\mathrm{J}=7.0$ eV ✓ — el ancla del profesor, verificada de punta a punta.',
        '**(b) La temperatura de Fermi.** $T_F=\\frac{\\varepsilon_F}{k_B}=\\frac{7.0\\times1.602\\times10^{-19}}{1.381\\times10^{-23}}\\approx8.2\\times10^4$ K. A 300 K: $\\frac T{T_F}\\approx3.7\\times10^{-3}$ — casi tres órdenes de magnitud de degeneración: a temperatura ambiente el mar del Cu está esencialmente congelado, y el gas electrónico no sabe que el metal está tibio.',
        '**(c) La energía del mar.** $\\frac35\\varepsilon_F\\approx4.2$ eV por electrón, contra $\\frac32k_BT\\approx0.039$ eV de equipartición a 300 K: el mar guarda unas $110$ veces la energía térmica — y esa energía NO se puede retirar enfriando (es la presión de degeneración: cinética forzada por Pauli). El calor específico electrónico solo puede venir de la franja activa junto a $\\varepsilon_F$, no del mar entero.',
        '**(d) El puente a la Nota 27.** Con $g(\\varepsilon_F)=\\frac32\\frac NV\\frac1{\\varepsilon_F}$:\n$$C_V\\sim g(\\varepsilon_F)\\,k_B^2\\,T=\\frac32\\,Nk_B\\,\\frac{T}{T_F}$$\n— la fracción $\\sim\\frac T{T_F}\\approx4\\times10^{-3}$ de la clásica: solo la franja $k_BT$ de la superficie responde. La Nota 27 convertirá el $\\sim$ en igualdad: $C_V=\\frac{\\pi^2}3\\,g(\\varepsilon_F)\\,k_B^2\\,T=Nk\\frac{\\pi^2}2\\frac T{T_F}$ — un factor $\\frac{\\pi^2}3\\approx3.3$ sobre esta estimación, y la constante exacta que la 26 dejó pendiente (su corte honesto: la linealidad aquí, la constante allí).',
      ],
    },
  ],

  applications: [
    'El **bloque de metales entero** cuelga de los objetos de esta nota: $\\varepsilon_F$, $T_F$ y $g(\\varepsilon_F)$ gobiernan el $C_V=\\gamma T$ de la Nota 27 y la susceptibilidad de Pauli de la Nota 28 — las dos respuestas macroscópicas del gas degenerado salen del MISMO $g(\\varepsilon_F)$, la doble firma experimental del modelo de electrones libres.',
    'La **misma esfera dos veces**: el conteo de la esfera de Fermi en k-espacio es la técnica exacta del $\\omega_D=(6\\pi^2N/V)^{1/3}c_s$ de Debye (Nota 24) — fonones y electrones se cuentan con una sola geometría (la del octante de la 13p, modernizada al continuo).',
    'La **autoconsistencia del modelo de electrones libres**: $\\lambda_F$ resulta comparable al espaciado interatómico — las funciones de onda se solapan de pared a pared y no hay descripción clásica posible; esa misma escala explica por qué el modelo funciona tan bien (y dónde empezar a desconfiar de él).',
    'La **presión de degeneración** — la lectura de $\\bar E=\\frac35N\\varepsilon_F$ a $T=0$: Pauli fuerza el llenado y el llenado fuerza presión. Su fórmula, $PV=\\frac25N\\varepsilon_F$, llega en la pág. 13 de la Nota 27; en el extremo astrofísico sostiene a las enanas blancas y las estrellas de neutrones contra su propia gravedad (complemento fuera del curso).',
  ],

  synthesis: [
    'El modelo: electrones de conducción como fermiones no interactuantes en la caja $V=L^3$; espectro de contorno periódico $k=\\frac{2\\pi}{L}n$ — convención DISTINTA de la de nodos de la 13p, MISMO conteo por unidad de volumen: $\\frac{(L/\\pi)^3}{8}=\\left(\\frac{L}{2\\pi}\\right)^3$.',
    'La densidad de estados del gas de Fermi 3D es $g(\\varepsilon)=\\frac{\\sqrt2\\,m^{3/2}}{\\pi^2\\hbar^3}\\varepsilon^{1/2}$ (recuadro de las págs. 2–3, con $g_s=2$): la parte angular, el delta con cambio de variable y el espín — cotejada con Utermöhle, McQuarrie y Tong.',
    'A $T\\to0$ la distribución es el escalón y $\\mu(T=0)=\\varepsilon_F$ (doble subrayado): Pauli llena los estados «until we run out of Fermions». El mar de Fermi vive en k-espacio — esfera $|\\vec k|\\le k_F$, superficie $|\\vec k|=k_F$, momento $\\hbar k_F=\\sqrt{2m\\varepsilon_F}$ — y la escala es universal: $\\varepsilon_F$ de 5 a 10 eV (Cu 7, Ag/Au ≈5), $T_F\\sim10^5$ K: a temperatura ambiente todo metal está profundamente degenerado.',
    'El conteo del mar despeja $\\varepsilon_F=\\frac{\\hbar^2}{2m}\\left(\\frac{6\\pi^2N}{g_sV}\\right)^{2/3}$ — la misma geometría de esfera que $\\omega_D$ — y la energía total a $T=0$ es $\\bar E=\\frac35N\\varepsilon_F$: cero térmico NO es cero de energía.',
    'A baja $T$ solo cambia la vecindad de $\\varepsilon_F$: la derivada térmica es el kernel $\\frac1{4\\cosh^2}$, la paridad impar$\\times$par congela $\\bar N$, y el Taylor de $Eg(E)$ entrega $C_V\\propto T\\,g(\\varepsilon_F)$ — la nota TERMINA ahí, sin $k_B^2$ y sin la integral evaluada: el corte honesto cuya constante exacta ($Nk\\frac{\\pi^2}2\\frac T{T_F}$) pertenece a la Nota 27.',
    'Las dos notas se estudian como UNA unidad didáctica: aquí la construcción del mar y la estimación de su respuesta; en la 27 la maquinaria exacta ($f_n$, $\\zeta(2)$) y la síntesis $\\gamma T+\\alpha T^3$ de los metales.',
  ],

  date: '7-5-2025',
  syllabus: 'U4 · Tema 27',
  provenance:
    'Base: Nota 26 del profesor (clase del 7-5-2025, 11 págs., duplicación interna de págs. 6–7 documentada), analizada en statistical-knowledge/notes/NOTA_26.md y transcrita en TRANS-L2-N26.md. Los ejemplos 1–2 desarrollan contenido propio del apunte que quedó comprimido o sucio (la cadena en forma h de la pág. 4 — laguna 3 del análisis — y el cotejo d-dimensional de Utermöhle de la pág. 3, extendido a d=1 y d=2 conforme al ejercicio 2 de la orientación); el ejemplo 3 y los cuatro ejercicios son complementos con los anclas numéricas del profesor (Cu 7 eV, Ag/Au ≈5 eV, T_F~10⁵ K) siguiendo los «ejercicios representativos a preparar» de la sección F de NOTA_26.md. Etiqueta de sílabo verificada contra assessments/EVAL_SYLLABUS.md (notas 22–32 ⇒ temas 23–33: ideal Fermi gas = U4 · Tema 27).',
}
