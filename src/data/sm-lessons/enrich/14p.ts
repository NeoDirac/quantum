// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 14p «Mathematical Tools for Distributions and
// Ensembles»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-b.ts, sm-14p) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 14p del
// profesor (14 págs., cabecera «Statistical Mechanics», bloque Sept 2025;
// referencias escritas por él: «McQuarrie ch. 1» y «(Reif ch.1)» para el
// paseo aleatorio), analizada en notes/NOTA_14P.md y transcrita en
// transcripts/TRANS-L1-N14P.md. Los tres ejemplos desarrollan cálculos que
// el propio profesor montó en clase (la media de la tabla heredada con su
// aritmética decimal visible, pág. 2, extendida aquí con la σ que encarga la
// orientación; el truco de derivar respecto a p mostrado dos veces, págs. 11–12;
// la Poisson con su media y sus fotones, págs. 3–4); los ejercicios siguen
// los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md.
// Las erratas registradas (la Poisson llamada «continuous», el rango
// «N ≤ m ≤ N» sin signo, el resbalón de la barra en la pág. 13) se citan
// marcadas. La conexión paseo→difusión NO está en el apunte: va marcada como
// complemento.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_14P: SmLessonEnrichment = {
  objectives: [
    'Manejar el formalismo de promedios $\\bar u=\\sum_j u_jp(u_j)$ y de momentos ($\\overline{f(u)}=\\sum_j f(u_j)p(u_j)$, con $f(u_j)=u_j^m$), reproduciendo el cálculo del profesor sobre la tabla heredada de la Nota 14: $\\overline{\\mathcal E}_T=6.0$.',
    'Derivar y usar la identidad de la varianza $\\sigma^2=\\overline{u^2}-\\bar u^2$ — distinguiendo SIEMPRE la media del cuadrado $\\overline{n_1^2}$ del cuadrado de la media $\\bar n_1^2$ (el resbalón tipográfico del propio apunte, pág. 13).',
    'Verificar la distribución de Poisson $p(m)=\\frac{a^me^{-a}}{m!}$ (normalización $e^{-a}e^a=1$, media $\\bar m=a$ con el desplazamiento $j=m-1$) y aplicarla al conteo de fotones del láser; leer la Gaussiana con su regla de bandas 68.3–95.4–99.7.',
    'Reconocer el binomio y el multinomio con la $\\sum^*$ del profesor (la suma RESTRINGIDA: $N_2=N-N_1$) — y que el coeficiente multinomial ES el $\\Omega=\\frac{N!}{\\prod n_i!}$ de la Nota 14: herramienta y aplicación, la misma combinatoria.',
    'Resolver el paseo aleatorio de Reif: la distribución $W_N(n_1)$, el cambio a posición $P_N(m)$, y los promedios con el truco de derivar respecto a $p$ ($n_1p^{n_1}=p\\frac\\partial{\\partial p}p^{n_1}$): $\\bar n_1=pN$, $\\bar m=N(p-q)$, $\\sigma^2=Npq$.',
    'Cierre conceptual: la anchura relativa cae como $\\frac1{\\sqrt N}\\sqrt{\\frac qp}$ — con $10^{23}$ pasos, $\\sim10^{-11}$ — la matemática que falta tras el «pico agudo» de la Nota 14, y el límite gaussiano $W(n_1)$ con $\\sigma^2=Npq$ que corona la nota.',
  ],

  examples: [
    {
      id: 'ex14p-1',
      title: 'La media de la tabla heredada: Ē_T = 6.0, y su σ',
      source: 'professor',
      statement:
        'El ejemplo con que abre la nota (págs. 1–2): la tabla 4×2 de la Nota 14, ahora con $\\varepsilon_1=1$, $\\varepsilon_2=2$ — energías totales $E_T=4,5,6,7,8$ con probabilidades $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$. (a) Calcule $\\overline{\\mathcal E}_T$ con la aritmética decimal visible del apunte. (b) Calcule el segundo momento $\\overline{E_T^2}$ y la varianza con la identidad $\\sigma^2=\\overline{u^2}-\\bar u^2$. (c) Interprete: ¿qué mide $\\sigma$ para esta distribución y qué anchura relativa tiene?',
      solution: [
        '**(a) La media, con la aritmética a la vista.** \n$$\\overline{\\mathcal E}_T=4\\cdot\\tfrac1{16}+5\\cdot\\tfrac4{16}+6\\cdot\\tfrac6{16}+7\\cdot\\tfrac4{16}+8\\cdot\\tfrac1{16}=0.25+1.25+2.25+1.75+0.50=6.0$$\n — exactamente como lo escribe el profesor (pág. 2). Y la media coincide con el macroestado más probable (III, $E_T=6$): en una distribución simétrica, media y moda se encuentran.',
        '**(b) El segundo momento y la varianza.** $\\overline{E_T^2}=16\\cdot\\frac1{16}+25\\cdot\\frac4{16}+36\\cdot\\frac6{16}+49\\cdot\\frac4{16}+64\\cdot\\frac1{16}=1+6.25+13.5+12.25+4=37$. Con $\\bar u^2=36$: $\\sigma^2=\\overline{u^2}-\\bar u^2=37-36=1$, así que $\\sigma=1$. (La identidad se deriva expandiendo el cuadrado: $\\overline{(u-\\bar u)^2}=\\overline{u^2}-2\\bar u\\,\\bar u+\\bar u^2$ — el término cruzado es $2\\bar u^2$ porque $\\bar u$ ya es un número, no una variable.)',
        '**(c) La lectura.** $\\sigma=1$ dice que las energías totales viven en la banda $6\\pm1$ — exactamente la escala con que los valores posibles se separan entre sí (4,5,6,7,8). La anchura RELATIVA es $\\frac{\\sigma}{\\bar u}=\\frac16\\approx17\\%$: con solo 4 partículas, la distribución está ancha. El contraste que prepara el final de la nota: la misma aritmética con $N\\sim10^{23}$ dará anchuras relativas de $10^{-11}$ — el pico agudo de la pág. 5 de la Nota 14.',
      ],
      result: '\\overline{\\mathcal E}_T=6.0,\\qquad \\overline{E_T^2}=37,\\qquad \\sigma=\\sqrt{37-36}=1',
    },
    {
      id: 'ex14p-2',
      title: 'El truco de derivar: n̄₁ = pN y σ² = Npq',
      source: 'professor',
      statement:
        'La técnica estrella de las págs. 11–12 (el profesor la muestra dos veces): con la distribución del paseo $W_N(n_1)=\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}$, calcule $\\bar n_1$ y $\\overline{(\\Delta n_1)^2}$ usando la identidad $n_1p^{n_1}=p\\frac\\partial{\\partial p}\\left(p^{n_1}\\right)$ — derivar respecto a $p$ hace bajar el exponente, y las sumas con $n_1$ se hacen derivando el binomio $(p+q)^N$ en lugar de sumar término a término. Cierre con la posición media $\\bar m=N(p-q)$.',
      solution: [
        '**Primera pasada: la media.** \n$$\\bar n_1=\\sum_{n_1}n_1W_N(n_1)=p\\frac\\partial{\\partial p}\\sum_{n_1}\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}=p\\frac\\partial{\\partial p}(p+q)^N=pN(p+q)^{N-1}=pN$$\n (recuadrado en el apunte), usando $p+q=1$ (recuadrado también). Los pasos no triviales: intercambiar la derivada con la suma (legítimo en una suma finita) y RECONOCER el binomio — la función generatriz ya estaba sumada de antemano.',
        '**Segunda pasada: el segundo momento.** Como $n_1^2p^{n_1}=\\left(p\\frac d{dp}\\right)^2p^{n_1}$ (derivar dos veces baja dos factores $n_1$): \n$$\\overline{n_1^2}=\\left(p\\frac d{dp}\\right)^2(p+q)^N=p\\frac d{dp}\\left[pN(p+q)^{N-1}\\right]=p\\left[N(p+q)^{N-1}+pN(N-1)(p+q)^{N-2}\\right]$$\n — se deriva la media ya calculada, que es la gracia del método: cada promedio sale del anterior.',
        '**Reorganizar y restar.** Con $p+q=1$: $\\overline{n_1^2}=Np+p^2N(N-1)=Np\\left[1+pN-p\\right]=Npq+(Np)^2$ (reescrito con $1-p=q$). La varianza: $\\overline{(\\Delta n_1)^2}=\\overline{n_1^2}-\\bar n_1^2=Npq+(Np)^2-(Np)^2=Npq$, o sea $\\sigma=(Npq)^{1/2}$. (Ojo a la posición de la barra: $\\overline{n_1^2}$ NO es $\\bar n_1^2$ — el propio apunte resbala en su pág. 13, errata registrada.)',
        '**La posición media y su moraleja.** $\\bar m=\\bar n_1-\\bar n_2=pN-qN=N(p-q)$ — «if $p=q$, $\\bar m=0$»: el caminante simétrico no va a ninguna parte EN PROMEDIO; lo que crece es su dispersión. La fluctuación ABSOLUTA $\\sigma=\\sqrt{Npq}$ crece como $\\sqrt N$ — el dato que el final de la nota convertirá en anchura RELATIVA $\\frac1{\\sqrt N}$.',
      ],
      result: '\\bar n_1=pN,\\qquad \\bar m=N(p-q),\\qquad \\overline{(\\Delta n_1)^2}=Npq,\\qquad \\sigma=(Npq)^{1/2}',
    },
    {
      id: 'ex14p-3',
      title: 'La Poisson y sus fotones: normalización, media y el detector',
      source: 'professor',
      statement:
        'El desarrollo de las págs. 3–4: la distribución $p(m)=\\frac{a^me^{-a}}{m!}$ — ¡DISCRETA, con $m=0,1,2,\\ldots$! (que el apunte la llame «continuous» es una errata reconocida del original) — y su uso físico: los fotones de un láser que impactan un detector en un intervalo dado de tiempo. (a) Verifique la normalización. (b) Demuestre que la media es $\\bar m=a$, con el desplazamiento de índice $j=m-1$. (c) Un detector con una media de $a=3$ fotones por intervalo: ¿con qué probabilidad está en silencio ($m=0$), y con cuánta recibe exactamente 3?',
      solution: [
        '**(a) La normalización.** $\\sum_{m=0}^\\infty\\frac{a^me^{-a}}{m!}=e^{-a}\\sum_{m=0}^\\infty\\frac{a^m}{m!}=e^{-a}e^{a}=1$ — la serie de la exponencial hace todo el trabajo.',
        '**(b) La media.** $\\bar m=\\sum_{m=0}^\\infty m\\,\\frac{a^me^{-a}}{m!}=e^{-a}\\sum_{m=1}^\\infty\\frac{m\\,a^m}{m!}=e^{-a}\\sum_{m=1}^\\infty\\frac{a^m}{(m-1)!}$ (el $m$ del numerador cancela el primer factor del $m!$; el término $m=0$ no aporta porque vale cero). El desplazamiento $j=m-1$: $=a\\,e^{-a}\\sum_{j=0}^\\infty\\frac{a^j}{j!}=a\\,e^{-a}e^a=a$ — la media ES el parámetro de la distribución.',
        '**(c) El detector de fotones.** Con $a=3$: $P(0)=e^{-3}\\approx0.050$ — el detector está en silencio en apenas el 5% de los intervalos. $P(3)=\\frac{3^3e^{-3}}{3!}=\\frac{27\\times0.0498}{6}\\approx0.224$ — el recuento más frecuente vive pegado a la media (con $a$ entero, $m=a-1$ empata). Ésa es la firma de la Poisson: rara vez cero, casi siempre alrededor de $a$ — el modelo natural de todo conteo de eventos independientes a tasa fija.',
      ],
      result: '\\sum_{m=0}^{\\infty}p(m)=1,\\qquad \\bar m=a;\\qquad a=3:\\;P(0)=e^{-3}\\approx5\\%,\\;P(3)\\approx22\\%',
    },
  ],

  exercises: [
    {
      id: 'ej14p-1',
      title: 'La regla 68–95–99.7 y la anchura de la campana',
      source: 'professor',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La campana dibujada en la pág. 5 trae sus bandas: 68.3% central en $\\pm\\sigma$, 95.4% en $\\pm2\\sigma$, 99.7% en $\\pm3\\sigma$ — «the areas contain the probability accumulated between each standard deviation». (a) Explique qué miden esas bandas y cómo se arma el 68.3%. (b) ¿Qué probabilidad hay de caer MÁS ALLÁ de $2\\sigma$ de la media? ¿Y más allá de $3\\sigma$? (c) ¿Por qué «when σ is very small, the curve is very peaked» (palabras del apunte) es exactamente el lenguaje del pico agudo de la Nota 14 (pág. 5) — y qué tiene que ver la frase del profesor «the Gaussian distribution is fundamental for linking microscopic phenomena to macroscopic ones»?',
      hint: 'El 68.3% es el área entre −σ y +σ (34.1+34.1 por simetría); lo de fuera de ±2σ es el complemento del 95.4%.',
      solution: [
        '(a) Las bandas miden la probabilidad acumulada dentro de cada intervalo simétrico alrededor de la media: $\\pm\\sigma$ atrapa el 68.3% (34.1% + 34.1%, por la simetría de la campana), $\\pm2\\sigma$ el 95.4%, $\\pm3\\sigma$ el 99.7%. Son áreas bajo $p(x)$ — la probabilidad de que la variable caiga en esa franja.',
        '(b) Fuera de $\\pm2\\sigma$: $1-0.954\\approx4.6\\%$ — uno de cada veinte. Fuera de $\\pm3\\sigma$: $1-0.997\\approx0.3\\%$ — tres en mil: la frontera de lo sospechoso en física experimental (de ahí el «tres sigmas» del argot).',
        '(c) La anchura la controla $\\sigma$ («the value of the variance controls the width»): con poca $\\sigma$, la misma área total (1) se concentra en una franja estrecha — campana picuda. Es el mismo lenguaje del pico agudo de la Nota 14: allí el pico se enunció cualitativamente; aquí la Gaussiana es su forma universal y $\\sigma$ su mando de nitidez. Y el enlace micro→macro del que habla el profesor pasa por ahí: cuando muchas causas independientes se suman (velocidades, fluctuaciones), el resultado es esta campana — «appears in the distribution of velocities, or Maxwell distribution», como dice el propio apunte.',
      ],
    },
    {
      id: 'ej14p-2',
      title: 'Del paseo a la posición: construir P_N(m)',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El desarrollo de las págs. 8–10: una partícula da $N$ pasos de longitud $\\ell$, a la derecha con probabilidad $p$ y a la izquierda con $q$ (con $p+q=1$, recuadrado), sin memoria. (a) Escriba la probabilidad de UNA secuencia concreta con $n_1$ pasos a la derecha y $n_2$ a la izquierda, y el número de secuencias distintas con esas cuentas. (b) Arme $W_N(n_1)$ y pásela a la variable de posición $m=n_1-n_2=2n_1-N$ (con $x=m\\ell$) — la fórmula $P_N(m)$ RECUADRADA del apunte. (c) Verifique la normalización con el binomio y escriba el rango de $m$ (con la errata del apunte a la vista).',
      hint: 'Una secuencia vale p^{n₁}q^{n₂}; hay N!/(n₁!n₂!) secuencias; y la suma de todos los W_N(n₁) es el desarrollo de (p+q)^N.',
      solution: [
        '**(a) Secuencia y multiplicidad.** Cada paso es independiente de la historia: una secuencia concreta vale $p^{n_1}q^{n_2}$ — el producto de las probabilidades de cada paso, en el orden que sea. Las secuencias distintas con las mismas cuentas: $\\frac{N!}{n_1!\\,n_2!}$ — las permutaciones de la secuencia que las cuentas no distinguen.',
        '**(b) La distribución, en pasos y en posición.** $W_N(n_1)=\\frac{N!}{n_1!\\,n_2!}p^{n_1}q^{n_2}=\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}$. Con $m=2n_1-N$ salen $n_1=\\frac{N+m}2$ y $n_2=\\frac{N-m}2$, así que (recuadrada, pág. 10): \n$$P_N(m)=\\frac{N!}{\\left[\\frac{N+m}2\\right]!\\left[\\frac{N-m}2\\right]!}p^{\\frac{N+m}2}q^{\\frac{N-m}2}$$\n — el comentario del profesor: la probabilidad de $n_1$ pasos a la derecha determina la posición $m=x/\\ell$ en que se encontrará la partícula.',
        '**(c) Normalización y rango.** $\\sum_{n_1}W_N(n_1)=\\sum_{n_1}\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}=(p+q)^N=1$ — la distribución nació normalizada por el propio teorema del binomio, sin ninguna suma extra. El rango de $m$: $-N\\le m\\le N$ (el apunte lo escribe «$N\\le m\\le N$» — errata de signo registrada), y $m$ avanza de 2 en 2 (la paridad de $m=2n_1-N$ es la de $N$): las posiciones intermedias no existen.',
      ],
    },
    {
      id: 'ej14p-3',
      title: 'El paseo N = 4 simétrico: la tabla 4×2 disfrazada',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Un paseo aleatorio de $N=4$ pasos con $p=q=\\frac12$. (a) Calcule $W_4(n_1)$ para $n_1=0,1,2,3,4$ y compare con las probabilidades de la tabla de la Nota 14. (b) Calcule $\\bar m$, $\\sigma^2$ y la anchura relativa $\\sigma/\\bar n_1$. (c) Repita la anchura relativa para $N=100$ y comente la tendencia: ¿qué le pasa a la campana cuando $N$ crece? (d) ¿Por qué NO es coincidencia que la σ del paseo valga lo mismo que la σ de la tabla de energías (ejemplo ex14p-1)?',
      hint: 'W_4(n₁) = 4!/(n₁!(4−n₁)!)·(1/2)⁴; y con p = q = 1/2 queda σ = √(N/4).',
      solution: [
        '**(a) La distribución.** $W_4(n_1)=\\frac{4!}{n_1!(4-n_1)!}\\left(\\frac12\\right)^4$ da $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$ — EXACTAMENTE las probabilidades de los macroestados I–V de la tabla 4×2 de la Nota 14: la tabla del profesor es un paseo aleatorio simétrico de 4 pasos (cada partícula «elige» su nivel como el caminante elige su lado). El coeficiente del binomio y el $\\Omega=\\frac{N!}{\\prod n_i!}$ son la misma combinatoria — el vínculo que el propio apunte explicita en sus págs. 6–7.',
        '**(b) Media, varianza y anchura.** $\\bar m=N(p-q)=0$ — el caminante simétrico no avanza en promedio; $\\sigma^2=Npq=4\\cdot\\frac14=1$, así que $\\sigma=1$; la anchura relativa $\\frac{\\sigma}{\\bar n_1}=\\frac{1}{\\sqrt4}=\\frac12$ — con 4 pasos, la fluctuación es la mitad de la media: una distribución ANCHA.',
        '**(c) La tendencia.** Con $N=100$: $\\sigma=\\sqrt{100/4}=5$ y $\\frac{\\sigma}{\\bar n_1}=\\frac{5}{50}=\\frac1{10}$. La fluctuación absoluta CRECE ($1\\to5$) pero la relativa CAE ($\\frac12\\to\\frac1{10}$): la campana se estrecha en términos relativos — y con $N\\sim10^{23}$ será una aguja de $\\sim10^{-11}$. Ésa es la matemática que faltaba tras el «pico agudo» de la pág. 5 de la Nota 14.',
        '**(d) La σ compartida.** No es coincidencia: la energía total de la tabla se escribe $E_T=4+n_2$ con $n_2$ = número de partículas en el nivel 2, y $n_2$ sigue el mismo binomio $\\text{Bin}\\left(4,\\frac12\\right)$ que los pasos del caminante — ambas distribuciones son EL MISMO binomio, así que comparten media y varianza. Tabla y paseo son un solo objeto contado dos veces.',
      ],
    },
    {
      id: 'ej14p-4',
      title: 'El 1/√N: la demostración cuantitativa del pico agudo',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El resultado conceptual de la nota (pág. 13): la anchura relativa de la distribución del paseo cae como $1/\\sqrt N$. (a) Demuéstrelo desde $\\bar n_1=pN$ y $\\sigma=\\sqrt{Npq}$: escriba $\\frac{\\sigma}{\\bar n_1}$ y especialice a $p=q=\\frac12$. (b) Evalúe para $N=10^2$, $N=10^6$ y $N=10^{23}$. (c) Explique cómo esto CONVIERTE el recuadro de la pág. 5 de la Nota 14 («The maximum macrostate corresponds to the equilibrium state») en un enunciado cuantitativo: ¿por qué los macroestados vecinos dejan de competir? (d) Conecte hacia adelante: la equivalencia de ensembles que anuncia la Nota 16 y las fluctuaciones $\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$ del problema 17-38 de McQuarrie (material 18a).',
      hint: 'σ/n̄₁ = √(Npq)/Np — simplifica la N del radical contra la del denominador; y con 10²³, 1/√N ≈ 3×10⁻¹².',
      solution: [
        '**(a) La cuenta.** $\\frac{\\sigma}{\\bar n_1}=\\frac{\\sqrt{Npq}}{Np}=\\sqrt{\\frac qp}\\cdot\\frac{\\sqrt N}{N}=\\sqrt{\\frac qp}\\,\\frac1{\\sqrt N}$ — la $N$ del radical pierde contra la $N$ lineal del denominador. Con $p=q=\\frac12$ el factor $\\sqrt{\\frac qp}=1$ y queda exactamente $\\frac1{\\sqrt N}$ (lo que el apunte escribe con su notación $\\frac{\\Delta^*n_1}{\\bar n_1}$).',
        '**(b) Las escalas.** $N=10^2$: $10^{-1}$. $N=10^6$: $10^{-3}$. $N=10^{23}$: $\\frac1{\\sqrt{10^{23}}}\\approx3\\times10^{-12}$ — una parte en cien mil millones: el promedio deja de fluctuar en toda escala medible.',
        '**(c) El teorema del pico.** Las cuentas se concentran alrededor de $\\bar n_1$ con anchura $\\sigma$; una anchura relativa de $10^{-11}$ significa que un macroestado que se desvíe de la media en apenas un 0.01% ya está a millones de $\\sigma$ de distancia — su probabilidad frente al máximo es $e^{-\\text{millones}}$: no compite. El equilibrio ES el macroestado máximo no por filosofía sino porque $N^{-1/2}\\to0$: la frase recuadrada de la pág. 5 de la Nota 14 queda convertida en un enunciado cuantitativo.',
        '**(d) Hacia adelante.** La misma ley $N^{-1/2}$ gobierna las fluctuaciones de energía del ensemble canónico ($\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$, problema 17-38 de McQuarrie en el material 18a): por eso fijar $E$ (microcanónico) y fijar $T$ (canónico) describen el mismo sistema macroscópico — la equivalencia de ensembles que la Nota 16 enuncia al abrir. Toda la maquinaria de promedios del curso descansa en que $\\frac1{\\sqrt N}$ es invisible.',
      ],
    },
  ],

  applications: [
    'El **conteo de fotones** del apunte es el lenguaje del laboratorio óptico: detectores de láser, ruido de disparo y espectroscopía de molécula única viven en una Poisson de media $a$ — el silencio $P(0)=e^{-a}$ y el recuento típico $P(a)$ son sus números de diseño.',
    'La **campana de la pág. 5** es la misma que la distribución de velocidades de Maxwell que el curso tendrá adelante: «the Gaussian distribution is fundamental for linking microscopic phenomena to macroscopic ones» — la frase-motivación literal del bloque 14.',
    'El paseo aleatorio es el **movimiento browniano en miniatura**: con $p=q=\\frac12$ el desplazamiento cuadrático medio crece LINEAL con los pasos, $\\langle m^2\\rangle=N$ (o sea $\\langle x^2\\rangle=\\ell^2N$) — la firma de la difusión ($\\langle x^2\\rangle=2Dt$ de Einstein). El apunte no hace la conexión (laguna registrada): queda marcada como complemento didáctico, no como contenido del profesor.',
    'La **anchura relativa $1/\\sqrt N$** es el fundamento de la equivalencia de ensembles (Nota 16) y de las fluctuaciones del canónico ($\\sigma_E/\\langle E\\rangle\\sim N^{-1/2}$, McQuarrie 17-38 en el material 18a): por eso los promedios del ensemble son exactamente lo que se mide.',
  ],

  synthesis: [
    'El formalismo de promedios: $\\bar u=\\sum_j u_jp(u_j)$ y $\\overline{f(u)}=\\sum_j f(u_j)p(u_j)$ — los momentos con $f(u_j)=u_j^m$; la tabla heredada de la Nota 14 da $\\overline{\\mathcal E}_T=6.0$ con la aritmética decimal visible.',
    'La varianza: $\\sigma^2=\\overline{u^2}-\\bar u^2$ con $\\sigma=\\sqrt{\\overline{u^2}-\\bar u^2}$ — la posición de la barra lo decide todo ($\\overline{n_1^2}$ no es $\\bar n_1^2$; el propio apunte resbala en su pág. 13).',
    'Las tres distribuciones de trabajo: **Poisson** (discreta; media $a$; fotones del láser), **Gaussiana** (bandas 68.3/95.4/99.7; «σ controla la anchura»; el enlace micro→macro) y **binomio/multinomio** (la $\\sum^*$ del profesor marca la suma restringida; el coeficiente ES el $\\Omega$ de la Nota 14).',
    'El paseo aleatorio de Reif: $W_N(n_1)=\\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}$, normalizada por el propio binomio; en posición, $P_N(m)$ con $m=2n_1-N$ y $-N\\le m\\le N$ (con la paridad de $N$).',
    'El truco de derivar respecto a $p$ calcula todo sin sumar: $\\bar n_1=pN$ (recuadrado), $\\bar m=N(p-q)$ y $\\sigma^2=Npq$ — la técnica de examen de la nota, mostrada dos veces.',
    'El cierre conceptual: $\\frac{\\sigma}{\\bar n_1}=\\sqrt{\\frac qp}\\frac1{\\sqrt N}$ — con $10^{23}$ pasos, $\\sim10^{-11}$: por eso el macroestado máximo domina (Nota 14) y los ensembles coincidirán (Nota 16); y para $N$ grande el paseo se vuelve Gaussiano con $\\sigma^2=Npq$ (pág. 14): la campana universal.',
  ],

  date: 'sept. 2025',
  syllabus: 'U2 · Tema 16 (nota-herramienta del profesor)',
  provenance:
    'Base: Nota 14p del profesor (14 págs., cabecera «Statistical Mechanics», bloque Sept 2025; referencias escritas por él: McQuarrie ch. 1 y Reif ch. 1) — análisis statistical-knowledge/notes/NOTA_14P.md y transcripción TRANS-L1-N14P.md. Los tres ejemplos desarrollan cálculos del propio apunte (la media $\\overline{\\mathcal E}_T=6.0$ con su aritmética decimal, pág. 2, extendida con la σ que encarga la sección F; el truco de derivar respecto a p de las págs. 11–12; la Poisson con su media y sus fotones, págs. 3–4 — los números a=3 del detector son evaluación propia de esa física); los ejercicios son complementos propios conforme a DIDACTIC_ORIENTATION.md, y el puente paseo→difusión va marcado como complemento (no es contenido del apunte). Erratas citadas: la Poisson llamada «continuous», el rango «N ≤ m ≤ N» sin signo y el resbalón de la barra en la pág. 13.',
}
