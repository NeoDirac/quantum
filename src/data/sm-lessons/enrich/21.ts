// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 21 «Problems on Quantum Statistics» (cuaderno de
// problemas; clase del 26-4-2025 — ANTERIOR a la Nota 19: cronología ≠
// numeración, documentado en NOTES_INDEX).
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/21.ts, sm-21) en index.ts. La base ya
// trae viñeta, montaje, derivación guiada, resultados clave, escalera de
// pistas y preguntas de examen — este archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 21 del
// profesor (15 págs., dos problemas), analizada en notes/NOTA_21.md. Los
// ejemplos 1–2 desarrollan las verificaciones del propio cuaderno (el 3 de
// N=1 con su tabla; las 14 funciones de N=2 con el desglose 5+9); el ejemplo
// 3 y los ejercicios completan como trabajo guiado LOS HUECOS documentados
// (el corte de la pág. 10 y las verificaciones N=3/N=4 de la sección F),
// siempre marcados como desarrollo de plataforma — no se presenta como
// contenido del profesor lo que el cuaderno dejó en blanco.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_21: SmLessonEnrichment = {
  objectives: [
    'Contar estados con degeneración a energía fija: montar el espectro $\\varepsilon_n=n\\varepsilon$ con $(2n+1)$ estados por nivel, aplicar la partición par/impar de $N$ y desplegar las sumas con las fórmulas de $\\sum n$ y $\\sum n^2$.',
    'Verificar fórmulas contra el caso mínimo (el método del cuaderno): $\\Omega^{BE}_{odd}(1)=3$ y $\\Omega^{BE}_{even}(2)=14$ con desglose y enumeración explícita — y extender el control a N=3 y N=4.',
    'Construir las funciones totales antisimétricas con espín (triplete/singlete con $\\alpha$, $\\beta$) y entender el factor 4 de $\\Omega^{FD}=4\\,\\Omega^{BE}$ — incluido el matiz de la diagonal que el propio profesor marca con «need a correction factor».',
    'Pasar de la $\\Omega(N)$ microcanónica a la $Q$ canónica con el truco $\\left(-\\partial_\\lambda\\right)^n$ sobre la serie geométrica — y completar el hueco de la pág. 10 como trabajo guiado.',
    'Manejar el formalismo de ocupaciones con tope $M$: la suma truncada por división larga, el $\\ln\\Xi$ con la density of states $g(\\varepsilon)$, y la interpolación $M=1$ (FD) ↔ $M\\to\\infty$ (BE) que la parte (d) pide recuperar.',
  ],

  examples: [
    {
      id: 'ex21-1',
      title: 'La verificación N=1: el 3 y su tabla de tres columnas',
      source: 'professor',
      statement:
        'La primera verificación del cuaderno (pág. 3): compruebe $\\Omega^{BE}_{odd}(N=1)=3$ evaluando el polinomio $\\frac13N^3+N^2+\\frac76N+\\frac12$, y construya el conteo directo con la tabla de tres columnas que el profesor dibuja para $E=\\varepsilon$.',
      solution: [
        '**El polinomio.** $\\Omega^{BE}_{odd}(1)=\\frac13(1)+1+\\frac76(1)+\\frac12=\\frac{2+6+7+3}{6}=\\frac{18}{6}=3$ — la aritmética de fracciones que el cuaderno despliega: el «probar la fórmula en el caso más pequeño antes de creérsela».',
        '**El conteo directo.** Con $E=\\varepsilon$ y $N=1$: el único par de niveles es $(n_1,n_2)=(0,1)$ — o su reflejo (1,0), que es la misma pareja. El nivel $n=0$ tiene 1 estado ($m=1$); el nivel $n=1$ tiene 3 ($m=1,2,3$). Para bosones, cada elección $(m_1,m_2)$ da una función simétrica: $1\\times3=3$.',
        '**La tabla del profesor.** Tres columnas (los tres estados degenerados del nivel 1) y las ocupaciones $(\\epsilon,0,0)$ / $(0,\\epsilon,0)$ / $(0,0,\\epsilon)$ — «three degenerate states for $n_2=1$ when $n_1=0$». La fórmula polinómica y el tablero manual coinciden: el control pasa. Sin degeneración este conteo daría 1 — el $(2n+1)$ es lo que fabrica el 3.',
      ],
      result: '\\Omega^{BE}_{odd}(1)=\\frac{2+6+7+3}{6}=3=1\\times(2\\cdot1+1)\\ \\checkmark',
    },
    {
      id: 'ex21-2',
      title: 'Las 14 funciones del N=2: la enumeración completa',
      source: 'professor',
      statement:
        'La enumeración de la pág. 5: para N=2 (bosones), liste las funciones simétricas disponibles bloque a bloque — las 5 del par $(0,2)$ y las 9 del par diagonal $(1,1)$ — y verifique el total $5+9=14$ contra $\\Omega^{BE}_{even}(2)$.',
      solution: [
        '**El bloque (0,2): 5 funciones.** Una partícula en $n_1=0$ (un solo estado, $m_1=1$) y la otra en $n_2=2$ (cinco estados, $m_2=1..5$): las funciones $\\Psi^{sym}=\\frac1{\\sqrt2}\\left(\\psi^{(1)}_{0,1}\\psi^{(2)}_{2,m_2}+\\psi^{(1)}_{2,m_2}\\psi^{(2)}_{0,1}\\right)$, una por cada $m_2$ — 5 funciones.',
        '**El bloque (1,1): 9 funciones.** Ambas en el nivel 1 con $m_1,m_2\\in\\{1,2,3\\}$: el cuaderno lista las 9 combinaciones $\\psi^{(1)}_{1,m_1}\\psi^{(2)}_{1,m_2}$ por bloques de $m_1$ (la transcripción repite una entrada — errata registrada: la enumeración son las 9 combinaciones ordenadas).',
        '**El total.** $5+9=14$ contra $\\Omega^{BE}_{even}(2)=\\frac83+6+\\frac{13}3+1=\\frac{42}{3}=14$ ✓ — el polinomio y la lista coinciden. (El conteo del cuaderno usa combinaciones ORDENADAS $(m_1,m_2)$ en el bloque diagonal: el matiz multiset — las simétricas estrictas serían $3+\\binom32=6$ — es el que su anotación «need a correction factor» deja registrado: aquí se conserva el conteo del profesor tal cual.)',
      ],
      result: '\\Omega^{BE}_{even}(2)=\\underbrace{1\\times5}_{(0,2)}+\\underbrace{3\\times3}_{(1,1)}=5+9=14\\ \\checkmark',
    },
    {
      id: 'ex21-3',
      title: 'El hueco de la pág. 10: las derivadas del truco, evaluadas',
      source: 'complement',
      statement:
        'Complemento guiado (el hueco documentado del cuaderno): el Profesor dejó $Q^{BE}=\\frac13D_3+\\frac32D_2+\\frac{13}6D_1+D_0$ con $D_n=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}$ sin evaluar. Evalúe $D_0,\\ldots,D_3$ con $x=e^{-\\lambda}$ y escriba la $Q^{BE}$ completa.',
      solution: [
        '**$D_0$ y $D_1$.** $D_0=\\frac1{1-x}$. Para $D_1=-\\frac{\\partial}{\\partial\\lambda}\\frac1{1-x}$, la cadena $\\frac{dx}{d\\lambda}=-x$ entrega $D_1=\\frac{x}{(1-x)^2}$ — verificación por serie: $\\sum_NNx^N=x+2x^2+3x^3+\\cdots=\\frac{x}{(1-x)^2}$ ✓.',
        '**$D_2$ y $D_3$.** Iterando: $D_2=\\frac{x(1+x)}{(1-x)^3}$ (serie: $x+4x^2+9x^3+\\cdots$ ✓) y $D_3=\\frac{x(1+4x+x^2)}{(1-x)^4}$ (serie: $x+8x^2+27x^3+\\cdots$ ✓) — la escalera del generador: cada derivada sube el exponente del denominador en uno.',
        '**La $Q^{BE}$ completa.** $Q^{BE}(x)=\\frac13\\frac{x(1+4x+x^2)}{(1-x)^4}+\\frac32\\frac{x(1+x)}{(1-x)^3}+\\frac{13}6\\frac{x}{(1-x)^2}+\\frac1{1-x}$ — todo en potencias de $x=e^{-\\beta\\varepsilon}$. Chequeo de consistencia a $x\\to0$ ($T\\to0$): los tres primeros términos mueren y $Q^{BE}\\to1$ ✓ (solo el vacío $N=0$ pesa); a $x\\to1$ ($T\\to\\infty$) diverge — cada $N$ aporta. La pág. en blanco, convertida en resultado verificable.',
      ],
      result: 'D_n=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-x}:\\quad D_0=\\frac1{1-x},\\ D_1=\\frac{x}{(1-x)^2},\\ D_2=\\frac{x(1+x)}{(1-x)^3},\\ D_3=\\frac{x(1+4x+x^2)}{(1-x)^4}',
    },
  ],

  exercises: [
    {
      id: 'ej21-1',
      title: 'Paridad y diagonal: la anatomía del conteo',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        '(a) ¿Por qué el conteo del Problema 1 parte N en par e impar? ¿Qué se evitaría mal si se sumara $n$ de 0 a N directo? (b) ¿Qué papel juega la diagonal $(n_1,n_2)=(N/2,N/2)$ y por qué el profesor la anota con «need a correction factor»? (c) ¿En qué estadísticas existe la diagonal?',
      hint: 'Piensa en el reflejo {n, N−n} y en el punto fijo n = N/2.',
      solution: [
        '**(a)** A energía $E=N\\varepsilon$ los pares son $(n,N-n)$: recorrer $n=0,\\ldots,N$ cuenta cada pareja cruzada dos veces ($(n,N-n)$ y $(N-n,n)$). El corte en $\\frac{N-1}2$ (impar) deja exactamente un representante por pareja; el corte en $\\frac N2$ (par) además incluye el punto fijo $n=N/2$ UNA vez. Sin la partición, el resultado vendría inflado por un factor ~2.',
        '**(b)** La diagonal es el par con $n_1=n_2$: ambas partículas en el MISMO nivel — donde las reglas finas de cada estadística actúan de verdad: los bosones pueden ocupar el mismo estado uno-a-uno (el multiset), los fermiones no ($\\psi_m\\psi_m-\\psi_m\\psi_m=0$: el espacio antisimétrico se anula y solo el singlete sobrevive). El conteo del cuaderno usa el producto ordenado $g^2$ en ese bloque; el ajuste multiset es el «correction factor» que el profesor anota sin desarrollar.',
        '**(c)** La diagonal solo EXISTE para N par — por eso $\\Omega^{BE}_{odd}$ no la necesita y es el polinomio exacto sin matices, mientras que la diferencia entre par e impar ($\\frac12(N+1)^2$) ES la diagonal hecha corrección. En MB la diagonal se reparte con el $2!$; en FD la diagonal de estados (m₁=m₂) está prohibida por Pauli.',
      ],
    },
    {
      id: 'ej21-2',
      title: 'Las relaciones recuadradas, desde los polinomios',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Verifique algebraicamente las dos relaciones recuadradas de la pág. 8 desde los polinomios del cuaderno: (a) $\\Omega^{BE}_{even}=\\Omega^{BE}_{odd}+\\frac12(N+1)(N+1)$; (b) $\\Omega^{MB}=\\Omega^{BE}_{even}-\\frac12(N+1)^2-\\frac{N^2}2$, con $\\Omega^{MB}=(2S+1)^2\\left\\{\\frac13N^3+\\frac{N^2}2+\\frac76N+\\frac12\\right\\}$ «already divided by 2» (sin el factor de espín para comparar).',
      hint: 'Resta polinomio contra polinomio, término a término.',
      solution: [
        '**(a)** $\\Omega^{BE}_{even}-\\Omega^{BE}_{odd}=\\left(\\frac13N^3+\\frac32N^2+\\frac{13}6N+1\\right)-\\left(\\frac13N^3+N^2+\\frac76N+\\frac12\\right)=\\frac12N^2+N+\\frac12=\\frac{(N^2+2N+1)}{2}=\\frac{(N+1)^2}{2}$ ✓ — la diagonal $(N/2,N/2)$ con degeneración $g=2(N/2)+1=N+1$: el cuadrado $g^2=(N+1)^2$ entrando POR LA MITAD, el rastro del conteo ordenado del cuaderno.',
        '**(b)** Sin espín: $\\Omega^{BE}_{even}-\\frac12(N+1)^2-\\frac{N^2}2=\\frac13N^3+\\frac32N^2+\\frac{13}6N+1-\\frac{N^2+2N+1}{2}-\\frac{N^2}2=\\frac13N^3+\\frac{N^2}2+\\frac76N+\\frac12$ — exactamente el polinomio $\\Omega^{MB}$ del cuaderno ✓. Las dos correcciones tienen nombre: $\\frac12(N+1)^2$ quita la acumulación diagonal propia de BE; $\\frac{N^2}2$ ajusta las parejas cruzadas restantes.',
        '**La lectura.** Las tres estadísticas son un mismo conteo con dos interruptores; las diferencias de polinomios SON los interruptores hechos aritmética. Con el espín, todo se multiplica por $(2S+1)^2$ — el conteo espacial no cambia, solo se replica por los 4 estados de espín total.',
      ],
    },
    {
      id: 'ej21-3',
      title: 'Extender el control: N=3 y N=4 contra la enumeración',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El método del cuaderno (verificar en el caso mínimo) extendido un peldaño (ejercicio representativo de la nota): calcule $\\Omega^{BE}$ para N=3 y N=4 (a) evaluando los polinomios y (b) por enumeración directa de pares de niveles con sus degeneraciones — y verifique que coinciden.',
      hint: 'N=3: pares (0,3) y (1,2). N=4: pares (0,4), (1,3) y el diagonal (2,2) con g=5.',
      solution: [
        '**N=3 (impar) por polinomio.** $\\Omega^{BE}_{odd}(3)=\\frac{27}3+9+\\frac{7\\times3}6+\\frac12=9+9+3.5+0.5=22$. **Por enumeración:** los pares son $(0,3)$ con $1\\times7=7$ y $(1,2)$ con $3\\times5=15$: total $22$ ✓ — sin diagonal, coincidencia exacta.',
        '**N=4 (par) por polinomio.** $\\Omega^{BE}_{even}(4)=\\frac{64}3+\\frac{3\\times16}2+\\frac{13\\times4}6+1=21.33+24+8.67+1=55$. **Por enumeración:** $(0,4)$: $1\\times9=9$; $(1,3)$: $3\\times7=21$; diagonal $(2,2)$: $5\\times5=25$ (ordenadas, como el cuaderno); total $9+21+25=55$ ✓.',
        '**La lección del control.** Dos polinomios, cuatro casos, cero desacuerdos: la técnica paridad+sumas del cuaderno es sólida. Y el patrón de los bloques muestra la estructura: en N=4 la diagonal aporta $25/55\\approx45\\%$ del total — el matiz «correction factor» no es un detalle diminuto a N pequeño; a N grande su peso relativo decae como $1/N$ (la diagonal es 1 de N/2+1 bloques), que es exactamente por qué a baja densidad las tres estadísticas convergen — el criterio «niveles ≫ N» otra vez.',
      ],
    },
    {
      id: 'ej21-4',
      title: 'Completar la Q^BE del cuaderno (la pág. 10 en blanco)',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'El hueco documentado del cuaderno (ejercicio representativo de la nota): partiendo de $Q^{BE}(V,T)=\\sum_{N=0}^{\\infty}\\left(\\frac13N^3+\\frac32N^2+\\frac{13}6N+1\\right)e^{-N\\beta\\epsilon}$, use el truco $\\sum_NN^ne^{-\\lambda N}=\\left(-\\frac{\\partial}{\\partial\\lambda}\\right)^n\\frac1{1-e^{-\\lambda}}$ con $\\lambda=\\beta\\epsilon$ para escribir $Q^{BE}$ en forma cerrada, y verifíquela contra la suma directa de sus primeros términos.',
      hint: 'Usa las D_n evaluadas: D₁ = x/(1−x)², D₂ = x(1+x)/(1−x)³, D₃ = x(1+4x+x²)/(1−x)⁴ con x = e^{−λ}.',
      solution: [
        '**El ensamblaje.** Cada potencia de $N$ se reemplaza por su derivada: $Q^{BE}=\\frac13D_3+\\frac32D_2+\\frac{13}6D_1+D_0$ con $x=e^{-\\lambda}$. Con las $D_n$ evaluadas (ejemplo 3): $Q^{BE}=\\frac13\\frac{x(1+4x+x^2)}{(1-x)^4}+\\frac32\\frac{x(1+x)}{(1-x)^3}+\\frac{13}6\\frac{x}{(1-x)^2}+\\frac1{1-x}$.',
        '**Denominador común.** Sobre $(1-x)^4$: el numerador queda $\\frac13x(1+4x+x^2)+\\frac32x(1+x)(1-x)+\\frac{13}6x(1-x)^2+(1-x)^3$. Desarrollando y juntando por potencias: el término constante es $1$; el de $x$: $\\frac13+\\frac32+\\frac{13}6-3=\\frac{2+9+13-18}6=1$; el de $x^2$: $\\frac43-\\frac{13}3+3=0$; el de $x^3$: $\\frac13-\\frac32+\\frac{13}6-1=0$. Todo colapsa a:',
        '**La forma cerrada.** $Q^{BE}=\\frac{1+x}{(1-x)^4}$ — una fracción limpia. Verificación por coeficientes: $(1+x)(1-x)^{-4}=\\sum_N\\left[\\binom{N+3}3+\\binom{N+2}3\\right]x^N=\\sum_N\\frac{(N+1)(N+2)(2N+3)}{6}\\,x^N$, y $\\frac{(N+1)(N+2)(2N+3)}{6}=\\frac13N^3+\\frac32N^2+\\frac{13}6N+1$ — el polinomio del cuaderno recuperado ✓ (N=0: 1; N=1: 5; N=2: 14; N=4: 55). Y los límites físicos: a $x\\to0$ ($T\\to0$), $Q^{BE}\\to1$ — solo el vacío $N=0$ ✓; la serie converge solo para $x<1$, es decir $e^{-\\beta\\epsilon}<1$: temperatura positiva. El truco de derivar convirtió la suma de polinomios en una fracción — el hueco de la pág. 10 cerrado con verificación en ambos extremos.',
      ],
    },
  ],

  applications: [
    'El patrón $(2n+1)$ es la firma de la degeneración de momento angular: el rotador rígido tiene $g_J=2J+1$ (Nota 18p, Ec. 18.30) y las tablas atómicas $g=2J+1$ (Nota 20, Moore) — el Problema 1 entrena exactamente el músculo de conteo que esas físicas exigen. (La nota no identifica el sistema físico que realiza el espectro $n\\varepsilon$ con $(2n+1)$; la semejanza es de patrón, no de realización.)',
    'Las funciones generatrices como herramienta de física: el truco $\\left(-\\partial_\\lambda\\right)^n$ convierte polinomios de conteo en funciones racionales de la «temperatura» $x=e^{-\\lambda}$ — la misma técnica que genera los momentos de distribuciones (Nota 14p) aquí genera funciones de partición completas.',
    'El parámetro $M$ del Problema 2 como interpolación de estadísticas: $M=1$ es la exclusión de Pauli (FD) y $M\\to\\infty$ la acumulación libre (BE) — un solo formalismo, dos físicas, y la pregunta (d) del cuaderno pidiendo la recuperación explícita de las tres termodinámicas (contrato abierto que la Nota 25 cerrará con las $\\langle n_k\\rangle$).',
  ],

  synthesis: [
    'El conteo con degeneración se organiza con PARIDAD: a energía $E=N\\varepsilon$, los pares $(n,N-n)$ se cuentan una sola vez con el corte $\\frac{N-1}2$ (impar) o $\\frac N2$ (par, diagonal incluida) — la técnica nueva del cuaderno.',
    'Los dos polinomios verificados del cuaderno: $\\Omega^{BE}_{odd}=\\frac13N^3+N^2+\\frac76N+\\frac12$ (N=1 → 3 ✓) y $\\Omega^{BE}_{even}=\\frac13N^3+\\frac32N^2+\\frac{13}6N+1$ (N=2 → 14 ✓, con el desglose 5+9) — cada bloque de niveles aporta $(2n_1+1)(2n_2+1)$ funciones simetrizadas.',
    'El espín multiplica: 3 tripletes (espacio antisimétrico × espín simétrico) + 1 singlete (espacio simétrico × espín antisimétrico) = $(2s+1)^2=4$ funciones totales por configuración — el $\\Omega^{FD}=4\\,\\Omega^{BE}$ del cuaderno, con la diagonal («need a correction factor») como el matiz que separa la fórmula del conteo multiset estricto.',
    'Las relaciones recuadradas miden las estadísticas unas contra otras: $even=odd+\\frac12(N+1)^2$ y $MB=even-\\frac12(N+1)^2-\\frac{N^2}2$ — las diferencias de polinomios SON las reglas de conteo (acumulación, exclusión, indistinguibilidad) hechas aritmética; a $N$ grande se vuelven relativas como $1/N$ (el criterio «niveles ≫ N»).',
    'De lo microcanónico a lo canónico con el truco de derivar: $\\sum_NN^ne^{-\\lambda N}=\\left(-\\partial_\\lambda\\right)^n\\frac1{1-e^{-\\lambda}}$ — la serie geométrica como función generatriz; el cuaderno la deja sin evaluar (pág. 10 en blanco) y su evaluación es el trabajo guiado que cierra el hueco.',
    'El Problema 2 abre el formalismo general: ocupaciones $\\{n_i\\}$ con tope $M$ en el gran canónico — $\\Xi=\\prod_i\\frac{1-q_i^{M+1}}{1-q_i}$ (suma truncada por división larga) y $\\ln\\Xi\\cong g_s\\int d\\varepsilon\\,g(\\varepsilon)\\ln\\frac{1-q(\\varepsilon)^{M+1}}{1-q(\\varepsilon)}$ con la **density of states** $g(\\varepsilon)$ NOMBRADA por primera vez. La respuesta se corta en (a): las $\\langle n_k\\rangle$ siguen pendientes — el contrato que la Nota 25 cumplirá.',
  ],

  date: '26-4-2025',
  syllabus: 'U4 · cuaderno de problemas (anexo del profesor)',
  provenance:
    'Base: Nota 21 del profesor (cuaderno de problemas, clase del 26-4-2025, 15 págs. con las 10, 14 y 15 en blanco), analizada en statistical-knowledge/notes/NOTA_21.md. El cuerpo sigue el cuaderno problema a problema (polinomios, verificaciones 3 y 14, triplete/singlete, el truco de derivar, la Ξ con tope M); los ejemplos 1–2 desarrollan las verificaciones del propio profesor y el 3, con los ejercicios 3–4, completan como complemento marcado los huecos documentados (la pág. 10 en blanco y las verificaciones N=3/N=4 de la orientación) — nunca presentados como contenido del cuaderno.',
}
