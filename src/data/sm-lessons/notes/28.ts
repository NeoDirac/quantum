// ════════════════════════════════════════════════════════════════════════════
// NOTA 28 — PARAMAGNETISM (clase completa — Lote 3)
// ════════════════════════════════════════════════════════════════════════════
// Base: Nota 28 del profesor (5 págs., sin fecha visible — ventana entre la 27,
// ~7-5-2025, y la 29, 15-5-2025), analizada en statistical-knowledge/notes/
// NOTA_28.md y transcrita en transcripts/TRANS-L3-N28.md. Cabecera (id, nota,
// originalTitle «Paramagnetism», lote 3, order 21, pages 5, figure, prerrequisitos
// 26–27–25) validada contra NOTES_INDEX.md. El cuerpo se construye SOLO a partir
// del análisis de la nota y la orientación de DIDACTIC_ORIENTATION.md (§Lote 3) +
// PROFESSOR_METHODOLOGY.md (§9) + topics/PARAMAGNETISM.md — nada se inventa.
//
// Fidelidad: los recuadros del profesor se citan como tales (M=μ_B(N↑−N↓), pág. 2;
// Currie, pág. 3; M≈μ_B²g(ε_F)B, pág. 4 — con g(ε_F) CIRCULADA y la flecha
// «distribution of electrons on the Fermi Surface»). Erratas del original
// conservadas y documentadas: «Currie's Law after Pierre Currie» (grafía del
// profesor, Curie ×2), la fracción «2/2» tachada y los «2e^{±βμ_BB}» de la pág. 4
// (patrón z↔2 del manuscrito, ya documentado en la 27), la grafía u por μ, la
// definición M=∂U/∂B sin el signo menos de la convención estándar (el resultado
// final es correcto porque la derivación va por N↑−N↓). Complementos marcados:
// el diamagnetismo de Landau (hueco consciente) y la función de Langevin.
// ════════════════════════════════════════════════════════════════════════════

import type { SmLesson } from '../types'

