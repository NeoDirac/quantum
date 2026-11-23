// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 4 — Parte B: §4.2 El átomo de hidrógeno
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español). Las ecuaciones son las estándar
// de la mecánica cuántica. Formato de texto: markdown ligero + LaTeX
// (mismo convenio que las pistas de los problemas: $...$ inline,
// $$...$$ en línea propia para ecuaciones destacadas).
// Convenciones de formato/tono/densidad: part-a.ts (referencia oro).

import type { Ch4Topic } from './types'

export const PART_B_TOPICS: Ch4Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §4.2 — EL ÁTOMO DE HIDRÓGENO
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-42',
    sectionId: '4.2',
    order: 2,
    title: 'El átomo de hidrógeno',
    tagline: 'El problema estrella del capítulo: el átomo real más simple — un electrón ligado a un protón por la atracción coulombiana — y el único potencial realista en tres dimensiones que se resuelve exacto, con el espectro del hidrógeno como premio.',
    difficulty: 3,
    figure: 'coulomb',
    vignette:
      'Es **el plato fuerte del capítulo** y quizá el problema más famoso de toda la materia. El hidrógeno es el átomo real más simple que existe — un electrón y un protón — y su potencial, el coulombiano $-e^2/4\\pi\\varepsilon_0r$, es el único potencial realista en tres dimensiones que se resuelve **exactamente**. Por eso fue la prueba de fuego histórica de la mecánica cuántica: el espectro del hidrógeno, con las líneas de Balmer y la fórmula de Rydberg, era el dato experimental que toda teoría nueva tenía que reproducir. Bohr lo adivinó en 1913 con órbitas postuladas a mano; la ecuación de Schrödinger lo **dedujo** en 1926 de una ecuación diferencial.\n\nLa buena noticia: **no hay maquinaria nueva**. La ecuación radial se ataca con el mismo arsenal de §4.1 — separar, $u=rR$, análisis asintótico — más el truco favorito de §2.3: una serie de potencias que, por normalizabilidad, **debe terminar**. De esa terminación salen las energías de Bohr, $E_n=-13.6/n^2$ eV, sin ajustar un solo parámetro. Y es EL favorito de examen: «derive las energías del hidrógeno» es la pregunta clásica por excelencia, y esta derivación es tu seguro de vida.',
    setup: [
      'El sistema: un electrón ($-e$) atraído por un protón ($+e$) que pesa 1836 veces más — lo fijamos quieto en el origen. (En rigor conviene usar la **masa reducida** $\\mu=m_em_p/(m_e+m_p)$ en lugar de $m$; la corrección es del 0.05\\% y aquí la ignoramos.)',
      'El potencial coulombiano, atractivo y de alcance infinito:\n$$V(r)=-\\frac{e^2}{4\\pi\\varepsilon_0r}.$$\nTiende a $-\\infty$ en el origen y a $0^-$ en el infinito.',
      'Estados ligados: como $V\\to 0^-$ en el infinito, hay que pedir $E<0$ (con $E>0$ el electrón escapa — son estados de dispersión) y $\\psi\\to 0$ cuando $r\\to\\infty$. Este tema entero vive con $E<0$.',
      'La ecuación radial de §4.1 para $u=rR$, ahora con el Coulomb dentro del potencial efectivo (la maquinaria ya está pagada):\n$$-\\frac{\\hbar^2}{2m}\\frac{d^2u}{dr^2}+\\left[-\\frac{e^2}{4\\pi\\varepsilon_0r}+\\frac{\\hbar^2l(l+1)}{2mr^2}\\right]u=Eu.$$',
      'Las tres definiciones que doman la ecuación: $\\kappa$ mide el decaimiento de la cola, $\\rho=2\\kappa r$ hace la ecuación adimensional y $a_0$ es el **radio de Bohr**, la escala natural del átomo:\n$$\\kappa\\equiv\\frac{\\sqrt{-2mE}}{\\hbar},\\qquad \\rho\\equiv 2\\kappa r,\\qquad a_0\\equiv\\frac{4\\pi\\varepsilon_0\\hbar^2}{me^2}=0.529\\ \\text{Å}.$$',
      'La ecuación adimensional — el punto de partida de la derivación:\n$$\\frac{d^2u}{d\\rho^2}=\\left[\\frac14-\\frac{\\lambda}{\\rho}+\\frac{l(l+1)}{\\rho^2}\\right]u,\\qquad \\lambda\\equiv\\frac{1}{\\kappa a_0}.$$',
      'Toda la energía del problema quedó comprimida en el número adimensional $\\lambda$: **cuantizar $E$ es cuantizar $\\lambda$**. Lo lograrán las condiciones de siempre — $u(0)=0$ (regularidad en el origen) y $u\\to 0$ en el infinito (normalizabilidad) — sin ninguna pared exterior que ayude.',
      'Tres números cuánticos van a aparecer: $n$ (principal), $l$ (orbital) y $m$ (orientación). Cada uno nace de un mecanismo distinto: la terminación de la serie radial, la ecuación angular y $L_z$.',
      'Objetivo de la derivación: el espectro $E_n$, las autofunciones $\\psi_{nlm}$ y el conteo de estados — la respuesta completa al átomo más simple de la naturaleza.',
    ],
    derivation: {
      intro:
        'La cadena completa: pasar a la variable adimensional, pelar los dos comportamientos asintóticos, serie de potencias y — el momento clave — exigir que la serie termine. De ahí salen las energías de Bohr, los números cuánticos y la degeneración. Es más larga que la del pozo esférico, pero cada eslabón es mecánica que ya dominas de §4.1 y §2.3.',
      steps: [
        {
          title: 'La ecuación radial del Coulomb, en variable adimensional',
          text: 'La ecuación de $u=rR$ con $V=-e^2/4\\pi\\varepsilon_0r$ ya la tienes de §4.1. Como buscamos estados ligados, $E<0$, y conviene definir $\\kappa\\equiv\\sqrt{-2mE}/\\hbar$ y $\\rho\\equiv 2\\kappa r$. Dividiendo entre $4\\kappa^2$ y agrupando queda\n$$\\frac{d^2u}{d\\rho^2}=\\left[\\frac14-\\frac{\\lambda}{\\rho}+\\frac{l(l+1)}{\\rho^2}\\right]u,\\qquad \\lambda\\equiv\\frac{1}{\\kappa a_0},$$\ncon $a_0=4\\pi\\varepsilon_0\\hbar^2/me^2$ el radio de Bohr. Toda la física quedó comprimida en $\\lambda$: cuantizar la energía es cuantizar $\\lambda$.',
        },
        {
          title: 'Lejos del núcleo (ρ → ∞): la cola exponencial',
          text: 'Cuando $\\rho$ es muy grande, los términos en $1/\\rho$ y $1/\\rho^2$ se apagan y la ecuación se vuelve $u\'\'\\approx\\frac14u$, con soluciones $e^{\\pm\\rho/2}$. La creciente no es normalizable: fuera. Entonces\n$$u\\sim e^{-\\rho/2}=e^{-\\kappa r}.$$\nEs la misma cola exponencial de los estados ligados del pozo finito (§2.6): el electrón se asoma fuera de la «zona clásica» con decaimiento exponencial, y $\\kappa$ mide cuán rápido.',
        },
        {
          title: 'Cerca del núcleo (ρ → 0): manda la barrera centrífuga',
          text: 'Cuando $\\rho\\to 0$, el término dominante es $l(l+1)/\\rho^2$ — la barrera centrífuga de §4.1. Ensayando $u\\sim\\rho^q$ sale $q(q-1)=l(l+1)$, con raíces $q=l+1$ y $q=-l$. La segunda diverge en el origen (y $R=u/r$ sería insalvable), así que\n$$u\\sim\\rho^{l+1}\\qquad(\\rho\\to 0).$$\nCuanto mayor $l$, más fuerte se aparta $u$ del centro: los estados con momento angular no visitan el núcleo — solo los $s$ ($l=0$) lo tocan.',
        },
        {
          title: 'El ansatz que absorbe ambos comportamientos',
          text: 'Pelamos los dos límites de una vez, exactamente como el $e^{-\\xi^2/2}$ de los Hermite en §2.3:\n$$u(\\rho)=\\rho^{l+1}\\,e^{-\\rho/2}\\,v(\\rho).$$\nLo que queda, $v$, es una función «amable»: regular en el origen (arranca en $c_0\\neq 0$) y de crecimiento moderado. Toda la información fina — la que decidirá las energías — vive en $v$.',
        },
        {
          title: 'La ecuación de v',
          text: 'Sustituyendo el ansatz (álgebra directa de producto y dos derivadas), las potencias y el exponencial se cancelan entre sí y queda\n$$\\rho\\,v\'\'+(2l+2-\\rho)\\,v\'+(\\lambda-l-1)\\,v=0.$$\nEs la ecuación cuyas soluciones, cuando la serie termina, son los **polinomios de Laguerre asociados**. No hay que memorizarla: hay que saber llegar a ella y resolverla con serie de potencias.',
        },
        {
          title: 'Serie de potencias para v',
          text: 'Ensayamos $v=\\sum_{j=0}^{\\infty}c_j\\rho^j$ y sustituimos. Igualando coeficientes de cada potencia de $\\rho$ sale la relación de recurrencia\n$$c_{j+1}=\\frac{j+l+1-\\lambda}{(j+1)(j+2l+2)}\\,c_j.$$\nEl primer coeficiente: $c_1=\\frac{l+1-\\lambda}{2(l+1)}c_0$. Cada coeficiente es el anterior multiplicado por un factor que depende de $j$, $l$ y $\\lambda$; mientras $\\lambda$ sea un número cualquiera, nada frena la serie.',
        },
        {
          title: '⭐ La cuantización: la serie DEBE terminar',
          text: 'El corazón del problema. Para $j$ grande, la recurrencia se vuelve $c_{j+1}\\approx\\frac{c_j}{j+1}$ — exactamente la recurrencia de la serie de $e^{\\rho}$. Si la serie no termina, $v$ crece como $e^{\\rho}$ y el ansatz queda $u=\\rho^{l+1}e^{-\\rho/2}v\\sim\\rho^{l+1}e^{+\\rho/2}$: **diverge** y no es normalizable. La única salida es que la serie corte en algún $j_\\text{max}$, es decir que el numerador se anule: $j_\\text{max}+l+1-\\lambda=0$. Bautizando\n$$\\lambda=j_\\text{max}+l+1\\equiv n,\\qquad n=1,2,3,\\dots,$$\nla cuantización **no se impuso**: emergió de la normalizabilidad. (En §2.3 terminaban los polinomios de Hermite; aquí, los de Laguerre. Misma filosofía, otro polinomio.)',
        },
        {
          title: 'De λ = n a las energías de Bohr',
          text: 'Con $\\lambda=1/(\\kappa a_0)=n$ sale $\\kappa=1/na_0$. Recuperando la energía, $E=-\\hbar^2\\kappa^2/2m$:\n$$E_n=-\\frac{\\hbar^2}{2ma_0^2}\\frac{1}{n^2}=-\\frac{me^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\frac{1}{n^2}=\\boxed{\\,-\\frac{13.6\\ \\text{eV}}{n^2}\\,}.$$\nSon las **energías de Bohr**: el modelo de 1913 las adivinó con órbitas circulares postuladas; la ecuación de Schrödinger las dedujo. El 13.6 eV no se ajustó a nada: salió de $m$, $e$, $\\hbar$ y $\\varepsilon_0$.',
        },
        {
          title: 'Las autofunciones: ψ = R·Y',
          text: 'Con la serie terminada, $v$ es un polinomio de Laguerre asociado, y la autofunción completa es\n$$\\psi_{nlm}=R_{nl}(r)\\,Y_l^m(\\theta,\\varphi),\\qquad R_{nl}\\propto e^{-r/na_0}\\left(\\frac{2r}{na_0}\\right)^lL_{n-l-1}^{2l+1}\\!\\left(\\frac{2r}{na_0}\\right).$$\nEl caso que hay que saber de memoria es el fundamental:\n$$\\psi_{100}=\\frac{1}{\\sqrt{\\pi a_0^3}}\\,e^{-r/a_0}.$$\nSin nodos y sin ángulos ($Y_0^0$ es constante): una nube esférica difusa que decae suave — la «órbita» de Bohr disuelta en probabilidad.',
        },
        {
          title: 'Los valores permitidos: n, l, m (y las etiquetas s, p, d, f)',
          text: 'Recuento: $n=1,2,3,\\dots$ sale de la terminación; $l=0,1,\\dots,n-1$ porque $j_\\text{max}=n-l-1\\ge 0$; $m=-l,\\dots,l$ viene de la parte angular (§4.3). Las etiquetas espectroscópicas nombran a $l=0,1,2,3$ como $s,p,d,f$, y el estado se llama «$n$ + letra»: $1s$, $2s$, $2p$, $3d$…\nDos consecuencias de examen: los **nodos radiales** de $R_{nl}$ son $n-l-1$ (el $2s$ tiene uno, el $2p$ ninguno), y **no existe el 1p ni el 2d** — para $n=1$ solo cabe $l=0$, y el primer $d$ necesita $n\\ge 3$.',
        },
        {
          title: 'La degeneración n²: la «accidental»',
          text: 'Mira la fórmula de $E_n$: ni $l$ ni $m$ aparecen. La independencia de $m$ es la degeneración «normal» ($2l+1$) que ya tenía el pozo esférico: el potencial es una esfera y $m$ solo etiqueta orientación. La independencia de $l$ es el regalo extra del $1/r$ — se llama **degeneración accidental** y esconde una simetría más profunda que la rotación ordinaria.\nEl conteo del nivel $n$ suma los primeros impares:\n$$\\sum_{l=0}^{n-1}(2l+1)=1+3+\\dots+(2n-1)=n^2$$\nestados — $2n^2$ con el espín del electrón. Para $n=2$: $2s$ y $2p$ son **cuatro** estados con la misma energía. En el pozo esférico (§4.1) cada $l$ vivía a su altura; aquí todos los trenes llegan a la vez.',
        },
        {
          title: 'La probabilidad radial: P(r) = r²|R|²',
          text: '¿Dónde está el electrón? La probabilidad de encontrarlo entre $r$ y $r+dr$, en cualquier dirección, es $|\\psi|^2$ por el **volumen del cascarón**: al integrar los ángulos, los $Y_l^m$ se normalizan solos y queda\n$$P(r)=r^2|R(r)|^2=|u(r)|^2.$$\nPara el fundamental: $P(r)=\\frac{4r^2}{a_0^3}e^{-2r/a_0}$, con **máximo en $r=a_0$** — el radio de Bohr revive como el radio más probable — y promedio $\\langle r\\rangle=\\frac{3a_0}{2}$. La fórmula general,\n$$\\langle r\\rangle_{nl}=\\frac{a_0}{2}\\left[3n^2-l(l+1)\\right],$$\ndice que el átomo crece como $n^2$: los niveles altos son átomos enormes.',
        },
        {
          title: 'El espectro: series de Lyman y Balmer',
          text: 'Con los niveles en la mano, cada línea espectral es una diferencia:\n$$\\Delta E=E_{n_i}-E_{n_f}=13.6\\left(\\frac{1}{n_f^2}-\\frac{1}{n_i^2}\\right)\\ \\text{eV},\\qquad \\Delta E=\\frac{hc}{\\lambda}.$$\nLas transiciones que caen a $n_f=1$ forman la **serie de Lyman** (ultravioleta; la $2\\to 1$ da 10.2 eV, 122 nm); las que caen a $n_f=2$, la **serie de Balmer** (visible; la $3\\to 2$ es la línea Hα: 1.89 eV, 656 nm — el rojo del hidrógeno). En longitudes de onda todo se compacta en la fórmula de **Rydberg**, $1/\\lambda=R\\left(1/n_f^2-1/n_i^2\\right)$ con $R=1.097\\times 10^7\\ \\text{m}^{-1}$ (ojo: esta $\\lambda$ es la longitud de onda del fotón, no el parámetro adimensional de la derivación). Y la **energía de ionización** — arrancar el electrón del fundamental hasta $E=0$ — es 13.6 eV.',
        },
        {
          title: 'El teorema del virial para el Coulomb',
          text: 'Para potenciales $\\propto 1/r$, el teorema del virial ($2\\langle T\\rangle=-\\langle V\\rangle$) se cumple también en los autoestados cuánticos, y combinado con $E=\\langle T\\rangle+\\langle V\\rangle$ reparte la energía sin una sola integral:\n$$\\langle T\\rangle=-E_n,\\qquad \\langle V\\rangle=2E_n.$$\nEn el fundamental: $\\langle T\\rangle=+13.6$ eV y $\\langle V\\rangle=-27.2$ eV (suman $E_1=-13.6$ eV ✓). Te sirve de chequeo instantáneo de cualquier valor esperado que te pidan.',
        },
        {
          title: 'Moraleja: §4.1 con otro V(r)',
          text: 'Mira hacia atrás: separar, $u=rR$, análisis asintótico en los dos extremos, ansatz con la cola pelada, serie que **debe** terminar. Es el esqueleto de §4.1 con el truco de §2.3, aplicado a $V=-e^2/4\\pi\\varepsilon_0r$ — y por eso puedes reproducirlo en examen sin memorizar casi nada.\nLa moraleja profunda: la cuantización **no se impone** — emerge de pedir que $\\psi$ sea normalizable. Y una advertencia nostálgica: el hidrógeno es el último átomo exacto; a partir del helio, el mundo atómico se ataca con perturbaciones. Este es el problema que cierra la era heroica.',
        },
      ],
    },
    keyResults: [
      { label: 'Energías de Bohr', latex: 'E_n=-\\frac{me^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\frac{1}{n^2}=-\\frac{13.6\\ \\text{eV}}{n^2}', note: 'Equivalentemente E_n = −ħ²/2ma₀²n², con κ = 1/(na₀). Solo dependen de n.' },
      { label: 'Radio de Bohr', latex: 'a_0=\\frac{4\\pi\\varepsilon_0\\hbar^2}{me^2}=0.529\\ \\text{Å}', note: 'La escala de longitud del átomo; radio más probable del estado fundamental.' },
      { label: 'Estado fundamental (1s)', latex: '\\psi_{100}=\\frac{1}{\\sqrt{\\pi a_0^3}}\\,e^{-r/a_0}', note: 'Los demás: ψ_nlm = R_nl·Y_l^m, con R_nl ∝ e^{−r/na₀}(2r/na₀)^l × Laguerre asociados.' },
      { label: 'Probabilidad radial', latex: 'P(r)=r^2|R_{nl}(r)|^2=|u(r)|^2', note: 'Cascarones: el factor r² es el volumen del cascarón. Máximo del 1s: r = a₀.' },
      { label: 'Radio medio', latex: '\\langle r\\rangle=\\frac{a_0}{2}\\left[3n^2-l(l+1)\\right]', note: 'Para el 1s: ⟨r⟩ = 3a₀/2 ≠ a₀ (el más probable).' },
      { label: 'Valores permitidos', latex: 'n=1,2,3,\\dots;\\quad l=0,1,\\dots,n-1;\\quad m=-l,\\dots,l', note: 'Etiquetas s, p, d, f para l = 0,1,2,3; nodos radiales: n−l−1 (no existe 1p ni 2d).' },
      { label: 'Degeneración del nivel n', latex: 'g_n=\\sum_{l=0}^{n-1}(2l+1)=n^2\\quad(2n^2\\ \\text{con espín})', note: 'La degeneración en l es «accidental»: simetría oculta del potencial 1/r.' },
      { label: 'Transiciones (Rydberg)', latex: '\\Delta E=13.6\\left(\\frac{1}{n_f^2}-\\frac{1}{n_i^2}\\right)\\ \\text{eV},\\qquad \\frac{1}{\\lambda}=R\\left(\\frac{1}{n_f^2}-\\frac{1}{n_i^2}\\right)', note: 'R = 1.097×10⁷ m⁻¹; Lyman → 1 (UV), Balmer → 2 (visible); ionización: 13.6 eV.' },
      { label: 'Teorema del virial (Coulomb)', latex: '\\langle T\\rangle=-E_n,\\qquad \\langle V\\rangle=2E_n', note: 'Fundamental: ⟨T⟩ = +13.6 eV, ⟨V⟩ = −27.2 eV; suman E₁ = −13.6 eV ✓.' },
    ],
    hints: [
      {
        id: 'hid-1',
        kind: 'reconocimiento',
        title: '¿Cuándo estás ante un problema de hidrógeno?',
        text: 'Las señales son inconfundibles: aparece $-e^2/4\\pi\\varepsilon_0r$, o las palabras «hidrógeno», «niveles de Bohr», «Rydberg», «Lyman/Balmer», «orbital s, p, d», o directamente $a_0$ y los 13.6 eV. Después clasifica la pregunta: el hidrógeno es un **tema-paraguas** — energías, autofunciones, degeneración, radios y transiciones son cinco exámenes distintos que comparten el mismo setup.',
        application: {
          intro: 'Checklist de reconocimiento:',
          steps: [
            { title: 'Detecta el potencial (o sus alias)', text: '«$V=-e^2/4\\pi\\varepsilon_0r$», «átomo hidrogenoide», «energías de Bohr», «13.6 eV», «Rydberg», «$a_0$»: cualquiera de estos te ubica en §4.2. Con un núcleo de carga $Ze$ la maquinaria es idéntica: $e^2\\to Ze^2$, con lo que $a_0\\to a_0/Z$ y $E_n\\to -13.6Z^2/n^2$ eV.' },
            { title: 'Clasifica qué piden', text: '¿(i) derivar las energías? → la cadena de la derivación guiada. ¿(ii) escribir autofunciones? → $\\psi_{nlm}=R_{nl}Y_l^m$ y el $\\psi_{100}$ explícito. ¿(iii) degeneración? → conteo $n^2$. ¿(iv) radios? → $P(r)=r^2|R|^2$ y $\\langle r\\rangle$. ¿(v) transiciones? → $\\Delta E$ y Rydberg.' },
            { title: 'Traduce etiquetas espectroscópicas', text: '«2p» significa $n=2$, $l=1$ (con $m=-1,0,1$); «3d» es $n=3$, $l=2$. Si el enunciado habla en letras, traduce a números antes de calcular: es la mitad del trabajo y evita respuestas descabelladas.' },
            { title: 'Cuida quién es quién en las transiciones', text: 'Identifica $n_i$ (origen) y $n_f$ (destino): el fotón emitido lleva $E_{n_i}-E_{n_f}$, positivo porque $n_i>n_f$. Muchos errores de espectroscopía son de lectura del enunciado, no de física.' },
          ],
        },
      },
      {
        id: 'hid-2',
        kind: 'planteamiento',
        title: 'La cadena de sustituciones: u = rR → κ → ρ',
        text: 'El montaje del problema, en orden y sin saltos: cita la separación de §4.1 ($\\psi=RY$, $u=rR$), justifica $E<0$ para poder definir $\\kappa=\\sqrt{-2mE}/\\hbar$ real, y estira $r\\to\\rho\\equiv 2\\kappa r$ para adimensionalizar. Cada sustitución tiene un porqué — y en examen los quieren escuchar.',
        application: {
          steps: [
            { title: 'Arranca de la ecuación de u', text: 'No re-derives la separación: cita §4.1 («para $V$ central, $u=rR$ cumple la EDE 1D con $V_\\text{ef}=V+\\hbar^2l(l+1)/2mr^2$») y aplica el caso Coulomb. Ahorras tiempo y demuestras que sabes de dónde viene todo.' },
            { title: 'Justifica E < 0 en voz alta', text: '«Como $V\\to 0^-$ en el infinito, un estado ligado necesita $E<0$: con $E>0$ el electrón llega al infinito con energía cinética y $\\psi$ no decae.» Esta frase corta responde una clásica pregunta teórica.' },
            { title: 'Define κ con intención', text: '$\\kappa=\\sqrt{-2mE}/\\hbar$ solo es real si $E<0$ — por eso se define ahora y no antes. Físicamente, $\\kappa$ mide la rapidez del decaimiento $e^{-\\kappa r}$ de la cola del estado ligado.' },
            { title: 'Pasa a ρ = 2κr', text: 'Dividiendo entre $4\\kappa^2$, la ecuación queda $u\'\'=[1/4-\\lambda/\\rho+l(l+1)/\\rho^2]u$ con $\\lambda=1/(\\kappa a_0)$: sin unidades, con todas las constantes escondidas en $a_0$. El problema entero quedó resumido en el número $\\lambda$.' },
            { title: 'Reformula el objetivo', text: 'Cuantizar la energía = cuantizar $\\lambda$ (de $\\lambda$ recuperas $\\kappa$, y de $\\kappa$, $E=-\\hbar^2\\kappa^2/2m$). Todo lo que sigue — asintóticos, ansatz, serie — es artillería para arrinconar a $\\lambda$.' },
          ],
        },
      },
      {
        id: 'hid-3',
        kind: 'planteamiento',
        title: 'El análisis asintótico doble: pelar antes de la serie',
        text: 'La estrategia central: **pelar** los comportamientos extremos de $u$ ANTES de la serie de potencias. Lejos del núcleo gana la cola $e^{-\\rho/2}$; cerca gana la barrera centrífuga con $\\rho^{l+1}$. Es la misma filosofía de §2.6 — empalmar comportamientos conocidos — y del $e^{-\\xi^2/2}$ de §2.3: no atacas la ecuación desnuda, la vistes con lo que ya sabes que debe pasar.',
        application: {
          steps: [
            { title: 'Lejos (ρ → ∞)', text: 'En $u\'\'=[1/4-\\lambda/\\rho+l(l+1)/\\rho^2]u$, los términos en $1/\\rho$ mueren y queda $u\'\'\\approx\\frac14u$: soluciones $e^{\\pm\\rho/2}$. La creciente no es normalizable — fuera — y entonces $u\\sim e^{-\\rho/2}=e^{-\\kappa r}$. Cola exponencial, como todo estado ligado que se respete.' },
            { title: 'Cerca (ρ → 0)', text: 'Ahora domina $l(l+1)/\\rho^2$, la barrera centrífuga. Ensayando $u\\sim\\rho^q$ sale $q(q-1)=l(l+1)$, con raíces $q=l+1$ y $q=-l$. La solución $\\rho^{-l}$ diverge (y $R=u/r$ sería insalvable): queda $u\\sim\\rho^{l+1}$.' },
            { title: 'Construye el ansatz', text: 'Ambos comportamientos se absorben de una vez: $u=\\rho^{l+1}e^{-\\rho/2}v(\\rho)$. Piensa en $v$ como «lo que queda de la función después de quitarle lo predecible»: arranca en $c_0\\neq 0$ y no hace nada violento.' },
            { title: 'Por qué molestarse en pelar', text: 'Una serie de potencias no puede imitar $e^{-\\rho/2}$ cuando $\\rho\\to\\infty$: las series son animales de corto alcance. Pelando primero, la serie de $v$ solo captura el comportamiento intermedio — y ahí sí puede terminar limpio, que es justo lo que cuantiza.' },
          ],
        },
      },
      {
        id: 'hid-4',
        kind: 'tecnica',
        title: '⭐ La terminación de la serie: EL paso del examen',
        text: 'El paso donde nace la cuantización — y el que separa el sobresaliente del aprobado. La recurrencia de los $c_j$ tiene el numerador $j+l+1-\\lambda$: si $\\lambda$ no coincide exactamente con algún $j+l+1$, la serie sigue para siempre, $v$ crece como $e^{\\rho}$ y el ansatz deja $u\\sim e^{+\\rho/2}$: divergente. La serie DEBE terminar, y esa exigencia vale un número cuántico.',
        application: {
          intro: 'El argumento completo, pieza por pieza:',
          steps: [
            { title: 'Escribe la recurrencia', text: 'De $\\rho v\'\'+(2l+2-\\rho)v\'+(\\lambda-l-1)v=0$ con $v=\\sum c_j\\rho^j$ sale $c_{j+1}=\\frac{j+l+1-\\lambda}{(j+1)(j+2l+2)}c_j$. Verifícala en $j=0$: $c_1=\\frac{l+1-\\lambda}{2(l+1)}c_0$.' },
            { title: 'Compara con la exponencial', text: 'Para $j$ grande, $c_{j+1}\\approx\\frac{1}{j+1}c_j$ — exactamente la razón entre coeficientes de $e^{\\rho}=\\sum\\rho^j/j!$. Una serie infinita con esa recurrencia se comporta como $e^{\\rho}$ para $\\rho$ grande: esa es la comparación que hay que saber articular.' },
            { title: 'La consecuencia letal', text: 'Si $v\\sim e^{\\rho}$, entonces $u=\\rho^{l+1}e^{-\\rho/2}v\\sim\\rho^{l+1}e^{+\\rho/2}\\to\\infty$. La integral de normalización $\\int|u|^2dr$ diverge: esa función no representa ningún estado físico. No es «poco probable»: es inadmisible.' },
            { title: 'Exige el corte', text: 'La única escapatoria es que el numerador se anule en algún $j_\\text{max}$: $j_\\text{max}+l+1-\\lambda=0$, con lo cual $c_{j_\\text{max}+1}=0$ y todos los siguientes también. La serie muere ahí y $v$ queda como polinomio de grado $j_\\text{max}$.' },
            { title: 'Bautiza el número nuevo', text: '$\\lambda=j_\\text{max}+l+1\\equiv n$ con $j_\\text{max}=0,1,2,\\dots$; como $l\\ge 0$, resulta $n=1,2,3,\\dots$ y de propina $j_\\text{max}=n-l-1\\ge 0$, es decir $l\\le n-1$. Un solo argumento regala DOS condiciones.' },
          ],
        },
      },
      {
        id: 'hid-5',
        kind: 'tecnica',
        title: 'De λ = n a E_n = −13.6/n², paso a paso',
        text: 'La parte algebraica de la pregunta estrella: ya tienes $\\lambda=n$; toca traducirlo a energía. Son tres sustituciones cortas — cada una, un punto del examen — y al final la fórmula de Bohr. Más vale poder reconstruirla que memorizarla.',
        application: {
          steps: [
            { title: 'Despeja κ', text: 'De $\\lambda=1/(\\kappa a_0)=n$ sale $\\kappa=1/(na_0)$. Chequeo exprés de unidades: $1/a_0$ es un inverso de longitud, igual que $\\kappa$ ✓.' },
            { title: 'Recupera E', text: 'De la definición de $\\kappa$: $E=-\\hbar^2\\kappa^2/2m=-\\frac{\\hbar^2}{2ma_0^2}\\frac{1}{n^2}$. El signo negativo no sorprende: venías imponiendo $E<0$ desde el principio.' },
            { title: 'Pasa a constantes fundamentales', text: 'Sustituye $a_0=4\\pi\\varepsilon_0\\hbar^2/me^2$ y simplifica: $E_n=-\\frac{me^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\frac{1}{n^2}$. Solo quedan $m$, $e$, $\\hbar$, $\\varepsilon_0$ y el entero $n$: cero parámetros ajustables.' },
            { title: 'Evalúa y encaja en el boxed', text: 'Numéricamente $\\frac{me^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}=13.6$ eV, así que $E_n=-13.6/n^2$ eV. Chequea los extremos: $n=1$ da $-13.6$ eV (la ionización) y $n\\to\\infty$ se acerca a $0^-$ (el umbral del continuo, donde el átomo se deshace).' },
          ],
        },
      },
      {
        id: 'hid-6',
        kind: 'tecnica',
        title: 'Los números cuánticos: valores, etiquetas y nodos',
        text: 'El hidrógeno gobierna tres números cuánticos, cada uno nacido de un mecanismo distinto: $n$ de la terminación de la serie, $l$ de la ecuación angular, $m$ de $L_z$. Saber «quién cuantiza qué» responde media docena de preguntas teóricas antes de que te las hagan.',
        application: {
          steps: [
            { title: 'Recita los valores con su origen', text: '$n=1,2,3,\\dots$ (terminación); $l=0,1,\\dots,n-1$ (porque $j_\\text{max}=n-l-1\\ge 0$); $m=-l,\\dots,l$ (parte angular, §4.3). Para $n=3$: $(3,0,0)$, $(3,1,m)$ con $m=-1,0,1$, y $(3,2,m)$ con $m=-2,\\dots,2$.' },
            { title: 'Explica por qué l < n', text: 'El polinomio no puede tener grado negativo: $n-l-1\\ge 0$. De ahí que **no existan 1p ni 2d** — con $n=1$ solo cabe $l=0$, y el primer $d$ exige $n\\ge 3$. Esta frase exacta aparece en exámenes como pregunta rápida.' },
            { title: 'Maneja las etiquetas s, p, d, f', text: '$l=0,1,2,3$ se llaman $s,p,d,f$, y el estado se nombra «$n$ + letra». «Estado 3p» se traduce en $n=3$, $l=1$, tres valores de $m$ — y su energía es $-13.6/9$ eV, idéntica a la del 3s y del 3d.' },
            { title: 'Cuenta nodos radiales', text: '$R_{nl}$ tiene $n-l-1$ ceros en $0<r<\\infty$: el $1s$ ninguno, el $2s$ uno, el $2p$ ninguno, el $3d$ ninguno. La regla une estructura y función: más nodos, más oscilación, más energía cinética.' },
            { title: 'Separa los tres conteos', text: 'No los mezcles: $2l+1$ cuenta los $m$ de un $l$ dado; $n-l-1$ cuenta nodos radiales; $n^2$ cuenta los estados del nivel $n$. Tres números, tres preguntas distintas — y las tres caen en examen.' },
          ],
        },
      },
      {
        id: 'hid-7',
        kind: 'interpretacion',
        title: 'Por qué E no depende de l: la degeneración accidental',
        text: 'Aquí el hidrógeno se distancia del pozo esférico (§4.1) de forma espectacular: $E_n$ ignora por completo a $l$. La degeneración en $m$ es «normal» (la regala cualquier potencial central); la degeneración en $l$ es la **accidental** — una firma secreta del potencial $1/r$ que esconde una simetría más profunda que la rotación.',
        application: {
          steps: [
            { title: 'Separa las dos degeneraciones', text: 'La $2l+1$ (en $m$) la tiene cualquier $V(r)$: el potencial no distingue direcciones y $m$ solo etiqueta orientación. La de $l$ no está obligada por la simetría rotacional — es una cancelación específica del Coulomb, y por eso merece nombre propio.' },
            { title: 'Contrasta con §4.1', text: 'En el pozo esférico, cada $l$ tenía sus propios ceros de $j_l$ y su energía: la barrera centrífuga subía el nivel con $l$. En el Coulomb, la atracción más profunda de los estados «que giran» compensa exactamente la barrera: el 2p baja el escalón radial y empata con el 2s. Cancelación notable, no casualidad.' },
            { title: 'Cuenta el nivel n completo', text: '$\\sum_{l=0}^{n-1}(2l+1)=n^2$: la suma de los $n$ primeros impares. Para $n=2$: $2s$ (1 estado) + $2p$ (3 estados) = 4; con espín, 8. Para $n=3$: 1+3+5=9, y 18 con espín.' },
            { title: '¿Qué rompe la degeneración?', text: 'Cualquier cosa que perturbe el $-1/r$ puro: en átomos con más electrones, el apantallamiento hace que $E$ vuelva a depender de $l$; un campo magnético separa los $m$ (efecto Zeeman, capítulo 6); las correcciones relativistas y de espín (estructura fina) abren huecos pequeños. El hidrógeno ideal es la foto congelada de simetría máxima.' },
          ],
        },
      },
      {
        id: 'hid-8',
        kind: 'interpretacion',
        title: 'P(r) = r²|R|²: cascarones y los dos «radios»',
        text: '«¿A qué distancia está el electrón?» tiene dos respuestas honestas y DISTINTAS: el radio más probable (el máximo de $P(r)$) y el radio medio $\\langle r\\rangle$. El factor $r^2$ — el volumen del cascarón esférico — es el culpable de que no coincidan, y esta distinción es de las que el profesor pregunta a propósito.',
        application: {
          steps: [
            { title: 'Deriva el factor r²', text: 'La probabilidad de encontrar al electrón en $[r,r+dr]$, en cualquier dirección, es $|\\psi|^2$ por el volumen del cascarón. Al integrar los ángulos, $\\int|Y_l^m|^2d\\Omega=1$ se come la parte angular y queda $P(r)\\,dr=r^2|R(r)|^2dr$. En términos de $u$ es aún más simple: $P=|u|^2$.' },
            { title: 'El radio más probable del 1s', text: 'Con $R_{10}\\propto e^{-r/a_0}$: $P(r)=\\frac{4r^2}{a_0^3}e^{-2r/a_0}$. Derivando: $dP/dr\\propto 2r\\,e^{-2r/a_0}(1-r/a_0)$, que se anula en $r=a_0$ (el $r=0$ es mínimo). El radio de Bohr reaparece como el radio **más probable** del estado fundamental.' },
            { title: 'El radio medio del 1s', text: '$\\langle r\\rangle=\\int_0^\\infty rP(r)\\,dr=\\frac{3a_0}{2}$ (usa $\\int_0^\\infty r^3e^{-\\beta r}dr=6/\\beta^4$). Es mayor que el más probable porque la distribución es asimétrica: la cola larga hacia radios grandes tira del promedio hacia arriba.' },
            { title: 'La respuesta de examen completa', text: '«Más probable: $a_0$. Medio: $3a_0/2$. No coinciden porque $P(r)$ es asimétrica.» Dos resultados, una razón: así se responde completa una pregunta de interpretación, y así se distingue de la memoria fría.' },
          ],
        },
      },
      {
        id: 'hid-9',
        kind: 'interpretacion',
        title: 'El espectro: series, Rydberg e ionización',
        text: 'El premio histórico de la derivación: todo el espectro del hidrógeno cae de $E_n=-13.6/n^2$ eV. Las líneas se organizan en **series** según el nivel de destino, y todas se comprimen en la fórmula de Rydberg — la que Balmer ajustó a ojo en 1885 y que aquí salió sin pedirle permiso a ningún dato.',
        application: {
          steps: [
            { title: 'La energía de una línea', text: 'Emisión $n_i\\to n_f$ (con $n_i>n_f$): $\\Delta E=E_{n_i}-E_{n_f}=13.6\\left(\\frac{1}{n_f^2}-\\frac{1}{n_i^2}\\right)$ eV, y el fotón cumple $\\Delta E=hc/\\lambda$. Esa diferencia es TODO el cálculo: el resto es aritmética.' },
            { title: 'La transición típica: 3→2 (Hα)', text: '$\\Delta E=13.6(1/4-1/9)=13.6\\cdot 5/36\\approx 1.89$ eV, y con $hc\\approx 1240$ eV·nm (número de bolsillo) sale $\\lambda\\approx 1240/1.89\\approx 656$ nm: la línea roja del hidrógeno, primera de Balmer. La pareja (1.89 eV, 656 nm) conviene tenerla de memoria.' },
            { title: 'Las series por destino', text: 'Lyman: caen a $n_f=1$, ultravioleta (la $2\\to1$ da 10.2 eV, 122 nm). Balmer: caen a $n_f=2$, visible (Hα 656 nm, Hβ 486 nm). Paschen: a $n_f=3$, infrarrojo. El nombre lo pone el destino, no el origen de la transición.' },
            { title: 'Rydberg e ionización', text: 'Reordenando $\\Delta E=hc/\\lambda$ sale $1/\\lambda=R\\left(1/n_f^2-1/n_i^2\\right)$ con $R=1.097\\times 10^7\\ \\text{m}^{-1}$. Y para ionizar desde el fundamental: $0-(-13.6\\ \\text{eV})=13.6$ eV, la energía de ionización — el precio exacto de arrancar el electrón.' },
          ],
        },
      },
      {
        id: 'hid-10',
        kind: 'interpretacion',
        title: '⟨r⟩ general, correspondencia con Bohr y virial',
        text: 'Tres resultados que visten cualquier respuesta: el $\\langle r\\rangle$ general (el átomo crece como $n^2$), el puente con las órbitas de Bohr (los estados «circulares» $l=n-1$ viven en $r\\approx n^2a_0$) y el teorema del virial, que reparte $E_n$ entre cinética y potencial sin calcular una sola integral.',
        application: {
          steps: [
            { title: 'El ⟨r⟩ general', text: '$\\langle r\\rangle_{nl}=\\frac{a_0}{2}\\left[3n^2-l(l+1)\\right]$. Chequea el 1s: $\\frac{a_0}{2}\\cdot 3=\\frac{3a_0}{2}$ ✓. La escala manda: $n^2a_0$ — los estados de Rydberg ($n$ grande) son átomos gigantes, miles de veces el tamaño del fundamental.' },
            { title: 'La correspondencia con Bohr', text: 'El estado más «circular» es $l=n-1$ (máximo momento angular): ahí $\\langle r\\rangle=\\frac{a_0}{2}\\left[3n^2-(n-1)n\\right]=\\frac{a_0}{2}(2n^2+n)\\approx n^2a_0$ para $n$ grande — justo el radio de la $n$-ésima órbita de Bohr. La vieja teoría cuántica era el límite $n\\to\\infty$ de la nueva: correspondencia en acción.' },
            { title: 'El virial del Coulomb', text: 'Para $V\\propto 1/r$, $2\\langle T\\rangle=-\\langle V\\rangle$; junto con $E=\\langle T\\rangle+\\langle V\\rangle$ da $\\langle T\\rangle=-E_n$ y $\\langle V\\rangle=2E_n$. Sin una sola integral: el teorema reparte la energía solo con la forma del potencial.' },
            { title: 'Los números del fundamental', text: 'Con $E_1=-13.6$ eV: $\\langle T\\rangle=+13.6$ eV, $\\langle V\\rangle=-27.2$ eV; suman $-13.6$ eV $=E_1$ ✓. Cinética positiva grande, potencial doble de negativo: el equilibrio exacto que sostiene al átomo.' },
          ],
        },
      },
      {
        id: 'hid-11',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: $E_1=-13.6$ eV ✓; con $n=1$ solo cabe $l=0$ (no existe el 1p) ✓; el nivel $n=2$ tiene 4 estados ($2s$ + los tres $2p$) ✓; $a_0$ tiene unidades de longitud y vale 0.529 Å ✓; y el $\\psi_{100}$ normaliza exactamente con $A=1/\\sqrt{\\pi a_0^3}$ ✓.',
        application: {
          steps: [
            { title: 'Test del fundamental', text: 'Tu derivación debe cerrar con $n=1\\Rightarrow l=0$: un solo estado $1s$, $E_1=-13.6$ eV, degeneración orbital 1. Si tu resultado permite un «1p», la condición $l\\le n-1$ se te escapó en la terminación.' },
            { title: 'Test de conteo', text: 'Recuenta niveles: $n=1$: 1 estado; $n=2$: 1+3=4; $n=3$: 1+3+5=9. Si tu suma no da $n^2$, revisa el techo de $l$ — es $n-1$, no $n$ — y recuerda el factor 2 del espín cuando lo pidan.' },
            { title: 'Test de normalización del 1s', text: '$\\int|\\psi_{100}|^2d^3r=\\frac{4\\pi}{\\pi a_0^3}\\int_0^\\infty r^2e^{-2r/a_0}dr=\\frac{4}{a_0^3}\\cdot\\frac{2}{(2/a_0)^3}=\\frac{4}{a_0^3}\\cdot\\frac{a_0^3}{4}=1$ ✓, usando $\\int_0^\\infty r^2e^{-\\beta r}dr=2/\\beta^3$.' },
            { title: 'Test de unidades y espectro', text: 'Dimensiones de $a_0=4\\pi\\varepsilon_0\\hbar^2/me^2$: longitud, valor 0.529 Å ✓. Y la transición 3→2 debe dar 1.89 eV y 656 nm; cualquier otra cosa delata un 13.6 mal ubicado o un $n_f/n_i$ invertido.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'ehid-1', q: 'Deriva las energías de Bohr desde la ecuación radial completa: análisis asintótico en ambos extremos, ansatz para $u$, serie de potencias y condición de terminación.', hintIndex: 4 },
      { id: 'ehid-2', q: '¿Por qué la serie de potencias de $v(\\rho)$ debe terminar? Relaciona el comportamiento de la serie infinita con $e^{\\rho}$ y con la normalizabilidad de $u$.', hintIndex: 3 },
      { id: 'ehid-3', q: 'Para $n=3$: enumera todos los pares $(l,m)$ permitidos, cuenta la degeneración del nivel y di cuántos estados hay incluyendo el espín.', hintIndex: 5 },
      { id: 'ehid-4', q: '¿Por qué la energía del hidrógeno no depende de $l$ ni de $m$? ¿Cuál de las dos degeneraciones es «accidental» y qué perturbaciones la rompen?', hintIndex: 6 },
      { id: 'ehid-5', q: 'Para el estado fundamental: calcula el radio más probable y el radio medio $\\langle r\\rangle$, y explica por qué no coinciden.', hintIndex: 7 },
      { id: 'ehid-6', q: 'Calcula la energía y la longitud de onda del fotón de la transición $3\\to 2$ (línea Hα de la serie de Balmer).', hintIndex: 8 },
      { id: 'ehid-7', q: 'Verifica el teorema del virial para el estado fundamental: obtén $\\langle T\\rangle$ y $\\langle V\\rangle$ y comprueba que suman $E_1$.', hintIndex: 9 },
    ],
    commonMistakes: [
      'Creer que existen el 1p o el 2d: la condición $l\\le n-1$ lo prohíbe (el grado del polinomio, $n-l-1$, no puede ser negativo). El primer $p$ es el 2p; el primer $d$, el 3d.',
      'Atribuir degeneración $2l+1$ al nivel del hidrógeno: esa es la del pozo esférico (§4.1). Aquí $E$ no depende de $l$ y el nivel $n$ trae $n^2$ estados ($2n^2$ con espín).',
      'Confundir el radio más probable con el radio medio: para el fundamental son $a_0$ y $3a_0/2$, distintos porque $P(r)$ es asimétrica (cola larga hacia afuera).',
      'Olvidar el signo o el $1/n^2$: las energías ligadas son negativas ($E_1=-13.6$ eV) y tienden a $0^-$ cuando $n$ crece — no a $-\\infty$ ni a $+\\infty$.',
      'Escribir $P(r)=|R(r)|^2$ sin el factor $r^2$: la probabilidad por unidad de $r$ vive en cascarones de volumen $\\propto r^2dr$; sin el factor, el 1s parecería más probable en $r=0$.',
      'Asignar $a_0$ como radio característico de todos los estados: $a_0$ es el máximo de $P(r)$ solo del 1s; en general $\\langle r\\rangle=(a_0/2)[3n^2-l(l+1)]$ crece como $n^2$.',
    ],
    prerequisites: ['ch4-41', 'ch4-43'],
    ch2Connections: [
      { sectionId: '2.3', note: 'El método es pariente del oscilador: serie de potencias que DEBE terminar (Hermite allá, Laguerre aquí).' },
    ],
  },
]
