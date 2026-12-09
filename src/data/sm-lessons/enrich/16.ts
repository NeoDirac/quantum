// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 16 «The Concept of an Ensemble»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-c.ts, sm-16) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 16 del
// profesor (clase del 2-4-2025, 7 págs.), analizada en notes/NOTA_16.md y
// transcrita en transcripts/TRANS-L1-N16.md. Los ejemplos 1 y 2 desarrollan
// los dos ejercicios que el propio profesor dejó arrancados en el pizarrón
// (la maximización comprimida en dos líneas de la pág. 6 y el contraste de
// máximos con la tabla «ε₁ε₂/22, P=6» de la pág. 5, recuperada de la Nota
// 14); el ejemplo 3 y los cuatro ejercicios son complementos propios conforme
// a las lagunas 5–6 y los «ejercicios representativos a preparar» de
// DIDACTIC_ORIENTATION.md — nada se inventa fuera de esa fuente.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_16: SmLessonEnrichment = {
  objectives: [
    'Definir el ensemble como colección «mental o virtual» de $A$ réplicas y usarlo como contabilidad: el ejemplo en tinta roja de la pág. 1 (sistema aislado $V,N,E$ → ensemble con $AV$, $AN$, $AE$) y el histograma de ocupaciones que lo convierte en distribución.',
    'Distinguir los dos primeros ensembles por lo que el entorno sostiene fijo: microcanónico ($N,V,E$; equiprobabilidad sobre los $\\Omega(E)$ estados) frente a canónico ($N,V,T$; tabla de ocupaciones con las DOS restricciones $\\sum_i a_i=A$ y $\\sum_i a_iU_i=U$), reconociendo que el ensemble canónico COMPLETO es un sistema aislado.',
    'Justificar el número de configuraciones $W(\\vec a)=A!/\\prod_i a_i!$ — la multinomial de la Nota 14 reciclada sobre réplicas — y la lectura de la fracción $a_i/A$ como probabilidad $P_i$ en el límite $A\\to\\infty$.',
    'Reproducir la maximización de la pág. 6 paso a paso: Stirling sobre $\\ln W$, funcional de Lagrange con un multiplicador por restricción, el recuadro $a_j^{\\,*}=e^{-(\\alpha+1)}e^{-\\beta U_j}$ y la normalización que produce $P_j=e^{-\\beta U_j}/\\sum_j e^{-\\beta U_j}$.',
    'Contrastar los dos máximos de la pág. 5: sin restricción de energía el máximo es el uniforme; con ella nace la exponencial — y entender que esa restricción es LA diferencia física entre los dos ensembles.',
    'Aplicar las conexiones de la pág. 7 ($U=kT^2(\\partial\\ln Q/\\partial T)_{N,V}$, $P=kT(\\partial\\ln Q/\\partial V)_{N,T}$, $S=k\\ln Q+kT(\\partial\\ln Q/\\partial T)_{N,V}$) y cerrar el círculo que la clase deja abierto: $\\beta=1/kT$ vía $\\left(\\partial S/\\partial U\\right)_{V,N}=1/T$.',
  ],

  examples: [
    {
      id: 'ex16-1',
      title: 'La maximización de la pág. 6, desplegada: de W(a) a la distribución de Boltzmann',
      source: 'professor',
      statement:
        'El desarrollo central de la clase (págs. 5–6): el pico de $W(\\vec a)$ permite escribir $P_j=a_j^{\\,*}/A$, y la distribución más probable se obtiene maximizando $\\ln W(\\vec a)$ sujeta a las dos restricciones canónicas $\\sum_i a_i=A$ y $\\sum_i a_iU_i=U$. Despliegue el cálculo que el apunte comprime en dos líneas («This yields, using Stirling’s approximation»): qué se deriva, con respecto a qué, y qué produce cada paso.',
      solution: [
        '**Qué se maximiza y por qué basta el máximo.** El punto de partida es la fórmula exacta de la pág. 5, $P_i=\\frac1A\\,\\frac{\\sum_{\\tilde a}W(\\tilde a)\\,a_i(\\tilde a)}{\\sum_{\\tilde a}W(\\tilde a)}$, donde la suma corre sobre todas las distribuciones $\\tilde a$ compatibles con las dos restricciones. La lección del pico agudo de la Nota 14 es que $W$ está concentrada en torno a $\\vec a^{\\,*}$: al promediar, la contribución del máximo aplasta a las demás y queda $P_j=\\frac1A\\,\\frac{W(\\vec a^{\\,*})\\,a_j^{\\,*}}{W(\\vec a^{\\,*})}=a_j^{\\,*}/A$. Hallar la distribución de Boltzmann es, literalmente, hallar el máximo de $W$ — y conviene maximizar $\\ln W$ (el logaritmo es monótono) porque vuelve tratable el producto de factoriales.',
        '**Stirling convierte el producto en suma.** Con $W(\\vec a)=A!/\\prod_i a_i!$, el logaritmo da $\\ln W=\\ln A!-\\sum_i\\ln a_i!$. La aproximación de Stirling ($\\ln n!\\approx n\\ln n-n$) produce $\\ln W\\approx A\\ln A-A-\\sum_i(a_i\\ln a_i-a_i)$; los términos lineales se cancelan entre sí porque $-A+\\sum_i a_i=0$ (justo la primera restricción), de modo que\n$$\\ln W\\approx A\\ln A-\\sum_i a_i\\ln a_i$$\nEl término $A\\ln A$ es constante — no depende de las $a_i$ — y por eso no entrará en la derivada.',
        '**El funcional de Lagrange: un multiplicador por restricción.** Se pide el extremo de $\\ln W$ sujeto a las DOS restricciones. El método (el mismo de la Nota 14, págs. 9–10) incorpora cada restricción con su propio multiplicador:\n$$\\frac{\\partial}{\\partial a_j}\\left\\{\\ln W(\\vec a)-\\alpha\\sum_i a_i-\\beta\\sum_k a_kU_k\\right\\}=0\\qquad j=1,\\ldots,l$$\nLa derivada se toma respecto a CADA $a_j$ por separado: son $l$ ecuaciones (una por estado), más las dos restricciones, para las $l$ incógnitas $a_j$ y los dos multiplicadores.',
        '**La derivada, término a término.** Del término $-a_j\\ln a_j$ (el único lugar donde aparece $a_j$ en la suma de Stirling) sale $-(\\ln a_j+1)$, por la regla del producto al derivar $a_j\\ln a_j$. De $-\\alpha\\sum_i a_i$ sale $-\\alpha$. De $-\\beta\\sum_k a_kU_k$ sale $-\\beta U_j$ — aquí $U_j$ es la energía del estado $j$, que no depende de $a_j$ y por eso sale intacta. El resultado: $-\\ln a_j^{\\,*}-\\alpha-1-\\beta U_j=0$, la línea que el apunte escribe inmediatamente después de «This yields (using Stirling’s approximation)».',
        '**El recuadro de la pág. 6.** Despejando: $\\ln a_j^{\\,*}=-(\\alpha+1)-\\beta U_j$, es decir\n$$a_j^{\\,*}=e^{-(\\alpha+1)}\\,e^{-\\beta U_j}$$\nEl apunte absorbe el «+1» que aporta Stirling definiendo $\\alpha\'=\\alpha+1$ y escribe el recuadro $a_j^{\\,*}=e^{-\\alpha\'}e^{-\\beta U_j}$: la ocupación más probable decae exponencialmente con la energía del estado.',
        '**La normalización produce $P_j$ y anuncia $Q$.** Sumando sobre estados: $\\sum_j a_j^{\\,*}=e^{-\\alpha\'}\\sum_j e^{-\\beta U_j}=A$, de donde $e^{\\alpha\'}=\\frac1A\\sum_j e^{-\\beta U_j}$. Sustituyendo en $P_j=a_j^{\\,*}/A$:\n$$P_j=\\frac{e^{-\\alpha\'}}{A}\\,e^{-\\beta U_j}=\\frac{e^{-\\beta U_j}}{\\sum_j e^{-\\beta U_j}}$$\n— la distribución canónica de Boltzmann. El denominador es exactamente la suma que la pág. 7 bautiza como $Q(N,V,T)$: la distribución y su norma nacen juntas.',
      ],
      result: 'a_j^{\\,*}=e^{-(\\alpha+1)}\\,e^{-\\beta U_j}\\quad\\Rightarrow\\quad P_j=\\frac{e^{-\\beta U_j}}{\\sum_j e^{-\\beta U_j}}',
    },
    {
      id: 'ex16-2',
      title: 'El contraste de máximos: «ε₁ε₂/22» con P = 6, y el uniforme del microcanónico',
      source: 'professor',
      statement:
        'La pág. 5 recupera en una línea el ejemplo de la Nota 14: la tabla $\\frac{\\varepsilon_1\\ \\ \\varepsilon_2}{2\\ \\ 2}$ (energías arriba, ocupaciones abajo) con $P=6$ — cuatro réplicas en dos estados, ocupación $(2,2)$. (a) Enumere TODAS las distribuciones $\\vec a=(a_1,a_2)$ con $\\sum_i a_i=4$ y calcule su $W(\\vec a)$. (b) Verifique que el máximo ocurre en $a_1=a_2=2$ con $W=6$ — «In the microcanonical ensemble the maximum occurs when $a_1=a_2=\\cdots$». (c) Demuestre con Lagrange (un solo multiplicador) que sin restricción de energía el máximo SIEMPRE es el uniforme, y diga qué cambia al añadir $\\sum_i a_iU_i=U$.',
      solution: [
        '**(a) La enumeración completa.** Las distribuciones posibles son $(4,0)$, $(3,1)$, $(2,2)$, $(1,3)$ y $(0,4)$, con $W(\\vec a)=\\frac{4!}{a_1!\\,a_2!}$:\n$$W(4,0)=1\\qquad W(3,1)=4\\qquad W(2,2)=6\\qquad W(1,3)=4\\qquad W(0,4)=1$$\n(por ejemplo $W(3,1)=\\frac{4\\cdot3\\cdot2\\cdot1}{3!\\cdot1!}=4$: las cuatro posiciones en que puede estar la réplica «distinta»). Control de sanidad: $1+4+6+4+1=16=2^4$, el número de maneras de repartir 4 réplicas etiquetadas en 2 estados — la multinomial no pierde nada.',
        '**(b) El máximo es el uniforme.** El mayor $W$ es el de $(2,2)$: $W(2,2)=\\frac{4!}{2!\\,2!}=6$ — el «P = 6» del apunte. Sin restricción de energía, los dos estados son intercambiables y el conteo favorece el reparto parejo: ninguna distribución asimétrica puede ganarle a su espejo, y la multinomial es máxima cuando las cajas se llenan por igual — la misma lección de la tabla de la Nota 14, ahora leída sobre réplicas.',
        '**(c) Lagrange con un multiplicador.** Con SOLO la restricción $\\sum_i a_i=A$, el funcional es $\\frac{\\partial}{\\partial a_j}\\left\\{\\ln W-\\alpha\\sum_i a_i\\right\\}=0$; repitiendo el paso 4 del ejemplo anterior, pero sin el término de energía: $-\\ln a_j^{\\,*}-\\alpha-1=0$, es decir $a_j^{\\,*}=e^{-(\\alpha+1)}$ — un número IGUAL para todos los $j$. Normalizando sobre $l$ estados: $a_j^{\\,*}=A/l$, la distribución uniforme. Sin restricción de energía no hay nada que distinga un estado de otro, y el máximo de $W$ lo respeta.',
        '**Qué cambia en el canónico.** Al añadir $\\sum_i a_iU_i=U$ entra el segundo multiplicador y con él el término $-\\beta U_j$ de la condición de extremo: las ocupaciones dejan de ser iguales y decaen con la energía del propio estado, $a_j^{\\,*}=e^{-\\alpha\'}e^{-\\beta U_j}$ (el recuadro de la pág. 6). LA restricción de energía es la que rompe la simetría y fabrica el factor de Boltzmann: esa es la lectura física del contraste de la pág. 5.',
      ],
      result: 'W(2,2)=\\frac{4!}{2!\\,2!}=6=\\max\\qquad a_j^{\\,*}=e^{-(\\alpha+1)}=\\frac{A}{l}\\ \\ (\\text{uniforme})',
    },
    {
      id: 'ex16-3',
      title: 'El puente formal: por qué U = kT² ∂lnQ/∂T (las recetas de la pág. 7)',
      source: 'complement',
      statement:
        'Las cuatro conexiones de la pág. 7 llegan sin derivación en el apunte (la laguna registrada de esta nota). Desarrolle el puente para la energía: parta de $\\bar U=\\sum_jU_je^{-\\beta U_j}/\\sum_je^{-\\beta U_j}$ — la expresión estadística que el propio apunte escribe antes de definir $Q$ — y muestre que equivale a las dos formas de la receta, $U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$ (las ecs. 17.20 y 17.21 del McQuarrie, Nota 18a). Cierre indicando de dónde sale, por la misma vía, la receta de la presión.',
      solution: [
        '**El mecanismo: derivar el exponente baja la energía.** Con $Q=\\sum_j e^{-\\beta U_j}$, derivar respecto a $\\beta$ produce $\\frac{\\partial Q}{\\partial\\beta}=\\sum_j(-U_j)e^{-\\beta U_j}$: cada término suelta SU energía. Dividiendo por $Q$ queda el promedio pesado, $-\\frac1Q\\frac{\\partial Q}{\\partial\\beta}=\\frac{\\sum_jU_j e^{-\\beta U_j}}{Q}=\\bar U$. Como $\\frac{\\partial\\ln Q}{\\partial\\beta}=\\frac1Q\\frac{\\partial Q}{\\partial\\beta}$, se obtiene $\\bar U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}$ — la forma en $\\beta$, la natural del formalismo, donde todo entra como $e^{-\\beta U_j}$.',
        '**El cambio de variable $\\beta\\to T$.** Con la identificación $\\beta=1/kT$ de la pág. 7: $T=\\frac{1}{k\\beta}$ y $\\frac{dT}{d\\beta}=-\\frac{1}{k\\beta^2}=-kT^2$ (usando que $\\frac1{k\\beta^2}=kT^2$, de $\\beta^2=\\frac1{k^2T^2}$). La regla de la cadena da $\\frac{\\partial\\ln Q}{\\partial\\beta}=\\frac{dT}{d\\beta}\\,\\frac{\\partial\\ln Q}{\\partial T}=-kT^2\\frac{\\partial\\ln Q}{\\partial T}$, y sustituyendo: $\\bar U=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$ — la forma en $T$, la que habla el idioma de la termodinámica.',
        '**La receta de la presión, por la misma vía.** Si los niveles dependen del volumen, $U_j=U_j(N,V)$, derivar $Q$ respecto a $V$ baja la fuerza generalizada $-\\left(\\frac{\\partial U_j}{\\partial V}\\right)_N$ término a término, y el promedio pesado de esa fuerza es la presión: $P=kT\\left(\\frac{\\partial\\ln Q}{\\partial V}\\right)_{N,T}$. Toda la pág. 7 es el mismo gesto — derivar $\\ln Q$ respecto a la variable que toca y multiplicar por el prefactor que arregla las unidades ($kT^2$, $kT$) — desplegado con la maquinaria completa en la Nota 18a (§17-5).',
      ],
      result: '\\bar U=-\\left(\\frac{\\partial\\ln Q}{\\partial\\beta}\\right)_{N,V}=kT^2\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}',
    },
  ],

  exercises: [
    {
      id: 'ej16-1',
      title: 'Qué sostiene fijo cada ensemble (y quién está aislado)',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        '«In a canonical ensemble, the systems are not isolated but are at a fixed temperature» (pág. 2). (a) Diga qué variables mantiene fijas el entorno en el ensemble microcanónico y en el canónico, y qué fluctúa en cada réplica de cada uno. (b) Explique la frase de la pág. 4 «The entire canonical ensemble is an isolated system with fixed energy U»: ¿cómo puede estar aislado el conjunto si ninguna réplica lo está? (c) ¿Por qué en el canónico «the $a_i$’s need not be all equal in the most probable distribution»?',
      hint: 'Cada restricción de la tabla de ocupaciones es un total conservado de ALGO; pregúntese de quién.',
      solution: [
        '**(a) Qué está fijo y qué fluctúa.** Microcanónico: $N,V,E$ fijos (sistema aislado); la réplica no fluctúa en energía — vive clavada en la superficie de energía y recorre sus $\\Omega(E)$ estados con igual probabilidad. Canónico: $N,V,T$ fijos (contacto térmico con un reservorio a $T$); la energía de CADA réplica fluctúa — puede estar en cualquier $U_j$ con probabilidad $P_j$ — y solo el promedio queda fijado por la temperatura.',
        '**(b) El conjunto es el aislado.** Las restricciones $\\sum_i a_i=A$ y $\\sum_i a_iU_i=U$ son totales del ENSEMBLE: toda réplica está en algún estado (la primera) y la energía del conjunto entero es $U$ (la segunda). Cada réplica intercambia energía con las demás, pero el conjunto no la intercambia con nada exterior: el ensemble canónico completo ES un sistema aislado — un microcanónico mayor — y de ahí hereda sus dos restricciones.',
        '**(c) Dos restricciones rompen la simetría.** En el microcanónico, el máximo de $W$ con solo $\\sum_i a_i=A$ es el uniforme (el ejemplo «$2\\ \\ 2$, $P=6$» de la pág. 5): estados equivalentes, ocupaciones iguales. En el canónico, la segunda restricción $\\sum_i a_iU_i=U$ penaliza las ocupaciones de los estados energéticos: el máximo debe repartir parejo el número de réplicas PERO concentrarlo abajo en energía — y la conciliación de ambas exigencias es la exponencial $a_j^{\\,*}\\propto e^{-\\beta U_j}$, no el uniforme. Por eso, cuando $N\\to\\infty$ y las fluctuaciones de energía se vuelven invisibles, las dos descripciones coinciden: la equivalencia de ensembles enunciada en la pág. 2.',
      ],
    },
    {
      id: 'ej16-2',
      title: 'El círculo pendiente: cerrar β = 1/kT con la primera ley',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El apunte escribe $\\left(\\frac{\\partial S}{\\partial U}\\right)_{V,N}=\\frac1T$ en la pág. 3 y usa $\\beta=1/kT$ en la pág. 7 — sin conectarlas. (a) Acepte que el ensemble completo (que es un sistema aislado) tiene entropía $S=k\\ln W(\\vec a^{\\,*})$ y muestre que, al variar la energía total $U$ que reparten las réplicas a $V,N$ constantes, $dS=k\\beta\\,dU$. (b) Compare con la primera ley y concluya $\\beta=1/kT$. (c) Verifique además que la entropía de Gibbs citada en la pág. 2, $S=-k\\sum_i p_i\\log p_i$, evaluada en la distribución uniforme del microcanónico reduce a $S=k\\ln\\Omega$. (d) Diga por qué microcanónico y canónico «have different entropies» y qué es lo que las vuelve equivalentes.',
      hint: 'En el máximo vale −(ln a_j* + 1) = α + βU_j; deriva ln W = −Σ(ln a_j* + 1)da_j y usa que Σda_j = 0.',
      solution: [
        '**(a) La entropía del conjunto y su variación.** El ensemble entero es un sistema aislado cuya configuración dominante tiene $W(\\vec a^{\\,*})$ realizaciones: $S=k\\ln W(\\vec a^{\\,*})$ (la definición $S=k\\ln\\Omega$ de la Nota 13, con el número de estados de la macrostate dominante). Cambiar $U$ redistribuye las réplicas: con Stirling, $d\\ln W=-\\sum_j(\\ln a_j^{\\,*}+1)\\,da_j$. En el máximo, la condición de extremo de la maximización de esta clase da $-(\\ln a_j^{\\,*}+1)=\\alpha+\\beta U_j$, de modo que\n$$d\\ln W=\\sum_j(\\alpha+\\beta U_j)\\,da_j=\\alpha\\sum_jda_j+\\beta\\sum_jU_j\\,da_j=\\beta\\,dU$$\n— el primer término muere contra la restricción $\\sum_j da_j=0$ (el número de réplicas no cambia) y el segundo es, por definición, el cambio de la energía total. Por tanto $dS=k\\beta\\,dU$ a $V,N$ constantes.',
        '**(b) La comparación con la primera ley.** La pág. 3 ya escribió el despeje de la primera ley: $dS=\\frac{dU}T-\\frac pT dV+\\frac\\mu T dN$; a $V,N$ constantes, $dS=\\frac{dU}T$. Igualando con (a): $k\\beta=\\frac1T$, es decir $\\beta=\\frac1{kT}$. La identificación de la pág. 7 no es un postulado añadido: es la primera ley leída desde el ensemble — «the temperature is the derivative of S with respect to U», exactamente como el apunte lo anunció en la pág. 3.',
        '**(c) Gibbs en el uniforme.** Si los $\\Omega$ estados del microcanónico son igualmente probables, $p_i=\\frac1\\Omega$:\n$$S=-k\\sum_{i=1}^{\\Omega}\\frac1\\Omega\\,\\ln\\frac1\\Omega=-k\\,\\Omega\\cdot\\frac1\\Omega\\,\\ln\\frac1\\Omega=k\\ln\\Omega$$\n— dos líneas: la entropía general de Gibbs contiene a la del microcanónico como caso particular.',
        '**(d) Distribuciones distintas, mismo límite.** Microcanónico ($p_i$ uniforme sobre los $\\Omega(E)$ estados) y canónico ($p_j\\propto e^{-\\beta U_j}$ sobre todos los niveles) son distribuciones de probabilidad distintas, y Gibbs les asigna entropías distintas — «They have different entropies». Lo que las iguala es el tamaño: la energía de una réplica canónica fluctúa con desviación relativa $\\sim N^{-1/2}$ (la ley del random walk de la Nota 14p), invisible con $N\\sim10^{23}$; «when $N\\to\\infty$ all properties of these two distributions coincide» — la equivalencia de ensembles, que el apunte enuncia y cuya escala cuantifica el problema 17-38 del McQuarrie (Nota 18a).',
      ],
    },
    {
      id: 'ej16-3',
      title: 'Un ensemble de bolsillo: A = 100 réplicas en tres niveles',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El ejercicio numérico de la orientación: un ensemble canónico de $A=100$ réplicas y tres niveles $U_1=0$, $U_2=\\varepsilon$, $U_3=2\\varepsilon$, a temperatura $kT=\\varepsilon$ (es decir, $\\beta\\varepsilon=1$). (a) Calcule $Q$ y las ocupaciones más probables $a_j^{\\,*}=A\\,e^{-\\beta U_j}/Q$. (b) Verifique las dos restricciones y calcule $\\bar U$ de dos maneras. (c) Compare $\\ln W(\\vec a^{\\,*})$ con el de una distribución vecina que respeta las MISMAS dos restricciones, y comente qué tan agudo es el pico ya con $A=100$.',
      hint: 'Para (c): ln W ≈ A ln A − Σaᵢ ln aᵢ; una vecina con la misma energía que (66.5, 24.5, 9.0) es (72.5, 12.5, 15).',
      solution: [
        '**(a) La distribución de Boltzmann, con números.** $Q=\\sum_j e^{-\\beta U_j}=1+e^{-1}+e^{-2}=1+0.3679+0.1353=1.5032$. Las ocupaciones más probables son $a_j^{\\,*}=A\\,e^{-\\beta U_j}/Q$:\n$$a_1^{\\,*}=\\frac{100}{1.5032}=66.5\\qquad a_2^{\\,*}=\\frac{36.79}{1.5032}=24.5\\qquad a_3^{\\,*}=\\frac{13.53}{1.5032}=9.0$$\n(con $A=100$, redondear a enteros — 67, 24 ó 25, 9 — no cambia nada apreciable).',
        '**(b) Las restricciones y la energía.** Réplicas: $66.5+24.5+9.0=100$ ✓. Energía por estados: $\\bar U=\\frac{0\\cdot1+\\varepsilon\\cdot0.3679+2\\varepsilon\\cdot0.1353}{1.5032}=\\frac{0.6386}{1.5032}\\varepsilon=0.425\\varepsilon$; energía contando réplicas: $\\bar U=\\frac{(24.5\\cdot1+9.0\\cdot2)\\varepsilon}{100}=0.425\\varepsilon$ ✓ — las dos vías del promedio (pesar estados o contar réplicas) coinciden, como debe ser.',
        '**(c) El pico, con la Stirling de la pág. 6.** $\\ln W\\approx A\\ln A-\\sum_i a_i\\ln a_i$. Para $\\vec a^{\\,*}=(66.5,\\ 24.5,\\ 9.0)$: $\\ln W^{\\,*}=460.5-\\left[66.5\\ln66.5+24.5\\ln24.5+9.0\\ln9.0\\right]=460.5-377.2=83.3$. Una vecina con la MISMA energía total es $(72.5,\\ 12.5,\\ 15)$ — pues $24.5+2(9.0)=12.5+2(15)=42.5$, en unidades de $\\varepsilon$ — con $\\sum a_i=100$ ✓. Su $\\ln W=460.5-382.8=77.8$: cinco unidades y media menos, es decir $W$ menor por un factor $e^{5.5}\\approx250$. Con solo $A=100$, desplazar unas pocas réplicas ya cuesta un factor 250 en configuraciones; con $A\\sim10^{23}$ el pico es inconmensurable — por eso el máximo ES la distribución y basta maximizar en lugar de promediar sobre todas las $\\tilde a$.',
      ],
    },
    {
      id: 'ej16-4',
      title: 'El sistema de dos niveles con las recetas de la pág. 7',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El sistema más chico al que se le puede aplicar la pág. 7: dos estados no degenerados de energías $U_1=0$ y $U_2=\\varepsilon$, con niveles independientes de $V$. (a) Escriba $Q$ y calcule $U(T)$ con la receta de la pág. 7. (b) Calcule $S$ con la receta $S=k\\ln Q+kT\\left(\\frac{\\partial\\ln Q}{\\partial T}\\right)_{N,V}$ y verifique que da lo mismo que la entropía de Gibbs $S=-k\\sum_jp_j\\ln p_j$ evaluada en la distribución de Boltzmann de este sistema. (c) Discuta los límites $T\\to0$ y $T\\to\\infty$ de $U$, $S$ y las poblaciones. (d) ¿Qué comprueba este ejercicio sobre el aparato de la clase, y qué le falta a un sistema tan chico?',
      hint: 'Con p_j = e^{−βU_j}/Q se tiene ln p_j = −βU_j − ln Q; eso hace la verificación de (b) en tres líneas.',
      solution: [
        '**(a) $Q$ y $U$.** $Q=1+e^{-\\beta\\varepsilon}$ (estado bajo y estado alto). Derivando: $\\frac{\\partial\\ln Q}{\\partial\\beta}=\\frac{-\\varepsilon e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}$, así que\n$$U=-\\frac{\\partial\\ln Q}{\\partial\\beta}=\\frac{\\varepsilon\\,e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=\\frac{\\varepsilon}{e^{\\beta\\varepsilon}+1}$$\n— la fracción de sistemas excitados ($P_2=e^{-\\beta\\varepsilon}/Q$) multiplicada por la energía del salto.',
        '**(b) La entropía por las dos vías.** Receta de la pág. 7: como $\\frac{\\partial\\ln Q}{\\partial T}=\\frac{\\varepsilon}{kT^2}\\frac{e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}=\\frac{U}{kT^2}$, queda $S=k\\ln Q+\\frac{U}{T}$. Gibbs: con $p_1=\\frac1{1+e^{-\\beta\\varepsilon}}$, $p_2=\\frac{e^{-\\beta\\varepsilon}}{1+e^{-\\beta\\varepsilon}}$ y $\\ln p_j=-\\beta U_j-\\ln Q$:\n$$S=-k\\sum_jp_j\\ln p_j=k\\beta\\sum_jp_jU_j+k\\ln Q\\sum_jp_j=\\frac{U}{T}+k\\ln Q$$\n— idéntica ✓. Las dos entropías de la nota (la de Gibbs citada en la pág. 2 y la receta de la pág. 7) son la misma entropía; la receta es la de Gibbs ya evaluada en Boltzmann.',
        '**(c) Los límites.** $T\\to0$ ($\\beta\\varepsilon\\to\\infty$): $Q\\to1$, $U\\to0$, $p_1\\to1$ (todo el ensemble en el fundamental), $S\\to k\\ln1=0$ — el comportamiento de tercera ley de un estado fundamental no degenerado. $T\\to\\infty$ ($\\beta\\varepsilon\\to0$): $Q\\to2$, $U\\to\\varepsilon/2$ (mitad y mitad), $p_1=p_2=\\frac12$, $S\\to k\\ln2$ — el máximo posible para dos estados: a temperatura infinita el factor de Boltzmann se aplana y solo cuenta cuántos estados hay.',
        '**(d) Qué comprueba y qué le falta.** Integra la clase de punta a punta: la distribución de Boltzmann (pág. 6), la definición de $Q$ y sus recetas (pág. 7), la entropía de Gibbs (pág. 2) y los límites físicos. La advertencia honesta: el sistema de dos niveles es CHICO — no es extensible —, así que las identidades que exigen el límite termodinámico (como la de Euler, $U=TS-pV+\\mu N$, con la que la Nota 17 cierra su desarrollo) no tienen por qué cumplirle; lo que sí le cumple es todo lo que depende solo de $Q$.',
      ],
    },
  ],

  applications: [
    'La **función de partición como generador termodinámico**: conocida $Q(N,V,T)$, las recetas de la pág. 7 entregan $U$, $P$ y $S$ sin más que derivar — la promesa que la Nota 18a (el capítulo 17 del McQuarrie, entregado por el profesor) cumple con física real: el protón en un campo, el $C_V$ del O₂, el diamante de Einstein y la ecuación de van der Waals leída desde $Q$.',
    'El **factor de Boltzmann en espectroscopia**: la razón de poblaciones entre dos estados es $N_1/N_0=e^{-\\Delta E/kT}$ — la herramienta con que se miden temperaturas de fuentes y llamas, y con la que funciona la resonancia magnética (el problema 17-8 del McQuarrie: $N_\\uparrow/N_\\downarrow=e^{-\\hbar\\gamma B_z/k_BT}$).',
    'La **equivalencia de ensembles como permiso de ingeniería**: si $N$ es macroscópico, las fluctuaciones de energía del canónico son $\\sim N^{-1/2}$ (la ley del random walk de la Nota 14p) — invisibles —, así que «fijar $E$» o «fijar $T$» es una elección de conveniencia; las Notas 17 y 18 explotarán esa libertad para construir sobre el ensemble que resulte más fácil de sumar.',
  ],

  synthesis: [
    'El ensemble es **contabilidad, no física**: $A$ réplicas «mentales o virtuales» del sistema, cada una caída en un estado cuántico; el histograma de ocupaciones $\\vec a$ SE CONVIERTE en la distribución cuando $A\\to\\infty$ — «we calculate the ensemble average of any mechanical property and set it equal to the Thermodynamic property».',
    'Lo que el entorno fija decide el ensemble: microcanónico $N,V,E$ (aislado; equiprobable sobre $\\Omega(E)$) frente a canónico $N,V,T$ (contacto térmico; la energía de cada réplica fluctúa, la del conjunto no — el conjunto entero es un sistema aislado).',
    'La multinomial reciclada: $W(\\vec a)=A!/\\prod_i a_i!$ — la misma combinatoria de la Nota 14, ahora sobre réplicas en estados; el pico agudo de $W$ es lo que permite reducir el promedio exacto al máximo: $P_j=a_j^{\\,*}/A$.',
    'LA restricción de energía fabrica la exponencial: sin ella, Lagrange da el uniforme ($a_1=a_2=\\cdots$, el «$P=6$» de la pág. 5); con ella, $a_j^{\\,*}=e^{-\\alpha\'}e^{-\\beta U_j}$ y $P_j=e^{-\\beta U_j}/\\sum_j e^{-\\beta U_j}$ — dos restricciones, dos multiplicadores, una exponencial.',
    '$\\beta=1/kT$ es la primera ley leída desde el ensemble: $dS=k\\beta\\,dU$ contra $dS=dU/T$ — la temperatura como pendiente de la entropía, el círculo que la clase deja abierto y que se cierra con las herramientas de la propia nota.',
    '$Q(N,V,T)=\\sum_j e^{-U_j/kT}$ es el objeto central del resto del curso: la Nota 17 le añadirá la suma sobre $N$ para construir $\\Xi$; la Nota 18 la factorizará ($q^N$, $q^N/N!$) y la Nota 18a es este formalismo completo en versión de libro.',
  ],

  date: '2-4-2025',
  syllabus: 'U3 · Tema 18',
  provenance:
    'Base: Nota 16 del profesor (clase del 2-4-2025, 7 págs.) — análisis statistical-knowledge/notes/NOTA_16.md y transcripción TRANS-L1-N16.md. Los ejemplos 1 y 2 desarrollan los dos ejercicios que el propio profesor dejó arrancados en el pizarrón (la maximización de la pág. 6 comprimida en dos líneas, y el contraste de máximos con la tabla «ε₁ε₂/22, P=6» de la pág. 5, recuperada de la Nota 14); el ejemplo 3 y los cuatro ejercicios son complementos propios conforme a las lagunas 5–6 de DIDACTIC_ORIENTATION.md y a sus «ejercicios representativos a preparar» (el ensemble numérico A=100 con tres niveles, el cierre de β=1/kT con la primera ley, y el sistema de dos niveles). La grafía de S sigue la forma estándar confirmada por la tabla de la Nota 17 (pág. 9).',
}
