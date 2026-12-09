// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 13p «Number of States with Less than a given E»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-a.ts, sm-13p) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 13p del
// profesor (8 págs., cabecera «Statistical Physics — Sept-2025»), analizada
// en notes/NOTA_13P.md y transcrita en transcripts/TRANS-L1-N13P.md. Los tres
// ejemplos desarrollan ejercicios que el propio profesor montó en clase (la
// tabla de degeneraciones de la pág. 1; la verificación numérica del w≈10²⁸
// con sus datos de las págs. 3–4; el truco gaussiano de las págs. 5–8 con sus
// verificaciones N=2 y N=3); los ejercicios son complementos propios siguiendo
// los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md
// (sección F de NOTA_13P.md) — nada se inventa fuera de esa fuente. Las
// erratas registradas (grafías h/ħ del espectro, «sen» por sin, el r^{N-2}
// tachado) se citan marcadas, sin corregir el original en falso.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_13P: SmLessonEnrichment = {
  objectives: [
    'Convertir el espectro de la partícula en caja 3D en un problema de geometría: cada estado es el triplete $(n_x,n_y,n_z)$ de un retículo de enteros positivos y la condición «energía $\\le E$» es el interior de la esfera $n_x^2+n_y^2+n_z^2\\le R^2$ con $R=\\sqrt{8ma^2E/h^2}$.',
    'Justificar el recorte al OCTANTE ($n_i\\ge1$: no existe el estado $n=0$ en la caja de paredes duras) y construir $\\Phi(E)=\\frac{\\pi}{6}\\left(\\frac{8ma^2E}{h^2}\\right)^{3/2}$ como el volumen de esa octava parte de esfera.',
    'Obtener la banda $w(E,\\Delta E)=\\Phi(E+\\Delta E)-\\Phi(E)$ con el binomio de Newton desplegado (truncamiento legítimo cuando $\\frac{\\Delta E}{E}\\ll1$) y verificar el número ancla del profesor: $w\\approx10^{28}$ estados en una banda del 1% para UNA partícula.',
    'Reproducir el «trick» gaussiano: evaluar la MISMA integral de dos maneras (factorizada y en coordenadas hiperesféricas) para deducir $S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}$ y $V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\left(\\frac N2+1\\right)}$, con las verificaciones $S_2=2\\pi$, $S_3=4\\pi$ que el apunte calcula a mano.',
    'Reconocer la estructura del conteo de $N$ partículas (Problem 1-24 McQuarrie: las $\\Gamma(N+1)$ y $\\Gamma\\!\\left(\\frac{3N}2+1\\right)$ amortiguando las potencias $\\frac{3N}2$) como la pieza que la Nota 15 ensamblará en la entropía del gas ideal.',
  ],

  examples: [
    {
      id: 'ex13p-1',
      title: 'La tabla del profesor: degeneraciones de la caja cúbica, contadas a mano',
      source: 'professor',
      statement:
        'El ejercicio con que abre la nota (pág. 1): la caja cúbica tiene $E_{n_xn_yn_z}=\\frac{h^2}{8ma^2}\\left(n_x^2+n_y^2+n_z^2\\right)$ con $n_i=1,2,3,\\dots$, de modo que la energía la fija el entero $M=n_x^2+n_y^2+n_z^2$. El profesor arma la tabla de degeneraciones y marca con 0 las filas $M=4,5,7,8$. (a) Reproduzca las filas $M=3,6,9$ y explique por qué $M=4,5,7,8$ no admiten NINGÚN triplete. (b) Complete la tabla hacia arriba: $M=10,11,12$. (c) ¿Qué le pasa a esta tabla cuando la energía crece hasta los valores térmicos del ejemplo de la pág. 3? (La grafía «sen» de $\\Psi_n=\\sqrt{\\frac2a}\\,\\text{sen}\\left(\\frac{n\\pi}{a}x\\right)$ es del profesor y se conserva.)',
      solution: [
        '**(a) Las filas del apunte, contadas.** $M=3$ solo se consigue con $(1,1,1)$: degeneración 1. $M=6$ exige tres cuadrados que sumen 6: $4+1+1$ — las permutaciones de $(2,1,1)$: degeneración 3. $M=9$: $4+4+1$ — las permutaciones de $(2,2,1)$: degeneración 3. ¿Y los ceros? Para $M=4,5,8$ las únicas descomposiciones con cuadrados son $4+0+0$, $4+1+0$ y $4+4+0$ — TODAS exigen un cero, y el estado $n=0$ no existe en la caja de paredes duras (la función de onda sería idénticamente nula): la condición $n_i\\ge1$ las veta. $M=7$ es aún más pobre: ni siquiera con ceros hay tres cuadrados que sumen 7 — el 0 del profesor está doblemente justificado.',
        '**(b) Completando hacia arriba.** $M=10$: las descomposiciones con cuadrados son $9+1+0$ (con cero) y ninguna más — otra fila vetada por la positividad: 0. $M=11$: $9+1+1$ — las permutaciones de $(3,1,1)$: degeneración 3. $M=12$: $4+4+4$ — el triplete $(2,2,2)$: degeneración 1. Más arriba la tabla se puebla: $M=14$ con las permutaciones de $(3,2,1)$ da 6, $M=17$ con las de $(3,2,2)$ da 3, $M=18$ con las de $(4,1,1)$ da 3 — los huecos se van llenando de forma irregular.',
        '**(c) La tabla contra el continuo.** La tabla muestra que el espectro real es IRREGULAR: filas con 0, filas con 1, filas con 6. El volumen del octante, en cambio, entrega un $\\Phi(E)$ liso, sin huecos: un promedio de las fluctuaciones. Con los datos térmicos del ejemplo de la pág. 3 el radio llega a $R\\sim10^{10}$ (el cálculo completo, en el ejemplo siguiente): a esas alturas el error del continuo es del orden de $\\frac1R\\sim10^{-10}$ — la licencia del «tratamos R and E as continuous variables» del apunte no es un deseo: es un promedio sobre $\\sim10^{30}$ puntos en el que los huecos individuales pesan una parte en mil millones.',
      ],
      result: 'M=3:1,\\quad M=6:3,\\quad M=9:3;\\qquad M=4,5,7,8:0\\ \\text{(vetadas por } n_i\\ge1\\text{)},\\quad M=10:0,\\quad M=11:3,\\quad M=12:1',
    },
    {
      id: 'ex13p-2',
      title: 'El número que impresiona: w(E,ΔE) ≈ 10²⁸ con los datos del profesor',
      source: 'professor',
      statement:
        'La verificación numérica de las págs. 3–4: con $E=\\frac32kT$ a $T=300$ K, $m=10^{-22}$ g, $a=10$ cm y una banda $\\Delta E=0.01E$, evalúe $w(E,\\Delta E)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E$ y compruebe el orden de magnitud $10^{28}$ que el profesor escribe como ancla didáctica. (Se usa la forma con $h$ del denominador — la que confirma McQuarrie 17.3; el original convive las grafías $h/\\hbar$ y la transcripción mezcla $\\pi^2$ — erratas registradas.)',
      solution: [
        '**(a) Reunir los datos, con unidades.** $E=\\frac32kT=\\frac32\\left(1.38\\times10^{-23}\\right)(300)\\approx6.2\\times10^{-21}$ J. $m=10^{-22}$ g $=10^{-25}$ kg; $a=10$ cm $=0.1$ m, así que $ma^2=10^{-27}$ kg·m² y $8ma^2=8\\times10^{-27}$. $\\Delta E=0.01E\\approx6.2\\times10^{-23}$ J. Las constantes del margen del apunte: $h=6.626\\times10^{-34}$, $k=1.38\\times10^{-23}$, $\\hbar=1.054\\times10^{-34}$.',
        '**(b) El factor geométrico — y el radio.** $\\frac{8ma^2}{h^2}=\\frac{8\\times10^{-27}}{4.39\\times10^{-67}}\\approx1.8\\times10^{40}$ m⁻², de modo que $\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\approx(1.8)^{3/2}\\times10^{60}\\approx2.5\\times10^{60}$. El dato que lo controla: $R=\\sqrt{\\frac{8ma^2E}{h^2}}\\approx\\sqrt{1.1\\times10^{20}}\\approx10^{10}$ — ¡la esfera de números cuánticos abarca DIEZ MIL MILLONES de enteros por eje! Ésa es la razón física de que el límite continuo funcione: el retículo es ya una nube densa.',
        '**(c) Sustituir en la banda.** Con $E^{1/2}=\\left(6.2\\times10^{-21}\\right)^{1/2}\\approx7.9\\times10^{-11}$: $w(E,\\Delta E)=\\frac{\\pi}{4}\\left(2.5\\times10^{60}\\right)\\left(7.9\\times10^{-11}\\right)\\left(6.2\\times10^{-23}\\right)\\approx0.785\\times1.2\\times10^{28}\\approx9.5\\times10^{27}\\approx10^{28}$ ✓ — el número ancla de la pág. 4.',
        '**(d) El control de consistencia.** El acumulado vale $\\Phi(E)=\\frac{\\pi}{6}\\left(\\frac{8ma^2E}{h^2}\\right)^{3/2}\\approx7\\times10^{29}$, y el cociente $\\frac{w}{\\Phi}\\approx\\frac{9.5\\times10^{27}}{7\\times10^{29}}\\approx1.4\\%$ — del orden del $\\frac32\\frac{\\Delta E}{E}=1.5\\%$ que el binomio truncado predice (la diferencia es el redondeo). La moraleja del ancla: UNA sola partícula, una banda del 1% de la energía, y ya hay $10^{28}$ estados cuánticos — con $N\\approx10^{22}$ partículas las cifras dejan de ser números y solo queda el camino geométrico de la nota.',
      ],
      result: 'R=\\sqrt{\\frac{8ma^2E}{h^2}}\\approx10^{10},\\qquad w(E,\\Delta E)=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E\\approx10^{28}',
    },
    {
      id: 'ex13p-3',
      title: 'El truco gaussiano: una integral, dos evaluaciones, la S_N de la N-esfera',
      source: 'professor',
      statement:
        'El desarrollo central de las págs. 5–8 (el «trick», palabra del profesor): obtenga el «área» $S_N$ de la esfera de $N$ dimensiones evaluando la MISMA integral de dos maneras, verifique con $N=2$ y $N=3$ (los casos que el apunte calcula a mano en las págs. 6–7) y construya el volumen $V_N$ — la constante $C_N$ que la Nota 13 dejó escrita como pendiente (pág. 11).',
      solution: [
        '**(a) Primera evaluación: la integral factoriza.** $I=\\int_{-\\infty}^{+\\infty}\\cdots\\int e^{-(x_1^2+\\cdots+x_N^2)}dx_1\\cdots dx_N$ se parte en un producto de $N$ gaussianas idénticas: $I=\\left(\\int_{-\\infty}^{+\\infty}e^{-x^2}dx\\right)^N=\\left(\\sqrt\\pi\\right)^N=\\pi^{N/2}$. Sin geometría alguna — solo factorización.',
        '**(b) Los controles pequeños del apunte.** $N=2$ en polares (pág. 6): $\\int_0^\\infty\\int_0^{2\\pi}e^{-r^2}r\\,dr\\,d\\theta$; con $u=r^2$, $du=2r\\,dr$: $\\frac12\\int_0^{2\\pi}d\\theta\\int_0^\\infty e^{-u}du=\\frac12(2\\pi)(1)=\\pi$ ✓. $N=3$: $\\int_0^\\infty e^{-r^2}r^2dr\\int_0^\\pi\\text{sen}\\,\\theta\\,d\\theta\\int_0^{2\\pi}d\\varphi=\\frac{\\sqrt\\pi}{4}\\cdot2\\cdot2\\pi=\\pi^{3/2}$ ✓ — antes del caso general, los controlables (el patrón del profesor).',
        '**(c) Segunda evaluación: hiperesféricas, con la $S_N$ adentro.** En coordenadas hiperesféricas el elemento de volumen pasa a $dx_1\\cdots dx_N\\to r^{N-1}S_N\\,dr$, donde $S_N$ «is the factor that arises upon integration over the angles» — todo lo angular, empaquetado en una constante. Entonces $I=S_N\\int_0^\\infty e^{-r^2}r^{N-1}dr$; con la sustitución $u=r^2$ ($r^{N-1}dr=\\frac12u^{\\frac N2-1}du$) la integral radial ES una función $\\Gamma$ (la de la Nota 13pp): $\\int_0^\\infty e^{-r^2}r^{N-1}dr=\\frac12\\Gamma\\!\\left(\\frac N2\\right)$. Por aquí entra la herramienta que la fórmula final necesita.',
        '**(d) Igualar, despejar y verificar.** De $S_N\\cdot\\frac12\\Gamma\\!\\left(\\frac N2\\right)=\\pi^{N/2}$ sale el resultado central de la pág. 8: $S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}$. El volumen: $V_N=S_N\\int_0^ar^{N-1}dr=S_N\\frac{a^N}{N}=\\frac{\\pi^{N/2}a^N}{\\Gamma\\!\\left(\\frac N2+1\\right)}$ (último paso: $\\frac N2\\,\\Gamma\\!\\left(\\frac N2\\right)=\\Gamma\\!\\left(\\frac N2+1\\right)$). Verificaciones: $S_2=\\frac{2\\pi}{\\Gamma(1)}=2\\pi$ ✓; $S_3=\\frac{2\\pi^{3/2}}{\\Gamma\\left(\\frac32\\right)}=\\frac{2\\pi^{3/2}}{\\sqrt\\pi/2}=4\\pi$ ✓; $V_3=\\frac{\\pi^{3/2}a^3}{\\Gamma\\!\\left(\\frac52\\right)}=\\frac{\\pi^{3/2}a^3}{3\\sqrt\\pi/4}=\\frac43\\pi a^3$ ✓ — la N-esfera general reproduce la geometría de toda la vida. (Una primera línea del original dudó entre $r^{N-2}$ y $r^{N-1}$ — errata registrada: el correcto es $r^{N-1}$; sin él la radial no es $\\frac12\\Gamma\\!\\left(\\frac N2\\right)$ y todo el truco se cae.)',
      ],
      result: 'S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)},\\qquad V_N=S_N\\,\\frac{a^N}{N}=\\frac{\\pi^{N/2}a^N}{\\Gamma\\!\\left(\\frac N2+1\\right)}',
    },
  ],

  exercises: [
    {
      id: 'ej13p-1',
      title: '¿Cuándo es legítimo reemplazar el retículo por el volumen?',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El apunte pasa del conteo exacto de puntos de retícula al volumen del octante con la frase «tratamos R y E como variables continuas». Usando (i) la tabla de degeneraciones $M=3\\ldots12$ con sus filas en 0 y (ii) el radio $R\\approx10^{10}$ que sale de los datos térmicos del profesor, explique: ¿qué error comete el volumen al aproximar el conteo? ¿por qué ese error es despreciable a energías térmicas y NO para los primeros niveles? ¿Qué mide exactamente $\\Phi(E)$ cuando el retículo tiene huecos?',
      hint: 'El volumen acierta con los puntos interiores y se equivoca con los que caen a distancia ~1 del borde: compara cuántos hay de cada clase cuando R ~ 10¹⁰ y cuando R ~ 2.',
      solution: [
        'El volumen del octante cuenta TODOS los puntos interiores de la retícula de enteros positivos — sin huecos ni degeneraciones. La tabla del profesor muestra que el espectro real es irregular: filas sin estados ($M=4,5,7,8,10$) y filas con degeneración 6. El $\\Phi(E)$ liso del volumen es un PROMEDIO de esas fluctuaciones: a energía $E$ cuenta lo que la esfera «debería» contener si los estados se repartieran uniformemente, no lo que contiene exactamente.',
        'El tamaño del error lo fija la FRONTERA: el volumen acierta con los puntos netamente interiores y se equivoca con los que caen a distancia $\\sim1$ del borde — de orden $R^2$ puntos frente a $R^3$ interiores. El error relativo es $\\sim\\frac{R^2}{R^3}=\\frac1R$: con $R\\approx10^{10}$ (los datos térmicos de la pág. 3), una parte en diez mil millones. A energías térmicas el continuo es exacto hasta la novena cifra.',
        'En los primeros niveles pasa lo contrario: $R=\\sqrt M$ con $M=3\\ldots12$ da $R\\sim2$ o $3$ — la esfera abarca apenas un puñado de puntos y los huecos SON la física: allí la tabla completa es el único instrumento válido, y el volumen miente. El límite continuo no es una aproximación universal: es la aproximación del régimen $R\\gg1$ — y la nota lo aplica exactamente donde vale (energías térmicas, $10^{28}$ estados en una banda) y donde no vale lo deja fuera (los primeros niveles de la tabla).',
      ],
    },
    {
      id: 'ej13p-2',
      title: 'La banda por el binomio de Newton, con el criterio de corte',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Desde $\\Phi(E)=\\frac{\\pi}{6}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{3/2}$, obtenga la banda $w(E,\\Delta E)=\\Phi(E+\\Delta E)-\\Phi(E)$ con el binomio de Newton $(a+b)^n=a^n+na^{n-1}b+\\frac{n(n-1)}2a^{n-2}b^2+\\cdots$ que el profesor despliega completo en la pág. 3. Escriba el término de SEGUNDO orden, fije el criterio cuantitativo de truncamiento y verifique que la banda del 1% del ejemplo lo cumple de sobra.',
      hint: 'Con n = 3/2 el segundo coeficiente binomial es n(n−1)/2 = 3/8; el término segundo vale, respecto del primero, una fracción proporcional a ΔE/E.',
      solution: [
        '**El despliegue binomial.** Con $a=1$, $b=\\frac{\\Delta E}{E}$ y $n=\\frac32$: $\\left(1+\\frac{\\Delta E}{E}\\right)^{3/2}=1+\\frac32\\frac{\\Delta E}{E}+\\frac38\\left(\\frac{\\Delta E}{E}\\right)^2+\\cdots$ — el segundo coeficiente es $\\frac{n(n-1)}2=\\frac{\\frac32\\cdot\\frac12}2=\\frac38$. Como $n$ NO es entero, la serie es infinita: truncar es una decisión que hay que justificar, no un paso gratis.',
        '**La resta que define la banda.** $w(E,\\Delta E)=\\frac{\\pi}{6}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}\\left[(E+\\Delta E)^{3/2}-E^{3/2}\\right]=\\frac{\\pi}{6}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{3/2}\\left[\\frac32\\frac{\\Delta E}{E}+\\frac38\\left(\\frac{\\Delta E}{E}\\right)^2+\\cdots\\right]$ — el término $E^{3/2}$ se cancela en la resta (la banda no hereda el acumulado) y sobrevive la estructura $E^{1/2}\\Delta E$.',
        '**El criterio de corte.** El segundo término vale, respecto del primero, $\\frac{\\frac38(\\Delta E/E)^2}{\\frac32(\\Delta E/E)}=\\frac14\\frac{\\Delta E}{E}$. Para la banda del 1%: $0.0025$ — un cuarto de uno por mil: despreciable. El criterio general es $\\frac{\\Delta E}{E}\\ll1$: la PEQUEÑEZ RELATIVA de la banda (no la de $\\Delta E$ absoluto) lo que autoriza el corte. Con él: \n$$w(E,\\Delta E)=\\frac{\\pi}{6}\\cdot\\frac32\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E=\\frac{\\pi}{4}\\left(\\frac{8ma^2}{h^2}\\right)^{3/2}E^{1/2}\\Delta E$$\n — la fórmula de la pág. 4 (en la grafía con $h$; el original convive $h/\\hbar$ — errata registrada, la estructura no cambia).',
      ],
    },
    {
      id: 'ej13p-3',
      title: 'R, Φ(E) y el espesor de la banda, en unidades de retícula',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Con los datos del profesor ($T=300$ K, $m=10^{-22}$ g, $a=10$ cm, $E=\\frac32kT$): (a) calcule el radio $R=\\sqrt{8ma^2E/h^2}$ de la esfera de números cuánticos. (b) Calcule el acumulado $\\Phi(E)$. (c) La banda $\\Delta E=0.01E$ corresponde a un incremento de radio $\\Delta R$ — calcúlelo y diga cuántas CAPAS de retícula abarca la banda. Concluya sobre la validez del tratamiento continuo de la banda.',
      hint: 'Deriva R² = 8ma²E/h² respecto de E: 2R dR = (8ma²/h²) dE, así que ΔR/R = ½·ΔE/E.',
      solution: [
        '**(a) El radio.** $\\frac{8ma^2E}{h^2}=\\frac{\\left(8\\times10^{-27}\\right)\\left(6.2\\times10^{-21}\\right)}{\\left(6.626\\times10^{-34}\\right)^2}=\\frac{5.0\\times10^{-47}}{4.39\\times10^{-67}}\\approx1.1\\times10^{20}$, así que $R\\approx1.1\\times10^{10}$: la esfera de estados abarca $10^{10}$ enteros por eje — el «retículo» es una nube.',
        '**(b) El acumulado.** $\\Phi(E)=\\frac{\\pi}{6}R^3\\approx0.52\\times\\left(1.1\\times10^{10}\\right)^3\\approx0.52\\times1.3\\times10^{30}\\approx7\\times10^{29}$ estados con energía menor que $E$ — para UNA sola partícula.',
        '**(c) El espesor de la cáscara.** De $R^2=\\frac{8ma^2}{h^2}E$ sale $2R\\,dR=\\frac{8ma^2}{h^2}dE$, es decir $\\frac{\\Delta R}{R}=\\frac12\\frac{\\Delta E}{E}=0.005$. Con $R\\approx1.1\\times10^{10}$: $\\Delta R\\approx5\\times10^{7}$. La banda del 1% de energía abarca ¡CINCUENTA MILLONES de capas de retícula de espesor! — la «cáscara» del ejemplo es, en el espacio de los $n$, un objeto tan grueso que es continuo de libro. Conclusión: en el régimen térmico, ni la banda ni el acumulado ven el retículo — el tratamiento continuo de $R$ y $E$ es impecable aquí, y solo fallaría en los primeros niveles ($R\\sim2$, donde la tabla manda).',
      ],
    },
    {
      id: 'ej13p-4',
      title: 'La doble geometría del conteo: octante de números cuánticos, esfera de momentos',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La Nota 13 (pág. 11) cuenta los momentos en la esfera COMPLETA $\\sum_\\nu p_\\nu^2\\le2mE$; esta nota cuenta los números cuánticos en el OCTANTE $n_x^2+n_y^2+n_z^2\\le\\frac{8ma^2E}{h^2}$, con $n_i\\ge1$. (a) Deduzca desde el espectro que ambos conteos son la misma esfera reescalada: $p_i=\\frac{h}{2a}n_i$. (b) Explique por qué el conteo cuántico usa $\\frac18$ y el clásico la esfera completa — y qué factor los reconcilia (cada onda estacionaria de la caja es superposición de ondas con los 8 signos de $\\pm p$). (c) Verifique que para la caja cúbica ($V=a^3$) ambos conteos dan el MISMO número en el límite continuo. (d) Concluya: ¿qué le dice esto del puente cuántico↔clásico que la Nota 15 usará? (Complemento didáctico marcado: el puente semiclásico no está desarrollado en el apunte.)',
      hint: 'E_n = h²n²/8ma² = p²/2m despeja p = hn/2a; y en la caja cúbica V = a³.',
      solution: [
        '**(a) El reescalado.** El espectro $E_n=\\frac{h^2n^2}{8ma^2}$ se reescribe $\\frac{p^2}{2m}$ con $p=\\frac{h}{2a}n$ (en la caja caben $n$ medias longitudes de onda: $\\frac{n\\lambda}{2}=a$, así que $p=\\frac h\\lambda=\\frac{hn}{2a}$). En 3D: $p_i=\\frac{h}{2a}n_i$, así que $\\sum_i p_i^2=\\left(\\frac{h}{2a}\\right)^2\\sum_i n_i^2$ — la esfera de los $n$ de radio $R_n=\\frac{2a}{h}\\sqrt{2mE}$ ES la esfera de momentos de radio $\\sqrt{2mE}$ reescalada. Mismo conteo, dos unidades de medida.',
        '**(b) Los recortes y su reconciliación.** Los números cuánticos son positivos ($n_i\\ge1$): octante. Los momentos clásicos toman ambos signos: esfera completa. La reconciliación: la onda estacionaria $\\Psi\\propto\\text{sen}\\left(\\frac{n_x\\pi}{a}x\\right)\\text{sen}\\left(\\frac{n_y\\pi}{a}y\\right)\\text{sen}\\left(\\frac{n_z\\pi}{a}z\\right)$ es superposición de ondas planas con las $2^3=8$ combinaciones de signos $\\left(\\pm\\frac{hn_x}{2a},\\pm\\frac{hn_y}{2a},\\pm\\frac{hn_z}{2a}\\right)$: un punto del octante cuántico pesa como 8 puntos del espacio de momentos. El $\\frac18$ del recorte por los 8 signos de la onda da exactamente 1.',
        '**(c) La verificación numérica del puente.** Cuántico: $\\Phi(E)=\\frac18\\cdot\\frac43\\pi R_n^3=\\frac18\\cdot\\frac43\\pi\\left(\\frac{2a}{h}\\right)^3(2mE)^{3/2}=\\frac{a^3}{h^3}\\cdot\\frac43\\pi(2mE)^{3/2}$. Clásico (Nota 13, pág. 11: esfera completa con celda $h^3$ por partícula): $\\frac{V}{h^3}\\cdot\\frac43\\pi(2mE)^{3/2}$. Con $V=a^3$ son IDÉNTICOS ✓ — el conteo discreto del octante y el volumen clásico de la esfera completa son el mismo número en el límite $R\\gg1$.',
        '**(d) La lectura.** El recorte depende de la variable conteada: números cuánticos → octante; momentos reales → esfera completa; y el factor 8 de signos compensa el $\\frac18$. Ése es el puente semiclásico (tipo Weyl) que el apunte no desarrolla — aquí queda marcado como complemento: el conteo clásico con celdas $h^3$ de la Nota 13 y el conteo cuántico del retículo de esta nota cuentan LOS MISMOS estados, con la misma dependencia $E^{3/2}$ — la razón profunda de que la Nota 15 pueda saltar de uno a otro sin cambiar la física.',
      ],
    },
  ],

  applications: [
    'La **densidad de estados** que esta nota construye sin nombrarla — $w(E,\\Delta E)\\approx g(E)\\,\\Delta E$ con $g(E)\\propto E^{1/2}$ en 3D — es el objeto que el resto del curso recicla: la misma raíz cuadrada reaparece en las $g(\\varepsilon)$ del fotón (Nota 22), del fonón (Nota 24) y del electrón (Nota 26). La esfera de los $n$ es la madre de todas las densidades de estados.',
    'El **octante de esta nota es el Problem 18-42 del McQuarrie ch. 18** (la misma derivación, con los mismos datos, entregada después como material del curso) y reaparece casi literal en el conteo de modos del cuerpo negro (Nota 22): la geometría del retículo es la pieza transversal de todo el programa.',
    'La cifra ancla **$w(E,\\Delta E)\\approx10^{28}$** es el mejor argumento del curso para el límite continuo y para el logaritmo de la entropía: con $10^{28}$ estados en UNA partícula y una banda del 1%, enumerar es imposible y promediar es obligatorio — la firma de la estrategia «contar con geometría» del bloque 13.',
    'La **$\\Phi(E)$ de $N$ partículas** con $\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}2+1\\right)$ (Problem 1-24 McQuarrie, citado en la pág. 4) es el esqueleto del conteo del gas ideal que la Nota 15 ensambla hasta $S=k\\ln\\Omega$ — misma estructura, con la dimensionalidad multiplicada por $N$.',
  ],

  synthesis: [
    'El espectro de la caja 3D ES un retículo: cada estado es el triplete $(n_x,n_y,n_z)$ y la energía solo mira a la distancia al origen — contar estados se convierte en geometría (esfera → octante → volumen).',
    'El octante es la huella de $n_i\\ge1$ (no existe el estado $n=0$ en la caja de paredes duras): los huecos $M=4,5,7,8$ de la tabla del profesor lo enseñan en miniatura, y los que exigen cero ($M=4,5,8,10$) lo muestran con más fuerza aún.',
    '$\\Phi(E)$ cuenta los estados ACUMULADOS con energía $\\le E$; la banda $w(E,\\Delta E)=\\Phi(E+\\Delta E)-\\Phi(E)\\approx g(E)\\Delta E$ es la que el curso llamará densidad de estados — el objeto que la física de fotones, fonones y electrones necesita.',
    'El binomio de Newton con $n=\\frac32$ convierte la diferencia de potencias en un término lineal en $\\Delta E$; el corte exige $\\frac{\\Delta E}{E}\\ll1$ — la pequeñez RELATIVA de la banda, no la de $\\Delta E$.',
    'El truco gaussiano (la MISMA integral evaluada dos veces) entrega $S_N=\\frac{2\\pi^{N/2}}{\\Gamma(N/2)}$ y $V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\left(\\frac N2+1\\right)}$ — con las verificaciones $S_2=2\\pi$, $S_3=4\\pi$, $V_3=\\frac43\\pi a^3$ como control de que la maquinaria está bien armada.',
    'La estructura escala a $N$ partículas: las mismas potencias $\\frac{3N}2$ de una partícula, ahora amortiguadas por $\\Gamma(N+1)\\,\\Gamma\\!\\left(\\frac{3N}2+1\\right)$ — la pieza exacta que la Nota 15 necesita para la primera entropía calculada del curso.',
  ],

  date: 'sept. 2025',
  syllabus: 'U2 · Tema 15 y 17 (nota-herramienta del profesor)',
  provenance:
    'Base: Nota 13p del profesor (8 págs., cabecera «Statistical Physics — Sept-2025») — análisis statistical-knowledge/notes/NOTA_13P.md y transcripción TRANS-L1-N13P.md. Los ejemplos 1–3 desarrollan ejercicios montados por el propio profesor en el apunte (la tabla de degeneraciones pág. 1, la verificación del ≈10²⁸ con sus datos págs. 3–4, el truco gaussiano con sus casos N=2 y N=3 págs. 5–8), aquí desplegados con la aritmética completa; los ejercicios son complementos propios conforme a la sección F de DIDACTIC_ORIENTATION.md — el puente semiclásico del ej13p-4 va marcado como complemento, no como contenido del profesor. Grafías h/ħ y «sen» citadas conforme al registro de erratas del análisis.',
}
