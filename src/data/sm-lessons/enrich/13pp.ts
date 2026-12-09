// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 13pp «The Gamma Function»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-a.ts, sm-13pp) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 13pp del
// profesor (3 págs., cabecera «The Γ (Gamma) function — Sept 2025»), analizada
// en notes/NOTA_13PP.md y transcrita en transcripts/TRANS-L1-N13PP.md. Los
// tres ejemplos desarrollan la nota página a página (la recursión demostrada
// por partes con el límite explícito, pág. 1; el cálculo de Γ(1/2)=√π con la
// sustitución t=x² y la cancelación visible, pág. 2; el encargo escrito
// «Prove Γ(n+1/2)=…» resuelto por la iteración de la pág. 3); los ejercicios
// siguen los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md
// (el ej13pp-2 ES el encargo literal del profesor, versión inducción). La
// errata de la última línea del original (el n! que falta en la forma compacta
// de Γ(n+1/2)) se cita marcada, sin corregir el original en falso. Stirling
// NO está en esta nota: se marca como pendiente (la usará el profesor en la
// Nota 15), conforme al protocolo de huecos conscientes.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_13PP: SmLessonEnrichment = {
  objectives: [
    'Definir la función $\\Gamma$ por su integral $\\Gamma(z)=\\int_0^\\infty e^{-t}t^{z-1}dt$ y fijar su dominio físico ($z>0$): qué exige la convergencia cerca de $t=0$ y por qué en $t\\to\\infty$ es gratis.',
    'Demostrar la recursión $\\Gamma(z+1)=z\\,\\Gamma(z)$ por integración por partes — con el término de frontera anulado EXPLÍCITAMENTE ($\\lim_{t\\to\\infty}t^ze^{-t}=0$): el paso que el profesor no esconde y que el examen exigirá.',
    'Subir la escalera de enteros desde el valor base $\\Gamma(1)=1$ (recuadrado, pág. 1) hasta $\\Gamma(n+1)=n!$ — y vigilar el corrimiento $\\Gamma(n)=(n-1)!$ que cuesta puntos de examen.',
    'Calcular $\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$ (sustitución $t=x^2$, cancelación con el Jacobiano, paridad de la gaussiana) y manejar la escalera de medios enteros $\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi$ — el encargo «Prove» del profesor.',
    'Conectar la herramienta con su destino físico: las $\\Gamma\\!\\left(\\frac N2\\right)$ de $S_N$ y $V_N$ (Nota 13p) y las $\\Gamma(N+1)$, $\\Gamma\\!\\left(\\frac{3N}2+1\\right)$ del conteo del gas ideal (Notas 13p y 15) — y entender por qué con $N\\sim10^{23}$ su evaluación directa es imposible y hace falta Stirling (pendiente del curso).',
  ],

  examples: [
    {
      id: 'ex13pp-1',
      title: 'La recursión demostrada por partes, con el límite a la vista',
      source: 'professor',
      statement:
        'La demostración completa de la pág. 1 (el profesor la hace entera, sin esconder el límite): desde la definición $\\Gamma(z)=\\int_0^\\infty e^{-t}t^{z-1}dt$, demuestre $\\Gamma(z+1)=z\\,\\Gamma(z)$ por integración por partes justificando el término de frontera; calcule después el valor base $\\Gamma(1)=1$ (recuadrado en el apunte) y suba la escalera de enteros hasta $\\Gamma(n+1)=n!$.',
      solution: [
        '**Montar las partes.** Con $u=t^z$ (luego $du=z\\,t^{z-1}dt$) y $dv=e^{-t}dt$ (luego $v=-e^{-t}$): \n$$\\Gamma(z+1)=\\int_0^\\infty e^{-t}t^zdt=\\Big[-t^ze^{-t}\\Big]_0^\\infty+z\\int_0^\\infty t^{z-1}e^{-t}dt$$\n — exactamente como lo escribe el apunte, con el término de frontera y la integral que sobrevive por separado.',
        '**La pregunta intermedia: por qué muere la frontera.** En $t\\to\\infty$: $\\lim_{t\\to\\infty}t^ze^{-t}=0$ porque la exponencial decae más rápido de lo que cualquier potencia crece — toda potencia pierde contra $e^{-t}$. En $t\\to0$: $t^z\\to0$ para $z>0$. Escribir ESTO — no solo tacharlo — es lo que hace la demostración reproducible en examen; el profesor lo trae completo.',
        '**El valor base, recuadrado.** $\\Gamma(1)=\\int_0^\\infty e^{-t}dt=\\left[-e^{-t}\\right]_0^\\infty=-(0-1)=1$ — la primera caja de la nota: de este valor cuelga toda la escalera de enteros.',
        '**Subir la escalera.** $\\Gamma(2)=1\\cdot\\Gamma(1)=1$; $\\Gamma(3)=2\\,\\Gamma(2)=2\\times1$; $\\Gamma(4)=3\\,\\Gamma(3)=3\\times2\\times1$ — cada peldaño multiplica por el argumento de abajo y baja en uno. El patrón ES el factorial: \n$$\\Gamma(n+1)=n!$$\n — y con el índice corrido, $\\Gamma(n)=(n-1)!$: el desplazamiento que hay que vigilar cuando se sustituye una $\\Gamma$ en una fórmula del conteo.',
      ],
      result: '\\Gamma(z+1)=\\int_0^\\infty e^{-t}t^zdt=z\\,\\Gamma(z),\\qquad \\Gamma(1)=1\\;\\Rightarrow\\;\\Gamma(n+1)=n!',
    },
    {
      id: 'ex13pp-2',
      title: 'Γ(1/2) = √π: la sustitución, la cancelación visible y la paridad',
      source: 'professor',
      statement:
        'El cálculo completo de la pág. 2: parta de la definición con $z=\\frac12$, aplique la sustitución $t=x^2$ (con la cancelación $t^{-1/2}$ contra el $2x$ del Jacobiano que el profesor escribe visiblemente con tachón en el pizarrón), use la paridad de la gaussiana y cierre con $\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$ — el valor de la integral gaussiana que ya era «the trick» de la Nota 13.',
      solution: [
        '**El arranque, y su borde.** $\\Gamma\\!\\left(\\frac12\\right)=\\int_0^\\infty e^{-t}t^{-1/2}dt=\\int_0^\\infty\\frac{e^{-t}}{\\sqrt t}dt$ — el integrando estalla en $t=0$ como $t^{-1/2}$ pero es integrable: ése es exactamente el borde del dominio $z>0$, la razón por la que la integral exige $z>0$ para existir.',
        '**La sustitución y su cancelación visible.** Con $t=x^2$, $dt=2x\\,dx$: el $t^{-1/2}=x^{-1}$ se cancela con el $2x$ del Jacobiano (la cancelación con el $\\cancel{t^{1/2}}$ que el apunte conserva): \n$$\\Gamma\\!\\left(\\tfrac12\\right)=\\int_0^\\infty\\frac{e^{-x^2}}{x}\\,2x\\,dx=2\\int_0^\\infty e^{-x^2}dx$$\n — el peligro de la singularidad en el origen se fue con el cambio de variable.',
        '**La paridad y el cierre.** La gaussiana es par, así que $2\\int_0^\\infty=\\int_{-\\infty}^{+\\infty}$: $\\Gamma\\!\\left(\\frac12\\right)=\\int_{-\\infty}^{+\\infty}e^{-x^2}dx=\\sqrt\\pi$. El valor $\\sqrt\\pi$ es la integral gaussiana — la que la Nota 13 (pág. 11) evaluaba elevando al cuadrado y pasando a polares ($I^2=\\int\\int e^{-(x^2+y^2)}dxdy=2\\pi\\cdot\\frac12=\\pi$): aquí se usa sin re-derivación, porque la nota-herramienta asume a su antecesora.',
        '**El pago inmediato.** Con la recursión: $\\Gamma\\!\\left(\\frac32\\right)=\\frac12\\sqrt\\pi$ y $\\Gamma\\!\\left(\\frac52\\right)=\\frac32\\cdot\\frac{\\sqrt\\pi}2=\\frac{3\\sqrt\\pi}4$ — los valores EXACTOS que las esferas de dimensión impar necesitan: $S_3=\\frac{2\\pi^{3/2}}{\\Gamma\\left(\\frac32\\right)}=4\\pi$ y $V_3=\\frac{\\pi^{3/2}a^3}{\\Gamma\\left(\\frac52\\right)}=\\frac43\\pi a^3$ (Nota 13p, pág. 8). La nota-herramienta existe porque el destino físico la exige.',
      ],
      result: '\\Gamma\\!\\left(\\tfrac12\\right)=\\int_0^\\infty\\frac{e^{-t}}{\\sqrt t}dt=2\\int_0^\\infty e^{-x^2}dx=\\int_{-\\infty}^{+\\infty}e^{-x^2}dx=\\sqrt\\pi',
    },
    {
      id: 'ex13pp-3',
      title: 'El «Prove» del profesor: la escalera de medios enteros, peldaño a peldaño',
      source: 'professor',
      statement:
        'El encargo escrito por el profesor en la pág. 2 — «Prove: $\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\,\\Gamma\\!\\left(\\frac12\\right)$» — y que la pág. 3 desarrolla por iteración de la recursión. Reproduzca esa escalera: aplique $\\Gamma(z+1)=z\\,\\Gamma(z)$ con $z$ semientero una y otra vez, muestre que «el último término tendrá $\\frac{2n-(2n-1)}{2}=\\frac12$» (palabras del apunte), verifique con $n=1,2,3$ y escriba la forma compacta — con la errata de la última línea del original a la vista.',
      solution: [
        '**La escalera.** Con $z+1=\\frac{2n+1}2$ (es decir $z=\\frac{2n-1}2$): $\\Gamma\\!\\left(\\frac{2n+1}2\\right)=\\frac{2n-1}2\\,\\Gamma\\!\\left(\\frac{2n-1}2\\right)$. Repitiendo el paso: $=\\frac{2n-1}2\\cdot\\frac{2n-3}2\\,\\Gamma\\!\\left(\\frac{2n-3}2\\right)=\\cdots$ — cada peldaño multiplica por el impar siguiente hacia abajo y divide por 2.',
        '**El final de la escalera.** Los numeradores bajan por impares $2n-1,\\ 2n-3,\\ \\ldots$ hasta que el último exponente que queda es $\\frac{2n-(2n-1)}2=\\frac12$ — la frase literal de la pág. 3: la escalera TERMINA en $\\Gamma\\!\\left(\\frac12\\right)$, y con ella todo queda en valores ya calculados: \n$$\\Gamma\\!\\left(n+\\tfrac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\,\\Gamma\\!\\left(\\tfrac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\,\\sqrt\\pi$$',
        '**Las verificaciones de los peldaños.** $n=1$: $\\Gamma\\!\\left(\\frac32\\right)=\\frac{1}{2}\\sqrt\\pi$ ✓ (la recursión directa da lo mismo). $n=2$: $\\Gamma\\!\\left(\\frac52\\right)=\\frac{1\\cdot3}{4}\\sqrt\\pi=\\frac{3\\sqrt\\pi}4$ ✓. $n=3$: $\\Gamma\\!\\left(\\frac72\\right)=\\frac{1\\cdot3\\cdot5}{8}\\sqrt\\pi=\\frac{15\\sqrt\\pi}8$ ✓ — los tres peldaños que el conteo de N-esferas usa.',
        '**La forma compacta y su errata.** El producto de impares es el doble factorial, $1\\cdot3\\cdots(2n-1)=\\frac{(2n)!}{2^n\\,n!}$ (emparejar los pares de $(2n)!$ y factorizar el 2 de cada uno), así que la forma compacta estándar es $\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{(2n)!}{2^{2n}\\,n!}\\sqrt\\pi$. La última línea del original escribe $\\frac{(2n)!}{2^{2n}}\\sqrt\\pi$ — LE FALTA el $n!$ (errata de transcripción registrada para re-verificación). Con $n=2$ se expone: el original daría $\\frac{24}{16}\\sqrt\\pi=\\frac32\\sqrt\\pi$, pero la escalera da $\\frac{3\\sqrt\\pi}4$ — el $n!$ del denominador es lo que corrige la cuenta.',
      ],
      result: '\\Gamma\\!\\left(n+\\tfrac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi=\\frac{(2n)!}{2^{2n}\\,n!}\\sqrt\\pi',
    },
  ],

  exercises: [
    {
      id: 'ej13pp-1',
      title: '¿Por qué un físico estadístico necesita Γ (y qué es z)?',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La nota es matemática pura; su razón de ser es física. Explique: (a) ¿por qué el volumen de la N-esfera $V_N=\\frac{\\pi^{N/2}a^N}{\\Gamma\\left(\\frac N2+1\\right)}$ NO puede escribirse solo con factoriales? (b) ¿Qué exige la convergencia de la integral de $\\Gamma(z)$ cerca de $t=0$ y en $t\\to\\infty$ — y qué dominio queda? (c) Los argumentos que el curso necesita ($\\frac N2+1$, $N+1$, $\\frac{3N}2+1$ con $N\\sim10^{23}$): ¿viven cómodos en ese dominio, y cuál es el problema REAL que queda?',
      hint: 'Con N impar, N/2 + 1 es un medio entero; y mira cómo se porta t^{z−1} cerca de 0 y de ∞.',
      solution: [
        '(a) Si $N$ es impar, $\\frac N2+1$ es un MEDIO entero ($\\frac32$, $\\frac52$, …) — y el factorial clásico solo come enteros. $\\Gamma$ es su extensión continua: sin ella no hay forma cerrada del conteo en dimensiones impares, ni de la $\\Phi(E)$ de $N$ partículas (que carga $\\Gamma\\!\\left(\\frac{3N}2+1\\right)$). El físico estadístico la necesita porque sus esferas tienen dimensiones $N$ y $3N$: pares e impares según la paridad de $N$.',
        '(b) Cerca de $t=0$: $e^{-t}\\approx1$ y el integrando se comporta como $t^{z-1}$, integrable en $(0,1)$ solo si $z-1>-1$, es decir $z>0$ — para $z\\le0$ el integrando estalla en el origen y la integral diverge. En $t\\to\\infty$: $e^{-t}$ mata a cualquier potencia, $\\lim_{t\\to\\infty}t^{z-1}e^{-t}=0$ — la convergencia es gratis (el mismo argumento que anula la frontera en la recursión). Dominio de trabajo: $z>0$.',
        '(c) Con $N\\sim10^{23}$, los tres argumentos son enormes y positivos: la EXISTENCIA de $\\Gamma$ jamás está en duda — el problema real es la EVALUACIÓN: $\\Gamma(10^{23}+1)$ es un número con más cifras que átomos hay para escribirlas. Por eso el curso necesitará además la aproximación de Stirling para su logaritmo ($\\ln n!\\approx n\\ln n-n$, pendiente: el profesor la usará en la Nota 15) — la $\\Gamma$ hace existir el conteo; Stirling lo hace calculable.',
      ],
    },
    {
      id: 'ej13pp-2',
      title: 'El encargo «Prove», versión inducción',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El encargo que el profesor deja ESCRITO en la pág. 2 — «Prove: $\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\,\\Gamma\\!\\left(\\frac12\\right)$» — resuelto por inducción sobre $n$: la versión de examen del desarrollo por iteración que la pág. 3 despliega. Escriba el caso base, el paso inductivo completo y el cierre.',
      hint: 'En el paso inductivo conviene escribir n + 1 + 1/2 como (2n+1)/2 + 1/2: Γ(n+3/2) = ((2n+1)/2)·Γ(n+1/2).',
      solution: [
        '**Caso base ($n=1$).** $\\Gamma\\!\\left(\\frac32\\right)=\\frac12\\,\\Gamma\\!\\left(\\frac12\\right)=\\frac{\\sqrt\\pi}2$ — exactamente $\\frac{1}{2^1}\\sqrt\\pi$: la fórmula con su primer factor impar (el 1) y el exponente 1 del 2 ✓.',
        '**Paso inductivo.** Supóngala cierta para $n$. Entonces \n$$\\Gamma\\!\\left(n+1+\\tfrac12\\right)=\\left(n+\\tfrac12\\right)\\Gamma\\!\\left(n+\\tfrac12\\right)=\\frac{2n+1}{2}\\cdot\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi=\\frac{1\\cdot3\\cdots(2n-1)(2n+1)}{2^{n+1}}\\sqrt\\pi$$\n — la fórmula con $n\\to n+1$: se añadió el impar siguiente $(2n+1)$ al producto y un factor 2 al denominador ✓. El paso usa solo la recursión $\\Gamma(z+1)=z\\Gamma(z)$ con $z=n+\\frac12=\\frac{2n+1}2$.',
        '**Cierre y verificación.** Por inducción vale para todo $n\\ge1$: la MISMA escalera de la pág. 3 del apunte, ahora con el andamiaje lógico completo. Verificación extra de los peldaños: $n=2$ da $\\frac{1\\cdot3}{4}\\sqrt\\pi=\\frac{3\\sqrt\\pi}4$ y $n=3$ da $\\frac{1\\cdot3\\cdot5}{8}\\sqrt\\pi=\\frac{15\\sqrt\\pi}8$ — los valores exactos que $S_N$ y $V_N$ usan para dimensiones impares.',
      ],
    },
    {
      id: 'ej13pp-3',
      title: 'Bajar la escalera y medir esferas con ella',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        '(a) Desde $\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$, calcule $\\Gamma\\!\\left(\\frac32\\right)$, $\\Gamma\\!\\left(\\frac52\\right)$ y $\\Gamma\\!\\left(\\frac72\\right)$ (valor numérico incluido). (b) Con ellas verifique, desde las fórmulas generales de la Nota 13p, que $S_3=4\\pi$ y $V_3=\\frac43\\pi a^3$. (c) Calcule el volumen de la esfera de CINCO dimensiones y radio $a$ y compárelo con $V_2$ y $V_3$ a radio unitario: ¿qué le hace la dimensión al volumen?',
      hint: 'V₅ = π^{5/2}a⁵/Γ(7/2); y para comparar, evalúa V₂, V₃ y V₅ con a = 1.',
      solution: [
        '**(a) Los peldaños.** $\\Gamma\\!\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}2\\approx0.886$; $\\Gamma\\!\\left(\\frac52\\right)=\\frac32\\cdot\\frac{\\sqrt\\pi}2=\\frac{3\\sqrt\\pi}4\\approx1.329$; $\\Gamma\\!\\left(\\frac72\\right)=\\frac52\\cdot\\frac{3\\sqrt\\pi}4=\\frac{15\\sqrt\\pi}8\\approx3.323$ — el producto de impares crece: $1$, $1\\cdot3$, $1\\cdot3\\cdot5$.',
        '**(b) Las esferas de toda la vida.** $S_3=\\frac{2\\pi^{3/2}}{\\Gamma\\left(\\frac32\\right)}=\\frac{2\\pi^{3/2}}{\\sqrt\\pi/2}=4\\pi$ ✓; $V_3=\\frac{\\pi^{3/2}a^3}{\\Gamma\\left(\\frac52\\right)}=\\frac{\\pi^{3/2}a^3}{3\\sqrt\\pi/4}=\\frac43\\pi a^3$ ✓ — las fórmulas generales devuelven la geometría aprendida. Ése es el control que el profesor enseña a exigir: si la N-esfera no reproduce la 2-esfera y la 3-esfera, algo está roto.',
        '**(c) La quinta dimensión.** $V_5=\\frac{\\pi^{5/2}a^5}{\\Gamma\\left(\\frac72\\right)}=\\frac{\\pi^{5/2}a^5}{15\\sqrt\\pi/8}=\\frac{8\\pi^2}{15}a^5\\approx5.26\\,a^5$. A radio unitario: $V_2=\\pi\\approx3.14$, $V_3=\\frac43\\pi\\approx4.19$, $V_5\\approx5.26$ — crece un rato… pero $V_{10}\\approx2.55$ y $V_{20}\\approx0.026$: la dimensión se COME el volumen de la esfera unitaria. Por eso el conteo de microestados necesita potencias ENORMES de la energía ($E^{3N/2}$): en dimensiones altísimas el hipervolumen solo engorda si el radio crece muchísimo — y la $\\Gamma$ es lo que mantiene esa aritmética computable.',
      ],
    },
    {
      id: 'ej13pp-4',
      title: 'La Γ que el gas ideal necesita',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El destino físico de la herramienta: las Notas 13p y 15. (a) Escriba el volumen de la esfera de dimensión $d$ y radio $R$ en términos de $\\Gamma$: $V_d(R)=\\frac{\\pi^{d/2}R^d}{\\Gamma\\left(\\frac d2+1\\right)}$. (b) Aplíquela a los $3N$ momentos del gas ideal ($R=\\sqrt{2mE}$) y escriba el $\\omega(E,V,N)$ con el que arranca la Nota 15. (c) Con $N=1$ (una sola partícula, $d=3$): ¿qué $\\Gamma$ semientera aparece y cuánto vale? (d) ¿Por qué la evaluación directa es imposible con $N\\sim10^{23}$ y qué herramienta la sustituirá (pendiente del curso)?',
      hint: 'd = 3N y R = √(2mE); con N = 1 queda d = 3 y Γ(d/2 + 1) = Γ(5/2).',
      solution: [
        '**(a) La fórmula general.** $V_d(R)=\\frac{\\pi^{d/2}R^d}{\\Gamma\\!\\left(\\frac d2+1\\right)}$ — el resultado central de la Nota 13p (pág. 8) con la dimensión llamada $d$: para $d$ par la $\\Gamma$ es un factorial puro; para $d$ impar, un MEDIO entero — exactamente el terreno que esta nota-herramienta prepara.',
        '**(b) El gas ideal.** Con $d=3N$ y $R=\\sqrt{2mE}$: \n$$\\omega(E,V,N)=V^N\\,\\frac{\\pi^{3N/2}\\left(2mE\\right)^{3N/2}}{\\Gamma\\!\\left(\\frac{3N}2+1\\right)}$$\n — la esfera de momentos de la Nota 13 con su constante EXPLÍCITA. Éste es exactamente el punto de arranque del cálculo de la entropía del gas ideal en la Nota 15 (el profesor lo re-deriva comprimido en sus págs. 3–5: el patrón «recap antes del clímax»).',
        '**(c) La partícula sola.** Con $N=1$: $d=3$ y aparece $\\Gamma\\!\\left(\\frac52\\right)=\\frac{3\\sqrt\\pi}4$ — un peldaño directo de la escalera del «Prove». La nota-herramienta existe porque el conteo la exige: cada dimensión impar de esfera es un medio entero de $\\Gamma$.',
        '**(d) El problema de las cifras.** $\\Gamma\\!\\left(\\frac{3N}2+1\\right)$ con $N\\sim10^{23}$ es un número con $\\sim10^{23}$ cifras: ni el producto ni la integral son opción. PERO su LOGARITMO es de tamaño humano — el ancla del curso: $\\ln100!\\approx364$ — y para logaritmos de factoriales existe la aproximación de Stirling, $\\ln n!\\approx n\\ln n-n$. El profesor la usará en la Nota 15 (allí el manuscrito la escribe manipulando $(n-1)\\ln(n-1)-(n-1)$, consistente con $\\Gamma(n)=(n-1)!$) — su demostración NO está en este lote y queda registrada como pendiente, no se rellena en falso.',
      ],
    },
  ],

  applications: [
    'Los **volúmenes de N-esferas** son la calculadora del conteo: $S_N$ y $V_N$ (Nota 13p), el $\\omega(E)$ del gas ideal (Nota 15), el conteo de modos del cuerpo negro (Nota 22) y las $g(\\varepsilon)$ de los gases cuánticos (Notas 25–26) — todos cargan una $\\Gamma$ en el denominador.',
    '**$\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$** es el puente entre la nota-herramienta y la estadística: la misma integral gaussiana que normaliza la campana de la Nota 14p y vive dentro de la distribución de Maxwell de velocidades — una sola constante, tres personajes del curso.',
    'Los **medios enteros** organizan el bloque cuántico de la asignatura: las integrales $\\zeta$ de las Notas 22, 30 y 31 (los $2.612$ y $1.341$ del gas de Bose) se evalúan con $\\Gamma$ semienteras — la escalera del «Prove» es su alfabeto.',
    '**Stirling es la continuación obligada**: con $N\\sim10^{23}$ la $\\Gamma$ no se evalúa, se aproxima en logaritmos — la pieza que el profesor usará en la Nota 15 sin demostrarla (hueco consciente registrado: la demostración queda como complemento, no como contenido dado).',
  ],

  synthesis: [
    '$\\Gamma(z)=\\int_0^\\infty e^{-t}t^{z-1}dt$ con $z>0$ es el **factorial continuo**: la extensión que el conteo de esferas de dimensión impar exige — sin ella no hay forma cerrada de $V_N$ con $N$ impar.',
    'La recursión $\\Gamma(z+1)=z\\,\\Gamma(z)$, demostrada por partes CON el límite explícito ($t^ze^{-t}\\to0$: la exponencial domina a cualquier potencia), es el motor de la nota: mueve por la escalera multiplicando por el argumento de abajo.',
    'Dos anclas bastan para toda la escalera: $\\Gamma(1)=1$ (recuadrado) para los enteros — $\\Gamma(n+1)=n!$, con el corrimiento $\\Gamma(n)=(n-1)!$ siempre a la vista — y $\\Gamma\\!\\left(\\frac12\\right)=\\sqrt\\pi$ para los medios enteros: la gaussiana, integrada formalmente al aparato.',
    'La escalera del «Prove», $\\Gamma\\!\\left(n+\\frac12\\right)=\\frac{1\\cdot3\\cdots(2n-1)}{2^n}\\sqrt\\pi$, termina SIEMPRE en $\\Gamma\\!\\left(\\frac12\\right)$ («el último término tendrá $\\frac12$»); su forma compacta estándar es $\\frac{(2n)!}{2^{2n}n!}\\sqrt\\pi$ — la última línea del original omite el $n!$ (errata registrada).',
    'La herramienta existe por su destino: $\\Gamma\\!\\left(\\frac N2\\right)$ en $S_N$ y $V_N$, $\\Gamma(N+1)$ y $\\Gamma\\!\\left(\\frac{3N}2+1\\right)$ en la $\\Phi(E)$ de $N$ partículas y en el $\\omega$ del gas ideal — y con $N\\sim10^{23}$ solo queda el camino de Stirling (pendiente del curso, no se inventa).',
  ],

  date: 'sept. 2025',
  syllabus: 'U2 · Tema 15 y 17 (nota-herramienta del profesor)',
  provenance:
    'Base: Nota 13pp del profesor (3 págs., cabecera «The Γ (Gamma) function — Sept 2025») — análisis statistical-knowledge/notes/NOTA_13PP.md y transcripción TRANS-L1-N13PP.md. Los tres ejemplos desarrollan la nota página a página (la recursión por partes con el límite explícito, pág. 1; Γ(1/2)=√π con la sustitución t=x² y la cancelación tachada, pág. 2; el encargo «Prove» resuelto por la iteración de la pág. 3), con la errata del n! de la última línea citada y verificada con n=2; el ejercicio ej13pp-2 ES el encargo literal del profesor en su versión por inducción (preparado conforme a DIDACTIC_ORIENTATION.md); los demás ejercicios son complementos propios con la misma notación. Stirling no está en la nota: se marca como pendiente, sin desarrollarla.',
}