export const LESSON_28: SmLesson = {
  id: 'sm-28',
  nota: 'Nota 28',
  originalTitle: "Paramagnetism",
  lote: 3,
  order: 21,
  title: "Paramagnetismo: Curie a alta temperatura, Pauli a baja",
  tagline: "El gas de electrones en campo B̄: dos efectos, M=μ_B(N↑−N↓), la ley de Curie a alta T y la susceptibilidad constante de Pauli a baja T.",
  difficulty: 3,
  pages: 5,
  figure: 'sphere',
  vignette:
    'Cierra el **bloque de Fermi (25–28)** con su segunda propiedad macroscópica: después de la capacidad calorífica lineal de los metales (Nota 27), el gas de electrones responde ahora a un campo magnético $\\vec B$. La nota abre enumerando los DOS efectos posibles — la fuerza de Lorentz $\\vec F_L=\\vec v\\times\\vec B$ y el acoplamiento espín-campo $\\varepsilon_{spin}=\\mu_BB\\,m_s$ — y descarta el primero EN VIVO: la fuerza es perpendicular a $\\vec v$, no altera la energía cinética y por eso no entra en el balance. Todo el cálculo es espín. El resultado es una lección de método: el MISMO objeto (la susceptibilidad $\\chi$) entrega dos leyes físicamente distintas según el régimen — la **ley de Curie** $\\chi=\\frac{N\\mu_B^2}{kT}$ a alta temperatura y la **susceptibilidad constante de Pauli** $\\chi=\\mu_B^2g(\\varepsilon_F)$ a baja —, y es la estadística de Fermi la que mata la dependencia de Curie.\n\nLa maquinaria es exactamente la de las Notas 26–27: las dos orientaciones de espín son DOS gases de Fermi con espectros desplazados en $\\mp\\mu_BB$, la magnetización es el balance de momentos $M=\\mu_B(N_\\uparrow-N_\\downarrow)$ — recuadrado en la pág. 2 — y todo se expresa con las funciones $f_{3/2}(z)$ de la Nota 27. En el régimen clásico ($z\\ll1$) el primer término de la serie entrega $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ y de ahí la ley de Curie, recuadrada en la pág. 3 con la grafía del profesor «Currie\u2019s Law after Pierre Currie». En el degenerado ($\\beta\\mu\\gg1$), el término líder de la expansión de la Nota 27 más el binomio de Newton dejan $M\\approx\\mu_B^2g(\\varepsilon_F)B$ — recuadrado en la pág. 4 con $g(\\varepsilon_F)$ CIRCULADA y la flecha «distribution of electrons on the Fermi Surface»: el mismo $g(\\varepsilon_F)$ que produjo el $\\gamma T$ de la 27.\n\nLa lectura microscópica del cierre (pág. 5) es la postal del bloque: los electrones profundos no pueden voltear su espín (principio de Pauli) y SOLO los de la superficie de Fermi ganan energía alineándose — el mismo heurístico «solo la vecindad de $\\varepsilon_F$ responde» que explicó el $C_V$ lineal. Las dos propiedades del gas degenerado, $C_V=\\frac{\\pi^2}2Nk\\frac T{T_F}$ y $\\chi=\\mu_B^2g(\\varepsilon_F)$, salen del MISMO $g(\\varepsilon_F)$: la doble firma experimental del gas de Fermi. Con esta nota el bloque queda completo y el curso gira al espejo bosónico (Notas 29–31).',
  setup: [
    'El sistema: el gas de electrones de las Notas 26–27 (el metal como gas degenerado) sometido a un campo magnético externo $\\vec B$. Punto de partida literal de la pág. 1: «We describe the behavior of a gas of electrons in the presence of a magnetic field $\\vec B$. There are two effects».',
    'El efecto 1, la fuerza de Lorentz $\\vec F_L=\\vec v\\times\\vec B$: es perpendicular a la velocidad, no realiza trabajo y NO altera la energía cinética — por eso queda FUERA del balance energético del cálculo (el profesor la enumera y no la vuelve a usar: enseñar a separar lo que contribuye a la energía de lo que no).',
    'El efecto 2, el acoplamiento espín-campo: $\\varepsilon_{spin}=\\mu_BB\\,m_s$ (el apunte escribe «s_pin», con el subíndice partido), con el magnetón de Bohr\n$$\\mu_B=\\frac{|e|\\hbar}{2mc}$$\nen unidades gaussianas (la $c$ del denominador lo delata; en SI $\\mu_B=\\frac{|e|\\hbar}{2m}=9{.}274\\times10^{-24}$ J/T — misma magnitud, sin la $c$).',
    'Las dos orientaciones de espín: $|\\uparrow\\rangle$ y $|\\downarrow\\rangle$ (la transcripción lee «$|1\\rangle$» — las flechas del manuscrito leídas como 1: errata documentada). Las poblaciones $N_\\uparrow$ y $N_\\downarrow$ son DOS gases de Fermi con espectros desplazados: la orientación favorecida ve su energía bajada en $\\mu_BB$.',
    'Una línea de higiene notacional (el propio apunte convive convenciones): para el electrón el momento magnético es antiparalelo al espín por su carga negativa, así que el signo exacto de cada desplazamiento depende de esa convención — la pág. 1 escribe $m_s$ sin valor y la pág. 2 usa $s=\\pm1$ con $\\varepsilon_{\\uparrow,\\downarrow}=\\pm\\frac12\\mu_BB$ (equivalente a $m_s=\\pm\\frac12$): el PRODUCTO $\\mu_BB\\,m_s$ es el mismo, y los resultados finales ($M>0$, $\\chi>0$) no dependen de la elección.',
    'La definición de magnetización que usa la nota (pág. 2): «how the energy changes with respect to the magnetic field», $M=\\frac{\\partial U}{\\partial B}$ — el apunte omite el signo menos de la convención estándar ($M=-\\frac{\\partial F}{\\partial B}$); la omisión no afecta los resultados porque la derivación va por el balance $N_\\uparrow-N_\\downarrow$ y la energía de los espines alineados DECRECE al encender $B$.',
    'El lenguaje de la Nota 27: las funciones $f_{3/2}(z)$ con $z=e^{\\beta\\mu}$, la longitud de onda térmica $\\lambda=\\sqrt{\\frac{2\\pi\\hbar^2}{mk_BT}}$ y el conteo por orientación con $g_s=1$ (cada orientación de espín es un gas aparte: el $g_s=2$ global de la Nota 26 se reparte entre los dos gases).',
    'La expansión de baja temperatura de la Nota 27, citada tal cual en la pág. 4:\n$$f_n(z)=\\frac{(\\ln z)^n}{\\Gamma(n+1)}\\left(1+\\frac{\\pi^2}6\\frac{n(n-1)}{(\\ln z)^2}+\\cdots\\right)\\cong\\frac{(\\beta\\mu)^n}{\\Gamma(n+1)}\\qquad(\\beta\\mu\\gg1)$$\ncon $\\ln z=\\beta\\mu$; de la Nota 13pp, $\\Gamma(5/2)=\\frac34\\sqrt\\pi$.',
    'La magnitud de respuesta: la susceptibilidad $\\chi=\\frac{\\partial M}{\\partial B}$, «determines how the magnetization changes with the magnetic field». Cierre de la nota: si $\\chi>0$ el material es paramagnético — el criterio de signo.',
  ],
  derivation: {
    intro:
      'La cadena de la nota tiene un montaje común y una bifurcación. Montaje: los dos efectos del campo (y el descarte del primero), las poblaciones como dos gases de Fermi desplazados, la magnetización como balance de momentos y su escritura en el lenguaje $f_{3/2}$ de la Nota 27. Bifurcación: a alta temperatura y bajo campo ($z\\ll1$) la serie de $f$ colapsa a su primer término, el cociente de un sinh y un cosh entrega el $\\tanh$ y de él la ley de Curie; a baja temperatura ($\\beta\\mu\\gg1$) solo sobrevive el término líder de la expansión de Sommerfeld y el binomio de Newton deja a $g(\\varepsilon_F)$ al desnudo. El cierre es la lectura física: solo la superficie de Fermi puede re-orientarse.',
    steps: [
      {
        title: 'Los dos efectos del campo — y cuál entra en la energía',
        text: 'Un gas de electrones en $\\vec B$ sufre dos acciones: la fuerza de Lorentz $\\vec F_L=\\vec v\\times\\vec B$ y el acoplamiento del espín con el campo, $\\varepsilon_{spin}=\\mu_BB\\,m_s$. La decisión de método de la pág. 1: la Lorentz es perpendicular a $\\vec v$, el trabajo $\\vec F\\cdot d\\vec l$ es nulo y la energía cinética NO cambia — el efecto orbital queda fuera del balance energético. (El apunte lo enumera y lo abandona conscientemente: la respuesta orbital existe — los niveles de Landau — pero no es parte de esta nota.) Todo el paramagnetismo que sigue sale del espín.',
      },
      {
        title: 'Dos gases de Fermi con espectros desplazados',
        text: 'Con el acoplamiento espín-campo activo, cada orientación ve su propio espectro: el efecto es desplazar las energías en $\\mp\\mu_BB$ — la orientación favorecida baja, la otra sube. Las poblaciones de la pág. 1:\n$$\\frac{N_\\uparrow}V=\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int d\\varepsilon\\;\\frac{\\varepsilon^{1/2}}{e^{\\beta(\\varepsilon+\\mu_BB-\\mu)}+1},\\qquad\\frac{N_\\downarrow}V=\\frac1{4\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\int d\\varepsilon\\;\\frac{\\varepsilon^{1/2}}{e^{\\beta(\\varepsilon-\\mu_BB-\\mu)}+1}$$\n— DOS gases de Fermi: el $+1$ de Fermi-Dirac en el denominador y el desplazamiento $\\pm\\mu_BB$ actuando como un potencial químico distinto por orientación. (El signo de cada desplazamiento depende de la convención espín/momento del electron — ver el montaje; la estructura de dos gases desplazados es lo que queda.)',
      },
      {
        title: 'La magnetización como balance de momentos',
        text: '«An important physical quantity is how the energy changes with respect to the magnetic field»: $M=\\frac{\\partial U}{\\partial B}$ (la convención de la nota). El cálculo no va por la energía sino por el balance de momentos, y el resultado — **recuadrado en la pág. 2** — es\n$$M=\\mu_B(N_\\uparrow-N_\\downarrow)$$\nla magnetización total es el magnetón de Bohr por el desbalance poblacional entre orientaciones. La pág. 2 lo razona por energía de espín: cada orientación aporta $\\varepsilon_{\\uparrow}=+\\frac12\\mu_BB$ ($s=+1$) y $\\varepsilon_{\\downarrow}=-\\frac12\\mu_BB$ ($s=-1$), con números de ocupación $N_\\uparrow$ y $N_\\downarrow$.',
      },
      {
        title: 'El lenguaje f_{3/2} de la Nota 27',
        text: 'Cada población es un gas de Fermi con su fugacidad efectiva — el desplazamiento $\\mp\\mu_BB$ del espectro equivale a multiplicar $z$ por $e^{\\pm\\beta\\mu_BB}$. En las funciones de la Nota 27 (aquí $g_s=1$ por orientación):\n$$\\frac{N_{\\uparrow,\\downarrow}}V=\\frac1{\\lambda^3}\\,f_{3/2}\\!\\left(ze^{\\pm\\beta\\mu_BB}\\right)$$\nSustituyendo en el balance de momentos:\n$$M=\\mu_B(N_\\uparrow-N_\\downarrow)=\\frac{\\mu_BV}{\\lambda^3}\\left[f_{3/2}\\!\\left(ze^{\\beta\\mu_BB}\\right)-f_{3/2}\\!\\left(ze^{-\\beta\\mu_BB}\\right)\\right]$$\n— una sola línea, y todo el resto de la nota es evaluar esa diferencia en los dos regímenes.',
      },
      {
        title: 'Alta T y bajo B: el régimen z≪1',
        text: 'El subtítulo subrayado de la pág. 2: «High T and low B». En el régimen clásico $z\\ll1$ la serie de $f_{3/2}$ se trunca en su primer término, que ES el argumento: $f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)\\approx ze^{\\pm\\beta\\mu_BB}$ (el gas de Maxwell-Boltzmann que vive dentro de la función de Fermi). La diferencia de la pág. 3 se vuelve un sinh:\n$$M=\\frac{\\mu_BV}{\\lambda^3}\\,z\\left(e^{+\\beta\\mu_BB}-e^{-\\beta\\mu_BB}\\right)=\\frac{2\\mu_BVz}{\\lambda^3}\\,\\sinh(\\beta\\mu_BB)$$\n(La línea transcrita «$2e^{\\beta\\mu_BB}-2e^{-\\beta\\mu_BB}$» duplica el 2: desliz de lectura del manuscrito — el original lleva $z(e^{+}-e^{-})$, que es lo que produce el $2z\\sinh$ de la línea siguiente.)',
      },
      {
        title: 'El total y la división que da el tanh',
        text: 'El número total de electrones es la suma de las dos poblaciones, y en el mismo régimen $z\\ll1$:\n$$N=N_\\uparrow+N_\\downarrow\\cong\\frac{2Vz}{\\lambda^3}\\,\\cosh(\\beta\\mu_BB)$$\nLa pág. 3 divide miembro a miembro — el $2Vz$ se cancela y queda\n$$M=\\mu_BN\\tanh(\\beta\\mu_BB)$$\nla magnetización de Langevin de un conjunto de momentos $\\mu_B$ en competencia con el desorden térmico: saturada en $\\mu_BN$ cuando $\\beta\\mu_BB\\gg1$, lineal en $B$ cuando $\\beta\\mu_BB\\ll1$.',
      },
      {
        title: 'La serie del tanh y la ley de Curie',
        text: 'La susceptibilidad es $\\chi=\\frac{\\partial M}{\\partial B}$. Con la serie (escrita en la pág. 3)\n$$\\tanh(x)=x-\\frac{x^3}3+\\frac{2x^5}{15}+\\cdots$$\nla magnetización a bajo campo es $M\\cong\\mu_BN(\\beta\\mu_BB)$, y derivando en $B=0$:\n$$\\boxed{\\chi(B=0)=\\frac{N\\mu_B^2}{kT}}$$\n«Currie\u2019s Law after Pierre Currie» — recuadrado en la pág. 3, con la grafía del profesor (Currie por Curie, dos veces): la ley clásica $\\chi\\propto\\frac1T$ de Langevin/Curie. El desorden térmico desalinea a razón $1/T$.',
      },
      {
        title: 'El giro a baja T: el término líder de Sommerfeld',
        text: 'El subtítulo de la pág. 4: «Low T effects» — «we only need to keep the lowest term in» la expansión de la Nota 27. En el régimen degenerado $\\beta\\mu\\gg1$ ($\\ln z=\\beta\\mu$ grande), la expansión de Sommerfeld deja solo su término líder:\n$$f_n(z)\\cong\\frac{(\\ln z)^n}{\\Gamma(n+1)}=\\frac{(\\beta\\mu)^n}{\\Gamma(n+1)}$$\n(el apunte escribe la $\\mu$ como $u$ — su grafía habitual, documentada también en las Notas 29–30). Este término líder es TODO lo que sobrevive de la estadística: la corrección $\\frac{\\pi^2}6\\frac{n(n-1)}{(\\ln z)^2}$ y las demás se descartan.',
      },
      {
        title: 'Una fórmula por orientación',
        text: 'Aplicado a cada gas por separado (el argumento de $f_{3/2}$ es $ze^{\\pm\\beta\\mu_BB}$, y su logaritmo es $\\beta(\\mu\\pm\\mu_BB)$):\n$$\\frac{N_\\uparrow}V=\\frac1{\\lambda^3}f_{3/2}\\!\\left(ze^{+\\beta\\mu_BB}\\right)\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu+\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)},\\qquad\\frac{N_\\downarrow}V\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu-\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)}$$\n(Los «$2e^{\\pm\\beta\\mu_BB}$» de la transcripción son la $z$ manuscrita leída como 2 — el patrón z↔2 ya documentado en la Nota 27 — y la fracción «2/2» tachada es un factor que se cancela en el paso siguiente; erratas registradas que no se propagan.) El paso que ordena la pág. 4: «We substitute $\\mu=\\varepsilon_F$».',
      },
      {
        title: 'La identidad de Γ(5/2): del lenguaje λ al lenguaje de la caja',
        text: 'Para evaluar las potencias hay que convertir el prefactor $\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}$ al lenguaje de la Nota 26. Con $\\lambda^3=\\left(\\frac{2\\pi\\hbar^2}{mk_BT}\\right)^{3/2}$ y $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ (Nota 13pp), las potencias de $\\beta$ se cancelan y queda la identidad puente\n$$\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$$\nCon ella, la diferencia de momentos de la pág. 4 se escribe\n$$M=\\frac{\\mu_BV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\left[(\\varepsilon_F+\\mu_BB)^{3/2}-(\\varepsilon_F-\\mu_BB)^{3/2}\\right]$$\n— los DOS gases desplazados, ahora visibles como dos esferas de Fermi corridas en $\\mp\\mu_BB$.',
      },
      {
        title: 'El binomio de Newton: sobrevive g(ε_F)',
        text: 'Con $x=\\frac{\\mu_BB}{\\varepsilon_F}\\ll1$ (el campo desplaza poco la superficie), el binomio expande ambos términos:\n$$(\\varepsilon_F\\pm\\mu_BB)^{3/2}=\\varepsilon_F^{3/2}\\left(1\\pm\\tfrac32x+\\tfrac38x^2\\mp\\cdots\\right)$$\nEn la DIFERENCIA la parte par (los términos pares en $B$) se cancela y sobrevive el término lineal, $2\\cdot\\frac32x\\,\\varepsilon_F^{3/2}=3\\mu_BB\\,\\varepsilon_F^{1/2}$:\n$$M\\cong\\frac{\\mu_B^2}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}\\,B\\qquad\\Rightarrow\\qquad\\boxed{M\\approx\\mu_B^2\\,g(\\varepsilon_F)\\,B}$$\n— recuadrado en la pág. 4, con $g(\\varepsilon_F)$ CIRCULADA y la flecha del profesor: «distribution of electrons on the Fermi Surface». El factor $\\frac1{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}$ es exactamente la densidad de estados de la Nota 26 (con su $g_s=2$) evaluada en la superficie de Fermi: el objeto de la nota anterior es el que sobrevive.',
      },
      {
        title: 'Pauli: χ constante y la lectura microscópica',
        text: 'Derivando: $\\chi=\\frac{\\partial M}{\\partial B}=\\mu_B^2\\,g(\\varepsilon_F)$ — CONSTANTE, independiente de la temperatura (pág. 5). La interpretación es la lista de razones físicas de la pág. 5, literal del profesor: a bajas temperaturas los electrones están profundos bajo la superficie de Fermi; el principio de exclusión de Pauli NO les permite voltear el espín (si un espín se volcara $\\uparrow\\to\\downarrow$ ocuparía un nivel ya ocupado con el mismo espín); SOLO los electrones de la superficie de Fermi pueden ganar energía alineándose con el campo — debajo de la superficie todos los estados están ocupados y no pueden cambiar; ese alineamiento en la superficie se llama **paramagnetismo (Pauli)**. Y el cierre: si $\\chi>0$, el material es paramagnético.',
      },
    ],
  },
  keyResults: [
    { label: 'El magnetón de Bohr', latex: '\\mu_B=\\frac{|e|\\hbar}{2mc}', note: 'Unidades gaussianas (pág. 1); en SI, sin la c: 9.274×10⁻²⁴ J/T.' },
    { label: 'El balance de momentos', latex: 'M=\\mu_B(N_\\uparrow-N_\\downarrow)', note: 'Recuadrado, pág. 2 — la magnetización como desbalance poblacional.' },
    { label: 'Poblaciones desplazadas', latex: '\\frac{N_{\\uparrow,\\downarrow}}V=\\frac1{\\lambda^3}f_{3/2}\\!\\left(ze^{\\pm\\beta\\mu_BB}\\right)', note: 'Dos gases de Fermi (g_s=1 por orientación) — resultado clave de la Nota 27.' },
    { label: 'Magnetización a alta T', latex: 'M=\\mu_BN\\tanh(\\beta\\mu_BB)', note: 'Pág. 3 — el cociente de sinh y cosh; saturación μ_B N a campo alto, lineal a campo bajo.' },
    { label: 'Ley de Curie', latex: '\\chi(B=0)=\\frac{N\\mu_B^2}{kT}', note: 'Recuadrado, pág. 3 — «Currie\u2019s Law after Pierre Currie» (grafía del profesor): χ ∝ 1/T.' },
    { label: 'Magnetización a baja T', latex: 'M\\approx\\mu_B^2\\,g(\\varepsilon_F)\\,B', note: 'Recuadrado, pág. 4 — g(ε_F) circulada con la flecha «distribution of electrons on the Fermi Surface».' },
    { label: 'Susceptibilidad de Pauli', latex: '\\chi=\\mu_B^2\\,g(\\varepsilon_F)', note: 'Pág. 5 — CONSTANTE: la firma del gas degenerado (el mismo g(ε_F) del γT de la Nota 27).' },
  ],
  hints: [
    {
      id: 'h28-1',
      kind: 'reconocimiento',
      title: 'Los dos efectos del campo: cuál entra en la energía',
      text: 'La primera pregunta de cualquier cálculo con $\\vec B$: qué acciones tiene el campo y cuáles cambian la energía. La nota la responde en la pág. 1 con una enumeración y un descarte EN VIVO — el gesto de método más instructivo del bloque.',
      application: {
        steps: [
          { title: 'Enumera las dos acciones', text: '(1) La fuerza de Lorentz $\\vec F_L=\\vec v\\times\\vec B$ sobre cada carga en movimiento. (2) El acoplamiento del espín con el campo, $\\varepsilon_{spin}=\\mu_BB\\,m_s$ con $\\mu_B=\\frac{|e|\\hbar}{2mc}$ (gaussianas).' },
          { title: 'Pregúntale el trabajo a cada una', text: 'El trabajo es $\\vec F\\cdot d\\vec l$. La Lorentz es perpendicular a $\\vec v$: trabajo nulo, la energía cinética NO cambia — el efecto orbital no entra en el balance energético. El acoplamiento espín-campo, en cambio, es una ENERGÍA: desplaza niveles y pesa en la función de partición.' },
          { title: 'La lección de método', text: 'El profesor enumera el efecto 1 y nunca lo vuelve a usar: separar lo que contribuye a la energía de lo que no, ANTES de calcular. (La respuesta orbital existe — niveles de Landau — y es el hueco consciente de la nota; el complemento Landau–Lifshitz daría $\\chi_{total}=\\frac23\\mu_B^2g(\\varepsilon_F)$.)' },
        ],
      },
    },
    {
      id: 'h28-2',
      kind: 'planteamiento',
      title: 'Dos gases de Fermi desplazados',
      text: 'El montaje central: las dos orientaciones de espín son DOS gases de Fermi con espectros corridos en $\\mp\\mu_BB$. Entender QUÉ se desplaza (el espectro, equivalentemente el potencial químico por orientación) desbloquea toda la nota.',
      application: {
        steps: [
          { title: 'Escribe las dos poblaciones', text: 'Las integrales de la pág. 1 difieren SOLO en el signo del desplazamiento: $\\frac{N_{\\uparrow}}V\\propto\\int d\\varepsilon\\,\\frac{\\varepsilon^{1/2}}{e^{\\beta(\\varepsilon+\\mu_BB-\\mu)}+1}$ y la de $N_\\downarrow$ con $-\\mu_BB$. Mismo $+1$ fermiónico, distinta energía de referencia por orientación.' },
          { title: 'Reconoce la equivalencia', text: 'Un espectro corrido en $\\mp\\mu_BB$ con potencial químico $\\mu$ es lo mismo que el espectro original con fugacidad $ze^{\\pm\\beta\\mu_BB}$: por eso la pág. 2 puede escribir todo como $f_{3/2}\\left(ze^{\\pm\\beta\\mu_BB}\\right)$ — resultado clave de la Nota 27, aquí con $g_s=1$ POR ORIENTACIÓN (el $g_s=2$ de la 26 se reparte entre los dos gases).' },
          { title: 'Cuida la convención de signos', text: 'Para el electrón el momento es antiparalelo al espín (carga negativa): cuál orientación baja su energía depende de esa convención — el apunte convive $m_s=\\pm\\frac12$ (pág. 1) y $s=\\pm1$ con $\\varepsilon=\\pm\\frac12\\mu_BB$ (pág. 2), el producto es el mismo. Los resultados finales ($M>0$, $\\chi>0$) no dependen de ella.' },
        ],
      },
    },
    {
      id: 'h28-3',
      kind: 'tecnica',
      title: 'Alta T: f ≈ argumento y el cociente sinh/cosh',
      text: 'En $z\\ll1$ la serie de $f_{3/2}$ colapsa: su primer término ES el argumento. La diferencia de dos exponenciales es un sinh, la suma es un cosh, y el cociente lo es todo — la técnica de la pág. 3 completa.',
      application: {
        steps: [
          { title: 'Trunca la serie', text: '$f_{3/2}(ze^{\\pm\\beta\\mu_BB})\\approx ze^{\\pm\\beta\\mu_BB}$ — el límite de Maxwell-Boltzmann que vive dentro de la función de Fermi (el mismo que la Nota 27 usó para el régimen clásico).' },
          { title: 'Arma la diferencia y la suma', text: 'Diferencia (el numerador de M): $z(e^{+\\beta\\mu_BB}-e^{-\\beta\\mu_BB})=2z\\sinh(\\beta\\mu_BB)$, así que $M=\\frac{2\\mu_BVz}{\\lambda^3}\\sinh(\\beta\\mu_BB)$. Suma (el total): $N=\\frac{2Vz}{\\lambda^3}\\cosh(\\beta\\mu_BB)$.' },
          { title: 'Divide', text: '$\\frac MN=\\mu_B\\frac{\\sinh}{\\cosh}=\\mu_B\\tanh(\\beta\\mu_BB)$: el $2Vz$ — que contiene toda la información termodinámica del gas clásico — se cancela. El $\\tanh$ es pura competencia alineación/desorden térmico.' },
        ],
      },
    },
    {
      id: 'h28-4',
      kind: 'tecnica',
      title: 'La serie del tanh y la ley de Curie',
      text: 'La susceptibilidad pide derivar $M$ respecto a $B$ y evaluar en $B=0$. El tanh se expande, la derivada es inmediata y sale el recuadro de la pág. 3 — con el signo físico correcto ($\\chi>0$: paramagnetismo).',
      application: {
        steps: [
          { title: 'Expande el tanh', text: '$\\tanh x=x-\\frac{x^3}3+\\frac{2x^5}{15}+\\cdots$ (la serie de la pág. 3). A bajo campo, $M\\cong\\mu_BN\\,\\beta\\mu_B B$: lineal en $B$, de pendiente $\\mu_BN\\beta\\mu_B$.' },
          { title: 'Deriva en B=0', text: '$\\chi(B=0)=\\mu_BN\\,\\beta\\mu_B=\\frac{N\\mu_B^2}{kT}$ — el recuadro «Currie\u2019s Law after Pierre Currie» (grafía del profesor). El $kT$ del denominador ES el desorden térmico que desalinea.' },
          { title: 'Lée como clásico', text: 'La forma $\\frac{N\\mu_B^2}{kT}$ es la ley de Curie del magnetismo clásico de momentos independientes: a alta T la estadística de Fermi se apaga y sobrevive Langevin. (El $\\tanh$ es el caso $J=\\frac12$ de la función de Langevin — el nombre no está en la nota: complemento.)' },
        ],
      },
    },
    {
      id: 'h28-5',
      kind: 'tecnica',
      title: 'El término líder de Sommerfeld y la identidad de Γ(5/2)',
      text: 'A baja T la nota recicla el resultado profundo de la Nota 27: en el régimen degenerado $\\beta\\mu\\gg1$ toda la estadística se comprime en $f_n(z)\\cong\\frac{(\\beta\\mu)^n}{\\Gamma(n+1)}$. El trabajo técnico es aplicarlo por orientación y cambiar de lenguaje.',
      application: {
        steps: [
          { title: 'Aplica el término líder a cada gas', text: '$\\frac{N_{\\uparrow}}V\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu+\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)}$ y $\\frac{N_\\downarrow}V\\cong\\frac1{\\lambda^3}\\frac{\\left[\\beta(\\mu-\\mu_BB)\\right]^{3/2}}{\\Gamma(5/2)}$ — el logaritmo de $ze^{\\pm\\beta\\mu_BB}$ es $\\beta(\\mu\\pm\\mu_BB)$. (La $u$ del manuscrito es $\\mu$; los «2e» son la z leída como 2: erratas registradas.)' },
          { title: 'Sustituye μ=ε_F y cambia de lenguaje', text: '«We substitute $\\mu=\\varepsilon_F$» (pág. 4). El prefactor se convierte con la identidad puente $\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ — solo $\\lambda$ y $\\Gamma(5/2)=\\frac34\\sqrt\\pi$ (Nota 13pp); las potencias de $\\beta$ se cancelan solas.' },
          { title: 'Verifica la identidad una vez', text: '$\\lambda^{-3}=\\left(\\frac{mk_BT}{2\\pi\\hbar^2}\\right)^{3/2}=\\left(\\frac m{2\\pi\\hbar^2}\\right)^{3/2}\\beta^{-3/2}$; dividiendo entre $\\frac34\\sqrt\\pi$ y ordenando: $\\frac{m^{3/2}}{(2\\pi)^{3/2}\\frac34\\sqrt\\pi\\,\\hbar^3}=\\frac{\\sqrt2\\,m^{3/2}}{3\\pi^2\\hbar^3}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$ ✓ — el puente 27↔28 en una línea.' },
        ],
      },
    },
    {
      id: 'h28-6',
      kind: 'tecnica',
      title: 'El binomio de la pág. 4: la parte par se cancela',
      text: 'La diferencia $\\left[(\\varepsilon_F+\\mu_BB)^{3/2}-(\\varepsilon_F-\\mu_BB)^{3/2}\\right]$ es un ejercicio limpio de expansión binomial: los términos PARES en B se cancelan entre sí y solo sobrevive el lineal — y con él, $g(\\varepsilon_F)$.',
      application: {
        steps: [
          { title: 'Expande ambos términos', text: 'Con $x=\\frac{\\mu_BB}{\\varepsilon_F}$: $(1\\pm x)^{3/2}=1\\pm\\frac32x+\\frac38x^2\\mp\\cdots$ — los signos impares acompañan, los pares van iguales en ambos.' },
          { title: 'Resta y quédate con lo lineal', text: 'En la diferencia se cancelan los pares (el 1 y el $\\frac38x^2$) y sobrevive $2\\cdot\\frac32x\\,\\varepsilon_F^{3/2}=3\\mu_BB\\,\\varepsilon_F^{1/2}$. Entonces $M\\cong\\frac{\\mu_BV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\cdot3\\mu_BB\\,\\varepsilon_F^{1/2}=\\frac{\\mu_B^2}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}B$.' },
          { title: 'Reconoce el sobreviviente', text: '$\\frac V{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}=g(\\varepsilon_F)$ — la densidad de estados de la Nota 26 (con $g_s=2$) EN la superficie de Fermi. El recuadro de la pág. 4 con el $g(\\varepsilon_F)$ circulado dice exactamente eso: la nota anterior vive aquí.' },
        ],
      },
    },
    {
      id: 'h28-7',
      kind: 'interpretacion',
      title: 'Por qué solo la superficie de Fermi se re-orienta',
      text: 'El resultado $\\chi=\\mu_B^2g(\\varepsilon_F)$ (constante) tiene una lectura microscópica de una línea: el principio de Pauli bloquea a los electrones profundos. Es la misma idea que explicó el $C_V=\\gamma T$ de la Nota 27 — el heurístico compartido del bloque.',
      application: {
        steps: [
          { title: 'Sigue la lista de la pág. 5', text: '(1) A bajas T los electrones están profundos bajo la superficie de Fermi. (2) El principio de Pauli no permite voltearlos: un espín $\\uparrow\\to\\downarrow$ caería en un nivel ya ocupado con ese espín. (3) Solo los electrones DE la superficie ganan energía alineándose: debajo, todos los estados están llenos y no pueden cambiar.' },
          { title: 'Cuenta quién responde', text: 'La población que puede re-orientarse es de orden $g(\\varepsilon_F)\\times$(ventana de energía), no $N$: por eso la respuesta es proporcional a $g(\\varepsilon_F)$ y no a $N$ — y por eso NO cae con $1/T$: la ventana la fija el campo/la temperatura por igual, y $g(\\varepsilon_F)$ no depende de $T$.' },
          { title: 'Conecta con la Nota 27', text: 'El mismo heurístico dio $C_V\\approx g(\\varepsilon_F)\\,k_B^2T$ (el $\\gamma T$ de los metales): la capacidad calorífica y el magnetismo del gas degenerado salen del MISMO $g(\\varepsilon_F)$. El par $\\gamma T$ + $\\chi$ constante es la doble firma experimental del gas de Fermi — el cierre del bloque 25–28.' },
        ],
      },
    },
    {
      id: 'h28-8',
      kind: 'verificacion',
      title: 'El cruce Curie→Pauli: χ_Pauli/χ_Curie ~ T/T_F',
      text: 'Las dos leyes de la nota no conviven: cada una manda en su régimen. El control de tamaños (complemento de la orientación didáctica, con números de cobre) muestra cuán brutalmente gana Pauli en un metal a temperatura ambiente.',
      application: {
        steps: [
          { title: 'Escribe el cociente', text: 'Con $g(\\varepsilon_F)=\\frac{3N}{2\\varepsilon_F}$ (Nota 26): $\\chi_{Pauli}=\\mu_B^2g(\\varepsilon_F)=\\frac32\\frac{N\\mu_B^2}{k_BT_F}$, así que $\\frac{\\chi_{Pauli}}{\\chi_{Curie}}=\\frac32\\frac T{T_F}$ — la estadística de Fermi suprime la respuesta por el factor $T/T_F$.' },
          { title: 'Pon números de cobre', text: 'Para el Cu, $\\varepsilon_F\\approx7$ eV, $T_F=\\frac{\\varepsilon_F}{k_B}\\approx8\\times10^4$ K: a 300 K el cociente es $\\frac32\\cdot\\frac{300}{8\\times10^4}\\approx5{.}6\\times10^{-3}$ — la respuesta real es ~200 veces MENOR que lo que Curie predicaría. En un metal, el régimen degenerado gana de calle.' },
          { title: 'Cierra el circuito', text: 'El cruce ocurre a $T\\sim T_F$ (decenas de miles de kelvin): por eso el laboratorio de un metal siempre ve a Pauli, y el de una sal paramagnética diluida (n pequeño, $T_F$ irrelevante) ve a Curie. La verificación numérica es el complemento que la nota invita a hacer.' },
        ],
      },
    },
  ],
  examQuestions: [
    { id: 'e28-1', q: 'Enumere los dos efectos de un campo $\\vec B$ sobre un gas de electrones y justifique por qué la fuerza de Lorentz no entra en el balance energético del paramagnetismo. ¿Qué parte de la respuesta magnética se pierde con esa decisión?', hintIndex: 0 },
    { id: 'e28-2', q: 'Escriba las poblaciones $N_\\uparrow$ y $N_\\downarrow$ como dos gases de Fermi con espectros desplazados $\\mp\\mu_BB$ y deduzca el balance de momentos $M=\\mu_B(N_\\uparrow-N_\\downarrow)$ con su escritura $M=\\frac{\\mu_BV}{\\lambda^3}\\left[f_{3/2}(ze^{\\beta\\mu_BB})-f_{3/2}(ze^{-\\beta\\mu_BB})\\right]$.', hintIndex: 1 },
    { id: 'e28-3', q: 'En el régimen de alta temperatura y bajo campo, deduzca $M=\\mu_BN\\tanh(\\beta\\mu_BB)$ desde las dos $f_{3/2}$ (págs. 2–3) y verifique con la serie del $\\tanh$ que $\\chi(B=0)=\\frac{N\\mu_B^2}{kT}$ — el recuadro de la ley de Curie.', hintIndex: 2 },
    { id: 'e28-4', q: 'A baja temperatura, parta del término líder de la expansión de la Nota 27, $f_n(z)\\cong\\frac{(\\beta\\mu)^n}{\\Gamma(n+1)}$, aplíquelo por orientación con $\\mu=\\varepsilon_F$ y la identidad $\\frac1{\\lambda^3}\\frac{\\beta^{3/2}}{\\Gamma(5/2)}=\\frac1{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}$, y llegue a $M=\\frac{\\mu_BV}{6\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\left[(\\varepsilon_F+\\mu_BB)^{3/2}-(\\varepsilon_F-\\mu_BB)^{3/2}\\right]$.', hintIndex: 4 },
    { id: 'e28-5', q: 'Complete la expansión binomial de la pág. 4 y muestre que $M\\cong\\frac{\\mu_B^2}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\varepsilon_F^{1/2}B=\\mu_B^2g(\\varepsilon_F)B$, identificando el $g(\\varepsilon_F)$ circulado con la densidad de estados de la Nota 26.', hintIndex: 5 },
    { id: 'e28-6', q: 'Explique microscópicamente por qué la susceptibilidad de Pauli es constante mientras la de Curie cae como $1/T$ (principio de Pauli, profundidad bajo la superficie, solo la superficie responde), y estime el cociente $\\chi_{Pauli}/\\chi_{Curie}$ para el cobre a 300 K con $T_F\\approx8\\times10^4$ K.', hintIndex: 6 },
  ],
  commonMistakes: [
    'Corregir de memoria el signo de la definición: el apunte escribe $M=\\frac{\\partial U}{\\partial B}$ sin el menos de la convención estándar ($M=-\\frac{\\partial F}{\\partial B}$). El resultado final es correcto porque la derivación va por el balance $N_\\uparrow-N_\\downarrow$ — pero en un examen conviene declarar la convención usada antes de derivar.',
    'Mezclar las convenciones de espín de la nota: la pág. 1 escribe $\\varepsilon_{spin}=\\mu_BB\\,m_s$ (con $m_s=\\pm\\frac12$ implícito) y la pág. 2 usa $s=\\pm1$ con $\\varepsilon=\\pm\\frac12\\mu_BB$ — el producto es el mismo; elegir una y sostenerla.',
    'Arrastrar el $g_s=2$ de la Nota 26 dentro de cada población: aquí cada ORIENTACIÓN es un gas aparte con $g_s=1$ — el factor 2 global se recupera al sumar $N_\\uparrow+N_\\downarrow$, y aparece solo en el paso del cosh.',
    'Aplicar la ley de Curie a un metal a temperatura ambiente (o la de Pauli a una sal diluida): el interruptor de regímenes es $T/T_F$ — el cociente $\\chi_{Pauli}/\\chi_{Curie}\\sim\\frac32\\frac T{T_F}$ decide cuál ley manda.',
    'Hacer que TODOS los electrones se alineen: el principio de Pauli bloquea a los profundos — solo la vecindad de $\\varepsilon_F$ (una fracción $\\sim T/T_F$) puede re-orientarse; esa es toda la física de que $\\chi$ salga con $g(\\varepsilon_F)$ y no con $N$.',
    'Meter la $c$ gaussiana del magnetón ($\\mu_B=\\frac{|e|\\hbar}{2mc}$) en un cálculo con datos SI ($\\mu_B=9{.}274\\times10^{-24}$ J/T): las unidades gaussianas y las SI no se mezclan — el mismo error de la laguna de unidades del montaje.',
  ],
  prerequisites: ['sm-26', 'sm-27', 'sm-25'],
}
