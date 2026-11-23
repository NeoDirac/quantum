// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 4 — Parte D: §4.4.2 Precesión de Larmor + §4.4.3 Suma de momentos
// angulares
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español). Las ecuaciones son las estándar
// de la mecánica cuántica. Formato de texto: markdown ligero + LaTeX
// (mismo convenio que las pistas de los problemas: $...$ inline,
// $$...$$ en línea propia para ecuaciones destacadas).

import type { Ch4Topic } from './types'

export const PART_D_TOPICS: Ch4Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §4.4.2 (ejemplo) — PRECESIÓN DE LARMOR
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-46',
    sectionId: '4.4.2',
    order: 6,
    title: 'Precesión de Larmor: espín en campo uniforme',
    tagline: '¿Qué le pasa a un espín dentro de un campo magnético uniforme? Precesa como un trompo, con la frecuencia de Larmor ω = eB/m — el ejemplo dinámico de §4.4.2 y la base física de la resonancia magnética.',
    difficulty: 3,
    figure: 'precession',
    vignette:
      'Es **la pregunta de dinámica del capítulo de espín**: hasta ahora el campo magnético servía para medir (Stern-Gerlach) o para etiquetar energías; ahora preguntamos **qué pasa con el tiempo**. La respuesta tiene una belleza escandalosa: el vector $\\langle\\vec S\\rangle$ gira alrededor del campo como un trompo que cae, sin coste energético, con la **frecuencia de Larmor**. Y la ecuación que lo describe, $\\frac{d\\langle\\vec S\\rangle}{dt}=\\gamma\\,\\langle\\vec S\\rangle\\times\\vec B$, es **exactamente** la clásica — un regalo raro de la mecánica cuántica.\n\n¿Por qué importa? Porque cuando añades un pequeño campo transversal que oscila **a esa misma frecuencia**, el espín invierte: es la **resonancia magnética**, el principio físico de las imágenes MRI de un hospital y del ESR de laboratorio. En oral: «derive la precesión» o «¿qué frecuencia hace flip al espín?» salen de este tema.',
    setup: [
      'El montaje: una partícula de espín 1/2 **en reposo** en un campo magnético uniforme $\\vec B = B\\,\\hat z$. No hay dinámica espacial: toda la física está en la evolución del espinor $\\chi(t)$.',
      'El hamiltoniano es la energía del dipolo magnético en el campo:',
      '$$H=-\\vec\\mu\\cdot\\vec B.$$',
      'Para el espín del electrón, $\\vec\\mu_s=-\\frac{e}{m}S$ (con $g_s\\approx 2$). **Cuidado con la doble negativa**: el signo menos de la energía y el de $\\vec\\mu$ se cancelan:',
      '$$H=+\\frac{eB}{m}\\,S_z\\equiv\\omega\\,S_z,\\qquad \\omega\\equiv\\frac{eB}{m}=\\frac{2\\mu_BB}{\\hbar},$$',
      'donde $\\omega$ es la **frecuencia de Larmor** (angular).',
      'Autoestados: $|\\uparrow\\rangle$ y $|\\downarrow\\rangle$ (autoestados de $S_z$) con energías',
      '$$E_\\pm=\\pm\\frac{eB}{m}\\cdot\\frac{\\hbar}{2}=\\pm\\mu_BB.$$',
      'Nota la trampa: el estado de **menor** energía es el espín abajo ($m_s=-\\tfrac12$), cuyo momento magnético queda alineado con el campo. Separación entre los dos niveles: $\\Delta E=2\\mu_BB$.',
    ],
    derivation: {
      intro:
        'La derivación completa: escribir $H$, evolucionar el espinor, extraer $\\langle S_x\\rangle$, $\\langle S_y\\rangle$, $\\langle S_z\\rangle$ y reconocer el trompo. Al final, la ruta corta por conmutadores (Ehrenfest).',
      steps: [
        {
          title: 'Escribe H = −μ·B con los signos bajo control',
          text: 'La energía de un dipolo es $U=-\\vec\\mu\\cdot\\vec B$. Para el espín del electrón, $\\vec\\mu_s=-\\frac{e}{m}S$ (carga negativa: $\\vec\\mu$ **antiparalelo** a $\\vec S$; factor $g_s=2$ ya incluido). Con $\\vec B=B\\hat z$:\n$$H=-\\left(-\\frac{e}{m}\\vec S\\right)\\cdot B\\hat z=\\frac{eB}{m}S_z=\\omega S_z.$$\nDos signos menos que se comen: si tu $H$ sale con signo contrario, revisa este paso primero.',
        },
        {
          title: 'Diagonaliza: dos niveles',
          text: '$H=\\omega S_z$ ya es diagonal en la base $|\\uparrow\\rangle,|\\downarrow\\rangle$:\n$$H|\\uparrow\\rangle=+\\frac{\\hbar\\omega}{2}|\\uparrow\\rangle=+\\mu_BB\\,|\\uparrow\\rangle,\\qquad H|\\downarrow\\rangle=-\\mu_BB\\,|\\downarrow\\rangle.$$\nEl espín abajo es el estado **fundamental** en el campo (su $\\vec\\mu$, no su $\\vec S$, se alinea con $\\vec B$).',
        },
        {
          title: 'Evolución de cada autoestado',
          text: 'Los estados estacionarios solo ganan fase (§2.1):\n$$|\\uparrow\\rangle\\to e^{-iE_+t/\\hbar}|\\uparrow\\rangle=e^{-i\\omega t/2}|\\uparrow\\rangle,\\qquad |\\downarrow\\rangle\\to e^{+i\\omega t/2}|\\downarrow\\rangle.$$\nCada fase gira a $\\omega/2$; lo que importa físicamente es su **relativa**, que gira a $\\omega$.',
        },
        {
          title: 'El espinor general, evolucionado',
          text: 'Con $\\chi(0)=\\begin{pmatrix}a\\\\ b\\end{pmatrix}=a\\,\\chi_++b\\,\\chi_-$ normalizado ($|a|^2+|b|^2=1$):\n$$\\chi(t)=a\\,e^{-i\\omega t/2}\\chi_+ + b\\,e^{+i\\omega t/2}\\chi_-.$$',
        },
        {
          title: '⟨S_z⟩: constante',
          text: '$\\langle S_z\\rangle=\\frac{\\hbar}{2}\\left(|a|^2-|b|^2\\right)$: las fases se cancelan en los módulos. Tiene sentido: $[H,S_z]=0$, medir $S_z$ es compatible con la energía — **no hay nada que evolucione** ahí.',
        },
        {
          title: '⟨S_x⟩ y ⟨S_y⟩: giran',
          text: 'Con $\\langle S_x\\rangle=\\chi^\\dagger\\frac{\\hbar}{2}\\sigma_x\\chi$ (y análogo para $y$) sale\n$$\\langle S_x\\rangle(t)=\\hbar\\,\\mathrm{Re}\\!\\left[a^*b\\,e^{i\\omega t}\\right],\\qquad \\langle S_y\\rangle(t)=\\hbar\\,\\mathrm{Im}\\!\\left[a^*b\\,e^{i\\omega t}\\right].$$\nEl número complejo $a^*b$ gira en el plano a frecuencia $\\omega$: la componente transversal del espín **rota** alrededor del campo.',
        },
        {
          title: 'Ejemplo estrella: χ(0) = |↑x⟩',
          text: 'Parte con el espín «arriba» en $x$: $\\chi(0)=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ 1\\end{pmatrix}$, o sea $a=b=\\tfrac{1}{\\sqrt2}$, $a^*b=\\tfrac12$:\n$$\\langle S_x\\rangle=\\frac{\\hbar}{2}\\cos\\omega t,\\qquad \\langle S_y\\rangle=\\frac{\\hbar}{2}\\sin\\omega t,\\qquad \\langle S_z\\rangle=0.$$\nEl extremo de $\\langle\\vec S\\rangle$ recorre un círculo perfecto en el plano $xy$.',
        },
        {
          title: 'El cuadro físico: el trompo',
          text: 'En general $\\langle\\vec S\\rangle$ gira sobre un **cono** alrededor de $\\vec B$: $\\langle S_z\\rangle$ fija la altura, la parte transversal gira a $\\omega$, y $|\\langle\\vec S\\rangle|$ no cambia. Es la imagen clásica de la precesión de un momento magnético — emergiendo de pura mecánica cuántica.',
        },
        {
          title: 'La ruta corta: Ehrenfest, y es EXACTA',
          text: 'Con $\\frac{d\\langle\\vec S\\rangle}{dt}=\\frac{i}{\\hbar}\\langle[H,\\vec S]\\rangle$ y $H=\\omega S_z$: $[S_z,S_x]=i\\hbar S_y$ da $\\frac{d\\langle S_x\\rangle}{dt}=-\\omega\\langle S_y\\rangle$, y cíclicamente. En forma vectorial:\n$$\\boxed{\\,\\frac{d\\langle\\vec S\\rangle}{dt}=\\gamma\\,\\langle\\vec S\\rangle\\times\\vec B\\,},\\qquad \\gamma=-\\frac{e}{m}$$\nY ojo: como $H$ es **lineal** en $\\vec S$, aquí la ecuación de Ehrenfest no es aproximada — es exacta. La misma ecuación que la peonza clásica.',
        },
        {
          title: 'La energía no se mueve',
          text: '$\\langle H\\rangle=\\omega\\langle S_z\\rangle$ es constante. La precesión **no cuesta energía**: el campo uniforme solo cambia la dirección de la parte transversal del espín, nunca lo alinea ni lo invierte. Para invertir el espín (bajar de $E_+$ a $E_-$) hace falta algo más: un campo transversal que lleve energía justa.',
        },
        {
          title: 'Resonancia: el campo que sí invierte el espín',
          text: 'Añade un campo pequeño $\\vec B_1$ perpendicular, oscilante a frecuencia $\\omega$: cuando la frecuencia del campo «pega» con la de Larmor, el sistema absorbe cuantos $\\hbar\\omega=\\Delta E=2\\mu_BB$ y el espín **invierte**. Esa es la **resonancia magnética** — el principio del ESR (electrones) y de la RMN/MRI (protón, $\\gamma_p$: $\\approx 42.6$ MHz por tesla).',
        },
        {
          title: 'Números y dirección de B arbitraria',
          text: 'Para el electrón: $\\omega=\\frac{eB}{m}=1.76\\times10^{11}B$ rad/s ($\\approx 28$ GHz a 1 T). Si $\\vec B$ apunta hacia otra parte, no hay pánico: elige tu eje $z\'$ a lo largo de $\\vec B$, repite la derivación y el espín precesa alrededor de $\\vec B$ con el mismo $\\omega=|\\gamma|B$. La física no depende del sistema de ejes.',
        },
      ],
    },
    keyResults: [
      { label: 'Hamiltoniano', latex: 'H=-\\vec\\mu\\cdot\\vec B=\\frac{eB}{m}S_z=\\omega S_z,\\qquad \\omega=\\frac{eB}{m}' },
      { label: 'Frecuencia de Larmor', latex: '\\omega=\\frac{g_s\\mu_BB}{\\hbar}=\\frac{eB}{m}\\approx1.76\\times10^{11}B\\ \\text{rad/s}', note: 'Para el espín del electrón (g_s ≈ 2).' },
      { label: 'Energías', latex: 'E_\\pm=\\pm\\mu_BB', note: 'El estado inferior es el espín abajo (μ alineado con B).' },
      { label: 'Espinor evolucionado', latex: '\\chi(t)=a\\,e^{-i\\omega t/2}\\chi_+ + b\\,e^{+i\\omega t/2}\\chi_-' },
      { label: 'Componentes de ⟨S⟩', latex: '\\langle S_x\\rangle=\\hbar\\,\\mathrm{Re}(a^*be^{i\\omega t}),\\ \\ \\langle S_y\\rangle=\\hbar\\,\\mathrm{Im}(a^*be^{i\\omega t}),\\ \\ \\langle S_z\\rangle=\\tfrac{\\hbar}{2}(|a|^2-|b|^2)' },
      { label: 'Caso |↑x⟩ inicial', latex: '\\langle S_x\\rangle=\\tfrac{\\hbar}{2}\\cos\\omega t,\\qquad \\langle S_y\\rangle=\\tfrac{\\hbar}{2}\\sin\\omega t,\\qquad \\langle S_z\\rangle=0' },
      { label: 'Ecuación vectorial (exacta)', latex: '\\frac{d\\langle\\vec S\\rangle}{dt}=\\gamma\\,\\langle\\vec S\\rangle\\times\\vec B,\\qquad \\gamma=-\\frac{e}{m}' },
      { label: 'Separación de niveles', latex: '\\Delta E=2\\mu_BB=\\hbar\\omega', note: 'La frecuencia que debe tener un campo transversal para invertir el espín.' },
    ],
    hints: [
      {
        id: 'plm-1',
        kind: 'reconocimiento',
        title: '¿Qué problema de Larmor tengo delante?',
        text: 'Señales: «espín en un campo $\\vec B$ uniforme», «evolución temporal del espinor», «precesión», «frecuencia de Larmor», «¿cuánto vale $\\langle S_x\\rangle$ en $t$?» o una historia de RMN/MRI. El dato clave del enunciado: el campo es **uniforme** (si es inhomogéneo, eso es Stern-Gerlach; si es transversal y oscilante, eso es resonancia).',
        application: {
          steps: [
            { title: 'Clasifica el campo', text: 'Uniforme y estático → precesión (este tema). Inhomogéneo → Stern-Gerlach (§4.4.2, ch4-45). Transversal oscilante → resonancia (la pista final de esta escalera).' },
            { title: 'Clasifica la pregunta', text: '¿(i) escribir $H$ y $E_\\pm$? ¿(ii) evolucionar un $\\chi(0)$ dado y dar $\\langle S_i\\rangle(t)$? ¿(iii) demostrar la ecuación vectorial? ¿(iv) números ($\\omega$, frecuencia de flip)? Cada tipo tiene su peldaño.' },
            { title: 'Revisa el estado inicial', text: '¿$\\chi(0)$ en la base $z$ (fases puras, aburrido)? ¿En la base $x$ (el caso bonito con precesión visible)? ¿Genérico $(a,b)$? La forma del resultado cambia, la frecuencia nunca.' },
          ],
        },
      },
      {
        id: 'plm-2',
        kind: 'planteamiento',
        title: 'Construye H = −μ·B sin errores de signo',
        text: 'El 90 % de los fallos de este tema son de signo. La cadena completa: (1) energía de un dipolo $U=-\\vec\\mu\\cdot\\vec B$; (2) para el **espin** del electrón $\\vec\\mu_s=-\\frac{e}{m}\\vec S$ (carga negativa, $g_s\\approx2$); (3) por tanto $H=+\\frac{eB}{m}S_z$. El signo final es **positivo** para el electrón en $B\\hat z$.',
        application: {
          steps: [
            { title: 'Escribe las tres piezas', text: '$U=-\\vec\\mu\\cdot\\vec B$ (física clásica del dipolo); $\\vec\\mu_s=-\\frac{e}{m}\\vec S$ (§4.4.2); $\\vec B=B\\hat z$ (enunciado). Nada más hace falta.' },
            { title: 'Multiplica con calma', text: '$H=-\\left(-\\frac{e}{m}\\vec S\\right)\\cdot B\\hat z=+\\frac{eB}{m}S_z$. Bautiza $\\omega\\equiv eB/m$ y queda $H=\\omega S_z$: limpio y diagonal.' },
            { title: 'Extrae los niveles', text: '$E_\\pm=\\pm\\frac{\\hbar\\omega}{2}=\\pm\\mu_BB$. Marca con círculo el estado inferior: espín **abajo**. Y la separación $\\Delta E=2\\mu_BB$ — la usarás en resonancia.' },
          ],
        },
      },
      {
        id: 'plm-3',
        kind: 'planteamiento',
        title: 'La evolución son fases sobre autoestados',
        text: 'Todo el tema es §2.1 disfrazado: los autoestados de $H$ ganan la fase $e^{-iEt/\\hbar}$, y una superposición evoluciona con **fases relativas**. Aquí: $|\\uparrow\\rangle\\to e^{-i\\omega t/2}|\\uparrow\\rangle$ y $|\\downarrow\\rangle\\to e^{+i\\omega t/2}|\\downarrow\\rangle$; la fase relativa es $e^{-i\\omega t}$ — eso, y solo eso, es la precesión.',
        application: {
          steps: [
            { title: 'Aplica la regla de fase', text: '«Estado estacionario → multiplica por $e^{-iEt/\\hbar}$». Con $E_+=+\\hbar\\omega/2$: $e^{-i\\omega t/2}$. Con $E_-=-\\hbar\\omega/2$: $e^{+i\\omega t/2}$. Nada de evolucionar «el espinor» en bloque: componente a componente.' },
            { title: 'No confundas ω con ω/2', text: 'CADA fase gira a $\\omega/2$ (por el $\\pm\\hbar/2$ de $S_z$). La física observable depende de la fase **relativa**, que gira a $\\omega$. Si tu $\\langle S_x\\rangle$ oscila a $\\omega/2$, te comiste un 2.' },
            { title: 'Recupera el estado inicial', text: 'En $t=0$ debe salir $\\chi(0)=a\\chi_+ + b\\chi_-$: tus constantes $a,b$ son las componentes iniciales. El problema «dado $\\chi(0)$, hallar $\\chi(t)$» se reduce a pegar las dos fases.' },
          ],
        },
      },
      {
        id: 'plm-4',
        kind: 'tecnica',
        title: 'Las tres esperanzas, calculadas sin miedo',
        text: 'La cuenta mecánica: $\\langle S_i\\rangle=\\chi(t)^\\dagger\\frac{\\hbar}{2}\\sigma_i\\,\\chi(t)$. Para $S_z$ sobreviven los módulos; para $S_x$ y $S_y$ sobrevive el producto $a^*b$ multiplicado por la fase relativa $e^{i\\omega t}$.',
        application: {
          intro: 'La cuenta, paso a paso con $\\chi(t)=\\begin{pmatrix}a\\,e^{-i\\omega t/2}\\\\ b\\,e^{+i\\omega t/2}\\end{pmatrix}$:',
          steps: [
            { title: '⟨S_z⟩: módulos', text: '$\\chi^\\dagger\\sigma_z\\chi=|a|^2-|b|^2$ (los $e^{\\pm i\\omega t/2}$ se cancelan con sus conjugados). $\\langle S_z\\rangle=\\frac{\\hbar}{2}(|a|^2-|b|^2)$: **constante**.' },
            { title: '⟨S_x⟩: la parte real', text: '$\\chi^\\dagger\\sigma_x\\chi=a^*e^{+i\\omega t/2}\\,b\\,e^{+i\\omega t/2}+b^*e^{-i\\omega t/2}\\,a\\,e^{-i\\omega t/2}=a^*b\\,e^{i\\omega t}+\\mathrm{c.c.}=2\\,\\mathrm{Re}(a^*be^{i\\omega t})$. Con el $\\hbar/2$: $\\langle S_x\\rangle=\\hbar\\,\\mathrm{Re}(a^*be^{i\\omega t})$.' },
            { title: '⟨S_y⟩: la parte imaginaria', text: 'La misma cuenta con $\\sigma_y$ deja $\\langle S_y\\rangle=\\hbar\\,\\mathrm{Im}(a^*be^{i\\omega t})$. El par (Re, Im) gira en círculo: ahí está la precesión, en una línea.' },
            { title: 'Chequea con el ejemplo', text: 'Con $\\chi(0)=\\frac{1}{\\sqrt2}(1,1)$: $a^*b=\\frac12$ → $\\langle S_x\\rangle=\\frac{\\hbar}{2}\\cos\\omega t$, $\\langle S_y\\rangle=\\frac{\\hbar}{2}\\sin\\omega t$, $\\langle S_z\\rangle=0$. Círculo perfecto de radio $\\hbar/2$.' },
          ],
        },
      },
      {
        id: 'plm-5',
        kind: 'tecnica',
        title: 'La ecuación vectorial por conmutadores (dos líneas)',
        text: 'La versión elegante que enamora al profesor: $\\frac{d\\langle\\vec S\\rangle}{dt}=\\frac{i}{\\hbar}\\langle[H,\\vec S]\\rangle$. Con $H=\\omega S_z$ y $[S_z,S_x]=i\\hbar S_y$: $\\frac{d\\langle S_x\\rangle}{dt}=-\\omega\\langle S_y\\rangle$; y su cíclica $\\frac{d\\langle S_y\\rangle}{dt}=+\\omega\\langle S_x\\rangle$. Eso ES la rotación, y en forma vectorial: $\\frac{d\\langle\\vec S\\rangle}{dt}=\\gamma\\langle\\vec S\\rangle\\times\\vec B$ con $\\gamma=-e/m$.',
        application: {
          steps: [
            { title: 'Escribe Ehrenfest para S', text: '$\\frac{d\\langle\\vec S\\rangle}{dt}=\\frac{i}{\\hbar}\\langle[H,\\vec S]\\rangle$ (sin el término $\\langle\\partial S/\\partial t\\rangle$: $S$ no depende explícitamente del tiempo).' },
            { title: 'Calcula un conmutador', text: '$[H,S_x]=\\omega[S_z,S_x]=\\omega\\,i\\hbar S_y$. Entonces $\\frac{d\\langle S_x\\rangle}{dt}=\\frac{i}{\\hbar}\\,i\\hbar\\omega\\,\\langle S_y\\rangle=-\\omega\\langle S_y\\rangle$. La cíclica da la de $y$.' },
            { title: 'Reconoce la forma vectorial', text: 'Las dos ecuaciones juntas son exactamente $\\gamma\\langle\\vec S\\rangle\\times\\vec B$ con $\\gamma=-e/m$: el producto cruz produce $(-\\gamma B\\langle S_y\\rangle,\\ \\gamma B\\langle S_x\\rangle,\\ 0)$ y con $\\gamma B=-\\omega$... cuadra con lo calculado.' },
            { title: 'Subraya lo importante', text: 'Como $H$ es **lineal** en $\\vec S$, la ecuación de Ehrenfest es **exacta**, no un promedio aproximado. El valor esperado cuántico obedece la ecuación clásica del trompo sin corrección alguna — frases así valen puntos en un oral.' },
          ],
        },
      },
      {
        id: 'plm-6',
        kind: 'tecnica',
        title: '¿Y si B no apunta en z?',
        text: 'Truco de nivel: elige tu eje $z\'$ **a lo largo de $\\vec B$**. En esa base todo lo de este tema se repite idéntico ($H=\\omega S_{z\'}$), y el espín precesa alrededor de $\\vec B$ con $\\omega=|\\gamma|B$. Alternativa técnica: escribir $\\chi(t)=e^{-i\\omega t\\hat n\\cdot\\sigma/2}\\chi(0)$ con $\\hat n$ la dirección del campo.',
        application: {
          steps: [
            { title: 'Rota el sistema mental, no las matrices', text: 'No rotes $\\sigma_x,\\sigma_y,\\sigma_z$ una a una: di «tomo $z\'$ según $\\vec B$» y escribe $H=\\omega S_{z\'}$. El formalismo no distingue ejes: la física es la misma.' },
            { title: 'Recicla los resultados', text: 'En la base prima: $\\langle S_{z\'}\\rangle$ constante, componentes transversales girando a $\\omega$. Deshecha la traducción solo si el enunciado pide explícitamente $\\langle S_x\\rangle$ en los ejes viejos (entonces proyecta).' },
            { title: 'La frecuencia nunca cambia', text: '$\\omega=|\\gamma|B$ depende del módulo del campo, no de su dirección. Un problema con $\\vec B=B(\\hat x+\\hat z)/\\sqrt2$ tiene la misma frecuencia de Larmor que $\\vec B=B\\hat z$.' },
          ],
        },
      },
      {
        id: 'plm-7',
        kind: 'interpretacion',
        title: 'El cono de precesión y sus números',
        text: 'La imagen para siempre: $\\langle\\vec S\\rangle$ barre un cono alrededor de $\\vec B$ — altura $\\langle S_z\\rangle$ fija, radio transversal girando a $\\omega=eB/m\\approx1.76\\times10^{11}B$ rad/s (¡28 mil millones de vueltas por segundo en un tesla!). El **sentido** del giro lo fija el signo de $\\gamma$: para el electrón ($\\gamma<0$) es horario visto desde la punta de $\\vec B$.',
        application: {
          steps: [
            { title: 'Dibuja el cono', text: 'Eje $z$ hacia arriba con $\\vec B$; un vector inclinado desde el origen; una flecha circular alrededor del eje. Ese dibujo de diez segundos acompaña cualquier respuesta de este tema y ordena las tres esperanzas.' },
            { title: 'Calcula un número memorable', text: 'Con $B=1$ T: $\\omega=1.76\\times10^{11}$ rad/s → $f=\\omega/2\\pi\\approx28$ GHz (microondas). Por eso el ESR opera en microondas y la RMN (protón, $\\gamma$ 658 veces menor) en radiofrecuencias ($\\approx42.6$ MHz).' },
            { title: 'Cuida el sentido de giro', text: 'Del par $\\left(d\\langle S_x\\rangle/dt=-\\omega\\langle S_y\\rangle,\\ d\\langle S_y\\rangle/dt=+\\omega\\langle S_x\\rangle\\right)$: en $t=0$ con $\\langle\\vec S\\rangle$ sobre $x$, la velocidad apunta a $+y$ — giro antihorario en el plano $xy$... para $\\omega>0$ así definido. Si el profesor pide el sentido físico, argumenta desde $\\gamma<0$: el momento angular precede «alrededor» del campo en el sentido del producto cruz.' },
          ],
        },
      },
      {
        id: 'plm-8',
        kind: 'interpretacion',
        title: 'Qué se conserva y qué no (y la energía)',
        text: 'Conservado: $\\langle S_z\\rangle$ (porque $[H,S_z]=0$) y por tanto $\\langle H\\rangle$: **la precesión es gratuita**. No conservado: $\\langle S_x\\rangle$, $\\langle S_y\\rangle$ (sus conmutadores con $H$ no se anulan). El campo uniforme no puede alinear ni invertir el espín — solo hacerle girar el sombrero.',
        application: {
          steps: [
            { title: 'Argumenta con conmutadores', text: '«$[H,S_z]=0$ ⇒ $\\langle S_z\\rangle$ constante; $[H,S_x]=i\\hbar\\omega S_y\\neq0$ ⇒ $\\langle S_x\\rangle$ evoluciona». Esta simetría de juicio (compatible vs incompatible) es la misma de §4.4.1 con las mediciones.' },
            { title: 'Sigue la energía', text: '$\\langle H\\rangle=\\omega\\langle S_z\\rangle$ = constante. La precesión no absorbe ni emite: es dinámica «sin coste». Por eso un campo uniforme estático jamás produce resonancia.' },
            { title: 'Distinto en Stern-Gerlach', text: 'En el imán inhomogéneo la fuerza sí trabaja sobre el átomo (energía potencial $-\\vec\\mu\\cdot\\vec B$ depende de la posición): ahí hay separación espacial. Uniforme = torque/precesión; inhomogéneo = fuerza. Esa pareja de frases responde media pregunta de examen.' },
          ],
        },
      },
      {
        id: 'plm-9',
        kind: 'interpretacion',
        title: 'Resonancia: el campo que sí invierte el espín',
        text: 'Si añades un campo pequeño $\\vec B_1\\perp\\vec B$ que oscila a frecuencia $\\omega$, el sistema puede absorber exactamente $\\hbar\\omega=\\Delta E=2\\mu_BB$ e invertir el espín de $|\\uparrow\\rangle$ a $|\\downarrow\\rangle$. En **resonancia** (frecuencia justa) las inversiones son eficientes; fuera de ella, nada. De ahí: ESR (espín del electrón) y RMN/MRI (espín del protón).',
        application: {
          steps: [
            { title: 'Empareja frecuencia y energía', text: 'El «cuanto» disponible es $\\hbar\\omega_\\text{campo}$. La brecha es $2\\mu_BB=\\hbar\\omega_\\text{Larmor}$. Igualarlas: $\\omega_\\text{campo}=\\omega_\\text{Larmor}$. Esa igualdad es toda la condición de resonancia.' },
            { title: 'Calcula la frecuencia de un protón', text: 'Para el protón, $\\gamma_p=g_p\\frac{e}{2m_p}$ con $g_p\\approx5.59$: $f\\approx42.6$ MHz por tesla. Un MRI de 1.5 T sintoniza su radio en $\\approx64$ MHz — FM de hospital.' },
            { title: 'Conecta con la relajación', text: 'Los espines invertidos devuelven la energía al relajarse: esa señal de radio emitida es lo que la MRI mide para reconstruir tejidos. No necesitas más detalle para el examen: la cadena «precesión → resonancia → señal» es la respuesta completa.' },
          ],
        },
      },
      {
        id: 'plm-10',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: $E_\\pm=\\pm\\mu_BB$ y el estado inferior es espín **abajo**; con $\\chi(0)=|\\uparrow_x\\rangle$ debe salir $\\langle S_x\\rangle=\\frac{\\hbar}{2}\\cos\\omega t$; las fases individuales llevan $\\omega/2$ y la relativa $\\omega$; unidades de $\\omega$ (rad/s: $eB/m$ tiene unidades correctas); y $\\vec B\\to-\\vec B$ debe invertir el sentido de giro.',
        application: {
          steps: [
            { title: 'Test del estado inicial recuperado', text: 'Evalúa tu $\\chi(t)$ en $t=0$: deben reaparecer $a$ y $b$ exactamente. Si aparece una fase global extra, es inofensiva; si aparece una relativa, error de signo en algún $E$.' },
            { title: 'Test del promedio rápido', text: 'En $t=\\pi/\\omega$ con $\\chi(0)=|\\uparrow_x\\rangle$: $\\langle S_x\\rangle=-\\hbar/2$ y $\\langle S_y\\rangle=0$ — el espín dio media vuelta. En $t=2\\pi/\\omega$ vuelve al inicio: el período completo es $2\\pi/\\omega$.' },
            { title: 'Test de simetría B → −B', text: 'Cambiar el signo de $\\vec B$ cambia $\\omega\\to-\\omega$: el sentido de giro se invierte y $\\langle S_z\\rangle$ pasa a medir la otra banda de energía. Si tu solución no tiene esa flexibilidad, hay un signo pegado en algún lado.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'elm-1', q: 'Escribe el hamiltoniano de un electrón de espín 1/2 en $\\vec B=B\\hat z$ (con cuidado de signos) y da las energías $E_\\pm$; ¿cuál estado es el fundamental?', hintIndex: 1 },
      { id: 'elm-2', q: 'Con $\\chi(0)=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ 1\\end{pmatrix}$, calcula $\\chi(t)$ y las tres esperanzas $\\langle S_i\\rangle(t)$.', hintIndex: 3 },
      { id: 'elm-3', q: 'Demuestra que $\\frac{d\\langle\\vec S\\rangle}{dt}=\\gamma\\,\\langle\\vec S\\rangle\\times\\vec B$ con $\\gamma=-e/m$, y explica por qué aquí Ehrenfest es exacto.', hintIndex: 4 },
      { id: 'elm-4', q: '¿Por qué $\\langle S_z\\rangle$ se conserva pero $\\langle S_x\\rangle$ no? ¿Qué pasa con la energía durante la precesión?', hintIndex: 7 },
      { id: 'elm-5', q: 'Calcula la frecuencia de Larmor de un electrón en $B=1$ T. ¿Qué tipo de campo adicional y con qué frecuencia provocaría la inversión del espín?', hintIndex: 8 },
      { id: 'elm-6', q: 'Si $\\vec B$ apunta en una dirección arbitraria, ¿cómo plantearías el problema y cuál es el resultado físico?', hintIndex: 5 },
    ],
    commonMistakes: [
      'Perder un signo en $H=-\\vec\\mu\\cdot\\vec B$ con $\\vec\\mu_s=-\\frac{e}{m}\\vec S$: el resultado para el electrón en $B\\hat z$ es $H=+\\frac{eB}{m}S_z$.',
      'Confundir $\\omega$ con $\\omega/2$: cada fase individual gira a $\\omega/2$; la fase **relativa** (la física observable) gira a $\\omega$.',
      'Creer que la precesión cambia la energía: $\\langle H\\rangle$ y $\\langle S_z\\rangle$ son constantes.',
      'Usar $\\omega=eB/2m$ (eso es orbital con $g=1$); para el espín del electrón $g_s\\approx2$ y $\\omega=eB/m$.',
      'Esperar que $\\langle\\vec S\\rangle$ se alinee con $\\vec B$ espontáneamente: el campo uniforme solo hace precesar; invertir el espín exige un campo transversal resonante.',
      'Tratar la ecuación de Ehrenfest como aproximada: con $H$ lineal en $\\vec S$ es exacta.',
    ],
    prerequisites: ['ch4-44', 'ch4-45'],
    ch2Connections: [
      { sectionId: '2.1', note: 'La evolución temporal es la de los estados estacionarios de §2.1: cada autoestado gira con e^{−iEt/ħ}; aquí la superposición de dos niveles produce la precesión.' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // §4.4.3 — SUMA DE MOMENTOS ANGULARES: SINGLETE Y TRIPLETE
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-47',
    sectionId: '4.4.3',
    order: 7,
    title: 'Suma de momentos angulares: singlete y triplete',
    tagline: 'Cuando una partícula trae DOS momentos angulares (dos espines, u orbital + espín), el total se organiza con la regla del triángulo. Para dos espines ½ nacen el triplete (s = 1) y el singlete (s = 0) — la puerta al hiperfino de 21 cm y a los fermiones idénticos.',
    difficulty: 3,
    figure: 'addition',
    vignette:
      'El electrón trae $\\vec L$ **y** $\\vec S$; un átomo trae muchos. Cuando hay dos momentos angulares en juego, el estado total se puede escribir en **dos alfabetos**: el desacoplado $|j_1m_1\\rangle|j_2m_2\\rangle$ (cada partícula con su etiqueta) y el acoplado $|jm\\rangle$ (el par como un solo objeto). La **regla del triángulo** dice qué valores de $j$ totales son posibles, y los coeficientes de Clebsch-Gordan son el diccionario entre ambos alfabetos.\n\nEl caso que hay que dominar con los ojos cerrados: **dos espines ½**. Cuatro estados de producto que se reorganizan en un **triplete** ($s=1$: tres estados, simétricos) y un **singlete** ($s=0$: un estado, antisimétrico). Esa división gobierna la línea de 21 cm del hidrógeno (¡la firma de radio del universo!), el helio para/orto y, en el capítulo 5, el principio de Pauli.',
    setup: [
      'Dos momentos angulares que actúan sobre grados de libertad **distintos** (partícula 1 y partícula 2): todas las componentes de $\\vec J_1$ conmutan con todas las de $\\vec J_2$. El total:',
      '$$\\vec J=\\vec J_1+\\vec J_2.$$',
      'Lo que está fijo: $j_1$ y $j_2$. La pregunta del tema: ¿qué valores admite el total $j$, y cómo son sus estados?',
      '**La regla del triángulo** (la respuesta):',
      '$$j=|j_1-j_2|,\\ |j_1-j_2|+1,\\ \\dots,\\ j_1+j_2,$$',
      'y para cada $j$: $m=m_1+m_2=-j,\\dots,j$ (el $m$ total es la **suma** de los individuales).',
      '**Conteo de seguridad**: el número de estados de producto, $(2j_1+1)(2j_2+1)$, tiene que repartirse entre los $j$ permitidos: $\\sum_j(2j+1)$. Ejemplos: $\\tfrac12\\oplus\\tfrac12$: $4=3+1$; $1\\oplus\\tfrac12$: $6=4+2$; $1\\oplus1$: $9=5+3+1$.',
      'El caso estrella: dos espines $\\tfrac12$ → $s=1$ (**TRIPLETE**) o $s=0$ (**SINGLETE**).',
      'La herramienta mágica para calcular sin tocar estados:',
      '$$\\vec S_1\\cdot\\vec S_2=\\tfrac12\\left(S^2-S_1^2-S_2^2\\right).$$',
      '(Y recuerda: $S_- = S_{1-}+S_{2-}$, con $S_{1-}$ actuando solo sobre la partícula 1.)',
    ],
    derivation: {
      intro:
        'La construcción completa de los cuatro estados de dos espines ½, el truco de operadores para sus energías de acoplamiento, y la aplicación al hidrógeno (21 cm). Intenta anticipar cada paso.',
      steps: [
        {
          title: 'Los dos alfabetos',
          text: 'Base **desacoplada** (cada partícula con su etiqueta): $|\\uparrow\\uparrow\\rangle,\\ |\\uparrow\\downarrow\\rangle,\\ |\\downarrow\\uparrow\\rangle,\\ |\\downarrow\\downarrow\\rangle$ (notación $|m_1m_2\\rangle$). Base **acoplada**: $|s\\,m\\rangle$ con $s=1$ o $s=0$. Ambas describen el mismo espacio de 4 dimensiones: la gracia es pasar de una a otra.',
        },
        {
          title: 'Los estados estirados ya están listos',
          text: 'El de arriba del todo: $|1,1\\rangle=|\\uparrow\\uparrow\\rangle$. Es autoestado de $S_z$ con $m=1$ (suma de $+\\tfrac12+\\tfrac12$) y de $S^2$ con $s=1$ — el único $j$ que llega a $m=1$ (el triángulo da $s\\in\\{0,1\\}$ y solo $s=1$ tiene $m=1$). Igual: $|1,-1\\rangle=|\\downarrow\\downarrow\\rangle$.',
        },
        {
          title: '⭐ Construye |1,0⟩ con la escalera',
          text: 'Baja del techo con $S_-=S_{1-}+S_{2-}$. Como $S_-$ no cambia $s$, $S_-|1,1\\rangle=\\hbar\\sqrt{1(2)-1(0)}\\,|1,0\\rangle=\\hbar\\sqrt2\\,|1,0\\rangle$. Por otro lado, actuando sobre el producto (con el coeficiente del peldaño $\\hbar$ para cada espín ½):\n$$S_-|\\uparrow\\uparrow\\rangle=\\hbar|\\downarrow\\uparrow\\rangle+\\hbar|\\uparrow\\downarrow\\rangle.$$Igualando ambas: $\\ |1,0\\rangle=\\frac{1}{\\sqrt2}\\left(|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle\\right)$.',
        },
        {
          title: 'El cuarto estado: ortogonaliza',
          text: 'En el subespacio $m=0$ quedan dos estados de producto y solo has usado uno. El otro es la combinación ortogonal (normalizada):\n$$|0,0\\rangle=\\frac{1}{\\sqrt2}\\left(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle\\right).$$\nVerificación de que es el singlete: $S_z|0,0\\rangle=0$ ✓ y $S^2|0,0\\rangle=0$ (se aniquila: es el estado de espín total **cero**).',
        },
        {
          title: 'Simetría bajo intercambio',
          text: 'Intercambia las dos partículas ($1\\leftrightarrow2$): los tres estados del triplete quedan **idénticos** (simétricos); el singlete **cambia de signo** (antisimétrico). Esta propiedad, aparentemente decorativa, decide la estructura del helio y encarna el principio de Pauli en el capítulo 5: dos electrones en el **mismo** orbital deben ir en singlete.',
        },
        {
          title: 'El truco de operadores: S₁·S₂',
          text: 'Expande $S^2=(\\vec S_1+\\vec S_2)^2=S_1^2+S_2^2+2\\,\\vec S_1\\cdot\\vec S_2$ y despeja:\n$$\\vec S_1\\cdot\\vec S_2=\\tfrac12\\left(S^2-S_1^2-S_2^2\\right).$$\nEn la base acoplada esta identidad es **diagonal**: sobre $|s\\,m\\rangle$ vale $\\tfrac12\\hbar^2\\left[s(s+1)-\\tfrac34-\\tfrac34\\right]$.',
        },
        {
          title: 'Autovalores de S₁·S₂',
          text: 'Triplete ($s=1$): $\\tfrac12\\hbar^2\\left[2-\\tfrac32\\right]=\\boxed{+\\tfrac{\\hbar^2}{4}}$. Singlete ($s=0$): $\\tfrac12\\hbar^2\\left[0-\\tfrac32\\right]=\\boxed{-\\tfrac{3\\hbar^2}{4}}$. Sin tocar un solo ket explícito: puro espectro.',
        },
        {
          title: 'Aplicación: hiperfina del hidrógeno',
          text: 'El protón también tiene espín ½, y su momento magnético acopla con el del electrón vía $H_\\text{hf}=\\frac{A}{\\hbar^2}\\,\\vec S_1\\cdot\\vec S_2$ (con $A$ una constante que depende de la autofunción). Con los autovalores recién calculados:\n$$E_\\text{triplete}=+\\tfrac{A}{4},\\qquad E_\\text{singlete}=-\\tfrac{3A}{4}.$$\nEl singlete queda **abajo**, separado por $\\Delta E=A$.',
        },
        {
          title: 'La línea de 21 cm',
          text: 'Para el hidrógeno real, $\\Delta E\\approx5.9\\ \\mu$eV, que corresponde a una frecuencia de $\\nu=\\Delta E/h\\approx1420$ MHz — una longitud de onda de **21 cm**. La transición triplete→singlete emite ese fotón de radio: es la línea con la que se mapea el gas neutro de la Vía Láctea. ¿Por qué tan pequeña frente a la estructura fina? Porque $A$ traía un factor $m_e/m_p\\approx1/1836$: el protón es un imán flojísimo.',
        },
        {
          title: '¿Por qué m = m₁ + m₂?',
          text: 'Porque $S_z=S_{1z}+S_{2z}$ y los operadores de partículas distintas conmutan: aplicado a un producto, cada sumando ve a «su» partícula y los autovalores **se suman**. Por eso el subespacio $m=0$ de dos espines contiene exactamente los dos productos $|\\uparrow\\downarrow\\rangle,|\\downarrow\\uparrow\\rangle$.',
        },
        {
          title: 'Clebsch-Gordan: el diccionario',
          text: 'Los «puentes» entre alfabetos son los números $\\langle j_1m_1\\,j_2m_2|jm\\rangle$: los **coeficientes de Clebsch-Gordan**, tabulados en el libro. Para $\\tfrac12\\oplus\\tfrac12$ son todos $\\pm\\tfrac{1}{\\sqrt2}$ (los construimos a mano). La regla de oro: solo conectan estados con $m=m_1+m_2$.',
        },
        {
          title: 'El caso 1 ⊕ ½ (bosquejo)',
          text: 'Triángulo: $j=\\tfrac32$ y $j=\\tfrac12$ (y $4+2=6$ ✓). Techo: $|\\tfrac32,\\tfrac32\\rangle=|1,1\\rangle|\\uparrow\\rangle$. Bajando con $J_-=L_-+S_-$:\n$$|\\tfrac32,\\tfrac12\\rangle=\\sqrt{\\tfrac23}\\,|1,0\\rangle|\\uparrow\\rangle+\\sqrt{\\tfrac13}\\,|1,1\\rangle|\\downarrow\\rangle,$$\ny el ortogonal es $|\\tfrac12,\\tfrac12\\rangle=\\sqrt{\\tfrac13}\\,|1,0\\rangle|\\uparrow\\rangle-\\sqrt{\\tfrac23}\\,|1,1\\rangle|\\downarrow\\rangle$. Este patrón ($l\\oplus\\tfrac12$) es exactamente el que usa el acoplamiento espín-órbita del capítulo 6.',
        },
      ],
    },
    keyResults: [
      { label: 'Regla del triángulo', latex: 'j=|j_1-j_2|,\\ |j_1-j_2|+1,\\ \\dots,\\ j_1+j_2', note: 'En pasos de 1.' },
      { label: 'm del total', latex: 'm=m_1+m_2=-j,\\dots,j' },
      { label: 'Conteo de estados', latex: '(2j_1+1)(2j_2+1)=\\sum_{j=|j_1-j_2|}^{j_1+j_2}(2j+1)', note: '4 = 3+1 · 6 = 4+2 · 9 = 5+3+1.' },
      { label: 'Triplete (s = 1)', latex: '|1,1\\rangle=|\\uparrow\\uparrow\\rangle,\\ |1,0\\rangle=\\tfrac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt2},\\ |1,-1\\rangle=|\\downarrow\\downarrow\\rangle' },
      { label: 'Singlete (s = 0)', latex: '|0,0\\rangle=\\tfrac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}' },
      { label: 'Truco de operadores', latex: '\\vec S_1\\cdot\\vec S_2=\\tfrac12\\left(S^2-S_1^2-S_2^2\\right)' },
      { label: 'Autovalores de S₁·S₂', latex: '\\text{triplete: }+\\tfrac{\\hbar^2}{4},\\qquad \\text{singlete: }-\\tfrac{3\\hbar^2}{4}' },
      { label: 'Hiperfina', latex: 'H_\\text{hf}=\\tfrac{A}{\\hbar^2}\\,\\vec S_1\\cdot\\vec S_2\\ \\Rightarrow\\ E_\\text{triplete}=+\\tfrac{A}{4},\\ E_\\text{singlete}=-\\tfrac{3A}{4},\\ \\Delta E=A', note: 'Hidrógeno: ΔE ≈ 5.9 μeV ↔ 1420 MHz ↔ 21 cm.' },
    ],
    hints: [
      {
        id: 'psu-1',
        kind: 'reconocimiento',
        title: '¿Cuándo estoy sumando momentos angulares?',
        text: 'Señales: «dos espines», «acoplar», «singlete/triplete», «total $j$», «hiperfina», «espín-órbita», o un enunciado con partículas que traen $l$ Y $s$ a la vez. Si el problema da $j_1,j_2$ y pregunta por los estados o energías totales, este tema es la herramienta.',
        application: {
          steps: [
            { title: 'Identifica los dos momentos', text: '¿Dos espines (½⊕½)? ¿Orbital + espín ($l\\oplus\\tfrac12$)? ¿Orbital + orbital? El procedimiento es idéntico: solo cambian los números del triángulo.' },
            { title: 'Clasifica la pregunta', text: '¿(i) enumerar $j$ permitidos? ¿(ii) construir los estados? ¿(iii) autovalores de $\\vec S_1\\cdot\\vec S_2$ o de una interacción? ¿(iv) simetría de intercambio (Pauli)? Cada una tiene su peldaño dedicado.' },
            { title: 'Cuenta antes de calcular', text: 'El conteo $(2j_1+1)(2j_2+1)$ te dice cuántos estados debes producir. Si al final te sobran o te faltan, el triángulo quedó mal numerado.' },
          ],
        },
      },
      {
        id: 'psu-2',
        kind: 'planteamiento',
        title: 'El triángulo y el conteo, sin fallar',
        text: 'Los $j$ totales van de $|j_1-j_2|$ hasta $j_1+j_2$ **en pasos de 1**. Truco infalible: el más grande es $j_1+j_2$; el más pequeño, la resta; y el número de familias $j$ es $j_\\text{menor}+1$ cuando $j_1=j_2$... mejor: enumera y verifica con el conteo $\\sum(2j+1)=(2j_1+1)(2j_2+1)$.',
        application: {
          steps: [
            { title: 'Ejemplo ½ ⊕ ½', text: 'De $|\\tfrac12-\\tfrac12|=0$ a $\\tfrac12+\\tfrac12=1$: $j=0,1$. Conteo: $(2)(2)=4=1+3$ ✓ (un singlete, un triplete).' },
            { title: 'Ejemplo 1 ⊕ ½', text: 'De $\\tfrac12$ a $\\tfrac32$: $j=\\tfrac12,\\tfrac32$. Conteo: $(3)(2)=6=2+4$ ✓ (un doblete, un cuadruplete).' },
            { title: 'Ejemplo 1 ⊕ 1', text: 'De $0$ a $2$: $j=0,1,2$. Conteo: $9=1+3+5$ ✓. Fíjate: ¡el máximo $m=2$ solo es alcanzable con $j=2$, y eso basta para identificar a $|2,2\\rangle=|1,1\\rangle|1,1\\rangle$!' },
            { title: 'Aterriza el conteo como red de seguridad', text: 'Antes de construir nada, escribe la suma. Es tu checklist: cada estado producido consume una casilla, y no puede sobrar ninguna.' },
          ],
        },
      },
      {
        id: 'psu-3',
        kind: 'planteamiento',
        title: 'La estrategia de construcción (estirado → escalera → ortogonal)',
        text: 'Para construir los estados acoplados de cualquier par: **(1)** el estado más estirado $|j_\\text{max},j_\\text{max}\\rangle$ es el producto de los dos estirados (nadie más alcanza ese $m$); **(2)** baja con $J_-$ para generar la familia de arriba; **(3)** en cada subespacio $m$, ortogonaliza respecto a lo ya generado para obtener las familias menores.',
        application: {
          steps: [
            { title: 'Paso 1: el techo es gratis', text: 'El máximo $m$ posible es $j_1+j_2$, y solo el $j$ máximo lo alcanza: $|j_1+j_2,\\,j_1+j_2\\rangle=|j_1j_1\\rangle|j_2j_2\\rangle$ sin calcular nada.' },
            { title: 'Paso 2: la escalera visita toda la familia', text: '$J_-=J_{1-}+J_{2-}$ no cambia $j$: aplicado al techo produce, con coeficientes conocidos, el estado $m=j_1+j_2-1$ de la misma familia. Repite hasta el suelo $m=-j$.' },
            { title: 'Paso 3: ortogonaliza para la siguiente familia', text: 'En el $m$ donde la familia grande ya consumió un estado, el producto restante da la dimensión: la combinación ortogonal (con la fase que quieras) arranca la familia siguiente. Y así hasta agotar el conteo.' },
            { title: 'Por qué funciona', text: '$J^2$ y $J_z$ conmutan con la dinámica de etiquetas; el techo garantiza $j$ máximo porque $J_+$ lo aniquila solo ahí. Todo es §4.3 reciclado: techo, suelo y conteo.' },
          ],
        },
      },
      {
        id: 'psu-4',
        kind: 'tecnica',
        title: 'Construye |1,0⟩ paso a paso (la cuenta del examen)',
        text: 'La maniobra exacta que piden en oral: aplicar $S_-=S_{1-}+S_{2-}$ a $|\\uparrow\\uparrow\\rangle$ **de dos maneras** — por el lado acoplado (coeficiente del peldaño con $s=1$) y por el lado del producto (cada $S_{i-}$ con su coeficiente para $s=\\tfrac12$) — e igualar.',
        application: {
          steps: [
            { title: 'Lado acoplado', text: 'El estado $|1,1\\rangle$ tiene $s=1$, $m=1$. El peldaño: $S_-|1,1\\rangle=\\hbar\\sqrt{1(2)-1(0)}\\,|1,0\\rangle=\\hbar\\sqrt2\\,|1,0\\rangle$.' },
            { title: 'Lado producto', text: 'Para cada espín ½: $S_{i-}|\\uparrow\\rangle=\\hbar\\sqrt{\\tfrac34-\\tfrac12(-\\tfrac12)}\\,|\\downarrow\\rangle=\\hbar\\,|\\downarrow\\rangle$ (¡coeficiente exactamente $\\hbar$!). Entonces $S_-|\\uparrow\\uparrow\\rangle=\\hbar|\\downarrow\\uparrow\\rangle+\\hbar|\\uparrow\\downarrow\\rangle$.' },
            { title: 'Iguala y despeja', text: '$\\hbar\\sqrt2\\,|1,0\\rangle=\\hbar\\left(|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle\\right)$ ⇒ $|1,0\\rangle=\\tfrac{1}{\\sqrt2}\\left(|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle\\right)$. La $\\sqrt2$ de normalización sale sola de la cuenta.' },
            { title: 'Verifica con S_z', text: '$S_z|1,0\\rangle=\\tfrac{\\hbar}{2}(+\\tfrac12-\\tfrac12+\\dots)$ — mejor: sobre cada producto, $m_1+m_2=0$ ✓. Estado bien etiquetado.' },
          ],
        },
      },
      {
        id: 'psu-5',
        kind: 'tecnica',
        title: 'El truco S₁·S₂ = ½(S² − S₁² − S₂²)',
        text: 'El operador de acoplamiento $\\vec S_1\\cdot\\vec S_2$ parece difícil (productos de componentes cruzadas), pero la identidad lo vuelve **diagonal en la base acoplada**: sobre $|sm\\rangle$ solo ve los números cuánticos. Con esto, cualquier hamiltoniano de la forma $A\\,\\vec S_1\\cdot\\vec S_2$ se resuelve sin construir estados.',
        application: {
          steps: [
            { title: 'Deriva la identidad', text: 'Expande $S^2=(\\vec S_1+\\vec S_2)^2=S_1^2+S_2^2+2\\vec S_1\\cdot\\vec S_2$ (los términos cruzados $\\vec S_1\\cdot\\vec S_2$ aparecen dos veces). Despeja: $\\vec S_1\\cdot\\vec S_2=\\tfrac12(S^2-S_1^2-S_2^2)$.' },
            { title: 'Evalúa sobre el triplete', text: '$\\tfrac12\\hbar^2\\left[1(2)-\\tfrac34-\\tfrac34\\right]=\\tfrac12\\hbar^2\\left[\\tfrac12\\right]=+\\tfrac{\\hbar^2}{4}$. Los TRES estados del triplete comparten este valor: la interacción no rompe el multiplete.' },
            { title: 'Evalúa sobre el singlete', text: '$\\tfrac12\\hbar^2\\left[0-\\tfrac34-\\tfrac34\\right]=\\tfrac12\\hbar^2\\left[-\\tfrac32\\right]=-\\tfrac{3\\hbar^2}{4}$. Negativo: el singlete «ahorra» energía de acoplamiento frente al triplete.' },
            { title: 'Úsalo en hamiltonianos', text: 'Con $H=\\frac{A}{\\hbar^2}\\vec S_1\\cdot\\vec S_2$: $E_\\text{triplete}=+A/4$, $E_\\text{singlete}=-3A/4$. Dos niveles, separación $A$: hecho, sin tocar kets.' },
          ],
        },
      },
      {
        id: 'psu-6',
        kind: 'tecnica',
        title: 'Clebsch-Gordan en acción: el caso 1 ⊕ ½',
        text: 'Cuando los espines no son ½⊕½, las escaleras siguen funcionando pero los coeficientes ya no son $\\pm1/\\sqrt2$: aparecen los **coeficientes de Clebsch-Gordan** $\\langle j_1m_1\\,j_2m_2|jm\\rangle$, tabulados. El ejemplo canónico es $1\\oplus\\tfrac12$ — el mismo patrón del acoplamiento espín-órbita ($l\\oplus\\tfrac12$) del capítulo 6.',
        application: {
          steps: [
            { title: 'Arranca del techo', text: '$|\\tfrac32,\\tfrac32\\rangle=|1,1\\rangle|\\uparrow\\rangle$ (único estado con $m=\\tfrac32$).' },
            { title: 'Baja una vez', text: '$J_-|\\tfrac32,\\tfrac32\\rangle=\\hbar\\sqrt{\\tfrac{15}{4}-\\tfrac34}\\,|\\tfrac32,\\tfrac12\\rangle=\\hbar\\sqrt3\\,|\\tfrac32,\\tfrac12\\rangle$. Del lado producto: $L_-|1,1\\rangle=\\hbar\\sqrt2|1,0\\rangle$ y $S_-|\\uparrow\\rangle=\\hbar|\\downarrow\\rangle$.' },
            { title: 'Iguala y normaliza', text: '$\\hbar\\sqrt3\\,|\\tfrac32,\\tfrac12\\rangle=\\hbar\\left(\\sqrt2\\,|1,0\\rangle|\\uparrow\\rangle+|1,1\\rangle|\\downarrow\\rangle\\right)$ ⇒ $|\\tfrac32,\\tfrac12\\rangle=\\sqrt{\\tfrac23}\\,|1,0\\rangle|\\uparrow\\rangle+\\sqrt{\\tfrac13}\\,|1,1\\rangle|\\downarrow\\rangle$.' },
            { title: 'El ortogonal es la otra familia', text: 'En $m=\\tfrac12$ hay dos estados: el otro es $|\\tfrac12,\\tfrac12\\rangle=\\sqrt{\\tfrac13}\\,|1,0\\rangle|\\uparrow\\rangle-\\sqrt{\\tfrac23}\\,|1,1\\rangle|\\downarrow\\rangle$ (ortogonal al anterior ✓). Los números $\\sqrt{2/3},\\sqrt{1/3}$ SON los Clebsch-Gordan de la tabla.' },
          ],
        },
      },
      {
        id: 'psu-7',
        kind: 'interpretacion',
        title: 'Simetría de intercambio: el singlete es antisimétrico',
        text: 'Cambia las partículas de sitio: el triplete queda igual (**simétrico**); el singlete cambia de signo (**antisimétrico**). Esto no es estética: los electrones (fermiones idénticos, capítulo 5) exigen función de onda TOTAL antisimétrica. Dos electrones en el mismo orbital (parte espacial simétrica) deben ir **forzosamente en singlete** — la razón del «helio para/orto» y de los espines apareados en química.',
        application: {
          steps: [
            { title: 'Haz el intercambio explícito', text: 'Sobre $|1,0\\rangle=\\tfrac{1}{\\sqrt2}(|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle)$: intercambiar 1↔2 devuelve la misma suma ✓ simétrico. Sobre $|0,0\\rangle$: la resta cambia de signo ✓ antisimétrico.' },
            { title: 'Aplica el argumento de Pauli', text: '«Fermión idéntico ⇒ total antisimétrica. Mismo orbital ⇒ espacial simétrica ⇒ la espinal debe ser antisimétrica ⇒ singlete». Esa cadena de cuatro eslabones es una pregunta de examen completa.' },
            { title: 'Mira hacia el capítulo 6', text: 'El acoplamiento espín-órbita favorece $j=l+\\tfrac12$ o $j=l-\\tfrac12$: exactamente las dos familias del triángulo $l\\oplus\\tfrac12$ que construiste en la pista anterior. Lo que aquí es técnica, allá será física del espectro fino.' },
          ],
        },
      },
      {
        id: 'psu-8',
        kind: 'interpretacion',
        title: 'Hiperfina: la línea de 21 cm',
        text: 'En el hidrógeno, los espines del electrón y del protón se acoplan vía $H_\\text{hf}=\\frac{A}{\\hbar^2}\\vec S_1\\cdot\\vec S_2$: el triplete queda en $+A/4$ y el singlete en $-3A/4$. La transición $F=1\\to F=0$ emite un fotón de radio con $\\lambda\\approx21$ cm — la línea más famosa de la radioastronomía, con la que se pesa la Vía Láctea.',
        application: {
          steps: [
            { title: 'Calcula los niveles', text: 'Con los autovalores de $\\vec S_1\\cdot\\vec S_2$: $E_\\text{triplete}=\\frac{A}{\\hbar^2}\\cdot\\frac{\\hbar^2}{4}=+\\frac{A}{4}$ (triplete de arriba) y $E_\\text{singlete}=-\\frac{3A}{4}$ (abajo). Separación: $\\Delta E=A$.' },
            { title: 'Traduce a frecuencia', text: 'Para el H real, $\\Delta E\\approx5.9\\times10^{-6}$ eV → $\\nu=\\Delta E/h\\approx1420$ MHz → $\\lambda=c/\\nu\\approx21$ cm. Memoriza el trío: 5.9 μeV ↔ 1420 MHz ↔ 21 cm.' },
            { title: 'Explica por qué es tan pequeña', text: 'La constante $A$ proviene del momento magnético del protón, que trae el magnetón **nuclear** ($\\mu_N$), 1836 veces menor que $\\mu_B$: la hiperfina es la estructura fina multiplicada por $\\approx m_e/m_p$. Pequeño imán, línea pequeña.' },
          ],
        },
      },
      {
        id: 'psu-9',
        kind: 'interpretacion',
        title: 'Los dos alfabetos: cuándo usar cada uno',
        text: 'Base **desacoplada** ($|m_1m_2\\rangle$): perfecta cuando las partículas no interactúan entre sí (cada una con su $B$, o libres). Base **acoplada** ($|jm\\rangle$): la obligatoria cuando hay una interacción tipo $\\vec S_1\\cdot\\vec S_2$ o cuando el hamiltoniano respeta la rotación total. El examen suele ser: identifica cuál diagonaliza tu $H$.',
        application: {
          steps: [
            { title: 'Diagnostica el hamiltoniano', text: '¿$H$ contiene $\\vec S_1\\cdot\\vec S_2$ o $L\\cdot S$? → base acoplada (el truco de operadores es diagonal ahí). ¿$H$ contiene $B(S_{1z}+S_{2z})$ con campos independientes? → desacoplada.' },
            { title: 'Respeta m en el diccionario', text: 'Al pasar entre alfabetos, solo se mezclan estados con el mismo $m=m_1+m_2$: la regla de oro de los Clebsch-Gordan. Escribir la columna de $m$ antes de empezar te salva de mezclas prohibidas.' },
            { title: 'Nota la degeneración', text: 'Sin acoplamiento, los 4 estados de dos espines son degenerados. El acoplamiento $\\vec S_1\\cdot\\vec S_2$ **rompe** la degeneración en dos niveles (triplete/singlete) pero respeta la degeneración $2s+1$ **dentro** de cada multiplete: 3 estados del triplete siguen degenerados.' },
          ],
        },
      },
      {
        id: 'psu-10',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: el conteo cierra ($4=3+1$, $6=4+2$, $9=5+3+1$); los cuatro estados de $\\tfrac12\\oplus\\tfrac12$ son ortonormales (¡las $\\sqrt2$!); $\\vec S_1\\cdot\\vec S_2$ da $+\\hbar^2/4$ en el triplete y $-3\\hbar^2/4$ en el singlete; $S_z|0,0\\rangle=0$ y $S^2|0,0\\rangle=0$.',
        application: {
          steps: [
            { title: 'Test de ortonormalidad', text: '⟨1,0|0,0⟩ = ½(⟨↑↓|+⟨↓↑|)(|↑↓⟩−|↓↑⟩) = ½(1−1) = 0 ✓. Y ⟨1,0|1,0⟩ = ½(1+1) = 1 ✓. Si tus estados no pasan esta prueba, revisa signos y normalización.' },
            { title: 'Test del conteo por m', text: 'Columna $m=+1$: un estado. $m=0$: dos. $m=-1$: uno. Total 4 ✓. En cada columna, el número de estados de producto (combinaciones $m_1+m_2=m$) debe igualar el de estados acoplados.' },
            { title: 'Test del operador', text: 'Aplica $\\vec S_1\\cdot\\vec S_2$ (vía la identidad) a tu estado y compáralo con $\\pm\\hbar^2/4,\\ -3\\hbar^2/4$. Coherencia entre construcción explícita y truco espectral: si difieren, hay un signo cruzado.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'esu-1', q: '¿Qué valores de $j$ son posibles para $1\\oplus\\tfrac12$ y para $1\\oplus1$? Verifica con el conteo de estados.', hintIndex: 1 },
      { id: 'esu-2', q: 'Construye los cuatro estados acoplados de dos espines $\\tfrac12$ (triplete completo y singlete), con normalización.', hintIndex: 3 },
      { id: 'esu-3', q: 'Obtén los autovalores de $\\vec S_1\\cdot\\vec S_2$ sobre el singlete y el triplete usando $\\vec S_1\\cdot\\vec S_2=\\tfrac12(S^2-S_1^2-S_2^2)$.', hintIndex: 4 },
      { id: 'esu-4', q: 'Con $H_\\text{hf}=\\frac{A}{\\hbar^2}\\vec S_1\\cdot\\vec S_2$: energías del triplete y del singlete, ¿cuál queda abajo?, y la conexión con la línea de 21 cm.', hintIndex: 7 },
      { id: 'esu-5', q: '¿Por qué dos electrones en el mismo orbital deben estar en singlete? Argumenta con la simetría de intercambio.', hintIndex: 6 },
      { id: 'esu-6', q: 'Escribe $|\\tfrac32,\\tfrac12\\rangle$ y $|\\tfrac12,\\tfrac12\\rangle$ en la base desacoplada $|1,m_1\\rangle|m_2\\rangle$.', hintIndex: 5 },
    ],
    commonMistakes: [
      'Olvidar el piso del triángulo: $\\tfrac12\\oplus\\tfrac12$ NO admite $j=\\tfrac12$ — solo $0$ y $1$ (el conteo $4=3+1$ lo detecta al instante).',
      'Intercambiar los signos del singlete, o perder la $\\sqrt2$ de normalización: $|0,0\\rangle=\\tfrac{1}{\\sqrt2}(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle)$.',
      'Tratar $\\vec S_1\\cdot\\vec S_2$ como un número: es un operador, diagonal en la base **acoplada**, no en la de producto.',
      'Asignar las simetrías al revés: el triplete es el simétrico; el singlete, el antisimétrico.',
      'Creer que $m$ total puede ser cualquier valor: $m=m_1+m_2$, y los Clebsch-Gordan solo conectan estados con el mismo $m$.',
      'Esperar singlete y triplete degenerados cuando hay acoplamiento espín-espín: la interacción los separa ($\\Delta E=A$ en la hiperfina).',
    ],
    prerequisites: ['ch4-43', 'ch4-44'],
  },
]
