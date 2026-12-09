// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 13 «Number of Microstates and Entropy» (la clase de
// referencia: el patrón de calidad para las demás olas).
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-a.ts, sm-13) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 13 del
// profesor (clase del 20-3-2025, 11 págs.), analizada en notes/NOTA_13.md y
// transcrita en transcripts/TRANS-L1-N13.md. Los ejemplos 1 y 2 desarrollan
// ejercicios que el propio profesor dejó arrancados en el pizarrón (la elipse
// del oscilador, pág. 3; el conteo E=5, pág. 7); el ejemplo 3 y los ejercicios
// son complementos propios siguiendo los «ejercicios representativos a
// preparar» de DIDACTIC_ORIENTATION.md — nada se inventa fuera de esa fuente.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_13: SmLessonEnrichment = {
  objectives: [
    'Formular el problema motor de la Mecánica Estadística: deducir los promedios macroscópicos (presión, energía) a partir de las entidades microscópicas, en contraste con las ecuaciones de estado construidas empíricamente.',
    'Manejar el espacio de fases de $6N$ dimensiones: identificar un microestado, evolucionarlo con el Hamiltoniano (ecuaciones de Hamilton y corchete $[A,H]$) y justificar por qué el conteo se hace a energía fija.',
    'Construir el número de microestados $\\Omega(E,V,N)$ a partir de la superficie $\\sigma(E)$ y del volumen $\\omega(E)$, unidos por el principio de Cavalieri $\\sigma=\\frac{\\partial\\omega}{\\partial E}$.',
    'Deducir $S=k\\ln\\Omega$ a partir de la estructura del conteo (Ω multiplica al componer, ln Ω es aditivo, el equilibrio es el máximo) y recuperar con ella las tres derivadas termodinámicas $\\frac1T$, $\\frac PT$, $-\\frac\\mu T$.',
    'Justificar la celda cuántica $h^{3N}$ como tamaño mínimo del espacio de fases y leer la tercera ley como $\\Omega=1$, con el matiz de la entropía residual por degeneración.',
  ],

  examples: [
    {
      id: 'ex13-1',
      title: 'La elipse del oscilador armónico y el área ∮p dq',
      source: 'professor',
      statement:
        'El ejemplo del pizarrón de la pág. 3 de la nota: para el oscilador armónico de una partícula, $H=\\frac{P^2}{2m}+\\frac12(m\\omega^2)q^2$, dibuje la curva de energía $E_0$ en el plano $(q,p)$ y calcule el área encerrada. El profesor escribe la elipse y despeja $p=\\sqrt{2m\\left(E-\\frac12m\\omega^2q^2\\right)}$, y normaliza $m=1$, $K=1$ sin concluir el ejemplo numérico — aquí se completa.',
      solution: [
        '**Qué se pide y qué se hace.** Fijar la energía $H=E_0$ convierte el Hamiltoniano en la ecuación de una curva del plano $(q,p)$: todos los puntos $(q,p)$ que la satisfacen son los estados compatibles con esa energía. Como $H$ es suma de un término cuadrático en $p$ y otro en $q$, la curva es una **elipse cerrada** — exactamente la que el profesor dibuja etiquetada $E_0$.',
        '**Los semiejes de la elipse.** Llevando $\\frac{P^2}{2m}+\\frac12m\\omega^2q^2=E_0$ a la forma normal $\\frac{q^2}{a^2}+\\frac{p^2}{b^2}=1$: el semieje horizontal ($p=0$) es $a=\\sqrt{\\frac{2E_0}{m\\omega^2}}$ y el vertical ($q=0$) es $b=\\sqrt{2mE_0}$. La despejada del apunte, $p=\\sqrt{2m\\left(E_0-\\frac12m\\omega^2q^2\\right)}$, es la mitad superior de esta misma elipse.',
        '**El área encerrada.** Área de la elipse $=\\pi a b=\\pi\\sqrt{\\frac{2E_0}{m\\omega^2}}\\cdot\\sqrt{2mE_0}=\\frac{2\\pi E_0}{\\omega}$. Con $\\omega=2\\pi\\nu$ queda $\\frac{E_0}{\\nu}$: es el clásico **$\\oint p\\,dq=\\frac{E}{\\nu}$** de la mecánica analítica (la órbita se recorre a frecuencia $\\nu$, así que el área barrida por ciclo es $E/\\nu$).',
        '**Por qué importa.** El área del espacio de fases encerrada bajo la curva de energía ES el conteo de estados en miniatura: si el plano $(q,p)$ se corta en celdas de tamaño $\\sim h$ (la celda de la pág. 9 de la nota), el número de estados con energía $\\le E_0$ es $\\approx\\frac{E_0/\\nu}{h}$. La elipse del oscilador es el prototipo unidimensional de todo el programa de la nota: contar estados = medir regiones del espacio de fases.',
      ],
      result: '\\oint p\\,dq=\\pi\\sqrt{\\frac{2E_0}{m\\omega^2}}\\sqrt{2mE_0}=\\frac{2\\pi E_0}{\\omega}=\\frac{E_0}{\\nu}',
    },
    {
      id: 'ex13-2',
      title: 'Contar con las manos: repartir E = 5 entre dos subsistemas',
      source: 'professor',
      statement:
        'El ejemplo tocable de la pág. 7: un sistema cerrado se parte en dos subsistemas con $E=\\varepsilon_1^0+\\varepsilon_2^0=5$ (energía en unidades arbitrarias). (a) Enumere los repartos posibles de la energía entre las dos partes. (b) Si a energía $E_1$ el subsistema 1 realiza $\\Omega_1$ microestados y a $E_2=E-E_1$ el 2 realiza $\\Omega_2$, ¿cuántos microestados tiene el compuesto? (c) ¿Qué reparto domina en el equilibrio?',
      solution: [
        '**(a) La enumeración del profesor.** Repartir $E=5$ entre dos partes: $(0+5,\\ 0.1+4.9,\\ 1+4,\\ 0.2+4.8,\\ 2+3,\\ 3+2,\\ 4+1,\\ 5+0)$ — cada par es una manera de asignar la energía. «Contar microestados» es exactamente esto: contar maneras de repartir (más los que correspondan dentro de cada parte a cada reparto). Con energía continua hay infinitos repartos; el conteo físico lo hace finito la celda $h^{3N}$.',
        '**(b) El compuesto multiplica.** Un microestado del compuesto es un PAR: (un microestado del subsistema 1 con energía $E_1$) Y (un microestado del 2 con $E_2$). Por eso $\\Omega=\\Omega_1(E_1)\\,\\Omega_2(E_2)$ — **producto**, no suma: cada opción del lado izquierdo combina con cada opción del derecho. Derivando el logaritmo: $d\\ln\\Omega=d\\ln\\Omega_1+d\\ln\\Omega_2$, la aditividad que fabrica la entropía extensiva.',
        '**(c) El equilibrio es el reparto más probable.** El postulado de la nota (equiprobabilidad a priori) convierte «más microestados» en «más probable»: el reparto dominante es el que maximiza $\\Omega_1(E_1)\\Omega_2(E-E_1)$, es decir el que satisface $d\\ln\\Omega_1=d\\ln\\Omega_2=0$ en conjunto — con $d\\ln\\Omega_1=-d\\ln\\Omega_2$: si un lado gana estados, el otro pierde exactamente los mismos. Ese «igualarse» es el embrión de la temperatura común que las Notas 16–17 desarrollan.',
      ],
      result: '\\Omega(E)=\\Omega_1(E_1)\\,\\Omega_2(E_2)\\quad\\Rightarrow\\quad d\\ln\\Omega=d\\ln\\Omega_1+d\\ln\\Omega_2',
    },
    {
      id: 'ex13-3',
      title: 'De la esfera ordinaria a la N-esfera: verificar σ = dω/dR',
      source: 'complement',
      statement:
        'Complemento de verificación (la analogía que el profesor insinúa en la pág. 6). (a) Verifique que para la bola ordinaria $\\omega(R)=\\frac43\\pi R^3$ la derivada entrega el área $\\sigma(R)=4\\pi R^2$. (b) Aplique el mismo patrón al volumen de la N-esfera $V_N(R)=C_N\\,R^N$ (con $C_N=\\frac{\\pi^{N/2}}{\\Gamma\\left(\\frac N2+1\\right)}$) y escriba su superficie.',
      solution: [
        '**(a) El caso 3D, que abre la intuición.** $\\omega(R)=\\frac43\\pi R^3$ acumula el volumen de todas las bolas de radio menor que $R$; al crecer $R\\to R+dR$ se añade una cáscara de espesor $dR$ y área $\\sigma(R)$: $d\\omega=\\sigma\\,dR$. Por tanto $\\sigma(R)=\\frac{d\\omega}{dR}=4\\pi R^2$. La superficie «difícil de integrar directamente» se obtiene derivando el volumen «fácil de acumular» — ese es el principio de Cavalieri que la nota cita.',
        '**(b) El mismo patrón en N dimensiones.** Con $V_N(R)=C_N R^N$: $\\sigma_N(R)=\\frac{dV_N}{dR}=N\\,C_N\\,R^{N-1}$. La constante $C_N$ es la que la Nota 13p calculará con el truco gaussiano y la función Γ de la Nota 13pp; aquí solo se necesita su **existencia**: el volumen de la N-bola es homogéneo de grado $N$ en $R$, así que su derivada siempre existe y es proporcional a $R^{N-1}$.',
        '**(c) La conexión con el gas ideal.** Para el gas ideal, los momentos llenan la bola de radio $R=\\sqrt{2mE}$ en $3N$ dimensiones, así que $\\omega(E)\\propto R^{3N}\\propto E^{3N/2}$ y la cadena de Cavalieri se aplica contra $E$ (no contra $R$): $\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}\\propto E^{\\frac{3N}2-1}$. Verificar el patrón en 3D antes de usarlo en $3N$ es exactamente el orden didáctico del profesor.',
      ],
      result: '\\sigma_N(R)=\\frac{dV_N}{dR}=N\\,C_N\\,R^{N-1}\\quad\\text{(y en 3D: }\\tfrac43\\pi R^3\\to4\\pi R^2\\text{)}',
    },
  ],

  exercises: [
    {
      id: 'ej13-1',
      title: 'Por qué el logaritmo (y no otra función)',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'Explique por qué la entropía NO puede ser proporcional a $\\Omega$ y tiene que ser proporcional a $\\ln\\Omega$. Use las dos propiedades estructurales que comparten $S$ y $\\ln\\Omega$ (aditividad y máximo en el equilibrio) y el hecho de que $\\Omega$ multiplica al componer sistemas.',
      hint: 'Qué le pasa a Ω cuando compones dos sistemas; y qué necesita hacer S al componerlos.',
      solution: [
        'Al componer dos sistemas, $\\Omega=\\Omega_1\\Omega_2$ (cada microestado del compuesto es un par). La Termodinámica exige que la entropía sea **extensiva**: $S=S_1+S_2$. Una candidata $S\\propto\\Omega$ falla inmediatamente: daría $\\Omega_1\\Omega_2$ en lugar de $\\Omega_1+\\Omega_2$.',
        'La única función que convierte producto en suma es el logaritmo: $\\ln(\\Omega_1\\Omega_2)=\\ln\\Omega_1+\\ln\\Omega_2$. Formalmente, si $f(xy)=f(x)+f(y)$ para todo $x,y$ (y $f$ es continua y no trivial), entonces $f$ es múltiplo de $\\ln$ — la ecuación funcional de Cauchy en su forma multiplicativa.',
        'La segunda propiedad confirma la elección: en el equilibrio $\\Omega$ es máximo, luego $\\ln\\Omega$ también lo es (el logaritmo es monótono creciente), así que $d\\ln\\Omega=0$ reproduce el $dS=0$ termodinámico. Con ambas propiedades alineadas, $S=k\\ln\\Omega$ con $k$ fijada por el acuerdo con $\\partial S/\\partial E=1/T$: la constante de Boltzmann es el precio de cambio entre «conteo de estados» y «julios por kelvin».',
      ],
    },
    {
      id: 'ej13-2',
      title: 'El corchete [H,H] y la conservación de la energía',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'El apunte escribe la evolución de un observable como $\\frac{dA}{dt}=\\frac{\\partial A}{\\partial t}+[A,H]$ con $[A,H]=\\sum_{i=1}^{3N}\\left(\\frac{\\partial A}{\\partial q_i}\\frac{\\partial H}{\\partial p_i}-\\frac{\\partial A}{\\partial p_i}\\frac{\\partial H}{\\partial q_i}\\right)$ (el corchete de Poisson, sin nombre en la nota). (a) Demuestre que $[H,H]=0$. (b) Concluya que la energía se conserva. (c) Justifique por qué, gracias a (b), el conteo de microestados se hace sobre la superficie $H=E$ (o la capa $E\\le H\\le E+\\Delta E$).',
      hint: 'Escribe el corchete con A = H y observa que cada término tiene una pareja idéntica con signo contrario.',
      solution: [
        '**(a)** Con $A=H$ el corchete queda $[H,H]=\\sum_i\\left(\\frac{\\partial H}{\\partial q_i}\\frac{\\partial H}{\\partial p_i}-\\frac{\\partial H}{\\partial p_i}\\frac{\\partial H}{\\partial q_i}\\right)$. Cada sumando es la MISMA expresión con signos opuestos: se cancela término a término, así que $[H,H]=0$. (Este corchete es el pariente clásico del commutator cuántico — y $[H,H]$ su análogo de $[\\hat H,\\hat H]=0$.).',
        '**(b)** En la ecuación de evolución con $A=H$: $\\frac{dH}{dt}=\\frac{\\partial H}{\\partial t}+[H,H]=\\frac{\\partial H}{\\partial t}$. Si el Hamiltoniano no depende explícitamente del tiempo (el caso de los sistemas aislados de la nota), $\\frac{dH}{dt}=0$: la energía es constante de movimiento.',
        '**(c)** Como $H$ no cambia, el punto del sistema recorre el espacio de fases SIN salir nunca de la superficie $H=E$ (más físicamente: de la capa $E\\le H\\le E+\\Delta E$, porque la energía exacta de un sistema macroscópico solo se conoce dentro de una tolerancia). Los microestados accesibles son exactamente los de esa superficie/capa: por eso $\\Omega(E,V,N)$ se define a energía fija, y por eso la nota mide la superficie $\\sigma(E)$ — sin conservación, no habría nada que contar.',
      ],
    },
    {
      id: 'ej13-3',
      title: 'El gas ideal: ω(E) y la brutal pendiente de Ω',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'Para el gas ideal, $H=\\sum_{\\nu=1}^{3N}\\frac{p_\\nu^2}{2m}$ y los estados con $H\\le E$ llenan la bola de radio $R=\\sqrt{2mE}$ en el espacio de $3N$ momentos. (a) Justifique que $\\omega(E,V,N)=V^N\\,C_{3N}\\,(2mE)^{3N/2}$. (b) Aplique Cavalieri para escribir cómo escala $\\sigma(E)\\propto E^{\\frac{3N}2-1}$. (c) Para $N\\approx10^{23}$, estime en qué factor crece $\\sigma$ al aumentar $E$ en apenas un 1%.',
      hint: 'V_N(R) = C_N R^N con R = √(2mE); y (1.01)^x con x enorme.',
      solution: [
        '**(a)** Como $H$ no depende de las posiciones, la integral espacial de $\\omega=\\int_{H\\le E}d^{3N}q\\,d^{3N}p$ factoriza en $V^N$ (cada partícula recorre todo el volumen). Los momentos quedan dentro de la bola $\\sum_\\nu p_\\nu^2\\le 2mE$, de radio $R=\\sqrt{2mE}$ en $3N$ dimensiones: con $V_{3N}(R)=C_{3N}R^{3N}$ queda $\\omega(E,V,N)=V^N C_{3N}(2mE)^{3N/2}$. (El reescalado $x_\\nu=p_\\nu/R$ de la nota, pág. 11, es exactamente este paso.)',
        '**(b)** Cavalieri contra la energía: $\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}=\\frac{3N}2\\,V^N C_{3N}(2m)^{3N/2}E^{\\frac{3N}2-1}$. La dependencia es $E^{\\frac{3N}2-1}$: para un mol, un exponente de $\\sim10^{23}$.',
        '**(c)** El cociente de pendientes al pasar de $E$ a $1.01E$ es $\\left(\\frac{1.01E}{E}\\right)^{\\frac{3N}2-1}\\approx(1.01)^{1.5\\times10^{23}}=10^{1.5\\times10^{23}\\cdot\\log_{10}1.01}\\approx10^{6.5\\times10^{20}}$. Un 1% de energía mueve el conteo por un factor de $10^{\\sim10^{20}}$: la «pendiente brutal» de $\\ln\\Omega$ es la razón física de que el máximo de $\\Omega_1\\Omega_2$ sea INCREÍBLEMENTE agudo — el pico que la Nota 14 dibuja y la 14p cuantifica con $1/\\sqrt N$.',
      ],
    },
    {
      id: 'ej13-4',
      title: 'El equilibrio de dos sistemas modelo',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'Dos sistemas acoplados con modelos de conteo $\\Omega_A(E_A)=E_A^{N_A}$ y $\\Omega_B(E_B)=E_B^{N_B}$ (potencias de la energía, con $N_A$, $N_B$ grandes) comparten energía total fija $E=E_A+E_B$. (a) Escriba el $\\Omega$ del compuesto. (b) Encuentre la energía de equilibrio $E_A^*$ maximizando $\\ln\\Omega$. (c) Interprete el resultado: ¿qué reparto gana y qué miden $N_A$ y $N_B$? ¿Qué ecuación de la Nota 13 está ejercitando?',
      hint: 'Maximiza ln Ω, no Ω: N_A ln E_A + N_B ln(E − E_A).',
      solution: [
        '**(a)** El compuesto multiplica: $\\Omega(E_A)=\\Omega_A(E_A)\\,\\Omega_B(E-E_A)=E_A^{N_A}(E-E_A)^{N_B}$, como función de la energía que se reparte. Es la estructura del ejemplo $E=5$ de la pág. 7, ahora con Ω continuos.',
        '**(b)** Maximizar $\\ln\\Omega=N_A\\ln E_A+N_B\\ln(E-E_A)$: $\\frac{d\\ln\\Omega}{dE_A}=\\frac{N_A}{E_A}-\\frac{N_B}{E-E_A}=0$, de donde $\\frac{N_A}{E_A^*}=\\frac{N_B}{E-E_A^*}=\\frac{N_B}{E_B^*}$. Despejando: $E_A^*=\\frac{N_A}{N_A+N_B}E$ y $E_B^*=\\frac{N_B}{N_A+N_B}E$.',
        '**(c)** El reparto ganador es **proporcional a los tamaños**: cada sistema retiene energía en proporción a su $N$. La condición $\\frac{N_A}{E_A^*}=\\frac{N_B}{E_B^*}$ dice que en el equilibrio las pendientes de $\\ln\\Omega$ se igualan — y como $\\left.\\frac{\\partial S}{\\partial E}\\right)_{V,N}=\\frac1T$, esa igualdad ES $T_A=T_B$: el equilibrio térmico como igualación de pendientes del conteo. El ejercicio integra el producto $\\Omega_1\\Omega_2$, el máximo $d\\ln\\Omega=0$ y la lectura termodinámica de la pág. 8 — el argumento completo de $S=k\\ln\\Omega$ aplicado de punta a punta.',
      ],
    },
  ],

  applications: [
    'La **entropía del gas ideal** es la aplicación inmediata: la nota la deja arrancada en sus págs. 10–11 y las Notas 13p, 13pp y 15 la completan — $S(E,V,N)=Nk\\left[\\frac32+\\ln\\left\\{\\frac V{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]$, la forma proto-Sackur–Tetrode.',
    'La **celda $h^3$** reaparece en todo el curso como criterio de degeneración cuántica: comparada con la longitud de onda térmica $\\lambda=\\sqrt{2\\pi\\hbar^2/mk_BT}$ de las Notas 18p/25, decide si un gas es clásico ($n\\lambda^3\\ll1$) o cuántico ($n\\lambda^3\\gtrsim1$) — la puerta de los gases de Fermi y de Bose.',
    'La **tercera ley con matiz**: la lectura $\\Omega(T\\to0)=1\\Rightarrow S=0$ tiene su contraprueba experimental en las entropías residuales (hielo, aleaciones, cristales moleculares con $g$ configuraciones casi degeneradas): $S_0=k\\ln g>0$ — el mismo conteo, ahora diciendo cuándo falla.',
    'El área $\\oint p\\,dq=E/\\nu$ del oscilador es la **cuantización tipo Bohr–Sommerfeld** ($\\oint p\\,dq=nh$): el puente histórico entre «región del espacio de fases» y «número de estados cuánticos» que la nota usa como ancla microscópica de la celda $h^{3N}$.',
  ],

  synthesis: [
    'Un **microestado** es un punto de $\\mathbb R^{6N}$; su magnitud (un mol trae $\\sim10^{23}$ partículas ⇒ $\\sim6\\times10^{23}$ dimensiones) obliga a contar con **geometría** — volúmenes $\\omega$ y superficies $\\sigma$ — y no enumerando puntos.',
    'La energía se conserva ($[H,H]=0$): el sistema vive sobre la superficie $H=E$, físicamente la capa $E\\le H\\le E+\\Delta E$ — por eso el conteo es $\\Omega(E,V,N)$ a energía fija.',
    'Cavalieri conecta lo difícil con lo fácil: $\\sigma(E)=\\frac{\\partial\\omega}{\\partial E}$, con la analogía $\\frac43\\pi R^3\\to4\\pi R^2$ como patrón verificable antes de generalizar a $3N$ dimensiones.',
    'Ω **multiplica** al componer y ln Ω **suma**; ambas se maximizan en el equilibrio ⇒ $S=k\\ln\\Omega$ — la ecuación fundamental que vuelve calculable la entropía y derivable el edificio termodinámico ($\\frac1T$, $\\frac PT$, $-\\frac\\mu T$).',
    'El principio de incertidumbre fija la celda $h^{3N}$: el espacio de fases cuántico se descompone en un número FINITO de celdas — un microestado por celda. La tercera ley se lee como $\\Omega=1$ (con entropía residual $k\\ln g$ si el estado fundamental es $g$-veces degenerado).',
    'La elipse del oscilador y su área $\\oint p\\,dq=E/\\nu$ son el prototipo en miniatura del programa: **contar estados es medir regiones del espacio de fases** — la idea que el resto del curso escala a $6N$ dimensiones.',
  ],

  date: '20-3-2025',
  syllabus: 'U2 · Tema 15',
  provenance:
    'Base: Nota 13 del profesor (clase del 20-3-2025, 11 págs.) — análisis statistical-knowledge/notes/NOTA_13.md y transcripción TRANS-L1-N13.md. El cuerpo de la clase (viñeta, montaje, derivación, pistas) sigue el apunte página a página; los objetivos, la síntesis y los ejemplos 1–2 (el oscilador y el conteo E=5, arrancados por el profesor en clase y aquí completados) son desarrollo didáctico propio conforme a la orientación registrada en DIDACTIC_ORIENTATION.md.',
}
