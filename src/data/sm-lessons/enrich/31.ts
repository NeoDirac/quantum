// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 31 «Heat Capacity and Phase Transtion BEC»
// ══════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (notes/31.ts, sm-31) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 31 del
// profesor (8 págs., sin fecha visible — entre la 30 y la 32, mayo de 2025),
// analizada en notes/NOTA_31.md y transcrita en transcripts/TRANS-L3-N31.md.
// El ejemplo 1 desarrolla la anotación del propio profesor (el αT^{3/2} del
// gráfico de la pág. 2); el ejemplo 3 es la lectura física del cierre del
// He-4 (pág. 8) que el apunte deja en el dibujo. El ejemplo 2 y los cuatro
// ejercicios desarrollan las lagunas §F registradas del análisis (las
// constantes A y B, la reconstrucción del término de arrastre, el empalme en
// T_c, el dominio de la z del condensado) y los «ejercicios representativos
// a preparar» de DIDACTIC_ORIENTATION.md — los números-firma del módulo de
// examen (pico 1.93·Nk_B, salto 3.66·Nk_B/T_c) vienen de esa sección.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_31: SmLessonEnrichment = {
  objectives: [
    'Derivar la capacidad calorífica del gas de Bose ideal desde $\\frac EV=\\frac32\\frac{k_BT}{\\lambda^3}g_{5/2}(z)$ con la regla de la cadena, identificando el término explícito (de $T$) y el término de arrastre (de $z(T)$).',
    'Establecer la ley $T^{3/2}$ bajo $T_c$ — $\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}\\zeta(5/2)$ — y comprender por qué el condensado la fabrica: $z$ clavado en $1-\\frac1N$ (Nota 30).',
    'Manejar la escalera de polilogaritmos $\\frac d{dz}g_n=\\frac1zg_{n-1}$ hasta la divergencia $g_{1/2}(z)\\sim z(1-z)^{-1/2}$, dominando la sustitución $U=\\sqrt{\\frac x{1-z}}$ que la aísla.',
    'Reconstruir el comportamiento de la fugacidad cerca de la transición, $z\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$, y ensamblar el perfil completo de $C_V$: pico en $T_c$, corrección negativa y asíntota clásica $\\frac32R$.',
    'Formular el límite conceptual del modelo ideal: la conexión (no identidad) entre BEC y superfluidez, la curva λ del He-4 y la exigencia de interacciones que abre la Nota 32.',
  ],

  examples: [
    {
      id: 'ex31-1',
      title: 'El pico del gráfico del profesor: αT^{3/2} evaluado en T_c',
      source: 'professor',
      statement:
        'El gráfico de la pág. 2 anota $C_V/V\\approx\\alpha T^{3/2}$ con el pico marcado en $\\alpha T_c^{3/2}$ (el mismo que la pág. 7 dibuja ya con su asíntota).\n(a) Calcule $\\alpha$ explícitamente desde la ley $T^{3/2}$.\n(b) Exprese el pico en función de $N$ (use la definición de $T_c$ de la Nota 30).\n(c) Compare el pico con la asíntota clásica $\\frac32Nk_B$: ¿en qué porcentaje la excede?',
      solution: [
        '**(a) El coeficiente de la ley.** Bajo $T_c$ la nota deja $\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}\\zeta(5/2)$ — comparando con $\\alpha T^{3/2}$: $\\alpha=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}\\zeta(5/2)$, con $\\zeta(5/2)=1.341$. Es la pendiente con la que la curva del profesor arranca del origen.',
        '**(b) El pico en unidades de Nk_B.** En $T=T_c$: $\\frac{C_V(T_c)}V=\\alpha T_c^{3/2}$. La definición de $T_c$ (Nota 30) re-escrita es $\\frac NV=\\zeta(3/2)\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T_c^{3/2}$ — exactamente el MISMO bloque de constantes que trae $\\alpha$. Sustituyendo:\n$$C_V(T_c)=\\frac{15}4\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B=\\frac{15}4\\cdot\\frac{1.341}{2.612}\\,Nk_B\\approx1.93\\,Nk_B$$\nUno de los números-firma del curso (tarjeta de repaso del módulo de examen): el pico mide casi $2Nk_B$.',
        '**(c) El exceso sobre la asíntota.** La asíntota clásica es $\\frac32Nk_B=1.5Nk_B$; el cociente pico/asíntota es $\\frac{1.93}{1.50}\\approx1.28$: el pico excede en un $\\approx28\\%$ el valor clásico. La estadística cuántica se nota MÁS aquí que en la presión (donde el virial de la Nota 30 era $-\\frac{\\lambda^3N}{4\\sqrt2V}$, minúsculo a baja densidad): la capacidad calorífica amplifica la firma de Bose. En el lado frío el decaimiento es limpio: $C_V(T)=1.93Nk_B\\left(\\frac T{T_c}\\right)^{3/2}$, de modo que a $T=T_c/2$ ya vale apenas $\\approx0.68Nk_B$.',
      ],
      result: 'C_V(T_c)=\\frac{15}4\\,\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\,Nk_B\\approx1.93\\,Nk_B\\qquad\\left(\\frac{\\text{pico}}{\\text{asíntota}}=\\frac{1.93}{1.50}\\approx1.28\\right)',
    },
    {
      id: 'ex31-2',
      title: 'Las constantes que el apunte deja sin definir: A y B',
      source: 'complement',
      statement:
        'El apunte introduce $g_{3/2}(z)\\cong\\zeta(3/2)+A(1-z)^{1/2}$ y $z\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$ sin dar $A$ ni $B$ (la laguna está registrada en el análisis de la nota).\n(a) Evalúe la integral $\\arctan$ de la pág. 5 y fije la constante de la divergencia de $g_{1/2}$.\n(b) Integre $\\frac d{dz}g_{3/2}=\\frac1zg_{1/2}$ y obtenga $A$ — con su signo.\n(c) Obtenga $B$ y su valor numérico.',
      solution: [
        '**(a) La divergencia con su constante.** Del cálculo de la pág. 5: $g_{1/2}(z)=\\frac{2z}{\\sqrt{1-z}}\\frac1{\\Gamma(1/2)}\\int_0^{\\sqrt{\\epsilon/(1-z)}}\\frac{dU}{1+U^2}+\\cdots$ Cuando $z\\to1$, el límite superior $\\sqrt{\\frac{\\epsilon}{1-z}}\\to\\infty$ y la integral tiende a $\\arctan(\\infty)=\\frac\\pi2$; con $\\Gamma(1/2)=\\sqrt\\pi$ (Nota 13pp):\n$$g_{1/2}(z)\\approx\\frac{2z}{\\sqrt{1-z}}\\cdot\\frac{\\pi/2}{\\sqrt\\pi}=z\\sqrt{\\frac{\\pi}{1-z}}$$\nLa forma del apunte, $z(1-z)^{-1/2}$, absorbe el $\\sqrt\\pi$ en la constante $A$.',
        '**(b) A con su signo.** Integrando la escalera con $z\\approx1$: $\\frac{d\\,g_{3/2}}{dz}=\\frac1zg_{1/2}(z)\\approx\\sqrt\\pi\\,(1-z)^{-1/2}$. Integrando entre $z$ y 1: $\\int_z^1(1-z\')^{-1/2}dz\'=2(1-z)^{1/2}$, luego\n$$g_{3/2}(z)=\\zeta(3/2)-2\\sqrt\\pi\\,(1-z)^{1/2}$$\ny comparando con la forma del apunte: $A=-2\\sqrt\\pi$ — NEGATIVO, como debe ser: para $z<1$, $g_{3/2}(z)$ está por debajo de $\\zeta(3/2)$ (el «+» del apunte funciona precisamente porque $A$ absorbe el signo menos).',
        '**(c) B y su valor.** Con $\\frac NV\\lambda^3=\\zeta(3/2)\\left(\\frac{T_c}T\\right)^{3/2}$: $1-z=\\frac{\\zeta(3/2)^2}{A^2}\\left(1-\\left(\\frac{T_c}T\\right)^{3/2}\\right)^2$ y, cerca de $T_c$, $1-\\left(\\frac{T_c}T\\right)^{3/2}\\approx\\frac32\\frac{T-T_c}{T_c}$, así que\n$$B=\\frac94\\,\\frac{\\zeta(3/2)^2}{A^2}=\\frac{9\\,\\zeta(3/2)^2}{16\\pi}\\approx1.22$$\nCerquita de $T_c$ la fugacidad apenas se mueve: a un 10% por encima de $T_c$, $z\\approx1-1.22\\times0.01\\approx0.988$ — y esa lentitud cuadrática es la que fabrica la cúspide de $C_V$.',
      ],
      result: 'A=-2\\sqrt\\pi,\\qquad B=\\frac{9\\,\\zeta(3/2)^2}{16\\pi}\\approx1.22\\qquad\\Rightarrow\\qquad z\\approx1-1.22\\left(\\frac{T-T_c}{T_c}\\right)^2',
    },
    {
      id: 'ex31-3',
      title: 'La curva λ del He-4 contra el pico ideal',
      source: 'professor',
      statement:
        'La pág. 8 cierra la nota con el He-4: bosón ($2e^+\\ 2p^+\\ 2n$), curva λ a baja temperatura y el veredicto «BEC is not a superfluid».\n(a) ¿Qué tiene de correcto equiparar la curva λ con la del pico ideal, y qué NO?\n(b) ¿Por qué el pico real es más alto y más estrecho que el del gas ideal?\n(c) Compare con la frase del material de referencia (Schwartz, Nota 30p, pág. 9): «liquid ⁴He … forms a Bose-Einstein condensate called a superfluid».',
      solution: [
        '**(a) Lo que se parece y lo que no.** Lo correcto: el He-4 ES un bosón (seis fermiones — 2 protones, 2 neutrones, 2 electrones — cuyos espines suman entero), y su $C_V$ contra $T$ tiene la MISMA estructura que la del gas ideal: sube a baja temperatura, hace un pico agudo en su temperatura de transición y relaja a valores clásicos. Lo que NO es correcto: la identidad de mecanismos. El pico del gas ideal es una CÚSPIDE suave (la transición suave de un modelo sin interacciones); la curva λ del He-4 es una singularidad mucho más violenta de su transición súper-fluida.',
        '**(b) Interacciones.** El apunte lo dice sin rodeos: «Superfluidity is a consequence of the arbitrarily weak interactions (repulsive)». Unas interacciones repulsivas — aunque sean débiles — re-organizan el espectro del líquido y vuelven mucho más aguda la transición; el gas ideal carece de ese mecanismo. El dibujo del profesor lo registra: el pico del He-4 dibujado más alto y más puntiagudo que el del gas ideal — el registro gráfico de la diferencia, sin comentario verbal.',
        '**(c) El matiz sobre Schwartz.** La frase de la 30p equipara: el He-4 «forms a Bose-Einstein condensate called a superfluid». El profesor corrige el matiz: la CONEXIÓN es real («There is a close connection between Bose-Einstein Condensation and superfluids»), pero la identidad NO — «BEC is not a superfluid»: hay condensación sin superfluidez (el gas ideal de las Notas 29–31) y la superfluidez exige interacciones. En el He-4 hay interacciones, y «the treatment requires techniques of Stat. Mech. which include interactions» — el programa que la Nota 32 abre con la matriz densidad.',
      ],
      result: '\\text{BEC}\\neq\\text{superfluido}:\\ \\text{la superfluidez exige interacciones repulsivas (aunque sean arbitrariamente débiles)}',
    },
  ],

  exercises: [
    {
      id: 'ej31-1',
      title: 'Los dos registros de la fugacidad',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'La pág. 7 escribe la fugacidad desde el condensado: $z=\\left(1+\\frac1{n^{(0)}_{BE}}\\right)^{-1}=\\left(1+\\frac1N\\frac1{1-(T/T_c)^{3/2}}\\right)^{-1}$.\n(a) Muestre que es el mismo registro de la Nota 30 ($n^{(0)}_{BE}=\\frac z{1-z}$, pág. 6).\n(b) Verifique que reproduce $z\\to1-\\frac1N$ cuando $T\\to0$.\n(c) Explore su dominio de validez: ¿qué le pasa cuando $T\\to T_c^-$, y qué registro manda allí?',
      hint: 'Despeje n^{(0)} desde la fórmula del apunte y compárela con la de la Nota 30; luego mire los límites del denominador.',
      solution: [
        '**(a) El mismo registro.** Despejando: $z=\\frac{n^{(0)}}{1+n^{(0)}}$ ⇒ $z\\left(1+n^{(0)}\\right)=n^{(0)}$ ⇒ $z=n^{(0)}\\left(1-z\\right)$, es decir $n^{(0)}=\\frac z{1-z}$ — exactamente la ocupación del nivel 0 de la Nota 30, pág. 6. La pág. 7 de la 31 solo la lee al revés: la fugacidad como función del condensado en lugar del condensado como función de la fugacidad.',
        '**(b) El límite T→0.** Con $T\\to0$: $(T/T_c)^{3/2}\\to0$, luego $z=\\left(1+\\frac1N\\right)^{-1}=\\frac{N}{N+1}=1-\\frac1{N+1}\\approx1-\\frac1N$ — el valor de la Nota 30, pág. 7 (la diferencia entre $\\frac1N$ y $\\frac1{N+1}$ es el redondeo de una unidad en $N\\sim10^{23}$).',
        '**(c) El dominio.** Cuando $T\\to T_c^-$: $(T/T_c)^{3/2}\\to1$ y el denominador $1-(T/T_c)^{3/2}\\to0$, de modo que la fórmula enviaría $z\\to0$ — absurdo bajo $T_c$, donde $z$ está pegado a $1-\\frac1N$. El registro $n^{(0)}=\\frac z{1-z}$ solo puede invertirse donde el condensado es a la vez real y MACROSCÓPICO ($n^{(0)}\\gg1$): bien adentro de la fase condensada. Cerca de $T_c$ manda el otro registro de la pág. 6, $z\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$ (sobre $T_c$) y $z=1-\\frac1N$ (debajo): el apunte deja los dos como complementarios, y el análisis de la nota registra el dominio como laguna a explicitar.',
      ],
    },
    {
      id: 'ej31-2',
      title: 'La escalera y el empalme en T_c',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        '(a) Derive $\\frac d{dz}g_n=\\frac1zg_{n-1}$ desde la serie y tabule la escalera $g_{7/2}\\to g_{5/2}\\to g_{3/2}\\to g_{1/2}$: valor o comportamiento de cada peldaño en $z\\to1$.\n(b) Verifique el empalme de $C_V$ en $T_c$: que la ley $T^{3/2}$ evaluada en $T_c$ se re-escribe $\\frac{15}4\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B$, y que el término de arrastre tiende a 0 al acercarse desde arriba.',
      hint: 'Para el empalme: sustituye N/V = ζ(3/2)(mk_B/2πħ²)^{3/2}T_c^{3/2} (la definición de T_c) y recuerda que el arrastre lleva 1/g_{1/2}.',
      solution: [
        '**(a) La escalera.** Derivando $g_n(z)=\\sum_m\\frac{z^m}{m^n}$ término a término: $\\frac{d\\,g_n}{dz}=\\sum_m\\frac{m\\,z^{m-1}}{m^n}=\\frac1z\\sum_m\\frac{z^m}{m^{n-1}}=\\frac1zg_{n-1}$. Los peldaños en $z\\to1$: $g_{7/2}(1)=\\zeta(7/2)\\approx1.13$ (finito), $g_{5/2}(1)=\\zeta(5/2)=1.341$ (finito), $g_{3/2}(1)=\\zeta(3/2)=2.612$ (finito), $g_{1/2}(z)\\sim z(1-z)^{-1/2}$ (DIVERGE). La escalera se rompe justo en el peldaño que el análisis de $C_V$ necesita cerca de $T_c$.',
        '**(b) El empalme desde abajo.** En $T_c$: $\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T_c^{3/2}\\zeta(5/2)$. La definición de $T_c$ re-escrita es $\\frac NV=\\zeta(3/2)\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T_c^{3/2}$ — el mismo grupo de constantes: $\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T_c^{3/2}=\\frac NV\\frac1{\\zeta(3/2)}$, así que $C_V(T_c)=\\frac{15}4\\frac{\\zeta(5/2)}{\\zeta(3/2)}Nk_B\\approx1.93Nk_B$ — continuo con la ley $T^{3/2}$ que llega desde abajo.',
        '**(b′) El empalme desde arriba.** Sobre $T_c$, derivando la ecuación de número $n\\lambda^3=g_{3/2}(z)$ a $n$ fija (con $\\lambda^3\\propto T^{-3/2}$): $\\frac1zg_{1/2}\\frac{dz}{dT}=-\\frac3{2T}g_{3/2}$, es decir $\\frac{dz}{dT}=-\\frac{3zg_{3/2}}{2Tg_{1/2}}$. Sustituyendo en el término de arrastre de la pág. 1:\n$$\\frac32k_BT\\lambda^{-3}\\frac1zg_{3/2}\\frac{dz}{dT}=-\\frac94k_B\\lambda^{-3}\\frac{g_{3/2}^2}{g_{1/2}}\\xrightarrow[T\\to T_c^+]{}0$$\nporque $g_{1/2}\\to\\infty$: el arrastre se apaga solo al llegar a $T_c$ y $C_V(T_c^+)=\\frac{15}4k_B\\lambda_c^{-3}\\zeta(5/2)=C_V(T_c^-)$ ✓. La curva es CONTINUA en $T_c$; lo que salta es su pendiente (la cúspide del ejercicio integrador).',
      ],
    },
    {
      id: 'ej31-3',
      title: 'La ley T^{3/2} en el laboratorio: ⁸⁷Rb en JILA',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'El gas de la Nota 30p: ⁸⁷Rb, $T_c\\approx170$ nK en el experimento del JILA (1995, Nobel 2001). Supóngalo uniforme con esa $T_c$.\n(a) Escriba $C_V/Nk_B$ bajo $T_c$ y evalúela en $T=T_c/2$.\n(b) ¿A qué temperatura alcanza la curva la MITAD del pico?\n(c) ¿En qué porcentaje excede el pico a la asíntota clásica?',
      hint: 'Bajo T_c todo es proporcional a (T/T_c)^{3/2}: los tres apartados son comparaciones de esa potencia.',
      solution: [
        '**(a) El valor a media temperatura.** Bajo $T_c$: $\\frac{C_V}{Nk_B}=\\frac{15}4\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\left(\\frac T{T_c}\\right)^{3/2}=1.93\\left(\\frac T{T_c}\\right)^{3/2}$. En $T=T_c/2$: $1.93\\times(0.5)^{3/2}=1.93\\times0.354\\approx0.68$ — apenas un tercio del pico: la curva es cóncava y creciente, se dispara al final.',
        '**(b) La mitad del pico.** $\\frac{C_V(T)}{C_V(T_c)}=\\left(\\frac T{T_c}\\right)^{3/2}=\\frac12$ ⇒ $T=T_c\\,2^{-2/3}=0.63\\,T_c\\approx107$ nK. La mitad del pico NO está a media temperatura: la curva ya pasa la mitad de su altura al 63% de $T_c$. (La $T_c$ concreta solo entra en este apartado: en los cocientes se cancela.)',
        '**(c) El exceso.** Pico $1.93Nk_B$ frente a asíntota $1.5Nk_B$: $\\frac{1.93}{1.5}\\approx1.28$ — el pico excede en $\\approx28\\%$ el valor clásico. La estadística de Bose se nota más en el calor que en la ecuación de estado: a baja densidad el virial de la Nota 30 era minúsculo, y en cambio este exceso del 28% no se apaga con la densidad (es un cociente de potencias de $T$).',
      ],
    },
    {
      id: 'ej31-4',
      title: 'La cúspide de T_c: continuidad y salto de pendiente',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La pág. 6 deja el perfil como $C_V=V\\frac{15}4k_Bg_{5/2}(z)-b\\left(\\frac{T-T_c}{T_c}\\right)^2$ sin reconstruir la conexión con el término de arrastre (laguna registrada del apunte). Complétela.\n(a) Muestre que sobre $T_c$ el término de arrastre vale $-\\frac94k_B\\lambda^{-3}\\frac{g_{3/2}^2}{g_{1/2}}$.\n(b) Expándalo cerca de $T_c^+$ junto con el primer término y verifique que $C_V$ es CONTINUA.\n(c) Calcule el salto de pendiente en $T_c$ y compárelo con el número-firma del curso ($3.66\\,Nk_B/T_c$).\n(d) Discuta: ¿qué orden de transición es la BEC del gas ideal?',
      hint: 'Necesitarás g_{3/2}(z) ≅ ζ(3/2) − 2√π(1−z)^{1/2}, z ≅ 1 − B((T−T_c)/T_c)² con B = 9ζ(3/2)²/16π, y sobre T_c: (1−z)^{1/2} = √B·(T−T_c)/T_c.',
      solution: [
        '**(a) El arrastre re-escrito.** Con la ecuación de número $n\\lambda^3=g_{3/2}(z)$ a $n$ fija: derivando, $\\frac{dz}{dT}=-\\frac{3zg_{3/2}}{2Tg_{1/2}}$ (ejercicio anterior). Sustituyendo en el término de arrastre de la pág. 1:\n$$\\text{arrastre}=\\frac32k_BT\\lambda^{-3}\\frac1zg_{3/2}\\left(-\\frac{3zg_{3/2}}{2Tg_{1/2}}\\right)=-\\frac94k_B\\lambda^{-3}\\frac{g_{3/2}^2}{g_{1/2}}$$\n— negativo, como anunciaba la pág. 7.',
        '**(b) La continuidad.** Sobre $T_c$, con $\\tau=\\frac{T-T_c}{T_c}$: $g_{1/2}\\approx\\sqrt\\pi(1-z)^{-1/2}$ y $z\\cong1-B\\tau^2$ dan $(1-z)^{1/2}=\\sqrt B\\,\\tau$, así que el arrastre tiende a $-\\frac94k_B\\lambda_c^{-3}\\zeta(3/2)^2\\frac{\\sqrt B}{\\sqrt\\pi}\\tau\\to0$: al llegar a $T_c^+$ se apaga y $C_V\\to\\frac{15}4k_B\\lambda_c^{-3}\\zeta(5/2)=C_V(T_c^-)$ — la curva es CONTINUA: el pico no es un salto, es una cúspide.',
        '**(c) El salto de pendiente.** El primer término expandido: $\\lambda^{-3}=\\lambda_c^{-3}\\left(1+\\frac32\\tau\\right)$ y $g_{5/2}(z)=\\zeta(5/2)-\\zeta(3/2)B\\tau^2$. Junto con el arrastre lineal, y dividiendo entre $Nk_B=Vk_B\\lambda_c^{-3}\\zeta(3/2)$:\n$$\\frac{C_V}{Nk_B}\\approx1.93+\\left(\\frac{45}8\\frac{\\zeta(5/2)}{\\zeta(3/2)}-\\frac94\\zeta(3/2)\\frac{\\sqrt B}{\\sqrt\\pi}\\right)\\tau+\\cdots$$\nNuméricamente: $\\frac{45}8\\cdot0.513\\approx2.89$ y $\\frac94\\cdot2.612\\cdot0.624\\approx3.67$, luego la pendiente justo encima de $T_c$ es $2.89-3.67=-0.78$ (en unidades $Nk_B/T_c$), mientras que justo debajo vale $\\frac{45}8\\frac{\\zeta(5/2)}{\\zeta(3/2)}\\approx2.89$. El salto: $2.89+0.78=3.66\\,Nk_B/T_c$ — el número-firma del curso.',
        '**(d) ¿Qué orden?** $C_V$ es continua en $T_c$ pero su primera derivada salta ($\\approx3.66\\,Nk_B/T_c$): en la clasificación de Ehrenfest, una transición de tercer orden (así la registra el análisis de la nota en su laguna: el apunte no lo dice, lo deja como discusión). La curva λ real del He-4 — con su pico mucho más alto y más estrecho — muestra lo que las interacciones le hacen a esta cúspide tan suave: en el líquido la singularidad es de otro carácter, y por eso el profesor insiste: «BEC is not a superfluid».',
      ],
    },
  ],

  applications: [
    'La **curva λ del He-4** (transición súper-fluida a 2.17 K, con $C_V$ del orden de 10 J·mol⁻¹·K⁻¹ en el pico — dato experimental registrado en el análisis de la nota, no en el apunte): es el laboratorio comparativo natural de esta clase — misma silueta que la curva ideal, pico más alto y más estrecho, y la explicación (interacciones) que el veredicto de la pág. 8 enmarca.',
    'Los **números-firma del módulo de examen**: $\\zeta(5/2)=1.341$ se une a $\\zeta(3/2)=2.612$, $\\zeta(2)=\\frac{\\pi^2}6$ y $\\zeta(4)=\\frac{\\pi^4}{90}$ — la familia ζ completa del curso como lenguaje unificado de fotones, fonones, electrones y bosones; con el pico $1.93Nk_B$ y el salto $3.66\\,Nk_B/T_c$ como tarjetas de repaso.',
    'La **cúspide de $C_V$** es uno de los problemas-techo del material de práctica del curso (el «BEC Study Problems» del módulo final): esta clase es su preparación directa — la continuidad, el salto de pendiente y el orden de la transición son exactamente lo que allí se pregunta.',
    'El **patrón del curso completo**: $C_V(T)$ con transición y asíntota clásica — Einstein (Nota 20: congelamiento → 3R), Debye (Nota 24: $T^3$ → 3R), Bose ideal (esta nota: $T^{3/2}$ → $\\frac32R$): la misma gráfica como herramienta de comparación entre modelos, ahora con la estadística como único interruptor (el espejo del bloque Fermi 25–27).',
  ],

  synthesis: [
    'E depende DOS veces de $T$: explícita ($T^{5/2}$ vía $\\lambda^{-3}$) e implícita ($z(T)$) — por eso $C_V$ tiene dos términos, y cada uno vive en su régimen.',
    'Bajo $T_c$ el condensado clava la fugacidad: $z=1-\\frac1N$ (Nota 30), $\\frac{dz}{dT}\\approx0$, el arrastre se apaga — queda la ley $\\frac{C_V}V=\\frac{15}4k_B\\left(\\frac{mk_B}{2\\pi\\hbar^2}\\right)^{3/2}T^{3/2}\\zeta(5/2)$.',
    'La escalera $\\frac d{dz}g_n=\\frac1zg_{n-1}$ baja del 5/2 al 3/2 al 1/2 — y se rompe: $g_{1/2}(z)\\sim z(1-z)^{-1/2}$ es la divergencia que gobierna la transición (la sustitución $U=\\sqrt{\\frac x{1-z}}$ la aísla; completa el cálculo que la Nota 30 dejó a medias).',
    'Integrada, la divergencia da $z\\cong1-B\\left(\\frac{T-T_c}{T_c}\\right)^2$ — la fugacidad se despega de 1 cuadráticamente — y el perfil completo de $C_V$: $T^{3/2}$ desde el cero, pico continuo en $T_c$ ($\\approx1.93Nk_B$, cúspide), relajación a $\\frac32R$ («½R por grado de libertad»).',
    '«BEC is not a superfluid»: la condensación del gas ideal y la superfluidez del He-4 están conectadas pero no identificadas — la superfluidez exige interacciones repulsivas (arbitrariamente débiles), y el He-4 pide una ME con interacciones: la puerta que la Nota 32 abre.',
    'El bloque Bose queda cerrado como el espejo del Fermi: mismas herramientas (caja, DOS, $z$, ζ) con el signo del denominador como único interruptor — el curso entero en una sola familia de curvas $C_V(T)$.',
  ],

  date: 'sin fecha visible (mayo de 2025)',
  syllabus: 'U4 · Tema 32',
  provenance:
    'Base: Nota 31 del profesor (8 págs., sin fecha visible — entre la 30 y la 32, mayo de 2025) — análisis statistical-knowledge/notes/NOTA_31.md y transcripción TRANS-L3-N31.md. El cuerpo (viñeta, montaje, derivación, pistas) sigue el apunte página a página, incluidas sus constantes A y B sin definir y la forma esquemática del pico de la pág. 6. Las completaciones marcadas (A=−2√π, B=9ζ(3/2)²/16π≈1.22, la reconstrucción del término de arrastre, el pico 1.93·Nk_B y el salto 3.66·Nk_B/T_c, el dato experimental del He-4) desarrollan las lagunas §F registradas del análisis conforme a DIDACTIC_ORIENTATION.md — nada es ajeno a esas fuentes.',
}
